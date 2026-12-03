"""Write a leveled bank, fluent questions, scene, primer additions and extra term cards into a domain file.
Usage from another script: build(path, quiz=[...], keyqs=[...], scene={...}, primer_add={sec_index: html}, terms_add=[...])
Data is plain Python, dumped as JSON (valid JS), so quoting is always safe."""
import json, sys

def _js(v, indent=4):
    return json.dumps(v, ensure_ascii=False, indent=2).replace("\n", "\n" + " " * indent)

def _replace_block(c, key, new_text):
    i0 = c.index(f"  {key}: [")
    i1 = c.index("\n  ],\n", i0) + len("\n  ],\n")
    return c[:i0] + new_text + c[i1:]

def build(path, quiz, keyqs, scene, primer_add=None, terms_add=None, note=""):
    c = open(path, encoding="utf-8").read()
    if "scene:" in c and '"intro": true' in c:
        sys.exit(f"{path} already has a scene; refusing to overwrite")
    c = _replace_block(c, "quiz", f"  // Leveled bank ({note}). 4 per level; pass a level with 3 of 4. Twins show only after a miss.\n  quiz: {_js(quiz, 2)},\n")
    c = _replace_block(c, "keyQs", f"  keyQs: {_js(keyqs, 2)},\n")
    c = c.replace("  keyQs: [", f"  // \"In practice\" scene (v2 template).\n  scene: {_js(scene, 2)},\n  keyQs: [", 1)
    for sec, html in (primer_add or {}).items():
        # append to the end of primer section `sec` (its body ends with a backtick before " },")
        marker = "  primer: ["
        i = c.index(marker)
        for _ in range(sec + 1):
            i = c.index('{ h: "', i + 1)
        end = c.index("` }", i)
        c = c[:end] + "\n" + html + c[end:]
    if terms_add:
        i0 = c.index("  terms: [")
        i1 = c.index("\n  ],\n", i0)
        extra = "".join(",\n    " + json.dumps(t, ensure_ascii=False).replace('{"t": ', "{ t: ").replace(', "d": ', ", d: ").replace("}", " }") for t in terms_add)
        c = c[:i1] + extra + c[i1:]
    open(path, "w", encoding="utf-8").write(c)
    print("built", path)

def Q(id, lv, q, opts, a, term, defn, sec, why, card=None, twin=None):
    """One leveled question. twin = {"q", "opts", "a", "why"} for a plain-language twin."""
    d = {"id": id, "lv": lv, "q": q, "opts": opts, "a": a, "term": term, "def": defn, "sec": sec}
    if card: d["card"] = card
    d["why"] = why
    if twin: d["twin"] = twin
    return d

def T(q, opts, a, why):
    return {"q": q, "opts": opts, "a": a, "why": why}

def K(lv, when, q, sec):
    return {"lv": lv, "when": when, "q": q, "sec": sec}
