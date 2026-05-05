# MNI Aktyvacijos Sistema — PWA

## Kas tai?
Progressive Web App (PWA) — veikia kaip tikra aplikacija telefone,
net be interneto ryšio. Duomenys nuskaito iš Google Sheets.

---

## Failų struktūra
```
mni-app/
├── index.html        ← Pagrindinė aplikacija
├── manifest.json     ← PWA konfigūracija
├── sw.js             ← Service Worker (offline veikimas)
├── icons/
│   ├── icon-192.png  ← Ikonėlė telefonui
│   └── icon-512.png  ← Didelė ikonėlė
└── README.md         ← Šis failas
```

---

## Kaip įdiegti (GitHub Pages — NEMOKAMA)

### 1 žingsnis — sukurkite GitHub paskyrą
Eikite į github.com → Sign up (jei neturite)

### 2 žingsnis — sukurkite repozitoriją
1. Spauskite „New repository"
2. Pavadinimas: `mni-aktyvacija`
3. Public (viešas) — SVARBU
4. Spauskite „Create repository"

### 3 žingsnis — įkelkite failus
1. Spauskite „uploading an existing file"
2. Vilkite visą `mni-app` aplankalą
3. Spauskite „Commit changes"

### 4 žingsnis — įjunkite GitHub Pages
1. Settings → Pages
2. Source: „Deploy from a branch"
3. Branch: main → / (root)
4. Spauskite Save

### 5 žingsnis — gaukite nuorodą
Po 1–2 min. aplikacija bus prieinama:
`https://[jūsų-vartotojas].github.io/mni-aktyvacija/`

---

## Kaip įdiegti telefone

### iPhone (Safari):
1. Atidarykite nuorodą Safari naršyklėje
2. Spauskite „Dalintis" (□↑)
3. „Pridėti prie pradžios ekrano"
4. Spauskite „Pridėti"

### Android (Chrome):
1. Atidarykite nuorodą Chrome naršyklėje
2. Trijų taškų meniu → „Pridėti prie pradžios ekrano"
ARBA pamatysite automatinį pasiūlymą

---

## Google Sheets integracija

### Google Sheets formato reikalavimai

Sukurkite Google Sheets dokumentą su **3 lapais**:
- `Grandine_A` — Gydytojai
- `Grandine_B` — Slaugytojos
- `Grandine_C` — Padejėjos

Kiekvienam lapui **A, B, C stulpeliai** (pirmoje eilutėje — antraštės):

| Vardas         | Pareigos | Koordinatorius |
|----------------|----------|----------------|
| A. Kuliavas    | SMG      | TRUE           |
| A. Bajelis     | SMG      |                |
| N. Brimonienė  | SMG      |                |
| ...            | ...      |                |

**Svarbu:**
- Koordinatorius: stulpelyje C įrašykite `TRUE` (tik vienam)
- Visi kiti: stulpelis C tuščias
- Telefono numerių NERAŠYTI (BDAR)

### Paviešinimas (būtina!)
1. Google Sheets → Dalintis
2. „Visi, turintys nuorodą, gali peržiūrėti"
3. Nukopijuokite dokumento ID iš URL:
   `docs.google.com/spreadsheets/d/[ŠIA YRA ID]/edit`

### Prijungimas aplikacijoje
1. Atidarykite aplikaciją telefone
2. Spauskite ⚙️ (krumpliaratis viršuje)
3. Įveskite Sheet ID
4. Spauskite „Išsaugoti"

---

## BDAR atitikimas

✅ Telefono numeriai NESAUGOMI aplikacijoje  
✅ Tik vardai ir pareigos (pirma raidė + pavardė)  
✅ Google Sheets viešas tik skaityti (ne rašyti)  
✅ Offline cache saugomas tik vartotojo įrenginyje  
✅ Nėra serverio, nėra duomenų bazės  

---

## Atnaujinimas

Norint atnaujinti sąrašą:
1. Redaguojate Google Sheets dokumentą
2. Spauskite „⟳ Atnaujinti" aplikacijoje

Norint atnaujinti pačią aplikaciją:
1. Redaguojate `index.html` GitHub
2. Po kelių minučių visi automatiškai gauna naują versiją

---

## Palaikymas

Sukurta: Marijampolės ligoninė SPS
Versija: 1.0
Data: 2025
