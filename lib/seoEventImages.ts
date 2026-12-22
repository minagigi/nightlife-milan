import { CAPODANNO_NAVIGATION } from '@/lib/capodanno/routes';
import { getMountainNoDressCode35, MOUNTAIN_GALLERY_HEADING, stripAttireFromShot } from '@/lib/capodanno/mountainNoDressCode35';
import { FOTO_MASTER_BOCCIATE } from '@/lib/capodanno/fotoBocciate';
import { SITE_CONTACT } from '@/config/contact';
import { getConciergeBookingUrl } from '@/lib/conciergeBooking';
import { isEnabledLocale, type LocaleCode } from '@/lib/i18n/localeRegistry';
import { getLocalizedDir35 } from '@/lib/i18n/dirTokens35';
import { getLocalizedEventSlug35 } from '@/lib/i18n/localizedSlugs35';
import { COMPACT_LOCALE_OVERRIDES_22, getUxCopyForLocale35 } from '@/lib/seoEventImages35';
import { imageRightsFields, type ImageRightsFields } from '@/lib/imageLicense';

export type TargetArchetype =
  | 'couples_vip'
  | 'singles_friends'
  | 'over30_adults'
  | 'families_kids'
  | 'young_clubbers'
  | 'fashion_international';

export type OutfitArchetype =
  | 'black_tie_gatsby'
  | 'sequins_evening'
  | 'haute_couture'
  | 'urban_reggaeton'
  | 'techno_blackwear'
  | 'thermal_bathrobe'
  | 'apres_ski_chalet'
  | 'halloween_dark_glam'
  | 'smart_chic_aperitivo';

export interface SeoLocalePack {
  officialPosterBadge: string;
  galleryEyebrow: string;
  galleryHeadingTpl: string;
  gallerySubTpl: string;
  targetPrefix: string;
  outfitPrefix: string;
  targets: Record<TargetArchetype, string>;
  outfits: Record<OutfitArchetype, string>;
  shots: [string, string, string, string];
  posterDescTpl: string;
  shotDescTpl: string;
}

const PACKS: Record<string, SeoLocalePack> = {
  it: {
    officialPosterBadge: 'Locandina Ufficiale Evento',
    galleryEyebrow: 'ATMOSFERA DEL LOCALE · AMBIENTI REALI & DRESS CODE',
    galleryHeadingTpl: 'Gli Ambienti Reali e il Dress Code della Serata · {venue}',
    gallerySubTpl: 'Uno sguardo agli spazi reali di {venue}, dall’ingresso alla pista: serata pensata per {target}, con dress code {outfit}.',
    targetPrefix: 'Ospiti della Serata',
    outfitPrefix: 'Dress Code Consigliato',
    targets: {
      couples_vip: 'Coppie Romantiche & Ospiti VIP (25–45 anni)',
      singles_friends: 'Single, Gruppi di Amici & Tavoli Social (23–38 anni)',
      over30_adults: 'Pubblico Adulto Selezionato Over 30 / Over 40',
      families_kids: 'Famiglie con Bambini & Genitori in Gran Galà',
      young_clubbers: 'Giovani Clubber, Studenti Universitari & Music Lovers (20–32 anni)',
      fashion_international: 'Pubblico Internazionale, Moda & Tavoli Privé (24–40 anni)',
    },
    outfits: {
      black_tie_gatsby: 'Smoking Black Tie, Abito Lungo da Sera & Stile Grande Gatsby',
      sequins_evening: 'Abito da Sera con Paillettes, Velluto & Completo Scuro Elegante',
      haute_couture: 'Alta Moda Milanese, Giacca Sartoriale & Abito Cocktail di Lusso',
      urban_reggaeton: 'Glamour Streetwear, Abito Corto da Club & Camicia Nera',
      techno_blackwear: 'Total Black Contemporaneo, Minimal Clubwear & Pelle',
      thermal_bathrobe: 'Accappatoio Bianco Terme di Lusso & Costume da Bagno Elegante',
      apres_ski_chalet: 'Après-Ski Chic di Montagna, Cashmere & Pelliccia Ecologica',
      halloween_dark_glam: 'Dark Couture di Halloween, Maschera Veneziana & Velluto Nero',
      smart_chic_aperitivo: 'Smart Chic Milanese, Blazer Sartoriale & Abito da Aperitivo',
    },
    shots: [
      'Ingresso Monumentale & Atmosfera Esterna',
      'Sala Ristorante, Cena di Gala & Accoglienza',
      'Tavoli VIP Privé, Champagne & Brindisi',
      'Dancefloor, DJ Set & Dress Code della Serata',
    ],
    posterDescTpl: '{h1} presso {venue}: locandina ufficiale dell’evento per {target}, dress code {outfit}. Concierge WhatsApp {phone}.',
    shotDescTpl: '{shot} — {h1} presso {venue}: {target}, dress code {outfit}.',
  },
  en: {
    officialPosterBadge: 'Official Event Poster',
    galleryEyebrow: 'VENUE ATMOSPHERE · REAL INTERIORS & DRESS CODE',
    galleryHeadingTpl: 'Inside {venue} · Real Spaces & Evening Dress Code',
    gallerySubTpl: 'A look inside the real spaces of {venue}, from arrival to the dancefloor — curated for {target}, with {outfit}.',
    targetPrefix: 'Guest Profile',
    outfitPrefix: 'Recommended Dress Code',
    targets: {
      couples_vip: 'Romantic Couples & VIP Guests (Ages 25–45)',
      singles_friends: 'Singles, Groups of Friends & Social Tables (Ages 23–38)',
      over30_adults: 'Discerning Adult Crowd 30+ / 40+',
      families_kids: 'Families with Children & Gala Dinner Parents',
      young_clubbers: 'Young Clubbers, University Crowd & Music Lovers (Ages 20–32)',
      fashion_international: 'International Fashion Crowd & VIP Privé Guests (Ages 24–40)',
    },
    outfits: {
      black_tie_gatsby: 'Black Tie Tuxedo, Floor-Length Evening Gown & Great Gatsby Attire',
      sequins_evening: 'Sparkling Sequined Evening Dress, Velvet & Tailored Dark Suit',
      haute_couture: 'Milanese Haute Couture, Tailored Dinner Jacket & Luxury Cocktail Dress',
      urban_reggaeton: 'Upscale Glamour Streetwear, Club Cocktail Dress & Designer Shirt',
      techno_blackwear: 'Contemporary All-Black Clubwear, Minimalist Dark Layers & Leather',
      thermal_bathrobe: 'Luxury White Thermal Spa Bathrobe & Elegant Swimwear',
      apres_ski_chalet: 'Luxury Alpine Après-Ski Knitwear, Cashmere & Shearling Layers',
      halloween_dark_glam: 'Halloween Dark Couture, Venetian Mask & Black Velvet Elegance',
      smart_chic_aperitivo: 'Milanese Smart-Chic Blazer & Silk Aperitivo Attire',
    },
    shots: [
      'Iconic Entrance & Exterior Architecture',
      'Gala Dining Room, Show & Hospitality',
      'VIP Privé Tables, Bottle Service & Toast',
      'Main Dancefloor, DJ Booth & Evening Attire',
    ],
    posterDescTpl: '{h1} at {venue}: official event poster curated for {target}, wearing {outfit}. Concierge WhatsApp {phone}.',
    shotDescTpl: '{shot} — {h1} at {venue}: {target} dressed in {outfit}.',
  },
  es: {
    officialPosterBadge: 'Cartel Oficial del Evento',
    galleryEyebrow: 'AMBIENTE DEL LOCAL · ESPACIOS REALES Y DRESS CODE',
    galleryHeadingTpl: 'Espacios Reales y Dress Code de la Noche · {venue}',
    gallerySubTpl: 'Un recorrido por los espacios reales de {venue}, de la entrada a la pista: velada pensada para {target}, con dress code {outfit}.',
    targetPrefix: 'Perfil de Invitados',
    outfitPrefix: 'Dress Code Recomendado',
    targets: {
      couples_vip: 'Parejas Románticas e Invitados VIP (25–45 años)',
      singles_friends: 'Solteros, Grupos de Amigos y Mesas Sociales (23–38 años)',
      over30_adults: 'Público Adulto Selecto Mayores de 30 y 40 años',
      families_kids: 'Familias con Niños en Cena de Gala',
      young_clubbers: 'Jóvenes Clubbers, Universitarios y Amantes de la Música (20–32 años)',
      fashion_international: 'Público Internacional de Moda y Mesas Privé (24–40 años)',
    },
    outfits: {
      black_tie_gatsby: 'Esmoquin Black Tie, Vestido Largo de Gala y Estilo Gran Gatsby',
      sequins_evening: 'Vestido de Noche de Lentejuelas, Terciopelo y Traje Oscuro Elegante',
      haute_couture: 'Alta Moda Milanesa, Americana de Gala y Vestido Cóctel de Lujo',
      urban_reggaeton: 'Glamour Urbano de Club, Vestido Corto y Camisa de Diseño',
      techno_blackwear: 'Total Black Contemporáneo, Clubwear Minimalista y Cuero',
      thermal_bathrobe: 'Albornoz Blanco de Spa Termal y Bañador Elegante',
      apres_ski_chalet: 'Après-Ski Chic de Montaña, Cachemir y Abrigo Invernal',
      halloween_dark_glam: 'Alta Costura Oscura de Halloween, Máscara y Terciopelo Negro',
      smart_chic_aperitivo: 'Smart Chic Milanés, Blazer a Medida y Vestido de Aperitivo',
    },
    shots: [
      'Entrada Principal y Ambiente Exterior',
      'Salón Restaurante, Cena de Gala y Bienvenida',
      'Mesas VIP Privé, Botellas y Brindis',
      'Pista Principal, DJ Set y Dress Code',
    ],
    posterDescTpl: '{h1} en {venue}: cartel oficial del evento para {target} con dress code {outfit}. WhatsApp {phone}.',
    shotDescTpl: '{shot} — {h1} en {venue}: {target} con {outfit}.',
  },
  fr: {
    officialPosterBadge: 'Affiche Officielle de la Soirée',
    galleryEyebrow: 'ATMOSPHÈRE DU LIEU · ESPACES RÉELS & TENUE',
    galleryHeadingTpl: 'Les Espaces du Lieu et la Tenue de Soirée · {venue}',
    gallerySubTpl: 'Aperçu des espaces réels de {venue}, de l’accueil à la piste : une soirée pensée pour {target}, en tenue {outfit}.',
    targetPrefix: 'Clientèle de la Soirée',
    outfitPrefix: 'Tenue Conseillée',
    targets: {
      couples_vip: 'Couples Romantiques & Clientèle VIP (25–45 ans)',
      singles_friends: 'Célibataires, Groupes d’Amis & Tables Conviviales (23–38 ans)',
      over30_adults: 'Clientèle Adulte Sélectionnée 30+ / 40+',
      families_kids: 'Familles avec Enfants & Dîner de Gala',
      young_clubbers: 'Jeunes Clubbers, Étudiants & Passionnés de Musique (20–32 ans)',
      fashion_international: 'Clientèle Mode Internationale & Carré VIP (24–40 ans)',
    },
    outfits: {
      black_tie_gatsby: 'Smoking Black Tie, Robe Longue de Gala & Style Gatsby le Magnifique',
      sequins_evening: 'Robe de Soirée à Paillettes, Velours & Costume Sombre Élégant',
      haute_couture: 'Haute Couture Milanaise, Veste de Smoking & Robe Cocktail Luxe',
      urban_reggaeton: 'Glamour Streetwear Chic, Robe de Club & Chemise Ajustée',
      techno_blackwear: 'Total Black Contemporain, Clubwear Minimaliste & Cuir',
      thermal_bathrobe: 'Peignoir Blanc des Thermes & Maillot de Bain Élégant',
      apres_ski_chalet: 'Tenue Après-Ski Chic en Chalet, Cachemire & Fourrure Écologique',
      halloween_dark_glam: 'Dark Couture Halloween, Masque Vénitien & Velours Noir',
      smart_chic_aperitivo: 'Smart Chic Milanais, Blazer sur Mesure & Tenue Aperitivo',
    },
    shots: [
      'Entrée Monumentale & Architecture du Lieu',
      'Dîner de Gala, Salle Restaurant & Accueil',
      'Carré VIP Privé, Champagne & Toast',
      'Piste de Danse, DJ Set & Dress Code',
    ],
    posterDescTpl: '{h1} chez {venue} : affiche officielle de l’événement pour {target} en tenue {outfit}. WhatsApp {phone}.',
    shotDescTpl: '{shot} — {h1} chez {venue} : {target} en {outfit}.',
  },
  de: {
    officialPosterBadge: 'Offizielles Event-Plakat',
    galleryEyebrow: 'LOCATION-AMBIENTE · ECHTE RÄUME & DRESSCODE',
    galleryHeadingTpl: 'Einblicke in die Location und Dresscode · {venue}',
    gallerySubTpl: 'Einblicke in die echten Räume von {venue}, vom Empfang bis zur Tanzfläche – für {target} im Dresscode {outfit}.',
    targetPrefix: 'Gästeprofil',
    outfitPrefix: 'Empfohlener Dresscode',
    targets: {
      couples_vip: 'Romantische Paare & VIP-Gäste (25–45 Jahre)',
      singles_friends: 'Singles, Freundesgruppen & Social Tables (23–38 Jahre)',
      over30_adults: 'Anspruchsvolles Ü30- / Ü40-Publikum',
      families_kids: 'Familien mit Kindern beim Galadinner',
      young_clubbers: 'Junge Clubgänger, Studenten & Musikliebhaber (20–32 Jahre)',
      fashion_international: 'Internationales Modepublikum & VIP-Privé-Gäste (24–40 Jahre)',
    },
    outfits: {
      black_tie_gatsby: 'Black-Tie-Smoking, langes Abendkleid & Great-Gatsby-Stil',
      sequins_evening: 'Pailletten-Abendkleid, Samt & dunkler Maßanzug',
      haute_couture: 'Mailänder Haute Couture, Dinner-Jacket & Luxus-Cocktailkleid',
      urban_reggaeton: 'Glamour-Clubwear, kurzes Abendkleid & Designerhemd',
      techno_blackwear: 'Moderner All-Black-Club-Look, Minimalismus & Leder',
      thermal_bathrobe: 'Weißer Luxus-Bademantel in der Therme & elegante Bademode',
      apres_ski_chalet: 'Alpiner Après-Ski-Chic, Kaschmir & Wintermantel',
      halloween_dark_glam: 'Halloween Dark Couture, venezianische Maske & schwarzer Samt',
      smart_chic_aperitivo: 'Mailänder Smart-Chic, maßgeschneiderter Blazer & Seidenkleid',
    },
    shots: [
      'Eingangsbereich & echte Location-Architektur',
      'Galadinner, Restaurantkuppel & Empfang',
      'VIP-Privé-Tische, Champagner & Mitternachtstoast',
      'Tanzfläche, DJ-Set & Abendgarderobe',
    ],
    posterDescTpl: '{h1} im {venue}: offizielles Event-Plakat für {target} im Dresscode {outfit}. WhatsApp {phone}.',
    shotDescTpl: '{shot} — {h1} im {venue}: {target} im {outfit}.',
  },
  pt: {
    officialPosterBadge: 'Cartaz Oficial do Evento',
    galleryEyebrow: 'ATMOSFERA DA CASA · AMBIENTES REAIS E TRAJE',
    galleryHeadingTpl: 'Ambientes Reais e Traje Recomendado · {venue}',
    gallerySubTpl: 'Um olhar pelos espaços reais do {venue}, da entrada à pista: noite pensada para {target}, com traje {outfit}.',
    targetPrefix: 'Perfil de Convidados',
    outfitPrefix: 'Traje Recomendado',
    targets: {
      couples_vip: 'Casais Românticos e Convidados VIP (25–45 anos)',
      singles_friends: 'Solteiros, Grupos de Amigos e Mesas Sociais (23–38 anos)',
      over30_adults: 'Público Adulto Selecionado 30+ / 40+',
      families_kids: 'Famílias com Crianças em Ceia de Gala',
      young_clubbers: 'Jovens Clubbers, Universitários e Fãs de Música (20–32 anos)',
      fashion_international: 'Público Internacional de Moda e Camarotes VIP (24–40 anos)',
    },
    outfits: {
      black_tie_gatsby: 'Smoking Black Tie, Vestido Longo de Gala e Estilo Grande Gatsby',
      sequins_evening: 'Vestido de Noite com Paetês, Veludo e Terno Escuro Elegante',
      haute_couture: 'Alta Costura Milanesa, Blazer de Gala e Vestido Cocktail de Luxo',
      urban_reggaeton: 'Glamour Urbano de Club, Vestido Curto e Camisa Preta',
      techno_blackwear: 'Total Black Contemporâneo, Clubwear Minimalista e Couro',
      thermal_bathrobe: 'Roupão Branco de Spa Termal e Roupa de Banho Elegante',
      apres_ski_chalet: 'Après-Ski Chic de Montanha, Caxemira e Casaco de Inverno',
      halloween_dark_glam: 'Dark Couture de Halloween, Máscara Veneziana e Veludo Preto',
      smart_chic_aperitivo: 'Smart Chic Milanês, Blazer de Alfaiataria e Traje Aperitivo',
    },
    shots: [
      'Entrada Principal e Atmosfera Real da Casa',
      'Ceia de Gala, Dinner Show e Recepção',
      'Mesas VIP Privé, Champanhe e Brinde',
      'Pista Principal, DJ Set e Traje da Noite',
    ],
    posterDescTpl: '{h1} no {venue}: cartaz oficial do evento para {target} com traje {outfit}. WhatsApp {phone}.',
    shotDescTpl: '{shot} — {h1} no {venue}: {target} vestindo {outfit}.',
  },
};

const COMPACT_LOCALE_OVERRIDES: Record<string, {
  badge: string;
  eyebrow: string;
  headingTpl: string;
  targetPrefix: string;
  outfitPrefix: string;
  couples: string;
  singles: string;
  over30: string;
  families: string;
  young: string;
  fashion: string;
  blackTie: string;
  sequins: string;
  couture: string;
  urban: string;
  techno: string;
  thermal: string;
  ski: string;
  halloween: string;
  smart: string;
  shots: [string, string, string, string];
}> = {
  nl: {
    badge: 'Officiële Eventposter', eyebrow: 'LOCATIESFEER · ECHTE RUIMTES & DRESSCODE',
    headingTpl: 'Sfeerbeelden, Doelgroep en Kledingvoorschrift · {venue}',
    targetPrefix: 'Doelgroep', outfitPrefix: 'Event Outfit',
    couples: 'Romantische Koppels & VIP-Gasten (25–45 jaar)', singles: 'Singles, Vriendengroepen & Social Tables (23–38 jaar)',
    over30: 'Stijlvol 30+ / 40+ Publiek', families: 'Gezinnen met Kinderen bij het Galadiner',
    young: 'Jonge Clubbers & Muziekliefhebbers (20–32 jaar)', fashion: 'Internationaal Modepubliek & VIP-Tafels (24–40 jaar)',
    blackTie: 'Black Tie Smoking, Lange Avondjurk & Great Gatsby Stijl', sequins: 'Avondjurk met Pailletten, Fluweel & Donker Kostuum',
    couture: 'Milanese Haute Couture & Luxe Cocktailjurk', urban: 'Stijlvolle Urban Clubwear & Designer Overhemd',
    techno: 'Volledig Zwarte Techno Clubwear & Leer', thermal: 'Witte Luxe Badjas in de Thermen & Badkleding',
    ski: 'Alpiene Après-Ski Chic & Kasjmier', halloween: 'Halloween Dark Couture & Venetiaans Masker',
    smart: 'Milanees Smart-Chic Maatpak & Aperitivo-Jurk',
    shots: ['Hoofdzaal & Echte Sfeer', 'Galadiner, Show & Ontvangst', 'VIP Privé-Tafels & Champagne', 'Dansvloer & Dresscode'],
  },
  pl: {
    badge: 'Oficjalny Plakat Wydarzenia', eyebrow: 'ATMOSFERA KLUBU · PRAWDZIWE WNĘTRZA I DRESS CODE',
    headingTpl: 'Wnętrza Klubu i Strój Wieczorowy · {venue}',
    targetPrefix: 'Goście Wydarzenia', outfitPrefix: 'Strój na Wydarzenie',
    couples: 'Romantyczne Pary i Goście VIP (25–45 lat)', singles: 'Single, Grupy Znajomych i Stoliki Towarzyskie (23–38 lat)',
    over30: 'Elegancka Publiczność 30+ / 40+', families: 'Rodziny z Dziećmi na Kolacji Galowej',
    young: 'Młodzi Klubowicze i Miłośnicy Muzyki (20–32 lata)', fashion: 'Międzynarodowi Goście Świata Mody i Strefy VIP (24–40 lat)',
    blackTie: 'Smoking Black Tie, Długa Suknia Wieczorowa i Styl Wielki Gatsby', sequins: 'Cekinowa Suknia Wieczorowa, Aksami i Ciemny Garnitur',
    couture: 'Mediolańska Haute Couture i Luksusowa Sukienka Koktajlowa', urban: 'Klubowy Glamour Streetwear i Elegancka Koszula',
    techno: 'Nowoczesny Total Black Clubwear i Skóra', thermal: 'Biały Szlafrok Termalny Spa i Elegancki Strój Kąpielowy',
    ski: 'Alpejski Styl Après-Ski Chic i Kaszmir', halloween: 'Mroczna Elegancja Halloween i Wenecka Maska',
    smart: 'Mediolański Smart Chic, Marynarka i Sukienka na Aperitivo',
    shots: ['Sala Główna i Prawdziwe Wnętrze', 'Kolacja Galowa, Show i Powitanie', 'Stoliki VIP Privé i Toast o Północy', 'Parkiet i Dress Code'],
  },
  ro: {
    badge: 'Afișul Oficial al Evenimentului', eyebrow: 'ATMOSFERA LOCALULUI · SPAȚII REALE ȘI DRESS CODE',
    headingTpl: 'Spațiile Reale și Ținuta Recomandată · {venue}',
    targetPrefix: 'Oaspeții Serii', outfitPrefix: 'Ținuta Evenimentului',
    couples: 'Cupluri Romantice și Oaspeți VIP (25–45 ani)', singles: 'Persoane Singure, Grupuri de Prieteni și Mese Sociale (23–38 ani)',
    over30: 'Public Matur Selectat 30+ / 40+', families: 'Familii cu Copii la Cina Festivă de Gală',
    young: 'Tineri Clubberi și Iubitori de Muzică (20–32 ani)', fashion: 'Public Internațional de Modă și Mese VIP Privé (24–40 ani)',
    blackTie: 'Smoking Black Tie, Rochie Lungă de Seară și Stilul Marele Gatsby', sequins: 'Rochie cu Paiete, Catifea și Costum Închis Elegant',
    couture: 'Haute Couture Milaneză și Rochie Cocktail de Lux', urban: 'Glamour Streetwear de Club și Cămașă Neagră',
    techno: 'Ținută Total Black Techno și Piele', thermal: 'Halat Alb de Spa Termal și Costum de Baie Elegant',
    ski: 'Ținută Après-Ski Chic de Munte și Cașmir', halloween: 'Dark Couture de Halloween și Mască Venețiană',
    smart: 'Smart Chic Milanez, Sacou Croit și Ținută Aperitivo',
    shots: ['Sala Principală și Atmosfera Reală', 'Cina de Gală, Spectacol și Primire', 'Mese VIP Privé și Șampanie', 'Ringul de Dans și Dress Code'],
  },
  ru: {
    badge: 'Официальная Афиша Вечера', eyebrow: 'АТМОСФЕРА КЛУБА · РЕАЛЬНЫЕ ИНТЕРЬЕРЫ И ДРЕСС-КОД',
    headingTpl: 'Реальные Интерьеры и Дресс-Код Вечера · {venue}',
    targetPrefix: 'Публика События', outfitPrefix: 'Дресс-Код Вечера',
    couples: 'Романтические Пары и VIP-Гости (25–45 лет)', singles: 'Компании Друзей и Новые Знакомства (23–38 лет)',
    over30: 'Изысканная Публика 30+ / 40+', families: 'Семьи с Детьми на Гала-Ужине',
    young: 'Молодежь, Студенты и Любители Клубной Музыки (20–32 года)', fashion: 'Международная Модная Публика и Гости VIP-Лож (24–40 лет)',
    blackTie: 'Смокинг Black Tie, Вечернее Платье в Пол и Стиль Великий Гэтсби', sequins: 'Вечернее Платье с Пайетками, Бархат и Темный Костюм',
    couture: 'Миланская Высокая Мода и Роскошное Коктейльное Платье', urban: 'Стильный Клубный Образ и Дизайнерская Рубашка',
    techno: 'Современный Total Black для Техно-Клуба и Кожа', thermal: 'Белый Халат Термального Спа и Купальный Костюм',
    ski: 'Альпийский Шик Шале, Кашемир и Мех', halloween: 'Вечерний Образ Хэллоуин Dark Couture и Венецианская Маска',
    smart: 'Миланский Smart Chic, Пиджак и Коктейльный Образ',
    shots: ['Главный Зал и Реальный Интерьер', 'Гала-Ужин, Шоу-Программа и Сервис', 'VIP-Столы Privé и Полуночный Тост', 'Танцпол и Вечерние Образы'],
  },
  tr: {
    badge: 'Resmi Etkinlik Afişi', eyebrow: 'MEKAN ATMOSFERİ · GERÇEK ALANLAR VE KIYAFET KODU',
    headingTpl: 'Mekan Atmosferi ve Kıyafet Kodu · {venue}',
    targetPrefix: 'Misafir Profili', outfitPrefix: 'Etkinlik Kıyafeti',
    couples: 'Romantik Çiftler ve VIP Misafirler (25–45 Yaş)', singles: 'Bekarlar, Arkadaş Grupları ve Sosyal Masalar (23–38 Yaş)',
    over30: 'Seçkin 30+ / 40+ Yetişkin Kitle', families: 'Çocuklu Aileler ve Gala Yemeği Misafirleri',
    young: 'Genç Kulüp Severler ve Müzik Tutkunları (20–32 Yaş)', fashion: 'Uluslararası Moda Çevresi ve VIP Loca Misafirleri (24–40 Yaş)',
    blackTie: 'Black Tie Smokin, Uzun Gece Elbisesi ve Muhteşem Gatsby Stili', sequins: 'Payetli Gece Elbisesi, Kadife ve Şık Koyu Takım Elbise',
    couture: 'Milano Haute Couture, Smokin Ceket ve Lüks Kokteyl Elbisesi', urban: 'Şık Kulüp Stili, Kısa Elbise ve Tasarım Gömlek',
    techno: 'Modern Simsiyah Tekno Kulüp Stili ve Deri', thermal: 'Termal Spa Beyaz Bornoz ve Şık Mayo',
    ski: 'Dağ Evi Après-Ski Şıklığı ve Kaşmir', halloween: 'Cadılar Bayramı Dark Couture ve Venedik Maskesi',
    smart: 'Milano Smart-Chic Blazer ve Aperitivo Şıklığı',
    shots: ['Ana Salon ve Gerçek Mekan Atmosferi', 'Gala Yemeği, Sahne Şovu ve Karşılama', 'VIP Privé Masalar ve Gece Yarısı Kadehi', 'Dans Pisti ve Kıyafet Kodu'],
  },
  zh: {
    badge: '官方活动海报', eyebrow: '场地实景 · 真实空间与晚宴着装',
    headingTpl: '场地真实空间与着装要求 · {venue}',
    targetPrefix: '宾客画像', outfitPrefix: '活动着装',
    couples: '浪漫情侣与 VIP 贵宾（25–45岁）', singles: '单身人士、好友聚会与社交餐桌（23–38岁）',
    over30: '30+ / 40+ 成熟精英客群', families: '亲子家庭与跨年晚宴宾客',
    young: '年轻潮人、大学生与电子音乐爱好者（20–32岁）', fashion: '国际时尚名流与 VIP 卡座贵宾（24–40岁）',
    blackTie: 'Black Tie 燕尾礼服、及地晚礼服与了不起的盖茨比风格', sequins: '亮片晚礼服、丝绒礼服与深色定制西装',
    couture: '米兰高级定制礼服与奢华鸡尾酒裙', urban: '潮流夜店盛装、修身短裙与设计师衬衫',
    techno: '全黑先锋电子俱乐部穿搭与皮衣', thermal: '奢华温泉白色浴袍与优雅泳装',
    ski: '阿尔卑斯雪屋奢华羊绒与冬日穿搭', halloween: '万圣节暗黑高定礼服与威尼斯面具',
    smart: '米兰意式雅痞西装与开胃酒晚装',
    shots: ['主厅实景与真实建筑氛围', '跨年晚宴、现场演出与迎宾服务', 'VIP 尊享卡座与午夜香槟祝酒', '舞池现场与晚宴着装'],
  },
  ar: {
    badge: 'الملصق الرسمي للفعالية', eyebrow: 'أجواء المكان · القاعات الحقيقية وزي السهرة',
    headingTpl: 'أجواء المكان الحقيقية والزي الرسمي · {venue}',
    targetPrefix: 'ضيوف السهرة', outfitPrefix: 'زي السهرة',
    couples: 'الأزواج الرومانسيون وضيوف VIP (25–45 سنة)', singles: 'مجموعات الأصدقاء والطاولات الاجتماعية (23–38 سنة)',
    over30: 'جمهور النخبة 30+ / 40+', families: 'العائلات مع الأطفال في عشاء الغالا',
    young: 'الشباب وعشاق الموسيقى الإلكترونية (20–32 سنة)', fashion: 'جمهور الموضة العالمي وطاولات VIP (24–40 سنة)',
    blackTie: 'بدلة توكسيدو Black Tie وفستان سهرة طويل بأسلوب غاتسبي العظيم', sequins: 'فستان سهرة لامع ومخمل وبدلة رسمية داكنة',
    couture: 'أزياء ميلانو الراقية وفستان كوكتيل فاخر', urban: 'إطلالة نادي عصرية أنيقة وقميص مصمم',
    techno: 'إطلالة تكنو باللون الأسود الكامل وجلد', thermal: 'رداء حمام أبيض فاخر في السبا الحراري',
    ski: 'أناقة شاليهات جبال الألب والكشمير', halloween: 'أزياء هالوين دارك كوتور وقناع البندقية',
    smart: 'أناقة ميلانو سمارت شيك وبليزر رسمي',
    shots: ['القاعة الرئيسية والأجواء الحقيقية', 'عشاء الغالا والعرض الفني والترحيب', 'طاولات VIP Privé ونخب منتصف الليل', 'ساحة الرقص وزي السهرة'],
  },
};

export function getSeoLocalePack(locale: string): SeoLocalePack {
  if (PACKS[locale]) return PACKS[locale];
  const ov = COMPACT_LOCALE_OVERRIDES[locale] || COMPACT_LOCALE_OVERRIDES_22[locale];
  if (ov) {
    return {
      officialPosterBadge: ov.badge,
      galleryEyebrow: ov.eyebrow,
      galleryHeadingTpl: ov.headingTpl,
      gallerySubTpl: `{venue}: {target} · {outfit}.`,
      targetPrefix: ov.targetPrefix,
      outfitPrefix: ov.outfitPrefix,
      targets: {
        couples_vip: ov.couples,
        singles_friends: ov.singles,
        over30_adults: ov.over30,
        families_kids: ov.families,
        young_clubbers: ov.young,
        fashion_international: ov.fashion,
      },
      outfits: {
        black_tie_gatsby: ov.blackTie,
        sequins_evening: ov.sequins,
        haute_couture: ov.couture,
        urban_reggaeton: ov.urban,
        techno_blackwear: ov.techno,
        thermal_bathrobe: ov.thermal,
        apres_ski_chalet: ov.ski,
        halloween_dark_glam: ov.halloween,
        smart_chic_aperitivo: ov.smart,
      },
      shots: ov.shots,
      posterDescTpl: `{h1} · {venue}: ${ov.badge}. ${ov.targetPrefix}: {target} · ${ov.outfitPrefix}: {outfit}.`,
      shotDescTpl: `{shot} — {h1} ({venue}): {target} · {outfit}.`,
    };
  }
  // For any fallback locale
  return {
    officialPosterBadge: `${locale.toUpperCase()} · Official Event Poster`,
    galleryEyebrow: 'VENUE ATMOSPHERE · INTERIORS & DRESS CODE',
    galleryHeadingTpl: `{venue} — Venue Atmosphere & Dress Code`,
    gallerySubTpl: `{venue}: {target} · {outfit}.`,
    targetPrefix: 'Guests',
    outfitPrefix: 'Dress Code',
    targets: PACKS.en.targets,
    outfits: PACKS.en.outfits,
    shots: PACKS.en.shots,
    posterDescTpl: `{h1} · {venue}: {target} · {outfit}.`,
    shotDescTpl: `{shot} — {h1} ({venue}): {target} · {outfit}.`,
  };
}

export function slugifySeoSegment(input: string, maxLen = 78): string {
  const translit = input
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/ß/g, 'ss')
    .replace(/æ/g, 'ae')
    .replace(/ø/g, 'o')
    .replace(/đ/g, 'd')
    .replace(/ł/g, 'l')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .replace(/-{2,}/g, '-');
  if (!translit) return 'milano-nightlife-seo';
  if (translit.length <= maxLen) return translit;
  const cut = translit.slice(0, maxLen);
  const lastDash = cut.lastIndexOf('-');
  return (lastDash > 24 ? cut.slice(0, lastDash) : cut).replace(/^-+|-+$/g, '');
}

export function inferTargetAndOutfit(params: {
  slug: string;
  venueName?: string;
  categorySlug?: string;
  music?: string;
  dressCode?: string;
  isHalloween?: boolean;
}): { target: TargetArchetype; outfit: OutfitArchetype } {
  const s = `${params.slug} ${params.venueName || ''} ${params.categorySlug || ''} ${params.music || ''} ${params.dressCode || ''}`.toLowerCase();
  // CAPODANNOAMILANO_2027_TARGET_START
  if (s.includes('dolce-luna') || s.includes('cascina-corten') || s.includes('stopesce')) return { target: 'families_kids', outfit: 'sequins_evening' };
  if (s.includes('rotonda-della-besana') || s.includes('rotonda besana') || s.includes('rotonda bistro')) return { target: 'couples_vip', outfit: 'black_tie_gatsby' };
  if (s.includes('serendepico') || s.includes('hierbas') || s.includes('il-fortino') || s.includes('il fortino')) return { target: 'couples_vip', outfit: 'haute_couture' };
  if (s.includes('caciara') || s.includes('piperita') || s.includes('farinami') || s.includes('stessa-direzione') || s.includes('stessa direzione')) return { target: 'singles_friends', outfit: 'sequins_evening' };
  if (s.includes('la-cantina-paderno') || s.includes('cantina paderno') || s.includes('new-york-lounge') || s.includes('new york lounge')) return { target: 'singles_friends', outfit: 'smart_chic_aperitivo' };
  if (s.includes('noir-club') || s.includes('noir club') || s.includes('noir lissone') || s.includes('nepentha')) return { target: 'over30_adults', outfit: 'sequins_evening' };
  if (s.includes('money-club') || s.includes('money club')) return { target: 'singles_friends', outfit: 'sequins_evening' };
  if (s.includes('autodromo')) return { target: 'couples_vip', outfit: 'black_tie_gatsby' };
  // CAPODANNOAMILANO_2027_TARGET_END
  if (s.includes('capogiro')) {
    return { target: 'over30_adults', outfit: 'sequins_evening' };
  }
  if (s.includes('qi-clubbing') || s.includes('qiclubbing') || s.includes('qi clubbing') || s.includes('vita-prive') || s.includes('vitaprive') || s.includes('vita prive')) {
    return { target: 'couples_vip', outfit: 'haute_couture' };
  }
  if (s.includes('hype-club') || s.includes('hypeclub') || s.includes('hype club') || s.includes('cortenuova')) {
    return { target: 'young_clubbers', outfit: 'urban_reggaeton' };
  }
  if ((s.includes('setai') && !s.includes('bobadilla')) || s.includes('tiky')) {
    return { target: 'fashion_international', outfit: 'sequins_evening' };
  }
  if (s.includes('zero-club') || s.includes('zeroclub') || s.includes('zero club')) {
    return { target: 'singles_friends', outfit: 'urban_reggaeton' };
  }
  if ((s.includes('number-one') || s.includes('numberone') || s.includes('number one')) && !s.includes('fenaroli')) {
    return { target: 'young_clubbers', outfit: 'sequins_evening' };
  }
  if (s.includes('aprica') || s.includes('world-winter-week') || s.includes('valmalenco') || s.includes('campanacci') || s.includes('bormio') || s.includes('orchidee')) {
    return { target: 'young_clubbers', outfit: 'apres_ski_chalet' };
  }
  if (s.includes('super-g') || s.includes('super g') || s.includes('cortina') || s.includes('cervinia') || s.includes('campiglio')) {
    return {
      target: s.includes('zangola') ? 'fashion_international' : 'couples_vip',
      outfit: s.includes('zangola') ? 'sequins_evening' : 'apres_ski_chalet',
    };
  }
  if (s.includes('the-box') || s.includes('courmayeur')) {
    return { target: 'fashion_international', outfit: 'sequins_evening' };
  }
  if (params.isHalloween || s.includes('halloween') || s.includes('muertos') || s.includes('vampir') || s.includes('streghe')) {
    return { target: 'fashion_international', outfit: 'halloween_dark_glam' };
  }
  if (s.includes('terme') || s.includes('aquaria') || s.includes('spa') || s.includes('bagni')) {
    return { target: 'couples_vip', outfit: 'thermal_bathrobe' };
  }
  if (s.includes('baita') || s.includes('motoslitta') || s.includes('livigno') || s.includes('mottolino') || s.includes('fiaccolata') || s.includes('bobbio')) {
    return { target: 'couples_vip', outfit: 'apres_ski_chalet' };
  }
  if (s.includes('famiglie') || s.includes('bambini') || s.includes('carlsberg')) {
    return { target: 'families_kids', outfit: s.includes('carlsberg') ? 'sequins_evening' : 'black_tie_gatsby' };
  }
  if (s.includes('tram-storico') || s.includes('atmosfera') || s.includes('castello') || s.includes('villa-') || s.includes('principe-di-savoia') || s.includes('gallia') || s.includes('scala') || s.includes('justme') || s.includes('gatsby') || s.includes('palace-grand-hotel-varese') || s.includes('backdoor') || s.includes('teatro-manzoni')) {
    return { target: 'couples_vip', outfit: 'black_tie_gatsby' };
  }
  if (s.includes('rooftop') || s.includes('terrazza') || s.includes('ceresio') || s.includes('voya') || s.includes('dome') || s.includes('armani') || s.includes('philipp') || s.includes('plein-hotel')) {
    return { target: 'fashion_international', outfit: 'haute_couture' };
  }
  if (s.includes('repvblic')) {
    return { target: 'fashion_international', outfit: 'sequins_evening' };
  }
  if (s.includes('bischeri')) {
    return { target: 'couples_vip', outfit: 'sequins_evening' };
  }
  if (s.includes('tom-the-ordinary-market') || s.includes('tom-milano') || s.includes('ordinary-market')) {
    return { target: 'fashion_international', outfit: 'sequins_evening' };
  }
  if (s.includes('capodanno-gate-milano') || s.includes('reggaeton') || s.includes('latino') || s.includes('perreo') || s.includes('dembow') || s.includes('ahynama') || s.includes('encanto') || s.includes('aria-club') || s.includes('the-club') || s.includes('hollywood') || s.includes('play-club') || s.includes('lime') || s.includes('mamacita')) {
    return { target: 'singles_friends', outfit: 'urban_reggaeton' };
  }
  if (s.includes('techno') || s.includes('amnesia') || s.includes('volt') || s.includes('gate') || s.includes('tempio') || s.includes('tunnel') || s.includes('masada') || s.includes('amelia') || s.includes('bolgia') || s.includes('duro') || s.includes('apophis')) {
    return { target: 'young_clubbers', outfit: 'techno_blackwear' };
  }
  if (s.includes('over-30') || s.includes('over-40') || s.includes('bobino') || s.includes('55-milano') || s.includes('55 milano') || s.includes('55-club') || s.includes('55 club') || s.includes('nepentha') || s.includes('blue-note') || s.includes('spirit-de-milan') || s.includes('gattopardo') || s.includes('mib')) {
    return { target: 'over30_adults', outfit: 'sequins_evening' };
  }
  return { target: 'singles_friends', outfit: 'sequins_evening' };
}

const VENUE_MASTER_KEYS: Record<string, [string, string, string, string]> = {
  'setai': ['setai-01', 'setai-02', 'setai-03', 'setai-04'],
  'capogiro': ['capogiro-01', 'capogiro-02', 'capogiro-03', 'capogiro-04'],
  'tiky': ['tiky-01', 'tiky-02', 'tiky-03', 'tiky-04'],
  'zeroclub': ['zeroclub-01', 'zeroclub-02', 'zeroclub-03', 'zeroclub-04'],
  'qiclubbing': ['qiclubbing-01', 'qiclubbing-02', 'qiclubbing-03', 'qiclubbing-04'],
  'numberone': ['numberone-01', 'numberone-02', 'numberone-03', 'numberone-04'],
  'vitaprive': ['vitaprive-01', 'vitaprive-02', 'vitaprive-03', 'vitaprive-04'],
  'hypeclub': ['hypeclub-01', 'hypeclub-02', 'hypeclub-03', 'hypeclub-04'],
  'justme': ['just-me-milano-torre-branca-01', 'just-me-milano-cena-01', 'just-me-milano-prive-01', 'just-me-milano-party-01'],
  'justme-nye': ['capodanno-justme-gatsby-01', 'capodanno-justme-gatsby-02', 'capodanno-justme-gatsby-03', 'capodanno-justme-gatsby-04'],
  'justme-garda': ['justme-garda-01', 'justme-garda-02', 'justme-garda-03', 'justme-garda-04'],
  'armani': ['armani-prive-real-01', 'armani-prive-real-02', 'armani-prive-real-03', 'armani-prive-real-04'],
  'radio-rooftop': ['radio-rooftop-real-01', 'radio-rooftop-real-03', 'radio-rooftop-real-04', 'radio-rooftop-bar-milano'],
  'atmosfera': ['atmosfera-real-01', 'atmosfera-real-02', 'atmosfera-real-03', 'atmosfera-real-04'],
  'teatro-manzoni': ['teatro-manzoni-real-01', 'teatro-manzoni-real-02', 'teatro-manzoni-real-03', 'teatro-manzoni-real-04'],
  'palace-varese': ['palace-varese-real-01', 'palace-varese-real-02', 'palace-varese-real-03', 'palace-varese-real-04'],
  'backdoor43': ['backdoor43-real-01', 'backdoor43-real-02', 'backdoor43-real-03', 'backdoor43-real-04'],
  'pineta': ['pineta-milano-cena-01', 'pineta-milano-party-01', 'pineta-milano-interior-03', 'pineta-milano-aperitivo-01'],
  'aria': ['aria-club-milano-interior-01', 'aria-club-milano-buffet-01', 'aria-club-milano-bar-01', 'aria-club-milano-garden-01'],
  'voya': ['voya-rooftop-milan-sala-04', 'voya-rooftop-milan-20f-01', 'voya-rooftop-milan-interior-01', 'voya-rooftop-milan-cucina-01'],
  '55-milano': ['fiftyfive-milano-interior-01', 'fiftyfive-milano-cena-01', 'fiftyfive-milano-lounge-01', 'fiftyfive-milano-dj-01'],
  'hollywood': ['hollywood-interior-01', 'hollywood-interior-02', 'hollywood-interior-03', 'hollywood-interior-04'],
  'the-club': ['the-club-milano-interior-01', 'the-club-milano-interior-03', 'the-club-milano-interior-05', 'the-club-milano-interior-07'],
  '11clubroom': ['11-clubroom-interior-01', '11-clubroom-interior-03', '11-clubroom-interior-05', '11-clubroom-interior-07'],
  'volt': ['volt-club-milano-interior-03', 'volt-club-milano-interior-04', 'volt-club-milano-interior-05', 'volt-club-milano-interior-06'],
  'magazzini': ['magazzini-generali-interior-01', 'magazzini-generali-interior-02', 'magazzini-generali-interior-04', 'magazzini-generali-interior-05'],
  'play-club': ['play-club-milano-interior-02', 'play-club-milano-interior-03', 'play-club-milano-interior-04', 'play-club-milano-interior-07'],
  'repvblic': ['repvblic-milano-interior-02', 'repvblic-milano-interior-03', 'repvblic-milano-interior-05', 'repvblic-milano-interior-07'],
  'bischeri': ['bischeri-milano-01', 'bischeri-milano-02', 'bischeri-milano-03', 'bischeri-milano-04'],
  'tom-the-ordinary-market': ['tom-milano-01', 'tom-milano-03', 'tom-milano-1', 'tom-milano-2'],
  'gate': ['gate-s02-architecture', 'gate-s04-tickets-aperitivo', 'gate-s05-vip-table-bottle', 'gate-s07-getting-there-exterior'],
  'gattopardo': ['gattopardo-interior-01', 'gattopardo-interior-02', 'gattopardo-interior-03', 'gattopardo-interior-04'],
  'apollo': ['apollo-milano-interior-01', 'apollo-milano-interior-02', 'apollo-milano-interior-03', 'apollo-milano-interior-04'],
  'terrazza-duomo-21': ['terrazza-duomo-21-real-01', 'terrazza-duomo-21-real-02', 'terrazza-mare-5f-real-03', 'terrazza-mare-5f-real-04'],
  'stk-milan': ['stk-milan-real-01', 'stk-milan-real-02', 'stk-milan-real-03', 'stk-milan-real-04'],
  'barchetta-como': ['barchetta-como-real-01', 'barchetta-como-real-02', 'barchetta-como-real-03', 'barchetta-como-real-04'],
  'terminus-como': ['terminus-como-real-01', 'terminus-como-real-02', 'terminus-como-real-03', 'terminus-como-real-04'],
  'palace-como': ['palace-como-real-01', 'palace-como-real-02', 'palace-como-real-03', 'palace-como-real-04'],
  'ceresio-7': ['ceresio-7-interior-01', 'ceresio-7-interior-02', 'ceresio-7-interior-03', 'ceresio-7-interior-06'],
  'mib': ['mib-milano-interior-01', 'mib-milano-interior-05', 'mib-milano-interior-06', 'mib-milano-interior-07'],
  'church-81': ['church-81-interior-01', 'church-81-interior-02', 'church-81-interior-03', 'church-81-interior-04'],
  'carlsberg-ol': ['carlsberg-ol-01', 'carlsberg-ol-02', 'carlsberg-ol-03', 'carlsberg-ol-04'],
  'il-marchese': ['il-marchese-01', 'il-marchese-02', 'il-marchese-03', 'il-marchese-04'],
  'frezza-milano': ['frezza-milano-01', 'frezza-milano-02', 'frezza-milano-03', 'frezza-milano-04'],
  'beach-garden': ['beach-garden-01', 'beach-garden-02', 'beach-garden-03', 'beach-garden-04'],
  'mood-live': ['mood-live-garden-01', 'mood-live-garden-02', 'mood-live-garden-03', 'mood-live-garden-04'],
  'terrazza-gallia': ['terrazza-gallia-01', 'terrazza-gallia-02', 'terrazza-gallia-03', 'terrazza-gallia-04'],
  'the-dome-milano': ['the-dome-milano-01', 'the-dome-milano-02', 'the-dome-milano-03', 'the-dome-milano-04'],
  // PRODUZIONE-A:master START
  'agriturismo-dolce-luna-milano': ["agriturismo-dolce-luna-milano-01", "agriturismo-dolce-luna-milano-02", "agriturismo-dolce-luna-milano-03", "agriturismo-dolce-luna-milano-04"],
  'albergo-terminus-como': ["albergo-terminus-como-01", "albergo-terminus-como-02", "albergo-terminus-como-03", "albergo-terminus-como-04"],
  'apophis-club-milano': ["apophis-club-milano-01", "apophis-club-milano-02", "apophis-club-milano-03", "apophis-club-milano-04"],
  'arco-della-pace-milano': ["arco-della-pace-milano-01", "arco-della-pace-milano-02", "arco-della-pace-milano-03", "arco-della-pace-milano-04"],
  'backdoor43-milano': ["backdoor43-milano-01", "backdoor43-milano-02", "backdoor43-milano-03", "backdoor43-milano-04"],
  'chalet-dei-rododendri-bormio': ["chalet-dei-rododendri-bormio-01", "chalet-dei-rododendri-bormio-02", "chalet-dei-rododendri-bormio-03", "chalet-dei-rododendri-bormio-04"],
  'base-milano-reale': ["base-milano-reale-01", "base-milano-reale-02", "base-milano-reale-03", "base-milano-reale-04"],
  'navigami-navigli-milano': ["navigami-navigli-milano-01", "navigami-navigli-milano-02", "navigami-navigli-milano-03", "navigami-navigli-milano-04"],
  'biko-milano': ["biko-milano-01", "biko-milano-02", "biko-milano-03", "biko-milano-04"],
  'black-hole-milano': ["black-hole-milano-01", "black-hole-milano-02", "black-hole-milano-03", "black-hole-milano-04"],
  'bloom-mezzago': ["bloom-mezzago-01", "bloom-mezzago-02", "bloom-mezzago-03", "bloom-mezzago-04"],
  'blue-note-milano': ["blue-note-milano-01", "blue-note-milano-02", "blue-note-milano-03", "blue-note-milano-04"],
  'bobadilla-dalmine': ["bobadilla-dalmine-01", "bobadilla-dalmine-02", "bobadilla-dalmine-03", "bobadilla-dalmine-04"],
  'bolgia-osio-sopra': ["bolgia-osio-sopra-01", "bolgia-osio-sopra-02", "bolgia-osio-sopra-03", "bolgia-osio-sopra-04"],
  'residence-le-orchidee-bormio': ["residence-le-orchidee-bormio-01", "residence-le-orchidee-bormio-02", "residence-le-orchidee-bormio-03", "residence-le-orchidee-bormio-04"],
  'caciara-milano-reale': ["caciara-milano-reale-01", "caciara-milano-reale-02", "caciara-milano-reale-03", "caciara-milano-reale-04"],
  'carroponte-sesto': ["carroponte-sesto-01", "carroponte-sesto-02", "carroponte-sesto-03", "carroponte-sesto-04"],
  'cascina-corten-milano': ["cascina-corten-milano-01", "cascina-corten-milano-02", "cascina-corten-milano-03", "cascina-corten-milano-04"],
  'castello-di-malpaga': ["castello-di-malpaga-01", "castello-di-malpaga-02", "castello-di-malpaga-03", "castello-di-malpaga-04"],
  'castello-sforzesco-milano': ["castello-sforzesco-milano-01", "castello-sforzesco-milano-02", "castello-sforzesco-milano-03", "castello-sforzesco-milano-04"],
  'ciq-milano': ["ciq-milano-01", "ciq-milano-02", "ciq-milano-03", "ciq-milano-04"],
  'circus-beatclub-brescia': ["circus-beatclub-brescia-01", "circus-beatclub-brescia-02", "circus-beatclub-brescia-03", "circus-beatclub-brescia-04"],
  'coco-beach-lonato': ["coco-beach-lonato-01", "coco-beach-lonato-02", "coco-beach-lonato-03", "coco-beach-lonato-04"],
  'cost-milano': ["cost-milano-01", "cost-milano-02", "cost-milano-03", "cost-milano-04"],
  'darsena-navigli-milano': ["darsena-navigli-milano-01", "darsena-navigli-milano-02", "darsena-navigli-milano-03", "darsena-navigli-milano-04"],
  'frezza-milano-reale': ["frezza-milano-reale-01", "frezza-milano-reale-02", "frezza-milano-reale-03", "frezza-milano-reale-04"],
  'principe-di-savoia-milano': ["principe-di-savoia-milano-01", "principe-di-savoia-milano-02", "principe-di-savoia-milano-03", "principe-di-savoia-milano-04"],
  'il-fortino-milano-reale': ["il-fortino-milano-reale-01", "il-fortino-milano-reale-02", "il-fortino-milano-reale-03", "il-fortino-milano-reale-04"],
  'il-marchese-milano': ["il-marchese-milano-01", "il-marchese-milano-02", "il-marchese-milano-03", "il-marchese-milano-04"],
  'jazz-cafe-milano': ["jazz-cafe-milano-01", "jazz-cafe-milano-02", "jazz-cafe-milano-03", "jazz-cafe-milano-04"],
  'juliette-cremona': ["juliette-cremona-01", "juliette-cremona-02", "juliette-cremona-03", "juliette-cremona-04"],
  'live-club-trezzo': ["live-club-trezzo-01", "live-club-trezzo-02", "live-club-trezzo-03", "live-club-trezzo-04"],
  'piazza-gae-aulenti-milano': ["piazza-gae-aulenti-milano-01", "piazza-gae-aulenti-milano-02", "piazza-gae-aulenti-milano-03", "piazza-gae-aulenti-milano-04"],
  'sheraton-milan-san-siro': ["sheraton-milan-san-siro-01", "sheraton-milan-san-siro-02", "sheraton-milan-san-siro-03", "sheraton-milan-san-siro-04"],
  'villa-fenaroli-rezzato': ["villa-fenaroli-rezzato-01", "villa-fenaroli-rezzato-02", "villa-fenaroli-rezzato-03", "villa-fenaroli-rezzato-04"],
  // PRODUZIONE-A:master END
  'the-beach-milano': ['the-beach-milano-01', 'the-beach-milano-02', 'the-beach-milano-03', 'the-beach-milano-04'],
  'zelig-cabaret': ['zelig-cabaret-01', 'zelig-cabaret-02', 'zelig-cabaret-03', 'zelig-cabaret-04'],
  'philipps': ['philipps-milano-01', 'philipps-milano-02', 'philipps-milano-03', 'philipps-milano-04'],
  'bobino': ['bobino-milano', 'bobino-milano-cena-01', 'bobino-milano-live-01', 'bobino-milano-party-01'],
  'fabrique': ['fabrique-milano', 'v-fabrique-2', 'fabrique-milano-03', 'fabrique-milano-04'],
  'alcatraz': ['alcatraz-milano', 'v-alcatraz-2', 'alcatraz-milano-03', 'alcatraz-milano-04'],
  'amnesia': ['amnesia-milano', 'v-amnesia-2', 'amnesia-milano-03', 'amnesia-milano-04'],
  'tempio': ['tempio-del-futuro-perduto-1', 'tempio-del-futuro-perduto-2', 'tempio-del-futuro-perduto-3', 'tempio-del-futuro-perduto-4'],
  'tunnel': ['tunnel-1', 'tunnel-2', 'tunnel-3', 'tunnel-4'],
  'magnolia': ['circolo-magnolia', 'circolo-magnolia-2', 'circolo-magnolia-3', 'circolo-magnolia-4'],
  'santeria': ['santeria-toscana-31', 'v-santeria-toscana-2', 'santeria-paladini-8', 'v-santeria-paladini-2'],
  'fabbrica': ['fabbrica-del-vapore-1', 'fabbrica-del-vapore-2', 'fabbrica-del-vapore-3', 'fabbrica-del-vapore-4'],
  'pelledoca': ['pelledoca-milano', 'pelledoca-milano-02', 'pelledoca-milano-03', 'pelledoca-milano-04'],
  'base-milano': ['base-milano-1', 'base-milano-2', 'base-milano-3', 'base-milano-4'],
  'arci-bellezza': ['arci-bellezza-milano', 'arci-bellezza-2', 'arci-bellezza-3', 'arci-bellezza-4'],
  'masada': ['masada-1', 'masada-2', 'masada-3', 'masada-4'],
  'tocqueville': ['tocqueville-13', 'tocqueville-13-02', 'tocqueville-13-03', 'tocqueville-13-04'],
  'spirit-de-milan': ['spirit-de-milan', 'spirit-de-milan-02', 'spirit-de-milan-03', 'spirit-de-milan-04'],
  'super-club': ['super-club-milano-01', 'super-club-milano-02', 'super-club-milano-03', 'super-club-milano-04'],
  // CAPODANNOAMILANO_2027_VMKEYS_START
  'noir-lissone': ['noir-lissone-01', 'noir-lissone-02', 'noir-lissone-03', 'noir-lissone-04'],
  'nepentha-milano': ['nepentha-milano-01', 'nepentha-milano-02', 'nepentha-milano-03', 'nepentha-milano-04'],
  'caciara-milano': ['caciara-milano-01', 'caciara-milano-02', 'caciara-milano-03', 'caciara-milano-04'],
  'piperita-milano': ['piperita-milano-01', 'piperita-milano-02', 'piperita-milano-03', 'piperita-milano-04'],
  'stopesce-agrate': ['stopesce-agrate-01', 'stopesce-agrate-02', 'stopesce-agrate-03', 'stopesce-agrate-04'],
  'la-cantina-paderno': ['la-cantina-paderno-01', 'la-cantina-paderno-02', 'la-cantina-paderno-03', 'la-cantina-paderno-04'],
  'money-club-milano': ['money-club-milano-01', 'money-club-milano-02', 'money-club-milano-03', 'money-club-milano-04'],
  'autodromo-monza': ['autodromo-monza-01', 'autodromo-monza-02', 'autodromo-monza-03', 'autodromo-monza-04'],
  'farinami-garden': ['farinami-garden-01', 'farinami-garden-02', 'farinami-garden-03', 'farinami-garden-04'],
  'stessa-direzione': ['stessa-direzione-01', 'stessa-direzione-02', 'stessa-direzione-03', 'stessa-direzione-04'],
  'rotonda-besana': ['rotonda-besana-01', 'rotonda-besana-02', 'rotonda-besana-03', 'rotonda-besana-04'],
  'il-fortino-milano': ['il-fortino-milano-01', 'il-fortino-milano-02', 'il-fortino-milano-03', 'il-fortino-milano-04'],
  'serendepico-milano': ['serendepico-milano-01', 'serendepico-milano-02', 'serendepico-milano-03', 'serendepico-milano-04'],
  'hierbas-milano': ['hierbas-milano-01', 'hierbas-milano-02', 'hierbas-milano-03', 'hierbas-milano-04'],
  'new-york-lounge': ['new-york-lounge-01', 'new-york-lounge-02', 'new-york-lounge-03', 'new-york-lounge-04'],
  'dolce-luna-milano': ['dolce-luna-milano-01', 'dolce-luna-milano-02', 'dolce-luna-milano-03', 'dolce-luna-milano-04'],
  'cascina-corten': ['cascina-corten-01', 'cascina-corten-02', 'cascina-corten-03', 'cascina-corten-04'],
  // CAPODANNOAMILANO_2027_VMKEYS_END
  'zangola-campiglio': ['zangola-campiglio-01', 'zangola-campiglio-02', 'zangola-campiglio-03', 'zangola-campiglio-04'],
  'aprica': ['capodanno-aprica-www-flow-01', 'capodanno-aprica-www-flow-02', 'capodanno-aprica-www-flow-03', 'capodanno-aprica-www-flow-04'],
  'terme': ['capodanno-terme-milano-flow-01', 'terme-villa-gala-flow-01', 'terme-alpine-snow-flow-01', 'ceresio-7-interior-01'],
  'baita': ['capodanno-baita-neve-flow-01', 'capodanno-aprica-www-flow-01', 'capodanno-aprica-www-flow-02', 'capodanno-aprica-www-flow-04'],
  'tram': ['atmosfera-real-01', 'atmosfera-real-02', 'terrazza-duomo-21-real-01', 'capodanno-tram-storico-flow-01'],
  'castello-villa': ['terme-villa-gala-flow-01', 'palace-varese-real-01', 'gattopardo-interior-01', 'castello-di-malpaga-01'],
  'piazza': ['terrazza-duomo-21-real-01', 'terrazza-duomo-21-real-02', 'castello-sforzesco-milano-01', 'piazza-gae-aulenti-milano-01'],
  'rooftop-generic': ['voya-rooftop-milan-20f-01', 'terrazza-duomo-21-real-01', 'ceresio-7-interior-01', 'radio-rooftop-real-01'],
  'dinner-show-generic': ['signorvino-gala-flow-01', 'bischeri-milano-01', 'fiftyfive-milano-cena-01', 'gattopardo-interior-02'],
};

export function selectMasterAssetKeys(slug: string, venueName = '', categorySlug = ''): [string, string, string, string] {
  const s = `${slug} ${venueName} ${categorySlug}`.toLowerCase();
  // PRODUZIONE-A:match START
  if (s.includes('dolce-luna')) return VENUE_MASTER_KEYS['agriturismo-dolce-luna-milano'];
  if (s.includes('terminus')) return VENUE_MASTER_KEYS['albergo-terminus-como'];
  if (s.includes('apophis')) return VENUE_MASTER_KEYS['apophis-club-milano'];
  if (s.includes('arco-della-pace-piazza')) return VENUE_MASTER_KEYS['arco-della-pace-milano'];
  if (s.includes('backdoor43-milano')) return VENUE_MASTER_KEYS['backdoor43-milano'];
  if (s.includes('baita-motoslitta')) return VENUE_MASTER_KEYS['chalet-dei-rododendri-bormio'];
  if (s.includes('base-milano')) return VENUE_MASTER_KEYS['base-milano-reale'];
  if (s.includes('battello-navigli')) return VENUE_MASTER_KEYS['navigami-navigli-milano'];
  if (s.includes('biko')) return VENUE_MASTER_KEYS['biko-milano'];
  if (s.includes('black-hole') || s.includes('black hole')) return VENUE_MASTER_KEYS['black-hole-milano'];
  if (s.includes('bloom')) return VENUE_MASTER_KEYS['bloom-mezzago'];
  if (s.includes('blue-note') || s.includes('blue note')) return VENUE_MASTER_KEYS['blue-note-milano'];
  if (s.includes('bobadilla')) return VENUE_MASTER_KEYS['bobadilla-dalmine'];
  if (s.includes('bolgia')) return VENUE_MASTER_KEYS['bolgia-osio-sopra'];
  if (s.includes('le-orchidee') || s.includes('le orchidee')) return VENUE_MASTER_KEYS['residence-le-orchidee-bormio'];
  if (s.includes('caciara')) return VENUE_MASTER_KEYS['caciara-milano-reale'];
  if (s.includes('carroponte') || s.includes('carro social')) return VENUE_MASTER_KEYS['carroponte-sesto'];
  if (s.includes('cascina-corten') || s.includes('cascina corten')) return VENUE_MASTER_KEYS['cascina-corten-milano'];
  if (s.includes('castello-di-malpaga') || s.includes('castello di malpaga')) return VENUE_MASTER_KEYS['castello-di-malpaga'];
  if (s.includes('castello-sforzesco')) return VENUE_MASTER_KEYS['castello-sforzesco-milano'];
  if (s.includes('ciq')) return VENUE_MASTER_KEYS['ciq-milano'];
  if (s.includes('circus-beatclub')) return VENUE_MASTER_KEYS['circus-beatclub-brescia'];
  if (s.includes('coco-beach') || s.includes('coco beach')) return VENUE_MASTER_KEYS['coco-beach-lonato'];
  if (s.includes('cost-22') || s.includes('cost milano')) return VENUE_MASTER_KEYS['cost-milano'];
  if (s.includes('darsena-navigli')) return VENUE_MASTER_KEYS['darsena-navigli-milano'];
  if (s.includes('frezza')) return VENUE_MASTER_KEYS['frezza-milano-reale'];
  if (s.includes('principe-di-savoia') || s.includes('principe di savoia')) return VENUE_MASTER_KEYS['principe-di-savoia-milano'];
  if (s.includes('il-fortino') || s.includes('fortino milano')) return VENUE_MASTER_KEYS['il-fortino-milano-reale'];
  if (s.includes('il-marchese') || s.includes('il marchese')) return VENUE_MASTER_KEYS['il-marchese-milano'];
  if (s.includes('jazz-cafe')) return VENUE_MASTER_KEYS['jazz-cafe-milano'];
  if (s.includes('juliette')) return VENUE_MASTER_KEYS['juliette-cremona'];
  if (s.includes('live-club-trezzo') || s.includes('live music club')) return VENUE_MASTER_KEYS['live-club-trezzo'];
  if (s.includes('gae-aulenti')) return VENUE_MASTER_KEYS['piazza-gae-aulenti-milano'];
  if (s.includes('sheraton')) return VENUE_MASTER_KEYS['sheraton-milan-san-siro'];
  if (s.includes('fenaroli')) return VENUE_MASTER_KEYS['villa-fenaroli-rezzato'];
  // PRODUZIONE-A:match END
  // CAPODANNOAMILANO_2027_SELECT_START
  if (s.includes('caciara')) return VENUE_MASTER_KEYS['caciara-milano'];
  if (s.includes('piperita')) return VENUE_MASTER_KEYS['piperita-milano'];
  if (s.includes('stopesce') || s.includes('agrate')) return VENUE_MASTER_KEYS['stopesce-agrate'];
  if (s.includes('cantina-paderno') || s.includes('cantina paderno')) return VENUE_MASTER_KEYS['la-cantina-paderno'];
  if (s.includes('farinami')) return VENUE_MASTER_KEYS['farinami-garden'];
  if (s.includes('money-club') || s.includes('money club')) return VENUE_MASTER_KEYS['money-club-milano'];
  if (s.includes('autodromo')) return VENUE_MASTER_KEYS['autodromo-monza'];
  if (s.includes('stessa-direzione') || s.includes('stessa direzione')) return VENUE_MASTER_KEYS['stessa-direzione'];
  if (s.includes('rotonda-della-besana') || s.includes('rotonda besana') || s.includes('rotonda bistro')) return VENUE_MASTER_KEYS['rotonda-besana'];
  if (s.includes('il-fortino') || s.includes('il fortino')) return VENUE_MASTER_KEYS['il-fortino-milano'];
  if (s.includes('serendepico')) return VENUE_MASTER_KEYS['serendepico-milano'];
  if (s.includes('hierbas')) return VENUE_MASTER_KEYS['hierbas-milano'];
  if (s.includes('new-york-lounge') || s.includes('new york lounge')) return VENUE_MASTER_KEYS['new-york-lounge'];
  if (s.includes('dolce-luna') || s.includes('dolce luna')) return VENUE_MASTER_KEYS['dolce-luna-milano'];
  if (s.includes('cascina-corten') || s.includes('cascina corten')) return VENUE_MASTER_KEYS['cascina-corten'];
  if (s.includes('noir-club') || s.includes('noir club') || s.includes('noir-lissone') || s.includes('noir lissone')) return VENUE_MASTER_KEYS['noir-lissone'];
  if (s.includes('nepentha')) return VENUE_MASTER_KEYS['nepentha-milano'];
  // CAPODANNOAMILANO_2027_SELECT_END
  if (s.includes('zangola')) return VENUE_MASTER_KEYS['zangola-campiglio'];
  if (
    s.includes('the-box') ||
    s.includes('courmayeur') ||
    s.includes('super-g') ||
    s.includes('super g') ||
    s.includes('cortina') ||
    s.includes('cervinia') ||
    s.includes('campiglio') ||
    s.includes('bormio') ||
    s.includes('orchidee') ||
    s.includes('valmalenco') ||
    s.includes('campanacci')
  ) {
    return VENUE_MASTER_KEYS['baita'];
  }
  if (s.includes('super-club') || s.includes('super club') || s.includes('superclub')) return VENUE_MASTER_KEYS['super-club'];
  if (s.includes('setai') && !s.includes('bobadilla')) return VENUE_MASTER_KEYS['setai'];
  if (s.includes('capogiro')) return VENUE_MASTER_KEYS['capogiro'];
  if (s.includes('tiky')) return VENUE_MASTER_KEYS['tiky'];
  if (s.includes('zero-club') || s.includes('zeroclub') || s.includes('zero club')) return VENUE_MASTER_KEYS['zeroclub'];
  if (s.includes('qi-clubbing') || s.includes('qiclubbing') || s.includes('qi clubbing')) return VENUE_MASTER_KEYS['qiclubbing'];
  if ((s.includes('number-one') || s.includes('numberone') || s.includes('number one')) && !s.includes('fenaroli')) return VENUE_MASTER_KEYS['numberone'];
  if (s.includes('vita-prive') || s.includes('vitaprive') || s.includes('vita prive')) return VENUE_MASTER_KEYS['vitaprive'];
  if (s.includes('hype-club') || s.includes('hypeclub') || s.includes('hype club') || s.includes('cortenuova')) return VENUE_MASTER_KEYS['hypeclub'];
  if (s.includes('aprica') || s.includes('world-winter-week')) return VENUE_MASTER_KEYS['aprica'];
  if (s.includes('garda-lake') || s.includes('desenzano') || s.includes('justme-garda')) return VENUE_MASTER_KEYS['justme-garda'];
  if (
    (s.includes('justme') || s.includes('just-me') || s.includes('torre-branca')) &&
    !s.includes('orthodox') &&
    !s.includes('ortodosso') &&
    (s.includes('capodanno') ||
      s.includes('new-year') ||
      s.includes('nochevieja') ||
      s.includes('nouvel-an') ||
      s.includes('silvester') ||
      s.includes('gatsby') ||
      s.includes('2026-12-31') ||
      s.includes('2027'))
  ) {
    return VENUE_MASTER_KEYS['justme-nye'];
  }
  if (s.includes('justme') || s.includes('just-me') || s.includes('torre-branca')) return VENUE_MASTER_KEYS['justme'];
  if (s.includes('armani')) return VENUE_MASTER_KEYS['armani'];
  if (s.includes('philipp') || s.includes('plein-hotel')) return VENUE_MASTER_KEYS['philipps'];
  if (s.includes('radio-rooftop') || s.includes('radio rooftop')) return VENUE_MASTER_KEYS['radio-rooftop'];
  if (s.includes('atmosfera') || s.includes('tram-storico') || s.includes('tram storico')) return VENUE_MASTER_KEYS['atmosfera'];
  if (s.includes('palace-grand-hotel-varese') || s.includes('palace grand hotel varese')) return VENUE_MASTER_KEYS['palace-varese'];
  if ((s.includes('backdoor43') || s.includes('backdoor 43')) && !s.includes('speakeasy-cocktail-bar')) return VENUE_MASTER_KEYS['backdoor43'];
  if ((s.includes('teatro-manzoni') || s.includes('teatro manzoni')) && !s.includes('carcano')) return VENUE_MASTER_KEYS['teatro-manzoni'];
  if (s.includes('pineta')) return VENUE_MASTER_KEYS['pineta'];
  if (s.includes('aria-club') || s.includes('v-aria')) return VENUE_MASTER_KEYS['aria'];
  if (s.includes('voya')) return VENUE_MASTER_KEYS['voya'];
  if (s.includes('55-milano') || s.includes('55 milano') || s.includes('55-club') || s.includes('55 club') || s.includes('cinquanta5') || s.includes('fiftyfive')) return VENUE_MASTER_KEYS['55-milano'];
  if (s.includes('hollywood')) return VENUE_MASTER_KEYS['hollywood'];
  if (s.includes('the-club') || s.includes('theclub')) return VENUE_MASTER_KEYS['the-club'];
  if (s.includes('11clubroom') || s.includes('11-clubroom')) return VENUE_MASTER_KEYS['11clubroom'];
  if (s.includes('volt')) return VENUE_MASTER_KEYS['volt'];
  if (s.includes('magazzini')) return VENUE_MASTER_KEYS['magazzini'];
  if (s.includes('play-club')) return VENUE_MASTER_KEYS['play-club'];
  if (s.includes('repvblic')) return VENUE_MASTER_KEYS['repvblic'];
  if (s.includes('bischeri')) return VENUE_MASTER_KEYS['bischeri'];
  if (s.includes('tom-the-ordinary-market') || s.includes('tom-milano') || s.includes('ordinary-market')) return VENUE_MASTER_KEYS['tom-the-ordinary-market'];
  if (s.includes('gattopardo')) return VENUE_MASTER_KEYS['gattopardo'];
  if (s.includes('apollo')) return VENUE_MASTER_KEYS['apollo'];
  if (s.includes('terrazza-duomo') || s.includes('terrazza-21') || s.includes('terrazza-mare')) return VENUE_MASTER_KEYS['terrazza-duomo-21'];
  if (s.includes('stk-milan') || s.includes('stk milan')) return VENUE_MASTER_KEYS['stk-milan'];
  if (s.includes('barchetta')) return VENUE_MASTER_KEYS['barchetta-como'];
  if (s.includes('terminus')) return VENUE_MASTER_KEYS['terminus-como'];
  if (s.includes('palace-hotel-como') || s.includes('palace hotel como')) return VENUE_MASTER_KEYS['palace-como'];
  if (s.includes('ceresio')) return VENUE_MASTER_KEYS['ceresio-7'];
  if (s.includes('mib')) return VENUE_MASTER_KEYS['mib'];
  if (s.includes('church')) return VENUE_MASTER_KEYS['church-81'];
  if (s.includes('carlsberg')) return VENUE_MASTER_KEYS['carlsberg-ol'];
  if (s.includes('il-marchese') || s.includes('il marchese')) return VENUE_MASTER_KEYS['il-marchese'];
  if (s.includes('frezza')) return VENUE_MASTER_KEYS['frezza-milano'];
  if (s.includes('beach-garden') || s.includes('beach garden') || s.includes('le-jardin') || s.includes('le jardin')) return VENUE_MASTER_KEYS['beach-garden'];
  if (s.includes('mood-live') || s.includes('mood live') || s.includes('garden-club') || s.includes('garden club')) return VENUE_MASTER_KEYS['mood-live'];
  if (s.includes('terrazza-gallia') || s.includes('gallia')) return VENUE_MASTER_KEYS['terrazza-gallia'];
  if (s.includes('the-dome') || s.includes('the dome')) return VENUE_MASTER_KEYS['the-dome-milano'];
  if (s.includes('the-beach') || s.includes('the beach')) return VENUE_MASTER_KEYS['the-beach-milano'];
  if (s.includes('zelig')) return VENUE_MASTER_KEYS['zelig-cabaret'];
  if (s.includes('fabrique')) return VENUE_MASTER_KEYS['fabrique'];
  if (s.includes('alcatraz')) return VENUE_MASTER_KEYS['alcatraz'];
  if (s.includes('amnesia')) return VENUE_MASTER_KEYS['amnesia'];
  if (s.includes('gate-milano') || s.includes('gate milano') || s.includes('v-gate') || /\bgate\b/.test(s)) return VENUE_MASTER_KEYS['gate'];
  if (s.includes('tempio')) return VENUE_MASTER_KEYS['tempio'];
  if (s.includes('tunnel')) return VENUE_MASTER_KEYS['tunnel'];
  if (s.includes('magnolia')) return VENUE_MASTER_KEYS['magnolia'];
  if (s.includes('santeria')) return VENUE_MASTER_KEYS['santeria'];
  if (s.includes('incantami') || s.includes('signorvino') || s.includes('spaccanapoli')) return VENUE_MASTER_KEYS['dinner-show-generic'];
  if (s.includes('fabbrica')) return VENUE_MASTER_KEYS['fabbrica'];
  if (s.includes('pelledoca')) return VENUE_MASTER_KEYS['pelledoca'];
  if (s.includes('base-milano') || s.includes('base milano') || s.includes('v-base')) return VENUE_MASTER_KEYS['base-milano'];
  if (s.includes('arci-bellezza')) return VENUE_MASTER_KEYS['arci-bellezza'];
  if (s.includes('masada') || s.includes('amelia') || s.includes('duro') || s.includes('arca') || s.includes('dopo-space') || s.includes('department-184')) return VENUE_MASTER_KEYS['masada'];
  if (s.includes('tocqueville')) return VENUE_MASTER_KEYS['tocqueville'];
  if (s.includes('bobino')) return VENUE_MASTER_KEYS['bobino'];
  if (s.includes('spirit-de-milan')) return VENUE_MASTER_KEYS['spirit-de-milan'];
  if (s.includes('terme') || s.includes('aquaria') || s.includes('spa')) return VENUE_MASTER_KEYS['terme'];
  if (s.includes('baita') || s.includes('motoslitta') || s.includes('livigno') || s.includes('fiaccolata')) return VENUE_MASTER_KEYS['baita'];
  if (s.includes('tram') || s.includes('atmosfera') || s.includes('battello')) return VENUE_MASTER_KEYS['tram'];
  if (s.includes('castello') || s.includes('villa') || s.includes('principe') || s.includes('hotel')) return VENUE_MASTER_KEYS['castello-villa'];
  if (s.includes('piazza') || s.includes('duomo') || s.includes('darsena') || s.includes('arco-della-pace')) return VENUE_MASTER_KEYS['piazza'];
  if (s.includes('rooftop') || s.includes('dome')) return VENUE_MASTER_KEYS['rooftop-generic'];
  return VENUE_MASTER_KEYS['dinner-show-generic'];
}

export function getCapodannoOfficialPosterSrc(eventSlug: string): string {
  return `/images/events/capodanno-2027-posters/${eventSlug}.webp`;
}

export interface SeoImageItem {
  src: string;
  title: string;
  alt: string;
  description: string;
  anchorHeading: string;
  targetBadge: string;
  outfitBadge: string;
  shotLabel: string;
  assetKey: string;
}

export interface SeoEventUxTier {
  id: string;
  zoneLabel: string;
  totalEur: number;
  guestsRange: string;
  perPersonRange: string;
  included: string;
  waUrl: string;
}

export interface SeoEventUxPack {
  tldr: {
    badge: string;
    heading: string;
    items: Array<{ label: string; value: string }>;
  };
  formulaCtaLabel: string;
  vipCalc: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    tiers: [SeoEventUxTier, SeoEventUxTier, SeoEventUxTier, SeoEventUxTier];
    upsellTitle: string;
    upsellBody: string;
    ctaBtn: string;
    waDefaultUrl: string;
  };
  dressChecker: {
    heading: string;
    okTitle: string;
    okItems: [string, string, string];
    noTitle: string;
    noItems: [string, string, string];
  };
  logistics: {
    heading: string;
    items: [
      { label: string; text: string },
      { label: string; text: string },
      { label: string; text: string },
    ];
  };
  privateParties: {
    badge: string;
    heading: string;
    body: string;
    ctaLabel: string;
    waUrl: string;
  };
  nightFinder: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    steps: [
      { title: string; chips: Array<{ label: string; href: string }> },
      { title: string; chips: Array<{ label: string; href: string }> },
      { title: string; chips: Array<{ label: string; href: string }> },
    ];
    waCtaLabel: string;
    waUrl: string;
  };
}

export interface SeoEventImagePack {
  eyebrow: string;
  sectionHeading: string;
  sectionSubtitle: string;
  targetPrefix: string;
  outfitPrefix: string;
  targetLabel: string;
  outfitLabel: string;
  poster: {
    src: string;
    title: string;
    alt: string;
    description: string;
    badgeLabel: string;
  };
  /** Vuota solo con `hideGallery`. */
  gallery: SeoImageItem[];
  schemaImages: Array<{
    '@type': 'ImageObject';
    url: string;
    contentUrl: string;
    name: string;
    caption: string;
    description: string;
  } & ImageRightsFields>;
  ux: SeoEventUxPack;
}

const UX_COPY_BY_LOCALE: Record<string, {
  tldrBadge: string;
  tldrHeadingTpl: string;
  tldrLabels: [string, string, string, string, string];
  tldrPricesVal: string;
  tldrConciergeVal: string;
  formulaCta: string;
  vipEyebrow: string;
  vipHeadingTpl: string;
  vipSub: string;
  vipZones: [string, string, string, string];
  vipInclusions: [string, string, string, string];
  upsellTitle: string;
  upsellBody: string;
  vipCtaBtn: string;
  dressHeadingTpl: string;
  dressOkTitle: string;
  dressOkExtra1: string;
  dressOkExtra2: string;
  dressNoTitle: string;
  dressNoItems: [string, string, string];
  logHeadingTpl: string;
  logLabels: [string, string, string];
  logTexts: [string, string, string];
  privBadge: string;
  privHeadingTpl: string;
  privBody: string;
  privCta: string;
  nfEyebrow: string;
  nfHeading: string;
  nfSub: string;
  nfSteps: [string, string, string];
  nfChips1: [string, string, string, string];
  nfChips2: [string, string, string, string];
  nfChips3: [string, string, string];
  nfWaCta: string;
}> = {
  it: {
    tldrBadge: 'IN SINTESI · 5 PUNTI CHIAVE DELL’EVENTO',
    tldrHeadingTpl: '{h1} - Guida Rapida & Riepilogo Ufficiale',
    tldrLabels: ['1. Pubblico & Età', '2. Musica & Format', '3. Dress Code & Outfit', '4. Formule & Tavoli VIP', '5. Concierge Ufficiale Diretto'],
    tldrPricesVal: 'Lista / Prevendita Salta-Fila · Tavolo VIP da €300 (6–8 ospiti, ~€38–€50 a persona con bottiglie incluse)',
    tldrConciergeVal: 'WhatsApp +39 351 912 7047 · WWW.NIGHTLIFEMILAN.COM (Zero commissioni d’agenzia)',
    formulaCta: 'Prenota questa formula su WhatsApp →',
    vipEyebrow: 'CALCOLATORE PREVENTIVO TAVOLO VIP & BOTTIGLIE',
    vipHeadingTpl: 'Calcola il Costo a Persona del Tavolo VIP - {venue}',
    vipSub: 'Dividi il tavolo con il tuo gruppo: ingresso prioritario salta-fila immediato, tavolo riservato tutta la notte e 100% dell’importo convertito in bottiglie servite al tavolo.',
    vipZones: ['Tavolo Pista / Dancefloor', 'Tavolo Privé Rialzato', 'Tavolo Super Privé VIP', 'Tavolo Console DJ / Backstage'],
    vipInclusions: [
      '1 Bottiglia Superalcolico o Champagne + 6–8 Pass Salta-Fila',
      '2 Bottiglie Premium o 1 Magnum + 8–10 Pass VIP & Hostess',
      'Dom Pérignon / Bottiglie Luxury + 10–12 Pass Super Privé',
      'Postazione Esclusiva Console DJ + Bottle Show Scenografico (12–15 Pass)',
    ],
    upsellTitle: 'Perché in 6 o più amici il Tavolo VIP conviene più dell’ingresso singolo?',
    upsellBody: 'Tra biglietto o ingresso in lista (€20–€30), guardaroba e secondo drink al bar (€15–€20), spendi già €40–€50 a testa facendo coda all’ingresso e restando in piedi. Con un Tavolo VIP da €300 diviso in 6–8 amici spendi la stessa cifra (€38–€50 a persona), entri subito dal varco VIP senza fila e hai seduta riservata con bottiglie al tavolo tutta la notte.',
    vipCtaBtn: 'Blocca Preventivo Tavolo VIP su WhatsApp (+39 351 912 7047) →',
    dressHeadingTpl: 'Controllo Rapido Dress Code & Selezione all’Ingresso - {venue}',
    dressOkTitle: '✅ Outfit Consigliato (Ingresso Agevolato)',
    dressOkExtra1: 'Camicia, Blazer sartoriale o Abito da sera curato con calzature eleganti',
    dressOkExtra2: 'Gruppi misti uomo/donna o prenotazione nominale confermata via Concierge WhatsApp',
    dressNoTitle: '❌ Da Evitare (Rischio Rimbalzo alla Porta)',
    dressNoItems: [
      'Tute sportive, pantaloncini, abbigliamento da palestra o felpe tecniche',
      'Cappellini con visiera, marsupi sportivi a tracolla o calzature da spiaggia',
      'Gruppi numerosi di soli uomini privi di tavolo VIP riservato',
    ],
    logHeadingTpl: 'Logistica Notturna: Come Arrivare & Rientro alle 04:00 - {venue}',
    logLabels: ['Metro & Linee Notturne ATM', 'Taxi Ufficiali & NCC', 'Parcheggio & Viabilità'],
    logTexts: [
      'Linee M1/M2/M3/M4/M5 fino alle 00:30 + Rete Notturna ATM (NM1, NM2, NM3, NM4 e N25/N26 sui Navigli/Garibaldi) attiva tutta la notte.',
      'Posteggio Taxi ufficiale a 100m dal locale (Radiotaxi 02 4040 / 02 6969 / 02 8585) o prenotazione anticipata tramite Concierge.',
      'Garage custoditi H24 nelle vie adiacenti; attenzione ai varchi elettronici ZTL e Area C se arrivi in auto.',
    ],
    privBadge: 'FESTE DI LAUREA · COMPLEANNI · EVENTI AZIENDALI · FUORISALONE & FASHION WEEK',
    privHeadingTpl: 'Feste di Laurea, Compleanni, Addii al Nubilato/Celibato & Corporate da {venue}',
    privBody: 'Organizzi una Festa di Laurea, un 18°/30° Compleanno o un Evento Aziendale durante Milano Fashion Week, Design Week / Fuorisalone o GP F1 Monza? Pacchetti dedicati con area Privé riservata, aperitivo royal o cena, servizio torta, bottiglie personalizzate e lista ospiti dedicata.',
    privCta: 'Richiedi Preventivo Festa / Laurea su WhatsApp →',
    nfEyebrow: 'SELETTORE GUIDATO SERATA MILANO IN 3 CLICK',
    nfHeading: 'Trova la Tua Serata Perfetta a Milano in 3 Click',
    nfSub: 'Filtra per data, genere musicale o formula d’ingresso oppure chiedi consiglio immediato su WhatsApp.',
    nfSteps: ['1. Quando vuoi uscire?', '2. Che musica e atmosfera cerchi?', '3. Quale formula preferisci?'],
    nfChips1: ['Stasera a Milano', 'Questo Weekend', 'Speciale Halloween 2026', 'Capodanno 2027 (129 Eventi)'],
    nfChips2: ['House, Rooftop & Luxury', 'Hip-Hop, Reggaeton & Urban', 'Techno & Electronic Club', 'Cena Cantata & Over 30'],
    nfChips3: ['Lista & Biglietti Salta-Fila', 'Aperitivo Royal con Tavolo', 'Tavolo VIP Privé & Bottiglie'],
    nfWaCta: 'Fatti Consigliare in 60 Secondi su WhatsApp (+39 351 912 7047) →',
  },
  en: {
    tldrBadge: 'TL;DR · 5 KEY EVENT ESSENTIALS',
    tldrHeadingTpl: '{h1} - Quick Summary & Official Booking Guide',
    tldrLabels: ['1. Target Crowd & Age', '2. Music & Format', '3. Dress Code & Outfit', '4. Tickets & VIP Tables', '5. Official Direct Concierge'],
    tldrPricesVal: 'Guest List / Skip-the-Line Tickets · VIP Tables from €300 (6–8 guests, ~€38–€50/person with bottle credit included)',
    tldrConciergeVal: 'WhatsApp +39 351 912 7047 · WWW.NIGHTLIFEMILAN.COM (Zero agency markup)',
    formulaCta: 'Book this package on WhatsApp →',
    vipEyebrow: 'INTERACTIVE VIP TABLE & BOTTLE SPLITTER',
    vipHeadingTpl: 'Calculate Your Per-Person VIP Table Cost - {venue}',
    vipSub: 'Split a VIP table with your group: instant skip-the-line VIP entry, reserved seating all night, and 100% of the table minimum spent on bottles.',
    vipZones: ['Dancefloor VIP Table', 'Elevated Privé Table', 'Super Privé VIP Table', 'DJ Console / Backstage Table'],
    vipInclusions: [
      '1 Premium Spirit or Champagne Bottle + 6–8 Skip-the-Line VIP Passes',
      '2 Premium Bottles or 1 Magnum + 8–10 VIP Passes & Hostess Escort',
      'Dom Pérignon / Luxury Bottles + 10–12 Super Privé Passes',
      'Prime DJ Booth Table + Show Parade Service (12–15 VIP Passes)',
    ],
    upsellTitle: 'Why a VIP Table Is Smarter Than Individual Tickets for Groups of 6+',
    upsellBody: 'Between standard entry (€20–€30), coat check, and a second drink at the bar (€15–€20), you already spend €40–€50 per person while standing in line. Splitting a €300 VIP Table among 6–8 friends costs the exact same (€38–€50/person) and gives you instant VIP door entry, reserved seating, and bottle service all night.',
    vipCtaBtn: 'Lock In This VIP Table Quote on WhatsApp (+39 351 912 7047) →',
    dressHeadingTpl: 'Quick Dress Code & Door Policy Checker - {venue}',
    dressOkTitle: '✅ Approved & Recommended Outfit (Smooth Door Entry)',
    dressOkExtra1: 'Collared shirt, tailored blazer, cocktail dress, or polished eveningwear with dress shoes',
    dressOkExtra2: 'Balanced mixed-gender groups or confirmed nominal reservation via WhatsApp Concierge',
    dressNoTitle: '❌ Avoid at the Door (High Risk of Refusal)',
    dressNoItems: [
      'Tracksuits, gym shorts, athletic hoodies, or activewear',
      'Baseball caps, sporty crossbody bags, or flip-flops/slides',
      'Large all-male groups arriving late without a confirmed VIP Table reservation',
    ],
    logHeadingTpl: 'Night Logistics: Getting There & 04:00 AM Return - {venue}',
    logLabels: ['Metro & ATM Night Lines', 'Official Taxis & Chauffeur', 'Parking & ZTL Cameras'],
    logTexts: [
      'Metro M1/M2/M3/M4/M5 until 00:30 + ATM Night Buses (NM1, NM2, NM3, NM4) running all night on weekends.',
      'Official Taxi stand within 100m (Radiotaxi +39 02 4040 / +39 02 6969 / +39 02 8585) or private chauffeur via Concierge.',
      '24h guarded parking garages nearby; watch out for Milan Area C and night ZTL camera zones if driving.',
    ],
    privBadge: 'GRADUATION PARTIES · BIRTHDAYS · CORPORATE EVENTS · FASHION & DESIGN WEEK',
    privHeadingTpl: 'Graduation Parties, Birthdays, Bachelorette/Bachelor & Corporate Events at {venue}',
    privBody: 'Planning a Graduation Party (Festa di Laurea), 18th/30th Birthday, or Corporate Afterparty during Milan Fashion Week, Design Week / Fuorisalone, or Monza F1 GP? Custom packages with private area, royal aperitivo or dinner, cake service, and bottle parades.',
    privCta: 'Request Private Party / Corporate Quote on WhatsApp →',
    nfEyebrow: '3-CLICK MILAN NIGHT FINDER',
    nfHeading: 'Find Your Ideal Night Out in Milan in 3 Clicks',
    nfSub: 'Filter by night, music vibe, or entry formula - or message our 24/7 WhatsApp Concierge for an instant match.',
    nfSteps: ['1. When are you going out?', '2. What music & vibe do you want?', '3. Preferred entry formula?'],
    nfChips1: ['Tonight in Milan', 'This Weekend', 'Halloween 2026 Special', 'New Year’s Eve 2027 (129 Events)'],
    nfChips2: ['House, Rooftop & Luxury', 'Hip-Hop, Reggaeton & Urban', 'Techno & Electronic Club', 'Dinner Show & 30+ Crowd'],
    nfChips3: ['Guest List & Tickets', 'Royal Aperitivo Table', 'VIP Privé Table & Bottles'],
    nfWaCta: 'Get a Tailored Club Match in 60s on WhatsApp (+39 351 912 7047) →',
  },
};

function buildSeoEventUxPack(params: {
  locale: string;
  eventSlug: string;
  venueName: string;
  h1: string;
  targetLabel: string;
  outfitLabel: string;
  music?: string;
}): SeoEventUxPack {
  const loc = params.locale;
  const locCode: LocaleCode = isEnabledLocale(loc) ? loc : 'en';
  const base = UX_COPY_BY_LOCALE[loc] || getUxCopyForLocale35(loc, UX_COPY_BY_LOCALE.en) || UX_COPY_BY_LOCALE.en;
  const prefix = locCode === 'en' ? '' : `/${locCode}`;
  const capHubHref = `${prefix}/events/${(CAPODANNO_NAVIGATION[locCode as keyof typeof CAPODANNO_NAVIGATION] || CAPODANNO_NAVIGATION.en).slug}`;
  const halHubHref = locCode === 'it' ? '/it/events/eventi-halloween-milano-2026' : `${prefix}/events/halloween-events-in-milan-2026`;
  const eventPagePath = `${prefix}/${getLocalizedDir35('events', locCode)}/${getLocalizedEventSlug35(params.eventSlug, locCode)}`;
  const mkWa = (context: string) => getConciergeBookingUrl(locCode, context, eventPagePath);

  const tiers: [SeoEventUxTier, SeoEventUxTier, SeoEventUxTier, SeoEventUxTier] = [
    {
      id: 'dancefloor',
      zoneLabel: base.vipZones[0],
      totalEur: 300,
      guestsRange: '6–8 pax',
      perPersonRange: '€38 – €50 / pax',
      included: base.vipInclusions[0],
      waUrl: mkWa(`${base.vipZones[0]} (€300 · 6-8 pax) · ${params.h1} · ${params.venueName}`),
    },
    {
      id: 'prive',
      zoneLabel: base.vipZones[1],
      totalEur: 600,
      guestsRange: '8–10 pax',
      perPersonRange: '€60 – €75 / pax',
      included: base.vipInclusions[1],
      waUrl: mkWa(`${base.vipZones[1]} (€600 · 8-10 pax) · ${params.h1} · ${params.venueName}`),
    },
    {
      id: 'super-prive',
      zoneLabel: base.vipZones[2],
      totalEur: 1000,
      guestsRange: '10–12 pax',
      perPersonRange: '€85 – €100 / pax',
      included: base.vipInclusions[2],
      waUrl: mkWa(`${base.vipZones[2]} (€1.000 · 10-12 pax) · ${params.h1} · ${params.venueName}`),
    },
    {
      id: 'console',
      zoneLabel: base.vipZones[3],
      totalEur: 1500,
      guestsRange: '12–15 pax',
      perPersonRange: '€100 – €125 / pax',
      included: base.vipInclusions[3],
      waUrl: mkWa(`${base.vipZones[3]} (€1.500 · 12-15 pax) · ${params.h1} · ${params.venueName}`),
    },
  ];

  return {
    tldr: {
      badge: base.tldrBadge,
      heading: base.tldrHeadingTpl.replace('{h1}', params.h1),
      items: [
        { label: base.tldrLabels[0], value: params.targetLabel },
        { label: base.tldrLabels[1], value: params.music || base.nfChips2[0] },
        { label: base.tldrLabels[2], value: params.outfitLabel },
        { label: base.tldrLabels[3], value: base.tldrPricesVal },
        { label: base.tldrLabels[4], value: base.tldrConciergeVal },
      ],
    },
    formulaCtaLabel: base.formulaCta,
    vipCalc: {
      eyebrow: base.vipEyebrow,
      heading: base.vipHeadingTpl.replace('{venue}', params.venueName),
      subtitle: base.vipSub,
      tiers,
      upsellTitle: base.upsellTitle,
      upsellBody: base.upsellBody,
      ctaBtn: base.vipCtaBtn,
      waDefaultUrl: mkWa(`VIP Table Quote · ${params.h1} · ${params.venueName}`),
    },
    dressChecker: {
      heading: base.dressHeadingTpl.replace('{venue}', params.venueName),
      okTitle: base.dressOkTitle,
      okItems: [params.outfitLabel, base.dressOkExtra1, base.dressOkExtra2],
      noTitle: base.dressNoTitle,
      noItems: base.dressNoItems,
    },
    logistics: (() => {
      const hay = `${params.eventSlug} ${params.venueName}`.toLowerCase();
      const isAlpine =
        hay.includes('courmayeur') ||
        hay.includes('the-box') ||
        hay.includes('campiglio') ||
        hay.includes('zangola') ||
        hay.includes('super-g') ||
        hay.includes('super g') ||
        hay.includes('cervinia') ||
        hay.includes('cortina') ||
        hay.includes('faloria') ||
        hay.includes('bormio') ||
        hay.includes('orchidee') ||
        hay.includes('valmalenco') ||
        hay.includes('campanacci') ||
        hay.includes('aprica') ||
        hay.includes('livigno');
      if (isAlpine) {
        const isItLoc = locCode === 'it';
        return {
          heading: base.logHeadingTpl.replace('{venue}', params.venueName),
          items: [
            {
              label: isItLoc ? 'Viabilità Alpina, Autostrade & Catene' : 'Alpine Highways & Winter Tires',
              text: isItLoc
                ? 'Accesso stradale alpino (A5 Monte Bianco per Courmayeur/Cervinia, SS36+SS38 Valtellina per Bormio/Valmalenco/Aprica, A22/SS239 per Campiglio, A27/SS51 per Cortina): pneumatici invernali o catene a bordo obbligatori.'
                : 'Alpine road access (A5 Mont Blanc for Courmayeur/Cervinia, SS36+SS38 Valtellina for Bormio/Valmalenco/Aprica, A22/SS239 for Campiglio, A27/SS51 for Cortina): winter tires or snow chains mandatory.',
            },
            {
              label: isItLoc ? 'Funivie, Gatto delle Nevi & Navette' : 'Cableways, Snowcat & Shuttle Transfers',
              text: isItLoc
                ? 'Verifica gli orari di risalita dedicati (Funivia Faloria a Cortina, Gatto delle Nevi da Cretaz a Cervinia, Funivia Snow Eagle a Chiesa in Valmalenco) o richiedi transfer NCC/navetta su WhatsApp +39 351 912 7047.'
                : 'Check dedicated mountain transfers (Faloria cableway in Cortina, Cretaz snowcat in Cervinia, Snow Eagle cableway in Valmalenco) or arrange private shuttle/NCC via WhatsApp Concierge +39 351 912 7047.',
            },
            {
              label: isItLoc ? 'Parcheggi in Quota & Documento' : 'Resort Parking & Physical ID',
              text: isItLoc
                ? 'Parcheggi dedicati presso le stazioni di partenza o i club alpini; porta sempre un documento d’identità fisico originale con foto (21+ allo Zangola Club).'
                : 'Dedicated resort and club parking areas available; bring a valid physical photo ID at entry (strict 21+ at Zangola Club).',
            },
          ] as [{ label: string; text: string }, { label: string; text: string }, { label: string; text: string }],
        };
      }
      const isBgBs =
        (hay.includes('setai') && !hay.includes('bobadilla')) ||
        hay.includes('capogiro') ||
        hay.includes('tiky') ||
        hay.includes('zero-club') ||
        hay.includes('zero club') ||
        hay.includes('qi-clubbing') ||
        hay.includes('qi clubbing') ||
        hay.includes('vita-prive') ||
        hay.includes('vita prive') ||
        hay.includes('hype-club') ||
        hay.includes('hype club') ||
        hay.includes('cortenuova') ||
        hay.includes('bolgia') ||
        hay.includes('bobadilla') ||
        hay.includes('movie-club') ||
        hay.includes('movie club') ||
        hay.includes('noir') ||
        ((hay.includes('number-one') || hay.includes('number one')) && !hay.includes('fenaroli'));
      if (!isBgBs) {
        return {
          heading: base.logHeadingTpl.replace('{venue}', params.venueName),
          items: [
            { label: base.logLabels[0], text: base.logTexts[0] },
            { label: base.logLabels[1], text: base.logTexts[1] },
            { label: base.logLabels[2], text: base.logTexts[2] },
          ] as [{ label: string; text: string }, { label: string; text: string }, { label: string; text: string }],
        };
      }
      const isItLoc = locCode === 'it';
      return {
        heading: base.logHeadingTpl.replace('{venue}', params.venueName),
        items: [
          {
            label: isItLoc ? 'Autostrada A4 & Aeroporto BGY' : 'A4 Motorway & BGY Airport',
            text: isItLoc
              ? 'Accesso rapido dai caselli A4 Dalmine, Bergamo / Orio al Serio BGY, Seriate o Rovato (35–55 min da Milano Est senza varchi Area C).'
              : 'Fast highway access via A4 exits Dalmine, Bergamo / BGY Airport, Seriate, or Rovato (35–55 min east of Milan, zero Area C ZTL cameras).',
          },
          {
            label: isItLoc ? 'Taxi Provinciali & Transfer NCC' : 'Official Taxis & Private Van / NCC',
            text: isItLoc
              ? 'Radiotaxi Bergamo (+39 035 4519090), Radiotaxi Brescia (+39 030 35111) oppure van NCC per gruppi coordinato via Concierge WhatsApp +39 351 912 7047.'
              : 'Bergamo Taxi (+39 035 4519090), Brescia Taxi (+39 030 35111), or private group van/NCC arranged via WhatsApp Concierge +39 351 912 7047.',
          },
          {
            label: isItLoc ? 'Parcheggi Dedicati & Documento' : 'Club Parking & Physical ID',
            text: isItLoc
              ? 'Aree parcheggio comode adiacenti ai locali; ricorda di portare sempre un documento d’identità fisico originale in corso di validità.'
              : 'Convenient club parking right outside the venues; remember to bring an original physical government-issued photo ID.',
          },
        ] as [{ label: string; text: string }, { label: string; text: string }, { label: string; text: string }],
      };
    })(),
    privateParties: {
      badge: base.privBadge,
      heading: base.privHeadingTpl.replace('{venue}', params.venueName),
      body: base.privBody,
      ctaLabel: base.privCta,
      waUrl: mkWa(`Private Party / Graduation / Corporate · ${params.venueName}`),
    },
    nightFinder: {
      eyebrow: base.nfEyebrow,
      heading: base.nfHeading,
      subtitle: base.nfSub,
      steps: [
        {
          title: base.nfSteps[0],
          chips: [
            { label: base.nfChips1[0], href: `${prefix}/events/tonight` },
            { label: base.nfChips1[1], href: `${prefix}/events/this-week` },
            { label: base.nfChips1[2], href: halHubHref },
            { label: base.nfChips1[3], href: capHubHref },
          ],
        },
        {
          title: base.nfSteps[1],
          chips: [
            { label: base.nfChips2[0], href: `${prefix}/events/special` },
            { label: base.nfChips2[1], href: `${prefix}/events/international` },
            { label: base.nfChips2[2], href: `${prefix}/events/best` },
            { label: base.nfChips2[3], href: `${prefix}/events/21-plus` },
          ],
        },
        {
          title: base.nfSteps[2],
          chips: [
            { label: base.nfChips3[0], href: `${prefix}/guest-lists` },
            { label: base.nfChips3[1], href: `${prefix}/aperitivo` },
            { label: base.nfChips3[2], href: `${prefix}/vip-tables` },
          ],
        },
      ],
      waCtaLabel: base.nfWaCta,
      waUrl: mkWa(`${params.h1} · ${params.venueName}`),
    },
  };
}

export function buildSeoEventImagePack(params: {
  locale: string;
  eventSlug: string;
  venueName: string;
  h1: string;
  h2List: string[];
  h3List: string[];
  categorySlug?: string;
  music?: string;
  dressCode?: string;
  posterSrc: string;
  isHalloween?: boolean;
  customAssetKeys?: readonly string[];
  /** Event-specific shot labels (e.g. party-only events with no dinner/show). */
  shotLabels?: [string, string, string, string];
  /** Nessuna foto verificata di quel locale: galleria vuota, nello schema solo la locandina. */
  hideGallery?: boolean;
}): SeoEventImagePack {
  const basePack = getSeoLocalePack(params.locale);
  // Capodanno in montagna: nessun abito richiesto, né nei testi né nei titoli della galleria (22 dic 2026).
  const mountainDress = getMountainNoDressCode35(params.eventSlug, params.locale);
  const pack: SeoLocalePack = mountainDress
    ? {
        ...basePack,
        galleryEyebrow: basePack.galleryEyebrow.split(' · ')[0],
        galleryHeadingTpl:
          MOUNTAIN_GALLERY_HEADING[params.locale as LocaleCode] || `{venue} — ${basePack.targetPrefix}`,
        gallerySubTpl: '{venue}: {target} · {outfit}.',
        outfitPrefix: 'Dress code',
        shots: basePack.shots.map(stripAttireFromShot) as SeoLocalePack['shots'],
        posterDescTpl: `{h1} · {venue}: ${basePack.officialPosterBadge}. {target} · {outfit}. WhatsApp {phone}.`,
        shotDescTpl: '{shot} — {h1} · {venue}: {target}.',
      }
    : basePack;
  const shots = params.shotLabels || pack.shots;
  const { target, outfit } = inferTargetAndOutfit({
    slug: params.eventSlug,
    venueName: params.venueName,
    categorySlug: params.categorySlug,
    music: params.music,
    dressCode: params.dressCode,
    isHalloween: params.isHalloween,
  });
  // Pineta: biglietti e tavoli sono 18-29 (17 dic 2026, segnalazione di un cliente di 18 anni).
  const isPineta = `${params.eventSlug} ${params.venueName}`.toLowerCase().includes('pineta');
  const targetLabel = isPineta
    ? pack.targets[target].replace(/\d{2}\s?[–-]\s?\d{2}/, '18–29')
    : pack.targets[target];
  const outfitLabel = mountainDress || pack.outfits[outfit];
  const phone = SITE_CONTACT.whatsapp.number;

  const h2A = params.h2List[0] || params.h1;
  const h2B = params.h2List[1] || h2A;
  const h3A = params.h3List[0] || h2A;
  const h3B = params.h3List[1] || h2B;
  const anchors: [string, string, string, string] = [params.h1, h2A, h3A, h3B];

  const assetKeys: readonly string[] = (params.hideGallery
    ? []
    : params.customAssetKeys || selectMasterAssetKeys(params.eventSlug, params.venueName, params.categorySlug)
  ).filter((key) => !FOTO_MASTER_BOCCIATE.has(key));

  const venueCore = params.venueName.split('(')[0].trim().toLowerCase();
  const h1HasVenue = venueCore.length > 2 && params.h1.toLowerCase().includes(venueCore);
  const posterTitle = h1HasVenue
    ? `${params.h1} — ${pack.officialPosterBadge}`
    : `${params.h1} — ${pack.officialPosterBadge} · ${params.venueName}`;
  const altSuffix = mountainDress ? '' : ` · ${outfitLabel}`;
  const posterAlt = `${posterTitle}${altSuffix}`;
  const posterDesc = pack.posterDescTpl
    .replace('{h1}', params.h1)
    .replace('{venue}', params.venueName)
    .replace('{target}', targetLabel)
    .replace('{outfit}', outfitLabel)
    .replace('{phone}', phone);

  const gallery = assetKeys.map((assetKey, idx) => {
    const anchorHeading = anchors[idx] || params.h1;
    const shotLabel = shots[idx] || shots[0];
    const seoFileSlug = slugifySeoSegment(
      `${params.h1}-${anchorHeading}-${params.venueName}-${targetLabel.split('(')[0]}-${pack.outfits[outfit].split('&')[0]}`, // indirizzo delle foto invariato
      82,
    );
    const src = `/images/seo-events/${params.locale}/${assetKey}--${seoFileSlug}.webp`;
    const cleanHeading = anchorHeading && anchorHeading !== params.h1 ? anchorHeading : '';
    const title = `${shotLabel} · ${params.h1}`;
    const alt = cleanHeading
      ? `${shotLabel} — ${params.h1} (${cleanHeading})${altSuffix}`
      : `${shotLabel} — ${params.h1}${altSuffix}`;
    const description = pack.shotDescTpl
      .replace('{h1}', params.h1)
      .replace('{heading}', anchorHeading)
      .replace('{venue}', params.venueName)
      .replace('{target}', targetLabel)
      .replace('{outfit}', outfitLabel)
      .replace('{shot}', shotLabel)
      .replace('{phone}', phone);
    return {
      src,
      title,
      alt,
      description,
      anchorHeading,
      targetBadge: targetLabel,
      outfitBadge: outfitLabel,
      shotLabel,
      assetKey,
    };
  });

  const origin = 'https://nightlifemilan.com';
  const safePosterSrc = typeof params.posterSrc === 'string' && params.posterSrc ? params.posterSrc : '/images/milan-nightclub-luxury-vip-champagne.webp';
  const imageRights = imageRightsFields(params.locale);
  const schemaImages = [
    {
      '@type': 'ImageObject' as const,
      url: safePosterSrc.startsWith('http') ? safePosterSrc : `${origin}${safePosterSrc}`,
      contentUrl: safePosterSrc.startsWith('http') ? safePosterSrc : `${origin}${safePosterSrc}`,
      name: posterTitle,
      caption: posterAlt,
      description: posterDesc,
      ...imageRights,
    },
    ...gallery.map((g) => ({
      '@type': 'ImageObject' as const,
      url: `${origin}${g.src}`,
      contentUrl: `${origin}${g.src}`,
      name: g.title,
      caption: g.alt,
      description: g.description,
      ...imageRights,
    })),
  ];

  return {
    eyebrow: pack.galleryEyebrow,
    sectionHeading: pack.galleryHeadingTpl.replace('{venue}', params.venueName),
    sectionSubtitle: pack.gallerySubTpl
      .replace('{h1}', params.h1)
      .replace('{venue}', params.venueName)
      .replace('{target}', targetLabel)
      .replace('{outfit}', outfitLabel)
      .replace('{phone}', phone),
    targetPrefix: pack.targetPrefix,
    outfitPrefix: pack.outfitPrefix,
    targetLabel,
    outfitLabel,
    poster: {
      src: params.posterSrc,
      title: posterTitle,
      alt: posterAlt,
      description: posterDesc,
      badgeLabel: pack.officialPosterBadge,
    },
    gallery,
    schemaImages,
    ux: buildSeoEventUxPack({
      locale: params.locale,
      eventSlug: params.eventSlug,
      venueName: params.venueName,
      h1: params.h1,
      targetLabel,
      outfitLabel,
      music: params.music,
    }),
  };
}
