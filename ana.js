/* วิเคราะห์ภาพรวมบัญชี — ลอกหน้า "วิเคราะห์เส้นเงิน" จากเว็บแอพต้นแบบ (ผู้ใช้สั่ง 5 ธ.ค. 69: "ลอกตัวอย่างมาเลย ออกแบบให้เหมือนกันเป๊ะ")
   ปรับ: ข้อมูล = statement ทุกบัญชีในสำนวน (acc.enc + 3 บัญชีหลัก) ; กลุ่ม = คอกม้า / บัญชีแถวแรก / ตัวรวมเงิน / ผู้เสียหาย / นิติบุคคล ;
   ประเภท "รับบริจาค" -> "เงินผู้เสียหายโอนเข้า" ; ช่วงเวลา ก่อน/ตั้งแต่เกิดเหตุ ; ตัดส่วนผู้บริจาค + ชุดสอบปากคำ
   ห่อใน IIFE: ตัวแปรทั้งหมดเป็นของหน้านี้ ไม่ชนแอพหลัก — ห้ามมีชื่อบุคคล/เลขบัญชีในไฟล์นี้ */
const ANA_GDB = () => (typeof DB !== "undefined" ? DB : null);
window.ANA = (() => {
"use strict";
let DB = null, CH = {}, MAIN = null, NAVD = 0, DN = null;
const TAB = "ana", render = () => MAIN && MAIN.isConnected && pAna();
const TABS = [["ana", "วิเคราะห์ภาพรวมบัญชี"]], meetBind = () => { }, wpOpen = () => { }, donorDetail = () => { }, wpDonorOpen = () => { };
"use strict";
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const PREF = (() => { try { return JSON.parse(localStorage.getItem("cib_prefs")) || {}; } catch (e) { return {}; } })();
const nf = (v, d) => v.toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d });
const moneyS = (x) => { const v = Number(x || 0), a = Math.abs(v), m = PREF.money || "m";
  if (m === "full") return nf(v, 2);
  if (m === "auto") return a >= 1e6 ? nf(v / 1e6, 2) + " ล." : a >= 1e5 ? nf(v / 1e5, 2) + " แสน" : nf(v, 0);
  if (!a) return "0";
  if (a < 1e3) return nf(v, 0);
  if (a < 99950) return nf(v / 1e3, a < 1e4 ? 2 : 1) + "k";
  return nf(v / 1e6, 2) + " ล."; };
const fmt = (x) => (PREF.tblShort ? moneyS(x) : nf(Number(x || 0), 2));
const fmt0 = (x) => Number(x || 0).toLocaleString("en-US", { maximumFractionDigits: 0 });
const M = (x) => moneyS(x);
const MTH = ["", "ม.ค.", "ก.พ.", "มี.ค.", "เม.ย.", "พ.ค.", "มิ.ย.", "ก.ค.", "ส.ค.", "ก.ย.", "ต.ค.", "พ.ย.", "ธ.ค."];
const dTh = (iso) => { if (!iso) return ""; const [y, m, d] = String(iso).slice(0, 10).split("-").map(Number); if (!y) return String(iso); if (!m) return `ปี ${y + 543}`; if (!d) return `${MTH[m]} ${String(y + 543).slice(2)}`; return `${d} ${MTH[m]} ${String(y + 543).slice(2)}`; };
const toast = (t) => { const e = $("#toast"); e.textContent = t; e.hidden = false; clearTimeout(toast.t); toast.t = setTimeout(() => (e.hidden = true), 3200); };
function openModal(html, cls) { const b = $("#modalBox"); b.className = "modal-box" + (cls ? " " + cls : ""); b.onclick = b.onchange = b.oninput = null; b.innerHTML = html; $("#modal").hidden = false; }
const closeModal = () => ($("#modal").hidden = true);
function download(name, text, type) { const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob(["﻿" + text], { type: type + ";charset=utf-8" })); a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000); }

function download2(name, blob) { const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); }
const CRCT = (() => { const t = new Uint32Array(256); for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return t; })();
const crc32 = (u) => { let c = 0xFFFFFFFF; for (let i = 0; i < u.length; i++) c = CRCT[(c ^ u[i]) & 255] ^ (c >>> 8); return (c ^ 0xFFFFFFFF) >>> 0; };
function zipStore(files, mime) {
  const enc = new TextEncoder(), parts = [], cen = []; let off = 0;
  for (const [name, text] of files) {
    const nb = enc.encode(name), db = typeof text === "string" ? enc.encode(text) : text, crc = crc32(db), h = new DataView(new ArrayBuffer(30));
    h.setUint32(0, 0x04034b50, true); h.setUint16(4, 20, true); h.setUint16(6, 0x0800, true); h.setUint32(14, crc, true); h.setUint32(18, db.length, true); h.setUint32(22, db.length, true); h.setUint16(26, nb.length, true);
    parts.push(h, nb, db);
    const c = new DataView(new ArrayBuffer(46)); c.setUint32(0, 0x02014b50, true); c.setUint16(4, 20, true); c.setUint16(6, 20, true); c.setUint16(8, 0x0800, true); c.setUint32(16, crc, true); c.setUint32(20, db.length, true); c.setUint32(24, db.length, true); c.setUint16(28, nb.length, true); c.setUint32(42, off, true);
    cen.push(c, nb); off += 30 + nb.length + db.length;
  }
  const csz = cen.reduce((t, x) => t + x.byteLength, 0), e = new DataView(new ArrayBuffer(22));
  e.setUint32(0, 0x06054b50, true); e.setUint16(8, files.length, true); e.setUint16(10, files.length, true); e.setUint32(12, csz, true); e.setUint32(16, off, true);
  return new Blob([...parts, ...cen, e], { type: mime || "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" });
}
function xlsxBlob(sheet, rows, widths) { return xlsxBook([{ name: sheet, rows, widths }]); }
function xlsxBook(sheets) {
  const x = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c])).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, "");
  const col = (n) => { let s = ""; n++; while (n) { const m = (n - 1) % 26; s = String.fromCharCode(65 + m) + s; n = Math.floor((n - 1) / 26); } return s; };
  const SH = sheets.map((s, k) => ({ ...s, name: (String(s.name || "ชีต" + (k + 1)).replace(/[\[\]:*?/\\']/g, " ").slice(0, 31)) || "ชีต" + (k + 1) }));
  const wsOf = (rows, widths) => { const body = rows.map((r, ri) => `<row r="${ri + 1}">${r.map((v, ci) => { const ref = col(ci) + (ri + 1);
      if (typeof v === "number" && isFinite(v)) return `<c r="${ref}"${ri ? ' s="2"' : ""}><v>${v}</v></c>`;
      return `<c r="${ref}" t="inlineStr"${ri ? "" : ' s="1"'}><is><t xml:space="preserve">${x(v ?? "")}</t></is></c>`; }).join("")}</row>`).join("");
    const cols = widths ? `<cols>${widths.map((w, i) => `<col min="${i + 1}" max="${i + 1}" width="${w}" customWidth="1"/>`).join("")}</cols>` : "";
    return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetViews><sheetView workbookViewId="0"><pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews>${cols}<sheetData>${body}</sheetData><autoFilter ref="A1:${col(rows[0].length - 1)}${rows.length}"/></worksheet>`; };
  const st = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><numFmts count="1"><numFmt numFmtId="164" formatCode="#,##0.00"/></numFmts><fonts count="2"><font><sz val="11"/><name val="Tahoma"/></font><font><b/><sz val="11"/><name val="Tahoma"/></font></fonts><fills count="2"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill></fills><borders count="1"><border/></borders><cellStyleXfs count="1"><xf/></cellStyleXfs><cellXfs count="3"><xf/><xf fontId="1" applyFont="1"/><xf numFmtId="164" applyNumberFormat="1"/></cellXfs></styleSheet>`;
  const n = SH.length;
  return zipStore([
    ["[Content_Types].xml", `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>${SH.map((s, k) => `<Override PartName="/xl/worksheets/sheet${k + 1}.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>`).join("")}<Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/></Types>`],
    ["_rels/.rels", `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>`],
    ["xl/workbook.xml", `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets>${SH.map((s, k) => `<sheet name="${x(s.name)}" sheetId="${k + 1}" r:id="rId${k + 1}"/>`).join("")}</sheets><definedNames>${SH.map((s, k) => `<definedName name="_xlnm._FilterDatabase" localSheetId="${k}" hidden="1">'${x(s.name)}'!$A$1:$${col(s.rows[0].length - 1)}$${s.rows.length}</definedName>`).join("")}</definedNames></workbook>`],
    ["xl/_rels/workbook.xml.rels", `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">${SH.map((s, k) => `<Relationship Id="rId${k + 1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet${k + 1}.xml"/>`).join("")}<Relationship Id="rId${n + 1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>`],
    ...SH.map((s, k) => [`xl/worksheets/sheet${k + 1}.xml`, wsOf(s.rows, s.widths)]), ["xl/styles.xml", st]]);
}
const TMON = { "ม.ค.": 1, "ก.พ.": 2, "มี.ค.": 3, "เม.ย.": 4, "พ.ค.": 5, "มิ.ย.": 6, "ก.ค.": 7, "ส.ค.": 8, "ก.ย.": 9, "ต.ค.": 10, "พ.ย.": 11, "ธ.ค.": 12 };
function cellKey(t) {
  t = String(t || "").trim();
  const d = t.match(/^(\d{1,2}) (ม\.ค\.|ก\.พ\.|มี\.ค\.|เม\.ย\.|พ\.ค\.|มิ\.ย\.|ก\.ค\.|ส\.ค\.|ก\.ย\.|ต\.ค\.|พ\.ย\.|ธ\.ค\.) (\d{2,4})(?:\s+(\d{1,2}):(\d{2})(?::(\d{2}))?)?/);
  if (d) { let y = +d[3]; if (y < 100) y += 2500; return ((y * 100 + TMON[d[2]]) * 100 + +d[1]) * 1e6 + (+(d[4] || 0)) * 1e4 + (+(d[5] || 0)) * 100 + (+(d[6] || 0)); }
  const mu = t.match(/^(-?[\d,]+(?:\.\d+)?)\s*(ล\.|k|แสน)$/);
  if (mu) return parseFloat(mu[1].replace(/,/g, "")) * (mu[2] === "k" ? 1e3 : mu[2] === "แสน" ? 1e5 : 1e6);
  const n = t.replace(/[,\s]|บาท|ล\.|ครั้ง|%/g, "");
  if (/^-?\d+(\.\d+)?$/.test(n)) return parseFloat(n);
  return t;
}
const isTotalRow = (tr) => /^(รวม|ผลรวม|ที่เหลือ)/.test((tr.cells[0] || {}).textContent || "") || /^(รวม|ผลรวม)/.test((tr.cells[1] || {}).textContent || "");
function tableRows(tbl) { return [...tbl.rows].map((tr) => [...tr.cells].map((c) => c.innerText.replace(/\s*\n\s*/g, " ").trim())); }
function exportTable(tbl, name) {
  const rows = tableRows(tbl).map((r, i) => (i ? r.map((v) => { const k = cellKey(v); return typeof k === "number" && !/\d{1,2} [ก-๙.]+ \d{2}/.test(v) ? k : v; }) : r));
  download2((name || "ตาราง") + ".xlsx", xlsxBlob("ตาราง", rows, rows[0].map((h, j) => Math.min(48, Math.max(8, ...rows.slice(0, 200).map((r) => String(r[j] ?? "").length + 2))))));
}
function sortTable(tbl) {
  const body = [...tbl.rows].filter((tr) => tr.parentNode && !tr.querySelector("th")), fixed = body.filter(isTotalRow), data = body.filter((tr) => !isTotalRow(tr));
  if (!tbl._orig) tbl._orig = data.slice();
  const keys = tbl._sort || [];
  const arr = keys.length ? data.slice().sort((a, b) => { for (const [c, d] of keys) { const x = cellKey((a.cells[c] || {}).textContent), y = cellKey((b.cells[c] || {}).textContent);
    if (x === y) continue; const r = typeof x === "number" && typeof y === "number" ? x - y : String(x).localeCompare(String(y), "th"); if (r) return r * d; } return tbl._orig.indexOf(a) - tbl._orig.indexOf(b); }) : tbl._orig.filter((tr) => data.includes(tr));
  const parent = (data[0] || fixed[0] || {}).parentNode; if (!parent) return;
  arr.concat(fixed).forEach((tr) => parent.appendChild(tr));
  const hr = [...tbl.rows].find((tr) => tr.querySelector("th"));
  if (hr) [...hr.cells].forEach((th, c) => { let s = th.querySelector(".sx"); const n = keys.findIndex((k) => k[0] === c);
    if (n < 0) { if (s) s.remove(); return; } if (!s) { s = document.createElement("small"); s.className = "sx"; th.appendChild(s); } s.textContent = ` ${keys[n][1] > 0 ? "▲" : "▼"}${keys.length > 1 ? n + 1 : ""}`; });
}
function svgPng(svg, name) {
  let css = ""; for (const ss of document.styleSheets) { try { for (const r of ss.cssRules) if (/\.(fl|fn|flh)/.test(r.selectorText || "")) css += r.cssText; } catch (e) { } }
  const c = svg.cloneNode(true); c.setAttribute("xmlns", "http://www.w3.org/2000/svg");
  c.insertAdjacentHTML("afterbegin", `<style>text{font-family:Tahoma,'Leelawadee UI',sans-serif}${css}</style><rect width="100%" height="100%" fill="#fff"/>`);
  const w = +svg.getAttribute("width"), h = +svg.getAttribute("height"), im = new Image();
  im.onload = () => { const cv = document.createElement("canvas"); cv.width = w * 2; cv.height = h * 2; const g = cv.getContext("2d"); g.scale(2, 2); g.drawImage(im, 0, 0); cv.toBlob((b) => download2(name + ".png", b)); };
  im.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(new XMLSerializer().serializeToString(c));
}
function canvasPng(cv, name) { const o = document.createElement("canvas"); o.width = cv.width; o.height = cv.height; const g = o.getContext("2d"); g.fillStyle = "#fff"; g.fillRect(0, 0, o.width, o.height); g.drawImage(cv, 0, 0); o.toBlob((b) => download2(name + ".png", b)); }
const titleNear = (el) => { let e = el; for (let k = 0; k < 6 && e; k++) { let p = e.previousElementSibling; while (p) { if (/^H[23]$/.test(p.tagName) || p.classList.contains("lab")) return p.textContent.replace(/\s+/g, " ").trim().slice(0, 60); p = p.previousElementSibling; } e = e.parentElement; } return TABS.find((t) => t[0] === TAB)?.[1] || "ข้อมูล"; };

function headOf(host) {
  const isH = (e) => e && (/^H[234]$/.test(e.tagName) || e.classList.contains("lab"));
  const skip = (e) => e && !isH(e) && (/^(P|UL|OL)$/.test(e.tagName) || /\b(note|hero-k|muted)\b/.test(e.className)) && !e.querySelector("table,canvas,svg");
  let p = host.previousElementSibling; while (p && p.classList.contains("xbar")) p = p.previousElementSibling;
  if (p && p.classList.contains("ghd")) return p.querySelector(".ga") || p;
  let q = p, k = 0; while (skip(q) && k < 3) { q = q.previousElementSibling; k++; }
  if (isH(q)) return q;
  if (!q) { const par = host.parentElement;
    if (par && par.classList.contains("card") && !par.classList.contains("fcard") && !p) { const h = par.previousElementSibling; if (/^H[23]$/.test(h && h.tagName)) return h; }
    if (par && par.classList.contains("body") && par.parentElement && par.parentElement.tagName === "DETAILS") { const sm = par.parentElement.querySelector(":scope > summary"); if (sm) return sm.querySelector(".a") || sm; } }
  return p && p.tagName === "P" ? p : null;
}
function enhance(root) {
  if (window.cfrEnhance) cfrEnhance(root);
  for (const tbl of root.querySelectorAll("table")) {
    if (tbl.dataset.enh) continue; tbl.dataset.enh = "1";
    const hr = [...tbl.rows].find((tr) => tr.querySelector("th"));
    const custom = hr && hr.querySelector("[data-ts],[data-cs],[data-xs]");
    if (hr && !custom) [...hr.cells].forEach((th, c) => { if (th.hasAttribute("data-nos")) return; th.classList.add("srt"); th.title = "เรียง";
      th.addEventListener("click", (e) => { e.stopPropagation(); const k = tbl._sort = tbl._sort || [], n = k.findIndex((x) => x[0] === c);
        if (n < 0) k.push([c, 1]); else if (k[n][1] === 1) k[n][1] = -1; else k.splice(n, 1); sortTable(tbl); }); });
    if (tbl.closest("#tTx,[data-noxbar]")) continue;
    const host = tbl.closest(".tblwrap") || tbl;
    const bar = document.createElement("div"); bar.className = "xbar";
    bar.innerHTML = `${hr && !custom ? `<button class="ibx" data-xr="1" title="กลับลำดับเดิม" aria-label="กลับลำดับเดิม">${IC("reset", 15)}</button>` : ""}<button class="ibx" data-xl="1" title="ส่งออก Excel" aria-label="ส่งออก Excel">${IC("xls", 15)}</button>`;
    bar.onclick = (e) => { const b = e.target.closest("button"); if (!b) return; e.stopPropagation(); e.preventDefault();
      if (b.dataset.xl) exportTable(tbl, titleNear(host)); else { tbl._sort = []; sortTable(tbl); } };
    while (host.previousElementSibling && host.previousElementSibling.classList.contains("xbar")) host.previousElementSibling.remove();
    const hd = headOf(host);
    if (hd && hd.tagName === "P") { hd.querySelectorAll(":scope > .xbar").forEach((x) => x.remove()); bar.classList.add("fl"); hd.prepend(bar); }
    else if (hd) { hd.querySelectorAll(":scope > .xbar, :scope > .hx > .xbar").forEach((x) => x.remove()); bar.classList.add("hx"); hd.classList.add("hasx");
      const ex = hd.querySelector(":scope > .ibxs.hx"); if (ex) { bar.classList.remove("hx"); bar.classList.add("in"); ex.appendChild(bar); } else hd.appendChild(bar); }
    else host.parentNode.insertBefore(bar, host);
  }
  for (const cv of root.querySelectorAll(".chartbox canvas")) {
    const box = cv.closest(".chartbox"); if (box.dataset.enh) continue; box.dataset.enh = "1";
    const b = document.createElement("button"); b.className = "chip pngbtn"; b.textContent = "PNG"; b.title = "ส่งออกรูปชาร์ต";
    b.onclick = (e) => { e.stopPropagation(); canvasPng(cv, titleNear(box)); }; box.appendChild(b);
  }
  for (const card of root.querySelectorAll(".flowcard")) {
    if (card.dataset.enh) continue; card.dataset.enh = "1";
    const b = document.createElement("button"); b.className = "chip pngbtn"; b.textContent = "PNG"; b.title = "ส่งออกรูปชาร์ต";
    b.onclick = (e) => { e.stopPropagation(); const sv = card.querySelector("svg"); if (sv) svgPng(sv, titleNear(card)); }; card.style.position = "relative"; card.appendChild(b);
  }
}
const ICP = {
  dl: '<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>',
  home: '<path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>',
  car: '<path d="M5 13l1.6-4.6A2 2 0 0 1 8.5 7h7a2 2 0 0 1 1.9 1.4L19 13"/><rect x="3" y="13" width="18" height="5" rx="1.5"/><circle cx="7.5" cy="18.5" r="1.4"/><circle cx="16.5" cy="18.5" r="1.4"/>',
  shield: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/>',
  bank: '<path d="M3 10l9-6 9 6"/><path d="M5 10v8M9.5 10v8M14.5 10v8M19 10v8"/><path d="M3 20h18"/>',
  lock: '<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
  check: '<circle cx="12" cy="12" r="9"/><path d="M8 12l3 3 5-6"/>',
  scale: '<path d="M12 4v16M7 20h10M5 7h14"/><path d="M5 7l-3 7a3 3 0 0 0 6 0zM19 7l-3 7a3 3 0 0 0 6 0z"/>',
  users: '<circle cx="9" cy="8" r="3.2"/><path d="M3 20c0-3.3 2.7-5.5 6-5.5s6 2.2 6 5.5"/><circle cx="17" cy="9" r="2.5"/><path d="M16.5 14.6c2.6.2 4.5 2 4.5 4.9"/>',
  user: '<circle cx="12" cy="8" r="3.5"/><path d="M5 20c0-3.6 3-6 7-6s7 2.4 7 6"/>',
  doc: '<path d="M7 3h7l5 5v13H7z"/><path d="M14 3v5h5"/><path d="M10 13h6M10 17h6"/>',
  build: '<rect x="5" y="3" width="14" height="18" rx="1"/><path d="M9 7h2M13 7h2M9 11h2M13 11h2M9 15h2M13 15h2"/>',
  cal: '<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M8 3v4M16 3v4"/>',
  back: '<path d="M15 5l-7 7 7 7"/>',
  next: '<path d="M9 5l7 7-7 7"/>',
  sync: '<path d="M20 11a8 8 0 0 0-14.5-4M4 4v4h4"/><path d="M4 13a8 8 0 0 0 14.5 4M20 20v-4h-4"/>',
  warn: '<path d="M12 4l9 16H3z"/><path d="M12 10v4M12 17.5v.01"/>',
  coin: '<circle cx="12" cy="12" r="9"/><path d="M12 6.5v11M15 9.3c-.6-.9-1.6-1.3-3-1.3-1.7 0-3 .8-3 2s1.2 1.8 3 2 3 .8 3 2-1.3 2-3 2c-1.4 0-2.5-.5-3-1.4"/>',
  chart: '<path d="M4 20V4M4 20h16"/><path d="M8 16v-5M12 16V8M16 16v-3"/>',
  flow: '<circle cx="5" cy="6" r="2.2"/><circle cx="19" cy="12" r="2.2"/><circle cx="5" cy="18" r="2.2"/><path d="M7.2 6.6l9.6 4.6M7.2 17.4l9.6-4.6"/>',
  img: '<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="8.5" cy="10" r="1.6"/><path d="M4 18l5.5-5 4 3.5 2.5-2 4 3.5"/>',
  book: '<path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3z"/><path d="M5 17a3 3 0 0 1 3-3h11"/>',
  route: '<circle cx="6" cy="18" r="2.2"/><circle cx="18" cy="6" r="2.2"/><path d="M8 18h6a3 3 0 0 0 0-6h-4a3 3 0 0 1 0-6h6"/>',
  list: '<path d="M9 6h11M9 12h11M9 18h11"/><path d="M4.5 6h.01M4.5 12h.01M4.5 18h.01"/>',
  card: '<rect x="3" y="6" width="18" height="12" rx="2"/><path d="M3 10h18M7 15h4"/>',
};
const IC = (n, s = 22) => `<svg class="ic" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICP[n] || ""}</svg>`;
const isoNow = () => { const d = new Date(), p = (x) => String(x).padStart(2, "0"); return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}`; };
function cfMatch(text, amt, v, isAmt) {
  const terms = String(v || "").split(",").map((s) => s.trim()).filter(Boolean); if (!terms.length) return true;
  const neg = terms.filter((t) => t[0] === "!").map((t) => t.slice(1).toLowerCase()).filter(Boolean), pos = terms.filter((t) => t[0] !== "!");
  if (isAmt) { const a = Math.abs(amt || 0), ok = (t) => { const s = t.replace(/[, ]/g, ""); let m;
      if ((m = s.match(/^(\d+(?:\.\d+)?)-(\d+(?:\.\d+)?)$/))) return a >= +m[1] && a <= +m[2];
      if ((m = s.match(/^(>=|<=|>|<|=)(\d+(?:\.\d+)?)$/))) return { ">=": a >= +m[2], "<=": a <= +m[2], ">": a > +m[2], "<": a < +m[2], "=": Math.abs(a - +m[2]) < 0.005 }[m[1]];
      return /^\d+(\.\d+)?$/.test(s) ? a >= +s : true; };
    return (!pos.length || pos.some(ok)) && !neg.some((t) => ok(t)); }
  const x = String(text || "").toLowerCase();
  return (!pos.length || pos.some((t) => x.includes(t.toLowerCase()))) && !neg.some((t) => x.includes(t));
}
const T0 = Date.UTC(2015, 0, 1) / 60000;
const KCOL = ["#1565C0", "#00897B", "#B3261E", "#9E9E9E", "#FFD403"];
const kTag = (k) => gTag(KCOL[k], DB.kinds[k].split(" (")[0]);
const IN_K = [0, 1, 4];
let F = null, TXM = null, SHOWN = 200;
const txSec = (i) => (DB.txs && DB.txs[i] >= 0 ? DB.txs[i] : -1);
const txCh = (i) => (DB.chn && DB.txc ? DB.chn[DB.txc[i]] || "" : "");

const txQ = (i) => (DB.txq ? DB.txq[i] : 0);
const txSides = (i) => { const r = DB.tx[i], a = DB.accounts[r[0]], c = DB.cps[cpOf(i)], me = `${a.name} (${a.bank} ${a.acc})`, cp = `${c[1] || "ไม่ระบุชื่อ"} (${`${c[2] || ""} ${c[0] || ""}`.trim()})`; return IN_K.includes(r[2]) ? [cp, me] : [me, cp]; };
function txModal(i) {
  const r = DB.tx[i], [fr, to] = txSides(i), c = DB.cps[cpOf(i)], q = txQ(i), tv = TXV ? TXV.get(i) : null;
  const row = (k, v) => `<tr><th style="text-align:left;white-space:nowrap;padding-right:10px">${k}</th><td>${v}</td></tr>`;
  openModal(`<h3>${IC("list", 18)} รายละเอียดรายการ</h3><table class="dtx" style="width:100%">${row("วันที่ เวลา", `${dTh(min2iso(r[1]))} ${esc(txT(i))}`)}${row("ประเภทรายการ", esc(DB.kinds[r[2]].split(" (")[0]))}${row("ผู้โอน", esc(fr))}${row("ผู้รับ", esc(to))}${row("ช่องทาง", esc(txCh(i)) || "-")}
    ${row("ยอดเงินของรายการ", `<b>${fmt(r[3])}</b> บาท${(r[5] || 1) > 1 ? ` (ยอดรวม ${fmt0(r[5])} ครั้ง)` : ""}`)}${tv != null ? row("ยอดที่ไล่ได้จากเงินบริจาค", `<b>${fmt(tv)}</b> บาท`) : ""}${row("กลุ่มคู่โอน", gTag(DB.groups[c[3]][2], DB.groups[c[3]][1].split(" (")[0]))}
    ${q && DB.pk ? row("คู่ถอน-ฝากเงินสด", esc(DB.pk[q]) + (DB.txp && DB.txp[i] ? ` — ถอน ${fmt(DB.txp[i][0])} ฝาก ${fmt(DB.txp[i][1])}` : "")) : ""}</table>
    <div class="modal-foot"><button class="btn o" id="txmTl">${IC("flow", 15)} ไล่เงินต่อจากรายการนี้</button><button class="btn" id="txmC">ปิด</button></div>`);
  $("#txmC").onclick = closeModal;
  $("#txmTl").onclick = () => { closeModal(); TLS.hist.push(TLS.seed); TLS.keep = true; TLS.seed = tlSeedTx(i); TLS.v = "lst"; TLS.open = true; tlRender(); const b = $("#tlBox"); if (b) b.scrollIntoView({ behavior: "smooth", block: "start" }); };
}
const pqOn = (q) => !F.pq.size || F.pq.has(q);
const cpOf = (i) => { const q = txQ(i); return q && (F.cpm === "raw" || !pqOn(q)) ? DB.txo[i] : DB.tx[i][4]; };
const PKC = ["", "#1B7A4A", "#2E7D32", "#9E9D24", "#00838F", "#0277BD", "#6A1B9A", "#AD1457", "#00264D"];
const txT = (i) => { const r = DB.tx[i]; const sec = txSec(i); return min2iso(r[1]).slice(11, 16) + (sec >= 0 ? ":" + String(sec).padStart(2, "0") : ""); };
const TXS0 = () => [["t", 1]];
let TXS = TXS0();
const TXC = { t: "วันเวลา", a: "บัญชี", k: "ประเภท", v: "ยอด", c: "คู่โอน", g: "กลุ่มคู่โอน", s: "ผู้โอน", d: "ผู้รับ", i: "เงินเข้า", o: "เงินออก", h: "ช่องทาง" };
const txKey = (k, i) => { const r = DB.tx[i], inn = IN_K.includes(r[2]); switch (k) {
  case "s": case "d": { const c = DB.cps[cpOf(i)], cn = c[1] || c[0] || "", an = DB.accounts[r[0]].name || ""; return (k === "s") === inn ? cn : an; }
  case "i": return inn ? r[3] : 0; case "o": return inn ? 0 : r[3]; case "t": return r[1] * 60 + Math.max(0, txSec(i)); case "a": return DB.accounts[r[0]].name || ""; case "k": return r[2]; case "v": return r[3];
  case "c": { const c = DB.cps[cpOf(i)]; return (c[1] || c[0] || ""); } case "h": return txCh(i); default: return DB.groups[DB.cps[cpOf(i)][3]][1]; } };
function txSort(idx) {
  const ks = TXS.map(([k, d]) => { const m = new Map(); for (const i of idx) m.set(i, txKey(k, i)); return [m, d]; });
  return [...idx].sort((x, y) => { for (const [m, d] of ks) { const a = m.get(x), b = m.get(y); if (a === b) continue;
    const c = typeof a === "number" && typeof b === "number" ? a - b : String(a).localeCompare(String(b), "th"); if (c) return c * d; } return x - y; });
}
const day2min = (iso) => Date.UTC(+iso.slice(0, 4), +iso.slice(5, 7) - 1, +iso.slice(8, 10)) / 60000 - T0;
const min2iso = (m) => new Date((m + T0) * 60000).toISOString();
function prep() {
  DB.kinds = DB.kinds.map((k) => (/^โอนเข้า/.test(k) ? "รับโอน" : k));
  const n = DB.tx.length; TXM = new Int32Array(n);
  let lo = Infinity, hi = -Infinity;
  for (let i = 0; i < n; i++) { const t = DB.tx[i][1]; const d = new Date((t + T0) * 60000); TXM[i] = d.getUTCFullYear() * 12 + d.getUTCMonth(); if (t < lo) lo = t; if (t > hi) hi = t; }
  DB.lo = min2iso(lo).slice(0, 10); DB.hi = min2iso(hi).slice(0, 10);
  resetF();
}
const FHIST = { push: (s) => anaPush(s), pop: () => null, get length() { const st = history.state; return MAIN && MAIN.isConnected && st && st.ad ? st.ad : 0; } };

let RIBT = "f", FL_OK = ""; const FL_ALL = 100000, FL_WARN = 600;
Object.assign(ICP, { filt: '<path d="M3 5h18l-7 8v6l-4-2v-4z"/>', eye: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>' });

function segSync(m) {
  for (const s of $$("#rib select", m)) {
    const row = $(`[data-rr="${s.id}"]`, m), seg = $(`[data-seg="${s.id}"]`, m); if (!row || !seg) continue;
    row.hidden = s.hidden;
    const sig = [...s.options].map((o) => o.value + "=" + o.text).join("|");
    if (seg.dataset.sig !== sig) { seg.dataset.sig = sig; seg.innerHTML = [...s.options].map((o) => `<button type="button" data-sid="${s.id}" data-sv="${esc(o.value)}" title="${esc(o.text)}">${esc(o.text.replace(/^(ไล่แบบ|ไล่เงินบริจาค)\s*/, "").replace(/\s*\(.*\)$/, ""))}</button>`).join(""); }
    $$("button", seg).forEach((b) => b.classList.toggle("on", b.dataset.sv === s.value));
    if (s.id === "flT") { const dm = F.dn && DNQ; $("label", row).textContent = dm ? "ไล่เงินบริจาค" : "ไล่เงิน"; row.title = dm ? "วิธีไล่เงินผู้บริจาค" : "วิธีไล่เงินเมื่อกดกล่อง ▼ คลี่ทอดถัดไป"; }
  }
}
const fSnap = () => ({ ...F, accs: new Set(F.accs), gx: new Set(F.gx || []), kinds: new Set(F.kinds), cpg: new Set(F.cpg), pq: new Set(F.pq), chain: (F.chain || []).map((a) => (Array.isArray(a) ? [...a] : [a])) });
function resetF() { F = { from: DB.lo, to: DB.hi, accs: new Set(), gx: new Set(), kinds: new Set(), cpg: new Set(), min: 0, q: "", gran: "auto", cps: "t", flm: "g", fln: innerWidth > 1100 ? 14 : 8, cpm: "raw", pq: new Set(), flt: "fifo", fls: "sum", chain: [], flc: innerWidth > 1100 ? 5 : 4, dn: false }; SHOWN = 200; }

let CPAI = null;
function filterTx() {
  const a = day2min(F.from), b = day2min(F.to) + 1440, q = F.q.trim().toLowerCase(), gx = !!(F.gx && F.gx.size), side = F.accs.size || gx;
  if (!CPAI) { const am = new Map(DB.accounts.map((x, i) => [dg(x.acc), i])); CPAI = new Map(); DB.cps.forEach((c, ci) => { const k = dg(c[0]); if (k && !/x/i.test(c[0]) && am.has(k)) CPAI.set(ci, am.get(k)); }); }
  const yOK = (g) => !F.cpg.size || F.cpg.has(g), inX = (ai) => F.accs.has(ai) || (gx && F.gx.has(DB.accounts[ai].g));
  const pass = (ai, ag, cg) => (inX(ai) && yOK(cg)) || (gx && F.gx.has(cg) && !F.accs.has(ai) && yOK(ag));
  const out = [];
  for (let i = 0; i < DB.tx.length; i++) {
    const r = DB.tx[i];
    if (r[1] < a || r[1] >= b) continue;
    if (F.kinds.size && !F.kinds.has(r[2])) continue;
    if (r[3] < F.min) continue;
    if (F.cpm === "pair" && !(txQ(i) && pqOn(txQ(i)))) continue;
    const ci = cpOf(i), cp = DB.cps[ci];
    if (side) { const ag = DB.accounts[r[0]].g; if (!pass(r[0], ag, cp[3])) continue;
      const cai = CPAI.get(ci); if (cai != null && cai !== r[0] && IN_K.includes(r[2]) && pass(cai, DB.accounts[cai].g, ag)) continue; }
    else if (F.cpg.size && !F.cpg.has(cp[3])) continue;
    if (q && !(cp[1].toLowerCase().includes(q) || cp[0].includes(q))) continue;
    out.push(i);
  }
  return out;
}
function pAna() {
  const gAcc = {}; DB.accounts.forEach((a, i) => (gAcc[a.g] = gAcc[a.g] || []).push(i));
  const usedCpg = [...new Set(DB.cps.map((c) => c[3]))].sort((x, y) => x - y);
  const GXG = DB.groups.map((g, i) => (!["unk", "cash"].includes(g[0]) && (gAcc[i] || usedCpg.includes(i)) ? i : -1)).filter((i) => i >= 0);
  const yrs = []; for (let y = +DB.lo.slice(0, 4); y <= +DB.hi.slice(0, 4); y++) yrs.push(y);
  const PKS = (DB.pk || []).map(() => [0, 0]); (DB.txq || []).forEach((q, i) => { if (q) { PKS[q][0]++; PKS[q][1] += DB.tx[i][3]; } });
  const CPM_BTNS = [["raw", "ยอดโอนตรง (ค่าเริ่มต้น)"], ["all", "รวมคู่ถอน-ฝากเงินสด"], ["pair", "เฉพาะคู่ถอน-ฝากเงินสด"]].map(([k, l]) => `<button class="chip" data-cm="${k}">${l}</button>`).join("");
  const PQ_BTNS = (DB.pk || []).map((l, q) => (q && PKS[q][0] ? `<button class="chip" data-pq="${q}" title="${fmt(PKS[q][1])} บาท"><span class="dot" style="background:${PKC[q]}"></span>${esc(l)} <small>${fmt0(PKS[q][0])} · ${M(PKS[q][1])}</small></button>` : "")).join("") + (DB.pk ? `<button class="chip" data-pq="0">ทุกประเภท</button>` : "");

  MAIN.innerHTML = `
  <div class="card fcard" id="fCard">
   <!-- แถบตัวกรองมินิมอล (ผู้ใช้สั่ง 4 ธ.ค. 69 บ่าย "คำอธิบายสีเทาซ้ำ / เหลือพื้นที่มาก / ทำไมแยกกล่องค้นหา"):
        บรรทัด 1 = ช่องค้นหาเดียว (พิมพ์ = กรองคู่โอน ; Enter / ปุ่มรูปคน = ค้นรายชื่อผู้บริจาค) + ปุ่มตัวกรองบอกค่าปัจจุบัน (✕ ติดปุ่มที่กรองอยู่) ; บรรทัด 2 = มุมมองชาร์ต
        คำอธิบายอยู่ใน ⓘ ; มือถือ = แท็บ ตัวกรอง / มุมมองชาร์ต (ช่องค้นหาอยู่เหนือแท็บ) -->
   <div class="rib rt-${RIBT}" id="rib">
    <label class="sbox rq">${IC("search", 16)}<input type="search" id="fQ" value="${esc(F.q)}" placeholder="ค้นหาชื่อ / เลขบัญชี" title="พิมพ์ = กรองคู่โอน (ชื่อ / เลขบัญชี) ทันที"></label>
    <div class="rtabs"><button data-rt="f">${IC("filt", 15)} ตัวกรอง <b id="ribN"></b></button><button data-rt="v">${IC("eye", 15)} มุมมองชาร์ต</button></div>
    <div class="rgrp rf">
      ${[["per", "cal", "ช่วงเวลา"], ["acc", "bank", "บัญชี"], ["kind", "list", "ประเภทรายการ"], ["cpg", "users", "กลุ่มคู่โอน"]].map(([k, ic, l]) => `<span class="rbw"><button class="rbtn" data-dd="${k}" data-l="${l}" aria-label="${l}">${IC(ic, 15)}<em>${l}</em></button><button class="rbx" data-fax="${k}" hidden title="เอาตัวกรอง${l}ออก" aria-label="เอาตัวกรอง${l}ออก">✕</button></span>`).join("")}
      <label class="rmin" title="ยอดขั้นต่ำ (บาท)"><span>≥</span><input type="number" id="fMin" class="pin" min="0" step="1000" value="${F.min || ""}" placeholder="ยอดขั้นต่ำ" aria-label="ยอดขั้นต่ำ (บาท)"></label>
      <button class="ibx" id="fClear" hidden title="ล้างตัวกรองทั้งหมด" aria-label="ล้างตัวกรองทั้งหมด">${IC("fx", 16)}</button>
    </div>
    <div class="rgrp rv">
     <span class="rvi" title="มุมมองชาร์ต — เปลี่ยนวิธีแสดงอย่างเดียว ยอดเงินไม่เปลี่ยน">${IC("eye", 15)}</span>
     ${[["flS", "เส้นเงิน"], ["flM", "กล่อง"], ["flN", "กล่อง/คอลัมน์"], ["flC", "คอลัมน์"], ["flT", "ไล่เงิน"]].map(([id, l]) => `<span class="rrow" data-rr="${id}"><label>${l}</label><span class="seg" data-seg="${id}"></span></span>`).join("")}
     <span class="rmini">${window.meetBind ? `<button class="ibx" id="fMeet" title="ผูกตัวกรองนี้กับคำสั่งการจากที่ประชุม" aria-label="ผูกตัวกรองนี้กับคำสั่งการจากที่ประชุม">${IC("link", 16)}</button>` : ""}${infoI("ช่องค้นหา: พิมพ์ = กรองคู่โอน (ชื่อ / เลขบัญชีที่โอนเข้า-ออกกับบัญชีที่มี statement) ทันที · ปุ่มตัวกรองบอกค่าที่เลือกอยู่ กดเพื่อเลือก / ✕ เพื่อเอาออก ตัวเลขทั้งหน้าเปลี่ยนตาม · แถวมุมมอง (รูปตา) เปลี่ยนวิธีแสดงชาร์ตอย่างเดียว ยอดเงินไม่เปลี่ยน")}</span>
     <div hidden>
      <select id="flS"><option value="sum">รวมยอดต่อคู่</option><option value="split">แยกเส้นละรายการ</option><option value="acc">แยกรายบัญชี (ครบทุกเส้น)</option></select>
      <select id="flM"><option value="g">เป็นกลุ่ม</option><option value="d">รายบัญชี</option></select>
      <select id="flN">${[8, 14, 24, 32].map((n) => `<option value="${n}">${n}</option>`).join("")}<option value="${FL_ALL}">ทั้งหมด</option></select>
      <select id="flC">${[3, 4, 5, 6, 8].map((n) => `<option value="${n}">${n}</option>`).join("")}</select>
      <select id="flT"></select>
     </div>
    </div>
   </div>
   <div class="fltact" id="fAct"></div>   <!-- แสดงเฉพาะเมื่อค้นแล้วไม่พบในคู่โอน (ปุ่มค้นต่อในผู้บริจาค) -->
   <span id="fSum" hidden></span>
   <div class="ddp" data-ddp="per" hidden><div class="frow"><input type="date" id="fFrom" value="${F.from}"> – <input type="date" id="fTo" value="${F.to}">
      <button class="chip" data-p="all">ทั้งหมด</button><button class="chip" data-p="before">ก่อนเกิดเหตุ</button><button class="chip" data-p="after">ตั้งแต่เกิดเหตุ</button>
      <select id="fYr"><option value="">รายปี…</option>${yrs.slice().reverse().map((y) => `<option value="${y}">ปี ${y + 543}</option>`).join("")}</select></div></div>
   <div class="ddp" data-ddp="acc" hidden><div class="frow gxrow"><span class="gxl">${IC("users", 15)} ทั้งกลุ่ม</span>${GXG.map((g) => `<button class="chip gchip" data-gx="${g}" style="--c:${DB.groups[g][2]}"><span class="dot" style="background:${DB.groups[g][2]}"></span>${esc(DB.groups[g][1].split(" (")[0])}</button>`).join("")}${infoI("ทั้งกลุ่ม = รายการของบัญชีในกลุ่มที่มี statement รวมกับรายการของบัญชีอื่นที่โอนเข้า-ออกกับบัญชีของกลุ่มนี้ จึงเห็นบัญชีของกลุ่มที่ยังไม่มี statement ด้วย (เห็นเฉพาะรายการที่ทำกับบัญชีที่มี statement) · การ์ดยอดเงินเข้า / ออกด้านบนนับจากมุมของบัญชีที่มี statement · ด้านล่าง = เลือกรายบัญชีที่มี statement")}</div><div class="accgroups">${Object.keys(gAcc).map((g) => `<div class="accg" style="--c:${DB.groups[g][2]};--ci:${inkOn(DB.groups[g][2])}"><button class="ghead" data-g="${g}" title="กดเพื่อเลือก / ยกเลิกทั้งกลุ่ม"><span class="dot" style="background:${DB.groups[g][2]}"></span><b>${esc(DB.groups[g][1].split(" (")[0])}</b><span class="n" data-gn="${g}"></span></button>
        ${gAcc[g].map((i) => { const a = DB.accounts[i]; return `<label title="${a.bank} ${a.acc}"><input type="checkbox" data-a="${i}"><span>${esc(a.name)}</span><small>${a.bank} ${a.acc}</small></label>`; }).join("")}</div>`).join("")}</div></div>
   <div class="ddp" data-ddp="kind" hidden><div class="frow">${DB.kinds.map((k, i) => `<button class="chip" data-k="${i}"><span class="dot" style="background:${KCOL[i]}"></span>${k}</button>`).join("")}</div></div>
   <div class="ddp" data-ddp="cpg" hidden><div class="frow">${usedCpg.map((g) => `<button class="chip gchip" data-c="${g}" style="--c:${DB.groups[g][2]}"><span class="dot" style="background:${DB.groups[g][2]}"></span>${esc(DB.groups[g][1].split(" (")[0])}</button>`).join("")}</div></div>
   <div class="ddp" data-ddp="cash" hidden><div class="frow">${CPM_BTNS}</div>
     <div class="frow" id="pqRow" hidden><label>ประเภทคู่</label>${PQ_BTNS}</div>
     ${infoI("ยอดโอนตรง = ตาม statement (ถอนเงินสดยังเป็นถอนเงินสด) ; รวมคู่ถอน-ฝาก = รายการถอนเงินสดที่จับคู่กับการฝากได้ แสดงเป็นเงินเข้าบัญชีผู้ฝาก")}</div>
  </div>
  <h2>${IC("flow")} เส้นเงินตามตัวกรอง ${infoI("ยอดตาม statement ของบัญชีที่เลือก — การโอนระหว่างบัญชีที่มี statement ทั้งสองฝั่งจะปรากฏทั้งฝั่งออกและฝั่งเข้า  · กดกล่องเพื่อกรอง · กล่องที่มี ▼ = บัญชีที่มี statement กดเพื่อคลี่ทอดถัดไป (กดได้หลายกล่อง กดซ้ำเพื่อเอาออก) · ไล่แบบเข้าก่อนออกก่อน = เงินที่เข้า ณ เวลาใด จับกับรายการเงินออกถัดไปตามเวลาจนครบยอด · ตามสัดส่วน = โอนออกตามสัดส่วนยอดที่ไล่มาต่อยอดคงเหลือ (ตรงกับรายงาน) · เป็นการไล่ตามลำดับเวลา (ข้อสันนิษฐาน) ไม่ใช่การระบุตัวเงิน")}<span class="fltools ibxs hx">
    <button class="ibx" id="flClr" hidden title="ยุบทอดที่คลี่ทั้งหมด" aria-label="ยุบทอด">${IC("shrink", 16)}</button></span></h2>
  <button class="fback" id="flBack" hidden title="ย้อนกลับ" aria-label="ย้อนกลับ">${IC("back", 20)}<span></span></button>
  <div class="card flowcard"><div id="flow" class="flow"></div><div id="flTip" class="fltip" hidden></div></div>
  <div id="dnRes" class="dnres"></div>   <!-- ตารางผลค้นหาผู้บริจาคอยู่ใต้ชาร์ต (ผู้ใช้สั่ง 25 พ.ย. 69) -->
  <div id="tlBox"></div>
  <div class="grid g4 kp8" id="aKpi"></div>   <!-- การ์ดยอดรวมอยู่เหนือตาราง (ผู้ใช้สั่ง 20 พ.ย. 69 "จะได้เห็นยอดรวมง่าย ๆ") -->
  <div id="tCp"></div>
  <h2 id="txH">${IC("list")} รายการ <small id="txLab"></small> <span class="ibxs hx"><span id="txFb"></span><button class="ibx" id="txReset" title="กลับลำดับเดิม (วันที่-เวลา)" aria-label="กลับลำดับเดิม">${IC("reset", 16)}</button><button class="ibx" id="txXlsx" title="ส่งออก Excel" aria-label="ส่งออก Excel">${IC("xls", 16)}</button><button class="ibx" id="fCsv" title="ส่งออก CSV" aria-label="ส่งออก CSV">${IC("csv", 16)}</button></span></h2>
  <div class="tblwrap tbl1" id="tTx"></div>
  <p style="text-align:center"><button class="chip" id="more" title="แสดงเพิ่ม" aria-label="แสดงเพิ่ม">${IC("more", 16)}</button></p>
  <h2>ตามเวลา <small id="granLab"></small> <button class="ibx" id="gBtn" title="สลับ รายเดือน / รายปี" aria-label="สลับ รายเดือน / รายปี">${IC("swap", 16)}</button></h2>
  <div class="card"><div class="chartbox"><canvas id="cTime"></canvas></div></div>
  <div class="grid g2" style="margin-top:12px">
    <div><h2>ตามกลุ่มคู่โอน</h2><div class="card"><div class="chartbox tall"><canvas id="cCpg"></canvas></div></div></div>
    <div><h2>ตามบัญชี</h2><div class="card"><div class="chartbox tall"><canvas id="cAcc"></canvas></div></div></div>
  </div>
  `;
  const m = MAIN;
  const ddClose = () => { $$("[data-ddp]", m).forEach((p) => (p.hidden = true)); $$("[data-dd]", m).forEach((x) => x.classList.remove("open")); };
  m.onclick = (e) => {
    if (!e.target.closest("#fCard")) ddClose();
    const kc = e.target.closest("[data-kk]"); if (kc) { FHIST.push(fSnap()); const ks = kc.dataset.kk ? kc.dataset.kk.split(",").map(Number) : [], same = ks.length && ks.length === F.kinds.size && ks.every((k) => F.kinds.has(k)); F.kinds = new Set(same ? [] : ks); F.noAuto = false; return upd(); }
    const b = e.target.closest("button"); if (!b) return;
    if (b.dataset.sid) { const s = $("#" + b.dataset.sid); if (s.value !== b.dataset.sv) { s.value = b.dataset.sv; s.dispatchEvent(new Event("change", { bubbles: true })); } return; }
    if (b.dataset.flok) { FL_OK = b.dataset.flok; return upd(); }
    if (b.dataset.rt) { RIBT = b.dataset.rt; $("#rib").className = "rib rt-" + RIBT; return; }
    if (b.dataset.fax) { FHIST.push(fSnap()); const k = b.dataset.fax;
      if (k === "per") { F.from = DB.lo; F.to = DB.hi; $("#fFrom").value = F.from; $("#fTo").value = F.to; }
      else if (k === "acc") { F.accs.clear(); F.gx && F.gx.clear(); } else if (k === "kind") F.kinds.clear(); else if (k === "cpg") F.cpg.clear();
      else if (k === "cash") { F.cpm = "raw"; F.pq.clear(); } else if (k === "min") { F.min = 0; $("#fMin").value = ""; } else if (k === "q") { F.q = ""; $("#fQ").value = ""; } else if (k === "dn") { F.dn = false; DNT = null; $("#fQ").value = F.q; $("#dnRes").innerHTML = ""; }
      F.noAuto = false; SHOWN = 200; return upd(); }
    if (b.dataset.p || b.dataset.g || b.dataset.gx != null || b.dataset.k || b.dataset.c) F.noAuto = false;
    if (b.dataset.dd) { const p = $(`[data-ddp="${b.dataset.dd}"]`, m), was = p.hidden; ddClose(); p.hidden = !was; b.classList.toggle("open", was); return; }
    if (b.dataset.p) { const p = b.dataset.p; F.from = p === "after" ? DB.cut : /^\d+$/.test(p) ? p + "-01-01" : DB.lo; F.to = p === "before" ? DB.pre : /^\d+$/.test(p) ? p + "-12-31" : DB.hi; $("#fFrom").value = F.from; $("#fTo").value = F.to; }
    else if (b.dataset.g) { const ids = gAcc[b.dataset.g]; const all = ids.every((i) => F.accs.has(i)); ids.forEach((i) => (all ? F.accs.delete(i) : F.accs.add(i))); }
    else if (b.dataset.gx != null) tog(F.gx || (F.gx = new Set()), +b.dataset.gx);
    else if (b.dataset.k) tog(F.kinds, +b.dataset.k);
    else if (b.dataset.c) tog(F.cpg, +b.dataset.c);
    else if (b.id === "fClear") { resetF(); return pAna(); }
    else if (b.id === "fMeet") { return meetBind(); }
    else if (b.id === "fCsv") return csv();
    else if (b.id === "gBtn") F.gran = (F._g === "y") ? "m" : "y";
    else if (b.id === "more") { SHOWN += 300; return upd(true); }
    else if (b.id === "txReset") { TXS = TXS0(); return upd(true); }
    else if (b.id === "txXlsx") return txXlsx();
    else if (b.dataset.wp) return wpOpen({ IDX, SORTED, txRow, TXH });
    else if (b.dataset.cs) F.cps = b.dataset.cs;
    else if (b.dataset.fm) F.flm = b.dataset.fm;
    else if (b.dataset.cm) { FHIST.push(fSnap()); F.cpm = b.dataset.cm; }
    else if (b.dataset.pq != null) { FHIST.push(fSnap()); const q = +b.dataset.pq; if (!q) F.pq.clear(); else { tog(F.pq, q); if (F.cpm === "raw") F.cpm = "all"; } }
    else if (b.dataset.fn) F.fln = +b.dataset.fn;
    else if (b.dataset.fc) { F.flc = +b.dataset.fc; F.dnx = null; }
    else if (b.id === "flClr") { FHIST.push(fSnap()); F.chain = []; F.noAuto = true; F.chOnly = false; }
    else if (b.dataset.flall) { FHIST.push(fSnap()); F.chOnly = false; }
    else if (b.dataset.flonly) { FHIST.push(fSnap()); F.chOnly = true; }
    else if (b.dataset.fcmore) { const want = F.flc + +b.dataset.fcmore; F.flc = [3, 4, 5, 6, 8].find((x) => x >= want) || 8; }
    else if (b.id === "flBack" || b.closest("#flBack") || b.dataset.fb) { if (FHIST.length) history.back(); return; }
    else if (b.id === "dnGo" || b.dataset.dnb != null) return qSearch();
    else if (b.dataset.dn != null) return donorDetail(+b.dataset.dn);
    else return;
    SHOWN = 200; upd();
  };
  $("#tCp").addEventListener("click", (e) => { const t = e.target.closest("[data-dti]"); if (t) { e.stopPropagation(); txModal(+t.dataset.dti); } }, true);

  const qSearch = () => { const v = $("#fQ").value; clearTimeout(tmr); F.q = v; upd(); };
  $("#fQ").onkeydown = (e) => { if (e.key === "Enter") { e.preventDefault(); qSearch(); } };
  m.onchange = (e) => { const t = e.target;
    if (t.id === "fFrom") F.from = t.value || DB.lo; else if (t.id === "fTo") F.to = t.value || DB.hi; else if (t.dataset.a) tog(F.accs, +t.dataset.a, t.checked);
    else if (t.id === "flS") F.fls = t.value; else if (t.id === "flM") F.flm = t.value; else if (t.id === "flN") F.fln = +t.value; else if (t.id === "flC") { F.flc = +t.value; F.dnx = null; } else if (t.id === "flT") { if (F.dn && DNQ) { F.dnm = t.value; DNT = null; } else F.flt = t.value === "all" ? false : t.value; }
    else if (t.id === "fYr") { if (!t.value) return; F.from = t.value + "-01-01"; F.to = t.value + "-12-31"; $("#fFrom").value = F.from; $("#fTo").value = F.to; }
    else return; upd(); };
  let tmr; m.oninput = (e) => { const t = e.target; if (t.id !== "fMin" && t.id !== "fQ") return;
    if (t.id === "fQ" && F.dn) { if (t.value.trim()) return; $("#dnRes").innerHTML = ""; F.dn = false; DNT = null; F.q = ""; return upd(); }
    if (t.id === "fQ" && !t.value.trim()) $("#dnRes").innerHTML = "";
    clearTimeout(tmr); tmr = setTimeout(() => { F.min = +$("#fMin").value || 0; F.q = F.dn ? "" : $("#fQ").value; upd(); }, 280); };
  const tog = (s, v, on) => ((on ?? !s.has(v)) ? s.add(v) : s.delete(v));
  let IDX = [], SORTED = [];
  ANA_UPD = () => upd();

  const txRow = (i) => { const r = DB.tx[i], a = DB.accounts[r[0]], c = DB.cps[cpOf(i)], iso = min2iso(r[1]), q = txQ(i), inn = IN_K.includes(r[2]);
    const me = [a.name, a.bank, a.acc], cp = [c[1] || "", c[2] || "", c[0] || ""], [S, D] = inn ? [cp, me] : [me, cp];
    const note = [(r[5] || 1) > 1 ? `ยอดรวม ${fmt0(r[5])} ครั้ง` : "", q && F.cpm !== "raw" && pqOn(q) ? `คู่ถอน-ฝาก: ${DB.pk[q]}${DB.txp && DB.txp[i] ? ` (ถอน ${fmt(DB.txp[i][0])} ฝาก ${fmt(DB.txp[i][1])})` : ""}` : ""].filter(Boolean).join(" · ");
    const t = String(txT(i) || ""), tm = /^\d{1,2}:\d{2}$/.test(t) ? t + ":00" : t;
    const tv = TXV ? TXV.get(i) : r[3], note2 = TXV && tv < r[3] - 0.005 ? [note, `ไล่เงินผู้บริจาคได้ ${fmt(tv)} จากรายการ ${fmt(r[3])}`].filter(Boolean).join(" · ") : note;
    return [`${iso.slice(8, 10)}/${iso.slice(5, 7)}/${iso.slice(0, 4)}`, tm, ...S, ...D, txCh(i), Math.round(tv * 100) / 100, cgL(c), note2]; };
  const TXH = ["วันที่", "เวลา", "ผู้โอน", "ธนาคารผู้โอน", "บัญชีผู้โอน", "ผู้รับ", "ธนาคารผู้รับ", "บัญชีผู้รับ", "ช่องทาง", "ยอดเงิน (บาท)", "กลุ่มคู่โอน", "หมายเหตุ"];
  function txXlsx() {
    const rows = (SORTED.length ? SORTED : IDX).map(txRow);
    download2(`รายการที่กรอง ${F.from} ถึง ${F.to}.xlsx`, xlsxBlob("รายการ", [TXH, ...rows], [12, 9, 34, 8, 15, 34, 8, 15, 30, 16, 26, 40]));
    toast(`ส่งออก ${fmt0(rows.length)} แถว`);
  }
  function csv() {
    const q = (s) => `"${String(s ?? "").replace(/"/g, '""')}"`;
    const L = [TXH.join(",")].concat((SORTED.length ? SORTED : IDX).map((i) => txRow(i).map((v, j) => (j === 4 || j === 7 ? q(v ? "'" + v : "") : typeof v === "number" ? v : q(v))).join(",")));
    download("รายการที่กรอง.csv", L.join("\r\n"), "text/csv");
  }
  function upd(tableOnly) { anaSave();
    IDX = filterTx(); TXV = null;
    if (F.dn && DN && DNQ) { const dkey = `${F.flm}|${F.fln}|${F.cpm}|${[...F.pq].join(",")}|${F.dnm || "full"}`; if (!DNT || DNT.key !== dkey) DNT = donorTrace();
      if (DNT && DNT.tu) { TXV = DNT.tu; IDX = [...TXV.keys()].filter((i) => !F.kinds.size || F.kinds.has(DB.tx[i][2])).sort((a, b) => DB.tx[a][1] - DB.tx[b][1] || a - b); } }
    const K = DB.kinds.map(() => [0, 0]), byG = {}, byA = {}, byC = new Map(), byT = new Map(), pair = new Map(), PI = new Map();
    const span = (+F.to.slice(0, 4) * 12 + +F.to.slice(5, 7)) - (+F.from.slice(0, 4) * 12 + +F.from.slice(5, 7));
    const gy = F.gran === "y" || (F.gran === "auto" && span > 47); F._g = gy ? "y" : "m";
    for (const i of IDX) {
      const r = DB.tx[i], k = r[2], amt = TXV ? TXV.get(i) : r[3], n = r[5] || 1, ci = cpOf(i), c = DB.cps[ci], inn = IN_K.includes(k) ? 0 : 1;
      K[k][0] += amt; K[k][1] += n;
      const pk = ci * 1024 + r[0]; let pv = pair.get(pk); if (!pv) pair.set(pk, (pv = [0, 0, 0, 0])); pv[inn] += amt; pv[2 + inn] += n;
      if (TXV) { const pk2 = pk * 2 + inn; let L_ = PI.get(pk2); if (!L_) PI.set(pk2, (L_ = [])); L_.push(i); }
      (byG[c[3]] = byG[c[3]] || [0, 0])[inn] += amt;
      (byA[r[0]] = byA[r[0]] || [0, 0])[inn] += amt;
      let o = byC.get(ci); if (!o) byC.set(ci, (o = [0, 0, 0])); o[inn] += amt; o[2] += n;
      const tk = gy ? Math.floor(TXM[i] / 12) : TXM[i]; let t = byT.get(tk); if (!t) byT.set(tk, (t = [0, 0, 0, 0, 0])); t[k] += amt;
    }
    const tin = K[0][0] + K[1][0] + K[4][0], tout = K[2][0] + K[3][0];

    let KK = K, nAll = IDX.length; if (F.kinds.size) { const ks = F.kinds; F.kinds = new Set(); KK = DB.kinds.map(() => [0, 0]); const I2 = TXV ? [...TXV.keys()] : filterTx(); nAll = I2.length; for (const i of I2) { const r = DB.tx[i]; KK[r[2]][0] += TXV ? TXV.get(i) : r[3]; KK[r[2]][1] += r[5] || 1; } F.kinds = ks; }
    const tinK = KK[0][0] + KK[1][0] + KK[4][0], toutK = KK[2][0] + KK[3][0], kOn = (ks) => ks.length === F.kinds.size && ks.every((k) => F.kinds.has(k));
    $("#aKpi").innerHTML = [["เงินเข้ารวม", tinK, KK[0][1] + KK[1][1] + KK[4][1], "", [0, 1, 4]], ["เงินออกรวม", toutK, KK[2][1] + KK[3][1], "r", [2, 3]], ["ถอนเงินสด", KK[3][0], KK[3][1], "x", [3]], ["ฝากเงินสด", KK[1][0], KK[1][1], "g", [1]], ["โอนออก / จ่าย", KK[2][0], KK[2][1], "r", [2]], ["รับโอน", KK[0][0], KK[0][1], "", [0]], ["เงินผู้เสียหายโอนเข้า", KK[4][0], KK[4][1], "y", [4]], ["สุทธิ (เข้า − ออก)", tinK - toutK, nAll, "", []]]
      .map(([l, v, n, c, ks]) => `<div class="card kpi click ${c}${ks.length && kOn(ks) ? " on" : ""}" data-kk="${ks.join(",")}" title="${ks.length ? "กรองชาร์ตและตาราง: " + l : "ทุกประเภทรายการ"}"><div class="l">${l}</div><div class="v">${M(v)}</div><div class="s">${fmt(v)} บาท</div><div class="s">${fmt0(n)} ${l.startsWith("สุทธิ") ? "แถวข้อมูล" : "ครั้ง"}</div></div>`).join("");
    $("#fSum").textContent = TXV ? `ไล่เงินผู้บริจาค ${fmt0(IDX.length)} รายการ · ${DNT.mode === "full" ? "ยอดเต็มของรายการ (เกินยอดบริจาคได้)" : "ยอด = ส่วนของเงินบริจาคที่ไล่ได้"} · เงินออกรวมนับทุกทอด` : `${fmt0(IDX.length)} แถว`;
    { const yr = F.from.slice(5) === "01-01" && F.to === F.from.slice(0, 4) + "-12-31" ? F.from.slice(0, 4) : "";
      const pk_ = F.from <= DB.lo && F.to >= DB.hi ? "all" : F.from <= DB.lo && F.to === DB.pre ? "before" : F.from === DB.cut && F.to >= DB.hi ? "after" : "";
      const gl = (g) => DB.groups[g][1].split(" (")[0];
      const L = { per: [pk_ === "all" ? "ทุกช่วงเวลา" : pk_ === "before" ? "ก่อนเกิดเหตุ" : pk_ === "after" ? "ตั้งแต่เกิดเหตุ" : yr ? "ปี " + (+yr + 543) : `${dTh(F.from)} – ${dTh(F.to)}`, pk_ !== "all"],
        acc: [[F.gx && F.gx.size ? (F.gx.size === 1 ? "ทั้งกลุ่ม " + DB.groups[[...F.gx][0]][1].split(" (")[0] : `ทั้งกลุ่ม ${F.gx.size}`) : "", F.accs.size === 1 ? DB.accounts[[...F.accs][0]].name : F.accs.size ? `บัญชี ${F.accs.size}` : ""].filter(Boolean).join(" + ") || "ทุกบัญชี", F.accs.size > 0 || !!(F.gx && F.gx.size)],
        kind: [F.kinds.size === 1 ? DB.kinds[[...F.kinds][0]].split(" (")[0] : F.kinds.size ? `ประเภทรายการ ${F.kinds.size}` : "ทุกประเภทรายการ", F.kinds.size > 0],
        cpg: [F.cpg.size === 1 ? "คู่โอน: " + gl([...F.cpg][0]) : F.cpg.size ? `กลุ่มคู่โอน ${F.cpg.size}` : "ทุกกลุ่มคู่โอน", F.cpg.size > 0],
        cash: [F.cpm === "raw" ? "ยอดโอนตรง" : (F.cpm === "pair" ? "เฉพาะคู่ถอน-ฝาก" : "รวมคู่ถอน-ฝาก") + (F.pq.size ? ` · ${F.pq.size} ประเภท` : ""), F.cpm !== "raw"] };

      $$("[data-dd]", m).forEach((b_) => { const k_ = b_.dataset.dd, v = L[k_], t_ = k_ === "cash" && !v[1] ? b_.dataset.l : v[0]; b_.querySelector("em").textContent = t_; b_.title = `${b_.dataset.l}: ${v[0]}`; b_.classList.toggle("on", v[1]); const x_ = $(`.rbx[data-fax="${k_}"]`, m); if (x_) x_.hidden = !v[1]; });
      { const n_ = ["per", "acc", "kind", "cpg", "cash"].filter((k) => L[k][1]).length + (F.min ? 1 : 0) + (F.q ? 1 : 0) + (F.dn ? 1 : 0);
        $("#ribN").textContent = n_ ? `(${n_})` : "";
        $("#fAct").innerHTML = F.q && !F.dn && !IDX.length ? `<span class="muted">ไม่พบ “${esc(F.q)}” ในคู่โอนตามตัวกรอง</span>` : ""; }
      $$("[data-p]", m).forEach((b_) => b_.classList.toggle("on", b_.dataset.p === pk_));
      $("#fYr").value = yr && !pk_ ? yr : "";
      $("#pqRow").hidden = F.cpm === "raw";
      $("#fMin").classList.toggle("on", F.min > 0);
      $("#fClear").hidden = !(pk_ !== "all" || F.accs.size || (F.gx && F.gx.size) || F.kinds.size || F.cpg.size || F.min || F.q || F.cpm !== "raw" || F.pq.size || F.dn);
      $("#flS").value = F.fls || "sum"; { const ac = F.fls === "acc"; $("#flM").hidden = $("#flN").hidden = $("#flC").hidden = ac; $("#flT").hidden = ac && !(F.dn && DNQ); } $("#flM").value = F.flm; $("#flN").value = F.fln; $("#flC").value = F.flc; { const t = $("#flT"), dm = !!(F.dn && DNQ); if (t.dataset.m !== (dm ? "d" : "n")) { t.dataset.m = dm ? "d" : "n"; t.innerHTML = dm ? FLT_DN : FLT_FL; t.title = dm ? "วิธีไล่เงินผู้บริจาค" : "วิธีไล่เงินเมื่อกดกล่อง ▼ คลี่ทอดถัดไป (กดได้หลายกล่อง)"; }
        t.value = dm ? (F.dnm || "full") : F.flt === false ? "all" : F.flt === "pro" ? "pro" : "fifo"; }
      segSync(m); $("#flow").classList.toggle("flall", F.fln >= FL_ALL && F.fls !== "acc"); }
    $$("[data-k]", m).forEach((b) => b.classList.toggle("on", F.kinds.has(+b.dataset.k)));
    $$("[data-c]", m).forEach((b) => b.classList.toggle("on", F.cpg.has(+b.dataset.c)));
    $$("[data-g]", m).forEach((b) => b.classList.toggle("on", gAcc[b.dataset.g].every((i) => F.accs.has(i))));
    $$("[data-a]", m).forEach((b) => (b.checked = F.accs.has(+b.dataset.a)));
    $$("[data-gx]", m).forEach((b) => b.classList.toggle("on", !!(F.gx && F.gx.has(+b.dataset.gx))));
    $$("[data-gn]", m).forEach((e) => { const ids = gAcc[e.dataset.gn]; e.textContent = `${ids.filter((i) => F.accs.has(i)).length}/${ids.length}`; });
    $$("button[data-cs]", m).forEach((b) => b.classList.toggle("on", F.cps === b.dataset.cs));
    $$("[data-fm]", m).forEach((b) => b.classList.toggle("on", F.flm === b.dataset.fm));
    $$("[data-cm]", m).forEach((b) => b.classList.toggle("on", F.cpm === b.dataset.cm));
    $$("[data-pq]", m).forEach((b) => { const q = +b.dataset.pq; b.classList.toggle("on", q ? F.pq.has(q) : !F.pq.size); b.disabled = F.cpm === "raw"; });
    $$("[data-fn]", m).forEach((b) => b.classList.toggle("on", F.fln === +b.dataset.fn));
    $$("[data-fc]", m).forEach((b) => b.classList.toggle("on", F.flc === +b.dataset.fc));
    { const c_ = $("#flClr"); if (c_) c_.hidden = !F.chain.length; }
    { const tf = $("#txFb"); if (tf) tf.innerHTML = FHIST.length ? `<button class="ibx fbk" data-fb="1" title="ย้อนกลับ (ตัวกรองก่อนหน้า)" aria-label="ย้อนกลับ">${IC("back", 16)}${FHIST.length > 1 ? `<small>${FHIST.length}</small>` : ""}</button>` : ""; }
    { const fb_ = $("#flBack"); if (fb_) { fb_.hidden = !FHIST.length; fb_.querySelector("span").textContent = FHIST.length > 1 ? FHIST.length : ""; } }
    FA_IDX = IDX; drawFlow($("#flow"), pair); ONRS = () => drawFlow($("#flow"), pair);
    tlRender();

    const accL = (ai) => { const a = DB.accounts[ai]; return `${gTag(DB.groups[a.g][2], a.name)} <small class="muted">${a.bank} ${a.acc}</small>`; };
    const cpL = (ci) => { const c = DB.cps[ci]; return `<span class="gbar" style="--c:${DB.groups[c[3]][2]}">${c[1] ? esc(c[1]) : `<span class="muted">ไม่ระบุชื่อ</span>`} <small class="muted">${esc(c[2] || "")} ${esc(c[0] || "")}</small></span>`; };
    const cpT = (ci) => { const c = DB.cps[ci]; return `${c[1] || ""} ${c[2] || ""} ${c[0] || ""}`.trim(); }, acT = (ai) => { const a = DB.accounts[ai]; return `${a.name} ${a.bank} ${a.acc}`; };
    const cpRows = []; for (const [key, v] of pair) { const ci = Math.floor(key / 1024), ai = key % 1024, c = DB.cps[ci], gl = cgL(c);
      if (v[0] > 0) cpRows.push({ ci, ai, inn: 1, g: c[3], gl, i: v[0], o: 0, n: v[2], v: v[0], I: PI.get(key * 2) });
      if (v[1] > 0) cpRows.push({ ci, ai, inn: 0, g: c[3], gl, i: 0, o: v[1], n: v[3], v: v[1], I: PI.get(key * 2 + 1) }); }
    cpRows.sort((x, y) => y.v - x.v);
    const cpDet = (r) => { const I = (r.I || []).slice().sort((a, b) => DB.tx[a][1] - DB.tx[b][1] || a - b);
      return `<table class="dtx"><tr><th>#</th><th>วันเวลา</th><th>ผู้โอน</th><th>ผู้รับ</th><th>ช่องทาง</th><th class="n">ยอดที่ไล่ได้ (บาท)</th><th class="n">ยอดเต็มรายการ</th></tr>${I.map((i, k) => { const t_ = DB.tx[i], [fr, to] = txSides(i);
        return `<tr class="click" data-dti="${i}" title="ดูรายละเอียดรายการนี้"><td>${k + 1}</td><td>${dTh(min2iso(t_[1]))} ${txT(i)}</td><td>${esc(fr)}</td><td>${esc(to)}</td><td class="chn">${esc(txCh(i))}</td><td class="n"><b>${fmt(TXV ? TXV.get(i) : t_[3])}</b></td><td class="n">${fmt(t_[3])}</td></tr>`; }).join("")}</table>`; };
    xtMount($("#tCp"), { id: "anaCp2", title: "คู่โอนรายใหญ่ (ตามตัวกรองของหน้า)", noBar: true, pre: FHIST.length ? `<button class="ibx fbk" data-fb="1" title="ย้อนกลับ (ตัวกรองก่อนหน้า)" aria-label="ย้อนกลับ">${IC("back", 16)}${FHIST.length > 1 ? `<small>${FHIST.length}</small>` : ""}</button>` : "",
      note: "1 แถว = 1 คู่ ผู้โอน → ผู้รับ (บัญชีที่มี statement = ป้ายสี ; คู่โอน = แถบสีกลุ่ม) · ค้นหา / กรองกลุ่มคู่โอน ใช้ช่องค้นหาและตัวกรองด้านบน · กรวยที่หัวคอลัมน์ = กรองเฉพาะในตารางนี้ · กดแถว = ดูรายการของคู่นั้น",
      rows: cpRows, lims: [50, 100, 200, 0], xl: "คู่โอนรายใหญ่ (ตามตัวกรอง)", sort0: [], sum: (R) => `รวม ${M(R.reduce((t, r) => t + r.v, 0))}`,
      cols: [["#", () => 0, "n"], ["ผู้โอน", (r) => (r.inn ? cpT(r.ci) : acT(r.ai)), "t", (r) => (r.inn ? cpL(r.ci) : accL(r.ai))], ["ผู้รับ", (r) => (r.inn ? acT(r.ai) : cpT(r.ci)), "t", (r) => (r.inn ? accL(r.ai) : cpL(r.ci))],
        ["กลุ่มคู่โอน", (r) => r.gl, "t", (r) => gTag(DB.groups[r.g][2], r.gl)],
        ["ยอดเงิน (บาท)", (r) => r.v, "a", (r) => `<b>${fmt(r.v)}</b>`], ["ครั้ง", (r) => r.n, "a", (r) => fmt0(r.n)]],
      ...(TXV ? { detail: cpDet, key: (r) => `${r.ci}:${r.ai}:${r.inn}` } : {}),
      rowAttr: () => `class="click" title="${TXV ? "แตกรายการย่อยของคู่นี้" : "ดูรายการของคู่นี้"}"`, onRow: (r) => { const s = fSnap(); s._y = scrollY; FHIST.push(s); const c = DB.cps[r.ci]; F.q = c[0] || c[1]; $("#fQ").value = F.q; F.accs = new Set([r.ai]); F.gx = new Set(); upd(); setTimeout(() => { const t = $("#txH"); if (t) t.scrollIntoView({ behavior: "smooth", block: "start" }); }, 30); } });
    SORTED = txSort(IDX);
    const big = SORTED.slice(0, SHOWN);
    $("#txLab").textContent = `${fmt0(big.length)} / ${fmt0(IDX.length)} แถว · ${TXS.map(([k, d]) => `${TXC[k]} ${d > 0 ? "↑" : "↓"}`).join(" , ")}`;
    $("#more").hidden = big.length >= IDX.length;
    const th = (k, l, cls) => { const n = TXS.findIndex((x) => x[0] === k); return `<th class="srt ${cls || ""} ${n >= 0 ? "on" : ""}" data-ts="${k}">${l}${n >= 0 ? ` <small>${TXS[n][1] > 0 ? "▲" : "▼"}${TXS.length > 1 ? n + 1 : ""}</small>` : ""}</th>`; };
    $("#tTx").innerHTML = `<table><tr>${th("t", "วันเวลา")}${th("s", "ผู้โอน")}${th("d", "ผู้รับ")}${th("h", "ช่องทาง")}${th("v", "ยอดเงิน (บาท)", "n")}${th("g", "กลุ่มคู่โอน")}</tr>` +
      big.map((i) => { const r = DB.tx[i], a = DB.accounts[r[0]], c = DB.cps[cpOf(i)], iso = min2iso(r[1]), q = txQ(i), inn = IN_K.includes(r[2]);
        const me = `${gTag(DB.groups[a.g][2], a.name)} <small class="muted">${a.bank} ${a.acc}</small>`;
        const cp = `<span class="gbar" style="--c:${DB.groups[c[3]][2]}">${esc(c[1])} <small class="muted">${c[2]} ${c[0]}</small></span>${q && F.cpm !== "raw" && pqOn(q) ? `<br><small style="color:${PKC[q]}">● คู่ถอน-ฝาก: ${esc(DB.pk[q])}${DB.txp && DB.txp[i] ? ` — ถอน ${fmt(DB.txp[i][0])} บาท ฝาก ${fmt(DB.txp[i][1])} บาท` : ""}</small>` : ""}`;
        return `<tr class="click" data-ti="${i}" title="ไล่เงินเป็นทอดจากรายการนี้"><td>${dTh(iso)} ${txT(i)}</td><td>${inn ? cp : me}</td><td>${inn ? me : cp}</td><td class="chn">${esc(txCh(i))}</td><td class="n"><b>${fmt(TXV ? TXV.get(i) : r[3])}</b>${TXV && TXV.get(i) < r[3] - 0.005 ? `<br><small class="muted" title="ยอดที่ไล่ได้จากเงินบริจาค / ยอดเต็มของรายการ">จากรายการ ${fmt(r[3])}</small>` : ""}</td><td>${gTag(DB.groups[c[3]][2], cgL(c))}</td></tr>`; }).join("") + "</table>";
    $("#tTx").onclick = (e) => { const h = e.target.closest("th[data-ts]");
      if (!h) { const tr = e.target.closest("tr[data-ti]"); if (tr) { TLS.hist.push(TLS.seed); TLS.keep = true; TLS.seed = tlSeedTx(+tr.dataset.ti); TLS.v = "lst"; TLS.open = true; tlRender(); $("#tlBox").scrollIntoView({ behavior: "smooth", block: "start" }); } return; } const k = h.dataset.ts, n = TXS.findIndex((x) => x[0] === k);
      if (n < 0) TXS.push([k, k === "v" ? -1 : 1]); else if (TXS[n][1] === (k === "v" ? -1 : 1)) TXS[n][1] *= -1; else TXS.splice(n, 1);
      if (!TXS.length) TXS = TXS0(); SHOWN = 200; upd(true); };
    if (tableOnly) return;

    ["time", "cpg", "acc"].forEach((k) => CH[k] && (CH[k].destroy(), delete CH[k]));
    const tks = [...byT.keys()].sort((x, y) => x - y);
    $("#granLab").textContent = gy ? "รายปี" : "รายเดือน";
    CH.time = new Chart($("#cTime"), { type: "bar", data: { labels: tks.map((t) => gy ? String(t + 543) : `${MTH[t % 12 + 1]} ${String(Math.floor(t / 12) + 543).slice(2)}`),
        datasets: DB.kinds.map((l, k) => ({ label: l.split(" (")[0], data: tks.map((t) => (IN_K.includes(k) ? 1 : -1) * byT.get(t)[k] / 1e6), backgroundColor: KCOL[k], stack: "s" })).filter((d) => d.data.some((v) => v)) },
      options: { maintainAspectRatio: false, onClick: (ev, els) => { if (!els.length) return; const t = tks[els[0].index]; FHIST.push(fSnap());
          if (gy) { F.from = `${t}-01-01`; F.to = `${t}-12-31`; } else { const m = `${Math.floor(t / 12)}-${String(t % 12 + 1).padStart(2, "0")}`; [F.from, F.to] = monRange(m); }
          if (F.from < DB.lo) F.from = DB.lo; if (F.to > DB.hi) F.to = DB.hi; const a = $("#fFrom"), b = $("#fTo"); if (a) a.value = F.from; if (b) b.value = F.to; F.noAuto = false; upd(); toast(`กรองช่วง ${dTh(F.from)} – ${dTh(F.to)} · ดูรายการในตารางด้านล่าง`); },
        scales: { x: { stacked: true, ticks: { maxRotation: 90, autoSkip: true } }, y: { stacked: true, title: { display: true, text: "ล้านบาท (เข้า + / ออก −)" } } }, plugins: { tooltip: { callbacks: { label: (c) => ` ${c.dataset.label} ${fmt(Math.abs(c.raw) * 1e6)}` } } } } });
    const hb = (id, keys, lab, col, onPick) => new Chart($(id), { type: "bar", data: { labels: keys.map(lab), datasets: [{ label: "เงินเข้า", data: keys.map((k) => k[1][0] / 1e6), backgroundColor: "#1565C0" }, { label: "เงินออก", data: keys.map((k) => k[1][1] / 1e6), backgroundColor: "#B3261E" }] },
      options: { indexAxis: "y", maintainAspectRatio: false, onClick: (e, el) => { if (el.length) onPick(keys[el[0].index][0]); }, scales: { x: { title: { display: true, text: "ล้านบาท" } }, y: { ticks: { font: { size: 11 } } } }, plugins: { tooltip: { callbacks: { label: (c) => ` ${c.dataset.label} ${fmt(c.raw * 1e6)}` } } } } });
    const gs = Object.entries(byG).sort((x, y) => (y[1][0] + y[1][1]) - (x[1][0] + x[1][1])).slice(0, 14);
    CH.cpg = hb("#cCpg", gs, (k) => DB.groups[k[0]][1].split(" (")[0], null, (g) => { FHIST.push(fSnap()); tog(F.cpg, +g); upd(); });
    const as = Object.entries(byA).sort((x, y) => (y[1][0] + y[1][1]) - (x[1][0] + x[1][1])).slice(0, 14);
    CH.acc = hb("#cAcc", as, (k) => { const a = DB.accounts[k[0]]; return `${a.name.slice(0, 26)} (${a.bank} ${a.acc})`; }, null, (a) => { FHIST.push(fSnap()); tog(F.accs, +a); upd(); });
  }
  const fb = $("#flow"), tip = $("#flTip");
  fb.onmousemove = (e) => { const t = e.target.closest("[data-tip]"); if (!t) { tip.hidden = true; return; } tip.textContent = t.dataset.tip; tip.hidden = false; tip.style.left = Math.max(4, Math.min(innerWidth - tip.offsetWidth - 8, e.clientX + 14)) + "px"; tip.style.top = (e.clientY + 16) + "px"; };
  fb.onmouseleave = () => (tip.hidden = true);
  fb.onclick = (e) => {
    if (e.target.closest("[data-dnoff]")) { F.dn = false; DNT = null; tip.hidden = true; const q_ = $("#fQ"); if (q_) q_.value = F.q; return upd(); }
    if (e.target.closest("[data-dnrep]")) { tip.hidden = true; return wpDonorOpen(); }
    const fa = e.target.closest("[data-fae]"); if (fa) { tip.hidden = true; return faOpen(fa.dataset.fae); }
    const fo = e.target.closest("[data-faall]"); if (fo) { FA_OK = fo.dataset.faall; return drawFlowAcc(fb); }
    const ti = e.target.closest("[data-ti]"); if (ti) { tip.hidden = true; TLS.hist.push(TLS.seed); TLS.keep = true; TLS.seed = tlSeedTx(+ti.dataset.ti); TLS.v = "lst"; TLS.open = true; tlRender(); $("#tlBox").scrollIntoView({ behavior: "smooth", block: "start" }); return; }
    if (e.target.closest("[data-dnauto]")) { FHIST.push(fSnap()); F.dnx = null; tip.hidden = true; return upd(); }
    if (F.dn) { const g2 = e.target.closest("[data-n]"); if (g2 && dnTog(g2.dataset.n)) { tip.hidden = true; return upd(); } }
    const g = e.target.closest("[data-n]"); if (!g || F.dn) { const t = e.target.closest("[data-tip]"); if (t) toast(t.dataset.tip); return; }
    const col = +g.dataset.n.split(":")[0], id = g.dataset.n.split(":")[1], k = +id.slice(1);
    if (col >= 2 && id !== "o" && srcAccs(id).length) { FHIST.push(fSnap()); const at = col - 2;
      const C = (F.chain || []).map((a) => (Array.isArray(a) ? [...a] : [a])), S = C[at] || [];
      if (S.includes(id)) { const S2 = S.filter((x) => x !== id); F.chain = S2.length ? C.slice(0, at).concat([S2], C.slice(at + 1)) : C.slice(0, at); }
      else { C[at] = S.concat([id]); F.chain = C.slice(0, at + 1).concat(C.slice(at + 1)); }
      F.noAuto = !(F.chain && F.chain.length); if (at === 0) F.chAuto = false;
      if (F.noAuto) F.chOnly = false;
      tip.hidden = true; return upd(); }
    if (col >= 3) { toast("บัญชีนี้ยังไม่มี statement จึงไล่ทอดต่อไม่ได้"); return; }
    if ("gcGa".includes(id[0])) FHIST.push(fSnap());
    if (id[0] === "g") tog(F.cpg, k);
    else if (id[0] === "c") { const cp = DB.cps[k]; F.q = cp[0] || cp[1]; $("#fQ").value = F.q; }
    else if (id[0] === "G" || id[0] === "a") { const ids = id[0] === "G" ? gAcc[k] || [] : [k], all = ids.every((i) => F.accs.has(i));
      if (e.shiftKey || e.ctrlKey || e.metaKey) ids.forEach((i) => (all ? F.accs.delete(i) : F.accs.add(i)));
      else { const same = all && F.accs.size === ids.length; F.accs.clear(); if (!same) ids.forEach((i) => F.accs.add(i)); }
      toast(F.accs.size ? `ผู้โอน: ${id[0] === "G" ? DB.groups[k][1].split(" (")[0] : DB.accounts[k].name} — ตารางด้านล่างแสดงเฉพาะผู้โอนนี้` : "แสดงทุกผู้โอน"); }
    else return;
    tip.hidden = true; upd();
  };
  upd();
}
const monRange = (m) => [m + "-01", new Date(Date.UTC(+m.slice(0, 4), +m.slice(5, 7), 0)).toISOString().slice(0, 10)];
Object.assign(ICP, {
  search: '<circle cx="11" cy="11" r="6.5"/><path d="M16 16l5 5"/>',
  link: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1.2 1.2"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1.2-1.2"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  bag: '<path d="M5 8h14l-1 12H6z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>',
  zoom: '<circle cx="11" cy="11" r="6.5"/><path d="M16 16l5 5M8.5 11h5M11 8.5v5"/>',
});
const WIDE = matchMedia("(min-width:1100px)");
const isWide = () => WIDE.matches;
let ONRS = null, RST = 0;
WIDE.addEventListener("change", () => DB && render());
addEventListener("resize", () => { clearTimeout(RST); RST = setTimeout(() => ONRS && MAIN && MAIN.isConnected && ONRS(), 180); });
let TXORD = null;
function txOrder() {
  if (TXORD) return TXORD;
  const n = DB.tx.length, o = new Int32Array(n); for (let i = 0; i < n; i++) o[i] = i;
  TXORD = o.sort((a, b) => DB.tx[a][1] - DB.tx[b][1] || (IN_K.includes(DB.tx[b][2]) - IN_K.includes(DB.tx[a][2])) || a - b);
  return TXORD;
}
function runTrace(items, mode, cont, maxHop, boxOf) {
  const P = []; let cut = false;
  const endOf = (i, dai, from, hop, ci) => (dai < 0 ? (DB.tx[i][2] === 3 ? "ถอนเงินสด" : "ปลายทางไม่มี statement") : dai === from ? "โอนภายในบัญชีเดียวกัน"
    : hop >= maxHop ? `ถึงทอดที่ ${maxHop} (หยุดไล่)` : !cont(hop, ci) ? "ไม่ได้คลี่ทอดต่อ" : "");
  if (mode !== "pro") {
    const outs = new Map(), used = new Map(), jump = new Map();
    const getOuts = (ai) => { let o = outs.get(ai); if (!o) { o = txOfAcc(ai).filter((i) => !IN_K.includes(DB.tx[i][2])).sort((p, q) => DB.tx[p][1] - DB.tx[q][1] || p - q); outs.set(ai, o); used.set(ai, new Float64Array(o.length)); jump.set(ai, Int32Array.from(o, (_, k) => k)); } return o; };
    const find = (J, k) => { let r = k; while (r < J.length && J[r] !== r) r = J[r]; while (k < J.length && J[k] !== k) { const nx = J[k]; J[k] = r; k = nx; } return r; };
    const addTx = (i, take, hop, par, t0, sbox) => {
      if (P.length >= TL_CAP) { cut = true; return; }
      const r = DB.tx[i], ci = cpOf(i), dai = accOfCp(ci), end = endOf(i, dai, r[0], hop, ci);
      const p = { id: P.length, par, hop, t: r[1], i, from: r[0], ci, to: dai, amt: take, full: r[3], t0, end, sbox };
      P.push(p);
      if (!end) push(dai, r[1], take, hop + 1, p.id, boxOf(ci));
    };
    const push = (ai, t, amt, hop, par, sbox) => {
      const o = getOuts(ai), U = used.get(ai), J = jump.get(ai);
      let lo = 0, hi = o.length; while (lo < hi) { const m = (lo + hi) >> 1; if (DB.tx[o[m]][1] < t) lo = m + 1; else hi = m; }
      let k = find(J, lo), rem = amt;
      while (rem > 0.005 && k < o.length && !cut) {
        const i = o[k], take = Math.min(rem, DB.tx[i][3] - U[k]);
        if (take > 0.005) { U[k] += take; rem -= take; addTx(i, take, hop, par, t, sbox); }
        if (DB.tx[i][3] - U[k] <= 0.005) { J[k] = k + 1; k = find(J, k); } else break;
      }
      if (rem > 0.005 && !cut) P.push({ id: P.length, par, hop, t, i: -1, from: ai, ci: -1, to: -1, amt: rem, full: 0, t0: t, end: "คงอยู่ในบัญชี (ยังไม่พบรายการโอนออก)", sbox });
    };
    for (const x of items) { if (cut) break; if (x.i != null) addTx(x.i, x.amt, 1, -1, DB.tx[x.i][1], ""); else push(x.ai, x.t, x.amt, 1, -1, ""); }
    return { P, cut };
  }

  const nA = DB.accounts.length, bal = new Float64Array(nA), B = new Map(), last = new Map(), abox = new Map(), crumb = new Map();
  const seedOut = new Map(), seedIn = items.filter((x) => x.i == null).sort((a, b) => a.t - b.t); let si = 0;
  for (const x of items) if (x.i != null) seedOut.set(x.i, (seedOut.get(x.i) || 0) + x.amt);
  const bucket = (ai) => { let b = B.get(ai); if (!b) B.set(ai, (b = new Float64Array(maxHop + 2))); return b; };
  const crumbAdd = (ai, v, t, h) => { const c = crumb.get(ai) || [0, t, h]; c[0] += v; c[1] = t; c[2] = Math.min(c[2], h); crumb.set(ai, c); };
  const deliver = (i, take, hop, t0, sbox) => {
    if (P.length >= TL_CAP) { cut = true; return; }
    const r = DB.tx[i], ci = cpOf(i), dai = accOfCp(ci), end = endOf(i, dai, r[0], hop, ci);
    P.push({ id: P.length, par: -1, hop, t: r[1], i, from: r[0], ci, to: dai, amt: take, full: r[3], t0, end, sbox });
    if (!end) { bucket(dai)[hop + 1] += take; last.set(dai, r[1]); if (!abox.has(dai)) abox.set(dai, boxOf(ci)); }
  };
  const ord = txOrder();
  let firstT = Infinity; for (const x of items) firstT = Math.min(firstT, x.i != null ? DB.tx[x.i][1] : x.t);
  for (let q = 0; q < ord.length && !cut; q++) {
    const i = ord[q], r = DB.tx[i], ai = r[0], inflow = IN_K.includes(r[2]);
    while (si < seedIn.length && seedIn[si].t <= r[1]) { const s = seedIn[si++]; bucket(s.ai)[1] += s.amt; last.set(s.ai, s.t); }
    if (inflow) { bal[ai] += r[3]; continue; }
    if (seedOut.has(i)) { deliver(i, seedOut.get(i), 1, r[1], ""); bal[ai] -= r[3]; continue; }
    if (r[1] >= firstT) {
      const b = B.get(ai);
      if (b) { let tot = 0; for (let h = 1; h <= maxHop; h++) tot += b[h];
        if (tot > 0.005) {
          const tr = Math.min(tot, r[3] * tot / Math.max(bal[ai], tot));
          for (let h = 1; h <= maxHop; h++) { if (b[h] <= 0) continue; const take = tr * b[h] / tot; b[h] -= take;
            if (take >= 1) deliver(i, take, h, last.get(ai) ?? r[1], abox.get(ai) || ""); else crumbAdd(ai, take, r[1], h); }
          let left = 0; for (let h = 1; h <= maxHop; h++) left += b[h];
          if (left < 1) { crumbAdd(ai, left, r[1], 1); B.delete(ai); }
        } }
    }
    bal[ai] -= r[3];
  }
  while (si < seedIn.length) { const s = seedIn[si++]; bucket(s.ai)[1] += s.amt; last.set(s.ai, s.t); }
  for (const [ai, b] of B) for (let h = 1; h <= maxHop; h++) if (b[h] > 0.005) P.push({ id: P.length, par: -1, hop: h, t: last.get(ai) || 0, i: -1, from: ai, ci: -1, to: -1, amt: b[h], full: 0, t0: last.get(ai) || 0, end: "คงอยู่ในบัญชี (ยังไม่พบรายการโอนออก)", sbox: abox.get(ai) || "" });
  for (const [ai, c] of crumb) if (c[0] > 0.005) P.push({ id: P.length, par: -1, hop: c[2], t: c[1], i: -1, from: ai, ci: -1, to: -1, amt: c[0], full: 0, t0: c[1], end: "เศษยอดย่อย (ต่ำกว่า 1 บาทต่อรายการ)", sbox: abox.get(ai) || "" });
  return { P, cut };
}
const trMode = () => (F && F.flt === "pro" ? "pro" : "fifo");
const trName = (m) => (m === "pro" ? "ตามสัดส่วน" : "เข้าก่อนออกก่อน");

let TLS = { v: "lst", from: "", to: "", seed: null, hist: [], open: false }, TLC = { key: "", res: null, ck: null };
const TL_MAX = 10, TL_CAP = 30000;
const TLV = [["lst", "รายการ"], ["grp", "รวมก้อน"], ["hop", "ตามทอด"], ["end", "ปลายสาย"]];
const tlAcc = (ai) => { const a = DB.accounts[ai]; return `${a.name || ""} · ${a.bank} ${a.acc}`; };
const tlCp = (ci) => { const c = DB.cps[ci]; return `${c[1] || DB.groups[c[3]][1].split(" (")[0]}${c[0] ? ` · ${c[2]} ${c[0]}` : ""}`; };
const tlIso = (t, i) => { const s = min2iso(t); return `${s.slice(0, 10)} ${s.slice(11, 16)}${i != null && i >= 0 && txSec(i) >= 0 ? ":" + String(txSec(i)).padStart(2, "0") : ""}`; };
const tlTh = (s) => `${dTh(s.slice(0, 10))} ${s.slice(11)}`;
const tlMin = (s) => (s ? day2min(s.slice(0, 10)) + (+s.slice(11, 13) || 0) * 60 + (+s.slice(14, 16) || 0) : null);
const tlGap = (m) => {
  if (m == null || m < 0) return ""; if (m < 60) return `${Math.round(m)} นาที`; if (m < 1440) return `${Math.floor(m / 60)} ชม. ${Math.round(m % 60)} นาที`;
  let d = Math.round(m / 1440); const y = Math.floor(d / 365); d -= y * 365; const mo = Math.floor(d / 30); d -= mo * 30;
  return [y ? `${y} ปี` : "", mo ? `${mo} เดือน` : "", d || (!y && !mo) ? `${d} วัน` : ""].filter(Boolean).join(" ");
};
function tlSeedTx(i) {
  const r = DB.tx[i], out = !IN_K.includes(r[2]);
  return { label: `${out ? "รายการโอนออก" : "เงินเข้า"} ${tlTh(tlIso(r[1], i))} · ${DB.accounts[r[0]].name || DB.accounts[r[0]].acc} ${out ? "→ " + tlCp(cpOf(i)) : ""} · ${fmt(r[3])} บาท`,
    items: out ? [{ i, amt: r[3] }] : [{ ai: r[0], t: r[1], amt: r[3] }] };
}
function tlSeeds() {
  if (TLS.seed) return TLS.seed;
  const C0 = ((F.chain || [])[0] || []).filter((id) => /^[cg]\d/.test(id)); if (!C0.length || F.dn) return null;
  const set = new Set(C0), det = F.flm === "d", items = [];
  for (const i of filterTx()) { const r = DB.tx[i]; if (IN_K.includes(r[2])) continue; const ci = cpOf(i); if (set.has(det ? "c" + ci : "g" + DB.cps[ci][3])) items.push({ i, amt: r[3] }); }
  return { label: `${C0.map((id) => flowInfo0(id).lab).join(" + ")} — รายการทอด 1 ตามชาร์ต`, items, chart: true, col: flowInfo0(C0[0]).col };
}
function tlTrace(sd) {
  const a = tlMin(TLS.from), b = tlMin(TLS.to), tOf = (x) => (x.i != null ? DB.tx[x.i][1] : x.t);
  const items = sd.items.filter((x) => sd.items.length === 1 || ((a == null || tOf(x) >= a) && (b == null || tOf(x) <= b))).sort((x, y) => tOf(x) - tOf(y));
  const { P, cut } = runTrace(items, trMode(), () => true, TL_MAX, () => "");
  return { P, cut, n: items.length, total: items.reduce((t, x) => t + x.amt, 0), label: sd.label, mode: trMode(), t1: items.length ? tOf(items[0]) : null, t2: items.length ? tOf(items[items.length - 1]) : null };
}
const tlTo = (p) => (p.i < 0 ? "(คงอยู่ในบัญชี)" : p.to >= 0 ? tlAcc(p.to) : tlCp(p.ci));

const accCol = (ai) => DB.groups[DB.accounts[ai].g][2], cpCol = (ci) => DB.groups[DB.cps[ci][3]][2];
const gTag = (c, t) => `<span class="gtag" style="--c:${c}"><i></i>${esc(t)}</span>`;

const cgL = (c) => { const g = DB.groups[c[3]][1].split(" (")[0], s = DB.subs && DB.subs[c[4]]; return s && s.indexOf("นามสกุลเดียวกับ") === 0 ? `${g} · ${s}` : g; };
const tlToC = (p) => (p.i < 0 ? flowInfo0("rem").col : p.to >= 0 ? accCol(p.to) : cpCol(p.ci));

const t1Col = () => (DB.groups.find((g) => g[0] === "t1") || [0, 0, "#1565C0"])[2];
const tlColOf = (sd) => { const s0 = sd && sd.items && sd.items[0]; return (sd && sd.col) || (s0 && s0.i != null ? accCol(DB.tx[s0.i][0]) : s0 && s0.ai != null ? accCol(s0.ai) : "") || t1Col(); };
const tlCol0 = () => { if (TLS.seed) return tlColOf(TLS.seed); const id = F.dn ? null : ((F.chain || [])[0] || []).find((x) => /^[cg]\d/.test(x)); return id ? flowInfo0(id).col : t1Col(); };
const gfA = (c) => ` style="--c:${c};--ci:${inkOn(c)}"`;
const endCol = (e, c) => (/ถอนเงินสด/.test(e || "") ? (DB.groups.find((g) => g[0] === "cash") || [0, 0, "#9E9E9E"])[2] : /ไม่มี statement/.test(e || "") ? flowInfo0("nst").col : /คงอยู่|หยุดไล่|บัญชีเดียวกัน/.test(e || "") ? flowInfo0("rem").col : c);
function tlRender() {
  const box = $("#tlBox"); if (!box) return;
  box.onclick = (e) => { if (e.target.closest("#tlX")) return; const v = e.target.closest("[data-tlv]"); if (v) { TLS.v = v.dataset.tlv; TLS.keep = true; return tlRender(); }
    if (e.target.closest(".tlh") && !e.target.closest("button")) { TLS.open = false; TLS.keep = true; return tlRender(); }
    const b = e.target.closest("[data-tl]"); if (!b) return; if (b.dataset.tl === "open" || b.dataset.tl === "close") { TLS.open = b.dataset.tl === "open"; TLS.keep = true; return tlRender(); } if (b.dataset.tl === "back") { TLS.seed = TLS.hist.pop() || null; TLS.keep = true; return tlRender(); } if (b.dataset.tl === "rep") tlReport(); };
  box.onchange = (e) => { if (e.target.id === "tlFrom" || e.target.id === "tlTo") { TLS[e.target.id === "tlFrom" ? "from" : "to"] = e.target.value; TLS.keep = true; tlRender(); } };
  const ck = JSON.stringify(F.chain) + trMode(); if (TLC.ck !== null && TLC.ck !== ck && TLS.seed && !TLS.keep) { TLS.seed = null; TLS.hist = []; } TLC.ck = ck; TLS.keep = false;
  if (!TLS.open) { box.innerHTML = `<button class="tlbar0 gf"${gfA(tlCol0())} data-tl="open" title="เปิดวิเคราะห์">${IC("route", 16)} <b>Timeline เส้นเงินเป็นทอด</b><span class="tlgo">${IC("more", 16)}</span></button>`; return; }
  const sd = tlSeeds(), sc = tlColOf(sd), cA = gfA(sc);
  const hd = `<div class="tlh"><h2>${IC("route")} Timeline เส้นเงินเป็นทอด ${infoI("ต้นสาย = รายการทอด 1 ของกล่องที่คลี่ในชาร์ต หรือแถวที่กด (ตารางรายการ / ตารางนี้) · ไล่ตามวิธีที่เลือกในชาร์ต ไม่เกิน " + TL_MAX + " ทอด · ตามทอด = สรุปรายทอดว่าเงินแยกไปทางใด · ปลายสาย = เงินไปจบที่ใด รวมเท่ายอดต้นสาย · เป็นการไล่ตามลำดับเวลา (ข้อสันนิษฐาน) ไม่ใช่การระบุตัวเงิน")}</h2>${TLS.seed ? ibx("back", TLS.hist.length ? "ย้อนกลับ" : "กลับไปตามชาร์ต", 'data-tl="back"') : ""}${ibx("less", "ซ่อน", 'data-tl="close"')}</div>`;
  if (!sd || !sd.items.length) { box.innerHTML = `<div class="card tlc gf"${cA}>${hd}<p class="muted" style="margin:4px 0 0">เลือกกล่อง ▼ ในชาร์ต หรือแถวในตารางรายการ</p></div>`; return; }
  const key = [sd.label, sd.items.length, sd.items.reduce((t, x) => t + x.amt, 0).toFixed(2), TLS.from, TLS.to, trMode()].join("|");
  if (TLC.key !== key) { TLC.res = tlTrace(sd); TLC.key = key; }
  const T = TLC.res, P = T.P, L = P.filter((p) => p.end), sumE = (rx) => L.filter((p) => rx.test(p.end)).reduce((t, p) => t + p.amt, 0);
  const last = P.reduce((m, p) => Math.max(m, p.t), T.t1 || 0), hopMax = P.reduce((m, p) => Math.max(m, p.hop), 0);
  const kp = [["ยอดต้นสาย", M(T.total), `${fmt0(T.n)} รายการ`, sc], ["ไล่ได้ลึกสุด", `${hopMax} ทอด`, `${fmt0(P.length)} รายการย่อย`], ["ระยะเวลาต้นสาย → สุดสาย", tlGap(last - (T.t1 || last)), T.t1 != null ? `${tlTh(tlIso(T.t1))} – ${tlTh(tlIso(last))}` : ""],
    ["ถอนเป็นเงินสด", M(sumE(/ถอนเงินสด/)), "", endCol("ถอนเงินสด")], ["ไปบัญชีที่ไม่มี statement", M(sumE(/ไม่มี statement/)), "", endCol("ไม่มี statement")], ["คงอยู่ในบัญชี / หยุดไล่", M(sumE(/คงอยู่|หยุดไล่|บัญชีเดียวกัน/)), "", endCol("คงอยู่")]];
  box.innerHTML = `<div class="card tlc gf"${cA}>${hd}
    <div class="tlsrc" style="--c:${sc}">${IC("flow", 15)} <b>ต้นสาย:</b> ${esc(T.label)} · <b>วิธีไล่:</b> ${trName(T.mode)}${T.cut ? ` <span class="badge r">ตัดที่ ${fmt0(TL_CAP)} รายการ — ใช้ช่วงเวลาให้แคบลง</span>` : ""}</div>
    <div class="tlbar"><div class="seg">${TLV.map(([k, l]) => `<button data-tlv="${k}" class="${TLS.v === k ? "on" : ""}">${l}</button>`).join("")}</div>
      <label class="tlt">เริ่ม <input type="datetime-local" id="tlFrom" value="${TLS.from}"></label><label class="tlt">ถึง <input type="datetime-local" id="tlTo" value="${TLS.to}"></label>
      ${ibx("doc", "รายงานสรุปเส้นเงิน (Word)", 'data-tl="rep"')}</div>
    <div class="tlk">${kp.map(([l, v, s, c]) => `<div style="--c:${c || "var(--navy)"}"><small>${l}</small><b>${v}</b>${s ? `<span>${s}</span>` : ""}</div>`).join("")}</div>
    <div id="tlX"></div></div>`;
  tlView(T);
}
function tlAgg(T) {
  const G = new Map(), H = new Map(), E = new Map();
  for (const p of T.P) {
    const gk = `${p.hop}|${p.from}|${p.i < 0 ? "rem" : p.to >= 0 ? "a" + p.to : "c" + p.ci}`;
    let g = G.get(gk); if (!g) G.set(gk, (g = { hop: p.hop, from: tlAcc(p.from), to: tlTo(p), fc: accCol(p.from), tc: tlToC(p), n: 0, amt: 0, t1: p.t, t2: p.t, end: p.end || "ไล่ต่อ" })); g.n++; g.amt += p.amt; g.t1 = Math.min(g.t1, p.t); g.t2 = Math.max(g.t2, p.t);
    let h = H.get(p.hop); if (!h) H.set(p.hop, (h = { hop: p.hop, n: 0, amt: 0, fwd: 0, cash: 0, nst: 0, rem: 0, oth: 0, t1: p.t, t2: p.t, acc: new Set() })); h.n++; h.amt += p.amt; h.acc.add(p.from); h.t1 = Math.min(h.t1, p.t); h.t2 = Math.max(h.t2, p.t);
    if (!p.end) h.fwd += p.amt; else if (/ถอนเงินสด/.test(p.end)) h.cash += p.amt; else if (/ไม่มี statement/.test(p.end)) h.nst += p.amt; else if (/คงอยู่/.test(p.end)) h.rem += p.amt; else h.oth += p.amt;
    if (p.end) { const ek = `${p.end}|${p.i < 0 ? "a" + p.from : "c" + p.ci}`; let e = E.get(ek); if (!e) E.set(ek, (e = { end: p.end, to: p.i < 0 ? tlAcc(p.from) : tlCp(p.ci), tc: p.i < 0 ? accCol(p.from) : cpCol(p.ci), n: 0, amt: 0, h1: p.hop, h2: p.hop, t1: p.t, t2: p.t })); e.n++; e.amt += p.amt; e.h1 = Math.min(e.h1, p.hop); e.h2 = Math.max(e.h2, p.hop); e.t1 = Math.min(e.t1, p.t); e.t2 = Math.max(e.t2, p.t); }
  }
  return { G: [...G.values()], H: [...H.values()].sort((a, b) => a.hop - b.hop), E: [...E.values()] };
}
function tlView(T) {
  const host = $("#tlX"), A = tlAgg(T), money = (k) => (r) => fmt(r[k]), tt = (k) => (r) => tlTh(tlIso(r[k]));
  const reseed = (p) => { TLS.hist.push(TLS.seed); TLS.keep = true;
    TLS.seed = { label: `แถว ทอด ${p.hop} · ${tlTh(tlIso(p.t, p.i))} · ${tlAcc(p.from)} → ${tlTo(p)} · ${fmt(p.amt)} บาท`, items: p.i >= 0 ? [{ i: p.i, amt: p.amt }] : [{ ai: p.from, t: p.t0, amt: p.amt }] }; tlRender(); };
  const sumA = (R) => `รวมทุกทอด ${M(R.reduce((t, r) => t + r.amt, 0))}`;
  if (TLS.v === "grp") return xtMount(host, { id: "tlG", title: "รวมก้อนตามทอด / ผู้โอน / ผู้รับ", ph: "ค้นหาชื่อ / เลขบัญชี", rows: A.G, xl: "Timeline เส้นเงิน - รวมก้อน", sort0: [[0, 1], [5, 1]], sum: sumA,
    cols: [["ทอด", (r) => r.hop, "a"], ["จาก", (r) => r.from, "t", (r) => gTag(r.fc, r.from)], ["ไปยัง", (r) => r.to, "t", (r) => gTag(r.tc, r.to)], ["ครั้ง", (r) => r.n, "a"], ["ยอดรวม (บาท)", (r) => r.amt, "a", money("amt")], ["ครั้งแรก", (r) => tlIso(r.t1), "t", tt("t1")], ["ครั้งสุดท้าย", (r) => tlIso(r.t2), "t", tt("t2")], ["ปลายทาง", (r) => r.end, "t", (r) => gTag(endCol(r.end, r.tc), r.end)]],
    facets: [["hop", "ทุกทอด", (r) => "ทอด " + r.hop, [...new Set(A.G.map((r) => r.hop))].sort((a, b) => a - b).map((h) => ["ทอด " + h, "ทอด " + h])], ["end", "ทุกปลายทาง", (r) => r.end]] });
  if (TLS.v === "hop") return xtMount(host, { id: "tlH", title: "สรุปตามทอด", ph: "ค้นหา", rows: A.H, xl: "Timeline เส้นเงิน - ตามทอด", sort0: [[0, 1]], sum: sumA,
    cols: [["ทอด", (r) => r.hop, "a"], ["บัญชีผู้โอน", (r) => r.acc.size, "a"], ["รายการ", (r) => r.n, "a"], ["ยอดในทอดนี้ (บาท)", (r) => r.amt, "a", money("amt")], ["ไล่ต่อทอดถัดไป", (r) => r.fwd, "a", money("fwd")],
      ["ถอนเงินสด", (r) => r.cash, "a", money("cash")], ["ไปบัญชีไม่มี statement", (r) => r.nst, "a", money("nst")], ["คงอยู่ในบัญชี", (r) => r.rem, "a", money("rem")], ["อื่น ๆ", (r) => r.oth, "a", money("oth")], ["ช่วงเวลา", (r) => tlIso(r.t1), "t", (r) => `${tlTh(tlIso(r.t1))} – ${tlTh(tlIso(r.t2))}`]] });
  if (TLS.v === "end") return xtMount(host, { id: "tlE", title: "ปลายสาย — เงินไปจบที่ใด", ph: "ค้นหาปลายทาง", rows: A.E, xl: "Timeline เส้นเงิน - ปลายสาย", sort0: [[2, -1]], sum: (R) => `${M(R.reduce((t, r) => t + r.amt, 0))} จากต้นสาย ${M(T.total)}`,
    cols: [["ประเภทปลายสาย", (r) => r.end, "t", (r) => gTag(endCol(r.end, r.tc), r.end)], ["ปลายทาง", (r) => r.to, "t", (r) => gTag(r.tc, r.to)], ["ยอด (บาท)", (r) => r.amt, "a", money("amt")], ["ครั้ง", (r) => r.n, "a"], ["ทอด", (r) => r.h1, "a", (r) => (r.h1 === r.h2 ? r.h1 : `${r.h1}–${r.h2}`)], ["ครั้งแรก", (r) => tlIso(r.t1), "t", tt("t1")], ["ครั้งสุดท้าย", (r) => tlIso(r.t2), "t", tt("t2")]],
    facets: [["end", "ทุกประเภทปลายสาย", (r) => r.end]] });
  return xtMount(host, { id: "tlL", title: "รายการเรียงตามเวลา", ph: "ค้นหาชื่อ / เลขบัญชี", rows: T.P, xl: "Timeline เส้นเงิน - รายการ", sort0: [[1, 1]], sum: sumA,
    cols: [["ทอด", (r) => r.hop, "a"], ["วันเวลา", (r) => tlIso(r.t, r.i), "t", (r) => tlTh(tlIso(r.t, r.i))], ["จาก", (r) => tlAcc(r.from), "t", (r) => gTag(accCol(r.from), tlAcc(r.from))], ["ไปยัง", tlTo, "t", (r) => gTag(tlToC(r), tlTo(r))], ["ยอดที่ไล่มา (บาท)", (r) => r.amt, "a", money("amt")],
      ["ยอดรายการเต็ม", (r) => r.full, "a", (r) => (r.i < 0 ? "" : fmt(r.full))], ["ห่างจากเงินเข้า", (r) => (r.hop > 1 || r.par >= 0 ? r.t - r.t0 : -1), "a", (r) => (r.par >= 0 ? tlGap(r.t - r.t0) : "")], ["ปลายทาง", (r) => r.end || "ไล่ต่อ", "t", (r) => gTag(endCol(r.end, tlToC(r)), r.end || "ไล่ต่อ")]],
    facets: [["hop", "ทุกทอด", (r) => "ทอด " + r.hop, [...new Set(T.P.map((r) => r.hop))].sort((a, b) => a - b).map((h) => ["ทอด " + h, "ทอด " + h])], ["end", "ทุกปลายทาง", (r) => r.end || "ไล่ต่อ"]],
    rowAttr: () => 'class="click" title="เริ่มไล่จากแถวนี้"', onRow: reseed });
}
function tlReport() {
  const T = TLC.res; if (!T) return;
  const A = tlAgg(T), e = (s) => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;");
  const tb = (h, rows) => `<table><tr>${h.map((x) => `<th>${x}</th>`).join("")}</tr>${rows.map((r) => `<tr>${r.map((c, j) => `<td${typeof c === "number" ? ' class="n"' : ""}>${typeof c === "number" ? (j === 0 || Number.isInteger(c) && c < 1e4 ? c : fmt(c)) : e(c)}</td>`).join("")}</tr>`).join("")}</table>`;
  const last = T.P.reduce((m, p) => Math.max(m, p.t), T.t1 || 0);
  const E = A.E.slice().sort((a, b) => b.amt - a.amt), G = A.G.slice().sort((a, b) => a.hop - b.hop || a.t1 - b.t1);
  const html = `<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word"><head><meta charset="utf-8"><title>รายงานสรุปเส้นเงิน</title>
  <style>body{font-family:"TH Sarabun New","Leelawadee UI",sans-serif;font-size:15pt}h1{font-size:20pt;color:#00264D;margin:0}h2{font-size:16pt;color:#00264D;border-bottom:2px solid #FFD403;margin-top:18pt}
  table{border-collapse:collapse;width:100%;font-size:12pt}th{background:#00264D;color:#fff;padding:3pt}td{border:1px solid #bbb;padding:2pt 3pt;vertical-align:top}td.n{text-align:right}.note{font-size:12pt;color:#555}</style></head><body>
  <h1>รายงานสรุปเส้นเงิน (ไล่เป็นทอดตามลำดับเวลา)</h1><p>ต้นสาย: ${e(T.label)}<br>ช่วงต้นสาย: ${T.t1 != null ? e(tlTh(tlIso(T.t1)) + " – " + tlTh(tlIso(T.t2))) : "-"}${TLS.from || TLS.to ? ` (กำหนดช่วงเริ่ม ${e(TLS.from || "…")} ถึง ${e(TLS.to || "…")})` : ""}<br>
  ยอดต้นสาย ${fmt(T.total)} บาท (${fmt0(T.n)} รายการ) · ไล่ได้ลึกสุด ${T.P.reduce((m, p) => Math.max(m, p.hop), 0)} ทอด · ${fmt0(T.P.length)} รายการย่อย · ระยะเวลาต้นสายถึงสุดสาย ${tlGap(last - (T.t1 || last))}<br>สร้างเมื่อ ${e(dTh(isoNow().slice(0, 10)))} จากข้อมูล statement ณ ${e(dTh(DB.made))}</p>
  <h2>1. สรุปตามทอด</h2>${tb(["ทอด", "บัญชีผู้โอน", "รายการ", "ยอดในทอด", "ไล่ต่อ", "ถอนเงินสด", "ไม่มี statement", "คงอยู่ในบัญชี", "อื่น ๆ"], A.H.map((h) => [h.hop, h.acc.size, h.n, h.amt, h.fwd, h.cash, h.nst, h.rem, h.oth]))}
  <h2>2. ปลายสาย — เงินไปจบที่ใด</h2>${tb(["ประเภทปลายสาย", "ปลายทาง", "ยอด (บาท)", "ครั้ง", "ทอด", "ช่วงเวลา"], E.slice(0, 150).map((r) => [r.end, r.to, r.amt, r.n, r.h1 === r.h2 ? String(r.h1) : `${r.h1}–${r.h2}`, `${tlTh(tlIso(r.t1))} – ${tlTh(tlIso(r.t2))}`]))}
  ${E.length > 150 ? `<p class="note">แสดง 150 อันดับแรกจาก ${E.length} ปลายทาง (ทั้งหมดอยู่ใน Excel)</p>` : ""}
  <h2>3. เส้นเงินรวมก้อน เรียงตามทอดและเวลา</h2>${tb(["ทอด", "จาก", "ไปยัง", "ครั้ง", "ยอดรวม (บาท)", "ครั้งแรก", "ครั้งสุดท้าย", "ปลายทาง"], G.slice(0, 300).map((r) => [r.hop, r.from, r.to, r.n, r.amt, tlTh(tlIso(r.t1)), tlTh(tlIso(r.t2)), r.end]))}
  ${G.length > 300 ? `<p class="note">แสดง 300 แถวแรกจาก ${G.length} แถว (ทั้งหมดอยู่ใน Excel)</p>` : ""}
  <p class="note">วิธีไล่: เงินที่เข้าบัญชีที่มี statement ณ เวลาใด จับกับรายการเงินออกของบัญชีนั้นตั้งแต่เวลานั้นเป็นต้นไป เรียงตามเวลาจนครบยอด (รายการเงินออก 1 รายการใช้ได้ไม่เกินยอดของมัน) ไล่ต่อไม่เกิน ${TL_MAX} ทอด — เป็นการไล่ตามลำดับเวลา (ข้อสันนิษฐาน) ไม่ใช่การระบุตัวเงิน ต้องตรวจทานกับ statement ก่อนอ้างอิง</p></body></html>`;
  download2("รายงานสรุปเส้นเงิน (ไล่เป็นทอด).doc", new Blob(["﻿" + html], { type: "application/msword" }));
}
let ACCNO = null;
const accOfCp = (ci) => { if (!ACCNO) { ACCNO = new Map(); DB.accounts.forEach((a, i) => ACCNO.set(dg(a.acc), i)); } const k = dg(DB.cps[ci][0]); return k && ACCNO.has(k) ? ACCNO.get(k) : -1; };
let TXA = null;
const txOfAcc = (ai) => { if (!TXA) { TXA = DB.accounts.map(() => []); DB.tx.forEach((r, i) => TXA[r[0]].push(i)); } return TXA[ai] || []; };
function flowBuild(pair) {

  const det = F.flm === "d", N = F.fln, L = new Map(), R = new Map(), Mi = new Map();
  const lid = (ci) => (det ? "c" + ci : "g" + DB.cps[ci][3]), mid = (ai) => (det ? "a" + ai : "G" + DB.accounts[ai].g);
  const add = (m, k, v) => m.set(k, (m.get(k) || 0) + v);
  const top = (m) => new Set([...m.entries()].sort((a, b) => b[1] - a[1]).slice(0, N).map((x) => x[0]));
  const cols = [new Map(), new Map(), new Map()], links = new Map();
  const nd = (c, id) => { while (cols.length <= c) cols.push(new Map()); let n = cols[c].get(id); if (!n) cols[c].set(id, (n = { id, c, in: 0, out: 0 })); return n; };
  const lk = (a, b, v, n) => { const k = a + ">" + b; let o = links.get(k); if (!o) links.set(k, (o = { a, b, v: 0, n: 0 })); o.v += v; o.n += n; };
  const CH = (F.chain || []).filter((a) => a && a.length), time = F.flt !== false, chain = [];
  if (time && CH.length) {
    const s0 = new Set(CH[0]), seeds = [], srcA = new Map(), col2 = new Map(), showAll = !!(F.chAuto || !F.chOnly)   , rest = new Map(), srcR = new Map();
    for (const i of filterTx()) { const r = DB.tx[i]; if (IN_K.includes(r[2])) continue; const ci = cpOf(i), d = lid(ci);
      if (!s0.has(d)) { if (showAll) { const e = rest.get(r[0] + "|" + d) || [0, 0]; e[0] += r[3]; e[1]++; rest.set(r[0] + "|" + d, e); add(srcR, r[0], r[3]); } continue; }
      seeds.push({ i, amt: r[3] }); add(srcA, r[0], r[3]); const e = col2.get(r[0] + "|" + d) || [0, 0]; e[0] += r[3]; e[1]++; col2.set(r[0] + "|" + d, e); }
    if (seeds.length) {

      for (const [ai, v] of srcA) add(Mi, mid(ai), v);
      for (const [ai, v] of srcR) add(Mi, mid(ai), v);
      const kM = top(Mi);
      if (rest.size) { const Rm = new Map(); for (const [k2, e] of rest) add(Rm, k2.split("|")[1], e[0]); const kR = top(Rm);
        for (const [k2, e] of rest) { const [ai, d0] = k2.split("|"), m0 = mid(+ai), m = kM.has(m0) ? m0 : "O", d = kR.has(d0) ? d0 : "o"; nd(1, m).out += e[0]; nd(2, d).in += e[0]; lk("1:" + m, "2:" + d, e[0], e[1]); } }
      for (const [k2, e] of col2) { const [ai, d] = k2.split("|"), m0 = mid(+ai), m = kM.has(m0) ? m0 : "O"; nd(1, m).out += e[0]; nd(2, d).in += e[0]; lk("1:" + m, "2:" + d, e[0], e[1]); }

      const maxHop = CH.length + 1;
      const { P } = runTrace(seeds, F.flt === "pro" ? "pro" : "fifo", (hop, ci) => hop - 1 < CH.length && CH[hop - 1].includes(lid(ci)), maxHop, lid);
      let reach = 1;
      for (let h = 2; h <= maxHop; h++) {
        const c = h + 1, ps = P.filter((p) => p.hop === h && p.sbox && cols[c - 1] && cols[c - 1].has(p.sbox)); if (!ps.length) break;
        const agg = new Map(); ps.forEach((p) => { const d = p.i < 0 ? "rem" : lid(p.ci), e = agg.get(d) || [0, 0]; e[0] += p.amt; e[1]++; agg.set(d, e); });
        const kk = new Set([...agg.entries()].filter(([d]) => d !== "rem").sort((a, b) => b[1][0] - a[1][0]).slice(0, N).map((x) => x[0]));
        CH[h - 2].forEach((id) => { if (cols[c - 1].has(id)) cols[c - 1].get(id).out = 0; });
        const lagg = new Map();
        ps.forEach((p) => { const d0 = p.i < 0 ? "rem" : lid(p.ci), d = d0 === "rem" || kk.has(d0) ? d0 : "o", k = p.sbox + ">" + d, e = lagg.get(k) || [0, 0]; e[0] += p.amt; e[1] += p.i < 0 ? 0 : 1; lagg.set(k, e); });
        for (const [k, e] of lagg) { const [sb, d] = k.split(">"); nd(c, d).in += e[0]; nd(c - 1, sb).out += e[0]; lk((c - 1) + ":" + sb, c + ":" + d, e[0], e[1]); }
        chain.push(CH[h - 2].filter((id) => cols[c - 1].has(id))); reach = h;
      }
      return { cols, links: [...links.values()], chain };
    }
  }

  for (const [key, v] of pair) { const ci = Math.floor(key / 1024), ai = key % 1024; if (v[0]) add(L, lid(ci), v[0]); if (v[1]) add(R, lid(ci), v[1]); add(Mi, mid(ai), v[0] + v[1]); }
  const kL = top(L), kR = top(R), kM = top(Mi);
  for (const [key, v] of pair) {
    const ci = Math.floor(key / 1024), ai = key % 1024, m0 = mid(ai), m = kM.has(m0) ? m0 : "O", l0 = lid(ci);
    if (v[0]) { const l = kL.has(l0) ? l0 : "o"; nd(0, l).out += v[0]; nd(1, m).in += v[0]; lk("0:" + l, "1:" + m, v[0], v[2]); }
    if (v[1]) { const r = kR.has(l0) ? l0 : "o"; nd(2, r).in += v[1]; nd(1, m).out += v[1]; lk("1:" + m, "2:" + r, v[1], v[3]); }
  }
  if (!time) {
    const a0 = day2min(F.from), b0 = day2min(F.to) + 1440;
    for (let k = 0; k < CH.length; k++) {
      const c = 2 + k, ids = CH[k].filter((id) => cols[c] && cols[c].has(id) && srcAccs(id).length); if (!ids.length) break;
      const out = new Map(), tot = new Map();
      for (const id of ids) for (const ai of srcAccs(id)) for (const i of txOfAcc(ai)) { const r = DB.tx[i];
        if (r[1] < a0 || r[1] >= b0 || IN_K.includes(r[2]) || r[3] < F.min) continue;
        if (F.cpm === "pair" && !(txQ(i) && pqOn(txQ(i)))) continue;
        const d = lid(cpOf(i)); if (d === id) continue; const k2 = id + ">" + d, o = out.get(k2) || [0, 0]; o[0] += r[3]; o[1] += r[5] || 1; out.set(k2, o); add(tot, d, r[3]); }
      if (!out.size) break;
      const kk = new Set([...tot.entries()].sort((x, y) => y[1] - x[1]).slice(0, N).map((x) => x[0]));
      ids.forEach((id) => (cols[c].get(id).out = 0));
      for (const [k2, v] of out) { const [id, d] = k2.split(">"), dd = kk.has(d) ? d : "o"; nd(c + 1, dd).in += v[0]; cols[c].get(id).out += v[0]; lk(c + ":" + id, (c + 1) + ":" + dd, v[0], v[1]); }
      chain.push(ids);
    }
  }
  return { cols, links: [...links.values()], chain };
}
function srcAccs(id) {
  if (id[0] === "c") { const ai = accOfCp(+id.slice(1)); return ai >= 0 ? [ai] : []; }
  if (id[0] === "g") { const g = +id.slice(1); return DB.accounts.map((a, i) => (a.g === g ? i : -1)).filter((i) => i >= 0); }
  return [];
}

const FLT_FL = `<option value="fifo">ไล่แบบ เข้าก่อนออกก่อน</option><option value="pro">ไล่แบบ ตามสัดส่วน (ตรงกับรายงาน)</option><option value="all">ทุกรายการในช่วง (ไม่ไล่)</option>`;
const FLT_DN = `<option value="full">ไล่เงินบริจาค รับเข้าแล้วโอนออกถัดไป (ยอดเต็ม)</option><option value="pro">ไล่เงินบริจาค ตามสัดส่วน (ตรงกับรายงาน)</option><option value="fifo">ไล่เงินบริจาค เข้าก่อนออกก่อน (ตัดเท่ายอด)</option>`;
let DNT = null, DNQ = null, ANA_UPD = null, TXV = null;
const DN_MAXD = 6;
function donorTrace() {

  const D = DN, q = DNQ; if (!D || !q) return null;
  const mode = F.dnm === "fifo" || F.dnm === "pro" ? F.dnm : "full";
  const idset = new Set(q.ids), t1ai = D.t1.map((t) => { const k = dg((t.match(/\d{10}/) || [""])[0]); return DB.accounts.findIndex((a) => dg(a.acc) === k); });
  const dons = [], TU = new Map(); let undated = 0, total = 0;
  for (const x of D.x) { if (!idset.has(x[0])) continue; total += x[4];
    if (x[2] < 0 || t1ai[x[1]] < 0) { undated += x[4]; continue; }
    const tm = x[3] ? String(x[3]).split(":") : ["23", "59"]; dons.push({ ai: t1ai[x[1]], t: x[2] * 1440 + (+tm[0] || 0) * 60 + (+tm[1] || 0), amt: x[4] }); }
  dons.sort((a, b) => a.t - b.t);
  const det = F.flm === "d", cols = [new Map(), new Map()], links = new Map();
  const nd = (c, id) => { while (cols.length <= c) cols.push(new Map()); let n = cols[c].get(id); if (!n) cols[c].set(id, (n = { id, c, in: 0, out: 0 })); return n; };
  const lk = (c, a, b, v) => { const k = c + ":" + a + ">" + (c + 1) + ":" + b; let o = links.get(k); if (!o) links.set(k, (o = { c, a, b, v: 0, n: 0 })); o.v += v; o.n++; nd(c, a).out += v; nd(c + 1, b).in += v; };
  const nid = (ai) => (det ? "a" + ai : "G" + DB.accounts[ai].g), cpid = (ci) => (det ? "c" + ci : "g" + DB.cps[ci][3]);
  for (const d of dons) lk(0, "D", nid(d.ai), d.amt);
  if (undated > 0.005) lk(0, "D", "und", undated);
  let R = { P: [], cut: false };
  if (dons.length && mode !== "full") R = runTrace(dons, mode, () => true, DN_MAXD, () => "");
  else if (dons.length) {
    const seen = new Set();
    const outsOf = (ai) => txOfAcc(ai).filter((i) => !IN_K.includes(DB.tx[i][2])).sort((a, b) => DB.tx[a][1] - DB.tx[b][1] || a - b), OC = new Map();
    const go = (ai, t, amt, hop) => { if (R.P.length >= TL_CAP) { R.cut = true; return; }
      let o = OC.get(ai); if (!o) OC.set(ai, (o = outsOf(ai)));
      let lo = 0, hi = o.length; while (lo < hi) { const m = (lo + hi) >> 1; if (DB.tx[o[m]][1] < t) lo = m + 1; else hi = m; }
      let cum = 0;
      for (let k = lo; k < o.length && cum < amt - 0.005 && !R.cut; k++) { const i = o[k]; if (seen.has(i)) continue; seen.add(i);
        const r = DB.tx[i], ci = cpOf(i), dai = accOfCp(ci); cum += r[3];
        const end = dai < 0 ? (r[2] === 3 ? "ถอนเงินสด" : "ปลายทางไม่มี statement") : dai === ai ? "โอนภายในบัญชีเดียวกัน" : hop >= DN_MAXD ? "หยุดไล่" : "";
        R.P.push({ hop, i, from: ai, ci, to: dai, amt: r[3], full: r[3], end }); if (!end) go(dai, r[1], r[3], hop + 1); }
      if (cum < amt - 0.005) R.P.push({ hop, i: -1, from: ai, ci: -1, to: -1, amt: amt - cum, full: 0, end: "คงอยู่ในบัญชี (ยังไม่พบรายการโอนออก)" }); };
    for (const d of dons) go(d.ai, d.t, d.amt, 1);
  }
  let rem = 0, crm = 0, cash = 0, nst = 0;
  for (const p of R.P) {
    if (p.i >= 0) TU.set(p.i, (TU.get(p.i) || 0) + p.amt);
    const b = p.i < 0 ? (/^เศษ/.test(p.end) ? "crm" : "rem") : !p.end ? nid(p.to) : cpid(p.ci);
    if (b === "rem") rem += p.amt; else if (b === "crm") crm += p.amt; else if (p.end === "ถอนเงินสด") cash += p.amt; else if (p.end) nst += p.amt;
    lk(p.hop, nid(p.from), b, p.amt);
  }

  const keep = cols.map((m, c) => (c < 2 ? null : new Set([...m.values()].sort((a, b) => Math.max(b.in, b.out) - Math.max(a.in, a.out)).slice(0, F.fln).map((n) => n.id))));
  const mp = (c, id) => (keep[c] && !keep[c].has(id) && id !== "rem" && id !== "crm" ? "o" : id);
  const C2 = cols.map(() => new Map()), L2 = new Map();
  for (const l of links.values()) { const a = mp(l.c, l.a), b = mp(l.c + 1, l.b), k = l.c + ":" + a + ">" + (l.c + 1) + ":" + b;
    let o = L2.get(k); if (!o) L2.set(k, (o = { a: l.c + ":" + a, b: (l.c + 1) + ":" + b, v: 0, n: 0 })); o.v += l.v; o.n += l.n;
    for (const [c, id, key] of [[l.c, a, "out"], [l.c + 1, b, "in"]]) { let n = C2[c].get(id); if (!n) C2[c].set(id, (n = { id, c, in: 0, out: 0 })); n[key] += l.v; } }
  return { key: `${F.flm}|${F.fln}|${F.cpm}|${[...F.pq].join(",")}|${mode}`, cols: C2, links: [...L2.values()], total, undated, n: dons.length, rem, crm, cash, nst, mode, cut: R.cut, name: q.name, tu: TU, P: R.P, dons, ids: q.ids };
}

function dnView(dn) {
  const OUT = new Map(); for (const l of dn.links) { let a = OUT.get(l.a); if (!a) OUT.set(l.a, (a = [])); a.push(l); }
  const auto = !(F.dnx && F.dnxk === dn.key), X = new Set(auto ? [] : F.dnx), lim = Math.max(3, F.flc) - 1;
  const isOpen = (key) => { const c = +key.split(":")[0]; return c === 0 || (auto ? c < lim : X.has(key)); };
  const cols = [], links = [], open = [], seen = new Set();
  const nd = (key) => { const c = +key.split(":")[0], id = key.slice(key.indexOf(":") + 1); while (cols.length <= c) cols.push(new Map()); let n = cols[c].get(id); if (!n) cols[c].set(id, (n = { id, c, in: 0, out: 0, more: OUT.has(key), open: false })); return n; };
  let q = dn.links.filter((l) => l.a.startsWith("0:")).map((l) => l.a).filter((k, i, a) => a.indexOf(k) === i);
  q.forEach(nd);
  while (q.length) { const nx = [];
    for (const key of q) { if (seen.has(key)) continue; seen.add(key); const n = nd(key); if (!isOpen(key) || !OUT.has(key)) continue; n.open = true; if (n.c >= 1) open.push(key);
      for (const l of OUT.get(key)) { links.push(l); n.out += l.v; const t = nd(l.b); t.in += l.v; nx.push(l.b); } }
    q = nx; }
  return { cols, links, open, auto, depth: Math.max(...dn.links.map((l) => +l.b.split(":")[0])) + 1 };
}
function dnTog(key) {
  const dn = DNT; if (!dn || !dn.links.some((l) => l.a === key) || key.startsWith("0:")) return false;
  FHIST.push(fSnap());
  const X = new Set(F.dnx && F.dnxk === dn.key ? F.dnx : dnView(dn).open);
  if (X.has(key)) X.delete(key); else X.add(key);
  F.dnx = [...X]; F.dnxk = dn.key; return true;
}
function donorShow(ids, name) {
  DNQ = { ids, name }; F.dn = true; DNT = null; F.dnx = null; F.q = "";
  if (ANA_UPD) ANA_UPD();
  const el = $("#flow"); if (el) el.closest(".flowcard").scrollIntoView({ behavior: "smooth", block: "start" });
}
function flowInfo(id) {
  const o = flowInfo0(id), m = PREF.chartLab || "name";
  if (m === "name" || !o.sub || !/\d{4}/.test(o.sub)) return o;
  return m === "acc" ? { ...o, lab: o.sub, sub: o.lab } : { ...o, lab: `${o.lab} · ${o.sub}`, sub: "" };
}
function flowInfo0(id) {
  const t = id[0], k = +id.slice(1);
  if (id === "o" || id === "O") return { lab: "อื่นๆ (รวม)", sub: "", col: "#B0B8C4" };
  if (id === "D") return { lab: DNQ ? DNQ.name : "ผู้บริจาค", sub: "ผู้บริจาค", col: "#F9A825" };
  if (id === "crm") return { lab: "เศษย่อยต่ำกว่า 1 บาทต่อรายการ (กระจายไปหลายรายการ)", sub: "", col: "#CFD8DC" };
  if (id === "rem") return { lab: "ยังไม่พบรายการโอนออกต่อ (คงอยู่ในบัญชี)", sub: "", col: "#90A4AE" };
  if (id === "nst") return { lab: "บัญชีปลายทางไม่มี statement (ไล่ต่อไม่ได้)", sub: "", col: "#B0BEC5" };
  if (id === "und") return { lab: "ยอดรวมรายย่อย (ไม่มีวันที่รายครั้ง ไล่ต่อไม่ได้)", sub: "", col: "#CFD8DC" };
  if (t === "g" || t === "G") return { lab: DB.groups[k][1].split(" (")[0], sub: "", col: DB.groups[k][2] };
  if (t === "c") { const c = DB.cps[k]; return { lab: c[1] || (c[0] ? `${c[2]} ${c[0]}` : DB.groups[c[3]][1].split(" (")[0]), sub: `${c[2]} ${c[0]}`.trim(), col: DB.groups[c[3]][2] }; }
  const a = DB.accounts[k]; return { lab: a.name || `${a.bank} ${a.acc}`, sub: `${a.bank} ${a.acc}`, col: DB.groups[a.g][2] };
}

const FS_MAX = 160;
function drawFlowSplit(box) {
  const all = [...filterTx()].sort((a, b) => DB.tx[a][1] - DB.tx[b][1] || a - b);
  if (!all.length) { box.innerHTML = '<p class="muted" style="padding:20px">ไม่มีรายการตามตัวกรอง</p>'; return; }
  const over = all.length > FS_MAX, idx = over ? [...all].sort((a, b) => DB.tx[b][3] - DB.tx[a][3]).slice(0, FS_MAX).sort((a, b) => DB.tx[a][1] - DB.tx[b][1] || a - b) : all;
  const runN = new Map(), runI = new Map(), dir = (i) => (IN_K.includes(DB.tx[i][2]) ? 1 : 0);
  for (const i of all) { const k = DB.tx[i][0] + "|" + cpOf(i) + "|" + dir(i); runN.set(k, (runN.get(k) || 0) + 1); runI.set(i, runN.get(k)); }
  const B = new Map();
  for (const i of idx) { const r = DB.tx[i], inn = dir(i); let b = B.get(r[0]); if (!b) B.set(r[0], (b = { ai: r[0], L: [], R: [], vin: 0, vout: 0 })); (inn ? b.L : b.R).push(i); if (inn) b.vin += r[3]; else b.vout += r[3]; }
  const blocks = [...B.values()].sort((a, b) => b.vin + b.vout - (a.vin + a.vout));
  const W = Math.max(960, box.clientWidth), cw = Math.max(240, Math.min(340, Math.floor((W - 320) / 2) - 40)), ch = 48, gp = 6, top = 28, bwM = 220;
  const xL = 6, xR = W - cw - 6, xM = Math.round(W / 2 - bwM / 2), mc = Math.floor(cw / 6.6);
  const cut = (s, n) => (String(s).length > n ? String(s).slice(0, n - 1) + "…" : String(s));
  let y = top, svg = "";
  const card = (i, x, cy) => { const r = DB.tx[i], c = DB.cps[cpOf(i)], gc = DB.groups[c[3]][2], k = r[0] + "|" + cpOf(i) + "|" + dir(i), N = runN.get(k), iso = min2iso(r[1]);
    const nm = c[1] || (c[0] ? `${c[2]} ${c[0]}` : DB.groups[c[3]][1].split(" (")[0]), sub = `${c[2] || ""} ${c[0] || ""}`.trim(), chn = txCh(i), tg = N > 1 ? `${runI.get(i)}/${N}` : "";
    const tip = `${dir(i) ? "รับโอนจาก" : "โอนออกไป"} ${nm}${sub ? " " + sub : ""} · ${fmt(r[3])} บาท · ${dTh(iso)} ${txT(i)}${chn ? " · " + chn : ""}${tg ? ` · ครั้งที่ ${tg} ของคู่นี้ (ตามตัวกรอง)` : ""} · กด = ไล่เงินเป็นทอดจากรายการนี้`;
    return `<g class="fsc" data-ti="${i}" data-tip="${esc(tip)}"><rect x="${x}" y="${cy}" width="${cw}" height="${ch}" rx="7" class="fscb" stroke="${gc}"/><rect x="${x}" y="${cy}" width="5" height="${ch}" rx="2" fill="${gc}"/>` +
      `<text x="${x + 11}" y="${cy + 15}" class="fl1">${esc(cut(nm, mc - (tg ? 6 : 0)))}</text>${tg ? `<g class="ftg"><rect x="${x + cw - 8 - (8 + tg.length * 6)}" y="${cy + 4}" width="${8 + tg.length * 6}" height="14" rx="3"/><text x="${x + cw - 8 - (8 + tg.length * 6) / 2}" y="${cy + 15}" text-anchor="middle">${tg}</text></g>` : ""}` +
      `<text x="${x + 11}" y="${cy + 29}" class="fl2"><tspan class="fsa" fill="${dir(i) ? "#1565C0" : "#B3261E"}">${fmt(r[3])}</tspan> · ${dTh(iso)} ${txT(i)}</text>` +
      `<text x="${x + 11}" y="${cy + 42}" class="fl2">${esc(cut([sub, chn].filter(Boolean).join(" · "), mc + 4))}</text></g>`; };
  for (const b of blocks) {
    const n = Math.max(b.L.length, b.R.length, 1), h = n * (ch + gp) - gp, a = DB.accounts[b.ai], col = DB.groups[a.g][2], bh = Math.max(h, 70), by = y;
    const lay = (L) => L.map((i, j) => by + (bh - (L.length * (ch + gp) - gp)) / 2 + j * (ch + gp));
    const yl = lay(b.L), yr = lay(b.R), am = (k, L) => by + 8 + ((k + 0.5) * (bh - 16)) / Math.max(1, L.length);
    b.L.forEach((i, j) => { const y0 = yl[j] + ch / 2, y1 = am(j, b.L), x0 = xL + cw, x1 = xM, mx = (x0 + x1) / 2, gc = DB.groups[DB.cps[cpOf(i)][3]][2];
      svg += `<path class="fl" d="M${x0},${y0.toFixed(1)} C${mx},${y0.toFixed(1)} ${mx},${y1.toFixed(1)} ${x1},${y1.toFixed(1)}" stroke="${gc}" stroke-width="2" fill="none"/>` + card(i, xL, yl[j]); });
    b.R.forEach((i, j) => { const y0 = am(j, b.R), y1 = yr[j] + ch / 2, x0 = xM + bwM, x1 = xR, mx = (x0 + x1) / 2;
      svg += `<path class="fl" d="M${x0},${y0.toFixed(1)} C${mx},${y0.toFixed(1)} ${mx},${y1.toFixed(1)} ${x1},${y1.toFixed(1)}" stroke="${col}" stroke-width="2" fill="none"/>` + card(i, xR, yr[j]); });
    const cy = by + bh / 2, an = cut(a.name || "", 30);
    svg += `<g data-tip="${esc(`${a.name} ${a.bank} ${a.acc} · เงินเข้า ${fmt(b.vin)} บาท (${b.L.length} รายการ) · เงินออก ${fmt(b.vout)} บาท (${b.R.length} รายการ)`)}"><rect x="${xM}" y="${by}" width="${bwM}" height="${bh}" rx="9" fill="${col}"/>` +
      `<text x="${xM + bwM / 2}" y="${cy - 10}" text-anchor="middle" class="fsm" fill="${inkOn(col)}">${esc(an)}</text><text x="${xM + bwM / 2}" y="${cy + 6}" text-anchor="middle" class="fsm2" fill="${inkOn(col)}">${esc(a.bank)} ${esc(a.acc)}</text>` +
      `<text x="${xM + bwM / 2}" y="${cy + 21}" text-anchor="middle" class="fsm2" fill="${inkOn(col)}">เข้า ${M(b.vin)} (${b.L.length}) · ออก ${M(b.vout)} (${b.R.length})</text></g>`;
    y += bh + 22;
  }
  const hd = `<text x="${xL}" y="15" class="flh">เงินเข้าจาก (รายรายการ)</text><text x="${xM + bwM / 2}" y="15" text-anchor="middle" class="flh">บัญชี (statement)</text><text x="${xR}" y="15" class="flh">เงินออกไป (รายรายการ)</text>`;
  const note = over ? `<div class="flnote">${IC("info", 14)} มี ${fmt0(all.length)} รายการตามตัวกรอง · แสดงยอดใหญ่สุด ${FS_MAX} รายการ (เรียงตามเวลา) · ตัวเลข n/N นับจากทุกรายการตามตัวกรอง — กรองเพิ่ม (ช่วงเวลา / บัญชี / ค้นหาคู่โอน) เพื่อดูครบ หรือสลับเป็น "รวมยอด"</div>` : "";
  box.innerHTML = note + `<svg width="${W}" height="${Math.ceil(y)}" viewBox="0 0 ${W} ${Math.ceil(y)}">${hd}${svg}</svg>`;
}

let FA = null, FA_OK = "", FA_IDX = [];
const FA_WARN = 1500;
function faCol(e) { return e.cash ? "#9E9E9E" : (DB.groups[e.g] ? DB.groups[e.g][2] : "#78909C"); }
function faBlock(inE, outE, y0, Wd, heads, bid) {
  const L = new Map(), Mm = new Map(), R = new Map(), ES = [];
  const nd = (m, e) => { const k = wpAk(e); let n = m.get(k); if (!n) m.set(k, (n = { k, e, v: 0, n: 0, vi: 0, vo: 0, ni: 0, no: 0, ins: [], outs: [] })); if (!n.e.st && e.st) n.e = e; return n; };
  inE.forEach((x) => { const A = nd(L, x.a), B = nd(Mm, x.b), o = { x, A, B, side: 0 }; A.v += x.v; A.n += x.n; A.vo += x.v; A.no += x.n; B.vi += x.v; B.ni += x.n; A.outs.push(o); B.ins.push(o); ES.push(o); });
  outE.forEach((x) => { const A = nd(Mm, x.a), B = nd(R, x.b), o = { x, A, B, side: 1 }; A.vo += x.v; A.no += x.n; B.v += x.v; B.n += x.n; B.vi += x.v; B.ni += x.n; A.outs.push(o); B.ins.push(o); ES.push(o); });
  const M_ = [...Mm.values()].sort((a, b) => b.vi + b.vo - (a.vi + a.vo)), mi = new Map(M_.map((n, k) => [n.k, k]));
  const bary = (n, list, f) => { let s = 0, w = 0; for (const o of list) { const v = o.x.v || 1; s += mi.get(f(o).k) * v; w += v; } return w ? s / w : 0; };
  const Ls = [...L.values()].map((n) => ({ n, b: bary(n, n.outs, (o) => o.B) })).sort((a, b) => a.b - b.b || b.n.v - a.n.v).map((x) => x.n);
  const Rs = [...R.values()].map((n) => ({ n, b: bary(n, n.ins, (o) => o.A) })).sort((a, b) => a.b - b.b || b.n.v - a.n.v).map((x) => x.n);
  const PH = 18, hOf = (m) => Math.max(62, 50 + m * PH), GAP = 10, bw = 300, xL = 4, xM = Math.round(Wd / 2 - bw / 2), xR = Wd - bw - 4, top = y0 + 26;
  const stack = (arr, hf) => { let y = top; arr.forEach((n) => { n.h = hf(n); n.y = y; y += n.h + GAP; }); return y; };
  const yb = Math.max(stack(Ls, (n) => hOf(n.outs.length)), stack(M_, (n) => hOf(Math.max(n.ins.length, n.outs.length, 0.2))), stack(Rs, (n) => hOf(n.ins.length)));
  const ord = (arr) => new Map(arr.map((n, k) => [n.k, k])), oL = ord(Ls), oR = ord(Rs);
  const pOut = new Map(), pIn = new Map();
  Ls.forEach((n) => n.outs.slice().sort((a, b) => mi.get(a.B.k) - mi.get(b.B.k)).forEach((o, j) => pOut.set(o, n.y + 58 + j * PH)));
  M_.forEach((n) => { n.ins.slice().sort((a, b) => oL.get(a.A.k) - oL.get(b.A.k)).forEach((o, j) => pIn.set(o, n.y + 58 + j * PH));
    n.outs.slice().sort((a, b) => oR.get(a.B.k) - oR.get(b.B.k)).forEach((o, j) => pOut.set(o, n.y + 58 + j * PH)); });
  Rs.forEach((n) => n.ins.slice().sort((a, b) => mi.get(a.A.k) - mi.get(b.A.k)).forEach((o, j) => pIn.set(o, n.y + 58 + j * PH)));
  const cut = (s, n) => (String(s).length > n ? String(s).slice(0, n - 1) + "…" : String(s)), mc = Math.floor(bw / 7.4);
  const lab = (e) => (e.cash ? e.name : e.name || "(ไม่ระบุชื่อ)"), sub = (e) => (e.cash ? "" : `${e.bank || ""} ${e.acc || ""}`.trim() || "(ไม่ระบุเลขบัญชี)");
  let s = `<text x="${xL}" y="${y0 + 15}" class="flh">${heads[0]}</text><text x="${xM + bw / 2}" y="${y0 + 15}" text-anchor="middle" class="flh">${heads[1]}</text>${heads[2] ? `<text x="${xR + bw}" y="${y0 + 15}" text-anchor="end" class="flh">${heads[2]}</text>` : ""}`;
  ES.forEach((o, idx) => { const x0 = o.side ? xM + bw : xL + bw, x1 = o.side ? xR : xM, y_0 = pOut.get(o), y_1 = pIn.get(o), mx = (x0 + x1) / 2, c = faCol(o.A.e), id = FA.E.push(o.x) - 1;
    const tip = `${lab(o.A.e)} ${sub(o.A.e)} → ${lab(o.B.e)} ${sub(o.B.e)} : ${fmt(o.x.v)} บาท (${fmt0(o.x.n)} ครั้ง) · กด = รายการย่อย`;
    s += `<path class="fl" d="M${x0},${y_0} C${mx},${y_0} ${mx},${y_1} ${x1 - 6},${y_1}" stroke="${c}" stroke-width="1.7" fill="none" data-fae="e:${id}" data-tip="${esc(tip)}"/><path d="M${x1},${y_1} l-7,-4 v8 z" fill="${c}"/>`;
    o.lab = `<text x="${x0 + 5}" y="${y_0 - 4}" class="fal" fill="${c}" data-fae="e:${id}" data-tip="${esc(tip)}">${fmt(o.x.v)} (${fmt0(o.x.n)})</text>`; });
  const box = (n, x, mid) => { const c = faCol(n.e), ink = mid ? inkOn(c) : null, nid = FA.N.push(n.ins.concat(n.outs).map((o) => o.x)) - 1;
    const tot = mid ? `เข้า ${M(n.vi)} (${fmt0(n.ni)}) · ออก ${M(n.vo)} (${fmt0(n.no)})` : `${fmt(n.v)} บาท · ${fmt0(n.n)} ครั้ง`;
    const tip = `${lab(n.e)} ${sub(n.e)} · ${mid ? `รับเข้า ${fmt(n.vi)} บาท (${fmt0(n.ni)} ครั้ง) · โอนออก ${fmt(n.vo)} บาท (${fmt0(n.no)} ครั้ง)` : `${fmt(n.v)} บาท (${fmt0(n.n)} ครั้ง)`} · กด = รายการย่อย`;
    return `<g class="fab" data-fae="n:${nid}" data-tip="${esc(tip)}"><rect x="${x}" y="${n.y}" width="${bw}" height="${n.h}" rx="8" fill="${mid ? c : c}" fill-opacity="${mid ? 1 : 0.13}" stroke="${c}" stroke-width="1.5"/>${mid ? "" : `<rect x="${x}" y="${n.y + 5}" width="5" height="${n.h - 10}" rx="2" fill="${c}"/>`}` +
      `<text x="${x + 12}" y="${n.y + 18}" class="fan"${ink ? ` style="fill:${ink}"` : ""}>${esc(cut(lab(n.e), mc - 2))}</text>` +
      `<text x="${x + 12}" y="${n.y + 34}" class="fas"${ink ? ` style="fill:${ink}"` : ""}>${esc(cut(sub(n.e), mc + 6))}</text>` +
      `<text x="${x + 12}" y="${n.y + 49}" class="fat"${ink ? ` style="fill:${ink}"` : ""}>${esc(tot)}</text></g>`; };
  Ls.forEach((n) => (s += box(n, xL))); M_.forEach((n) => (s += box(n, xM, 1))); Rs.forEach((n) => (s += box(n, xR)));
  ES.forEach((o) => (s += o.lab));
  return { svg: s, y: yb };
}
function drawFlowAcc(box) {
  if (typeof wpBuild !== "function") { box.innerHTML = '<p class="muted" style="padding:20px">กำลังโหลด…</p>'; return; }
  const W = wpBuild({ IDX: FA_IDX }), nE = W.eI.length + W.eO.length + W.eS.length, key = `${FA_IDX.length}|${nE}|${W.S.inV}|${W.S.outV}`;
  const dn = F.dn && DNT ? DNT : null;
  const ban = dn ? `<div class="dnban" style="background:#FFF8E1;border:1px solid #F9A825;border-radius:8px;padding:8px 10px;margin:0 0 6px;font-size:.86rem"><b>ไล่เงินผู้บริจาค:</b> ${esc(dn.name)} — บริจาครวม ${fmt(dn.total)} บาท · ยอดบนเส้น = ยอดที่ไล่ได้ <button class="chip" data-dnoff="1" style="margin-left:6px">✕ กลับชาร์ตตามตัวกรอง</button><button class="chip" data-dnrep="1" style="margin-left:6px">${IC("doc", 14)} รายงานผู้บริจาค</button></div>` : "";
  if (!nE) { box.innerHTML = ban + '<p class="muted" style="padding:20px">ไม่มีรายการตามตัวกรอง</p>'; return; }
  if (nE > FA_WARN && FA_OK !== key) { box.innerHTML = ban + `<div class="flnote">${IC("info", 14)} ตัวกรองนี้มี ${fmt0(nE)} เส้น (แยกรายบัญชี) — ชาร์ตจะยาวมากและใช้เวลาวาด · กรองเพิ่ม (ค้นหาชื่อ / บัญชี / ช่วงเวลา) หรือ <button class="chip" data-faall="${esc(key)}">แสดงครบทุกเส้น</button></div>`; return; }
  FA = { W, E: [], N: [] };
  const Wd = Math.max(1280, box.clientWidth), sum = `<div class="flnote">${IC("info", 14)} แยกรายบัญชี ครบทุกเส้น — เงินเข้า ${fmt0(W.eI.length)} เส้น ${fmt(W.S.inV)} บาท · เงินออก ${fmt0(W.eO.length)} เส้น ${fmt(W.S.outV)} บาท${W.eS.length ? ` · โอนระหว่างบัญชีของตนเอง ${fmt0(W.eS.length)} เส้น ${fmt(W.S.selfV)} บาท` : ""} ${infoI("1 กล่อง = 1 บัญชี (ชื่อเดียวกันแต่คนละบัญชีแยกกล่อง) · ป้ายบนเส้น = ยอดของคู่บัญชีนั้น (จำนวนครั้ง) · สีเส้น = สีกล่องต้นทาง · กดเส้นหรือกล่อง = รายการย่อย · ข้อมูลชุดเดียวกับรายงานชุดสอบปากคำ")}</div>`;
  const b1 = faBlock(W.eI, W.eO, 0, Wd, ["เงินเข้าจาก (แยกรายบัญชี)", "บัญชีตามตัวกรอง", "เงินออกไป (แยกรายบัญชี)"]);
  let svg = b1.svg, H = b1.y;
  if (W.eS.length) { const b2 = faBlock(W.eS, [], H + 24, Wd, ["โอนระหว่างบัญชีของตนเอง — บัญชีต้นทาง", "บัญชีปลายทาง", ""]); svg += `<line x1="0" x2="${Wd}" y1="${H + 12}" y2="${H + 12}" stroke="var(--line,#ccc)" stroke-dasharray="4 4"/>` + b2.svg; H = b2.y; }
  box.innerHTML = ban + sum + `<svg width="${Wd}" height="${Math.ceil(H + 10)}" viewBox="0 0 ${Wd} ${Math.ceil(H + 10)}">${svg}</svg>`;
}
function faOpen(id) {
  if (!FA) return;
  const [t, k] = id.split(":"), E = t === "e" ? [FA.E[+k]] : FA.N[+k] || []; if (!E.length) return;
  const seen = new Set(), I = [];
  for (const e of E) for (const pk of e.pk) { const p = FA.W.P.get(pk); if (p) for (const i of p.I) if (!seen.has(i)) { seen.add(i); I.push(i); } }
  I.sort((a, b) => DB.tx[a][1] - DB.tx[b][1] || a - b);
  const amt = (i) => (TXV ? TXV.get(i) || 0 : DB.tx[i][3]), tot = I.reduce((s, i) => s + amt(i), 0), e0 = E[0];
  const nm = (e) => (e.cash ? e.name : `${e.name || "(ไม่ระบุชื่อ)"} · ${e.bank || ""} ${e.acc || ""}`.trim());
  const title = t === "e" ? `${nm(e0.a)} → ${nm(e0.b)}` : `${E.length} เส้นของกล่องนี้`;
  openModal(`<h3>${IC("list", 18)} รายการย่อย</h3><p class="muted" style="margin:0 0 6px;font-size:.86rem">${esc(title)} · ${fmt0(I.length)} รายการ · ${fmt(tot)} บาท</p>
    <div class="tblwrap" style="max-height:60vh"><table class="tbl dtx"><thead><tr><th>วันเวลา</th><th>ผู้โอน</th><th>ผู้รับ</th><th>ช่องทาง</th><th class="r">ยอดเงิน</th></tr></thead><tbody>${I.map((i) => { const [fr, to] = wpSides(i);
      return `<tr class="click" data-dti="${i}"><td>${dTh(min2iso(DB.tx[i][1]))} ${esc(txT(i))}</td><td>${esc(fr.name)}<br><small class="muted">${esc(fr.bank)} ${esc(fr.acc)}</small></td><td>${esc(to.name)}<br><small class="muted">${esc(to.bank)} ${esc(to.acc)}</small></td><td><small>${esc(txCh(i) || DB.kinds[DB.tx[i][2]].split(" (")[0])}</small></td><td class="r ${IN_K.includes(DB.tx[i][2]) ? "amt-in" : "amt-out"}">${fmt(amt(i))}</td></tr>`; }).join("")}</tbody></table></div>
    <div class="modal-foot"><button class="btn" data-mclose="1">ปิด</button></div>`);
  const tb = $("#modalBox table"); if (tb) tb.onclick = (ev) => { const r = ev.target.closest("[data-dti]"); if (r) txModal(+r.dataset.dti); };
}
function drawFlow(box, pair) {
  if (!box) return;
  if (F.fls === "acc") return drawFlowAcc(box);
  if (F.fls === "split" && !(F.dn && DN && DNQ)) return drawFlowSplit(box);
  const dkey = `${F.flm}|${F.fln}|${F.cpm}|${[...F.pq].join(",")}|${F.dnm || "full"}`;
  if (F.dn && DN && DNQ && (!DNT || DNT.key !== dkey)) DNT = donorTrace();
  const dn = F.dn && DNT ? DNT : null;
  const dv = dn ? dnView(dn) : null;
  let fb = dn ? { cols: dv.cols, links: dv.links, chain: [] } : flowBuild(pair);
  if (!dn && PREF.flAuto !== false && !F.noAuto) {
    for (let g = 0; g < 8 && 3 + fb.chain.length < F.flc; g++) {
      const last = fb.cols[2 + fb.chain.length]; if (!last) break;
      const usedIds = new Set(fb.chain.flat()), nx = [...last.values()].filter((n) => n.id.length > 1 && n.id !== "rem" && n.id !== "nst" && !usedIds.has(n.id) && srcAccs(n.id).length).sort((a, b) => Math.max(b.in, b.out) - Math.max(a.in, a.out))[0];
      if (!nx) break;
      if (!fb.chain.length) F.chAuto = true;
      const big = Math.max(...[...last.values()].filter((n) => n.id.length > 1).map((n) => Math.max(n.in, n.out)));
      if (Math.max(nx.in, nx.out) < big * 0.25) break;
      F.chain = fb.chain.map((a) => [...a]).concat([[nx.id]]); const nb = flowBuild(pair); if (nb.chain.length <= fb.chain.length) break; fb = nb;
    }
  }
  const { cols: C0, links: L0, chain } = fb;
  if (!L0.length) { box.innerHTML = '<p class="muted" style="padding:20px">ไม่มีรายการตามตัวกรอง</p>'; return; }
  const nc = C0.length, first = dn ? Math.max(0, nc - Math.max(3, F.flc)) : Math.max(C0[0] && C0[0].size ? 0 : 1, nc - Math.max(3, F.flc)), vis = [];
  for (let c = first; c < nc; c++) vis.push(c);
  const cols = vis.map((c) => [...C0[c].values()].map((n) => ({ ...n, v: c === vis[0] && c === 0 ? n.out : Math.max(n.in, n.out), exp: dn ? c >= 1 && n.more : c >= 2 && n.id !== "o" && srcAccs(n.id).length > 0, sel: dn ? c >= 1 && n.open : ((c >= 2 && (chain[c - 2] || []).includes(n.id)) || (c === 1 && F.accs.size > 0 && /^[Ga]\d/.test(n.id) && (n.id[0] === "a" ? F.accs.has(+n.id.slice(1)) : DB.accounts.some((a, i) => a.g === +n.id.slice(1) && F.accs.has(i))))) }))
    .sort((a, b) => (a.id.length === 1) - (b.id.length === 1) || b.v - a.v));
  const links = L0.filter((l) => +l.a.split(":")[0] >= first);
  { const nB = cols.reduce((t, c) => t + c.length, 0), k = `${dkey}|${F.flc}|${FA_IDX.length}|${nB}`;
    if (F.fln >= FL_ALL && nB > FL_WARN && FL_OK !== k) { box.innerHTML = `<div class="flnote">${IC("info", 14)} ตัวกรองนี้มี ${fmt0(nB)} กล่อง — ชาร์ตจะยาวมากและใช้เวลาวาดนาน · กรองเพิ่ม (ค้นหาชื่อ / บัญชี / ช่วงเวลา) หรือ <button class="chip" data-flok="${esc(k)}">แสดงครบ ${fmt0(nB)} กล่อง</button> <button class="chip" data-sid="flN" data-sv="32">32 กล่องต่อคอลัมน์</button></div>`; return; } }
  const NCo = new Map(), NCi = new Map(); for (const l of L0) { NCo.set(l.a, (NCo.get(l.a) || 0) + (l.n || 0)); NCi.set(l.b, (NCi.get(l.b) || 0) + (l.n || 0)); }
  const W = Math.max(720, box.clientWidth, vis.length * 250), wide = W > 1000, bw = 14, pad = 7, minH = 20, top = 26;
  const LW = wide ? 250 : 150, gap = (W - LW - bw - (wide ? 200 : 120)) / Math.max(1, vis.length - 1);
  const H0 = Math.max(wide ? 520 : 420, Math.max(...cols.map((c) => c.length)) * 30);
  const sc = Math.min(...cols.filter((c) => c.length).map((c) => (H0 - pad * (c.length - 1)) / c.reduce((t, n) => t + n.v, 0)));
  const pos = {}; let H = 0;
  cols.forEach((c, j) => { let y = top; const x = LW + j * gap; c.forEach((n) => { n.h = Math.max(minH, n.v * sc); n.y = y; n.x = x; n.oi = y; n.oo = y; n.inf = flowInfo(n.id); pos[vis[j] + ":" + n.id] = n; y += n.h + pad; }); H = Math.max(H, y - pad); });
  const cut = (s, n) => (s.length > n ? s.slice(0, n - 1) + "…" : s);
  const akey = (id) => { const t = id[0], k = +id.slice(1); if (t === "a" && DB.accounts[k]) return "n" + dg(DB.accounts[k].acc); if (t === "c" && DB.cps[k]) { const c = DB.cps[k]; return c[0] && !/x/i.test(c[0]) && dg(c[0]) ? "n" + dg(c[0]) : id; } return ""; };
  const AKN = {}; cols.forEach((c) => c.forEach((n) => { n.ak = akey(n.id); if (n.ak) (AKN[n.ak] = AKN[n.ak] || []).push(n); }));
  Object.values(AKN).forEach((L) => { if (L.length > 1) L.forEach((n, i) => (n.tg = `${i + 1}/${L.length}`)); });
  const mcL = wide ? 30 : 17, mcM = Math.max(10, Math.floor((gap - 40) / 7.2)), mcR = wide ? 28 : 16;
  let svg = "";
  links.sort((a, b) => (pos[a.a]?.y || 0) - (pos[b.a]?.y || 0) || (pos[a.b]?.y || 0) - (pos[b.b]?.y || 0));
  for (const l of links) {
    const s = pos[l.a], t = pos[l.b]; if (!s || !t) continue;
    const th = Math.max(1, l.v * sc), y0 = s.oo + th / 2, y1 = t.oi + th / 2, x0 = s.x + bw, x1 = t.x, mx = (x0 + x1) / 2;
    s.oo += th; t.oi += th;
    svg += `<path class="fl" d="M${x0.toFixed(1)},${y0.toFixed(1)} C${mx.toFixed(1)},${y0.toFixed(1)} ${mx.toFixed(1)},${y1.toFixed(1)} ${x1.toFixed(1)},${y1.toFixed(1)}" stroke="${s.inf.col}" stroke-width="${th.toFixed(1)}" data-tip="${esc(s.inf.lab)} → ${esc(t.inf.lab)} : ${fmt(l.v)} บาท (${fmt0(l.n)} ครั้ง)"/>`;
  }
  cols.forEach((c, j) => c.forEach((n) => {
    const ci = vis[j], f = n.inf, isL = j === 0 && ci === 0, last = j === cols.length - 1, mc = isL ? mcL : last ? mcR : mcM;
    const io = (ci === 1 && n.in > 0) || n.sel || (dn && n.in > 0 && n.out > 0);
    const kk_ = ci + ":" + n.id, cI = NCi.get(kk_) || 0, cO = NCo.get(kk_) || 0, cN = isL ? cO : Math.max(cI, cO), xN = (c) => (c ? ` (${fmt0(c)} ครั้ง)` : "");
    const amt = io ? `เข้า ${M(n.in)}${xN(cI)} · ออก ${M(n.out)}${xN(cO)}` : M(n.v) + xN(cN);
    const tip = `${f.lab}${f.sub ? " " + f.sub : ""} : ` + (io ? `เงินเข้า ${fmt(n.in)} / เงินออก ${fmt(n.out)} บาท` : `${fmt(n.v)} บาท`) + (n.exp ? (n.sel ? " · กดอีกครั้งเพื่อยุบ" : " · กดเพื่อไล่ทอดถัดไป") : "");
    const tw = n.tg ? 7 + n.tg.length * 6 : 0, tx = (isL ? n.x - 6 : n.x + bw + 6) + (tw ? (isL ? -(tw + 4) : tw + 4) : 0), an = isL ? "end" : "start", cy = n.y + n.h / 2, two = n.h >= 32;
    const mark = n.exp ? (n.sel ? " ▶" : " ▼") : "";
    const by_ = two ? cy - 3 : cy + 4, tgx = isL ? n.x - 6 - tw : n.x + bw + 5;
    const tag = n.tg ? `<g class="ftg"><rect x="${tgx.toFixed(1)}" y="${(by_ - 10.5).toFixed(1)}" width="${tw}" height="14" rx="3"/><text x="${(tgx + tw / 2).toFixed(1)}" y="${(by_ + 0.5).toFixed(1)}" text-anchor="middle">${n.tg}</text><title>บัญชีนี้ปรากฏ ${n.tg.split("/")[1]} กล่องในชาร์ต · กล่องนี้ลำดับที่ ${n.tg.split("/")[0]}</title></g>` : "";
    svg += `<g class="fn${n.exp ? " fx" : ""}" data-n="${ci}:${n.id}"${n.tg ? ` data-ak="${n.ak}"` : ""} data-tip="${esc(tip)}${n.tg ? ` · ปรากฏ ${n.tg.split("/")[1]} กล่อง (กล่องที่ ${n.tg.split("/")[0]})` : ""}"><rect x="${n.x}" y="${n.y.toFixed(1)}" width="${bw}" height="${n.h.toFixed(1)}" rx="3" fill="${f.col}"${n.sel && !(dv && dv.auto) ? ' stroke="#FFD403" stroke-width="3"' : ""}/>${tag}` +
      (two ? `<text x="${tx}" y="${(cy - 3).toFixed(1)}" text-anchor="${an}" class="fl1">${esc(cut(f.lab, mc))}${mark}</text><text x="${tx}" y="${(cy + 12).toFixed(1)}" text-anchor="${an}" class="fl2">${amt}${wide && f.sub && (isL || last) ? " · " + esc(cut(f.sub, 22)) : ""}</text>`
        : `<text x="${tx}" y="${(cy + 4).toFixed(1)}" text-anchor="${an}" class="fl1">${esc(cut(f.lab, Math.max(8, mc - 6)))}${mark} <tspan class="fl2">${ci === 1 ? M(n.v) + xN(cN) : amt}</tspan></text>`) + `</g>`;
  }));
  const hdT = (ci) => (dn ? (ci === 0 ? "ผู้บริจาค" : ci === 1 ? "บัญชีรับบริจาค" : `โอนต่อ ทอด ${ci - 1}`) : ci === 0 ? "เงินเข้าจาก" : ci === 1 ? "บัญชี (statement)" : ci === 2 ? "เงินออกไป (ทอด 1)" : `ทอด ${ci - 1}${F.flt !== false ? " · " + trName(trMode()) : ""}`);
  const hd = vis.map((ci, j) => `<text x="${j === 0 && ci === 0 ? LW + bw : LW + j * gap}" y="14" text-anchor="${j === 0 && ci === 0 ? "end" : "start"}" class="flh">${hdT(ci)}</text>`).join("");
  const ban = dn ? `<div class="dnban" style="background:#FFF8E1;border:1px solid #F9A825;border-radius:8px;padding:8px 10px;margin:0 0 6px;font-size:.86rem"><b>ไล่เงินผู้บริจาค:</b> ${esc(dn.name)} — บริจาครวม ${fmt(dn.total)} บาท (${fmt0(dn.n)} ครั้งที่มีวันเวลา) · ${["ตามสัดส่วน","เข้าก่อนออกก่อน (ตัดเท่ายอด)","รับเข้าแล้วโอนออกถัดไป (ยอดเต็ม)"][["pro","fifo","full"].indexOf(dn.mode)]} (เปลี่ยนที่เมนูไล่แบบด้านบน)<br><b>ปลายสาย:</b> ถอนเงินสด ${fmt(dn.cash)} · บัญชีไม่มี statement / ร้านค้า ${fmt(dn.nst)} · คงอยู่ในบัญชี ${fmt(dn.rem)}${dn.crm > 0.5 ? ` · เศษย่อย ${fmt(dn.crm)}` : ""}${dn.undated > 0.5 ? ` · ยอดรวมรายย่อยไม่มีวันที่ ${fmt(dn.undated)}` : ""} บาท${dn.cut ? " · (รายการมากเกิน ตัดที่ " + fmt0(TL_CAP) + " รายการ)" : ""}
      <br><b>คอลัมน์:</b> ${dv.auto ? `แสดงทุกกล่องลึก ${fmt0(Math.min(dv.depth, Math.max(3, F.flc)))} คอลัมน์ (ไล่ได้ลึกสุด ${fmt0(dv.depth)} คอลัมน์)` : `คลี่เอง ${fmt0(dv.open.length)} กล่อง <button class="chip sm" data-dnauto="1" title="กลับไปแสดงทุกกล่องลึกเท่าจำนวนคอลัมน์ที่เลือก">↺ ทุกกล่อง ${fmt0(Math.max(3, F.flc))} คอลัมน์</button>`} ${infoI("กดกล่อง ▼ = คลี่ทอดถัดไปของกล่องนั้น · กดกล่อง ▶ = ยุบ · เลือกจำนวนคอลัมน์ = แสดงทุกกล่องลึกเท่านั้น (เช่น 3 คอลัมน์ = ผู้บริจาค → บัญชีรับบริจาค → โอนต่อ ทอด 1) · คลี่จนเกินจำนวนคอลัมน์ = คอลัมน์ซ้ายถูกซ่อน กดปุ่ม ◀ เพื่อแสดง")}
      <button class="chip" data-dnoff="1" style="margin-left:6px">✕ กลับชาร์ตตามตัวกรอง</button><button class="chip" data-dnrep="1" style="margin-left:6px" title="รายงานสำหรับพนักงานสอบสวน (Word) + รายการโอนเป็นทอดสำหรับชุดสืบสวน (Excel)">${IC("doc", 14)} รายงานผู้บริจาค</button> ${infoI(`${dn.mode === "full" ? "รับเข้าแล้วโอนออกถัดไป = แสดงรายการโอนออกจริงถัดจากเวลาที่เงินเข้า ยอดเต็มของรายการ (เกินยอดบริจาคได้) จนยอดรวมครอบคลุมยอดที่เข้า แล้วไล่ต่อด้วยยอดเต็มนั้น — ยอดในกล่องจึงไม่ใช่ส่วนของเงินบริจาค" : dn.mode === "pro" ? "ตามสัดส่วน = เงินบริจาคปนกับยอดคงเหลือในบัญชี ทุกรายการโอนออกหลังจากนั้นพาเงินบริจาคออกไปตามสัดส่วน (ยอดที่ไล่มา : ยอดคงเหลือ ณ เวลาโอน) ไล่ต่อทุกบัญชีที่มี statement จนสุดสาย ยอดในกล่อง = ส่วนของเงินบริจาค ไม่ใช่ยอดเต็มของรายการ" : "เข้าก่อนออกก่อน = จับรายการโอนออกถัดไปตามเวลาจนครบยอด (ไม่คำนึงเงินอื่นในบัญชี)"} · เป็นข้อสันนิษฐานตามลำดับเวลา ไม่ใช่การระบุตัวเงิน · ไม่ใช้ตัวกรองช่วงเวลา/บัญชี`)}</div>` : "";
  const sk0 = C0[0] && C0[0].size ? 0 : 1;
  let hid = "";
  if (!dn && F.flt !== false && chain.length && C0[2]) { let all = 0; for (const [, v] of pair) all += v[1]; const shown = [...C0[2].values()].reduce((t, n) => t + n.in, 0), h = all - shown;
    if (h >= 1) hid = `<div class="flnote">${IC("info", 14)} แสดงเฉพาะเส้นที่ไล่จากกล่องที่คลี่ ▶ · เงินออกอื่นตามตัวกรอง <b>${M(h)}</b> ไม่แสดง <button class="ibx sm" data-flall="1" title="แสดงกล่องทอด 1 ทั้งหมด (คงที่คลี่ไว้ · กดกล่อง ▼ เพื่อคลี่เพิ่ม)" aria-label="แสดงกล่องทอด 1 ทั้งหมด">${IC("more", 14)}</button></div>`;
    else if (!F.chOnly) hid = `<div class="flnote">${IC("info", 14)} แสดงกล่องทอด 1 ทั้งหมด · คลี่แล้ว ${(chain[0] || []).length} กล่อง ▶ ${infoI("กดกล่อง ▼ เพื่อคลี่เพิ่ม · กดกล่อง ▶ อีกครั้งเพื่อยุบ")} <button class="ibx sm" data-flonly="1" title="แสดงเฉพาะเส้นที่ไล่" aria-label="แสดงเฉพาะเส้นที่ไล่">${IC("less", 14)}</button></div>`; }
  box.innerHTML = ban + hid + (first > sk0 ? `<div class="flhid"><button class="chip sm" data-fcmore="${first - sk0}" title="แสดงคอลัมน์ที่ซ่อน ${first - sk0} คอลัมน์">◀ ${first - sk0} คอลัมน์</button></div>` : "") +
    `<svg width="${W}" height="${Math.ceil(H + 8)}" viewBox="0 0 ${W} ${Math.ceil(H + 8)}">${hd}${svg}</svg>`;
  { const nc_ = chain.length; if (nc_ > (drawFlow._nc || 0) && box.scrollWidth > box.clientWidth + 8) setTimeout(() => (box.scrollLeft = box.scrollWidth), 40); drawFlow._nc = nc_; }
  const sv_ = box.querySelector("svg");
  if (sv_) { sv_.addEventListener("pointerover", (e) => { const g = e.target.closest("[data-ak]"); sv_.querySelectorAll(".akon").forEach((x) => x.classList.remove("akon")); if (g) sv_.querySelectorAll(`[data-ak="${g.dataset.ak}"]`).forEach((x) => x.classList.add("akon")); });
    sv_.addEventListener("pointerleave", () => sv_.querySelectorAll(".akon").forEach((x) => x.classList.remove("akon"))); }
}
const dg = (s) => String(s || "").replace(/\D/g, "").replace(/^0+/, "");
Object.assign(ICP, {
  panel: '<rect x="3" y="4" width="18" height="16" rx="2.5"/><path d="M9 4v16"/><path class="chv" d="M16 9.5L13.5 12l2.5 2.5"/>',
  menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
  gear: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
  bulb: '<path d="M9 18h6M10 22h4"/><path d="M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.3 1 2.1V17h6v-.2c0-.8.4-1.6 1-2.1A7 7 0 0 0 12 2z"/>',
  play: '<polygon points="6 4 20 12 6 20 6 4"/>',
  x: '<path d="M18 6L6 18M6 6l12 12"/>',
  star: '<polygon points="12 2 15.1 8.6 22 9.3 17 14 18.2 21 12 17.8 5.8 21 7 14 2 9.3 8.9 8.6 12 2"/>',
  print: '<path d="M6 9V2h12v7"/><rect x="6" y="14" width="12" height="8"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/>',
  pie: '<path d="M21.2 15.9A10 10 0 1 1 8 2.8"/><path d="M22 12A10 10 0 0 0 12 2v10z"/>',
  edit: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
  out: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="M16 17l5-5-5-5M21 12H9"/>',
  db: '<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5"/><path d="M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>',
  copy: '<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
  hash: '<path d="M4 9h16M4 15h16M10 3L8 21M16 3l-2 18"/>',
  reset: '<path d="M3 12a9 9 0 1 0 3-6.7"/><path d="M3 4v5h5"/>',
  fx: '<path d="M3 4h18l-7 9v6l-4 2v-8z"/><path d="M16 16l5 5M21 16l-5 5"/>',
  xls: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M3 15h18M9 3v18"/>',
  csv: '<path d="M7 3h7l5 5v13H7z"/><path d="M14 3v5h5"/><path d="M9.5 13.5l4 4M13.5 13.5l-4 4"/>',
  shrink: '<path d="M4 14h6v6M20 10h-6V4M14 10l7-7M3 21l7-7"/>',
  more: '<path d="M6 9l6 6 6-6"/>',
  less: '<path d="M6 15l6-6 6 6"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
  swap: '<path d="M7 7h13l-3-3M17 17H4l3 3"/>',
});
function inkOn(hex) { const h = String(hex || "").replace("#", ""); if (!/^[0-9a-f]{6}$/i.test(h)) return "#fff";
  const L = [0, 2, 4].map((i) => { const v = parseInt(h.slice(i, i + 2), 16) / 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }), l = 0.2126 * L[0] + 0.7152 * L[1] + 0.0722 * L[2];
  return 1.05 / (l + 0.05) >= (l + 0.05) / 0.063 ? "#fff" : "#0B1F33"; }
const XTS = {};
const xtS = (id) => (XTS[id] = XTS[id] || { q: "", f: {}, cf: {}, sort: null, lim: 300, open: new Set() });
function xtSet(id, key, v, only) {
  const S = xtS(id), F = (S.f[key] = S.f[key] || new Set());
  if (v === "" || v == null) F.clear(); else if (only) { const was = F.size === 1 && F.has(v); F.clear(); if (!was) F.add(v); } else (F.has(v) ? F.delete(v) : F.add(v));
}
function xtMount(host, cfg) {
  const S = xtS(cfg.id); if (!S.sort) S.sort = (cfg.sort0 || []).map((x) => x.slice());
  if (cfg.lims) { if (S.limSel == null) S.limSel = cfg.lims[0]; S.lim = S.limSel || Infinity; }
  const bar = !cfg.noBar, C_ = cfg.cols, FA = bar ? cfg.facets || [] : [];
  const opts = FA.map(([k, , g, o]) => o || [...new Set(cfg.rows.map(g).filter((v) => v !== "" && v != null))].sort((a, b) => String(a).localeCompare(String(b), "th")).map((v) => [v, v]));
  const cnt = (i, v) => cfg.rows.filter((r) => FA[i][2](r) === v).length;
  host.innerHTML = `${bar ? `<div class="card fcard" data-xf="1">
    <div class="fline"><label class="sbox" style="flex:1 1 320px">${IC("search", 16)}<input type="search" data-xq="1" value="${esc(S.q)}" placeholder="${esc(cfg.ph || "ค้นหา")}"></label></div>
    <div class="fline">${FA.map(([k]) => `<button class="pill" data-xd="${k}"><span></span></button>`).join("")}<button class="ibx" data-xclr="1" hidden title="ล้างตัวกรอง" aria-label="ล้างตัวกรอง">${IC("fx", 16)}</button><span class="muted fsum" data-xsum="1"></span></div>
    ${FA.map(([k], i) => `<div class="ddp" data-xp="${k}" hidden><div class="frow">${opts[i].map(([v, l, c]) => `<button class="chip${c ? " gchip" : ""}" data-xk="${k}" data-xv="${esc(v)}"${c ? ` style="--c:${c}"` : ""}>${c ? `<span class="dot" style="background:${c}"></span>` : ""}${esc(l)} <small class="muted">${cnt(i, v)}</small></button>`).join("")}</div></div>`).join("")}</div>` : ""}
  <h2 class="hasx">${cfg.pre || ""}${IC("list")} ${esc(cfg.title || "รายการ")} <small data-xcnt="1"></small> ${infoI(cfg.note)}<span class="ibxs hx">${cfg.post || ""}${cfg.lims ? `<select class="pill fsel" data-xlim="1">${cfg.lims.map((n) => `<option value="${n}"${S.limSel === n ? " selected" : ""}>${n ? `แสดง ${n} อันดับ` : "แสดงทุกรายการ"}</option>`).join("")}</select>` : ""}${cfg.xl ? ibx("xls", "ส่งออก Excel (ทุกแถวตามตัวกรอง)", 'data-xx="xl"') : ""}${ibx("reset", "กลับลำดับเดิม", 'data-xx="sr"')}${ibx("fx", "ล้างช่องกรองคอลัมน์", 'data-xx="cf"')}</span></h2>
  <div class="tblwrap tall" data-noxbar="1"><table class="xt"><thead><tr>${C_.map(([l, , t], c) => `<th ${t === "x" ? "" : `data-xs="${c}" class="srt${t === "a" || t === "n" ? " n" : ""}"`}>${l} <span class="si"></span></th>`).join("")}</tr>
    <tr class="cfr">${C_.map(([, , t], c) => (t === "x" || t === "n" ? "<th></th>" : `<th><input data-xcf="${c}" value="${esc(S.cf[c] || "")}" placeholder="${t === "a" ? "≥ / ช่วง" : t === "d" ? "2569 / 2026-11" : "กรอง…"}"></th>`)).join("")}</tr></thead><tbody></tbody></table></div>
  <div data-xmore="1" style="text-align:center;margin:8px 0"></div>`;
  cfrEnhance(host);
  const txt = (r, c) => { const v = C_[c][1](r); return C_[c][2] === "d" && v ? `${v} ${dTh(v)} ${+String(v).slice(0, 4) + 543}` : String(v ?? ""); };
  let R = [];
  const upd = () => {
    const q = bar ? S.q.trim().toLowerCase() : "", cf = Object.entries(S.cf).filter(([, v]) => v && v.trim());
    R = cfg.rows.filter((r) => FA.every(([k, , g]) => !(S.f[k] && S.f[k].size) || S.f[k].has(g(r))) && (!q || String(cfg.search ? cfg.search(r) : C_.map((c) => c[1](r)).join(" ")).toLowerCase().includes(q))
      && cf.every(([c, v]) => cfMatch(txt(r, +c), +C_[+c][1](r) || 0, v, C_[+c][2] === "a")));
    if (S.sort.length) R = R.slice().sort((a, b) => { for (const [c, d] of S.sort) { const t = C_[c][2], x = C_[c][1](a), y = C_[c][1](b);
      const v = t === "a" || t === "n" ? (+x || 0) - (+y || 0) : String(x ?? "").localeCompare(String(y ?? ""), "th"); if (v) return v * d; } return 0; });
    const tb = host.querySelector("tbody");
    if (!S.open) S.open = new Set();
    tb.innerHTML = R.slice(0, S.lim).map((r, i) => { const op = cfg.detail && S.open.has(cfg.key ? cfg.key(r) : i);
      return `<tr data-xi="${i}" ${cfg.rowAttr ? cfg.rowAttr(r) : ""}${op ? ' data-op="1"' : ""}>${C_.map(([, g, t, h], c) => `<td${t === "a" || t === "n" ? ' class="n"' : ""}>${c === 0 && cfg.detail ? `<span class="xcar">${op ? "▾" : "▸"}</span> ` : ""}${h ? h(r, i) : t === "n" ? i + 1 : t === "d" ? (g(r) ? dTh(g(r)) : "") : t === "a" ? (g(r) ? fmt0(g(r)) : "–") : esc(g(r) ?? "")}</td>`).join("")}</tr>`
        + (op ? `<tr class="xdet"><td colspan="${C_.length}">${cfg.detail(r)}</td></tr>` : ""); }).join("") || `<tr><td colspan="${C_.length}" class="muted" style="text-align:center">ไม่พบรายการตามตัวกรอง</td></tr>`;
    host.querySelector("[data-xmore]").innerHTML = R.length > S.lim ? `<button class="chip" data-xx="more" title="แสดงเพิ่ม">${IC("more", 14)} ${fmt0(Math.min(cfg.lims ? 100 : 500, R.length - S.lim))}</button> <button class="chip" data-xx="all" title="แสดงทั้งหมด">ทั้งหมด ${fmt0(R.length)}</button>` : "";
    const sm = cfg.sum ? cfg.sum(R) : "";
    const xs_ = host.querySelector("[data-xsum]"); if (xs_) xs_.textContent = `${fmt0(R.length)} / ${fmt0(cfg.rows.length)} รายการ${sm ? " · " + sm : ""}`;
    host.querySelector("[data-xcnt]").textContent = `${fmt0(R.length)} รายการ${sm ? " · " + sm : ""}${R.length > S.lim ? ` · แสดง ${fmt0(S.lim)} แถวแรก` : ""}`;
    FA.forEach(([k, all], i) => { const b = host.querySelector(`[data-xd="${k}"]`), F = S.f[k], lab = (v) => (opts[i].find((o) => String(o[0]) === String(v)) || [v, v])[1];
      b.querySelector("span").textContent = F && F.size ? (F.size === 1 ? lab([...F][0]) : `${all.replace(/^ทุก/, "")} ${F.size} ค่า`) : all; b.classList.toggle("on", !!(F && F.size)); });
    host.querySelectorAll("[data-xk]").forEach((b) => b.classList.toggle("on", !!(S.f[b.dataset.xk] && [...S.f[b.dataset.xk]].some((v) => String(v) === b.dataset.xv))));
    host.querySelectorAll("[data-xs]").forEach((th) => { const i = S.sort.findIndex((x) => x[0] === +th.dataset.xs); th.querySelector(".si").textContent = i < 0 ? "" : (S.sort[i][1] > 0 ? "▲" : "▼") + (S.sort.length > 1 ? i + 1 : ""); });
    const xc_ = host.querySelector("[data-xclr]"); if (xc_) xc_.hidden = !(S.q || Object.values(S.f).some((f) => f.size) || Object.values(S.cf).some((v) => v && v.trim()));
    if (cfg.onUpdate) cfg.onUpdate(R);
  };
  const reset = () => { S.lim = cfg.lims ? S.limSel || Infinity : 300; upd(); };
  let tm;
  host.onclick = (e) => {
    const th = e.target.closest("th[data-xs]");
    if (th) { const c = +th.dataset.xs, i = S.sort.findIndex((x) => x[0] === c), d0 = C_[c][2] === "t" ? 1 : -1;
      if (!e.shiftKey) S.sort = i < 0 ? [[c, d0]] : [[c, -S.sort[i][1]]]; else if (i < 0) S.sort.push([c, d0]); else if (S.sort[i][1] === d0) S.sort[i][1] *= -1; else S.sort.splice(i, 1); return upd(); }
    const b = e.target.closest("button");
    if (b && b.dataset.xd) { const p = host.querySelector(`[data-xp="${b.dataset.xd}"]`), was = p.hidden; host.querySelectorAll("[data-xp]").forEach((x) => (x.hidden = true)); host.querySelectorAll("[data-xd]").forEach((x) => x.classList.remove("open")); p.hidden = !was; b.classList.toggle("open", was); return; }
    if (b && b.dataset.xk) { const o = opts[FA.findIndex((f) => f[0] === b.dataset.xk)].find((x) => String(x[0]) === b.dataset.xv); xtSet(cfg.id, b.dataset.xk, o ? o[0] : b.dataset.xv); return reset(); }
    if (b && b.dataset.xclr) { S.q = ""; S.f = {}; S.cf = {}; host.querySelectorAll("[data-xq],[data-xcf]").forEach((x) => (x.value = "")); return reset(); }
    if (b && b.dataset.xx) { const k = b.dataset.xx;
      if (k === "sr") { S.sort = (cfg.sort0 || []).map((x) => x.slice()); return upd(); }
      if (k === "cf") { S.cf = {}; host.querySelectorAll("[data-xcf]").forEach((x) => (x.value = "")); return reset(); }
      if (k === "more") { S.lim += cfg.lims ? 100 : 500; return upd(); }
      if (k === "all") { S.lim = R.length; return upd(); }
      if (k === "xl") { const cs = C_.filter((c) => c[2] !== "x"), rows = [cs.map((c) => c[0])].concat(R.map((r, i) => cs.map((c) => (c[2] === "n" ? i + 1 : c[2] === "d" ? (c[1](r) ? dTh(c[1](r)) : "") : c[1](r) ?? ""))));
        return download2(cfg.xl + ".xlsx", xlsxBlob("รายการ", rows, cs.map((c) => (c[2] === "t" ? 30 : 14)))); } }
    if (!b && !e.target.closest("[data-xf]") && !e.target.closest("input")) { host.querySelectorAll("[data-xp]").forEach((x) => (x.hidden = true)); host.querySelectorAll("[data-xd]").forEach((x) => x.classList.remove("open")); }
    const tr = e.target.closest("tbody tr[data-xi]"); if (tr && !b && !e.target.closest(".xdet")) { const r = R[+tr.dataset.xi]; if (!r) return;
      if (cfg.detail) { const k = cfg.key ? cfg.key(r) : +tr.dataset.xi; S.open.has(k) ? S.open.delete(k) : S.open.add(k); return upd(); }
      if (cfg.onRow) cfg.onRow(r, e); }
  };
  host.onchange = (e) => { if (e.target.dataset.xlim) { S.limSel = +e.target.value; S.lim = S.limSel || Infinity; upd(); } };
  host.oninput = (e) => { const t = e.target; if (t.dataset.xq == null && t.dataset.xcf == null) return; clearTimeout(tm); tm = setTimeout(() => { if (t.dataset.xq != null) S.q = t.value; else S.cf[t.dataset.xcf] = t.value; reset(); }, 250); };
  upd();
  return { upd: reset };
}
const CF_IC = '<svg viewBox="0 0 24 24" width="12" height="12" fill="currentColor"><path d="M3 4h18l-7 9v6l-4 2v-8z"/></svg>';
function cfrEnhance(root) {
  (root || document).querySelectorAll("table").forEach((tbl) => {
    const fr = tbl.querySelector("tr.cfr"); if (!fr || fr.dataset.cfx) return; fr.dataset.cfx = "1";
    const hr = [...tbl.rows].find((r) => r !== fr && r.querySelector("th")); if (!hr) return;
    [...fr.cells].forEach((cell, c) => {
      const inp = cell.querySelector("input"), th = hr.cells[c]; if (!inp || !th) return;
      th.classList.add("hasf");
      const b = document.createElement("button"); b.className = "cfb"; b.type = "button"; b.title = "กรองคอลัมน์นี้"; b.innerHTML = CF_IC;
      const pop = document.createElement("div"); pop.className = "cfp"; pop.appendChild(inp);
      const hint = document.createElement("small"); hint.textContent = inp.placeholder && /≥|ช่วง/.test(inp.placeholder) ? ">100000 · 1000-5000" : ", หรือ · ! ไม่เอา"; pop.appendChild(hint);
      inp.placeholder = "กรอง…";
      th.appendChild(b); th.appendChild(pop);
      b.addEventListener("click", (e) => { e.stopPropagation(); const op = !th.classList.contains("cfo"); document.querySelectorAll("th.cfo").forEach((x) => x.classList.remove("cfo")); th.classList.toggle("cfo", op); if (op) setTimeout(() => inp.focus(), 0); });
      pop.addEventListener("click", (e) => e.stopPropagation());
      inp.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === "Escape") th.classList.remove("cfo"); });
      inp.addEventListener("input", () => th.classList.toggle("fon", !!inp.value.trim()));
      th.classList.toggle("fon", !!inp.value.trim());
    });
    fr.style.display = "none";
  });
}
function cfrSync() { document.querySelectorAll("th.hasf").forEach((th) => { const i = th.querySelector(".cfp input"); if (i) th.classList.toggle("fon", !!i.value.trim()); }); }
document.addEventListener("click", (e) => { if (!e.target.closest("th.cfo")) document.querySelectorAll("th.cfo").forEach((x) => x.classList.remove("cfo")); setTimeout(cfrSync, 0); });
const ibx = (ic, t, attrs) => `<button class="ibx" type="button" title="${esc(t)}" aria-label="${esc(t)}" ${attrs || ""}>${IC(ic, 16)}</button>`;
const infoI = (t) => (t ? `<button class="ibx sm info" type="button" data-info="${esc(t)}" title="คำอธิบาย" aria-label="คำอธิบาย">${IC("info", 15)}</button>` : "");
document.addEventListener("click", (e) => {
  const b = e.target.closest("[data-info]"), p = document.getElementById("ipop");
  if (!b) { if (p && !e.target.closest("#ipop")) p.remove(); return; }
  e.stopPropagation(); e.preventDefault();
  if (p) { const same = p._b === b; p.remove(); if (same) return; }
  const d = document.createElement("div"); d.id = "ipop"; d._b = b; d.textContent = b.dataset.info; document.body.appendChild(d);
  const r = b.getBoundingClientRect(), w = Math.min(360, innerWidth - 24); d.style.width = w + "px";
  d.style.left = Math.max(12, Math.min(innerWidth - w - 12, r.left + r.width / 2 - w / 2)) + "px"; d.style.top = (r.bottom + 8 + scrollY) + "px";
}, true);

const WPF = "TH SarabunPSK";
const WP_SEG = typeof Intl !== "undefined" && Intl.Segmenter ? new Intl.Segmenter("th", { granularity: "word" }) : null;
const wpZ = (s) => { s = String(s ?? ""); if (!WP_SEG || !/[฀-๿]/.test(s)) return s;
  let o = "", prev = false; for (const { segment } of WP_SEG.segment(s)) { const th = /^[฀-๿]/.test(segment); if (th && prev) o += "​"; o += segment; prev = /[฀-๿]$/.test(segment); } return o; };
const wx = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c])).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, "");
const wpD = (iso) => { if (!iso) return ""; const [y, m, d] = iso.slice(0, 10).split("-").map(Number); return `${d} ${MTH[m]} ${y + 543}`; };
const wpDT = (min) => { const iso = min2iso(min); return `${wpD(iso)} ${iso.slice(11, 16)} น.`; };
const wpB = (v) => Number(v || 0).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const wpNk = (s) => String(s || "").replace(/^\s*(นางสาว|นาง|นาย|น\.ส\.|ด\.ช\.|ด\.ญ\.|ว่าที่\s*(ร\.?\s*[ตทอ]\.?|พ\.?\s*[ตทอ]\.?)\s*(หญิง)?|mrs\.?|mr\.?|miss|ms\.?)\s*/i, "").replace(/[\s.]/g, "").toLowerCase();
const wpFile = (s) => String(s || "").replace(/[\\/:*?"<>|]/g, " ").replace(/\s+/g, " ").trim().slice(0, 60);
const wpGl = (g) => (DB.groups[g] ? DB.groups[g][1].split(" (")[0] : "");
const wpGc = (g) => (DB.groups[g] ? DB.groups[g][2] : "#607D8B");

const wpAk = (e) => e.cash ? "#" + e.name : (e.acc ? (/x/i.test(e.acc) ? e.acc.toLowerCase() + "|" + wpNk(e.name) : dg(e.acc) || e.acc) : "n:" + (wpNk(e.name) || "?"));
const WP_DEP = { name: "ฝากเงินสด", bank: "", acc: "", g: -1, cash: 1 }, WP_CASH = { name: "ถอนเงินสด", bank: "", acc: "", g: -1, cash: 1 };
function wpSides(i) {
  const r = DB.tx[i], a = DB.accounts[r[0]], ci = cpOf(i), c = DB.cps[ci], inn = IN_K.includes(r[2]);
  const A = { name: a.name, bank: a.bank, acc: a.acc, g: a.g, ai: r[0], st: 1 };
  const C = { name: c[1] || "", bank: c[2] || "", acc: c[0] || "", g: c[3], ai: typeof accOfCp === "function" ? accOfCp(ci) : -1, st: 0 };
  return inn ? [C, A] : [A, C];
}
function wpSubjTest() {
  const q = (F.q || "").trim().toLowerCase();
  if (q) return { mode: "q", f: (e) => e.name.toLowerCase().includes(q) || (q.length >= 4 && String(e.acc).toLowerCase().includes(q)) };
  if (F.accs.size || (F.gx && F.gx.size)) return { mode: "acc", f: (e) => (e.ai >= 0 && F.accs.has(e.ai)) || !!(F.gx && F.gx.has(e.g)) };
  if (F.cpg.size) return { mode: "cpg", f: (e) => !e.st && F.cpg.has(e.g) };
  return { mode: "all", f: (e) => !!e.st };
}
function wpFilterDesc() {
  const L = [];
  L.push(F.from <= DB.lo && F.to >= DB.hi ? "ทุกช่วงเวลา" : `${wpD(F.from)} – ${wpD(F.to)}`);
  if (F.q) L.push(`ค้นหา "${F.q}"`);
  if (F.gx && F.gx.size) L.push("ทั้งกลุ่ม " + [...F.gx].map(wpGl).join(" / "));
  if (F.accs.size) L.push(F.accs.size <= 3 ? "บัญชี " + [...F.accs].map((i) => `${DB.accounts[i].bank} ${DB.accounts[i].acc} ${DB.accounts[i].name}`).join(" / ") : `บัญชีที่เลือก ${F.accs.size} บัญชี`);
  if (F.kinds.size) L.push("ประเภท " + [...F.kinds].map((k) => DB.kinds[k].split(" (")[0]).join(" / "));
  if (F.cpg.size) L.push("กลุ่มคู่โอน " + [...F.cpg].map(wpGl).join(" / "));
  if (F.min) L.push(`ยอดตั้งแต่ ${wpB(F.min)} บาท`);
  if (F.cpm !== "raw") L.push(F.cpm === "pair" ? "เฉพาะคู่ถอน-ฝากเงินสด" : "รวมคู่ถอน-ฝากเงินสด");
  return L.join(" · ");
}
function wpBuild(ctx) {
  const T = wpSubjTest(), IDX = ctx.IDX;
  const P = new Map(), subA = new Map(), inP = new Map(), outP = new Map(), byT = new Map();
  const S = { inV: 0, inN: 0, outV: 0, outN: 0, selfV: 0, selfN: 0, othV: 0, othN: 0, cashV: 0, cashN: 0, depV: 0, depN: 0, t1: Infinity, t2: -Infinity, cashL: [], depL: [], dnV: new Map() };
  const eI = new Map(), eO = new Map(), eS = new Map();
  const ti = DB.groups.findIndex((x) => x[0] === "t1");
  let tMin = Infinity, tMax = -Infinity;
  for (const i of IDX) { const r = DB.tx[i]; if (r[2] !== 4) { tMin = Math.min(tMin, r[1]); tMax = Math.max(tMax, r[1]); } }
  const span = isFinite(tMin) ? (tMax - tMin) / 525600 : 0, byYear = span > 2;
  const isCashPair = (i) => F.cpm !== "raw" && txQ(i) && pqOn(txQ(i));
  for (const i of IDX) {
    const r = DB.tx[i], [fr, to] = wpSides(i), inn = IN_K.includes(r[2]), ci = cpOf(i), n = r[5] || 1, v = typeof TXV !== "undefined" && TXV ? TXV.get(i) || 0 : r[3];
    const pk = (ci * 1024 + r[0]) * 2 + (inn ? 1 : 0);
    let p = P.get(pk); if (!p) P.set(pk, (p = { fr, to, g: DB.cps[ci][3], v: 0, n: 0, t1: Infinity, t2: -Infinity, ks: new Set(), I: [] }));
    p.v += v; p.n += n; p.t1 = Math.min(p.t1, r[1]); p.t2 = Math.max(p.t2, r[1]); p.ks.add(r[2]); p.I.push(i);
    const fS = T.f(fr), tS = T.f(to);
    if (r[2] !== 4) { S.t1 = Math.min(S.t1, r[1]); S.t2 = Math.max(S.t2, r[1]); }
    const acct = (e, k) => { const key = dg(e.acc) || e.name; let a = subA.get(key); if (!a) subA.set(key, (a = { name: e.name, bank: e.bank, acc: e.acc, st: e.st, g: e.g, inV: 0, inN: 0, outV: 0, outN: 0 })); if (e.st && !a.st) Object.assign(a, { name: e.name, bank: e.bank, acc: e.acc, st: 1, g: e.g }); a[k + "V"] += v; a[k + "N"] += n; };
    const per = (M_, e, sub) => { const key = wpNk(e.name) || dg(e.acc) || e.acc || "?"; let o = M_.get(key);
      if (!o) M_.set(key, (o = { name: e.name, accs: new Map(), av: new Map(), sub: new Set(), g: e.g, v: 0, n: 0, t1: Infinity, t2: -Infinity, pk: new Set(), gv: {} }));
      o.v += v; o.n += n; o.t1 = Math.min(o.t1, r[1]); o.t2 = Math.max(o.t2, r[1]); o.pk.add(pk); o.accs.set(dg(e.acc) || e.acc, `${e.bank} ${e.acc}`.trim()); o.sub.add(`${sub.bank} ${sub.acc}`.trim());
      const ka = wpAk(e); let x = o.av.get(ka); if (!x) o.av.set(ka, (x = { lab: `${e.bank} ${e.acc}`.trim() || "(ไม่ระบุเลขบัญชี)", name: e.name, g: e.g, v: 0, n: 0, t1: Infinity, t2: -Infinity, pk: new Set() }));
      x.v += v; x.n += n; x.t1 = Math.min(x.t1, r[1]); x.t2 = Math.max(x.t2, r[1]); x.pk.add(pk);
      o.gv[e.g] = (o.gv[e.g] || 0) + v; if (e.name.length > o.name.length) o.name = e.name; };
    const ed = (M_, a, b) => { const key = wpAk(a) + "|" + wpAk(b); let o = M_.get(key);
      if (!o) M_.set(key, (o = { a, b, v: 0, n: 0, t1: Infinity, t2: -Infinity, pk: new Set() })); o.v += v; o.n += n; o.t1 = Math.min(o.t1, r[1]); o.t2 = Math.max(o.t2, r[1]); o.pk.add(pk); };
    const tk = byYear ? +min2iso(r[1]).slice(0, 4) : min2iso(r[1]).slice(0, 7);
    const tb = (k) => { let o = byT.get(tk); if (!o) byT.set(tk, (o = [0, 0])); o[k] += v; };
    if (fS && tS) { S.selfV += v; S.selfN += n; acct(fr, "out"); acct(to, "in"); ed(eS, fr, to); }
    else if (tS) { S.inV += v; S.inN += n; acct(to, "in"); tb(0);
      if (r[2] === 1 && !isCashPair(i)) { S.depV += v; S.depN += n; S.depL.push(i); ed(eI, WP_DEP, to); }
      else { per(inP, fr, to); ed(eI, fr, to); if (fr.g === ti) S.dnV.set(`${fr.bank} ${fr.acc} ${fr.name}`, (S.dnV.get(`${fr.bank} ${fr.acc} ${fr.name}`) || 0) + v); } }
    else if (fS) { S.outV += v; S.outN += n; acct(fr, "out"); tb(1);
      if (r[2] === 3 && !isCashPair(i)) { S.cashV += v; S.cashN += n; S.cashL.push(i); ed(eO, fr, WP_CASH); } else { per(outP, to, fr); ed(eO, fr, to); } }
    else { S.othV += v; S.othN += n; }
  }
  const pairs = [...P.values()].sort((a, b) => b.v - a.v); pairs.forEach((p, j) => (p.no = j + 1));
  const noOf = new Map(); for (const [k, p] of P) noOf.set(k, p.no);
  const fin = (M_) => [...M_.values()].map((o) => ({ ...o, g: +Object.entries(o.gv).sort((a, b) => b[1] - a[1])[0][0], nos: [...o.pk].map((k) => noOf.get(k)).sort((a, b) => a - b) })).sort((a, b) => b.v - a.v);
  const nosOf = (pk) => [...pk].map((k) => noOf.get(k)).sort((a, b) => a - b);
  const finA = (M_) => [...M_.values()].map((o) => ({ ...o, nos: nosOf(o.pk) })).sort((a, b) => b.v - a.v);
  for (const M_ of [inP, outP]) for (const o of M_.values()) o.avL = [...o.av.values()].map((x) => ({ ...x, nos: nosOf(x.pk) })).sort((a, b) => b.v - a.v);
  const subj = [...subA.values()].sort((a, b) => (b.inV + b.outV) - (a.inV + a.outV));
  let label = "บัญชีตามตัวกรอง";
  if (T.mode === "q") label = ((subj[0] && subj[0].name) || F.q).split(/\s+เพื่อ\s*/)[0].trim();
  else if (T.mode === "acc") { const nm = [...new Set([...F.accs].map((i) => DB.accounts[i].name))]; label = F.gx && F.gx.size && !F.accs.size ? "กลุ่ม " + [...F.gx].map(wpGl).join(" / ") : nm.slice(0, 3).join(" / ") + (nm.length > 3 ? ` และอีก ${nm.length - 3} ชื่อ` : ""); }
  else if (T.mode === "cpg") label = "กลุ่มคู่โอน " + [...F.cpg].map(wpGl).join(" / ");
  const sg = subj.length ? subj[0].g : -1;
  return { T, IDX, pairs, P, noOf, S, subj, sg, inL: fin(inP), outL: fin(outP), eI: finA(eI), eO: finA(eO), eS: finA(eS), byT: [...byT.entries()].sort((a, b) => (a[0] < b[0] ? -1 : 1)), byYear, label, desc: wpFilterDesc() };
}

const ANA_COLS = ["#B3261E", "#6A1B9A", "#AD1457", "#283593", "#00838F", "#E65100", "#4E342E", "#827717", "#C2185B", "#1565C0"];
const RX_CORP = /บจก|บริษัท|หจก|ห้างหุ้นส่วน|จำกัด|มูลนิธิ|สหกรณ์|SHOP|CO\.?,? ?LTD|LIMITED|COMPANY/i;
let ANA_SIG = "";
function anaBuild(G, ACD) {
  const ak = (s) => String(s || "").replace(/\D/g, "").replace(/^0+/, "");
  const groups = [], gi = {};
  const addG = (code, label, color) => { if (gi[code] == null) { gi[code] = groups.length; groups.push([code, label, color]); } return gi[code]; };

  const src = [...G.acs, ...Object.values(ACD || {}).filter((a) => !G.acs.some((f) => ak(f.acc) === ak(a.acc)))];
  const fl = new Map(((G.flow || {}).accs || []).map((x) => [ak(x.acc), x]));
  const kam = (G.flow || {}).kam || [];
  const vic = new Set(kam.map((k) => ak(k.vacc)).filter(Boolean)), l1s = new Set(kam.map((k) => ak(k.l1acc)).filter(Boolean));
  const accIx = new Map(src.map((a, i) => [ak(a.acc), i]));

  const feeders = src.map(() => new Set());
  src.forEach((a, i) => a.tx.forEach((r) => { const j = accIx.get(ak(r[3])); if (j == null || j === i) return; if (r[1] === "I") feeders[i].add(j); else feeders[j].add(i); }));
  addG("main", "บัญชีหลัก (ผู้ต้องหา)", "#00264D");
  const cls = [...new Set([...fl.values()].map((x) => x.cl).filter((c) => c))].sort((x, y) => x - y);
  cls.forEach((c, n) => addG("cl" + c, `คอกม้า ${c} (บัญชีที่โอนถึงกันเป็นกลุ่ม)`, ANA_COLS[n % ANA_COLS.length]));
  addG("agg", "ตัวรวมเงิน (รับจากบัญชีในสำนวน ≥ 2 บัญชี)", "#E08A00");
  addG("l1", "บัญชีม้าแถวแรก (รับจากผู้เสียหาย)", "#1565C0");
  addG("mule", "บัญชีม้าส่งต่อ (ชั้นถัดไป)", "#00897B");
  addG("case", "บัญชีอื่นในสำนวน", "#5D6B82");
  addG("vic", "ผู้เสียหาย", "#F9A825");
  addG("corp", "นิติบุคคล / ร้านค้า (ไม่มี statement)", "#7B5E2B");
  addG("ind", "บุคคลอื่น (ไม่มี statement)", "#8E99AB");
  addG("cash", "เงินสด (ฝาก / ถอน)", "#9E9E9E");
  addG("unk", "ไม่ระบุคู่โอน", "#BDBDBD");
  const accounts = src.map((a, i) => {
    const k = ak(a.acc), f = fl.get(k) || {};
    const g = i < G.acs.length ? gi.main : vic.has(k) ? gi.vic : f.cl ? gi["cl" + f.cl] : feeders[i].size >= 2 ? gi.agg : f.layer === 1 || l1s.has(k) ? gi.l1 : f.layer >= 2 ? gi.mule : gi.case;
    return { name: a.name || "", bank: a.bank || "", acc: a.acc || "", g, k, tags: (f.tags || []).join(" · "), nf: feeders[i].size };
  });
  const cps = [], cpi = new Map();
  const cpOf = (acc, name, bank, kind) => {
    const k = ak(acc), j = k ? accIx.get(k) : null;
    let key, row;
    if (j != null) { key = "A" + j; row = [accounts[j].acc, accounts[j].name, accounts[j].bank, accounts[j].g]; }
    else if (k) { key = "C" + k; row = [acc, name || "", bank || "", vic.has(k) ? gi.vic : RX_CORP.test(name || "") ? gi.corp : gi.ind]; }
    else if (kind === 1 || kind === 3) { key = "$" + kind; row = ["", kind === 1 ? "ฝากเงินสด" : "ถอนเงินสด", "", gi.cash]; }
    else if (name && !/^อื่น ๆ/.test(name)) { key = "N" + name; row = ["", name, bank || "", RX_CORP.test(name) ? gi.corp : gi.ind]; }
    else { key = "?"; row = ["", "ไม่ระบุคู่โอน", "", gi.unk]; }
    let c = cpi.get(key); if (c == null) { c = cps.length; cps.push(row); cpi.set(key, c); }
    return c;
  };
  const T0m = Date.UTC(2015, 0, 1) / 60000, tx = [], txs = [], txc = [], chn = [], chi = new Map();
  let cut = "";
  src.forEach((a, ai) => a.tx.forEach((r) => {
    const t = String(r[0] || ""), y = +t.slice(0, 4); if (!y) return;
    const mn = Date.UTC(y, +t.slice(5, 7) - 1, +t.slice(8, 10), +t.slice(11, 13) || 0, +t.slice(14, 16) || 0) / 60000 - T0m;
    const inn = r[1] === "I", ch = r[6] || "", cpk = ak(r[3]);
    let kind;
    const nm = String(r[4] || "");
    if (inn) kind = !cpk && (/^ฝาก/.test(r[8] || "") || /^ฝาก(เงินสด|ที่เคาน์เตอร์)/.test(nm)) ? 1 : cpk && vic.has(cpk) && !vic.has(ak(a.acc)) ? 4 : 0;
    else kind = !cpk && (/^ถอนเงินสด/.test(nm) || (!nm && (ch === "ตู้" || ch === "สาขา"))) ? 3 : 2;
    if (kind === 4 && (!cut || t < cut)) cut = t;
    const ci = cpOf(r[3], r[4], r[5], kind);
    let c = chi.get(ch); if (c == null) { c = chn.length; chn.push(ch); chi.set(ch, c); }
    tx.push([ai, mn, kind, Math.abs(+r[2] || 0), ci, 1]); txs.push(t.length >= 19 ? +t.slice(17, 19) : -1); txc.push(c);
  }));
  const kinds = ["รับโอน", "ฝากเงินสด", "โอนออก", "ถอนเงินสด", "เงินผู้เสียหายโอนเข้า"];
  const c0 = (cut || "2000-01-02").slice(0, 10), pre = new Date(Date.UTC(+c0.slice(0, 4), +c0.slice(5, 7) - 1, +c0.slice(8, 10)) - 864e5).toISOString().slice(0, 10);
  const mt = String(G.built || "").match(/(\d\d)\/(\d\d)\/(\d{4}) (\d\d:\d\d)/);
  return { accounts, cps, groups, kinds, tx, txs, txc, chn, cut: c0, pre, made: mt ? `${mt[3]}-${mt[2]}-${mt[1]} ${mt[4]}` : "", acIx: accIx, ak };
}
async function anaData() {
  const G = ANA_GDB(); if (!G) throw new Error("ยังไม่ได้เข้าสู่ระบบ");
  const ACD = await accLoadAll();
  const sig = (G.built || "") + "|" + Object.keys(ACD || {}).length;
  if (!DB || ANA_SIG !== sig) { DB = anaBuild(G, ACD); ANA_SIG = sig; CPAI = null; prep(); }
  return DB;
}

const anaOn = () => MAIN && MAIN.isConnected && /^#ana/.test(location.hash);
function anaSave() { if (!anaOn() || !F) return; try { history.replaceState(Object.assign({}, history.state, { af: fSnap() }), ""); } catch (e) { } }
function anaPush(snap) {
  if (!anaOn()) return;
  const st = history.state || {};
  try { history.replaceState(Object.assign({}, st, { af: snap || fSnap(), y: Math.round(scrollY) }), ""); } catch (e) { }
  navPush("#ana/s/" + (HNAV.i + 1));
  try { history.replaceState(Object.assign({}, history.state, { ad: (st.ad || 0) + 1 }), ""); } catch (e) { }
  navBtns();
}
function anaShell(m) {
  m.innerHTML = `<div class="anaR" id="anaRoot"><div id="anaMain"></div><div id="modal" class="modal" hidden><div id="modalBox" class="modal-box"></div></div></div>`;
  $("#modal").addEventListener("click", (e) => { if (e.target.id === "modal" || e.target.closest("[data-mclose]")) closeModal(); });
  MAIN = $("#anaMain");
  let et = 0; new MutationObserver(() => { clearTimeout(et); et = setTimeout(() => { if (MAIN && MAIN.isConnected) enhance(MAIN); }, 120); }).observe(MAIN, { childList: true, subtree: true });
}

async function open(m, hash) {
  if (!DB) m.innerHTML = `<div class="card" style="padding:18px">กำลังเตรียมข้อมูล statement ทุกบัญชี…</div>`;
  try { await anaData(); } catch (e) { m.innerHTML = `<div class="card" style="padding:18px">โหลดข้อมูลไม่ได้: ${esc(e.message)}</div>`; return; }
  if (!m.isConnected) return;
  const p = String(hash || "").split("/").slice(1).map((s) => decodeURIComponent(s));
  const st = history.state || {};
  if (st.af) { try { F = structuredClone(st.af); delete F._y; } catch (e) { resetF(); } }
  else if (p[0] === "a" || p[0] === "q" || p[0] === "g" || !F) resetF();
  if (st.af) { }
  else if (p[0] === "a" && p[1]) { p[1].split("~").forEach((k) => { const i = DB.acIx.get(DB.ak(k)); if (i != null) F.accs.add(i); }); if (!F.accs.size) F.q = p[1].split("~")[0]; }
  else if (p[0] === "q" && p[1]) F.q = p[1];
  else if (p[0] === "g" && p[1]) { const g = DB.groups.findIndex((x) => x[0] === p[1]); if (g >= 0) F.gx.add(g); }
  anaShell(m);
  pAna();
}

document.addEventListener("click", (e) => { if (e.target.closest && e.target.closest("a.anal")) e.stopPropagation(); }, true);
const link = (acc) => "#ana/a/" + encodeURIComponent(String(acc || "").replace(/\D/g, "").replace(/^0+/, ""));
const linkQ = (q) => "#ana/q/" + encodeURIComponent(q);

async function charts(host, acc, mk) {
  host.innerHTML = `<div class="muted" style="padding:8px">กำลังสร้างชาร์ต…</div>`;
  try { await anaData(); } catch (e) { host.innerHTML = ""; return; }
  const ai = DB.acIx.get(DB.ak(acc)); if (ai == null || !host.isConnected) { host.innerHTML = ""; return; }
  const I = []; DB.tx.forEach((r, i) => { if (r[0] === ai) I.push(i); });
  if (!I.length) { host.innerHTML = ""; return; }
  const lo = DB.tx[I[0]][1], hi = DB.tx[I[I.length - 1]][1], days = (hi - lo) / 1440;
  const gran = days > 400 ? "m" : days > 45 ? "w" : "d";
  const bk = (mn) => { const d = new Date((mn + T0) * 60000); if (gran === "m") return d.toISOString().slice(0, 7); if (gran === "w") { const w = new Date(d); w.setUTCDate(d.getUTCDate() - ((d.getUTCDay() + 6) % 7)); return w.toISOString().slice(0, 10); } return d.toISOString().slice(0, 10); };
  const B = new Map(), CG = new Map(), CP = new Map();
  for (const i of I) {
    const r = DB.tx[i], inn = IN_K.includes(r[2]), k = bk(r[1]), b = B.get(k) || [0, 0, 0]; b[r[2] === 4 ? 2 : inn ? 0 : 1] += r[3]; B.set(k, b);
    const c = DB.cps[r[4]], g = CG.get(c[3]) || [0, 0]; g[inn ? 0 : 1] += r[3]; CG.set(c[3], g);
    const p = CP.get(r[4]) || [0, 0, 0]; p[inn ? 0 : 1] += r[3]; p[2]++; CP.set(r[4], p);
  }
  const ks = [...B.keys()].sort(), gl = (k) => (gran === "m" ? `${MTH[+k.slice(5, 7)]} ${(+k.slice(2, 4) + 43) % 100}` : dTh(k));
  const topC = [...CP.entries()].sort((x, y) => y[1][0] + y[1][1] - x[1][0] - x[1][1]).slice(0, 12);
  const grs = [...CG.entries()].sort((x, y) => y[1][0] + y[1][1] - x[1][0] - x[1][1]);
  host.innerHTML = `<div class="anaCh">
    <div class="anaChH"><b>ชาร์ตเงินเข้า-ออกของบัญชีนี้</b> <small class="muted">ราย${gran === "m" ? "เดือน" : gran === "w" ? "สัปดาห์" : "วัน"} · ตาม statement · ${fmt0(I.length)} รายการ</small>
      <a class="tb" href="${link(acc)}" title="เปิดหน้าวิเคราะห์ภาพรวมบัญชี กรองเฉพาะบัญชีนี้ (ตัวกรอง/เส้นเงิน/ไล่เงินต่อ)">${IC("flow", 14)} วิเคราะห์เส้นเงินบัญชีนี้</a></div>
    <div class="anaChG"><div class="anaChB"><canvas id="anaC1"></canvas></div><div class="anaChB"><canvas id="anaC2"></canvas></div></div>
    <div class="anaChT"><b>คู่โอนรายใหญ่</b> <small class="muted">(กดชื่อเพื่อวิเคราะห์เส้นเงินของคู่โอนนั้น)</small><table class="anaTb"><thead><tr><th>คู่โอน</th><th>กลุ่ม</th><th class="r">เงินเข้า</th><th class="r">เงินออก</th><th class="r">ครั้ง</th></tr></thead><tbody>
    ${topC.map(([ci, v]) => { const c = DB.cps[ci], g = DB.groups[c[3]], has = DB.acIx.has(DB.ak(c[0])); return `<tr><td>${c[0] ? `<a href="${has ? link(c[0]) : linkQ(c[0])}">${esc(c[1] || c[0])}</a> <small class="muted">${esc(c[2])} ${esc(c[0])}</small>` : esc(c[1])}</td><td>${gTag(g[2], g[1].split(" (")[0])}</td><td class="r ami">${v[0] ? fmt(v[0]) : ""}</td><td class="r amo">${v[1] ? fmt(v[1]) : ""}</td><td class="r">${fmt0(v[2])}</td></tr>`; }).join("")}</tbody></table></div></div>`;
  const mkc = mk || ((el, cfg) => new Chart(el, cfg));
  const dk = document.documentElement.dataset.theme === "dark", ink = dk ? "#C9D5E6" : "#34435A", grid = dk ? "#24324C" : "#E6EAF0";
  const sc = { x: { stacked: true, ticks: { color: ink }, grid: { color: grid } }, y: { stacked: true, ticks: { color: ink, callback: (v) => M(v) }, grid: { color: grid } } };
  const tt = { callbacks: { label: (c) => `${c.dataset.label}: ${fmt(c.raw)} บาท` } };
  mkc($("#anaC1", host), { type: "bar", data: { labels: ks.map(gl), datasets: [
    { label: "เงินผู้เสียหายโอนเข้า", data: ks.map((k) => B.get(k)[2]), backgroundColor: "#F9A825", stack: "i" },
    { label: "เงินเข้าอื่น", data: ks.map((k) => B.get(k)[0]), backgroundColor: "#1565C0", stack: "i" },
    { label: "เงินออก", data: ks.map((k) => B.get(k)[1]), backgroundColor: "#B3261E", stack: "o" }] },
    options: { responsive: true, maintainAspectRatio: false, animation: false, scales: sc, plugins: { legend: { labels: { color: ink, boxWidth: 12 } }, tooltip: tt, title: { display: true, text: "เงินเข้า-ออกตามช่วงเวลา", color: ink } } } });
  mkc($("#anaC2", host), { type: "bar", data: { labels: grs.map(([g]) => DB.groups[g][1].split(" (")[0]), datasets: [
    { label: "เงินเข้า", data: grs.map(([, v]) => v[0]), backgroundColor: "#1B7F3B" }, { label: "เงินออก", data: grs.map(([, v]) => v[1]), backgroundColor: "#B3261E" }] },
    options: { indexAxis: "y", responsive: true, maintainAspectRatio: false, animation: false, scales: { x: { ticks: { color: ink, callback: (v) => M(v) }, grid: { color: grid } }, y: { ticks: { color: ink }, grid: { display: false } } },
      plugins: { legend: { labels: { color: ink, boxWidth: 12 } }, tooltip: tt, title: { display: true, text: "แยกตามกลุ่มคู่โอน", color: ink } } } });
}
return { open, link, linkQ, charts, data: anaData, get DB() { return DB; } };

})();
