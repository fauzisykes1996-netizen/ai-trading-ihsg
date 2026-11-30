/* klinikpro v1 - Panel baru di atas klinik lama: auto-fetch 3 lapis + valuasi multi-metode + validasi inline */
(function(){
if(!window.P)return;

var CACHE={
'BBCA':{pe:24,pbv:4.5,roe:20,de:800,cr:1.1,eps:250,bvps:1200,div:150,g:10},
'BBRI':{pe:13,pbv:2.2,roe:17,de:700,cr:1.0,eps:240,bvps:1400,div:120,g:12},
'BMRI':{pe:11,pbv:2,roe:18,de:900,cr:1.0,eps:360,bvps:1800,div:180,g:15},
'BBNI':{pe:9,pbv:1.2,roe:13,de:800,cr:1.0,eps:400,bvps:2800,div:140,g:8},
'BRIS':{pe:25,pbv:3,roe:12,de:900,cr:1.0,eps:45,bvps:150,div:8,g:25},
'BBTN':{pe:8,pbv:0.8,roe:10,de:1000,cr:1.0,eps:250,bvps:2000,div:60,g:15},
'TLKM':{pe:18,pbv:3,roe:16,de:80,cr:0.8,eps:200,bvps:1200,div:150,g:5},
'ASII':{pe:10,pbv:1.8,roe:18,de:60,cr:1.5,eps:500,bvps:2800,div:200,g:5},
'UNVR':{pe:35,pbv:15,roe:45,de:100,cr:0.9,eps:100,bvps:220,div:350,g:3},
'ICBP':{pe:20,pbv:5,roe:25,de:50,cr:1.2,eps:350,bvps:1400,div:175,g:10},
'INDF':{pe:15,pbv:2.5,roe:16,de:80,cr:1.1,eps:450,bvps:1800,div:90,g:12},
'KLBF':{pe:25,pbv:8,roe:30,de:30,cr:1.8,eps:120,bvps:400,div:60,g:15},
'ADRO':{pe:8,pbv:1.5,roe:20,de:40,cr:2.0,eps:350,bvps:1800,div:280,g:-5},
'PTBA':{pe:6,pbv:1.2,roe:25,de:20,cr:2.5,eps:580,bvps:2400,div:580,g:-10},
'ANTM':{pe:15,pbv:2,roe:15,de:40,cr:1.5,eps:100,bvps:500,div:10,g:20},
'MDKA':{pe:20,pbv:2.5,roe:12,de:50,cr:1.3,eps:35,bvps:140,div:2,g:15},
'CPIN':{pe:20,pbv:3,roe:15,de:60,cr:1.2,eps:115,bvps:770,div:11,g:20},
'NCKL':{pe:25,pbv:3,roe:12,de:50,cr:1.4,eps:28,bvps:240,div:4,g:30},
'DEWA':{pe:2.4,pbv:1.3,roe:70,de:76,cr:0.7,eps:1200,bvps:920,div:0,g:5},
'MAPI':{pe:25,pbv:4,roe:15,de:100,cr:1.5,eps:80,bvps:500,div:10,g:15},
'AMRT':{pe:35,pbv:10,roe:30,de:200,cr:1.2,eps:80,bvps:280,div:20,g:20},
'PGAS':{pe:8,pbv:1,roe:12,de:150,cr:1.0,eps:200,bvps:1600,div:60,g:5},
'SMGR':{pe:15,pbv:2.5,roe:18,de:30,cr:1.5,eps:350,bvps:2100,div:120,g:5},
'INTP':{pe:12,pbv:2,roe:20,de:40,cr:1.8,eps:500,bvps:3000,div:180,g:3},
'UNTR':{pe:10,pbv:2,roe:20,de:50,cr:1.5,eps:600,bvps:3000,div:300,g:10},
'AALI':{pe:15,pbv:2,roe:12,de:60,cr:1.3,eps:200,bvps:1500,div:120,g:5},
'JPFA':{pe:12,pbv:2,roe:18,de:80,cr:1.2,eps:150,bvps:900,div:40,g:15},
'GOTO':{pe:null,pbv:2,roe:-20,de:50,cr:1.0,eps:-10,bvps:50,div:0,g:30},
'BUKA':{pe:null,pbv:3,roe:-30,de:30,cr:1.0,eps:-20,bvps:60,div:0,g:40},
'AMMN':{pe:20,pbv:3,roe:10,de:40,cr:1.5,eps:100,bvps:650,div:0,g:50},
'MBMA':{pe:15,pbv:2,roe:15,de:60,cr:1.3,eps:50,bvps:380,div:10,g:10},
'HRUM':{pe:10,pbv:1.5,roe:18,de:40,cr:1.5,eps:120,bvps:800,div:50,g:5},
'AKRA':{pe:12,pbv:1.8,roe:15,de:50,cr:1.3,eps:150,bvps:1000,div:60,g:8},
'ESSA':{pe:15,pbv:2,roe:12,de:80,cr:1.2,eps:80,bvps:600,div:20,g:5},
'MEDC':{pe:10,pbv:1.5,roe:15,de:100,cr:1.0,eps:100,bvps:700,div:30,g:8},
'ISAT':{pe:12,pbv:1.5,roe:18,de:250,cr:1.0,eps:150,bvps:1200,div:50,g:8},
'EXCL':{pe:10,pbv:1.2,roe:15,de:300,cr:1.0,eps:120,bvps:1000,div:40,g:5},
'TOWR':{pe:15,pbv:2,roe:15,de:200,cr:1.0,eps:80,bvps:600,div:30,g:10},
'TBIG':{pe:12,pbv:1.5,roe:12,de:250,cr:1.0,eps:100,bvps:800,div:40,g:8},
'JSMR':{pe:20,pbv:3,roe:15,de:150,cr:1.0,eps:120,bvps:800,div:50,g:10},
'WIKA':{pe:10,pbv:1,roe:10,de:200,cr:1.0,eps:80,bvps:800,div:30,g:5},
'CTRA':{pe:10,pbv:1,roe:10,de:100,cr:1.5,eps:60,bvps:600,div:25,g:5},
'SMRA':{pe:12,pbv:1.2,roe:10,de:150,cr:1.3,eps:50,bvps:500,div:20,g:8},
'PWON':{pe:15,pbv:0.8,roe:5,de:200,cr:1.0,eps:30,bvps:380,div:15,g:5},
'ERAA':{pe:10,pbv:1,roe:10,de:80,cr:1.2,eps:80,bvps:800,div:30,g:5},
'MYOR':{pe:25,pbv:6,roe:25,de:30,cr:1.5,eps:80,bvps:330,div:30,g:12},
'SIDO':{pe:20,pbv:4,roe:20,de:20,cr:2.0,eps:60,bvps:300,div:30,g:10},
'ULTJ':{pe:15,pbv:2,roe:15,de:40,cr:1.3,eps:100,bvps:750,div:50,g:8},
'EMTK':{pe:15,pbv:1,roe:8,de:100,cr:1.0,eps:50,bvps:750,div:10,g:5},
'SCMA':{pe:20,pbv:2,roe:10,de:80,cr:1.2,eps:60,bvps:600,div:15,g:15},
'MNCN':{pe:10,pbv:0.8,roe:8,de:150,cr:1.0,eps:40,bvps:500,div:10,g:5},
'SSIA':{pe:15,pbv:1.5,roe:10,de:200,cr:1.2,eps:50,bvps:750,div:20,g:5},
'RAJA':{pe:15,pbv:2,roe:12,de:80,cr:1.3,eps:80,bvps:600,div:30,g:10},
'DSNG':{pe:20,pbv:3,roe:15,de:60,cr:1.5,eps:40,bvps:270,div:15,g:15},
'TAPG':{pe:15,pbv:2,roe:12,de:70,cr:1.2,eps:60,bvps:450,div:25,g:8},
'LSIP':{pe:10,pbv:1,roe:10,de:30,cr:1.5,eps:50,bvps:500,div:30,g:5},
'MIKA':{pe:30,pbv:8,roe:25,de:100,cr:1.2,eps:80,bvps:300,div:10,g:20},
'HEAL':{pe:25,pbv:5,roe:20,de:80,cr:1.3,eps:60,bvps:300,div:10,g:15}
};
var BANK=['BBCA','BBRI','BMRI','BBNI','BRIS','BBTN','BNGA','BNII','BACA'];
function isBank(c){return BANK.indexOf(c.toUpperCase())>=0;}
function fmt(n){if(n==null||!isFinite(n))return '-';return Math.round(n).toLocaleString('id-ID');}
function f2(n){if(n==null||!isFinite(n))return '-';return n.toFixed(2);}

async function fetchYahoo(code){
if(!GAS_PROXY)return null;
var u='https://query1.finance.yahoo.com/v10/finance/quoteSummary/'+code+'.JK?modules=summaryDetail,defaultKeyStatistics,financialData';
var r=await fetch(GAS_PROXY+'?url='+encodeURIComponent(u));
if(!r.ok)throw new Error('http '+r.status);
var wrap=JSON.parse(await r.text());
var j=JSON.parse(wrap.body||'null');
var res=j&&j.quoteSummary&&j.quoteSummary.result&&j.quoteSummary.result[0];
if(!res)throw new Error('no data');
var sd=res.summaryDetail||{},ks=res.defaultKeyStatistics||{},fd=res.financialData||{};
function num(o){return o&&o.raw!=null?o.raw:null;}
var pe=num(sd.trailingPE),pbv=num(ks.priceToBook)||num(sd.priceToBook);
var roe=num(fd.returnOnEquity)!=null?num(fd.returnOnEquity)*100:null;
var de=num(ks.debtToEquity)||num(fd.debtToEquity);
var eps=num(ks.trailingEps),bvps=num(ks.bookValue);
var div=num(sd.dividendRate);
var g=num(fd.revenueGrowth)!=null?num(fd.revenueGrowth)*100:10;
var price=num(sd.regularMarketPrice)||num(sd.previousClose);
return{pe:pe,pbv:pbv,roe:roe,de:de,cr:null,eps:eps,bvps:bvps,div:div,g:g,price:price,src:'live'};
}

async function fetchQuote(code){
if(!GAS_PROXY)return null;
var u='https://query1.finance.yahoo.com/v6/finance/quote?symbols='+code+'.JK';
var r=await fetch(GAS_PROXY+'?url='+encodeURIComponent(u));
if(!r.ok)throw new Error('http '+r.status);
var wrap=JSON.parse(await r.text());
var j=JSON.parse(wrap.body||'null');
var q=j&&j.quoteResponse&&j.quoteResponse.result&&j.quoteResponse.result[0];
if(!q)throw new Error('no data');
function n(v){return v!=null&&isFinite(v)?v:null;}
return{pe:n(q.trailingPE),pbv:n(q.priceToBook),roe:n(q.returnOnEquity)!=null?n(q.returnOnEquity)*100:null,de:n(q.debtToEquity),cr:null,eps:n(q.epsTrailing)||n(q.earningsPerShare),bvps:null,div:n(q.dividendRate),g:null,price:n(q.regularMarketPrice)||n(q.previousClose),src:'quote'};
}

async function getData(code){
var c=code.toUpperCase();
try{
var d=await fetchYahoo(c);
if(d&&(d.pe!=null||d.roe!=null))return d;
}catch(e){}
try{
var d2=await fetchQuote(c);
if(d2&&d2.pe!=null)return d2;
}catch(e){}
if(CACHE[c])return CACHE[c];
return null;
}

function mount(){
var tab=document.getElementById('tab-klinik');
if(!tab||document.getElementById('kpCard'))return;
var card=document.createElement('div');
card.className='card';card.id='kpCard';
card.innerHTML=
'<div class="card-title"><span>🏥 Klinik Pro</span><span class="agent-pill master">Auto-Fetch + Manual</span></div>'+
'<div style="display:flex;gap:8px;align-items:center;margin-bottom:14px;">'+
'<input id="kpCode" class="fv-input" style="flex:1;margin-top:0;" placeholder="Kode saham: BBCA">'+
'<button class="btn-copy" style="margin-top:0;" id="kpFetchBtn">🔄 Auto</button>'+
'<button class="btn-copy" style="margin-top:0;" id="kpAnalyzeBtn">🏥 Analisis</button>'+
'</div>'+
'<div id="kpSrc" style="font-size:0.7rem;color:var(--text-muted);margin-bottom:10px;"></div>'+
'<div style="display:flex;gap:8px;margin-bottom:14px;">'+
'<button class="btn-mini" id="kpBankBtn">🏦 Bank</button>'+
'<button class="btn-mini" id="kpNonBankBtn">🏭 Non-Bank</button>'+
'</div>'+
'<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:12px;">'+
'<div><label style="font-size:0.72rem;color:var(--text-muted);">ROE %</label><input id="kp_roe" type="number" step="any" class="fv-input" style="margin-top:4px;"></div>'+
'<div><label style="font-size:0.72rem;color:var(--text-muted);">PBV</label><input id="kp_pbv" type="number" step="any" class="fv-input" style="margin-top:4px;"></div>'+
'<div><label style="font-size:0.72rem;color:var(--text-muted);">PER</label><input id="kp_per" type="number" step="any" class="fv-input" style="margin-top:4px;"></div>'+
'<div><label style="font-size:0.72rem;color:var(--text-muted);">DER %</label><input id="kp_der" type="number" step="any" class="fv-input" style="margin-top:4px;"></div>'+
'<div><label style="font-size:0.72rem;color:var(--text-muted);">Current Ratio</label><input id="kp_cr" type="number" step="any" class="fv-input" style="margin-top:4px;"></div>'+
'</div>'+
'<div id="kpWarn" style="font-size:0.72rem;color:var(--yellow);margin-bottom:10px;min-height:18px;"></div>'+
'<div id="kpResult" style="display:none;">'+
'<div style="text-align:center;padding:18px;border:2px solid var(--card-border);border-radius:16px;margin-bottom:12px;">'+
'<div id="kpGrade" style="font-size:3.5rem;font-weight:900;">-</div>'+
'<div id="kpVerdict" style="font-size:1rem;font-weight:700;color:var(--text-muted);">-</div>'+
'</div>'+
'<div id="kpBars"></div>'+
'</div>';
tab.insertBefore(card,tab.firstChild);

var fvCard=document.createElement('div');
fvCard.className='card';fvCard.id='fvCard';
fvCard.innerHTML=
'<div class="card-title"><span>💰 Harga Wajar Pro</span><span class="agent-pill master">Multi-Metode</span></div>'+
'<div style="display:flex;gap:8px;align-items:center;margin-bottom:14px;">'+
'<input id="fvCode" class="fv-input" style="flex:1;margin-top:0;" placeholder="Kode saham: BBCA">'+
'<button class="btn-copy" style="margin-top:0;" id="fvFetchBtn">🔄 Auto</button>'+
'<button class="btn-copy" style="margin-top:0;" id="fvCalcBtn">🧮 Hitung</button>'+
'</div>'+
'<div id="fvSrc" style="font-size:0.7rem;color:var(--text-muted);margin-bottom:10px;"></div>'+
'<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:12px;">'+
'<div><label style="font-size:0.72rem;color:var(--text-muted);">Harga Sekarang</label><input id="fv_price" type="number" step="any" class="fv-input" style="margin-top:4px;"></div>'+
'<div><label style="font-size:0.72rem;color:var(--text-muted);">EPS TTM</label><input id="fv_eps" type="number" step="any" class="fv-input" style="margin-top:4px;"></div>'+
'<div><label style="font-size:0.72rem;color:var(--text-muted);">BVPS</label><input id="fv_bvps" type="number" step="any" class="fv-input" style="margin-top:4px;"></div>'+
'<div><label style="font-size:0.72rem;color:var(--text-muted);">Dividen/Saham</label><input id="fv_div" type="number" step="any" class="fv-input" style="margin-top:4px;"></div>'+
'<div><label style="font-size:0.72rem;color:var(--text-muted);">Growth % (10=10%)</label><input id="fv_g" type="number" step="any" class="fv-input" style="margin-top:4px;"></div>'+
'<div><label style="font-size:0.72rem;color:var(--text-muted);">PER 5th Rata-rata</label><input id="fv_pe5" type="number" step="any" class="fv-input" style="margin-top:4px;"></div>'+
'</div>'+
'<div id="fvResult" style="display:none;">'+
'<div style="font-size:0.74rem;font-weight:800;color:#fff;margin-bottom:8px;">📐 Hasil Valuasi</div>'+
'<div id="fvMethods" style="display:grid;gap:8px;margin-bottom:12px;"></div>'+
'<div style="text-align:center;padding:16px;border:2px solid var(--green);border-radius:16px;background:rgba(34,197,94,.05);">'+
'<div style="font-size:0.7rem;color:var(--text-muted);">HARGA WAJAR KOMPOSIT</div>'+
'<div id="fvComposite" style="font-size:2rem;font-weight:900;color:var(--green);">-</div>'+
'<div id="fvMOS" style="font-size:0.9rem;font-weight:700;color:var(--yellow);">Margin of Safety: -</div>'+
'</div>'+
'</div>';
card.after(fvCard);

var sec='nonbank';
document.getElementById('kpBankBtn').onclick=function(){
sec='bank';
document.getElementById('kpBankBtn').style.background='var(--green)';
document.getElementById('kpNonBankBtn').style.background='var(--card-bg)';
};
document.getElementById('kpNonBankBtn').onclick=function(){
sec='nonbank';
document.getElementById('kpNonBankBtn').style.background='var(--green)';
document.getElementById('kpBankBtn').style.background='var(--card-bg)';
};
document.getElementById('kpNonBankBtn').style.background='var(--green)';

document.getElementById('kpFetchBtn').onclick=async function(){
var btn=this;var code=document.getElementById('kpCode').value.trim().toUpperCase();
if(!code){toast('Isi kode saham dulu.');return;}
btn.disabled=true;btn.innerText='Loading...';
document.getElementById('kpWarn').innerText='';
try{
var d=await getData(code);
if(!d){document.getElementById('kpWarn').innerText='❌ '+code+' tidak ditemukan. Isi manual.';return;}
document.getElementById('kp_roe').value=d.roe!=null?d.roe:'';
document.getElementById('kp_pbv').value=d.pbv!=null?d.pbv:'';
document.getElementById('kp_per').value=d.pe!=null?d.pe:'';
document.getElementById('kp_der').value=d.de!=null?d.de:'';
document.getElementById('kp_cr').value=d.cr!=null?d.cr:'';
var srcLabel=d.src==='live'?'📡 Live Yahoo':d.src==='quote'?'🔄 Yahoo Quote':'📚 Cache';
document.getElementById('kpSrc').innerText='Sumber: '+srcLabel+' • Koreksi manual jika perlu';
if(isBank(code)){sec='bank';document.getElementById('kpBankBtn').style.background='var(--green)';document.getElementById('kpNonBankBtn').style.background='var(--card-bg)';}
else{sec='nonbank';document.getElementById('kpNonBankBtn').style.background='var(--green)';document.getElementById('kpBankBtn').style.background='var(--card-bg)';}
toast('✅ '+code+' terisi ('+srcLabel+')');
}catch(e){
document.getElementById('kpWarn').innerText='❌ Gagal: '+e.message;
}finally{
btn.disabled=false;btn.innerText='🔄 Auto';
}
};

document.getElementById('kpAnalyzeBtn').onclick=function(){
var roe=parseFloat(document.getElementById('kp_roe').value)||0;
var pbv=parseFloat(document.getElementById('kp_pbv').value)||99;
var per=parseFloat(document.getElementById('kp_per').value)||99;
var der=parseFloat(document.getElementById('kp_der').value)||999;
var cr=parseFloat(document.getElementById('kp_cr').value)||0;
var warn=[];
if(sec==='bank'&&der<100&&der>0)warn.push('⚠️ DER Bank biasanya >500%, cek input');
if(sec==='nonbank'&&der>500)warn.push('⚠️ DER >500% sangat tinggi');
if(roe>100)warn.push('⚠️ ROE >100% cek satuan');
if(roe<0)warn.push('⚠️ ROE negatif = perusahaan rugi');
document.getElementById('kpWarn').innerText=warn.join(' | ');
function g(v,good,ok){
if(v===0)return{p:0,c:'gray',t:'Kurang'};
if(v>good)return{p:1,c:'green',t:'Sangat Baik'};
if(v>ok)return{p:0.7,c:'yellow',t:'Cukup'};
return{p:0.3,c:'red',t:'Kurang'};
}
var bars=[];
var gROE=g(roe,15,10);bars.push({l:'ROE',v:roe+'%',g:gROE});
var gPBV=pbv<1.5?{p:1,c:'green',t:'Murah'}:pbv<2.5?{p:0.7,c:'yellow',t:'Cukup'}:{p:0.3,c:'red',t:'Mahal'};bars.push({l:'PBV',v:pbv,g:gPBV});
var gPER=per<15?{p:1,c:'green',t:'Murah'}:per<20?{p:0.7,c:'yellow',t:'Cukup'}:{p:0.3,c:'red',t:'Mahal'};bars.push({l:'PER',v:per,g:gPER});
var gDER=sec==='bank'?(der<800?{p:1,c:'green',t:'Baik'}:{p:0.5,c:'yellow',t:'Cukup'}):(der<100?{p:1,c:'green',t:'Baik'}:der<200?{p:0.7,c:'yellow',t:'Cukup'}:{p:0.3,c:'red',t:'Tinggi'});bars.push({l:'DER',v:der+'%',g:gDER});
var max=5;
if(sec==='nonbank'){var gCR=cr>1?{p:1,c:'green',t:'Baik'}:cr>0.5?{p:0.5,c:'yellow',t:'Cukup'}:{p:0,c:'red',t:'Kurang'};bars.push({l:'CR',v:cr,g:gCR});}else{max=4;}
var score=0;for(var i=0;i<bars.length;i++)score+=bars[i].g.p;
var pct=score/max;
var grade=pct>=0.8?'A':pct>=0.6?'B':pct>=0.4?'C':'D';
var color=pct>=0.8?'green':pct>=0.6?'yellow':pct>=0.4?'orange':'red';
var verdict=pct>=0.8?'SEHAT':pct>=0.6?'CUKUP SEHAT':pct>=0.4?'PERLU PERHATIAN':'KRITIS';
document.getElementById('kpGrade').innerText=grade;
document.getElementById('kpGrade').style.color='var(--'+color+')';
document.getElementById('kpVerdict').innerText=verdict;
var html='';
for(var i=0;i<bars.length;i++){
var b=bars[i];
var num=parseFloat(String(b.v).replace(/[^0-9.\-]/g,''))||0;
var maxv=b.l==='ROE'?30:b.l==='PBV'?5:b.l==='PER'?30:b.l==='DER'?1000:2;
var w=Math.max(0,Math.min(100,(num/maxv)*100));
html+='<div style="padding:8px;border:1px solid var(--card-border);border-radius:8px;margin-bottom:6px;">'+
'<div style="display:flex;justify-content:space-between;font-size:0.72rem;margin-bottom:4px;"><span>'+b.l+'</span><span style="font-family:var(--mono);">'+b.v+'</span></div>'+
'<div style="font-size:0.66rem;color:'+b.g.c+';margin-bottom:4px;">'+b.g.t+'</div>'+
'<div style="height:6px;background:var(--card-bg);border-radius:3px;overflow:hidden;"><div style="height:100%;width:'+w+'%;background:'+b.g.c+';"></div></div>'+
'</div>';
}
document.getElementById('kpBars').innerHTML=html;
document.getElementById('kpResult').style.display='block';
};

document.getElementById('fvFetchBtn').onclick=async function(){
var btn=this;var code=document.getElementById('fvCode').value.trim().toUpperCase();
if(!code){toast('Isi kode saham dulu.');return;}
btn.disabled=true;btn.innerText='Loading...';
try{
var d=await getData(code);
if(!d){toast('❌ '+code+' tidak ditemukan.');return;}
if(d.price!=null)document.getElementById('fv_price').value=Math.round(d.price);
if(d.eps!=null)document.getElementById('fv_eps').value=d.eps;
if(d.bvps!=null)document.getElementById('fv_bvps').value=d.bvps;
if(d.div!=null)document.getElementById('fv_div').value=d.div;
if(d.g!=null)document.getElementById('fv_g').value=d.g;
var srcLabel=d.src==='live'?'📡 Live Yahoo':d.src==='quote'?'🔄 Yahoo Quote':'📚 Cache';
document.getElementById('fvSrc').innerText='Sumber: '+srcLabel+' • Koreksi manual jika perlu';
toast('✅ '+code+' valuasi terisi');
}catch(e){toast('❌ Gagal: '+e.message);}
finally{btn.disabled=false;btn.innerText='🔄 Auto';}
};

document.getElementById('fvCalcBtn').onclick=function(){
var price=parseFloat(document.getElementById('fv_price').value)||0;
var eps=parseFloat(document.getElementById('fv_eps').value)||0;
var bvps=parseFloat(document.getElementById('fv_bvps').value)||0;
var div=parseFloat(document.getElementById('fv_div').value)||0;
var g=parseFloat(document.getElementById('fv_g').value)||0;
var pe5=parseFloat(document.getElementById('fv_pe5').value)||0;
if(!price||!eps){toast('Isi Harga dan EPS dulu.');return;}
var methods=[];
if(eps>0&&bvps>0){
var gr=Math.sqrt(22.5*eps*bvps);
methods.push({name:'📐 Graham Number',val:gr,note:'√(22.5 × EPS × BVPS)'});
}
if(pe5>0&&eps>0){
var peFair=pe5*eps;
methods.push({name:'📊 PER Historis',val:peFair,note:'PER 5th rata × EPS'});
}
if(g>0&&eps>0){
var pegFair=g*eps;
methods.push({name:'📈 PEG Ratio',val:pegFair,note:'Growth% × EPS'});
}
if(div>0&&g>0&&g<10){
var r=0.10;var ddm=div/(r-(g/100));
if(ddm>0&&ddm<price*10)methods.push({name:'💰 DDM',val:ddm,note:'Div / (10% - g)'});
}
if(!methods.length){toast('Data kurang untuk valuasi.');return;}
var sum=0;for(var i=0;i<methods.length;i++)sum+=methods[i].val;
var comp=sum/methods.length;
var mos=comp>0?((comp-price)/comp*100):0;
var mHtml='';
for(var i=0;i<methods.length;i++){
var m=methods[i];
var diff=((m.val-price)/price*100);
var col=diff>20?'green':diff>-20?'yellow':'red';
mHtml+='<div style="padding:10px;border:1px solid var(--card-border);border-radius:10px;display:flex;justify-content:space-between;align-items:center;">'+
'<div><div style="font-size:0.72rem;font-weight:700;color:#fff;">'+m.name+'</div><div style="font-size:0.64rem;color:var(--text-muted);">'+m.note+'</div></div>'+
'<div style="text-align:right;"><div style="font-size:1.1rem;font-weight:900;font-family:var(--mono);color:#fff;">'+fmt(m.val)+'</div><div style="font-size:0.66rem;color:var(--'+col+');">'+(diff>=0?'+':'')+diff.toFixed(1)+'% vs harga</div></div>'+
'</div>';
}
document.getElementById('fvMethods').innerHTML=mHtml;
document.getElementById('fvComposite').innerText=fmt(comp);
var mosEl=document.getElementById('fvMOS');
mosEl.innerText='Margin of Safety: '+(mos>=0?'+':'')+mos.toFixed(1)+'%';
mosEl.style.color=mos>30?'var(--green)':mos>10?'var(--yellow)':'var(--red)';
document.getElementById('fvResult').style.display='block';
};
}

setTimeout(mount,1500);
setTimeout(mount,4000);
})();
/* END klinikpro v1 */
