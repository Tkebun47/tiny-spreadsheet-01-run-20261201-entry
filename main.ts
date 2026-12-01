import fs from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const df=(y,m,d)=>Date.UTC(y,m-1,d)/864e5+25569;
const cf=n=>new Date((n-25569)*864e5).toISOString().split(/[-T]/).map(Number);
const rc=s=>[s.charCodeAt(0)-64,+s.slice(1)];
function ps(s){const RX=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![\w.(])|([_A-Za-z][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y,t=[];let m;
while(RX.lastIndex<s.length){m=RX.exec(s);if(!m)break;t.push(m[1]?'n'+m[1]:m[2]?'s'+m[2].slice(1,-1).replaceAll('""','"'):m[3]?'r'+m[3].replaceAll('$',''):m[4]?'w'+m[4].toUpperCase():m[5]);}
let i=0;const o=v=>t[i]===v;
const pr=()=>{const x=t[i++];if(!x)throw 0;
if(x[0]==='n'||x[0]==='s')return['l',x[0]==='n'?+x.slice(1):x.slice(1)];
if(x[0]==='r'){const p=x.slice(1).split(':'),A=rc(p[0]),B=p[1]&&rc(p[1]);if(!B)return['r',A[0],A[1]];return['g',Math.min(A[0],B[0]),Math.min(A[1],B[1]),Math.max(A[0],B[0]),Math.max(A[1],B[1])];}
if(x[0]==='w'){const w=x.slice(1);if(o('(')){i++;const a=[];if(!o(')')){a.push(ex(0));while(o(',')){i++;a.push(ex(0));}}if(!o(')'))throw 0;i++;return['f',w,a]}return w==='TRUE'?['l',true]:w==='FALSE'?['l',false]:['m',w]}
if(x==='('){const e=ex(0);if(!o(')'))throw 0;i++;return e}throw 0};
const LV={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5};
const ex=p=>{let a;if(o('-')||o('+'))a=['u',t[i++],ex(6)];else a=pr();while(o('%')){i++;a=['%',a]}while(t[i]&&LV[t[i]]>p){const s=t[i++];a=['b',s,a,ex(LV[s])]}return a};
const r=ex(0);if(i<t.length)throw 0;return r}
function wb(s){const M=new Map(),R=[];for(const l of s.split('\n')){if(!l)continue;const[f,c]=l.split('\t'),x={c:f.charCodeAt(0)-64,r:+f.slice(1),f};if(c[0]==='='){x.a=ps(c.slice(1));R.push(x)}else x.v=c[0]==="'"?c.slice(1):c==='TRUE'?true:c==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(c)?+c:c;M.set(x.r*32+x.c,x)}
const A=[...M.values()].filter(x=>x.a),dp=new Map();
const wk=(n,o)=>{if(n[0]==='r'){const g=M.get(n[2]*32+n[1]);if(g&&g.a)o.add(g)}else if(n[0]==='g'){for(const g of A)if(g.c>=n[1]&&g.c<=n[3]&&g.r>=n[2]&&g.r<=n[4])o.add(g)}else if(n[0]==='b'){wk(n[2],o);wk(n[3],o)}else if(n[0]==='u')wk(n[2],o);else if(n[0]==='%')wk(n[1],o);else if(n[0]==='f')for(const a of n[2])wk(a,o)};
for(const f of A){const o=new Set();wk(f.a,o);dp.set(f,o)}
const Y=new Set(),sn=new Set();
for(const f of A){sn.clear();const st=[f];while(st.length){const v=st.pop();for(const w of dp.get(v))if(!sn.has(w)){sn.add(w);st.push(w)}}if(sn.has(f))Y.add(f)}
const VL={e:'#VALUE!'},NM={e:'#NUM!'},NA={e:'#N/A'},DV={e:'#DIV/0!'},RF={e:'#REF!'},CI={e:'#CIRC!'},NP={e:'#NAME?'};
const E=v=>v&&typeof v==='object'&&v.e,fi=x=>Number.isFinite(x)?x:NM;
const gt=(c,r)=>{const x=M.get(r*32+c);if(!x)return null;if(!x.a)return x.v;if(Y.has(x))return CI;if(x.v===undefined)x.v=ev(x.a)??0;return x.v};
const NT=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const N=v=>typeof v==='number'?v:v===null?0:E(v)?v:typeof v==='boolean'?+v:(m=>m?m[2]?+m[1]/100:+m[1]:VL)(NT.exec(v));
const T=v=>typeof v==='string'?v:v===null?'':E(v)?v:typeof v==='boolean'?v?'TRUE':'FALSE':v.toPrecision(15)/1+'';
const B=v=>typeof v==='boolean'?v:E(v)?v:v===null?false:typeof v==='number'?v!==0:(u=>u==='TRUE'?true:u==='FALSE'?false:VL)(v.toUpperCase());
const rk=v=>typeof v==='number'?0:typeof v==='string'?1:2;
const bl=(v,t)=>v===null?(typeof t==='number'?0:typeof t==='string'?'':false):v;
const od=(a,b)=>{a=bl(a,b);b=bl(b,a);const x=rk(a),y=rk(b);if(x!==y)return x<y?-1:1;if(x===1){a=a.toLowerCase();b=b.toLowerCase();return a<b?-1:a>b?1:0}return a<b?-1:a>b?1:0};
const rt=n=>n[0]==='g'?n:n[0]==='r'?['g',n[1],n[2],n[1],n[2]]:null;
const co=q=>{const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(gt(c,r));return o};
const ns=a=>{const o=[];for(const x of a){const q=rt(x);if(q){for(const v of co(q)){if(E(v))return v;if(typeof v==='number')o.push(v)}}else{const v=N(ev(x));if(E(v))return v;o.push(v)}}return o};
const lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x===null||v===null||E(x)||E(v)||rk(x)!==rk(v))continue;const o=od(x,v);if(t===0){if(o===0)return k}else if(t===1?o<=0:o>=0)f=k;else break}return f};
const wh=v=>E(v)?v:Math.trunc(v),cn=(a,l,h)=>a.length>=l&&a.length<=h;
const sd=(a,l)=>{if(!cn(a,1,2))return VL;const t=T(ev(a[0]));if(E(t))return t;const n=a.length===2?wh(N(ev(a[1]))):1;if(E(n))return n;if(n<0)return VL;return l?t.slice(0,n):n===0?'':t.slice(-n)};
const pt=(a,k)=>{if(!cn(a,1,1))return VL;let n=N(ev(a[0]));if(E(n))return n;n=Math.floor(n);if(n<61||n>2958465)return NM;return cf(n)[k]};
const ag=(a,k)=>{const x=ns(a);if(E(x))return x;if(k===1&&!x.length)return DV;let s=k>1?(x.length?x[0]:0):0;for(const v of x)s=k<2?s+v:k===2&&v<s?v:k===3&&v>s?v:s;return k===1?fi(s/x.length):k===0?fi(s):s};
const FN={
SUM:a=>ag(a,0),AVERAGE:a=>ag(a,1),MIN:a=>ag(a,2),MAX:a=>ag(a,3),
COUNT:a=>{let n=0;for(const x of a){const q=rt(x);if(q){for(const v of co(q))if(typeof v==='number')n++}else{const v=ev(x);if(typeof v==='number')n++;else if(typeof v==='boolean'||typeof v==='string'&&!E(N(v)))n++}}return n},
IF:a=>{if(!cn(a,2,3))return VL;const c=B(ev(a[0]));if(E(c))return c;return c?ev(a[1]):a.length===3?ev(a[2]):false},
VLOOKUP:a=>{if(!cn(a,3,4))return VL;const v=ev(a[0]);if(E(v))return v;if(v===null)return NA;const q=rt(a[1]);if(!q)return VL;const c=wh(N(ev(a[2])));if(E(c))return c;const p=a.length===4?B(ev(a[3])):true;if(E(p))return p;if(c<1)return VL;if(c>q[3]-q[1]+1)return RF;q[3]=q[1];const k=lk(v,co(q),p?1:0);return k<0?NA:gt(q[1]+c-1,q[2]+k)},
INDEX:a=>{if(!cn(a,2,3))return VL;const q=rt(a[0]);if(!q)return VL;let r=wh(N(ev(a[1])));if(E(r))return r;let c=1;if(a.length===3){c=wh(N(ev(a[2])));if(E(c))return c}else if(q[2]===q[4]&&q[3]>q[1]){c=r;r=1}if(r<1||c<1)return VL;if(r>q[4]-q[2]+1||c>q[3]-q[1]+1)return RF;return gt(q[1]+c-1,q[2]+r-1)},
MATCH:a=>{if(!cn(a,2,3))return VL;const v=ev(a[0]);if(E(v))return v;if(v===null)return NA;const q=rt(a[1]);if(!q)return VL;let t=1;if(a.length===3){t=wh(N(ev(a[2])));if(E(t))return t;t=Math.sign(t)}if(q[2]!==q[4]&&q[1]!==q[3])return NA;const k=lk(v,co(q),t);return k<0?NA:k+1},
CONCAT:a=>{let s='';for(const x of a){const q=rt(x);for(const v of q?co(q):[ev(x)]){const t=T(v);if(E(t))return t;s+=t}}return s},
LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),
LEN:a=>{if(!cn(a,1,1))return VL;const t=T(ev(a[0]));return E(t)?t:t.length},
DATE:a=>{if(!cn(a,3,3))return VL;const p=a.map(x=>wh(N(ev(x))));const e=p.find(E);if(e)return e;const[y,m,d]=p;if(y<1900||y>9999)return NM;const s=df(y,m,1)+d-1;return s<61||s>2958465||s!==s?NM:s},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
function bn2(op,a,b){if(op==='&'){const s=T(a);if(E(s))return s;const t=T(b);return E(t)?t:s+t}
if('=<>'.includes(op[0])){if(E(a))return a;if(E(b))return b;const o=od(a,b);return op==='='?o===0:op==='<>'?o!==0:op==='<'?o<0:op==='>'?o>0:op==='<='?o<=0:o>=0}
const x=N(a);if(E(x))return x;const y=N(b);if(E(y))return y;
if(op==='/')return y===0?DV:fi(x/y);
if(op==='^'){if(x===0&&y===0)return NM;if(x===0&&y<0)return DV;const p=Math.pow(x,y);return Number.isNaN(p)?NM:fi(p)}
return fi(op==='+'?x+y:op==='-'?x-y:x*y)}
function ev(n){const k=n[0];if(k==='l')return n[1];if(k==='r')return gt(n[1],n[2]);if(k==='g')return VL;if(k==='m')return NP;if(k==='u'){const v=ev(n[2]);if(n[1]==='+')return v;const x=N(v);return E(x)?x:x?-x:0}if(k==='%'){const x=N(ev(n[1]));return E(x)?x:x/100}if(k==='f'){const f=FN[n[1]];return f?f(n[2]):NP}return bn2(n[1],ev(n[2]),ev(n[3]))}
const fm=v=>E(v)?v.e:typeof v==='boolean'?v?'TRUE':'FALSE':typeof v==='string'?JSON.stringify(v):v===null?'0':String(v||0);
return R.map(x=>x.f+'\t'+fm(gt(x.c,x.r))+'\n').join('')}
for(const id of fs.readdirSync(I).sort()){fs.mkdirSync(O+'/'+id,{recursive:true});fs.writeFileSync(O+'/'+id+'/values.txt',wb(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')))}
