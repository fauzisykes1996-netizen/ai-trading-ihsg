/* klinikpro v5 - iPhone debug version dengan alert */
(function(){
alert('🏥 KlinikPro v5: File ter-load!');
if(!window.P){alert('❌ window.P tidak ada');return;}

var FUND_CACHE={
'BBCA':{pe:24,pbv:4.5,roe:20,de:800,cr:1.1,eps:250,bvps:1200,div:150,g:10},
'BBRI':{pe:13,pbv:2.2,roe:17,de:700,cr:1.0,eps:240,bvps:1400,div:120,g:12},
'BMRI':{pe:11,pbv:2,roe:18,de:900,cr:1.0,eps:360,bvps:1800,div:180,g:15},
'DEWA':{pe:2.4,pbv:1.3,roe:70,de:76,cr:0.7,eps:1200,bvps:920,div:0,g:5}
};

function fmt(n){if(n==null||!isFinite(n))return '-';return Math.round(n).toLocaleString('id-ID');}

function findAndReplace(){
alert('🔍 Mencari tab Klinik...');
var tab=null;
var ids=['tab-klinik','klinik','tab-clinic'];
for(var i=0;i<ids.length;i++){
var t=document.getElementById(ids[i]);
if(t){tab=t;alert('✅ Tab ditemukan: '+ids[i]);break;}
}
if(!tab){
var all=document.querySelectorAll('[id*="klinik"],[id*="Klinik"]');
if(all.length>0){tab=all[0];alert('✅ Tab ditemukan via selector: '+tab.id);}
}
if(!tab){alert('❌ Tab Klinik tidak ditemukan! Plugin akan append ke body.');tab=document.body;}

if(document.getElementById('klinikproCard')){alert('✅ Sudah ada');return;}

alert('🔨 Menyembunyikan kartu lama...');
var cards=tab.querySelectorAll('.card');
var hidden=0;
for(var i=0;i<cards.length;i++){
var txt=(cards[i].innerText||'').toUpperCase();
if(txt.indexOf('KLINIK')>=0||txt.indexOf('HARGA WAJAR')>=0||txt.indexOf('GRAHAM')>=0){
cards[i].style.display='none';
hidden++;
}
}
alert('🙈 '+hidden+' kartu disembunyikan');

alert('🏗️ Membuat Klinik Pro...');
var klinikCard=document.createElement('div');
klinikCard.className='card';
klinikCard.id='klinikproCard';
klinikCard.innerHTML='<div class="card-title"><span>🏥 Klinik Pro</span><span class="agent-pill master">Auto + Manual</span></div>'+
'<div style="display:flex;gap:8px;margin-bottom:12px;">'+
'<input id="kpCode" class="fv-input" style="flex:1;margin-top:0;" placeholder="Kode Saham">'+
'<button class="btn-copy" style="margin-top:0;" onclick="KLINIKPRO.auto()">🔄 Auto</button>'+
'<button class="btn-copy" style="margin-top:0;" onclick="KLINIKPRO.analyze()">🏥 Analisis</button>'+
'</div>'+
'<div style="display:flex;gap:8px;margin-bottom:12px;">'+
'<button class="btn-mini" id="kpBank" onclick="KLINIKPRO.setSector(\'bank\')">🏦 Bank</button>'+
'<button class="btn-mini" id="kpNonBank" onclick="KLINIKPRO.setSector(\'nonbank\')">🏭 Non-Bank</button>'+
'</div>'+
'<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:12px;">'+
'<div><label style="font-size:0.7rem;">ROE % <span id="kpSrc_roe">(manual)</span></label><input id="kp_roe" type="number" class="fv-input" style="margin-top:4px;" oninput="KLINIKPRO.markManual(\'roe\')"></div>'+
'<div><label style="font-size:0.7rem;">PBV <span id="kpSrc_pbv">(manual)</span></label><input id="kp_pbv" type="number" class="fv-input" style="margin-top:4px;" oninput="KLINIKPRO.markManual(\'pbv\')"></div>'+
'<div><label style="font-size:0.7rem;">PER <span id="kpSrc_per">(manual)</span></label><input id="kp_per" type="number" class="fv-input" style="margin-top:4px;" oninput="KLINIKPRO.markManual(\'per\')"></div>'+
'<div><label style="font-size:0.7rem;">DER % <span id="kpSrc_der">(manual)</span></label><input id="kp_der" type="number" class="fv-input" style="margin-top:4px;" oninput="KLINIKPRO.markManual(\'der\')"></div>'+
'<div><label style="font-size:0.7rem;">Current Ratio <span id="kpSrc_cr">(manual)</span></label><input id="kp_cr" type="number" class="fv-input" style="margin-top:4px;" oninput="KLINIKPRO.markManual(\'cr\')"></div>'+
'</div>'+
'<div id="kpWarnings" style="font-size:0.72rem;color:var(--yellow);margin-bottom:10px;"></div>'+
'<div id="kpResult" style="display:none;">'+
'<div style="text-align:center;padding:16px;border:2px solid var(--card-border);border-radius:16px;margin-bottom:12px;">'+
'<div id="kpScore" style="font-size:3rem;font-weight:900;color:var(--yellow);">-</div>'+
'<div id="kpVerdict" style="font-size:1rem;font-weight:700;">-</div>'+
'</div>'+
'<div id="kpBars" style="display:grid;grid-template-columns:1fr 1fr;gap:8px;"></div>'+
'</div>';
tab.insertBefore(klinikCard,tab.firstChild);
alert('✅ Klinik Pro dibuat!');

var fvCard=document.createElement('div');
fvCard.className='card';
fvCard.id='fairvalueproCard';
fvCard.innerHTML='<div class="card-title"><span>💰 Harga Wajar Pro</span><span class="agent-pill master">Multi-Metode</span></div>'+
'<div style="display:flex;gap:8px;margin-bottom:12px;">'+
'<input id="fvCode" class="fv-input" style="flex:1;margin-top:0;" placeholder="Kode Saham">'+
'<button class="btn-copy" style="margin-top:0;" onclick="KLINIKPRO.autoFV()">🔄 Auto</button>'+
'<button class="btn-copy" style="margin-top:0;" onclick="KLINIKPRO.calcFV()">🧮 Hitung</button>'+
'</div>'+
'<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:12px;">'+
'<div><label style="font-size:0.7rem;">Harga <span id="fvSrc_price">(manual)</span></label><input id="fv_price" type="number" class="fv-input" style="margin-top:4px;" oninput="KLINIKPRO.markManualFV(\'price\')"></div>'+
'<div><label style="font-size:0.7rem;">EPS TTM <span id="fvSrc_eps">(manual)</span></label><input id="fv_eps" type="number" class="fv-input" style="margin-top:4px;" oninput="KLINIKPRO.markManualFV(\'eps\')"></div>'+
'<div><label style="font-size:0.7rem;">BVPS <span id="fvSrc_bvps">(manual)</span></label><input id="fv_bvps" type="number" class="fv-input" style="margin-top:4px;" oninput="KLINIKPRO.markManualFV(\'bvps\')"></div>'+
'<div><label style="font-size:0.7rem;">Dividen <span id="fvSrc_div">(manual)</span></label><input id="fv_div" type="number" class="fv-input" style="margin-top:4px;" oninput="KLINIKPRO.markManualFV(\'div\')"></div>'+
'<div><label style="font-size:0.7rem;">Growth % <span id="fvSrc_g">(manual)</span></label><input id="fv_g" type="number" class="fv-input" style="margin-top:4px;" oninput="KLINIKPRO.markManualFV(\'g\')"></div>'+
'</div>'+
'<div id="fvResult" style="display:none;">'+
'<div style="font-size:0.74rem;font-weight:800;margin-bottom:8px;">📐 Valuasi Multi-Metode</div>'+
'<div id="fvMethods" style="display:grid;gap:8px;margin-bottom:12px;"></div>'+
'<div style="text-align:center;padding:16px;border:2px solid var(--green);border-radius:16px;">'+
'<div style="font-size:0.7rem;">HARGA WAJAR KOMPOSIT</div>'+
'<div id="fvComposite" style="font-size:2rem;font-weight:900;color:var(--green);">-</div>'+
'<div id="fvMOS" style="font-size:0.9rem;font-weight:700;">Margin of Safety: -</div>'+
'</div>'+
'</div>';
klinikCard.after(fvCard);
alert('✅ Harga Wajar Pro dibuat!');

window.KLINIKPRO={
setSector:function(s){
document.getElementById('kpBank').style.background=s==='bank'?'var(--green)':'var(--card-bg)';
document.getElementById('kpNonBank').style.background=s==='nonbank'?'var(--green)':'var(--card-bg)';
window.__kpSector=s;
},
markManual:function(k){document.getElementById('kpSrc_'+k).innerText='(manual)';document.getElementById('kpSrc_'+k).style.color='var(--yellow)';},
markManualFV:function(k){document.getElementById('fvSrc_'+k).innerText='(manual)';document.getElementById('fvSrc_'+k).style.color='var(--yellow)';},
auto:function(){
var code=document.getElementById('kpCode').value.trim().toUpperCase();
if(!code){alert('Isi kode dulu');return;}
alert('🔄 Auto-fill untuk '+code);
var d=FUND_CACHE[code];
if(!d){alert('❌ Data tidak ada di cache. Isi manual.');return;}
var fields=['roe','pbv','per','der','cr'];
for(var i=0;i<fields.length;i++){
if(d[fields[i]]!=null){
document.getElementById('kp_'+fields[i]).value=d[fields[i]];
document.getElementById('kpSrc_'+fields[i]).innerText='(📚 cache)';
document.getElementById('kpSrc_'+fields[i]).style.color='var(--yellow)';
}
}
if(code==='BBCA'||code==='BBRI'||code==='BMRI'||code==='BBNI')this.setSector('bank');
else this.setSector('nonbank');
alert('✅ Data terisi dari cache. Cek & koreksi jika perlu.');
},
autoFV:function(){
var code=document.getElementById('fvCode').value.trim().toUpperCase();
if(!code){alert('Isi kode dulu');return;}
alert('🔄 Auto-fill valuasi untuk '+code);
var d=FUND_CACHE[code];
if(!d){alert('❌ Data tidak ada');return;}
if(d.eps)document.getElementById('fv_eps').value=d.eps;
if(d.bvps)document.getElementById('fv_bvps').value=d.bvps;
if(d.div)document.getElementById('fv_div').value=(d.div/100*d.eps).toFixed(0);
if(d.g)document.getElementById('fv_g').value=d.g;
if(d.pe&&d.eps)document.getElementById('fv_price').value=(d.pe*d.eps).toFixed(0);
alert('✅ Data valuasi terisi');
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
barsHtml+='<div style="padding:8px;border:1px solid var(--card-border);border-radius:8px;">'+
'<div style="display:flex;justify-content:space-between;font-size:0.72rem;margin-bottom:4px;"><span>'+b.l+'</span><span style="font-family:var(--mono);">'+b.v+'</span></div>'+
'<div style="font-size:0.66rem;color:'+b.g.col+';margin-bottom:4px;">'+b.g.txt+'</div>'+
'<div style="height:6px;background:var(--card-bg);border-radius:3px;overflow:hidden;"><div style="height:100%;width:'+w+'%;background:'+b.g.col+';"></div></div>'+
'</div>';
}
document.getElementById('kpBars').innerHTML=barsHtml;
document.getElementById('kpResult').style.display='block';
alert('✅ Analisis selesai: '+gradeLetter+' - '+verdict);
},
calcFV:function(){
var price=parseFloat(document.getElementById('fv_price').value)||0;
var eps=parseFloat(document.getElementById('fv_eps').value)||0;
var bvps=parseFloat(document.getElementById('fv_bvps').value)||0;
var div=parseFloat(document.getElementById('fv_div').value)||0;
var g=parseFloat(document.getElementById('fv_g').value)||0;
if(!price||!eps||!bvps){alert('Isi Harga, EPS, BVPS dulu');return;}
var methods=[];
if(eps>0&&bvps>0){
var graham=Math.sqrt(22.5*eps*bvps);
methods.push({name:'📐 Graham Number',val:graham,note:'√(22.5 × EPS × BVPS)'});
}
if(div>0&&g<10){
var r=0.10;var ddm=g>=r?0:div/(r-(g/100));
if(ddm>0)methods.push({name:'💰 DDM',val:ddm,note:'Div / (10% - g)'});
}
if(g>0){
var fairPE=g*100;var pegVal=fairPE*eps;
methods.push({name:'📊 PEG',val:pegVal,note:'PER Wajar = Growth × 100'});
}
var sum=0;for(var i=0;i<methods.length;i++)sum+=methods[i].val;
var comp=methods.length?sum/methods.length:0;
var mos=comp>0?((comp-price)/comp*100):0;
var mHtml='';
for(var i=0;i<methods.length;i++){
var m=methods[i];
var diff=((m.val-price)/price*100);
var col=diff>20?'green':diff>-20?'yellow':'red';
mHtml+='<div style="padding:10px;border:1px solid var(--card-border);border-radius:10px;display:flex;justify-content:space-between;align-items:center;">'+
'<div><div style="font-size:0.72rem;font-weight:700;">'+m.name+'</div><div style="font-size:0.64rem;">'+m.note+'</div></div>'+
'<div style="text-align:right;"><div style="font-size:1.1rem;font-weight:900;font-family:var(--mono);">'+fmt(m.val)+'</div><div style="font-size:0.66rem;color:var(--'+col+');">'+(diff>=0?'+':'')+diff.toFixed(1)+'%</div></div>'+
'</div>';
}
document.getElementById('fvMethods').innerHTML=mHtml;
document.getElementById('fvComposite').innerText=fmt(comp);
var mosEl=document.getElementById('fvMOS');
mosEl.innerText='Margin of Safety: '+(mos>=0?'+':'')+mos.toFixed(1)+'%';
mosEl.style.color=mos>30?'var(--green)':mos>10?'var(--yellow)':'var(--red)';
document.getElementById('fvResult').style.display='block';
alert('✅ Valuasi selesai');
}
};
alert('🎉 KlinikPro v5 siap digunakan!');
}

setTimeout(findAndReplace,2000);
setTimeout(findAndReplace,5000);
setTimeout(findAndReplace,8000);
})();
/* END klinikpro v5 */
