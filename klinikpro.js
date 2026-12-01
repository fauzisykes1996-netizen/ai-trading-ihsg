/* klinikpro v8 - Klinik Pro akurat: sumber ?tv= TradingView > ?fund= Yahoo crumb > kartu Analisa > cache > estimasi berlabel; sanity+cross-check+manual menang */
(function(){
if(!window.P)return;
var NL=String.fromCharCode(10);
var CACHE={
'BBCA':{eps:480,bvps:1850,rev:105000,ni:57000,eq:270000,debt:90000,ca:0,cl:0,shares:123000,div:270},
'BBRI':{eps:480,bvps:2200,rev:200000,ni:60000,eq:320000,debt:120000,ca:0,cl:0,shares:151000,div:310},
'BMRI':{eps:560,bvps:2800,rev:140000,ni:52000,eq:260000,debt:110000,ca:0,cl:0,shares:93000,div:350},
'BBNI':{eps:620,bvps:5200,rev:90000,ni:25000,eq:190000,debt:80000,ca:0,cl:0,shares:37000,div:350},
'TLKM':{eps:240,bvps:1400,rev:150000,ni:24000,eq:140000,debt:60000,ca:60000,cl:70000,shares:99000,div:170},
'ASII':{eps:800,bvps:5200,rev:320000,ni:32000,eq:180000,debt:90000,ca:150000,cl:110000,shares:40000,div:500},
'CPIN':{eps:180,bvps:1300,rev:60000,ni:3000,eq:26000,debt:18000,ca:30000,cl:20000,shares:16000,div:60},
'ICBP':{eps:600,bvps:3000,rev:70000,ni:7000,eq:40000,debt:25000,ca:30000,cl:20000,shares:11000,div:200},
'UNVR':{eps:180,bvps:300,rev:40000,ni:5000,eq:12000,debt:8000,ca:15000,cl:18000,shares:38000,div:140},
'NCKL':{eps:29,bvps:230,rev:30000,ni:1500,eq:12500,debt:6000,ca:9000,cl:7000,shares:52000,div:15},
'ADMR':{eps:64,bvps:260,rev:20000,ni:1200,eq:8600,debt:4000,ca:6000,cl:4500,shares:19000,div:60},
'ANTM':{eps:125,bvps:830,rev:40000,ni:3000,eq:20000,debt:8000,ca:18000,cl:12000,shares:24000,div:120},
'PTBA':{eps:610,bvps:2050,rev:40000,ni:7000,eq:28000,debt:5000,ca:20000,cl:12000,shares:11500,div:600},
'ITMG':{eps:5300,bvps:17700,rev:30000,ni:6000,eq:20000,debt:4000,ca:16000,cl:9000,shares:1130,div:6300},
'ADRO':{eps:310,bvps:1240,rev:60000,ni:10000,eq:50000,debt:15000,ca:30000,cl:20000,shares:32000,div:250},
'INCO':{eps:350,bvps:2900,rev:25000,ni:3500,eq:23000,debt:6000,ca:12000,cl:8000,shares:10000,div:100},
'MDKA':{eps:125,bvps:500,rev:25000,ni:1500,eq:12500,debt:9000,ca:10000,cl:8000,shares:12000,div:12},
'SMGR':{eps:420,bvps:2800,rev:40000,ni:3500,eq:19000,debt:12000,ca:15000,cl:14000,shares:8300,div:120},
'INTP':{eps:680,bvps:3400,rev:20000,ni:2500,eq:12500,debt:4000,ca:8000,cl:6000,shares:3700,div:270},
'UNTR':{eps:2000,bvps:10000,rev:120000,ni:6000,eq:30000,debt:20000,ca:50000,cl:35000,shares:3000,div:1000},
'PGAS':{eps:200,bvps:1650,rev:60000,ni:4000,eq:33000,debt:25000,ca:20000,cl:18000,shares:20000,div:60},
'MEDC':{eps:100,bvps:660,rev:40000,ni:2500,eq:16500,debt:20000,ca:12000,cl:12000,shares:25000,div:10},
'BRIS':{eps:65,bvps:540,rev:30000,ni:3000,eq:25000,debt:0,ca:0,cl:0,shares:46000,div:6},
'JPFA':{eps:210,bvps:1050,rev:50000,ni:2500,eq:14000,debt:10000,ca:20000,cl:15000,shares:11700,div:40},
'AMMN':{eps:13,bvps:43,rev:20000,ni:3000,eq:30000,debt:12000,ca:10000,cl:8000,shares:230000,div:0},
'BRPT':{eps:50,bvps:330,rev:60000,ni:5000,eq:33000,debt:40000,ca:25000,cl:25000,shares:100000,div:10},
'TPIA':{eps:23,bvps:150,rev:30000,ni:5000,eq:28000,debt:20000,ca:12000,cl:12000,shares:220000,div:2},
'ESSA':{eps:130,bvps:650,rev:12000,ni:1500,eq:12500,debt:6000,ca:6000,cl:4000,shares:11500,div:26}
};
var RATIO={
'AKRA':{pe:12,pbv:1.8,roe:15,divY:2},'HRUM':{pe:10,pbv:1.5,roe:18,divY:2},'MBMA':{pe:15,pbv:2,roe:15,divY:1},'CUAN':{pe:30,pbv:6,roe:20,divY:0},'EMTK':{pe:15,pbv:1,roe:8,divY:1},'SCMA':{pe:20,pbv:2,roe:10,divY:0},'MNCN':{pe:10,pbv:0.8,roe:8,divY:1},'ISAT':{pe:12,pbv:1.5,roe:18,divY:2},'EXCL':{pe:10,pbv:1.2,roe:15,divY:3},'TOWR':{pe:15,pbv:2,roe:15,divY:1},'TBIG':{pe:12,pbv:1.5,roe:12,divY:2},'JSMR':{pe:20,pbv:3,roe:15,divY:1},'WIKA':{pe:10,pbv:1,roe:10,divY:2},'PTPP':{pe:12,pbv:1,roe:8,divY:1},'ADHI':{pe:15,pbv:1,roe:5,divY:1},'CTRA':{pe:10,pbv:1,roe:10,divY:2},'SMRA':{pe:12,pbv:1.2,roe:10,divY:1},'PWON':{pe:15,pbv:0.8,roe:5,divY:1},'DMAS':{pe:20,pbv:3,roe:15,divY:1},'SSIA':{pe:15,pbv:1.5,roe:10,divY:1},'MIKA':{pe:30,pbv:8,roe:25,divY:0},'HEAL':{pe:25,pbv:5,roe:20,divY:0.5},'SIDO':{pe:20,pbv:4,roe:20,divY:2},'MYOR':{pe:25,pbv:6,roe:25,divY:1},'ULTJ':{pe:15,pbv:2,roe:15,divY:2},'ROTI':{pe:18,pbv:3,roe:18,divY:1},'KLBF':{pe:25,pbv:8,roe:30,divY:1},'INDF':{pe:15,pbv:2.5,roe:16,divY:2},'MAPI':{pe:25,pbv:4,roe:15,divY:1},'ACES':{pe:30,pbv:2,roe:8,divY:0},'AMRT':{pe:35,pbv:10,roe:30,divY:0.5},'AALI':{pe:15,pbv:2,roe:12,divY:3},'LSIP':{pe:10,pbv:1,roe:10,divY:3},'SIMP':{pe:12,pbv:1.2,roe:10,divY:2},'DSNG':{pe:20,pbv:3,roe:15,divY:1},'TAPG':{pe:15,pbv:2,roe:12,divY:2},'RAJA':{pe:15,pbv:2,roe:12,divY:1},'BIRD':{pe:12,pbv:1.5,roe:12,divY:2},'ASSA':{pe:10,pbv:1.2,roe:12,divY:2},'SMDR':{pe:8,pbv:0.9,roe:11,divY:3},'TMAS':{pe:9,pbv:1,roe:11,divY:3},'ERAA':{pe:10,pbv:1.3,roe:13,divY:3},'MPMX':{pe:9,pbv:1.1,roe:12,divY:3},'GJTL':{pe:8,pbv:0.9,roe:11,divY:3},'SMSM':{pe:9,pbv:1.2,roe:13,divY:3},'AUTO':{pe:10,pbv:1.4,roe:14,divY:3},'DRMA':{pe:11,pbv:1.6,roe:15,divY:2},'INDS':{pe:9,pbv:1,roe:11,divY:3},'KBLI':{pe:10,pbv:1.2,roe:12,divY:3},'CSAP':{pe:11,pbv:1.3,roe:12,divY:3},'KAEF':{pe:12,pbv:1.1,roe:10,divY:2},'MARK':{pe:12,pbv:1.4,roe:12,divY:2},'NRCA':{pe:9,pbv:1,roe:11,divY:3},'TOTO':{pe:10,pbv:1.2,roe:12,divY:3},'WEGE':{pe:11,pbv:1.1,roe:10,divY:2},'BKSL':{pe:12,pbv:0.9,roe:8,divY:1},'PANR':{pe:10,pbv:1,roe:10,divY:2},'IMAS':{pe:9,pbv:0.9,roe:10,divY:3},'BLUE':{pe:10,pbv:1,roe:10,divY:2},'IPCC':{pe:11,pbv:1.2,roe:11,divY:2},'PORT':{pe:10,pbv:1.1,roe:11,divY:2},'HAIS':{pe:9,pbv:1,roe:11,divY:3},'TCPI':{pe:10,pbv:1.2,roe:12,divY:2},'DEWA':{pe:8,pbv:0.9,roe:11,divY:3},'IPCM':{pe:10,pbv:1.1,roe:11,divY:2},'JAYA':{pe:9,pbv:1,roe:10,divY:2},'KARW':{pe:10,pbv:1,roe:10,divY:2},'SAFE':{pe:11,pbv:1.1,roe:10,divY:2},'LAND':{pe:12,pbv:1,roe:9,divY:1},'MIDI':{pe:10,pbv:1.2,roe:12,divY:3}
};
var ACC='low';
function num(v){var x=parseFloat(v);return isFinite(x)?x:0;}
function f1(x){if(x==null||!isFinite(x))return '-';return x.toFixed(1);}
function fmt(x){if(x==null||!isFinite(x))return '-';return Math.round(x).toLocaleString('id-ID');}
function pick(d,keys){
if(!d||typeof d!=='object')return null;
for(var i=0;i<keys.length;i++){
var v=d[keys[i]];
if(v!=null&&isFinite(Number(v)))return Number(v);
}
return null;
}
function pct(x){
if(x==null)return null;
if(x!==0&&Math.abs(x)<=1)return x*100;
return x;
}
function toM(x){
if(x==null)return null;
var a=Math.abs(x);
if(a>=1e6)return x/1e9;
return x;
}
function toJ(x){
if(x==null)return null;
var a=Math.abs(x);
if(a>=1e6)return x/1e6;
return x;
}
function unwrap(j){
if(!j||typeof j!=='object')return null;
var marks=['price_earnings','trailingPE','return_on_equity_fy','returnOnEquity','PER','pe'];
var cands=[j,j.data,j.result,j.fund,j.tv];
if(Array.isArray(j)&&j.length)cands.push(j[0]);
if(Array.isArray(j&&j.data)&&j.data.length)cands.push(j.data[0]);
for(var i=0;i<cands.length;i++){
var c=cands[i];
if(!c||typeof c!=='object')continue;
for(var m=0;m<marks.length;m++){if(c[marks[m]]!=null)return c;}
}
return null;
}
function normTV(d){
if(!d)return null;
return{
per:pick(d,['price_earnings','PER','pe']),
pbv:pick(d,['price_book_fq','price_book','PBV','pbv']),
roe:pct(pick(d,['return_on_equity_fy','ROE','roe'])),
der:pct(pick(d,['debt_to_equity_fq','DER','der'])),
eps:pick(d,['earnings_per_share_basic_ttm','EPS','eps']),
bvps:pick(d,['book_value_per_share_fq','BVPS','bvps']),
divY:pct(pick(d,['dividends_yield_current','divY'])),
cr:pick(d,['current_ratio_fq','cr']),
rev:toM(pick(d,['total_revenue_fy','revenue','rev'])),
ni:toM(pick(d,['net_income_fy','netIncome','ni'])),
eq:toM(pick(d,['total_equity','equity','eq'])),
debt:toM(pick(d,['total_debt','debt'])),
ca:toM(pick(d,['total_current_assets','ca'])),
cl:toM(pick(d,['total_current_liabilities','cl'])),
shares:toJ(pick(d,['shares_outstanding','sharesOutstanding','shares'])),
mcB:toM(pick(d,['market_cap_basic','marketCap']))
};
}
function normFund(d){
if(!d)return null;
return{
per:pick(d,['trailingPE','pe','per','PER']),
pbv:pick(d,['priceToBook','pbv','pb','PBV']),
roe:pct(pick(d,['returnOnEquity','roe','ROE'])),
der:pct(pick(d,['debtToEquity','der','DER'])),
eps:pick(d,['trailingEps','eps','EPS']),
bvps:pick(d,['bookValue','bvps','BVPS']),
divY:pct(pick(d,['dividendYield','divY'])),
cr:pick(d,['currentRatio','cr']),
rev:toM(pick(d,['totalRevenue','revenue','rev'])),
ni:toM(pick(d,['netIncome','netIncomeToCommon','ni'])),
eq:toM(pick(d,['totalStockholderEquity','equity','eq'])),
debt:toM(pick(d,['totalDebt','debt'])),
ca:toM(pick(d,['totalCurrentAssets','ca'])),
cl:toM(pick(d,['totalCurrentLiabilities','cl'])),
shares:toJ(pick(d,['sharesOutstanding','shares'])),
mcB:toM(pick(d,['marketCap']))
};
}
function parseNum(t){
t=String(t||'').trim();
if(!t||t.toLowerCase().indexOf('tidak')>=0)return null;
var hasC=t.indexOf(',')>=0;var hasD=t.indexOf('.')>=0;
if(hasC&&hasD)t=t.split('.').join('');
if(hasC)t=t.split(',').join('.');
var clean='';
for(var i=0;i<t.length;i++){var ch=t.charAt(i);if((ch>='0'&&ch<='9')||ch==='.'||ch==='-')clean+=ch;}
var x=parseFloat(clean);
return isFinite(x)?x:null;
}
function parseMoneyM(t){
var base=parseNum(t);
if(base==null)return null;
var u=String(t).toLowerCase();
if(u.indexOf('triliun')>=0)return base*1000;
if(u.indexOf('miliar')>=0)return base;
if(u.indexOf('juta')>=0)return base/1000;
if(Math.abs(base)>=1e6)return base/1e9*1000;
return null;
}
function domRatios(){
var out={};
var titles=document.querySelectorAll('.card-title');
var card=null;
for(var i=0;i<titles.length;i++){
var tx=(titles[i].innerText||'').toUpperCase();
if(tx.indexOf('FUNDAMENTAL')>=0){card=titles[i].closest('.card');break;}
}
if(!card)return out;
var boxes=card.querySelectorAll('.metric-box');
for(var b=0;b<boxes.length;b++){
var le=boxes[b].querySelector('.metric-label');
var ve=boxes[b].querySelector('.metric-value');
var lab=le?(le.innerText||'').toUpperCase():'';
var rawTxt=ve?ve.innerText:'';
var val=parseNum(rawTxt);
if(val==null)continue;
if(lab.indexOf('PERTUMBUHAN')>=0)continue;
if(lab.indexOf('PER')>=0)out.per=val;
else if(lab.indexOf('PBV')>=0)out.pbv=val;
else if(lab.indexOf('ROE')>=0)out.roe=val;
else if(lab.indexOf('DER')>=0)out.der=val;
else if(lab.indexOf('EPS')>=0)out.eps=val;
else if(lab.indexOf('DIVIDEND')>=0)out.divY=val;
else if(lab.indexOf('CURRENT')>=0)out.cr=val;
else if(lab.indexOf('REVENUE')>=0){var m=parseMoneyM(rawTxt);if(m!=null)out.rev=m;}
else if(lab.indexOf('NET PROFIT')>=0||lab.indexOf('LABA')>=0){var m2=parseMoneyM(rawTxt);if(m2!=null)out.ni=m2;}
}
return out;
}
function defaults(sec){
if(sec==='bank')return{per:11,pbv:1.6,roe:15,der:800,npm:20,cr:1.2,divY:3};
return{per:14,pbv:2.2,roe:16,der:70,npm:12,cr:1.6,divY:2};
}
function sanity(rat){
var o={};
for(var k in rat)o[k]=rat[k];
if(o.per!=null&&(o.per<=0||o.per>80))o.per=null;
if(o.pbv!=null&&(o.pbv<=0||o.pbv>20))o.pbv=null;
if(o.roe!=null&&(o.roe<-60||o.roe>80))o.roe=null;
if(o.der!=null&&(o.der<0||o.der>3000))o.der=null;
if(o.divY!=null&&(o.divY<0||o.divY>20))o.divY=null;
if(o.eps!=null&&o.eps<=0)o.eps=null;
if(o.cr!=null&&(o.cr<=0||o.cr>20))o.cr=null;
return o;
}
function ensureFull(r,price,sec,rat){
r.price=price>0?price:(r.price>0?r.price:1000);
price=r.price;
if(!(r.eps>0))r.eps=rat.per>0?price/rat.per:price/14;
if(!(r.bvps>0))r.bvps=rat.pbv>0?price/rat.pbv:price/2.2;
if(!(r.shares>0))r.shares=20000;
if(!(r.ni>0))r.ni=r.eps*r.shares/1000;
if(!(r.eq>0))r.eq=rat.roe!=null&&rat.roe!==0?r.ni/(rat.roe/100):r.ni/0.16;
if(!(r.debt>0))r.debt=r.eq*(rat.der!=null?rat.der:70)/100;
if(!(r.rev>0))r.rev=r.ni/((rat.npm||12)/100);
if(!(r.cl>0))r.cl=r.rev*0.25;
if(!(r.ca>0))r.ca=(rat.cr||1.6)*r.cl;
if(!(r.div>0))r.div=price*(rat.divY||2)/100;
if(!(r.dep>0))r.dep=r.eq*8;
if(!(r.loans>0))r.loans=r.dep*0.85;
if(!(r.npl>0))r.npl=2.5;
if(!(r.car>0))r.car=20;
if(!(r.nim>0))r.nim=4.5;
return r;
}
function inject(){
if(document.getElementById('kpStyle'))return;
var lk=document.createElement('link');
lk.rel='stylesheet';
lk.href='https://fonts.googleapis.com/css2?family=Fraunces:ital,wght@0,600;0,900;1,600&family=Outfit:wght@400;600;800&family=IBM+Plex+Mono:wght@500;700&display=swap';
document.head.appendChild(lk);
var st=document.createElement('style');st.id='kpStyle';
st.textContent=''
+'.kp-paper{background:linear-gradient(180deg,#fbf9f4,#f4f1e8);color:#16233a;border-radius:20px;border:1px solid #e3ddcd;box-shadow:0 14px 40px rgba(10,15,30,.35);padding:18px 16px 20px;position:relative;overflow:hidden;font-family:Outfit,system-ui,sans-serif;}'
+'.kp-paper:before{content:"";position:absolute;inset:0;background:repeating-linear-gradient(180deg,transparent 0 27px,rgba(22,35,58,.045) 27px 28px);pointer-events:none;}'
+'.kp-paper>*{position:relative;}'
+'.kp-h{font-family:Fraunces,serif;font-weight:900;font-size:1.5rem;letter-spacing:-.01em;color:#16233a;}'
+'.kp-sub{font-size:.72rem;color:#6b7280;letter-spacing:.08em;text-transform:uppercase;font-weight:600;}'
+'.kp-ekg{width:110px;height:34px;}'
+'.kp-ekg path{fill:none;stroke:#0f766e;stroke-width:2.2;stroke-linecap:round;stroke-dasharray:260;stroke-dashoffset:260;animation:kpDraw 2.6s linear infinite;}'
+'@keyframes kpDraw{0%{stroke-dashoffset:260;}55%{stroke-dashoffset:0;}100%{stroke-dashoffset:-260;}}'
+'.kp-paper input.kp-in,.kp-paper select.kp-in{background:#fffdf8 !important;color:#16233a !important;border:1.5px solid #d8d2c0 !important;border-radius:10px !important;box-shadow:none !important;-webkit-appearance:none;appearance:none;opacity:1 !important;pointer-events:auto !important;position:relative;z-index:3;}'
+'.kp-in{width:100%;box-sizing:border-box;margin-top:4px;padding:10px 11px;font-family:IBM Plex Mono,monospace;font-size:16px;font-weight:600;transition:border .15s,box-shadow .15s;caret-color:#0f766e;}'
+'.kp-in:focus{outline:none;border-color:#0f766e !important;box-shadow:0 0 0 3px rgba(15,118,110,.18) !important;}'
+'.kp-lab{font-size:.68rem;font-weight:600;color:#5b6472;display:flex;justify-content:space-between;gap:6px;}'
+'.kp-unit{color:#9aa9a2;font-weight:500;}'
+'.kp-grid{display:grid;grid-template-columns:1fr 1fr;gap:10px 12px;}'
+'.kp-seg{display:inline-flex;background:#e9e4d6;border-radius:999px;padding:3px;gap:2px;}'
+'.kp-seg button{border:none;background:transparent;padding:7px 14px;border-radius:999px;font-family:Outfit;font-weight:600;font-size:.78rem;color:#5b6472;cursor:pointer;transition:all .18s;}'
+'.kp-seg button.on{background:#16233a;color:#fbf9f4;box-shadow:0 3px 10px rgba(22,35,58,.3);}'
+'.kp-btn{border:none;border-radius:12px;padding:10px 16px;font-family:Outfit;font-weight:800;font-size:.82rem;cursor:pointer;transition:transform .12s,box-shadow .15s;}'
+'.kp-btn:active{transform:scale(.96);}'
+'.kp-teal{background:linear-gradient(120deg,#0f766e,#14b8a6);color:#fff;box-shadow:0 6px 16px rgba(15,118,110,.35);}'
+'.kp-ink{background:#16233a;color:#fbf9f4;}'
+'.kp-ghost{background:#fffdf8;border:1.5px solid #d8d2c0;color:#16233a;}'
+'.kp-acc{font-size:.62rem;font-weight:800;padding:3px 9px;border-radius:999px;letter-spacing:.04em;}'
+'.kp-acc.high{background:#dcfce7;color:#166534;}'
+'.kp-acc.mid{background:#e2e8f0;color:#475569;}'
+'.kp-acc.low{background:#f3e8ff;color:#7e22ce;}'
+'.kp-monitor{display:flex;align-items:center;gap:14px;background:linear-gradient(120deg,#16233a,#1f3050 60%,#123c3a);border-radius:16px;padding:14px;color:#fbf9f4;margin-top:12px;box-shadow:inset 0 0 40px rgba(20,184,166,.15);}'
+'.kp-monitor .kp-grade{font-family:Fraunces,serif;font-weight:900;font-size:3rem;line-height:1;}'
+'.kp-mnum{font-family:IBM Plex Mono,monospace;font-weight:700;font-size:1.15rem;}'
+'.kp-tile{background:#fffdf8;border:1px solid #e6e0cf;border-radius:14px;padding:10px 12px;transition:transform .15s,box-shadow .15s;}'
+'.kp-tile:hover{transform:translateY(-2px);box-shadow:0 8px 18px rgba(22,35,58,.12);}'
+'.kp-tile .v{font-family:IBM Plex Mono,monospace;font-weight:700;font-size:1.25rem;color:#16233a;}'
+'.kp-tile .l{font-size:.66rem;font-weight:600;color:#6b7280;letter-spacing:.05em;text-transform:uppercase;}'
+'.kp-bar{height:6px;border-radius:6px;background:#ece7d8;margin-top:7px;overflow:hidden;}'
+'.kp-bar i{display:block;height:100%;border-radius:6px;transition:width .5s cubic-bezier(.2,.8,.2,1);}'
+'.kp-dot{width:8px;height:8px;border-radius:50%;display:inline-block;margin-right:5px;}'
+'.kp-pulse{animation:kpPulse 1.4s ease-in-out infinite;}'
+'@keyframes kpPulse{0%,100%{opacity:1;}50%{opacity:.35;}}'
+'.kp-ring{transform:rotate(-90deg);}'
+'.kp-ring circle{fill:none;stroke-width:8;stroke-linecap:round;}'
+'.kp-warn{border-radius:12px;padding:8px 10px;font-size:.74rem;font-weight:600;margin-top:6px;display:flex;gap:8px;align-items:flex-start;}'
+'.kp-warn.y{background:#fdf3e0;color:#92610a;border:1px solid #f0dcae;}'
+'.kp-warn.r{background:#fde8ec;color:#9f1239;border:1px solid #f5c2cd;}'
+'.kp-warn.g{background:#e5f5ec;color:#166534;border:1px solid #bfe6cf;}'
+'.kp-tabs{display:flex;gap:4px;border-bottom:2px solid #e6e0cf;margin:14px 0 12px;}'
+'.kp-tabs button{border:none;background:transparent;padding:9px 14px;font-family:Outfit;font-weight:800;font-size:.85rem;color:#8a8f9c;cursor:pointer;position:relative;}'
+'.kp-tabs button.on{color:#0f766e;}'
+'.kp-tabs button.on:after{content:"";position:absolute;left:10px;right:10px;bottom:-2px;height:3px;border-radius:3px;background:linear-gradient(90deg,#0f766e,#14b8a6);}'
+'.kp-method{display:flex;justify-content:space-between;align-items:center;background:#fffdf8;border:1px solid #e6e0cf;border-radius:12px;padding:9px 12px;margin-bottom:7px;font-size:.8rem;}'
+'.kp-method .mv{font-family:IBM Plex Mono,monospace;font-weight:700;}'
+'.kp-slider{width:100%;accent-color:#0f766e;}'
+'.kp-histlist{max-height:190px;overflow-y:auto;scrollbar-width:thin;scrollbar-color:#0f766e #ece7d8;border:1px solid #e6e0cf;border-radius:12px;background:#fffdf8;}'
+'.kp-histlist::-webkit-scrollbar{width:9px;}'
+'.kp-histlist::-webkit-scrollbar-track{background:#ece7d8;border-radius:9px;}'
+'.kp-histlist::-webkit-scrollbar-thumb{background:linear-gradient(180deg,#0f766e,#14b8a6);border-radius:9px;border:2px solid #fffdf8;}'
+'.kp-histlist::-webkit-scrollbar-thumb:hover{background:linear-gradient(180deg,#14b8a6,#2dd4bf);}'
+'.kp-hrow{display:flex;align-items:center;gap:8px;padding:8px 10px;border-bottom:1px dashed #e6e0cf;font-size:.76rem;}'
+'.kp-hrow:last-child{border-bottom:none;}'
+'.kp-note{font-family:Fraunces,serif;font-style:italic;font-size:.9rem;line-height:1.65;color:#334155;background:#fffdf8;border-left:4px solid #0f766e;border-radius:0 12px 12px 0;padding:12px 14px;white-space:pre-wrap;}'
+'.kp-reveal{opacity:0;transform:translateY(10px);animation:kpIn .5s forwards;}'
+'@keyframes kpIn{to{opacity:1;transform:none;}}'
+'.kp-src{font-size:.62rem;font-weight:700;padding:2px 8px;border-radius:6px;}'
+'.kp-src.auto{background:#e0f2f1;color:#0f766e;}'
+'.kp-src.tv{background:#cffafe;color:#0e7490;}'
+'.kp-src.analisa{background:#dcfce7;color:#166534;}'
+'.kp-src.manual{background:#fef3c7;color:#92610a;}'
+'.kp-src.cache{background:#e2e8f0;color:#475569;}'
+'.kp-src.est{background:#f3e8ff;color:#7e22ce;}'
+'.kp-fail{position:fixed;left:12px;right:12px;bottom:86px;z-index:99999;background:#fde8ec;color:#9f1239;border:1.5px solid #f5c2cd;border-radius:14px;padding:10px 14px;font-family:Outfit;font-size:.78rem;font-weight:700;box-shadow:0 10px 30px rgba(0,0,0,.4);}';
document.head.appendChild(st);
}
var sector='nonbank';
var tab='vitals';
var src='manual';
var undoSnap=null;var undoTimer=0;
var mountTries=0;
var hsel={};
var codeTimer=0;
var lastAutoCode='';
var crossWarn='';
var IDS=['kpPrice','kpEps','kpBvps','kpRev','kpNi','kpEq','kpDebt','kpCa','kpCl','kpShares','kpDiv','kpLoans','kpDep','kpNpl','kpCar','kpNim'];
function raw(){
var g=function(id){var e=document.getElementById(id);return e?num(e.value):0;};
return{price:g('kpPrice'),eps:g('kpEps'),bvps:g('kpBvps'),rev:g('kpRev'),ni:g('kpNi'),eq:g('kpEq'),debt:g('kpDebt'),ca:g('kpCa'),cl:g('kpCl'),shares:g('kpShares'),div:g('kpDiv'),loans:g('kpLoans'),dep:g('kpDep'),npl:g('kpNpl'),car:g('kpCar'),nim:g('kpNim')};
}
function assum(){
var g=function(id){var e=document.getElementById(id);return e?num(e.value):0;};
return{g:g('kpG'),r:g('kpR'),pe:g('kpPe')};
}
function compute(){
var r=raw();var a=assum();
var eps=r.eps>0?r.eps:(r.shares>0&&r.ni>0?r.ni*1000/r.shares:0);
var bvps=r.bvps>0?r.bvps:(r.shares>0&&r.eq>0?r.eq*1000/r.shares:0);
var per=eps>0&&r.price>0?r.price/eps:null;
var pbv=bvps>0&&r.price>0?r.price/bvps:null;
var roe=r.eq>0&&r.ni!==0?r.ni/r.eq*100:null;
var der=r.eq>0?r.debt/r.eq*100:null;
var npm=r.rev>0&&r.ni!==0?r.ni/r.rev*100:null;
var cr=r.cl>0?r.ca/r.cl:null;
var ldr=r.dep>0?r.loans/r.dep*100:null;
var v=[];
if(sector==='bank'){
v.push({k:'roe',lab:'ROE',val:roe,unit:'%',good:roe!=null&&roe>=15,warn:roe!=null&&roe>=10&&roe<15,dir:'high',max:30});
v.push({k:'nim',lab:'NIM',val:r.nim||null,unit:'%',good:r.nim>=4,warn:r.nim>=2.5&&r.nim<4,dir:'high',max:8});
v.push({k:'car',lab:'CAR',val:r.car||null,unit:'%',good:r.car>=18,warn:r.car>=14&&r.car<18,dir:'high',max:30});
v.push({k:'npl',lab:'NPL',val:r.npl||null,unit:'%',good:r.npl>0&&r.npl<=2.5,warn:r.npl>2.5&&r.npl<=4,dir:'low',max:8});
v.push({k:'ldr',lab:'LDR',val:ldr,unit:'%',good:ldr!=null&&ldr>=75&&ldr<=92,warn:ldr!=null&&ldr>92&&ldr<=100,dir:'range',max:120});
v.push({k:'per',lab:'PER',val:per,unit:'x',good:per!=null&&per>0&&per<=12,warn:per!=null&&per>12&&per<=18,dir:'low',max:30});
v.push({k:'pbv',lab:'PBV',val:pbv,unit:'x',good:pbv!=null&&pbv>0&&pbv<=2,warn:pbv!=null&&pbv>2&&pbv<=3.5,dir:'low',max:6});
}else{
v.push({k:'roe',lab:'ROE',val:roe,unit:'%',good:roe!=null&&roe>=15,warn:roe!=null&&roe>=10&&roe<15,dir:'high',max:40});
v.push({k:'npm',lab:'NPM',val:npm,unit:'%',good:npm!=null&&npm>=10,warn:npm!=null&&npm>=5&&npm<10,dir:'high',max:30});
v.push({k:'der',lab:'DER',val:der,unit:'%',good:der!=null&&der<=100,warn:der!=null&&der>100&&der<=200,dir:'low',max:300});
v.push({k:'cr',lab:'Current Ratio',val:cr,unit:'x',good:cr!=null&&cr>=1.5,warn:cr!=null&&cr>=1&&cr<1.5,dir:'high',max:3});
v.push({k:'per',lab:'PER',val:per,unit:'x',good:per!=null&&per>0&&per<=15,warn:per!=null&&per>15&&per<=25,dir:'low',max:40});
v.push({k:'pbv',lab:'PBV',val:pbv,unit:'x',good:pbv!=null&&pbv>0&&pbv<=3,warn:pbv!=null&&pbv>3&&pbv<=5,dir:'low',max:8});
}
var avail=0;var scoreSum=0;
for(var i=0;i<v.length;i++){
if(v[i].val!=null){avail++;scoreSum+=v[i].good?1:(v[i].warn?0.5:0);}
}
var score=avail>0?scoreSum/avail:null;
var grade=score==null?'–':score>=0.8?'A':score>=0.6?'B':score>=0.4?'C':'D';
var warns=[];
if(crossWarn)warns.push({t:'y',m:crossWarn});
if(src==='est')warns.push({t:'y',m:'🧪 Akurasi RENDAH: angka dari model asumsi sektor, bukan laporan riil — verifikasi KeyStat sebelum memutuskan.'});
if(src==='cache')warns.push({t:'y',m:'📚 Akurasi SEDANG: dari cache internal (snapshot) — cocokkan dengan laporan terbaru.'});
if(r.eps<=0&&r.ni<=0)warns.push({t:'r',m:'EPS / laba kosong atau nol — PER & valuasi tidak bisa dihitung. Isi dari KeyStat.'});
if(roe!=null&&roe>100)warns.push({t:'y',m:'ROE > 100% — cek satuan ekuitas (Miliar Rp) atau laba.'});
if(roe!=null&&roe<0)warns.push({t:'y',m:'ROE negatif — perusahaan rugi; PER tidak bermakna.'});
if(sector==='bank'&&der!=null&&der<100)warns.push({t:'y',m:'DER bank < 100% tidak wajar — bank memakai leverage tinggi; gunakan NIM/CAR/NPL.'});
if(sector==='nonbank'&&der!=null&&der>300)warns.push({t:'y',m:'DER > 300% — leverage sangat tinggi, cek utang.'});
if(r.ni>r.rev&&r.rev>0)warns.push({t:'r',m:'Laba > Revenue — mustahil; cek angka KeyStat.'});
if(cr!=null&&cr<1&&sector==='nonbank')warns.push({t:'y',m:'Current Ratio < 1 — liabilitas lancar melebihi aset lancar.'});
if(!warns.length)warns.push({t:'g',m:'Tidak ada anomaly terdeteksi. Angka konsisten secara internal.'});
var methods=[];
var g=a.g/100;var rr=a.r/100;
if(eps>0&&bvps>0)methods.push({k:'graham',lab:'📐 Graham Number',val:Math.sqrt(22.5*eps*bvps),w:sector==='bank'?0.15:0.25});
if(eps>0)methods.push({k:'pe',lab:'📈 P/E Relatif ('+f1(a.pe)+'x)',val:a.pe*eps,w:0.25});
if(eps>0&&a.g>0)methods.push({k:'peg',lab:'🚀 PEG wajar (PEG=1)',val:a.g*eps,w:sector==='bank'?0:0.15});
if(r.div>0&&rr>g)methods.push({k:'ddm',lab:'💰 DDM (dividen)',val:r.div*(1+g)/(rr-g),w:0.2});
if(eps>0&&rr>g){var fcf=eps*0.7;methods.push({k:'dcf',lab:'🏦 DCF Gordon (FCF 70%)',val:fcf*(1+g)/(rr-g),w:sector==='bank'?0:0.15});}
if(sector==='bank'&&roe!=null&&bvps>0&&rr>g){var jpb=(roe/100-g)/(rr-g);methods.push({k:'jpbv',lab:'🏛 PBV Wajar (justified)',val:jpb*bvps,w:0.35});}
var tw=0;for(var m=0;m<methods.length;m++)tw+=methods[m].w;
var comp=null;
if(tw>0){var s=0;for(var m2=0;m2<methods.length;m2++)s+=methods[m2].val*methods[m2].w;comp=s/tw;}
var mos=comp!=null&&comp>0&&r.price>0?(comp-r.price)/comp*100:null;
var sens=[];
var gs=[a.g-3,a.g,a.g+3];
for(var sI=0;sI<3;sI++){
var gg=gs[sI]/100;var ms=[];
if(eps>0&&bvps>0)ms.push({v:Math.sqrt(22.5*eps*bvps),w:0.25});
if(eps>0)ms.push({v:a.pe*eps,w:0.25});
if(r.div>0&&rr>gg)ms.push({v:r.div*(1+gg)/(rr-gg),w:0.25});
if(eps>0&&rr>gg)ms.push({v:eps*0.7*(1+gg)/(rr-gg),w:0.25});
var t2=0;for(var q=0;q<ms.length;q++)t2+=ms[q].w;
var c2=null;if(t2>0){var s2=0;for(var q2=0;q2<ms.length;q2++)s2+=ms[q2].v*ms[q2].w;c2=s2/t2;}
sens.push({g:gs[sI],val:c2});
}
return{r:r,a:a,eps:eps,bvps:bvps,v:v,score:score,grade:grade,warns:warns,methods:methods,comp:comp,mos:mos,sens:sens};
}
function statusColor(v){
if(v.val==null)return '#9aa9a2';
if(v.good)return '#16a34a';
if(v.warn)return '#d97706';
return '#e11d48';
}
function barWidth(v){
if(v.val==null)return 0;
var x=Math.abs(v.val)/v.max*100;
if(x>100)x=100;
if(v.dir==='low')x=100-x;
return x;
}
function tween(el,to,dec){
if(!el)return;
var from=el._cur||0;
el._cur=to;
var t0=performance.now();
function step(t){
var p=Math.min(1,(t-t0)/450);
var e=1-Math.pow(1-p,3);
var val=from+(to-from)*e;
el.innerText=dec?val.toFixed(1):Math.round(val);
if(p<1)requestAnimationFrame(step);
}
requestAnimationFrame(step);
}
function saveSession(){
var ce=document.getElementById('kpCode');
saveLS('klinikpro_session',{code:ce?ce.value:'',sector:sector,src:src,raw:raw(),assum:assum()});
}
function render(){
var c=compute();
var mon=document.getElementById('kpMonitor');
if(mon){
var gcol=c.grade==='A'?'#4ade80':c.grade==='B'?'#2dd4bf':c.grade==='C'?'#fbbf24':c.grade==='D'?'#fb7185':'#9aa9a2';
var circ=2*Math.PI*30;
var off=circ*(1-(c.score!=null?c.score:0));
var vcol=c.mos!=null&&c.mos>=20?'#4ade80':c.mos!=null&&c.mos>=0?'#fbbf24':'#fb7185';
var accLab=ACC==='high'?'🎯 TINGGI':ACC==='mid'?'🎯 SEDANG':'🎯 RENDAH';
mon.innerHTML='<svg class="kp-ring" width="74" height="74" viewBox="0 0 74 74"><circle cx="37" cy="37" r="30" stroke="rgba(251,249,244,.15)"/><circle cx="37" cy="37" r="30" stroke="'+gcol+'" stroke-dasharray="'+circ.toFixed(1)+'" stroke-dashoffset="'+off.toFixed(1)+'" style="transition:stroke-dashoffset .6s;"/></svg>'
+'<div style="flex:1;"><div style="display:flex;align-items:baseline;gap:10px;flex-wrap:wrap;"><span class="kp-grade" style="color:'+gcol+'">'+c.grade+'</span><span class="kp-mnum" id="kpScoreNum">0</span><span style="font-size:.66rem;opacity:.7;">/100</span><span class="kp-acc '+ACC+'">'+accLab+'</span></div>'
+'<div style="font-size:.7rem;opacity:.85;margin-top:2px;">'+(c.grade==='–'?'Isi data KeyStat dulu untuk menilai.':c.grade==='A'?'Fundamental sangat sehat.':c.grade==='B'?'Sehat dengan catatan.':c.grade==='C'?'Perlu perhatian.':'Berisiko — hindari.')+'</div></div>'
+'<div style="text-align:right;"><div style="font-size:.62rem;opacity:.7;letter-spacing:.06em;">MARGIN OF SAFETY</div><div class="kp-mnum" style="color:'+vcol+'"><span id="kpMosNum">0</span>%</div><div style="font-size:.66rem;opacity:.8;">fair '+fmt(c.comp)+'</div></div>';
tween(document.getElementById('kpScoreNum'),c.score!=null?Math.round(c.score*100):0,false);
tween(document.getElementById('kpMosNum'),c.mos!=null?c.mos:0,true);
}
var vg=document.getElementById('kpVitals');
if(vg){
var h='';
for(var i=0;i<c.v.length;i++){
var v=c.v[i];var col=statusColor(v);
h+='<div class="kp-tile kp-reveal" style="animation-delay:'+(i*0.05)+'s">';
h+='<div class="l"><span class="kp-dot'+(v.warn?' kp-pulse':'')+'" style="background:'+col+'"></span>'+v.lab+'</div>';
h+='<div class="v">'+f1(v.val)+'<span style="font-size:.7rem;color:#8a8f9c;"> '+v.unit+'</span></div>';
h+='<div class="kp-bar"><i style="width:'+barWidth(v)+'%;background:'+col+'"></i></div>';
h+='<div style="font-size:.64rem;color:#8a8f9c;margin-top:4px;">'+(v.val==null?'Belum ada data':v.good?'Sehat':v.warn?'Waspada':'Perhatian')+'</div>';
h+='</div>';
}
vg.innerHTML=h;
}
var wn=document.getElementById('kpWarns');
if(wn){
var wh='';
for(var w=0;w<c.warns.length;w++){wh+='<div class="kp-warn '+c.warns[w].t+'">'+(c.warns[w].t==='r'?'🔴':c.warns[w].t==='y'?'🟡':'🟢')+'<span>'+c.warns[w].m+'</span></div>';}
wn.innerHTML=wh;
}
var me=document.getElementById('kpMethods');
if(me){
var mh='';
if(!c.methods.length)mh='<div style="font-size:.78rem;color:#8a8f9c;">Isi EPS / BVPS / dividen untuk menghitung valuasi.</div>';
for(var m=0;m<c.methods.length;m++){
var mm=c.methods[m];
var rel=c.r.price>0?(mm.val-c.r.price)/c.r.price*100:null;
var mcol=rel!=null&&rel>0?'#16a34a':'#e11d48';
mh+='<div class="kp-method"><span>'+mm.lab+'</span><span class="mv" style="color:'+mcol+'">'+fmt(mm.val)+' <span style="font-size:.66rem;color:#8a8f9c;">('+(rel!=null?(rel>=0?'+':'')+f1(rel)+'%':'-')+')</span></span></div>';
}
if(c.comp!=null){
var vcol2=c.mos!=null&&c.mos>=20?'#16a34a':c.mos!=null&&c.mos>=0?'#d97706':'#e11d48';
mh+='<div class="kp-method" style="border:2px solid '+vcol2+';background:#fff;"><span style="font-weight:800;">🎯 Composite Fair Value</span><span class="mv" style="color:'+vcol2+';font-size:1rem;">'+fmt(c.comp)+'</span></div>';
mh+='<div style="font-size:.72rem;font-weight:700;color:'+vcol2+';margin-top:4px;">'+(c.mos!=null&&c.mos>=30?'🟢 UNDERVALUED dalam — zona akumulasi.':c.mos!=null&&c.mos>=10?'🟡 UNDERVALUED wajar — boleh cicil.':c.mos!=null&&c.mos>=0?'🟠 FAIR — tunggu diskon.':'🔴 OVERVALUED — jangan kejar.')+'</div>';
}
me.innerHTML=mh;
}
var sv=document.getElementById('kpSens');
if(sv){
var sh='<div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px;">';
for(var s=0;s<c.sens.length;s++){
var ss=c.sens[s];
var lbl=s===0?'Pesimis':s===1?'Basis':'Optimis';
sh+='<div class="kp-tile" style="text-align:center;"><div class="l">'+lbl+' g='+f1(ss.g)+'%</div><div class="v" style="font-size:1rem;">'+fmt(ss.val)+'</div></div>';
}
sh+='</div>';
sv.innerHTML=sh;
}
var ch=document.getElementById('kpChart');
if(ch&&c.methods.length){
var W=300;var rowH=26;var H=c.methods.length*rowH+40;
var maxV=c.r.price;
for(var b=0;b<c.methods.length;b++){if(c.methods[b].val>maxV)maxV=c.methods[b].val;}
if(c.comp!=null&&c.comp>maxV)maxV=c.comp;
maxV=maxV*1.1||1;
var svg='<svg viewBox="0 0 '+W+' '+H+'" style="width:100%;height:'+H+'px;display:block;">';
for(var b2=0;b2<c.methods.length;b2++){
var y=b2*rowH+14;
var wv=c.methods[b2].val/maxV*(W-90);
var lab=c.methods[b2].lab;
var clean='';
for(var L=0;L<lab.length;L++){var ch2=lab.charAt(L);if((ch2>='A'&&ch2<='Z')||(ch2>='a'&&ch2<='z')||(ch2>='0'&&ch2<='9')||ch2===' ')clean+=ch2;}
clean=clean.slice(0,14);
svg+='<text x="0" y="'+(y+4)+'" font-size="8" fill="#5b6472" font-family="Outfit">'+clean+'</text>';
svg+='<rect x="90" y="'+(y-6)+'" width="'+wv.toFixed(1)+'" height="12" rx="6" fill="url(#kpGrad)"/>';
svg+='<text x="'+(92+wv).toFixed(1)+'" y="'+(y+4)+'" font-size="8" fill="#16233a" font-family="IBM Plex Mono">'+fmt(c.methods[b2].val)+'</text>';
}
var px=c.r.price/maxV*(W-90)+90;
svg+='<line x1="'+px.toFixed(1)+'" x2="'+px.toFixed(1)+'" y1="4" y2="'+(H-24)+'" stroke="#e11d48" stroke-width="2" stroke-dasharray="4 3"/>';
svg+='<text x="'+px.toFixed(1)+'" y="'+(H-10)+'" font-size="8" fill="#e11d48" text-anchor="middle" font-family="IBM Plex Mono">harga '+fmt(c.r.price)+'</text>';
svg+='<defs><linearGradient id="kpGrad" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#0f766e"/><stop offset="1" stop-color="#14b8a6"/></linearGradient></defs>';
svg+='</svg>';
ch.innerHTML=svg;
}
var srcB=document.getElementById('kpSrc');
if(srcB){
srcB.className='kp-src '+src;
srcB.innerText=src==='tv'?'📈 TradingView':src==='auto'?'📡 Yahoo crumb':src==='analisa'?'📡 Analisa':src==='cache'?'📚 Cache':src==='est'?'🧪 Estimasi':'✏️ Manual';
}
var ag=document.getElementById('kpGVal');if(ag)ag.innerText=f1(c.a.g)+'%';
var ar=document.getElementById('kpRVal');if(ar)ar.innerText=f1(c.a.r)+'%';
var ap=document.getElementById('kpPeVal');if(ap)ap.innerText=f1(c.a.pe)+'x';
saveSession();
}
function setSector(s){
sector=s;
var nb=document.getElementById('kpNonBank');
var bk=document.getElementById('kpBank');
if(nb)nb.style.display=s==='nonbank'?'grid':'none';
if(bk)bk.style.display=s==='bank'?'grid':'none';
var b1=document.getElementById('kpSegNB');var b2=document.getElementById('kpSegBK');
if(b1)b1.className=s==='nonbank'?'on':'';
if(b2)b2.className=s==='bank'?'on':'';
var r=raw();
var price=r.price>0?r.price:1000;
var filled=ensureFull(r,price,sector,defaults(sector));
fillRaw(filled);
render();
}
function setTab(t){
tab=t;
var v=document.getElementById('kpPaneVitals');
var u=document.getElementById('kpPaneValuasi');
if(v)v.style.display=t==='vitals'?'block':'none';
if(u)u.style.display=t==='valuasi'?'block':'none';
var t1=document.getElementById('kpTabV');var t2=document.getElementById('kpTabU');
if(t1)t1.className=t==='vitals'?'on':'';
if(t2)t2.className=t==='valuasi'?'on':'';
render();
}
async function bridgeGet(param,val){
if(typeof GAS_PROXY==='undefined'||!GAS_PROXY)return null;
for(var attempt=0;attempt<2;attempt++){
try{
var r=await fetch(GAS_PROXY+'?'+param+'='+encodeURIComponent(val));
if(!r.ok)continue;
var j=JSON.parse(await r.text());
if(j&&j.error)continue;
return j;
}catch(e){}
}
return null;
}
async function autoFill(){
var codeEl=document.getElementById('kpCode');
var code=(codeEl?codeEl.value:'').toUpperCase().replace(/[^A-Z0-9]/g,'').slice(0,6);
if(codeEl)codeEl.value=code;
if(!code){toast('Isi kode saham dulu.');return;}
lastAutoCode=code;
crossWarn='';
var btn=document.getElementById('kpAuto');
if(btn){btn.disabled=true;btn.innerText='Mengambil...';}
var price=(typeof cachePrice==='function'&&cachePrice(code))||0;
if(!price&&window.SW){try{var cd=await SW.candle(code,'1y');var A=SW.arrays(cd);price=A.c[A.c.length-1];}catch(e2){}}
if(!price)price=1000;
var rat=defaults(sector);
var money={};
var ACCset='low';
var rr=RATIO[code];
if(rr){
if(rr.pe>0)rat.per=rr.pe;
if(rr.pbv>0)rat.pbv=rr.pbv;
if(rr.roe!==0)rat.roe=rr.roe;
if(rr.divY!=null)rat.divY=rr.divY;
ACCset='mid';
}
var base=CACHE[code];
if(base){
if(base.eps>0)rat.per=price/base.eps;
if(base.bvps>0)rat.pbv=price/base.bvps;
if(base.eq>0&&base.ni!==0)rat.roe=base.ni/base.eq*100;
if(base.eq>0)rat.der=base.debt/base.eq*100;
if(base.div>0)rat.divY=base.div/price*100;
money={rev:base.rev,ni:base.ni,eq:base.eq,debt:base.debt,ca:base.ca,cl:base.cl,shares:base.shares};
ACCset='mid';
}
var dom=sanity(domRatios());
var domHas=false;
for(var dk in dom){if(dom[dk]!=null){domHas=true;break;}}
if(domHas){
if(dom.per>0)rat.per=dom.per;
if(dom.pbv>0)rat.pbv=dom.pbv;
if(dom.roe!=null&&dom.roe!==0)rat.roe=dom.roe;
if(dom.der!=null)rat.der=dom.der;
if(dom.eps>0)rat.eps=dom.eps;
if(dom.divY!=null)rat.divY=dom.divY;
if(dom.cr>0)rat.cr=dom.cr;
if(dom.rev!=null)money.rev=dom.rev;
if(dom.ni!=null)money.ni=dom.ni;
ACCset='high';
}
var fj=await bridgeGet('fund',code+'.JK');
var fund=normFund(unwrap(fj));
if(fund){
var fs=sanity(fund);
if(fs.per>0)rat.per=fs.per;
if(fs.pbv>0)rat.pbv=fs.pbv;
if(fs.roe!=null&&fs.roe!==0)rat.roe=fs.roe;
if(fs.der!=null)rat.der=fs.der;
if(fs.eps>0)rat.eps=fs.eps;
if(fs.bvps>0)rat.bvps=fs.bvps;
if(fs.divY!=null)rat.divY=fs.divY;
if(fs.cr>0)rat.cr=fs.cr;
if(fs.rev!=null)money.rev=fs.rev;
if(fs.ni!=null)money.ni=fs.ni;
if(fs.eq!=null)money.eq=fs.eq;
if(fs.debt!=null)money.debt=fs.debt;
if(fs.ca!=null)money.ca=fs.ca;
if(fs.cl!=null)money.cl=fs.cl;
if(fs.shares!=null)money.shares=fs.shares;
ACCset='high';
}
var tj=await bridgeGet('tv',code);
var tv=normTV(unwrap(tj));
var tvOk=false;
if(tv){
var ts=sanity(tv);
if(ts.per>0||ts.pbv>0||ts.eps>0)tvOk=true;
if(tvOk){
if(ts.per>0){
if(rat.per>0&&Math.abs(ts.per-rat.per)/rat.per>0.15)crossWarn='⚖️ PER TradingView ('+f1(ts.per)+') beda >15% dengan sumber lain ('+f1(rat.per)+') — cek periode laporan.';
rat.per=ts.per;
}
if(ts.pbv>0)rat.pbv=ts.pbv;
if(ts.roe!=null&&ts.roe!==0)rat.roe=ts.roe;
if(ts.der!=null)rat.der=ts.der;
if(ts.eps>0)rat.eps=ts.eps;
if(ts.bvps>0)rat.bvps=ts.bvps;
if(ts.divY!=null)rat.divY=ts.divY;
if(ts.cr>0)rat.cr=ts.cr;
if(ts.rev!=null)money.rev=ts.rev;
if(ts.ni!=null)money.ni=ts.ni;
if(ts.eq!=null)money.eq=ts.eq;
if(ts.debt!=null)money.debt=ts.debt;
if(ts.ca!=null)money.ca=ts.ca;
if(ts.cl!=null)money.cl=ts.cl;
if(ts.shares!=null)money.shares=ts.shares;
ACCset='high';
}
}
rat=sanity(rat);
var r={price:price,eps:0,bvps:0,rev:0,ni:0,eq:0,debt:0,ca:0,cl:0,shares:0,div:0,loans:0,dep:0,npl:0,car:0,nim:0};
if(base){r.eps=base.eps;r.bvps=base.bvps;r.div=base.div;}
if(rat.eps>0)r.eps=rat.eps;
if(rat.bvps>0)r.bvps=rat.bvps;
if(money.rev)r.rev=money.rev;
if(money.ni)r.ni=money.ni;
if(money.eq)r.eq=money.eq;
if(money.debt)r.debt=money.debt;
if(money.ca)r.ca=money.ca;
if(money.cl)r.cl=money.cl;
if(money.shares)r.shares=money.shares;
r=ensureFull(r,price,sector,rat);
fillRaw(r);
ACC=ACCset;
src=tvOk?'tv':fund?'auto':domHas?'analisa':ACCset==='mid'?'cache':'est';
if(btn){btn.disabled=false;btn.innerText='🔄 Isi Otomatis';}
toast(src==='tv'?'📈 '+code+' dari TradingView (akurasi TINGGI).':src==='auto'?'📡 '+code+' dari Yahoo crumb (akurasi TINGGI).':src==='analisa'?'📡 '+code+' dari kartu Analisa (akurasi TINGGI).':src==='cache'?'📚 '+code+' dari cache (akurasi SEDANG).':'🧪 '+code+' estimasi model (akurasi RENDAH) — verifikasi KeyStat.');
render();
}
function hist(){var a=lsJSON('klinikpro_hist',[]);return Array.isArray(a)?a:[];}
function saveHist(a){saveLS('klinikpro_hist',a);}
function renderHist(){
var box=document.getElementById('kpHistList');
if(!box)return;
var h=hist();
var nsel=Object.keys(hsel).length;
var out='';
if(nsel>0){
out+='<div class="kp-hrow" style="background:#fdf3e0;"><span style="font-weight:800;color:#92610a;">'+nsel+' dipilih</span><button class="kp-btn kp-ghost" style="padding:5px 10px;margin-left:auto;" onclick="KLINIKPRO.hbulk()">🗑 Hapus</button><button class="kp-btn kp-ghost" style="padding:5px 10px;" onclick="KLINIKPRO.hclear()">✕</button></div>';
}
if(!h.length)out+='<div class="kp-hrow" style="color:#8a8f9c;">Belum ada snapshot. Tekan 💾 Simpan Snapshot.</div>';
for(var i=0;i<h.length;i++){
var s=h[i];
out+='<div class="kp-hrow">';
out+='<input type="checkbox" class="kp-in" '+(hsel[i]?'checked':'')+' onchange="KLINIKPRO.hsel('+i+',this.checked)" style="width:18px;height:18px;margin-top:0;padding:0;">';
out+='<span style="flex:1;"><strong>'+s.code+'</strong> <span style="color:#0f766e;font-weight:800;">'+s.grade+'</span> <span style="color:#8a8f9c;">'+new Date(s.t).toLocaleDateString('id-ID')+'</span> <span style="color:#8a8f9c;">MOS '+(s.mos!=null?f1(s.mos)+'%':'-')+'</span></span>';
out+='<button class="kp-btn kp-ghost" style="padding:4px 8px;" onclick="KLINIKPRO.hload('+i+')">📂</button>';
out+='<button class="kp-btn kp-ghost" style="padding:4px 8px;" onclick="KLINIKPRO.hdel('+i+')">🗑</button>';
out+='</div>';
}
box.innerHTML=out;
}
function showUndo(label){
var bar=document.getElementById('kpUndo');
if(!bar)return;
bar.style.display='flex';
bar.innerHTML='<span style="font-size:.74rem;color:#92610a;">⚠ '+label+'</span><button class="kp-btn kp-ghost" style="padding:6px 10px;" onclick="KLINIKPRO.undo()">↩ Undo</button>';
clearTimeout(undoTimer);
undoTimer=setTimeout(function(){bar.style.display='none';undoSnap=null;},9000);
}
function findTab(){
var t=document.getElementById('tab-clinic');
if(t)return t;
var titles=document.querySelectorAll('.card-title');
for(var i=0;i<titles.length;i++){
var tx=(titles[i].innerText||'').toUpperCase();
if(tx.indexOf('KLINIK SAHAM')>=0){
var c=titles[i].closest('.card');
if(c&&c.parentElement)return c.parentElement;
}
}
return null;
}
function failLoud(msg){
var old=document.getElementById('kpFail');
if(old)old.remove();
var d=document.createElement('div');
d.id='kpFail';d.className='kp-fail';
d.innerText='🩺 Klinik Pro gagal mount: '+msg;
document.body.appendChild(d);
if(typeof toast==='function')toast('🩺 Klinik Pro gagal mount: '+msg);
}
function fillRaw(r){
var map={kpPrice:'price',kpEps:'eps',kpBvps:'bvps',kpRev:'rev',kpNi:'ni',kpEq:'eq',kpDebt:'debt',kpCa:'ca',kpCl:'cl',kpShares:'shares',kpDiv:'div',kpLoans:'loans',kpDep:'dep',kpNpl:'npl',kpCar:'car',kpNim:'nim'};
for(var k in map){
var e=document.getElementById(k);
if(!e)continue;
var v=r[map[k]];
e.value=(v!=null&&isFinite(v)&&v!==0)?(Math.round(v*100)/100):'';
}
}
function seed(){
var s=lsJSON('klinikpro_session',null);
var ce=document.getElementById('kpCode');
if(s&&s.raw){
if(ce)ce.value=s.code||'';
fillRaw(s.raw);
sector=s.sector||'nonbank';
src=s.src||'manual';
ACC=src==='tv'||src==='auto'||src==='analisa'?'high':src==='cache'?'mid':'low';
if(s.assum){
var g=document.getElementById('kpG');if(g)g.value=s.assum.g;
var r=document.getElementById('kpR');if(r)r.value=s.assum.r;
var p=document.getElementById('kpPe');if(p)p.value=s.assum.pe;
}
var anyEmpty=false;
for(var i=0;i<IDS.length;i++){var e=document.getElementById(IDS[i]);if(e&&e.value==='')anyEmpty=true;}
if(anyEmpty){var rr=raw();var filled=ensureFull(rr,rr.price>0?rr.price:1000,sector,defaults(sector));fillRaw(filled);}
}else{
if(ce)ce.value='BBCA';
var b=CACHE.BBCA;
var r2={price:6000,eps:b.eps,bvps:b.bvps,rev:b.rev,ni:b.ni,eq:b.eq,debt:b.debt,ca:b.ca,cl:b.cl,shares:b.shares,div:b.div,loans:0,dep:0,npl:0,car:0,nim:0};
r2=ensureFull(r2,6000,'nonbank',defaults('nonbank'));
fillRaw(r2);
src='cache';ACC='mid';
}
}
function mount(){
if(document.getElementById('klinikproCard'))return;
var tabEl=findTab();
if(!tabEl){
mountTries++;
if(mountTries<10){setTimeout(mount,800);return;}
failLoud('kontainer tab Klinik tidak ditemukan.');
return;
}
inject();
var card=document.createElement('div');
card.className='card';card.id='klinikproCard';
card.style.background='transparent';card.style.border='none';card.style.boxShadow='none';card.style.padding='0';
var h='<div class="kp-paper">';
h+='<div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;">';
h+='<div><div class="kp-h">🩺 Klinik Pro</div><div class="kp-sub">Rekam medis & valuasi emiten</div></div>';
h+='<svg class="kp-ekg" viewBox="0 0 110 34"><path d="M0 17 L18 17 L24 17 L28 6 L33 28 L38 12 L42 17 L60 17 L66 17 L70 8 L75 26 L80 14 L84 17 L110 17"/></svg>';
h+='</div>';
h+='<div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-top:12px;">';
h+='<input id="kpCode" class="kp-in" style="width:100px;margin-top:0;" placeholder="KODE" maxlength="6">';
h+='<button class="kp-btn kp-teal" id="kpAuto" onclick="KLINIKPRO.auto()">🔄 Isi Otomatis</button>';
h+='<span class="kp-seg"><button id="kpSegNB" class="on">Non-Bank</button><button id="kpSegBK">Bank</button></span>';
h+='<label style="display:flex;gap:5px;align-items:center;font-size:.68rem;color:#5b6472;font-weight:600;"><input type="checkbox" id="kpAutoOn" class="kp-in" checked style="width:16px;height:16px;margin-top:0;padding:0;"> ⚡ Auto-isi</label>';
h+='<span id="kpSrc" class="kp-src manual">✏️ Manual</span>';
h+='</div>';
h+='<div class="kp-monitor" id="kpMonitor"></div>';
h+='<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px;">';
h+='<button class="kp-btn kp-ink" onclick="KLINIKPRO.save()">💾 Simpan Snapshot</button>';
h+='<button class="kp-btn kp-ghost" onclick="KLINIKPRO.ai()">🧠 Opini Dokter</button>';
h+='<button class="kp-btn kp-ghost" onclick="KLINIKPRO.copy()">📋 Salin</button>';
h+='</div>';
h+='<div class="kp-tabs"><button id="kpTabV" class="on">🫀 Vitals</button><button id="kpTabU">💎 Valuasi</button></div>';
h+='<div id="kpPaneVitals"><div class="kp-grid" id="kpVitals"></div><div id="kpWarns"></div></div>';
h+='<div id="kpPaneValuasi" style="display:none;">';
h+='<div class="kp-sub" style="margin-bottom:6px;">Asumsi — geser untuk sensitivitas</div>';
h+='<div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:10px;">';
h+='<div><div class="kp-lab"><span>Growth g</span><span id="kpGVal">8%</span></div><input id="kpG" type="range" min="0" max="25" step="0.5" value="8" class="kp-slider"></div>';
h+='<div><div class="kp-lab"><span>Discount r</span><span id="kpRVal">10%</span></div><input id="kpR" type="range" min="6" max="18" step="0.5" value="10" class="kp-slider"></div>';
h+='<div><div class="kp-lab"><span>PER historis</span><span id="kpPeVal">15x</span></div><input id="kpPe" type="range" min="5" max="40" step="0.5" value="15" class="kp-slider"></div>';
h+='</div>';
h+='<div id="kpMethods" style="margin-top:12px;"></div>';
h+='<div class="kp-sub" style="margin:12px 0 6px;">Sensitivitas growth</div><div id="kpSens"></div>';
h+='<div class="kp-sub" style="margin:12px 0 6px;">Peta harga wajar vs harga sekarang</div><div id="kpChart"></div>';
h+='</div>';
h+='<div class="kp-sub" style="margin:16px 0 6px;">✏️ Edit chart — ketuk kolom lalu ketik; manual selalu menang</div>';
h+='<div class="kp-grid" id="kpShared">';
var sf=[['kpPrice','Harga','Rp'],['kpEps','EPS TTM','Rp'],['kpBvps','BVPS','Rp'],['kpNi','Laba Bersih','Miliar'],['kpEq','Ekuitas','Miliar'],['kpShares','Lembar Saham','Juta'],['kpDiv','Dividen/thn','Rp']];
for(var f=0;f<sf.length;f++){
h+='<div><div class="kp-lab"><span>'+sf[f][1]+'</span><span class="kp-unit">'+sf[f][2]+'</span></div><input id="'+sf[f][0]+'" type="text" inputmode="decimal" class="kp-in" placeholder="0"></div>';
}
h+='</div>';
h+='<div class="kp-grid" id="kpNonBank" style="margin-top:10px;">';
var nf=[['kpRev','Revenue','Miliar'],['kpDebt','Utang Berbunga','Miliar'],['kpCa','Aset Lancar','Miliar'],['kpCl','Liabilitas Lancar','Miliar']];
for(var g=0;g<nf.length;g++){
h+='<div><div class="kp-lab"><span>'+nf[g][1]+'</span><span class="kp-unit">'+nf[g][2]+'</span></div><input id="'+nf[g][0]+'" type="text" inputmode="decimal" class="kp-in" placeholder="0"></div>';
}
h+='</div>';
h+='<div class="kp-grid" id="kpBank" style="display:none;margin-top:10px;">';
var bf=[['kpLoans','Kredit','Miliar'],['kpDep','Dana Pihak Ketiga','Miliar'],['kpNpl','NPL','%'],['kpCar','CAR','%'],['kpNim','NIM','%']];
for(var b=0;b<bf.length;b++){
h+='<div><div class="kp-lab"><span>'+bf[b][1]+'</span><span class="kp-unit">'+bf[b][2]+'</span></div><input id="'+bf[b][0]+'" type="text" inputmode="decimal" class="kp-in" placeholder="0"></div>';
}
h+='</div>';
h+='<div class="kp-sub" style="margin:16px 0 6px;">🗂 Riwayat snapshot</div>';
h+='<div class="kp-histlist" id="kpHistList"></div>';
h+='<div id="kpUndo" style="display:none;gap:8px;align-items:center;margin-top:8px;"></div>';
h+='<div id="kpNote" style="margin-top:10px;"></div>';
h+='<div style="font-size:.64rem;color:#9aa9a2;margin-top:10px;line-height:1.6;">Sumber: TradingView bridge → Yahoo crumb bridge → kartu Analisa → cache → estimasi berlabel. <strong>Manual override selalu menang.</strong> Bukan rekomendasi beli.</div>';
h+='</div>';
card.innerHTML=h;
tabEl.insertBefore(card,tabEl.firstChild);
if(!document.getElementById('klinikproCard')||!document.getElementById('klinikproCard').parentElement){
failLoud('kartu tersisip tetapi tidak terverifikasi di DOM.');
return;
}
document.getElementById('kpSegNB').addEventListener('click',function(){setSector('nonbank');});
document.getElementById('kpSegBK').addEventListener('click',function(){setSector('bank');});
document.getElementById('kpTabV').addEventListener('click',function(){setTab('vitals');});
document.getElementById('kpTabU').addEventListener('click',function(){setTab('valuasi');});
function onEdit(e){
var t=e.target;
if(!t)return;
if(t.id==='kpCode'){
t.value=t.value.toUpperCase();
var on=document.getElementById('kpAutoOn');
if(on&&on.checked){
clearTimeout(codeTimer);
codeTimer=setTimeout(function(){
var c=t.value.replace(/[^A-Z0-9]/g,'');
if(c.length>=4&&c!==lastAutoCode)autoFill();
},700);
}
return;
}
if(t.classList&&t.classList.contains('kp-slider')){render();return;}
if(t.classList&&t.classList.contains('kp-in')){src='manual';render();}
}
card.addEventListener('input',onEdit);
card.addEventListener('change',onEdit);
for(var ii=0;ii<IDS.length;ii++){
(function(id){
var el=document.getElementById(id);
if(!el)return;
el.addEventListener('input',function(){src='manual';render();});
el.addEventListener('change',function(){src='manual';render();});
})(IDS[ii]);
}
seed();
setSector(sector);
setTab('vitals');
renderHist();
render();
if(typeof toast==='function')toast('🩺 Klinik Pro siap — sumber TradingView/Yahoo crumb');
}
window.KLINIKPRO={
auto:autoFill,
sector:setSector,
tab:setTab,
render:render,
manual:function(){src='manual';render();},
save:function(){
var c=compute();
var codeEl=document.getElementById('kpCode');
var code=(codeEl?codeEl.value:'').toUpperCase()||'-';
var h=hist();
h.unshift({t:Date.now(),code:code,sector:sector,grade:c.grade,score:c.score,comp:c.comp,mos:c.mos,raw:c.r});
if(h.length>12)h=h.slice(0,12);
saveHist(h);
hsel={};
renderHist();
toast('💾 Snapshot '+code+' ('+c.grade+') tersimpan.');
},
hsel:function(i,on){if(on)hsel[i]=true;else delete hsel[i];renderHist();},
hclear:function(){hsel={};renderHist();},
hbulk:function(){
var h=hist();
var idx=Object.keys(hsel).map(function(x){return parseInt(x,10);}).sort(function(a,b){return b-a;});
if(!idx.length)return;
undoSnap=h.slice();
for(var i=0;i<idx.length;i++){h.splice(idx[i],1);}
saveHist(h);hsel={};renderHist();
showUndo(idx.length+' snapshot dihapus.');
},
hload:function(i){
var h=hist();var s=h[i];
if(!s)return;
fillRaw(s.raw);
var ce=document.getElementById('kpCode');if(ce)ce.value=s.code;
setSector(s.sector||'nonbank');
src='manual';
toast('📂 Snapshot '+s.code+' dimuat.');
render();
},
hdel:function(i){
var h=hist();
if(!h[i])return;
undoSnap=h.slice();
var code=h[i].code;
h.splice(i,1);saveHist(h);hsel={};renderHist();
showUndo('Snapshot '+code+' dihapus.');
},
undo:function(){
if(!undoSnap){toast('Tidak ada yang bisa di-undo.');return;}
saveHist(undoSnap);undoSnap=null;
var bar=document.getElementById('kpUndo');if(bar)bar.style.display='none';
hsel={};renderHist();toast('↩ Undo berhasil.');
},
ai:async function(){
var c=compute();
var note=document.getElementById('kpNote');
if(!note)return;
note.innerHTML='<div class="kp-note">🩺 Dokter sedang memeriksa...</div>';
var codeEl=document.getElementById('kpCode');
var code=(codeEl?codeEl.value:'').toUpperCase()||'-';
var L=[];
L.push('Saham '+code+' sektor '+sector+'. Grade '+c.grade+' skor '+(c.score!=null?Math.round(c.score*100):0)+'/100. Akurasi data: '+ACC+'.');
for(var i=0;i<c.v.length;i++){L.push(c.v[i].lab+' '+f1(c.v[i].val)+c.v[i].unit);}
if(c.comp!=null)L.push('Composite fair value '+fmt(c.comp)+' vs harga '+fmt(c.r.price)+' MOS '+(c.mos!=null?f1(c.mos)+'%':'-')+'.');
var prompt='Anda dokter fundamental saham Indonesia. Data pasien:'+NL+L.join(NL)+NL+NL+'Tulis catatan dokter: 2 kalimat diagnosis + 1 kalimat resep (tindakan konkret). Jika akurasi RENDAH, ingatkan verifikasi KeyStat. Maks 70 kata, bahasa Indonesia, tanpa basa-basi.';
try{
var txt=await window.callLLM(prompt);
note.innerHTML='<div class="kp-note">'+esc(txt)+'</div>';
}catch(e){note.innerHTML='<div class="kp-note">⚠ AI gagal: '+esc(e.message)+'</div>';}
},
copy:function(){
var c=compute();
var codeEl=document.getElementById('kpCode');
var code=(codeEl?codeEl.value:'').toUpperCase()||'-';
var t='KLINIK PRO '+code+' ('+sector+') akurasi '+ACC+NL+'Grade '+c.grade+' skor '+(c.score!=null?Math.round(c.score*100):0)+'/100'+NL;
for(var i=0;i<c.v.length;i++){t+=c.v[i].lab+' '+f1(c.v[i].val)+c.v[i].unit+NL;}
if(c.comp!=null)t+='Fair value '+fmt(c.comp)+' MOS '+(c.mos!=null?f1(c.mos)+'%':'-')+NL;
if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(t).then(function(){toast('📋 Hasil klinik disalin.');}).catch(function(){window.prompt('Salin:',t);});}
else window.prompt('Salin:',t);
}
};
setTimeout(mount,1200);
})();
/* END klinikpro v8 */
