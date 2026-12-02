import f from'node:fs';import p from'node:path';
const V={e:'#VALUE!'},D={e:'#DIV/0!'},R={e:'#REF!'},N={e:'#NAME?'},A={e:'#N/A'},U={e:'#NUM!'},C={e:'#CIRC!'};
const T=v=>{throw v};
const n=v=>typeof v==='number'?v:v==null?0:typeof v==='boolean'?v?1:0:(v+='').match(/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/)?Number(RegExp.$1)*(RegExp.$2?0.01:1):T(V);
const t=v=>typeof v==='string'?v:v==null?'':typeof v==='boolean'?v?'TRUE':'FALSE':v===0?'0':String(Number(v.toPrecision(15)));
const o=v=>typeof v==='boolean'?v:v==null?false:typeof v==='number'?v!==0:(v=v.toUpperCase())==='TRUE'?true:v==='FALSE'?false:T(V);
const w=v=>Math.trunc(n(v));
const dfc=(y,m,d)=>{y-=m<=2?1:0;let e=Math.floor(y/400),yoe=y-e*400,doy=Math.floor((153*(m+(m>2?-3:9))+2)/5)+d-1,doe=yoe*365+Math.floor(yoe/4)-Math.floor(yoe/100)+doy;return e*146097+doe-719468};
const cfd=z=>{z+=719468;let e=Math.floor(z/146097),doe=z-e*146097,yoe=Math.floor((doe-Math.floor(doe/1460)+Math.floor(doe/36524)-Math.floor(doe/146096))/365),doy=doe-(365*yoe+Math.floor(yoe/4)-Math.floor(yoe/100)),mp=Math.floor((5*doy+2)/153),d=doy-Math.floor((153*mp+2)/5)+1,m=mp+(mp<10?3:-9);return[yoe+e*400+(m<=2?1:0),m,d]};
const bx=g=>g[0]==='r'?[g[1],g[2],g[1],g[2],1,1]:[Math.min(g[1],g[3]),Math.min(g[2],g[4]),Math.max(g[1],g[3]),Math.max(g[2],g[4]),Math.abs(g[3]-g[1])+1,Math.abs(g[4]-g[2])+1];
const X=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const parse=s=>{let t=[],m;X.lastIndex=0;while((m=X.exec(s)))t.push(m.slice(1));let i=0,pk=()=>t[i],pr=s=>{if(s.includes(':')){let[a,b]=s.split(':');return['g',...pr1(a),...pr1(b)]}return['r',...pr1(s)]},pr1=x=>{x=x.replace(/\$/g,'');return[x.charCodeAt(0)-65,+x.slice(1)]},B=(n,o)=>{return()=>{let a=n();while(t[i]&&o.includes(t[i][4]))a=['b',t[i++][4],a,n()];return a}},pu=()=>t[i]&&['+','-'].includes(t[i][4])?['n',t[i++][4],pu()]:ppri(),pp=()=>{let a=pu();while(t[i]&&t[i][4]==='%'){i++;a=['p',a]}return a},ppow=B(pp,['^']),pm=B(ppow,['*','/']),pa=B(pm,['+','-']),pco=B(pa,['&']),pe=B(pco,['=','<>','<','>','<=','>=']),ppri=()=>{let x=t[i++];if(x[0])return['l',+x[0]];if(x[1])return['l',x[1].slice(1,-1).replace(/""/g,'"')];if(x[2])return pr(x[2]);if(x[3]){let w=x[3].toUpperCase();if(w==='TRUE'||w==='FALSE')return['l',w==='TRUE'];if(pk()&&pk()[4]==='('){i++;let a=[];if(!pk()||pk()[4]!==')'){do{a.push(pe())}while(pk()&&pk()[4]===','&&(i++))}i++;return['f',w,a]}return['m',w]}if(x[4]==='('){let a=pe();i++;return a}return T(V)};return pe()};
const cr=(n,s)=>{if(!n)return;if(n[0]==='r')s.add(n[2]*32+n[1]);else if(n[0]==='g'){let[mc,mr,mxC,mxR]=bx(n);for(let r=mr;r<=mxR;r++)for(let c=mc;c<=mxC;c++)s.add(r*32+c)}else for(let x of n)if(Array.isArray(x))cr(x,s)};
const od=(a,b)=>{if(a==null&&b==null)return 0;if(a==null)a=typeof b==='number'?0:typeof b==='boolean'?false:'';if(b==null)b=typeof a==='number'?0:typeof a==='boolean'?false:'';let ra=typeof a==='number'?0:typeof a==='string'?1:2,rb=typeof b==='number'?0:typeof b==='string'?1:2;if(ra!==rb)return ra<rb?-1:1;if(ra===1)return a.toLowerCase()<b.toLowerCase()?-1:a.toLowerCase()>b.toLowerCase()?1:0;return a<b?-1:a>b?1:0};
const cp=(op,a,b)=>{let r=od(a,b);return op==='='?r===0:op==='<>'?r!==0:op==='<'?r<0:op==='<='?r<=0:op==='>'?r>0:r>=0};
const fin=x=>isFinite(x)?(x===0?0:x):T(U);
const ea=(op,a,b)=>{if(op==='+')return fin(a+b);if(op==='-')return fin(a-b);if(op==='*')return fin(a-0===0&&b-0===0?0:a*b);if(op==='/')return b===0?T(D):fin(a/b);if(op==='^'){if(a===0&&b===0)T(U);if(a===0&&b<0)T(D);let p=Math.pow(a,b);return isNaN(p)?T(U):fin(p)}return 0};
const ev=node=>{if(!node)return null;let k=node[0];if(k==='l')return node[1];if(k==='r')return gv(node[1],node[2]);if(k==='g')T(V);if(k==='m')T(N);if(k==='n'){let a=ev(node[2]);if(node[1]==='+')return a;let x=n(a);return x===0?0:-x}if(k==='p')return n(ev(node[1]))/100;if(k==='b'){let l=ev(node[2]),r=ev(node[3]);if(node[1]==='&')return t(l)+t(r);if(['=','<>','<','>','<=','>='].includes(node[1]))return cp(node[1],l,r);return ea(node[1],n(l),n(r))}if(k==='f'){let h=G[node[1]];if(!h)T(N);return h(node[1],node[2])}return null};
const ns=(nm,as)=>{let s=0,c=0,mn=Infinity,mx=-Infinity;for(let a of as){if(a[0]==='r'||a[0]==='g')for(let v of gl(a)){if(typeof v==='number'){s+=v;c++;if(v<mn)mn=v;if(v>mx)mx=v}}else{let v=n(ev(a));s+=v;c++;if(v<mn)mn=v;if(v>mx)mx=v}}s=fin(s);if(nm==='SUM')return s;if(nm==='AVERAGE')return c===0?T(D):fin(s/c);if(c===0)return 0;return nm==='MIN'?mn:mx};
const cf=(nm,as)=>{let c=0;for(let a of as){if(a[0]==='r'||a[0]==='g'){for(let v of glc(a))if(typeof v==='number')c++}else{let v=ev(a);if(v!=null)try{n(v);c++}catch(e){}}}return c};
const ifF=(nm,as)=>{if(as.length<2||as.length>3)T(V);if(o(ev(as[0]))){let v=ev(as[1]);return v==null?0:v}if(as.length<3)return false;let v=ev(as[2]);return v==null?0:v};
const lr=(v,cs,t)=>{let rk=typeof v==='number'?0:typeof v==='string'?1:2,lst=-1;for(let i=0;i<cs.length;i++){let c=cs[i];if(c==null||(c&&typeof c==='object'))continue;let crk=typeof c==='number'?0:typeof c==='string'?1:2;if(crk!==rk)continue;if(t===0){if(cp('=',c,v))return i}else if(t===1){if(cp('<=',c,v))lst=i;if(cp('>',c,v))break}else{if(cp('>=',c,v))lst=i;if(cp('<',c,v))break}}return t===0?-1:lst};
const vf=(nm,as)=>{if(as.length<3||as.length>4)T(V);let v=ev(as[0]);if(v==null)T(A);let rg=as[1];if(rg[0]!=='r'&&rg[0]!=='g')T(V);let col=w(ev(as[2])),ap=as.length>3?o(ev(as[3])):true;if(col<1)T(V);let[mc,mr,mxC,mxR,W,H]=bx(rg);if(col>W)T(R);let cells=glc(rg),keys=[];for(let r=0;r<H;r++)keys.push(cells[r*W]);let idx=lr(v,keys,ap?1:0);if(idx<0)T(A);return gv(mc+col-1,mr+idx)};
const indF=(nm,as)=>{if(as.length<2||as.length>3)T(V);let rg=as[0];if(rg[0]!=='r'&&rg[0]!=='g')T(V);let[mc,mr,mxC,mxR,W,H]=bx(rg),r,c;if(as.length===2){let v=w(ev(as[1]));if(H===1&&W>1){r=1;c=v}else{r=v;c=1}}else{r=w(ev(as[1]));c=w(ev(as[2]))}if(r<1||c<1)T(V);if(r>H||c>W)T(R);return gv(mc+c-1,mr+r-1)};
const mf=(nm,as)=>{if(as.length<2||as.length>3)T(V);let v=ev(as[0]);if(v==null)T(A);let rg=as[1];if(rg[0]!=='r'&&rg[0]!=='g')T(V);let[mc,mr,mxC,mxR,W,H]=bx(rg);if(H>1&&W>1)T(A);let tp=as.length===3?Math.sign(w(ev(as[2]))):1,idx=lr(v,glc(rg),tp);return idx<0?T(A):idx+1};
const ccF=(nm,as)=>{let s='';for(let a of as){if(a[0]==='r'||a[0]==='g')for(let v of gl(a))s+=t(v);else s+=t(ev(a))}return s};
const lrF=(nm,as)=>{if(as.length<1||as.length>2)T(V);let s=t(ev(as[0])),n=as.length===2?w(ev(as[1])):1;if(n<0)T(V);return nm==='LEFT'?s.slice(0,n):n===0?'':s.slice(-n)};
const lenF=(nm,as)=>{if(as.length!==1)T(V);return t(ev(as[0])).length};
const dtF=(nm,as)=>{if(as.length!==3)T(V);let y=w(ev(as[0])),m=w(ev(as[1])),d=w(ev(as[2]));if(y<1900||y>9999)T(U);let mos=y*12+(m-1),yy=Math.floor(mos/12),s=dfc(yy,mos-yy*12+1,1)+(d-1)-(-25569);if(s<61||s>2958465)T(U);return s};
const dpF=(nm,as)=>{if(as.length!==1)T(V);let s=Math.floor(n(ev(as[0])));if(s<61||s>2958465)T(U);let d=cfd(s+(-25569));return nm==='YEAR'?d[0]:nm==='MONTH'?d[1]:d[2]};
const G={SUM:ns,AVERAGE:ns,MIN:ns,MAX:ns,COUNT:cf,IF:ifF,VLOOKUP:vf,INDEX:indF,MATCH:mf,CONCAT:ccF,LEFT:lrF,RIGHT:lrF,LEN:lenF,DATE:dtF,YEAR:dpF,MONTH:dpF,DAY:dpF};
const M=new Map();
const gv=(c,r)=>{let k=r*32+c,e=M.get(k);if(!e)return null;if(e.inCycle)throw C;if(e.val!==undefined){if(e.val&&typeof e.val==='object')throw e.val;return e.val}if(!e.ast)return e.val=e.const;e.inCycle=true;let v;try{v=ev(e.ast)}catch(err){v=err};e.inCycle=false;if(v==null)v=0;e.val=v;if(v&&typeof v==='object')throw v;return v};
const gc=(c,r)=>{try{return gv(c,r)}catch(e){return e}};
const gl=node=>{let lst=[];if(node[0]==='r')lst.push(gv(node[1],node[2]));else if(node[0]==='g'){let[mc,mr,mxC,mxR]=bx(node);for(let r=mr;r<=mxR;r++)for(let c=mc;c<=mxC;c++)lst.push(gv(c,r))}else lst.push(ev(node));return lst};
const glc=node=>{let lst=[];if(node[0]==='r')lst.push(gc(node[1],node[2]));else if(node[0]==='g'){let[mc,mr,mxC,mxR]=bx(node);for(let r=mr;r<=mxR;r++)for(let c=mc;c<=mxC;c++)lst.push(gc(c,r))}else lst.push(ev(node));return lst};
const fo=v=>v&&typeof v==='object'?v.e:v==null?'0':typeof v==='number'?(v===0?0:v):typeof v==='boolean'?v?'TRUE':'FALSE':JSON.stringify(v);
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
for(let d of f.readdirSync(I).sort()){
let ip=p.join(I,d,'workbook.txt');
if(!f.existsSync(ip))continue;
M.clear();let fcs=[];
for(let line of f.readFileSync(ip,'utf8').split('\n')){
let ti=line.indexOf('\t');if(ti<0)continue;let rf=line.slice(0,ti),ct=line.slice(ti+1);
let x=rf.replace(/\$/g,''),c=x.charCodeAt(0)-65,r=+x.slice(1),k=r*32+c,cn;
if(ct.startsWith('=')){
let ast=parse(ct.slice(1));
fcs.push({rf,c,r,ast});
M.set(k,{c,r,ast,val:undefined,inCycle:false});
}else{
if(ct.startsWith("'"))cn=ct.slice(1);
else if(ct==='TRUE')cn=true;
else if(ct==='FALSE')cn=false;
else if(/^-?\d+(\.\d+)?$/.test(ct))cn=+ct;
else cn=ct;
M.set(k,{c,r,const:cn,val:cn});
}
}
for(let f of fcs){
let adj=new Set();cr(f.ast,adj);
let q=[...adj],vis=new Set(adj),circ=false;
while(q.length>0){
let cur=q.pop();
if(cur===f.r*32+f.c){circ=true;break}
let cell=M.get(cur);
if(cell&&cell.ast){
let nxt=new Set();cr(cell.ast,nxt);
for(let nx of nxt){if(!vis.has(nx)){vis.add(nx);q.push(nx)}}
}
}
if(circ)M.get(f.r*32+f.c).inCycle=true;
}
f.mkdirSync(p.join(O,d),{recursive:true});
let out='';
for(let f of fcs){
let val;try{val=gv(f.c,f.r)}catch(err){val=err};
out+=f.rf+'\t'+fo(val)+'\n';
}
f.writeFileSync(p.join(O,d,'values.txt'),out);
}
