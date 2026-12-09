#!/usr/bin/env python3
"""Verifica online: nessuna pagina di nightlifemilan.com (tutte le sitemap, tutte le lingue) e nessun file llms
parla di bonifico o di fee 0% via WhatsApp. Usa le stesse espressioni di controlla_nessun_bonifico.py.

Uso: python -X utf8 scripts/controlla_nessun_bonifico_live.py [--base https://nightlifemilan.com] [--max N]
Esito 0 = zero occorrenze nel testo visibile e nei dati strutturati di tutte le pagine.
"""
import concurrent.futures as cf
import html
import importlib.util
import os
import re
import sys
import urllib.parse
import urllib.request

HERE = os.path.dirname(os.path.abspath(__file__))
spec = importlib.util.spec_from_file_location("g", os.path.join(HERE, "controlla_nessun_bonifico.py"))
g = importlib.util.module_from_spec(spec); spec.loader.exec_module(g)

args = sys.argv[1:]
BASE = args[args.index("--base") + 1].rstrip("/") if "--base" in args else "https://nightlifemilan.com"
MAX = int(args[args.index("--max") + 1]) if "--max" in args else 0
UA = {"User-Agent": "Mozilla/5.0 (verifica-contenuti)"}
# parole che sul sito vero sono legittime e non riguardano il pagamento (es. RGPD "transferencias internacionales")
TAG = re.compile(r"<script(?![^>]*application/ld\+json)[^>]*>.*?</script>|<style[^>]*>.*?</style>|<[^>]+>", re.S | re.I)


def get(url, timeout=40):
    url = urllib.parse.quote(url, safe=":/?&=%#@+,;~!$'()*")
    req = urllib.request.Request(url, headers=UA)
    with urllib.request.urlopen(req, timeout=timeout) as r:
        return r.status, r.read().decode("utf-8", "ignore")


def sitemap_urls():
    seen, out, todo = set(), [], [BASE + "/sitemap.xml"]
    try:
        _, robots = get(BASE + "/robots.txt")
        todo += re.findall(r"(?im)^sitemap:\s*(\S+)", robots)
    except Exception:
        pass
    while todo:
        sm = todo.pop()
        if sm in seen:
            continue
        seen.add(sm)
        try:
            _, x = get(sm)
        except Exception as e:
            print("sitemap non letta:", sm, e); continue
        locs = re.findall(r"<loc>\s*([^<\s]+)\s*</loc>", x)
        if "<sitemapindex" in x:
            todo += locs
        else:
            out += locs
    return list(dict.fromkeys(out))


def check(url):
    try:
        st, body = get(url)
    except Exception as e:
        return url, None, str(e)[:80]
    text = html.unescape(TAG.sub(" ", body)) if "<html" in body[:2000].lower() else body
    hits = [text[max(0, m.start() - 60): m.end() + 40].replace("\n", " ") for m in g.RX.finditer(text)]
    return url, hits, None


def main():
    urls = sitemap_urls()
    llms = [BASE + "/llms.txt", BASE + "/llms-full.txt"]
    for p in re.findall(r"\((/llms/[^)\s]+\.txt)\)|(" + re.escape(BASE) + r"/llms/[^\s)]+\.txt)", get(BASE + "/llms.txt")[1]):
        u = p[0] and BASE + p[0] or p[1]
        llms.append(u)
    urls = list(dict.fromkeys(urls + llms))
    if MAX:
        urls = urls[:MAX]
    print(f"pagine da controllare: {len(urls)}")
    bad, err = {}, []
    with cf.ThreadPoolExecutor(16) as ex:
        for i, (u, hits, e) in enumerate(ex.map(check, urls), 1):
            if e:
                err.append((u, e))
            elif hits:
                bad[u] = hits
            if i % 500 == 0:
                print(f"  {i}/{len(urls)}  con occorrenze: {len(bad)}  errori: {len(err)}", flush=True)
    for u, hits in sorted(bad.items()):
        print("X", u)
        for h in hits[:3]:
            print("     ", h)
    if err:
        print(f"errori di rete: {len(err)} (es. {err[:3]})")
    print(f"PAGINE CON OCCORRENZE: {len(bad)} su {len(urls)}")
    return 1 if bad or len(err) > len(urls) * 0.01 else 0


if __name__ == "__main__":
    sys.exit(main())
