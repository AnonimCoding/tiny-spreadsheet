import{mkdirSync,readdirSync,readFileSync,writeFileSync}from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const K=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const at=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const E=c=>({e:c}),e=v=>v&&typeof v=='object'&&v.e;
const V1=E('#VALUE!'),V2=E('#N/A'),V3=E('#NUM!'),V4=E('#REF!'),V5=E('#DIV/0!'),V6=E('#NAME?');
const h=a=>a.length<2||a.length>3;
const F=x=>Number.isFinite(x)?x:V3;
function P(s){const R0=[];const t=[];let m,i=0;K.lastIndex=0;while(K.lastIndex<s.length&&(m=K.exec(s)))t.push([...m]);
const o=v=>t[i]?.[5]===v;
const b=(n,x)=>()=>{let a=n();while(t[i]&&x.includes(t[i][5]))a=['b',t[i++][5],a,n()];return a};
const p=()=>{const q=t[i++];
if(q[1])return['l',+q[1]];
if(q[2])return['l',q[2].slice(1,-1).replaceAll('""','"')];
if(q[3]){const[a,c=a]=q[3].replaceAll('$','').split(':').map(at);return['g',R0[R0.push({c1:Math.min(a[0],c[0]),r1:Math.min(a[1],c[1]),c2:Math.max(a[0],c[0]),r2:Math.max(a[1],c[1])})-1],a===c]}
if(q[4]){const w=q[4].toUpperCase(),A=[];if(!o('('))return w==='TRUE'?['l',!0]:w==='FALSE'?['l',!1]:['m',w];for(i++;!o(')');o(',')&&i++)A.push(C());i++;return['f',w,A]}
const v=C();return i++,v};
const u=()=>(o('-')||o('+')?['n',t[i++][5],u()]:p());
const y=()=>{let a=u();for(;o('%');i++)a=['p',a];return a};
const C=b(b(b(b(b(y,'^'),'*/'),'+-'),'&'),['=','<>','<','>','<=','>=']);
return[C(),R0]}
function W(t){const C=new Map(),R=[];
for(const l of t.split('\n')){if(!l)continue;const[rf,s]=l.split('\t'),[c,r]=at(rf),x={c,r};
if(s[0]==='='){[x.a,x.q]=P(s.slice(1));R.push(rf)}else x.v=s[0]==="'"?s.slice(1):s==='TRUE'?!0:s==='FALSE'?!1:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
C.set(r*32+c,x)}
const A=[...C.values()].filter(x=>x.a);
for(const f of A){f.d=[];for(const r of f.q)for(const g of A)if(g.c>=r.c1&&g.c<=r.c2&&g.r>=r.r1&&g.r<=r.r2)f.d.push(g)}
const Y=new Set();
for(const f of A){const n=new Set(),h=[...f.d];while(h.length){const x=h.pop();if(x===f){Y.add(f);break}if(!n.has(x)){n.add(x);for(const y of x.d)h.push(y)}}}
const g=(c,r)=>{const x=C.get(r*32+c);return!x?null:!x.a?x.v:Y.has(x)?E('#CIRC!'):x.v??(x.v=J(x.a)??0)};
const N=v=>{if(typeof v=='number')return v;if(v===null)return 0;if(e(v))return v;if(typeof v=='boolean')return v?1:0;const m=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/.exec(v);return m?(m[2]?+m[1]/100:+m[1]):V1};
const T=v=>typeof v=='string'?v:v===null?'':e(v)?v:typeof v=='boolean'?(v?'TRUE':'FALSE'):v===0?'0':''+ +v.toPrecision(15);
const U=v=>typeof v=='boolean'?v:e(v)?v:v===null?!1:typeof v=='number'?v!==0:(v=v.toUpperCase())==='TRUE'?!0:v==='FALSE'?!1:V1;
const k=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const z=v=>typeof v=='number'?0:typeof v=='string'?'':!1;
const O=(a,b)=>{if(a===null||b===null){if(a===b)return 0;if(a===null)a=z(b);else b=z(a)}
const c=k(a),d=k(b);if(c!==d)return c<d?-1:1;if(c===1){const x=a.toLowerCase(),y=b.toLowerCase();return x<y?-1:x>y?1:0}return a<b?-1:a>b?1:0};
const r=n=>n[0]==='g'?n[1]:null;
const L=q=>{const o=[];for(let j=q.r1;j<=q.r2;j++)for(let c=q.c1;c<=q.c2;c++)o.push(g(c,j));return o};
const Z=a=>{const o=[];for(const n of a){const q=r(n);if(q){for(const v of L(q)){if(e(v))return v;if(typeof v=='number')o.push(v)}}else{const v=N(J(n));if(e(v))return v;o.push(v)}}return o};
const K=(v,l,t)=>{let f=-1;for(let i=0;i<l.length;i++){const x=l[i];if(x===null||v===null||e(x)||e(v)||k(x)!==k(v))continue;const o=O(x,v);if(t===0){if(o===0)return i}else if(t===1?o<=0:o>=0)f=i;else break}return f};
const G=v=>e(v)?v:Math.trunc(v);
const sm=x=>x.reduce((a,b)=>a+b,0);
const W2=(a,f)=>{const x=Z(a);return e(x)?x:f(x)};
const $=(a,k)=>{if(a.length!==1)return V1;let n=N(J(a[0]));if(e(n))return n;if((n=Math.floor(n))<61||n>2958465)return V3;const d=new Date((n-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]};
const _=(a,l)=>{if(a.length<1||a.length>2)return V1;const t=T(J(a[0]));if(e(t))return t;const n=a.length===2?G(N(J(a[1]))):1;if(e(n))return n;if(n<0)return V1;return l?t.slice(0,n):n===0?'':t.slice(-n)};
const Q={
SUM:a=>W2(a,x=>F(sm(x))),
AVERAGE:a=>W2(a,x=>x.length?F(sm(x)/x.length):V5),
MIN:a=>W2(a,x=>x.length?Math.min(...x):0),
MAX:a=>W2(a,x=>x.length?Math.max(...x):0),
COUNT:a=>{let n=0;for(const x of a){const q=r(x);if(q){for(const v of L(q))if(typeof v=='number')n++;continue}const v=J(x);if(typeof v=='number')n++;else if(typeof v=='boolean'||(typeof v=='string'&&!e(N(v))))n++}return n},
IF:a=>{if(h(a))return V1;const c=U(J(a[0]));if(e(c))return c;if(c)return J(a[1]);return a.length===3?J(a[2]):!1},
VLOOKUP:a=>{if(a.length<3||a.length>4)return V1;const v=J(a[0]);if(e(v))return v;if(v===null)return V2;const q=r(a[1]);if(!q)return V1;const c=G(N(J(a[2])));if(e(c))return c;const p=a.length===4?U(J(a[3])):!0;if(e(p))return p;if(c<1)return V1;if(c>q.c2-q.c1+1)return V4;const j=K(v,L({...q,c2:q.c1}),p?1:0);if(j<0)return V2;return g(q.c1+c-1,q.r1+j)},
INDEX:a=>{if(h(a))return V1;const q=r(a[0]);if(!q)return V1;let w=G(N(J(a[1])));if(e(w))return w;let c=1;if(a.length===3){c=G(N(J(a[2])));if(e(c))return c}else if(q.r1===q.r2&&q.c2>q.c1){c=w;w=1}if(w<1||c<1)return V1;if(w>q.r2-q.r1+1||c>q.c2-q.c1+1)return V4;return g(q.c1+c-1,q.r1+w-1)},
MATCH:a=>{if(h(a))return V1;const v=J(a[0]);if(e(v))return v;if(v===null)return V2;const q=r(a[1]);if(!q)return V1;let t=1;if(a.length===3){t=G(N(J(a[2])));if(e(t))return t;t=Math.sign(t)}if(q.r1!==q.r2&&q.c1!==q.c2)return V2;const j=K(v,L(q),t);return j<0?V2:j+1},
CONCAT:a=>{let s='';for(const n of a){const q=r(n);for(const v of q?L(q):[J(n)]){const t=T(v);if(e(t))return t;s+=t}}return s},
LEFT:a=>_(a,!0),RIGHT:a=>_(a,!1),
LEN:a=>{if(a.length!==1)return V1;const t=T(J(a[0]));return e(t)?t:t.length},
DATE:a=>{if(a.length!==3)return V1;const p=a.map(n=>G(N(J(n))));for(const x of p)if(e(x))return x;const[y,m,d]=p;if(y<1900||y>9999)return V3;const s=Date.UTC(y,m-1,d)/864e5+25569;if(!(s>=61&&s<=2958465))return V3;return s},
YEAR:a=>$(a,0),MONTH:a=>$(a,1),DAY:a=>$(a,2)};
const X=(o,a,b)=>{if(o==='&'){const s=T(a);if(e(s))return s;const t=T(b);return e(t)?t:s+t}
if('<=>'.includes(o[0])){if(e(a))return a;if(e(b))return b;const d=O(a,b);return o==='='?d===0:o==='<>'?d!==0:o==='<'?d<0:o==='>'?d>0:o==='<='?d<=0:d>=0}
const x=N(a);if(e(x))return x;const y=N(b);if(e(y))return y;
if(o==='+')return F(x+y);if(o==='-')return F(x-y);if(o==='*')return F(x*y);if(o==='/')return y===0?V5:F(x/y);
if(x===0)return y===0?V3:y<0?V5:0;const p=Math.pow(x,y);return Number.isNaN(p)?V3:F(p)};
function J(n){const[k,a,b]=n;
if(k==='l')return a;
if(k==='g')return b?g(a.c1,a.r1):V1;
if(k==='m')return V6;
if(k==='n'){const v=J(b);if(a==='+')return v;const x=N(v);return e(x)?x:x===0?0:-x}
if(k==='p'){const x=N(J(a));return e(x)?x:x/100}
if(k==='f')return typeof Q[a]=='function'?Q[a](b):V6;
return X(a,J(b),J(n[3]))}
return R.map(f=>`${f}\t${(v=>e(v)?v.e:typeof v=='string'?JSON.stringify(v):typeof v=='boolean'?(v?'TRUE':'FALSE'):''+(v===0?0:v))(g(...at(f)))}\n`).join('')}
for(const id of readdirSync(I).sort()){const o=O+'/'+id,w=I+'/'+id+'/workbook.txt';mkdirSync(o,{recursive:!0});writeFileSync(o+'/values.txt',W(readFileSync(w,'utf8')))}
