#!/usr/bin/env python3
"""Traduction des données : extraction des textes français, puis application des traductions.

  python3 tools/i18n.py extract            -> data/i18n/<nom>.strings.json (textes à traduire)
  python3 tools/i18n.py apply              -> data/src/en/<nom>.json à partir de data/i18n/<nom>.en*.json
"""
import json, os, re, sys, glob

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
NAMES = ['settings', 'chapters', 'map', 'eastereggs', 'tips', 'controls', 'vehicles', 'weapons', 'trophies', 'updates']
SKIP_KEYS = {'id', 'sources', 'source', 'confidence', 'platform', 'status', 'grade', 'posConfidence', 'gridReference', 'type_id', 'nameFr'}
ENUMS = {'high', 'medium', 'low', 'verified', 'single', 'viral-unverified', 'debunked', 'confirmed', 'disputed', 'rumor',
         'all', 'TV', 'PS5', 'Xbox', 'city', 'region', 'district', 'water', 'landmark', 'safehouse', 'activity', 'money',
         'vehicle', 'weapon', 'collectible', 'travel', 'service', 'viewpoint'}

# Mots à trait d'union, pris pour des identifiants par translatable() : traduits ici.
FIXED = {'pick-up': 'pickup', 'tout-terrain': 'off-road', 'jet-ski': 'jet ski', 'pistolet-mitrailleur': 'SMG'}
FIXED_ON = False

def translatable(s):
    if not re.search(r'[A-Za-zÀ-ÿ]', s): return False
    if s.startswith('http'): return False
    if s in ENUMS: return False
    if re.fullmatch(r'[a-z0-9]+(-[a-z0-9]+)+', s): return False   # identifiants du type shop-weapons
    return True

def walk(node, fn, key=None, parent=None):
    if isinstance(node, dict):
        for k, v in node.items():
            if k in SKIP_KEYS: continue
            if k == 'type' and parent == 'regions': continue
            node[k] = walk(v, fn, k, key if isinstance(v, (dict, list)) else parent)
        return node
    if isinstance(node, list):
        return [walk(v, fn, key, key) for v in node]
    if isinstance(node, str) and translatable(node):
        return fn(node)
    if isinstance(node, str) and FIXED_ON and node in FIXED:
        return FIXED[node]
    return node

def load(name, sub=''):
    with open(os.path.join(ROOT, 'data', 'src', sub, name + '.json'), encoding='utf-8') as f:
        return json.load(f)

def extract(only=None):
    for name in (only or NAMES):
        seen = []
        idx = set()
        def fn(s):
            if s not in idx: idx.add(s); seen.append(s)
            return s
        walk(load(name), fn)
        with open(os.path.join(ROOT, 'data', 'i18n', name + '.strings.json'), 'w', encoding='utf-8') as f:
            json.dump(seen, f, ensure_ascii=False, indent=0)
        print(name, len(seen), 'textes', sum(len(s) for s in seen), 'caractères')

def parts(name):
    """Traductions rendues par morceaux : data/i18n/<nom>.en.000.json, .001.json... (tableaux alignés sur strings.json)."""
    out = []
    for p in sorted(glob.glob(os.path.join(ROOT, 'data', 'i18n', name + '.en.[0-9][0-9][0-9].json'))):
        with open(p, encoding='utf-8') as f: out.extend(json.load(f))
    return out

def check():
    ok = True
    for name in NAMES:
        with open(os.path.join(ROOT, 'data', 'i18n', name + '.strings.json'), encoding='utf-8') as f: src = json.load(f)
        en = parts(name)
        bad = [i for i, s in enumerate(en) if not isinstance(s, str) or not s.strip()]
        state = 'ok' if len(en) == len(src) and not bad else 'INCOMPLET'
        if state != 'ok': ok = False
        print(name, len(en), '/', len(src), state, ('vides: %s' % bad[:5]) if bad else '')
    return ok

def add_keys(orig, tr):
    """Garde le texte français d'origine dans _k : il sert d'identifiant commun aux deux langues (cases cochées)."""
    if isinstance(orig, dict):
        for k in ('name', 'text'):
            if isinstance(orig.get(k), str) and orig.get(k) != tr.get(k) and '_k' not in tr:
                tr['_k'] = orig[k]
        for k, v in orig.items():
            if isinstance(v, (dict, list)): add_keys(v, tr[k])
    elif isinstance(orig, list):
        for a, b in zip(orig, tr): add_keys(a, b)

def apply():
    global FIXED_ON
    FIXED_ON = True
    os.makedirs(os.path.join(ROOT, 'data', 'src', 'en'), exist_ok=True)
    ok = True
    # corrections manuelles : data/i18n/overrides.en.json, prioritaires sur les traductions par morceaux
    op = os.path.join(ROOT, 'data', 'i18n', 'overrides.en.json')
    over = json.load(open(op, encoding='utf-8')) if os.path.exists(op) else {}
    for name in NAMES:
        with open(os.path.join(ROOT, 'data', 'i18n', name + '.strings.json'), encoding='utf-8') as f: src = json.load(f)
        en = parts(name)
        tr = {s: en[i] for i, s in enumerate(src) if i < len(en) and isinstance(en[i], str) and en[i].strip()}
        missing = []
        def fn(s):
            if s in over: return over[s]
            if s in tr: return tr[s]
            missing.append(s); return s
        data = walk(load(name), fn)
        add_keys(load(name), data)
        # texte libre rangé sous une clé normalement réservée aux identifiants
        if name == 'tips' and isinstance(data.get('online'), dict) and data['online'].get('status') in over:
            data['online']['status'] = over[data['online']['status']]
        with open(os.path.join(ROOT, 'data', 'src', 'en', name + '.json'), 'w', encoding='utf-8') as f:
            json.dump(data, f, ensure_ascii=False, indent=1)
        print(name, 'traduit ;', len(missing), 'textes manquants')
        if missing: ok = False; print('   ex. :', missing[0][:80])
    return ok

if __name__ == '__main__':
    cmd = sys.argv[1] if len(sys.argv) > 1 else ''
    if cmd == 'extract': extract(sys.argv[2:] or None)
    elif cmd == 'apply': sys.exit(0 if apply() else 1)
    elif cmd == 'check': sys.exit(0 if check() else 1)
    else: print(__doc__)
