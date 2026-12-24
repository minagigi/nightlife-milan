'use client';

import Image from 'next/image';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Mic, MicOff, Phone, PhoneOff } from 'lucide-react';
import type { VoiceConversation } from '@elevenlabs/client';
import { SITE_CONTACT } from '@/config/contact';
import type { VoiceCard, VoiceLang } from '@/lib/voice/config';
import {
  callingCode,
  checkPhone,
  defaultPhoneCountry,
  flagOf,
  phoneCountries,
  phoneExample,
  splitInternational,
  type CountryCode,
  type PhoneCountryOption,
  type PhoneProblem,
} from '@/lib/voice/phone';
import { phoneCopy, withCode } from '@/lib/voice/phoneCopy';
import { inAppBrowser, openInBrowserHref } from '@/lib/voice/inApp';

type Phase = 'idle' | 'ringing' | 'live' | 'ended' | 'failed';
type Problem = 'mic' | 'limit' | 'off' | 'quota' | 'blocked' | 'timeup' | 'daily' | 'inapp';

const COPY = {
  it: {
    open: 'Parla con Luis',
    role: 'Il Digital Concierge di Nightlife Milan',
    phone: 'Il tuo numero WhatsApp',
    phoneHint: 'Ti inviamo su WhatsApp le informazioni complete che ci richiedi in chiamata.',
    name: 'Il tuo nome',
    badName: 'Scrivi il tuo nome.',
    ringing: 'Sta squillando',
    allow: 'Consenti il microfono per parlare',
    listening: 'Ti ascolta',
    speaking: 'Sta parlando',
    back: 'Linea debole, ti ricollego',
    ended: 'Chiamata finita',
    failed: 'Chiamata non riuscita',
    mute: 'Disattiva il microfono',
    unmute: 'Riattiva il microfono',
    hang: 'Riaggancia',
    again: 'Richiama Luis',
    close: 'Torna al sito',
    whatsapp: 'Scrivi su WhatsApp',
    from: 'da',
    see: 'Vedi e prenota',
    cards: 'Serate consigliate da Luis',
    mic: 'Luis non ti sente: il microfono è bloccato. Consentilo nelle impostazioni del browser e richiama. Se hai aperto il sito da un’app (Instagram, Facebook, TikTok), aprilo in Safari o Chrome.',
    limit: 'Luis ha ricevuto troppe chiamate. Riprova più tardi o scrivi al team su WhatsApp.',
    off: 'Luis non è raggiungibile in questo momento. Il team ti risponde su WhatsApp.',
    quota: 'Hai già parlato con Luis per 15 minuti nelle ultime 4 ore. Puoi richiamarlo dalle {time}, oppure scrivere al team su WhatsApp: ti risponde subito.',
    blocked: 'Per oggi le chiamate con Luis non sono disponibili. Il team ti risponde su WhatsApp.',
    openBrowser: 'Apri nel browser',
    daily: 'Oggi Luis ha già risposto a molte chiamate e la linea è piena. Scrivi al team su WhatsApp: ti risponde subito, oppure richiama domani.',
    inapp: 'Dentro questa app il microfono non funziona. Apri questa pagina nel browser per parlare con Luis, oppure scrivi al team su WhatsApp.',
    timeup: 'Il tempo della chiamata è finito. Per continuare scrivi al team su WhatsApp: riparte da dove vi siete lasciati.',
  },
  en: {
    open: 'Talk to Luis',
    role: 'The Nightlife Milan Digital Concierge',
    phone: 'Your WhatsApp number',
    phoneHint: 'We’ll send you on WhatsApp all the details you ask for during the call.',
    name: 'Your first name',
    badName: 'Enter your first name.',
    ringing: 'Ringing',
    allow: 'Allow the microphone to talk',
    listening: 'Listening',
    speaking: 'Speaking',
    back: 'Weak signal, reconnecting you',
    ended: 'Call ended',
    failed: 'Call failed',
    mute: 'Mute microphone',
    unmute: 'Unmute microphone',
    hang: 'Hang up',
    again: 'Call Luis again',
    close: 'Back to the site',
    whatsapp: 'Message us on WhatsApp',
    from: 'from',
    see: 'View and book',
    cards: 'Nights picked by Luis',
    mic: 'Luis can’t hear you: the microphone is blocked. Allow it in your browser settings and call again. If you opened the site from an app (Instagram, Facebook, TikTok), open it in Safari or Chrome.',
    limit: 'Luis has had too many calls. Try again later or message the team on WhatsApp.',
    off: 'Luis can’t be reached right now. The team will answer you on WhatsApp.',
    quota: 'You’ve already talked to Luis for 15 minutes in the last 4 hours. You can call him again from {time}, or message the team on WhatsApp: they’ll answer right away.',
    blocked: 'Calls with Luis aren’t available today. The team will answer you on WhatsApp.',
    openBrowser: 'Open in browser',
    daily: 'Luis has already taken a lot of calls today and the line is full. Message the team on WhatsApp for an answer right away, or call again tomorrow.',
    inapp: 'The microphone doesn’t work inside this app. Open this page in your browser to talk to Luis, or message the team on WhatsApp.',
    timeup: 'The call time is over. To carry on, message the team on WhatsApp: they’ll pick up where you left off.',
  },
} as const;

/** Riprese automatiche per telefonata, e attesa prima di ognuna: la rete del telefono spesso torna in pochi secondi. */
const RESUME_WAITS_MS = [0, 1500, 4000];
/** Se WebRTC non parte entro questo tempo si passa al websocket. */
const RTC_START_MS = 7000;
const WS_START_MS = 10_000;

type Session = {
  url: string;
  rtc?: string;
  cards?: VoiceCard[];
  vars: Record<string, string>;
  lang: string;
  greeting: string;
  token: string;
  maxSeconds?: number;
};

const RING_FOCUS = 'focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F6F1E7]';

// Le indicazioni di recitazione tra parentesi quadre servono alla voce, non si leggono.
const clean = (text: string) => text.replace(/\[[^\]]*\]\s*/g, '').trim();
const wait = (ms: number) => new Promise<void>((done) => setTimeout(done, ms));
/** Id casuale del dispositivo: col numero e l'IP conta i 15 minuti ogni 4 ore. */
function deviceId(): string {
  try {
    const saved = window.localStorage.getItem('nlm-voice-device');
    if (saved) return saved;
    const fresh = window.crypto?.randomUUID?.() || `${Date.now()}-${Math.random().toString(36).slice(2)}`;
    window.localStorage.setItem('nlm-voice-device', fresh);
    return fresh;
  } catch {
    return '';
  }
}
const clock = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

/** Squillo italiano (425 Hz) generato sul momento. Parte dentro il tocco, così su iPhone l'audio si sblocca. */
function startRing(): () => void {
  const Ctx =
    window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctx) return () => {};
  const ctx = new Ctx();
  void ctx.resume().catch(() => {});
  const gain = ctx.createGain();
  const tone = ctx.createOscillator();
  gain.gain.value = 0;
  tone.frequency.value = 425;
  tone.connect(gain).connect(ctx.destination);
  for (let i = 0; i < 12; i += 1) {
    const at = ctx.currentTime + 0.05 + i * 3;
    gain.gain.setTargetAtTime(0.07, at, 0.02);
    gain.gain.setTargetAtTime(0, at + 1, 0.03);
  }
  tone.start();
  return () => {
    if (ctx.state !== 'closed') void ctx.close().catch(() => {});
  };
}

async function askMicrophone(): Promise<boolean> {
  if (!navigator.mediaDevices?.getUserMedia) return false;
  const request = navigator.mediaDevices.getUserMedia({ audio: true }).then(
    (stream) => {
      stream.getTracks().forEach((track) => track.stop());
      return true;
    },
    () => false,
  );
  return Promise.race([request, wait(20_000).then(() => false)]);
}

export default function VoiceCall({
  lang,
  locale,
  topic = '',
}: {
  lang: VoiceLang;
  locale: string;
  /** Serata da cui arriva il cliente: Luis la conosce già all'inizio della chiamata. */
  topic?: string;
}) {
  const t = COPY[lang];
  const [inApp, setInApp] = useState<'ios' | 'android' | null>(null);
  useEffect(() => setInApp(inAppBrowser(navigator.userAgent)), []);
  const dialog = useRef<HTMLDialogElement>(null);
  const skyline = useRef<HTMLCanvasElement>(null);
  const call = useRef<VoiceConversation | null>(null);
  const attempt = useRef(0);
  const stopRing = useRef<() => void>(() => {});
  const catalog = useRef<VoiceCard[]>([]);

  const [phase, setPhase] = useState<Phase>('idle');
  const [problem, setProblem] = useState<Problem | null>(null);
  const [speaking, setSpeaking] = useState(false);
  const [micReady, setMicReady] = useState(false);
  const [muted, setMuted] = useState(false);
  const mutedNow = useRef(false);
  const [reconnecting, setReconnecting] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const [caption, setCaption] = useState('');
  const [cards, setCards] = useState<VoiceCard[]>([]);
  const [offerWhatsApp, setOfferWhatsApp] = useState(false);
  const [phone, setPhone] = useState('');
  const firstCountry = useMemo(() => defaultPhoneCountry(locale), [locale]);
  const [country, setCountry] = useState<CountryCode>(firstCountry);
  // Il server mette solo il paese della lingua e l'Italia; l'elenco completo, coi nomi del browser, dopo il montaggio.
  const [allCountries, setAllCountries] = useState<PhoneCountryOption[]>([]);
  useEffect(() => setAllCountries(phoneCountries(locale)), [locale]);
  const pc = phoneCopy(locale);
  /** In cima il paese della lingua della pagina, poi l'Italia, poi tutti gli altri; null = separatore. */
  const countryOptions = useMemo(() => {
    const top = [...new Set<CountryCode>([firstCountry, 'IT'])];
    const known = new Map(allCountries.map((option) => [option.country, option]));
    const head = top.map(
      (code) => known.get(code) ?? { country: code, name: code, code: callingCode(code), flag: flagOf(code) },
    );
    // Un paese arrivato da un numero incollato resta sempre tra le voci, anche prima dell'elenco completo.
    if (!top.includes(country) && !known.has(country)) {
      head.push({ country, name: country, code: callingCode(country), flag: flagOf(country) });
    }
    const rest = allCountries.filter((option) => !top.includes(option.country));
    return rest.length ? [...head, null, ...rest] : head;
  }, [allCountries, firstCountry, country]);
  const [fullName, setFullName] = useState('');
  const [nameError, setNameError] = useState(false);
  const lines = useRef<Array<{ who: 'luis' | 'cliente'; text: string }>>([]);
  const saved = useRef(true);
  const saveCall = useCallback((): Promise<unknown> => {
    // Si manda anche senza frasi: il server riconta i minuti prenotati. Va mandato anche quando la chiamata
    // non si è mai collegata (16 dic, caso Sammy): altrimenti restano contati tutti i 15 minuti prenotati.
    if (saved.current || !waToken.current) return Promise.resolve();
    saved.current = true;
    return fetch('/api/voice/save', {
      method: 'POST',
      keepalive: true,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ token: waToken.current, lines: lines.current.slice(-400) }),
    }).catch(() => {});
  }, []);
  const [phoneError, setPhoneError] = useState<PhoneProblem | null>(null);
  const [retryAt, setRetryAt] = useState(0);
  const waToken = useRef('');
  const maxSeconds = useRef(0);
  const warned = useRef(false);

  const hangUp = useCallback((next: Phase = 'ended') => {
    // Ogni chiusura (riaggancio, errore, chiamata mai partita) riconta i minuti prenotati.
    void saveCall();
    attempt.current += 1;
    stopRing.current();
    const current = call.current;
    call.current = null;
    void current?.endSession().catch(() => {});
    setSpeaking(false);
    setReconnecting(false);
    setPhase(next);
  }, [saveCall]);

  const fail = useCallback(
    (why: Problem) => {
      setProblem(why);
      hangUp('failed');
    },
    [hangUp],
  );

  const start = useCallback(async () => {
    const badName = fullName.trim().length < 2;
    const checked = checkPhone(phone, country);
    setNameError(badName);
    setPhoneError(checked.ok ? null : checked.reason);
    if (badName || !checked.ok) return;
    const e164 = checked.e164;
    // La chiamata precedente va chiusa sul server prima di chiederne una nuova, se no i suoi minuti
    // risultano ancora tutti prenotati e scatta «hai già parlato 15 minuti».
    const previous = saveCall();
    waToken.current = '';
    lines.current = [];
    saved.current = false;
    attempt.current += 1;
    const mine = attempt.current;
    const stale = () => mine !== attempt.current;
    stopRing.current();
    stopRing.current = startRing();
    setPhase('ringing');
    setProblem(null);
    setMicReady(false);
    setMuted(false);
    mutedNow.current = false;
    setReconnecting(false);
    setSeconds(0);
    setCaption('');
    setCards([]);
    setOfferWhatsApp(false);
    if (!dialog.current?.open) dialog.current?.showModal();

    const ringing = wait(1800);
    if (!(await askMicrophone())) {
      if (!stale()) fail(inAppBrowser(navigator.userAgent) ? 'inapp' : 'mic');
      return;
    }
    if (stale()) return;
    setMicReady(true);

    await Promise.race([previous, wait(3000)]);
    if (stale()) return;

    try {
      const [response, sdk] = await Promise.all([
        fetch('/api/voice/session', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ lang: locale, phone: e164, name: fullName.trim(), device: deviceId() }),
        }),
        import('@elevenlabs/client'),
      ]);
      if (stale()) return;
      if (response.status === 400) {
        hangUp('idle');
        dialog.current?.close();
        setPhoneError('invalid');
        return;
      }
      if (!response.ok) {
        const why = response.status === 429 ? ((await response.json().catch(() => ({}))) as { code?: string; retryAt?: number }) : {};
        if (why.code === 'VOICE_QUOTA' || why.code === 'VOICE_BLOCKED' || why.code === 'VOICE_DAILY') {
          setRetryAt(Number(why.retryAt) || 0);
          fail(why.code === 'VOICE_QUOTA' ? 'quota' : why.code === 'VOICE_DAILY' ? 'daily' : 'blocked');
          return;
        }
        fail(response.status === 429 ? 'limit' : 'off');
        return;
      }
      const session = (await response.json()) as Session;
      waToken.current = session.token;
      maxSeconds.current = Number(session.maxSeconds) || 900;
      warned.current = false;
      catalog.current = session.cards || [];
      await ringing;
      if (stale()) return;

      // Una linea della telefonata. `line` distingue quella viva da una vecchia che si chiude in ritardo.
      let line = 0;
      let rtcBlocked = false; // rete che non lascia passare WebRTC: la ripresa va dritta sul websocket
      const payments: string[] = []; // dopo una ripresa Luis deve sapere se il link è già partito
      const connect = async (session: Session): Promise<VoiceConversation> => {
        line += 1;
        // Ogni tentativo ha il suo numero: chiudere quello arrivato tardi non deve chiudere la telefonata buona.
        const makeOptions = (mineLine: number) => {
        const old = () => stale() || mineLine !== line;
        return {
        workletPaths: {
          rawAudioProcessor: '/voice/rawAudioProcessor.js',
          audioConcatProcessor: '/voice/audioConcatProcessor.js',
        },
        libsampleratePath: '/voice/libsamplerate.worklet.js',
        overrides: { agent: { language: session.lang as 'en', firstMessage: session.greeting } },
        dynamicVariables: session.vars,
        clientTools: {
          mostra_serate: ({ slug }: { slug?: string[] | string }) => {
            const wanted = [slug ?? []].flat().slice(0, 2);
            const found = wanted.flatMap((s) => catalog.current.find((card) => card.slug === s) ?? []);
            if (!found.length) return 'Nessuna scheda mostrata: usa gli id tra parentesi quadre del listino.';
            if (!stale()) setCards(found);
            return `Sullo schermo ora c'è: ${found.map((card) => card.name).join(', ')}.`;
          },
          invia_whatsapp: async ({ messaggio, slug }: { messaggio?: string; slug?: string[] | string }) => {
            const sent = await fetch('/api/voice/whatsapp', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ token: waToken.current, text: messaggio, slug }),
            }).catch(() => null);
            return sent?.ok
              ? 'Messaggio WhatsApp in partenza: arriva al cliente entro un paio di minuti.'
              : 'Messaggio non partito: non dire al cliente che è arrivato.';
          },
          salva_cognome: async ({ cognome }: { cognome?: string }) => {
            const res = await fetch('/api/voice/identify', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ token: waToken.current, surname: cognome }),
            }).catch(() => null);
            if (!res?.ok) return 'Cognome non salvato: chiedilo di nuovo, scandito.';
            const data = (await res.json()) as { token: string; memory: string };
            waToken.current = data.token;
            return data.memory
              ? `Cognome salvato. Chiamate precedenti di questo cliente:\n${data.memory}`
              : 'Cognome salvato. Nessuna chiamata precedente: è la prima volta, non parlare di chiamate passate.';
          },
          avvisa_team: async ({ richiesta }: { richiesta?: string }) => {
            const sent = await fetch('/api/voice/whatsapp', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ token: waToken.current, to: 'team', text: richiesta }),
            }).catch(() => null);
            return sent?.ok
              ? 'Il team ha ricevuto la richiesta e risponde al cliente su WhatsApp.'
              : 'Richiesta non arrivata al team: proponi apri_whatsapp.';
          },
          crea_pagamento: async ({
            slug,
            formule,
            email,
            eta,
            verifica,
          }: {
            slug?: string;
            formule?: string | Array<{ id?: string; quantita?: number }>;
            email?: string;
            eta?: string;
            verifica?: boolean | string;
          }) => {
            const res = await fetch('/api/voice/pay', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ token: waToken.current, slug, formule, email, eta, verifica }),
            }).catch(() => null);
            const data = ((await res?.json().catch(() => null)) || {}) as { message?: string };
            const outcome = data.message || 'Link non creato: usa avvisa_team.';
            if (/inviato|preparazione/.test(outcome)) payments.push(`${slug}: ${outcome}`);
            return outcome;
          },
          salva_scheda: async (card: Record<string, string | undefined>) => {
            const res = await fetch('/api/voice/crm', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ ...card, token: waToken.current, perditempo: false }),
            }).catch(() => null);
            return res?.ok ? 'Scheda salvata.' : 'Scheda non salvata: continua la chiamata normalmente.';
          },
          segna_perditempo: async ({ motivo }: { motivo?: string }) => {
            const res = await fetch('/api/voice/crm', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ token: waToken.current, perditempo: true, motivo }),
            }).catch(() => null);
            const data = ((await res?.json().catch(() => null)) || {}) as { message?: string };
            if (!stale()) setOfferWhatsApp(true);
            return data.message || 'Saluta con cortesia, rimanda a WhatsApp e chiudi con end_call.';
          },
          apri_whatsapp: () => {
            if (!stale()) setOfferWhatsApp(true);
            return 'Il pulsante WhatsApp è sullo schermo.';
          },
        },
        onMessage: ({ message, source }) => {
          if (old()) return;
          if (clean(message)) lines.current.push({ who: source === 'ai' ? 'luis' : 'cliente', text: clean(message) });
          if (source === 'ai' && clean(message)) setCaption(clean(message));
        },
        onModeChange: ({ mode }) => {
          if (!old()) setSpeaking(mode === 'speaking');
        },
        onDisconnect: (details) => {
          if (old()) return;
          // Caduta di rete a telefonata aperta: si riprende da sola. In tutti gli altri casi è finita davvero.
          if (details.reason === 'error' && call.current) void recover();
          else if (details.reason === 'error') return;
          else hangUp();
        },
        } satisfies Partial<Parameters<typeof sdk.Conversation.startSession>[0]>;
        };

        if (session.rtc && !rtcBlocked) {
          const attemptRtc = sdk.Conversation.startSession({
            ...makeOptions(line),
            conversationToken: session.rtc,
            connectionType: 'webrtc',
          }) as Promise<VoiceConversation>;
          const opened = await Promise.race([attemptRtc.catch(() => null), wait(RTC_START_MS).then(() => null)]);
          if (opened) return opened;
          // Se arriva in ritardo va chiusa, altrimenti si sentirebbero due Luis.
          void attemptRtc.then((late) => late.endSession()).catch(() => {});
          if (stale() || !session.url) throw new Error('rtc');
          line += 1;
          rtcBlocked = true;
        }
        const attemptWs = sdk.Conversation.startSession({
          ...makeOptions(line),
          signedUrl: session.url,
          connectionType: 'websocket',
        }) as Promise<VoiceConversation>;
        const opened = await Promise.race([attemptWs, wait(WS_START_MS).then(() => null)]);
        if (opened) return opened;
        line += 1;
        void attemptWs.then((late) => late.endSession()).catch(() => {});
        throw new Error('ws');
      };

      const recover = async () => {
        call.current = null;
        line += 1; // da qui la linea caduta non parla più
        setSpeaking(false);
        setReconnecting(true);
        while (resumes < RESUME_WAITS_MS.length) {
          await wait(RESUME_WAITS_MS[resumes]);
          resumes += 1;
          if (stale()) return;
          try {
            const again = await fetch('/api/voice/session', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ lang: locale, resume: waToken.current }),
              signal: AbortSignal.timeout(10_000),
            });
            if (stale()) return;
            if (again.status === 409) break;
            if (!again.ok) continue;
            const next = await connect((await again.json()) as Session);
            if (stale()) {
              void next.endSession().catch(() => {});
              return;
            }
            call.current = next;
            if (mutedNow.current) next.setMicMuted(true);
            const said = lines.current
              .slice(-16)
              .map((l) => `${l.who === 'luis' ? 'Luis' : 'Cliente'}: ${l.text}`)
              .join('\n')
              .slice(-3500);
            next.sendContextualUpdate(
              `La linea era caduta: è la stessa telefonata, non ricominciare e non richiedere ciò che sai già. Finora vi siete detti:\n${said}${payments.length ? `\nPagamenti già gestiti, non rifarli: ${payments.slice(-3).join(' | ').slice(0, 900)}` : ''}`,
            );
            setReconnecting(false);
            return;
          } catch {
            /* rete ancora assente: prossimo tentativo */
          }
        }
        if (!stale()) fail('off');
      };
      let resumes = 0;

      const conversation = await connect(session);

      if (stale()) {
        void conversation.endSession().catch(() => {});
        return;
      }
      stopRing.current();
      call.current = conversation;
      setPhase('live');
      if (topic) {
        try {
          conversation.sendContextualUpdate(
            `Il cliente ha aperto la chiamata dalla pagina della serata «${topic.slice(0, 160)}»: parti da questa, senza chiedergli quale serata gli interessa.`,
          );
        } catch {
          /* il contesto è un aiuto, la chiamata resta valida anche senza */
        }
      }
    } catch (error) {
      if (!stale()) fail(/limit|quota|concurren/i.test(String(error)) ? 'limit' : 'off');
    }
  }, [fail, hangUp, locale, phone, country, fullName, saveCall, topic]);

  // Allo scadere dei minuti rimasti la chiamata si chiude da sola; un minuto prima Luis viene avvisato.
  useEffect(() => {
    if (phase !== 'live' || !maxSeconds.current) return;
    if (seconds >= maxSeconds.current - 60 && !warned.current) {
      warned.current = true;
      call.current?.sendContextualUpdate(
        'Manca un minuto alla fine del tempo di questa chiamata: chiudi con calma, riassumi e ricorda che il team continua su WhatsApp.',
      );
    }
    if (seconds >= maxSeconds.current) {
      saveCall();
      setProblem('timeup');
      hangUp('ended');
    }
  }, [phase, seconds, saveCall, hangUp]);

  useEffect(() => {
    if (phase !== 'live') return;
    const began = Date.now();
    const timer = setInterval(() => setSeconds(Math.floor((Date.now() - began) / 1000)), 500);
    return () => clearInterval(timer);
  }, [phase]);

  useEffect(() => {
    const leave = () => {
      saveCall();
      hangUp('ended');
    };
    window.addEventListener('pagehide', leave);
    return () => {
      window.removeEventListener('pagehide', leave);
      attempt.current += 1;
      stopRing.current();
      void call.current?.endSession().catch(() => {});
    };
  }, [hangUp, saveCall]);

  // Lo skyline: le finestre di Milano si accendono con la voce di chi sta parlando.
  useEffect(() => {
    const canvas = skyline.current;
    const pen = canvas?.getContext('2d');
    if (!canvas || !pen || phase === 'idle') return;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let frame = 0;
    let level = 0;
    const draw = () => {
      const ratio = window.devicePixelRatio || 1;
      const { clientWidth: w, clientHeight: h } = canvas;
      if (canvas.width !== Math.round(w * ratio) || canvas.height !== Math.round(h * ratio)) {
        canvas.width = Math.round(w * ratio);
        canvas.height = Math.round(h * ratio);
      }
      pen.setTransform(ratio, 0, 0, ratio, 0, 0);
      pen.clearRect(0, 0, w, h);
      const live = call.current;
      const volume = live && !still ? Math.max(live.getOutputVolume(), live.getInputVolume() * 0.8) : 0;
      level = still ? 0.25 : level + (volume - level) * 0.22;
      const towers = Math.max(14, Math.floor(w / 18));
      const step = w / towers;
      const pane = (step - 7) / 2;
      for (let i = 0; i < towers; i += 1) {
        const height = h * (0.22 + 0.74 * Math.abs(Math.sin(i * 1.7 + 0.6) * Math.cos(i * 0.53)));
        const floors = Math.max(1, Math.floor(height / 9));
        for (let f = 0; f < floors; f += 1) {
          pen.fillStyle = f / floors < level * 1.9 ? '#F6F1E7' : 'rgba(246,241,231,0.13)';
          pen.fillRect(i * step + 2, h - (f + 1) * 9, pane, 5);
          pen.fillRect(i * step + 4 + pane, h - (f + 1) * 9, pane, 5);
        }
      }
      if (!still && phase === 'live') frame = requestAnimationFrame(draw);
    };
    draw();
    return () => cancelAnimationFrame(frame);
  }, [phase]);

  const inCall = phase === 'ringing' || phase === 'live';
  let status: string = t.ended;
  if (phase === 'ringing') status = micReady ? t.ringing : t.allow;
  else if (phase === 'live' && reconnecting) status = t.back;
  else if (phase === 'live') status = speaking ? t.speaking : t.listening;
  else if (phase === 'failed') status = t.failed;

  const close = () => {
    hangUp('idle');
    dialog.current?.close();
  };

  return (
    <>
      <form
        className="mx-auto flex w-full min-w-0 max-w-sm flex-col items-stretch gap-3 text-left"
        onSubmit={(event) => {
          event.preventDefault();
          void start();
        }}
      >
        <label htmlFor="voice-name" className="text-sm font-medium text-[#DED8CC]">
          {t.name}
        </label>
        <input
          id="voice-name"
          type="text"
          autoComplete="given-name"
          required
          value={fullName}
          aria-invalid={nameError}
          onChange={(event) => {
            setFullName(event.target.value);
            setNameError(false);
          }}
          className={`min-h-14 w-full min-w-0 rounded-full border border-[#F6F1E7]/30 bg-transparent px-6 text-lg text-[#F6F1E7] ${RING_FOCUS}`}
        />
        {nameError ? <p className="text-sm text-[#F2B8A0]">{t.badName}</p> : null}
        <label htmlFor="voice-phone" className="text-sm font-medium text-[#DED8CC]">
          {t.phone}
        </label>
        <div className="flex items-stretch gap-2">
          <div
            className={`relative flex min-h-14 shrink-0 items-center gap-2 rounded-full border border-[#F6F1E7]/30 px-4 text-lg text-[#F6F1E7] focus-within:outline-2 focus-within:outline-offset-4 focus-within:outline-[#F6F1E7]`}
          >
            <span aria-hidden="true">{flagOf(country)}</span>
            <span aria-hidden="true" dir="ltr">
              {callingCode(country)}
            </span>
            <span aria-hidden="true" className="text-xs text-[#C2B9AA]">
              ▾
            </span>
            <select
              id="voice-phone-country"
              aria-label={pc.country}
              value={country}
              data-phone-country={country}
              onChange={(event) => {
                const next = event.target.value as CountryCode;
                setCountry(next);
                // Scelto il paese a mano, il prefisso scritto nel numero non serve più.
                const split = splitInternational(phone, next);
                if (split) setPhone(split.national);
                setPhoneError(null);
              }}
              className="absolute inset-0 cursor-pointer appearance-none rounded-full opacity-0"
            >
              {countryOptions.map((option, index) =>
                option ? (
                  <option key={option.country} value={option.country}>
                    {`${option.flag} ${option.name} (${option.code})`}
                  </option>
                ) : (
                  <option key={`sep-${index}`} disabled value="">
                    ──────────
                  </option>
                ),
              )}
            </select>
          </div>
          <input
            id="voice-phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            required
            value={phone}
            placeholder={phoneExample(country)}
            aria-invalid={phoneError !== null}
            aria-describedby="voice-phone-hint"
            onChange={(event) => {
              const value = event.target.value;
              setPhone(value);
              // Numero scritto o incollato con + o 00: il menu passa al paese di quel prefisso.
              const split = splitInternational(value, country);
              if (split && split.country !== country) setCountry(split.country);
              setPhoneError(null);
            }}
            className={`min-h-14 min-w-0 flex-1 rounded-full border border-[#F6F1E7]/30 bg-transparent px-6 text-lg text-[#F6F1E7] placeholder:text-[#8A8276] ${RING_FOCUS}`}
          />
        </div>
        <p
          id="voice-phone-hint"
          lang={phoneError ? locale : undefined}
          className={`text-sm ${phoneError ? 'text-[#F2B8A0]' : 'text-[#C2B9AA]'}`}
        >
          {phoneError ? withCode(pc[phoneError], callingCode(country)) : t.phoneHint}
        </p>
        <button
          type="submit"
          data-voice-open
          className={`mt-2 inline-flex min-h-14 items-center justify-center gap-3 rounded-full bg-[#F6F1E7] px-8 text-base font-semibold text-[#050505] transition-colors hover:bg-[#FFFFFF] ${RING_FOCUS}`}
        >
          <Phone aria-hidden="true" className="size-5" />
          {t.open}
        </button>
      </form>

      <dialog
        ref={dialog}
        aria-labelledby="voice-call-name"
        data-voice-phase={phase}
        onCancel={(event) => {
          event.preventDefault();
          close();
        }}
        className="m-auto h-dvh max-h-none w-full max-w-none overflow-hidden bg-[#0B0A09] p-0 text-[#F6F1E7] backdrop:bg-black/80 sm:h-[min(760px,94dvh)] sm:w-[400px] sm:rounded-[36px] sm:border sm:border-[#F6F1E7]/15"
      >
        <div className="flex h-full flex-col pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-[max(2rem,env(safe-area-inset-top))]">
          <div className="px-6 text-center">
            <p id="voice-call-name" className="font-display text-5xl leading-tight">
              Luis
            </p>
            <p className="mt-1 text-sm text-[#C2B9AA]">{t.role}</p>
            <p className="mt-4 flex items-center justify-center gap-3 text-sm">
              <span role="status" data-voice-status>
                {status}
              </span>
              {phase === 'live' || phase === 'ended' ? (
                <span className="tabular-nums text-[#C2B9AA]">{clock(seconds)}</span>
              ) : null}
            </p>
          </div>

          <div className="flex min-h-0 flex-1 flex-col gap-5 overflow-y-auto overscroll-contain px-6 py-5">
            {problem ? (
              <p role="alert" data-voice-problem={problem} className="my-auto text-center text-base leading-relaxed">
                {problem === 'quota'
                  ? t.quota.replace(
                      '{time}',
                      new Intl.DateTimeFormat(lang === 'it' ? 'it-IT' : 'en-GB', { timeStyle: 'short' }).format(
                        new Date(retryAt || Date.now()),
                      ),
                    )
                  : t[problem]}
              </p>
            ) : (
              <p data-voice-caption className="my-auto text-center text-lg leading-relaxed text-[#EAE3D5]">
                {caption}
              </p>
            )}
            {cards.length ? (
              <ul aria-label={t.cards} className="grid gap-3">
                {cards.map((card) => (
                  <li key={card.slug}>
                    <a
                      href={card.href}
                      data-voice-card={card.slug}
                      className={`flex items-center gap-4 rounded-2xl bg-[#F6F1E7] p-3 text-left text-[#050505] transition-colors hover:bg-[#FFFFFF] ${RING_FOCUS}`}
                    >
                      <Image
                        src={card.image}
                        alt=""
                        width={72}
                        height={90}
                        sizes="72px"
                        className="h-[90px] w-[72px] shrink-0 rounded-lg object-cover"
                      />
                      <span className="min-w-0">
                        <span className="block font-semibold leading-snug">{card.name}</span>
                        <span className="mt-1 block text-sm text-[#3A362F]">
                          {t.from} {card.from} € + {card.fee}% fee
                        </span>
                        <span className="mt-2 block text-sm font-semibold underline underline-offset-4">{t.see}</span>
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            ) : null}
            {problem === 'inapp' && inApp ? (
              <a
                href={openInBrowserHref(window.location.href, inApp)}
                data-voice-open-browser
                className={`flex min-h-12 shrink-0 items-center justify-center rounded-full bg-[#F6F1E7] px-6 text-center font-semibold text-[#050505] hover:bg-[#FFFFFF] ${RING_FOCUS}`}
              >
                {t.openBrowser}
              </a>
            ) : null}
            {offerWhatsApp || problem ? (
              <a
                href={SITE_CONTACT.whatsapp.link}
                target="_blank"
                rel="noopener"
                onClick={() => inCall && hangUp()}
                className={`flex min-h-12 shrink-0 items-center justify-center rounded-full bg-[#25D366] px-6 text-center font-semibold text-[#050505] hover:bg-[#2EE472] ${RING_FOCUS}`}
              >
                {t.whatsapp}
              </a>
            ) : null}
          </div>

          <canvas ref={skyline} aria-hidden="true" className="h-20 w-full shrink-0" />

          <div className="flex shrink-0 items-center justify-center gap-8 px-6 pt-6">
            {phase === 'live' ? (
              <button
                type="button"
                aria-label={muted ? t.unmute : t.mute}
                onClick={() => {
                  call.current?.setMicMuted(!muted);
                  mutedNow.current = !muted;
                  setMuted(!muted);
                }}
                className={`grid size-16 place-items-center rounded-full ${RING_FOCUS} ${
                  muted ? 'bg-[#F6F1E7] text-[#050505]' : 'bg-[#2A2723] text-[#F6F1E7]'
                }`}
              >
                {muted ? <MicOff aria-hidden="true" /> : <Mic aria-hidden="true" />}
              </button>
            ) : null}
            {inCall ? (
              <button
                type="button"
                data-voice-hang
                aria-label={t.hang}
                onClick={() => hangUp()}
                className={`grid size-16 place-items-center rounded-full bg-[#C62828] text-[#FFFFFF] hover:bg-[#B71C1C] ${RING_FOCUS}`}
              >
                <PhoneOff aria-hidden="true" />
              </button>
            ) : (
              <div className="grid w-full gap-3">
                <button
                  type="button"
                  onClick={() => void start()}
                  className={`min-h-12 rounded-full bg-[#F6F1E7] px-6 font-semibold text-[#050505] hover:bg-[#FFFFFF] ${RING_FOCUS}`}
                >
                  {t.again}
                </button>
                <button
                  type="button"
                  data-voice-close
                  onClick={close}
                  className={`min-h-12 rounded-full border border-[#F6F1E7]/40 px-6 text-[#F6F1E7] hover:border-[#F6F1E7] ${RING_FOCUS}`}
                >
                  {t.close}
                </button>
              </div>
            )}
          </div>
        </div>
      </dialog>
    </>
  );
}
