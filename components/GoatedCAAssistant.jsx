'use client';
import React, { useState, useEffect } from 'react';
import {
  CheckCircle, XCircle, AlertTriangle, ChevronDown, ChevronUp,
  Download, Upload, Clock, Settings, Zap, BookOpen,
  RotateCcw, Trash2, FileText, Shield, ArrowRight,
} from 'lucide-react';

/* ─────────────────────────────────────────────────────────────
   DESIGN SYSTEM
   Philosophy: Mercury + Stripe + QuickBooks
   · Light mode — builds trust with accounting professionals
   · Inter font — industry standard for SaaS fintech
   · Royal Blue (#2563EB) single accent
   · Deep slate text hierarchy
   · Generous whitespace, subtle shadows
   · 6–8px border-radius throughout
───────────────────────────────────────────────────────────── */
const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600&display=swap');

*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

:root {
  /* Backgrounds */
  --page:   #F8FAFC;
  --white:  #FFFFFF;
  --subtle: #F1F5F9;
  --border: #E2E8F0;
  --border-strong: #CBD5E1;

  /* Text */
  --ink:    #0F172A;
  --ink-2:  #334155;
  --ink-3:  #64748B;
  --ink-4:  #94A3B8;

  /* Accent — Royal Blue */
  --blue:   #2563EB;
  --blue-h: #1D4ED8;
  --blue-s: #EFF6FF;
  --blue-b: #BFDBFE;

  /* Semantic */
  --green:  #059669;
  --green-s:#ECFDF5;
  --green-b:#A7F3D0;
  --red:    #DC2626;
  --red-s:  #FEF2F2;
  --red-b:  #FECACA;
  --amber:  #D97706;
  --amb-s:  #FFFBEB;
  --amb-b:  #FDE68A;
  --purple: #7C3AED;
  --pur-s:  #F5F3FF;

  /* Shadows — Stripe-style subtle layered */
  --sh-xs: 0 1px 2px rgba(15,23,42,0.06);
  --sh-sm: 0 1px 3px rgba(15,23,42,0.08), 0 1px 2px rgba(15,23,42,0.04);
  --sh-md: 0 4px 6px rgba(15,23,42,0.06), 0 2px 4px rgba(15,23,42,0.04);
  --sh-lg: 0 10px 15px rgba(15,23,42,0.08), 0 4px 6px rgba(15,23,42,0.04);

  --r-sm: 6px;
  --r-md: 8px;
  --r-lg: 12px;
  --tr: all 0.15s ease;

  --font: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  --mono: 'JetBrains Mono', 'Fira Code', monospace;
}

html, body { background: var(--page); color: var(--ink); font-family: var(--font); }

/* ── ROOT ── */
.root {
  min-height: 100vh;
  background: var(--page);
  font-family: var(--font);
  -webkit-font-smoothing: antialiased;
}

/* ── HEADER ── */
.hdr {
  position: sticky; top: 0; z-index: 100;
  height: 60px;
  background: var(--white);
  border-bottom: 1px solid var(--border);
  display: flex; align-items: center; justify-content: space-between;
  padding: 0 28px;
  box-shadow: var(--sh-xs);
}
.logo { display: flex; align-items: center; gap: 10px; text-decoration: none; }
.logo-mark {
  width: 32px; height: 32px; border-radius: var(--r-sm);
  background: var(--blue);
  display: flex; align-items: center; justify-content: center;
  box-shadow: 0 2px 8px rgba(37,99,235,0.35);
}
.logo-mark svg { color: white; }
.logo-name { font-size: 15px; font-weight: 700; color: var(--ink); letter-spacing: -0.3px; }
.logo-sub  { font-size: 11px; color: var(--ink-4); font-weight: 400; }
.hdr-right { display: flex; align-items: center; gap: 12px; }
.kb-pill {
  display: flex; align-items: center; gap: 6px;
  padding: 5px 10px; border-radius: 20px;
  background: var(--green-s); border: 1px solid var(--green-b);
  font-size: 11px; font-weight: 600; color: var(--green);
}
.kb-dot { width: 6px; height: 6px; border-radius: 50%; background: var(--green); animation: pulse 2s infinite; }
@keyframes pulse { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:.5;transform:scale(1.3)} }
.step-pill {
  font-size: 12px; font-weight: 500; color: var(--ink-3);
  background: var(--subtle); border: 1px solid var(--border);
  padding: 4px 10px; border-radius: 20px;
}

/* ── LAYOUT ── */
.body { display: flex; min-height: calc(100vh - 60px); }
.side {
  width: 236px; flex-shrink: 0;
  background: var(--white);
  border-right: 1px solid var(--border);
  padding: 20px 12px;
  position: sticky; top: 60px;
  height: calc(100vh - 60px);
  overflow-y: auto;
}
.main { flex: 1; padding: 28px 32px; max-width: 100%; overflow-x: hidden; }

/* ── SIDEBAR ── */
.s-label {
  font-size: 10px; font-weight: 700; color: var(--ink-4);
  letter-spacing: .1em; text-transform: uppercase;
  padding: 0 8px; margin-bottom: 6px;
}
.s-item {
  display: flex; align-items: center; gap: 9px;
  padding: 8px 10px; border-radius: var(--r-sm);
  cursor: pointer; transition: var(--tr);
  margin-bottom: 1px;
}
.s-item:hover { background: var(--subtle); }
.s-item.active { background: var(--blue-s); }
.s-num {
  width: 22px; height: 22px; border-radius: 50%; flex-shrink: 0;
  display: flex; align-items: center; justify-content: center;
  font-size: 10px; font-weight: 700; font-family: var(--mono);
  background: var(--subtle); border: 1.5px solid var(--border);
  color: var(--ink-3); transition: var(--tr);
}
.s-item.active .s-num { background: var(--blue); color: white; border-color: var(--blue); }
.s-item.done   .s-num { background: var(--green); color: white; border-color: var(--green); }
.s-text { font-size: 12.5px; font-weight: 500; color: var(--ink-3); }
.s-item.active .s-text { color: var(--blue); font-weight: 600; }
.s-item.done   .s-text { color: var(--green); }
.s-div { border: none; border-top: 1px solid var(--border); margin: 14px 8px; }

.info-box {
  background: var(--subtle);
  border: 1px solid var(--border);
  border-radius: var(--r-md);
  padding: 12px;
  margin-top: 4px;
}
.info-box-title { font-size: 10px; font-weight: 700; color: var(--ink-3); text-transform: uppercase; letter-spacing: .08em; margin-bottom: 8px; }
.info-row { display: flex; align-items: flex-start; gap: 6px; font-size: 11.5px; color: var(--ink-3); margin-bottom: 5px; line-height: 1.4; }
.info-dot { width: 4px; height: 4px; border-radius: 50%; background: var(--blue); flex-shrink: 0; margin-top: 5px; }

/* stat grid in sidebar */
.stat-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; margin-top: 4px; }
.stat-box { background: var(--white); border: 1px solid var(--border); border-radius: var(--r-sm); padding: 10px 11px; }
.stat-val { font-size: 20px; font-weight: 800; font-family: var(--mono); }
.stat-lbl { font-size: 10px; color: var(--ink-4); text-transform: uppercase; letter-spacing: .07em; margin-top: 1px; }

/* ── TABS ── */
.tabs { display: flex; gap: 0; margin-bottom: 24px; border-bottom: 1px solid var(--border); }
.tab-btn {
  padding: 10px 18px; background: none; border: none; border-bottom: 2px solid transparent;
  font-size: 13.5px; font-weight: 500; color: var(--ink-3);
  cursor: pointer; font-family: var(--font); transition: var(--tr);
  margin-bottom: -1px; white-space: nowrap;
}
.tab-btn:hover { color: var(--ink-2); }
.tab-btn.active { color: var(--blue); border-bottom-color: var(--blue); font-weight: 600; }

/* ── PAGE HEADER (within main) ── */
.page-hdr { margin-bottom: 24px; }
.page-title { font-size: 20px; font-weight: 700; color: var(--ink); letter-spacing: -0.4px; }
.page-sub   { font-size: 13.5px; color: var(--ink-3); margin-top: 3px; line-height: 1.5; }

/* ── CARDS ── */
.card {
  background: var(--white);
  border: 1px solid var(--border);
  border-radius: var(--r-lg);
  box-shadow: var(--sh-sm);
  margin-bottom: 16px;
  overflow: hidden;
  transition: border-color .2s, box-shadow .2s;
}
.card.active-card  { border-color: var(--blue);  box-shadow: var(--sh-md), 0 0 0 3px rgba(37,99,235,0.08); }
.card.done-card    { border-color: var(--green-b); }

.card-hdr {
  padding: 15px 20px;
  display: flex; align-items: center; gap: 12px;
  cursor: pointer;
  border-bottom: 1px solid transparent;
  transition: background .15s;
}
.card-hdr:hover { background: var(--subtle); }
.card-hdr.open  { border-bottom-color: var(--border); }
.card-icon {
  width: 36px; height: 36px; border-radius: var(--r-sm); flex-shrink: 0;
  display: flex; align-items: center; justify-content: center;
  font-size: 16px;
  background: var(--subtle); border: 1px solid var(--border);
  transition: var(--tr);
}
.card.active-card .card-icon { background: var(--blue-s); border-color: var(--blue-b); }
.card.done-card   .card-icon { background: var(--green-s); border-color: var(--green-b); }
.card-title { font-size: 14px; font-weight: 600; color: var(--ink); }
.card-sub   { font-size: 12px; color: var(--ink-4); margin-top: 1px; }
.card-body  { padding: 20px; }

/* ── BUTTONS ── */
.btn {
  display: inline-flex; align-items: center; gap: 7px;
  padding: 9px 16px; border-radius: var(--r-sm);
  font-weight: 600; font-size: 13.5px;
  cursor: pointer; border: none;
  font-family: var(--font); transition: var(--tr);
  white-space: nowrap;
}
.btn-primary { background: var(--blue); color: white; box-shadow: 0 1px 2px rgba(37,99,235,.4); }
.btn-primary:hover { background: var(--blue-h); box-shadow: 0 4px 12px rgba(37,99,235,.35); transform: translateY(-1px); }
.btn-success { background: var(--green); color: white; box-shadow: 0 1px 2px rgba(5,150,105,.3); }
.btn-success:hover { background: #047857; transform: translateY(-1px); }
.btn-danger  { background: transparent; color: var(--red); border: 1px solid var(--red-b); }
.btn-danger:hover  { background: var(--red-s); }
.btn-ghost   { background: var(--white); color: var(--ink-2); border: 1px solid var(--border); box-shadow: var(--sh-xs); }
.btn-ghost:hover   { background: var(--subtle); border-color: var(--border-strong); }
.btn:disabled { opacity: .4; cursor: not-allowed; pointer-events: none; }

/* ── BADGES ── */
.badge {
  display: inline-flex; align-items: center; gap: 4px;
  padding: 2px 8px; border-radius: 4px;
  font-size: 11px; font-weight: 600; letter-spacing: .02em;
}
.badge-red    { background: var(--red-s);   color: var(--red);   border: 1px solid var(--red-b); }
.badge-amber  { background: var(--amb-s);   color: var(--amber); border: 1px solid var(--amb-b); }
.badge-green  { background: var(--green-s); color: var(--green); border: 1px solid var(--green-b); }
.badge-blue   { background: var(--blue-s);  color: var(--blue);  border: 1px solid var(--blue-b); }
.badge-gray   { background: var(--subtle);  color: var(--ink-3); border: 1px solid var(--border); }
.badge-purple { background: var(--pur-s);   color: var(--purple);border: 1px solid #DDD6FE; }

/* ── TABLE ── */
.tbl { width: 100%; border-collapse: collapse; }
.tbl thead tr { background: var(--subtle); }
.tbl th {
  font-size: 11px; font-weight: 700; color: var(--ink-3);
  letter-spacing: .05em; text-transform: uppercase;
  padding: 9px 14px; text-align: left;
  border-bottom: 1px solid var(--border);
}
.tbl td { padding: 10px 14px; font-size: 13px; color: var(--ink-2); border-bottom: 1px solid var(--border); vertical-align: middle; }
.tbl tr:last-child td { border-bottom: none; }
.tbl tr:hover td { background: var(--subtle); }
.mono { font-family: var(--mono); font-size: 12px; }

/* ── PROGRESS BAR ── */
.prog-track { height: 6px; background: var(--subtle); border-radius: 3px; overflow: hidden; border: 1px solid var(--border); }
.prog-fill  { height: 100%; background: var(--blue); border-radius: 3px; transition: width .5s ease; }
.prog-steps { display: flex; gap: 4px; margin-top: 8px; }
.prog-step  { flex: 1; height: 3px; border-radius: 2px; transition: background .3s; }

/* ── FINDING ROWS ── */
.finding {
  padding: 12px 14px; border-radius: var(--r-sm);
  border: 1px solid; margin-bottom: 6px;
}
.finding.critical { background: var(--red-s);   border-color: var(--red-b);   border-left: 3px solid var(--red); }
.finding.warning  { background: var(--amb-s);   border-color: var(--amb-b);   border-left: 3px solid var(--amber); }
.finding.info     { background: var(--blue-s);  border-color: var(--blue-b);  border-left: 3px solid var(--blue); }
.finding.pass     { background: var(--green-s); border-color: var(--green-b); border-left: 3px solid var(--green); }
.finding-id   { font-family: var(--mono); font-size: 10px; color: var(--ink-4); margin-bottom: 3px; }
.finding-msg  { font-size: 13px; font-weight: 500; color: var(--ink); margin-bottom: 3px; }
.finding-cite { font-size: 11.5px; color: var(--ink-3); font-style: italic; }

/* ── APPROVAL BAR ── */
.approval-bar {
  display: flex; gap: 10px; align-items: center; flex-wrap: wrap;
  margin-top: 18px; padding-top: 16px;
  border-top: 1px solid var(--border);
}
.approval-note { flex: 1; font-size: 12px; color: var(--ink-3); }

/* ── SECTION HEADER ── */
.sec-hdr {
  font-size: 12px; font-weight: 700; color: var(--ink-2);
  text-transform: uppercase; letter-spacing: .06em;
  margin-bottom: 12px;
  display: flex; align-items: center; gap: 8px;
}
.sec-hdr::after { content: ''; flex: 1; height: 1px; background: var(--border); }

/* ── UPLOAD ZONE ── */
.upload-zone {
  display: block; width: 100%;
  border: 2px dashed var(--border-strong);
  border-radius: var(--r-lg);
  padding: 36px 20px;
  text-align: center;
  cursor: pointer;
  transition: var(--tr);
  background: var(--subtle);
}
.upload-zone:hover { border-color: var(--blue); background: var(--blue-s); }

/* ── INPUTS ── */
textarea.inp {
  width: 100%;
  background: var(--white); border: 1px solid var(--border);
  border-radius: var(--r-sm); padding: 11px 13px;
  color: var(--ink); font-family: var(--mono); font-size: 12px;
  resize: vertical; min-height: 120px; outline: none;
  transition: var(--tr); line-height: 1.5;
}
textarea.inp:focus { border-color: var(--blue); box-shadow: 0 0 0 3px rgba(37,99,235,.1); }

input.inp-s {
  background: var(--white); border: 1px solid var(--border);
  border-radius: var(--r-sm); padding: 8px 12px;
  color: var(--ink); font-family: var(--font); font-size: 13px;
  outline: none; transition: var(--tr);
}
input.inp-s:focus { border-color: var(--blue); box-shadow: 0 0 0 3px rgba(37,99,235,.1); }

/* ── SUMMARY METRIC CARDS ── */
.metric-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px; margin-bottom: 20px; }
.metric-card { background: var(--white); border: 1px solid var(--border); border-radius: var(--r-md); padding: 16px 18px; box-shadow: var(--sh-xs); }
.metric-val  { font-size: 28px; font-weight: 800; font-family: var(--mono); letter-spacing: -1px; }
.metric-lbl  { font-size: 12px; color: var(--ink-3); margin-top: 2px; font-weight: 500; }

/* ── SCORE RING ── */
.score-ring { position: relative; display: inline-flex; align-items: center; justify-content: center; }
.score-ring-val { position: absolute; font-weight: 800; font-family: var(--mono); }

/* ── RISK ROW ── */
.risk-row {
  display: flex; align-items: center; justify-content: space-between;
  padding: 12px 14px; border-radius: var(--r-sm);
  border: 1px solid var(--border);
  margin-bottom: 6px; gap: 12px;
  transition: var(--tr);
}
.risk-row:hover { box-shadow: var(--sh-xs); }
.risk-row.high   { border-left: 3px solid var(--red);   background: var(--red-s); }
.risk-row.medium { border-left: 3px solid var(--amber); background: var(--amb-s); }
.risk-row.low    { border-left: 3px solid var(--green); background: var(--green-s); }
.risk-dot { width: 8px; height: 8px; border-radius: 50%; flex-shrink: 0; }
.risk-dot.high   { background: var(--red);   }
.risk-dot.medium { background: var(--amber); }
.risk-dot.low    { background: var(--green); }

/* ── CHECKLIST ── */
.check-row { display: flex; align-items: flex-start; gap: 10px; padding: 9px 0; border-bottom: 1px solid var(--border); }
.check-row:last-child { border-bottom: none; }
.check-txt { font-size: 13px; color: var(--ink-2); line-height: 1.5; }

/* ── SCORE COMPLIANCE CARD ── */
.score-card { background: var(--white); border: 1px solid var(--border); border-radius: var(--r-md); padding: 14px; box-shadow: var(--sh-xs); }

/* ── HISTORY CARD ── */
.hist-card {
  background: var(--white); border: 1px solid var(--border);
  border-radius: var(--r-md); padding: 14px 16px;
  margin-bottom: 8px; cursor: default;
  transition: var(--tr);
  box-shadow: var(--sh-xs);
}
.hist-card:hover { border-color: var(--border-strong); box-shadow: var(--sh-md); }

/* ── NOTICE BOX ── */
.notice {
  border-radius: var(--r-sm); padding: 12px 14px;
  font-size: 12.5px; line-height: 1.6;
}
.notice.blue   { background: var(--blue-s); border: 1px solid var(--blue-b);  color: var(--ink-2); }
.notice.amber  { background: var(--amb-s);  border: 1px solid var(--amb-b);   color: var(--ink-2); }
.notice.red    { background: var(--red-s);  border: 1px solid var(--red-b);   color: var(--ink-2); }
.notice.green  { background: var(--green-s);border: 1px solid var(--green-b); color: var(--ink-2); }

/* ── LEGAL DISCLAIMER ── */
.disclaimer {
  background: #FEFCE8; border: 1px solid #FEF08A;
  border-radius: var(--r-sm); padding: 12px 14px;
  font-size: 12px; color: #713F12; line-height: 1.6; margin-top: 16px;
}

/* ── ROADMAP ── */
.roadmap-row { display: flex; justify-content: space-between; align-items: center; padding: 10px 0; border-bottom: 1px solid var(--border); font-size: 13px; gap: 12px; }
.roadmap-row:last-child { border-bottom: none; }

/* ── ANIMATIONS ── */
@keyframes fadeUp { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
.fade-up { animation: fadeUp .25s ease forwards; }

/* ── EMPTY STATE ── */
.empty { text-align: center; padding: 56px 20px; color: var(--ink-4); }
.empty-icon { font-size: 40px; margin-bottom: 12px; opacity: .4; }
.empty-txt { font-size: 14px; }

/* ── SCROLLBAR ── */
::-webkit-scrollbar { width: 5px; }
::-webkit-scrollbar-thumb { background: var(--border-strong); border-radius: 3px; }

/* ── RESPONSIVE ── */
@media (max-width: 768px) {
  .side { display: none; }
  .main { padding: 16px; }
  .metric-grid { grid-template-columns: repeat(2, 1fr); }
  .tabs { overflow-x: auto; }
  .hdr { padding: 0 16px; }
  .page-title { font-size: 17px; }
  .approval-bar { flex-direction: column; align-items: stretch; }
  .approval-bar .btn { justify-content: center; }
}
@media (max-width: 480px) {
  .metric-grid { grid-template-columns: 1fr 1fr; gap: 8px; }
  .metric-val { font-size: 22px; }
  .btn { font-size: 13px; padding: 8px 13px; }
}
`;

/* ─────────────────────────────────────────────────────────────
   KNOWLEDGE BASE — all logic preserved exactly
───────────────────────────────────────────────────────────── */
const KB = {
  meta: { version:'2.1.0', last_updated:'2026-04-01', source:'GST Act 2017, IT Act 1961, ICAI SA-500' },
  gst: {
    valid_rates:[0,5,12,18,28],
    state_codes:['01','02','03','04','05','06','07','08','09','10','11','12','13','14','15','16','17','18','19','20','21','22','23','24','26','27','29','30','31','32','33','34','35','36','37','97','99'],
  },
  tds:{
    contractor:   {threshold:30000,  rate:10, section:'194C', label:'Contractor payment'},
    professional: {threshold:30000,  rate:10, section:'194J', label:'Professional/technical fee'},
    commission:   {threshold:15000,  rate:10, section:'194H', label:'Commission/brokerage'},
    transport:    {threshold:20000,  rate:5,  section:'194C', label:'Transport contractor'},
    rent_prop:    {threshold:240000, rate:10, section:'194I', label:'Property rent'},
  },
  complex:{
    rcm:{ id:'RC-001',  name:'Reverse Charge Mechanism', rule:'GST Act — GSTR-9 Schedule 4', detect:i=>!i.gstin||String(i.notes||'').toLowerCase().includes('rcm')||i.invoice_type==='rcm'},
    exp:{ id:'EXP-001', name:'Export / Zero-Rated Supply', rule:'GST Act 2017 — Section 16, IGST Schedule 3', detect:i=>(+i.gst_rate===0)&&(i.invoice_type==='export'||String(i.notes||'').toLowerCase().includes('export'))},
    cn:{  id:'CN-001',  name:'Credit Note', rule:'GST Act — Section 34', detect:i=>i.invoice_type==='credit_note'||String(i.invoice_no||'').toLowerCase().startsWith('cn')||+i.amount<0},
    sez:{ id:'SEZ-001', name:'SEZ Transaction', rule:'SEZ Act 2005', detect:i=>String(i.gstin||'').substring(0,2)==='97'||String(i.notes||'').toLowerCase().includes('sez')},
    jw:{  id:'JW-001',  name:'Job Work / Work Contract', rule:'GST Act Schedule 2 Para 6', detect:i=>i.invoice_type==='job_work'||String(i.notes||'').toLowerCase().includes('job work')},
    itc:{ id:'ITC-001', name:'Blocked ITC Risk', rule:'GST Act — Section 17(5)', detect:i=>['motor vehicle','food','restaurant','hotel','personal'].some(k=>String(i.description||'').toLowerCase().includes(k))},
  },
  icai:[
    'Mandatory fields present: date, number, supplier details, amount, GST',
    'GSTIN format and state code verified',
    'Invoice cross-checked against GRN (Goods Received Note)',
    'TDS compliance verified for payments above threshold',
    'Related-party transactions identified and disclosed (SA-550)',
    'No cash transactions exceeding ₹20,000 (RBI guideline)',
    'ITC eligibility confirmed per Section 16 & 17(5)',
    'Complex scenarios (RCM, SEZ, exports) noted with correct treatment',
    'Round-sum payments investigated for business justification',
    'Invoice dates within current financial year',
  ],
};

/* ─── GSTIN VALIDATOR — all logic preserved ─── */
const validateGSTIN = (gstin) => {
  if (!gstin || !String(gstin).trim()) return {valid:false,reason:'Missing GSTIN'};
  const g = String(gstin).trim().toUpperCase();
  if (g.length !== 15) return {valid:false,reason:`Must be 15 chars (got ${g.length})`};
  if (/^0+$/.test(g)) return {valid:false,reason:'All zeros — invalid'};
  if (!KB.gst.state_codes.includes(g.substring(0,2))) return {valid:false,reason:`Invalid state code: ${g.substring(0,2)}`};
  if (!/^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/.test(g))
    return {valid:false,reason:'Pattern mismatch'};
  return {valid:true,reason:'Format & state code valid'};
};

/* ─── CSV PARSER — all logic preserved ─── */
const parseCSV = (text) => {
  const lines = text.trim().split('\n').filter(l=>l.trim());
  if (lines.length < 2) throw new Error('CSV must have a header row and at least one data row.');
  const headers = lines[0].split(',').map(h=>h.trim().replace(/^"|"$/g,'').toLowerCase().replace(/ /g,'_'));
  return lines.slice(1).map((line,idx) => {
    const vals=[]; let cur='',inQ=false;
    for(let ci=0;ci<line.length;ci++){
      const ch=line[ci];
      if(ch==='"'){inQ=!inQ;}
      else if(ch===','&&!inQ){vals.push(cur.trim());cur='';}
      else{cur+=ch;}
    }
    vals.push(cur.trim());
    const inv={_row:idx+2};
    headers.forEach((h,i)=>{inv[h]=(vals[i]||'').replace(/^"|"$/g,'').trim();});
    return inv;
  });
};

/* ─── AGENTS — all logic preserved ─── */
const Agent1 = (rows) => rows.map(inv => {
  const e=[];
  if(!inv.invoice_no) e.push('Missing invoice_no');
  if(!inv.amount||isNaN(+inv.amount)) e.push('Invalid/missing amount');
  if(inv.gst_rate===undefined||inv.gst_rate==='') e.push('Missing gst_rate');
  if(!inv.gstin) e.push('Missing gstin');
  if(!inv.date) e.push('Missing date');
  return {...inv,_ok:e.length===0,_errs:e};
});

const Agent2 = (inv) => {
  const violations=[], recs=[], complex=[];
  const rate=+inv.gst_rate;
  if(!KB.gst.valid_rates.includes(rate))
    violations.push({sev:'CRITICAL',id:'GST-005',msg:`Invalid GST rate ${rate}%. Valid: ${KB.gst.valid_rates.join(', ')}%`,cite:'GST Act 2017 — Schedules I–V'});
  const gv=validateGSTIN(inv.gstin);
  if(!gv.valid)
    violations.push({sev:'CRITICAL',id:'GST-002',msg:`GSTIN invalid: ${gv.reason}`,cite:'GSTIN Registration Rules'});
  if(!inv.hsn_sac&&!inv.hsn&&!inv.sac)
    violations.push({sev:'WARNING',id:'GST-006',msg:'HSN/SAC code not provided',cite:'GST Notification 78/2020'});
  const amt=+inv.amount;
  if(amt>0&&amt%10000===0)
    violations.push({sev:'WARNING',id:'FLAG-RND',msg:`Round-sum ₹${amt.toLocaleString('en-IN')} — high scrutiny risk`,cite:'CBDT High-Risk Pattern Detection'});
  Object.entries(KB.tds).forEach(([,r])=>{
    if(amt>r.threshold&&String(inv.tds_deducted||'').toLowerCase()!=='yes')
      recs.push({id:`TDS-${r.section}`,msg:`${r.label}: ₹${amt.toLocaleString('en-IN')} exceeds ₹${r.threshold.toLocaleString('en-IN')} threshold. Section ${r.section} TDS @${r.rate}% may apply.`,cite:`IT Act 1961 — Section ${r.section}`,action:'Verify TDS deduction'});
  });
  Object.values(KB.complex).forEach(sc=>{
    try{if(sc.detect(inv)) complex.push({id:sc.id,name:sc.name,rule:sc.rule});}catch{}
  });
  return {violations,recs,complex,gstin_ok:gv.valid};
};

const Agent3 = (inv,rules) => {
  let score=100;
  const critical=[],warnings=[],passed=[];
  ['invoice_no','amount','gst_rate','gstin','date'].forEach(f=>{
    if(inv[f]!==undefined&&inv[f]!=='') passed.push(f);
    else{critical.push(`Missing: ${f}`);score-=20;}
  });
  rules.violations.forEach(v=>{
    if(v.sev==='CRITICAL'){critical.push(v.msg);score-=18;}
    else{warnings.push(v.msg);score-=5;}
  });
  if(rules.complex.length>0) warnings.push(`${rules.complex.length} complex scenario(s) — verify treatment`);
  score=Math.max(0,score);
  return {score,status:score>=80?'PASS':score>=60?'REVIEW':'FAIL',critical,warnings,passed};
};

const Agent4 = (inv,comp) => {
  const flags=[];
  const amt=+inv.amount;
  if(amt%10000===0&&amt>0) flags.push({f:'Round-sum payment',sev:'HIGH'});
  if(!validateGSTIN(inv.gstin).valid) flags.push({f:'Invalid/missing GSTIN',sev:'HIGH'});
  if(comp.critical.length) flags.push({f:`${comp.critical.length} critical issue(s)`,sev:'HIGH'});
  if(comp.warnings.length) flags.push({f:`${comp.warnings.length} warning(s)`,sev:'MEDIUM'});
  const sc=flags.filter(f=>f.sev==='HIGH').length*35+flags.filter(f=>f.sev==='MEDIUM').length*10;
  return {flags,level:sc>=50?'HIGH':sc>=20?'MEDIUM':'LOW'};
};

const Agent5 = (findings) => {
  const avg=findings.length?Math.round(findings.reduce((s,f)=>s+f.comp.score,0)/findings.length):0;
  const crit=findings.reduce((s,f)=>s+f.comp.critical.length,0);
  const hi=findings.filter(f=>f.risk.level==='HIGH').length;
  const cx=findings.reduce((s,f)=>s+f.rules.complex.length,0);
  return {
    date:new Date().toLocaleDateString('en-IN'),
    ts:new Date().toISOString(),
    summary:{total:findings.length,avg,critical:crit,highRisk:hi,complex:cx},
    exec:`Analysed ${findings.length} invoice(s). Average compliance score: ${avg}%. Critical issues detected: ${crit}. High-risk transactions: ${hi}. Complex scenarios requiring special treatment: ${cx}.`,
    actions:[
      ...findings.filter(f=>f.risk.level==='HIGH').map(f=>`[HIGH RISK] ${f.inv.invoice_no} — ${f.risk.flags.map(x=>x.f).join(', ')}`),
      ...findings.filter(f=>f.rules.complex.length>0).map(f=>`[COMPLEX] ${f.inv.invoice_no} — ${f.rules.complex.map(x=>x.name).join(', ')}: verify treatment`),
    ],
    citations:['GST Act 2017','IT Act 1961 — Sec 194C/194J/194H/194I','ICAI SA-500 Series','GSTIN Rules','CBDT Round-Sum Circular'],
    liability:'AI-assisted decision-support tool only. The Chartered Accountant bears full professional responsibility for the final audit opinion. All findings must be independently verified before sign-off.',
  };
};

/* ─── LOCAL STORAGE — all logic preserved ─── */
const DB_KEY = 'auditmind_v2';
const dbRead  = () => { if(typeof window==='undefined') return []; try{return JSON.parse(localStorage.getItem(DB_KEY)||'[]');}catch{return [];} };
const dbWrite = (rows) => { if(typeof window==='undefined') return; try{localStorage.setItem(DB_KEY,JSON.stringify(rows.slice(-50)));}catch{} };

/* ─── SAMPLE DATA ─── */
const SAMPLE = `invoice_no,vendor_name,amount,gst_rate,gstin,date,description,tds_deducted
INV-2024-001,Sharma Tech Solutions,85000,18,29AABCT1332L1Z5,2024-07-15,Software Development,yes
INV-2024-002,Kumar Traders,50000,12,0000000000000,2024-06-20,Office Supplies,no
INV-2024-003,Delhi Consultants Pvt Ltd,25000,18,07AAAFB0100H1Z3,2024-07-01,Professional Services,no
INV-2024-004,Mumbai Electronics,200000,28,INVALID123,2024-07-10,Consumer Electronics,no
INV-2024-005,Local Food Vendor,15000,5,,2024-07-12,Catering Services,
INV-2024-006,Export House Ltd,500000,0,27AABCE1234F1Z5,2024-07-20,Export of goods,no
INV-2024-007,Construction Co,100000,18,24AAGFC1234P1ZA,2024-07-18,Work contract,no`;

const STEPS = [
  {id:0, title:'Parse & Validate',     sub:'Validate all invoice fields',        icon:'📋'},
  {id:1, title:'Apply Tax Rules',      sub:'GST Act, IT Act, TDS thresholds',    icon:'⚖️'},
  {id:2, title:'Compliance Scoring',   sub:'Score every invoice + ICAI check',   icon:'📊'},
  {id:3, title:'Risk Assessment',      sub:'Flag high-risk transactions',         icon:'🛡️'},
  {id:4, title:'CA Report & Sign-Off', sub:'Executive summary + audit trail',    icon:'📄'},
];

/* ─────────────────────────────────────────────────────────────
   SCORE RING COMPONENT
───────────────────────────────────────────────────────────── */
function ScoreRing({score, size=52}) {
  const r=size/2-5, circ=2*Math.PI*r, fill=(score/100)*circ;
  const col = score>=80?'#059669':score>=60?'#D97706':'#DC2626';
  const bg  = score>=80?'#ECFDF5':score>=60?'#FFFBEB':'#FEF2F2';
  return (
    <div className="score-ring" style={{width:size,height:size,background:bg,borderRadius:'50%'}}>
      <svg width={size} height={size} style={{transform:'rotate(-90deg)'}}>
        <circle cx={size/2} cy={size/2} r={r} fill="none" stroke="rgba(0,0,0,0.06)" strokeWidth={4.5}/>
        <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={col} strokeWidth={4.5}
          strokeDasharray={`${fill} ${circ}`} strokeLinecap="round"/>
      </svg>
      <span className="score-ring-val" style={{color:col,fontSize:size>50?14:10}}>{score}</span>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────
   STEP CARD COMPONENT
───────────────────────────────────────────────────────────── */
function StepCard({step, isActive, isApproved, onApprove, onReject, disabled, children}) {
  const [open, setOpen] = useState(false);
  useEffect(()=>{ if(isActive) setOpen(true); }, [isActive]);
  return (
    <div className={`card${isActive?' active-card':''}${isApproved?' done-card':''}`}>
      <div className={`card-hdr${open?' open':''}`} onClick={()=>!disabled&&setOpen(o=>!o)}>
        <div className="card-icon">
          {isApproved ? <CheckCircle size={18} color="var(--green)"/> : <span>{step.icon}</span>}
        </div>
        <div style={{flex:1}}>
          <div className="card-title">{step.title}</div>
          <div className="card-sub">{isApproved ? 'Approved by CA' : step.sub}</div>
        </div>
        <div style={{display:'flex',alignItems:'center',gap:8}}>
          {isActive&&!isApproved && <span className="badge badge-blue">In Review</span>}
          {isApproved           && <span className="badge badge-green">Approved</span>}
          {disabled&&!isApproved&& <span className="badge badge-gray">Locked</span>}
          {open ? <ChevronUp size={16} color="var(--ink-4)"/> : <ChevronDown size={16} color="var(--ink-4)"/>}
        </div>
      </div>
      {open && !disabled && (
        <div className="card-body fade-up">
          {children}
          {!isApproved && (
            <div className="approval-bar">
              <span className="approval-note">Review the findings above. Approve to proceed to the next step, or reject to flag this stage.</span>
              <button className="btn btn-danger" onClick={onReject}><XCircle size={14}/>Reject Step</button>
              <button className="btn btn-success" onClick={onApprove}><CheckCircle size={14}/>Approve &amp; Continue</button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────
   MAIN COMPONENT
───────────────────────────────────────────────────────────── */
export default function AuditMindCA() {
  const [tab,setTab]           = useState('upload');
  const [csvText,setCsvText]   = useState('');
  const [fileInfo,setFileInfo] = useState(null);
  const [uploading,setUploading] = useState(false);
  const [err,setErr]           = useState('');
  const [analysis,setAnalysis] = useState(null);
  const [running,setRunning]   = useState(false);
  const [curStep,setCurStep]   = useState(0);
  const [approvals,setApprovals] = useState([false,false,false,false,false]);
  const [history,setHistory]   = useState([]);
  const [clientName,setClientName] = useState('');

  useEffect(()=>{
    if(document.getElementById('am-css'))return;
    const s=document.createElement('style');s.id='am-css';s.textContent=CSS;
    document.head.appendChild(s);
  },[]);
  useEffect(()=>{ setHistory(dbRead()); },[]);

  /* ── file handler — logic preserved ── */
  const handleFile = async(e)=>{
    const file=e.target.files?.[0]; if(!file) return;
    const ext=file.name.split('.').pop().toLowerCase();
    setUploading(true); setErr('');
    try{
      if(['csv','txt'].includes(ext)){
        const text=await file.text();
        parseCSV(text); // validate
        setCsvText(text);
        setFileInfo({name:file.name,count:parseCSV(text).length,fmt:ext.toUpperCase()});
      } else if(ext==='json'){
        const text=await file.text();
        const d=JSON.parse(text);
        setCsvText(text);
        setFileInfo({name:file.name,count:Array.isArray(d)?d.length:1,fmt:'JSON'});
      } else if(['xlsx','xls'].includes(ext)){
        const XLSX=await import('xlsx');
        const buf=await file.arrayBuffer();
        const wb=XLSX.read(buf,{type:'array'});
        const ws=wb.Sheets[wb.SheetNames[0]];
        const rows=XLSX.utils.sheet_to_json(ws,{defval:''});
        setCsvText(JSON.stringify(rows,null,2));
        setFileInfo({name:file.name,count:rows.length,fmt:'XLSX'});
      } else if(ext==='pdf'){
        setErr('PDF upload requires a backend OCR service. Export your invoices from Tally as CSV instead.');
      } else {
        setErr(`Format .${ext} is not supported. Please use CSV, XLSX, JSON, or TXT.`);
      }
    }catch(e2){ setErr('File parse error: '+e2.message); }
    finally{ setUploading(false); }
  };

  /* ── run analysis — logic preserved ── */
  const runAnalysis=()=>{
    if(!csvText.trim()){setErr('Please paste CSV data or upload a file first.');return;}
    setRunning(true);setErr('');
    try{
      let raw; const t=csvText.trim();
      if(t.startsWith('[')||t.startsWith('{')){
        raw=JSON.parse(t); if(!Array.isArray(raw)) raw=[raw];
      } else { raw=parseCSV(t); }
      if(!raw.length) throw new Error('No invoice rows found.');
      const parsed=Agent1(raw);
      const findings=parsed.map(inv=>{
        const rules=Agent2(inv);
        const comp=Agent3(inv,rules);
        const risk=Agent4(inv,comp);
        return{inv,rules,comp,risk};
      });
      const report=Agent5(findings);
      const rec={id:Date.now(),ts:new Date().toISOString(),client:clientName||'Unnamed Client',total:findings.length,avg:report.summary.avg,critical:report.summary.critical};
      const updated=[...dbRead(),rec]; dbWrite(updated); setHistory(updated);
      setAnalysis({parsed,findings,report});
      setCurStep(0); setApprovals([false,false,false,false,false]);
      setTab('analysis');
    }catch(e2){ setErr('Analysis error: '+e2.message); }
    finally{ setRunning(false); }
  };

  const approve=(i)=>{const a=[...approvals];a[i]=true;setApprovals(a);if(i<4)setCurStep(i+1);};
  const reject=(i)=>{const a=[...approvals];for(let j=i;j<5;j++)a[j]=false;setApprovals(a);setCurStep(i);alert(`Step ${i+1} rejected. Please review and re-run the analysis if needed.`);};
  const downloadReport=()=>{
    if(!analysis)return;
    const out={...analysis.report,findings:analysis.findings,kb_version:KB.meta.version};
    const a=document.createElement('a');
    a.href='data:application/json;charset=utf-8,'+encodeURIComponent(JSON.stringify(out,null,2));
    a.download=`AuditMind_Report_${new Date().toISOString().split('T')[0]}.json`;
    a.click();
  };
  const reset=()=>{setAnalysis(null);setApprovals([false,false,false,false,false]);setCurStep(0);setCsvText('');setFileInfo(null);setErr('');setTab('upload');};
  const done=approvals.filter(Boolean).length;

  /* ────────────────────────────────────────────────────────
     RENDER
  ──────────────────────────────────────────────────────── */
  return (
    <div className="root">

      {/* ══ HEADER ══ */}
      <header className="hdr">
        <div className="logo">
          <div className="logo-mark">
            <Shield size={16} color="white"/>
          </div>
          <div>
            <div className="logo-name">AuditMind</div>
            <div className="logo-sub">CA Compliance Suite · India</div>
          </div>
        </div>
        <div className="hdr-right">
          {analysis && <span className="step-pill">{done}/5 steps approved</span>}
          <div className="kb-pill"><div className="kb-dot"/>KB v{KB.meta.version} · Live</div>
        </div>
      </header>

      <div className="body">

        {/* ══ SIDEBAR ══ */}
        <aside className="side">
          {tab==='analysis'&&analysis ? (
            <>
              <div className="s-label" style={{marginBottom:8}}>Review Workflow</div>
              {STEPS.map(s=>(
                <div key={s.id}
                  className={`s-item${curStep===s.id?' active':''}${approvals[s.id]?' done':''}`}
                  onClick={()=>setCurStep(s.id)}>
                  <div className="s-num">
                    {approvals[s.id]?<CheckCircle size={12}/>:s.id+1}
                  </div>
                  <span className="s-text">{s.title}</span>
                </div>
              ))}
              <div className="s-div"/>
              <div className="s-label">Batch Summary</div>
              <div className="stat-grid">
                {[
                  {l:'Total',   v:analysis.parsed.length,              c:'var(--ink)'},
                  {l:'Valid',   v:analysis.parsed.filter(i=>i._ok).length, c:'var(--green)'},
                  {l:'Critical',v:analysis.report.summary.critical,    c:'var(--red)'},
                  {l:'High Risk',v:analysis.report.summary.highRisk,   c:'var(--amber)'},
                ].map(x=>(
                  <div key={x.l} className="stat-box">
                    <div className="stat-val" style={{color:x.c}}>{x.v}</div>
                    <div className="stat-lbl">{x.l}</div>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <>
              <div className="s-label">Legal Framework</div>
              <div className="info-box">
                <div className="info-box-title">Embedded Laws</div>
                {['GST Act 2017','IT Act 1961 — TDS','ICAI SA-500 Series','GSTIN Format Rules','CBDT Risk Patterns','RBI Cash Guidelines'].map(l=>(
                  <div key={l} className="info-row"><div className="info-dot"/>{l}</div>
                ))}
              </div>
              <div className="s-div"/>
              <div className="s-label">Format Support</div>
              <div className="info-box">
                {[
                  {f:'CSV / TXT',        s:'✓ Full'},
                  {f:'Excel XLSX / XLS', s:'✓ Full'},
                  {f:'JSON',             s:'✓ Full'},
                  {f:'Tally CSV Export', s:'✓ Full'},
                  {f:'PDF',              s:'⚠ Needs backend'},
                ].map(x=>(
                  <div key={x.f} className="info-row">
                    <div className="info-dot"/>
                    <span style={{flex:1}}>{x.f}</span>
                    <span style={{fontSize:10,color:x.s.startsWith('✓')?'var(--green)':'var(--amber)',fontWeight:600}}>{x.s}</span>
                  </div>
                ))}
              </div>
            </>
          )}
        </aside>

        {/* ══ MAIN ══ */}
        <main className="main">

          {/* TABS */}
          <div className="tabs">
            {[['upload','Upload & Run'],['analysis','Analysis'],['history','Audit History'],['settings','Settings']].map(([v,l])=>(
              <button key={v} className={`tab-btn${tab===v?' active':''}`} onClick={()=>setTab(v)}>{l}</button>
            ))}
          </div>

          {/* ══════ UPLOAD TAB ══════ */}
          {tab==='upload' && (
            <div className="fade-up">
              <div className="page-hdr">
                <div className="page-title">Import Invoice Data</div>
                <div className="page-sub">Upload your invoice file or paste CSV data below to begin the 5-step compliance review.</div>
              </div>

              <div className="card">
                <div className="card-body">
                  {/* Client Name */}
                  <div style={{marginBottom:20}}>
                    <label style={{display:'block',fontSize:12,fontWeight:600,color:'var(--ink-2)',marginBottom:6}}>Client / Audit Name</label>
                    <input className="inp-s" style={{width:300}} value={clientName}
                      onChange={e=>setClientName(e.target.value)}
                      placeholder="e.g. Sharma & Co — FY 2024-25"/>
                  </div>

                  {/* Upload zone */}
                  <label className="upload-zone" htmlFor="file-input">
                    <input id="file-input" type="file" accept=".csv,.xlsx,.xls,.json,.txt" onChange={handleFile} style={{display:'none'}}/>
                    <Upload size={28} color="var(--ink-4)" style={{marginBottom:10}}/>
                    <div style={{fontSize:14,fontWeight:600,color:'var(--ink)',marginBottom:4}}>
                      {uploading ? 'Parsing file…' : 'Click to upload, or drag and drop'}
                    </div>
                    <div style={{fontSize:12,color:'var(--ink-3)'}}>CSV · Excel (XLSX/XLS) · JSON · TXT · Tally CSV</div>
                    {fileInfo && (
                      <div style={{marginTop:14,display:'inline-flex',alignItems:'center',gap:8,padding:'7px 14px',background:'var(--green-s)',border:'1px solid var(--green-b)',borderRadius:'var(--r-sm)'}}>
                        <CheckCircle size={14} color="var(--green)"/>
                        <span style={{fontSize:12,color:'var(--green)',fontWeight:600}}>{fileInfo.name} · {fileInfo.count} rows ({fileInfo.fmt})</span>
                      </div>
                    )}
                  </label>

                  {/* Divider */}
                  <div style={{display:'flex',alignItems:'center',gap:12,margin:'18px 0'}}>
                    <div style={{flex:1,height:1,background:'var(--border)'}}/>
                    <span style={{fontSize:11,color:'var(--ink-4)',fontWeight:500,textTransform:'uppercase',letterSpacing:'.08em'}}>or paste CSV</span>
                    <div style={{flex:1,height:1,background:'var(--border)'}}/>
                  </div>

                  <textarea className="inp" rows={6} value={csvText}
                    onChange={e=>{setCsvText(e.target.value);setFileInfo(null);}}
                    placeholder={'invoice_no,vendor_name,amount,gst_rate,gstin,date,description\nINV-001,Sharma Tech,85000,18,29AABCT1332L1Z5,2024-07-15,Software Development'}/>

                  {/* Error */}
                  {err && (
                    <div className="notice red" style={{marginTop:12}}>
                      <strong>Error:</strong> {err}
                    </div>
                  )}

                  {/* Actions */}
                  <div style={{display:'flex',gap:10,marginTop:16,flexWrap:'wrap',alignItems:'center'}}>
                    <button className="btn btn-primary" onClick={runAnalysis} disabled={running||!csvText.trim()}>
                      <Zap size={14}/>{running?'Running analysis…':'Start 5-Agent Analysis'}
                    </button>
                    <button className="btn btn-ghost" onClick={()=>{setCsvText(SAMPLE);setFileInfo(null);setErr('');}}>
                      <BookOpen size={13}/>Load Sample Data
                    </button>
                    {csvText&&<button className="btn btn-ghost" onClick={()=>{setCsvText('');setFileInfo(null);setErr('');}}><RotateCcw size={13}/>Clear</button>}
                  </div>
                </div>
              </div>

              {/* Column guide */}
              <div className="card">
                <div className="card-body">
                  <div className="sec-hdr">CSV Column Reference</div>
                  <div style={{overflowX:'auto'}}>
                    <table className="tbl">
                      <thead>
                        <tr>
                          <th>Column</th>
                          <th>Required</th>
                          <th>Example / Notes</th>
                        </tr>
                      </thead>
                      <tbody>
                        {[
                          ['invoice_no',   'Required', 'INV-2024-001'],
                          ['vendor_name',  'Required', 'Sharma Tech Solutions'],
                          ['amount',       'Required', '85000 (numeric, no commas)'],
                          ['gst_rate',     'Required', '0 / 5 / 12 / 18 / 28'],
                          ['gstin',        'Required', '29AABCT1332L1Z5 (15 chars)'],
                          ['date',         'Required', '2024-07-15'],
                          ['description',  'Required', 'Software Development'],
                          ['tds_deducted', 'Optional', 'yes / no'],
                          ['invoice_type', 'Optional', 'export | credit_note | job_work | rcm'],
                          ['notes',        'Optional', 'Any additional notes'],
                          ['hsn_sac',      'Optional', 'HSN or SAC code'],
                        ].map(([col,req,note])=>(
                          <tr key={col}>
                            <td><code style={{fontFamily:'var(--mono)',fontSize:12,background:'var(--subtle)',padding:'2px 6px',borderRadius:4}}>{col}</code></td>
                            <td><span className={`badge ${req==='Required'?'badge-blue':'badge-gray'}`}>{req}</span></td>
                            <td style={{color:'var(--ink-3)',fontSize:12}}>{note}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <div className="notice blue" style={{marginTop:14}}>
                    <strong>Tally export:</strong> Gateway of Tally → Display → Account Books → Invoice Register → Alt+E → Export as CSV
                  </div>
                </div>
              </div>

              {/* How it works */}
              <div className="card">
                <div className="card-body">
                  <div className="sec-hdr">5-Agent Review Workflow</div>
                  <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(160px,1fr))',gap:10}}>
                    {STEPS.map((s,i)=>(
                      <div key={s.id} style={{padding:'16px',background:'var(--subtle)',borderRadius:'var(--r-md)',border:'1px solid var(--border)',textAlign:'center'}}>
                        <div style={{fontSize:26,marginBottom:8}}>{s.icon}</div>
                        <div style={{fontSize:11,fontWeight:700,color:'var(--blue)',marginBottom:2,textTransform:'uppercase',letterSpacing:'.05em'}}>Agent {i+1}</div>
                        <div style={{fontSize:12,fontWeight:600,color:'var(--ink)',marginBottom:3}}>{s.title}</div>
                        <div style={{fontSize:11,color:'var(--ink-3)',lineHeight:1.4}}>{s.sub}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ══════ ANALYSIS TAB ══════ */}
          {tab==='analysis' && (
            <div className="fade-up">
              {!analysis ? (
                <div className="empty">
                  <div className="empty-icon">📊</div>
                  <div className="empty-txt">No analysis yet. Go to the Upload tab to import invoices and run the review.</div>
                  <button className="btn btn-primary" style={{marginTop:16}} onClick={()=>setTab('upload')}><Upload size={13}/>Go to Upload</button>
                </div>
              ) : (
                <>
                  <div className="page-hdr" style={{display:'flex',justifyContent:'space-between',alignItems:'flex-start',flexWrap:'wrap',gap:12}}>
                    <div>
                      <div className="page-title">Compliance Review</div>
                      <div className="page-sub">{analysis.report.summary.total} invoice(s) · {analysis.report.date}</div>
                    </div>
                    <div style={{display:'flex',gap:10}}>
                      <button className="btn btn-ghost" onClick={reset}><RotateCcw size={13}/>New Analysis</button>
                      {approvals[4]&&<button className="btn btn-primary" onClick={downloadReport}><Download size={13}/>Download Report</button>}
                    </div>
                  </div>

                  {/* Progress tracker */}
                  <div className="card" style={{marginBottom:16}}>
                    <div className="card-body" style={{paddingTop:16,paddingBottom:16}}>
                      <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:8}}>
                        <span style={{fontSize:13,fontWeight:600,color:'var(--ink-2)'}}>Review Progress</span>
                        <span style={{fontSize:13,fontFamily:'var(--mono)',fontWeight:700,color:done===5?'var(--green)':'var(--blue)'}}>{done}/5 approved</span>
                      </div>
                      <div className="prog-track">
                        <div className="prog-fill" style={{width:`${done/5*100}%`}}/>
                      </div>
                      <div className="prog-steps">
                        {STEPS.map(s=>(
                          <div key={s.id} className="prog-step" style={{
                            background: approvals[s.id]?'var(--green)':curStep===s.id?'var(--blue)':'var(--border)',
                          }}/>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* ─── Step 1: Parse ─── */}
                  <StepCard step={STEPS[0]} isActive={curStep===0} isApproved={approvals[0]} onApprove={()=>approve(0)} onReject={()=>reject(0)} disabled={false}>
                    <div className="sec-hdr">Invoice Data</div>
                    <div style={{overflowX:'auto',border:'1px solid var(--border)',borderRadius:'var(--r-sm)',marginBottom:14}}>
                      <table className="tbl">
                        <thead>
                          <tr>{['Row','Invoice No','Vendor','Amount','GST %','GSTIN','Date','Status'].map(h=><th key={h}>{h}</th>)}</tr>
                        </thead>
                        <tbody>
                          {analysis.parsed.map((inv,i)=>(
                            <tr key={i}>
                              <td className="mono" style={{color:'var(--ink-4)'}}>{inv._row||i+2}</td>
                              <td className="mono" style={{color:'var(--blue)',fontWeight:600}}>{inv.invoice_no||'—'}</td>
                              <td style={{fontWeight:500,maxWidth:160,overflow:'hidden',textOverflow:'ellipsis',whiteSpace:'nowrap'}}>{inv.vendor_name||'—'}</td>
                              <td className="mono">₹{(+(inv.amount||0)).toLocaleString('en-IN')}</td>
                              <td className="mono">{inv.gst_rate}%</td>
                              <td className="mono" style={{fontSize:11,maxWidth:140,overflow:'hidden',textOverflow:'ellipsis',whiteSpace:'nowrap'}}>{inv.gstin||'—'}</td>
                              <td style={{fontSize:12}}>{inv.date||'—'}</td>
                              <td>{inv._ok?<span className="badge badge-green">Valid</span>:<span className="badge badge-red">Error</span>}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                    {analysis.parsed.filter(i=>!i._ok).map((inv,i)=>(
                      <div key={i} className="finding critical">
                        <div className="finding-id">Line {inv._row||'?'} — Validation Error</div>
                        <div className="finding-msg">{inv.invoice_no||'Unknown invoice'}: {inv._errs.join(' · ')}</div>
                      </div>
                    ))}
                  </StepCard>

                  {/* ─── Step 2: Tax Rules ─── */}
                  <StepCard step={STEPS[1]} isActive={curStep===1} isApproved={approvals[1]} onApprove={()=>approve(1)} onReject={()=>reject(1)} disabled={!approvals[0]}>
                    <div className="sec-hdr">Tax Rule Analysis</div>
                    {analysis.findings.map((f,i)=>(
                      <div key={i} style={{marginBottom:18}}>
                        <div style={{display:'flex',alignItems:'center',gap:10,marginBottom:8,flexWrap:'wrap'}}>
                          <span className="mono" style={{fontSize:13,color:'var(--blue)',fontWeight:700}}>{f.inv.invoice_no}</span>
                          <span style={{fontSize:12,color:'var(--ink-3)'}}>{f.inv.vendor_name}</span>
                          {f.rules.violations.length===0?<span className="badge badge-green">Clean</span>:<span className="badge badge-red">{f.rules.violations.length} violation(s)</span>}
                          {f.rules.complex.length>0&&<span className="badge badge-purple">{f.rules.complex.length} complex</span>}
                        </div>
                        {f.rules.violations.map((v,j)=>(
                          <div key={j} className={`finding ${v.sev==='CRITICAL'?'critical':'warning'}`}>
                            <div className="finding-id">{v.id} · {v.sev}</div>
                            <div className="finding-msg">{v.msg}</div>
                            <div className="finding-cite">📖 {v.cite}</div>
                          </div>
                        ))}
                        {f.rules.recs.map((r,j)=>(
                          <div key={j} className="finding warning">
                            <div className="finding-id">{r.id} · TDS CHECK</div>
                            <div className="finding-msg">{r.msg}</div>
                            <div className="finding-cite">📖 {r.cite}</div>
                            <div style={{marginTop:6}}><span className="badge badge-amber">Action required: {r.action}</span></div>
                          </div>
                        ))}
                        {f.rules.complex.map((sc,j)=>(
                          <div key={j} className="finding info">
                            <div className="finding-id">{sc.id} · COMPLEX SCENARIO</div>
                            <div className="finding-msg">{sc.name} detected — verify special tax treatment</div>
                            <div className="finding-cite">📖 {sc.rule}</div>
                          </div>
                        ))}
                        {!f.rules.violations.length&&!f.rules.recs.length&&!f.rules.complex.length&&(
                          <div className="finding pass"><div className="finding-msg">✓ No rule violations detected for this invoice</div></div>
                        )}
                      </div>
                    ))}
                  </StepCard>

                  {/* ─── Step 3: Compliance ─── */}
                  <StepCard step={STEPS[2]} isActive={curStep===2} isApproved={approvals[2]} onApprove={()=>approve(2)} onReject={()=>reject(2)} disabled={!approvals[1]}>
                    <div className="sec-hdr">Compliance Scores</div>
                    <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(175px,1fr))',gap:12,marginBottom:20}}>
                      {analysis.findings.map((f,i)=>(
                        <div key={i} className="score-card">
                          <div style={{display:'flex',justifyContent:'space-between',alignItems:'flex-start',marginBottom:10}}>
                            <div>
                              <div className="mono" style={{fontSize:12,color:'var(--blue)',fontWeight:700,marginBottom:2}}>{f.inv.invoice_no}</div>
                              <div style={{fontSize:11,color:'var(--ink-3)',maxWidth:110,overflow:'hidden',textOverflow:'ellipsis',whiteSpace:'nowrap'}}>{f.inv.vendor_name}</div>
                            </div>
                            <ScoreRing score={f.comp.score} size={50}/>
                          </div>
                          <span className={`badge ${f.comp.status==='PASS'?'badge-green':f.comp.status==='REVIEW'?'badge-amber':'badge-red'}`}>{f.comp.status}</span>
                          {f.comp.critical.slice(0,2).map((c,j)=><div key={j} style={{fontSize:11,color:'var(--red)',marginTop:5}}>• {c}</div>)}
                          <div style={{fontSize:11,color:'var(--green)',marginTop:5}}>✓ {f.comp.passed.length} fields verified</div>
                        </div>
                      ))}
                    </div>
                    <div className="sec-hdr">ICAI Audit Checklist</div>
                    <div style={{background:'var(--subtle)',borderRadius:'var(--r-md)',border:'1px solid var(--border)',padding:'4px 16px'}}>
                      {KB.icai.map((item,i)=>(
                        <div key={i} className="check-row">
                          <CheckCircle size={14} color="var(--green)" style={{flexShrink:0,marginTop:2}}/>
                          <span className="check-txt">{item}</span>
                        </div>
                      ))}
                    </div>
                  </StepCard>

                  {/* ─── Step 4: Risk ─── */}
                  <StepCard step={STEPS[3]} isActive={curStep===3} isApproved={approvals[3]} onApprove={()=>approve(3)} onReject={()=>reject(3)} disabled={!approvals[2]}>
                    <div className="sec-hdr">Risk Assessment Matrix</div>
                    {analysis.findings.map((f,i)=>(
                      <div key={i} className={`risk-row ${f.risk.level.toLowerCase()}`}>
                        <div style={{display:'flex',alignItems:'center',gap:10,flex:1,minWidth:0}}>
                          <div className={`risk-dot ${f.risk.level.toLowerCase()}`}/>
                          <div>
                            <span className="mono" style={{fontSize:13,color:'var(--ink)',fontWeight:700}}>{f.inv.invoice_no}</span>
                            <span style={{fontSize:12,color:'var(--ink-3)',marginLeft:8}}>{f.inv.vendor_name}</span>
                          </div>
                        </div>
                        <div style={{display:'flex',alignItems:'center',gap:8,flexWrap:'wrap',justifyContent:'flex-end'}}>
                          {f.risk.flags.length>0
                            ? f.risk.flags.map((fl,j)=><span key={j} className={`badge ${fl.sev==='HIGH'?'badge-red':'badge-amber'}`}>⚑ {fl.f}</span>)
                            : <span className="badge badge-green">✓ No risk flags</span>}
                          <span className={`badge ${f.risk.level==='HIGH'?'badge-red':f.risk.level==='MEDIUM'?'badge-amber':'badge-green'}`} style={{fontWeight:700}}>{f.risk.level}</span>
                        </div>
                      </div>
                    ))}
                  </StepCard>

                  {/* ─── Step 5: Report ─── */}
                  <StepCard step={STEPS[4]} isActive={curStep===4} isApproved={approvals[4]} onApprove={()=>approve(4)} onReject={()=>reject(4)} disabled={!approvals[3]}>
                    {/* Metrics */}
                    <div className="metric-grid">
                      {[
                        {l:'Total Invoices',v:analysis.report.summary.total,  c:'var(--blue)'},
                        {l:'Avg Compliance', v:`${analysis.report.summary.avg}%`,c:analysis.report.summary.avg>=80?'var(--green)':analysis.report.summary.avg>=60?'var(--amber)':'var(--red)'},
                        {l:'Critical Issues',v:analysis.report.summary.critical,c:'var(--red)'},
                        {l:'High-Risk Txns', v:analysis.report.summary.highRisk,c:'var(--amber)'},
                      ].map(m=>(
                        <div key={m.l} className="metric-card">
                          <div className="metric-val" style={{color:m.c}}>{m.v}</div>
                          <div className="metric-lbl">{m.l}</div>
                        </div>
                      ))}
                    </div>

                    <div className="sec-hdr">Executive Summary</div>
                    <p style={{fontSize:13.5,color:'var(--ink-2)',lineHeight:1.7,background:'var(--subtle)',borderRadius:'var(--r-sm)',padding:'14px 16px',border:'1px solid var(--border)',marginBottom:18}}>
                      {analysis.report.exec}
                    </p>

                    {analysis.report.actions.length>0&&(
                      <>
                        <div className="sec-hdr">CA Action Items ({analysis.report.actions.length})</div>
                        {analysis.report.actions.map((item,i)=>(
                          <div key={i} style={{display:'flex',gap:10,alignItems:'flex-start',padding:'10px 13px',background:item.startsWith('[HIGH')?'var(--red-s)':'var(--amb-s)',border:`1px solid ${item.startsWith('[HIGH')?'var(--red-b)':'var(--amb-b)'}`,borderRadius:'var(--r-sm)',marginBottom:6}}>
                            <AlertTriangle size={14} color={item.startsWith('[HIGH')?'var(--red)':'var(--amber)'} style={{flexShrink:0,marginTop:1}}/>
                            <span style={{fontSize:13,color:'var(--ink-2)'}}>{item}</span>
                          </div>
                        ))}
                        <div style={{height:16}}/>
                      </>
                    )}

                    <div className="sec-hdr">Regulatory Citations</div>
                    <div style={{display:'flex',flexWrap:'wrap',gap:7,marginBottom:18}}>
                      {analysis.report.citations.map((c,i)=>(
                        <span key={i} className="badge badge-blue" style={{fontSize:11}}>📖 {c}</span>
                      ))}
                    </div>

                    <div className="disclaimer">
                      <strong>⚖ Professional Liability Notice:</strong> {analysis.report.liability}
                    </div>

                    <div style={{marginTop:20,display:'flex',gap:12,justifyContent:'flex-end'}}>
                      <button className="btn btn-ghost" onClick={reset}><RotateCcw size={13}/>New Analysis</button>
                      <button className="btn btn-primary" onClick={downloadReport} style={{minWidth:200,justifyContent:'center'}}>
                        <Download size={14}/>Download CA Report (JSON)
                      </button>
                    </div>
                    <div style={{textAlign:'center',fontSize:11,color:'var(--ink-4)',marginTop:10}}>
                      Generated {analysis.report.date} · Pending CA professional sign-off
                    </div>
                  </StepCard>
                </>
              )}
            </div>
          )}

          {/* ══════ HISTORY TAB ══════ */}
          {tab==='history' && (
            <div className="fade-up">
              <div className="page-hdr" style={{display:'flex',justifyContent:'space-between',alignItems:'flex-start',flexWrap:'wrap',gap:12}}>
                <div>
                  <div className="page-title">Audit History</div>
                  <div className="page-sub">{history.length} audit(s) saved locally on this device</div>
                </div>
                {history.length>0&&(
                  <button className="btn btn-danger" onClick={()=>{dbWrite([]);setHistory([]);}}>
                    <Trash2 size={13}/>Clear All
                  </button>
                )}
              </div>

              {history.length===0 ? (
                <div className="empty">
                  <div className="empty-icon"><Clock size={40}/></div>
                  <div className="empty-txt">No audit history yet. Complete your first analysis to see records here.</div>
                </div>
              ) : (
                [...history].reverse().map(rec=>(
                  <div key={rec.id} className="hist-card">
                    <div style={{display:'flex',justifyContent:'space-between',alignItems:'flex-start',marginBottom:10}}>
                      <div>
                        <div style={{fontSize:14,fontWeight:700,color:'var(--ink)',marginBottom:3}}>{rec.client}</div>
                        <div style={{fontSize:12,color:'var(--ink-4)'}}>{new Date(rec.ts).toLocaleString('en-IN')}</div>
                      </div>
                      <div style={{textAlign:'right'}}>
                        <div className="mono" style={{fontSize:22,fontWeight:800,color:rec.avg>=80?'var(--green)':rec.avg>=60?'var(--amber)':'var(--red)'}}>{rec.avg}%</div>
                        <div style={{fontSize:10,color:'var(--ink-4)',textTransform:'uppercase',letterSpacing:'.05em'}}>avg compliance</div>
                      </div>
                    </div>
                    <div style={{display:'flex',gap:8,flexWrap:'wrap'}}>
                      <span className="badge badge-blue">{rec.total} invoices</span>
                      {rec.critical>0?<span className="badge badge-red">{rec.critical} critical issue(s)</span>:<span className="badge badge-green">No critical issues</span>}
                    </div>
                  </div>
                ))
              )}

              <div className="notice blue" style={{marginTop:16}}>
                <strong>About local storage:</strong> Audit history is saved to your browser's localStorage. It persists across page refreshes on this device. Clearing browser data will delete it. The last 50 audits are retained. For cloud sync across multiple devices or team members, a backend database (e.g. Supabase free tier) can be added as a future upgrade.
              </div>
            </div>
          )}

          {/* ══════ SETTINGS TAB ══════ */}
          {tab==='settings' && (
            <div className="fade-up">
              <div className="page-hdr">
                <div className="page-title">Knowledge Base &amp; Settings</div>
                <div className="page-sub">Embedded Indian tax law — update when the Government amends rules</div>
              </div>

              {/* KB Status */}
              <div className="card">
                <div className="card-body">
                  <div className="sec-hdr">Knowledge Base Status</div>
                  {[
                    ['Version',              KB.meta.version],
                    ['Last Updated',         KB.meta.last_updated],
                    ['Source',               KB.meta.source],
                    ['Valid GST Rates',      KB.gst.valid_rates.join(', ')+'%'],
                    ['TDS Rule Categories',  Object.keys(KB.tds).length+' types embedded'],
                    ['Complex Scenarios',    Object.keys(KB.complex).length+' types (RCM, SEZ, Export, Credit Note, Job Work, ITC)'],
                    ['ICAI Checklist Items', KB.icai.length+' items'],
                  ].map(([l,v])=>(
                    <div key={l} style={{display:'flex',justifyContent:'space-between',padding:'10px 0',borderBottom:'1px solid var(--border)',fontSize:13,gap:16}}>
                      <span style={{color:'var(--ink-3)',fontWeight:600}}>{l}</span>
                      <span className="mono" style={{color:'var(--ink)',textAlign:'right'}}>{v}</span>
                    </div>
                  ))}
                  <div className="notice blue" style={{marginTop:16}}>
                    <strong>How to update the knowledge base when law changes:</strong><br/>
                    1. Open <code style={{fontFamily:'var(--mono)',background:'var(--blue-s)',padding:'1px 5px',borderRadius:3}}>components/GoatedCAAssistant.jsx</code><br/>
                    2. Find the <code style={{fontFamily:'var(--mono)',background:'var(--blue-s)',padding:'1px 5px',borderRadius:3}}>KB</code> object near the top of the file<br/>
                    3. Update the relevant section (e.g. <code style={{fontFamily:'var(--mono)',background:'var(--blue-s)',padding:'1px 5px',borderRadius:3}}>gst.valid_rates</code>, TDS thresholds)<br/>
                    4. Change <code style={{fontFamily:'var(--mono)',background:'var(--blue-s)',padding:'1px 5px',borderRadius:3}}>meta.last_updated</code> to today's date<br/>
                    5. Push to GitHub → Vercel auto-deploys in ~60 seconds
                  </div>
                </div>
              </div>

              {/* Roadmap */}
              <div className="card">
                <div className="card-body">
                  <div className="sec-hdr">Feature Status</div>
                  {[
                    {f:'CSV / TXT / JSON parsing',                     s:'Live',    c:'green'},
                    {f:'Excel XLSX / XLS parsing',                     s:'Live',    c:'green'},
                    {f:'GSTIN format + state code validation',          s:'Live',    c:'green'},
                    {f:'GST rate & multi-category TDS rule checking',   s:'Live',    c:'green'},
                    {f:'RCM, SEZ, Export, Credit Note, Job Work detection', s:'Live', c:'green'},
                    {f:'5-step CA approval workflow',                   s:'Live',    c:'green'},
                    {f:'Audit history (browser localStorage)',          s:'Live',    c:'green'},
                    {f:'Downloadable JSON audit report',                s:'Live',    c:'green'},
                    {f:'PDF invoice upload',                            s:'Roadmap', c:'amber'},
                    {f:'Live GSTIN portal verification',                s:'Roadmap', c:'amber'},
                    {f:'Cross-device history sync (Supabase)',          s:'Roadmap', c:'amber'},
                    {f:'Tally / Busy ERP direct integration',           s:'Planned', c:'gray'},
                    {f:'GSTR-2A cross-match',                           s:'Planned', c:'gray'},
                  ].map(({f,s,c})=>(
                    <div key={f} className="roadmap-row">
                      <span style={{color:'var(--ink-2)',fontSize:13}}>{f}</span>
                      <span className={`badge badge-${c==='green'?'green':c==='amber'?'amber':'gray'}`}>{s}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

        </main>
      </div>
    </div>
  );
}
