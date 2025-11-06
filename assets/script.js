// Configuration: set this to your endpoint (Google Apps Script / Formspree / custom API)
const WEBHOOK_URL = ""; // e.g., "https://script.google.com/macros/s/AKfycbx.../exec"

function collectValues(name) {
  const nodes = document.querySelectorAll(`[name="${name}"]`);
  if (!nodes.length) return "";
  const type = nodes[0].type;
  if (type === "checkbox") {
    const vals = [];
    nodes.forEach(n => { if (n.checked) vals.push(n.value); });
    return vals.join("; ");
  }
  if (type === "radio") {
    const n = Array.from(nodes).find(n => n.checked);
    return n ? n.value : "";
  }
  const el = nodes[0];
  return el.value || "";
}

function toCSV(obj) {
  const headers = Object.keys(obj);
  const csvHeader = headers.join(",") + "\n";
  const row = headers.map(k => {
    let v = String(obj[k] ?? "").replaceAll('"','""');
    if (v.includes(",") || v.includes("\n")) v = `"${v}"`;
    return v;
  }).join(",") + "\n";
  return csvHeader + row;
}

function download(filename, content, mime="text/plain") {
  const blob = new Blob([content], {type: mime});
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url; a.download = filename;
  document.body.appendChild(a); a.click();
  setTimeout(()=>{ URL.revokeObjectURL(url); a.remove(); }, 0);
}

function getAllFields() {
  return [
    "identitas_nama","identitas_jabatan","identitas_kontak","identitas_tanggal",
    "profil_tahun_berdiri","profil_badan_hukum","profil_latar_belakang","profil_visi_misi","profil_target",
    "produk_layanan","operasional_sistem","operasional_platform","operasional_alur","operasional_biaya","operasional_promosi",
    "tantangan_ekspansi","hambatan_digital","hambatan_internasional","peluang_global",
    "swot_strength","swot_weakness","swot_opportunity","swot_threat",
    "porter_competition","porter_buyers","porter_pesaing","porter_pemasok",
    "six_market_knowledge","six_market_detail","six_strategy_plan","six_strategy_detail",
    "six_hr_readiness","six_hr_detail","six_ops_platform","six_ops_detail",
    "six_fin_source","six_fin_detail","six_leadership_support","six_leadership_detail",
    "inovasi_digital","inovasi_rencana","inovasi_dukungan"
  ];
}

function buildPayload() {
  const data = {};
  getAllFields().forEach(name => data[name] = collectValues(name));
  data["_submitted_at"] = new Date().toISOString();
  return data;
}

document.getElementById("form").addEventListener("submit", async (e)=>{
  e.preventDefault();
  const data = buildPayload();

  if (WEBHOOK_URL) {
    try {
      const res = await fetch(WEBHOOK_URL, {
        method: "POST",
        headers: {"Content-Type":"application/json"},
        body: JSON.stringify(data)
      });
      if (!res.ok) throw new Error(await res.text());
      alert("Terima kasih! Jawaban berhasil dikirim.");
      e.target.reset();
      return;
    } catch (err) {
      console.error(err);
      alert("Gagal mengirim ke endpoint. File akan diunduh lokal sebagai cadangan.");
    }
  }
  // Fallback: download CSV locally
  const csv = toCSV(data);
  const ts = new Date().toISOString().slice(0,19).replaceAll(":","-");
  download(`jawaban_gimb_${ts}.csv`, csv, "text/csv");
});

document.getElementById("download").addEventListener("click", ()=>{
  const data = buildPayload();
  const csv = toCSV(data);
  const ts = new Date().toISOString().slice(0,19).replaceAll(":","-");
  download(`jawaban_gimb_${ts}.csv`, csv, "text/csv");
});
