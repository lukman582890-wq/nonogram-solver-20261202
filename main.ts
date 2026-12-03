import{mkdirSync,readdirSync,readFileSync,writeFileSync}from'node:fs';
const N=128,P=new Float64Array(N),F=new Float64Array(N*N),B=new Float64Array(N*N),D=new Float64Array(N);
const la=(a,b)=>a<-1e14?b:b<-1e14?a:a>b?a+Math.log1p(Math.exp(b-a)):b+Math.log1p(Math.exp(a-b));
function sl(n,cl,w,o){
const k=cl.length;if(!k){o.fill(0,0,n);return}
const m=n+1,s=m+1;P[0]=0;for(let i=0;i<n;i++)P[i+1]=P[i]+w[i];
F.fill(-1e15,0,(k+1)*s);B.fill(-1e15,0,(k+1)*s);
for(let i=0;i<=m;i++)F[i]=B[k*s+i]=0;
for(let j=1;j<=k;j++){const L=cl[j-1],r=j*s,p=(j-1)*s;for(let i=L+1;i<=m;i++)F[r+i]=la(F[r+i-1],F[p+i-1-L]+P[i-1]-P[i-1-L])}
for(let j=k-1;j>=0;j--){const L=cl[j],r=j*s,nx=(j+1)*s;for(let i=m-L-1;i>=0;i--)B[r+i]=la(B[r+i+1],B[nx+i+L+1]+P[i+L]-P[i])}
const Z=F[k*s+m];D.fill(0,0,m);
for(let j=0;j<k;j++){const L=cl[j],f=j*s,b=(j+1)*s;for(let p=0;p+L<m;p++){const q=F[f+p]+P[p+L]-P[p]+B[b+p+L+1]-Z;if(q>-40){const e=Math.exp(q);D[p]+=e;D[p+L]-=e}}}
for(let i=0,a=0;i<n;i++){a+=D[i];o[i]=a<0?0:a>1?1:a}
}
const ok=(n,m,cl,g,R)=>{for(let a=0;a<m;a++){const c=cl[a];let i=0,r=0;for(let b=0;b<n;b++){if(g[R?a*n+b:b*m+a])r++;else if(r){if(c[i++]!==r)return 0;r=0}}if(r&&c[i++]!==r||i!==c.length)return 0}return 1};
function sv(w,h,R,C){
const M=w*h,x=new Float64Array(M),A=new Float64Array(M),E=new Float64Array(M),g=new Uint8Array(M),wb=new Float64Array(N),ob=new Float64Array(N);
for(const[be,ga,mt,sd]of[[.7,4.5,300,0],[.85,3,260,99]]){
if(!sd)x.fill(.5);else for(let i=0,s=sd;i<M;i++){s=s*1664525+1013904223>>>0;x[i]=.4+.2*(s/4294967296)}
for(let t=0;t<mt;t++){
for(let r=0;r<h;r++){for(let c=0;c<w;c++)wb[c]=ga*(2*x[r*w+c]-1);sl(w,R[r],wb,ob);for(let c=0;c<w;c++)A[r*w+c]=ob[c]}
for(let i=0;i<M;i++)g[i]=A[i]>.5?1:0;
if(ok(w,h,R,g,1)&&ok(h,w,C,g,0))return g;
for(let c=0;c<w;c++){for(let r=0;r<h;r++)wb[r]=ga*(2*(2*A[r*w+c]-x[r*w+c])-1);sl(h,C[c],wb,ob);for(let r=0;r<h;r++)E[r*w+c]=ob[r]}
for(let i=0;i<M;i++){const v=x[i]+be*(E[i]-A[i]);x[i]=v<-2?-2:v>3?3:v}
}}return g}
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
for(const d of readdirSync(I).sort()){
const l=readFileSync(`${I}/${d}/puzzle.txt`,'utf8').trim().split(/\r?\n/),[w,h]=l[0].trim().split(/\s+/).map(Number),cl=s=>(s??'').trim().split(/\s+/).map(Number).filter(Boolean);
const R=Array.from({length:h},(_,r)=>cl(l[1+r])),C=Array.from({length:w},(_,c)=>cl(l[1+h+c])),g=sv(w,h,R,C);
let o='';for(let r=0;r<h;r++){for(let c=0;c<w;c++)o+=g[r*w+c]?'#':'.';o+='\n'}
mkdirSync(`${O}/${d}`,{recursive:true});writeFileSync(`${O}/${d}/solution.txt`,o);
}
