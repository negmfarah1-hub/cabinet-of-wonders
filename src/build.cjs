const fs=require('fs');const D='/tmp/pgsrc/';
const content=fs.readFileSync(D+'content.js','utf8');
eval(content.replace('const ACTS','globalThis.ACTS').replace('const FACTS','globalThis.FACTS'));
const refs=new Set();for(const a of ACTS){(a.qs||[]).forEach(q=>q.v&&refs.add(q.v));(a.verses||[]).forEach(v=>refs.add(v))}
const V={};for(const r of refs){const[s,v]=r.split(':');const q=require('/tmp/pg/node_modules/quran-json/dist/chapters/en/'+s+'.json').verses[v-1];
 V[r]={ar:q.text.replace(/\u0657/g,'\u08F0').replace(/\u065E/g,'\u08F1').replace(/\u0656/g,'\u08F2'),en:q.translation}}
const norm=x=>x.replace(/[\u06D6-\u06DC]/g,"").replace(/[ً-ٰٟۖ-ࣰۭ-ࣲ]+/g,m=>[...m].sort().join(''));
let content2=content;
for(const a of ACTS)for(const q of a.qs||[])if(q.hl&&!V[q.v].ar.includes(q.hl)){const W=V[q.v].ar.split(' '),H=q.hl.split(' ');let f=null;
 for(let i=0;i+H.length<=W.length;i++){if(H.every((h,k)=>norm(W[i+k]).startsWith(norm(h)))){f=W.slice(i,i+H.length).join(' ');break}}
 if(!f){console.error('HL MISSING',q.v,q.hl);continue}
 const fixed=f.replace(/[ۖ-ۜ]+$/,'');content2=content2.split(q.hl).join(fixed);console.log('fixed hl',q.v)}
const data=content2+'\nconst VERSES='+JSON.stringify(V).replace(/</g,'\\u003c')+';\nconst LAND="'+fs.readFileSync(D+'land.txt','utf8')+'";';
let html=fs.readFileSync(D+'shell.html','utf8').replace('/*__DATA__*/',()=>data).replace('/*__APP__*/',()=>fs.readFileSync(D+'app.js','utf8'));
fs.mkdirSync('/mnt/project-files/playground/src',{recursive:true});
fs.writeFileSync('/mnt/project-files/playground/index.html',html);
console.log('verses',Object.keys(V).length,'size',html.length, 'acts',ACTS.length);
const c={};ACTS.forEach(a=>c[a.w]=(c[a.w]||0)+1);console.log(c);
