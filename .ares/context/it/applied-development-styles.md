# Stili di sviluppo applicati @ares/programming

## Standard di programmazione

- Package **ESM puro** (`"type": "module"`) con mappa `exports` esplicita e verifica dei subpath.
- I file di entrypoint sono **sottili re-export** dal modulo upstream `@ares/scd/programming.js` (zero logica propria).
- Coerenza di naming tra esportazioni `export { A, B }` ed `export *` per mantenere la stessa superficie API.
- Versionamento semantico 1.0.0; licenza MIT; test con il runner nativo Node (`node --test ./test/*.test.js`).

## Contratto directory / file

Il modulo è deliberatamente minimale: niente cartelle di build o di generazione. I file sorgente e documentali sono mantenuti a mano e non vanno rigenerati.

```text
programming/
├── .ares/
│   ├── context/          # Contestualizzazione (manuale)
│   ├── docs/             # Documentazione (manuale)
│   └── tasks/            # Ticket/note (manuale)
├── drivers/
│   └── ecma.js           # Re-export driver ECMA (manuale)
├── test/
│   └── compat.test.js    # Smoke test di compatibilità (manuale)
├── declaration-oriented.js
├── flow.js
├── function-oriented.js
├── git-flow.js
├── git.js
├── index.js              # Entrypoint root (manuale)
├── object-oriented.js
├── type.js
├── .gitignore
├── README.md             # Manuale
└── package.json          # Manuale/autogenerato da yarn
```

## Distinzione GENERATO vs MANUALE

**Generato automaticamente (non versionare/rigenerare a mano):**

- `node_modules/` (installati da Yarn)
- `package.json` metadata derivati e lockfile gestiti da Yarn (`yarn.lock` a livello workspace)
- eventuali artefatti di pack (`*.tgz`)
- eventuali cartelle strumentali: `.cache`, `coverage`, `.nyc_output`, `dist`/`build` (se presenti in futuro)

**Manuale (scritto a mano, NON rigenerare/sovrascrivere):**

- tutti i `.js` di entrypoint e re-export
- `drivers/ecma.js`
- `test/compat.test.js`
- `README.md`, `package.json` (iniziale), `.gitignore`
- intera sottocartella `.ares/` (docs, context, tasks)
