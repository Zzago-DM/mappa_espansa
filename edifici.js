/* Edifici e città della qualità Alta: modelli per ogni popolo, strade, mura, proporzioni.
   La Bassa non scarica questo file. realistica(d,K) toglie dai dati gli edifici semplici e mette al loro posto quelli veri.
   Misura di riferimento: una casa è larga 1 nel suo modello; un albero adulto è alto circa una volta e mezza la casa. */
let THREE;
const H=n=>{n=Math.sin(n*127.1+311.7)*43758.5453;return n-Math.floor(n);};
const RGB={};const rgb=c=>RGB[c]||(RGB[c]=(()=>{const k=new THREE.Color(c);return[k.r,k.g,k.b];})());

/* ---------- costruttore di forme: triangoli con colore, parte che prende la tinta (tetti) e luce delle finestre ---------- */
class Forma{
 asta(a,b,r,col){const d=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],l=Math.hypot(...d),u=Math.abs(d[0])/l>.8?[0,1,0]:[1,0,0],c=(p,q)=>[p[1]*q[2]-p[2]*q[1],p[2]*q[0]-p[0]*q[2],p[0]*q[1]-p[1]*q[0]],n=v=>{const m=Math.hypot(...v);return v.map(e=>e/m*r);},A=n(c(d,u)),B=n(c(d,A)),P=(o,i)=>{const k=[[1,1],[-1,1],[-1,-1],[1,-1]][i%4];return[0,1,2].map(e=>o[e]+A[e]*k[0]+B[e]*k[1]);};for(let i=0;i<4;i++)this.quad(P(a,i),P(a,i+1),P(b,i+1),P(b,i),col);return this;}
 constructor(){this.p=[];this.c=[];this.k=[];this.M=null;}
 tri(a,b,c,col,t=0,l=0){const C=rgb(col);for(const v of[a,b,c]){const w=this.M?this.M(v):v;this.p.push(w[0],w[1],w[2]);this.c.push(C[0],C[1],C[2]);this.k.push(t,l);}}
 quad(a,b,c,d,col,t,l){this.tri(a,b,c,col,t,l);this.tri(a,c,d,col,t,l);}
 /* esegue f con le forme spostate e girate */
 in(x,y,z,r,f,s=1){const P=this.M,c=Math.cos(r),n=Math.sin(r);this.M=v=>{const a=v[0]*s,b=v[2]*s,w=[x+a*c+b*n,y+v[1]*s,z-a*n+b*c];return P?P(w):w;};f(this);this.M=P;return this;}
 /* scatola: y0 è la base; rx e rz restringono la cima */
 box(x,y0,z,w,h,d,col,o={}){const a=w/2,b=d/2,A=a*(o.rx??1),B=b*(o.rz??1),y1=y0+h,t=o.t||0,l=o.l||0,V=(i,j,k)=>k?[x+i*A,y1,z+j*B]:[x+i*a,y0,z+j*b];
  this.quad(V(-1,1,0),V(1,1,0),V(1,1,1),V(-1,1,1),col,t,l);this.quad(V(1,-1,0),V(-1,-1,0),V(-1,-1,1),V(1,-1,1),col,t,l);
  this.quad(V(1,1,0),V(1,-1,0),V(1,-1,1),V(1,1,1),col,t,l);this.quad(V(-1,-1,0),V(-1,1,0),V(-1,1,1),V(-1,-1,1),col,t,l);
  this.quad(V(-1,1,1),V(1,1,1),V(1,-1,1),V(-1,-1,1),o.su||col,t,l);return this;}
 cil(x,y0,z,r0,r1,h,n,col,o={}){const t=o.t||0,l=o.l||0;for(let i=0;i<n;i++){const a=(i+(o.f||0))/n*6.28319,b=(i+1+(o.f||0))/n*6.28319,P=(q,r,y)=>[x+Math.sin(q)*r,y,z+Math.cos(q)*r];
   if(r1>0){this.quad(P(a,r0,y0),P(b,r0,y0),P(b,r1,y0+h),P(a,r1,y0+h),col,t,l);if(!o.aperto)this.tri(P(a,r1,y0+h),P(b,r1,y0+h),[x,y0+h,z],o.su||col,t,l);}else this.tri(P(a,r0,y0),P(b,r0,y0),[x,y0+h,z],col,t,l);
   if(o.sotto)this.tri(P(b,r0,y0),P(a,r0,y0),[x,y0,z],col,0,0);}return this;}
 /* tetto a due falde lungo x; prof: metà profilo dal bordo al colmo [z,y]; e: quanto sporge; neve: fascia bianca in alto */
 falde(x,y,z,w,prof,col,o={}){const s=o.sp||.05,a=w/2,N=prof.length;for(const g of[1,-1])for(let i=0;i<N-1;i++){const[p,q]=[prof[i],prof[i+1]],c=o.neve&&i>=N-1-o.neve?0xeef4fa:col,t=o.neve&&i>=N-1-o.neve?0:1,
    A=[x-a,y+p[1],z+g*p[0]],B=[x+a,y+p[1],z+g*p[0]],C=[x+a,y+q[1],z+g*q[0]],D=[x-a,y+q[1],z+g*q[0]],G=v=>[v[0],v[1]-s,v[2]];
    if(g>0)this.quad(A,B,C,D,c,t);else this.quad(B,A,D,C,c,t);
    if(i===0){if(g>0)this.quad(G(A),G(B),B,A,o.bordo||col,t*.6);else this.quad(G(B),G(A),A,B,o.bordo||col,t*.6);}
    if(g>0){this.quad(G(B),G(C),C,B,o.bordo||col,0);this.quad(G(D),G(A),A,D,o.bordo||col,0);}else{this.quad(G(C),G(B),B,C,o.bordo||col,0);this.quad(G(A),G(D),D,A,o.bordo||col,0);}}
  return this;}
 /* timpano: il triangolo di muro sotto il tetto */
 timpano(x,y,z,w,d,h,col){const a=w/2,b=d/2;this.tri([x+a,y,z+b],[x+a,y,z-b],[x+a,y+h,z],col);this.tri([x-a,y,z-b],[x-a,y,z+b],[x-a,y+h,z],col);return this;}
 /* tetto orientale: anelli rettangolari dal bordo al colmo [mezza larghezza, mezza profondità, altezza]; su: angoli rialzati */
 pagoda(x,y,z,L,su,col,o={}){const an=([a,b,h],k)=>{const u=k?0:su;return[[-a,h+u,b],[0,h,b],[a,h+u,b],[a,h,0],[a,h+u,-b],[0,h,-b],[-a,h+u,-b],[-a,h,0]].map(v=>[x+v[0],y+v[1],z+v[2]]);};
  for(let i=0;i<L.length-1;i++){const A=an(L[i],i),B=an(L[i+1],i+1);for(let j=0;j<8;j++)this.quad(A[j],A[(j+1)%8],B[(j+1)%8],B[j],col,1);
   if(i===0){const s=o.sp||.04,G=A.map(v=>[v[0],v[1]-s,v[2]]);for(let j=0;j<8;j++)this.quad(G[j],G[(j+1)%8],A[(j+1)%8],A[j],o.bordo||0xb08a4a);
    for(let j=0;j<8;j++)this.tri(G[(j+1)%8],G[j],[x,y+L[0][2]+.02,z],0x2a1e1c);}}
  return this;}
 /* finestra o porta sul lato f: 0 davanti (+z), 1 destra (+x), 2 dietro, 3 sinistra; W,D: misure del muro */
 fin(f,u,y,w,h,W,D,col=0xf2c46a,l=1){const e=.012,q=f%2?D:W,o=(f%2?W:D)/2+e,P=(a,b)=>f===0?[a,b,o]:f===1?[o,b,-a]:f===2?[-a,b,-o]:[-o,b,a];u*=q/2;
  this.quad(P(u-w/2,y),P(u+w/2,y),P(u+w/2,y+h),P(u-w/2,y+h),col,0,l);return this;}
 geo(){const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(this.p,3));g.setAttribute('color',new THREE.Float32BufferAttribute(this.c,3));g.setAttribute('aK',new THREE.Float32BufferAttribute(this.k,2));g.computeVertexNormals();return g;}
}
const F=f=>()=>{const x=new Forma();f(x);return x.geo();};

/* ---------- travi a vista sui muri di una casa ---------- */
function travi(x,W,D,y,h,col){const s=.035;for(const[a,b]of[[1,1],[1,-1],[-1,1],[-1,-1]])x.box(a*W/2,y,b*D/2,s*1.6,h,s*1.6,col);
 x.box(0,y+h-s,0,W+.03,s,D+.03,col);x.box(0,y+h*.48,D/2,W,s*.8,.02,col);x.box(0,y+h*.48,-D/2,W,s*.8,.02,col);}

/* ---------- modelli ---------- */
const MOD={
/* Glaciali: base di pietra, legno scuro, tetti ripidi con la neve in cima */
gA:F(x=>{x.box(0,-.5,0,1,.62,.7,0x7c828a);x.box(0,.12,0,.96,.4,.66,0xcfc4b2);travi(x,.96,.66,.12,.4,0x4a3626);x.timpano(0,.52,0,.94,.64,.56,0xb9ab96);
 x.falde(0,.45,0,1.16,[[.44,0],[.3,.2],[.14,.46],[0,.68]],0xb8c0cc,{neve:1,bordo:0x4a3626});x.box(.3,.6,.14,.13,.5,.13,0x858b93);x.box(.3,1.1,.14,.16,.05,.16,0xeef4fa);
 x.fin(0,-.45,.24,.13,.16,.96,.66);x.fin(0,.5,.24,.13,.16,.96,.66);x.fin(0,0,.12,.16,.28,.96,.66,0x3a281c,0);x.fin(1,0,.28,.13,.16,.96,.66);x.fin(3,0,.6,.1,.14,.94,.6);x.fin(2,.4,.24,.13,.16,.96,.66);}),
gB:F(x=>{x.box(0,-.5,0,.72,.92,.66,0x868c94);x.box(0,.42,0,.8,.36,.74,0xd6cbb8);travi(x,.8,.74,.42,.36,0x4a3626);x.timpano(0,.78,0,.78,.72,.6,0xb9ab96);
 x.falde(0,.7,0,.98,[[.5,0],[.33,.24],[.15,.52],[0,.74]],0xb8c0cc,{neve:1,bordo:0x4a3626});x.box(-.22,.9,-.16,.12,.52,.12,0x858b93);
 x.fin(0,0,.0,.17,.3,.72,.66,0x3a281c,0);x.fin(0,-.45,.52,.13,.16,.8,.74);x.fin(0,.45,.52,.13,.16,.8,.74);x.fin(1,0,.52,.13,.16,.8,.74);x.fin(1,0,.88,.1,.13,.78,.5);x.fin(3,.3,.52,.13,.16,.8,.74);}),
gC:F(x=>{MODs.ala(x);x.in(.24,0,.3,1.5708,()=>MODs.ala(x,.82));}),
gD:F(x=>{MODs.ala(x,.9);x.cil(-.42,-.5,.12,.2,.19,1.35,8,0x8f959d);x.cil(-.42,.85,.12,.27,0,.62,8,0xb8c0cc,{t:1});x.cil(-.42,1.2,.12,.12,0,.29,8,0xeef4fa);x.fin(0,.3,.24,.13,.16,.9,.62);}),
/* sala dei banchetti: lunga, con le teste incrociate sul colmo */
gSala:F(x=>{x.box(0,-.6,0,2.3,.75,1,0x7c828a);x.box(0,.15,0,2.2,.42,.92,0x6a4c34);travi(x,2.2,.92,.15,.42,0x3a2a1e);x.timpano(0,.57,0,2.16,.88,.85,0x5c422e);
 x.falde(0,.46,0,2.6,[[.64,0],[.42,.24],[.2,.62],[0,.98]],0xb8c0cc,{neve:1,bordo:0x3a2a1e,sp:.07});for(const s of[-1,1]){x.box(s*1.3,1.36,.09,.05,.34,.05,0x3a2a1e);x.box(s*1.3,1.36,-.09,.05,.34,.05,0x3a2a1e);}
 for(const u of[-.75,-.4,.4,.75])x.fin(0,u,.28,.14,.2,2.2,.92);x.fin(0,0,.15,.28,.36,2.2,.92,0x2a1c14,0);for(const u of[-.6,0,.6])x.fin(2,u,.28,.14,.2,2.2,.92);x.fin(1,0,.7,.2,.24,2.16,.6);}),
gTorre:F(x=>{x.cil(0,-.6,0,.46,.4,2.5,10,0x929aa4);x.cil(0,1.9,0,.5,.52,.26,10,0x7f8791);for(let i=0;i<8;i++){const a=i*.7854;x.box(Math.sin(a)*.45,2.16,Math.cos(a)*.45,.16,.14,.16,0x929aa4);}
 x.cil(0,2.22,0,.42,0,.95,10,0xb8c0cc,{t:1});x.cil(0,2.83,0,.15,0,.35,10,0xeef4fa);x.fin(0,0,1.2,.1,.3,.6,.86);x.fin(1,0,1.2,.1,.3,.86,.6);x.fin(2,0,1.2,.1,.3,.6,.86);x.fin(3,0,1.2,.1,.3,.86,.6);}),
/* tratto di mura lungo 1 con i merli */
gMuro:F(x=>{x.box(0,-1,0,1.01,2.1,.34,0x8d959f,{rz:.86});x.box(0,1.1,0,1.01,.06,.4,0x7f8791);for(let i=0;i<4;i++)x.box(-.375+i*.25,1.16,.15,.14,.15,.08,0x929aa4);}),
gPorta:F(x=>{for(const s of[-1,1]){x.cil(s*.66,-.6,0,.36,.32,2.3,8,0x929aa4);x.cil(s*.66,1.7,0,.42,0,.8,8,0xb8c0cc,{t:1});}x.box(0,.75,0,1,.7,.5,0x8d959f);for(let i=0;i<4;i++)x.box(-.36+i*.24,1.45,.18,.13,.14,.09,0x929aa4);x.box(0,-.3,0,.7,1.05,.2,0x2a2420);
 x.fin(0,0,.95,.3,.34,1,.5,0x2e4a86,0);}),
/* castello dei Silver: corte, mastio, torri di altezze diverse */
gCastello:F(x=>{const P=0x9aa3ae,S=0xaeb6c0,T=0xb8c0cc,to=(a,z,r,h)=>{x.cil(a,-.6,z,r*1.08,r*.94,h+.6,10,P);x.cil(a,h,z,r*1.16,r*1.2,.16,10,0x7f8791);for(let i=0;i<8;i++){const q=i*.7854;x.box(a+Math.sin(q)*r*1.05,h+.16,z+Math.cos(q)*r*1.05,r*.34,.1,r*.34,P);}
   x.cil(a,h+.18,z,r*1.02,0,r*2.7,10,T,{t:1});x.cil(a,h+.18+r*1.75,z,r*.37,0,r*.98,10,0xeef4fa);x.box(a,h+.1+r*2.7,z,.02,.34,.02,0x3a3a40);x.quad([a,h+.42+r*2.7,z],[a+.24,h+.36+r*2.7,z],[a+.24,h+.28+r*2.7,z],[a,h+.24+r*2.7,z],0x2e4a86);x.quad([a,h+.24+r*2.7,z],[a+.24,h+.28+r*2.7,z],[a+.24,h+.36+r*2.7,z],[a,h+.42+r*2.7,z],0x2e4a86);for(let i=0;i<4;i++)x.in(a,0,z,i*1.5708+.4,()=>x.fin(0,0,h*.68,.07,.22,.1,r*1.96));};
 for(const[a,b,r]of[[0,1.5,0],[1.5,0,1.5708],[0,-1.5,0],[-1.5,0,1.5708]])x.in(a,0,b,r,()=>{x.box(0,-.6,0,3,1.65,.26,P);for(let i=0;i<9;i++)x.box(-1.3+i*.325,1.05,.09,.16,.12,.08,S);});
 to(1.5,1.5,.34,1.7);to(-1.5,1.5,.34,1.7);to(1.5,-1.5,.4,2.3);to(-1.5,-1.5,.4,2.1);
 x.box(0,-.3,-.35,1.7,2.3,1.3,S);x.timpano(0,2,-.35,1.66,1.26,.95,S);x.falde(0,1.9,-.35,1.86,[[.76,0],[.5,.36],[.24,.8],[0,1.14]],T,{neve:1,sp:.07});for(const u of[-.7,-.25,.25,.7]){x.in(0,0,-.35,0,()=>x.fin(0,u,1.05,.13,.42,1.7,1.3));x.in(0,0,-.35,0,()=>x.fin(2,u,1.05,.13,.42,1.7,1.3));}
 x.box(-.55,-.3,-.75,.75,4.1,.75,P);x.box(-.55,3.8,-.75,.86,.14,.86,0x7f8791);x.cil(-.55,3.94,-.75,.58,0,1.45,4,T,{t:1,f:.5});x.cil(-.55,4.86,-.75,.21,0,.53,4,0xeef4fa,{f:.5});x.in(-.55,0,-.75,0,()=>{for(let f=0;f<4;f++){x.fin(f,0,3.1,.14,.4,.75,.75);x.fin(f,0,2.2,.1,.26,.75,.75);}});
 to(.72,-.85,.26,3.1);to(.95,.4,.22,2.5);x.box(0,-.3,1.52,.62,1.75,.5,S);x.cil(0,1.45,1.52,.46,0,.62,4,T,{t:1,f:.5});x.in(0,0,1.52,0,()=>{x.fin(0,0,-.05,.34,.66,.62,.5,0x2a1c14,0);x.fin(0,0,.9,.12,.24,.62,.5);});x.box(-.9,-.3,.7,.6,.75,.9,S);x.falde(-.9,.42,.7,.7,[[.54,0],[.27,.28],[0,.5]],T,{neve:1});}),
/* reggia di una casata */
gRocca:F(x=>{x.box(0,-.6,0,1.1,2,.95,0xa2abb5);x.timpano(0,1.4,0,1.06,.9,.7,0xa2abb5);x.falde(0,1.32,0,1.24,[[.58,0],[.38,.28],[.18,.62],[0,.86]],0xb8c0cc,{neve:1});x.in(.68,0,.3,0,()=>MOD_pezzo(x,'torre',.26,2.1));x.in(-.62,0,-.35,0,()=>MOD_pezzo(x,'torre',.3,2.7));
 for(const u of[-.5,0,.5]){x.fin(0,u,.75,.12,.3,1.1,.95);x.fin(2,u,.75,.12,.3,1.1,.95);}x.fin(0,0,0,.26,.42,1.1,.95,0x2a1c14,0);}),

/* Oscure: pietra, legno scuro, tetti curvi con gli angoli in su */
oA:F(x=>{x.box(0,-.5,0,1.14,.6,.86,0x57525c);x.box(0,.1,0,.9,.34,.62,0xd9cbb4);for(const a of[-.45,-.15,.15,.45])x.box(a,.1,.31,.04,.34,.04,0x3a2422);x.box(0,.4,0,.94,.05,.66,0x3a2422);
 x.pagoda(0,.42,0,[[.68,.54,0],[.5,.34,.13],[.42,.1,.34],[.42,.02,.4]],.08,0xc4bcc8);x.box(0,.8,0,.9,.05,.07,0x3a3440);x.fin(0,0,.1,.2,.28,.9,.62,0xffc070,.8);x.fin(0,-.65,.16,.16,.18,.9,.62,0xffc070,1);x.fin(0,.65,.16,.16,.18,.9,.62,0xffc070,1);x.fin(1,0,.16,.2,.18,.9,.62,0xffc070,1);x.fin(3,0,.16,.2,.18,.9,.62,0xffc070,1);}),
oB:F(x=>{x.box(0,-.5,0,.98,.58,.86,0x57525c);x.box(0,.08,0,.84,.36,.7,0x6a3a34);x.pagoda(0,.42,0,[[.62,.56,0],[.46,.4,.11],[.36,.3,.16]],.07,0xc4bcc8);x.box(0,.54,0,.6,.3,.48,0xd9cbb4);x.box(0,.8,0,.64,.04,.52,0x3a2422);
 x.pagoda(0,.82,0,[[.5,.42,0],[.36,.25,.12],[.3,.07,.31],[.3,.015,.36]],.08,0xc4bcc8);x.box(0,1.16,0,.64,.04,.06,0x3a3440);x.fin(0,0,.08,.2,.28,.84,.7,0xffc070,.8);x.fin(0,-.6,.62,.13,.15,.6,.48,0xffc070,1);x.fin(0,.6,.62,.13,.15,.6,.48,0xffc070,1);x.fin(1,0,.62,.16,.15,.6,.48,0xffc070,1);x.fin(2,0,.62,.2,.15,.6,.48,0xffc070,1);x.fin(3,0,.62,.16,.15,.6,.48,0xffc070,1);}),
/* casa a corte: quattro ali attorno a un cortile */
oC:F(x=>{x.box(0,-.5,0,1.9,.56,1.9,0x57525c,{su:0x8a8290});const al=(w)=>{x.box(0,.06,0,w,.32,.4,0xd9cbb4);x.box(0,.36,0,w+.03,.04,.43,0x3a2422);x.pagoda(0,.38,0,[[w/2+.12,.34,0],[w/2,.2,.1],[w/2-.05,.02,.28]],.07,0xc4bcc8);for(const u of[-.6,-.2,.2,.6])x.fin(0,u,.14,.12,.16,w,.4,0xffc070,1);};
 x.in(0,.1,-.66,0,()=>al(1.5));x.in(.7,0,.06,-1.5708,()=>al(1));x.in(-.7,0,.06,1.5708,()=>al(1));x.box(-.6,.06,.86,.6,.3,.07,0x8a8290);x.box(.6,.06,.86,.6,.3,.07,0x8a8290);x.box(0,.06,.86,.4,.4,.14,0x6a3a34);x.pagoda(0,.46,.86,[[.32,.18,0],[.24,.02,.14]],.05,0xc4bcc8);x.cil(.1,.06,.2,.03,.02,.3,5,0x3a2a26);x.cil(.1,.3,.2,.2,.05,.24,6,0x4a3a7a);}),
/* casa-bottega lunga e stretta */
oD:F(x=>{x.box(0,-.5,0,.6,.56,1.1,0x57525c);x.box(0,.06,0,.54,.5,1.02,0x5a4038);x.in(0,0,0,1.5708,()=>{x.timpano(0,.56,0,1,.5,.26,0xd9cbb4);x.falde(0,.52,0,1.18,[[.38,0],[.24,.1],[.1,.26],[0,.36]],0xc4bcc8,{bordo:0x3a2422});});x.box(0,.34,.56,.6,.03,.2,0x7a2e34);x.fin(0,0,.08,.34,.24,.54,1.02,0xffc070,.9);x.fin(0,0,.42,.24,.1,.54,1.02,0xffc070,1);x.fin(2,0,.2,.2,.2,.54,1.02,0xffc070,.8);}),
oPagoda:F(x=>{x.box(0,-.6,0,1.5,.85,1.5,0x57525c,{rx:.92,rz:.92});let y=.25;for(let i=0;i<5;i++){const w=.98-i*.15;x.box(0,y,0,w,.46,w,0x7a2e30);x.box(0,y+.4,0,w+.04,.05,w+.04,0xc89a4a);for(let f=0;f<4;f++)x.fin(f,0,y+.1,w*.4,.2,w,w,0xffc070,1);y+=.42;x.pagoda(0,y,0,[[w*.86,w*.86,0],[w*.62,w*.62,.1],[w*.4,w*.4,.24]],.1,0xc4bcc8);y+=.2;}
 x.cil(0,y,0,.22,0,.3,4,0xc4bcc8,{t:1,f:.5});x.cil(0,y+.2,0,.035,.015,.85,6,0xc89a4a);for(let i=0;i<4;i++)x.cil(0,y+.4+i*.13,0,.09-i*.015,.09-i*.015,.03,8,0xc89a4a);}),
/* rocca di Zoa Shia: basamento di pietra inclinato e quattro piani */
oRocca:F(x=>{x.box(0,-.8,0,4.2,1.9,3.6,0x625d68,{rx:.8,rz:.78});x.box(0,-.8,2.1,1.1,1.25,1.4,0x57525c,{rz:.3});let y=1.1,w=2.9,d=2.4;for(let i=0;i<4;i++){const h=.62-i*.04;x.box(0,y,0,w,h,d,0xe2d6c2);x.box(0,y,0,w+.04,.12,d+.04,0x3a2422);for(let u=-.8;u<=.81;u+=.4)for(let f=0;f<4;f++)x.fin(f,u,y+.24,.15,.2,w,d,0xffc070,1);
   y+=h;const N=w-.62,M=d-.56;if(i<3){x.pagoda(0,y-.04,0,[[w/2+.34,d/2+.34,0],[w/2+.05,d/2+.05,.14],[N/2,M/2,.28]],.15,0xc4bcc8,{sp:.06});if(i%2===0)for(const s of[1,-1])x.in(0,y+.02,s*(d/2+.06),s>0?0:3.1416,()=>{x.tri([-.42,0,.12],[.42,0,.12],[0,.42,.12],0xe2d6c2);x.in(0,0,0,1.5708,()=>x.falde(0,-.02,0,.4,[[.54,0],[.26,.2],[0,.5]],0xc4bcc8,{bordo:0xc89a4a}));});y+=.18;}
   else{x.pagoda(0,y-.04,0,[[w/2+.32,d/2+.32,0],[w/2-.05,d/2-.12,.2],[w/2-.2,.12,.62],[w/2-.2,.03,.74]],.18,0xc4bcc8,{sp:.06});for(const s of[-1,1])x.cil(s*(w/2-.22),y+.62,0,.07,0,.36,5,0xe0b04a);}
   w=N;d=M;}}),
oTorii:F(x=>{for(const s of[-1,1])x.cil(s*.42,-.4,0,.06,.05,1.3,6,0x9a2e30);x.box(0,.68,0,1,.07,.07,0x9a2e30);x.box(0,.88,0,1.3,.09,.12,0x9a2e30);x.box(0,.96,0,1.42,.05,.16,0x2a2228);}),
oMuro:F(x=>{x.box(0,-1,0,1.01,1.55,.3,0x625d68,{rz:.84});x.box(0,.55,0,1.01,.36,.2,0xd9cbb4);x.falde(0,.88,0,1.01,[[.22,0],[0,.16]],0xc4bcc8,{bordo:0x3a2422});}),
oPorta:F(x=>{x.box(-.62,-1,0,.62,1.9,.9,0x625d68,{rx:.9,rz:.9});x.box(.62,-1,0,.62,1.9,.9,0x625d68,{rx:.9,rz:.9});x.box(0,.55,0,.8,.35,.7,0x625d68);x.box(0,.9,0,1.5,.4,.66,0x7a2e30);for(const u of[-.6,-.2,.2,.6]){x.fin(0,u,1,.14,.18,1.5,.66,0xffc070,1);x.fin(2,u,1,.14,.18,1.5,.66,0xffc070,1);}x.pagoda(0,1.28,0,[[1,.62,0],[.76,.36,.18],[.62,.04,.48]],.14,0xc4bcc8);}),
/* tenda rotonda delle pianure */
oYurta:F(x=>{x.cil(0,-.2,0,.5,.5,.55,12,0xe4d8c2);x.cil(0,.12,0,.515,.515,.06,12,0x9a3a34);x.cil(0,.35,0,.56,.1,.3,12,0xcdbd9c);x.cil(0,.65,0,.1,.08,.07,8,0x6a4a34);x.in(0,0,0,0,()=>x.fin(0,0,-.02,.2,.3,.2,.985,0x9a3a34,0));}),

/* Radianti: case di pietra chiara in rovina, colonne, tetti di coccio crollati */
rA:F(x=>{x.box(0,-.6,0,1,.68,.76,0xd9cfbd,{su:0xb9ac96});x.box(0,.08,-.34,1,.5,.08,0xece4d6);x.box(-.46,.08,0,.08,.5,.76,0xe6dccb);x.box(.46,.08,-.14,.08,.3,.46,0xe6dccb);x.box(-.3,.08,.34,.4,.34,.08,0xece4d6);x.box(.36,.08,.34,.26,.16,.08,0xece4d6);x.box(.12,.08,.1,.2,.1,.16,0xcabfab,{rx:.6,rz:.6});x.box(.02,.08,-.14,.07,.4,.36,0xe0d6c4);x.box(.3,.06,.05,.14,.09,.12,0xb86a4c);}),
rB:F(x=>{x.box(0,-.6,0,1,.68,.72,0xd9cfbd);x.box(0,.08,0,.94,.44,.66,0xece4d6);x.in(-.22,0,0,0,()=>{x.timpano(0,.52,0,.5,.64,.24,0xe6dccb);x.falde(0,.5,0,.56,[[.42,0],[.2,.13],[0,.27]],0xd8a88c,{bordo:0xa8583e});});x.box(.28,.52,-.2,.34,.12,.2,0xe0d6c4);x.fin(0,-.5,.2,.12,.18,.94,.66,0x4a4038,0);x.fin(0,.1,.08,.16,.3,.94,.66,0x3a322c,0);x.fin(0,.62,.2,.12,.18,.94,.66,0x4a4038,0);x.fin(1,0,.2,.14,.18,.94,.66,0x4a4038,0);x.fin(3,0,.2,.14,.18,.94,.66,0x4a4038,0);}),
rC:F(x=>{x.box(0,-.6,0,.92,.68,.84,0xd9cfbd);x.box(0,.08,0,.86,.4,.78,0xf0e9dc,{su:0xcabfab});x.box(-.16,.48,-.14,.5,.36,.46,0xe8dfcf,{su:0xcabfab});for(const s of[-1,1])x.box(s*.4,.48,0,.05,.08,.78,0xf0e9dc);x.box(0,.48,.37,.8,.08,.05,0xf0e9dc);for(const a of[-.34,0,.34])x.cil(a,-.05,.52,.045,.04,.5,6,0xf2ede3);x.box(0,.42,.5,.84,.05,.2,0xe0d6c4);x.fin(0,.4,.08,.18,.28,.86,.78,0x3a322c,0);x.fin(1,.3,.2,.13,.16,.86,.78,0x4a4038,0);x.fin(3,.2,.2,.13,.16,.86,.78,0x4a4038,0);}),
/* tempio con metà delle colonne crollate */
rTempio:F(x=>{for(let i=0;i<3;i++)x.box(0,-.7+(i?.7+(i-1)*.1:0),0,3-i*.2,i?.1:.7,1.9-i*.2,0xe4dbca);x.box(-.2,.2,0,1.5,.95,.8,0xded3c0);for(let i=0;i<8;i++)for(const s of[-1,1]){const r=H(i*3+s*7+2),h=i<5?1.15:.25+r*.6,a=-1.2+i*.343;x.box(a,.2,s*.72,.2,.06,.2,0xd9cfbd);x.cil(a,.26,s*.72,.075,.062,h,8,0xf2ede3);if(h>1.1)x.box(a,1.41,s*.72,.18,.07,.18,0xe4dbca);}
 for(const s of[-1,1])x.box(-.52,1.48,s*.72,1.7,.16,.22,0xe8dfcf);x.box(-1.27,1.48,0,.2,.16,1.6,0xe8dfcf);x.in(-.72,1.64,0,0,()=>{x.timpano(0,0,0,1.24,1.5,.42,0xece4d6);x.falde(0,0,0,1.3,[[.84,0],[.4,.23],[0,.45]],0xd8a88c,{bordo:0xe8dfcf});});x.in(1.1,.2,1.05,.7,()=>x.box(0,0,0,.8,.14,.15,0xf2ede3));x.in(.8,.2,.2,-.5,()=>x.box(0,0,0,.5,.13,.14,0xf2ede3));}),
rColonne:F(x=>{x.box(0,-.6,0,1.5,.66,.4,0xded3c0);for(let i=0;i<5;i++){const h=[.9,.9,.35,.9,.55][i];x.cil(-.6+i*.3,.06,0,.06,.05,h,7,0xf2ede3);}x.box(-.45,.96,0,.5,.1,.18,0xe8dfcf);x.in(.5,.06,.3,.4,()=>x.box(0,0,0,.5,.1,.1,0xf2ede3));}),
rArco:F(x=>{for(const s of[-1,1]){x.box(s*.5,-.6,0,.34,1.9,.42,0xe4dbca);x.cil(s*.5,0,.24,.05,.045,1.2,6,0xf2ede3);}x.box(-.12,1.3,0,1.2,.22,.5,0xe8dfcf);x.box(-.3,1.52,0,.7,.2,.44,0xded3c0);}),

/* Terrestri: legno vivo, foglie, passerelle */
tA:F(x=>{for(let i=0;i<6;i++){const a=i*1.047;x.cil(Math.sin(a)*.38,-.6,Math.cos(a)*.38,.035,.03,.9,5,0x5a4028);}x.cil(0,.26,0,.56,.56,.06,10,0x8a6a44);x.cil(0,.32,0,.4,.44,.36,10,0xa88a5e);x.cil(0,.62,0,.68,.44,.2,10,0xb4c890,{t:1,aperto:1});x.cil(0,.82,0,.44,.16,.26,10,0xc4d8a0,{t:1,aperto:1});x.cil(0,1.08,0,.16,0,.2,10,0xb4c890,{t:1});
 x.in(0,.32,0,0,()=>{x.fin(0,0,0,.18,.26,.2,.83,0x2e2014,0);x.fin(1,0,.1,.12,.12,.83,.2,0xc8f0a0,.9);x.fin(3,0,.1,.12,.12,.83,.2,0xc8f0a0,.9);});x.in(0,0,.72,0,()=>x.quad([-.09,-.3,.26],[.09,-.3,.26],[.09,.3,-.18],[-.09,.3,-.18],0x7a5c3a));}),
tB:F(x=>{for(const a of[-.55,0,.55])for(const s of[-1,1])x.cil(a,-.6,s*.28,.035,.03,.8,5,0x5a4028);x.box(0,.16,0,1.4,.06,.8,0x8a6a44);x.box(0,.22,0,1.2,.3,.54,0xa88a5e);x.timpano(0,.52,0,1.16,.5,.46,0x9a7a52);x.falde(0,.42,0,1.5,[[.48,0],[.4,.2],[.24,.42],[0,.58]],0xb4c890,{bordo:0x5a4028,sp:.07});for(const s of[-1,1]){x.box(s*.74,.9,.0,.05,.3,.05,0x5a4028);}
 for(const u of[-.6,-.2,.6])x.fin(0,u,.3,.12,.14,1.2,.54,0xc8f0a0,.9);x.fin(0,.2,.22,.16,.26,1.2,.54,0x2e2014,0);x.fin(2,0,.3,.3,.12,1.2,.54,0xc8f0a0,.9);}),
/* albero-casa: tronco robusto, due piattaforme con capanne, chioma larga */
tAlbero:F(x=>{x.cil(0,-.6,0,.34,.2,1.2,8,0x6b4e34,{aperto:1});x.cil(0,.6,0,.2,.15,1.7,8,0x74563a,{aperto:1});for(let i=0;i<5;i++){const a=i*1.2566+.4;x.in(Math.sin(a)*.3,-.35,Math.cos(a)*.3,a,()=>x.box(0,-.2,.1,.12,.42,.4,0x5f4530,{rx:.6,rz:.3}));}
 for(const[y,r,a0]of[[.85,.62,0],[1.5,.5,2.2]]){x.cil(0,y,0,r,r,.06,10,0x8a6a44,{sotto:1});for(let i=0;i<10;i++){const a=i*.628;x.box(Math.sin(a)*r*.95,y+.06,Math.cos(a)*r*.95,.025,.13,.025,0x5a4028);}
  for(const q of[a0,a0+2.6]){const X=Math.sin(q)*r*.55,Z=Math.cos(q)*r*.55;x.cil(X,y+.06,Z,.17,.18,.2,8,0xa88a5e);x.cil(X,y+.26,Z,.27,0,.26,8,0xb4c890,{t:1});x.in(X,y+.06,Z,q,()=>x.fin(0,0,.02,.08,.13,.1,.34,0xffd890,1));}}
 for(const[a,y,b,r]of[[0,2.5,0,.75],[.55,2.25,.3,.55],[-.5,2.3,.35,.55],[-.1,2.2,-.6,.58],[.45,2.35,-.4,.5]])palla(x,a,y,b,r,.62,0x86b85c,.9);}),
/* il Grande Albero di Greenshard */
tGrande:F(x=>{let p=[[0,1.15],[.5,.8],[1.4,.62],[3.2,.52],[4.6,.42],[5.6,.3]];for(let i=0;i<p.length-1;i++)x.cil(0,p[i][0]-.4,0,p[i][1],p[i+1][1],p[i+1][0]-p[i][0],12,i%2?0x74563a:0x6b4e34,{aperto:1});
 for(let i=0;i<9;i++){const a=i*.698+.2,l=1.1+H(i)*.7;x.in(0,0,0,a,()=>{x.quad([-.2,.75,.62],[.2,.75,.62],[.07,-.1,.7+l],[-.07,-.1,.7+l],0x7a5a3c);x.tri([.2,.75,.62],[.24,-.5,.6],[.07,-.1,.7+l],0x5f4530);x.tri([-.24,-.5,.6],[-.2,.75,.62],[-.07,-.1,.7+l],0x5f4530);});}
 for(let i=0;i<8;i++){const a=i*.785+.3,y=3.3+H(i+9)*1.2,l=1.3+H(i+4)*.9;x.in(0,y,0,a,()=>{x.quad([-.13,0,.3],[.13,0,.3],[.05,.95,l],[-.05,.95,l],0x74563a);x.quad([.13,-.2,.3],[-.13,-.2,.3],[-.05,.85,l],[.05,.85,l],0x5f4530);x.quad([.13,0,.3],[.13,-.2,.3],[.05,.85,l],[.05,.95,l],0x6b4e34);x.quad([-.13,-.2,.3],[-.13,0,.3],[-.05,.95,l],[-.05,.85,l],0x6b4e34);});}
 for(const[y,r]of[[1.35,1.15],[2.35,1],[3.2,.86]]){x.cil(0,y,0,r,r,.08,14,0x8a6a44,{sotto:1});for(let i=0;i<14;i++){const a=i*.449;x.box(Math.sin(a)*r*.96,y+.08,Math.cos(a)*r*.96,.03,.16,.03,0x5a4028);}for(let i=0;i<5;i++){const q=i*1.2566+y,X=Math.sin(q)*r*.76,Z=Math.cos(q)*r*.76;x.cil(X,y+.08,Z,.19,.2,.24,8,0xa88a5e);x.cil(X,y+.32,Z,.3,0,.3,8,0xb4c890,{t:1});x.in(X,y+.08,Z,q,()=>x.fin(0,0,.02,.09,.15,.1,.38,0xffd890,1));}}
 for(let i=0;i<40;i++){const a=i*.42,y=.02+i*.083,r=.72-i*.004;x.in(Math.sin(a)*r,y,Math.cos(a)*r,a,()=>x.box(0,0,.1,.2,.05,.24,0x9a7a52));}
 palla(x,0,6.1,0,1.7,.62,0x8cc060,1);for(let i=0;i<9;i++){const a=i*.698,r=1.75+H(i+3)*.35;palla(x,Math.sin(a)*r,4.95+H(i)*.6,Math.cos(a)*r,1+H(i+5)*.35,.62,0x86b85c,1);}for(let i=0;i<5;i++){const a=i*1.2566+.5;palla(x,Math.sin(a)*1.05,5.9+H(i+2)*.3,Math.cos(a)*1.05,1.1,.65,0x92c868,1);}}),
tPonte:F(x=>{for(let i=0;i<8;i++){const u=-.5+i/8,v=u+1/8,g=t=>-.09*(1-4*t*t);x.quad([u,g(u),.05],[v,g(v),.05],[v,g(v),-.05],[u,g(u),-.05],i%2?0x8a6a44:0x7a5c3a);x.quad([v,g(v),.05],[u,g(u),.05],[u,g(u),-.05],[v,g(v),-.05],0x5a4028);for(const s of[-1,1]){x.quad([u,g(u)+.09,s*.05],[v,g(v)+.09,s*.05],[v,g(v)+.075,s*.05],[u,g(u)+.075,s*.05],0x5a4028);x.quad([v,g(v)+.09,s*.05],[u,g(u)+.09,s*.05],[u,g(u)+.075,s*.05],[v,g(v)+.075,s*.05],0x5a4028);}}}),

/* Ardenti: terra cruda, tetti piatti con le travi; rovine bruciate; tende da campo */
aA:F(x=>{x.box(0,-.6,0,1,1.06,.8,0xd8a070,{rx:.94,rz:.94,su:0xb07a4e});for(const s of[-1,1]){x.box(s*.45,.46,0,.06,.09,.74,0xd8a070);x.box(0,.46,s*.35,.86,.09,.06,0xd8a070);}x.box(.2,.46,-.12,.44,.36,.4,0xcf9462,{rx:.94,rz:.94,su:0xb07a4e});for(const a of[-.3,-.1,.1,.3])x.box(a,.36,.4,.04,.04,.12,0x5a3a26);x.fin(0,-.3,0,.18,.28,.95,.78,0x3a2418,0);x.fin(0,.4,.14,.12,.12,.95,.78,0xffb060,.9);x.fin(1,0,.14,.12,.12,.98,.78,0xffb060,.9);x.fin(3,.3,.14,.12,.12,.98,.78,0xffb060,.9);x.box(-.28,.24,.5,.36,.02,.24,0xa8483a);}),
aB:F(x=>{x.box(0,-.6,0,.86,1.02,.86,0xd29868,{rx:.95,rz:.95});palla(x,0,.42,0,.4,.8,0xe0ac7c,.4,10,3);x.cil(0,.74,0,.03,0,.16,5,0xe0b04a);x.box(.5,-.6,.2,.3,.84,.4,0xc88c5c);x.fin(0,0,0,.18,.28,.84,.84,0x3a2418,0);x.fin(1,-.5,.14,.12,.12,.84,.84,0xffb060,.9);x.fin(3,0,.14,.12,.12,.84,.84,0xffb060,.9);}),
aR:F(x=>{x.box(0,-.6,0,1,.68,.76,0x5e443a,{su:0x3e2e28});x.box(0,.08,-.34,1,.56,.08,0x6a4c40);x.box(-.46,.08,-.05,.08,.7,.62,0x5e443a,{rz:.5});x.box(.46,.08,-.18,.08,.32,.36,0x5e443a);x.box(-.26,.08,.34,.46,.24,.08,0x6a4c40);x.in(.12,.08,0,.5,()=>{x.quad([-.03,0,.3],[.03,0,.3],[.03,.52,-.3],[-.03,.52,-.3],0x1e1512);x.quad([.03,0,.3],[-.03,0,.3],[-.03,.52,-.3],[.03,.52,-.3],0x1e1512);});x.in(-.2,.08,.05,-.4,()=>x.box(0,0,0,.05,.05,.7,0x1e1512));x.box(.22,.08,.16,.26,.1,.2,0x4a3830,{rx:.5,rz:.5});}),
aS:F(x=>{x.cil(0,-.6,0,.46,.4,1.1,8,0x6a4c40,{su:0x3e2e28});x.cil(0,.5,0,.4,.36,.5,8,0x5e443a,{aperto:1});x.box(-.24,.98,.1,.2,.34,.12,0x5e443a);x.box(.36,.08,.3,.3,.14,.24,0x4a3830,{rx:.6,rz:.6});x.fin(0,0,.0,.16,.3,.1,.84,0x1e1512,0);}),
aTenda:F(x=>{const n=8;for(let i=0;i<n;i++){const a=(i+.5)/n*6.28319;x.box(Math.sin(a)*.62,-.05,Math.cos(a)*.62,.03,.16,.03,0x4a3626);}x.cil(0,0,0,.56,.46,.22,n,0xe8ecf0);x.cil(0,.02,0,.565,.555,.05,n,0xffffff,{t:1});x.cil(0,.22,0,.56,.16,.44,n,0xdfe5ea);x.cil(0,.66,0,.16,.03,.24,n,0xffffff,{t:1});x.cil(0,.86,0,.015,.012,.3,4,0x4a3626);x.quad([0,1.14,0],[.2,1.09,0],[.2,1.0,0],[0,.98,0],0x2e4a86);x.quad([0,.98,0],[.2,1.0,0],[.2,1.09,0],[0,1.14,0],0x2e4a86);x.in(0,0,0,.39,()=>x.fin(0,0,0,.18,.3,.1,.99,0x2a2420,0));}),

/* pirati: baracche di assi storte su pali, con toppe sul tetto */
pA:F(x=>{for(const a of[-.45,.45]){x.asta([a,-.05,.48],[a,-1.15,-1.1],.035,0x4a3322);x.asta([a,-.05,.05],[a,-.75,-1.1],.03,0x4a3322);}x.box(0,-.08,-.35,1.35,.08,1.85,0x8a6a48);x.box(0,0,0,.92,.52,.68,0x7d5a3c,{rx:1.04});for(const a of[-.3,-.1,.12,.32])x.box(a,0,.34,.03,.52,.03,0x5a3d29);x.in(0,.5,0,.0,()=>{x.quad([-.62,.02,.5],[.62,.08,.5],[.6,.42,-.06],[-.6,.36,-.06],0xb8a088,1);x.quad([.62,.02,-.52],[-.62,-.02,-.52],[-.6,.36,-.06],[.6,.42,-.06],0xb8a088,1);x.quad([-.62,-.03,.5],[-.6,.31,-.06],[.6,.37,-.06],[.62,.03,.5],0x3e2a1c);x.tri([.46,0,.34],[.46,0,-.34],[.47,.37,-.05],0x6b4a32);x.tri([-.46,0,-.34],[-.46,0,.34],[-.47,.33,-.05],0x6b4a32);x.quad([.1,.17,.31],[.42,.18,.31],[.42,.34,.06],[.1,.33,.06],0x9a3a34);});
 x.fin(0,-.5,.02,.17,.32,.95,.68,0x2a1c14,0);x.fin(0,.5,.18,.16,.15,.95,.68,0xffb860,1);x.fin(1,0,.18,.16,.15,.97,.68,0xffb860,1);x.box(.6,0,.5,.03,.42,.03,0x4a3322);x.box(.6,.36,.5,.07,.1,.07,0xffc870,{l:1});x.in(-.62,0,.3,0,()=>{for(let i=0;i<5;i++)x.box(0,-.25-i*.2,0,.03,.025,.2,0x4a3322);});}),
pB:F(x=>{for(const a of[-.42,.42]){x.asta([a,-.05,.46],[a,-1.15,-1.1],.035,0x4a3322);x.asta([a,-.05,.05],[a,-.75,-1.1],.03,0x4a3322);}x.box(0,-.08,-.35,1.2,.08,1.8,0x7a5c3e);x.box(-.1,0,-.05,.76,.46,.62,0x6b4a32);x.box(.02,.46,-.05,.62,.36,.54,0x8a6646);x.in(.02,.82,-.05,.06,()=>{x.timpano(0,0,0,.6,.52,.3,0x7d5a3c);x.falde(0,-.04,0,.84,[[.4,0],[.18,.2],[0,.36]],0xb8a088,{bordo:0x3e2a1c});});x.fin(0,-.4,.02,.16,.3,.76,.52,0x2a1c14,0);x.fin(0,.2,.56,.16,.14,.76,.44,0xffb860,1);x.fin(1,0,.56,.16,.14,.66,.54,0xffb860,1);x.cil(.42,.2,-.2,.05,.045,.5,6,0x4a4a50);x.box(-.5,0,.44,.18,.18,.18,0x8a6a48);x.cil(.42,0,.38,.09,.09,.2,7,0x6a4a32);}),

/* Ramsgate: pietra e intonaco, travi, tetti alti e un po' curvi */
sA:F(x=>{x.box(0,-.5,0,1,.72,.72,0x9a9184);x.box(0,.22,0,1.06,.34,.78,0xe2d8c2);travi(x,1.06,.78,.22,.34,0x5a4030);x.timpano(0,.56,0,1.04,.76,.56,0xd9cdb4);x.falde(0,.48,0,1.24,[[.52,0],[.36,.18],[.17,.44],[0,.68]],0xbcc2d2,{bordo:0x4a3626});x.box(.32,.6,-.16,.14,.62,.14,0x9a8478);
 x.in(-.2,.7,.3,0,()=>{x.box(0,0,0,.24,.2,.2,0xe2d8c2);x.in(0,0,0,1.5708,()=>x.falde(0,.18,0,.34,[[.18,0],[0,.18]],0xbcc2d2,{bordo:0x4a3626}));x.fin(0,0,.04,.12,.12,.24,.2);});x.fin(0,.1,-.02,.18,.3,1,.72,0x5a3a26,0);x.fin(0,-.55,.3,.15,.17,1.06,.78);x.fin(0,.6,.3,.15,.17,1.06,.78);x.fin(1,0,.3,.15,.17,1.06,.78);x.fin(2,-.4,.3,.15,.17,1.06,.78);x.fin(2,.4,.3,.15,.17,1.06,.78);x.fin(3,0,.66,.13,.16,1.04,.6);}),
sB:F(x=>{x.box(0,-.5,0,.8,.86,.74,0xd9cdb4);travi(x,.8,.74,0,.36,0x5a4030);x.box(0,.36,0,.88,.36,.82,0xcfc2a6);travi(x,.88,.82,.36,.36,0x5a4030);x.timpano(0,.72,0,.86,.8,.6,0xe2d8c2);x.falde(0,.64,0,1.06,[[.55,0],[.38,.2],[.18,.48],[0,.72]],0xbcc2d2,{bordo:0x4a3626});x.box(-.26,.86,.12,.13,.52,.13,0x9a8478);x.fin(0,-.4,.0,.18,.28,.8,.74,0x5a3a26,0);x.fin(0,.4,.08,.16,.16,.8,.74);for(const f of[0,1,2,3]){x.fin(f,-.4,.45,.13,.16,.88,.82);x.fin(f,.4,.45,.13,.16,.88,.82);}x.fin(1,0,.86,.12,.15,.86,.5);}),
sC:F(x=>{x.box(0,-.5,0,.96,.92,.6,0xe2d8c2);travi(x,.96,.6,0,.42,0x4e3826);x.timpano(0,.42,0,.94,.58,.46,0xd9cdb4);x.falde(0,.36,0,1.14,[[.42,0],[.28,.15],[.13,.36],[0,.54]],0xbcc2d2,{bordo:0x4a3626});x.in(.22,0,.36,1.5708,()=>{x.box(0,-.5,0,.5,.86,.44,0xcfc2a6);x.timpano(0,.36,0,.48,.42,.34,0xcfc2a6);x.falde(0,.3,0,.62,[[.33,0],[.16,.22],[0,.4]],0xbcc2d2,{bordo:0x4a3626});});x.fin(0,-.5,-.02,.16,.28,.96,.6,0x5a3a26,0);x.fin(0,-.85,.12,.1,.15,.96,.6);x.fin(1,0,.12,.14,.16,.96,.6);x.fin(3,0,.12,.14,.16,.96,.6);x.fin(2,0,.12,.3,.16,.96,.6);x.box(-.3,.5,-.1,.13,.48,.13,0x9a8478);}),
/* officina: ciminiera di metallo, portone, tettoia */
sD:F(x=>{x.box(0,-.5,0,1.1,1,.8,0x9a8a78);x.box(0,.5,0,1.16,.05,.86,0x5a4a3a);x.timpano(0,.55,0,1.06,.76,.3,0x7a6a58);x.falde(0,.52,0,1.2,[[.5,0],[.24,.18],[0,.36]],0xbcc2d2,{bordo:0x4a3626});x.cil(.34,.5,-.14,.09,.075,.85,8,0x4a4a52);x.cil(.34,1.32,-.14,.11,.11,.06,8,0x3a3a42);x.cil(-.36,.55,.1,.13,.13,.34,8,0x8a6a4a);x.fin(0,-.2,-.02,.36,.36,1.1,.8,0x4a3222,0);x.fin(0,.6,.14,.2,.16,1.1,.8,0xffa850,1);x.box(-.2,.38,.48,.6,.03,.3,0x7a5a3a);x.fin(1,0,.14,.3,.14,1.1,.8,0xffa850,1);}),
/* cime dei palazzi di Ostia: misura 1 = la pianta del palazzo */
fA:F(x=>{x.box(0,0,0,.72,.5,.72,0x9aa6b8);x.box(0,.5,0,.46,.45,.46,0x8a96a8);x.box(0,.95,0,.05,.95,.05,0xd0d6e0);x.box(0,1.9,0,.07,.07,.07,0xff5a3a,{l:1});for(let f=0;f<4;f++)x.fin(f,0,.12,.5,.14,.72,.72,0xbfe6ff,.6);}),
fB:F(x=>{x.cil(0,0,0,.44,.44,.12,12,0x7a8698);x.cil(0,.12,0,.5,.5,.05,12,0x5a6474);x.cil(0,.171,0,.34,.34,.004,12,0xe8c040);x.cil(0,.176,0,.27,.27,.004,12,0x5a6474);x.box(.34,.12,.34,.12,.3,.12,0x8a96a8);}),
fC:F(x=>{x.box(0,0,0,.94,.1,.94,0x7a8698);for(const[a,b]of[[-.24,-.2],[.24,-.2],[0,.24]]){x.box(a,.1,b,.3,.16,.26,0xaab4c2);x.cil(a,.26,b,.1,.1,.03,8,0x3a4250);}x.box(-.36,.1,.34,.04,.6,.04,0xc0c8d4);x.box(-.36,.5,.34,.24,.02,.03,0xc0c8d4);}),
fD:F(x=>{x.box(0,0,0,.98,.75,.98,0x8a98ac,{rx:.42,rz:.42});x.cil(0,.75,0,.16,.02,1.15,4,0xc0c8d4);x.box(0,1.86,0,.06,.06,.06,0xffd84a,{l:1});for(let f=0;f<4;f++)x.in(0,0,0,f*1.5708,()=>x.quad([-.2,.12,.462],[.2,.12,.462],[.12,.62,.27],[-.12,.62,.27],0xbfe6ff,0,.55));})
};
const MODs={ala(x,s=1){x.box(0,-.5,0,1*s,.62,.62,0x7c828a);x.box(0,.12,0,.96*s,.36,.58,0xcfc4b2);travi(x,.96*s,.58,.12,.36,0x4a3626);x.timpano(0,.48,0,.94*s,.56,.5,0xb9ab96);x.falde(0,.42,0,1.12*s,[[.4,0],[.27,.18],[.12,.42],[0,.6]],0xb8c0cc,{neve:1,bordo:0x4a3626});x.fin(0,-.4,.22,.13,.15,.96*s,.58);x.fin(1,0,.22,.13,.15,.96*s,.58);x.fin(2,.3,.22,.13,.15,.96*s,.58);}};
function MOD_pezzo(x,t,r,h){x.cil(0,-.6,0,r*1.08,r*.94,h+.6,9,0x929aa4);x.cil(0,h,0,r*1.16,r*1.16,.12,9,0x7f8791);x.cil(0,h+.12,0,r*1.1,0,r*2.8,9,0xb8c0cc,{t:1});x.cil(0,h+.12+r*1.8,0,r*.4,0,r,9,0xeef4fa);x.fin(0,0,h*.7,.07,.2,.1,r*1.95);}
/* chioma o cupola: mezza sfera schiacciata, un po' irregolare */
function palla(x,a,y,b,r,k,col,t=0,n=9,m=5){const P=(i,j)=>{const q=(i%n)/n*6.28319,f=m===3?j/m*1.5708:-.55+j/m*2.12,d=1+(m===3?0:(H((i%n)*7+j*13+a*5+b*3)-.5)*.2);return[a+Math.sin(q)*Math.cos(f)*r*d,y+Math.sin(f)*r*k*d,b+Math.cos(q)*Math.cos(f)*r*d];};
 for(let j=0;j<m;j++)for(let i=0;i<n;i++){const A=P(i,j),B=P(i+1,j),C=j===m-1?[a,y+r*k,b]:P(i+1,j+1);if(j===m-1)x.tri(A,B,C,col,t?2:0);else x.quad(A,B,C,P(i,j+1),col,t?2:0);}}

/* ---------- materiale unico: tinta solo sui tetti, tegole, intonaco, finestre che si accendono di notte ---------- */
let MATE=null;
function materiale(K){if(MATE)return MATE;const m=new THREE.MeshStandardMaterial({vertexColors:true,flatShading:true,roughness:.86});
 m.onBeforeCompile=sh=>{sh.vertexShader=sh.vertexShader.replace('#include <color_vertex>','vColor=color;\n#ifdef USE_INSTANCING_COLOR\nvColor*=mix(vec3(1.),instanceColor,min(aK.x,1.));\n#endif');};
 return MATE=K.arricchisci(m,{k:'edificio',vp:'attribute vec2 aK;varying vec2 vK;',v:'vK=aK;',fp:'varying vec2 vK;float hE;',
  c:`{float px=length(fwidth(vL)),v=1.-smoothstep(.02,.1,px);float te=fract(vL.y*11.);bool fo=vK.x>1.5,tg=vK.x>.5&&!fo;hE=tg?te*.5*v:r3(vL*(fo?9.:16.))*(fo?1.2:.3)*v;if(fo)diffuseColor.rgb*=.62+.75*f3(vL*7.);diffuseColor.rgb*=(.84+.3*f3(vL*3.+vQ*.6))*(tg?mix(1.,.76+.36*te,v):1.);diffuseColor.rgb*=mix(.72,1.,smoothstep(-.1,.25,vL.y));}`,
  n:'normal=rilievo(normal,vViewPosition,hE*.05,1.);',e:'totalEmissiveRadiance+=diffuseColor.rgb*vK.y*mix(1.5,.16,uG);'});}
const GEO={},LITE={};
const geo=n=>GEO[n]||(GEO[n]=MOD[n]());
/* da lontano: la stessa casa fatta di una scatola e due falde */
function lite(n){if(LITE[n])return LITE[n];const g=geo(n);g.computeBoundingBox();const b=g.boundingBox,c=g.attributes.color.array,k=g.attributes.aK.array,s=[0,0,0,0],t=[0,0,0,0];for(let i=0;i<k.length/2;i++){const q=k[i*2]>.5?t:s;q[0]+=c[i*3];q[1]+=c[i*3+1];q[2]+=c[i*3+2];q[3]++;}
 const x=new Forma(),M=(q,n)=>{const e=new THREE.Color(q[0]/(q[3]||1),q[1]/(q[3]||1),q[2]/(q[3]||1));return e.getHex();},w=(b.max.x-b.min.x)*.84,d=(b.max.z-b.min.z)*.8,h=b.max.y;
 x.box(0,-.3,0,w,h*.52+.3,d,M(s));if(t[3]){x.timpano(0,h*.52,0,w,d,h*.42,M(s));if(n[0]==='g'&&n!=='gMuro')x.falde(0,h*.46,0,w*1.12,[[d*.62,0],[d*.22,h*.34],[0,h*.52]],M(t),{neve:1});else x.falde(0,h*.46,0,w*1.12,[[d*.62,0],[0,h*.52]],M(t));}return LITE[n]=x.geo();}

/* ---------- terreno: altezza in un punto, con gli stessi triangoli della mappa ---------- */
function suolo(d){const{nx,ny,step,x0,z0,h}=d;return(x,z)=>{const u=(x-x0)/step,v=(z-z0)/step,j=Math.floor(u),i=Math.floor(v);if(i<0||j<0||i>=ny-1||j>=nx-1)return null;const k=i*nx+j,a=h[k],b=h[k+1],c=h[k+nx],e=h[k+nx+1];if(!a||!b||!c||!e)return null;
  const s=u-j,t=v-i,y=s+t<=1?a+(b-a)*s+(c-a)*t:e+(c-e)*(1-s)+(b-e)*(1-t);return y/600-1;};}

/* ---------- cantiere di un'isola ---------- */
class Cantiere{
 constructor(d,K){this.d=d;this.K=K;this.y=suolo(d);this.gr=[];this.g=null;this.occ=new Map();this.vie=[];this.fitto={oscuro:.9,glaciale:2,terrestre:1.1,folgorante:1}[d.name]||0;}
 /* apre un luogo: gli edifici messi dopo stanno insieme e passano insieme dalla versione vicina a quella lontana */
 luogo(x,z,r,vic){this.g={x,z,r,vic:vic||r*4+90,L:{}};this.gr.push(this.g);}
 metti(n,x,z,rot,s,o={}){const y=o.y??this.y(x,z);if(y===null)return false;const S=s.length?s:[s,s,s];(this.g.L[n]=this.g.L[n]||[]).push([x,y+(o.dy||0),z,rot,S[0],S[1],S[2],o.t??0xffffff,o.ex??1]);return true;}
 /* occupazione: rettangoli girati, controllati con la separazione degli assi */
 libero(x,z,rot,w,p,segna=true){const c=Math.cos(rot),s=Math.sin(rot),R={x,z,c,s,a:w/2,b:p/2},q=2,X=Math.floor(x/q),Z=Math.floor(z/q),n=Math.ceil((Math.hypot(w,p)/2+1.6)/q);
  for(let i=-n;i<=n;i++)for(let j=-n;j<=n;j++){const L=this.occ.get((X+i)+'_'+(Z+j));if(L)for(const o of L)if(tocca(R,o))return false;}
  if(segna){const k=X+'_'+Z;(this.occ.get(k)||this.occ.set(k,[]).get(k)).push(R);}return true;}
 occupa(x,z,rot,w,p){const q=2,k=Math.floor(x/q)+'_'+Math.floor(z/q);(this.occ.get(k)||this.occ.set(k,[]).get(k)).push({x,z,c:Math.cos(rot),s:Math.sin(rot),a:w/2,b:p/2});}
 /* pavimentazione di una zona qualsiasi, dal suo contorno */
 selciato(F,col){this.vie.push([F,0,col,'suolo']);}
 /* il bosco si ferma al contorno F e lì vicino ha alberi più piccoli */
 radura(F){let x=0,z=0,r=0;F.forEach(p=>{x+=p[0]/F.length;z+=p[1]/F.length;});F.forEach(p=>{r=Math.max(r,Math.hypot(p[0]-x,p[1]-z));});(this.radure=this.radure||[]).push({F,x,z,r});}
 /* case ai due lati di una via; scegli(t) dà [modello, larghezza, profondità, scala] */
 lungo(P,lar,scegli,o={}){const pas=o.passo||.06,S=[0];for(let i=1;i<P.length;i++)S.push(S[i-1]+Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]));const l=S[S.length-1];if(l<.4)return;
  const su=u=>{let i=1;while(i<S.length-1&&S[i]<u)i++;const e=S[i]-S[i-1]||1,t=(u-S[i-1])/e;return[P[i-1][0]+(P[i][0]-P[i-1][0])*t,P[i-1][1]+(P[i][1]-P[i-1][1])*t];};
  for(const g of[1,-1]){let t=o.testa??.1;while(t<l){this.n=(this.n||0)+1;const r=this.n,[m,w,p,s]=scegli(H(r*1.7),r);if(t+w*s>l){t+=.3;continue;}
    const a=su(t),b=su(t+w*s),c=su(t+w*s/2),e=Math.hypot(b[0]-a[0],b[1]-a[1])||1,dx=(b[0]-a[0])/e,dz=(b[1]-a[1])/e,cx=(c[0]+(a[0]+b[0])/2)/2,cz=(c[1]+(a[1]+b[1])/2)/2;
    const f=lar/2+p*s/2+.05+H(r+.3)*(o.irr??.06),x=cx-dz*g*f,z=cz+dx*g*f;if((o.vuoti&&H(r+.7)<o.vuoti)||(o.dentro&&!o.dentro(x,z))){t+=w*s+pas;continue;}
    const rr=Math.atan2(cx-x,cz-z)+(H(r+.9)-.5)*(o.storto??.05);   /* la facciata guarda la strada */
    if(this.regge(x,z,w*s,o.pend||.35*s+.1)&&this.libero(x,z,rr,w*s*.98,p*s)){this.metti(m,x,z,rr,s,{t:o.tinte[Math.floor(H(r+.5)*o.tinte.length)],y:this.piede(x,z,rr,w*s,p*s)});t+=w*s+pas+H(r+.2)*(o.gioco??.08);}else t+=.25;}}}
 attorno(x,z,n,w,p,f,rot=0,pend=.5){let q=0;for(let i=0;i<14&&q<n;i++){this.n=(this.n||0)+1;const k=this.n,g=i<4?[[w,0],[-w,0],[0,p],[0,-p]][i]:[(H(k)-.5)*3.4*w,(H(k+.5)-.5)*3.4*p],e=i<4?1.06+H(k)*.12:1,a=g[0]*e,b=g[1]*e,c=Math.cos(rot),s=Math.sin(rot),X=x+a*c+b*s,Z=z-a*s+b*c;if(this.regge(X,Z,w*.7,pend)&&this.libero(X,Z,rot,w,p)){f(X,Z,k);q++;}}}
 regge(x,z,w,m){const a=this.y(x,z);if(a===null)return false;for(const[i,j]of[[w,0],[-w,0],[0,w],[0,-w]]){const b=this.y(x+i*.6,z+j*.6);if(b===null||Math.abs(b-a)>m)return false;}return !this.acqua(x,z);}
 acqua(x,z){const A=this.d.acque;if(!A||!A.laghi)return false;return A.laghi.some(l=>{let c=false;const p=l.p;for(let i=0,j=p.length-1;i<p.length;j=i++)if((p[i][1]>z)!==(p[j][1]>z)&&x<(p[j][0]-p[i][0])*(z-p[i][1])/(p[j][1]-p[i][1])+p[i][0])c=!c;return c;});}
 piede(x,z,rot,w,p){const c=Math.cos(rot),s=Math.sin(rot);let m=1e9,t=0;for(const[a,b]of[[1,1],[1,-1],[-1,1],[-1,-1]]){const y=this.y(x+a*w/2*c+b*p/2*s,z-a*w/2*s+b*p/2*c);if(y!==null){m=Math.min(m,y);t++;}}const y=this.y(x,z);return t?m*.6+y*.4:y;}
 via(P,l,col){this.vie.push([P,l,col]);}
 piazza(x,z,r,col,n=20){this.vie.push([null,r,col,x,z,n]);}
 /* divide i luoghi grandi in settori: solo le case vicine sono complete. I monumenti restano completi anche da più lontano */
 settori(){const o=[],MON=new Set(['gCastello','gRocca','oRocca','oPagoda','tGrande','tAlbero','rTempio','aLab','oPorta','gPorta','gTorre','fA','fB','fC','fD','gradino']),q=this.d.name==='ramsgate'?3:12,lon=this.d.name==='ramsgate'?16:52;
  for(const g of this.gr){const M=new Map();for(const n in g.L)for(const e of g.L[n]){const m=MON.has(n),k=m?'m':Math.floor(e[0]/q)+'_'+Math.floor(e[2]/q);let s=M.get(k);if(!s)M.set(k,s={x:m?g.x:(Math.floor(e[0]/q)+.5)*q,z:m?g.z:(Math.floor(e[2]/q)+.5)*q,vic:m?g.vic:lon+q*.7,L:{},g});(s.L[n]=s.L[n]||[]).push(e);}for(const s of M.values())o.push(s);}this.gr=o;}
 /* tutto un luogo visto da lontano: un oggetto solo, con le case semplici già al loro posto */
 lontano(L,G,mat){const K=this.K,p=[],c=[],k=[],y=[],t=new THREE.Color();for(const n in L){const g=lite(n),P=g.attributes.position.array,C=g.attributes.color.array,Q=g.attributes.aK.array;
   for(const e of L[n]){const a=Math.cos(e[3]),b=Math.sin(e[3]);t.set(e[7]);for(let i=0;i<P.length;i+=3){const X=P[i]*e[4],Z=P[i+2]*e[6],q=i/3*2,m=Q[q]>.5;p.push(e[0]+X*a+Z*b,0,e[2]-X*b+Z*a);y.push(e[1],P[i+1]*e[5],e[8]);c.push(C[i]*(m?t.r:1),C[i+1]*(m?t.g:1),C[i+2]*(m?t.b:1));k.push(0,0);}}}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('color',new THREE.Float32BufferAttribute(c,3));g.setAttribute('aK',new THREE.Float32BufferAttribute(k,2));
  const M=new THREE.Mesh(g,this.semplice=this.semplice||new THREE.MeshStandardMaterial({vertexColors:true,flatShading:true,roughness:.86}));M.castShadow=M.receiveShadow=true;G.add(M);
  K.agg.push(()=>{const A=g.attributes.position.array;for(let i=0;i<y.length;i+=3)A[i+1]=(y[i+2]?y[i]*K.EX():y[i])+y[i+1];g.attributes.position.needsUpdate=true;g.computeBoundingSphere();});return M;}
 /* disegna strade ed edifici */
 fine(){this.settori();const K=this.K,G=K.gruppo,mat=materiale(K),d=this.d;
  if(this.vie.length){const pos=[],col=[],ix=[],yy=[],P=(x,z,c,s)=>{const y=this.y(x,z);const C=rgb(c),f=.9+H(x*3.1+z*7.7)*.2;pos.push(x,0,z);yy.push((y??-1e3),s);col.push(C[0]*f,C[1]*f,C[2]*f);return pos.length/3-1;},ok=(...v)=>v.every(i=>yy[i*2]>-900);
   const suo=this.vie.filter(v=>v[3]==='suolo');this.vie=this.vie.filter(v=>v[3]!=='suolo');
   for(const[F,,c]of suo){const q=Math.min(.8,d.step*.4),xs=F.map(p=>p[0]),zs=F.map(p=>p[1]);for(let x=Math.min(...xs);x<Math.max(...xs);x+=q)for(let z=Math.min(...zs);z<Math.max(...zs);z+=q){
     let G=F;for(const[k,m,g]of[[0,x,1],[0,x+q,-1],[1,z,1],[1,z+q,-1]]){const o=[];for(let i=0;i<G.length;i++){const a=G[i],b=G[(i+1)%G.length],da=(a[k]-m)*g,db=(b[k]-m)*g;if(da>=0)o.push(a);if(da*db<0){const t=da/(da-db);o.push([a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t]);}}G=o;if(G.length<3)break;}
     if(G.length<3)continue;const su=(a,b,e)=>{const p=i=>[pos[i*3],pos[i*3+2]],A=p(a),B=p(b),E=p(e);if((B[1]-A[1])*(E[0]-A[0])-(B[0]-A[0])*(E[1]-A[1])>0)ix.push(a,b,e);else ix.push(a,e,b);};const V=G.map(p=>P(p[0],p[1],c,.02));if(G.length===4&&Math.abs((G[2][0]-G[0][0])*(G[2][1]-G[0][1]))>q*q*.98){if(ok(...V)){su(V[0],V[1],V[2]);su(V[0],V[2],V[3]);}}
     else for(const t of THREE.ShapeUtils.triangulateShape(G.map(p=>new THREE.Vector2(p[0],p[1])),[]))if(ok(V[t[0]],V[t[1]],V[t[2]]))su(V[t[0]],V[t[1]],V[t[2]]);}}
   for(const[L,l,c,X,Z,n]of this.vie){if(!L){const m=Math.max(1,Math.ceil(l/d.step*1.6));let pr=null;for(let a=0;a<=m;a++){const R=[];for(let i=0;i<=n;i++){const q=i/n*6.28319;R.push(P(X+Math.sin(q)*l*a/m,Z+Math.cos(q)*l*a/m,c,.06));}if(pr)for(let i=0;i<n;i++)if(ok(pr[i],pr[i+1],R[i],R[i+1]))ix.push(pr[i],R[i],R[i+1],pr[i],R[i+1],pr[i+1]);pr=R;}continue;}
    let u=null;for(let i=0;i<L.length;i++){const a=L[Math.max(0,i-1)],b=L[Math.min(L.length-1,i+1)],e=Math.hypot(b[0]-a[0],b[1]-a[1])||1,nx=-(b[1]-a[1])/e*l/2,nz=(b[0]-a[0])/e*l/2;
     const st=i?Math.max(1,Math.ceil(Math.hypot(L[i][0]-L[i-1][0],L[i][1]-L[i-1][1])/(d.step*.35))):1;for(let q=1;q<=st;q++){const x=i?L[i-1][0]+(L[i][0]-L[i-1][0])*q/st:L[0][0],z=i?L[i-1][1]+(L[i][1]-L[i-1][1])*q/st:L[0][1],v=l>.5?[1,.33,-.33,-1].map(e=>P(x+nx*e,z+nz*e,c,.07)):[P(x+nx,z+nz,c,.055),P(x-nx,z-nz,c,.055)];if(u&&ok(...u,...v))for(let e=1;e<v.length;e++)ix.push(u[e-1],v[e-1],u[e],u[e],v[e-1],v[e]);u=v;}}}
   const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('color',new THREE.Float32BufferAttribute(col,3));g.setIndex(ix);g.setAttribute('normal',new THREE.Float32BufferAttribute(pos.map((v,i)=>i%3===1?1:0),3));
   const mm=K.arricchisci(new THREE.MeshStandardMaterial({vertexColors:true,roughness:.95,polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-3,side:THREE.DoubleSide}),{k:'via',c:'{float s='+(1/d.step*2.8).toFixed(2)+';diffuseColor.rgb*=.72+.36*f3(vQ*s*3.)+.24*r3(vQ*s*14.);}'});
   const M=new THREE.Mesh(g,mm);M.receiveShadow=true;G.add(M);const f=d.name==='ramsgate'?.25:1;K.agg.push(()=>{const p=g.attributes.position.array;for(let i=0;i<yy.length/2;i++)p[i*3+1]=yy[i*2]*K.EX()+yy[i*2+1]*f;g.attributes.position.needsUpdate=true;g.computeBoundingSphere();});}
  const cc=new THREE.Color();for(const g of this.gr){g.V=[];g.B=[];const fai=(geom,L)=>{const M=new THREE.InstancedMesh(geom,mat,L.length);L.forEach((p,i)=>M.setColorAt(i,cc.set(p[7])));M.castShadow=M.receiveShadow=true;G.add(M);
     K.agg.push(()=>{L.forEach((p,i)=>K.metti(M,i,p[0],p[8]?p[1]*K.EX():p[1],p[2],p[3],p[4],p[5],p[6]));M.instanceMatrix.needsUpdate=true;M.computeBoundingSphere();});return M;};
    for(const n in g.L)g.V.push(fai(geo(n),g.L[n]));g.B.push(this.lontano(g.L,G,mat));
    g.V.forEach(m=>m.visible=false);g.on=false;}
  /* tutta l'isola in un pezzo solo, per la vista del mondo */
  const TUT={};for(const g of this.gr)for(const n in g.L)(TUT[n]=TUT[n]||[]).push(...g.L[n]);const isola=this.lontano(TUT,G,mat);isola.visible=false;let mondo=false;d.edifici=Object.values(TUT).reduce((a,l)=>a+l.length,0);
  /* da vicino gli edifici veri, da lontano quelli semplici */
  const c=new THREE.Vector3(),gr=this.gr;K.ogni(()=>{if(!G.visible)return;
{c.set(d.label.x,0,d.label.z).applyMatrix4(G.matrixWorld);const m=K.cam.position.distanceTo(c)>(mondo?1200:1300);if(m!==mondo){mondo=m;isola.visible=m;for(const g of gr){g.on=false;g.V.forEach(o=>o.visible=false);g.B.forEach(o=>o.visible=!m);}K.ombre();}if(m)return;}
   for(const g of gr){c.set(g.x,0,g.z).applyMatrix4(G.matrixWorld);const on=K.cam.position.distanceTo(c)<g.vic*(g.on?1.08:1);if(on!==g.on){g.on=on;g.V.forEach(m=>m.visible=on);g.B.forEach(m=>m.visible=!on);K.ombre();}}});}
}
function tocca(A,B){const dx=B.x-A.x,dz=B.z-A.z,r=A.a+A.b+B.a+B.b;if(dx*dx+dz*dz>r*r)return false;
 for(const[u,v]of[[A.c,-A.s],[A.s,A.c],[B.c,-B.s],[B.s,B.c]]){const p=R=>Math.abs(u*R.c-v*R.s)*R.a+Math.abs(u*R.s+v*R.c)*R.b;if(Math.abs(dx*u+dz*v)>p(A)+p(B))return false;}return true;}

/* ---------- strade di una città rotonda: vie dal centro e anelli ---------- */
function ragnatela(K,o){const{x,z,r0,R,n,pas,sg=()=>1,lar=.3}=o,anelli=[],raggi=[];let r=r0;while(r<R-.2){anelli.push(r);r+=pas;}anelli.push(R);
 const pt=(a,q)=>[x+Math.sin(a)*q*sg(a),z+Math.cos(a)*q*sg(a)];
 anelli.forEach((q,i)=>{const N=Math.max(16,Math.round(q*6.28/1.1)),P=[];for(let k=0;k<=N;k++)P.push(pt(k/N*6.28319,q));if(i<anelli.length-1||o.ultimo)raggi.push([P,lar]);});
 for(let i=0;i<anelli.length-1;i++){const m=anelli[i],q=anelli[i+1],k=n*Math.max(1,Math.round(m/r0*.8));for(let j=0;j<k;j++){const a=j/k*6.28319+(o.f||0);const P=[];for(let t=0;t<=3;t++)P.push(pt(a,m+(q-m)*t/3));raggi.push([P,j%(k/n)===0?lar*1.5:lar]);}}
 return raggi;}
const TIN={gla:[0x8fa3c4,0x7f8fac,0x9c8880,0x8d9cae,0x7e96b4],osc:[0x566074,0x8e434c,0x4f4f6c,0x68527a,0x58687a],ter:[0x6a9a4a,0x5a8a52,0x7a8f4a,0x568048],ram:[0x7d94bf,0x6c7fa8,0xb0584a,0x7488b4,0x8490b2],cot:[0xd08058,0xc0704c,0xd89068],pir:[0x7a5a44,0x6a5040,0x8a6a50,0x5e5248],blu:[0x3a5a9a,0x34508a]};

/* ---------- piante dei villaggi: ognuno ha la sua forma. Coordinate locali [est, nord] ---------- */
const TAU=6.28319,polo=(r,a)=>[Math.sin(a)*r,Math.cos(a)*r],
 arcoL=(r,a,b,cu=0,cv=0,n)=>{n=n||Math.max(4,Math.ceil(Math.abs(b-a)*r/.3));return Array.from({length:n+1},(_,i)=>{const p=polo(r,a+(b-a)*i/n);return[p[0]+cu,p[1]+cv];});},
 giro=(f,n=60)=>Array.from({length:n},(_,i)=>polo(f(i/n*TAU),i/n*TAU)),
 stellaL=(n,R,r,a=0)=>Array.from({length:n*2},(_,i)=>polo(i%2?r:R,a+i*Math.PI/n)),
 scala=(F,k,u=0,v=0)=>F.map(p=>[u+(p[0]-u)*k,v+(p[1]-v)*k]),chiudi=F=>[...F,F[0]],
 dentroP=(F,x,y)=>{let c=false;for(let i=0,j=F.length-1;i<F.length;j=i++)if((F[i][1]>y)!==(F[j][1]>y)&&x<(F[j][0]-F[i][0])*(y-F[i][1])/(F[j][1]-F[i][1])+F[i][0])c=!c;return c;},
 bordo=(F,x,y)=>{let m=1e9;for(let i=0;i<F.length;i++){const a=F[i],b=F[(i+1)%F.length],u=b[0]-a[0],v=b[1]-a[1],t=Math.max(0,Math.min(1,((x-a[0])*u+(y-a[1])*v)/(u*u+v*v||1)));m=Math.min(m,Math.hypot(x-a[0]-u*t,y-a[1]-v*t));}return m;},
 fitta=(P,q=.3)=>{const o=[P[0]];for(let i=1;i<P.length;i++){const a=P[i-1],b=P[i],n=Math.max(1,Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/q));for(let k=1;k<=n;k++)o.push([a[0]+(b[0]-a[0])*k/n,a[1]+(b[1]-a[1])*k/n]);}return o;},
 /* vie parallele con angolo a, tagliate dal contorno */
 righe=(F,a,passo,f=0,m=.3)=>{const c=Math.cos(a),s=Math.sin(a),o=[];for(let k=-14;k<=14;k++){const h=(k+f)*passo;let L=[];for(let t=-16;t<=16;t+=.15){const p=[t*c-h*s,t*s+h*c];if(dentroP(F,p[0],p[1])&&bordo(F,p[0],p[1])>m)L.push(p);else{if(L.length>5)o.push([L[0],L[L.length-1]]);L=[];}}if(L.length>5)o.push([L[0],L[L.length-1]]);}return o;},
 /* nastro: contorno attorno a una linea, con larghezza w(t) */
 lato=(L,w)=>L.map((p,i)=>{const a=L[Math.max(0,i-1)],b=L[Math.min(L.length-1,i+1)],e=Math.hypot(b[0]-a[0],b[1]-a[1])||1,q=typeof w==='function'?w(i/(L.length-1)):w;return[p[0]-(b[1]-a[1])/e*q,p[1]+(b[0]-a[0])/e*q];}),
 nastro=(L,w)=>[...lato(L,w),...lato(L,typeof w==='function'?t=>-w(t):-w).reverse()],
 linea=(f,n=40)=>Array.from({length:n+1},(_,i)=>f(i/n));
/* costruisce un villaggio: contorno e suolo, acqua, piazze, monumenti, vie, mura con porte dove passano le strade del mondo, case */
function pianta(C,c,o){const M=p=>[c.x+p[0],c.z-p[1]],F=o.forma.map(M),lar=o.lar||.2;C.luogo(c.x,c.z,o.r||6,o.vic||120);C.radura(F);if(o.suolo)C.selciato(F,o.suolo);
 const segna=(P,l)=>{for(let i=1;i<P.length;i++){const a=P[i-1],b=P[i],e=Math.hypot(b[0]-a[0],b[1]-a[1]);if(e>1e-4)C.occupa((a[0]+b[0])/2,(a[1]+b[1])/2,Math.atan2(-(b[1]-a[1]),b[0]-a[0]),e,l*.85);}};
 for(const[P,l]of o.acqua||[]){if(typeof l==='object'){C.selciato(P.map(M),l.col||0x3f74a0);C.vie[C.vie.length-1][4]=1;const X=P.map(M);for(let i=0;i<X.length;i++){const a=X[i],b=X[(i+1)%X.length],e=Math.hypot(b[0]-a[0],b[1]-a[1]);C.occupa((a[0]+b[0])/2,(a[1]+b[1])/2,Math.atan2(-(b[1]-a[1]),b[0]-a[0]),e,.2);}let u=0,v=0;X.forEach(p=>{u+=p[0]/X.length;v+=p[1]/X.length;});C.occupa(u,v,0,l.r||1,l.r||1);}else{const X=fitta(P).map(M);C.via(X,l,0x3f74a0);segna(X,l*1.1);}}
 for(const[u,v,q,col]of o.piazze||[]){const[x,z]=M([u,v]);C.piazza(x,z,q,col||o.pav,20);C.occupa(x,z,0,q*1.62,q*1.62);C.occupa(x,z,.785,q*1.62,q*1.62);}
 for(const[n,u,v,g,s,t,w=1.2]of o.mon||[]){const[x,z]=M([u,v]);C.occupa(x,z,g,w*s,w*s);C.metti(n,x,z,g,s,{t:t??0xffffff});}
 const V=(o.vie||[]).map(([P,l=lar,k])=>[fitta(P).map(M),l,k]);V.forEach(([P,l])=>{C.via(P,l,l>lar*1.25?(o.pavG||o.pav):o.pav);segna(P,l);});
 const X=[];for(const q of C.d.roads||[]){for(let i=3;i<q.length;i+=3){const a=[q[i-3],q[i-1]],b=[q[i],q[i+2]];if(Math.hypot(a[0]-c.x,a[1]-c.z)>30)continue;for(let k=0;k<F.length;k++){const p=F[k],e=F[(k+1)%F.length],D=(b[0]-a[0])*(e[1]-p[1])-(b[1]-a[1])*(e[0]-p[0]);if(!D)continue;const t=((p[0]-a[0])*(e[1]-p[1])-(p[1]-a[1])*(e[0]-p[0]))/D,w=((p[0]-a[0])*(b[1]-a[1])-(p[1]-a[1])*(b[0]-a[0]))/D;if(t>=0&&t<=1&&w>=0&&w<=1)X.push([a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,Math.atan2(-(e[1]-p[1]),e[0]-p[0])]);}}}
 for(const[u,v,g]of o.porte||[]){const[x,z]=M([u,v]);X.push([x,z,g]);}
 const m=o.mura;if(m){for(let k=0;k<F.length;k++){const a=F[k],b=F[(k+1)%F.length],l=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.max(1,Math.round(l/m.l)),g=Math.atan2(-(b[1]-a[1]),b[0]-a[0]);for(let i=0;i<n;i++){const t=(i+.5)/n,x=a[0]+(b[0]-a[0])*t,z=a[1]+(b[1]-a[1])*t;C.occupa(x,z,g,l/n,.2);if(X.some(p=>Math.hypot(p[0]-x,p[1]-z)<m.ap))continue;C.metti(m.m,x,z,g,[l/n,m.h,m.h],{t:m.tm??0xffffff});}
   if(!m.ang||m.ang(k))C.metti(m.t,a[0],a[1],0,m.st,{t:m.tt});}
  X.forEach(([x,z,g])=>{const f=[x+Math.sin(g),z+Math.cos(g)];C.metti(m.p,x,z,dentroP(F,f[0],f[1])?g+Math.PI:g,m.sp,{t:m.tt});});}
 else if(o.arco)X.slice(0,3).forEach(([x,z,g])=>C.metti(o.arco,x,z,g,o.sa||.5));
 const mg=m?.3:.18,den=(x,z)=>dentroP(F,x,z)&&bordo(F,x,z)>mg;V.forEach(([P,l,k])=>{if(k!==0)C.lungo(P,l,o.case,{tinte:o.tinte,vuoti:.06,gioco:.08,storto:.08,irr:.05,pend:.7,passo:.03,dentro:den,...o.op});});
}
const NEVE={pav:0x8d8076,pavG:0x9c948c,suolo:0xa3a2a4,op:{irr:.02,storto:.03,gioco:.04,vuoti:.03},lar:.14,tinte:TIN.gla,case:t=>t<.5?['gA',1.1,.84,.312]:t<.72?['gB',.96,.98,.29]:t<.93?['gC',1.12,1.05,.312]:['gSala',2.6,1.2,.234],mura:{m:'gMuro',t:'gTorre',p:'gPorta',l:.3,h:.26,st:.22,sp:.25,ap:.24,tt:0x7288b8}},
 CLAN={pav:0x8a7c80,pavG:0xa0949a,suolo:0x665a6c,lar:.24,tinte:TIN.osc,arco:'oTorii',sa:.55,case:t=>t<.52?['oA',1.3,1.06,.456]:t<.76?['oB',1.2,1.1,.42]:t<.86?['oC',2,2,.274]:['oD',.68,1.24,.456]};
const ROC=(u,v,g=0,s=.37)=>['gRocca',u,v,g,s,0x7288b8,2.2],PAG=(u,v,s=.48,g=0)=>['oPagoda',u,v,g,s,0x6e343c,1.7];
const cerchi=(F,ks,u=0,v=0)=>ks.map(k=>[chiudi(scala(F,k,u,v))]);

/* ---------- villaggi cresciuti da soli: contorno irregolare, vie storte, mai due uguali. Tutto nasce dal seme n ---------- */
const caso=(n,k)=>H(n*17.31+k*5.77+.13),
 /* contorno irregolare: allungato in una direzione a caso, con gobbe e rientranze */
 sagoma=(n,forza=1)=>{const f=[2,3,4,5].map((k,i)=>[k,(.05+.13*caso(n,i))*forza*[1,1,.75,.55][i],caso(n,i+9)*TAU]);return a=>f.reduce((q,[k,m,p])=>q+m*Math.cos(k*a+p),1);},
 /* storce dolcemente un disegno: am = di quanto, lu = ogni quanto */
 storci=(n,am,lu)=>{const w=[0,1,2,3].map(i=>[TAU/lu*(.75+.6*caso(n,i+20)),TAU/lu*(.75+.6*caso(n,i+30)),caso(n,i+40)*TAU]);return p=>[p[0]+am*(Math.sin(p[1]*w[0][0]+w[0][2])*.65+Math.sin((p[0]+p[1])*w[1][0]*.7+w[1][2])*.45),p[1]+am*(Math.sin(p[0]*w[2][0]+w[2][2])*.65+Math.sin((p[0]-p[1])*w[3][1]*.7+w[3][2])*.45)];},
 taglia=(P,F,m)=>{const o=[];let L=[];for(const p of P){if(dentroP(F,p[0],p[1])&&bordo(F,p[0],p[1])>m)L.push(p);else{if(L.length>3)o.push(L);L=[];}}if(L.length>3)o.push(L);return o;};
/* tipo: 0 paese cresciuto attorno alla piazza, 1 isolati storti, 2 paese lungo una strada, 3 paese a un bivio. o: R raggio, p distanza fra le vie, nv vertici (per le mura), mo monumento, ps raggio della piazza */
function paese(n,tipo,o){const c=(k)=>caso(n,k),R=o.R,p=o.p,sg=sagoma(n,o.forza||1),W=storci(n,o.am??p*.62,R*1.25),g=c(60)*TAU,st=tipo===2?.5:tipo===1?.8:.88,co=Math.cos(g),si=Math.sin(g),rot=q=>[q[0]*co+q[1]*si,-q[0]*si+q[1]*co];
 const am=1/Math.sqrt(st),bordoR=a=>{const q=polo(R*sg(a),a);return rot([q[0]*am,q[1]*st*am]);};
 const nv=o.nv||46,F=Array.from({length:nv},(_,i)=>bordoR((i+(o.nv?(c(i+70)-.5)*.6:0))/nv*TAU)),pz=rot([(c(61)-.5)*R*.55,(c(62)-.5)*R*.3]),V=[],Q=(P,l,k)=>V.push([P,l,k]),G=o.lar*1.6;
 const storta=P=>fitta(P,p*.18).map(q=>W(rot(q)));
 if(tipo===0){const u=[pz[0]*co-pz[1]*si,pz[0]*si+pz[1]*co],nr=5+Math.floor(c(63)*3),A=Array.from({length:nr},(_,i)=>(i+(c(i+80)-.5)*.55)/nr*TAU),e=(r,a)=>{const q=polo(r*(1+.16*Math.cos(2*a+c(64)*6)+.1*Math.cos(3*a+c(65)*6)),a);return[u[0]+q[0]*1.15,u[1]+q[1]*.9];};
  A.forEach((a,i)=>Q(storta(Array.from({length:14},(_,k)=>e(o.ps*.7+k*R*.13,a+(c(i+90)-.5)*.05*k))),G));
  for(let k=1,q=o.ps+p*.62;q<R*1.9;k++,q+=p)for(let i=0;i<nr;i++){const a=A[i],b=i+1<nr?A[i+1]:A[0]+TAU;if(c(k*31+i)<.1)continue;const d=(c(k*13+i*7)-.5)*p*.34;Q(storta(Array.from({length:13},(_,t)=>e(q+d,a+(b-a)*t/12))));if(q*(b-a)>p*2.6){const m=Math.max(1,Math.round(q*(b-a)/p/3.4));for(let t=1;t<=m;t++){const h=a+(b-a)*(t+(c(k*7+t+i*3)-.5)*.5)/(m+1);Q(storta([e(q+d,h),e(q+p,h+(c(t+k)-.5)*.1)]));}}}}
 else if(tipo===1){let v=-R*2,k=0;while(v<R*2){const w=v,h=p*(.98+.22*c(k+100));Q(storta([[-R*2,w+(c(k+200)-.5)*p*.3],[R*2,w+(c(k+300)-.5)*p*.3]]),k%5===2?G:undefined);let u=-R*2+c(k+400)*p*2;while(u<R*2){if(c(k*19+Math.floor(u*3))>.12)Q(storta([[u,w],[u+(c(k*5+u)-.5)*p*.35,w+h]]));u+=p*(1.7+1.9*c(k*11+Math.floor(u*7)+3));}v+=h;k++;}Q(storta([[pz[0]*0-R*.1,-R*2],[R*.12,R*2]]),G);}
 else if(tipo===2){const a=(c(66)-.5)*1.5,b=(c(67)-.5)*.9,f=u=>a*Math.sin(u/R*1.5+c(68)*3)*R*.22+b*u*.2;const m=Array.from({length:81},(_,i)=>{const u=(i/40-1)*R*2;return[u,f(u)];});Q(storta(m),G);
  for(const s of[1,-1]){for(let q=1;q<=3;q++){const x0=-R*(.5+c(q*3+s)*.9),x1=R*(.5+c(q*5+s)*.9),d=s*p*(q+(c(q+s*4+30)-.5)*.2);Q(storta(m.filter(z=>z[0]>x0&&z[0]<x1).map(z=>[z[0],z[1]+d])));}let u=-R*1.8+c(s+110)*p;while(u<R*1.8){const l=p*(1+Math.floor(c(u*3+s)*3));Q(storta([[u,f(u)],[u+(c(u*2+s)-.5)*p*.5,f(u)+s*l]]));u+=p*(1.5+1.7*c(u*5+s*2));}}}
 else{const u=[pz[0]*co-pz[1]*si,pz[0]*si+pz[1]*co],a0=c(69)*TAU,A=[0,1,2].map(i=>a0+i*TAU/3+(c(i+120)-.5)*.9);A.forEach((a,i)=>{const d=polo(1,a),t=[d[1],-d[0]],cu=(c(i+130)-.5)*.16,z=(q,l)=>[u[0]+d[0]*q+t[0]*(l+cu*q*q/R*2),u[1]+d[1]*q+t[1]*(l+cu*q*q/R*2)];Q(storta(Array.from({length:15},(_,k)=>z(o.ps*.7+k*R*.14,0))),G);
   for(const s of[1,-1])for(let l=1;l<=2;l++){const q0=l*p*1.15+c(l+i*4+s)*p*.5;Q(storta(Array.from({length:12},(_,k)=>z(q0+k*R*.16,s*l*p*(1+.05*c(k)))))) ;}
   for(let q=o.ps+p*.6;q<R*2;q+=p*(1.3+1.3*c(q*9+i))){const s=c(q*4+i)<.5?1:-1;Q(storta([z(q,0),z(q+(c(q)-.5)*p*.5,s*p*(1+Math.floor(c(q*7)*2)))]));if(c(q*6)<.5)Q(storta([z(q,0),z(q,-s*p)]));}});}
 const vie=[];V.forEach(([P,l,k])=>taglia(P.filter(q=>Math.hypot(q[0]-pz[0],q[1]-pz[1])>o.ps*.6),F,o.m??.3).forEach(L=>vie.push([L,l,k])));
 /* le vie quasi sovrapposte a una già tracciata si saltano */
 const T=[],ok=vie.filter(([L])=>{let q=0;for(const z of L)if(T.some(t=>Math.hypot(t[0]-z[0],t[1]-z[1])<p*.42))q++;if(q>L.length*.6)return false;T.push(...L);return true;});
 /* dove resta un vuoto cresce un vicolo, che parte dalla via più vicina */
 const xs=F.map(q=>q[0]),zs=F.map(q=>q[1]),B=[];for(let x=Math.min(...xs);x<Math.max(...xs);x+=p*.3)for(let y=Math.min(...zs);y<Math.max(...zs);y+=p*.3)if(dentroP(F,x,y)&&bordo(F,x,y)>(o.m??.3)+p*.3&&Math.hypot(x-pz[0],y-pz[1])>o.ps+p*.5)B.push([x,y]);
 for(let it=0;it<34;it++){let g=null,m=p*.92,da=null;for(const q of B){let d=1e9,z=null;for(const t of T){const e=(t[0]-q[0])**2+(t[1]-q[1])**2;if(e<d){d=e;z=t;}}d=Math.sqrt(d);if(d>m){m=d;g=q;da=z;}}if(!g)break;
  const ux=g[0]-da[0],uy=g[1]-da[1],e=Math.hypot(ux,uy),k=(c(it+500)-.5)*.3,L=[];
  /* il vicolo segue la via da cui nasce, a una fila di case di distanza */
  let t0=[1,0];{let q1=null,mi=1e9;for(const t of T){const w=Math.hypot(t[0]-da[0],t[1]-da[1]);if(w>1e-6&&w<mi){mi=w;q1=t;}}if(q1){const w=Math.hypot(q1[0]-da[0],q1[1]-da[1]);t0=[(q1[0]-da[0])/w,(q1[1]-da[1])/w];}}
  const cx=da[0]+ux/e*Math.min(e,p*1.02),cy=da[1]+uy/e*Math.min(e,p*1.02);for(let h=-p*2.2;h<=p*2.2;h+=p*.18){const q=[cx+t0[0]*h-t0[1]*k*h*h/p*.3,cy+t0[1]*h+t0[0]*k*h*h/p*.3];if(dentroP(F,q[0],q[1])&&bordo(F,q[0],q[1])>(o.m??.3)&&!T.some(t=>Math.hypot(t[0]-q[0],t[1]-q[1])<p*.72)&&Math.hypot(q[0]-pz[0],q[1]-pz[1])>o.ps)L.push(q);else if(L.length&&h>0)break;else L.length=0;}
  if(L.length>3)ok.push([L,undefined,undefined]);const S=fitta([da,[cx,cy]],p*.18);ok.push([S,undefined,undefined]);T.push(...L,...S,g);}
 return{forma:F,piazze:[[pz[0],pz[1],o.ps]],vie:ok,mon:o.mo?[o.mo(...pz)]:[],pz};}
/* stagno dal bordo irregolare */
const stagno=(n,u,v,q)=>giro(sagoma(n,1.1),26).map(p=>[u+p[0]*q,v+p[1]*q]);
const PIANTE={};
['Eismark','Helsgard','Bleakhollow','Drakmoor','Vargheim','Frosthelm','Isenwald','Nordheim','Stormvik','Kaldfjord'].forEach((n,i)=>{PIANTE[n]=()=>paese(3.7+i*2.9,[0,1,3,2,0,1,3,1,2,0][i],{R:3.9+.7*caso(i,3),p:.86,lar:.14,ps:.85,nv:11+i%4,forza:.9,mo:(u,v)=>ROC(u,v,caso(i,8)*TAU)});});
['Tsukikage','Yamigane','Kuroyama','Hei’an','Kagetsu','Bataar','Longshan','Shenmu','Yomihara'].forEach((n,i)=>{PIANTE[n]=()=>{const P=paese(41.3+i*3.7,[2,1,3,1,0,0,2,3,0][i],{R:4.6+.6*caso(i,5),p:1.42,lar:.24,ps:.95,m:.2,mo:(u,v)=>n==='Shenmu'?['oAlberoSacro',u,v,0,.8,0xffffff,1.3]:n==='Yomihara'?['oPozzo',u,v,0,.6]:n==='Bataar'?['oYurta',u,v,2,.95,0xffffff,1.2]:PAG(u,v,.5,caso(i,8))});
  return n==='Bataar'?{...P,suolo:0x5c5a58,case:(t,r)=>['oYurta',1.05,1.05,.42+H(r+.6)*.1],tinte:[0xffffff],op:{gioco:.3,vuoti:.14,irr:.22}}:{...P,op:{gioco:.16,storto:.2,irr:.12,vuoti:.07}};};});
PIANTE['Antica capitale dei Custodi']=()=>({...paese(88.4,0,{R:6.2,p:1.5,lar:.24,ps:1.3,mo:(u,v)=>['rTempio',u,v,.4,.62,0x9a9a5a,2.4]}),r:9,vic:130});
PIANTE['Custodi di Rovo']=()=>({...paese(93.1,3,{R:5.6,p:1.6,lar:.26,ps:1.05,mo:(u,v)=>['tAlbero',u,v,0,1.1,0x5a8a52,.8]}),r:8});
/* i borghi: undici modi di stare attorno a una strada, poi ognuno viene storto, girato e ingrandito a caso */
const BORGHI=[()=>[[[-2,0],[2,0]],[[0,0],[0,1.8]]],()=>[[[0,0],polo(1.9,0)],[[0,0],polo(1.9,2.1)],[[0,0],polo(1.9,-2.1)]],()=>[[[-1.6,1.6],[-1.6,-1.2],[1.7,-1.2]],[[-1.6,.2],[.3,.2]]],()=>[chiudi(giro(()=>1.15,24)),[[0,1.15],[0,2]],[[0,-1.15],[0,-2]]],()=>[[[-1.8,1],[0,.2],[1.2,-1.7]],[[0,.2],[1.7,1]],[[-1,.65],[-1.5,-.7]]],
 ()=>[arcoL(2,-1.5,1.5,0,-.8),arcoL(1.15,-1.4,1.4,0,-.8)],()=>[[[-2,.5],[2,.5]],[[-2,-.5],[2,-.5]],[[0,.5],[0,-.5]]],()=>[[[-2.1,-.9],[-.7,.8],[.7,-.8],[2.1,.9]]],()=>[[[-2,-.4],[-.3,.1],[1.9,-.2]],[[-.3,.1],[-.9,1.5]],[[.8,-.05],[1.1,-1.4]]],()=>[[[-1.9,0],[1.9,0]],[[-1.2,1],[-1.2,-1]],[[0,1.3],[0,-1.3]],[[1.2,1],[1.2,-1]]],()=>[[[-1.7,-1.2],[-.2,-.7],[.3,1],[1.8,1.4]],[[-.2,-.7],[1.6,-1]],[[.3,1],[-1,1.5]]]];
Object.assign(MOD,{oAlberoSacro:F(x=>{x.cil(0,-.4,0,.34,.2,1.6,8,0x4a342a,{aperto:1});x.cil(0,.62,0,.3,.3,.09,8,0xe6dcc4);for(let i=0;i<5;i++){const a=i*1.2566;x.asta([Math.sin(a)*.1,.9,Math.cos(a)*.1],[Math.sin(a)*.95,1.7,Math.cos(a)*.95],.07,0x4a342a);palla(x,Math.sin(a+.3)*.95,1.75+H(i)*.35,Math.cos(a+.3)*.95,.72,.62,i%2?0xc84a5a:0xb03a52,2);}palla(x,0,2.25,0,1.05,.72,0xd8586a,2);})});

/* Anrai, dalla pianta del villaggio (52 × 36 caselle, nord in alto): piazza a sud-est, quattro vie a ventaglio verso ovest, nord-ovest e nord,
   tre vicoli ad arco, risaie a terrazze a est con il centro verso la piazza, canale, ponticello, albero luminoso con le tombe */
function anrai(c,C){const k=.2,Q=[25,21],R=Math.PI/180,M=(x,y)=>[c.x+(x-19)*k,c.z+(y-14)*k],pol=(r,g)=>M(Q[0]+r*Math.cos(g*R),Q[1]+r*Math.sin(g*R)),S=.52;
 C.luogo(c.x,c.z,7,120);
 const arco=(r,a,b)=>{const P=[],n=Math.max(6,Math.ceil(Math.abs(b-a)*r*k*R/.18));for(let i=0;i<=n;i++)P.push(pol(r,a+(b-a)*i/n));return P;};
 const vie=[];for(const[g,rm,b]of[[178,34,.010],[204,34,.012],[230,31,.010],[256,24,.008]]){const P=[];for(let r=5;r<=rm;r++)P.push(pol(r,g+b*(r-5)/R));vie.push([P,1.5*k]);}
 for(const[r,a,b]of[[11.5,152,268],[18.5,154,266],[25.5,166,260]])vie.push([arco(r,a,b),1.05*k]);
 for(const[P,l]of vie)C.via(P,l,0x8a7468);const[px,pz]=M(...Q);C.piazza(px,pz,5.2*k,0x94806f,26);C.libero(px,pz,0,8.6*k,8.6*k);
 /* risaie: cinque corone, le tre interne girano di più; a nord, nel vuoto lasciato dalle altre due, c'è una casa */
 const A0=-82,A1=32;for(let i=0;i<5;i++){const r=8.6+i*1.6,a=A0-(i<3?20:0),b=A1+(i<3?16:0);C.via(arco(r+.8,a,b),1.32*k,[0x5b84a8,0x527a9e,0x668fb2][i%3]);
   const D=arco(r+1.6,a,b);for(let j=0;j<D.length-1;j++){const[p,q]=[D[j],D[j+1]],l=Math.hypot(q[0]-p[0],q[1]-p[1]);C.metti('oArgine',(p[0]+q[0])/2,(p[1]+q[1])/2,Math.atan2(-(q[1]-p[1]),q[0]-p[0]),[l*1.06,.32,.3]);}
   const n=Math.round((b-a)*r*.075);for(let j=0;j<n;j++){const g=a+2+(b-a-4)*(j+H(j+i*31))/n,[x,z]=pol(r+.35+H(j*3+i)*.9,g);C.metti('oRiso',x,z,H(j)*6,.2+H(j+7)*.07);}}
 for(let g=A0-20;g<=A1+16;g+=5)for(let r=8;r<16;r+=1.5){const[x,z]=pol(r,g);C.libero(x,z,0,.34,.34);}
 const cn=[M(31.5,-6),M(29.5,0),M(27,6)].concat(arco(7.6,A0+4,A1+16),[pol(11.5,A1+20),pol(18,A1+12),pol(24,A1+8)]);C.via(cn,.95*k,0x3f74a0);cn.forEach(p=>C.libero(p[0],p[1],0,.24,.24));
 {const[x,z]=pol(7.6,-25);C.metti('oPonticello',x,z,25*R,.36);C.via([pol(5,-25),pol(6.6,-25)],.22,0x8a7468);C.via([pol(8.6,-25),pol(17,-25)],.13,0x6e5b4c);}
 /* case: Hattori sulla piazza, Oyuna a sud-ovest, palafitte verso l'acqua, granai, la casa bruciata */
 const casa=(m,p,g,s,w,d,o={})=>{C.libero(p[0],p[1],g,w*s,d*s);C.metti(m,p[0],p[1],g,s,{t:TIN.osc[Math.floor(H(p[0]*9+p[1])*5)],...o});},ver=p=>Math.atan2(px-p[0],pz-p[1]);
 {const h=pol(8.4,232);casa('oA',h,ver(h),.8,1.3,1.06,{t:0x566074});const o=pol(8.8,150);casa('oA',o,ver(o),S,1.3,1.06,{t:0x8e434c});for(const g of[-50,24]){const p=pol(6.2,g);casa('oPalafitta',p,ver(p),.46,1.2,1);}for(const[x,y]of[[21.4,19.2],[22.8,24]])casa('oPalafitta',M(x,y),0,.36,1.2,1);}
 const n1=pol(18.9,-93);casa('oA',n1,ver(n1),S,1.3,1.06);{const b=pol(13.4,197);casa('aR',b,ver(b),.5,1.04,.82,{t:0xffffff});}
 const bl=M(13.4,29.4),[bx,bz]=bl;C.libero(bx,bz,0,1.3,1.1);C.metti('oAlberoLuce',bx,bz,0,.62);for(let i=0;i<7;i++){const[x,z]=M(16+(i%4)*1.15+(i>3?.5:0),28.6+(i>3?1.4:0));C.metti('oTomba',x,z,H(i)*.4,.22);}
 C.metti('oPozzo',px-.08,pz+.04,0,.3);{const[x,z]=M(26.7,18.6);C.metti('aR',x,z,.6,.3,{t:0xffffff});}
 vie.forEach(([P,l])=>C.lungo(P,l,t=>t<.62?['oA',1.3,1.06,S]:t<.86?['oB',1.2,1.1,S*.92]:['oD',.68,1.24,S],{tinte:TIN.osc,passo:.12,gioco:.22,storto:.14,irr:.1,vuoti:.1,pend:.7}));
 /* foresta della pianta: bordo nord e nord-ovest, sud-est e sud oltre la piazza */
 C.boschetti=[];for(let i=0;i<3200;i++){const x=-11+H(i)*62,y=-10+H(i+.5)*50,r=Math.hypot(x-Q[0],y-Q[1]);const f=(y<-3.4&&x<33)||(x<-7&&y<9)||(y>28.5&&x>19)||(x>30&&y>29-(x-30)*.35&&r>13);if(!f)continue;const[X,Z]=M(x,y);if(!C.libero(X,Z,0,.27,.27))continue;const h=C.y(X,Z);if(h!==null)C.boschetti.push([X,h,Z,.26+H(i+3)*.16,Math.floor(H(i+9)*5)]);}
 C.radura(giro(a=>1,40).map(p=>[c.x+.7+p[0]*5.9,c.z+.2+p[1]*4.6]));
 for(const[x,y]of[[31.5,29.5],[41,4],[-6,-3.4],[21.5,30.6]]){const[X,Z]=M(x,y);C.metti('oCristallo',X,Z,H(x)*6,.42);}
}
Object.assign(MOD,{
oArgine:F(x=>{x.box(0,-.6,0,1,.78,.5,0x5a5a48,{rz:.6,su:0x6f8a5c});}),
oRiso:F(x=>{for(let i=0;i<5;i++){const a=i*1.2566;x.cil(Math.sin(a)*.3,-.1,Math.cos(a)*.3,.13,0,.75+H(i)*.35,3,i%2?0xc8dc8e:0xa9c878);}}),
oPonticello:F(x=>{for(let i=0;i<7;i++){const u=-.6+i*.2;x.box(u,.1+.16*(1-u*u*2.6),0,.18,.06,.56,i%2?0x8a6442:0x7a5638);}for(const s of[-1,1]){for(const u of[-.6,-.2,.2,.6])x.box(u,0,s*.28,.05,.5+.12*(1-u*u*2.6),.05,0x9a2e30);x.asta([-.62,.42,s*.28],[0,.62,s*.28],.03,0x9a2e30);x.asta([0,.62,s*.28],[.62,.42,s*.28],.03,0x9a2e30);}}),
oPalafitta:F(x=>{for(const a of[-.42,.42])for(const s of[-1,1])x.cil(a,-.7,s*.32,.05,.045,1.1,5,0x3a2a22);x.box(0,.36,0,1.2,.06,1,0x6a4e38);x.in(0,.36,0,0,()=>{x.box(0,.06,0,.86,.36,.62,0x5a4038);x.pagoda(0,.4,0,[[.62,.5,0],[.44,.32,.13],[.36,.03,.38]],.08,0xc4bcc8);x.fin(0,0,.08,.2,.28,.86,.62,0xffc070,1);x.fin(1,0,.16,.2,.16,.86,.62,0xffc070,1);});x.quad([-.1,-.2,.86],[.1,-.2,.86],[.1,.4,.5],[-.1,.4,.5],0x7a5c40);}),
oPozzo:F(x=>{x.cil(0,-.3,0,.42,.4,.62,10,0x7d7a78);x.cil(0,.32,0,.3,.3,.01,10,0x1c3040);for(const s of[-1,1])x.box(s*.36,.2,0,.06,.75,.06,0x4a3626);x.falde(0,.9,0,1,[[.36,0],[0,.24]],0x6a4a3a);}),
oTomba:F(x=>{x.cil(0,-.2,0,.42,.16,.42,7,0x6e5c4b);x.box(0,.1,-.34,.12,.72,.07,0x9a938c);}),
/* albero luminoso: tronco scuro e chioma azzurra che brilla */
oAlberoLuce:F(x=>{x.cil(0,-.4,0,.3,.17,1.5,8,0x2a3440,{aperto:1});for(let i=0;i<5;i++){const a=i*1.2566;x.asta([Math.sin(a)*.1,.8,Math.cos(a)*.1],[Math.sin(a)*.8,1.55,Math.cos(a)*.8],.06,0x2a3440);}const luce=(a,y,b,r)=>{const i=x.k.length;palla(x,a,y,b,r,.68,0x3f9ac8,0);for(let j=i;j<x.k.length;j+=2)x.k[j+1]=.75;};luce(0,2.1,0,.95);for(let i=0;i<5;i++){const a=i*1.2566+.3;luce(Math.sin(a)*.8,1.75+H(i)*.3,Math.cos(a)*.8,.62);}}),
oCristallo:F(x=>{x.cil(0,-.4,0,.2,.12,1.3,6,0x3a2e4a,{aperto:1});for(let i=0;i<9;i++){const a=i*.698,y=.8+H(i)*.7,l=.45+H(i+3)*.35,X=Math.sin(a)*.16,Z=Math.cos(a)*.16;x.asta([X,y,Z],[X+Math.sin(a)*l,y+l*1.1,Z+Math.cos(a)*l],.07,0xb48cff);}x.cil(0,.9,0,.16,0,1.4,5,0xc8a4ff,{l:.5});})
});
/* ---------- isola per isola ---------- */
const FARE={
glaciale(d,C){
 d.cities.forEach((c,ci)=>{const cap=!!c.cap;
  if(cap){C.luogo(c.x,c.z,14,170);const NL=13,RM=10.6,S=.336,VX=Array.from({length:NL},(_,i)=>{const a=(i+(caso(5.3,i)-.5)*.5)/NL*TAU;return[a,RM*(.9+.24*caso(8.1,i)+.09*Math.cos(2*a+1))];}),PV=VX.map(([a,q])=>[Math.sin(a)*q,Math.cos(a)*q]),
    muro=a=>{const d=[Math.sin(a),Math.cos(a)];for(let i=0;i<NL;i++){const p=PV[i],e=PV[(i+1)%NL],u=[e[0]-p[0],e[1]-p[1]],D=d[0]*u[1]-d[1]*u[0];if(Math.abs(D)<1e-9)continue;const t=(p[0]*u[1]-p[1]*u[0])/D,w=(p[0]*d[1]-p[1]*d[0])/D;if(t>0&&w>=-1e-6&&w<=1.000001)return[t,Math.atan2(-u[1],u[0])];}return[RM,a];},sg=a=>muro(a)[0]/RM;
   C.radura(PV.map(p=>[c.x+p[0],c.z+p[1]]));C.libero(c.x,c.z,0,2.7,2.7);C.metti('gCastello',c.x,c.z,0,.63,{t:0x7288b8});C.piazza(c.x,c.z,1.7,0x8f8a84,28);
   const V=ragnatela(C,{x:c.x,z:c.z,r0:1.7,R:RM-.45,n:5,pas:.87,sg,lar:.16,f:.3});{const w=storci(6.6,.5,9);V.forEach(q=>{q[0]=q[0].map(p=>{const u=p[0]-c.x,v=p[1]-c.z,k=Math.min(1,Math.hypot(u,v)/4)*Math.min(1,(1-Math.hypot(u,v)/(RM*sg(Math.atan2(u,v))))*5),z=w([u,v]);return[c.x+u+(z[0]-u)*k,c.z+v+(z[1]-v)*k];});});}V.forEach(([P,l])=>C.via(P,l,0x8d8378));
   const sc=t=>t<.36?['gA',1.1,.84,S]:t<.62?['gB',.96,.98,S*.95]:t<.82?['gC',1.12,1.05,S]:t<.96?['gD',1.12,.86,S]:['gSala',2.6,1.2,S*.8];
   V.forEach(([P,l])=>C.lungo(P,l,sc,{tinte:TIN.gla,passo:.012,gioco:.03,irr:.025,vuoti:.04,pend:.8}));
   /* mura: tratti lunghi circa 1, torri agli angoli, porte dove passano le vie larghe */
   for(let i=0;i<NL;i++){const A=[c.x+PV[i][0],c.z+PV[i][1]],B=[c.x+PV[(i+1)%NL][0],c.z+PV[(i+1)%NL][1]],l=Math.hypot(B[0]-A[0],B[1]-A[1]),n=Math.round(l/.42),r=Math.atan2(-(B[1]-A[1]),B[0]-A[0]);C.metti('gTorre',A[0],A[1],0,.37,{t:0x7288b8});
    for(let k=0;k<n;k++){const t=(k+.5)/n,x=A[0]+(B[0]-A[0])*t,z=A[1]+(B[1]-A[1])*t;C.metti('gMuro',x,z,r,[l/n,.43,.42]);C.libero(x,z,r,l/n,.3);}
    }
   for(let i=0;i<5;i++){const a=i/5*6.28319+.3,[q,g]=muro(a);C.metti('gPorta',c.x+Math.sin(a)*(q+.03),c.z+Math.cos(a)*(q+.03),Math.cos(g-a)>0?g:g+Math.PI,.43,{t:0x7288b8});}
   /* borghi fuori dalle porte e lungo le strade */
   (d.roads||[]).filter(r=>Math.hypot(r[0]-c.x,r[2]-c.z)<6||Math.hypot(r[r.length-3]-c.x,r[r.length-1]-c.z)<6).forEach(r=>{let P=[];for(let i=0;i<r.length;i+=3){const q=Math.hypot(r[i]-c.x,r[i+2]-c.z);if(q>muro(Math.atan2(r[i]-c.x,r[i+2]-c.z))[0]+.8&&q<RM+8)P.push([r[i],r[i+2]]);}if(P.length>1)for(const w of[.2,1.1])C.lungo(P,w,sc,{tinte:TIN.gla,vuoti:.35,gioco:.3,storto:.25,irr:.15,pend:.6});});
  }else pianta(C,c,{...NEVE,...PIANTE[c.n]()});});
 (d.hams||[]).forEach((h,i)=>{C.luogo(h[0],h[2],2,80);const a=H(i)*TAU,k=i<11?.92:1.12,g=i<11?1:-1,co=Math.cos(a),si=Math.sin(a),sw=storci(i+7.7,.42,4.6),V=BORGHI[(i*7+3)%11]().map(P=>fitta(P,.18).map(q=>sw(q)).map(([u,v])=>[h[0]+(u*g*co+v*si)*k,h[2]-(-u*g*si+v*co)*k]));
  C.piazza(V[0][0][0]*.5+V[0][V[0].length-1][0]*.5,V[0][0][1]*.5+V[0][V[0].length-1][1]*.5,.36,0x9c948c,12);C.radura(giro(()=>1.5*k,12).map(p=>[h[0]+p[0],h[2]+p[1]]));
  V.forEach(P=>{C.via(P,.14,0x8d8076);for(let q=1;q<P.length;q++){const A=P[q-1],B=P[q],e=Math.hypot(B[0]-A[0],B[1]-A[1]);if(e>1e-4)C.occupa((A[0]+B[0])/2,(A[1]+B[1])/2,Math.atan2(-(B[1]-A[1]),B[0]-A[0]),e,.12);}});V.forEach(P=>C.lungo(P,.14,t=>t<.6?['gA',1.1,.84,.29]:t<.85?['gC',1.12,1.05,.29]:['gB',.96,.98,.28],{tinte:TIN.gla,vuoti:.08,gioco:.12,storto:.15,irr:.06,pend:.8}));});
 d.trees=bosco(d,C,d.trees,.58,6,1.3);
},
oscuro(d,C){const cs=d.cities,via=new Set(['box','tetto','lanterna','cil','cono']);d.pezzi=d.pezzi.filter(p=>!via.has(p[0]));
 cs.forEach((c,ci)=>{
  if(c.cap){C.luogo(c.x,c.z,38,230);
   /* Zoa Shia: due pentagoni con lo stesso centro, uno con la punta a nord e uno a sud. Le mura seguono la stella a dieci punte,
      i lati interni dei due pentagoni sono viali. Ogni spicchio (36°) si misura con u = di lato e a = distanza dal centro verso la punta */
   const RS=35.5,AP=RS*Math.cos(Math.PI/5),VA=AP/Math.cos(Math.PI/10),T18=Math.tan(Math.PI/10),HP=RS-AP,LP=AP*T18,S=.504,PASSO=1.94,TR=[-7.6,-3.8,3.8,7.6];
   const rag=b=>[Math.sin(b),-Math.cos(b)],pt=(k,u,a)=>{const[x,z]=rag(k*Math.PI/5);return[c.x+x*a-z*u,c.z+z*a+x*u];},val=(k,r)=>{const[x,z]=rag((k+.5)*Math.PI/5);return[c.x+x*r,c.z+z*r];};
   const loc=(x,z)=>{const X=x-c.x,Z=z-c.z,k=Math.round(Math.atan2(X,-Z)/(Math.PI/5)),[p,q]=rag(k*Math.PI/5);return[-X*q+Z*p,X*p+Z*q];};
   const dentro=(x,z,m=.75)=>{const X=x-c.x,Z=z-c.z;return[0,1].some(o=>{for(let i=0;i<5;i++){const[p,q]=rag((i*2+1+o)*Math.PI/5);if(X*p+Z*q>AP-m)return false;}return true;});};
   C.metti('oRocca',c.x,c.z,0,.9,{t:0x34344a});C.libero(c.x,c.z,0,5.2,5);C.piazza(c.x,c.z,3.4,0x8a7f88,30);
   const via=(A,B,l,co)=>{const n=Math.max(1,Math.ceil(Math.hypot(B[0]-A[0],B[1]-A[1])/2)),P=[];for(let i=0;i<=n;i++)P.push([A[0]+(B[0]-A[0])*i/n,A[1]+(B[1]-A[1])*i/n]);C.via(P,l,co);return[A,B];};
   const GR=0x9a8c92,SC=0x7a6c74,largo=[],lati=[],trav=[];
   for(let k=0;k<10;k++){
    largo.push([via(val(k,3.3),val(k,VA-.3),.5,SC),.5]);largo.push([via(pt(k,0,3.3),pt(k,0,RS-1.3),.36,SC),.36]);
    lati.push([via(pt(k,-LP,AP),pt(k,LP,AP),1,0xb0a2a6),1]);
    for(let a=AP-PASSO;a>4.6;a-=PASSO)lati.push([via(pt(k,-a*T18,a),pt(k,a*T18,a),.3,SC),.3]);
    for(let h=PASSO;h<HP-1.2;h+=PASSO){const w=LP*(1-h/HP)-.7;lati.push([via(pt(k,-w,AP+h),pt(k,w,AP+h),.3,SC),.3]);}
    for(const u of TR){const a0=AP-PASSO*Math.floor((AP-Math.abs(u)/T18)/PASSO),a1=AP+Math.max(0,HP*(1-Math.abs(u)/LP)-.9);if(a1-a0>1)trav.push([via(pt(k,u,a0),pt(k,u,a1),.32,SC),.32]);}
    const[x,z]=pt(k,k%2?1.9:-1.9,k%2?AP-PASSO*3.5:AP-PASSO*7.5),R=-k*Math.PI/5;C.libero(x,z,R,1.6,1.6);C.metti('oPagoda',x,z,R,.69,{t:0x6e343c});C.piazza(x,z,.95,0x8a7f88,14);}
   const sc=t=>t<.36?['oA',1.3,1.06,S]:t<.62?['oB',1.2,1.1,S*.95]:t<.72?['oC',2,2,S*.62]:['oD',.68,1.24,S],op={tinte:TIN.osc,passo:.025,gioco:.05,irr:.03,vuoti:.05,storto:.03,pend:1.2,testa:.36};
   /* le case non invadono i viali né gli incroci */
   const viale=(u,a)=>Math.abs(u)<.62||(a<AP&&(a*T18-Math.abs(u))*Math.cos(Math.PI/10)<.66);
   const suLati=(x,z)=>{const[u,a]=loc(x,z);return dentro(x,z)&&!viale(u,a)&&!(Math.abs(u)/T18<a&&TR.some(q=>Math.abs(u-q)<.46));};
   const suTrav=(x,z)=>{const[u,a]=loc(x,z),q=(((a-AP)%PASSO)+PASSO)%PASSO;return dentro(x,z)&&!viale(u,a)&&Math.min(q,PASSO-q)>.46&&Math.abs(a-AP)>.7;};
   const suLargo=(x,z)=>{const[u,a]=loc(x,z),q=(((a-AP)%PASSO)+PASSO)%PASSO;return dentro(x,z)&&Math.min(q,PASSO-q)>.42&&Math.abs(a-AP)>.7;};
   largo.forEach(([P,l])=>C.lungo(P,l,sc,{...op,dentro:suLargo}));lati.forEach(([P,l])=>C.lungo(P,l,sc,{...op,dentro:suLati}));trav.forEach(([P,l])=>C.lungo(P,l,sc,{...op,dentro:suTrav}));
   /* mura: porte nelle rientranze dove arrivano le strade, torri sulle dieci punte */
   const porte=new Set([0,3,4,6,7]);
   for(let k=0;k<10;k++){const p=pt(k,0,RS);for(const v of[val(k,VA),val(k-1,VA)]){const l=Math.hypot(v[0]-p[0],v[1]-p[1]),n=Math.round(l/.72),r=Math.atan2(-(v[1]-p[1]),v[0]-p[0]);for(let i=0;i<n;i++){const t=(i+.5)/n;C.metti('oMuro',p[0]+(v[0]-p[0])*t,p[1]+(v[1]-p[1])*t,r,[l/n,.63,.66],{t:0x34344a});}}
    C.metti('oPagoda',p[0],p[1],-k*Math.PI/5,.62,{t:0x34344a});const[x,z]=val(k,VA);C.metti(porte.has(k)?'oPorta':'oPagoda',x,z,Math.atan2(x-c.x,z-c.z),porte.has(k)?.95:.4,{t:porte.has(k)?0x6e343c:0x34344a});}
   C.radura(Array.from({length:20},(_,i)=>i%2?val((i-1)/2,VA+.2):pt(i/2,0,RS+.3)));
  }else if(c.n==='Anrai')anrai(c,C);else pianta(C,c,{...CLAN,...PIANTE[c.n]()});});
 d.alberi=bosco(d,C,d.alberi,.48,2,1.3,true).concat(C.boschetti||[]);
},
radiante(d,C){const cap=d.cities.find(c=>c.cap),cv=new Set(['#efe8dc','#d8cdbb','#f4efe6','#e4dccd','#b86a4c','#f2ede3','#ece5d8','#e8e0d1','#e2d9c8']),pir=[];
 const y0=C.y,P=d.pezzi;d.pezzi=P.filter(p=>{if(cv.has(p[9])&&Math.hypot(p[1]-cap.x,p[3]-cap.z)<62)return false;if(p[9]==='#3e2a1c'&&p[0]==='tetto'){pir.push(p);return false;}return!(p[10]===0&&p[0]!=='cri'&&['#8a6a48','#4a3322','#6b4a32','#8a6646','#5a3d29','#7d5a3c','#4f3626'].includes(p[9]));});
 const gen=new Map();pir.forEach(p=>{const k=Math.round(p[1]/45)+'_'+Math.round(p[3]/45);(gen.get(k)||gen.set(k,[]).get(k)).push(p);});
 for(const L of gen.values()){let x=0,z=0;L.forEach(p=>{x+=p[1];z+=p[3];});C.luogo(x/L.length,z/L.length,30,170);L.forEach((p,i)=>{const s=(p[5]/.8+p[7]/.8)*.372;let u=0,v=0;for(let k=0;k<16;k++){const a=k*.3927;for(const q of[1.5,3,5])if(y0(p[1]+Math.sin(a)*q,p[3]+Math.cos(a)*q)!==null){u+=Math.sin(a);v+=Math.cos(a);}}const rr=p[10]===0&&Math.hypot(u,v)>1?Math.atan2(-u,-v):p[8]-.785;C.metti(H(p[1]*3)<.6?'pA':'pB',p[1],p[3],rr,s,{y:p[2],ex:p[10],t:TIN.pir[i%4]});
   /* due baracche in più accanto a ognuna, lungo la parete */
   for(const g of[1,-1]){const e=1.25*s+.12+H(i+g)*.35;C.metti(H(i*2+g)<.5?'pA':'pB',p[1]+Math.cos(rr)*g*e,p[3]-Math.sin(rr)*g*e,rr+(H(i*3+g)-.5)*.2,s*(.9+H(i+g*3)*.15),{y:p[2]+(p[10]?0:(H(i*5+g)-.5)*.7),ex:p[10],t:TIN.pir[(i+g+4)%4]});}});
  L.forEach((p,i)=>{for(let j=i+1;j<L.length;j++){const q=L[j],l=Math.hypot(q[1]-p[1],q[3]-p[3]);if(l>1.6&&l<6.5&&Math.abs(q[2]-p[2])<.45&&p[10]===q[10])C.metti('tPonte',(p[1]+q[1])/2,(p[3]+q[3])/2,Math.atan2(-(q[3]-p[3]),q[1]-p[1]),[l-.6,.9,1.5],{y:(p[2]+q[2])/2,ex:p[10]});}});}
 /* Rupenigma: case in fila sugli scaloni, una scalinata per lato, templi sui piani larghi */
 C.luogo(cap.x,cap.z,48,250);const y=C.y,X=cap.x,Z=cap.z,S=.588,assi=[.35,1.92,3.49,5.06];
 const piano=(a,r)=>{const p=[X+Math.sin(a)*r,Z+Math.cos(a)*r];return y(p[0],p[1]);};
 for(const a of assi){const r0=9.5;let L=0;for(let r=r0;r<45;r+=.42){const h=piano(a,r),h2=piano(a,r+.42);if(h===null||h2===null)break;const n=Math.max(1,Math.ceil(Math.abs(h-h2)/.3));for(let k=0;k<n;k++){const t=(k+.5)/n,q=r+.42*t;C.scal=(C.scal||[]);C.scal.push([X+Math.sin(a)*q,h+(h2-h)*t,Z+Math.cos(a)*q,a]);}}}
 C.scal.forEach(([x,h,z,a])=>C.metti('gradino',x,z,a,[1.3,1,1],{y:h+.03}));
 for(const a of assi)for(let r=10;r<45;r+=1)C.libero(X+Math.sin(a)*r,Z+Math.cos(a)*r,a,1.5,1.02);
 const tem=[];for(let r=12;r<46;r+=.33){const n=Math.floor(r*6.28319/.67);for(let i=0;i<n;i++){const k=i+r*131,a=(i+H(k)*.25)/n*6.28319,x=X+Math.sin(a)*r,z=Z+Math.cos(a)*r;if(H(k+.4)<.3)continue;
   if(H(k+.8)<.008&&C.regge(x,z,1.6,.1)&&C.libero(x,z,a,2.2,1.6)){C.metti('rTempio',x,z,a+(H(k)<.5?0:3.1416),.57,{t:TIN.cot[1]});continue;}
   if(!C.regge(x,z,.8*S,.14))continue;const t=H(k+.6),[m,w,p]=t<.4?['rA',1.02,.8]:t<.68?['rB',1.02,.78]:t<.9?['rC',.96,1.1]:t<.96?['rColonne',1.5,.6]:['rArco',1.4,.6];if(C.libero(x,z,a,w*S+.04,p*S+.2))C.metti(m,x,z,a+(H(k+.1)-.5)*.1,S*(.9+H(k+.3)*.2),{t:TIN.cot[i%3]});}}
},
terrestre(d,C){const cap=d.cities.find(c=>c.cap),D=(p,c)=>Math.hypot(p[1]-c.x,p[3]-c.z),cu=d.cities.find(c=>c.n==='Custodi di Rovo'),altre=[];
 d.pezzi=d.pezzi.filter(p=>{if((p[0]==='box'&&['#7a5c3a','#a88a5e','#9a7a52','#8a6a44','#8a6a48'].includes(p[9]))||p[0]==='tetto'){if(p[0]==='tetto'&&D(p,cap)>16)altre.push(p);return false;}return!(D(p,cap)<16&&(p[0]==='cil'||p[0]==='sfera'));});
 const S=.468,x=cap.x,z=cap.z;C.luogo(x,z,18,190);const sG=sagoma(12.9,.8);C.radura(Array.from({length:48},(_,i)=>{const a=i/48*TAU,q=13.1*sG(a);return[x+Math.sin(a)*q,z+Math.cos(a)*q];}));C.metti('tGrande',x,z,0,1.35,{t:TIN.ter[0]});C.libero(x,z,0,4.4,4.4);C.piazza(x,z,3.4,0x8a7650,26);
 /* alberi-casa collegati dalle passerelle */
 const N=[];for(const[r,n,f]of[[4.7,10,0],[7,15,.3],[9.4,20,.1],[11.8,25,.4]])for(let i=0;i<n;i++){const a=(i+f+H(i+r)*.3)/n*6.28319,q=r*(.93+H(i*3+r)*.16)*(1+(sG(a)-1)*Math.min(1,r/9)),px=x+Math.sin(a)*q,pz=z+Math.cos(a)*q;C.libero(px,pz,0,.75,.75);const s=.67+H(i+r*2)*.2;C.metti('tAlbero',px,pz,a,s,{t:TIN.ter[i%4]});N.push([px,C.y(px,pz)+.88*s,pz,r,a]);}
 const ponte=(A,B,ra=0,rb=0)=>{const l=Math.hypot(B[0]-A[0],B[2]-A[2]),u=(B[0]-A[0])/l,v=(B[2]-A[2])/l,p=[A[0]+u*ra,A[2]+v*ra],q=[B[0]-u*rb,B[2]-v*rb],m=Math.hypot(q[0]-p[0],q[1]-p[1]);C.metti('tPonte',(p[0]+q[0])/2,(p[1]+q[1])/2,Math.atan2(-v,u),[m,1,1.35],{y:(A[1]+B[1])/2});};
 const gi=[4.7,7,9.4,11.8].map(r=>N.filter(n=>n[3]===r));gi.forEach((L,k)=>L.forEach((n,i)=>{if(!k){if(i%2===0)ponte([x,C.y(x,z)+1.85,z],n,1.5,.4);}else{let b=null,m=1e9;gi[k-1].forEach(q=>{const l=Math.hypot(q[0]-n[0],q[2]-n[2]);if(l<m){m=l;b=q;}});ponte(b,n,.4,.4);}if(i%3)ponte(n,L[(i+1)%L.length],.4,.4);}));
 const V=ragnatela(C,{x,z,r0:3.5,R:12.9,n:6,pas:1.35,lar:.24,f:.2,sg:sG});{const w=storci(4.2,.7,10);V.forEach(q=>{q[0]=q[0].map(p=>{const k=Math.min(1,Math.hypot(p[0]-x,p[1]-z)/7),v=w([p[0]-x,p[1]-z]);return[p[0]+(v[0]-p[0]+x)*k,p[1]+(v[1]-p[1]+z)*k];});});}V.forEach(([P,l])=>C.via(P,l,0x8a7650));V.forEach(([P,l])=>C.lungo(P,l,t=>t<.55?['tA',1.36,1.5,S]:['tB',1.5,1,S],{tinte:TIN.ter,vuoti:.2,gioco:.2,storto:.3,irr:.12,pend:.7}));
 const g=new Map();altre.forEach(p=>{const k=Math.round(p[1]/50)+'_'+Math.round(p[3]/50);(g.get(k)||g.set(k,[]).get(k)).push(p);});for(const L of g.values()){let a=0,b=0;L.forEach(p=>{a+=p[1];b+=p[3];});C.luogo(a/L.length,b/L.length,16,140);L.forEach((p,i)=>{if(C.libero(p[1],p[3],p[8],.62,.62))C.metti(i%3?'tA':'tB',p[1],p[3],p[8]-.785,.456,{t:TIN.ter[i%4]});});L.forEach((p,i)=>C.attorno(p[1],p[3],2,.62,.62,(a,b,k)=>C.metti(k%3?'tA':'tB',a,b,p[8]-.785+H(k)*.6,.456,{t:TIN.ter[k%4]})));}
 /* i due insediamenti fra i funghi: le case non finiscono dentro ai gambi */
 {const due=d.cities.filter(c=>!c.cap),rov=new Set(['#7a7258','#6a6450','#5a5444']);d.pezzi=d.pezzi.filter(p=>!(p[0]==='box'&&rov.has(p[9])&&D(p,due[0])<9));
  d.pezzi.forEach(p=>{if(p[0]==='gambo'&&due.some(c=>D(p,c)<10))C.occupa(p[1],p[3],0,p[5]*1.5+.1,p[5]*1.5+.1);});
  for(const c of due)pianta(C,c,{pav:c===due[0]?0x9a9468:0x8a7a5c,pavG:c===due[0]?0xaaa478:0x9c8a66,suolo:c===due[0]?0x8a8452:0x4c6f58,lar:.24,tinte:c===due[0]?[0xb8b070,0xa8a468]:TIN.ter,case:c===due[0]?t=>t<.8?['aR',1.04,.82,.5]:t<.92?['aS',.96,.96,.5]:['rColonne',1.5,.6,.42]:t=>t<.55?['tA',1.36,1.5,.42]:['tB',1.5,1,.42],op:c===due[0]?{vuoti:.2,storto:.2}:{},...PIANTE[c.n]()});}
 d.trees=bosco(d,C,d.trees,.82,1.8,1);
},
ardente(d,C){const N=n=>d.cities.find(c=>c.n===n),D=(p,c)=>Math.hypot(p[1]-c.x,p[3]-c.z),am=N('Amorlarien'),go=N('Gothzian'),ac=N('Accampamenti glaciali'),al=N('Alchimisti di Guerra'),L=[],pali=[],lab=[];
 const rov=new Set(['#4a3430','#5a4038','#7a5a46','#6a4a3a']),cru=new Set(['#c98a5a','#a86a42','#b87a4c','#d69a66']);
 d.pezzi=d.pezzi.filter(p=>{if(p[0]==='box'&&rov.has(p[9])){L.push(['r',p]);return false;}if(p[0]==='box'&&cru.has(p[9])){L.push(['c',p]);return false;}if(p[0]==='cono'&&p[9]==='#e8eef4'){L.push(['t',p]);return false;}if(p[0]==='cil'&&p[9]==='#6a5a4a'){pali.push(p);return false;}if(p[9]==='#8a7a60'&&p[0]==='cil'){lab.push(p);return false;}return!(p[9]==='#5a4a3a'||p[9]==='#7aa860');});
 const lu=[[am,17,150],[go,17,150],[ac,12,120],[al,20,130],[N('Nuova Amorgoth'),60,190]];
 for(const[c,r,v]of lu){const M=L.filter(e=>D(e[1],c)<r&&!e[1].u);M.forEach(e=>e[1].u=1);C.luogo(c.x,c.z,r,v);
  if(c===am||c===go){   /* rovine: si leggono ancora le strade */
   const sg=sagoma(c===am?21.7:33.9,1.15),wr=storci(c===am?2.2:9.4,1.1,11),wm=p=>{const u=p[0]-c.x,v=p[1]-c.z,k=Math.min(1,Math.hypot(u,v)/5),z=wr([u,v]);return[c.x+u+(z[0]-u)*k,c.z+v+(z[1]-v)*k];};C.selciato(Array.from({length:72},(_,i)=>{const a=i/72*TAU,q=13.5*sg(a);return wm([c.x+Math.sin(a)*q,c.z+Math.cos(a)*q]);}),0xa07050);
   C.piazza(c.x,c.z,1.1,0x7a5440,18);const V=ragnatela(C,{x:c.x,z:c.z,r0:1.1,R:13.2,n:c===am?6:8,pas:1.7,lar:.3,f:c===am?0:.3927,sg});V.forEach(q=>{q[0]=q[0].map(wm);});V.forEach(([P,l])=>C.via(P,l*.7,0x7a5440));M.filter(e=>e[0]==='t').forEach((e,i)=>{const te=(a,b,k)=>C.metti('aTenda',a,b,k,.47,{t:TIN.blu[k%2]});if(C.libero(e[1][1],e[1][3],0,.62,.62))te(e[1][1],e[1][3],i);C.attorno(e[1][1],e[1][3],2,.62,.62,te);});
   V.forEach(([P,l])=>C.lungo(P,l,t=>t<.86?['aR',1.04,.82,.49]:['aS',.96,.96,.49],{tinte:[0xffffff],vuoti:.25,gioco:.18,storto:.14,irr:.06,pend:.9}));continue;}
  if(c===ac){/* campo militare montato in fretta: palizzata irregolare, due viali e file di tende storte */
   const g=.35,cg=Math.cos(g),sn=Math.sin(g),W=6,Q=4.6,wa=storci(14.4,.75,9),m=(u,v)=>{const q=wa([u*(1+.05*v/Q),v*(1-.1*u/W)]);return[c.x+q[0]*cg+q[1]*sn,c.z-q[0]*sn+q[1]*cg];},R=[];for(let i=0;i<40;i++){const t=i%10/10*2-1,e=Math.floor(i/10);R.push(m(...[[t*W,-Q],[W,t*Q],[-t*W,Q],[-W,-t*Q]][e]));}C.selciato(R,0xa87a50);const vi=(a,b,l)=>{C.via(fitta([a,b],.4).map(q=>m(...q)),l,0x7c5a40);};vi([-W,0],[W,0],.6);vi([0,-Q],[0,Q],.6);for(const v of[-3.1,-1.6,1.6,3.1])vi([-W+.6,v],[W-.6,v],.22);C.piazza(c.x,c.z,1.25,0x8a6448,18);C.metti('aTenda',c.x,c.z,g,1,{t:TIN.blu[0]});C.metti('aTenda',...m(0,-1.9),g,.7,{t:TIN.blu[1]});
   for(const v of[-3.75,-2.35,-.9,.9,2.35,3.75])for(let u=1;u<W-.4;u+=.78)for(const s of[1,-1]){if(Math.hypot(u,v)<1.7)continue;if(caso(u,v*s)<.12)continue;const[x,z]=m(u*s+(caso(u,v+s)-.5)*.2,v+(caso(v,u+s)-.5)*.2);C.metti('aTenda',x,z,g+(v>0?Math.PI:0)+(caso(u*3,v)-.5)*.7,.44+.12*caso(v,u*2+s),{t:TIN.blu[Math.floor(u*3+v+9)%2]});}
   for(let i=0;i<40;i++){if(i%10===5||i%10===4)continue;const a=R[i],b=R[(i+1)%40],l=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.max(1,Math.round(l/.46));for(let k=0;k<n;k++){const t=(k+.5)/n;C.metti('palo',a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,Math.atan2(-(b[1]-a[1]),b[0]-a[0]),.57);}}
   continue;}
  M.forEach((e,i)=>{const p=e[1];if(e[0]==='t'){const te=(a,b,k)=>C.metti('aTenda',a,b,k*1.3,.48,{t:TIN.blu[k%2]});if(C.libero(p[1],p[3],0,.6,.6))te(p[1],p[3],i);C.attorno(p[1],p[3],2,.62,.62,te);}else{const ca=(a,b,k)=>C.metti(H(k+a)<.62?'aA':'aB',a,b,p[8]+(k%2)*1.5708,.468,{y:p[10]?undefined:p[2],ex:p[10]});if(C.libero(p[1],p[3],p[8],.52,.44)){ca(p[1],p[3],i);if(p[10])C.attorno(p[1],p[3],2,.52,.46,ca);}}});}
 {/* gli Alchimisti: laboratori sparsi, uniti da sentieri lastricati */
  C.luogo(al.x,al.z,12,170);const sa=sagoma(27.3,1.1),m=(r,a)=>[al.x+Math.sin(a)*r,al.z-Math.cos(a)*r],L=[[...m(.6,2),1.12]];C.selciato(Array.from({length:44},(_,i)=>{const a=i/44*TAU;return m(7.6*sa(a),a);}),0x94805a);
  for(let i=0;i<8;i++){const a=(i+(caso(3.1,i)-.5)*.6)/8*TAU,r=(i%2?6:3.9)*sa(a)*(.88+.2*caso(4.7,i));L.push([...m(r,a),.5+.36*caso(6.1,i)]);}
  const V=[];L.forEach((p,i)=>{if(!i)return;const q=i<3?L[0]:L.slice(0,i).reduce((a,b)=>Math.hypot(b[0]-p[0],b[1]-p[1])<Math.hypot(a[0]-p[0],a[1]-p[1])?b:a);V.push([p,q]);if(i>1&&caso(8.8,i)<.6)V.push([p,L[i-1]]);});
  V.forEach(([a,b],i)=>{const g=(caso(9.9,i)-.5)*.5;C.via(Array.from({length:13},(_,k)=>{const t=k/12,e=Math.sin(t*3.1416)*g;return[a[0]+(b[0]-a[0])*t-(b[1]-a[1])*e,a[1]+(b[1]-a[1])*t+(b[0]-a[0])*e];}),.4,0xd6c08c);});
  C.piazza(L[0][0],L[0][1],1.75,0xc0aa78,20);L.forEach((p,i)=>{C.metti('aLab',p[0],p[1],i*1.9,p[2]);C.libero(p[0],p[1],0,2.6*p[2],2.6*p[2]);});for(let i=0;i<13;i++){const a=caso(2.4,i)*TAU,p=m((2.6+4.4*caso(7.2,i))*sa(a),a);if(C.libero(p[0],p[1],a,.9,.8))C.metti(i%2?'aA':'aB',p[0],p[1],a,.58);}
  C.occupa(al.x,al.z,0,14,12);}
 C.luogo(al.x,al.z,40,200);lab.filter(p=>D(p,al)>8.5).forEach((p,i)=>{const s=p[5]*.55,la=(a,b,k)=>C.metti('aLab',a,b,k*1.9,s*(.85+H(k)*.25));C.libero(p[1],p[3],0,3*s,3*s);la(p[1],p[3],i);C.attorno(p[1],p[3],2,3*s,3*s,la);});
 for(const c of[am]){C.luogo(c.x+(c===am?8:0),c.z-(c===am?8:0),10,120);const M=pali.filter(p=>D(p,c)<D(p,c===am?ac:am));let X=0,Z=0;M.forEach(p=>{X+=p[1]/M.length;Z+=p[3]/M.length;});M.forEach(p=>C.metti('palo',p[1],p[3],Math.atan2(p[1]-X,p[3]-Z),.57));M.forEach(p=>{const a=Math.atan2(p[1]-X,p[3]-Z);for(const g of[1,-1])C.metti('palo',p[1]+Math.cos(a)*g*.46,p[3]-Math.sin(a)*g*.46,a,.57);});}
 L.filter(e=>!e[1].u).forEach((e,i)=>{if(!i)C.luogo(-740,-440,200,300);const p=e[1];C.metti(e[0]==='r'?'aR':e[0]==='t'?'aTenda':'aA',p[1],p[3],p[8],.468,{t:TIN.blu[0]});});
},
ramsgate(d,C){/* le case restano dove sono, girate come prima: cambia come sono fatte. Le parti del porto, il faro e gli edifici grandi non si toccano */
 const mu=new Set(['#d9cdb4','#c6b89a','#e2d8c2','#cfc2a6']),tr=new Set(['#4e3826','#634632','#463224','#5a4030']),ca={},Q=(p)=>p[1].toFixed(2)+'_'+p[3].toFixed(2),T=new Map();
 d.pezzi.forEach(p=>{if(p[0]==='falda'){const k=Q(p);(T.get(k)||T.set(k,[]).get(k)).push(p);}});const qu=d.cities;
 d.pezzi=d.pezzi.filter(p=>{const k=Q(p);if(p[0]==='falda')return false;if(p[0]==='box'&&T.has(k)&&(mu.has(p[9])||tr.has(p[9])))return false;if(p[0]==='lanterna'&&T.has(k))return false;return!(p[0]==='cil'&&p[9]==='#3a3430');});
 d.pezzi.forEach(p=>{if(p[0]==='cil'&&p[9]==='#5a4028')C.libero(p[1],p[3],0,.17,.17);});   /* gli alberi tondi restano fuori dalle case */
 const per=qu.map(()=>[]);for(const L of T.values()){const p=L[0];let b=0,m=1e9;qu.forEach((c,i)=>{const q=Math.hypot(p[1]-c.x,p[3]-c.z);if(q<m){m=q;b=i;}});per[b].push(p);}
 per.forEach((L,q)=>{const c=qu[q];C.luogo(c.x,c.z,9,70);const n=c.n,mod=n==='Conundrum'?['sD','sA','sD','sC']:n==='St. Avellaine'?['sB','sB','sA','sC']:n==='Ostograd'?['sC','sA','sC','sD']:['sA','sB','sC','sA'];
  /* ogni quartiere ha la sua pianta, dentro alla zona che occupava prima: Ramsgate a ventaglio attorno alla piazza, St. Avellaine a ovali, Conundrum a labirinto, Ostograd a spina di pesce */
  const Z=new Map();L.forEach(p=>{const k=Math.floor(p[1])+'_'+Math.floor(p[3]);(Z.get(k)||Z.set(k,[]).get(k)).push(p);});
  const vicino=(x,z,m)=>{for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++)for(const p of Z.get((Math.floor(x)+i)+'_'+(Math.floor(z)+j))||[])if((p[1]-x)**2+(p[3]-z)**2<m*m)return true;return false;};
  const PS=.46,LI=[],m=(u,v)=>[c.x+u,c.z-v],W=14.5;
  if(n==='Ramsgate'){for(let r=1;r<W;r+=PS)LI.push(arcoL(r,0,TAU,0,0,Math.ceil(r*TAU/.12)));for(let i=0;i<24;i++)LI.push([polo(4.8,i*TAU/24),polo(W,i*TAU/24)]);}
  else if(n==='St. Avellaine'){const e=(r,a)=>[Math.sin(a)*r*.72,Math.cos(a)*r*1.25];for(let r=.5;r<W;r+=PS*1.05){const k=Math.ceil(r*TAU/.12);LI.push(Array.from({length:k+1},(_,i)=>e(r,i/k*TAU)));}for(let i=0;i<14;i++)LI.push([e(1,i*TAU/14),e(W,i*TAU/14)]);}
  else if(n==='Conundrum'){const g=.35,ro=(u,v)=>[u*Math.cos(g)+v*Math.sin(g),-u*Math.sin(g)+v*Math.cos(g)];for(let k=1;k<30;k++){const h=k*PS,b=k%4,P=[[-h,-h],[-h,h],[h,h],[h,-h],[-h,-h]],v=P.map((_,i)=>P[(i+b)%4]);v[0]=[v[0][0]*.93+v[1][0]*.07,v[0][1]*.93+v[1][1]*.07];v[4]=[v[4][0]*.86+v[3][0]*.14,v[4][1]*.86+v[3][1]*.14];LI.push(v.map(p=>ro(...p)));const q=(k*7%5-2)/3*h;LI.push([ro(...(b%2?[h,q]:[q,h])),ro(...(b%2?[h+PS,q]:[q,h+PS]))]);}}
  else{LI.push([[0,-W],[0,W]]);for(let v=-W*1.6;v<W*1.6;v+=PS*1.12)for(const g of[1,-1])LI.push([[g*.02,v],[g*W,v+W*.55]]);for(const u of[-7.5,-4.5,-2,2,4.5,7.5])LI.push([[u,-W],[u,W]]);}
  const VI=[];LI.forEach(P=>{let R=[];const fuori=()=>{if(R.length>5)VI.push(R);R=[];};for(const p of fitta(P,.12)){const[x,z]=m(...p);let b=0,mi=1e9;qu.forEach((e,i)=>{const w=Math.hypot(x-e.x,z-e.z);if(w<mi){mi=w;b=i;}});if(b===q&&vicino(x,z,.5)&&C.regge(x,z,.15,.22)&&C.libero(x,z,0,.06,.06,false))R.push([x,z]);else fuori();}fuori();});
  VI.forEach(P=>{C.via(P,.085,0xb8a888);for(let i=3;i<P.length;i+=3){const a=P[i-3],b=P[i],e=Math.hypot(b[0]-a[0],b[1]-a[1]);if(e>.05)C.occupa((a[0]+b[0])/2,(a[1]+b[1])/2,Math.atan2(-(b[1]-a[1]),b[0]-a[0]),e,.07);}});
  let kk=0;VI.forEach(P=>C.lungo(P,.085,(t,r)=>[mod[Math.floor(H(r*1.3+q)*4)],1.12,1,.118+H(r+.9)*.022],{tinte:[...TIN.ram,TIN.ram[0]],vuoti:.05,passo:.012,gioco:.03,irr:.012,storto:.05,pend:.3,testa:.04,dentro:(x,z)=>vicino(x,z,.48)}));
 });
 const A=qu[0];qu.slice(1).forEach((c,i)=>{const M=[-287.5,-44.5],P=[];for(let k=0;k<=26;k++){const t=k/26;let x=A.x+(c.x-A.x)*t,z=A.z+(c.z-A.z)*t;const dx=x-M[0],dz=z-M[1],r=Math.hypot(dx,dz),g=8.4;if(r<g){const s=c.n==='Ostograd'?-1:Math.sign(dx)||1,a=Math.atan2(Math.abs(dx)*s||.01*s,dz);x=M[0]+Math.sin(a)*g;z=M[1]+Math.cos(a)*g;}P.push([x,z]);}
  if(c.n==='Ostograd'){P.length=0;for(let k=0;k<=30;k++){const a=-.25-k/30*2.7,g=8.6;P.push([M[0]+Math.sin(a)*g,M[1]+Math.cos(a)*g]);}P.unshift([A.x,A.z]);P.push([c.x,c.z]);}
  for(let it=0;it<3;it++)for(let k=1;k<P.length-1;k++)P[k]=[(P[k-1][0]+P[k][0]*2+P[k+1][0])/4,(P[k-1][1]+P[k][1]*2+P[k+1][1])/4];C.via(P,.2,0xa89878);});
 /* alberi più piccoli, in proporzione alle case nuove */
 if(d.trees){d.trees.forEach(t=>t[3]*=.72);d.trees=d.trees.filter(t=>C.libero(t[0],t[2],0,.1,.1,false));}
},
folgorante(d,C){/* Ostia resta com'è: si aggiungono solo le cime ai palazzi */
 const o=d.cities[0],lu=d.cities.filter(c=>c.n!=='Leeran Dax'),per=lu.map(()=>[]),alto=new Map();d.pezzi.forEach(p=>{if(p[0]!=='torre')return;const k=p[1].toFixed(1)+'_'+p[3].toFixed(1),q=alto.get(k);if(!q||p[4]+p[6]/2>q[4]+q[6]/2)alto.set(k,p);});
 const ld=d.cities.find(c=>c.n==='Leeran Dax');for(const p of alto.values()){if(Math.hypot(p[1]-ld.x,p[3]-ld.z)<30||p[6]<1.1||H(p[1]*7+p[3])<.38||Math.hypot(p[1]-o.x,p[3]-o.z)<4)continue;let b=0,m=1e9;lu.forEach((c,i)=>{const q=Math.hypot(p[1]-c.x,p[3]-c.z);if(q<m){m=q;b=i;}});per[b].push(p);}
 /* strade dei quartieri industriali e il lastricato attorno all'ateneo di Leeran Dax */
 (d.vieInd||[]).forEach(([P,l])=>C.via(P,l,0x7a7678));
 {const sl=sagoma(18.6,1),m=(r,a)=>[ld.x+Math.sin(a)*r,ld.z-Math.cos(a)*r],F=Array.from({length:48},(_,i)=>m(11.2*sl(i/48*TAU),i/48*TAU));C.radura(F);C.selciato(F,0x5c5862);for(const[q,l]of[[.62,.7],[.9,.45]])C.via(Array.from({length:73},(_,i)=>{const a=i/72*TAU;return m(11.2*q*sl(a)*(1+.05*Math.sin(a*4+q*9)),a);}),l,0x8a8480);
  for(let i=0;i<7;i++){const a=(i+(caso(5.5,i)-.5)*.6)/7*TAU,g=(caso(6.5,i)-.5)*.5;C.via(Array.from({length:14},(_,k)=>{const t=k/13;return m(3+(10.9*sl(a+g*t)-3)*t,a+g*t);}),.45,0x8a8480);}}
 if(d.trees)d.trees=bosco(d,C,d.trees,.6,1.5,1.2);
 per.forEach((L,i)=>{C.luogo(lu[i].x,lu[i].z,40,230);L.forEach(p=>{const t=H(p[1]*3.3+p[3]*1.7),a=p[6];C.metti(a>2.4?(t<.5?'fA':t<.75?'fD':'fC'):t<.3?'fB':t<.8?'fC':'fA',p[1],p[3],p[8],[p[5],Math.min(p[5],a*.42),p[7]],{y:p[2],dy:p[4]+p[6]/2});});});}
};
MOD.palo=F(x=>{for(let i=0;i<4;i++){const a=-.3+i*.2,h=.62+H(i+2)*.2;x.cil(a,-.4,(H(i)-.5)*.06,.095,.085,h+.4,6,i%2?0x6a4e36:0x7a5a3e);x.cil(a,h,(H(i)-.5)*.06,.085,0,.2,6,0xa8845c);}x.box(0,.3,.09,.84,.06,.04,0x4a3626);});
/* laboratorio degli Alchimisti: rotonda di pietra, cupola di vetro verde, tubi e ciminiere */
MOD.aLab=F(x=>{x.cil(0,-.8,0,1.12,1.04,.95,14,0x7a6a54);x.cil(0,.15,0,.98,.94,.62,14,0xa89478);x.cil(0,.77,0,1.04,1.04,.09,14,0xb08a44);palla(x,0,.84,0,.9,.86,0x6fc05a,0,14,3);for(let i=0;i<7;i++){const a=i*.8976;x.in(0,.84,0,a,()=>{for(let j=0;j<4;j++){const f=j/4*1.5708,g=(j+1)/4*1.5708,P=(q,e)=>[e,Math.sin(q)*.8,Math.cos(q)*.93];x.quad(P(f,-.03),P(f,.03),P(g,.03),P(g,-.03),0xb08a44);}});x.in(0,0,0,a+.45,()=>x.fin(0,0,.34,.2,.26,.2,1.94,0x9af07a,1));}
 x.cil(0,1.62,0,.12,.1,.22,8,0xb08a44);for(const[a,h]of[[.9,1.9],[1.5,1.5],[3.8,2.15]]){const X=Math.sin(a)*1.16,Z=Math.cos(a)*1.16;x.cil(X,-.6,Z,.17,.13,h+.6,8,0x5e4a3a);x.cil(X,h,Z,.18,.18,.09,8,0xb08a44);x.cil(X,h*.5,Z,.175,.175,.06,8,0xb08a44);}
 x.in(0,0,0,5.2,()=>{x.box(0,-.6,1.2,.62,1.1,.5,0xa89478);x.falde(0,.46,1.2,.74,[[.34,0],[0,.26]],0x6a5a4a);x.fin(0,0,-.02,.24,.4,.62,2.9,0x3a2a1c,0);});x.cil(-1.35,-.5,-.55,.34,.34,.95,10,0x8a6a3e);palla(x,-1.35,.45,-.55,.34,.6,0xb08a44,0,10,3);});
MOD.gradino=F(x=>{x.box(0,-.28,0,.8,.34,.46,0xe8dfcf);for(const s of[-1,1])x.box(s*.44,-.28,0,.08,.44,.46,0xd9cfbd);});

/* boschi: alberi più piccoli e più fitti, mai dentro alle case o sulle strade */
function bosco(d,C,T,k,mol,lar,col){const o=[],N=T.length*mol,Q=C.radure||[],vic=(x,z)=>{let m=9;for(const r of Q){const q=Math.hypot(x-r.x,z-r.z)-r.r;if(q>m)continue;if(dentroP(r.F,x,z))return -1;m=Math.min(m,bordo(r.F,x,z));}return m;};
 const met=(x,y,z,t,i)=>{const e=vic(x,z);if(e<.3)return;const s=t[3]*k*(.8+H(i+.2)*.45)*(.62+.38*Math.min(1,e/6));if(!C.libero(x,z,0,.34,.34,false))return;o.push(col?[x,y,z,s,t[4]]:[x,y,z,s]);};
 for(let i=0;i<N;i++){const t=T[i%T.length],g=Math.floor(i/T.length);let x=t[0],z=t[2],y=t[1];if(g){const a=H(i)*6.283,r=(.45+H(i+.5))*lar;x+=Math.sin(a)*r;z+=Math.cos(a)*r;y=C.y(x,z);if(y===null||C.acqua(x,z))continue;}met(x,y,z,t,i);}
 /* il margine del bosco: alberi fitti fin sotto ai villaggi, ma non sulle strade */
 const S=[];for(const r of d.roads||[])for(let i=3;i<r.length;i+=3)S.push([[r[i-3],r[i-1]],[r[i],r[i+2]]]);
 for(const r of Q){if(!T.some(t=>Math.hypot(t[0]-r.x,t[2]-r.z)<r.r+9))continue;const V=S.filter(s=>Math.hypot(s[0][0]-r.x,s[0][1]-r.z)<r.r+14),n=Math.round(((r.r+4.2)**2-(r.r*.8)**2)*3.1416*C.fitto);for(let i=0;i<n;i++){const a=H(i*1.31+r.x)*TAU,q=Math.sqrt((r.r*.6)**2+((r.r+4.2)**2-(r.r*.6)**2)*H(i*2.17+r.z)),x=r.x+Math.sin(a)*q,z=r.z+Math.cos(a)*q,y=C.y(x,z);if(y===null||C.acqua(x,z)||H(i+.77)<.15||V.some(s=>bordo(s,x,z)<.75)||!C.regge(x,z,.6,.9))continue;met(x,y,z,T[Math.floor(H(i*3.3+r.x)*T.length)],i);}}
 return o;}

export function realistica(d,K){THREE=K.THREE;const f=FARE[d.name];if(!f)return;const C=new Cantiere(d,K);
 /* i pezzi arrivano già aperti per il disegno: qui si guardano nella forma breve [tipo,x,y,z,alto,larg,h,prof,giro,colore,rilievo] */
 if(d.pezzi)d.pezzi=d.pezzi.map(p=>{const q=[p[0],p[1]+p[4],p[2],p[3]+p[6],p[5],p[7],p[8],p[9],p[10],typeof p[11]==='string'?p[11]:'#'+new THREE.Color(p[11]).getHexString(),p[12]];q.o=p;return q;});
 f(d,C);if(d.pezzi)d.pezzi=d.pezzi.map(q=>q.o);C.fine();d.fatto=true;}

/* ---------- alberi e funghi: tutti, ma ognuno con il dettaglio che si riesce a vedere ----------
   Ogni isola è divisa a zone: si disegnano solo quelle inquadrate. Vicino la forma completa, poi una con meno facce, lontano una essenziale.
   Nella vista del mondo ogni tipo è un oggetto solo. Le quantità non cambiano mai. */
export function zone(K){THREE=K.THREE;const G=K.gruppo,Z=G.userData.zone||[],V3=THREE.Vector3,tutte=[],mondi=[];if(!Z.length)return;
 /* unisce più forme in una: [forma, tinta rispetto al colore dell'albero] */
 const unisci=L=>{const p=[],c=[];for(const[g0,t]of L){const g=g0.index?g0.toNonIndexed():g0,a=g.attributes.position.array;for(let i=0;i<a.length;i++)p.push(a[i]);for(let i=0;i<a.length/3;i++)c.push(...t);}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('color',new THREE.Float32BufferAttribute(c,3));g.computeVertexNormals();return g;};
 const punta=(r,h,n,y)=>{const g=K.punta(r,h,n);g.translate(0,y,0);return g;},cil=(a,b,h,n,y,su=true)=>{const g=new THREE.CylinderGeometry(a,b,h,n,1,su);g.translate(0,y,0);return g;};
 const c1=new THREE.Color(0x2f4b40),c2=new THREE.Color(0x3d5c4f),rel=[c2.r/c1.r,c2.g/c1.g,c2.b/c1.b],U=[1,1,1];
 const tondo=(g,r,y)=>{g.scale(r[0],r[1],r[0]);g.translate(0,y,0);return g;};
 const FORME={abete:()=>[unisci([[punta(.76,1.9,4,1.55),U],[punta(.52,1.4,4,2.55),rel],[cil(.12,.15,.7,3,.35),[.9,.7,.6]]]),unisci([[punta(.74,2.7,4,1.95),[1.08,1.06,1.06]]])],
  scuro:()=>[unisci([[tondo(new THREE.IcosahedronGeometry(1.66,0),[1,.8],4.6),U],[cil(.18,.3,3.6,3,1.8),[.3,.25,.25]]]),unisci([[tondo(new THREE.OctahedronGeometry(1.8,0),[1,.8],4.6),U],[cil(.2,.3,3.4,3,1.7),[.3,.25,.25]]])],
  cappello:()=>[new THREE.SphereGeometry(1,9,4,0,TAU,0,Math.PI/2),new THREE.SphereGeometry(1.03,7,2,0,TAU,0,Math.PI/2)],
  gambo:()=>[new THREE.CylinderGeometry(.7,1,1,5,1,true),new THREE.CylinderGeometry(.75,1.05,1,3,1,true)],
  sfera:()=>[new THREE.SphereGeometry(1.02,8,6),new THREE.IcosahedronGeometry(1.08,0)]};
 for(const z of Z){if(!FORME[z.tipo])continue;const A=z.M[0],n=A.count,[g1,g2]=FORME[z.tipo](),m2=z.mat?z.mat():A.material;z.M.forEach(m=>{m.visible=false;});
  /* il mondo intero: stessi elementi, forma essenziale, un oggetto solo */
  const W=new THREE.InstancedMesh(g2,m2,n);W.instanceMatrix=A.instanceMatrix;W.instanceColor=A.instanceColor;W.receiveShadow=true;W.visible=false;G.add(W);mondi.push(W);
  let celle=null;K.agg.push(()=>{const a=A.instanceMatrix.array;
   if(!celle){let x0=1e9,x1=-1e9,z0=1e9,z1=-1e9;const gr=[];for(let i=0;i<n;i++){const x=a[i*16+12],w=a[i*16+14];x0=Math.min(x0,x);x1=Math.max(x1,x);z0=Math.min(z0,w);z1=Math.max(z1,w);gr.push(Math.cbrt(Math.abs(Math.hypot(a[i*16],a[i*16+2])*a[i*16+5]*Math.hypot(a[i*16+8],a[i*16+10]))));}
    A.geometry.computeBoundingSphere();gr.sort((p,q)=>p-q);const mis=gr[Math.floor(n*.75)]*Math.min(1.7,A.geometry.boundingSphere.radius),q=Math.max(x1-x0,z1-z0)/9+.01,M=new Map();
    for(let i=0;i<n;i++){const k=Math.floor((a[i*16+12]-x0)/q)+'_'+Math.floor((a[i*16+14]-z0)/q);(M.get(k)||M.set(k,[]).get(k)).push(i);}
    celle=[...M.values()].map(L=>{const mt=new THREE.InstancedBufferAttribute(new Float32Array(L.length*16),16),co=j=>{const c=z.M[j].instanceColor;if(!c)return null;const o=new Float32Array(L.length*3);L.forEach((i,k)=>{o[k*3]=c.array[i*3];o[k*3+1]=c.array[i*3+1];o[k*3+2]=c.array[i*3+2];});return new THREE.InstancedBufferAttribute(o,3);},c0=co(0);
     const fa=(g,m,c)=>{const o=new THREE.InstancedMesh(g,m,L.length);o.instanceMatrix=mt;o.instanceColor=c;o.castShadow=o.receiveShadow=true;o.visible=false;G.add(o);return o;};
     const C={L,mt,c:new V3(),r:0,liv:-1,vic:mis*75,lon:mis*230,S:[z.M.map((m,j)=>fa(m.geometry,m.material,j?co(j):c0)),[fa(g1,m2,c0)],[fa(g2,m2,c0)]]};C.S.flat().forEach(o=>o.boundingSphere=new THREE.Sphere());tutte.push(C);return C;});}
   for(const C of celle){const b=C.mt.array;C.L.forEach((i,k)=>{for(let j=0;j<16;j++)b[k*16+j]=a[i*16+j];});C.mt.needsUpdate=true;const o=C.S[0][0];o.boundingSphere=null;o.computeBoundingSphere();const s=o.boundingSphere;s.radius*=1.05;C.c.copy(s.center);C.r=s.radius;C.S.flat().forEach(m=>m.boundingSphere=s);}
   A.instanceMatrix.needsUpdate=true;W.boundingSphere=null;W.computeBoundingSphere();});}
 const p=new V3(),t=new V3(),inv=new THREE.Matrix4();let mondo=null;
 K.ogni(()=>{if(!G.visible||!tutte.length)return;p.copy(K.cam.position).applyMatrix4(inv.copy(G.matrixWorld).invert());if(!t.x&&!t.z){tutte.forEach(C=>t.addScaledVector(C.c,1/tutte.length));}
  const m=p.distanceTo(t)>(mondo?1200:1300);if(m!==mondo){mondo=m;mondi.forEach(o=>o.visible=m);if(m)tutte.forEach(C=>{C.liv=-1;C.S.flat().forEach(o=>o.visible=false);});K.ombre();}if(m)return;
  for(const C of tutte){const e=p.distanceTo(C.c)-C.r,l=e<C.vic*(C.liv===0?1.08:1)?0:e<C.lon*(C.liv===2?1:1.08)?1:2;if(l!==C.liv){if(C.liv<0)K.ombre();C.liv=l;C.S.forEach((L,i)=>L.forEach(o=>o.visible=i===l));}}});}
