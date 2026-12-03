/* ★ BoduareLabs Core/files — hash backup, scan PII, strip metadati foto. MIT 2026. */
(function(){
BL.sha256 = async file => { const buf = await file.arrayBuffer();
  const h = await crypto.subtle.digest("SHA-256", buf);
  return [...new Uint8Array(h)].map(b=>b.toString(16).padStart(2,"0")).join(""); };
BL.manifest = items => JSON.stringify({app:"boduarelabs", quando:new Date().toISOString(), files:items}, null, 1);
BL.verify = (manifest, current) => { const ref = {}; (manifest.files||[]).forEach(f=>ref[f.nome]=f.hash);
  return current.map(f=>({nome:f.nome, stato: ref[f.nome]===undefined?"nuovo":(ref[f.nome]===f.hash?"ok":"MODIFICATO")})); };
BL.PII = [ {k:"email", re:/[\w.+-]+@[\w-]+\.[\w.]+/g}, {k:"iban", re:/\b[A-Z]{2}\d{2}[ ]?[0-9A-Z]{11,30}\b/g},
  {k:"carta", re:/\b(?:\d[ -]?){13,19}\b/g}, {k:"telefono", re:/\+?\d[\d .\/()-]{7,}\d/g},
  {k:"codice-fiscale", re:/\b[A-Z]{6}\d{2}[A-Z]\d{2}[A-Z]\d{3}[A-Z]\b/gi} ];
BL.scanPII = text => { const out=[]; BL.PII.forEach(p=>{ const m=String(text||"").match(p.re); if(m) out.push({tipo:p.k, n:m.length, esempio:String(m[0]).slice(0,24)}); }); return out; };
BL.stripPhoto = (img, maxPx=1600) => new Promise(res => { const r=Math.min(1,maxPx/Math.max(img.width,img.height));
  const cv=document.createElement("canvas"); cv.width=Math.round(img.width*r); cv.height=Math.round(img.height*r);
  cv.getContext("2d").drawImage(img,0,0,cv.width,cv.height); cv.toBlob(b=>res(b),"image/jpeg",0.92); });
})();
