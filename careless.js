/* La Careless in 3D, costruita dal disegno di fianco della nave (sezione «La Nave» del sito).
   Coordinate: quelle dell'immagine della fiancata (3340x1760, prua a sinistra). Prua = +z, alto = +y.
   Le forme in rilievo (prua corazzata, zanne, ali di vela, spine) seguono l'immagine di riferimento della campagna.
   La fiancata approvata (careless.webp) è proiettata sui fianchi: di lato il modello è il disegno. */
export function careless(THREE,tex,luce=1){
 const S=.065/120,XC=1440,YC=840,W=3340,H=1760;
 const D=(x,y)=>[x*1.8074,y*1.8074-60];
 /* Ponte Esterno: 0 = lungo come nel disegno, .25 = più lungo del 25% (nel disegno va da 422 a 1118): si distende solo il tratto scoperto, da 624 al vetro (1072) */
 const PIU=(1118-422)*0,lx=X=>X<624?X:X<1072?624+(X-624)*(1+PIU/448):X+PIU;
 const V=(X,Y,z)=>new THREE.Vector3(z*S,(YC-Y)*S,(XC+PIU/2-lx(X))*S);
 const tab=(T,x)=>{if(x<=T[0][0])return T[0][1];for(let i=1;i<T.length;i++)if(x<=T[i][0]){const a=T[i-1],b=T[i];return a[1]+(b[1]-a[1])*(x-a[0])/(b[0]-a[0]);}return T[T.length-1][1];};
 const dt=L=>L.map(([x,y])=>D(x,y));
 tex.colorSpace=THREE.SRGBColorSpace;tex.anisotropy=8;
 const st=(o)=>new THREE.MeshStandardMaterial(Object.assign({roughness:.88},o));
 const pelle=st({map:tex,alphaTest:.5,side:THREE.DoubleSide}),pezzi=st({map:tex,flatShading:true}),
  legno=st({color:0x6c4c3c,flatShading:true}),ferro=st({color:0x767a7e,roughness:.5,metalness:.4,flatShading:true}),nero=st({color:0x33363a,roughness:.55,metalness:.35,flatShading:true,side:THREE.DoubleSide}),osso=st({color:0xb9b08f,flatShading:true,side:THREE.DoubleSide}),corda=st({color:0x8d8371}),ottone=st({color:0xa9823c,roughness:.45,metalness:.45,flatShading:true}),
  vetro=st({color:0xb0cdda,transparent:true,opacity:.42,roughness:.12,metalness:.1,side:THREE.DoubleSide,depthWrite:false});
 const g=new THREE.Group();

 /* linee del disegno */
 const CHIGLIA=[...dt([[345,527],[400,545],[443,564],[470,585],[513,616],[548,644],[590,681],[642,721],[703,753]]),[1360,1310],[1500,1318],[1790,1310],[1890,1281],[2007,1269],[2100,1281],[2289,1289],[2400,1222],[2508,1156],[2598,1063],[2653,979],[2691,842],[2716,735]];
 const BORDO=[...dt([[345,472],[590,472],[606,500],[640,513],[905,513]]),[1810,868],[1900,862],[1990,848],[2080,826],[2200,785],[2330,735],[2440,692],[2534,660],[2716,640]];
 const PONTE=868;
 const COLMO=dt([[590,514],[650,459],[740,383],[830,332],[890,309],[960,292],[1060,291],[1116,293],[1180,280],[1240,273],[1335,281],[1400,300],[1450,328],[1490,365],[1504,386]]);
 const LARGO=[[600,70],[720,125],[850,175],[1000,215],[1200,255],[1450,285],[1750,300],[2150,300],[2350,285],[2500,250],[2600,205],[2670,140],[2700,90],[2712,45],[2718,1]];
 const w=x=>tab(LARGO,x)*1.2,yb=x=>tab(CHIGLIA,x),ys=x=>tab(BORDO,x),yc=x=>tab(COLMO,x);
 /* larghezza dello scafo a una certa altezza: sotto si stringe verso la chiglia */
 const giu=(x,Y)=>{const u=Math.min(1,Math.max(0,(yb(x)-Y)/(yb(x)-ys(x))));return w(x)*(.16+.84*Math.pow(Math.sin(u*Math.PI/2),.72));};
 const su=(x,Y)=>{const u=Math.min(1,Math.max(0,(ys(x)-Y)/Math.max(1,ys(x)-yc(x))));return w(x)*Math.pow(1-Math.pow(u,2.3),1/2.1);};
 const lat=(x,Y)=>Y>ys(x)?giu(x,Y):su(x,Y);
 const mesh=(P,U,I,mat)=>{const b=new THREE.BufferGeometry();b.setAttribute('position',new THREE.Float32BufferAttribute(P,3));b.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));b.setIndex(I);b.computeVertexNormals();const m=new THREE.Mesh(b,mat);m.castShadow=mat!==vetro;g.add(m);return m;};
 const uvd=(U,X,Y)=>U.push(X/W,1-Y/H);
 /* superficie a sezioni: f(x,t,lato) -> [Y,z] */
 function guscio(x0,x1,n,k,f,mat,dentro=0){const P=[],U=[],I=[];
  for(const s of[1,-1]){const o=P.length/3;for(let i=0;i<=n;i++){const x=x0+(x1-x0)*i/n;for(let j=0;j<=k;j++){const[Y,z]=f(x,j/k),p=V(x,Y,s*(z-dentro));P.push(p.x,p.y,p.z);uvd(U,x,Y);}}
   for(let i=0;i<n;i++)for(let j=0;j<k;j++){const a=o+i*(k+1)+j,b=a+k+1;s>0?I.push(a,a+1,b,a+1,b+1,b):I.push(a,b,a+1,a+1,b,b+1);}}
  return mesh(P,U,I,mat);}
 guscio(624,2718,150,12,(x,t)=>{const Y=yb(x)+(ys(x)-yb(x))*t;return[Y,giu(x,Y)];},pelle);
 const colmo=(x,t)=>{const u=Math.sin(t*Math.PI/2),Y=ys(x)+(yc(x)-ys(x))*u;return[Y,t===1?0:su(x,Y)];};
 guscio(1900,2718,110,16,colmo,pelle);
 /* il vetro della Sala Mappe: in pianta è quella della sezione «La Nave» (js/nave-esterno.js), un cono dalla punta tonda più stretto
    dello scafo, che lascia ai lati due corridoi */
 const PIANTA=(()=>{const T=[[1072,0]];for(const[u,v]of[[.25,.52],[.5,.78],[.8,.95]])T.push([1072+16*u,33*v]);for(let i=0;i<=24;i++){const u=i/24,a=(1-u)*(1-u),b=2*u*(1-u),c=u*u;T.push([1072+1.2*(a*650+b*891+c*1256-636),1.2*(a*28+b*225+c*244)]);}return T;})();
 const lv=x=>Math.min(tab(PIANTA,x),w(x)*.86);
 {const P=[],U=[],I=[],n=110,k=16,X1=2232;for(const s of[1,-1]){const o=P.length/3;for(let i=0;i<=n;i++){const x=1072+(X1-1072)*Math.pow(i/n,1.6);for(let j=0;j<=k;j++){const u=Math.sin(j/k*Math.PI/2),Y=PONTE+(Math.min(PONTE-2,yc(x)+5)-PONTE)*u,p=V(x,Y,s*lv(x)*(j===k?0:Math.pow(1-Math.pow(u,2.3),1/2.1)));P.push(p.x,p.y,p.z);U.push(0,0);}}
   for(let i=0;i<n;i++)for(let j=0;j<k;j++){const a=o+i*(k+1)+j,b=a+k+1;s>0?I.push(a,a+1,b,a+1,b+1,b):I.push(a,b,a+1,a+1,b,b+1);}}mesh(P,U,I,vetro);}
 /* fondo della chiglia */
 {const P=[],U=[],I=[];for(let i=0;i<=80;i++){const x=624+(2718-624)*i/80;for(const s of[1,-1]){const p=V(x,yb(x),s*w(x)*.16);P.push(p.x,p.y,p.z);uvd(U,x,yb(x)-12);}if(i<80){const a=i*2;I.push(a,a+2,a+1,a+1,a+2,a+3);}}mesh(P,U,I,pelle);}
 /* interno della murata, ponte di legno marrone (si vede anche sotto il vetro) e parete dietro la cupola */
 const tavole=(()=>{const n=256,d=new Uint8Array(n*n*4);let q=7;const r=()=>(q=(q*16807)%2147483647)/2147483647,T=[];for(let i=0;i<16;i++)T.push([.88+r()*.24,r()*n,n*(.45+r()*.1)]);
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){const f=y>>4,t=T[f],k=(y&15)<1||Math.abs(((x-t[1])%128+128)%128)<1.2?.42:t[0]*(((x-t[1]+n)%n)<128?1:.93),o=(y*n+x)*4;d[o]=122*k;d[o+1]=77*k;d[o+2]=58*k;d[o+3]=255;}
  const t=new THREE.DataTexture(d,n,n);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.colorSpace=THREE.SRGBColorSpace;t.magFilter=THREE.LinearFilter;t.minFilter=THREE.LinearMipmapLinearFilter;t.generateMipmaps=true;t.anisotropy=8;t.needsUpdate=true;return t;})();
 const marrone=st({map:tavole,side:THREE.DoubleSide});
 {const P=[],U=[],I=[],n=60;for(let i=0;i<=n;i++){const x=624+(2250-624)*i/n,z=Math.min(giu(x,PONTE),w(x))*.985;for(const s of[-1,1]){const p=V(x,PONTE,s*z);P.push(p.x,p.y,p.z);U.push(x/420,s*z/420);}if(i<n){const a=i*2;I.push(a,a+1,a+2,a+1,a+3,a+2);}}mesh(P,U,I,marrone);}
 {const X=2236,P=[],U=[],I=[],n=20;for(let j=0;j<=n;j++){const[Y,z]=colmo(X,j/n);for(const s of[-1,1]){const p=V(X,Y,s*z*.985);P.push(p.x,p.y,p.z);U.push(s*z/420,Y/420);}if(j<n){const a=j*2;I.push(a,a+1,a+2,a+1,a+3,a+2);}}
  const p0=P.length/3;for(const s of[-1,1]){const p=V(X,PONTE,s*w(X)*.96);P.push(p.x,p.y,p.z);U.push(s*w(X)/420,PONTE/420);}I.push(p0,p0+1,0,p0+1,1,0);mesh(P,U,I,marrone);}
 /* corrimano: spessore della murata del ponte esterno */
 {const P=[],U=[],I=[],n=30;for(const s of[1,-1]){const o=P.length/3;for(let i=0;i<=n;i++){const x=624+(1100-624)*i/n,Y=ys(x),z=w(x);for(const[z1,Y1]of[[z,Y],[z-14,Y],[z-14,PONTE]]){const p=V(x,Y1,s*z1);P.push(p.x,p.y,p.z);uvd(U,x,Y1+10);}
   if(i<n)for(const j of[0,1]){const a=o+i*3+j;I.push(a,a+3,a+1,a+1,a+3,a+4);}}}mesh(P,U,I,pelle);}
 {const s=14,X=626,P=[],U=[],I=[0,1,2,1,3,2];for(const[Y,z]of[[yb(X),-w(X)],[yb(X),w(X)],[ys(X),-w(X)],[ys(X),w(X)]]){const p=V(X,Y,z);P.push(p.x,p.y,p.z);uvd(U,X+30,Y);}mesh(P,U,I,pelle);}

 /* sagome piene del disegno, con lo spessore (polena, osso) */
 function sagoma(L,mezzo,smusso,z=0,mat=pezzi){const P=dt(L),sh=new THREE.Shape(P.map(([x,y])=>new THREE.Vector2(x,-y))),e=new THREE.ExtrudeGeometry(sh,{depth:2*(mezzo-smusso),bevelEnabled:smusso>0,bevelSize:smusso*.5,bevelOffset:-smusso*.5,bevelThickness:smusso,bevelSegments:1});
  const p=e.attributes.position,u=e.attributes.uv;for(let i=0;i<p.count;i++){const X=p.getX(i),Y=-p.getY(i),q=V(X,Y,p.getZ(i)-(mezzo-smusso)+z);u.setXY(i,X/W,1-Y/H);p.setXYZ(i,q.x,q.y,q.z);}
  e.computeVertexNormals();const m=new THREE.Mesh(e,mat);mat.side=THREE.DoubleSide;m.castShadow=true;g.add(m);}
 /* corno curvo: base, punto di mezzo e punta */
 function corno(a,b,c,r,mat,n=7,k=6){const cu=new THREE.QuadraticBezierCurve3(a,b,c),Q=[],U=[],I=[],fr=cu.computeFrenetFrames(n);
  for(let i=0;i<=n;i++){const p=cu.getPoint(i/n),q=r*S*Math.pow(1-i/n,.75)+.0002;for(let j=0;j<k;j++){const t=j/k*Math.PI*2,v=p.clone().addScaledVector(fr.normals[i],Math.cos(t)*q).addScaledVector(fr.binormals[i],Math.sin(t)*q);Q.push(v.x,v.y,v.z);U.push(0,0);}}
  for(let i=0;i<n;i++)for(let j=0;j<k;j++){const A=i*k+j,B=i*k+(j+1)%k;I.push(A,B,A+k,B,B+k,A+k);}return mesh(Q,U,I,mat);}
 /* corazza a sezioni sfaccettate: alto, basso e mezza larghezza lungo la nave (x nel disegno) */
 function corazza(xs,alto,basso,largo,mat,forma=[[0,.1],[.16,.62],[.45,1],[.74,.72],[1,.1]]){const Q=[],U=[],I=[],k=forma.length;for(const s of[1,-1]){const o=Q.length/3;xs.forEach(x=>{const a=tab(alto,x),b=tab(basso,x),l=tab(largo,x);forma.forEach(([t,z])=>{const p=P(x,a+(b-a)*t,s*l*z);Q.push(p.x,p.y,p.z);U.push(0,0);});});
   for(let i=0;i<xs.length-1;i++)for(let j=0;j<k-1;j++){const a=o+i*k+j,b=a+k;I.push(a,b,a+1,a+1,b,b+1);}}
  const n=Q.length/6;for(let i=0;i<xs.length-1;i++)for(const j of[0,k-1]){const a=i*k+j,b=a+n,c=a+k,d=b+k;I.push(a,b,c,b,d,c);}return mesh(Q,U,I,mat);}
 const P=(x,y,z)=>V(...D(x,y),z);
 /* testa di ferro: lama verticale davanti, che si allarga nel collo e abbraccia la prua */
 corazza([108,128,150,162,178,195,212,221,232,250,270,300,330,352],[[108,468],[128,458],[150,450],[165,436],[195,410],[212,392],[221,428],[232,462],[250,470],[352,466]],[[108,474],[128,482],[150,502],[160,596],[178,584],[212,566],[232,555],[250,546],[270,540],[352,540]],[[108,6],[150,26],[178,44],[212,60],[250,74],[300,92],[352,122]],nero);
 /* zigomi: due creste che partono dalla lama */
 for(const s of[1,-1]){corno(P(160,474,s*30),P(230,486,s*105),P(330,478,s*150),15,nero);corno(P(166,560,s*26),P(215,540,s*84),P(300,520,s*128),13,nero);
  corno(P(176,440,s*22),P(205,420,s*60),P(240,404,s*70),12,nero);}
 /* gorgiera: piastre di ferro sovrapposte sui fianchi della prua, con le creste che salgono all'indietro */
 {const x0=[330,372,416,462],x1=[388,436,488,556];x0.forEach((a,k)=>{const n=8,Q=[],U=[],I=[],h=22-k*4;for(const s of[1,-1]){const o=Q.length/3;for(let i=0;i<=n;i++){const u=i/n,x=a+(x1[k]-a)*u,X=x*1.8074,Yb=Math.min(yb(X)-4,(560+k*10-46*Math.pow(u,2))*1.8074-60),Ya=ys(X)-8-20*Math.sin(u*Math.PI);
    for(let j=0;j<=4;j++){const Y=Ya+(Yb-Ya)*j/4,z=(Y<ys(X)?w(X):giu(X,Y))+h*(.55+.45*Math.sin(j/4*Math.PI));const p=V(X,Y,s*z);Q.push(p.x,p.y,p.z);U.push(0,0);}}
    for(let i=0;i<n;i++)for(let j=0;j<4;j++){const A=o+i*5+j,B=A+5;I.push(A,B,A+1,A+1,B,B+1);}}mesh(Q,U,I,nero);});
  /* creste */
  for(const s of[1,-1])for(const[a,b,h]of[[340,452,46],[410,548,60]]){const n=10,Q=[],U=[],I=[];for(let i=0;i<=n;i++){const u=i/n,X=(a+(b-a)*u)*1.8074,Y=ys(X)-6,z=w(X)+8,q=h*1.8*Math.pow(u,1.5)*(i===n?1:.92);for(const[dy,dz]of[[14,12],[-q,16+q*.25],[14,-8]]){const p=V(X+(dy<0?q*.55:0),Y+dy,s*(z+dz));Q.push(p.x,p.y,p.z);U.push(0,0);}
     if(i<n){const A=i*3;for(const j of[0,1])I.push(A+j,A+j+3,A+j+1,A+j+1,A+j+3,A+j+4);}}const A=n*3;I.push(A,A+1,A+2);mesh(Q,U,I,nero);}}
 /* vertebre d'osso sotto la prua */
 {const VE=[[352,541],[392,552],[430,572],[466,597],[500,626],[532,655],[562,686],[592,716],[618,742]];VE.forEach(([x,y],k)=>{const a=k<VE.length-1?VE[k+1]:[x+26,y+24],an=Math.atan2(a[1]-y,a[0]-x),L=48,q=(x,y,z)=>{const c=Math.cos(an),d=Math.sin(an);return[x*c-y*d,x*d+y*c,z];};
   const F=[[-26,-15,30+k*5],[26,-17,34+k*5],[20,16,24+k*3],[4,26+k,9],[-20,14,22+k*3]],Q=[],U=[],I=[];const[X,Y]=D(x,y);for(const s of[1,-1])F.forEach(([a,b,z])=>{const[i,j]=q(a*1.9,b*1.9,z);const p=V(X+i,Y+j,s*z);Q.push(p.x,p.y,p.z);U.push(0,0);});
   for(let j=0;j<5;j++){const n=(j+1)%5;I.push(j,n,j+5,n,n+5,j+5);}I.push(0,1,2,0,2,3,0,3,4,5,7,6,5,8,7,5,9,8);mesh(Q,U,I,osso);});
  /* zanne che abbracciano lo scafo */
  for(const s of[1,-1])for(const[x,y,l,r]of[[420,560,54,10],[456,586,70,12],[494,614,120,16],[532,648,88,14],[566,684,138,18]]){const[X,Y]=D(x,y),z=giu(X+40,Y-60);corno(V(X,Y,s*34),V(X+10,Y-10,s*(z+70)),V(X+l*1.15,Y-l*1.35,s*(giu(Math.min(2000,X+l),Y-l)+62)),r*1.5,osso);}}
 /* mascella: due lastre d'osso a V attorno alla chiglia, con le punte all'indietro */
 function mascella(xs,alto,basso,sp){const Q=[],U=[],I=[],k=4;for(const s of[1,-1]){const o=Q.length/3;xs.forEach(x=>{const a=tab(alto,x),b=tab(basso,x),X=x*1.8074,Y0=a*1.8074-60,zz=giu(X,Math.min(Y0,yb(X)-6))+sp;for(let j=0;j<=k;j++){const t=j/k,p=P(x,a+(b-a)*t,s*(zz*(1-t)+8*t)*(1+.12*Math.sin(t*Math.PI)));Q.push(p.x,p.y,p.z);U.push(0,0);}});
   for(let i=0;i<xs.length-1;i++)for(let j=0;j<k;j++){const a=o+i*(k+1)+j,b=a+k+1;I.push(a,b,a+1,a+1,b,b+1);}}
  const n=Q.length/6;for(let i=0;i<xs.length-1;i++)for(const j of[0,k]){const a=i*(k+1)+j;I.push(a,a+n,a+k+1,a+n,a+n+k+1,a+k+1);}for(let j=0;j<k;j++)for(const a of[j,(xs.length-1)*(k+1)+j])I.push(a,a+n,a+1,a+n,a+n+1,a+1);mesh(Q,U,I,osso);}
 mascella([600,612,630,652,676,700,722,740,752],[[600,768],[612,748],[640,712],[676,724],[700,722],[722,734],[752,742]],[[600,772],[612,846],[676,810],[722,786],[740,768],[752,744]],30);
 mascella([688,700,725,755,785,812,832],[[688,760],[725,746],[785,736],[812,730],[832,742]],[[688,806],[700,830],[755,806],[812,782],[832,746]],20);
 /* tubo che segue dei punti nello spazio, più sottile in cima */
 function tubo(A,B,r0,r1,mat,lati=8){const d=B.clone().sub(A),c=new THREE.CylinderGeometry(r1*S,r0*S,d.length(),lati),m=new THREE.Mesh(c,mat);m.position.copy(A).add(B).multiplyScalar(.5);m.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),d.normalize());m.castShadow=true;g.add(m);}
 tubo(P(175,470,0),P(-10,465.5,0),11,4,legno,6);

 /* tettuccio a pinna: colmo e bordo del disegno, più largo verso poppa */
 {const SU=dt([[776,303],[850,267],[935,247],[1010,236],[1090,233.5],[1160,239],[1233,254]]),GI=dt([[776,304],[820,307],[880,300],[930,291],[1000,292],[1060,293],[1116,309],[1180,281],[1233,255]]),LP=dt([[776,0]]).length&&[[1402,0],[1470,110],[1600,215],[1750,285],[1900,325],[2017,330],[2100,250],[2170,130],[2229,0]];
  const Q=[],U=[],I=[],n=60,k=8;for(const s of[1,-1]){const o=Q.length/3;for(let i=0;i<=n;i++){const x=1403+(2227-1403)*i/n,a=tab(SU,x),b=tab(GI,x),l=tab(LP,x);for(let j=0;j<=k;j++){const t=j/k,z=l*Math.sin(t*Math.PI/2),Y=b+(a-b)*Math.cos(t*Math.PI/2);const p=V(x,Y+34*Math.pow(t,3)*Math.abs(Math.sin((x-1403)/824*Math.PI*6)),s*z);Q.push(p.x,p.y,p.z);uvd(U,x,a+(b-a)*(.3+.62*(1-Math.cos(t*Math.PI/2))));}}
   for(let i=0;i<n;i++)for(let j=0;j<k;j++){const a=o+i*(k+1)+j,b=a+k+1;s>0?I.push(a,b,a+1,a+1,b,b+1):I.push(a,a+1,b,a+1,b+1,b);}}
  mesh(Q,U,I,pelle);
  const Q2=[],U2=[],I2=[];for(let i=0;i<=n;i++){const x=1403+(2227-1403)*i/n;for(const s of[1,-1]){const p=V(x,tab(GI,x),s*tab(LP,x));Q2.push(p.x,p.y,p.z);uvd(U2,x,tab(SU,x)+20);}if(i<n){const a=i*2;I2.push(a,a+1,a+2,a+1,a+3,a+2);}}mesh(Q2,U2,I2,pelle);}

 /* lastra in rilievo appoggiata allo scafo, dai quattro angoli visti di lato */
 function lastra(q,alto,s){const n=5,Q=[],U=[],I=[];
  const pt=(u,v,h)=>{const x=(q[0][0]*(1-u)+q[1][0]*u)*(1-v)+(q[3][0]*(1-u)+q[2][0]*u)*v,Y=(q[0][1]*(1-u)+q[1][1]*u)*(1-v)+(q[3][1]*(1-u)+q[2][1]*u)*v,p=V(x,Y,s*(lat(x,Y)+h));Q.push(p.x,p.y,p.z);uvd(U,x,Y);};
  for(let i=0;i<=n;i++){const u=i/n;pt(u,0,-14);pt(u,0,alto);pt(u,.5,alto+3);pt(u,1,alto);pt(u,1,-14);}
  for(let i=0;i<n;i++)for(let j=0;j<4;j++){const a=i*5+j,b=a+5;I.push(a,b,a+1,a+1,b,b+1);}
  for(const o of[0,n*5])I.push(o,o+1,o+3,o,o+3,o+4,o+1,o+2,o+3);
  const b=new THREE.BufferGeometry();b.setAttribute('position',new THREE.Float32BufferAttribute(Q,3));b.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));b.setIndex(I);const m=new THREE.Mesh(b,pezzi);pezzi.side=THREE.DoubleSide;g.add(m);}
 function piastre(L,h){const Pp=dt(L),o=[];for(let i=0;i<Pp.length-1;i++){let a=Pp[i],b=Pp[i+1];const l=Math.hypot(b[0]-a[0],b[1]-a[1]),t=[(b[0]-a[0])/l,(b[1]-a[1])/l],n=[-t[1],t[0]],w0=h[i]*1.8,w1=w0*(i%2?1:1.22);
   if(i)a=[a[0]-t[0]*7,a[1]-t[1]*7];b=[b[0]+t[0]*7,b[1]+t[1]*7];o.push([[a[0]+n[0]*w0,a[1]+n[1]*w0],[b[0]+n[0]*w1,b[1]+n[1]*w1],[b[0]-n[0]*w0,b[1]-n[1]*w0],[a[0]-n[0]*w1,a[1]-n[1]*w1]]);}return o;}
 const VS=[[600,588],[682,594],[757,594],[842,603],[913,602],[987,609],[1046,604],[1084,622],[1103,649],[1108,684]],VG=[[604,591],[672,607],[748,621],[812,638],[868,646],[880,667],[917,674],[938,706]];
 const fasce=[[[917,679],[945,707],[968,707],[942,673]],[[945,707],[980,757],[1003,752],[968,707]],[[1092,675],[1128,712],[1146,710],[1118,677]],[[1128,712],[1150,747],[1168,745],[1146,710]]].map(q=>q.map(([x,y])=>D(x,y)));
 for(const s of[1,-1]){piastre(VS,[5,8,8,11,11,14,14,13,14]).forEach((q,i)=>lastra(q,i%2?20:27,s));piastre(VG,[5,7,8,8,9,11,11]).forEach((q,i)=>lastra(q,i%2?18:25,s));fasce.forEach(q=>lastra(q,20,s));}

 /* costola d'osso: segue la curva dietro il vetro e poi il bordo della cupola, sui due fianchi */
 {const dia=[[1231,494],[1228,462],[1224,430]];
  const A=[[856,494],[850,455],[840,425],[822,397],[805,370],[780,337],[757,311]].map(([x,y])=>[593+(x-253)*1.0575,514+(y-466)*1.0575]).concat([[1112,331],[1090,316],[1062,303],[1020,299],[960,299],[920,304],[892,311]]);
  const cr=new THREE.CatmullRomCurve3(A.map(([x,y])=>new THREE.Vector3(x,y,0)),false,'centripetal'),N=64;
  for(const s of[1,-1]){const Q=[],U=[],I=[];let pre=null;const C=[];for(let i=0;i<=N;i++){const c=cr.getPoint(i/N),[X,Y]=D(c.x,c.y);C.push([X,Y,Math.max(8,lat(X,Math.max(Y,yc(X)+6)))]);}
   C.forEach(([X,Y,z],i)=>{const a=C[Math.max(0,i-1)],b=C[Math.min(N,i+1)],t=[b[0]-a[0],b[1]-a[1]],l=Math.hypot(...t)||1,n=[-t[1]/l,t[0]/l],r=(i>42?15:26)*(1+.16*Math.sin(i*1.5));
    for(const[k,h]of[[-1,-10],[-1,16],[0,30],[1,16],[1,-10]]){const p=V(X+n[0]*r*k,Y+n[1]*r*k,s*(z+h));Q.push(p.x,p.y,p.z);uvd(U,X+n[0]*r*k*.8,Y+n[1]*r*k*.8);}
    if(i<N)for(let j=0;j<4;j++){const a=i*5+j,b=a+5;I.push(a,b,a+1,a+1,b,b+1);}});
   I.push(0,1,3,0,3,4,1,2,3);mesh(Q,U,I,pezzi);}}

 /* spine e testa della fascia di metallo */
 for(const s of[1,-1]){for(const[x,y,l,r]of[[846,592,30,13],[916,590,44,15],[988,592,58,17],[1050,586,84,20],[1094,618,70,17]]){const[X,Y]=D(x,y),z=lat(X,Y);corno(V(X-14,Y+12,s*(z+6)),V(X+6,Y-l*.5,s*(z+26)),V(X+l*.9,Y-l*1.15,s*(z+34)),r*1.5,ferro);}
  const[X,Y]=D(606,590);lastra([[X-34,Y-34],[X+34,Y-30],[X+34,Y+30],[X-34,Y+28]],30,s);}
 /* tela nera strappata */
 const tela=(()=>{const c=document.createElement('canvas');c.width=c.height=512;const x=c.getContext('2d');let q=11;const r=()=>(q=(q*16807)%2147483647)/2147483647;x.fillStyle='#363c3b';x.fillRect(0,0,512,512);
  for(let i=0;i<900;i++){const a=r();x.strokeStyle=a<.5?'rgba(18,21,21,.16)':'rgba(120,130,126,.10)';x.lineWidth=.6+r()*2;const u=r()*512,v=r()*512,l=40+r()*160;x.beginPath();x.moveTo(256+(u-256)*(v/512),v);x.lineTo(256+(u-256)*Math.min(1,(v+l)/512),v+l);x.stroke();}
  for(const v of[150,290,410]){x.strokeStyle='rgba(12,14,14,.55)';x.lineWidth=2.5;x.beginPath();x.moveTo(0,v);x.quadraticCurveTo(256,v-26,512,v);x.stroke();}
  x.globalCompositeOperation='destination-out';for(let i=0;i<17;i++){const u=r()*512,l=8+r()*(i%5?20:78),b=5+r()*15;x.beginPath();x.moveTo(u-b,513);x.lineTo(u-b*.3,512-l*.5);x.lineTo(u+r()*8-4,512-l);x.lineTo(u+b*.5,512-l*.4);x.lineTo(u+b,513);x.fill();}
  for(let i=0;i<4;i++){const u=60+r()*390,v=300+r()*170,b=4+r()*11;x.beginPath();x.moveTo(u-b,v);x.lineTo(u,v-b*1.8);x.lineTo(u+b*.8,v-b*.2);x.lineTo(u+b*.2,v+b*1.3);x.fill();}
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return t;})();
 const vela=st({map:tela,alphaTest:.5,side:THREE.DoubleSide});
 /* ala di vela: aste che si aprono a ventaglio dalla radice, tela tesa in mezzo con l'orlo ad arco */
 function ala(R,T,arco,gonfia,r0){const n=10,k=9;for(let a=0;a<T.length-1;a++){const A=T[a].clone().sub(R),B=T[a+1].clone().sub(R),N=A.clone().cross(B).normalize(),Q=[],U=[],I=[];
   for(let i=0;i<=n;i++){const u=i/n,d=A.clone().lerp(B,u),l=A.length()*(1-u)+B.length()*u;d.normalize();for(let j=0;j<=k;j++){const v=j/k,q=v*l*(.96-arco*Math.sin(Math.PI*u)),p=R.clone().addScaledVector(d,q).addScaledVector(N,Math.sin(Math.PI*u)*Math.sin(Math.PI*Math.min(1,v*.9))*gonfia*l);Q.push(p.x,p.y,p.z);U.push(u,1-v);}}
   for(let i=0;i<n;i++)for(let j=0;j<k;j++){const o=i*(k+1)+j,b=o+k+1;I.push(o,b,o+1,o+1,b,b+1);}mesh(Q,U,I,vela);}
  T.forEach((t,i)=>tubo(R,t.clone().sub(R).multiplyScalar(1.05).add(R),r0[i],r0[i]*.38,legno,7));}
 const funi=[],fune=(a,b)=>funi.push([a,b]);
 /* albero maestro, inclinato all'indietro, con il pennone d'appoggio */
 const base=P(1218,284,0),cima=V(3130,-150,0);tubo(base,cima,42,15,legno,9);
 for(const t of[.3,.62,.93]){const p=base.clone().lerp(cima,t),q=base.clone().lerp(cima,t+.022);tubo(p,q,(42-27*t)*1.14,(42-27*t)*1.1,corda,9);}
 tubo(V(1900,470,0),V(2560,-120,0),17,9,legno,7);tubo(V(2550,-110,0),base.clone().lerp(cima,.5),9,9,legno,6);
 const pr=P(212,392,0);
 for(const s of[1,-1]){
  /* ala alta: dalla murata di poppa, in fuori e verso l'alto */
  const Xr=2380,Yr=700,R=V(Xr,Yr,s*(lat(Xr,Yr)+10)),T=[V(2330,-330,s*640),V(2790,-250,s*1020),V(3240,240,s*1250),V(3190,760,s*1180)];
  ala(R,T,.2,.08,[26,24,24,28]);
  const perno=(X,Y,d)=>{const z=lat(X,Y);for(const[r,h,o]of[[62,20,4],[44,44,22],[28,60,46]]){const m=new THREE.Mesh(new THREE.CylinderGeometry(r*S,r*1.12*S,h*S,10),ferro);m.rotation.z=-s*Math.PI/2;m.position.copy(V(X,Y,s*(z+o)));m.castShadow=true;g.add(m);}};
  perno(Xr,Yr);perno(2098,1204);
  /* ala bassa: l'asta del disegno, più lunga, con la tela che le sta dietro */
  const z=lat(2098,1204),R2=V(2098,1204,s*(z+50)),T2=[V(2640,1900,s*(z+560)),V(3010,1640,s*(z+560)),V(3000,1280,s*(z+330))];
  ala(R2,T2,.2,.05,[36,17,13]);
  T.forEach((t,i)=>{fune(t,i?T[i-1]:cima);});fune(T[1],cima);fune(T2[0],T2[1]);fune(T2[0],V(1500,1290,s*60));fune(T[0],V(1500,497,s*105));fune(T[3],T2[2]);
  /* cavalletto che regge la punta del tettuccio */
  const Xa=1500;for(const[a,b]of[[Xa,1760],[Xa+170,1810]])tubo(V(a,PONTE+4,s*w(a)*.95),V(b,478,s*(tab([[1750,285],[1900,325]],b)-14)),12,9,legno,6);tubo(V(Xa+70,762,s*w(Xa)*.93),V(Xa+212,740,s*w(Xa+170)*.93),7,7,legno,5);
  tubo(P(1385,660,s*28),P(1500,747,s*70),12,5,legno,5);
  /* parapetto di corda a poppa e a prua */
  let pre=null;const NP=24;for(let i=0;i<=NP;i++){const X=700+(2140-700)*i/NP,p0=V(X,ys(X)+3,s*(w(X)-9)),p1=V(X,Math.min(ys(X)-46,PONTE-66),s*(w(X)-5));tubo(p0,p1,5,4.5,legno,5);if(pre)tubo(pre,p1,5.5,5.5,legno,5);pre=p1;}
  /* zoccolo d'ottone del vetro, e la porta in fondo al corridoio */
  let q=null;for(let i=0;i<=44;i++){const X=1072+(2230-1072)*Math.pow(i/44,1.8),p=V(X,PONTE-4,s*lv(X));if(q)tubo(q,p,6,6,ottone,5);q=p;}
  const hp=118,zp=(X,Y)=>{const u=(PONTE-Y)/(PONTE-yc(X)-5);return lv(X)*Math.pow(1-Math.pow(Math.max(0,u),2.3),1/2.1)+3;},ap=[1990,2062];
  for(const X of ap)tubo(V(X,PONTE,s*zp(X,PONTE)),V(X,PONTE-hp,s*zp(X,PONTE-hp)),7,7,ottone,6);tubo(V(ap[0],PONTE-hp,s*zp(ap[0],PONTE-hp)),V(ap[1],PONTE-hp,s*zp(ap[1],PONTE-hp)),7,7,ottone,6);
  const Qp=[],Up=[];for(const X of ap)for(const Y of[PONTE,PONTE-hp]){const p=V(X,Y,s*zp(X,Y));Qp.push(p.x,p.y,p.z);Up.push(X/420,Y/420);}mesh(Qp,Up,[0,1,2,1,3,2],marrone);}
 /* deriva sotto la chiglia */
 ala(V(2060,1262,0),[V(2075,1800,0),V(2400,1610,0),V(2560,1330,0)],.22,.02,[17,9,9]);
 fune(cima,pr);
 funi.forEach(([a,b])=>tubo(a,b,2.2,2.2,corda,4));
 /* sotto il vetro: ponte rialzato a poppa con le due scale */
 {const box=(X0,X1,Y0,Y1,z0,z1,mat)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(Math.abs(z1-z0)*S,Math.abs(Y1-Y0)*S,(lx(X1)-lx(X0))*S),mat);m.position.copy(V((X0+X1)/2,(Y0+Y1)/2,(z0+z1)/2));m.castShadow=m.receiveShadow=true;g.add(m);};
  const as=st({color:0x744636,flatShading:true});box(1960,2236,768,868,-262,262,as);for(const s of[1,-1])for(let i=0;i<6;i++)box(1960-(i+1)*20,1960-i*20,784+i*14,868,s*120,s*225,as);
  for(const s of[1,-1])for(let i=0;i<5;i++)tubo(V(1964,768,s*(20+i*20)),V(1964,722,s*(20+i*20)),3.5,3.5,legno,5);tubo(V(1964,722,-105),V(1964,722,105),4.5,4.5,legno,5);}
 if(luce!==1)new Set(g.children.map(m=>m.material)).forEach(m=>{if(m!==vetro)m.color.multiplyScalar(luce);});   /* schiarisce dove la scena è più buia */
 return g;}
