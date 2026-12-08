/* ---------- Kartenlesen: Maßstab-Rechner mit Übungsaufgaben ---------- */
const MS_SC = [10000, 25000, 50000, 100000, 500000];
const msFmt = n => String(+n.toFixed(3)).replace(".", ",");
const msLen = km => km >= 1 ? msFmt(km) + " km" : msFmt(km * 1000) + " m";
function massstab() {
  V.ms = V.ms || { sc: 50000, cm: 2, t: null };
  return `<h1>Maßstab-Rechner</h1><p class="mu">Ein Maßstab sagt, wie viel Wirklichkeit in einem Zentimeter auf der Karte steckt. Wähle einen Maßstab und stelle die Länge auf der Karte ein.</p>
  <div class="card"><b>1. Maßstab wählen</b><div class="gv">${MS_SC.map(s => `<button class="${V.ms.sc == s ? "p" : ""}" onclick="msSc(${s})">1 : ${s.toLocaleString("de-DE")}</button>`).join("")}</div>
  <b>2. Länge auf der Karte</b><input type="range" id="msr" min="0.5" max="10" step="0.5" value="${V.ms.cm}" oninput="msCm(this.value)" style="width:100%;margin:10px 0;height:32px">
  <div id="msv">${msView()}</div></div>
  <div class="card" id="mst">${msTask()}</div>`;
}
function msView() {
  const { sc, cm } = V.ms, km = cm * sc / 100000, W = 340, px = W / 10;
  let tk = ""; for (let i = 0; i <= 10; i++) tk += `<line x1="${i * px}" x2="${i * px}" y1="20" y2="${i % 5 ? 30 : 36}" stroke="#555" stroke-width="1.5"/><text x="${i * px}" y="50" font-size="11" text-anchor="middle" fill="var(--mu)">${i}</text>`;
  const unit = sc >= 100000 ? 1 : sc >= 50000 ? 1 : sc >= 25000 ? 0.5 : 0.1, cmPerUnit = unit * 100000 / sc;   // Länge von 'unit' km auf der Karte in cm
  let sb = `<text x="0" y="14" font-size="12" fill="var(--tx)">Maßstabsleiste</text>`, nseg = Math.max(1, Math.min(4, Math.floor(10 / cmPerUnit)));
  for (let i = 0; i < nseg; i++) sb += `<rect x="${i * cmPerUnit * px}" y="22" width="${cmPerUnit * px}" height="9" fill="${i % 2 ? "var(--card)" : "var(--tx)"}" stroke="var(--tx)" stroke-width="1.5"/><text x="${i * cmPerUnit * px}" y="46" font-size="11" text-anchor="middle" fill="var(--tx)">${msFmt(i * unit)}</text>`;
  sb += `<text x="${nseg * cmPerUnit * px}" y="46" font-size="11" text-anchor="middle" fill="var(--tx)">${msFmt(nseg * unit)} km</text>`;
  return `<svg viewBox="-10 0 ${W + 24} 58" style="width:100%;display:block;margin:6px 0"><rect x="0" y="14" width="${W}" height="16" fill="var(--bg)" stroke="#555"/><rect x="0" y="14" width="${cm * px}" height="16" fill="var(--pr)" fill-opacity=".45"/>${tk}</svg>
  <svg viewBox="-10 0 ${W + 24} 54" style="width:100%;display:block;margin:2px 0 8px">${sb}</svg>
  <div class="big" style="font-size:22px">${msFmt(cm)} cm auf der Karte = ${msLen(km)} in Wirklichkeit</div>
  <p class="mu" style="margin:6px 0 0">Rechenweg: ${msFmt(cm)} cm · ${sc.toLocaleString("de-DE")} = ${(cm * sc).toLocaleString("de-DE")} cm = ${msFmt(cm * sc / 100)} m = ${msFmt(km)} km</p>`;
}
function msSc(s) { V.ms.sc = s; render(); }
function msCm(c) { V.ms.cm = +c; const e = document.getElementById("msv"); if (e) e.innerHTML = msView(); }
function msTask(newT) {
  const m = V.ms; if (newT || !m.t) { const sc = [25000, 50000, 100000][Math.floor(Math.random() * 3)], cm = [2, 4, 5, 6, 8, 10][Math.floor(Math.random() * 6)], km = cm * sc / 100000;
    const opts = [...new Set([km, km * 10, km / 10, km * 2].map(x => +x.toFixed(3)))].slice(0, 4); m.t = { sc, cm, km, opts: sh(opts), done: null }; }
  const t = m.t;
  return `<b>Aufgabe</b><p style="font-size:18px">Maßstab 1 : ${t.sc.toLocaleString("de-DE")}. Auf der Karte sind es ${t.cm} cm. Wie weit ist das in Wirklichkeit?</p>
  <div class="gv">${t.opts.map(o => `<button onclick="msAns(${o})" ${t.done != null ? "disabled" : ""}>${msLen(o)}</button>`).join("")}</div>
  ${t.done == null ? "" : `<p class="${t.done ? "good" : "bad"}" style="font-weight:700">${t.done ? "Richtig! ✅" : "Nicht ganz. ❌ Richtig ist " + msLen(t.km) + "."}</p><button class="p" onclick="msNew()">Nächste Aufgabe</button>`}`;
}
function msAns(v) { const t = V.ms.t; if (t.done != null) return; t.done = Math.abs(v - t.km) < 1e-6; rec(["karte", "t:Maßstab"], t.done); document.getElementById("mst").innerHTML = msTask(); }
function msNew() { V.ms.t = null; document.getElementById("mst").innerHTML = msTask(true); }
