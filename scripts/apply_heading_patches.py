#!/usr/bin/env python3
"""
Adds Telugu headings to the sections that were not rewritten
(Performance, Education, Support, Community). Run once from the repo root:

    python3 scripts/apply_heading_patches.py

It makes exact text replacements, prints what it changed, and skips any file
that already uses useLang. Review the result with `git diff`.
"""
import re
import sys
from pathlib import Path

ROOT = Path("components/sections")
IMPORT_ANCHOR = 'import { Eyebrow, MaskLine, Reveal } from "@/components/ui/Reveal";'
IMPORT_NEW = IMPORT_ANCHOR + '\nimport { useLang } from "@/lib/i18n";'


def flex(literal: str) -> str:
    """Regex for a literal where any run of whitespace may differ (line breaks)."""
    return r"\s+".join(re.escape(w) for w in literal.split())


def js(text: str) -> str:
    return text.replace("\\", "\\\\").replace('"', '\\"')


def pair(en: str, te: str) -> str:
    return '{tr("%s", "%s")}' % (js(en), js(te))


PATCHES = {
    "Performance.tsx": [
        ("Performance", "ఫలితాలు", "eyebrow"),
        ("Results, shown plainly.", "ఫలితాలు, స్పష్టంగా.", "text"),
        ("Wins and losses.", "లాభాలు, నష్టాలు.", "text"),
        ("HISTORICAL PERFORMANCE ONLY", "గత ఫలితాలు మాత్రమే", "text"),
        (
            "Past results do not guarantee or predict future returns. Trading leveraged products carries a high risk of loss, including the loss of all capital. The chart, monthly bars and trade log below use illustrative demo data until verified statements are connected.",
            "గత ఫలితాలు భవిష్యత్ రాబడికి హామీ కాదు, ఊహించడానికి కూడా సరిపోవు. లెవరేజ్డ్ ప్రొడక్ట్స్ ట్రేడింగ్‌లో మొత్తం క్యాపిటల్ కోల్పోయే ప్రమాదంతో సహా అధిక రిస్క్ ఉంటుంది. కింద ఉన్న చార్ట్, మంత్లీ బార్స్, ట్రేడ్ లాగ్‌లో ధృవీకరించిన స్టేట్‌మెంట్స్ కనెక్ట్ చేసే వరకు ఉదాహరణ డెమో డేటా ఉపయోగించాం.",
            "text",
        ),
    ],
    "Education.tsx": [
        ("Education & Content", "ఎడ్యుకేషన్ & కంటెంట్", "eyebrow_amp"),
        ("Learn the markets,", "మార్కెట్‌ను నేర్చుకోండి,", "text"),
        ("the disciplined way.", "క్రమశిక్షణతో.", "text"),
    ],
    "Support.tsx": [
        ("Support", "సపోర్ట్", "eyebrow"),
        ("Questions?", "ప్రశ్నలు ఉన్నాయా?", "text"),
        ("We are here.", "మేమున్నాం.", "text"),
    ],
    "Community.tsx": [
        ("Community", "కమ్యూనిటీ", "eyebrow"),
        ("Your journey in the markets", "మార్కెట్‌లో మీ ప్రయాణం", "text"),
        ("starts with the right", "సరైన మైండ్‌సెట్‌తో", "text"),
        ("mindset.", "మొదలవుతుంది.", "text"),
        (
            "Follow along, keep learning, and explore the content, one disciplined step at a time.",
            "ఫాలో అవ్వండి, నేర్చుకుంటూ ఉండండి, క్రమశిక్షణతో ఒక్కో అడుగు ముందుకు వేయండి.",
            "text",
        ),
        (
            "Join the Free Telegram Community",
            "ఉచిత టెలిగ్రామ్ కమ్యూనిటీలో చేరండి",
            "text",
        ),
    ],
}


def patch_file(name: str, items) -> bool:
    path = ROOT / name
    if not path.exists():
        print(f"!! {path} not found, run this from the repo root")
        return False
    s = path.read_text(encoding="utf-8")
    if "useLang" in s:
        print(f"-- {name}: already patched, skipped")
        return True

    if IMPORT_ANCHOR not in s:
        print(f"!! {name}: import anchor not found, skipped")
        return False
    s = s.replace(IMPORT_ANCHOR, IMPORT_NEW, 1)

    m = re.search(r"export default function \w+\(\) \{\n", s)
    if not m:
        print(f"!! {name}: component signature not found, skipped")
        return False
    s = s[: m.end()] + "  const { t: tr } = useLang();\n" + s[m.end():]

    ok = True
    for en, te, kind in items:
        if kind == "eyebrow":
            pat = re.compile(r"(<Eyebrow>)\s*" + flex(en) + r"\s*(</Eyebrow>)")
            new = lambda mo: mo.group(1) + pair(en, te) + mo.group(2)
        elif kind == "eyebrow_amp":
            pat = re.compile(
                r"(<Eyebrow>)\s*Education\s*&amp;\s*Content\s*(</Eyebrow>)"
            )
            new = lambda mo: mo.group(1) + pair(en, te) + mo.group(2)
        else:
            pat = re.compile(flex(en))
            new = lambda mo, en=en, te=te: pair(en, te)
        s, n = pat.subn(new, s, count=1)
        status = "ok " if n else "!! MISSING"
        if not n:
            ok = False
        print(f"   {status} {name}: {en[:48]}")
    path.write_text(s, encoding="utf-8")
    return ok


if __name__ == "__main__":
    results = [patch_file(n, items) for n, items in PATCHES.items()]
    sys.exit(0 if all(results) else 1)
