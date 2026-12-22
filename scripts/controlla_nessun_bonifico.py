#!/usr/bin/env python3
"""Cancello: nessuna menzione del bonifico (o della fee 0% legata al bonifico) nel sito, in 35 lingue.

Uso:  python -X utf8 scripts/controlla_nessun_bonifico.py [--elenco] [radice]
Esito 0 = nessuna occorrenza nei file che finiscono sul sito pubblico.
Il CRM interno (registrazione operatore di un bonifico gia' ricevuto) e' escluso: non e' visibile ai clienti.
"""
import os
import re
import sys

PATTERNS = [
    r"bonific[oi]\b", r"bonificat[oaie]\b", r"\bIBAN\b", r"bank[\s-]+transfer", r"wire[\s-]*transfer", r"bank[\s-]*wire",
    r"transfer[eê]ncias?\s+banc\w*", r"(por|via|pela|una|uma)\s+transfer[eê]ncia", r"transfer[eê]ncia\s+(inmediata|imediata|instant\w*)", r"virement", r"[uü]e?berweisung", r"overschrijving",
    r"overboeking", r"банковск\w*\s+перев", r"банківськ\w*\s+перека", r"банков\w*\s+превод",
    r"банкарск\w*\s+(трансфер|превод|дозна)", r"bankovn\w*\s+(transfer|prenos|prijenos|p[řr]evod|uplat|doznak)",
    r"bankov\w*\s+prevod", r"ban[čc]n\w*\s+nakazil", r"przelew", r"transfer\w*\s+bancar", r"virament",
    r"[áa]tutal[áa]s", r"\butal[áa]s", r"havale", r"έμβασμ", r"τραπεζικ\w*\s+μεταφορ", r"تحويل\s*(بنكي|مصرفي)",
    r"حوال[ةه]", r"银行转账", r"转账", r"汇款", r"银行汇", r"bankoverf[øo]r", r"bank[öo]verf[öo]r",
    r"tilisiir", r"pankkisiir", r"panga[üu]lekan", r"p[āa]rskait[īi]j", r"bank\w*\s+pavedim", r"0\s*%\s*pavedim", r"aistri[úu]\s+bainc",
    r"trasferiment\w*\s+bankarj", r"millif[æa]rsl", r"transfert\w*\s+bankar", r"bankovn\w*\s+transfer",
    r"bank\s*details", r"coordinate\s+bancarie", r"банковн\w*\s+(трансфер|пренос|уплат|перев)",
    r"уплат\w*\s+на\s+рачун", r"перевод\w*\s+на\s+(сч|карт)", r"pervedim", r"nakazil", r"transferim\w*\s+bankar",
    r"\bEFT\b", r"\b(by|via|per)\s+(instant\s+|direct\s+)?transfer\b", r"instant\s+transfer", r"direct\s+transfer",
    r"versamento", r"bainc\b", r"uplat\w*\s+na\s+(ra[čc]un|[úu][čc]et)", r"(?<![\d.,])0\s*%[^.;；。\n]{0,40}whatsapp", r"(?<![\d.,])0\s*%[^.;；。\n]{0,25}transf", r"transf\w*\s*(WA|0\s*%)", r"\bWA\s+transf",
    # 9 dic 2026, dopo il controllo online: "0%" scritto prima di un ${...wa...} e WhatsApp seguito da 0% o da "canali esenti" in ogni lingua
    r"(?<![\d.,])0\s*%\s*\$\{[^}]*wa", r"whats\s*app[^.;；。\n]{0,70}(?<![\d.,])0\s*%",
    r"whats\s*app[^.;；。\n]{0,60}(exempt|esent[ie]\b|exent[oa]s|sans frais|geb[üu]hrenfrei|lisatasuta|lisämaksut|avgiftsfri|gebyrfri|gjaldlaus|pa komision|ek ücretsiz|المعفاة|免附加费|零手续费)",
    r"0\s*%\s*免", r"(?<![\d.,])0\s*%\s*\(?WA\b", r"\bWA\s*\(?0\s*%", r"0\s*%\s*Xceed\s*/\s*WA",
    r"تحويل", r"حوال[ةه]", r"banka\s+(?:transfer|havale)",r"Xceed[^.;；。\n]{0,60}(?:transfer|перевод|переказ|пренос|превод|prevod|prijenos|prenos|převod|overførsel|overføring|överföring|ülekan|siirto|trasferiment|aistriú|havale)",
    # parole native per «trasferimento» accanto a un prezzo o a WA (45 EUR превод / WA převod 0%)
    r"(?:\d\s*EUR\s*\(?|\bWA[\s-]*)(?:превод|пренос|трансфер|převod|prevod|prijenos|prenos|overførsel|overføring|överföring|ülekan|siirto|pārskait|pervedim|przelew|átutal|εμβ|έμβ|перевод|переказ|aistri|trasferiment|transfer|havale|bonific|virement|Überweis)\w*",
    r"(?:превод|пренос|převod|prevod|prijenos|prenos|overførsel|overføring|överföring|ülekan|siirto|pārskait|pervedim|przelew|átutal|έμβασμα|перевод|переказ|aistriú|trasferiment|havale)\w*[\s-]*(?:WA\b|0\s*%)",
]
RX = re.compile("|".join(PATTERNS), re.IGNORECASE)

DIRS = ["app", "components", "lib", "data", "dictionaries", "config", "public", "hooks", "middleware.ts"]
EXTS = {".ts", ".tsx", ".js", ".mjs", ".json", ".txt", ".md", ".mdx", ".xml", ".html", ".csv"}
SKIP_DIRS = {"node_modules", ".next", ".git", "images", "videos", "fonts"}
# CRM interno: non pubblico, l'operatore registra un bonifico gia' arrivato
SKIP_PREFIX = (
    os.path.join("app", "(crm)", "[locale]", "crm"), os.path.join("components", "crm"), os.path.join("app", "api", "crm"),
    os.path.join("lib", "crmCustomer360.ts"), os.path.join("lib", "crmDiary.ts"), os.path.join("lib", "crmOperations.ts"),
    os.path.join("lib", "crmVenuePayout.ts"), os.path.join("lib", "crmFeeEarnings.ts"),
    os.path.join("lib", "crmEarningsBreakdown.ts"), os.path.join("lib", "crmExternalSales.ts"),
    os.path.join("lib", "crmExternalSalesStore.ts"), os.path.join("lib", "crmFulfillment.ts"),
    os.path.join("lib", "crmMoneyFlows.ts"), os.path.join("lib", "crmPrCommissions.ts"),
    os.path.join("lib", "crmStripePayoutCosts.ts"),
)


# Testi solo per lo staff (email interne, commenti, tipi del CRM): non arrivano ai clienti.
INTERNI = (
    (os.path.join("lib", "single-pass", "email.ts"), "BONIFICARE AL LOCALE"),
    (os.path.join("lib", "single-pass", "email.ts"), "predisporre il bonifico della tariffa netta"),
    (os.path.join("lib", "single-pass", "types.ts"), None),
    (os.path.join("lib", "single-pass", "stripeExternalSync.ts"), None),
    (os.path.join("lib", "single-pass", "stripeExternalSales.ts"), None),
    (os.path.join("lib", "crmAbandonedRecovery.ts"), "con bonifico), aver chiesto lo stop"),
    (os.path.join("components", "CapodannoDetailView.tsx"), "excludeBankTransfer"),
    (os.path.join("lib", "capodanno", "paymentTerms35.ts"), "excludeBankTransfer"),
    (os.path.join("lib", "capodanno", "paymentTerms35.ts"), "NO_BANK_TRANSFER"),
    (os.path.join("scripts",), None),
)


def interno(rel, txt, m):
    nl = chr(10)
    riga = txt[txt.rfind(nl, 0, m.start()) + 1: txt.find(nl, m.end())]
    for f, frag in INTERNI:
        if rel == f or rel.startswith(f + os.sep):
            if frag is None or frag in riga:
                return True
    return False


def files(root):
    for d in DIRS:
        p = os.path.join(root, d)
        if os.path.isfile(p):
            yield p
            continue
        for base, dirs, fs in os.walk(p):
            dirs[:] = [x for x in dirs if x not in SKIP_DIRS]
            for f in fs:
                if os.path.splitext(f)[1].lower() in EXTS:
                    yield os.path.join(base, f)


def main():
    args = [a for a in sys.argv[1:] if not a.startswith("--")]
    elenco = "--elenco" in sys.argv
    root = args[0] if args else os.getcwd()
    tot, per_file = 0, {}
    for f in files(root):
        rel = os.path.relpath(f, root)
        if rel.startswith(SKIP_PREFIX):
            continue
        try:
            txt = open(f, encoding="utf-8", errors="ignore").read()
        except OSError:
            continue
        for m in RX.finditer(txt):
            if not interno(rel, txt, m):
                per_file.setdefault(rel, []).append(m)
    for rel, ms in sorted(per_file.items()):
        tot += len(ms)
        print(f"{len(ms):5d}  {rel}")
        if elenco:
            for m in ms[:5]:
                print("        ->", repr(m.group(0)))
    print(f"TOTALE occorrenze: {tot} in {len(per_file)} file")
    return 1 if tot else 0


if __name__ == "__main__":
    sys.exit(main())
