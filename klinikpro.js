/* klinikpro v3 - Force replace kartu HTML lama dengan CSS hide + append card baru */
(function(){
if(!window.P)return;
var FUND_CACHE={
'BBCA':{pe:24,pbv:4.5,roe:20,de:800,cr:1.1,eps:250,bvps:1200,div:150,g:10},
'BBRI':{pe:13,pbv:2.2,roe:17,de:700,cr:1.0,eps:240,bvps:1400,div:120,g:12},
'BMRI':{pe:11,pbv:2,roe:18,de:900,cr:1.0,eps:360,bvps:1800,div:180,g:15},
'BBNI':{pe:9,pbv:1.2,roe:13,de:800,cr:1.0,eps:400,bvps:2800,div:140,g:8},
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
'DEWA':{pe:2.4,pbv:1.3,roe:70,de:76,cr:0.7,eps:1200,bvps:920,div:0,g:5}
};
var BANK_CODES=['BBCA','BBRI','BMRI','BBNI','BRIS','BBTN','BNGA','BNII','BACA'];
function isBank(code){return BANK_CODES.indexOf(code.toUpperCase())>=0;}
function fmt(n){if(n==null||!isFinite(n))return '-';return Math.round(n).toLocaleString('id-ID');}
async function fetchData(code){
var c=code.toUpperCase();
try{
if(GAS_PROXY){
var u='https://query1.finance.yahoo.com/v10/finance/quoteSummary/'+c+'.JK?modules=summaryDetail,defaultKeyStatistics,financialData';
var r=await fetch(GAS_PROXY+'?url='+encodeURIComponent(u));
if(r.ok){
var wrap=JSON.parse(await r.text());
var j=JSON.parse(wrap.body||'null');
var res=j&&j.quoteSummary&&j.quoteSummary.result&&j.quoteSummary.result[0];
if(res){
var sd=res.summaryDetail||{},ks=res.defaultKeyStatistics||{},fd=res.financialData||{};
function num(o){return o&&o.raw!=null?o.raw:null;}
var pe=num(sd.trailingPE),pbv=num(ks.priceToBook)||num(sd.priceToBook);
var roe=num(fd.returnOnEquity)!=null?num(fd.returnOnEquity)*100:null;
var de=num(ks.debtToEquity)||num(fd.debtToEquity);
var eps=num(ks.trailingEps),bvps=num(ks.bookValue);
var div=num(sd.dividendYield)!=null?num(sd.dividendYield)*100:null;
var g=10;
if(eps&&pe){var peg=num(ks.trailingPegRatio);if(peg&&pe>0)g=pe/peg;}
return{pe:pe,pbv:pbv,roe:roe,de:de,cr:null,eps:eps,bvps:bvps,div:div,g:g,src:'live'};
}
}
}
}catch(e){}
await new Promise(function(res){setTimeout(res,300);});
var cache=FUND_CACHE[c];
if(cache)return{pe:cache.pe,pbv:cache.pbv,roe:cache.roe,de:cache.de,cr:cache.cr,eps:cache.eps,bvps:cache.bvps,div:cache.div,g:cache.g,src:'cache'};
return null;
}
function forceReplace(){
var tab=document.getElementById('tab-klinik');
if(!tab)return;
if(document.getElementById('klinikproCard'))return;
var style=document.createElement('style');
style.textContent='.card-old-klinik{display:none!important;}';
document.head.appendChild(style);
var cards=tab.querySelectorAll('.card');
for(var i=0;i<cards.length;i++){
var t=(cards[i].innerText||'').toUpperCase();
if(t.indexOf('KLINIK SAHAM')>=0||t.indexOf('HARGA WAJAR')>=0||t.indexOf('GRAHAM')>=0){
cards[i].classList.add('card-old-klinik');
}
}
var klinikCard=document.createElement('div');
klinikCard.className='card';
klinikCard.id='klinikproCard';
var h='<div class="card-title"><span>🏥 Klinik Pro</span><span class="agent-pill master">Auto + Manual + Validasi</span></div>';
h+='<div style="display:flex;gap:8px;align-items:center;margin-bottom:12px;">';
h+='<input id="kpCode" class="fv-input" style="flex:1;margin-top:0;" placeholder="Kode Saham (BBCA)">';
h+='<button class="btn-copy" style="margin-top:0;" onclick="KLINIKPRO.auto()">🔄 Auto</button>';
h+='<button class="btn-copy" style="margin-top:0;" onclick="KLINIKPRO.analyze()">🏥 Analisis</button>';
h+='</div>';
h+='<div style="display:flex;gap:8px;margin-bottom:12px;">';
h+='<button class="btn-mini" id="kpBank" onclick="KLINIKPRO.setSector(\'bank\')">🏦 Bank</button>';
h+='<button class="btn-mini" id="kpNonBank" onclick="KLINIKPRO.setSector(\'nonbank\')">🏭 Non-Bank</button>';
h+='</div>';
h+='<div id="kpInputs" style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:12px;">';
var fields=[['roe','ROE %'],['pbv','PBV'],['per','PER'],['der','DER %'],['cr','Current Ratio']];
for(var i=0;i<fields.length;i++){
h+='<div style="position:relative;">';
h+='<label style="font-size:0.7rem;color:var(--text-muted);">'+fields[i][1]+' <span id="kpSrc_'+fields[i][0]+'" style="font-size:0.6rem;color:#64748b;">(manual)</span></label>';
h+='<input id="kp_'+fields[i][0]+'" type="number" step="any" class="fv-input" style="margin-top:4px;" oninput="KLINIKPRO.markManual(\''+fields[i][0]+'\')">';
h+='</div>';
}
h+='</div>';
h+='<div id="kpWarnings" style="font-size:0.72rem;color:var(--yellow);margin-bottom:10px;min-height:20px;"></div>';
h+='<div id="kpResult" style="display:none;">';
h+='<div style="text-align:center;padding:16px;border:2px solid var(--card-border);border-radius:16px;margin-bottom:12px;">';
h+='<div id="kpScore" style="font-size:3rem;font-weight:900;color:var(--yellow);">-</div>';
h+='<div id="kpVerdict" style="font-size:1rem;font-weight:700;color:var(--text-muted);">-</div>';
h+='</div>';
h+='<div id="kpBars" style="display:grid;grid-template-columns:1fr 1fr;gap:8px;"></div>';
h+='</div>';
klinikCard.innerHTML=h;
tab.insertBefore(klinikCard,tab.firstChild);
var fvCard=document.createElement('div');
fvCard.className='card';
fvCard.id='fairvalueproCard';
var h2='<div class="card-title"><span>💰 Harga Wajar Pro</span><span class="agent-pill master">Multi-Metode + MOS</span></div>';
h2+='<div style="display:flex;gap:8px;align-items:center;margin-bottom:12px;">';
h2+='<input id="fvCode" class="fv-input" style="flex:1;margin-top:0;" placeholder="Kode Saham">';
h2+='<button class="btn-copy" style="margin-top:0;" onclick="KLINIKPRO.autoFV()">🔄 Auto</button>';
h2+='<button class="btn-copy" style="margin-top:0;" onclick="KLINIKPRO.calcFV()">🧮 Hitung</button>';
h2+='</div>';
h2+='<div id="fvInputs" style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:12px;">';
var fvFields=[['price','Harga Saat Ini'],['eps','EPS TTM'],['bvps','BVPS'],['div','Dividen/Saham'],['g','Growth % (10=10%)']];
for(var j=0;j<fvFields.length;j++){
h2+='<div style="position:relative;">';
h2+='<label style="font-size:0.7rem;color:var(--text-muted);">'+fvFields[j][1]+' <span id="fvSrc_'+fvFields[j][0]+'" style="font-size:0.6rem;color:#64748b;">(manual)</span></label>';
h2+='<input id="fv_'+fvFields[j][0]+'" type="number" step="any" class="fv-input" style="margin-top:4px;" oninput="KLINIKPRO.markManualFV(\''+fvFields[j][0]+'\')">';
h2+='</div>';
}
h2+='</div>';
h2+='<div id="fvResult" style="display:none;">';
h2+='<div style="font-size:0.74rem;font-weight:800;color:#fff;margin-bottom:8px;">📐 Valuasi Multi-Metode</div>';
h2+='<div id="fvMethods" style="display:grid;gap:8px;margin-bottom:12px;"></div>';
h2+='<div style="text-align:center;padding:16px;border:2px solid var(--green);border-radius:16px;background:rgba(34,197,94,.05);">';
h2+='<div style="font-size:0.7rem;color:var(--text-muted);">HARGA WAJAR KOMPOSIT</div>';
h2+='<div id="fvComposite" style="font-size:2rem;font-weight:900;color:var(--green);">-</div>';
h2+='<div id="fvMOS" style="font-size:0.9rem;font-weight:700;color:var(--yellow);">Margin of Safety: -</div>';
h2+='</div>';
h2+='</div>';
fvCard.innerHTML=h2;
klinikCard.after(fvCard);
window.KLINIKPRO={
setSector:function(s){
document.getElementById('kpBank').style.background=s==='bank'?'var(--green)':'var(--card-bg)';
document.getElementById('kpNonBank').style.background=s==='nonbank'?'var(--green)':'var(--card-bg)';
window.__kpSector=s;
},
markManual:function(k){
document.getElementById('kpSrc_'+k).innerText='(manual)';
document.getElementById('kpSrc_'+k).style.color='var(--yellow)';
},
markManualFV:function(k){
document.getElementById('fvSrc_'+k).innerText='(manual)';
document.getElementById('fvSrc_'+k).style.color='var(--yellow)';
},
auto:async function(){
var code=document.getElementById('kpCode').value.trim().toUpperCase();
if(!code){toast('Isi kode saham dulu.');return;}
toast('🔄 Mengambil data '+code+'...');
var d=await fetchData(code);
if(!d){toast('❌ Data tidak ditemukan. Isi manual.');return;}
var fields=['roe','pbv','per','der','cr'];
for(var i=0;i<fields.length;i++){
var inp=document.getElementById('kp_'+fields[i]);
if(d[fields[i]]!=null){inp.value=d[fields[i]];document.getElementById('kpSrc_'+fields[i]).innerText='(📡 '+d.src+')';document.getElementById('kpSrc_'+fields[i]).style.color=d.src==='live'?'var(--green)':'var(--yellow)';}
}
if(isBank(code))this.setSector('bank');else this.setSector('nonbank');
this.validate();
toast('✅ Data '+code+' terisi. Cek & koreksi jika perlu.');
},
autoFV:async function(){
var code=document.getElementById('fvCode').value.trim().toUpperCase();
if(!code){toast('Isi kode saham dulu.');return;}
toast('🔄 Mengambil data valuasi '+code+'...');
var d=await fetchData(code);
if(!d){toast('❌ Data tidak ditemukan.');return;}
var fields=[['eps','eps'],['bvps','bvps'],['div','div'],['g','g']];
for(var i=0;i<fields.length;i++){
var inp=document.getElementById('fv_'+fields[i][0]);
var val=d[fields[i][1]];
if(val!=null){
if(fields[i][0]==='div'&&d.div!=null&&d.eps!=null){inp.value=(d.div/100*d.eps).toFixed(0);}
else if(fields[i][0]==='g'){inp.value=d.g;}
else{inp.value=val;}
document.getElementById('fvSrc_'+fields[i][0]).innerText='(📡 '+d.src+')';
document.getElementById('fvSrc_'+fields[i][0]).style.color=d.src==='live'?'var(--green)':'var(--yellow)';
}
}
var priceInp=document.getElementById('fv_price');
if(d.pe&&d.eps){priceInp.value=(d.pe*d.eps).toFixed(0);document.getElementById('fvSrc_price').innerText='(📡 '+d.src+')';document.getElementById('fvSrc_price').style.color='var(--green)';}
toast('✅ Data valuasi terisi.');
},
validate:function(){
var w=[];
var der=parseFloat(document.getElementById('kp_der').value);
var roe=parseFloat(document.getElementById('kp_roe').value);
var sec=window.__kpSector||'nonbank';
if(sec==='bank'&&der<100&&der>0)w.push('⚠️ DER Bank < 100%? Cek ulang (biasanya >500%).');
if(sec==='nonbank'&&der>500)w.push('⚠️ DER > 500% sangat tinggi.');
if(roe>100)w.push('⚠️ ROE > 100% anomaly, cek satuan.');
if(roe<0)w.push('⚠️ ROE negatif = perusahaan rugi.');
document.getElementById('kpWarnings').innerHTML=w.join('<br>');
},
analyze:function(){
var sec=window.__kpSector||'nonbank';
var roe=parseFloat(document.getElementById('kp_roe').value)||0;
var pbv=parseFloat(document.getElementById('kp_pbv').value)||99;
var per=parseFloat(document.getElementById('kp_per').value)||99;
var der=parseFloat(document.getElementById('kp_der').value)||999;
var cr=parseFloat(document.getElementById('kp_cr').value)||0;
var score=0;var max=5;var bars=[];
function grade(v,good,ok,label){
if(v===0&&label!=='CR')return{pts:0,col:'gray',txt:'Kurang'};
if(label==='DER'){
if(sec==='bank')return{pts:v<1000?1:0.5,col:v<800?'green':'yellow',txt:v<800?'Sangat Baik':'Cukup'};
return{pts:v<100?1:v<200?0.7:0.3,col:v<100?'green':v<200?'yellow':'red',txt:v<100?'Sangat Baik':v<200?'Cukup':'Kurang'};
}
if(label==='CR')return{pts:v>1?1:v>0.5?0.5:0,col:v>1?'green':'yellow',txt:v>1?'Baik':'Kurang'};
if(label==='ROE')return{pts:v>good?1:v>ok?0.7:0.3,col:v>good?'green':v>ok?'yellow':'red',txt:v>good?'Sangat Baik':v>ok?'Cukup':'Kurang'};
return{pts:v<good?1:v<ok?0.7:0.3,col:v<good?'green':v<ok?'yellow':'red',txt:v<good?'Murah':v<ok?'Cukup':'Mahal'};
}
var gROE=grade(roe,15,10,'ROE');score+=gROE.pts;bars.push({l:'ROE',v:roe+'%',g:gROE});
var gPBV=grade(pbv,1.5,2.5,'PBV');score+=gPBV.pts;bars.push({l:'PBV',v:pbv,g:gPBV});
var gPER=grade(per,15,20,'PER');score+=gPER.pts;bars.push({l:'PER',v:per,g:gPER});
var gDER=grade(der,100,200,'DER');score+=gDER.pts;bars.push({l:'DER',v:der+'%',g:gDER});
if(sec==='nonbank'){var gCR=grade(cr,1,0.5,'CR');score+=gCR.pts;bars.push({l:'CR',v:cr,g:gCR});}else{max=4;}
var pct=score/max;
var gradeLetter=pct>=0.8?'A':pct>=0.6?'B':pct>=0.4?'C':'D';
var gradeColor=pct>=0.8?'green':pct>=0.6?'yellow':pct>=0.4?'orange':'red';
var verdict=pct>=0.8?'SEHAT':pct>=0.6?'CUKUP SEHAT':pct>=0.4?'PERLU PERHATIAN':'KRITIS';
document.getElementById('kpScore').innerText=gradeLetter;
document.getElementById('kpScore').style.color='var(--'+gradeColor+')';
document.getElementById('kpVerdict').innerText=verdict;
var barsHtml='';
for(var i=0;i<bars.length;i++){
var b=bars[i];
var w=Math.min(100,(b.v/(b.l==='ROE'?30:b.l==='PBV'?5:b.l==='PER'?30:b.l==='DER'?1000:2))*100);
barsHtml+='<div style="padding:8px;border:1px solid var(--card-border);border-radius:8px;">';
barsHtml+='<div style="display:flex;justify-content:space-between;font-size:0.72rem;margin-bottom:4px;"><span>'+b.l+'</span><span style="font-family:var(--mono);">'+b.v+'</span></div>';
barsHtml+='<div style="font-size:0.66rem;color:'+b.g.col+';margin-bottom:4px;">'+b.g.txt+'</div>';
barsHtml+='<div style="height:6px;background:var(--card-bg);border-radius:3px;overflow:hidden;"><div style="height:100%;width:'+w+'%;background:'+b.g.col+';"></div></div>';
barsHtml+='</div>';
}
document.getElementById('kpBars').innerHTML=barsHtml;
document.getElementById('kpResult').style.display='block';
},
calcFV:function(){
var price=parseFloat(document.getElementById('fv_price').value)||0;
var eps=parseFloat(document.getElementById('fv_eps').value)||0;
var bvps=parseFloat(document.getElementById('fv_bvps').value)||0;
var div=parseFloat(document.getElementById('fv_div').value)||0;
var g=parseFloat(document.getElementById('fv_g').value)||0;
if(!price||!eps||!bvps){toast('Isi Harga, EPS, BVPS dulu.');return;}
var methods=[];
if(eps>0&&bvps>0){
var graham=Math.sqrt(22.5*eps*bvps);
methods.push({name:'📐 Graham Number',val:graham,note:'√(22.5 × EPS × BVPS)'});
}
if(div>0&&g<10){
var r=0.10;var ddm=g>=r?0:div/(r-(g/100));
if(ddm>0)methods.push({name:'💰 DDM (Dividen)',val:ddm,note:'Div / (10% - g)'});
}
if(g>0){
var fairPE=g*100;var pegVal=fairPE*eps;
methods.push({name:'📊 PEG Ratio',val:pegVal,note:'PER Wajar = Growth × 100'});
}
var sum=0;for(var i=0;i<methods.length;i++)sum+=methods[i].val;
var comp=methods.length?sum/methods.length:0;
var mos=comp>0?((comp-price)/comp*100):0;
var mHtml='';
for(var i=0;i<methods.length;i++){
var m=methods[i];
var diff=((m.val-price)/price*100);
var col=diff>20?'green':diff>-20?'yellow':'red';
mHtml+='<div style="padding:10px;border:1px solid var(--card-border);border-radius:10px;display:flex;justify-content:space-between;align-items:center;">';
mHtml+='<div><div style="font-size:0.72rem;font-weight:700;">'+m.name+'</div><div style="font-size:0.64rem;color:var(--text-muted);">'+m.note+'</div></div>';
mHtml+='<div style="text-align:right;"><div style="font-size:1.1rem;font-weight:900;font-family:var(--mono);">'+fmt(m.val)+'</div><div style="font-size:0.66rem;color:var(--'+col+');">'+(diff>=0?'+':'')+diff.toFixed(1)+'% vs harga</div></div>';
mHtml+='</div>';
}
document.getElementById('fvMethods').innerHTML=mHtml;
document.getElementById('fvComposite').innerText=fmt(comp);
var mosEl=document.getElementById('fvMOS');
mosEl.innerText='Margin of Safety: '+(mos>=0?'+':'')+mos.toFixed(1)+'%';
mosEl.style.color=mos>30?'var(--green)':mos>10?'var(--yellow)':'var(--red)';
document.getElementById('fvResult').style.display='block';
}
};
}
setTimeout(forceReplace,2000);
setTimeout(forceReplace,5000);
})();
/* END klinikpro v3 */
