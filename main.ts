import{mkdirSync as k,readdirSync as d,readFileSync as r,writeFileSync as w}from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const E=c=>({e:c}),V='#VALUE!',U='#NUM!',R='#REF!',A='#N/A',D='#DIV/0!',M='#NAME?',Y='TRUE',G='FALSE';
const isE=v=>v&&typeof v=='object'&&v.e,DT=new Date(0);
const TK=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
function ps(src){const ts=[];let m,i=0;TK.lastIndex=0;while(TK.lastIndex<src.length&&(m=TK.exec(src)))ts.push(m);
const op=v=>ts[i]?.[5]===v;
const bn=(n,o)=>()=>{let a=n();while(o.includes(ts[i]?.[5]))a=['b',ts[i++][5],a,n()];return a;};
const pr=()=>{const t=ts[i++];
if(t[1]||t[2])return['l',t[1]?+t[1]:t[2].slice(1,-1).replaceAll('""','"')];
if(t[3]){const[p,q=p]=t[3].replaceAll('$','').split(':').map(s=>[s.charCodeAt(0)-64,+s.slice(1)]);return['g',[p[0],p[1],q[0],q[1]],p===q];}
if(t[4]){const w=t[4].toUpperCase(),a=[];if(!op('('))return['m',w];for(i++;!op(')');op(',')&&i++)a.push(cm());i++;return['f',w,a];}
const e=cm();i++;return e;};
const un=()=>op('-')||op('+')?['n',ts[i++][5],un()]:pr();
const cm=bn(bn(bn(bn(bn(()=>{let a=un();for(;op('%');i++)a=['p',a];return a;},['^']),['*','/']),['+','-']),['&']),['=','<>','<','>','<=','>=']);
return cm();}
const NR=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const N=v=>{if(v===null)return 0;if(isE(v))return v;if(typeof v!='string')return typeof v=='number'?v:+v;const m=NR.exec(v);return m?(m[2]?+m[1]/100:+m[1]):E(V);};
const T=v=>{if(typeof v!='number')return typeof v=='string'?v:isE(v)?v:v===null?'':v?Y:G;return''+(+v.toPrecision(15)||0);};
const B=v=>{if(isE(v))return v;if(typeof v!='string')return v===null?false:typeof v=='number'?v!==0:v;const u=v.toUpperCase();return u===Y?true:u===G?false:E(V);};
const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const od=(a,b)=>{if(a===null||b===null){if(a===null&&b===null)return 0;const q=v=>typeof v=='number'?0:typeof v=='string'?'':false;if(a===null)a=q(b);else b=q(a);}const x=rk(a),y=rk(b);if(x!==y)return x<y?-1:1;if(x===1){const u=a.toLowerCase(),w=b.toLowerCase();return u<w?-1:u>w?1:0;}return a<b?-1:a>b?1:0;};
const fi=x=>isFinite(x)?x:E(U);
function wb(text){
const cells={},order=[];
for(const line of text.split('\n')){if(!line)continue;const[ref,s]=line.split('\t'),c=ref.charCodeAt(0)-64,r=+ref.slice(1),x={c,r};
if(s[0]==='='){x.f=1;x.ast=ps(s.slice(1));order.push([ref,c,r]);}
else x.v=s[0]==="'"?s.slice(1):s===Y?true:s===G?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
cells[r*32+c]=x;}
const fs=Object.values(cells).filter(x=>x.f);
const wk=(n,cb)=>{if(Array.isArray(n)){if(n[0]==='g'){const a=n[1];for(const g of fs)if(g.c>=a[0]&&g.c<=a[2]&&g.r>=a[1]&&g.r<=a[3])cb(g);}else for(const x of n)wk(x,cb);}};
const cy=new Set();
for(const f of fs){const sn=new Set([f]),st=[f];let c=0;while(st.length&&!c){const x=st.pop();wk(x.ast,v=>{if(v===f)c=1;else if(!sn.has(v)){sn.add(v);st.push(v);}});}if(c)cy.add(f);}
const gt=(c,r)=>{const x=cells[r*32+c];if(!x)return null;if(!x.f)return x.v;if(cy.has(x))return E('#CIRC!');if(x.v===undefined)x.v=ev(x.ast)??0;return x.v;};
const rc=n=>n[0]==='g'?n[1]:null;
const cs=(q,e=q[2])=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=e;c++)o.push(gt(c,r));return o;};
const ns=a=>{const o=[];for(const x of a){const q=rc(x);if(q){for(const v of cs(q)){if(isE(v))return v;if(typeof v=='number')o.push(v);}}else o.push(N(ev(x)));}return o;};
const lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x===null||isE(x)||rk(x)!==rk(v))continue;const o=od(x,v);if(t===0){if(o===0)return k;}else if(t===1?o<=0:o>=0)f=k;else break;}return f;};
const bi=(o,a,b)=>{if(o==='&'){const s=T(a);if(isE(s))return s;const t=T(b);return isE(t)?t:s+t;}
const c=o[0];if(c==='='||c==='<'||c==='>'){if(isE(a))return a;if(isE(b))return b;const r=od(a,b);return o==='='?r===0:o==='<>'?r!==0:o==='<'?r<0:o==='>'?r>0:o==='<='?r<=0:r>=0;}
const x=N(a);if(isE(x))return x;const y=N(b);if(isE(y))return y;
if(o==='+')return fi(x+y);if(o==='-')return fi(x-y);if(o==='*')return fi(x*y);
if(o==='/')return y===0?E(D):fi(x/y);
if(x===0&&y===0)return E(U);if(x===0&&y<0)return E(D);
const p=x**y;return p!==p?E(U):fi(p);};
function ev(n){const[k,a,b,c]=n;
if(k==='l')return a;
if(k==='g')return b?gt(a[0],a[1]):E(V);
if(k==='m')return a===Y?true:a===G?false:E(M);
if(k==='n'||k==='p'){if(k==='n'&&a==='+')return ev(b);const x=N(ev(k==='n'?b:a));return isE(x)?x:k==='p'?x/100:x===0?0:-x;}
if(k==='f'){const f=FN[a];return f?f(b):E(M);}
return bi(a,ev(b),ev(c));}
const Z=a=>{const v=N(ev(a));return isE(v)?v:Math.trunc(v);};
function sd(a,left){const t=T(ev(a[0]));if(isE(t))return t;const n=a.length===2?Z(a[1]):1;if(n<0)return E(V);return left?t.slice(0,n):n===0?'':t.slice(-n);}
function pt(a,k){let n=N(ev(a[0]));n=Math.floor(n);if(n<61||n>2958465)return E(U);DT.setTime((n-25569)*864e5);return[DT.getUTCFullYear(),DT.getUTCMonth()+1,DT.getUTCDate()][k];}
const av=(a,d)=>{const x=ns(a);if(isE(x))return x;if(d&&!x.length)return E(D);let s=0;for(const v of x)s+=v;return fi(d?s/x.length:s);};
const ex=(a,h)=>{const x=ns(a);if(isE(x))return x;let m=x.length?x[0]:0;for(const v of x)if(h?v>m:v<m)m=v;return m;};
const FN={
SUM:a=>av(a,0),AVERAGE:a=>av(a,1),MIN:a=>ex(a,0),MAX:a=>ex(a,1),
COUNT:a=>{let n=0;for(const q of a){const r=rc(q);if(r){for(const v of cs(r))if(typeof v=='number')n++;continue;}const v=ev(q);if(typeof v=='number')n++;else if(typeof v=='boolean')n++;else if(typeof v=='string'&&!isE(N(v)))n++;}return n;},
IF:a=>{const c=B(ev(a[0]));if(isE(c))return c;return c?ev(a[1]):a.length===3?ev(a[2]):false;},
VLOOKUP:a=>{const v=ev(a[0]);const q=rc(a[1]);const col=Z(a[2]);const ap=a.length===4?B(ev(a[3])):true;if(col>q[2]-q[0]+1)return E(R);const k=lk(v,cs(q,q[0]),ap?1:0);return k<0?E(A):gt(q[0]+col-1,q[1]+k);},
INDEX:a=>{const q=rc(a[0]);let r=Z(a[1]);if(isE(r))return r;let c=1;if(a.length===3)c=Z(a[2]);if(r<1)return E(V);if(r>q[3]-q[1]+1)return E(R);return gt(q[0]+c-1,q[1]+r-1);},
MATCH:a=>{const v=ev(a[0]);const q=rc(a[1]);let t=1;if(a.length===3)t=Math.sign(Z(a[2]));const k=lk(v,cs(q),t);return k<0?E(A):k+1;},
CONCAT:a=>{let s='';for(const x of a){const q=rc(x);for(const v of q?cs(q):[ev(x)]){const t=T(v);if(isE(t))return t;s+=t;}}return s;},
LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),
LEN:a=>{const t=T(ev(a[0]));return isE(t)?t:t.length;},
DATE:a=>{const p=[];for(const x of a)p.push(Z(x));if(p[0]<1900||p[0]>9999)return E(U);const mo=p[0]*12+p[1]-1,yy=Math.floor(mo/12);DT.setUTCFullYear(yy,mo-yy*12,1);const s=DT.getTime()/864e5+p[2]-1+25569;return s>=61&&s<=2958465?s:E(U);},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
const fm=v=>isE(v)?v.e:typeof v=='string'?'"'+v+'"':typeof v=='boolean'?(v?Y:G):''+(v||0);
return order.map(([f,c,r])=>f+'\t'+fm(gt(c,r))+'\n').join('');}
for(const id of d(I).sort()){k(O+'/'+id,{recursive:true});w(O+'/'+id+'/values.txt',wb(r(I+'/'+id+'/workbook.txt','utf8')));}
