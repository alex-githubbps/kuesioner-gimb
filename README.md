# Kuesioner LKP GIMB Foundation – UTS Strategi Kewirausahaan Global

Paket ini adalah **situs statis** siap-deploy (HTML/JS) untuk mengumpulkan data Bab 2 & Bab 3, termasuk **Six Domains**, **SWOT**, dan **Porter**.

## Cara Deploy (tanpa server)

### Opsi 1 — GitHub Pages (gratis)
1. Buat repository baru, misal: `kuesioner-gimb`.
2. Upload semua file di folder ini (termasuk `assets/script.js` & `manifest.json`).
3. Buka **Settings → Pages** → Source: pilih `Deploy from a branch` → `main` → folder `/root` → **Save**.
4. Situs aktif di URL: `https://<username>.github.io/kuesioner-gimb/`.

### Opsi 2 — Netlify (drag & drop)
1. Masuk ke https://app.netlify.com/
2. Klik **Add new site → Deploy manually**.
3. Drag & drop folder ini.
4. Selesai; akan dapat domain `.netlify.app`.

### Opsi 3 — Cloudflare Pages / Vercel
Proses hampir sama: buat project → upload → deploy.

## Menyimpan Jawaban ke Google Sheets (opsional)
Anda bisa kirim jawaban ke Google Sheets via **Google Apps Script Web App**:

1. Buat Google Spreadsheet kosong, salin URL dan `Spreadsheet ID`-nya.
2. Buka **Extensions → Apps Script**, ganti kodenya dengan:

```js
function doPost(e) {
  const ss = SpreadsheetApp.openById('SPREADSHEET_ID');
  const sh = ss.getSheetByName('Sheet1') || ss.insertSheet('Sheet1');
  const data = JSON.parse(e.postData.contents);
  const headers = Object.keys(data);
  if (sh.getLastRow() === 0) sh.appendRow(headers);
  const row = headers.map(k => data[k]);
  sh.appendRow(row);
  return ContentService.createTextOutput('OK').setMimeType(ContentService.MimeType.TEXT);
}
```

3. Ganti `SPREADSHEET_ID` dengan milik Anda.
4. **Deploy → New deployment → Type: Web app** → Execute as: *Me* → Who has access: *Anyone* → **Deploy**.
5. Salin **Web App URL**, lalu buka `assets/script.js` dan isi variabel:
```js
const WEBHOOK_URL = "https://script.google.com/macros/s/AKfycb.../exec";
```

## Cadangan Lokal
Jika endpoint kosong atau gagal, tombol **Kirim** otomatis mengunduh **CSV** lokal sebagai cadangan.

---

Didesain ringan, mobile-friendly, dan bisa dipasang di mana saja.
