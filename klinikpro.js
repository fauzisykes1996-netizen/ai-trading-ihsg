/* klinikpro v6 - MINIMAL: input kode + auto cache + analisis */
(function(){
if(!window.P)return;
var CACHE={
'BBCA':{pe:24,pbv:4.5,roe:20,de:800,cr:1.1},
'BBRI':{pe:13,pbv:2.2,roe:17,de:700,cr:1.0},
'BMRI':{pe:11,pbv:2,roe:18,de:900,cr:1.0},
'BBNI':{pe:9,pbv:1.2,roe:13,de:800,cr:1.0},
'TLKM':{pe:18,pbv:3,roe:16,de:80,cr:0.8},
'ASII':{pe:10,pbv:1.8,roe:18,de:60,cr:1.5},
'UNVR':{pe:35,pbv:15,roe:45,de:100,cr:0.9},
'ICBP':{pe:20,pbv:5,roe:25,de:50,cr:1.2},
'INDF':{pe:15,pbv:2.5,roe:16,de:80,cr:1.1},
'KLBF':{pe:25,pbv:8,roe:30,de:30,cr:1.8},
'ADRO':{pe:8,pbv:1.5,roe:20,de:40,cr:2.0},
'PTBA':{pe:6,pbv:1.2,roe:25,de:20,cr:2.5},
'ANTM':{pe:15,pbv:2,roe:15,de:40,cr:1.5},
'MDKA':{pe:20,pbv:2.5,roe:12,de:50,cr:1.3},
'CPIN':{pe:20,pbv:3,roe:15,de:60,cr:1.2},
'NCKL':{pe:25,pbv:3,roe:12,de:50,cr:1.4},
'DEWA':{pe:2.4,pbv:1.3,roe:70,de:76,cr:0.7}
};
var BANK=['BBCA','BBRI','BMRI','BBNI','BRIS','BBTN'];
function mount(){
var tab=document.getElementById('tab-klinik');
if(!tab||document.getElementById('kpCard'))return;
tab.querySelectorAll('.card').forEach(function(c){
var t=(c.innerText||'').toUpperCase();
if(t.indexOf('KLINIK')>=0||t.indexOf('GRAHAM')>=0||t.indexOf('HARGA WAJAR')>=0)c.style.display='none';
});
var card=document.createElement('div');
card.className='card';card.id='kpCard';
card.innerHTML=
'<div class="card-title"><span>🏥 Klinik Pro</span><span class="agent-pill master">Auto + Manual</span></div>'+
'<div style="display:flex;gap:8px;align-items:center;margin-bottom:14px;">'+
'<input id="kpCode" class="fv-input" style="flex:1;margin-top:0;" placeholder="Kode: BBCA">'+
'<button class="btn-copy" style="margin-top:0;" id="kpAutoBtn">🔄 Auto</button>'+
'<button class="btn-copy" style="margin-top:0;" id="kpAnalyzeBtn">🏥 Analisis</button>'+
'</div>'+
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
document.getElementById('kpAutoBtn').onclick=function(){
var code=document.getElementById('kpCode').value.trim().toUpperCase();
if(!code)return;
var d=CACHE[code];
if(!d){document.getElementById('kpWarn').innerText='⚠️ '+code+' tidak ada di cache. Isi manual.';return;}
document.getElementById('kp_roe').value=d.roe;
document.getElementById('kp_pbv').value=d.pbv;
document.getElementById('kp_per').value=d.pe;
document.getElementById('kp_der').value=d.de;
document.getElementById('kp_cr').value=d.cr;
if(BANK.indexOf(code)>=0){sec='bank';document.getElementById('kpBankBtn').style.background='var(--green)';document.getElementById('kpNonBankBtn').style.background='var(--card-bg)';}
else{sec='nonbank';document.getElementById('kpNonBankBtn').style.background='var(--green)';document.getElementById('kpBankBtn').style.background='var(--card-bg)';}
document.getElementById('kpWarn').innerText='✅ '+code+' terisi dari cache. Koreksi jika perlu.';
};
document.getElementById('kpAnalyzeBtn').onclick=function(){
var roe=parseFloat(document.getElementById('kp_roe').value)||0;
var pbv=parseFloat(document.getElementById('kp_pbv').value)||99;
var per=parseFloat(document.getElementById('kp_per').value)||99;
var der=parseFloat(document.getElementById('kp_der').value)||999;
var cr=parseFloat(document.getElementById('kp_cr').value)||0;
var warn=[];
if(sec==='bank'&&der<100&&der>0)warn.push('⚠️ DER Bank biasanya >500%');
if(sec==='nonbank'&&der>500)warn.push('⚠️ DER >500% tinggi');
if(roe>100)warn.push('⚠️ ROE >100% cek satuan');
if(roe<0)warn.push('⚠️ ROE negatif = rugi');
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
var w=Math.min(100,(b.v.replace(/[^0-9.]/g,'')/(b.l==='ROE'?30:b.l==='PBV'?5:b.l==='PER'?30:b.l==='DER'?1000:2))*100);
html+='<div style="padding:8px;border:1px solid var(--card-border);border-radius:8px;margin-bottom:6px;">'+
'<div style="display:flex;justify-content:space-between;font-size:0.72rem;margin-bottom:4px;"><span>'+b.l+'</span><span style="font-family:var(--mono);">'+b.v+'</span></div>'+
'<div style="font-size:0.66rem;color:'+b.g.c+';margin-bottom:4px;">'+b.g.t+'</div>'+
'<div style="height:6px;background:var(--card-bg);border-radius:3px;overflow:hidden;"><div style="height:100%;width:'+w+'%;background:'+b.g.c+';"></div></div>'+
'</div>';
}
document.getElementById('kpBars').innerHTML=html;
document.getElementById('kpResult').style.display='block';
};
}
setTimeout(mount,1500);
setTimeout(mount,4000);
})();
/* END klinikpro v6 */
