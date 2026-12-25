const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./world-b-DU1a7BYS.js","./vendor-three-Xp1E1Kb9.js"])))=>i.map(i=>d[i]);
/*! JakSim 2.0 | Created by 0xNihilist (https://github.com/alexandephilia/JakSim) | MIT License */
import{V as I,q as Pe,L as H0,d as we,af as k0,T as G0,p as ro,B as Na,C as g0,n as Jt,m as d0,S as Aa,a4 as fe,M as U0,Q as La,K as $t,x as Za,ah as m0,D as Ka,o as no,a3 as x0,a7 as w0,i as na,s as j0,t as Qt,k as Z0,b as K0,F as q0,W as a0,_ as v,r as At,j as Y,aj as X0,I as Y0,ak as J0,al as uo,am as _0,an as Q0,ao as co,X as B0,ap as vo,aq as mo,v as Oe,ar as so,U as y0,as as fo,at as ho,au as po,av as $0,w as A0,G as E0,aw as t0,ax as xo,ay as Gt,az as go,aA as eo,aB as yo,aC as R0,aD as wo,aE as O0,aF as V0,a9 as So,aG as Co,aH as v0,H as to,aI as Ut,A as Mo,aJ as ao,aK as bo,aL as To}from"./vendor-three-Xp1E1Kb9.js";const zo="modulepreload",Ao=function(y,he){return new URL(y,he).href},oo={},_o=function(he,ve,xe){let be=Promise.resolve();if(ve&&ve.length>0){let h=function(J){return Promise.all(J.map(P=>Promise.resolve(P).then(Ke=>({status:"fulfilled",value:Ke}),Ke=>({status:"rejected",reason:Ke}))))};const pe=document.getElementsByTagName("link"),et=document.querySelector("meta[property=csp-nonce]"),Ze=et?.nonce||et?.getAttribute("nonce");be=h(ve.map(J=>{if(J=Ao(J,xe),J in oo)return;oo[J]=!0;const P=J.endsWith(".css"),Ke=P?'[rel="stylesheet"]':"";if(!!xe)for(let St=pe.length-1;St>=0;St--){const nt=pe[St];if(nt.href===J&&(!P||nt.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${J}"]${Ke}`))return;const ie=document.createElement("link");if(ie.rel=P?"stylesheet":zo,P||(ie.as="script"),ie.crossOrigin="",ie.href=J,Ze&&ie.setAttribute("nonce",Ze),document.head.appendChild(ie),P)return new Promise((St,nt)=>{ie.addEventListener("load",St),ie.addEventListener("error",()=>nt(new Error(`Unable to preload CSS for ${J}`)))})}))}function k(h){const pe=new Event("vite:preloadError",{cancelable:!0});if(pe.payload=h,window.dispatchEvent(pe),!pe.defaultPrevented)throw h}return be.then(h=>{for(const pe of h||[])pe.status==="rejected"&&k(pe.reason);return he().catch(k)})},Po={};function Do(y,{cloudU:he,CLOUD_OVL_U:ve}){const{GLSL_COMMON:xe,MOBILE:be,SLAB_CLIP:k,SX0:h,SX1:pe,SZ0:et,SZ1:Ze,U:J,_pedY:P,_xA:Ke,beamGeo:Ua,colorize:ie,patch:St,rainAtSafe:nt,scene:_t,toXZ:gt}=y,Pt=new I(0,0,1),jt=new URLSearchParams(location.search),$=jt.get("avcam"),ea=+(jt.get("avz")||0),Fe=(l,f="z",c=12)=>{const b=[];for(let A=0;A<c;A++){const C=A/c*Math.PI*2,d=.5*(1-Math.cos(C)),r=Math.sin(C)>=0?1:-1,R=5*(.2969*Math.sqrt(Math.max(0,d))-.126*d-.3516*d*d+.2843*d*d*d-.1015*d*d*d*d),j=4*d*(1-d);b.push([d,r*R,j])}const D=[],e=(A,[C,d,r])=>{const[R,j,F,g,H,K=0]=A,s=R-j,U=R-C*s,n=d*H+r*K*H;return f==="z"?[U,F+n,g]:[U,F,g+n]},i=l[l.length-1][f==="y"?2:3]-l[0][f==="y"?2:3],u=f==="y"?i>=0:i<0,z=(A,C,d,r)=>u?D.push(...A,...r,...d,...A,...d,...C):D.push(...A,...C,...d,...A,...d,...r);for(let A=0;A<l.length-1;A++){const C=l[A],d=l[A+1];for(let r=0;r<c;r++){const R=b[r],j=b[(r+1)%c];z(e(C,R),e(C,j),e(d,j),e(d,R))}}for(const[A,C]of[[0,!u],[l.length-1,u]]){const d=l[A],r=(d[0]+d[1])*.5,R=d[2],j=d[3];for(let F=0;F<c;F++){const g=e(d,b[F]),H=e(d,b[(F+1)%c]);C?D.push(r,R,j,...H,...g):D.push(r,R,j,...g,...H)}}const w=new K0;return w.setAttribute("position",new q0(D,3)),w.computeVertexNormals(),w},m=(l,f=24)=>{const c=[],b=(e,i)=>{const[u,z,w,A,C,d=0]=e,r=Math.cos(i),R=Math.sin(i);let j=z+(r>=0?r*w:r*A);if(r<0&&d>0){const g=Math.pow(Math.abs(r),.72);j=z-v.lerp(Math.abs(r),g,d)*A}const F=R*C;return[u,j,F]};for(let e=0;e<l.length-1;e++){const i=l[e],u=l[e+1];for(let z=0;z<f;z++){const w=z/f*Math.PI*2,A=(z+1)/f*Math.PI*2,C=b(i,w),d=b(i,A),r=b(u,w),R=b(u,A);c.push(...C,...d,...R,...C,...R,...r)}}const D=new K0;return D.setAttribute("position",new q0(c,3)),D.computeVertexNormals(),D},ua=new I(0,1,0),Te=new a0,Ve=new Pe,Bt=(l,f,c,b=c,D=8)=>{const e=new I(...l),i=new I(...f),u=i.clone().sub(e),z=u.length(),w=new Jt(b,c,z,D);return Te.setFromUnitVectors(ua,u.normalize()),w.applyMatrix4(Ve.makeRotationFromQuaternion(Te)),w.translate((e.x+i.x)*.5,(e.y+i.y)*.5,(e.z+i.z)*.5),w},ee=({tint:l,strength:f,noiseScale:c=4.5,edgePow:b=1.85})=>new fe({transparent:!0,depthWrite:!1,depthTest:!0,blending:w0,side:Ka,clipping:!0,clippingPlanes:k,uniforms:{uTime:J.uTime,uNight:J.uNight,uOvercast:J.uOvercast,uRainOn:J.uRainOn,uCamBack:J.uCamBack,uTint:{value:new I(...l)},uStr:{value:f},uNoiseS:{value:c},uEdgeP:{value:b}},vertexShader:`
      #include <clipping_planes_pars_vertex>
      varying vec2 vUv;
      varying vec3 vWPos;
      varying vec3 vNormalW;
      void main(){
        vUv = uv;
        vec4 wp = modelMatrix * instanceMatrix * vec4(position, 1.0);
        vWPos = wp.xyz;
        vNormalW = normalize(mat3(modelMatrix) * mat3(instanceMatrix) * normal);
        vec4 mvPosition = viewMatrix * wp;
        #include <clipping_planes_vertex>
        gl_Position = projectionMatrix * mvPosition;
      }
    `,fragmentShader:`
      #include <clipping_planes_pars_fragment>
      uniform float uTime, uNight, uOvercast, uRainOn, uStr, uNoiseS, uEdgeP;
      uniform vec3 uCamBack, uTint;
      varying vec2 vUv;
      varying vec3 vWPos;
      varying vec3 vNormalW;
      float _bh(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float _bn(vec2 p){
        vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
        return mix(mix(_bh(i), _bh(i + vec2(1.0, 0.0)), f.x), mix(_bh(i + vec2(0.0, 1.0)), _bh(i + vec2(1.0, 1.0)), f.x), f.y);
      }
      void main(){
        #include <clipping_planes_fragment>
        /* KHUSUS MALAM/SENJA: 0.0 mutlak di siang & sore hari, meski cuaca hujan/mendung! */
        float nightVis = smoothstep(0.24, 0.72, uNight);
        if (nightVis < 0.004) discard;
        vec3 viewDir = isOrthographic ? normalize(uCamBack) : normalize(cameraPosition - vWPos);
        float ndv = clamp(abs(dot(normalize(vNormalW), viewDir)), 0.0, 1.0);
        /* Fresnel edge dissolve -> tepi kerucut larut halus seperti kabut udara, nol garis poligon tajam! */
        float edgeSoft = pow(ndv, uEdgeP);
        float coreHot = pow(ndv, 3.6) * 0.45;
        /* vUv.y = 1.0 di sumber lensa -> 0.0 di ujung jauh kerucut */
        float along = pow(clamp(vUv.y, 0.0, 1.0), 1.68) * (1.0 - smoothstep(0.93, 1.0, vUv.y));
        float mist = 0.82 + 0.18 * _bn(vec2(vUv.x * uNoiseS * 2.0, vUv.y * uNoiseS - uTime * 0.35));
        float atmBoost = 1.0 + 0.28 * uOvercast + 0.24 * clamp(uRainOn, 0.0, 1.0);
        float a = (edgeSoft + coreHot) * along * mist * nightVis * uStr * atmBoost;
        if (a < 0.003) discard;
        vec3 col = uTint * (1.2 + 0.85 * pow(clamp(vUv.y, 0.0, 1.0), 3.2));
        gl_FragColor = vec4(col * a, a);
      }
    `}),ue=[{name:"Garuda Indonesia",wing:"#bcc4ce",eng:"#eceff4",acc:"#00a0b0",stab:"#cfd6de",belly:"#b8c1cc",lip:"#b6c0ca"},{name:"Batik Air",wing:"#c2c5cc",eng:"#eef0f4",acc:"#8c1438",stab:"#d3d6dd",belly:"#c6c9d1",lip:"#b4a890"},{name:"Citilink",wing:"#bdc8bf",eng:"#6eb82c",acc:"#00843d",stab:"#cedbd0",belly:"#c0cec2",lip:"#a6b4aa"},{name:"AirAsia",wing:"#c0c4cb",eng:"#dc1422",acc:"#dc1422",stab:"#d4d7dc",belly:"#d8dce2",lip:"#adb3bc"},{name:"Lion Air",wing:"#c0c5cc",eng:"#edf0f4",acc:"#c8102e",stab:"#d2d6dc",belly:"#c4cad2",lip:"#a6aeb8"},{name:"Super Air Jet",wing:"#c5c7ce",eng:"#b9936c",acc:"#b9936c",stab:"#d5d8de",belly:"#c8ccd4",lip:"#b0b5be"}],Se=ue.length,Dt="./";let Ge=null;const Ct=[];{const l=new Image;l.crossOrigin="anonymous",l.onload=()=>{Ge=l;for(const f of Ct)f(l);Ct.length=0},l.src=`${Dt.replace(/\/?$/,"/")}logos/aviation-brand-atlas.png`}const se=(l,f,c,b,D,e,i,u,z=!1)=>{f&&(l.save(),l.translate(D+i*.5,e+u*.5),z&&l.scale(-1,1),l.drawImage(f,c*512,b*256,512,256,-i*.5,-u*.5,i,u),l.restore())},_a=(()=>{const c=be?.5:1,b=document.createElement("canvas"),D=document.createElement("canvas");b.width=D.width=1024*c,b.height=D.height=512*Se*c;const e=b.getContext("2d"),i=D.getContext("2d"),u=document.createElement("canvas");u.width=512*c,u.height=160*c;const z=u.getContext("2d"),w=d=>{e.setTransform(c,0,0,c,0,0),i.setTransform(c,0,0,c,0,0),e.fillStyle="#f6f8fa",e.fillRect(0,0,1024,512*Se),i.fillStyle="#000",i.fillRect(0,0,1024,512*Se);const r=(s,U)=>s*160+4+U*152,R=(s,U,n,N,X,E,q,ae="center")=>{s.save(),s.translate(n,N),q&&s.scale(-1,1),s.font=X,s.fillStyle=E,s.textAlign=ae,s.textBaseline="middle",s.fillText(U,0,0),s.restore()},j=(s,U,n)=>{s.fillStyle="#d81e28",s.fillRect(U-10,n-5,20,5),s.fillStyle="#ffffff",s.fillRect(U-10,n,20,5),s.strokeStyle="rgba(40,50,60,0.35)",s.lineWidth=.8,s.strokeRect(U-10,n-5,20,10)},F=(s,U=1,n="#ffffff",N="#7ee8f2")=>{s.save(),s.scale(U,U),[[-78,52,-16,16,56,-42,11.5],[-70,38,-10,4,62,-48,10],[-60,24,-2,-7,65,-52,8.5],[-48,11,6,-16,62,-52,7],[-34,0,14,-22,54,-46,5.5]].forEach(([E,q,ae,G,Ie,de,re],We)=>{s.fillStyle=We<3?n:N,s.beginPath(),s.moveTo(E,q),s.quadraticCurveTo(ae,G-re*.55,Ie,de),s.quadraticCurveTo(ae+8,G+re*.65,E+6,q+re*.35),s.closePath(),s.fill()}),s.fillStyle=n,s.beginPath(),s.moveTo(10,18),s.quadraticCurveTo(44,6,58,-12),s.quadraticCurveTo(72,-24,86,-15),s.quadraticCurveTo(74,-8,66,-1),s.quadraticCurveTo(50,18,16,30),s.closePath(),s.fill(),s.restore()},g=(s,U)=>{const n=s.createLinearGradient(U,320,U+512,480);n.addColorStop(0,"#5a0b26"),n.addColorStop(.55,"#8c1438"),n.addColorStop(1,"#a91c43"),s.fillStyle=n,s.fillRect(U,320,512,160),s.save(),s.beginPath(),s.rect(U,320,512,160),s.clip(),s.strokeStyle="#e5b94c",s.lineWidth=4.5;for(let N=-1;N<7;N++){const X=U+N*74;s.beginPath(),s.moveTo(X,484),s.bezierCurveTo(X+28,430,X+52,385,X+96,316),s.stroke();const E=X+48,q=400+(N%2?-24:20);s.fillStyle="#f0c95e";for(let ae=0;ae<6;ae++){const G=ae/6*Math.PI*2;s.beginPath(),s.ellipse(E+Math.cos(G)*14,q+Math.sin(G)*14,10,5,G,0,Math.PI*2),s.fill()}s.fillStyle="#6e185a",s.beginPath(),s.arc(E,q,6.5,0,Math.PI*2),s.fill(),s.fillStyle="#fff1c1",s.beginPath(),s.arc(E,q,2.5,0,Math.PI*2),s.fill()}s.strokeStyle="rgba(255, 224, 145, 0.55)",s.lineWidth=2;for(let N=0;N<9;N++)s.beginPath(),s.moveTo(U+N*64-20,482),s.quadraticCurveTo(U+N*64+34,405,U+N*64+72,318),s.stroke();s.restore()},H=(s,U,n)=>{const N=s.createLinearGradient(U,320,U,480);N.addColorStop(0,"#007a3d"),N.addColorStop(.55,"#2da63a"),N.addColorStop(1,"#84bd00"),s.fillStyle=N,s.fillRect(U,320,512,160),s.save(),s.translate(U+225,402),n&&s.scale(-1,1),s.fillStyle="#ffffff",s.beginPath(),s.moveTo(-90,44),s.bezierCurveTo(-45,-18,30,-48,92,-30),s.bezierCurveTo(38,-22,-16,12,-52,54),s.closePath(),s.fill(),s.fillStyle="#d4ef2f",s.beginPath(),s.moveTo(-72,58),s.bezierCurveTo(-15,6,48,-16,98,4),s.bezierCurveTo(44,10,-2,34,-36,66),s.closePath(),s.fill(),s.restore()},K=(s,U=1)=>{s.save(),s.scale(U,U),s.fillStyle="#f6c21a";for(let n=0;n<4;n++)s.beginPath(),s.moveTo(-4,-18+n*14),s.quadraticCurveTo(-56+n*6,-38+n*18,-88+n*12,-10+n*16),s.quadraticCurveTo(-50+n*6,-12+n*16,-2,-2+n*12),s.closePath(),s.fill();s.fillStyle="#ffcb2b",s.beginPath(),s.moveTo(-14,-42),s.quadraticCurveTo(22,-52,46,-26),s.quadraticCurveTo(56,-4,42,26),s.quadraticCurveTo(18,46,-16,36),s.quadraticCurveTo(-32,6,-14,-42),s.closePath(),s.fill(),s.fillStyle="#ffffff",s.beginPath(),s.moveTo(-6,-28),s.quadraticCurveTo(22,-32,38,-14),s.lineTo(54,-8),s.lineTo(44,2),s.lineTo(52,12),s.quadraticCurveTo(32,26,8,22),s.quadraticCurveTo(-12,10,-6,-28),s.closePath(),s.fill(),s.fillStyle="#c8102e",s.beginPath(),s.moveTo(14,-16),s.lineTo(30,-12),s.lineTo(20,-7),s.closePath(),s.fill(),s.beginPath(),s.moveTo(28,2),s.lineTo(46,0),s.lineTo(36,9),s.closePath(),s.fill(),s.restore()};ue.forEach((s,U)=>{e.save(),i.save(),e.translate(0,U*512),i.translate(0,U*512);for(const n of[0,1]){const N=n===1;e.fillStyle="#f6f8fa",e.fillRect(0,n*160,1024,160);const X=e.createLinearGradient(0,r(n,.56),0,r(n,.92));if(X.addColorStop(0,"#f6f8fa"),X.addColorStop(1,s.belly),e.fillStyle=X,e.fillRect(0,r(n,.56),1024,r(n,1)-r(n,.56)+4),U===0){const E=e.createLinearGradient(0,r(n,0),310,r(n,.72));E.addColorStop(0,"#002054"),E.addColorStop(.55,"#005792"),E.addColorStop(1,"#00a2b2"),e.fillStyle=E,e.beginPath(),e.moveTo(0,r(n,0)),e.lineTo(295,r(n,0)),e.bezierCurveTo(210,r(n,.34),140,r(n,.56),0,r(n,.74)),e.closePath(),e.fill(),e.strokeStyle="rgba(255,255,255,0.45)",e.lineWidth=3,e.beginPath(),e.moveTo(0,r(n,.3)),e.quadraticCurveTo(135,r(n,.26),248,r(n,0)),e.stroke()}else if(U===1)e.fillStyle="#8c1438",e.beginPath(),e.moveTo(0,r(n,0)),e.lineTo(260,r(n,0)),e.bezierCurveTo(190,r(n,.42),110,r(n,.64),0,r(n,.78)),e.closePath(),e.fill(),e.fillStyle="#6e185a",e.beginPath(),e.moveTo(0,r(n,.44)),e.quadraticCurveTo(160,r(n,.5),340,r(n,.62)),e.lineTo(310,r(n,.7)),e.quadraticCurveTo(140,r(n,.6),0,r(n,.68)),e.closePath(),e.fill(),e.fillStyle="#dfb242",e.fillRect(0,r(n,.52),1024*.88,3.5);else if(U===2)e.fillStyle="#007a3d",e.beginPath(),e.moveTo(0,r(n,0)),e.lineTo(245,r(n,0)),e.bezierCurveTo(175,r(n,.4),95,r(n,.68),0,r(n,.8)),e.closePath(),e.fill(),e.fillStyle="#84bd00",e.beginPath(),e.moveTo(245,r(n,0)),e.lineTo(315,r(n,0)),e.bezierCurveTo(225,r(n,.46),135,r(n,.72),0,r(n,.88)),e.lineTo(0,r(n,.76)),e.bezierCurveTo(115,r(n,.64),195,r(n,.36),245,r(n,0)),e.closePath(),e.fill();else if(U===3)e.fillStyle="#dc1422",e.beginPath(),e.moveTo(0,r(n,0)),e.lineTo(320,r(n,0)),e.bezierCurveTo(240,r(n,.42),185,r(n,.78),85,r(n,1)),e.lineTo(0,r(n,1)),e.closePath(),e.fill();else if(U===4)[["#c8102e",0,260,.46],["#f06a14",.14,305,.58],["#f5be18",.26,345,.68]].forEach(([q,ae,G,Ie])=>{e.fillStyle=q,e.beginPath(),e.moveTo(0,r(n,ae)),e.lineTo(G,r(n,0)),e.lineTo(G+24,r(n,0)),e.lineTo(0,r(n,Ie)),e.closePath(),e.fill()});else{const E=e.createLinearGradient(0,r(n,0),290,r(n,.8));E.addColorStop(0,"#8f6c47"),E.addColorStop(.6,"#b9936c"),E.addColorStop(1,"#d8be9e"),e.fillStyle=E,e.beginPath(),e.moveTo(0,r(n,0)),e.lineTo(280,r(n,0)),e.bezierCurveTo(210,r(n,.36),130,r(n,.68),0,r(n,.84)),e.closePath(),e.fill()}e.strokeStyle="rgba(70,82,96,0.38)",e.lineWidth=1.4;for(const E of[.165,.485,.525,.855])e.strokeRect(E*1024-6.5,r(n,.29),13,r(n,.59)-r(n,.29));for(let E=.205;E<.835;E+=.0128){if(Math.abs(E-.505)<.026)continue;const q=E*1024-3.2,ae=r(n,.365);e.fillStyle="#18222e",e.beginPath(),e.roundRect?e.roundRect(q,ae,6.2,8.6,2.5):e.rect(q,ae,6.2,8.6),e.fill(),i.fillStyle="#ffe0a3",i.fillRect(q+.5,ae+.6,5.2,7.4)}e.fillStyle="#101822",e.beginPath(),e.moveTo(.922*1024,r(n,.28)),e.lineTo(.968*1024,r(n,.3)),e.lineTo(.976*1024,r(n,.41)),e.lineTo(.928*1024,r(n,.42)),e.closePath(),e.fill(),e.strokeStyle="#d0d8e0",e.lineWidth=1.6,e.beginPath(),e.moveTo(.946*1024,r(n,.285)),e.lineTo(.948*1024,r(n,.415)),e.moveTo(.962*1024,r(n,.295)),e.lineTo(.965*1024,r(n,.412)),e.stroke(),i.fillStyle="#8db8e8",i.fillRect(.926*1024,r(n,.3),.042*1024,r(n,.405)-r(n,.3)),j(e,.8*1024,r(n,.24)),d?U===0?se(e,d,0,0,.36*1024,r(n,.08),.42*1024,46,N):U===1?se(e,d,2,0,.42*1024,r(n,.08),.34*1024,46,N):U===2?se(e,d,3,0,.42*1024,r(n,.09),.34*1024,44,N):U===3?se(e,d,0,1,.46*1024,r(n,.08),.2*1024,56,N):U===4?se(e,d,2,1,.4*1024,r(n,.08),.38*1024,48,N):se(e,d,0,2,.4*1024,r(n,.1),.38*1024,42,N):U===0?(R(e,"Garuda Indonesia",.56*1024,r(n,.22),'italic 700 44px Georgia, "Times New Roman", serif',"#002258",N),e.save(),e.translate(.755*1024,r(n,.22)),N&&e.scale(-1,1),F(e,.3,"#005792","#00a2b2"),e.restore()):U===1?R(e,"Batik Air",.58*1024,r(n,.22),'italic 800 48px Georgia, "Times New Roman", serif',"#8c1438",N):U===2?R(e,"Citilink",.58*1024,r(n,.22),'italic 900 50px "Helvetica Neue", Arial, sans-serif',"#007a3d",N):U===3?R(e,"AirAsia",.56*1024,r(n,.34),'italic 900 68px "Arial Black", "Helvetica Neue", Arial, sans-serif',"#dc1422",N):U===4?R(e,"LION AIR",.57*1024,r(n,.22),'900 46px "Arial Black", Arial, sans-serif',"#c8102e",N):R(e,"SUPER AIR JET",.57*1024,r(n,.22),'italic 900 40px "Arial Black", Arial, sans-serif',"#a47d54",N)}for(const n of[0,1]){const N=n*512,X=n===1,E=N+(X?.56:.44)*512,q=320+.52*160;if(U===0){const G=e.createLinearGradient(0,320,0,480);G.addColorStop(0,"#001e4d"),G.addColorStop(.5,"#00568f"),G.addColorStop(1,"#00a4b4"),e.fillStyle=G,e.fillRect(N,320,512,160),d?se(e,d,1,0,E-135,q-60,270,120,X):(e.save(),e.translate(E,q),X&&e.scale(-1,1),F(e,1.32,"#ffffff","#a8f4fa"),e.restore())}else if(U===1)g(e,N);else if(U===2)H(e,N,X),d&&se(e,d,0,3,E-125,q-36,250,72,X);else if(U===3){const G=e.createLinearGradient(N,320,N+512,480);G.addColorStop(0,"#b90d1a"),G.addColorStop(.55,"#dc1422"),G.addColorStop(1,"#ef2330"),e.fillStyle=G,e.fillRect(N,320,512,160),d?se(e,d,1,1,E-120,q-64,240,128,X):(e.save(),e.translate(E,q),X&&e.scale(-1,1),e.rotate(-.1),R(e,"AirAsia",0,0,'italic 900 70px "Arial Black", Arial, sans-serif',"#ffffff",!1),e.restore())}else if(U===4){const G=e.createLinearGradient(0,320,0,480);G.addColorStop(0,"#a80c24"),G.addColorStop(.55,"#c8102e"),G.addColorStop(1,"#de1a38"),e.fillStyle=G,e.fillRect(N,320,512,160),d?se(e,d,3,1,E-135,q-48,270,96,X):(e.save(),e.translate(E,q),X&&e.scale(-1,1),K(e,1.3),e.restore())}else{const G=e.createLinearGradient(0,320,0,480);G.addColorStop(0,"#d8c29e"),G.addColorStop(.55,"#c6a779"),G.addColorStop(1,"#e8d7bc"),e.fillStyle=G,e.fillRect(N,320,512,160),d?se(e,d,0,2,E-140,q-42,280,84,X):(e.fillStyle="#2a221b",e.font='italic 900 84px "Arial Black", Arial, sans-serif',e.save(),e.translate(E,q+4),X&&e.scale(-1,1),e.textAlign="center",e.textBaseline="middle",e.fillText("SAJ",0,0),e.restore())}z.save(),z.globalCompositeOperation="source-over",z.clearRect(0,0,u.width,u.height),z.drawImage(b,N*c,(U*512+320)*c,512*c,160*c,0,0,u.width,u.height),z.globalCompositeOperation="destination-in";const ae=z.createRadialGradient((E-N)*c,162*c,14*c,(E-N)*c,86*c,210*c);ae.addColorStop(0,"rgba(255, 255, 255, 0.92)"),ae.addColorStop(.55,"rgba(255, 255, 255, 0.56)"),ae.addColorStop(1,"rgba(255, 255, 255, 0.14)"),z.fillStyle=ae,z.fillRect(0,0,u.width,u.height),z.restore(),i.save(),i.setTransform(1,0,0,1,0,0),i.drawImage(u,N*c,(U*512+320)*c),i.restore()}[s.wing,s.eng,s.acc,s.stab,"#1a2028",s.belly,s.lip,"#3b4048"].forEach((n,N)=>{e.fillStyle=n,e.fillRect(N*128,484,128,28)}),e.restore(),i.restore()})};w(Ge);const A=(d,r)=>{const R=new j0(d);return R.flipY=!1,R.colorSpace=Qt,R.anisotropy=8,R.needsUpdate=!0,R},C={map:A(b),emi:A(D)};return Ct.push(d=>{w(d),C.map.needsUpdate=!0,C.emi.needsUpdate=!0}),C})(),ya=(()=>{const l=[],f=(i,u)=>{const z=i.index?i.toNonIndexed():i;z.deleteAttribute("uv");const w=z.attributes.position,A=new Float32Array(w.count*2);for(let C=0;C<w.count;C+=3){const d=(w.getZ(C)+w.getZ(C+1)+w.getZ(C+2))/3;for(let r=0;r<3;r++){const R=u(w.getX(C+r),w.getY(C+r),w.getZ(C+r),d);A[(C+r)*2]=R[0],A[(C+r)*2+1]=R[1]}}z.setAttribute("uv",new Z0(A,2)),z.computeVertexNormals(),l.push(z)},c=i=>()=>[(i*128+64)/1024,.97265625],b=[[-19.2,.16],[-18.2,.56],[-16.6,1.05],[-14.2,1.56],[-10.8,1.92],[-9.5,1.98],[11.8,1.98],[14.2,1.88],[16.2,1.6],[17.7,1.14],[18.7,.56],[19.18,0]],D=new H0(b.map(([i,u])=>new we(u,i)),28).rotateZ(-Math.PI/2),e=i=>(i<-10?Math.pow((-10-i)/9.2,1.45)*1.02:0)-(i>13.8?Math.pow((i-13.8)/5.4,2)*.34:0);{const i=D.attributes.position;for(let u=0;u<i.count;u++){const z=i.getX(u);i.setY(u,i.getY(u)+e(z))}}f(D,(i,u,z,w)=>{const A=Math.atan2(Math.abs(z),u-e(i))/Math.PI,C=w>=0?0:1;return[Math.min(.999,Math.max(.001,(i+19.2)/38.4)),(C*160+4+A*152)/512]}),f(new k0(1.15,7.2,4,12).rotateZ(Math.PI/2).scale(1,.58,1.52).translate(-1.2,-1.62,0),c(5)),f(new k0(.45,2.1,3,10).rotateZ(Math.PI/2).scale(1,.55,.72).translate(1.8,2.08,0),c(5));for(const i of[-1,1]){const u=[[3.15,-5.75,-.96,i*1.5,.92,.22],[-1.1,-6.85,-.34,i*7.8,.62,.2],[-7.05,-8.85,.42,i*17.45,.28,.16]];f(Fe(i>0?u:u.slice().reverse(),"z",14),c(0)),f(Fe([[-7.05,-8.85,.42,i*17.42,.22,0],[-8.15,-9.45,1.65,i*17.64,.17,0],[-8.9,-9.92,2.92,i*17.82,.11,0]],"y",10),c(2)),f(Fe([[-7.45,-8.62,.34,i*17.36,.14,0],[-8.55,-9.24,-.6,i*17.58,.08,0]],"y",8),c(2));for(const[r,R,j,F]of[[-5.6,-.94,5.2,2.6],[-6.8,-.46,9.6,2.2],[-7.9,.02,13.6,1.8]])f(new k0(.18,F,3,8).rotateZ(Math.PI/2).translate(r,R,i*j),c(0));const z=[[-13.4,-17.6,1,i*.92,.44,0],[-17.8,-19.25,1.4,i*6.85,.18,0]];f(Fe(i>0?z:z.slice().reverse(),"z",10),c(3));const w=.9,A=-1.86,C=i*5.75,d=[[2.28,.94],[2.15,1.08],[1.6,1.15],[.4,1.14],[-.95,1.02],[-2.05,.84],[-2.18,.78]];f(new H0(d.map(([r,R])=>new we(R,r)),20).rotateZ(-Math.PI/2).translate(w,A,C),c(1)),f(new G0(.99,.115,8,20).rotateY(Math.PI/2).translate(w+2.2,A,C),c(6)),f(new ro(.95,18).rotateY(Math.PI/2).translate(w+1.88,A,C),c(4));for(let r=0;r<10;r++){const R=r/10*Math.PI*2;f(new Na(.08,.84,.15).rotateY(.45).translate(0,.44,0).rotateX(R).translate(w+1.96,A,C),c(7))}f(new g0(.28,.72,12).rotateZ(-Math.PI/2).translate(w+2.18,A,C),c(6)),f(new Jt(.6,.38,1.55,16).rotateZ(Math.PI/2).translate(w-2.68,A,C),c(7)),f(new g0(.35,.96,12).rotateZ(Math.PI/2).translate(w-3.68,A,C),c(7)),f(Fe([[1.75,-2.05,-.8,C,.34,0],[1.35,-1.75,-1.68,C,.28,0]],"y",8),c(0))}return f(Fe([[-11.4,-18.45,1.42,0,.56,0],[-14.6,-18.92,5.85,0,.4,0],[-16.65,-19.35,10.28,0,.22,0]],"y",12),(i,u,z,w)=>{const A=Math.min(.995,Math.max(.005,(i+19.4)/8)),C=Math.min(1,Math.max(0,(u-1.42)/8.86));return[((w>=0?0:1)*512+A*512)/1024,(323+(1-C)*154)/512]}),f(Fe([[-9.2,-12.4,1.8,0,.3,0],[-11.5,-12.6,2.85,0,.22,0]],"y",8),c(5)),f(Fe([[8.8,7.6,1.96,0,.08,0],[8.3,7.7,2.52,0,.04,0]],"y",6),c(5)),f(Fe([[-4.2,-5.2,-1.96,0,.08,0],[-4.6,-5.1,-2.44,0,.04,0]],"y",6),c(5)),d0(l)})(),tt=(()=>{const l=[],f=(c,b)=>{c.deleteAttribute("uv");const D=c.index?c.toNonIndexed():c;D.attributes.normal||D.computeVertexNormals(),ie(D,()=>b),l.push(D)};return f(new Aa(.38,6,5).translate(-8.2,.42,-17.45),[1,.14,.1]),f(new Aa(.38,6,5).translate(-8.2,.42,17.45),[.1,1,.36]),f(new Aa(.32,6,5).translate(-1.5,2.12,0),[1,.1,.08]),f(new Aa(.32,6,5).translate(-1.5,-2.05,0),[1,.1,.08]),f(new Aa(.3,6,5).translate(-19.25,1.48,0),[.98,.99,1]),d0(l)})(),Mt=new fe({transparent:!0,depthTest:!0,depthWrite:!1,clipping:!0,clippingPlanes:k,uniforms:{uNight:J.uNight},vertexShader:`
      #include <clipping_planes_pars_vertex>
      attribute float aFade;
      varying vec3 vCol;
      varying float vJF;
      void main(){
        vCol = color;
        vJF = aFade;
        vec4 mvPosition = viewMatrix * modelMatrix * instanceMatrix * vec4(position, 1.0);
        #include <clipping_planes_vertex>
        gl_Position = projectionMatrix * mvPosition;
      }
    `,fragmentShader:`
      #include <clipping_planes_pars_fragment>
      uniform float uNight;
      varying vec3 vCol;
      varying float vJF;
      void main(){
        #include <clipping_planes_fragment>
        if (vJF < 0.02) discard;
        float nightVis = smoothstep(0.22, 0.72, uNight);
        /* Siang hari: lensa kaca redup alami; Malam hari: menyala HDR warna aviasi asli! */
        vec3 c = vCol * mix(0.45, 5.2, nightVis);
        gl_FragColor = vec4(c, vJF);
      }
    `,vertexColors:!0}),De=[{x:-650,z:420,y:312,ang:.42,baseAng:.42,bank:0,v:50,phase:0,liv:0},{x:520,z:-380,y:328,ang:-2.52,baseAng:-2.52,bank:0,v:54,phase:1.4,liv:1},{x:-1620,z:3880,y:338,ang:-.62,baseAng:-.62,bank:0,v:49,phase:2.9,liv:2},{x:-1480,z:-260,y:320,ang:.18,baseAng:.18,bank:0,v:52,phase:4.1,liv:3},{x:-2420,z:5620,y:330,ang:-2.28,baseAng:-2.28,bank:0,v:50,phase:5.3,liv:4},{x:-220,z:1950,y:318,ang:2.72,baseAng:2.72,bank:0,v:51,phase:.8,liv:5}];for(const l of De)l.fade=1,l.visFade=1,l.cl=620;const Pa=St(new U0({map:_a.map,emissiveMap:_a.emi,emissive:16777215,emissiveIntensity:0,roughness:.3,metalness:.22,transparent:!1,depthWrite:!0,clippingPlanes:k}),"jet",l=>{l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
attribute float aLiv; attribute float aFade; varying float vJF;`).replace("#include <uv_vertex>",`#include <uv_vertex>
 vMapUv.y = (vMapUv.y + aLiv) / ${Se.toFixed(1)}; vEmissiveMapUv.y = (vEmissiveMapUv.y + aLiv) / ${Se.toFixed(1)}; vJF = aFade;`),l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
varying float vJF;`).replace("#include <alphamap_fragment>",`#include <alphamap_fragment>
 if (vJF < 0.02) discard; if (vJF < 0.995) { float _jIgn = fract(52.9829189 * fract(dot(gl_FragCoord.xy + vec2(uTime * 19.0, uTime * 31.0), vec2(0.06711056, 0.00583715)))); if (_jIgn > vJF) discard; } float _jR = rainAt(vWPos.xz); diffuseColor.rgb = mix(diffuseColor.rgb, uSkyHorCol * 0.62, clamp(_jR * 0.45, 0.0, 0.50)); diffuseColor.rgb = mix(diffuseColor.rgb, uSkyHorCol, (1.0 - vJF) * 0.42); diffuseColor.a = 1.0;`)});Pa.userData.hasArchPBR=!0;const yt=new La(ya,Pa,De.length),Ot=new $t(new Float32Array(De.map(l=>l.liv)),1),ca=new $t(new Float32Array(De.length).fill(1),1);yt.geometry.setAttribute("aLiv",Ot),yt.geometry.setAttribute("aFade",ca),yt.frustumCulled=!1,yt.castShadow=!1,yt.receiveShadow=!0,yt.layers.set(1),yt.renderOrder=0,_t.add(yt);const ut=new La(tt,Mt,De.length);ut.geometry.setAttribute("aFade",ca),ut.frustumCulled=!1,ut.castShadow=!1,ut.layers.set(1),_t.add(ut);const p=new g0(13,118,18,1,!0).translate(0,-59,0).rotateZ(Math.PI/2-.19),va=ee({tint:[1,.96,.88],strength:.64,noiseScale:4,edgePow:1.55}),Je=new La(p,va,De.length*2);Je.frustumCulled=!1,Je.layers.set(1),Je.renderOrder=3,_t.add(Je);const wa=new I,Ee=10,Ha=De.length+Ee,ma=Array.from({length:Ee},()=>({active:!1,cx:0,y:320,cz:0,yaw:0,len:0,w:24,age:0,maxAge:24}));let fa=0;const V=new Za(1,1).rotateX(-Math.PI/2),ct=new $t(new Float32Array(Ha*2),2).setUsage(m0);V.setAttribute("aCTrail",ct);const Zt=new fe({transparent:!0,depthWrite:!1,depthTest:!1,side:Ka,uniforms:{...J,...he,...ve},vertexShader:`${xe} attribute vec2 aCTrail; varying vec2 vUv; varying vec3 vWPos; varying vec2 vCT;
      void main(){
        vUv = uv;
        vCT = aCTrail;
        if (aCTrail.x < 0.005) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
        vec4 wp = modelMatrix * instanceMatrix * vec4(position, 1.0);
        vWPos = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }`,fragmentShader:`${xe}
      uniform vec3 uCloudCol, uSunTrue, uMoonTrue; uniform vec4 uTodPhase; uniform float uOpacity;
      uniform sampler2D tDepth; uniform vec2 uOvlRes;
      varying vec2 vUv; varying vec3 vWPos; varying vec2 vCT;
      void main(){
        float trAlpha = vCT.x, trAge = vCT.y;
        if (trAlpha < 0.005) discard;
        float sceneD = texture2D(tDepth, gl_FragCoord.xy / max(uOvlRes, vec2(1.0))).r;
        if (uRevZ > 0.5 ? (gl_FragCoord.z < sceneD - 1e-4) : (gl_FragCoord.z > sceneD + 1e-4)) discard;
        vec2 dEdge = min(vWPos.xz - uMapXf.xy, (uMapXf.xy + uMapXf.zw) - vWPos.xz);
        float inSlabC = smoothstep(8.0, 105.0, min(dEdge.x, dEdge.y));
        if (inSlabC < 0.01) discard;
        float rLocC = rainAt(vWPos.xz);
        float rainDis = 1.0 - smoothstep(0.10, 0.72, rLocC) * 0.88;
        float u = vUv.x, y = abs(vUv.y - 0.5) * 2.0;
        /* Jejak lama (trAge > 0) melebar & terurai lebih buyar tertiup angin dari ekor ke kepala */
        float spread = mix(0.96, mix(0.22, 0.68, trAge), pow(u, 0.65)) * (1.0 + 0.35 * rLocC + 0.40 * trAge);
        float nW = (vnoise(vec2(u * 26.0 - uTime * 0.25, vUv.y * 8.0 + uTime * 0.14)) - 0.35) * (0.18 + 0.25 * rLocC + 0.26 * trAge);
        float twin = (1.0 - smoothstep(0.05, spread * 0.55, abs(y - mix(0.28, 0.14, u) * (1.0 - 0.35 * trAge)))) + 0.55 * (1.0 - smoothstep(0.0, spread, y));
        float lenFade = smoothstep(0.0, min(0.92, 0.56 + trAge * 0.36), u) * (1.0 - smoothstep(mix(0.96, 0.78, trAge), 1.0, u));
        float a = clamp((twin + nW) * lenFade * trAlpha * inSlabC * rainDis * mix(0.54, 0.22, uNight) * mix(1.0, 0.55, smoothstep(0.9, 2.4, uZoom)), 0.0, 0.64);
        if (a < 0.006) discard;
        float lowSun = (1.0 - smoothstep(-0.02, 0.45, uSunTrue.y)) * smoothstep(-0.14, 0.01, uSunTrue.y);
        float amK = uTodPhase.x, pmK = uTodPhase.y, twK = uTodPhase.z;
        vec3 goldC = mix(vec3(1.18, 0.78, 0.52), vec3(1.42, 0.52, 0.22), clamp(pmK / max(amK + pmK, 1e-3), 0.0, 1.0));
        goldC = mix(goldC, vec3(1.08, 0.38, 0.56), twK * 0.55);
        vec3 col = mix(mix(vec3(0.96, 0.98, 1.02), uCloudCol * 1.12, 0.45), goldC, lowSun * 0.88);
        col = mix(col, vec3(0.44, 0.56, 0.82), uNight * 0.88);
        gl_FragColor = vec4(col, a);
      }`}),ze=new La(V,Zt,Ha);ze.frustumCulled=!1,ze.layers.set(5),ze.renderOrder=12,_t.add(ze);const ta=[{name:"Polisi Udara",upper:"#f2f5f8",lower:"#162844",stripe:"#d22027",gold:"#e5b942",fin:"#162844",finTip:"#d22027",doghouse:"#1d3252",skid:"#262b33"},{name:"Basarnas SAR",upper:"#f26518",lower:"#132a4e",stripe:"#f8d018",gold:"#ffffff",fin:"#f26518",finTip:"#f8d018",doghouse:"#d85412",skid:"#242930"},{name:"Pelita Air",upper:"#f6f8fa",lower:"#142a48",stripe:"#ce1c24",gold:"#8cc63f",fin:"#142a48",finTip:"#ce1c24",doghouse:"#1e3554",skid:"#242930"}],bt=(()=>{const c=be?.5:1,b=document.createElement("canvas"),D=document.createElement("canvas");b.width=D.width=1024*c,b.height=D.height=512*ta.length*c;const e=b.getContext("2d"),i=D.getContext("2d"),u=A=>{e.setTransform(c,0,0,c,0,0),i.setTransform(c,0,0,c,0,0),i.fillStyle="#000",i.fillRect(0,0,1024,512*ta.length);const C=(d,r)=>d*210+4+r*202;ta.forEach((d,r)=>{e.save(),i.save(),e.translate(0,r*512),i.translate(0,r*512);for(const R of[0,1]){const j=R===1;e.fillStyle=d.upper,e.fillRect(0,R*210,1024,210),e.fillStyle=d.lower,e.beginPath(),e.moveTo(0,C(R,.56)),e.bezierCurveTo(1024*.35,C(R,.52),1024*.65,C(R,.58),1024,C(R,.68)),e.lineTo(1024,C(R,1)+4),e.lineTo(0,C(R,1)+4),e.closePath(),e.fill(),e.strokeStyle=d.stripe,e.lineWidth=10,e.beginPath(),e.moveTo(0,C(R,.52)),e.bezierCurveTo(1024*.38,C(R,.47),1024*.7,C(R,.54),1024*.96,C(R,.64)),e.stroke(),e.strokeStyle=d.gold,e.lineWidth=3.2,e.beginPath(),e.moveTo(0,C(R,.47)),e.bezierCurveTo(1024*.38,C(R,.42),1024*.7,C(R,.49),1024*.94,C(R,.59)),e.stroke();const F=e.createLinearGradient(0,C(R,.14),0,C(R,.56));F.addColorStop(0,"#0a1420"),F.addColorStop(.45,"#193048"),F.addColorStop(1,"#09111b"),e.fillStyle=F,e.beginPath(),e.moveTo(1024*.77,C(R,.18)),e.quadraticCurveTo(1024*.87,C(R,.18),1024*.945,C(R,.38)),e.lineTo(1024*.935,C(R,.52)),e.lineTo(1024*.77,C(R,.48)),e.closePath(),e.fill(),e.strokeStyle=d.upper,e.lineWidth=3,e.beginPath(),e.moveTo(1024*.845,C(R,.18)),e.lineTo(1024*.84,C(R,.5)),e.stroke(),e.fillStyle="#0c1824",e.fillRect(1024*.855,C(R,.54),1024*.065,16),i.fillStyle="#75b8c8",i.fillRect(1024*.79,C(R,.28),1024*.11,28),e.fillStyle="#0e1b2a";for(const[g,H]of[[.59,.082],[.685,.07]])e.beginPath(),e.roundRect?e.roundRect(1024*g,C(R,.25),1024*H,38,6):e.rect(1024*g,C(R,.25),1024*H,38),e.fill(),i.fillStyle="#ffd58e",i.fillRect(1024*g+4,C(R,.27),1024*H-8,30);e.strokeStyle="rgba(20,30,42,0.45)",e.lineWidth=1.6,e.strokeRect(1024*.575,C(R,.2),1024*.19,68),e.beginPath(),e.moveTo(1024*.49,C(R,.32)),e.lineTo(1024*.575,C(R,.32)),e.stroke(),A&&(r===0?se(e,A,2,2,1024*.45,C(R,.22),62,54,j):r===1?se(e,A,3,2,1024*.45,C(R,.22),62,54,j):se(e,A,1,2,1024*.42,C(R,.22),116,46,j)),e.save(),e.translate(1024*.28,C(R,.36)),j&&e.scale(-1,1),e.font='900 20px "Helvetica Neue", Arial, sans-serif',e.fillStyle=r===1?"#ffffff":"#162844",e.textAlign="center",e.textBaseline="middle",e.fillText(r===0?"POLISI UDARA":r===1?"BASARNAS · SAR":"PELITA AIR",0,0),e.restore()}[d.doghouse,d.fin,d.finTip,d.skid,"#646c76","#151920",d.lower,d.gold].forEach((R,j)=>{e.fillStyle=R,e.fillRect(j*128,428,128,84)}),e.restore(),i.restore()})};u(Ge);const z=(A,C)=>{const d=new j0(A);return d.flipY=!1,d.colorSpace=Qt,d.anisotropy=8,d.needsUpdate=!0,d},w={map:z(b),emi:z(D)};return Ct.push(A=>{u(A),w.map.needsUpdate=!0,w.emi.needsUpdate=!0}),w})(),at=(()=>{const l=[],f=(e,i)=>{const u=e.index?e.toNonIndexed():e;u.deleteAttribute("uv");const z=u.attributes.position,w=new Float32Array(z.count*2);for(let A=0;A<z.count;A+=3){const C=(z.getZ(A)+z.getZ(A+1)+z.getZ(A+2))/3;for(let d=0;d<3;d++){const r=i(z.getX(A+d),z.getY(A+d),z.getZ(A+d),C);w[(A+d)*2]=r[0],w[(A+d)*2+1]=r[1]}}u.setAttribute("uv",new Z0(w,2)),u.computeVertexNormals(),l.push(u)},c=e=>()=>[(e*128+64)/1024,.91796875],D=m([[-7.35,.56,.24,.18,.18,0],[-5.2,.48,.3,.22,.26,0],[-3.15,.38,.42,.28,.4,.2],[-2.35,.22,.82,.44,.72,.45],[-1.4,.08,1.06,.72,1.06,.65],[.15,.05,1.12,.78,1.14,.72],[1.45,.02,1.04,.74,1.08,.65],[2.45,-.08,.7,.56,.86,.45],[3.18,-.18,.36,.32,.48,.2],[3.55,-.22,.12,.12,.16,0],[3.66,-.23,.01,.01,.01,0]],22);f(D,(e,i,u,z)=>{const w=Math.min(.998,Math.max(.002,(e+7.45)/11.2)),A=e<-2.3?v.lerp(.56,.22,Math.max(0,Math.min(1,(e+7.35)/5))):.02,C=Math.atan2(Math.abs(u),i-A)/Math.PI,d=z>=0?0:1;return[w,(d*210+4+C*202)/512]}),f(m([[-2.35,.96,.38,.14,.42,.5],[-1.55,1.16,.46,.22,.76,.6],[.45,1.18,.44,.22,.78,.6],[1.12,1.06,.26,.14,.56,.4],[1.38,.96,.05,.04,.18,0]],14),c(0));for(const e of[-1,1])f(new Jt(.18,.22,.45,10).rotateZ(Math.PI/2).translate(1.02,1.24,e*.4),c(5)),f(new Jt(.15,.19,.78,10).rotateZ(Math.PI/2).rotateY(e*.18).translate(-2.35,1.24,e*.36),c(4));f(new Na(4.4,.14,.16).translate(-4.6,.8,0),c(0)),f(new Jt(.22,.34,.42,12).translate(0,1.66,0),c(4));for(const e of[-1,1]){const i=[[-5.02,-5.88,.54,e*.16,.14,0],[-5.4,-6.14,.56,e*1.34,.09,0]];f(Fe(e>0?i:i.slice().reverse(),"z",8),c(1)),f(Fe([[-5.35,-6.15,.98,e*1.34,.08,0],[-5.45,-6.05,.14,e*1.34,.08,0]],"y",6),c(2))}f(new G0(.6,.15,10,22).translate(-7.35,1.15,0),c(6)),f(Fe([[-6.84,-7.86,1.5,0,.18,0],[-7.42,-8.28,2.52,0,.12,0]],"y",8),c(2)),f(Fe([[-6.86,-7.56,.62,0,.15,0],[-7.28,-7.78,-.24,0,.1,0]],"y",8),c(1)),f(new Jt(.16,.16,.32,10).rotateX(Math.PI/2).translate(-7.35,1.15,0),c(4)),f(Bt([.1,.96,.84],[.1,1.18,1.44],.042,.036,8),c(4)),f(new Jt(.12,.12,.42,10).rotateZ(Math.PI/2).translate(.1,1.16,1.38),c(5));for(const e of[-1,1])f(new Jt(.068,.068,4.35,10).rotateZ(Math.PI/2).translate(.45,-1.36,e*1.12),c(3)),f(Bt([2.6,-1.36,e*1.12],[3.08,-1.04,e*1.12],.066,.052,8),c(3)),f(new Aa(.068,6,5).translate(-1.72,-1.36,e*1.12),c(3)),f(Bt([1.25,-.66,e*.56],[1.45,-1.36,e*1.12],.062,.062,8),c(3)),f(Bt([-.95,-.64,e*.56],[-1.05,-1.36,e*1.12],.062,.062,8),c(3)),f(new Na(1.75,.045,.18).translate(.15,-1.05,e*1.02),c(4));return f(new Jt(.12,.16,.22,8).translate(2.55,-.64,0),c(5)),f(new Aa(.24,12,10).translate(2.55,-.82,0),c(5)),f(new Jt(.13,.13,.14,10).rotateZ(Math.PI/2-.45).translate(2.74,-.88,0),c(4)),f(new Na(.45,.36,.035).rotateZ(-.45).translate(1.82,1.12,0),c(5)),f(new Na(.42,.32,.035).rotateZ(.45).translate(2.1,-.78,0),c(5)),f(new Na(.28,.42,.03).rotateZ(-.28).translate(-3.4,.96,0),c(5)),d0(l)})(),Ba=St(new U0({map:bt.map,emissiveMap:bt.emi,emissive:16777215,emissiveIntensity:0,roughness:.24,metalness:.28,transparent:!1,depthWrite:!0,clippingPlanes:k}),"heli",l=>{l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
attribute float aHLiv;`).replace("#include <uv_vertex>",`#include <uv_vertex>
 vMapUv.y = (vMapUv.y + aHLiv) / ${ta.length.toFixed(1)}; vEmissiveMapUv.y = (vEmissiveMapUv.y + aHLiv) / ${ta.length.toFixed(1)};`)});Ba.userData.hasArchPBR=!0;const o0=(()=>{const l=[],f=(b,D)=>{b.deleteAttribute("uv");const e=b.index?b.toNonIndexed():b;e.attributes.normal||e.computeVertexNormals(),ie(e,()=>D),l.push(e)};f(new Jt(.11,.13,.42,10).translate(0,-.14,0),[.34,.37,.42]),f(new Jt(.32,.36,.09,12).translate(0,-.08,0),[.22,.25,.3]),f(new Jt(.26,.38,.18,12).translate(0,.08,0),[.16,.18,.22]),f(new Aa(.26,10,6).scale(1,.45,1).translate(0,.17,0),[.18,.2,.24]);const c=.044;for(let b=0;b<4;b++){const D=b/4*Math.PI*2,e=i=>i.rotateZ(c).rotateY(D);f(e(Bt([.28,-.06,.1],[.48,.05,.1],.022,.022,6)),[.68,.72,.78]),f(e(new Jt(.058,.064,.76,8).rotateZ(Math.PI/2).translate(.56,.03,0)),[.28,.31,.36]),f(e(Fe([[.15,-.15,.03,.9,.075,.18],[.11,-.11,.03,4.92,.055,.16]],"z",8).rotateY(Math.PI*.5)),[.11,.12,.15]),f(e(Fe([[.11,-.11,.03,4.92,.055,.15],[.105,-.105,.03,5.14,.05,.14]],"z",8).rotateY(Math.PI*.5)),[.95,.96,.98]),f(e(Fe([[.105,-.105,.03,5.14,.05,.14],[.095,-.07,.03,5.58,.04,.1]],"z",8).rotateY(Math.PI*.5)),[.96,.78,.12])}return d0(l)})(),Rt=new U0({vertexColors:!0,roughness:.36,metalness:.42,clippingPlanes:k}),Kt=(()=>{const l=new no(.45,5.62,48,3);l.rotateX(-Math.PI/2);const f=l.attributes.position;for(let c=0;c<f.count;c++){const b=Math.hypot(f.getX(c),f.getZ(c));f.setY(c,.04+b*.044)}return l.computeVertexNormals(),l})(),Da=new fe({transparent:!0,depthWrite:!1,depthTest:!0,side:Ka,clipping:!0,clippingPlanes:k,uniforms:{uTime:J.uTime,uSunCol:J.uSunCol,uNight:J.uNight},vertexShader:`
      #include <clipping_planes_pars_vertex>
      varying vec3 vLPos;
      void main(){
        vLPos = position;
        vec4 mvPosition = viewMatrix * modelMatrix * instanceMatrix * vec4(position, 1.0);
        #include <clipping_planes_vertex>
        gl_Position = projectionMatrix * mvPosition;
      }
    `,fragmentShader:`
      #include <clipping_planes_pars_fragment>
      uniform float uTime, uNight;
      uniform vec3 uSunCol;
      varying vec3 vLPos;
      void main(){
        #include <clipping_planes_fragment>
        float r = length(vLPos.xz) / 5.62;
        if (r < 0.08 || r > 1.0) discard;
        float ang = atan(vLPos.z, vLPos.x);
        float innerCut = smoothstep(0.08, 0.22, r);
        float outerFeather = (1.0 - smoothstep(0.87, 1.0, r));
        /* 4-blade swept rotational motion blur + concentric golden high-vis tip path ring! */
        float streak = 0.38 + 0.62 * pow(0.5 + 0.5 * cos(ang * 4.0 - uTime * 38.0), 2.4);
        float tipBand = smoothstep(0.84, 0.92, r) * (1.0 - smoothstep(0.93, 1.0, r));
        float radialW = mix(0.28, 0.16, r) * streak + tipBand * 0.22;
        float a = radialW * innerCut * outerFeather * mix(0.85, 0.52, uNight);
        if (a < 0.008) discard;
        /* Glint halus dari matahari / cahaya bulan saat bilah menyapu */
        float glint = pow(0.5 + 0.5 * cos(ang * 2.0 - 0.7), 4.0) * (0.28 + 0.35 * (1.0 - uNight));
        vec3 baseC = mix(vec3(0.14, 0.16, 0.20), vec3(0.95, 0.82, 0.28), tipBand * 0.78);
        vec3 col = baseC * mix(0.95, 0.32, uNight) + uSunCol * glint * (1.0 - uNight * 0.75);
        gl_FragColor = vec4(col, a);
      }
    `}),qa=(()=>{const l=[],f=(c,b)=>{c.deleteAttribute("uv");const D=c.index?c.toNonIndexed():c;D.attributes.normal||D.computeVertexNormals(),ie(D,()=>b),l.push(D)};f(new Jt(.1,.1,.14,8).rotateX(Math.PI/2),[.32,.35,.4]);for(let c=0;c<6;c++){const b=c/6*Math.PI*2;f(new Na(.06,.48,.025).translate(0,.24,0).rotateZ(b),c%2?[.16,.18,.22]:[.85,.72,.18])}return d0(l)})(),Xa=new g0(18,138,18,1,!0).translate(0,-69,0).rotateZ(.46),Ra=ee({tint:[.92,.96,1.06],strength:.3,noiseScale:5,edgePow:1.75}),kt=gt(106.82714,-6.17539),ha=gt(106.823,-6.19498),Ya=gt(106.8078,-6.2262),qe=gt(106.80263,-6.21831),Vt=gt(106.7988,-6.2435),Ae=[{cx:(kt[0]+ha[0])*.5,cz:(kt[1]+ha[1])*.5,rx:540,rz:980,y:156,w:.044,ph:.4,liv:0,heliType:0},{cx:kt[0]-360,cz:kt[1]+200,rx:720,rz:620,y:194,w:-.034,ph:3.1,liv:1,heliType:1},{cx:(Ya[0]+qe[0])*.5,cz:(qe[1]+Vt[1])*.5,rx:680,rz:1220,y:176,w:.038,ph:1.85,liv:2,heliType:2}],vt=new La(at,Ba,Ae.length),Sa=new $t(new Float32Array(Ae.map(l=>l.liv)),1);vt.geometry.setAttribute("aHLiv",Sa);const B=new La(o0,Rt,Ae.length),te=new La(Kt,Da,Ae.length),Et=new La(qa,Rt,Ae.length),Z=new La(Xa,Ra,Ae.length);for(const l of[vt,B,te,Et,Z])l.frustumCulled=!1,l.layers.set(1),_t.add(l);vt.castShadow=!0,vt.receiveShadow=!0,vt.userData.dyn=!0,B.castShadow=!0,B.userData.dyn=!0,te.renderOrder=2,Z.renderOrder=3;const pa=[[-8.2,.42,-17.45,1,.14,.08,12.5,0],[-8.2,.42,17.45,.1,1,.4,12.5,0],[-8.6,.48,-17.55,1,.98,.95,22,1],[-8.6,.48,17.55,1,.98,.95,22,1],[-19.3,1.5,0,1,.98,.95,17.5,1],[-1.5,2.22,0,1,.1,.08,16,2],[-1.5,-2.12,0,1,.1,.08,16,2],[3,-.95,-3.2,1,.95,.84,18,3],[3,-.95,3.2,1,.95,.84,18,3]],Ca=[[-.4,.12,-1.24,1,.14,.08,7.5,0],[-.4,.12,1.24,.1,1,.4,7.5,0],[-7.55,2.52,0,1,.1,.08,11.5,2],[-8.05,1.15,0,1,.98,.95,10.5,1],[2.7,-.88,0,.94,.97,1,14,3]],ka=De.length*pa.length+Ae.length*Ca.length,da=new x0;da.copy(new Za(1,1));const aa=new Float32Array(ka*3),pt=new Float32Array(ka*4),ce=new Float32Array(ka*2),Ga=new $t(aa,3).setUsage(m0),qt=new $t(pt,4).setUsage(m0),Ma=new $t(ce,2).setUsage(m0);da.setAttribute("aHPos",Ga),da.setAttribute("aHCol",qt),da.setAttribute("aHSize",Ma),da.instanceCount=ka;const me=new fe({transparent:!0,depthWrite:!1,depthTest:!0,blending:w0,side:Ka,clipping:!0,clippingPlanes:k,uniforms:{uNight:J.uNight,uZoom:J.uZoom},vertexShader:`
      #include <clipping_planes_pars_vertex>
      attribute vec3 aHPos;
      attribute vec4 aHCol;
      attribute vec2 aHSize;
      uniform float uZoom;
      varying vec2 vUv;
      varying vec4 vCol;
      varying float vStreak;
      void main(){
        vUv = uv;
        vCol = aHCol;
        vStreak = aHSize.y;
        if (aHCol.w < 0.01) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
        /* Ukuran adaptif zoom -> terbaca tajam di 500 m maupun 100 m tanpa terlalu bengkak */
        float sz = aHSize.x * mix(1.55, 0.88, smoothstep(0.35, 2.6, uZoom));
        vec3 camR = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]);
        vec3 camU = vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]);
        vec3 wp = aHPos + (camR * position.x + camU * position.y) * sz;
        vec4 mvPosition = viewMatrix * vec4(wp, 1.0);
        #include <clipping_planes_vertex>
        gl_Position = projectionMatrix * mvPosition;
      }
    `,fragmentShader:`
      #include <clipping_planes_pars_fragment>
      varying vec2 vUv;
      varying vec4 vCol;
      varying float vStreak;
      void main(){
        #include <clipping_planes_fragment>
        if (vCol.w < 0.01) discard;
        vec2 p = (vUv - 0.5) * 2.0;
        float r = length(p);
        if (r > 1.0) discard;
        float core = exp(-r * r * 18.0);
        float glow = exp(-r * r * 3.8) * 0.82;
        float corona = pow(max(1.0 - r, 0.0), 2.2) * 0.44;
        /* Subtle horizontal anamorphic streak untuk strobo & landing flare */
        float streak = exp(-abs(p.y) * 11.0) * exp(-abs(p.x) * 2.0) * vStreak * 0.90;
        float k = (core * 2.8 + glow + corona + streak) * vCol.w;
        if (k < 0.005) discard;
        vec3 c = mix(vCol.rgb, vec3(1.0), core * 0.50) * k;
        gl_FragColor = vec4(c, clamp(k, 0.0, 1.0));
      }
    `}),W=new na(da,me);W.frustumCulled=!1,W.layers.set(1),W.renderOrder=4,_t.add(W);const O=[yt,ut,Je,ze,vt,B,te,Et,Z,W],x=new Pe,a=new a0,t=new a0,o=new a0,T=new I,S=new I,_=new I,M=new a0;function L(l,f){const{CAM:c,ENV:b,RAIN_CELLS:D}=y,e=J.uCel.value>.35,i=v.smoothstep(J.uNight.value,.24,.72),u=h-45,z=pe+45,w=et-45,A=Ze+45,C=c.cur.zoom,d=(b.anyRain||0)>.04;let r=0,R=!1;for(let F=0;F<De.length;F++){const g=De[F];let H=Math.cos(g.ang),K=Math.sin(g.ang),s=0;if(d)for(let Re=0;Re<8;Re++){const Ue=J.uRainCell.value[Re],xa=D[Re];if(Ue.w<.35||!(xa&&(xa.stK>.22||b.wxMode===3)))continue;const ft=Ue.x-g.x,ia=Ue.y-g.z,Ft=Math.hypot(ft,ia),sa=Ue.z*2.15+90;if(Ft<sa&&Ft>1&&(ft*H+ia*K)/Ft>-.15){const wt=H*ia-K*ft,s0=(1-Ft/sa)*Math.min(1.2,Ue.w);s+=(wt>=0?-1:1)*s0*.58}}let U=(g.baseAng??g.ang)-g.ang;U-=Math.round(U/6.283185)*6.283185;const n=v.clamp(s+U*.32,-.14,.14);g.ang+=n*l,H=Math.cos(g.ang),K=Math.sin(g.ang);const N=d?nt(g.x,g.z):0,X=g.v*(1-.14*Math.min(1,N)),E=g.x,q=g.z,ae=g.cl,G=Math.atan2(-K,H);g.x+=H*X*l,g.z+=K*X*l;let Ie=!1;if(g.x>z?(g.x=u,Ie=!0):g.x<u&&(g.x=z,Ie=!0),g.z>A?(g.z=w,Ie=!0):g.z<w&&(g.z=A,Ie=!0),Ie){if(ae>35){const Re=ma[fa++%Ee];Re.active=!0,Re.cx=E-H*(ae*.5+14),Re.y=g.y-1.5,Re.cz=q-K*(ae*.5+14),Re.yaw=G,Re.len=ae,Re.w=24,Re.age=0,Re.maxAge=24}g.ang=g.baseAng??g.ang,g.bank=0}const de=Math.max(85,620*(1-Math.min(.86,N*.78+(b.stormT||0)*.38)));g.cl=Ie?0:g.cl<de?Math.min(de,g.cl+X*l):Math.max(de,g.cl-X*1.45*l);const re=N>.16?Math.sin(f*2.8+F*3.1)*.04*Math.min(1,N):0,We=N>.16?Math.sin(f*2.1+F*2.3)*.55*Math.min(1,N):0,ge=v.clamp(-n*.85,-.26,.26)+re;g.bank=(g.bank||0)+(ge-(g.bank||0))*Math.min(1,l*4.5);const _e=Math.atan2(-K,H);a.setFromAxisAngle(P,_e),t.setFromAxisAngle(Ke,g.bank),o.copy(a).multiply(t);const je=g.y+We;x.compose(T.set(g.x,je,g.z),o,S.setScalar(1)),yt.setMatrixAt(F,x),ut.setMatrixAt(F,x);const Tt=Math.min(g.x-h,pe-g.x,g.z-et,Ze-g.z),mt=v.smoothstep(Tt,6,65);wa.set(g.x,g.y,g.z).project(y.state.cam);const Q=Math.hypot(wa.x,wa.y),ke=v.smoothstep(C,12.5,22),Le=1-v.smoothstep(Q,.25,.95),Ne=1-ke*(.72+.28*Le);g.fade+=(Ne-g.fade)*Math.min(1,l*(Ne>g.fade?18:4.5)),g.fade>.992&&Ne>=.999&&(g.fade=1);const dt=g.fade*mt;if(g.visFade=dt,ca.array[F]=dt,i>.005)for(let Re=0;Re<2;Re++){const Ue=Re===0?-1:1;_.set(3,-.95,Ue*3.2).applyQuaternion(o).add(T.set(g.x,je,g.z)),x.compose(_,o,S.setScalar(dt)),Je.setMatrixAt(F*2+Re,x)}const oa=(f+g.phase)%1.38,ot=oa<.075||oa>.15&&oa<.225?1:0,Oa=(f*.92+g.phase*.7)%1,it=Math.pow(Math.max(0,1-Math.abs(Oa-.14)/.14),1.8);for(let Re=0;Re<pa.length;Re++){const Ue=pa[Re];_.set(Ue[0],Ue[1],Ue[2]).applyQuaternion(o);const xa=r*3,ft=r*4,ia=r*2;aa[xa]=g.x+_.x,aa[xa+1]=je+_.y,aa[xa+2]=g.z+_.z;let Ft=0,sa=0;i>.005&&dt>.02&&(Ue[7]===0?Ft=1.95*i*dt:Ue[7]===1?(Ft=(.2+3.4*ot)*i*dt,sa=.25+ot*1.15):Ue[7]===2?Ft=(.22+2.85*it)*i*dt:(Ft=2.4*i*dt,sa=.95)),pt[ft]=Ue[3],pt[ft+1]=Ue[4],pt[ft+2]=Ue[5],pt[ft+3]=Ft,ce[ia]=Ue[6],ce[ia+1]=sa,r++}const st=Math.max(1,g.cl);x.compose(T.set(g.x-H*(st*.5+14),g.y-1.5,g.z-K*(st*.5+14)),a,S.set(st,1,24)),ze.setMatrixAt(F,x);const ba=g.cl>2;ba&&(R=!0),ct.array[F*2]=ba?1:0,ct.array[F*2+1]=0}const j=J.uWind.value;for(let F=0;F<Ee;F++){const g=ma[F],H=De.length+F;if(!g.active){ct.array[H*2]=0,ct.array[H*2+1]=1;continue}g.age+=l;const K=g.age/g.maxAge;if(K>=1){g.active=!1,ct.array[H*2]=0,ct.array[H*2+1]=1;continue}R=!0,g.cx+=j.x*3.8*l,g.cz+=j.y*3.8*l;const s=g.w+K*42;a.setFromAxisAngle(P,g.yaw),x.compose(T.set(g.cx,g.y,g.cz),a,S.set(g.len,1,s)),ze.setMatrixAt(H,x),ct.array[H*2]=Math.pow(1-K,1.35),ct.array[H*2+1]=K}yt.visible=ut.visible=!e,Je.visible=!e&&i>.005,ze.visible=!e&&R,yt.instanceMatrix.needsUpdate=!0,ut.instanceMatrix.needsUpdate=!0,ca.needsUpdate=!0,Je.visible&&(Je.instanceMatrix.needsUpdate=!0),ze.visible&&(ze.instanceMatrix.needsUpdate=!0,ct.needsUpdate=!0),Pa.emissiveIntensity=i*2.35;for(let F=0;F<Ae.length;F++){const g=Ae[F],H=f*g.w+g.ph,K=g.cx+Math.cos(H)*g.rx,s=g.cz+Math.sin(H)*g.rz,U=-Math.sin(H)*g.rx*g.w,n=Math.cos(H)*g.rz*g.w,N=d?nt(K,s):0,X=Math.atan2(-n,U);a.setFromAxisAngle(P,X),t.setFromAxisAngle(Ke,Math.sign(g.w)*.13+(N>.18?Math.sin(f*5.2+F)*.04*Math.min(1,N):0)),a.multiply(t),M.setFromAxisAngle(Pt,-.11),a.multiply(M);const E=g.y+Math.sin(f*.65+g.ph)*4-Math.min(20,N*18);g.x=K,g.yCur=E,g.z=s;const q=T.set(K,E,s);x.compose(q,a,S.setScalar(1)),vt.setMatrixAt(F,x),_.set(0,1.88,0).applyQuaternion(a).add(q),t.setFromAxisAngle(P,f*24+F*1.7),x.compose(_,o.copy(a).multiply(t),S.setScalar(1)),B.setMatrixAt(F,x),x.compose(_,a,S.setScalar(1)),te.setMatrixAt(F,x),_.set(-7.35,1.15,0).applyQuaternion(a).add(q),t.setFromAxisAngle(Pt,f*68+F*2.3),x.compose(_,o.copy(a).multiply(t),S.setScalar(1)),Et.setMatrixAt(F,x),i>.005&&(_.set(2.6,-.84,0).applyQuaternion(a).add(q),t.setFromAxisAngle(Ke,Math.sin(f*.48+g.ph)*.24),x.compose(_,o.copy(a).multiply(t),S.setScalar(1)),Z.setMatrixAt(F,x));const G=(f*1.1+F*.6)%1<.09?1:0,Ie=Math.pow(Math.max(0,1-Math.abs((f*.85+F*.5)%1-.16)/.16),1.8);for(let de=0;de<Ca.length;de++){const re=Ca[de];_.set(re[0],re[1],re[2]).applyQuaternion(a);const We=r*3,ge=r*4,_e=r*2;aa[We]=K+_.x,aa[We+1]=E+_.y,aa[We+2]=s+_.z;let je=0,Tt=0;i>.005&&(re[7]===0?je=.88*i:re[7]===1?(je=(.06+1.45*G)*i,Tt=G*.8):re[7]===2?je=(.1+1.5*Ie)*i:(je=1.35*i,Tt=.85)),pt[ge]=re[3],pt[ge+1]=re[4],pt[ge+2]=re[5],pt[ge+3]=je,ce[_e]=re[6],ce[_e+1]=Tt,r++}}if(vt.visible=B.visible=te.visible=Et.visible=!e,Z.visible=!e&&i>.005,Ba.emissiveIntensity=i*1.15,vt.instanceMatrix.needsUpdate=!0,B.instanceMatrix.needsUpdate=!0,te.instanceMatrix.needsUpdate=!0,Et.instanceMatrix.needsUpdate=!0,Z.visible&&(Z.instanceMatrix.needsUpdate=!0),W.visible=!e&&i>.005,W.visible&&(Ga.needsUpdate=!0,qt.needsUpdate=!0,Ma.needsUpdate=!0),$){let F=null,g=0,H=0;if($.startsWith("heli")){const K=Math.max(0,Math.min(Ae.length-1,+$.slice(4)||0)),s=Ae[K];s&&s.x!=null&&(F=s.x,g=s.yCur??s.y,H=s.z)}else if($.startsWith("jet")){const K=Math.max(0,Math.min(De.length-1,+$.slice(3)||0)),s=De[K];s&&(F=s.x,g=s.y,H=s.z,s.fade=1,ca.array[K]=1,ca.needsUpdate=!0)}if(F!=null){const K=J.uCamBack.value,s=g/Math.max(K.y,.1);c.cur.x=c.goal.x=F-K.x*s,c.cur.z=c.goal.z=H-K.z*s,ea>0&&(c.cur.zoom=c.goal.zoom=ea)}}}return{AIR_JETS:De,AIR_HELIS:Ae,AVIATION_MESHES:O,airJetMesh:yt,airJetLights:ut,jetBeamMesh:Je,contrailMesh:ze,heliMesh:vt,heliRotorMesh:B,heliRotorDiscMesh:te,heliTailRotorMesh:Et,heliBeamMesh:Z,airHaloMesh:W,jetGeo:ya,jetLightGeo:tt,stepAviation:L}}function Uo(y){const{GLSL_COMMON:he,JET_ARR:ve,JET_SPEC:xe,MOBILE:be,PL:k,R:h,REC:pe,SLAB_CLIP:et,SX0:Ze,SX1:J,SZ0:P,SZ1:Ke,T3:Ua,U:ie,_pedY:St,_xA:nt,beamGeo:_t,colorize:gt,fillAttr:Pt,inView:jt,patch:$,pick:ea,pts2:Fe,rainAtSafe:m,rr:ua,scene:Te,toXZ:Ve,vehMat:Bt}=y,ee=[],ue=12,Se=560;{const t=()=>Math.random(),o=(b,D)=>b+t()*(D-b),S=[.52,.48,.45,.42,.39,.36,.34,.32];for(let b=S.length-1;b>0;b--){const D=Math.floor(t()*(b+1));[S[b],S[D]]=[S[D],S[b]]}const _=[],M=Ze+230,L=J-230,l=P+230,f=Ke-230;for(let b=0;b<8;b++){let D=o(M,L),e=o(l,f),i=-1;const u=b%2,z=Math.floor(b/2);for(let E=0;E<32;E++){const q=Math.max(M,Math.min(L,M+(L-M)*((u+o(.12,.88))/2))),ae=Math.max(l,Math.min(f,l+(f-l)*((z+o(.12,.88))/4)));let G=1e9;for(const Ie of _)G=Math.min(G,Math.hypot(q-Ie[0],ae-Ie[1]));if(G>420){D=q,e=ae;break}G>i&&(i=G,D=q,e=ae)}_.push([D,e]);const w=v.clamp(S[b]+o(-.015,.015),.3,.54),A=w*Se,C=o(.84,1.16),d=.42+o(-.55,.55),r=o(.76,1.65),R=o(1.55,2.05),j=o(1.22,1.78),F=o(.88,1.42),g=b<6?o(.66,.98):o(.08,.36),H=o(6.5,9.8),K=v.smoothstep(g,.04,1),s=v.lerp(2.4,r,K),U=v.lerp(.45,R,K),n=v.lerp(2.5,j,K),N=v.lerp(F*.76,F,K),X=v.smoothstep(g,0,.48);ee.push({fam:b,role:0,x:D,z:e,scaleBase:w,rad:A,effR:A,aspect:o(.85,1.48),curScale:w,velScale:0,rainW:0,stormW:0,alpha:X,flatTarget:r,curFlat:s,densTarget:R,curDens:U,edgeTarget:j,curEdge:n,detTarget:F,curDet:N,spawnT:g*H,spawnDur:H,evapK:0,dissipating:!1,evapDur:o(9,12.5),age:b*24+o(0,22),maxAge:o(190,310),swayVar:o(.55,1.45),swayFreq:o(.78,1.24),swaySpd:o(.75,1.25),stormSeed:3.1+b*7.43+t()*4.2,sp:C,windVar:v.clamp(1.22-(A-66)/380,.78,1.22)*o(.92,1.08),wOffX:0,wOffZ:0,upY:0,swayPh:t()*6.283,ph:t()*6.283,per:o(115,240),dirA:d,yOff:o(-8,12),baseY:ie.uClY.value,seed:b*2.37+t()*1.4,mirror:t()<.5?1:-1,mPh:t()*6.283,mAmp:o(-.18,.18),wxDelay:o(0,.55)})}const c=[...Array(8).keys()].sort((b,D)=>ee[D].scaleBase-ee[b].scaleBase).slice(0,4);for(let b=0;b<4;b++){const D=c[b],e=ee[D],i=e.dirA+(b%2?1:-1)*o(.68,1.58),u=v.clamp(e.scaleBase*o(.66,.8),.26,.38),z=u*Se,w=(e.rad+z)*o(1.05,1.38),A=o(.78,1.62),C=o(1.55,2.02),d=o(1.22,1.78),r=o(.88,1.42),R=b<2?o(.6,.94):o(.1,.38),j=o(6,9.2),F=v.smoothstep(R,.04,1),g=v.lerp(2.4,A,F),H=v.lerp(.45,C,F),K=v.lerp(2.5,d,F),s=v.lerp(r*.76,r,F),U=v.smoothstep(R,0,.48);ee.push({fam:D,role:1,x:e.x+Math.cos(i)*w,z:e.z+Math.sin(i)*w,offX:Math.cos(i)*w,offZ:Math.sin(i)*w,curOffX:Math.cos(i)*w,curOffZ:Math.sin(i)*w,scaleBase:u,rad:z,effR:z,aspect:o(.84,1.36),curScale:u,velScale:0,rainW:0,stormW:0,alpha:U,flatTarget:A,curFlat:g,densTarget:C,curDens:H,edgeTarget:d,curEdge:K,detTarget:r,curDet:s,spawnT:R*j,spawnDur:j,evapK:0,dissipating:!1,detached:!1,evapDur:o(8,11.2),age:b*31+o(0,28),maxAge:o(175,280),swayVar:o(.6,1.48),swayFreq:o(.8,1.26),swaySpd:o(.78,1.28),stormSeed:61.3+b*9.17+t()*5,sp:e.sp,windVar:o(.92,1.24),wOffX:0,wOffZ:0,upY:0,swayPh:t()*6.283,ph:t()*6.283,per:o(95,210),dirA:e.dirA+o(-.38,.38),yOff:e.yOff+o(4,16),baseY:ie.uClY.value,seed:11.4+b*2.91+t(),mirror:-e.mirror,mPh:e.mPh,mAmp:e.mAmp,wxDelay:e.wxDelay+.2})}}const Dt=+(new URLSearchParams(location.search).get("cdbg")||0),Ge=window.__cloud={windSpeed:.24,windDir:null,turbulence:.32,sway:.24,scale:null,density:1.75,edgeSoftness:1.55,detailFolds:1.15,sunAzimuth:null,sunElevation:null,sunIntensity:1,moonAzimuth:null,moonElevation:null,moonIntensity:1,nightExposure:.4,haze:.65,pointerMode:"carve",pointerSize:4.5,trailLife:.44,cirrusOpacity:.92,cirrusDensity:1,cirrusLength:1,cirrusSpeed:1,cirrusCycle:1,cirrusCurl:.85,cirrusHalo:.9,_liveLight:{body:"sun",azDeg:0,elDeg:45,intensity:1,nightExposure:.4},respawnAll(){for(const t of ee)t.spawnT=0,t.alpha=0,t.evapK=0,t.dissipating=!1,t.detached=!1,t.age=0,t.maxAge=185+Math.random()*120,t.scaleBase=t.role===0?.31+Math.random()*.21:.26+Math.random()*.11,t.rad=t.scaleBase*Se,t.curFlat=2.4,t.flatTarget=.76+Math.random()*.9,t.curDens=.45,t.densTarget=1.55+Math.random()*.5,t.curEdge=2.5,t.edgeTarget=1.22+Math.random()*.56,t.detTarget=.88+Math.random()*.54,t.curDet=t.detTarget*.76,t.swayVar=.55+Math.random()*.9},get cirrus(){return this.cirrusOpacity},set cirrus(t){this.cirrusOpacity=+t},get edge(){return this.edgeSoftness},set edge(t){this.edgeSoftness=+t},get folds(){return this.detailFolds},set folds(t){this.detailFolds=+t},get sunAz(){return this.sunAzimuth},set sunAz(t){this.sunAzimuth=t==null?null:+t},get sunEl(){return this.sunElevation},set sunEl(t){this.sunElevation=t==null?null:+t},get moonAz(){return this.moonAzimuth},set moonAz(t){this.moonAzimuth=t==null?null:+t},get moonEl(){return this.moonElevation},set moonEl(t){this.moonElevation=t==null?null:+t},get nightExp(){return this.nightExposure},set nightExp(t){this.nightExposure=v.clamp(+t,.3,.5)},get pr(){return this.pointerSize},set pr(t){this.pointerSize=+t},get trail(){return this.trailLife},set trail(t){this.trailLife=+t}},Ct={tDepth:{value:null},uOvlRes:{value:new we(innerWidth,innerHeight)},uIsOrtho:{value:1}},se={uCloudCol:{value:new Y(1,1,1)},uShadeCol:{value:new Y(.46,.56,.74)},uOpacity:{value:.98},uStormK:{value:0},uOvercastK:{value:0},uSunTrue:{value:new I(0,1,0)},uMoonTrue:{value:new I(0,1,0)},uTodPhase:{value:new At(0,0,0,0)},uClMeta:{value:ee.map(t=>new At(t.baseY,t.seed,Math.cos(t.dirA),Math.sin(t.dirA)))},uClState:{value:ee.map(t=>new At(0,0,t.alpha,t.mirror*t.aspect))},uClAnim:{value:ee.map(t=>new At(0,0,0,t.swayPh||0))},uClExtra:{value:ee.map(t=>new At(t.curFlat,t.swayVar,t.swayFreq,t.stormSeed))},uClWOff:{value:new I},uClWindV:{value:new I(.91,.41,.24)},uClShapeP:{value:new At(1.75,1.5,1.4,.48)},uClDynP:{value:new At(.68,4.5,1,.24)},uClLightP:{value:new At(1,.65,.4,0)},uClLCol:{value:new I(1.6,1.5,1.35)},uClAmbT:{value:new I(.42,.58,.88)},uClAmbB:{value:new I(.46,.5,.56)},uClHazeCol:{value:new I(.62,.74,.92)},uFlashCol:{value:new I(.82,.94,1.52)},uFlashCoreCol:{value:new I(1.15,1.24,1.65)},uFlashEnd:{value:new I(0,392,0)},uFlashP:{value:new At(.11,1,360,0)},uFlash2:{value:0},uFlash2Pos:{value:new I(0,440,0)},uFlash2Col:{value:new I(.72,.86,1.45)},uFlash2P:{value:new At(.06,.8,480,0)},uBoltCol:{value:new I(1.05,1.15,1.62)},uBoltAge:{value:0},uClTrail:{value:Array.from({length:8},()=>new At(0,418,0,0))}},_a={on:!1,down:!1,w:0,clickPulse:0,clickP:new I(0,ie.uClY.value+32,0),p:new I(0,ie.uClY.value+32,0),last:new I(1e9,0,1e9),si:0,stamps:Array.from({length:8},()=>({p:new I,w:0}))},ya=new X0;ya.visible=!0;const tt={uVeilK:{value:1},uVeilAdv:{value:new we},uVeilDiurnal:{value:.98},uCirP1:{value:new At(.92,1,1,1)},uCirP2:{value:new At(1,.85,.9,0)}},Mt=new X0;Mt.visible=!0;const{AIR_JETS:De,AIR_HELIS:Pa,AVIATION_MESHES:yt,airJetMesh:Ot,airJetLights:ca,jetBeamMesh:ut,contrailMesh:p,heliMesh:va,heliRotorMesh:Je,heliRotorDiscMesh:wa,heliTailRotorMesh:Ee,heliBeamMesh:Ha,airHaloMesh:ma,jetGeo:fa,jetLightGeo:V,stepAviation:ct}=Do(y,{cloudU:se,CLOUD_OVL_U:Ct}),Zt=[];for(const t of pe.w){if((t.w||0)<7||!t.p||t.p.length<2)continue;const o=new k(Fe(t.p));o.L>=75&&Zt.push({pl:o,w:t.w})}const ze=(()=>{const t=[],o=(T,S,_=0)=>{T.deleteAttribute("uv");const M=T.index?T.toNonIndexed():T;gt(M,()=>S),Pt(M,"aLight",1,[0]),Pt(M,"aPaint",1,[_]),t.push(M)};return o(new Na(4.2,.42,1.38).translate(0,.22,0),[.46,.31,.18]),o(new g0(.76,1.15,4).rotateZ(-Math.PI/2).rotateX(Math.PI/4).translate(2.55,.24,0),[.42,.28,.16]),o(new Na(3.8,.12,1.48).translate(0,.45,0),[.22,.46,.56],1),o(new Na(1.4,.08,1.25).translate(.1,.44,0),[.68,.56,.36]),o(new k0(.16,.52,2,6).translate(-.75,.96,.15),[.88,.84,.76],1),o(new g0(.28,.15,7).translate(-.75,1.44,.15),[.76,.64,.38]),o(new Na(.06,2.2,.06).rotateZ(.32).translate(-.55,.98,.42),[.52,.4,.22]),d0(t)})(),ta=["#1d6b87","#b5462a","#2e7d52","#c88d28","#3c5a78","#8d4b32"],bt=[];if(Zt.length){const t=Zt.reduce((o,T)=>o+T.pl.L,0);for(let o=0;o<16;o++){let T=(o+.5)/16*t,S=Zt[0];for(const _ of Zt)if(T-=_.pl.L,T<=0){S=_;break}bt.push({rp:S,s:h()*S.pl.L,d:h()<.5?1:-1,v:ua(1.35,2.65),lat:ua(-.22,.22)*Math.max(2,S.w-3.5),ph:h()*6.28,col:new Y(ea(ta,ta.map(()=>1))),wx:0,wz:0,vis:!1})}}const at=new La(ze,Bt,Math.max(1,bt.length)),Ba=new $t(new Float32Array(Math.max(1,bt.length)),1);at.geometry.setAttribute("aBrake",Ba),at.frustumCulled=!1,at.castShadow=!0,at.userData.dyn=!0,at.receiveShadow=!0,at.layers.set(1),at.count=0,Te.add(at);const o0=new fe({transparent:!0,depthWrite:!1,side:Ka,uniforms:{uTime:ie.uTime,uSunCol:ie.uSunCol,uAmbCol:ie.uAmbCol,uNight:ie.uNight,uMapXf:ie.uMapXf},vertexShader:"varying vec2 vUv; varying vec3 vWPos; void main(){ vUv = uv; vec4 wp = modelMatrix * instanceMatrix * vec4(position, 1.0); vWPos = wp.xyz; gl_Position = projectionMatrix * viewMatrix * wp; }",fragmentShader:`uniform float uTime, uNight; uniform vec3 uSunCol, uAmbCol; uniform vec4 uMapXf; varying vec2 vUv; varying vec3 vWPos;
    void main(){
      vec2 dEdge = min(vWPos.xz - uMapXf.xy, (uMapXf.xy + uMapXf.zw) - vWPos.xz);
      float inS = smoothstep(0.0, 5.0, min(dEdge.x, dEdge.y));
      if (inS < 0.01) discard;
      /* Kelvin V-wake: u=1 di buritan perahu -> u=0 melebar & meluruh mengikuti arus sungai */
      float u = 1.0 - vUv.x, y = abs(vUv.y - 0.5) * 2.0;
      float armPos = 0.14 + 0.72 * u;
      float vArm = 1.0 - smoothstep(0.03, 0.16 + 0.08 * u, abs(y - armPos));
      float ripple = 0.55 + 0.45 * sin(u * 26.0 - uTime * 8.5) * cos(y * 12.0);
      float trail = (1.0 - smoothstep(0.0, 0.25 + 0.35 * u, y)) * 0.32;
      float fade = smoothstep(0.0, 0.10, u) * pow(max(1.0 - u, 0.0), 1.35);
      float a = clamp((vArm * ripple + trail) * fade * inS * mix(0.68, 0.42, uNight), 0.0, 0.72);
      if (a < 0.01) discard;
      vec3 c = mix(vec3(0.84, 0.90, 0.92) * (0.45 + 0.55 * length(uSunCol * 0.5 + uAmbCol)), vec3(0.48, 0.58, 0.68), uNight);
      gl_FragColor = vec4(c, a);
    }`}),Rt=new La(_t,o0,Math.max(1,bt.length));Rt.frustumCulled=!1,Rt.layers.set(1),Rt.renderOrder=2,Rt.count=0,Te.add(Rt);const Kt=new Pe,Da=new a0,qa=new a0,Xa=new a0,Ra=new I,kt=new I,ha=[0,0,0,0];function Ya(t,o){const T=ie.uCel.value>.35;ct(t,o);let S=0;if(!T&&bt.length)for(let _=0;_<bt.length;_++){const M=bt[_];M.s+=M.v*M.d*t,M.s>M.rp.pl.L-8?(M.s=M.rp.pl.L-8,M.d=-1):M.s<8&&(M.s=8,M.d=1),M.rp.pl.atInto(M.s,ha);const L=ha[0],l=ha[1],f=ha[2],c=ha[3],b=f*M.d,D=c*M.d,e=L+c*M.lat,i=l-f*M.lat;if(M.wx=e,M.wz=i,!jt(e,i,55)){M.vis=!1;continue}M.vis=!0;const u=Math.atan2(-D,b),z=Math.sin(o*2.4+M.ph)*.045;Da.setFromAxisAngle(St,u),qa.setFromAxisAngle(nt,Math.sin(o*1.9+M.ph)*.06);const w=y.terrain&&y.terrain.mode!=="flat"?y.terrain.constants.RIVER_BOAT_Y:.175,A=y.terrain&&y.terrain.mode!=="flat"?y.terrain.constants.RIVER_WAKE_Y:.215;Kt.compose(Ra.set(e,w+z,i),Xa.copy(Da).multiply(qa),kt.setScalar(1)),at.setMatrixAt(S,Kt),at.setColorAt(S,M.col),Kt.compose(Ra.set(e-b*10.2,A,i-D*10.2),Da,kt.set(16.5,1,5.2)),Rt.setMatrixAt(S++,Kt)}at.visible=Rt.visible=S>0,at.count=Rt.count=S,S>0&&(at.instanceMatrix.needsUpdate=!0,at.instanceColor&&(at.instanceColor.needsUpdate=!0),Rt.instanceMatrix.needsUpdate=!0)}const qe=be?4800:9600,Vt=new x0;Vt.copy(new Za(.18,1));const Ae=new Float32Array(qe*3);for(let t=0;t<Ae.length;t++)Ae[t]=h();Vt.setAttribute("aSeed",new $t(Ae,3)),Vt.instanceCount=qe;const vt=new fe({transparent:!0,depthWrite:!1,depthTest:!1,uniforms:{...ie,...Ct,uLen:{value:12},uPx:{value:1},uStormK:se.uStormK},vertexShader:`${he} attribute vec3 aSeed; uniform vec3 uRainC; uniform vec3 uRainBox; uniform float uLen; uniform float uPx; uniform float uStormK; varying float vA; varying vec3 vRW; varying vec2 vRUv; varying float vSt;
    void main(){
      /* Bedakan kerapatan Hujan biasa (~58% tetes) vs Badai deras (100% seluruh 9,600 tetes aktif!) */
      bool isLocal = aSeed.x >= 0.55;
      float isStorm = clamp(uStormK, 0.0, 1.0);
      vec3 c; float intensity = 0.0; vec2 w = vec2(0.0); float fall = 40.0;
      if (!isLocal) {
        /* 55% TIRAI HUJAN REGIONAL: jatuh langsung dari perut 8 sel awan mendung uRainCell[0..7] -> jelas terlihat di overview! */
        int ci = int(min(7.0, floor((aSeed.x / 0.55) * 8.0)));
        vec4 rc = uRainCell[ci];
        if (rc.w < 0.04) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); vA = 0.0; return; }
        isStorm = clamp(max(uStormK, smoothstep(1.06, 1.32, rc.w)), 0.0, 1.0);
        if (isStorm < 0.25 && hash11(aSeed.z * 73.1 + aSeed.y * 19.3) > 0.62) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); vA = 0.0; return; }
        w = windAt(rc.xy, uTime) * mix(1.35, 4.35, isStorm);
        fall = mix(38.0, 74.0, isStorm);
        float topH = uClY - mix(34.0, 42.0, isStorm);
        float T = uTime * fall + aSeed.z * 213.0;
        float cyc = floor((aSeed.y * topH + T) / topH);
        float ang = hash11(cyc * 1.37 + aSeed.x * 91.7) * 6.2831853;
        float edgeJ = 0.80 + 0.24 * hash11(cyc * 2.13 + aSeed.z * 57.3);
        float rad = sqrt(fract(aSeed.z * 7.13 + hash11(cyc + aSeed.y * 19.0))) * rc.z * 0.72 * edgeJ;
        c.y = topH - mod(aSeed.y * topH + T, topH);
        float dropT = (topH - c.y) / fall;
        c.xz = rc.xy + vec2(cos(ang), sin(ang)) * rad + w * dropT * 0.62;
        vec2 rSuv = mapUV(c);
        float rSlab = smoothstep(0.0, 0.09, rSuv.x) * (1.0 - smoothstep(0.91, 1.0, rSuv.x)) * smoothstep(0.0, 0.09, rSuv.y) * (1.0 - smoothstep(0.91, 1.0, rSuv.y));
        float topFade = (1.0 - smoothstep(topH - 64.0, topH, c.y));
        float radFade = 1.0 - smoothstep(rc.z * 0.40, rc.z * 0.82, length(c.xz - rc.xy - w * dropT * 0.36));
        /* Di overview, tirai hujan volumetrik 3D yang memimpin + jarum hujan halus tetap terbaca jelas di bawah awan! */
        intensity = clamp(rc.w, 0.0, 1.4) * rSlab * topFade * radFade * mix(1.0, 0.54, smoothstep(0.65, 1.85, uPx));
      } else {
        /* 45% HUJAN DEKAT KAMERA: terkonsentrasi di kotak sekitar kamera saat zoom in, KETAT digerbang rainAt(c.xz) -> nol hujan di daerah kering! */
        if (isStorm < 0.25 && hash11(aSeed.z * 59.7 + aSeed.x * 31.1) > 0.62) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); vA = 0.0; return; }
        vec2 boxXZ = min(uRainBox.xz * 0.62, vec2(440.0));
        float boxY = min(uClY - 46.0, max(120.0, uRainBox.y * 0.85));
        w = windAt(uRainC.xz, uTime) * mix(1.35, 4.35, isStorm);
        fall = mix(38.0, 74.0, isStorm);
        float T = uTime * fall + aSeed.z * 173.0;
        float cyc = floor((aSeed.y * boxY + T) / boxY);
        vec2 normXZ = vec2(fract((aSeed.x - 0.55) / 0.45 + hash11(cyc + aSeed.z * 29.0)), fract(aSeed.z + hash11(cyc * 1.7 + aSeed.y * 41.0)));
        c.y = boxY - mod(aSeed.y * boxY + T, boxY);
        vec2 rawXZ = normXZ * boxXZ - w * ((boxY - c.y) / fall) * 0.85;
        c.xz = uRainC.xz + mod(rawXZ - uRainC.xz + boxXZ * 0.5, boxXZ) - boxXZ * 0.5;
        vec2 rSuv = mapUV(c);
        float rSlab = smoothstep(0.0, 0.09, rSuv.x) * (1.0 - smoothstep(0.91, 1.0, rSuv.x)) * smoothstep(0.0, 0.09, rSuv.y) * (1.0 - smoothstep(0.91, 1.0, rSuv.y));
        float locR = rainAt(c.xz);
        isStorm = clamp(max(uStormK, smoothstep(1.06, 1.32, locR)), 0.0, 1.0);
        float boxCov = boxXZ.x / max(uRainBox.x * 0.62, 1.0);
        intensity = clamp(locR, 0.0, 1.4) * rSlab * (1.0 - smoothstep(boxY - 34.0, boxY, c.y)) * smoothstep(0.55, 0.95, boxCov);
      }
      if (intensity <= 0.04) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); vA = 0.0; return; }
      vec3 dir = normalize(vec3(-w.x, fall, -w.y)); vec3 side = normalize(cross(dir, uCamBack) + vec3(1e-5, 0.0, 0.0));
      /* Jarum hujan tipis halus (bukan batang tebal generik!), lebih panjang & miring tajam saat Badai */
      float thick = mix(5.0, 9.0, isStorm) * uPx * mix(1.0, 1.30, uCel);
      float len = uLen * mix(1.15, 2.25, isStorm) * mix(0.90, 1.30, uCel);
      vec3 p = c + side * position.x * thick + dir * position.y * len;
      vRW = p; vRUv = uv; vSt = isStorm;
      vA = intensity * mix(0.28, 0.50, isStorm) * (0.65 + 0.55 * aSeed.z);
      gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0); }`,fragmentShader:`${he} uniform sampler2D tDepth; uniform vec2 uOvlRes; uniform float uIsOrtho; uniform vec3 uFlashCol; varying float vA; varying vec3 vRW; varying vec2 vRUv; varying float vSt;
    void main(){
      if (vA < 0.01) discard;
      /* 3D world-space slab envelope (BUKAN screen-space scSky discard! Hujan di atas tepi Pasar Baru tetap nyambung utuh ke perut awan tanpa kepotong diagonal!) */
      vec2 fSuv = mapUV(vRW);
      float fSlab = smoothstep(-0.005, 0.055, fSuv.x) * (1.0 - smoothstep(0.945, 1.005, fSuv.x)) * smoothstep(-0.005, 0.055, fSuv.y) * (1.0 - smoothstep(0.945, 1.005, fSuv.y));
      if (fSlab < 0.01) discard;
      float scZ = texture2D(tDepth, gl_FragCoord.xy / max(uOvlRes, vec2(1.0))).r;
      bool scSky = uRevZ > 0.5 ? (scZ <= 0.00004) : (scZ >= 0.9992);
      /* Soft-depth contact + ground fade: gedung tetap mengoklusi hujan di belakangnya, sementara hujan tinggi di atas tepi slab tidak pernah dipotong! */
      float dGap = uRevZ > 0.5 ? (gl_FragCoord.z - scZ) : (scZ - gl_FragCoord.z);
      float depthSoft = scSky ? 1.0 : smoothstep(0.0, uIsOrtho > 0.5 ? 0.0038 : 0.00025, dGap);
      float gndSoft = smoothstep(0.0, 7.5, vRW.y);
      if (depthSoft * gndSoft < 0.01) discard;
      float needle = smoothstep(0.0, 0.24, vRUv.y) * (1.0 - smoothstep(0.16, 1.0, vRUv.y)) * (1.0 - smoothstep(0.08, 0.5, abs(vRUv.x - 0.5)));
      if (needle < 0.02) discard;
      float lampCatch = uNight > 0.02 ? texture2D(uLampTex, clamp(fSuv, 0.0, 1.0)).r * exp(-max(vRW.y, 0.0) / 48.0) * uNight : 0.0;
      vec3 baseC = mix(vec3(0.76, 0.84, 0.94), vec3(0.90, 0.98, 1.18), uCel);
      vec3 sunRim = uSunCol * (0.36 * (1.0 - uNight));
      vec3 lampGlow = vec3(1.0, 0.78, 0.44) * lampCatch * 1.9;
      vec3 flashGlow = uFlashCol * uFlash * 2.4;
      vec3 c = baseC * mix(0.92, 0.24, uNight) + sunRim + lampGlow + flashGlow;
      float alpha = min(vA * fSlab * needle * depthSoft * gndSoft * mix(1.0, 0.74, uNight) * (1.0 + lampCatch * 1.1 + uFlash * 1.4), mix(0.48, 0.72, vSt));
      gl_FragColor = vec4(c, alpha); }`});vt.uniforms.uFlashCol=se.uFlashCol;const Sa=new na(Vt,vt);Sa.frustumCulled=!1,Sa.layers.set(5),Sa.renderOrder=6,Sa.visible=!1,Te.add(Sa);const B=96,te=new x0;te.copy(new Za(1,1).translate(0,.5,0));const Et=new Float32Array(B*3),Z=new Float32Array(B*3),pa=new Float32Array(B*4),Ca=new $t(Et,3).setUsage(m0),ka=new $t(Z,3).setUsage(m0),da=new $t(pa,4).setUsage(m0);te.setAttribute("aB0",Ca),te.setAttribute("aB1",ka),te.setAttribute("aBW",da),te.instanceCount=B;const aa=new fe({transparent:!0,depthWrite:!1,depthTest:!1,blending:w0,side:Ka,uniforms:{...ie,...Ct,uBoltOp:{value:0},uBoltCol:se.uBoltCol,uFlashCol:se.uFlashCol,uBoltAge:se.uBoltAge,uTodPhase:se.uTodPhase},vertexShader:`${he} attribute vec3 aB0; attribute vec3 aB1; attribute vec4 aBW; uniform float uBoltOp; varying vec2 vUv; varying float vBr; varying float vOp; varying float vTop; varying float vSd;
    void main(){
      if (uBoltOp < 0.01 || aBW.x <= 0.01) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); vOp = 0.0; return; }
      vec3 seg = aB1 - aB0; float len = max(length(seg), 0.01);
      vec3 dir = seg / len;
      vec3 mid = (aB0 + aB1) * 0.5;
      vec3 toEye = isOrthographic ? uCamBack : normalize(cameraPosition - mid);
      vec3 side = normalize(cross(dir, toEye) + vec3(1e-5, 0.0, 0.0));
      /* Lebar adaptif + flare lembut di titik keluar perut awan (vTop -> 0) */
      float w = aBW.x * mix(1.48, 0.62, smoothstep(0.5, 2.2, uZoom));
      float topF = clamp(aBW.z + position.y * 0.035, 0.0, 1.0);
      float emergeFlare = 1.0 + (1.0 - smoothstep(0.0, 0.14, topF)) * (1.0 - step(0.25, aBW.y)) * 0.55;
      vec3 p = mix(aB0, aB1, position.y) + side * (position.x * w * emergeFlare);
      vUv = uv; vBr = aBW.y; vOp = uBoltOp; vTop = topF; vSd = aBW.w;
      gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0); }`,fragmentShader:`${he} uniform sampler2D tDepth; uniform vec2 uOvlRes; uniform float uIsOrtho; uniform vec3 uBoltCol, uFlashCol; uniform float uBoltAge; uniform vec4 uTodPhase; varying vec2 vUv; varying float vBr; varying float vOp; varying float vTop; varying float vSd;
    void main(){
      if (vOp < 0.01) discard;
      float scZ = texture2D(tDepth, gl_FragCoord.xy / max(uOvlRes, vec2(1.0))).r;
      bool scSky = uRevZ > 0.5 ? (scZ <= 0.00004) : (scZ >= 0.9992);
      float dGap = uRevZ > 0.5 ? (gl_FragCoord.z - scZ) : (scZ - gl_FragCoord.z);
      float depthSoft = scSky ? 1.0 : smoothstep(-0.0002, uIsOrtho > 0.5 ? 0.0022 : 0.00018, dGap);
      if (depthSoft < 0.01) discard;
      /* Return-stroke penuh dari dalam perut awan hingga atap kota (stepped leader fisik <2ms sudah tersambung!) + gelombang arus balik naik + ranting halus padam lebih cepat */
      float surgeWave = 1.0 + 0.55 * exp(-pow((vTop - (1.0 - min(uBoltAge * 14.0, 1.0))) * 4.5, 2.0)) * (1.0 - smoothstep(0.18, 0.45, uBoltAge));
      float branchFade = mix(1.0, max(0.0, 1.0 - uBoltAge * 0.72), vBr);
      float coolK = smoothstep(0.45, 0.96, uBoltAge);
      /* Micro-kink listrik frekuensi tinggi di sepanjang inti plasma */
      float zig = (fbm(vec2(vUv.y * 12.0 + vSd * 23.0, uTime * 38.0)) - 0.5) * 0.13;
      float dx = abs(vUv.x - 0.5 + zig);
      float core   = exp(-pow(dx * 13.0, 2.0));
      float inner  = exp(-pow(dx * 4.8, 2.0));
      float corona = exp(-pow(dx * 1.9, 2.0));
      float endSoft = smoothstep(0.0, 0.035, vUv.y) * (1.0 - smoothstep(0.965, 1.0, vUv.y));
      /* Inti putih-panas HDR + selubung spektral (Pagi cyan berkabut / Siang putih tajam / Sore violet-lilac / Malam kobalt elektrik!) */
      vec3 hotCore = mix(vec3(11.5, 12.2, 14.5) * (0.45 + 0.55 * uBoltCol), vec3(2.8, 1.9, 5.2), coolK * 0.65);
      vec3 sheathC = mix(uBoltCol * 4.2, vec3(1.05, 0.72, 2.35), coolK * 0.72);
      vec3 auraC   = mix(uFlashCol * 1.75, vec3(0.62, 0.45, 1.55), coolK * 0.65);
      float dayPunch = mix(1.58, 1.22, uNight);
      float emergeGlow = (1.0 - smoothstep(0.0, 0.14, vTop)) * (1.0 - vBr) * 0.75;
      float groundFlash = smoothstep(0.86, 1.0, vTop) * (1.0 - vBr) * 0.65;
      vec3 col = (hotCore * core + sheathC * inner + auraC * corona * (0.78 + emergeGlow + groundFlash)) * dayPunch * surgeWave;
      float a = clamp((core * 1.25 + inner * 0.68 + corona * (0.50 + emergeGlow * 0.35 + groundFlash * 0.30)) * vOp * branchFade * mix(1.0, 0.68, vBr) * endSoft * depthSoft, 0.0, 1.0);
      gl_FragColor = vec4(col * a, a); }`}),pt=new na(te,aa);pt.frustumCulled=!1,pt.layers.set(5),pt.renderOrder=8,pt.visible=!1,Te.add(pt);const ce=new Za(1,1).translate(0,.5,0),Ga=new fe({transparent:!0,depthWrite:!1,depthTest:!1,blending:w0,side:Ka,uniforms:{...ie,...Ct,uFlashCol:se.uFlashCol,uFlashEnd:se.uFlashEnd,uFlashP:se.uFlashP,uTodPhase:se.uTodPhase},vertexShader:`${he} uniform vec3 uFlashEnd; uniform vec4 uFlashP; varying vec2 vUv; varying vec3 vWPos;
    void main(){
      if (uFlash < 0.02) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
      vec3 rt = normalize(vec3(viewMatrix[0][0], 0.0, viewMatrix[2][0]) + vec3(1e-5, 0.0, 0.0));
      float topY = max(uFlashEnd.y + 18.0, uClY - 40.0);
      float w = clamp(uFlashP.z, 200.0, 740.0) * (1.15 - position.y * 0.28) + uFlash * 165.0;
      vec3 baseP = vec3(uFlashEnd.x, 0.0, uFlashEnd.z);
      vec3 p = baseP + rt * (position.x * w) + vec3(0.0, position.y * topY, 0.0);
      vUv = uv; vWPos = p; gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0); }`,fragmentShader:`${he} uniform sampler2D tDepth; uniform vec2 uOvlRes; uniform float uIsOrtho; uniform vec3 uFlashCol; uniform vec4 uTodPhase; varying vec2 vUv; varying vec3 vWPos;
    void main(){
      if (uFlash < 0.02) discard;
      vec2 fSuv = mapUV(vWPos);
      float fSlab = smoothstep(-0.04, 0.06, fSuv.x) * (1.0 - smoothstep(0.94, 1.04, fSuv.x)) * smoothstep(-0.04, 0.06, fSuv.y) * (1.0 - smoothstep(0.94, 1.04, fSuv.y));
      if (fSlab < 0.01) discard;
      float scZ = texture2D(tDepth, gl_FragCoord.xy / max(uOvlRes, vec2(1.0))).r;
      bool scSky = uRevZ > 0.5 ? (scZ <= 0.00004) : (scZ >= 0.9992);
      float dGap = uRevZ > 0.5 ? (gl_FragCoord.z - scZ) : (scZ - gl_FragCoord.z);
      float depthSoft = scSky ? 1.0 : smoothstep(-0.001, uIsOrtho > 0.5 ? 0.0045 : 0.0003, dGap);
      if (depthSoft < 0.005) discard;
      /* Kerucut scatter: hotspot fokus tepat di bawah lubang keluar awan (vUv.y ~ 0.86) + tirai cahaya menyebar ke hujan di bawah */
      float xCore = exp(-pow((vUv.x - 0.5) * mix(2.6, 4.4, vUv.y), 2.0));
      float xWide = exp(-pow((vUv.x - 0.5) * 1.9, 2.0));
      float cloudExit = exp(-pow((vUv.y - 0.90) * 4.2, 2.0)) * 0.72;
      float yShaft = smoothstep(0.0, 0.24, vUv.y) * (1.0 - smoothstep(0.55, 1.0, vUv.y));
      float rays = 0.70 + 0.30 * fbm(vec2(vUv.x * 13.0, vUv.y * 2.4 - uTime * 3.2));
      float mornFog = uTodPhase.x * (1.0 - uNight);
      float todScale = mix(mix(0.30, 0.42, mornFog), 0.56, uNight);
      float k = (xCore * yShaft * 0.85 + xWide * cloudExit) * rays * uFlash * todScale * depthSoft * fSlab;
      gl_FragColor = vec4(uFlashCol * 0.92 * k, k); }`}),qt=new na(ce,Ga);qt.frustumCulled=!1,qt.layers.set(5),qt.renderOrder=7,qt.visible=!1,Te.add(qt);const Ma={visible:!1},me=Ua(700,1500,2600),W=new x0;W.copy(new Za(1,1).rotateX(-Math.PI/2));{const t=new Float32Array(me*3);for(let o=0;o<t.length;o++)t[o]=h();W.setAttribute("aSeed",new $t(t,3)),W.instanceCount=me}const O=new fe({transparent:!0,depthWrite:!1,uniforms:{...ie},vertexShader:`${he} attribute vec3 aSeed; uniform vec3 uRainC; uniform vec3 uRainBox; varying vec2 vUv; varying float vT; varying float vLocR;
    void main(){ float tS = mix(uTime, uCelT, uCel); float per = 0.55 + aSeed.z * 0.35, ph = tS / per + aSeed.x * 7.0, cyc = floor(ph); vT = fract(ph);
      vec2 tile = min(uRainBox.xz, vec2(220.0)); vec2 base = (vec2(hash11(cyc + aSeed.y * 13.0), hash11(cyc * 1.3 + aSeed.x * 29.0))) * tile;
      vec2 xz = uRainC.xz + mod(base - uRainC.xz + tile * 0.5, tile) - tile * 0.5; vUv = uv; float sz = (0.25 + vT * 0.9) * mix(1.0, 1.55, uCel);
      vLocR = rainAt(xz);
      gl_Position = vLocR > 0.02 ? projectionMatrix * viewMatrix * vec4(xz.x + position.x * sz, 0.615, xz.y + position.z * sz, 1.0) : vec4(2.0, 2.0, 2.0, 1.0); }`,fragmentShader:`uniform float uCel; varying vec2 vUv; varying float vT; varying float vLocR; void main(){ if (vLocR < 0.02) discard; float r = length(vUv - 0.5) * 2.0;
    float r1 = (1.0 - smoothstep(0.0, 0.12, abs(r - 0.8)));
    float r2 = (1.0 - smoothstep(0.0, 0.08, abs(r - 0.45))) * uCel * 0.85;
    float ring = max(r1, r2) * (1.0 - vT);
    if (ring < 0.01) discard;
    vec3 col = mix(vec3(0.82, 0.87, 0.94), vec3(0.92, 1.02, 1.15), uCel);
    gl_FragColor = vec4(col, ring * min(vLocR, 1.2) * mix(0.55, 0.88, uCel)); }`}),x=new na(W,O);x.frustumCulled=!1,x.layers.set(1),x.visible=!1,Te.add(x);const a=[];for(const[t,o,T,S,_,M=1]of xe){const L=Math.round(S*2.2),l=new x0;l.copy(new Y0(Math.max(.075,T*.0055),0));const f=new Float32Array(L*2);for(let D=0;D<L;D++)f[D*2]=h(),f[D*2+1]=h();l.setAttribute("aJ",new $t(f,2)),l.instanceCount=L;const c=new fe({transparent:!0,depthWrite:!1,uniforms:{...ie,uC:{value:new I(t,_,o)},uRing:{value:T},uHBoost:{value:M}},vertexShader:`${he} attribute vec2 aJ; uniform vec3 uC; uniform float uRing; uniform float uHBoost; varying float vA;
      void main(){ float outer = step(aJ.x, 0.7); float ring = mix(uRing * 0.38, uRing, outer); float n = mix(8.0, 24.0, outer); float jet = floor(aJ.x * 1000.0); float an = (mod(jet, n) / n) * 6.2831;
        float k = clamp(uRing / 18.0, 0.25, 1.0); float T = 2.4 * sqrt(k) * sqrt(max(uHBoost, 0.5)); float t = fract(uTime / T + aJ.y) * T; vec2 dir = vec2(cos(an), sin(an));
        float up = mix(16.0, 11.0, outer) * k * uHBoost; float out_ = mix(1.2, -2.2, outer) * k;
        vec3 p = uC + vec3(dir.x*ring, 0.0, dir.y*ring) + vec3(dir.x*out_*t, up*t - 4.9*t*t, dir.y*out_*t); p.xz += windAt(uC.xz, uTime) * 0.12 * t * t;
        vA = (1.0 - t/T) * step(0.0, p.y - uC.y) * 0.56; vec3 vel = vec3(dir.x*out_, up - 9.8*t, dir.y*out_); vec3 vd = normalize(vel + vec3(1e-4)); float st = clamp(length(vel) * 0.07, 1.0, 3.2);
        vec3 q = position * (1.0 + t*0.9); q += vd * dot(q, vd) * (st - 1.0); /* rentang searah lintasan: pancaran kontinu */ gl_Position = projectionMatrix * viewMatrix * vec4(p + q, 1.0); }`,fragmentShader:"uniform float uNight; varying float vA; void main(){ gl_FragColor = vec4(mix(vec3(0.94,0.97,1.0), vec3(1.45,1.35,1.15), uNight), vA); }"}),b=new na(l,c);b.frustumCulled=!1,b.layers.set(1),b.renderOrder=4,Te.add(b),a.push(b)}if(ve.length){const t=ve.length,o=new x0;o.copy(new Y0(.06,0));const T=new Float32Array(t*4);ve.forEach(([M,L,l,f],c)=>{T[c*4]=M,T[c*4+1]=L,T[c*4+2]=l,T[c*4+3]=f}),o.setAttribute("aJ4",new $t(T,4)),o.instanceCount=t;const S=new fe({transparent:!0,depthWrite:!1,uniforms:{...ie},vertexShader:`${he} attribute vec4 aJ4; varying float vA; varying float vL;
      void main(){ float st = aJ4.z, ph = aJ4.w, T = 2.4;
        float lift = 0.5 + 0.5 * sin(uTime * 1.1 + ph * 6.2831); /* gelombang koreografi sepanjang barisan */
        float up = st > 0.5 ? mix(6.0, 13.5, lift) : mix(3.2, 7.0, lift);
        vec3 base = vec3(aJ4.x, 0.42, aJ4.y);
        float tt = fract(uTime / T + ph) * T;
        vec3 p = base + vec3(0.0, up * tt - 4.9 * tt * tt, 0.0); vec3 vel = vec3(0.0, up - 9.8 * tt, 0.0);
        vec2 W = windAt(aJ4.xy, uTime); p.xz += W * 0.05 * tt * tt;
        vA = (1.0 - tt / T) * step(0.0, p.y - 0.42) * 0.42; vL = lift;
        vec3 vd = normalize(vel + vec3(1e-4, 0.0, 0.0)); float st2 = clamp(length(vel) * 0.07, 1.0, 3.0);
        vec3 q = position * (1.0 + tt * 0.8); q += vd * dot(q, vd) * (st2 - 1.0);
        gl_Position = projectionMatrix * viewMatrix * vec4(p + q, 1.0); }`,fragmentShader:"uniform float uNight; varying float vA; varying float vL; void main(){ gl_FragColor = vec4(mix(vec3(0.92,0.95,0.97), vec3(1.5,1.25,1.0), uNight) * (0.85 + 0.3 * vL), vA); }"}),_=new na(o,S);_.frustumCulled=!1,_.layers.set(1),Te.add(_),a.push(_)}Object.assign(y,{AIR_JETS:De,AIR_HELIS:Pa,AVIATION_MESHES:yt,BOATS:bt,BOLT_SEGS:B,CDBG:Dt,CLOUDS:ee,CLOUD_OVL_U:Ct,CLOUD_P:Ge,CL_PTR:_a,CN:ue,REAL_JETS:a,airHaloMesh:ma,airJetLights:ca,airJetMesh:Ot,boatMesh:at,boltA0:Ca,boltA1:ka,boltAW:da,boltB0:Et,boltB1:Z,boltBW:pa,boltMat:aa,boltMesh:pt,cloudMesh:ya,cloudU:se,cloudVeilMesh:Mt,cloudVeilU:tt,contrailMesh:p,flashBeam:qt,heliBeamMesh:Ha,heliMesh:va,heliRotorDiscMesh:wa,heliRotorMesh:Je,heliTailRotorMesh:Ee,jetBeamMesh:ut,jetGeo:fa,jetLightGeo:V,rain:Sa,rainMat:vt,splash:x,steamMesh:Ma,stepAirAndWater:Ya,wakeMesh:Rt})}const io=(y,he,ve)=>{const xe=Math.min(1,Math.max(0,(y-he)/(ve-he)));return xe*xe*(3-2*xe)},Ro=1.25;function ko({day:y=0,night:he=1,rain:ve=0,stormDark:xe=0,midday:be=0,sinE:k=-1}={},h={}){const pe=Math.max(0,1-Math.min(1,ve*1.15))*(1-Math.min(1,xe)*.85),et=Math.min(1,Math.max(0,y))*(1-Math.min(1,Math.max(0,he)))*pe,Ze=Math.min(1,Math.max(0,be)),J=(1-io(k,.04,.42))*io(k,-.06,.02);return h.glow=et*(.55+.45*Ze),h.warp=Math.min(Ro,et*(.6+.25*Ze+.55*J)),h}const Fo=`
    float _shH(vec2 p){ vec3 p3 = fract(vec3(p.xyx) * 0.1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
    float _shN(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
      return mix(mix(_shH(i), _shH(i + vec2(1.0, 0.0)), f.x), mix(_shH(i + vec2(0.0, 1.0)), _shH(i + vec2(1.0, 1.0)), f.x), f.y); }
    vec2 sunHeatOffset(vec2 uv, vec4 sh, float asp, float t){
      if (sh.w < 0.004 || sh.z < 1e-4) return vec2(0.0);
      vec2 d = (uv - sh.xy) * vec2(asp, 1.0) / sh.z;
      float r = length(d);
      if (r > 7.0) return vec2(0.0);
      float m = exp(-max(r - 0.92, 0.0) * 0.80) * (0.45 + 0.55 * smoothstep(0.30, 0.95, r));
      m *= 1.0 + 0.40 * smoothstep(-0.4, 2.6, d.y);
      /* anisotropic: thin horizontal mirage layers rising through the plume, not isotropic blobs */
      vec2 q = d * vec2(2.0, 5.8) + vec2(0.0, -t * 2.4);
      float n1 = _shN(q) + 0.5 * _shN(q * 2.13 + vec2(7.1, -t * 1.7));
      float n2 = _shN(q + vec2(13.7, 4.2)) + 0.5 * _shN(q * 2.07 + vec2(-3.3, -t * 1.9));
      vec2 o = (vec2(n1, n2) / 1.5 - 0.5) * 2.0 * vec2(1.0, 0.55);
      return o * m * sh.w * 0.15 * sh.z * vec2(1.0 / asp, 1.0);
    }
    vec3 sunHeatGlow(vec2 uv, vec4 sh, float asp, float g, float warm){
      if (g < 0.004 || sh.z < 1e-4) return vec3(0.0);
      float r = length((uv - sh.xy) * vec2(asp, 1.0) / sh.z);
      float a = (exp(-max(r - 1.0, 0.0) * 1.15) * 0.50 + exp(-r * 0.42) * 0.10) * smoothstep(0.80, 1.06, r);
      return mix(vec3(1.0, 0.80, 0.46), vec3(1.0, 0.54, 0.20), warm) * a * g;
    }
`,lo=`
        float _boil = vn3(p * 1.6 + vec3(0.0, -uTime * 0.9, uTime * 0.35)) * 0.6 + vn3(p * 3.7 - vec3(uTime * 0.8)) * 0.4;
        float _hotC = smoothstep(0.20, 1.0, ndv);
        float _heatLift = uHeatK * (1.9 * _hotC + 0.6 * _boil);
        vec3 _whiteHot = vec3(1.0, 0.985, 0.95);
`;function Wo({THREE:y,scene:he,SX0:ve,SX1:xe,SZ0:be,SZ1:k,U:h}){const pe=(ve+xe)*.5,et=(be+k)*.5,Ze=(xe-ve)*.58,J=(k-be)*.42,P=460,Ke=new y.Group;Ke.position.set(pe,20,et),Ke.frustumCulled=!1;const Ua=(m,ua)=>{const Te=Math.hypot(m.x,m.z),Ve=Te>1e-4?m.x/Te:0,Bt=Te>1e-4?m.z/Te:1,ee=.5*(m.y+Math.hypot(m.y,.15)),ue=68+m.y*170+ee*(P-170);return ua.set(Ve*Ze*1.14,ue,Bt*J*1.18)},ie=new y.Group;ie.frustumCulled=!1;const St=new y.ShaderMaterial({fog:!1,transparent:!0,depthWrite:!1,uniforms:{uTime:h.uTime,uHeatK:h.uSunHeatGlow,uVis:{value:1},uWarm:{value:0}},vertexShader:`
      varying vec3 vN, vV, vP;
      void main() {
        vP = position;
        vN = normalize(normalMatrix * normal);
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vV = normalize(-mv.xyz);
        gl_Position = projectionMatrix * mv;
      }`,fragmentShader:`
      uniform float uTime, uVis, uWarm, uHeatK;
      varying vec3 vN, vV, vP;
      float h3(vec3 p){ p = fract(p * 0.1031); p += dot(p, p.yzx + 33.33); return fract((p.x + p.y) * p.z); }
      float vn3(vec3 p){ vec3 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f);
        return mix(mix(mix(h3(i), h3(i+vec3(1,0,0)), f.x), mix(h3(i+vec3(0,1,0)), h3(i+vec3(1,1,0)), f.x), f.y),
                   mix(mix(h3(i+vec3(0,0,1)), h3(i+vec3(1,0,1)), f.x), mix(h3(i+vec3(0,1,1)), h3(i+vec3(1,1,1)), f.x), f.y), f.z); }
      void main() {
        if (uVis < 0.01) discard;
        float ndv = clamp(dot(normalize(vN), normalize(vV)), 0.0, 1.0);
        vec3 p = normalize(vP) * 5.0 + vec3(uTime * 0.22, -uTime * 0.14, uTime * 0.11);
        float gran = vn3(p) * 0.55 + vn3(p * 2.5 - uTime * 0.18) * 0.30 + vn3(p * 5.2) * 0.15;
        vec3 core = mix(vec3(1.0, 0.98, 0.86), vec3(1.0, 0.72, 0.28), uWarm);
        vec3 limb = mix(vec3(1.0, 0.68, 0.18), vec3(1.0, 0.28, 0.06), uWarm);
        /* Hot HDR core (>2.2) triggers tight selective bloom ONLY on the sun orb itself! */
        ${lo}
        vec3 col = mix(limb, mix(core, _whiteHot, uHeatK * 0.75 * _hotC), pow(ndv, 0.48)) * (2.25 + 0.95 * gran + _heatLift);
        gl_FragColor = vec4(col, uVis);
      }`}),nt=new y.Mesh(new y.SphereGeometry(52,28,20),St);nt.layers.set(1),nt.frustumCulled=!1;const _t=new y.ShaderMaterial({fog:!1,transparent:!0,depthWrite:!1,depthTest:!0,blending:y.AdditiveBlending,side:y.DoubleSide,uniforms:{uTime:h.uTime,uVis:{value:1},uWarm:{value:0}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
      uniform float uTime, uVis, uWarm;
      varying vec2 vUv;
      void main() {
        if (uVis < 0.01) discard;
        vec2 q = vUv * 2.0 - 1.0;
        float r = length(q);
        if (r > 1.0) discard;
        float ang = atan(q.y, q.x);
        /* Delicate animated solar rays + tight golden corona strictly bounded inside r < 1.0 */
        float rays1 = 0.5 + 0.5 * sin(ang * 10.0 + uTime * 0.55);
        float rays2 = 0.5 + 0.5 * cos(ang * 16.0 - uTime * 0.38);
        float rayF = 0.78 + 0.22 * (rays1 * 0.6 + rays2 * 0.4);
        float edge = (1.0 - smoothstep(0.18, 1.0, r));
        float inner = exp(-r * 5.2) * 1.15;
        float outer = pow(edge, 3.0) * 0.42 * rayF;
        vec3 col = mix(vec3(1.0, 0.86, 0.44), vec3(1.0, 0.46, 0.14), uWarm);
        gl_FragColor = vec4(col * (inner + outer) * uVis, 1.0);
      }`}),gt=new y.Mesh(new y.PlaneGeometry(290,290),_t);gt.layers.set(1),gt.frustumCulled=!1,gt.renderOrder=2,ie.add(gt,nt),Ke.add(ie);const Pt=new y.Group;Pt.frustumCulled=!1;const jt=new y.ShaderMaterial({fog:!1,transparent:!0,depthWrite:!1,uniforms:{uVis:{value:1},uSunDir:{value:new y.Vector3(-.58,.38,.72).normalize()}},vertexShader:`
      varying vec3 vN, vV, vP;
      void main() {
        vP = position;
        vN = normalize(normalMatrix * normal);
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vV = normalize(-mv.xyz);
        gl_Position = projectionMatrix * mv;
      }`,fragmentShader:`
      uniform float uVis;
      uniform vec3 uSunDir;
      varying vec3 vN, vV, vP;
      float h3(vec3 p){ p = fract(p * 0.1031); p += dot(p, p.yzx + 33.33); return fract((p.x + p.y) * p.z); }
      float vn3(vec3 p){ vec3 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f);
        return mix(mix(mix(h3(i), h3(i+vec3(1,0,0)), f.x), mix(h3(i+vec3(0,1,0)), h3(i+vec3(1,1,0)), f.x), f.y),
                   mix(mix(h3(i+vec3(0,0,1)), h3(i+vec3(1,0,1)), f.x), mix(h3(i+vec3(0,1,1)), h3(i+vec3(1,1,1)), f.x), f.y), f.z); }
      float crater(vec3 p, float sc){
        vec3 q = p * sc, fl = floor(q), fr = fract(q) - 0.5;
        float r = length(fr - (vec3(h3(fl), h3(fl + 17.3), h3(fl + 41.7)) - 0.5) * 0.42);
        return mix(0.62, 1.0, smoothstep(0.10, 0.34, r)) + smoothstep(0.24, 0.34, r) * (1.0 - smoothstep(0.34, 0.44, r)) * 0.32;
      }
      void main() {
        if (uVis < 0.01) discard;
        vec3 N = normalize(vN), V = normalize(vV), p = normalize(vP);
        float maria = vn3(p * 2.4 + vec3(1.1, 0.5, -0.7)) * 0.65 + vn3(p * 5.6 - vec3(2.0, 1.2, 0.4)) * 0.35;
        float cr = crater(p, 5.5) * 0.65 + crater(p + 2.7, 11.5) * 0.35;
        vec3 alb = mix(vec3(0.34, 0.39, 0.48), vec3(0.92, 0.94, 0.98), smoothstep(0.42, 0.64, maria)) * cr;
        vec3 sunV = normalize((viewMatrix * vec4(uSunDir, 0.0)).xyz);
        vec3 moonKeyV = normalize(mix(V, -sunV, 0.42) + vec3(0.0, 0.25, 0.0));
        float lit = smoothstep(-0.26, 0.36, dot(N, moonKeyV));
        float rim = pow(1.0 - clamp(dot(N, V), 0.0, 1.0), 2.5) * 0.38;
        vec3 col = alb * mix(vec3(0.24, 0.32, 0.50), vec3(1.32, 1.38, 1.50), lit) + vec3(0.55, 0.74, 1.0) * rim * lit;
        gl_FragColor = vec4(col, uVis);
      }`}),$=new y.Mesh(new y.SphereGeometry(48,28,20),jt);$.layers.set(1),$.frustumCulled=!1;const ea=new y.ShaderMaterial({fog:!1,transparent:!0,depthWrite:!1,depthTest:!0,blending:y.AdditiveBlending,side:y.DoubleSide,uniforms:{uVis:{value:1}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
      uniform float uVis;
      varying vec2 vUv;
      void main() {
        if (uVis < 0.01) discard;
        float r = length(vUv * 2.0 - 1.0);
        if (r > 1.0) discard;
        /* Hollow center inside moon disc so craters stay razor-sharp, crisp moonlight halo around rim! */
        float outside = smoothstep(0.26, 0.40, r);
        float glow = exp(-r * 4.2) * 0.95 * outside * (1.0 - smoothstep(0.32, 1.0, r));
        gl_FragColor = vec4(vec3(0.54, 0.74, 1.0) * glow * uVis, 1.0);
      }`}),Fe=new y.Mesh(new y.PlaneGeometry(250,250),ea);return Fe.layers.set(1),Fe.frustumCulled=!1,Fe.renderOrder=2,Pt.add(Fe,$),Ke.add(Pt),he.add(Ke),{root:Ke,sunGroup:ie,sunCoreMat:St,moonGroup:Pt,update({sunDir:m,moonDir:ua,warm:Te,night:Ve,rain:Bt=0,proj:ee,zoom:ue,cam:Se}){const Dt=1-y.MathUtils.smoothstep(ee,.18,.65),Ge=1-y.MathUtils.smoothstep(ue,.58,.88),Ct=Dt*Ge;if(Ke.visible=Ct>.01,!Ke.visible)return;const se=y.MathUtils.clamp(1.05/Math.sqrt(Math.max(ue,.28)),.72,1.45);Ua(m,ie.position),ie.scale.setScalar(se),gt.quaternion.copy(Se.quaternion),Ua(ua,Pt.position),Pt.scale.setScalar(se),Fe.quaternion.copy(Se.quaternion);const _a=1-Math.min(1,Math.max(0,Bt))*.92,ya=y.MathUtils.smoothstep(m.y,-.26,.04)*Ct*_a,tt=y.MathUtils.smoothstep(ua.y,-.26,.04)*Ct*_a;St.uniforms.uVis.value=ya,St.uniforms.uWarm.value=Te,_t.uniforms.uVis.value=ya,_t.uniforms.uWarm.value=Te,ie.visible=ya>.01,jt.uniforms.uVis.value=tt,jt.uniforms.uSunDir.value.copy(m),ea.uniforms.uVis.value=tt,Pt.visible=tt>.01}}}async function Bo(y){const{BOLT_SEGS:he,CFG:ve,CLOUDS:xe,CLOUD_P:be,GPU:k,R:h,SX0:pe,SX1:et,SZ0:Ze,SZ1:J,U:P,WF:Ke,boltA0:Ua,boltA1:ie,boltAW:St,boltB0:nt,boltB1:_t,boltBW:gt,boltMat:Pt,boltMesh:jt,cloudU:$,flashBeam:ea,loaderSet:Fe,monasFlameM:m,rain:ua,renderer:Te,scene:Ve,splash:Bt,tick0:ee}=y;Fe("Menyalakan langit…",.9),await ee();const ue=new J0(16777215,3);ue.castShadow=!0,ue.shadow.mapSize.set(ve.shadow,ve.shadow),ue.shadow.camera.near=50,ue.shadow.camera.far=5200,Ve.add(ue,ue.target);const Se=new J0(11125998,.65);Ve.add(Se,Se.target);const Dt={visible:!1,intensity:0,color:new Y(14674175),position:new I,target:{position:new I}},Ge=new uo(11189200,4867126,.22);Ve.add(Ge);const Ct=new _0,se={uZen:{value:new Y},uHor:{value:new Y},uGnd:{value:new Y},uSun:{value:new I(.5,.6,.2)},uSunTrue:{value:new I(.5,.6,.2)},uMoon:{value:new I(-.45,.78,.35).normalize()},uSunC:{value:new Y},uNightS:{value:0},uWarmS:{value:0},uCityC:{value:new Y},uSkyl:{value:new Y},uCel:P.uCel,uTime:P.uTime,uWet:P.uWet,uOvercast:P.uOvercast,uSmog:P.uSmog,uFlash:P.uFlash,uRevZ:P.uRevZ,uForPMREM:{value:0}},_a=`uniform vec3 uZen, uHor, uGnd, uSun, uSunTrue, uMoon, uSunC, uCityC, uSkyl;
  uniform float uNightS, uWarmS, uCel, uTime, uWet, uOvercast, uSmog, uFlash, uForPMREM; varying vec3 vD;
  float h1(float p){ p = fract(p*0.1031); p *= p+33.33; p *= p+p; return fract(p); }
  float h2(vec2 p){ vec3 p3 = fract(vec3(p.xyx)*0.1031); p3 += dot(p3, p3.yzx+33.33); return fract((p3.x+p3.y)*p3.z); }
  float vn(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.0-2.0*f); return mix(mix(h2(i),h2(i+vec2(1,0)),f.x), mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x), f.y); }
  void main(){ vec3 d = normalize(vD);
    vec3 sDir = normalize(uSunTrue);
    vec3 mDir = normalize(uMoon);
    /* Sky overcast follows live cloud/rain overcast only (not slow-drying ground uWet -> post-rain sunlit blue sky over wet streets!) */
    float ovSky = clamp(uOvercast, 0.0, 1.0);
    float rainDamp = 1.0 - ovSky * 0.88;
    /* FISIKA ATMOSFER TERPADU (Rayleigh + Mie scattering dari satu sumber arah matahari/bulan!) */
    float mu = max(d.y, 0.001);
    float sunEl = max(sDir.y, -0.18);
    float sDot = max(dot(d, sDir), 0.0);
    float mDot = max(dot(d, mDir), 0.0);
    vec3 c;
    if (d.y > 0.0) {
      float elDegV = asin(clamp(mu, 0.001, 1.0)) * 57.2958;
      float elDegS = asin(clamp(max(sDir.y, 0.025), 0.025, 1.0)) * 57.2958;
      float optD = 1.0 / (mu + 0.15 * pow(elDegV + 3.885, -1.253));
      float sunAir = 1.0 / (max(sDir.y, 0.025) + 0.15 * pow(elDegS + 3.885, -1.253));
      vec3 betaR = vec3(0.058, 0.135, 0.331);
      float betaM = mix(0.022, 0.068, ovSky);
      vec3 Tsun = exp(-sunAir * (betaR + vec3(betaM)));
      vec3 Tview = exp(-optD * (betaR * 0.42 + vec3(betaM * 0.48)));
      float phR = 0.75 * (1.0 + sDot * sDot);
      float gM = 0.74, phM = (1.0 - gM * gM) / pow(max(1.0 + gM * gM - 2.0 * gM * sDot, 0.04), 1.5);
      vec3 rayCol = (vec3(1.0) - Tview) * (betaR / (betaR + vec3(betaM))) * phR * (0.58 + 0.46 * Tsun);
      vec3 mieCol = (vec3(1.0) - Tview) * 0.12 * phM * Tsun * rainDamp;
      vec3 physDay = (rayCol * 1.45 + mieCol * 0.32) * smoothstep(-0.10, 0.16, sunEl);
      vec3 gradSky = mix(uHor, uZen, pow(mu, mix(0.46, 0.62, uCel)));
      /* Padukan secara normalized (NOL penjumlahan >2.5x yang bikin cakrawala putih blow-out & NOL ekstrapolasi >1.0 saat hujan malam!) */
      vec3 realDay = mix(gradSky, physDay * 0.68 + gradSky * 0.42, smoothstep(-0.06, 0.22, sunEl));
      float nightOrWet = clamp(uNightS * 0.90 + ovSky * 0.88, 0.0, 1.0);
      c = mix(mix(realDay, gradSky, nightOrWet), gradSky, uCel);
      /* [AESTHETIC JAKARTA ATMOSPHERIC HAZE / SMOG VEIL]
         Bukan pita cokelat kotor! Siang = selubung mutiara-champagne lembut tipis di horizon;
         Sore = cahaya aerosol aprikot-emas di sisi matahari & dusty-rose lavender di sisi berlawanan -> sunset Jakarta sinematik! */
      float smogBand = exp(-max(d.y, 0.0) * 16.5) * smoothstep(-0.01, 0.028, d.y) * uSmog * (1.0 - uCel * 0.68);
      vec3 smogDay   = vec3(0.78, 0.77, 0.74);
      vec3 smogAnti  = mix(smogDay, vec3(0.70, 0.56, 0.62), uWarmS);
      vec3 smogGlow  = mix(vec3(0.94, 0.78, 0.56), vec3(1.0, 0.56, 0.24), uWarmS);
      vec3 smogCol   = mix(smogAnti, smogGlow, clamp(pow(sDot, 2.2) * 0.82 + uWarmS * 0.35, 0.0, 1.0));
      c = mix(c, smogCol, clamp(smogBand * (0.16 + 0.28 * uWarmS), 0.0, 0.42));
      c += smogGlow * pow(sDot, 5.5) * smogBand * (0.18 + 0.38 * uWarmS) * (1.0 - uNightS);
      /* [BADAI KILAT] Kilatan langit mendung dari sambaran petir */
      c += vec3(0.52, 0.62, 0.88) * uFlash * (0.24 + 0.35 * exp(-max(d.y, 0.0) * 4.0)) * (1.0 - uForPMREM);
    } else {
      c = mix(uHor, uGnd, pow(-d.y, 0.35));
    }

    /* PMREM SKY AURA + URBAN HORIZON BOUNCE (tanpa piringan matahari HDR tajam yang tembus bayangan, tapi refleksi golden-hour & pendar kota malam tetap hidup di kaca, mobil, & air!) */
    if (uForPMREM > 0.5) {
      float sVisP = smoothstep(-0.08, 0.06, sDir.y) * rainDamp;
      if (sVisP > 0.01) {
        vec3 sunLobeCol = mix(vec3(1.0, 0.96, 0.88), vec3(1.0, 0.66, 0.34), uWarmS);
        c += sunLobeCol * (pow(sDot, 6.0) * 0.28 + pow(sDot, 22.0) * 0.24) * sVisP;
      }
      float mVisP = smoothstep(0.08, 0.55, uNightS) * smoothstep(-0.06, 0.08, mDir.y) * rainDamp;
      if (mVisP > 0.01) {
        c += vec3(0.68, 0.84, 1.0) * (pow(mDot, 12.0) * 0.22) * mVisP;
      }
      if (uNightS > 0.04) {
        float cityBand = exp(-abs(d.y) * 5.2) * (0.45 + 0.55 * step(d.y, 0.22));
        c += uCityC * cityBand * 0.26 * uNightS;
      }
    }

    /* 3) HAMPARAN BINTANG MALAM BERKELIP */
    if (d.y > 0.04 && uNightS > 0.12) {
      vec2 stUv = d.xz / (d.y + 0.25) * 85.0;
      vec2 sc = floor(stUv), sf = fract(stUv) - 0.5;
      float sr = h2(sc);
      if (sr > 0.986) {
        float twk = 0.62 + 0.38 * sin(uTime * (2.2 + sr * 4.0) + sr * 120.0);
        float sd = length(sf);
        float pt = mix(1.0 - smoothstep(0.02, 0.18, sd), 1.0 - smoothstep(0.03, 0.24, min(abs(sf.x) * 2.4 + abs(sf.y) * 0.6, abs(sf.y) * 2.4 + abs(sf.x) * 0.6)), uCel);
        vec3 stCol = mix(vec3(0.82, 0.90, 1.0), vec3(1.0, 0.90, 0.72), fract(sr * 73.1));
        c += stCol * pt * twk * smoothstep(0.12, 0.72, uNightS) * smoothstep(0.04, 0.26, d.y) * rainDamp * mix(1.35, 1.75, uCel);
      }
    }

    /* 4) AWAN BERGERAK: Realism berlapis lembut; Ilustrasi awan kumulus Ghibli bertingkat */
    if (d.y > 0.02) {
      vec2 q = d.xz / (d.y + 0.16) * 2.1 + vec2(uTime * 0.004, -uTime * 0.002);
      float cl = vn(q) * 0.55 + vn(q * 2.3) * 0.30 + vn(q * 5.1) * 0.15;
      float clR = smoothstep(0.50, 0.78, cl) * smoothstep(0.02, 0.20, d.y);
      float clC = smoothstep(0.54, 0.60, cl) * smoothstep(0.03, 0.18, d.y);
      vec3 clColR = mix(uHor * 1.14 + uSunC * (0.14 + 0.18 * pow(sDot, 4.0)), uZen * 0.62 + vec3(0.14, 0.20, 0.34) * pow(mDot, 6.0), uNightS);
      vec3 clColC = mix(mix(vec3(0.95, 0.93, 0.89), vec3(1.0, 0.76, 0.58), uWarmS), vec3(0.16, 0.24, 0.42), uNightS);
      c = mix(c, mix(clColR, clColC, uCel), mix(clR * 0.56, clC * 0.68, uCel));
    }

    if (uForPMREM > 0.5 || d.y > -0.02) {
      float az = atan(d.z, d.x) * 38.0, bi = floor(az), bh = 0.02 + 0.07 * pow(h1(bi * 1.7), 2.2) + 0.03 * h1(floor(az * 0.27) * 3.1);
      if (d.y < bh && d.y > -0.25) { vec3 b = uSkyl * (0.75 + 0.25 * h1(bi));
        vec2 w = vec2(fract(az) * 6.0, d.y * 260.0); float win = step(0.45, fract(w.x)) * step(0.4, fract(w.y)) * step(0.55, h2(floor(w) + bi));
        b += uCityC * win * uNightS * 0.95; c = mix(c, b, smoothstep(-0.25, -0.1, d.y)); }
    }
    if (uForPMREM < 0.5) c += uCityC * uNightS * 0.38 * exp(-abs(d.y) * 14.0); /* pendaran kota di cakrawala malam (tanpa dobel di PMREM!) */
    gl_FragColor = vec4(c, 1.0); }`,ya=new fe({side:Q0,depthTest:!1,depthWrite:!1,fog:!1,uniforms:se,vertexShader:"varying vec3 vD; void main(){ vD = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:_a});Ct.add(new na(new Aa(100,48,24),ya));const tt=new fe({side:Q0,depthTest:!0,depthWrite:!1,depthFunc:co,fog:!1,uniforms:se,vertexShader:"uniform float uRevZ; varying vec3 vD; void main(){ vD = normalize(position); vec4 clip = projectionMatrix * modelViewMatrix * vec4(position, 1.0); clip.z = mix(clip.w, 0.0, uRevZ); gl_Position = clip; }",fragmentShader:_a}),Mt=new na(new Aa(1,48,24),tt);Mt.frustumCulled=!1,Mt.renderOrder=9999,Mt.layers.set(0),Ve.add(Mt);const De=(()=>{const W=new B0;W.frustumCulled=!1;const O=new fe({fog:!1,transparent:!0,depthWrite:!1,depthTest:!0,uniforms:{uTime:P.uTime,uWarm:se.uWarmS,uCel:P.uCel,uRevZ:P.uRevZ,uHeatK:P.uSunHeatGlow,uVis:{value:1}},vertexShader:"uniform float uRevZ; varying vec3 vN, vV, vP; void main(){ vP = position; vN = normalize(normalMatrix * normal); vec4 mv = modelViewMatrix * vec4(position, 1.0); vV = normalize(-mv.xyz); vec4 clip = projectionMatrix * mv; clip.z = clip.w * mix(0.99998, 0.000015, uRevZ); gl_Position = clip; }",fragmentShader:`uniform float uTime, uWarm, uCel, uVis, uHeatK; varying vec3 vN, vV, vP;
      float h3(vec3 p){ p = fract(p * 0.1031); p += dot(p, p.yzx + 33.33); return fract((p.x + p.y) * p.z); }
      float vn3(vec3 p){ vec3 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f);
        return mix(mix(mix(h3(i), h3(i+vec3(1,0,0)), f.x), mix(h3(i+vec3(0,1,0)), h3(i+vec3(1,1,0)), f.x), f.y),
                   mix(mix(h3(i+vec3(0,0,1)), h3(i+vec3(1,0,1)), f.x), mix(h3(i+vec3(0,1,1)), h3(i+vec3(1,1,1)), f.x), f.y), f.z); }
      void main(){
        if (uVis < 0.01) discard;
        float ndv = clamp(dot(normalize(vN), normalize(vV)), 0.0, 1.0);
        vec3 p = normalize(vP) * 5.0 + vec3(uTime * 0.22, -uTime * 0.14, uTime * 0.11);
        float gran = vn3(p) * 0.55 + vn3(p * 2.5 - uTime * 0.18) * 0.30 + vn3(p * 5.2) * 0.15;
        vec3 cMid = mix(vec3(1.0, 0.98, 0.86), vec3(1.0, 0.70, 0.26), uWarm);
        vec3 cEdge = mix(vec3(1.0, 0.70, 0.22), vec3(0.98, 0.28, 0.08), uWarm);
        ${lo}
        vec3 realC = mix(cEdge, mix(cMid, _whiteHot, uHeatK * 0.75 * _hotC), pow(ndv, 0.50)) * (2.25 + 0.85 * gran + _heatLift);
        vec3 celC = mix(vec3(1.0, 0.94, 0.72), vec3(1.0, 0.68, 0.36), uWarm) * (1.55 + 0.35 * step(0.42, ndv));
        gl_FragColor = vec4(mix(realC, celC, uCel), uVis);
      }`}),x=new na(new Aa(1,32,24),O);x.frustumCulled=!1,x.renderOrder=-990;const a=new fe({fog:!1,transparent:!0,depthWrite:!1,depthTest:!0,blending:w0,side:Ka,uniforms:{uTime:P.uTime,uWarm:se.uWarmS,uCel:P.uCel,uRevZ:P.uRevZ,uVis:{value:1}},vertexShader:"uniform float uRevZ; varying vec2 vUv; void main(){ vUv = uv; vec4 clip = projectionMatrix * modelViewMatrix * vec4(position, 1.0); clip.z = clip.w * mix(0.99999, 0.000010, uRevZ); gl_Position = clip; }",fragmentShader:`uniform float uTime, uWarm, uCel, uVis; varying vec2 vUv;
      void main(){
        if (uVis < 0.01) discard;
        vec2 q = vUv * 2.0 - 1.0; float r = length(q);
        if (r > 1.0) discard;
        float ang = atan(q.y, q.x);
        float rays = 0.82 + 0.18 * (0.5 + 0.5 * sin(ang * 10.0 + uTime * 0.45)) * (0.5 + 0.5 * cos(ang * 16.0 - uTime * 0.32));
        float edge = 1.0 - smoothstep(0.20, 1.0, r);
        float glowR = exp(-r * 5.2) * 1.05 + pow(edge, 3.2) * 0.36 * rays;
        float ring1 = smoothstep(0.32, 0.36, r) * (1.0 - smoothstep(0.39, 0.43, r)) * 0.42;
        float glowC = exp(-r * 4.5) * 0.72 + ring1;
        vec3 col = mix(vec3(1.0, 0.88, 0.48), vec3(1.0, 0.48, 0.16), uWarm);
        gl_FragColor = vec4(col * mix(glowR, glowC, uCel) * uVis, 1.0);
      }`}),t=new na(new Za(4.8,4.8),a);t.frustumCulled=!1,t.renderOrder=-991;const o=new B0;o.add(t,x);const T=new fe({fog:!1,transparent:!0,depthWrite:!1,depthTest:!0,uniforms:{uCel:P.uCel,uRevZ:P.uRevZ,uSunDir:P.uSunDir,uVis:{value:0}},vertexShader:"uniform float uRevZ; varying vec3 vWN, vV, vP; void main(){ vP = position; vWN = normalize(mat3(modelMatrix) * normal); vec4 mv = modelViewMatrix * vec4(position, 1.0); vV = normalize(-mv.xyz); vec4 clip = projectionMatrix * mv; clip.z = clip.w * mix(0.99998, 0.000015, uRevZ); gl_Position = clip; }",fragmentShader:`uniform float uCel, uVis; uniform vec3 uSunDir; varying vec3 vWN, vV, vP;
      float h3(vec3 p){ p = fract(p * 0.1031); p += dot(p, p.yzx + 33.33); return fract((p.x + p.y) * p.z); }
      float vn3(vec3 p){ vec3 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f);
        return mix(mix(mix(h3(i), h3(i+vec3(1,0,0)), f.x), mix(h3(i+vec3(0,1,0)), h3(i+vec3(1,1,0)), f.x), f.y),
                   mix(mix(h3(i+vec3(0,0,1)), h3(i+vec3(1,0,1)), f.x), mix(h3(i+vec3(0,1,1)), h3(i+vec3(1,1,1)), f.x), f.y), f.z); }
      float craterRing(vec3 p, float sc){
        vec3 q = p * sc, fl = floor(q), fr = fract(q) - 0.5;
        float r = length(fr - (vec3(h3(fl), h3(fl + 17.3), h3(fl + 41.7)) - 0.5) * 0.45);
        float bowl = smoothstep(0.10, 0.34, r);
        float rim = smoothstep(0.24, 0.34, r) * (1.0 - smoothstep(0.34, 0.44, r)) * 0.35;
        return mix(0.66, 1.0, bowl) + rim;
      }
      void main(){
        if (uVis < 0.01) discard;
        vec3 N = normalize(vWN), V = normalize(vV), p = normalize(vP);
        float maria = vn3(p * 2.4 + vec3(1.2, 0.6, -0.8)) * 0.65 + vn3(p * 5.6 - vec3(2.1, 1.3, 0.5)) * 0.35;
        float mareMask = smoothstep(0.42, 0.64, maria);
        float cr = craterRing(p, 5.5) * 0.65 + craterRing(p + 3.1, 12.0) * 0.35;
        float micro = 0.88 + 0.24 * vn3(p * 24.0);
        vec3 albedo = mix(vec3(0.30, 0.35, 0.44), vec3(0.90, 0.92, 0.96), mareMask) * cr * micro;
        vec3 phaseL = normalize(uSunDir * 0.65 + vec3(-0.35, 0.28, 0.52));
        float lit = smoothstep(-0.22, 0.42, dot(N, phaseL));
        float rim = pow(1.0 - clamp(dot(normalize((viewMatrix * vec4(N, 0.0)).xyz), V), 0.0, 1.0), 2.5) * 0.35;
        vec3 realC = albedo * mix(vec3(0.22, 0.30, 0.48), vec3(1.28, 1.34, 1.46), lit) + vec3(0.55, 0.74, 1.0) * rim * lit;
        vec3 celAlb = mix(vec3(0.48, 0.54, 0.68), vec3(0.92, 0.88, 0.74), step(0.48, mareMask));
        vec3 celC = celAlb * mix(0.24, 0.86, step(0.12, lit));
        gl_FragColor = vec4(mix(realC, celC, uCel), uVis);
      }`}),S=new na(new Aa(.92,36,28),T);S.frustumCulled=!1,S.renderOrder=-990;const _=new fe({fog:!1,transparent:!0,depthWrite:!1,depthTest:!0,blending:w0,side:Ka,uniforms:{uCel:P.uCel,uRevZ:P.uRevZ,uVis:{value:0}},vertexShader:"uniform float uRevZ; varying vec2 vUv; void main(){ vUv = uv; vec4 clip = projectionMatrix * modelViewMatrix * vec4(position, 1.0); clip.z = clip.w * mix(0.99999, 0.000010, uRevZ); gl_Position = clip; }",fragmentShader:`uniform float uCel, uVis; varying vec2 vUv;
      void main(){
        if (uVis < 0.01) discard;
        float r = length(vUv * 2.0 - 1.0); if (r > 1.0) discard;
        float outside = smoothstep(0.24, 0.38, r);
        float gR = exp(-r * 4.2) * 0.85 * outside * (1.0 - smoothstep(0.30, 1.0, r));
        float gC = (exp(-r * 3.8) * 0.55 + smoothstep(0.32, 0.36, r) * (1.0 - smoothstep(0.38, 0.42, r)) * 0.22) * outside;
        vec3 col = mix(vec3(0.52, 0.72, 1.0), vec3(0.66, 0.78, 1.0), uCel);
        gl_FragColor = vec4(col * mix(gR, gC, uCel) * uVis, 1.0);
      }`}),M=new na(new Za(4.4,4.4),_);M.frustumCulled=!1,M.renderOrder=-991;const L=new B0;L.add(M,S),W.add(o,L),Ve.add(W);const l=Wo({THREE:ho,scene:Ve,SX0:pe,SX1:et,SZ0:Ze,SZ1:J,U:P});return{sunGroup:o,moonGroup:L,sunHalo:t,moonHalo:M,sunCoreMat:O,sunHaloMat:a,moonCoreMat:T,moonHaloMat:_,orrery:l,sunDir:new I(0,1,0),moonDir:new I(0,-1,0)}})(),Pa=new vo(Te),yt=new mo(128,{type:k.colorBufferHalfFloat?so:y0,generateMipmaps:!1,minFilter:Oe,magFilter:Oe,depthBuffer:!1,stencilBuffer:!1}),Ot=new fo(.1,1e3,yt);Pa.compileCubemapShader();let ca=null;function ut(){se.uForPMREM.value=1;const W=Te.toneMapping;Te.toneMapping=po,Ot.update(Te,Ct),Te.toneMapping=W;const O=Pa.fromCubemap(yt.texture);se.uForPMREM.value=0;const x=ca;ca=O,Ve.environment=O.texture,x&&x.dispose()}const p={hour:ve.hour,rain:0,rainT:0,key:""},va=Array.from({length:16},()=>new Y),Je=Array.from({length:8},()=>new I),wa={glow:0,warp:0},Ee=new Y,Ha=new I;new Y(16774630);const ma=new Y(8958192),fa=new Y(3818321),V=new Y(5397611),ct=new Y(726322),Zt=new Y(2640792),ze=new Y(7231554),ta=new Y(657678),bt=new Y(462108),at=new Y(2045544),Ba=new Y(594212),o0=new Y(2507908),Rt=new Y(330264),Kt=new Y(1718392),Da=new Y(4866614),qa=new Y(329225),Xa=new Y(16754268),Ra=new Y(7236198),kt=new Y(263690);new Y(16777215),new Y(16765613),new Y(6969944),new Y(10988979),new Y(12107980),new Y(10128022);const ha=new Y,Ya=()=>{const W=new Date;return(W.getUTCHours()+W.getUTCMinutes()/60+W.getUTCSeconds()/3600+7)%24};p.realtime=!1,p.wxMode=0,p.storm=0,p.stormT=0;const qe=Array.from({length:8},(W,O)=>({fam:O,str:0,goal:O===2||O===5?.85:0,life:O===2||O===5?48:0,cd:12+O*11,storm:!1,stK:0,targetRainR:O===2?162:O===5?118:0})),Vt=(W,O)=>{let x=0;for(let a=0;a<8;a++){const t=P.uRainCell.value[a];if(t.w<=.005)continue;const o=Math.hypot(W-t.x,O-t.y)/Math.max(t.z,1);x=Math.max(x,t.w*(1-v.smoothstep(o,.28,1.12)))}return x};function Ae(W){const{CAM:O}=y;if(W=+W,p.wxMode=W,p.rain=W>=2?1:0,p.storm=W===3?1:0,W===1)qe.forEach(x=>{x.goal=0,x.storm=!1}),B.t=B.dur,P.uFlash.value=0,jt.visible=!1,ea.visible=!1;else if(W===0){qe.forEach((t,o)=>{t.goal=0,t.storm=!1,t.cd=10+o*11});const x=p.hour,a=x>=14&&x<=18.5?.88:x>=10.5&&x<14?.48:.25;if(h()<a){const t=Math.floor(h()*8),o=x>=14.5&&x<=19&&h()<.45;qe[t].goal=.85+h()*.22,qe[t].life=42+h()*28,qe[t].storm=o,qe[t].targetRainR=o?145+h()*85:102+h()*86}}else{const x=Array.from({length:8},(a,t)=>t).sort((a,t)=>{const o=xe[a],T=xe[t];return Math.hypot(o.x-O.cur.x,o.z-O.cur.z)-Math.hypot(T.x-O.cur.x,T.z-O.cur.z)});if(W===2){const a=[245,212,184,158,134];for(let t=a.length-1;t>0;t--){const o=Math.floor(h()*(t+1));[a[t],a[o]]=[a[o],a[t]]}qe.forEach(t=>{t.goal=0,t.storm=!1});for(let t=0;t<5;t++){const o=qe[x[t]];o.goal=t<2?1.12:t<4?.94:.78,o.storm=!1,o.targetRainR=a[t]+(h()-.5)*24}B.t=B.dur,P.uFlash.value=0,jt.visible=!1,ea.visible=!1}else{const a=[320,286,252,222,196,170];for(let t=a.length-1;t>0;t--){const o=Math.floor(h()*(t+1));[a[t],a[o]]=[a[o],a[t]]}qe.forEach(t=>{t.goal=.72,t.storm=!1,t.targetRainR=140+h()*40});for(let t=0;t<6;t++){const o=qe[x[t]];o.goal=t<2?1.32:t<4?1.15:.98,o.storm=!0,o.targetRainR=a[t]+(h()-.5)*26,t<3&&(o.str=Math.max(o.str,t<2?.54:.38),o.stK=Math.max(o.stK||0,t<2?.48:.3))}B.t=B.dur,B.cd=.25,te.t=te.dur,te.cd=.45}}}const vt={anyRain:0,anyStorm:0,camRain:0};function Sa(W){const{CAM:O}=y;let x=0,a=0,t=0;for(let _=0;_<8;_++)qe[_].goal>.05&&t++;const o=p.hour,T=o>=14&&o<=18.5,S=o>=5.5&&o<10;for(let _=0;_<8;_++){const M=qe[_],L=xe[_];if(p.wxMode===0)if(M.goal>.05)M.life-=W,M.life<=0&&(M.goal=0,M.storm=!1,t--,M.cd=T?14+h()*22:S?50+h()*50:28+h()*40);else{M.cd-=W;const z=T?3:1;if(M.cd<=0&&t<z){const w=T?.85:S?.22:.5;if(h()<w){const A=T&&h()<.42;M.goal=(T?.9:.74)+h()*.25,M.life=38+h()*32,M.storm=A,M.targetRainR=A?145+h()*88:100+h()*86,t++}else M.cd=15+h()*22}else M.cd<=0&&(M.cd=12+h()*18)}const l=p.wxMode!==0,f=l?p.wxMode===1?.34:.24:M.goal>M.str?.2:.16,c=l?p.wxMode===1?.32:.2:.16;M.str+=(M.goal-M.str)*Math.min(1,W*f),M.stK=(M.stK||0)+((M.storm||p.wxMode===3?Math.min(1,M.str):0)-(M.stK||0))*Math.min(1,W*c);const b=L.effR||L.rad,D=Math.max(64,b*(.82+M.stK*.12)),e=L.alpha!==void 0?L.alpha:1,i=L.curDens!==void 0?Math.min(1,Math.max(0,(L.curDens-.58)/.82)):1,u=M.str*e*i;P.uRainCell.value[_].set(L.x,L.z,D,u),x=Math.max(x,u),a=Math.max(a,M.stK*e)}return vt.anyRain=x,vt.anyStorm=a,vt.camRain=Vt(O.cur.x,O.cur.z),vt}const B={cd:3.5,t:0,dur:0,peaks:[],hasBolt:!1,ci:0,lInt:1.1,lSpread:1.4,worldSpread:360,flickPh:0,cls:1},te={cd:2.2,t:0,dur:0,peaks:[],ci:1,lInt:.7,lSpread:2.1,flickPh:1.9};function Et(){const W=p.hour,O=v.smoothstep,x=O(W,5,6.4)*(1-O(W,8.8,10.4)),a=O(W,9,10.6)*(1-O(W,14.4,15.8)),t=O(W,14.8,16.2)*(1-O(W,18.2,19.6)),o=Math.max(P.uNight.value,Math.max(0,1-(x+a+t))),T=Math.max(x+a+t+o,1e-4),S=x/T,_=a/T,M=t/T,L=o/T;return{fR:.8*S+1.08*_+1.1*M+.64*L,fG:.96*S+1.18*_+.78*M+.88*L,fB:1.4*S+1.48*_+1.72*M+1.76*L,cR:1.12*S+1.34*_+1.36*M+1.2*L,cG:1.24*S+1.42*_+1.06*M+1.34*L,cB:1.56*S+1.7*_+1.9*M+1.94*L,bR:.92*S+1.18*_+1.18*M+.96*L,bG:1.08*S+1.26*_+.88*M+1.16*L,bB:1.52*S+1.6*_+1.8*M+1.88*L,spreadMul:1.24*S+.92*_+1.14*M+1.28*L,intMul:1.16*S+1.46*_+1.34*M+1.12*L}}const Z=(W=-1)=>{const{CAM:O}=y;let x=W===0?1:0,a=1e9;for(let t=0;t<8;t++){if(t===W)continue;const o=Math.hypot(xe[t].x-O.cur.x,xe[t].z-O.cur.z);o<a&&(a=o,x=t)}return x};function pa(){const{CAM:W}=y;let O=-1,x=1e9;const a=h()<.4;for(let b=0;b<8;b++){if(b===B.ci)continue;const D=qe[b];if(D.str>.25&&(D.storm||p.wxMode===3)){const e=xe[b],i=a?h():Math.hypot(e.x-W.cur.x,e.z-W.cur.z)*(.6+h()*.8);i<x&&(x=i,O=b)}}O<0&&(O=Z(B.ci));const t=xe[O],o=t.effR||t.rad,T=t.baseY||P.uClY.value-20,S=Et();te.ci=O,te.t=0,te.flickPh=h()*6.283;const _=h()<.65;te.lInt=(_?.48+h()*.68:.98+h()*.78)*S.intMul,te.lSpread=(_?1.85+h()*1.4:.62+h()*.76)*S.spreadMul,te.dur=.36+h()*.3,te.peaks=[0,.09+h()*.05],h()<.5&&te.peaks.push(.2+h()*.07);const M=.16/Math.max(te.lSpread,.35),L=.92+h()*.16;$.uFlash2Col.value.set(S.fR*L,S.fG*L,S.fB*L),$.uFlash2P.value.set(M,te.lInt,(400+h()*260)*S.spreadMul,_?0:1);const l=Math.max(pe+180,Math.min(et-180,t.x+(h()-.5)*o*.75)),f=Math.max(Ze+180,Math.min(J-180,t.z+(h()-.5)*o*.75)),c=T+42+h()*64;$.uFlash2Pos.value.set(l,c,f),y.audio?.onLightning?.(l,c,f,te.lInt*.72,!1,0,{isSecondary:!0})}function Ca(W=-1,O=null){const{CAM:x}=y;let a=W>=0?W:-1,t=1e9;if(a<0)for(let n=0;n<8;n++){const N=qe[n];if(N.str>.3&&(N.storm||p.wxMode===3)){const X=xe[n],E=p.wxMode===3?.82+h()*.32:.65+h()*.7,q=Math.hypot(X.x-x.cur.x,X.z-x.cur.z)*E;q<t&&(t=q,a=n)}}const o=a>=0?a:Z(),T=qe[o],S=xe[o],_=S.effR||S.rad,M=S.baseY||P.uClY.value-22,L=Et();B.ci=o,B.t=0,B.flickPh=h()*6.283;const l=h();let f,c,b,D,e,i;l<.32&&!O?(B.cls=0,i=.9,f=(.58+h()*.54)*L.intMul,c=(1.8+h()*1.35)*L.spreadMul,b=(440+h()*250)*L.spreadMul,D=h()<.25,e=72+h()*68,B.dur=.46+h()*.26,B.peaks=[0,.11+h()*.06]):l<.74?(B.cls=1,i=1.04,f=(1.05+h()*.68)*L.intMul,c=(.95+h()*.85)*L.spreadMul,b=(310+h()*170)*L.spreadMul,D=!0,e=58+h()*58,B.dur=.38+h()*.2,B.peaks=[0,.08+h()*.04],h()<.68&&B.peaks.push(.18+h()*.06)):(B.cls=2,i=1.18,f=(1.72+h()*.76)*L.intMul,c=(h()<.42?.64+h()*.48:2.25+h()*1.1)*L.spreadMul,b=(c>1.6?520+h()*240:260+h()*130)*L.spreadMul,D=!0,e=68+h()*66,B.dur=.5+h()*.24,B.peaks=[0,.07+h()*.03,.16+h()*.05],h()<.65&&B.peaks.push(.28+h()*.07)),B.lInt=f,B.lSpread=c,B.worldSpread=b;const u=.16/Math.max(c,.35),z=.94+h()*.12;$.uFlashCol.value.set(L.fR*i*z,L.fG*i*z,L.fB*i*z),$.uFlashCoreCol.value.set(L.cR*i,L.cG*i,L.cB*i),$.uBoltCol.value.set(L.bR*i,L.bG*i,L.bB*i),$.uFlashP.value.set(u,f,b,B.cls);const w=P.uCamBack.value,A=Math.hypot(w.x,w.z)||1,C=_*.44,d=!O&&p.wxMode===3&&Math.hypot(S.x-x.cur.x,S.z-x.cur.z)>650&&h()<.65;let r=S.x,R=S.z;if(d){const n=h()*6.283,N=140+h()*440;r=Math.max(pe+180,Math.min(et-180,x.cur.x+Math.cos(n)*N)),R=Math.max(Ze+180,Math.min(J-180,x.cur.z+Math.sin(n)*N))}const j=O?Math.max(pe+180,Math.min(et-180,O.x+w.x/A*C*.9)):d?Math.max(pe+180,Math.min(et-180,r+(h()-.5)*90)):Math.max(pe+180,Math.min(et-180,r+w.x/A*C+(h()-.5)*_*.44)),F=O?Math.max(Ze+180,Math.min(J-180,O.z+w.z/A*C*.9)):d?Math.max(Ze+180,Math.min(J-180,R+(h()-.5)*90)):Math.max(Ze+180,Math.min(J-180,R+w.z/A*C+(h()-.5)*_*.44));B.hasBolt=(p.stormT>.15||T.storm||p.wxMode===3||!!O)&&D;const g=(h()-.5)*Math.min(95,_*.42),H=(h()-.5)*Math.min(95,_*.42),K=M-6;if(B.hasBolt)P.uFlashPos.value.set(r+g,M+e,R+H),$.uFlashEnd.value.set(j,K,F);else{const n=h()*6.283,N=Math.min(130,_*.55);P.uFlashPos.value.set(r-Math.cos(n)*N*.5,M+e,R-Math.sin(n)*N*.5),$.uFlashEnd.value.set(r+Math.cos(n)*N*.5,M+e*.72,R+Math.sin(n)*N*.5)}$.uBoltAge.value=0;let s=j,U=F;if(B.hasBolt){let n=0;const N=(de,re,We,ge,_e,je,Tt,mt,Q)=>{if(n>=he)return;const ke=n*3,Le=n*4;n++,nt[ke]=de,nt[ke+1]=re,nt[ke+2]=We,_t[ke]=ge,_t[ke+1]=_e,_t[ke+2]=je,gt[Le]=Tt,gt[Le+1]=mt,gt[Le+2]=Q,gt[Le+3]=h()},X=(de,re,We,ge)=>{let _e=[de,re],je=ge;for(let Tt=0;Tt<We;Tt++){const mt=[_e[0]];for(let Q=0;Q<_e.length-1;Q++){const ke=_e[Q],Le=_e[Q+1],Ne=(ke[0]+Le[0])*.5+(h()-.5)*je,dt=(ke[1]+Le[1])*.5+(h()-.5)*je*.18,oa=(ke[2]+Le[2])*.5+(h()-.5)*je;mt.push([Ne,dt,oa],Le)}_e=mt,je*=.54}return _e},E=.8+Math.min(f,2.5)*.24;s=j+(h()-.5)*90,U=F+(h()-.5)*90;const q=X([j,K+14,F],[s,8,U],5,88),ae=q.length-1;for(let de=0;de<ae;de++){const re=de/ae,We=q[de],ge=q[de+1];N(We[0],We[1],We[2],ge[0],ge[1],ge[2],17.5*E*(1-re*.42),0,re)}const G=B.cls===2?4:3;let Ie=0;for(let de=4;de<ae-5&&Ie<G&&n<he-12;de+=4+Math.floor(h()*4)){const re=q[de],We=de/ae,ge=h()*6.283,_e=(65+h()*75)*(1.1-We*.45),je=(re[1]-12)*(.38+h()*.34),Tt=[re[0]+Math.cos(ge)*_e,Math.max(12,re[1]-je),re[2]+Math.sin(ge)*_e],mt=X(re,Tt,3,38);for(let Q=0;Q<mt.length-1;Q++){const ke=Q/(mt.length-1),Le=mt[Q],Ne=mt[Q+1];N(Le[0],Le[1],Le[2],Ne[0],Ne[1],Ne[2],8.2*E*(1-ke*.6),.45,Math.min(1,We+ke*(1-We)*.6))}if(mt.length>4&&n<he-5&&h()<.72){const Q=mt[Math.floor(mt.length*.45)],ke=ge+(h()<.5?1:-1)*(.45+h()*.55),Le=[Q[0]+Math.cos(ke)*(32+h()*34),Math.max(16,Q[1]-(28+h()*36)),Q[2]+Math.sin(ke)*(32+h()*34)],Ne=X(Q,Le,2,18);for(let dt=0;dt<Ne.length-1;dt++){const oa=dt/(Ne.length-1),ot=Ne[dt],Oa=Ne[dt+1];N(ot[0],ot[1],ot[2],Oa[0],Oa[1],Oa[2],4.4*E*(1-oa*.65),.9,Math.min(1,We+.18+oa*.35))}}Ie++}for(;n<he;)N(0,-999,0,0,-999,0,0,0,0);Ua.needsUpdate=!0,ie.needsUpdate=!0,St.needsUpdate=!0}y.audio?.onLightning?.(j,M+e,F,f,B.hasBolt,B.cls,{gx:s,gz:U,isSecondary:!1})}function ka(W,O){Ca(W,O),B.cd=1.4+h()*1.8}function da(W,O){if(!(O>.22||p.stormT>.06||p.wxMode===3||B.t<B.dur)){P.uFlash.value=0,$.uFlash2.value=0,jt.visible=!1,ea.visible=!1;return}if(B.t<B.dur){B.t+=W;let a=0;for(const o of B.peaks){const T=B.t-o;T>=0&&(a=Math.max(a,Math.exp(-T*(B.cls===0?10:15))))}const t=.62+.38*Math.abs(Math.sin(P.uTime.value*38+B.flickPh));P.uFlash.value=a*t*B.lInt*(.66+.4*Math.max(p.stormT,O*.78)),$.uBoltAge.value=Math.min(1,B.t/Math.max(B.dur,.05)),jt.visible=B.hasBolt&&a>.05,Pt.uniforms.uBoltOp.value=Math.min(2.35,a*t*(.9+B.lInt*.62)),ea.visible=B.hasBolt&&a>.025}else P.uFlash.value*=Math.exp(-W*12),jt.visible=!1,Pt.uniforms.uBoltOp.value=0,ea.visible=B.hasBolt&&P.uFlash.value>.03,(O>.22||p.stormT>.06||p.wxMode===3)&&(B.cd-=W,B.cd<=0&&(Ca(),B.cd=p.wxMode===3||p.stormT>.35?.85+h()*1.75:5.5+h()*9));if(te.t<te.dur){te.t+=W;let a=0;for(const o of te.peaks){const T=te.t-o;T>=0&&(a=Math.max(a,Math.exp(-T*11)))}const t=.6+.4*Math.abs(Math.sin(P.uTime.value*34+te.flickPh));$.uFlash2.value=a*t*te.lInt*(.62+.4*Math.max(p.stormT,O*.78))}else $.uFlash2.value*=Math.exp(-W*10),(O>.25||p.stormT>.15||p.wxMode===3)&&(te.cd-=W,te.cd<=0&&(pa(),te.cd=p.wxMode===3||p.stormT>.35?.75+h()*1.65:4.8+h()*8))}function aa(W){const{CAM:O,GRADE:x,bloom:a,timeEl:t}=y;p.realtime&&!y.state.PLAY&&(p.hour=Ya(),t.value=p.hour);const o=Sa(W);p.anyRain=o.anyRain,p.camRain=o.camRain;const T=p.wxMode===1?0:p.wxMode===3?Math.min(.95,.78+o.camRain*.17):p.wxMode===2?Math.min(.8,.56+o.camRain*.24):Math.min(.42,o.camRain*.3+o.anyRain*.12),S=p.wxMode===1?2.2:1.15;p.rainT+=(T-p.rainT)*Math.min(1,W*S),p.stormT+=((p.storm||0)-p.stormT)*Math.min(1,W*S),$.uStormK.value=Math.min(1,Math.max(p.stormT,(o.anyStorm||0)*.78));const _=p.wxMode===1?0:p.wxMode===3?1:p.wxMode===2?.88:Math.min(.75,o.anyRain*.7);$.uOvercastK.value+=(_-$.uOvercastK.value)*Math.min(1,W*1.45);const M=p.wxMode===1?0:p.wxMode===3?Math.min(.95,v.smoothstep(p.stormT,.06,.75)*.9+v.smoothstep(p.rainT,.45,.92)*.08):p.wxMode===2?v.smoothstep(p.rainT,.42,.9)*.34:Math.min(.86,v.smoothstep(o.anyStorm||0,.32,.92)*.78+v.smoothstep(p.rainT,.5,.92)*.16),L=M>P.uStormDark.value?.55:.75;P.uStormDark.value+=(M-P.uStormDark.value)*Math.min(1,W*L),P.uHour.value=p.hour,da(W,o.anyStorm);const l=p.rainT,f=(p.hour-6)/12*Math.PI,c=Math.sin(f),b=Math.cos(f),D=-.72,e=Je[0].set(b,c*Math.cos(D),c*Math.sin(D)).normalize();if(be.sunAzimuth!=null||be.sunElevation!=null){const ne=be.sunAzimuth!=null?v.degToRad(be.sunAzimuth):Math.atan2(e.z,e.x),Be=be.sunElevation!=null?v.degToRad(be.sunElevation):Math.asin(v.clamp(e.y,-1,1));e.set(Math.cos(Be)*Math.cos(ne),Math.sin(Be),Math.cos(Be)*Math.sin(ne)).normalize()}const i=e.y,u=1-v.smoothstep(i,-.22,.12),z=4*u*(1-u),w=v.smoothstep(i,-.04,.2),A=v.smoothstep(p.hour,14,15.6),C=(1-v.smoothstep(i,.02,.56))*(1-A),d=(1-v.smoothstep(i,.02,.48))*A,r=Math.min(1,C*.92+d*1.12),R=v.smoothstep(p.hour,5.4,7.2)*(1-v.smoothstep(p.hour,8.6,10.2)),j=w*(1-Math.min(1,C+d))*(1-u),F=Je[1].copy(e).negate();if(be.moonAzimuth!=null||be.moonElevation!=null){const ne=be.moonAzimuth!=null?v.degToRad(be.moonAzimuth):Math.atan2(F.z,F.x),Be=be.moonElevation!=null?v.degToRad(be.moonElevation):Math.asin(v.clamp(F.y,-1,1));F.set(Math.cos(Be)*Math.cos(ne),Math.sin(Be),Math.cos(Be)*Math.sin(ne)).normalize()}const g=(ne,Be=.085)=>{const zt=Math.max(0,ne);return zt>Be*2.6?zt:Math.sqrt(zt*zt+Be*Be)},H=Je[4].set(e.x,g(e.y,.085),e.z).normalize(),K=Je[2].set(F.x,g(F.y,.11),F.z).normalize(),s=v.smoothstep(u,.35,.9),U=s>=.5,n=Je[3].copy(U?K:H);De.sunDir.copy(e),De.moonDir.copy(F);const N=v.smoothstep(e.y,-.14,.06)*(1-l*.96),X=v.smoothstep(F.y,-.14,.06)*v.smoothstep(u,.06,.45)*(1-l*.92);De.sunCoreMat.uniforms.uVis.value=N,De.sunHaloMat.uniforms.uVis.value=0,De.moonCoreMat.uniforms.uVis.value=X,De.moonHaloMat.uniforms.uVis.value=0,De.sunGroup.visible=N>.01,De.moonGroup.visible=X>.01,P.uNight.value=u,P.uSunDir.value.copy(n);const E=Math.max(i,.03),q=Math.asin(Math.min(1,E))*57.2958,ae=1/(E+.15*Math.pow(q+3.885,-1.253)),G=.016+l*.042,Ie=Math.exp(-ae*(.046+G)),de=Math.exp(-ae*(.096+G)),re=Math.exp(-ae*(.205+G)),We=Math.max(Ie,.08),ge=va[0].setRGB(Ie/We,Math.pow(de/We,.76),Math.pow(re/We,.58),Qt),_e=(1-v.smoothstep(i,.01,.22))*(1-A),je=(1-v.smoothstep(i,.01,.2))*A,Tt=v.smoothstep(p.hour,11.8,12.6)*(1-v.smoothstep(p.hour,14.2,15.2))*w,mt=v.smoothstep(P.uSmog.value,.12,.26)*(1-$.uOvercastK.value)*(1-l),Q=Ee.setRGB(1,.992-.018*mt,.982-.052*mt,Qt);j>.01&&ge.lerp(Q,j*.82),Tt>.01&&ge.lerp(Q,Tt*.82),C*w>.01&&ge.lerp(Ee.setRGB(1,.885,.7,Qt),C*w*.56),R>.01&&ge.lerp(Ee.setRGB(1,.905,.745,Qt),R*.44),_e*w>.01&&ge.lerp(Ee.setRGB(1,.785,.545,Qt),_e*w*.42),d*w>.01&&ge.lerp(Ee.setRGB(1,.885,.715,Qt),d*w*.4),je*w>.01&&ge.lerp(Ee.setRGB(1,.74,.49,Qt),je*w*.48),ue.color.copy(ge).lerp(ma,s);const ke=v.smoothstep(i,.005,.075),Le=(8.65*(.8+.2*Math.min(1,de/.82))+1.55*d+1.2*C+.35*Tt)*w*ke*(1-l*.76)*(1+.08*(1-l)),Ne=1-.2*w*(1-l)*(1-u),dt=1-v.smoothstep(s,.06,.48),oa=v.smoothstep(s,.52,.92);ue.intensity=U?.58*(1-l*.52)*oa:Le*dt,ue.userData.dir=n,P.uSunCol.value.copy(ue.color).multiplyScalar(ue.intensity*.245);const ot=va[1].setRGB(.09+.04*(1-re)-.02*d,.36+.16*de-.1*d,.86+.1*re-.06*d,Qt).lerp(fa,l*.78),Oa=va[2].setRGB(.5+.32*d+.22*C,.72+.1*de-.14*d-.04*C,.94-.3*d-.18*C,Qt).lerp(V,l*.78),it=va[3].copy(ot).lerp(Oa,.34).lerp(ct,u).lerp(Zt,z*.78),st=P.uCel.value,ba=U?K:H,Re=Ha.set(-ba.x,Math.max(.22,.32),-ba.z).normalize();Se.position.copy(Re).multiplyScalar(1e3),Se.target.position.set(0,0,0),Se.color.copy(it).lerp(Ee.setRGB(.56,.76,1,Qt),.48*w*(1-l)).lerp(Xa,s*.82);const Ue=P.uStormDark.value||0,xa=1-Ue*(1-u)*.56;Se.intensity=v.lerp(.14*w*(1-l*.32)+l*.11,.062,s)*xa*(1-st*.85),Ge.color.copy(it).lerp(Ee.setRGB(.76,.86,.98,Qt),.24*w*(1-l)).lerp(ct,Ue*(1-u)*.52),Ge.groundColor.copy(ze).lerp(Ee.setRGB(.6,.56,.5,Qt),.58*w*(1-l*.65)).lerp(Ee.setRGB(.18,.21,.25,Qt),l*.62*w).lerp(ta,Math.max(u,Ue*.65)),Ge.intensity=((.26+.05*l)*(1-u*.78)*Ne*xa+u*.06+z*.14)*(1-st*.85),P.uAmbCol.value.copy(Ge.color).multiplyScalar((.28*(1-u*.7)*(1-l*.22)+l*.06)*Ne*xa),Ve.environmentIntensity=(.62*w*Ne+.48*z+.17*u)*(1-l*.44)*(1-Ue*(1-u)*.48)*(1-st*.96);const ft=va[4].copy(Oa).lerp(ge,(.2*d+.16*C)*w).lerp(bt,u).lerp(at,z*.54),ia=va[5].copy(ft).lerp(ot,.28*(1-u)).lerp(Ba,u*.45).lerp(o0,z*.35);Ve.fog.color.copy(ft),Ve.fog.near=110+l*55;const Ft=4e-4+.0016*r*w+.014*l,sa=(.072+.024*r*w)*(1-u*.35)+.095*l;P.uFogFar._baseX=Ft,P.uFogFar._baseY=sa,P.uFogFar.value.set(Ft,sa,st),P.uFogFarCol.value.copy(ia),P.uFogMie.value.copy(ge).multiplyScalar((.09+.11*r)*w*(1-l*.8)),Te.setClearColor(Ee.copy(ia).lerp(ot,.28*w*(1-l)).multiplyScalar(.88));const i0=va[6].copy(ot).lerp(Rt,u).lerp(Kt,z*.68);P.uSkyZenCol.value.copy(i0),P.uSkyHorCol.value.copy(ft),P.uMoonK.value=s,P.uOvercast.value=l,tt.uniforms.uZen.value.copy(i0),tt.uniforms.uHor.value.copy(ft),tt.uniforms.uGnd.value.copy(Da).lerp(qa,u),tt.uniforms.uSun.value.copy(n),tt.uniforms.uSunTrue.value.copy(e),tt.uniforms.uMoon.value.copy(F),tt.uniforms.uSunC.value.copy(ue.color).multiplyScalar((1-u)*(1-l)*1.45),tt.uniforms.uNightS.value=u,tt.uniforms.uWarmS.value=r*w*(1-u),tt.uniforms.uCityC.value.copy(Xa).multiplyScalar(.75+.4*l),tt.uniforms.uSkyl.value.copy(ia).multiplyScalar(.62).lerp(Ra,.3).lerp(kt,u);const wt=1.06+u*0-l*.05+.04*(d+C*.85)*(1-u)*(1-l*.75),s0=.78+u*.22+.06*r*(1-u);Te.toneMappingExposure=v.lerp(wt,s0,st),x.uniforms.uExp.value=Te.toneMappingExposure;{const ne=.82*w*(1-l*.62),Be=.12+.28*l,zt=.08+.1*l,le=Math.max(ue.color.r,ue.color.g,ue.color.b,.001),ye=ue.color.r/le*ne+it.r*Be+ft.r*zt,Ce=ue.color.g/le*ne+it.g*Be+ft.g*zt,$e=ue.color.b/le*ne+it.b*Be+ft.b*zt,He=Math.max(.2126*ye+.7152*Ce+.0722*$e,.001),Xe=Math.min(.16,(.14-.06*j*(1-l)-.04*r*w)*(1-u*.45)+.1*z)*(1-st),Ye=Ta=>v.clamp(v.lerp(1,He/Math.max(Ta,.001),Xe),.88,1.18),oe=Ye(ye),ht=Ye(Ce),Me=Ye($e),Ht=.2126*oe+.7152*ht+.0722*Me;x.uniforms.uWB.value.set(oe/Ht,ht/Ht,Me/Ht)}const S0=Math.min(1,d+C*.78)*w*(1-u)*(1-l),Qe=v.lerp(.18,.24,S0)*(1-l*.45),F0=.3+l*.1,f0=v.lerp(Qe,F0,Math.max(u,Ue*.85)),P0=v.lerp(v.lerp(1.38,1.12,S0),.96-l*.12,u),D0=.78+r*.12*(1-u)+u*.18;a.exp=Te.toneMappingExposure,a.strength=v.lerp(f0,.18+r*.08*(1-u)+u*.34,st)+P.uFlash.value*.22,a.threshold=v.lerp(P0,.9-u*.26,st),a.radius=v.lerp(D0,.85,st),!!y.state._archMatSaved||(a.enabled=ve.bloomMips>0&&a.supported!==!1&&a.strength>.012),x.uniforms.uBloomStr.value=a.enabled&&a.supported!==!1?a.strength:0,m.emissiveIntensity=.05+u*2.8,x.uniforms.uWarm.value=S0,P.uWet.value+=((p.camRain>.25?1:0)-P.uWet.value)*Math.min(1,W*(p.camRain>.25?.38:.055)),P.uHeat.value=ve.mobileShader?0:j*(1-l)*Math.max(0,1-P.uWet.value*1.25)*(1-u),ko({day:w,night:u,rain:l,stormDark:P.uStormDark.value||0,midday:j,sinE:i},wa),P.uSunHeatGlow.value=wa.glow*(1-st),P.uSunHeatWarp.value=wa.warp;{const ne=P.uWind.value,Be=ne.z,zt=1/(1+Math.max(0,Be-.7)*.55),le=R*(1-l);P.uSmog.value=(.22+.06*d+.2*le)*(1-l*.8)*(1-u*.55)*zt;const ye=v.lerp(v.lerp(36,46,j)-12*le,24,u);P.uSmogP.value.x=ye,P.uSmogP.value.y=ye*7;const Ce=P.uSmogAdv.value,$e=2.4*Be;Ce.x=(Ce.x+ne.x*$e*W)%2e4,Ce.y=(Ce.y+ne.y*$e*W)%2e4,Ce.z=ne.x*140*Math.min(1.5,Be),Ce.w=ne.y*140*Math.min(1.5,Be);const He=R*(1-u),Xe=j,Ye=d*(1-u),oe=u,ht=He+Xe+Ye+oe,Me=P.uSmogCol.value;ht>.001?Me.set((.9*He+.88*Xe+.88*Ye+.42*oe)/ht,(.86*He+.85*Xe+.83*Ye+.36*oe)/ht,(.8*He+.78*Xe+.74*Ye+.32*oe)/ht,u*(1-l*.5)):Me.set(.66,.58,.47,u*(1-l*.5))}P.uSteam.value=0,P.uFlash.value>.01&&(Se.intensity+=P.uFlash.value*1.2,Ge.intensity+=P.uFlash.value*.44);const Xt=p.anyRain||0;P.uRainOn.value=Math.min(1.35,Xt),ua.visible=Xt>.02,Bt.visible=ua.visible&&O.cur.zoom>1.6,ce.init||me(0,P.uTime.value||0,!0),$.uSunTrue.value.copy(e),$.uMoonTrue.value.copy(F),$.uTodPhase.value.set(C*w,d*w,z,u);{const ne=be,Be=Je[5].copy(H),zt=F.y,le=Je[6].copy(K),ye=s,Ce=Je[7].copy(Be).lerp(le,ye);Ce.y+=Math.sin(ye*Math.PI)*.18,Ce.lengthSq()<1e-4?Ce.set(0,1,0):Ce.normalize(),P.uClSun.value.copy(Ce);const $e=e.y,He=$e<-.04?Math.max(0,1+$e/.28):.76+.34*v.smoothstep($e,0,.65),Xe=zt<-.04?Math.max(0,1+zt/.28):.6+.65*v.smoothstep(zt,.04,.72),Ye=1-.38*Math.sin(ye*Math.PI),oe=ne.sunIntensity??1,ht=ne.moonIntensity??1,Me=Math.max(ue.color.r,ue.color.g,ue.color.b,.001),Ht=ue.color.r/Me,Ta=ue.color.g/Me,za=ue.color.b/Me,lt=C*w*(1-u),xt=d*w*(1-u),la=(1.56+.48*xt+.3*lt)*oe*He*Ye;let Wt=Ht*la,Lt=Ta*la,Nt=za*la;lt>.01&&(Wt=v.lerp(Wt,2.04*oe*He,lt*.5),Lt=v.lerp(Lt,1.48*oe*He,lt*.5),Nt=v.lerp(Nt,.94*oe*He,lt*.5)),xt>.01&&(Wt=v.lerp(Wt,2.48*oe*He,xt*.64),Lt=v.lerp(Lt,1.18*oe*He,xt*.64),Nt=v.lerp(Nt,.48*oe*He,xt*.64)),z>.01&&(Wt=v.lerp(Wt,1.32*oe,z*.46),Lt=v.lerp(Lt,.6*oe,z*.46),Nt=v.lerp(Nt,.72*oe,z*.46));const ra=Xe*ht*Ye,rt=.52*ra,ja=.68*ra,C0=1.15*ra;let Ja=v.lerp(Wt,rt,ye),l0=v.lerp(Lt,ja,ye),r0=v.lerp(Nt,C0,ye);const M0=$.uOvercastK.value||0,Fa=Math.min(1,Math.max(l*1.45,M0*.78)),h0=1-p.stormT*v.lerp(.28,.12,u)-Fa*v.lerp(.32,.12,u),Yt=.299*Ja+.587*l0+.114*r0,p0=Fa*.62*(1-u*.65);$.uClLCol.value.set(v.lerp(Ja,Yt,p0)*h0,v.lerp(l0,Yt,p0)*h0,v.lerp(r0,Yt,p0)*(1-p.stormT*v.lerp(.24,.08,u)-Fa*v.lerp(.3,.1,u)));let Va=v.lerp(.32,.28,xt),Ea=v.lerp(.46,.25,xt),Ia=v.lerp(.76,.52,xt);Va=v.lerp(Va,.36,lt*.5),Ea=v.lerp(Ea,.46,lt*.5),Ia=v.lerp(Ia,.76,lt*.5),Va=v.lerp(Va,.15,z*.7),Ea=v.lerp(Ea,.17,z*.7),Ia=v.lerp(Ia,.36,z*.7);const Wa=.75+.35*Xe;Va=v.lerp(Va,.105*Wa,u),Ea=v.lerp(Ea,.145*Wa,u),Ia=v.lerp(Ia,.305*Wa,u);const b0=.299*Va+.587*Ea+.114*Ia,T0=Fa*.78*(1-u*.65),z0=(1-p.stormT*v.lerp(.32,.12,u))*(1-Fa*v.lerp(.24,.08,u));$.uClAmbT.value.set(v.lerp(Va,b0*.97,T0)*z0,v.lerp(Ea,b0*.99,T0)*z0,v.lerp(Ia,b0*1.03,T0)*z0);let Qa=v.lerp(.36,.54,xt),$a=v.lerp(.42,.3,xt),e0=v.lerp(.54,.24,xt);Qa=v.lerp(Qa,.48,lt*.55),$a=v.lerp($a,.43,lt*.55),e0=v.lerp(e0,.42,lt*.55),Qa=v.lerp(Qa,.24,z*.65),$a=v.lerp($a,.16,z*.65),e0=v.lerp(e0,.24,z*.65),Qa=v.lerp(Qa,.135,u),$a=v.lerp($a,.096,u),e0=v.lerp(e0,.074,u);const W0=.299*Qa+.587*$a+.114*e0,L0=Fa*.84*(1-u*.7),N0=(1-p.stormT*v.lerp(.46,.12,u))*(1-Fa*v.lerp(.38,.1,u));$.uClAmbB.value.set(v.lerp(Qa,W0*.96,L0)*N0,v.lerp($a,W0*.98,L0)*N0,v.lerp(e0,W0*1.03,L0)*N0);let n0=v.lerp(.58,.98,xt),u0=v.lerp(.72,.54,xt),c0=v.lerp(.92,.34,xt);n0=v.lerp(n0,.86,lt*.6),u0=v.lerp(u0,.72,lt*.6),c0=v.lerp(c0,.62,lt*.6),n0=v.lerp(n0,.34,z*.65),u0=v.lerp(u0,.24,z*.65),c0=v.lerp(c0,.42,z*.65),n0=v.lerp(n0,.095*Wa,u),u0=v.lerp(u0,.135*Wa,u),c0=v.lerp(c0,.28*Wa,u),$.uClHazeCol.value.set(n0,u0,c0).multiplyScalar(ne.haze),ne._liveLight&&(ne._liveLight.body=ye>.5?"moon":"sun",ne._liveLight.azDeg=+v.radToDeg(Math.atan2(Ce.z,Ce.x)).toFixed(1),ne._liveLight.elDeg=+v.radToDeg(Math.asin(v.clamp(Ce.y,-1,1))).toFixed(1),ne._liveLight.sunAzDeg=+v.radToDeg(Math.atan2(e.z,e.x)).toFixed(1),ne._liveLight.sunElDeg=+v.radToDeg(Math.asin(v.clamp(e.y,-1,1))).toFixed(1),ne._liveLight.moonAzDeg=+v.radToDeg(Math.atan2(F.z,F.x)).toFixed(1),ne._liveLight.moonElDeg=+v.radToDeg(Math.asin(v.clamp(F.y,-1,1))).toFixed(1),ne._liveLight.intensity=+(ye>.5?ra:la).toFixed(3),ne._liveLight.nightExposure=v.clamp(ne.nightExposure??.4,.3,.5)),$.uCloudCol.value.setRGB(Ht,Ta,za).lerp(Ee.copy(it),.1).multiplyScalar(1.12).lerp(Ee.setRGB(.6,.38,.52),z*.72).lerp(Ee.setRGB(.24*Wa,.33*Wa,.54*Wa),u),$.uShadeCol.value.copy(ft).lerp(i0,.35).multiplyScalar(.68).addScalar(.12).lerp(Ee.setRGB(.14,.16,.32),z*.8).lerp(Ee.setRGB(.06,.09,.16),u),p.stormT>.05&&($.uCloudCol.value.multiplyScalar(1-p.stormT*.24),$.uShadeCol.value.multiplyScalar(1-p.stormT*.28))}const It=performance.now(),ga=Math.round(p.hour*10)+"|"+Math.round(l*8)+"|"+(st>.5?1:0)+"|"+Math.round((P.uSmog.value||0)*6)+"|"+(be.sunAzimuth??"")+"|"+(be.sunElevation??"");if(!p.key)p.key=ga,p.pendingKey=ga,p.chgT=It,p.lastEnvT=It,p.lastEnvH=p.hour,p.lastEnvR=l,ut();else if(ga!==p.key){p.pendingKey!==ga&&(p.pendingKey=ga,p.chgT=It);const ne=It-(p.lastEnvT||0),Be=It-(p.chgT||0)>=110&&ne>=110,zt=ne>=260&&(Math.abs(p.hour-(p.lastEnvH||0))>=.22||Math.abs(l-(p.lastEnvR||0))>=.2);(Be||zt)&&(p.key=ga,p.lastEnvT=It,p.lastEnvH=p.hour,p.lastEnvR=l,ut())}return{L:n}}function pt(){}const ce={init:!1,ang:Math.atan2(-.97,.24),spd:.26,gust:.22,lastBlendAng:-999},Ga=Math.atan2(.94,-.34),qt=Math.atan2(-.97,.24),Ma=Math.atan2(Math.sin(Ga-qt),Math.cos(Ga-qt));function me(W,O,x=!1){const a=p.hour,t=Math.max(p.camRain||0,(p.anyRain||0)*.55),o=p.stormT||0,T=v.smoothstep(a,8.8,12)*(1-v.smoothstep(a,17.4,20.6)),S=Math.exp(-Math.pow((a-14.5)/2.5,2)),_=v.smoothstep(a,4.8,6.4)*(1-v.smoothstep(a,8.2,10)),M=1-v.smoothstep(a,5.5,8.5)*(1-v.smoothstep(a,19.5,22)),L=qt+Ma*T+.18*Math.sin(O*.013)+.08*Math.sin(O*.041+1),l=.24-.06*M-.03*_+.48*T+.42*S,f=Math.min(3.1,l*(1+t*1.25+o*1.15)+t*.35+o*.65),c=v.clamp(.16+.3*T+.3*S-.04*M+t*.42+o*.58,.14,1.48),b=v.clamp(t*.85+o*.55,0,1.25);if(x||!ce.init)ce.init=!0,ce.ang=L,ce.spd=f,ce.gust=c,ce.rainLoad=b;else if(W>0){const z=1-Math.exp(-W*2.4);let w=L-ce.ang;w=Math.atan2(Math.sin(w),Math.cos(w)),ce.ang+=w*z,ce.spd+=(f-ce.spd)*z,ce.gust+=(c-ce.gust)*z,ce.rainLoad=(ce.rainLoad||0)+(b-(ce.rainLoad||0))*(1-Math.exp(-W*1.6))}const D=Math.cos(ce.ang),e=Math.sin(ce.ang),i=ce.spd;P.uWind.value.set(D,e,i),Ke.blend&&(x||Math.abs(ce.ang-ce.lastBlendAng)>.0025)&&(ce.lastBlendAng=ce.ang,Ke.blend(ce.ang));const u=2.8+6.4*Math.min(i,2.8);if(P.uWindMeta.value.set(u,ce.gust,i,ce.rainLoad||0),W>0){const z=P.uWindAdv.value;z.x+=D*u*W,z.y+=e*u*W,z.z+=D*u*1.38*W,z.w+=e*u*1.38*W;const w=P.uWindPh.value,A=Math.min(i,2.5),C=6283.1853;w.x=(w.x+W*(.68+.72*Math.min(i,2.2)))%C,w.y=(w.y+W*(1.18+1.18*A))%C,w.z=(w.z+W*(2.05+2.45*A))%C,w.w=(w.w+W*(2.55+3.25*A))%C}}Object.assign(y,{CELESTIAL:De,ENV:p,RAIN_CELLS:qe,SKY_UNI:se,STORM:B,_cTmp:Ee,_cVolMul:ha,fillL:Se,getWibHour:Ya,hemi:Ge,placeRim:pt,rainAtJS:Vt,rimL:Dt,setWxMode:Ae,skyDome:Mt,stepWindClock:me,sun:ue,triggerStrike:Ca,triggerStrikeAt:ka,updateSky:aa})}function Lo(y,he=64){if(!y?.capabilities?.isWebGL2||typeof $0!="function")return null;let ve=null;try{ve=new $0(he,he,he,{format:E0,type:y0,minFilter:Oe,magFilter:Oe,wrapS:A0,wrapT:A0,depthBuffer:!1,stencilBuffer:!1,generateMipmaps:!1}),ve.texture.wrapS=A0,ve.texture.wrapT=A0,ve.texture.wrapR=A0,ve.texture.minFilter=Oe,ve.texture.magFilter=Oe,ve.texture.generateMipmaps=!1;const xe=new fe({depthTest:!1,depthWrite:!1,blending:t0,uniforms:{uZ:{value:.5/he}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`
        uniform float uZ;
        varying vec2 vUv;
        float _h3t(vec3 i, float per, float sd){
          vec3 q = mod(floor(i), per);
          vec3 p3 = fract((q + vec3(sd * 1.37, sd * 2.13, sd * 0.79)) * 0.1031);
          p3 += dot(p3, p3.zyx + 31.32);
          return fract((p3.x + p3.y) * p3.z);
        }
        float _vnTile(vec3 uvw, float per, float sd){
          vec3 x = uvw * per;
          vec3 i = floor(x), f = fract(x);
          f = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
          return mix(
            mix(mix(_h3t(i, per, sd), _h3t(i + vec3(1.0, 0.0, 0.0), per, sd), f.x),
                mix(_h3t(i + vec3(0.0, 1.0, 0.0), per, sd), _h3t(i + vec3(1.0, 1.0, 0.0), per, sd), f.x), f.y),
            mix(mix(_h3t(i + vec3(0.0, 0.0, 1.0), per, sd), _h3t(i + vec3(1.0, 0.0, 1.0), per, sd), f.x),
                mix(_h3t(i + vec3(0.0, 1.0, 1.0), per, sd), _h3t(i + vec3(1.0, 1.0, 1.0), per, sd), f.x), f.y),
            f.z
          );
        }
        void main(){
          vec3 uvw = vec3(vUv, uZ);
          float r = _vnTile(uvw, 8.0, 11.0);
          float g = _vnTile(uvw, 8.0, 29.0);
          float b = _vnTile(uvw, 8.0, 47.0);
          float b1 = abs(2.0 * _vnTile(uvw, 8.0, 71.0) - 1.0);
          float b2 = abs(2.0 * _vnTile(uvw, 16.0, 97.0) - 1.0);
          float a = clamp((0.44 * b1 + 0.11 * b2) / 0.55, 0.0, 1.0);
          gl_FragColor = vec4(r, g, b, a);
        }`}),be=new xo(-1,1,1,-1,0,1),k=new Za(2,2),h=new _0;h.add(new na(k,xe));const pe=y.getRenderTarget(),et=y.getActiveCubeFace(),Ze=y.getActiveMipmapLevel(),J=y.autoClear;y.autoClear=!1;for(let P=0;P<he;P++)xe.uniforms.uZ.value=(P+.5)/he,y.setRenderTarget(ve,P),y.render(h,be);return y.setRenderTarget(pe,et,Ze),y.autoClear=J,k.dispose(),xe.dispose(),ve}catch(xe){return ve&&ve.dispose(),console.warn("bakeCloudNoise3D fallback to analytic _vn3:",xe),null}}function Oo(y){const{ATLAS_N:he,CDBG:ve,CELESTIAL:xe,CELL:be,CFG:k,CLOUDS:h,CLOUD_OVL_U:pe,GLSL_COMMON:et,GPU:Ze,GREEN:J,JET_SPEC:P,LAMPS:Ke,MOBILE:Ua,MODB:ie,PEDS:St,REV_Z:nt,SX0:_t,SX1:gt,SZ0:Pt,SZ1:jt,TMAT:$,TRAINS:ea,TREES:Fe,U:m,VEH:ua,aoCam:Te,boltMesh:Ve,cloudMesh:Bt,cloudU:ee,cloudVeilMesh:ue,cloudVeilU:Se,contrailMesh:Dt,flashBeam:Ge,grassU:Ct,hj:se,inView:_a,leafAtlas:ya,patch:tt,rain:Mt,renderer:De,scene:Pa,trainAt:yt}=y,Ot=!k.mobileUltra&&Ze.colorBufferHalfFloat?so:y0,ca=nt?eo:yo,ut=new Gt(innerWidth,innerHeight,{type:Ot,samples:k.msaa,depthTexture:new go(innerWidth,innerHeight,ca)});ut.depthTexture.minFilter=R0,ut.depthTexture.magFilter=R0;const p=new wo(De,new Gt(innerWidth,innerHeight,{type:Ot,samples:0,depthBuffer:!1}));p.setPixelRatio(k.dpr),p.setSize(innerWidth,innerHeight);const va=p.swapBuffers.bind(p);p.swapBuffers=function(){if(this.readBuffer===ut||typeof Vt<"u"&&Vt?.hist&&(this.readBuffer===Vt.hist[0]||this.readBuffer===Vt.hist[1])){const x=this.writeBuffer;this.readBuffer=x,this.writeBuffer=x===this.renderTarget1?this.renderTarget2:this.renderTarget1;return}va()};class Je extends v0{constructor(){super(),this.needsSwap=!1,this.rt=new Gt(128,128,{format:E0,type:y0,minFilter:Oe,magFilter:Oe,wrapS:to,wrapT:to,depthBuffer:!1,stencilBuffer:!1,generateMipmaps:!1}),this.mat=new fe({depthTest:!1,depthWrite:!1,blending:t0,uniforms:{uMapXf:m.uMapXf,uCl:m.uCl,uClPtr:m.uClPtr,uClPtrRad:m.uClPtrRad,uRainCell:m.uRainCell,uRainOn:m.uRainOn,uWet:m.uWet,uOvercast:m.uOvercast,uWind:m.uWind},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`
        uniform vec4 uMapXf;
        uniform vec4 uCl[12]; uniform vec4 uClPtr; uniform float uClPtrRad;
        uniform vec4 uRainCell[8]; uniform float uRainOn, uWet, uOvercast; uniform vec3 uWind;
        varying vec2 vUv;
        float _rainA(vec2 xz){
          if (uRainOn < 0.005) return 0.0;
          float r = 0.0;
          for (int i = 0; i < 8; i++) {
            vec4 c = uRainCell[i];
            if (c.w <= 0.005) continue;
            float d = length(xz - c.xy) / max(c.z, 1.0);
            r = max(r, c.w * (1.0 - smoothstep(0.28, 1.12, d)));
          }
          return r;
        }
        float _anvilA(vec2 xz){
          if (uRainOn < 0.005) return 0.0;
          float o = 0.0;
          for (int i = 0; i < 8; i++) {
            vec4 c = uRainCell[i];
            if (c.w <= 0.005) continue;
            float d = length(xz - c.xy) / max(c.z * 1.68, 1.0);
            o = max(o, clamp(c.w, 0.0, 1.15) * (1.0 - smoothstep(0.22, 1.05, d)));
          }
          return clamp(o, 0.0, 1.0);
        }
        void main(){
          vec2 xz = uMapXf.xy + vUv * uMapXf.zw;
          float cs = 0.0;
          for (int i = 0; i < 12; i++) {
            vec4 c = uCl[i];
            if (c.w <= 0.001) continue;
            float d = length(xz - c.xy) / max(c.z, 1.0);
            cs = max(cs, c.w * (1.0 - smoothstep(0.16, 1.04, d)));
          }
          if (uClPtr.w > 0.02 && cs > 0.001) {
            float pr = max(uClPtrRad, 14.0);
            float hole = smoothstep(pr * 0.30, pr * 1.15, length(xz - uClPtr.xz));
            cs *= mix(1.0, hole, uClPtr.w * 0.85);
          }
          float rNow = _rainA(xz);
          float anvil = _anvilA(xz);
          /* ovLoc strictly tracks storm/rain canopy + global overcast (zero impact on dry fair-weather cumulus in Cerah!) */
          float ovLoc = clamp(max(anvil * 0.98, uOvercast * 0.92), 0.0, 1.0);
          float wet = 0.0;
          if (uRainOn >= 0.005 || uWet >= 0.005 || uOvercast >= 0.50) {
            vec2 wDir = normalize(uWind.xy + vec2(1e-4, 0.0));
            float rWake = _rainA(xz + wDir * 88.0) * 0.72;
            float ovDamp = smoothstep(0.52, 0.90, uOvercast) * 0.34;
            wet = clamp(max(max(max(rNow * 1.25, rWake), uWet * 0.12), ovDamp), 0.0, 1.0);
          }
          gl_FragColor = vec4(clamp(cs, 0.0, 1.0), wet, clamp(rNow * 0.5, 0.0, 1.0), ovLoc);
        }`}),this.q=new Ut(this.mat),this._lastT=-1e9}setSize(){}render(a){const t=performance.now(),o=m.uClPtr.value.w>=.02?50:125;if(m.uWeatherLUT.value&&t-this._lastT<o)return;this._lastT=t;const T=a.autoClear;a.autoClear=!1,a.setRenderTarget(this.rt),this.q.render(a),a.autoClear=T,m.uWeatherLUT.value=this.rt.texture,m.uWeatherLUTOn.value=1}}const wa=new Je;p.addPass(wa);class Ee extends v0{constructor(a,t,o){super(),this.scene=a,this.camera=t,this.rt=o,this.needsSwap=!0,this.blitMat=new fe({depthTest:!1,depthWrite:!1,uniforms:{tCol:{value:null}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:"uniform sampler2D tCol; varying vec2 vUv; void main(){ gl_FragColor = texture2D(tCol, vUv); }"}),this.blitQ=new Ut(this.blitMat)}setSize(a,t){this.rt.setSize(a,t)}render(a,t){const o=a.autoClear;a.autoClear=!0,a.setRenderTarget(this.rt),a.clear(!0,!0,!1),a.render(this.scene,this.camera),this.lastCalls=a.info.render.calls,this.lastTris=a.info.render.triangles,a.autoClear=o;const T=!!(V?.enabled&&V.output!==O0.OUTPUT.Off),S=!!(ze?.enabled||Kt?.enabled&&m.uVolOn.value>=.5||Vt?.enabled||kt?.enabled),_=!!(Ra?.enabled&&(Dt&&Dt.visible||Mt.visible||Ve&&Ve.visible||Ge&&Ge.visible));if(!this.renderToScreen&&!T&&(S||!_)){this.rt.samples>0&&a.setRenderTarget(null),this.needsSwap=!1,p.readBuffer=this.rt,p.writeBuffer=p.renderTarget1;return}this.needsSwap=!0,this.blitMat.uniforms.tCol.value=this.rt.texture,a.setRenderTarget(this.renderToScreen?null:t),this.blitQ.render(a)}}const Ha=new Ee(Pa,y.state.cam,ut);p.addPass(Ha);const ma={rt:{texture:ut.depthTexture},enabled:!1,setSize(){}},fa=ma.rt.texture;let V=null,ct=null,Zt=null;k.ao&&!k.fastMobile&&(V=new O0(Pa,Te,innerWidth,innerHeight),V.updateGtaoMaterial({radius:4.8,distanceExponent:1.4,thickness:4.4,scale:1.35,samples:Math.max(4,k.gtaoSamples||6),distanceFallOff:1}),V.updatePdMaterial({lumaPhi:10,depthPhi:2.8,normalPhi:4,radius:5,rings:2,samples:Ze.tier>=3?6:4}),V.blendIntensity=.26,V.enabled=k.ao,V.output=O0.OUTPUT.Off,V.needsSwap=!1,p.addPass(V),V.setGBuffer(fa));const ze=k.fastMobile?{enabled:!1,uniforms:{uInvProj:{value:new Pe},uSunView:{value:new I(.4,.7,.5)},uProj:{value:new Pe},uCamWorld:{value:new Pe},uAmt:{value:1},uFocus:{value:.5},uBand:{value:k.tilt.band},uZoomG:m.uZoom,uMoonK:m.uMoonK,uSscsOn:{value:0},uGtaoInt:{value:0},uRes:{value:new we(1,1)}},setSize(){}}:new V0({uniforms:{tDiffuse:{value:null},tDepth:{value:null},tGtao:{value:null},uRes:{value:new we(innerWidth*k.dpr,innerHeight*k.dpr)},uGtaoHalfRes:{value:new we(Math.max(1,Math.round(innerWidth*k.dpr*.5)),Math.max(1,Math.round(innerHeight*k.dpr*.5)))},uGtaoInt:{value:0},uSscsOn:{value:1},uSunView:{value:new I(.4,.7,.5)},uProj:{value:new Pe},uInvProj:{value:new Pe},uCamWorld:{value:new Pe},uWeatherLUT:m.uWeatherLUT,uWeatherLUTOn:m.uWeatherLUTOn,uMapXf:m.uMapXf,uOvercast:m.uOvercast,uNight:m.uNight,uMoonK:m.uMoonK,uWet:m.uWet,uCel:m.uCel,uFrameJ:m.uFrameJ,uRevZ:m.uRevZ,uZoomG:m.uZoom,uAmt:{value:1},uFocus:{value:.5},uBand:{value:k.tilt.band}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
    uniform sampler2D tDiffuse, tDepth, tGtao, uWeatherLUT;
    uniform vec2 uRes, uGtaoHalfRes;
    uniform vec3 uSunView;
    uniform vec4 uMapXf;
    uniform mat4 uProj, uInvProj, uCamWorld;
    uniform float uNight, uMoonK, uWet, uOvercast, uWeatherLUTOn, uCel, uFrameJ, uRevZ, uZoomG, uAmt, uFocus, uBand, uGtaoInt, uSscsOn;
    varying vec2 vUv;
    vec3 viewPos(vec2 uv, float z){
      float nz = mix(z * 2.0 - 1.0, z, uRevZ);
      vec4 p = uInvProj * vec4(uv * 2.0 - 1.0, nz, 1.0);
      return p.xyz / p.w;
    }
    void main(){
      vec4 base = texture2D(tDiffuse, vUv);
      float z0 = texture2D(tDepth, vUv).r;
      if (uRevZ > 0.5 ? (z0 <= 0.00002) : (z0 > 0.9998)) { gl_FragColor = base; return; }
      float rW = 1.0 - uCel;
      bool doGtao = (uGtaoInt > 0.002 && rW > 0.01);
      float sunActive = 1.0 - smoothstep(0.08, 0.46, uMoonK);
      float dayK = uSscsOn > 0.5 ? (1.0 - smoothstep(0.45, 0.85, uNight)) * sunActive * (1.0 - max(uWet * 0.65, uOvercast * 0.82)) : 0.0;
      float cavZ = smoothstep(1.55, 2.55, uZoomG);
      /* Cavity is strictly close-up zoom-gated (NOT pointer-uFocus gated) -> zero white ridge outlines! */
      bool doCav = (uSscsOn > 0.5 && rW > 0.01 && cavZ > 0.005 && uAmt > 0.01);
      if (!doGtao && !doCav && dayK < 0.02) { gl_FragColor = base; return; }
      vec3 P0 = viewPos(vUv, z0);
      vec3 col = base.rgb;
      if (doGtao) {
        /* 4-tap depth-aware bilateral upsample of half-res R8 GTAO reusing P0 & uInvProj (zero extra passes!) */
        vec2 hr = max(uGtaoHalfRes, vec2(1.0));
        vec2 htx = 1.0 / hr;
        vec3 pX = viewPos(vUv + vec2(htx.x, 0.0), z0);
        float tol = max(1.2, abs(pX.x - P0.x) * 3.0);
        vec2 fpos = vUv * hr - 0.5;
        vec2 bUv = (floor(fpos) + 0.5) * htx;
        vec2 f = clamp(fract(fpos), 0.0, 1.0);
        vec2 u00 = clamp(bUv, vec2(0.001), vec2(0.999));
        vec2 u10 = clamp(bUv + vec2(htx.x, 0.0), vec2(0.001), vec2(0.999));
        vec2 u01 = clamp(bUv + vec2(0.0, htx.y), vec2(0.001), vec2(0.999));
        vec2 u11 = clamp(bUv + htx, vec2(0.001), vec2(0.999));
        float w00 = (1.0 - f.x) * (1.0 - f.y) * exp(-abs(viewPos(u00, texture2D(tDepth, u00).r).z - P0.z) / tol);
        float w10 = f.x * (1.0 - f.y) * exp(-abs(viewPos(u10, texture2D(tDepth, u10).r).z - P0.z) / tol);
        float w01 = (1.0 - f.x) * f.y * exp(-abs(viewPos(u01, texture2D(tDepth, u01).r).z - P0.z) / tol);
        float w11 = f.x * f.y * exp(-abs(viewPos(u11, texture2D(tDepth, u11).r).z - P0.z) / tol);
        float ws = w00 + w10 + w01 + w11;
        float ao = ws > 1e-4
          ? (texture2D(tGtao, u00).r * w00 + texture2D(tGtao, u10).r * w10 + texture2D(tGtao, u01).r * w01 + texture2D(tGtao, u11).r * w11) / ws
          : texture2D(tGtao, vUv).r;
        col *= mix(1.0, clamp(ao, 0.0, 1.0), uGtaoInt);
      }
      if (!doCav && dayK < 0.02) { gl_FragColor = vec4(col, base.a); return; }
      if (dayK >= 0.02 && uWeatherLUTOn > 0.5) {
        vec3 W0s = (uCamWorld * vec4(P0, 1.0)).xyz;
        vec2 wuv = (W0s.xz - uMapXf.xy) / uMapXf.zw;
        if (wuv.x >= 0.0 && wuv.x <= 1.0 && wuv.y >= 0.0 && wuv.y <= 1.0) {
          vec4 wlS = textureLod(uWeatherLUT, wuv, 0.0);
          dayK *= (1.0 - clamp(max(wlS.a * 0.94, wlS.b * 1.8), 0.0, 0.96));
        }
      }
      vec2 tx = 1.0 / max(uRes, vec2(1.0));
      vec2 uvR = clamp(vUv + vec2(tx.x, 0.0), vec2(0.001), vec2(0.999));
      vec2 uvL = clamp(vUv - vec2(tx.x, 0.0), vec2(0.001), vec2(0.999));
      vec2 uvU = clamp(vUv + vec2(0.0, tx.y), vec2(0.001), vec2(0.999));
      vec2 uvD = clamp(vUv - vec2(0.0, tx.y), vec2(0.001), vec2(0.999));
      float zR = texture2D(tDepth, uvR).r;
      float zL = texture2D(tDepth, uvL).r;
      float zU = texture2D(tDepth, uvU).r;
      float zD = texture2D(tDepth, uvD).r;
      vec3 Pr = viewPos(uvR, zR), Pl = viewPos(uvL, zL), Pu = viewPos(uvU, zU), Pd = viewPos(uvD, zD);
      vec3 dPx = abs(zR - z0) < abs(z0 - zL) ? (Pr - P0) : (P0 - Pl);
      vec3 dPy = abs(zU - z0) < abs(z0 - zD) ? (Pu - P0) : (P0 - Pd);
      vec3 cN = cross(dPx, dPy);
      if (dot(cN, cN) < 1e-10) { gl_FragColor = vec4(col, base.a); return; }
      vec3 N = normalize(cN);
      if (N.z < 0.0) N = -N;
      float pxM = max(length(dPx), length(dPy));
      if (doCav) {
        /* Pre-TAA Architectural Cavity reusing P0/Pr/Pl/Pu/Pd/N (zero extra depth taps, temporally stabilized by TAA!) */
        float pxMC = max(pxM, 1e-3);
        float lapN = (dot(N, Pr - P0) + dot(N, Pl - P0) + dot(N, Pu - P0) + dot(N, Pd - P0)) / pxMC;
        float maxDz = max(max(abs(Pr.z - P0.z), abs(Pl.z - P0.z)), max(abs(Pu.z - P0.z), abs(Pd.z - P0.z)));
        float minDz = min(min(abs(Pr.z - P0.z), abs(Pl.z - P0.z)), min(abs(Pu.z - P0.z), abs(Pd.z - P0.z)));
        float silK = 1.0 - smoothstep(mix(1.7, 2.5, cavZ), mix(4.2, 6.0, cavZ), maxDz / max(minDz + pxMC * 0.35, 1e-3));
        float cvx = clamp(-lapN * 0.9, 0.0, 1.0) * silK, ccv = clamp(lapN * 0.9, 0.0, 1.0) * silK;
        float dayG = (1.0 - smoothstep(0.35, 0.85, uNight)) * sunActive;
        float sunF = mix(0.35, 1.0, clamp(dot(N, uSunView), 0.0, 1.0)) * dayG + 0.30 * (1.0 - dayG);
        float cavPx = 1.0 - smoothstep(0.18, 0.46, pxM);
        /* Restrained architectural crease depth only (no bright white convex outline halos!) */
        col *= 1.0 + (0.025 * cvx * sunF - 0.055 * ccv) * cavZ * cavPx * rW * uAmt;
      }
      /* Early-out 4-step contact shadow march when zoomed out (pxM >= 0.78) or already shadowed -> nol double-darkening overlap bayangan! */
      if (dayK >= 0.02 && pxM < 0.78) {
        float facing = smoothstep(0.16, 0.44, dot(N, uSunView));
        float nearK = 1.0 - smoothstep(0.22, 0.78, pxM);
        float litProxy = smoothstep(0.06, 0.28, dot(col, vec3(0.2126, 0.7152, 0.0722)));
        if (facing > 0.01 && nearK > 0.01 && litProxy > 0.02) {
          float stepM = clamp(pxM * 1.45, 0.16, 1.65);
          float minBias = max(0.20, pxM * 1.10);
          float thick = max(3.6, stepM * 4.8);
          vec3 Pstart = P0 + N * (minBias * 0.85);
          /* Static screen-space Interleaved Gradient Noise -> nol buzz/kedip saat kamera diam! */
          float j = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
          float occ = 0.0;
          for (int i = 1; i <= 4; i++) {
            float fi = float(i) - 0.5 + j;
            vec3 Pray = Pstart + uSunView * (stepM * 1.42 * fi);
            vec4 clip = uProj * vec4(Pray, 1.0);
            vec2 su = (clip.xy / clip.w) * 0.5 + 0.5;
            if (su.x < 0.002 || su.x > 0.998 || su.y < 0.002 || su.y > 0.998) break;
            float zS = texture2D(tDepth, su).r;
            if (uRevZ > 0.5 ? (zS <= 0.00002) : (zS > 0.9998)) continue;
            vec3 Ps = viewPos(su, zS);
            float diff = Ps.z - Pray.z;
            float hit = smoothstep(minBias, minBias * 2.6, diff) * (1.0 - smoothstep(thick * 0.28, thick, diff));
            occ = max(occ, hit * (1.0 - fi / 5.0));
          }
          vec3 shTint = mix(vec3(0.76, 0.82, 0.90), vec3(0.56, 0.52, 0.70), uCel);
          float str = mix(0.22, 0.28, uCel) * dayK * facing * nearK * litProxy;
          col *= mix(vec3(1.0), shTint, occ * str);
        }
      }
      gl_FragColor = vec4(col, base.a);
    }
  `});k.fastMobile||(ze.material.depthTest=ze.material.depthWrite=!1,ze.uniforms.tDepth.value=fa,Object.assign(ze.uniforms,{uNight:m.uNight,uMoonK:m.uMoonK,uWet:m.uWet,uOvercast:m.uOvercast,uWeatherLUT:m.uWeatherLUT,uWeatherLUTOn:m.uWeatherLUTOn,uMapXf:m.uMapXf,uCel:m.uCel,uFrameJ:m.uFrameJ,uRevZ:m.uRevZ,uZoomG:m.uZoom}),ze.enabled=!0,p.addPass(ze));const ta={value:new I(1,8e3,1)},bt={value:new we(2,0)},at=1,Ba=`uniform vec3 uNF; uniform vec2 uTol; uniform float uRevZ;
        float linZ(float z){ float zs = mix(z, 1.0 - z, uRevZ); return uNF.z > 0.5 ? uNF.x + zs * (uNF.y - uNF.x) : uNF.x * uNF.y / max(uNF.y - zs * (uNF.y - uNF.x), 1e-3); }
        float depthTol(float zc){ return max(uTol.x, zc * uTol.y); }`,o0=`uniform sampler2D uCityShTex; uniform mat4 uCityShMat; uniform float uCityOn, uCityBias, uCityTexel, uCityTexW, uRevZ;
        float cityUnpack(vec4 v){ return dot(v, vec4(0.99609375, 0.003890991, 1.5199184e-5, 5.9604645e-8)); }
        float shCmpV(float zr, float d){ return uRevZ > 0.5 ? step(d, zr) : step(zr, d); }
        float shBilinV(sampler2D smap, vec2 uv, vec2 mapSize, float zr){
          vec2 tx = vec2(1.0) / mapSize;
          vec2 p = uv * mapSize - 0.5;
          vec2 f = fract(p);
          vec2 b = (floor(p) + 0.5) * tx;
          vec2 hi = vec2(1.0) - tx;
          float s00 = shCmpV(zr, cityUnpack(textureLod(smap, clamp(b, tx, hi), 0.0)));
          float s10 = shCmpV(zr, cityUnpack(textureLod(smap, clamp(b + vec2(tx.x, 0.0), tx, hi), 0.0)));
          float s01 = shCmpV(zr, cityUnpack(textureLod(smap, clamp(b + vec2(0.0, tx.y), tx, hi), 0.0)));
          float s11 = shCmpV(zr, cityUnpack(textureLod(smap, clamp(b + tx, tx, hi), 0.0)));
          return mix(mix(s00, s10, f.x), mix(s01, s11, f.x), f.y);
        }
        bool isSkyV(float z){ return uRevZ > 0.5 ? (z <= 0.00004) : (z > 0.9992); }
        float cityVis(vec3 wp){
          if (uCityOn < 0.5) return -1.0;
          vec4 sc = uCityShMat * vec4(wp, 1.0);
          if (sc.x < 0.002 || sc.x > 0.998 || sc.y < 0.002 || sc.y > 0.998 || (uRevZ > 0.5 ? (sc.z < 0.001) : (sc.z > 0.999))) return -1.0;
          sc.z = uRevZ > 0.5 ? min(sc.z, 0.9995) : max(sc.z, 0.0005);
          vec2 mSz = vec2(1.0 / max(uCityTexel, 1e-5));
          float zr = uRevZ > 0.5 ? (sc.z + uCityBias) : (sc.z - uCityBias);
          return shBilinV(uCityShTex, sc.xy, mSz, zr);
        }
        uniform sampler2D uDynShTex; uniform mat4 uDynShMat; uniform float uDynOn, uDynTexel, uDynTexW, uDynBias;
        float dynVisV(vec3 wp, vec3 sd){
          if (uDynOn < 0.5) return 1.0;
          vec4 sc = uDynShMat * vec4(wp + sd * uDynTexW * 1.5, 1.0);
          if (sc.x < 0.001 || sc.x > 0.999 || sc.y < 0.001 || sc.y > 0.999 || (uRevZ > 0.5 ? (sc.z < 0.001) : (sc.z > 0.999))) return 1.0;
          sc.z = uRevZ > 0.5 ? min(sc.z, 0.9995) : max(sc.z, 0.0005);
          float zr = uRevZ > 0.5 ? (sc.z + uDynBias) : (sc.z - uDynBias);
          return shCmpV(zr, cityUnpack(textureLod(uDynShTex, sc.xy, 0.0)));
        }`;class Rt extends v0{constructor(){super(),this.needsSwap=!0,this.rt=null,this.rtF=null,this.rtM=null,this.hV=[null,null],this._idleFrames=0,this._allocW=0,this._allocH=0,this._targetW=4,this._targetH=4,this._savedProj=new Pe,this._savedInvProj=new Pe,this._rayRenderCount=0,this.rayMat=new fe({depthTest:!1,depthWrite:!1,uniforms:{tDepth:{value:ma.rt.texture},uHeightTex:m.uHeightTex,uMapXf:m.uMapXf,uVolCol:m.uVolCol,uVolDir:m.uVolDir,uSunDir:m.uSunDir,uNight:m.uNight,uVolOn:m.uVolOn,uCel:m.uCel,uRevZ:m.uRevZ,uInvProj:{value:new Pe},uCamWorld:{value:new Pe},uCamPos:{value:new I},uIsOrtho:{value:1},uVolN:{value:20},uMist:{value:0},uMistOff:{value:new we},uFrameJ:m.uFrameJ,uCamMoving:{value:0},uLowSunK:{value:0},uShadowTex:m.uShadowTex,uShadowMat:m.uShadowMat,uShadowBias:m.uShadowBias||(m.uShadowBias={value:-4e-4}),uSmogTex:m.uSmogTex,uSmogP:m.uSmogP,uSmog:m.uSmog,uCl:m.uCl,uClY:m.uClY,uClSun:m.uClSun,uClPtr:m.uClPtr,uClPtrRad:m.uClPtrRad,uRayLen:{value:520},uVEye:{value:new I(0,2e3,0)},uStir:{value:new I},uHRange:{value:560},uClHaze:{value:0},uCityShTex:m.uCityShTex,uCityShMat:m.uCityShMat,uCityOn:m.uCityOn,uCityBias:m.uCityBias,uCityTexel:m.uCityTexel,uCityTexW:m.uCityTexW,uDynShTex:m.uDynShTex,uDynShMat:m.uDynShMat,uDynOn:m.uDynOn,uDynTexel:m.uDynTexel,uDynTexW:m.uDynTexW,uDynBias:m.uDynBias,uShadowTexel:m.uShadowTexel,uSurfTex:m.uSurfTex,uGreenTex:m.uGreenTex,uLampTex:m.uLampTex,uWet:m.uWet,uTime:m.uTime,uSemK:{value:0},uWeatherLUT:m.uWeatherLUT,uWeatherLUTOn:m.uWeatherLUTOn,uOvercast:m.uOvercast,uRainVol:{value:0},uStormK:ee.uStormK,uFlash:m.uFlash,uFlashPos:m.uFlashPos,uFlashCol:ee.uFlashCol},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`
        uniform sampler2D tDepth, uHeightTex, uWeatherLUT;
        uniform vec4 uMapXf;
        uniform mat4 uInvProj, uCamWorld;
        uniform vec3 uVolCol, uVolDir, uSunDir, uCamPos, uFlashPos, uFlashCol;
        uniform float uNight, uVolOn, uCel, uIsOrtho, uVolN, uMist, uFrameJ, uCamMoving, uLowSunK, uWeatherLUTOn, uOvercast, uRainVol, uStormK, uFlash;
        uniform vec2 uMistOff;
        uniform sampler2D uShadowTex; uniform mat4 uShadowMat; uniform float uShadowBias;
        uniform sampler2D uSmogTex; uniform vec4 uSmogP; uniform float uSmog;
        uniform vec4 uCl[12]; uniform float uClY, uRayLen, uClPtrRad; uniform vec3 uClSun; uniform vec4 uClPtr; uniform vec3 uVEye, uStir; uniform float uHRange, uClHaze; uniform float uShadowTexel, uTime, uSemK, uWet; uniform sampler2D uSurfTex, uGreenTex, uLampTex;
        ${o0}
        varying vec2 vUv;
        float shUnpack(vec4 v){ return dot(v, vec4(0.99609375, 0.003890991, 1.5199184e-5, 5.9604645e-8)); }
        /* 1:1 aligned Cascade 0 volumetric shadow visibility (matches renderer.js 0.02..0.16 crossfade border & bilinear PCF!) */
        float shadowVis(vec3 sp, out float inside){
          vec4 sc = uShadowMat * vec4(sp, 1.0); sc.xyz /= max(sc.w, 1e-4);
          inside = smoothstep(0.02, 0.16, sc.x) * (1.0 - smoothstep(0.84, 0.98, sc.x))
                 * smoothstep(0.02, 0.16, sc.y) * (1.0 - smoothstep(0.84, 0.98, sc.y))
                 * smoothstep(0.0, 0.05, sc.z) * (1.0 - smoothstep(0.95, 1.0, sc.z));
          if (inside <= 0.001) return 1.0;
          sc.z = uRevZ > 0.5 ? min(sc.z, 0.9995) : max(sc.z, 0.0005);
          float bAbs = max(abs(uShadowBias), 0.00010);
          float zr = uRevZ > 0.5 ? (sc.z + bAbs) : (sc.z - bAbs);
          vec2 mSz = vec2(1.0 / max(uShadowTexel, 1e-5));
          return shBilinV(uShadowTex, sc.xy, mSz, zr);
        }
        /* bayangan awan di udara: proyeksi titik ke bidang awan searah Matahari + celah kursor Part/Carve (godrays menembus celah yang dibelah!) */
        float cloudS(vec3 sp){
          float s = 0.0; vec2 q = sp.xz + uClSun.xz * ((uClY - sp.y) / max(uClSun.y, 0.22));
          for (int i = 0; i < 12; i++) { vec4 c = uCl[i]; if (c.w <= 0.001) continue; float d = length(q - c.xy) / max(c.z, 1.0); s = max(s, c.w * (1.0 - smoothstep(0.18, 1.02, d))); }
          if (uClPtr.w > 0.02 && s > 0.001) {
            float pr = max(uClPtrRad, 14.0);
            s *= mix(1.0, smoothstep(pr * 0.30, pr * 1.15, length(q - uClPtr.xz)), uClPtr.w * 0.88);
          }
          return s;
        }
        float cloudVis(vec3 sp){
          return 1.0 - clamp(cloudS(sp) * 0.54, 0.0, 0.44);
        }
        float volIGN(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
        float vh2(vec2 p){ vec3 p3 = fract(vec3(p.xyx) * 0.1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
        float vnz(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
          return mix(mix(vh2(i), vh2(i + vec2(1.0, 0.0)), f.x), mix(vh2(i + vec2(0.0, 1.0)), vh2(i + vec2(1.0, 1.0)), f.x), f.y); }
        vec3 worldFromDepth(vec2 uv, float z){
          float nz = mix(z * 2.0 - 1.0, z, uRevZ);
          vec4 ndc = vec4(uv * 2.0 - 1.0, nz, 1.0);
          vec4 vp = uInvProj * ndc; vp /= vp.w;
          return (uCamWorld * vp).xyz;
        }
        /* 6-tap heightfield sun visibility (dulu 3 tap ±80/230/470 m -> gedung ramping & celah sempit sering terlewat, berkas jarang muncul) */
        float volSunVis(vec3 sp, vec3 sDir){
          float sy = max(sDir.y, 0.09);
          vec2 hDir = sDir.xz / sy;
          float hLen = length(hDir);
          if (hLen < 1e-4) return 1.0;
          vec2 stepDir = hDir / hLen;
          /* [FIX ZOOM-OUT] jangkauan cari penghalang mengikuti luas pandang (dulu tetap 560 m): bayangan menara saat Matahari rendah 1-2 km
             dulu tidak terdeteksi di luar shadow map -> semua dianggap terang -> berkas HILANG saat zoom out */
          float maxD = min(320.0 / sy, uHRange);
          float occ = 0.0;
          for (int k = 0; k < 8; k++) {
            float f = k == 0 ? 0.03 : (k == 1 ? 0.07 : (k == 2 ? 0.13 : (k == 3 ? 0.21 : (k == 4 ? 0.32 : (k == 5 ? 0.47 : (k == 6 ? 0.66 : 0.90))))));
            float d = maxD * f;
            vec2 p = sp.xz + stepDir * d;
            vec2 uv = (p - uMapXf.xy) / uMapXf.zw;
            if (uv.x < 0.002 || uv.x > 0.998 || uv.y < 0.002 || uv.y > 0.998) break;
            vec4 hs = textureLod(uHeightTex, uv, 0.0);
            float topH = max(k >= 5 ? hs.a : hs.r, hs.g * 0.92);
            float diff = topH - (sp.y + d * sy);
            if (diff > 0.0) {
              float pen = max(4.0, d * 0.055);
              occ = max(occ, smoothstep(0.0, pen, diff));
              if (occ > 0.96) break;
            }
          }
          return 1.0 - occ;
        }
        /* [Z2] 1:1 aligned with renderer.js heightShadow offset (0.14 * uCityTexW) -> zero god-ray offset against building shadows! */
        float farVis(vec3 sp, vec3 sDir){ float c = cityVis(sp + sDir * uCityTexW * 0.14); return c >= 0.0 ? c : volSunVis(sp, sDir); }
        void main(){
          if (uVolOn < 0.5) { gl_FragColor = vec4(0.0); return; }
          float z0 = texture2D(tDepth, vUv).r;
          vec3 W0;
          vec3 toCam;
          if (isSkyV(z0)) {
            /* [STRICT DIORAMA CLIP] Identik di Ortho & Perspective: piksel void di luar siluet maket TIDAK BOLEH di-raymarch ->
               100% hilangkan bocor smog/haze/shaft hantu di luar tepi peta saat pagi & sore! */
            gl_FragColor = vec4(0.0); return;
          } else {
            W0 = worldFromDepth(vUv, z0);
            /* Exact orthographic view ray (-uVolDir = uCamBack) guarantees 1:1 alignment between building roofs, street canyons, & shafts from center to screen edge! */
            toCam = uIsOrtho > 0.5 ? normalize(-uVolDir) : normalize(uCamPos - W0);
          }
          if (W0.y < -4.0) W0.y = 0.0;
          /* Cek apakah titik awal atau segmen udara di atas slab Jakarta */
          vec2 uvStart = (W0.xz - uMapXf.xy) / uMapXf.zw;
          if (uvStart.x < -0.25 || uvStart.x > 1.25 || uvStart.y < -0.25 || uvStart.y > 1.25) { gl_FragColor = vec4(0.0); return; }
          /* Stratified 3-band urban-canopy raymarch: dense 3-4m street/house/tree gaps (0..32m) + tower canyons (32..130m) + upper cloud-gap curtains */
          float topY = max(uClHaze > 0.005 ? uClY + 12.0 : 185.0, W0.y + 95.0);
          float tMax = toCam.y > 0.015 ? clamp((topY - W0.y) / toCam.y, 0.0, uRayLen) : min(uRayLen, 420.0);
          if (tMax < 4.0) { gl_FragColor = vec4(0.0); return; }
          vec3 sDir = normalize(uSunDir);
          /* Spatial-locked IGN during camera pan (zero 60Hz temporal buzz!) + golden-ratio temporal IGN when still (accumulated by uK=0.86) */
          float jOff = fract(volIGN(gl_FragCoord.xy) + uFrameJ * (1.0 - uCamMoving));
          float scatter = 0.0, tau = 0.0, shSum = 0.0, wTot = 0.0, ambS = 0.0, cityGlow = 0.0, rainS = 0.0, flashS = 0.0;
          float nTop = (tMax > 142.0 && uVolN >= 12.0 && (uClHaze > 0.01 || uRainVol > 0.04)) ? 3.0 : 0.0;
          float midL = nTop > 0.5 ? min(130.0, tMax) : tMax;
          float nearL = min(36.0, midL * 0.46);
          float nRem = max(uVolN - nTop, 2.0);
          float nN = max(1.0, min(8.0, floor(nRem * 0.48)));
          float nM = max(nRem - nN, 1.0);
          for (int i = 0; i < 20; i++) {
            float fiIdx = float(i);
            if (fiIdx >= uVolN) break;
            float fi, dStep;
            if (fiIdx < nN) {
              fi = nearL * (fiIdx + jOff) / nN;
              dStep = nearL / nN;
            } else if (fiIdx < nN + nM) {
              float u0 = (fiIdx - nN + jOff) / nM;
              float b0 = (fiIdx - nN) / nM;
              float b1 = (fiIdx - nN + 1.0) / nM;
              fi = nearL + (midL - nearL) * (u0 * u0);
              dStep = max(0.5, (midL - nearL) * (b1 * b1 - b0 * b0));
            } else {
              float uT = (fiIdx - nN - nM + jOff) / max(nTop, 1.0);
              fi = midL + (tMax - midL) * uT;
              dStep = (tMax - midL) / max(nTop, 1.0);
            }
            vec3 sp = W0 + toCam * fi;
            vec2 suv = (sp.xz - uMapXf.xy) / uMapXf.zw;
            float slabM = smoothstep(-0.004, 0.015, suv.x) * (1.0 - smoothstep(0.985, 1.004, suv.x)) * smoothstep(-0.004, 0.015, suv.y) * (1.0 - smoothstep(0.985, 1.004, suv.y));
            if (slabM < 0.01) continue;
            vec2 suvC = clamp(suv, vec2(0.001), vec2(0.999));
            vec4 wLut = (uRainVol > 0.01 && uWeatherLUTOn > 0.5) ? textureLod(uWeatherLUT, suvC, 0.0) : vec4(0.0, uWet, 0.0, uOvercast);
            float rCell = clamp(wLut.b * 2.0, 0.0, 1.35);
            float ovCell = clamp(max(wLut.a, uOvercast * 0.85), 0.0, 1.0);
            float dens = exp(-max(sp.y, 0.0) / 48.0) * (1.0 + 0.85 * exp(-max(sp.y, 0.0) / 18.0)) * slabM;
            float roadSp = 0.0, grnSp = 0.0;
            /* [P3] UDARA SEMANTIK: debu jalan, kabut tajuk taman, & cipratan hujan lalu lintas (tire spray) di koridor aspal 0..42m! */
            if ((uSemK > 0.005 || (uRainVol > 0.02 && rCell > 0.03)) && sp.y < 42.0) {
              vec4 sf = textureLod(uSurfTex, suvC, 1.0); float grn = textureLod(uGreenTex, suvC, 1.0).r;
              float road = smoothstep(0.68, 0.90, sf.r), alley = (1.0 - smoothstep(0.12, 0.38, sf.g)) * (1.0 - road);
              float traf = 0.55 + 0.9 * vnz(sp.xz * 0.09 + uMistOff * 4.0 + vec2(uTime * 0.9, -uTime * 0.6));
              roadSp = road * exp(-max(sp.y, 0.0) / 8.5) * traf;
              grnSp = grn * exp(-max(sp.y - 2.0, 0.0) / 18.0) * (0.6 + 0.8 * vnz(sp.xz * 0.055 - uMistOff * 2.2));
              float semD = road * exp(-max(sp.y, 0.0) / 6.0) * traf * 0.9
                         + grn * smoothstep(1.5, 5.0, sp.y) * (1.0 - smoothstep(12.0, 22.0, sp.y)) * (0.6 + 0.8 * vnz(sp.xz * 0.06 - uMistOff * 2.0)) * 0.7
                         + alley * exp(-max(sp.y, 0.0) / 11.0) * (0.5 + 0.9 * vnz(sp.xz * 0.04 + vec2(uTime * 0.05))) * 0.5;
              dens += uSemK * semD * slabM;
            }
            float stirN = vnz(sp.xz * 0.045 + vec2(sp.y * 0.03) - uStir.xy * 3.0);
            dens *= (0.72 + 0.56 * vnz(sp.xz * 0.018 + vec2(sp.y * 0.013) + uMistOff * 2.3)) * (1.0 + uStir.z * (stirN * 1.3 - 0.5));
            float mistN = vnz(sp.xz * 0.011 + uMistOff) * 0.65 + vnz(sp.xz * 0.037 - uMistOff * 1.7) * 0.35;
            float mist = uMist * exp(-max(sp.y, 0.0) / 16.0) * (0.35 + 1.3 * mistN) * slabM;
            /* shadow map (dekat, presisi) -> heightfield (jauh) -> bayangan awan */
            float ins; float sv = shadowVis(sp, ins);
            float lit = ins > 0.995 ? sv : mix(farVis(sp, sDir), sv, ins);
            float clS = cloudS(sp), lit0 = lit;
            lit *= 1.0 - clamp(max(clS * 0.72, rCell * 0.75), 0.0, 0.86);
            /* [C2] LAPISAN HAZE ANTARA KOTA & DASAR AWAN: berkas menembus celah tepi awan hujan! */
            float clEdge = clamp(clS * (1.0 - clS) * 4.0 + smoothstep(0.05, 0.45, clS) * 0.45, 0.0, 1.0);
            float hz = uClHaze * (0.03 + 0.97 * clEdge) * smoothstep(105.0, 205.0, sp.y) * (1.0 - smoothstep(uClY - 30.0, uClY + 10.0, sp.y)) * slabM * (0.7 + 0.6 * mistN);
            float litH = lit0 * (1.0 - clamp(clS * 2.6, 0.0, 0.90));
            /* [VOLUMETRIC RAIN MIST & TIRE SPRAY 3D]: terkunci ketat ke sel hujan lokal (rCell) + cipratan jalan (roadSp) + tajuk basah (grnSp), NOL selubung abu rata di seluruh peta! */
            float rExt = 0.0;
            if (uRainVol > 0.015 && rCell > 0.015) {
              float rTurb = 0.50 + 0.92 * vnz(sp.xz * 0.024 + uMistOff * 3.6 + vec2(sp.y * 0.024, -uTime * 0.14));
              float lowRainMist = exp(-max(sp.y, 0.0) / 26.0) * rTurb * rCell * 1.35;
              float sprayMist = (roadSp * 1.55 + grnSp * 0.90) * rCell;
              float colMist = smoothstep(22.0, 96.0, sp.y) * (1.0 - smoothstep(uClY - 24.0, uClY + 16.0, sp.y)) * (0.55 + 0.45 * mistN) * rCell * 0.62;
              rExt = (lowRainMist + sprayMist + colMist) * dStep * 0.0021 * uRainVol * slabM;
            }
            float ext = (dens + mist * 2.6 + hz) * dStep * 0.00175;
            tau += ext + rExt;
            float T = exp(-tau);
            float litM = (lit * (dens + mist * 2.6) + litH * hz) / max(dens + mist * 2.6 + hz, 1e-5);
            scatter += litM * ext * T;
            rainS += rExt * T;
            ambS += mist * 2.6 * dStep * 0.00175 * T;
            /* Pendar volumetrik lampu PJU & koridor jalan dalam kabut hujan malam/sore badai! */
            if ((uNight > 0.02 || (uRainVol > 0.05 && ovCell > 0.40)) && sp.y < 110.0) {
              float gLamp = textureLod(uLampTex, suvC, 2.0).r;
              cityGlow += gLamp * exp(-max(sp.y, 0.0) / 36.0) * dStep * 0.0046 * (1.0 + 2.0 * rCell) * slabM * T;
            }
            /* Hamburan volumetrik 3D kilat petir menembus kabut & tirai hujan lokal! */
            if (uFlash > 0.01) {
              flashS += uFlash * exp(-length(sp - uFlashPos) / 360.0) * (0.32 + 1.65 * rCell + 0.48 * ovCell) * dStep * 0.0026 * slabM * T;
            }
            shSum += (1.0 - litM) * ext;
            wTot += ext + rExt;
            if (uSmogP.w > 1.5) { float smD = uSmog * exp(-max(sp.y, 0.0) / uSmogP.x) * textureLod(uSmogTex, suvC, 0.0).r * 2.0 * slabM;
              float extS = smD * dStep * 0.00085; scatter += lit * extS * T; shSum += (1.0 - lit) * extS; wTot += extS; }
          }
          if (wTot < 1e-5) { gl_FragColor = vec4(0.0); return; }
          float cosT = dot(-toCam, sDir);
          float g1 = 0.68, hg1 = (1.0 - g1 * g1) / (12.56637 * pow(max(1.0 + g1 * g1 - 2.0 * g1 * cosT, 0.06), 1.5));
          float g2 = 0.28, hg2 = (1.0 - g2 * g2) / (12.56637 * pow(max(1.0 + g2 * g2 - 2.0 * g2 * cosT, 0.09), 1.5));
          float rayl = 0.34 + 0.14 * cosT * cosT;
          float lowSunK = max(uLowSunK, 1.0 - smoothstep(0.08, 0.56, sDir.y));
          float phase = rayl + hg1 * 2.65 + hg2 * 0.75 + 0.14 * lowSunK;
          float shFrac = clamp(shSum / max(wTot, 1e-4), 0.0, 1.0);
          float shaftMod = 0.03 + 1.66 * smoothstep(0.08, 0.48, shFrac);
          vec3 rawCol = uVolCol * scatter * phase * shaftMod * (0.58 + 0.76 * lowSunK);
          float lRaw = dot(rawCol, vec3(0.2126, 0.7152, 0.0722));
          /* Controlled atmospheric scattering shoulder: silky volumetric shafts without milky haze wash or solid light cones! */
          vec3 shaftCol = min(rawCol / (1.0 + lRaw * 2.45), vec3(0.115));
          /* Ambient skylight mist + volumetric Jakarta monsoon rain mist (deep cool slate siang, midnight indigo malam -> kontras hitam tetap dalam!) */
          shaftCol += vec3(0.36, 0.43, 0.54) * ambS * 0.010 * (1.0 - uNight);
          if (rainS > 0.001) {
            vec3 rDayCol = mix(vec3(0.18, 0.23, 0.31), vec3(0.10, 0.15, 0.22), uStormK);
            vec3 rNgtCol = vec3(0.028, 0.044, 0.078);
            shaftCol += mix(rDayCol, rNgtCol, uNight) * min(rainS * mix(0.62, 0.76, uStormK), 0.20);
          }
          float lampVolW = max(uNight, uRainVol * 0.24 * (1.0 - smoothstep(0.04, 0.32, sDir.y)));
          if (lampVolW > 0.02 && cityGlow > 0.001) {
            shaftCol += vec3(0.98, 0.62, 0.28) * min(cityGlow, 0.38) * lampVolW * (0.48 + 0.62 * max(uWet, uRainVol * 0.65));
          }
          if (uFlash > 0.01 && flashS > 0.001) {
            shaftCol += uFlashCol * min(flashS, 0.45);
          }
          gl_FragColor = vec4(shaftCol, 1.0 - exp(-tau));
        }`}),this.compMat=new fe({depthTest:!1,depthWrite:!1,uniforms:{tDiffuse:{value:null},tVol:{value:null},tDepth:{value:ma.rt.texture},uTexel:{value:new we(1/640,1/360)},uExtK:{value:.18},uNF:ta,uTol:bt,uRevZ:m.uRevZ,tFan:{value:null},uFanCol:{value:new Y(0,0,0)},uPiv:{value:new we(.5,1.1)},uPivAsp:{value:1.5},uGlow:{value:0},uIsOrtho:this.rayMat.uniforms.uIsOrtho},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`
        uniform sampler2D tDiffuse, tVol, tDepth; uniform vec2 uTexel; uniform float uExtK, uIsOrtho; varying vec2 vUv;
        uniform sampler2D tFan; uniform vec3 uFanCol; uniform vec2 uPiv; uniform float uPivAsp, uGlow;
        uniform sampler2D tMask; uniform float uGI, uGIj, uBR, uShG; uniform vec3 uShTint, uRimCol;
        ${Ba}
        void main(){
          vec4 base = texture2D(tDiffuse, vUv);
          float zRaw = texture2D(tDepth, vUv).r;
          /* [STRICT DIORAMA CLIP] Identik di Ortho & Perspective: piksel void luar slab 100% bebas haze, ekstingsi, kipas berkas, & uGlow! */
          if (uRevZ > 0.5 ? (zRaw <= 0.00004) : (zRaw > 0.9992)) {
            vec3 oc0 = base.rgb;
            uvec3 ob0 = floatBitsToUint(oc0) & 0x7f800000u; if (any(equal(ob0, uvec3(0x7f800000u))) || max(oc0.r, max(oc0.g, oc0.b)) > 6e4) oc0 = vec3(0.0);
            gl_FragColor = vec4(clamp(oc0, 0.0, 48.0), base.a);
            return;
          }
          float zc = linZ(zRaw), tol = depthTol(zc);
          /* Center-anchored 5-tap linear-depth bilateral upsample (prevents volumetric light bleeding across skyscraper edges!) */
          vec4 sC0 = texture2D(tVol, vUv);
          vec3 vAcc = sC0.rgb * 1.25; float wAcc = 1.25, aAcc = sC0.a * 1.25;
          vec2 offs[4]; offs[0] = vec2(-0.5, -0.5); offs[1] = vec2(0.5, -0.5); offs[2] = vec2(-0.5, 0.5); offs[3] = vec2(0.5, 0.5);
          for (int i = 0; i < 4; i++) {
            vec2 su = clamp(vUv + offs[i] * uTexel, vec2(0.001), vec2(0.999));
            vec4 s = texture2D(tVol, su);
            float zs = linZ(texture2D(tDepth, su).r);
            float w = exp(-abs(zs - zc) / tol) + 0.001;
            vAcc += s.rgb * w; aAcc += s.a * w; wAcc += w;
          }
          vec3 shaft = vAcc / max(wAcc, 1e-4);
          float ext = aAcc / max(wAcc, 1e-4);
          vec4 mFull = texture2D(tMask, vUv);
          float rainMistK = mFull.b;
          float sunTransK = mFull.a;
          /* [LIGHT RIG B + VOLUMETRIC RAIN BYPASS] Shared 4-tap ring on 0.24x tVol/tFan using tFan.a sky mask (kills 12 full-res Float32 tDepth + 4 vol/fan cache-thrashing fetches/px!) */
          vec4 fz = texture2D(tFan, vUv);
          vec2 pd = vec2((vUv.x - uPiv.x) * uPivAsp, vUv.y - uPiv.y); float pr = length(pd);
          { vec3 fl = shaft; float ff = fz.r;
            vec2 ring[4];
            ring[0] = vec2( 0.056,  0.032); ring[1] = vec2(-0.024,  0.095);
            ring[2] = vec2(-0.056, -0.032); ring[3] = vec2( 0.024, -0.095);
            for (int i = 0; i < 4; i++) {
              vec2 tu = clamp(vUv + ring[i], vec2(0.001), vec2(0.999));
              vec4 tf = texture2D(tFan, tu);
              if (tf.a > 0.5) {
                fl = min(fl, texture2D(tVol, tu).rgb);
                ff = min(ff, tf.r);
              }
            }
            float flSub = mix(0.86, 0.08, smoothstep(0.05, 0.62, rainMistK));
            shaft = max(vec3(0.0), shaft - fl * flSub);
            shaft += uFanCol * max(0.0, fz.r - ff * 0.78) + uFanCol * uGlow * (exp(-pr * pr * 8.0) * 0.16 + exp(-pr * pr * 38.0) * 0.24); }
          if (zc < uNF.y * 0.98) {
            vec2 fpx = uTexel * 0.5; float m0 = mFull.g;
            if (uGI > 0.001 && sunTransK > 0.05) {
              /* 4-tap golden-angle Vogel GI (TAA accumulates 4x8=32 effective taps, saving 12 full-res fetches/px!) */
              float rot = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715)))) * 6.2832;
              vec3 gi = vec3(0.0);
              for (int i = 0; i < 4; i++) { float fi = (float(i) + 0.5) * 0.25, a = rot + float(i) * 2.39996;
                vec2 su = clamp(vUv + vec2(cos(a), sin(a)) * sqrt(fi) * uBR * fpx, vec2(0.001), vec2(0.999));
                float ms = texture2D(tMask, su).g, zs = linZ(texture2D(tDepth, su).r);
                gi += texture2D(tDiffuse, su).rgb * ms * exp(-abs(zs - zc) / (tol * 8.0 + 2.0)); }
              gi *= 0.25;
              vec3 alb = base.rgb / max(max(base.r, max(base.g, base.b)), 0.06);
              base.rgb += min(gi, vec3(4.0)) * clamp(alb, 0.0, 1.0) * uGI * sunTransK * (1.0 - 0.7 * m0);
            }
            if (uShG > 0.001 && sunTransK > 0.05) {
              float shGeff = uShG * sunTransK;
              base.rgb *= mix(vec3(1.0), uShTint, (1.0 - m0) * shGeff);
              float mR = texture2D(tMask, vUv + vec2(fpx.x * 3.0, 0.0)).g, mL = texture2D(tMask, vUv - vec2(fpx.x * 3.0, 0.0)).g,
                    mU = texture2D(tMask, vUv + vec2(0.0, fpx.y * 3.0)).g, mD = texture2D(tMask, vUv - vec2(0.0, fpx.y * 3.0)).g;
              float edge = clamp((abs(mR - mL) + abs(mU - mD)) * 1.2, 0.0, 1.0) * m0;
              base.rgb += uRimCol * edge * shGeff;
            }
          }
          /* Physically true beam contrast: sunlit shafts pop delicately in shaded canyons while staying crisp over sunlit facades! */
          float dryBeamK = mix(0.46, mix(0.68, 0.28, mFull.g), step(zc, uNF.y * 0.98));
          shaft *= mix(dryBeamK, 1.0, smoothstep(0.08, 0.65, rainMistK));
          vec3 oc = base.rgb * (1.0 - ext * uExtK) + shaft;
          /* [R4] sanitasi NaN/Inf DIGABUNG ke sini (pass SANE layar penuh dilewati saat volumetrik aktif) */
          uvec3 ob = floatBitsToUint(oc) & 0x7f800000u; if (any(equal(ob, uvec3(0x7f800000u))) || max(oc.r, max(oc.g, oc.b)) > 6e4) oc = vec3(0.0);
          gl_FragColor = vec4(clamp(oc, 0.0, 48.0), base.a);
        }`}),this.qRay=new Ut(this.rayMat);{const a=this.rayMat.fragmentShader,t=a.slice(0,a.indexOf("void main(){"));this.fanMat=new fe({depthTest:!1,depthWrite:!1,uniforms:Object.assign({},this.rayMat.uniforms,{uPiv:{value:new we(.5,1.1)},uSunDir2D:{value:new we(.7,-.3)},uAspF:{value:1.5},uFanLen:{value:.34},uClOp:{value:0},uFanN:{value:16}}),vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:t+`
        uniform vec2 uPiv, uSunDir2D; uniform float uAspF, uFanLen, uClOp, uFanN;
        /* cakupan awan yang TERLIHAT di piksel ini: sinar pandang dipotong bidang awan + celah kursor Part/Carve -> kipas crepuscular memancar dari tepi awan & celah! */
        float cloudScr(vec2 uv, float zS, vec3 W){
          if (uClOp < 0.01) return 0.0;
          vec3 pN = worldFromDepth(uv, mix(0.0, 1.0, uRevZ)), pF = worldFromDepth(uv, 0.5), rd = normalize(pF - pN);
          if (abs(rd.y) < 1e-3) return 0.0;
          float t = (uClY + 24.0 - pN.y) / rd.y; if (t < 0.0) return 0.0;
          vec3 C = pN + rd * t; if (!isSkyV(zS) && C.y < W.y) return 0.0;
          float s = 0.0;
          for (int i = 0; i < 12; i++) { vec4 c = uCl[i]; if (c.w <= 0.001) continue; float d = length(C.xz - c.xy) / max(c.z, 1.0); s = max(s, 1.0 - smoothstep(0.36, 0.98, d)); }
          if (uClPtr.w > 0.02 && s > 0.001) {
            float pr = max(uClPtrRad, 14.0);
            s *= mix(1.0, smoothstep(pr * 0.30, pr * 1.15, length(C.xz - uClPtr.xz)), uClPtr.w * 0.88);
          }
          return s * uClOp;
        }
        float sunMask(vec2 uv){
          float z = texture2D(tDepth, uv).r; vec3 W = vec3(0.0, -1e4, 0.0); float m = 1.0;
          if (isSkyV(z)) return 0.0;
          { W = worldFromDepth(uv, z); vec3 sD = normalize(uSunDir);
            float ins; float sv = shadowVis(W + sD * 0.6, ins);
            m = ins > 0.995 ? sv : mix(farVis(W + vec3(0.0, 0.5, 0.0), sD), sv, ins);
            m *= cloudVis(W); }
          float cs = cloudScr(uv, z, W);
          /* awan menghalangi; tepinya menyala tipis (cahaya menembus tepi kumulus) */
          return max(m * (1.0 - 0.62 * cs), cs * (1.0 - cs) * 4.0 * 0.85);
        }
        void main(){
          if (uVolOn < 0.5) { gl_FragColor = vec4(0.0); return; }
          if (isSkyV(texture2D(tDepth, vUv).r)) { gl_FragColor = vec4(0.0); return; }
          vec2 stepv;
          float dl;
          if (uIsOrtho > 0.5) {
            stepv = uSunDir2D * (uFanLen / max(uFanN, 1.0));
            dl = 0.45;
          } else {
            vec2 d = uPiv - vUv;
            dl = length(vec2(d.x * uAspF, d.y));
            float len = min(dl, uFanLen);
            stepv = d * (len / max(dl, 1e-4)) / max(uFanN, 1.0);
          }
          /* Static spatial IGN (no per-frame uFrameJ shimmer -> eliminates 2 HalfFloat history RTs hF0/hF1 & 1 temporal pass!) */
          float j = volIGN(gl_FragCoord.xy);
          /* [R2] kipas MEMBACA peta visibilitas Matahari yang dihitung SEKALI per piksel (dulu tiap tap menghitung ulang bayangan+awan = ratusan fetch) */
          vec2 uv = vUv + stepv * j; float acc = 0.0, w = 1.0, ws = 0.0, tr = 1.0;
          for (int i = 0; i < 16; i++) {
            if (float(i) >= uFanN) break;
            float ms = texture2D(tMask, clamp(uv, vec2(0.001), vec2(0.999))).r;
            /* gedung/penghalang di jalur ke Matahari memotong kipas cahaya secara rapi (koridor bayangan tajam!) */
            tr *= mix(0.46, 1.0, ms);
            acc += ms * tr * w; ws += w; w *= 0.92; uv += stepv;
          }
          float fan = acc / max(ws, 1e-4), m0 = texture2D(tMask, vUv).r;
          /* berkas kuat di celah terang-teduh jalan & gedung, terpotong bersih tepat di belakang massa gedung */
          float beam = fan * tr * mix(1.0, 0.46, m0) * mix(1.0, 0.55, smoothstep(0.25, 1.45, dl));
          gl_FragColor = vec4(beam, fan, m0, 1.0);
        }`}),this.fanMat.uniforms.tMask={value:null},this.fanMat.fragmentShader=this.fanMat.fragmentShader.replace("uniform vec2 uPiv, uSunDir2D;","uniform sampler2D tMask; uniform vec2 uPiv, uSunDir2D;");const o=this.fanMat.fragmentShader;this.maskMat=new fe({depthTest:!1,depthWrite:!1,uniforms:Object.assign({},this.fanMat.uniforms,{tMask:{value:null},uMaskTx:{value:new we(1/640,1/360)}}),vertexShader:this.fanMat.vertexShader,fragmentShader:o.slice(0,o.lastIndexOf("void main(){"))+`uniform vec2 uMaskTx; void main(){
          float m = uVolOn < 0.5 ? 1.0 : sunMask(vUv), g = m; float z = texture2D(tDepth, vUv).r;
          float rMistM = clamp(uRainVol * 0.45, 0.0, 1.0);
          float sTransM = 1.0 - clamp(uOvercast * 0.88, 0.0, 0.94);
          /* [A1] Min-depth finite-difference normal + per-pixel uWeatherLUT packing (B = volumetric rain mist, A = sun transmittance) */
          if (!isSkyV(z)) {
            vec3 W = worldFromDepth(vUv, z);
            if (uWeatherLUTOn > 0.5) {
              vec2 wuvM = (W.xz - uMapXf.xy) / uMapXf.zw;
              if (wuvM.x >= 0.0 && wuvM.x <= 1.0 && wuvM.y >= 0.0 && wuvM.y <= 1.0) {
                vec4 wlM = textureLod(uWeatherLUT, wuvM, 0.0);
                float rM = clamp(wlM.b * 2.0, 0.0, 1.3);
                float ovM = max(wlM.a, uOvercast * 0.88);
                rMistM = clamp(max(rM * 0.95, ovM * uRainVol * 0.82), 0.0, 1.0);
                sTransM = 1.0 - clamp(max(wlM.r * 0.85, max(ovM * 0.90, rM * 1.45)), 0.0, 0.94);
              }
            }
            vec2 uvR = clamp(vUv + vec2(uMaskTx.x, 0.0), vec2(0.001), vec2(0.999));
            vec2 uvL = clamp(vUv - vec2(uMaskTx.x, 0.0), vec2(0.001), vec2(0.999));
            vec2 uvU = clamp(vUv + vec2(0.0, uMaskTx.y), vec2(0.001), vec2(0.999));
            vec2 uvD = clamp(vUv - vec2(0.0, uMaskTx.y), vec2(0.001), vec2(0.999));
            float zR = texture2D(tDepth, uvR).r;
            float zL = texture2D(tDepth, uvL).r;
            float zU = texture2D(tDepth, uvU).r;
            float zD = texture2D(tDepth, uvD).r;
            vec3 dWx = abs(zR - z) < abs(z - zL) ? (worldFromDepth(uvR, zR) - W) : (W - worldFromDepth(uvL, zL));
            vec3 dWy = abs(zU - z) < abs(z - zD) ? (worldFromDepth(uvU, zU) - W) : (W - worldFromDepth(uvD, zD));
            vec3 Nn = cross(dWx, dWy);
            if (dot(Nn, Nn) > 1e-10) {
              float pxM = max(length(dWx), length(dWy));
              float nK = 1.0 - smoothstep(0.65, 2.8, pxM);
              Nn = normalize(Nn); vec3 toC = worldFromDepth(vUv, uRevZ > 0.5 ? min(z + 2e-4, 1.0) : max(z - 2e-4, 0.0)) - W; if (dot(Nn, toC) < 0.0) Nn = -Nn;
              g *= mix(1.0, smoothstep(0.0, 0.22, dot(Nn, normalize(uSunDir))), nK);
            }
          }
          gl_FragColor = vec4(m, g, rMistM, sTransM); }`}),this.fanMat.uniforms.tMask.value=null,this.qMask=new Ut(this.maskMat),this.qFan=new Ut(this.fanMat)}Object.assign(this.compMat.uniforms,{tMask:{value:null},uGI:{value:0},uGIj:{value:0},uBR:{value:24},uShG:{value:0},uShTint:{value:new Y(.9,.95,1.06)},uRimCol:{value:new Y(0,0,0)}});{this.hi=0,this.hValid=0,this.prevVP=new Pe,this.unjitteredVP=new Pe;const a=this.rayMat.uniforms;this.tmpMat=new fe({depthTest:!1,depthWrite:!1,uniforms:{tCur:{value:null},tHist:{value:null},tDepth:{value:ma.rt.texture},uInvProj:a.uInvProj,uCamWorld:a.uCamWorld,uRevZ:m.uRevZ,uPrevVP:{value:this.prevVP},uTx:{value:new we(1/640,1/360)},uK:{value:.86},uValid:{value:0}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`
        uniform sampler2D tCur, tHist, tDepth; uniform mat4 uInvProj, uCamWorld, uPrevVP; uniform vec2 uTx; uniform float uK, uValid, uRevZ; varying vec2 vUv;
        vec3 wfd(vec2 uv, float z){ float nz = mix(z * 2.0 - 1.0, z, uRevZ); vec4 v = uInvProj * vec4(uv * 2.0 - 1.0, nz, 1.0); v /= v.w; return (uCamWorld * v).xyz; }
        void main(){
          vec4 c = texture2D(tCur, vUv);
          if (uValid < 0.5) { gl_FragColor = c; return; }
          vec4 a = texture2D(tCur, vUv + vec2(uTx.x, 0.0)), b = texture2D(tCur, vUv - vec2(uTx.x, 0.0)), d = texture2D(tCur, vUv + vec2(0.0, uTx.y)), e = texture2D(tCur, vUv - vec2(0.0, uTx.y));
          vec4 mn = min(c, min(min(a, b), min(d, e))), mx = max(c, max(max(a, b), max(d, e)));
          /* Tight variance clamp (0.08 vs 0.25) kills skyscraper-edge volumetric ghosting during camera pan! */
          vec4 ext = (mx - mn) * 0.08; mn -= ext; mx += ext;
          float z = texture2D(tDepth, vUv).r; vec3 W = wfd(vUv, uRevZ > 0.5 ? max(z, 0.00005) : min(z, 0.9999));
          vec4 pc = uPrevVP * vec4(W, 1.0); vec2 puv = pc.xy / max(pc.w, 1e-5) * 0.5 + 0.5;
          if (puv.x < 0.0 || puv.x > 1.0 || puv.y < 0.0 || puv.y > 1.0) { gl_FragColor = c; return; }
          vec4 h = clamp(texture2D(tHist, puv), mn, mx);
          gl_FragColor = mix(c, h, uK);
        }`}),this.qTmp=new Ut(this.tmpMat)}this.blurMat=new fe({depthTest:!1,depthWrite:!1,uniforms:{tVol:{value:null},tDepth:{value:ma.rt.texture},uSun:{value:new we(.5,1.5)},uSunDir2D:{value:new we(.7,-.3)},uIsOrtho:this.rayMat.uniforms.uIsOrtho,uAsp:{value:1.5},uJ:{value:0},uLen:{value:.16},uMix:{value:0},uDepthK:{value:260},uNF:ta,uTol:bt,uRevZ:m.uRevZ},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`
        uniform sampler2D tVol, tDepth; uniform vec2 uSun, uSunDir2D; uniform float uIsOrtho, uAsp, uJ, uLen, uMix, uDepthK; varying vec2 vUv;
        ${Ba}
        void main(){
          vec4 c0 = texture2D(tVol, vUv);
          if (uMix < 0.01) { gl_FragColor = c0; return; }
          vec2 stepv;
          if (uIsOrtho > 0.5) {
            stepv = uSunDir2D * (uLen / 10.0);
          } else {
            vec2 d = uSun - vUv; float dl = length(vec2(d.x * uAsp, d.y));
            if (dl < 1e-4) { gl_FragColor = c0; return; }
            stepv = d * (min(dl, uLen) / dl) / 10.0;
          }
          float zc = linZ(texture2D(tDepth, vUv).r), tol = depthTol(zc) * 1.6;
          /* Static spatial IGN (no per-frame temporal uJ) -> eliminates post-history shaft buzz! */
          float bIgn = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
          vec2 uv = vUv + stepv * bIgn; vec3 acc = c0.rgb; float w = 1.0, ws = 1.0;
          for (int i = 0; i < 10; i++) { vec2 su = clamp(uv, vec2(0.001), vec2(0.999));
            float zs = linZ(texture2D(tDepth, su).r); w *= 0.85;
            /* sekali menabrak permukaan lain, sisa tarikan ikut diputus (bukan hanya sampel itu) -> berkas tidak "melompati" gedung */
            float dk = exp(-abs(zs - zc) / tol); float wd = w * dk; if (dk < 0.08) w *= 0.25;
            acc += texture2D(tVol, su).rgb * wd; ws += wd; uv += stepv; }
          vec3 rb = acc / max(ws, 1e-4);
          gl_FragColor = vec4(mix(c0.rgb, rb, uMix * 0.55), c0.a);
        }`}),this.qBlur=new Ut(this.blurMat),this.qComp=new Ut(this.compMat)}_ensureRTs(a,t){if(!this.rt){const o={type:Ot,depthBuffer:!1,minFilter:Oe,magFilter:Oe},T={type:y0,depthBuffer:!1,minFilter:Oe,magFilter:Oe};this.rt=new Gt(a,t,o),this.rtF=new Gt(a,t,T),this.rtM=new Gt(a,t,T),this.hV=[new Gt(a,t,o),new Gt(a,t,o)],this.fanMat.uniforms.tMask.value=this.rtM.texture,this.compMat.uniforms.tMask.value=this.rtM.texture,this.compMat.uniforms.tVol.value=this.rt.texture,this.compMat.uniforms.tFan.value=this.rtF.texture,this.blurMat.uniforms.tVol.value=this.rt.texture,this._allocW=a,this._allocH=t,this.hValid=0,this._blurValid=!1,this.tmpMat.uniforms.uTx.value.set(1/a,1/t),this.maskMat.uniforms.uMaskTx.value.set(1/a,1/t),this.compMat.uniforms.uTexel.value.set(1/a,1/t);return}this._resizeRTs(a,t)}_releaseRTs(){this.rt&&(this.rt.dispose(),this.rt=null,this.rtF?.dispose(),this.rtF=null,this.rtM?.dispose(),this.rtM=null,this.hV?.[0]?.dispose(),this.hV?.[1]?.dispose(),this.hV=[null,null],this.fanMat.uniforms.tMask.value=null,this.compMat.uniforms.tMask.value=null,this.compMat.uniforms.tVol.value=null,this.compMat.uniforms.tFan.value=null,this.blurMat.uniforms.tVol.value=null,this._allocW=0,this._allocH=0,this.hValid=0,this._blurValid=!1)}_resizeRTs(a,t){this.rt&&(this._allocW===a&&this._allocH===t||(this._allocW=a,this._allocH=t,this.rt.setSize(a,t),this.rtF.setSize(a,t),this.rtM.setSize(a,t),this.hV[0].setSize(a,t),this.hV[1].setSize(a,t),this.hValid=0,this._blurValid=!1,this.tmpMat.uniforms.uTx.value.set(1/a,1/t),this.maskMat.uniforms.uMaskTx.value.set(1/a,1/t),this.compMat.uniforms.uTexel.value.set(1/a,1/t)))}setSize(a,t){const o=Math.min(k.volScale||.34,.24);this._targetW=Math.max(4,Math.round(a*o)),this._targetH=Math.max(4,Math.round(t*o)),this._lastVolCam=[NaN,NaN,NaN,NaN,NaN,NaN],this.rt&&m.uVolOn.value>=.5&&this._resizeRTs(this._targetW,this._targetH)}render(a,t,o){if(m.uVolOn.value<.5){this.needsSwap=!1,this.hValid=0,this._blurValid=!1,kt.enabled=!Ae.on,++this._idleFrames>=60&&this.rt&&this._releaseRTs();return}this._idleFrames=0,(!this.rt||this._allocW!==this._targetW||this._allocH!==this._targetH)&&this._ensureRTs(this._targetW,this._targetH),this.needsSwap=!0,kt.enabled=!1,this._savedProj.copy(y.state.cam.projectionMatrix),this._savedInvProj.copy(y.state.cam.projectionMatrixInverse);try{Ae&&Ae.projClean&&Ae.invProjClean&&(y.state.cam.projectionMatrix.copy(Ae.projClean),y.state.cam.projectionMatrixInverse.copy(Ae.invProjClean),this.rayMat.uniforms.uInvProj.value.copy(Ae.invProjClean)),qa();const T=y.CAM?.cur,S=this._lastVolCam||(this._lastVolCam=[NaN,NaN,NaN,NaN,NaN,NaN,NaN,NaN]),_=m.uSunDir?.value,M=_?.x||0,L=_?.y||0,l=_?.z||0,f=!T||!this.hValid||Math.abs(T.x-S[0])>.001||Math.abs(T.z-S[1])>.001||Math.abs(T.zoom-S[2])>1e-4||Math.abs(T.yaw-S[3])>1e-4||Math.abs(T.proj-S[4])>1e-4||Math.abs(M-S[5])>.002||Math.abs(L-S[6])>.002||Math.abs(l-S[7])>.002,c=y.state?.frame||0,b=!this.hValid||f||(c&1)===0;this.rayMat.uniforms.uCamMoving.value=f?1:0,b&&(this._rayRenderCount++,T&&(S[0]=T.x,S[1]=T.z,S[2]=T.zoom,S[3]=T.yaw,S[4]=T.proj,S[5]=M,S[6]=L,S[7]=l),a.setRenderTarget(this.rt),this.qRay.render(a),a.setRenderTarget(this.rtM),this.qMask.render(a),a.setRenderTarget(this.rtF),this.qFan.render(a));const D=this.hi,e=1-D,i=this.tmpMat.uniforms;i.uValid.value=this.hValid,b&&(i.uK.value=f?.42:.86,i.tCur.value=this.rt.texture,i.tHist.value=this.hV[e].texture,a.setRenderTarget(this.hV[D]),this.qTmp.render(a),this.hi=e,this.hValid=1),this.compMat.uniforms.tFan.value=this.rtF.texture;const u=b?D:e;this.prevVP.multiplyMatrices(y.state.cam.projectionMatrix,y.state.cam.matrixWorldInverse),this.blurMat.uniforms.uMix.value>=.01?((b||!this._blurValid)&&(this.blurMat.uniforms.tVol.value=this.hV[u].texture,a.setRenderTarget(this.rt),this.qBlur.render(a),this._blurValid=!0),this.compMat.uniforms.tVol.value=this.rt.texture):(this._blurValid=!1,this.compMat.uniforms.tVol.value=this.hV[u].texture),this.compMat.uniforms.tDiffuse.value=o.texture,a.setRenderTarget(this.renderToScreen?null:t),this.qComp.render(a)}finally{y.state.cam.projectionMatrix.copy(this._savedProj),y.state.cam.projectionMatrixInverse.copy(this._savedInvProj)}}}const Kt=k.vol&&!k.fastMobile?new Rt:{enabled:!1,needsSwap:!1,unjitteredVP:new Pe,rayMat:{uniforms:{uInvProj:{value:new Pe},uCamWorld:{value:new Pe},uCamPos:{value:new I},uIsOrtho:{value:1},uMist:{value:0},uVolN:{value:0},uLowSunK:{value:0},uRayLen:{value:0},uHRange:{value:0},uClHaze:{value:0},uSemK:{value:0},uMistOff:{value:new we},uVEye:{value:new I},uStir:{value:new I}}},blurMat:{uniforms:{uSun:{value:new we},uSunDir2D:{value:new we(.7,-.3)},uAsp:{value:1.5},uJ:{value:0},uLen:{value:0},uMix:{value:0}}},fanMat:{uniforms:{uPiv:{value:new we},uSunDir2D:{value:new we(.7,-.3)},uAspF:{value:1.5},uFanLen:{value:0},uClOp:{value:0},uFanN:{value:0}}},compMat:{uniforms:{uPiv:{value:new we},uPivAsp:{value:1.5},uFanCol:{value:new Y},uGlow:{value:0},uExtK:{value:0},uBR:{value:0},uGIj:{value:0},uGI:{value:0},uShG:{value:0},uShTint:{value:new Y},uRimCol:{value:new Y}}}};new I,new I;const Da={_p:new I,pk:0};function qa(){if(!k.vol)return;const{CAM:x,viewH:a}=y,t=Kt.blurMat.uniforms,o=Kt.fanMat.uniforms,T=Kt.compMat.uniforms,S=innerWidth/Math.max(1,innerHeight),_=a(x.cur.zoom),M=Da._p.copy(m.uSunDir.value).transformDirection(y.state.cam.matrixWorldInverse);let L=M.x,l=M.y;const f=Math.hypot(L,l);if(f<.08){const A=f/.08;L*=A,l=l*A+(1-A)}{const A=Math.hypot(L,l)||1;L/=A,l/=A}const c=.035,b=S*.5+c,D=.5+c,e=Math.min(Math.abs(L)>1e-4?b/Math.abs(L):1e9,Math.abs(l)>1e-4?D/Math.abs(l):1e9);let i=.5+L*e/S,u=.5+l*e;const z=m.uNight.value>.6?me.uniforms.uMoonScr.value:me.uniforms.uSunScr.value,w=v.smoothstep(x.cur.proj,.2,.7);z.z>.02&&w>0&&(i=v.lerp(i,z.x,w),u=v.lerp(u,z.y,w)),t.uSun.value.set(i,u),t.uAsp.value=S,t.uSunDir2D.value.set(L/S,l),o.uPiv.value.set(i,u),o.uAspF.value=S,o.uSunDir2D.value.set(L/S,l),T.uPiv.value.set(i,u),T.uPivAsp.value=S,Da.pk=z.z>.02?w:0,ta.value.set(y.state.cam.near,y.state.cam.far,y.state.cam.isOrthographicCamera?1:0),y.state.cam.isOrthographicCamera?bt.value.set(Math.max(1.5,_*.004),0):bt.value.set(.6,.012)}k.vol&&!k.fastMobile&&p.addPass(Kt);class Xa extends v0{constructor(){super(),this.needsSwap=!0,this.preCloudScene=new _0,Dt&&(Dt.renderOrder=1,this.preCloudScene.add(Dt)),this.rainScene=new _0,Mt&&(Mt.renderOrder=4,this.rainScene.add(Mt)),this.cloudScene=new _0;for(const t of[Ve,Ge])t&&this.cloudScene.add(t);this.rtCloud=new Gt(4,4,{type:Ot,depthBuffer:!1,minFilter:Oe,magFilter:Oe}),this.rtCloudPrev=k.mobileUltra?null:new Gt(4,4,{type:Ot,depthBuffer:!1,minFilter:Oe,magFilter:Oe}),this._cloudHasValid=!1,this._cloudPrevValid=!1,this._cloudIdlePhase=0,this._cloudRenderCount=0,this.invProj=new Pe,this.camWorld=new Pe,this.scaleMul=1,this.clMerge=Array.from({length:12},()=>new At),this.clMergeIdx=new Int8Array(12).fill(-1),this._lastMT=0,this._lastClT=-1e9,this._lastClCam="",this.lobeData=new Float32Array(504*4),this.lobeTex=new Mo(this.lobeData,42,12,E0,eo),this.lobeTex.minFilter=R0,this.lobeTex.magFilter=R0,this.lobeTex.generateMipmaps=!1,this.lobeTex.flipY=!1,this.lobeTex.needsUpdate=!0,this.noise3DRT=Lo(De,k.mobileLite?32:64);const a="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }";this.volCloudMat=new fe({depthTest:!1,depthWrite:!1,blending:t0,uniforms:{...m,...ee,...pe,...Se,uLobeTex:{value:this.lobeTex},uClNoise3D:{value:this.noise3DRT?this.noise3DRT.texture:null},uClNoiseOn:{value:this.noise3DRT?1:0},uClMerge:{value:this.clMerge},uClSteps:{value:k.cloudSteps||34},uClMaxHit:{value:k.cloudMaxPerPx||2},uClShSteps:{value:k.mobileLite?1:Math.min(2,k.cloudShadowSteps||2)},uCirLayers:{value:k.cirrusLayers||2},uCDbg:{value:ve},uInvProjC:{value:this.invProj},uCamWorldC:{value:this.camWorld},uIsOrthoC:{value:1},uCumOn:{value:1},uVeilOn:{value:1}},vertexShader:a,fragmentShader:`${et}
        uniform sampler2D uLobeTex;
        uniform highp sampler3D uClNoise3D;
        uniform float uClNoiseOn;
        uniform vec3 uCloudCol, uShadeCol, uSunTrue, uMoonTrue;
        uniform vec3 uClWOff, uClWindV, uClLCol, uClAmbT, uClAmbB, uClHazeCol, uFlashCol, uFlashCoreCol, uFlashEnd, uFlash2Pos, uFlash2Col;
        uniform vec4 uTodPhase, uClPtr, uClShapeP, uClDynP, uClLightP, uFlashP, uFlash2P, uCirP1, uCirP2;
        uniform vec4 uCl[12]; uniform vec4 uClMeta[12]; uniform vec4 uClState[12]; uniform vec4 uClAnim[12]; uniform vec4 uClMerge[12]; uniform vec4 uClExtra[12];
        uniform vec4 uClTrail[8];
        uniform float uOpacity, uStormK, uOvercastK, uVeilK, uVeilDiurnal, uIsOrthoC, uCumOn, uVeilOn, uClPtrRad, uCDbg, uFlash2;
        uniform float uClSteps, uClMaxHit, uClShSteps, uCirLayers;
        uniform vec2 uVeilAdv, uOvlRes;
        uniform sampler2D tDepth;
        uniform mat4 uInvProjC, uCamWorldC;
        varying vec2 vUv;

        /* State lokal per-awan yang disiapkan SEKALI sebelum raymarch awan tersebut (0 copy overhead) */
        int _gIdx;
        float _gSd, _gWR, _gWS, _gMir, _gAsp, _gSq, _gDens, _gEdge, _gDet, _gAlpha, _gSwPh, _gSwAmp, _gSwFreq, _gStSd, _gEvap;
        vec3 _gWOff, _gWDirL;
        vec4 _gMerge; /* xyz = pusat awan tetangga terdekat di ruang lokal (CPU-precomputed!), w = kekuatan coalescence */
        vec4 _gSwayC; /* (swCx, swSz, gustW, baseCut) CPU-precomputed per cloud */
        int _gHasPtr;
        vec4 _gPtr;
        vec4 _gTr[8];

        vec3 _wfd(vec2 uv, float z){
          float nz = mix(z * 2.0 - 1.0, z, uRevZ);
          vec4 v = uInvProjC * vec4(uv * 2.0 - 1.0, nz, 1.0);
          v /= v.w;
          return (uCamWorldC * v).xyz;
        }
        /* Fast branchless C1 cubic analytic 3D noise (zero sin() SFU stall, zero 8-bit 32^3 quantization or normal shimmer!) */
        float _h31(vec3 p3){
          p3 = fract(p3 * 0.1031);
          p3 += dot(p3, p3.zyx + 31.32);
          return fract((p3.x + p3.y) * p3.z);
        }
        float _vn3(vec3 x){
          vec3 i = floor(x), f = fract(x);
          f = f * f * (3.0 - 2.0 * f);
          return mix(
            mix(mix(_h31(i), _h31(i + vec3(1.0, 0.0, 0.0)), f.x),
                mix(_h31(i + vec3(0.0, 1.0, 0.0)), _h31(i + vec3(1.0, 1.0, 0.0)), f.x), f.y),
            mix(mix(_h31(i + vec3(0.0, 0.0, 1.0)), _h31(i + vec3(1.0, 0.0, 1.0)), f.x),
                mix(_h31(i + vec3(0.0, 1.0, 1.0)), _h31(i + vec3(1.0, 1.0, 1.0)), f.x), f.y),
            f.z
          );
        }
        float _vn3Soft(vec3 x){ return _vn3(x); }
        float _vnV(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
          return mix(mix(hash12(i), hash12(i + vec2(1.0, 0.0)), f.x), mix(hash12(i + vec2(0.0, 1.0)), hash12(i + vec2(1.0, 1.0)), f.x), f.y); }

        /* ====== STYLE 02 GOLDEN DECK + LIVING WIND PHYSICS + PROCEDURAL HUJAN/BADAI MORPHOLOGY ====== */
        float sph(vec3 p, vec3 c, float r){ return length(p - c) - r; }
        float smin(float a, float b, float k){ k *= 0.55; float h = max(k - abs(a - b), 0.0) / k; return min(a, b) - h * h * k * 0.25; }
        float hgN(float c, float g){ return (1.0 - g * g) / pow(max(1.0 + g * g - 2.0 * g * c, 0.04), 1.5); }
        vec2 boxHit(vec3 ro, vec3 rd, vec3 a, vec3 b){
          vec3 safeRd = vec3(
            abs(rd.x) < 1e-6 ? 1e-6 : rd.x,
            abs(rd.y) < 1e-6 ? 1e-6 : rd.y,
            abs(rd.z) < 1e-6 ? 1e-6 : rd.z
          );
          vec3 inv = 1.0 / safeRd, t0 = (a - ro) * inv, t1 = (b - ro) * inv;
          vec3 tm = min(t0, t1), tM = max(t0, t1);
          return vec2(max(max(tm.x, tm.y), tm.z), min(min(tM.x, tM.y), tM.z));
        }

        void cloudBounds(float ws, vec4 mg, out vec3 bMin, out vec3 bMax){
          /* AABB dinamis: rapat di Cerah/Hujan, cukup lebar untuk monster sweeping supercell anvil saat Badai tanpa clipping! */
          float hx = mix(42.0, 50.0, ws);
          float hz = mix(30.0, 34.0, ws);
          bMin = vec3(-hx, 0.6, -hz);
          bMax = vec3( hx, mix(34.0, 46.0, ws), hz);
          float mgK = smoothstep(0.04, 0.72, mg.w) * smoothstep(0.08, 0.72, ws);
          if (mgK > 0.01) {
            vec3 mExt = clamp(mg.xyz, vec3(-40.0, -8.0, -32.0), vec3(40.0, 12.0, 32.0)) * (0.72 * mgK);
            float mPad = mix(5.0, 14.0, mgK);
            bMin = min(bMin, max(vec3(-56.0, 0.6, -40.0), mExt - vec3(mPad, 6.0, mPad)));
            bMax = max(bMax, min(vec3( 56.0, 48.0, 40.0), mExt + vec3(mPad, 18.0, mPad)));
          }
        }

        /* Hoisted per-cloud lobe registers (loaded ONCE in marchOneCloud instead of 18 texelFetches per step x 192 steps!) */
        vec3 _lDC[7];
        vec3 _lDR[7];
        vec4 _lDT0, _lDT1, _lDT2, _lDT3;
        vec4 _lA0, _lA1, _lA2, _lAM[6], _lAF0, _lAF1, _lASh;
        vec3 _lAnvC, _lAnvR, _lApC, _lApR;
        float _gWsMorph;

        void loadCloudLobes(int idx, float wsMorph){
          _gWsMorph = wsMorph;
          if (wsMorph < 0.99) {
            for (int i = 0; i < 7; i++) {
              _lDC[i] = texelFetch(uLobeTex, ivec2(i * 2, idx), 0).xyz;
              _lDR[i] = texelFetch(uLobeTex, ivec2(i * 2 + 1, idx), 0).xyz;
            }
            _lDT0 = texelFetch(uLobeTex, ivec2(14, idx), 0);
            _lDT1 = texelFetch(uLobeTex, ivec2(15, idx), 0);
            _lDT2 = texelFetch(uLobeTex, ivec2(16, idx), 0);
            _lDT3 = texelFetch(uLobeTex, ivec2(17, idx), 0);
          }
          if (wsMorph > 0.01) {
            _lA0 = texelFetch(uLobeTex, ivec2(23, idx), 0);
            _lA1 = texelFetch(uLobeTex, ivec2(24, idx), 0);
            _lA2 = texelFetch(uLobeTex, ivec2(25, idx), 0);
            _lAnvC = texelFetch(uLobeTex, ivec2(26, idx), 0).xyz;
            _lAnvR = texelFetch(uLobeTex, ivec2(27, idx), 0).xyz;
            for (int m = 0; m < 6; m++) _lAM[m] = texelFetch(uLobeTex, ivec2(28 + m, idx), 0);
            _lAF0 = texelFetch(uLobeTex, ivec2(34, idx), 0);
            _lAF1 = texelFetch(uLobeTex, ivec2(35, idx), 0);
            _lApC = texelFetch(uLobeTex, ivec2(36, idx), 0).xyz;
            _lApR = texelFetch(uLobeTex, ivec2(37, idx), 0).xyz;
            _lASh = texelFetch(uLobeTex, ivec2(38, idx), 0);
          }
        }

        float shape0(vec3 p){
          vec3 q = vec3((p.x / _gAsp) * _gMir, p.y, p.z * sqrt(_gAsp));
          float wsMorph = _gWsMorph;

          /* A) STYLE 02 GOLDEN DECK (pure register ALU — 0 texelFetch inside inner raymarch!) */
          float dDeck = 1e3;
          if (wsMorph < 0.99) {
            for (int i = 0; i < 7; i++) {
              dDeck = smin(dDeck, (length((q - _lDC[i]) * _lDR[i]) - 1.0) * 2.8, 3.2);
            }
            dDeck = smin(dDeck, sph(q, _lDT0.xyz, _lDT0.w), 3.2);
            dDeck = smin(dDeck, sph(q, _lDT1.xyz, _lDT1.w), 3.6);
            dDeck = smin(dDeck, sph(q, _lDT2.xyz, _lDT2.w), 3.2);
            dDeck = smin(dDeck, sph(q, _lDT3.xyz, _lDT3.w), 2.8);
          }

          /* B) CUMULONIMBUS SUPERCELL / HEAVY ANVIL (pure register ALU) */
          float dAnvil = dDeck;
          if (wsMorph > 0.01) {
            dAnvil = sph(q, _lA0.xyz, _lA0.w);
            dAnvil = smin(dAnvil, sph(q, _lA1.xyz, _lA1.w), 3.8);
            dAnvil = smin(dAnvil, sph(q, _lA2.xyz, _lA2.w), 3.6);
            dAnvil = smin(dAnvil, (length((q - _lAnvC) * _lAnvR) - 1.0) * 3.8, 3.8);
            for (int m = 0; m < 6; m++) {
              dAnvil = smin(dAnvil, sph(q, _lAM[m].xyz, _lAM[m].w), 2.8);
            }
            dAnvil = smin(dAnvil, sph(q, _lAF0.xyz, _lAF0.w), 3.4);
            dAnvil = smin(dAnvil, sph(q, _lAF1.xyz, _lAF1.w), 3.4);
            dAnvil = smin(dAnvil, (length((q - _lApC) * _lApR) - 1.0) * 3.6, 3.6);
            if (_lASh.w > 0.0) {
              dAnvil = smin(dAnvil, sph(q, _lASh.xyz, _lASh.w), 3.4);
            }
          }

          /* Additive convective growth morph: menara & anvil tumbuh keluar dari dasar cumulus -> NOL kempis/kopong di tengah transisi! */
          float d;
          if (wsMorph >= 0.99) {
            d = dAnvil;
          } else if (wsMorph <= 0.01) {
            d = dDeck;
          } else {
            float dGrow = smin(dDeck, dAnvil + (1.0 - wsMorph) * 14.0, 3.8);
            d = mix(dGrow, dAnvil, smoothstep(0.55, 1.0, wsMorph));
          }

          /* 5) INTERPLAY PENGGABUNGAN AWAN (Badai Coalescence): kondensasi jembatan 2-lapis mulus */
          if (_gMerge.w > 0.02 && _gWS > 0.08) {
            vec3 mQ = vec3((_gMerge.x / _gAsp) * _gMir, _gMerge.y, _gMerge.z * sqrt(_gAsp));
            float mLen = length(mQ.xz);
            if (mLen > 0.5 && mLen < 38.0) {
              float mStr = smoothstep(0.04, 0.72, _gMerge.w) * smoothstep(0.10, 0.78, _gWS);
              if (mStr > 0.005) {
                vec3 midBase = mQ * 0.44 + vec3(0.0, 6.4, 0.0);
                vec3 midAnv  = mQ * 0.50 + vec3(0.0, 21.2, 0.0);
                float dMB = sph(q, midBase, 5.2) + (1.0 - mStr) * 13.0;
                float dMA = (length((q - midAnv) / vec3(10.8, 3.4, 6.8)) - 1.0) * 3.4 + (1.0 - mStr) * 15.0;
                d = smin(d, dMB, 4.0);
                d = smin(d, dMA, 3.8);
              }
            }
          }
          /* Dasar kondensasi rata halus persis Style 02 / Cumulonimbus */
          return -smin(-d, p.y - _gSwayC.w, 1.65);
        }

        float ptrOp(float d, vec3 p, vec4 c){
          if (c.w < 0.02) return d;
          /* Mode 0 = Pull lobe, Mode 1 = Part / Carve (lebih ramping & presisi untuk pointerSize 4.5 + klik interaktif!) */
          if (uClDynP.z < 0.5) return smin(d, length(p - c.xyz) - (0.2 + uClDynP.y * 0.46 * c.w), 2.8);
          float dCarve = length((p - c.xyz) * vec3(1.0, 0.46, 1.0)) - (0.78 + uClDynP.y * 0.62 * c.w);
          return -smin(-d, dCarve, 2.5);
        }

        float shapeD(vec3 p){
          vec3 s = p;
          /* Wind shear progresif berbasis ketinggian: subuh tenang tegak, angin laut siang condong lembut, badai menyapu puncak & anvil jauh ke downwind! */
          float hFrac = clamp((p.y - 4.2) / 14.0, 0.0, 1.65);
          float wForce = clamp(uClWindV.z, 0.0, 1.45);
          s.xz -= _gWDirL.xz * (hFrac * hFrac * wForce * 1.75 * _gSwayC.z);
          float swayK = uClDynP.x * _gSwAmp * smoothstep(0.0, 0.38, hFrac);
          float sy = s.y * (0.24 * _gSwFreq);
          float swA = sin(sy + _gSwPh * 0.65 + _gSd * 2.3) * swayK;
          float swB = cos(sy * 0.86 + _gSwPh * 0.48 + _gSd * 1.7) * swayK * 0.60;
          s.x += swA * _gSwayC.x - swB * _gSwayC.y;
          s.z += swA * _gSwayC.y + swB * _gSwayC.x;
          s.y = 4.2 + (s.y - 4.2) * _gSq;
          float lip = clamp(min(_gAsp, 1.0 / sqrt(_gAsp)), 0.86, 1.0);
          float d = shape0(s) * (0.82 * lip);
          if (_gHasPtr > 0 && uClDynP.z > -0.5) {
            d = ptrOp(d, p, _gPtr);
            for (int k = 0; k < 8; k++) d = ptrOp(d, p, _gTr[k]);
          }
          return d;
        }

        /* Sculptural billowing detail folds + physical evaporation erosion (_gEvap):
           DOMAIN NOISE TERKUNCI KE _gSd KONSTAN (HAPUS mix(_gSd, _gStSd, _gWS) yang dulu bikin noise nge-blender 1300x kecepatan angin!) */
        float fullD(vec3 p, float d){
          vec3 q = p - _gWOff + _gSd * 17.0;
          float turbAmp = uClShapeP.w * mix(3.6, 4.1, _gWS);
          if (uClNoiseOn > 0.5) {
            vec3 w3 = texture(uClNoise3D, q * (0.12 / 8.0) + vec3(0.16, 0.89, 0.46)).rgb;
            q += (w3 - 0.5) * turbAmp;
          } else {
            q += (vec3(_vn3(q * 0.12 + 1.3), _vn3(q * 0.12 + 7.1), _vn3(q * 0.12 + 3.7)) - 0.5) * turbAmp;
          }
          vec3 q0 = vec3(q.x * 0.80 + q.z * 0.60, q.y, -q.x * 0.60 + q.z * 0.80);
          vec3 q1 = vec3(q.x * 0.60 - q.y * 0.48 + q.z * 0.64, q.x * 0.48 + q.y * 0.80 + q.z * 0.36, q.z * 0.68);
          /* Hardware-trilinear 64^3 3D noise lookups (28 texels/period -> silky C2 smoothness, ~6x faster than 16x analytic _vn3!) */
          float n0 = uClNoiseOn > 0.5 ? texture(uClNoise3D, q0 * (0.28 / 8.0)).r : _vn3(q0 * 0.28);
          float n1 = uClNoiseOn > 0.5 ? texture(uClNoise3D, q1 * (0.68 / 8.0) + vec3(0.8875, 0.4125, 0.7125)).g : _vn3(q1 * 0.68 + vec3(7.1, 3.3, 5.7));
          float n2 = uClNoiseOn > 0.5 ? texture(uClNoise3D, q * (1.55 / 8.0) + vec3(0.71, 0.43, 0.19)).b : _vn3(q * 1.55 + 3.0);
          float folds = 0.86 * abs(2.0 * n0 - 1.0) + 0.36 * abs(2.0 * n1 - 1.0) + 0.08 * abs(2.0 * n2 - 1.0);
          /* Erosi evaporasi alami saat awan menghilang: tepi luar & celah tipis larut jadi sulur kabut sebelum inti padam! */
          float evapErode = _gEvap > 0.005 ? _gEvap * (1.35 + 3.4 * (1.0 - n0)) : 0.0;
          return d - _gDet * (folds - mix(0.24, 0.34, _gWS)) + evapErode;
        }

        float segDist(vec3 p, vec3 a, vec3 b){
          vec3 ba = b - a;
          float h = clamp(dot(p - a, ba) / max(dot(ba, ba), 1e-4), 0.0, 1.0);
          return length((p - a) - ba * h);
        }

        float densLite(vec3 p){
          vec3 sp = (p - _gWOff * 0.35) * 0.35;
          float nL = uClNoiseOn > 0.5 ? texture(uClNoise3D, sp * (1.0 / 8.0)).r : _vn3(sp);
          return clamp(-shapeD(p) / 3.0 + 0.35, 0.0, 1.0) * (0.6 + 0.8 * nL) * 2.5;
        }

        vec3 rotToLocal(vec3 v, float ca, float sa){
          return vec3(v.x * ca + v.z * sa, v.y, -v.x * sa + v.z * ca);
        }

        void marchOneCloud(
          vec3 ro, vec3 rd, float tScene,
          int cloudIdx, vec4 c, vec4 meta, vec4 st, vec4 anim, vec4 mergeInfo, vec4 extraInfo,
          vec3 trueL, float jC,
          inout vec3 acc, inout float T
        ){
          if (T < 0.03) return;
          _gIdx = cloudIdx;
          _gSwayC = texelFetch(uLobeTex, ivec2(39, cloudIdx), 0);
          float baseY = meta.x, ca = meta.z, sa = meta.w;
          float s = max(c.z / 18.0, 1.0);
          _gSd = meta.y;
          _gWR = st.x;
          _gWS = st.y;
          _gAlpha = st.z;
          _gMir = st.w < 0.0 ? -1.0 : 1.0;
          _gAsp = clamp(abs(st.w), 0.72, 1.28);
          /* Bentuk prosedural unik per awan + evaporasi fisik (_gEvap dari texel 41.x) */
          vec4 clSh = texelFetch(uLobeTex, ivec2(40, cloudIdx), 0);
          vec4 clEv = texelFetch(uLobeTex, ivec2(41, cloudIdx), 0);
          _gSq = clamp(clSh.x, 0.65, 2.55);
          _gDens = clamp(clSh.y, 0.10, 2.80);
          _gEdge = clamp(clSh.z, 0.40, 2.95);
          _gDet = clamp(clSh.w, 0.20, 1.48);
          _gEvap = clamp(clEv.x, 0.0, 1.0);
          _gSwAmp = clamp(extraInfo.y, 0.35, 1.85);
          _gSwFreq = clamp(extraInfo.z, 0.65, 1.55);
          _gStSd = extraInfo.w;
          _gSwPh = anim.w;
          _gMerge = mergeInfo;

          vec3 O = vec3(c.x, baseY, c.y);
          vec3 roL = rotToLocal(ro - O, ca, sa) / s + vec3(0.0, 4.2, 0.0);
          vec3 rdL = rotToLocal(rd, ca, sa);
          vec3 lL  = rotToLocal(trueL, ca, sa);
          _gWDirL  = rotToLocal(vec3(uClWindV.x, 0.0, uClWindV.y), ca, sa);
          _gWOff   = rotToLocal(vec3(anim.x, 0.0, anim.y), ca, sa) + vec3(0.0, anim.z, 0.0);

          vec3 bMin, bMax;
          cloudBounds(_gWS, _gMerge, bMin, bMax);
          vec2 hit = boxHit(roL, rdL, bMin, bMax);
          float tSceneL = tScene / s;
          float tStart = max(hit.x, 0.0);
          float tEnd = min(hit.y, tSceneL);
          if (tEnd <= tStart + 0.1) return;
          loadCloudLobes(cloudIdx, smoothstep(0.0, 0.94, _gWS));

          /* Transform active pointer + 8 trail stamps ONCE per hit cloud (skip completely if pointer is far!) */
          _gHasPtr = 0;
          _gPtr = vec4(0.0);
          if (uClDynP.z > -0.5) {
            vec3 pl0 = rotToLocal(uClPtr.xyz - O, ca, sa) / s + vec3(0.0, 4.2, 0.0);
            pl0.y = clamp(pl0.y, 6.2, mix(11.8, 17.5, _gWS));
            if (uClPtr.w > 0.02 && abs(pl0.x) < 42.0 && abs(pl0.z) < 32.0) {
              _gPtr = vec4(pl0, uClPtr.w);
              _gHasPtr = 1;
            }
            for (int k = 0; k < 8; k++) {
              vec4 ts = uClTrail[k];
              if (ts.w > 0.02) {
                vec3 tl = rotToLocal(ts.xyz - O, ca, sa) / s + vec3(0.0, 4.2, 0.0);
                tl.y = clamp(tl.y, 6.2, mix(11.8, 17.5, _gWS));
                if (abs(tl.x) < 42.0 && abs(tl.z) < 32.0) {
                  _gTr[k] = vec4(tl, ts.w);
                  _gHasPtr = 1;
                } else {
                  _gTr[k] = vec4(0.0);
                }
              } else {
                _gTr[k] = vec4(0.0);
              }
            }
          }

          /* Kerapatan & Palet Fisik:
             - Awan Hujan (_gWR / uOvercastK): onset cepat (smoothstep 0.04..0.62) -> puncak abu-perak dingin mendung & perut slate basah gelap kontras lawan Cerah!
             - Awan Badai (_gWS): Cumulonimbus padat tinggi (effDens 2.0x+), perut charcoal-gunmetal berat & puncak perak kontras! */
          float ovCloud  = clamp(max(_gWR, uOvercastK * 0.78), 0.0, 1.0);
          float rainDark = smoothstep(0.04, 0.62, ovCloud);
          float rainOnly = clamp(rainDark * (1.0 - _gWS * 0.78), 0.0, 1.0);
          float heavyWx  = clamp(max(rainDark * 0.90, _gWS), 0.0, 1.0);
          float effDens  = _gDens * (1.0 + 0.48 * rainDark + 0.88 * _gWS);

          vec3 greyL  = vec3(dot(uClLCol, vec3(0.299, 0.587, 0.114)));
          vec3 greyAT = vec3(dot(uClAmbT, vec3(0.299, 0.587, 0.114)));
          vec3 greyAB = vec3(dot(uClAmbB, vec3(0.299, 0.587, 0.114)));
          /* Awan Hujan Deras Jakarta -> puncak abu-perak dingin mendung (0.37..0.43), perut slate gelap sarat air (0.16..0.21)! */
          vec3 rainLCol = mix(uClLCol, greyL  * vec3(0.37, 0.39, 0.43), rainOnly * (1.0 - uNight * 0.55) * 0.96);
          vec3 rainAT   = mix(uClAmbT, greyAT * vec3(0.35, 0.38, 0.43), rainOnly * (1.0 - uNight * 0.55) * 0.96);
          vec3 rainAB   = mix(uClAmbB, greyAB * vec3(0.16, 0.18, 0.22), rainOnly * (1.0 - uNight * 0.55) * 0.98);
          /* Awan Badai -> puncak perak-abu terang kena matahari kontras tajam lawan perut charcoal-gunmetal gelap! */
          vec3 stLMul  = mix(vec3(0.74, 0.77, 0.82), vec3(0.92, 1.04, 1.30), uNight);
          vec3 stATMul = mix(vec3(0.46, 0.50, 0.56), vec3(0.88, 1.00, 1.24), uNight);
          vec3 stABMul = mix(vec3(0.15, 0.17, 0.21), vec3(0.88, 0.82, 0.78), uNight);
          vec3 lCol  = mix(rainLCol, greyL  * stLMul,  _gWS * (1.0 - uNight * 0.65)) * mix(vec3(1.0), stLMul,  _gWS * uNight * 0.65);
          vec3 ambT  = mix(rainAT,   greyAT * stATMul, _gWS * (1.0 - uNight * 0.65)) * mix(vec3(1.0), stATMul, _gWS * uNight * 0.65);
          vec3 ambB  = mix(rainAB,   greyAB * stABMul, _gWS * (1.0 - uNight * 0.65)) * mix(vec3(1.0), stABMul, _gWS * uNight * 0.65);
          vec3 greyHz = vec3(dot(uClHazeCol, vec3(0.299, 0.587, 0.114)));
          vec3 hazeC = mix(uClHazeCol, greyHz * vec3(0.40, 0.43, 0.48), heavyWx * (1.0 - uNight * 0.55));

          float cosA = dot(rdL, lL);
          float ph = mix(hgN(cosA, -0.2), hgN(cosA, 0.62), mix(0.40, 0.48, uNight));
          float celLow = 1.0 - smoothstep(0.10, 0.68, trueL.y);
          vec2 lHor = normalize(lL.xz + vec2(1e-5, 0.0));

          /* Kanal Petir Volumetrik 3D: dari mahkota anvil (flashA) turun ke titik keluar perut awan (flashB)! */
          vec3 flashA  = uFlash  > 0.01 ? (rotToLocal(uFlashPos  - O, ca, sa) / s + vec3(0.0, 4.2, 0.0)) : vec3(0.0);
          vec3 flashB  = uFlash  > 0.01 ? (rotToLocal(uFlashEnd  - O, ca, sa) / s + vec3(0.0, 4.2, 0.0)) : vec3(0.0);
          vec3 flash2L = uFlash2 > 0.01 ? (rotToLocal(uFlash2Pos - O, ca, sa) / s + vec3(0.0, 4.2, 0.0)) : vec3(0.0);
          float cityGlow = 0.0;
          if (uNight > 0.04) {
            vec2 suvC = clamp((c.xy - uMapXf.xy) / max(uMapXf.zw, vec2(1.0)), 0.0, 1.0);
            cityGlow = texture2D(uLampTex, suvC).r;
          }

          /* Exposure awan konsisten: Cerah siang 0.92, Hujan deras mendung ~0.52, Badai siang ~0.62 (puncak terang, perut tetap gelap!), Malam 0.30..0.50 */
          float wxExpMul = mix(1.0, mix(0.52, 0.62, _gWS), heavyWx * (1.0 - uNight * 0.62));
          float clExp = mix(0.92, clamp(uClLightP.z, 0.30, 0.50), uNight) * wxExpMul;

          /* 2-Phase Adaptive Surface March: fast empty-air skip + 1-step surface bisection + fine interior crust step
             -> eliminates horizontal pancake slicing completely while keeping total shaded steps lean! */
          float rayLen = tEnd - tStart;
          float baseStep = mix(0.76, 0.58, smoothstep(0.35, 1.0, uZoom));
          float coarseStep = max(baseStep, rayLen / max(uClSteps * 0.90, 22.0));
          float fineStep = min(coarseStep, mix(0.76, 0.60, smoothstep(0.35, 1.0, uZoom)));
          float effEdge = mix(_gEdge, clamp(_gEdge * 0.92, 1.08, 1.64), _gWS) * (1.0 + _gEvap * 0.45);
          float extK = mix(0.74, 1.14, _gWS) * (1.0 + 0.24 * rainOnly);
          float t = tStart + jC * fineStep;
          bool inCloud = false;
          float prevStep = coarseStep;
          int maxSteps = int(clamp(uClSteps + _gWS * 8.0, ${k.mobileLite?"14.0":"22.0"}, ${k.mobileLite?"24.0":"36.0"}));
          for (int i = 0; i < 36; i++) {
            if (i >= maxSteps || t > tEnd || T < 0.04) break;
            vec3 p = roL + rdL * t;
            float cd = shapeD(p);
            if (cd > 2.8) {
              inCloud = false;
              float ds = max(cd * 0.82, coarseStep * 1.25);
              t += ds;
              prevStep = ds;
              continue;
            }
            float d = fullD(p, cd);
            float nEdge = uClNoiseOn > 0.5 ? texture(uClNoise3D, p * (0.09 / 8.0)).g : _vn3(p * 0.09);
            float w = mix(0.58, 1.95, nEdge) * effEdge;
            vec3 bDist = min(p - bMin, bMax - p);
            float boxFade = smoothstep(0.0, 3.0, min(bDist.x, min(bDist.y, bDist.z)));
            float dens = pow(clamp(-d / max(w, 0.08), 0.0, 1.0), mix(1.04, 1.14, _gWS)) * mix(3.35, 4.35, _gWS) * effDens * boxFade;
            if (dens > 0.02) {
              if (!inCloud && prevStep > fineStep * 1.18) {
                t = max(tStart, t - min(prevStep * 0.50, coarseStep * 0.70));
                inCloud = true;
                prevStep = fineStep;
                continue;
              }
              inCloud = true;
              /* Crisp directional normal at 0.95 + combined near/deep sun self-shadow (sculpted cauliflower depth at 2-3x shapeD!) */
              vec3 pl = p + lL * 0.95;
              float cdL = shapeD(pl);
              float ndl = clamp((cdL - cd) / 0.95, -1.0, 1.0);
              float diff = pow(clamp(ndl * 0.55 + 0.45, 0.0, 1.0), 1.55);
              float nNearL = uClNoiseOn > 0.5 ? texture(uClNoise3D, (pl - _gWOff * 0.35) * (0.35 / 8.0)).r : _vn3((pl - _gWOff * 0.35) * 0.35);
              float dNearL = clamp(-cdL / 3.0 + 0.35, 0.0, 1.0) * (0.6 + 0.8 * nNearL) * 2.5;
              float dDeep1 = densLite(p + lL * 2.45);
              float L;
              if (uClShSteps >= 2.5 || (uClShSteps >= 1.5 && heavyWx > 0.15)) {
                L = (dNearL * 0.35 + dDeep1 * 0.85 + densLite(p + lL * 4.8)) * 1.72;
              } else {
                L = dNearL * 0.75 + dDeep1 * 3.05;
              }
              /* Self-shadow & absorption fisik kuat pada awan hujan & badai -> perut hujan gelap dramatis, puncak anvil tetap bercahaya perak! */
              float shadow = exp(-L * mix(0.55, 1.02, heavyWx) * min(effDens, 3.0));
              float multiScat = (0.36 * exp(-L * 0.22) + 0.14 * exp(-L * 0.08)) * mix(1.0, 0.34, heavyWx);
              float pw = 1.0 - exp(-dens * 2.5);
              float h01 = smoothstep(4.0, mix(15.0, 22.5, _gWS), p.y);
              float nCr = uClNoiseOn > 0.5 ? texture(uClNoise3D, (p - _gWOff) * (0.26 / 8.0)).r : _vn3((p - _gWOff) * 0.26);
              float crease = smoothstep(0.06, 0.62, abs(2.0 * nCr - 1.0));
              float baseAO = mix(0.62, mix(0.28, 0.20, _gWS), heavyWx);
              float ao = (1.0 - mix(0.30, 0.52, heavyWx) * clamp(-d / 5.5, 0.0, 1.0)) * mix(baseAO, 1.0, smoothstep(4.0, 14.5, p.y)) * mix(0.74, 1.0, crease);
              float pRad = length(p.xz);
              float azDot = dot(p.xz / max(pRad, 2.5), lHor) * smoothstep(1.2, 10.5, pRad);
              float azFace = clamp(azDot * 0.5 + 0.5, 0.0, 1.0);
              vec3 azAmbTint = mix(
                mix(vec3(0.76, 0.85, 1.04), vec3(1.16, 1.07, 0.94), azFace),
                mix(vec3(0.66, 0.74, 0.92), vec3(1.24, 1.36, 1.62), azFace),
                uNight
              );
              /* Matikan suntikan tint biru/warm pada awan hujan/badai agar tetap slate-gray bersih! */
              float azTintW = (0.48 + 0.52 * celLow) * (1.0 - heavyWx * 0.72 * (1.0 - uNight * 0.5));
              vec3 amb = mix(ambB, ambT, h01) * ao * mix(vec3(1.0), azAmbTint, azTintW) + hazeC * mix(0.16, 0.08, heavyWx) * (1.0 - h01);
              float edgeThin = smoothstep(-2.4, -0.05, d) * (1.0 - pw * 0.65);
              float azRim = smoothstep(0.36, 0.96, azFace) * edgeThin * (0.40 + 0.85 * celLow) * (0.35 + 0.65 * shadow);
              float dirMod = mix(0.72, 1.24, azFace);
              float rainSheen = mix(1.0, 0.36, heavyWx);
              vec3 S = lCol * (shadow * (diff * 1.05 * dirMod + ph * 0.52 * rainSheen * (0.6 + 0.8 * pw)) + multiScat + azRim * 0.78 * rainSheen) + amb;
              if (uNight > 0.04) {
                S += vec3(0.95, 0.56, 0.24) * (0.14 + 0.85 * cityGlow) * (1.0 - h01 * 0.72) * uNight * (0.55 + 0.45 * ovCloud + 0.65 * _gWS);
              }
              /* Terapkan exposure awan SEBELUM volumetric internal lightning agar kilatan memancar tajam dari dalam di Pagi/Siang/Sore/Malam! */
              S *= clExp;
              if (uFlash > 0.01) {
                /* Volumetric In-Cloud Lightning 3-Lapis Halus (silky backlit translucency, nol pola voxel kotak!): */
                float dSeg = segDist(p, flashA, flashB);
                float dExit = length(p - flashB);
                float optBacklit = smoothstep(-5.2, -0.2, d) * (0.55 + 0.45 * crease);
                float coreCh = exp(-dSeg * 0.26);
                float sheetG = exp(-dSeg * max(uFlashP.x, 0.032));
                float exitG  = exp(-dExit * 0.15) * (1.0 - h01 * 0.65);
                float stVis  = (0.42 + 0.58 * _gWS) * mix(1.02, 1.48, uNight);
                vec3 vFlash = uFlashCoreCol * (coreCh * 2.10 + exitG * 1.45)
                            + uFlashCol * sheetG * (0.95 + 1.35 * optBacklit) * (1.12 - h01 * 0.42);
                S += vFlash * uFlash * stVis;
              }
              if (uFlash2 > 0.01) {
                float d2 = length(p - flash2L);
                float optBacklit2 = smoothstep(-5.2, -0.2, d) * (0.55 + 0.45 * crease);
                float fGlow2 = exp(-d2 * max(uFlash2P.x, 0.032));
                S += uFlash2Col * uFlash2 * fGlow2 * (0.92 + 1.15 * optBacklit2) * (1.08 - h01 * 0.45) * (0.40 + 0.60 * _gWS) * mix(0.90, 1.42, uNight);
              }
              float dFade = smoothstep(0.0, 2.2, tSceneL - t);
              float a = (1.0 - exp(-dens * fineStep * extK)) * dFade * _gAlpha;
              acc += T * a * S;
              T *= 1.0 - a;
              t += fineStep;
              prevStep = fineStep;
            } else {
              /* Release inCloud once clear of cloud surface so rays passing under a storm anvil sprint across the air gap to hit the lower rain shelf & coalescence bridge! */
              if (d > 0.35) inCloud = false;
              float ds = inCloud ? (fineStep * 1.15) : clamp(d * 0.72 + fineStep * 0.65, fineStep, coarseStep);
              t += ds;
              prevStep = ds;
            }
          }
        }

        void main(){
          float sceneD = texture2D(tDepth, vUv).r;
          if (uOpacity < 0.004 && uVeilK < 0.01 && uRainOn < 0.02) { gl_FragColor = vec4(0.0); return; }

          vec3 ro = _wfd(vUv, mix(0.0, 1.0, uRevZ));
          vec3 pMidW = _wfd(vUv, 0.5);
          vec3 rd = normalize(pMidW - ro);
          bool hitSc = uRevZ > 0.5 ? (sceneD > 0.00004) : (sceneD < 0.9992);
          vec3 Pg = hitSc ? _wfd(vUv, sceneD) : vec3(0.0);
          float tScene = hitSc ? length(Pg - ro) : 1e6;

          vec3 trueL = normalize(uClSun);
          float fwd = max(dot(rd, trueL), 0.0);
          float fwd2 = fwd * fwd, fwd3 = fwd2 * fwd, fwd4 = fwd2 * fwd2;
          float lowSun = (1.0 - smoothstep(-0.02, 0.48, uSunTrue.y)) * smoothstep(-0.14, 0.01, uSunTrue.y);
          float lowMoon = (1.0 - smoothstep(-0.02, 0.52, uMoonTrue.y)) * smoothstep(-0.14, 0.02, uMoonTrue.y) * uNight;
          /* Post-TAA static blue-noise-like IGN (0 temporal speckle/boiling; dihaluskan oleh bilateral upsample di blitMat!) */
          float jC = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));

          /* ================= 1) AWAN VOLUMETRIK STYLE 02 + CUMULONIMBUS (ELLIPSOID CULL + 8-SLOT CENTER-DEPTH SORT -> NOL EVICTION & NOL GARIS POTONG!) ================= */
          vec3 cumCol = vec3(0.0);
          float cumAlpha = 0.0;
          if (uCumOn > 0.5 && uOpacity > 0.004) {
            int hIdx[8];
            float hT[8];
            int nHit = 0;

            for (int i = 0; i < 12; i++) {
              vec4 c = uCl[i];
              vec4 st = uClState[i];
              if (c.z < 1.0 || st.z < 0.01) continue;
              vec4 meta = uClMeta[i];
              vec4 mg = uClMerge[i];
              float s = max(c.z / 18.0, 1.0);
              vec3 O = vec3(c.x, meta.x, c.y);
              vec3 roL = rotToLocal(ro - O, meta.z, meta.w) / s + vec3(0.0, 4.2, 0.0);
              vec3 rdL = rotToLocal(rd, meta.z, meta.w);
              vec3 hbMin, hbMax;
              cloudBounds(st.y, mg, hbMin, hbMax);
              vec2 hit = boxHit(roL, rdL, hbMin, hbMax);
              float tEnter = max(hit.x, 0.0) * s;
              float tExit  = min(hit.y * s, tScene);
              if (tExit > tEnter + 0.5) {
                /* Tolak sudut kosong AABB lewat uji elipsoid ketat (buang >45% sudut hampa tanpa memotong awan asli!) */
                vec3 eCen = 0.5 * (hbMin + hbMax);
                vec3 eInv = 1.0 / max(0.5 * (hbMax - hbMin), vec3(1.0));
                vec3 eo = (roL - eCen) * eInv;
                vec3 ed = rdL * eInv;
                float eb = dot(eo, ed);
                float ea = max(dot(ed, ed), 1e-6);
                float eMinD2 = dot(eo, eo) - (eb * eb) / ea;
                if (eMinD2 > 1.08) continue;

                vec3 cMid = vec3(c.x, meta.x + mix(6.5, 11.0, st.y) * s, c.y);
                float tSort = dot(cMid - ro, rd);
                /* Insertion sort ke 8 slot (nol eviction saat 5-8 awan berdekatan, early-out otomatis lewat T <= 0.03!) */
                if (nHit < 8) {
                  int pos = nHit;
                  for (int k = 7; k >= 0; k--) {
                    if (k < nHit && tSort < hT[k]) {
                      hT[k + 1] = hT[k];
                      hIdx[k + 1] = hIdx[k];
                      pos = k;
                    }
                  }
                  hT[pos] = tSort;
                  hIdx[pos] = i;
                  nHit++;
                } else if (tSort < hT[7]) {
                  int pos = 7;
                  for (int k = 6; k >= 0; k--) {
                    if (tSort < hT[k]) {
                      hT[k + 1] = hT[k];
                      hIdx[k + 1] = hIdx[k];
                      pos = k;
                    }
                  }
                  hT[pos] = tSort;
                  hIdx[pos] = i;
                }
              }
            }

            if (nHit > 0) {
              float T = 1.0;
              vec3 acc = vec3(0.0);
              /* Count only clouds that actually absorb light; honor CFG.cloudMaxPerPx (never override uClMaxHit=2 back to 3!) */
              int maxDrawn = int(clamp(uClMaxHit, 1.0, 6.0));
              int drawn = 0;
              for (int ci = 0; ci < 8; ci++) {
                if (ci >= nHit || drawn >= maxDrawn || T <= 0.03) break;
                int id = hIdx[ci];
                float prevT = T;
                marchOneCloud(ro, rd, tScene, id, uCl[id], uClMeta[id], uClState[id], uClAnim[id], uClMerge[id], uClExtra[id], trueL, jC, acc, T);
                if (T < prevT - 0.02) drawn++;
              }
              cumAlpha = 1.0 - T;
              if (cumAlpha > 0.002) {
                vec3 pRef = ro + rd * (hT[0] + 60.0);
                float atmK = smoothstep(750.0, 3800.0, length(pRef.xz - uCamXZ)) * clamp(uClLightP.y, 0.0, 2.0);
                vec3 hz = uSkyHorCol * mix(1.10, clamp(uClLightP.z, 0.30, 0.50) * 1.45, uNight);
                acc = mix(acc, hz * cumAlpha, clamp(atmK * 0.36, 0.0, 0.45));
                cumAlpha *= 1.0 - clamp(atmK * 0.18, 0.0, 0.25);
                if (uCDbg > 0.5) acc = vec3(cumAlpha, uClState[hIdx[0]].x, uClState[hIdx[0]].y) * cumAlpha;
                cumCol = acc * uOpacity;
                cumAlpha = clamp(cumAlpha * uOpacity, 0.0, 0.99);
              }
            }
          }

          /* ================= 1B) TIRAI HUJAN VOLUMETRIK 3D (TERKUNCI KETAT 1:1 KE PERUT AWAN, 3D SLAB SOFT-ENVELOPE TANPA POTONGAN DIAGONAL!) ================= */
          vec3 rainVCol = vec3(0.0);
          float rainVA = 0.0;
          if (uRainOn > 0.02 && abs(rd.y) > 0.02) {
            float topMax = uClY + 24.0;
            float taR = (0.0 - ro.y) / rd.y, tbR = (topMax - ro.y) / rd.y;
            float t0R = max(0.0, min(taR, tbR)), t1R = min(tScene, max(taR, tbR));
            if (t1R > t0R + 3.0) {
              vec3 pRefR = ro + rd * (0.5 * (t0R + t1R));
              vec4 hr0 = vec4(0.0), hr1 = vec4(0.0), hr2 = vec4(0.0);
              vec3 ha0 = vec3(1.0, 0.0, 1.0), ha1 = vec3(1.0, 0.0, 1.0), ha2 = vec3(1.0, 0.0, 1.0);
              float hb0 = uClY, hb1 = uClY, hb2 = uClY;
              int nRain = 0;
              for (int i = 0; i < 8; i++) {
                vec4 rc = uRainCell[i];
                if (rc.w < 0.04) continue;
                vec2 dpR = pRefR.xz - rc.xy;
                float rLim = rc.z * 1.90 + 140.0;
                if (dot(dpR, dpR) < rLim * rLim) {
                  float by = uClMeta[i].x - 8.0;
                  vec3 ha = vec3(uClMeta[i].z, uClMeta[i].w, clamp(abs(uClState[i].w), 0.78, 1.24));
                  if (nRain == 0) { hr0 = rc; hb0 = by; ha0 = ha; nRain = 1; }
                  else if (nRain == 1) { hr1 = rc; hb1 = by; ha1 = ha; nRain = 2; }
                  else if (nRain == 2) { hr2 = rc; hb2 = by; ha2 = ha; nRain = 3; break; }
                }
              }
              if (nRain > 0) {
                const int RSTEPS = 10;
                float dtR = (t1R - t0R) / float(RSTEPS);
                float jR = fract(jC + 0.381966);
                vec2 wDirR = normalize(uWind.xy + vec2(1e-4, 0.0));
                float rTrans = 1.0, stPeak = 0.0;
                for (int s = 0; s < RSTEPS; s++) {
                  if (rTrans < 0.08) break;
                  float ts = t0R + (float(s) + jR) * dtR;
                  vec3 p = ro + rd * ts;
                  vec2 dP = min(p.xz - uMapXf.xy, (uMapXf.xy + uMapXf.zw) - p.xz);
                  float slabR = smoothstep(0.0, 145.0, min(dP.x, dP.y));
                  if (slabR < 0.01) continue;
                  float softHit = smoothstep(0.0, 24.0, tScene - ts);
                  float curSwirl = 1.0;
                  vec3 pEff = p;
                  if (uClPtr.w > 0.02) {
                    vec2 dcR = p.xz - uClPtr.xz;
                    float ldR = length(dcR);
                    float prR = max(uClPtrRad, 14.0);
                    float hR = smoothstep(prR * 0.18, prR * 1.10, ldR);
                    pEff.xz += (dcR / max(ldR, 1.0)) * (1.0 - hR) * uClPtr.w * 20.0;
                    curSwirl = mix(1.0, 0.35 + 0.65 * hR, uClPtr.w * 0.72);
                  }
                  float rDens = 0.0, stMax = 0.0;
                  for (int k = 0; k < 3; k++) {
                    if (k >= nRain) break;
                    vec4 rc = k == 0 ? hr0 : (k == 1 ? hr1 : hr2);
                    float topR = k == 0 ? hb0 : (k == 1 ? hb1 : hb2);
                    vec3 ha = k == 0 ? ha0 : (k == 1 ? ha1 : ha2);
                    if (pEff.y > topR + 2.0) continue;
                    float isSt = clamp(max(uStormK, smoothstep(0.95, 1.25, rc.w)), 0.0, 1.0);
                    float fallF = clamp((topR - pEff.y) / max(topR, 1.0), 0.0, 1.0);
                    vec2 adv = wDirR * (fallF * fallF * mix(22.0, 56.0, isSt));
                    float outF = 1.0 - smoothstep(0.0, 48.0, pEff.y);
                    float radEff = rc.z * (0.78 + isSt * 0.12 * outF);
                    vec2 dpE = (pEff.xz - adv) - rc.xy;
                    vec2 dpL = vec2(dpE.x * ha.x + dpE.y * ha.y, -dpE.x * ha.y + dpE.y * ha.x);
                    dpL.x /= ha.z; dpL.y *= sqrt(ha.z);
                    float dCell = length(dpL) / max(radEff, 1.0);
                    if (dCell >= 1.02) continue;
                    float radB = max(1e-4, 1.0 - dCell * 0.94);
                    float radial = mix(radB * sqrt(radB), radB * pow(radB, 0.30), isSt);
                    float topJoin = 1.0 - smoothstep(topR - 58.0, topR, pEff.y);
                    vec3 pSh = vec3((pEff.x - adv.x) * 0.028, pEff.y * 0.0075 + uTime * mix(1.15, 2.45, isSt), (pEff.z - adv.y) * 0.028);
                    float sN0 = uClNoiseOn > 0.5 ? texture(uClNoise3D, pSh * (1.0 / 8.0)).r : _vn3(pSh);
                    float sN1 = uClNoiseOn > 0.5 ? texture(uClNoise3D, (pSh * 2.3 + vec3(7.1, uTime * 1.4, 3.7)) * (1.0 / 8.0)).g : _vn3(pSh * 2.3 + vec3(7.1, uTime * 1.4, 3.7));
                    float sheetN = sN0 * 0.62 + sN1 * 0.38;
                    float gustWave = 1.0 + isSt * 0.48 * sin(dot(pEff.xz, wDirR) * 0.022 - uTime * 3.4 + sheetN * 3.0);
                    float curtain = radial * topJoin * smoothstep(0.24, 0.78, sheetN) * clamp(rc.w, 0.0, 1.30) * gustWave;
                    /* Ground-impact splash mist skirt (0..26m) subtle enough to keep 20m close-up blacks deep & crisp! */
                    float groundSkirt = exp(-max(pEff.y, 0.0) / 24.0) * radial * clamp(rc.w, 0.0, 1.25) * (0.20 + 0.14 * isSt);
                    rDens += (curtain + groundSkirt) * softHit * slabR * mix(0.74, 0.92, isSt) * curSwirl;
                    stMax = max(stMax, isSt);
                  }
                  if (rDens < 0.008) continue;
                  vec3 dayR = mix(mix(uShadeCol * 0.90, uCloudCol * 0.78, 0.36), uShadeCol * vec3(0.44, 0.50, 0.64), stMax);
                  vec3 cR = dayR + uCloudCol * fwd4 * 0.24 * (1.0 - stMax * 0.48) * (1.0 - uNight);
                  if (uNight > 0.04) {
                    vec2 suvR = clamp((p.xz - uMapXf.xy) / max(uMapXf.zw, vec2(1.0)), 0.0, 1.0);
                    float lampR = texture2D(uLampTex, suvR).r * exp(-max(p.y, 0.0) / 58.0);
                    vec3 nightR = vec3(0.18, 0.25, 0.40) * (0.42 + 0.35 * (1.0 - stMax)) + vec3(0.92, 0.54, 0.22) * (0.06 + 0.92 * lampR) * 0.62;
                    cR = mix(cR, nightR, uNight * 0.94);
                  }
                  if (uFlash > 0.01) {
                    cR += uFlashCol * uFlash * exp(-length(p - uFlashPos) / max(uFlashP.z, 180.0)) * mix(0.65, 0.95, uNight);
                  }
                  if (uFlash2 > 0.01) {
                    cR += uFlash2Col * uFlash2 * exp(-length(p - uFlash2Pos) / max(uFlash2P.z, 180.0)) * mix(0.55, 0.85, uNight);
                  }
                  float stepRA = 1.0 - exp(-rDens * dtR * mix(0.0108, 0.0138, stMax));
                  rainVCol += cR * stepRA * rTrans;
                  rTrans *= (1.0 - stepRA);
                  stPeak = max(stPeak, stMax);
                }
                float rainZoomF = mix(1.0, 0.46, smoothstep(1.4, 3.6, uZoom));
                float rawRA = (1.0 - rTrans) * rainZoomF;
                rainVA = min(rawRA, mix(0.42, 0.52, stPeak));
                rainVCol *= rainZoomF * (rainVA / max(rawRA, 1e-4));
              }
            }
          }

          /* Komposit premultiplied eksak untuk Cumulus + Rain (Cirrus/Cirrostratus dirender di blitMat 100% FULL-RES bebas blur & bebas potong!) */
          vec3 atmCol = cumCol + rainVCol * (1.0 - cumAlpha);
          float atmA = clamp(cumAlpha + rainVA * (1.0 - cumAlpha), 0.0, 0.995);
          gl_FragColor = vec4(clamp(atmCol, 0.0, 12.0), clamp(atmA, 0.0, 0.995));
        }`}),this.qCloud=new Ut(this.volCloudMat),this.blitNF=new I(1,8e3,1),this.blitTol=new we(4,0),this.rtCirrus=new Gt(4,4,{type:Ot,depthBuffer:!1,minFilter:Oe,magFilter:Oe}),this.rtCirrusPrev=k.mobileUltra?null:new Gt(4,4,{type:Ot,depthBuffer:!1,minFilter:Oe,magFilter:Oe}),this._cirHasValid=!1,this._cirPrevValid=!1,this._cirIdlePhase=0,this._cirrusRenderCount=0,this._lastCirT=-1e9,this._lastCirCam="",this.cirrusMat=new fe({depthTest:!1,depthWrite:!1,blending:t0,uniforms:{tDepth:{value:fa},uTime:m.uTime,uNight:m.uNight,uRevZ:m.uRevZ,uMapXf:m.uMapXf,uClY:m.uClY,uClPtr:m.uClPtr,uClPtrRad:m.uClPtrRad,uSkyZenCol:m.uSkyZenCol,uLampTex:m.uLampTex,uCloudCol:ee.uCloudCol,uSunTrue:ee.uSunTrue,uMoonTrue:ee.uMoonTrue,uTodPhase:ee.uTodPhase,uClLightP:ee.uClLightP,uVeilK:Se.uVeilK,uVeilAdv:Se.uVeilAdv,uVeilDiurnal:Se.uVeilDiurnal,uCirP1:Se.uCirP1,uCirP2:Se.uCirP2,uCirLayers:this.volCloudMat.uniforms.uCirLayers,uInvProjC:{value:this.invProj},uCamWorldC:{value:this.camWorld},uIsOrthoC:this.volCloudMat.uniforms.uIsOrthoC,uVeilOn:this.volCloudMat.uniforms.uVeilOn},vertexShader:a,fragmentShader:`
        uniform sampler2D tDepth, uLampTex;
        uniform float uTime, uNight, uRevZ, uClY, uClPtrRad, uVeilK, uVeilDiurnal, uCirLayers, uIsOrthoC, uVeilOn;
        uniform vec2 uVeilAdv;
        uniform vec3 uSkyZenCol, uCloudCol, uSunTrue, uMoonTrue;
        uniform vec4 uMapXf, uClPtr, uTodPhase, uClLightP, uCirP1, uCirP2;
        uniform mat4 uInvProjC, uCamWorldC;
        varying vec2 vUv;

        float _ch12(vec2 p){
          vec3 p3 = fract(vec3(p.xyx) * 0.1031);
          p3 += dot(p3, p3.yzx + 33.33);
          return fract((p3.x + p3.y) * p3.z);
        }
        /* C2 quintic smooth value noise (zero derivative kinks / square grid artifacts!) */
        float _qn2(vec2 p){
          vec2 i = floor(p), f = fract(p);
          vec2 u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
          return mix(
            mix(_ch12(i), _ch12(i + vec2(1.0, 0.0)), u.x),
            mix(_ch12(i + vec2(0.0, 1.0)), _ch12(i + vec2(1.0, 1.0)), u.x),
            u.y
          );
        }
        float _qn2s(vec2 p){
          return (_qn2(p) - 0.5) * 2.25;
        }
        vec3 _wfdB(vec2 uv, float z){
          float nz = mix(z * 2.0 - 1.0, z, uRevZ);
          vec4 v = uInvProjC * vec4(uv * 2.0 - 1.0, nz, 1.0);
          v /= v.w;
          return (uCamWorldC * v).xyz;
        }
        /* Metric-space band-limited organic silk FBM (physical 2.8:1 wind shear -> ZERO 34:1 contrail barcodes!) */
        float cirrusSilkM(vec2 rpM, vec2 sOff, float tSh, float aa1, float aa2, out vec2 outWarp){
          vec2 pM = vec2(rpM.x * 0.0038, rpM.y * 0.0108) + sOff;
          vec2 w1 = vec2(
            _qn2s(pM * 0.72 + vec2(-tSh * 0.20, 2.7)),
            _qn2s(pM * 0.72 + vec2(4.3 - tSh * 0.16, 9.1))
          );
          outWarp = w1;
          vec2 q = pM + vec2(w1.x * 0.34, w1.y * 0.64);
          float w2 = aa1 > 0.005 ? _qn2s(q * 1.75 + vec2(6.1 - tSh * 0.32, 8.3)) * aa1 : 0.0;
          q += vec2(-w2 * 0.10, w2 * 0.26);
          /* 3 rotated band-limited silk octaves (metric wavelengths ~65m, ~28m, ~14m -> silky smooth at all zooms!) */
          float s0 = clamp(0.5 + 0.5 * _qn2s(vec2(q.x * 0.85 - tSh * 0.26, q.y * 1.45)), 0.0, 1.0);
          vec2 q1 = vec2(q.x * 0.982 - q.y * 0.191, q.x * 0.191 + q.y * 0.982);
          float s1 = aa1 > 0.005 ? clamp(0.5 + 0.5 * _qn2s(vec2(q1.x * 1.85 - tSh * 0.44 + 5.3, q1.y * 3.15 + s0 * 0.92)), 0.0, 1.0) : s0;
          vec2 q2 = vec2(q.x * 0.970 + q.y * 0.242, -q.x * 0.242 + q.y * 0.970);
          float s2 = aa2 > 0.005 ? clamp(0.5 + 0.5 * _qn2s(vec2(q2.x * 3.65 - tSh * 0.68 + 11.7, q2.y * 6.20 + s1 * 0.85)), 0.0, 1.0) : s1;
          float w0 = 0.50, w1w = 0.34 * aa1, w2w = 0.16 * aa2;
          return (s0 * w0 + s1 * w1w + s2 * w2w) / (w0 + w1w + w2w);
        }

        void evalCirrusFull(
          vec2 worldXZ, vec2 adv, float lSeed, vec2 wDir, vec2 sun2D,
          vec2 cellSz, float lenMul, float spdMul, float cycSpd, float curlAmt, float densMul, float pxW, float actCut,
          out float outWisp, out float outRelief, out float outCore
        ){
          vec2 wPerp = vec2(-wDir.y, wDir.x);
          vec2 flowW = worldXZ - adv;
          vec2 pFlow = vec2(dot(flowW, wDir), dot(flowW, wPerp));
          vec2 baseCell = floor(pFlow / cellSz);
          float wSum = 0.0, rAcc = 0.0, cAcc = 0.0;
          for (int ix = -1; ix <= 1; ix++) {
            for (int iz = -1; iz <= 1; iz++) {
              vec2 cid = baseCell + vec2(float(ix), float(iz));
              float hPer = _ch12(cid + vec2(43.3 + lSeed, 29.1));
              float hPh  = _ch12(cid + vec2(59.9, 17.7 + lSeed));
              float period = mix(48.0, 92.0, hPer) / max(cycSpd, 0.12);
              float rawT = uTime / period + hPh;
              float gen = floor(rawT);
              float u = fract(rawT);
              if (u < 0.01 || u > 0.98) continue;

              vec2 gSeed = cid + vec2(gen * 13.7 + lSeed * 3.1, gen * 7.3 - lSeed * 2.3);
              float h1 = _ch12(gSeed + vec2(1.7, 3.1));
              float h2 = _ch12(gSeed + vec2(7.3, 11.9));
              float h3 = _ch12(gSeed + vec2(19.1, 5.7));
              float h4 = _ch12(gSeed + vec2(31.7, 13.3));
              float h5 = _ch12(gSeed + vec2(53.3, 27.1));
              float h6 = _ch12(gSeed + vec2(67.9, 11.3));
              float h7 = _ch12(gSeed + vec2(73.1, 41.3));
              float kind = _ch12(gSeed + vec2(91.7, 23.9));

              /* Ruang bernapas alami (65-75% langit tetap bersih lega -> bukan penuh coretan!) */
              if (h7 < actCut) continue;

              /* Strict 3x3 invariant: jitter <= 0.16*cellSz -> reach 1.34*cellSz -> ZERO cell-boundary clipping! */
              vec2 cPos = (cid + 0.5 + (vec2(h1, h2) - 0.5) * 0.32) * cellSz;
              vec2 dp = pFlow - cPos;
              if (abs(dp.x) > cellSz.x * 1.12 || abs(dp.y) > cellSz.y * 0.96) continue;
              float ang = (h3 - 0.5) * 0.24;
              float caV = cos(ang), saV = sin(ang);
              vec2 rp = vec2(dp.x * caV - dp.y * saV, dp.x * saV + dp.y * caV);

              /* 4 MORFOLOGI ATMOSFER ALAMI (lebar organik & melengkung -> bukan garis contrail kaku!): */
              float lenH, widH;
              if (kind < 0.36) {
                /* Type 1: Long Sweeping Cirrus Fibratus (sapuan kuas sutra panjang melengkung 0.9..1.65 km) */
                lenH = mix(440.0, 840.0, h6) * lenMul;
                widH = mix(115.0, 205.0, h4);
              } else if (kind < 0.62) {
                /* Type 2: Hooked Cirrus Uncinus (kepala kristal es lembut + ekor mare's tail melengkung) */
                lenH = mix(300.0, 580.0, h6) * lenMul;
                widH = mix(105.0, 185.0, h4);
              } else if (kind < 0.80) {
                /* Type 3: Feathered Cirrus Floccus Wisps (sulur pendek halus berbulu pemecah ritme) */
                lenH = mix(190.0, 360.0, h6) * lenMul;
                widH = mix(95.0, 165.0, h4);
              } else {
                /* Type 4: Broad Cirrostratus Undulatus (selubung sutra lebar transparan beriak lembut) */
                lenH = mix(500.0, 880.0, h6) * lenMul;
                widH = mix(210.0, 330.0, h4);
              }
              float grow = mix(0.60, 1.0, smoothstep(0.01, 0.24, u));
              lenH = min(lenH * grow, cellSz.x * 0.92);
              widH = min(widH, cellSz.y * (kind >= 0.80 ? 0.38 : 0.28));

              float uX = rp.x / max(lenH, 1.0);
              if (abs(uX) > 1.06 || abs(rp.y) > widH * 2.45) continue;

              /* Macro organic jet-stream curvature in METERS (sweeping curves, ZERO ruler-straight contrails!) */
              float curveSign = h5 < 0.5 ? 1.0 : -1.0;
              float curveM = 0.0;
              if (kind < 0.36) {
                curveM = curveSign * curlAmt * widH * (0.64 * sin(uX * 2.10 + h2 * 6.28 + u * 0.45) + 0.32 * cos(uX * 1.05 - h1 * 4.2));
              } else if (kind < 0.62) {
                float tTail = clamp((uX + 0.52) / 1.52, 0.0, 1.0);
                curveM = curveSign * curlAmt * widH * (0.82 * tTail * tTail + 0.16 * sin(tTail * 3.4 + h2 * 6.28));
              } else if (kind < 0.80) {
                curveM = curveSign * curlAmt * widH * (0.36 * sin(uX * 2.5 + h2 * 6.28));
              } else {
                curveM = curveSign * curlAmt * widH * (0.28 * sin(uX * 1.45 + h2 * 6.28));
              }
              vec2 rpC = vec2(rp.x, rp.y - curveM);
              vec2 lp = vec2(uX, rpC.y / max(widH, 1.0));
              if (abs(lp.y) > 1.55) continue;

              /* Nyquist-safe band-limiting driven by world pixel size pxW (silky at 500m, 200m, & 100m!) */
              float aa1 = 1.0 - smoothstep(10.0, 28.0, pxW);
              float aa2 = 1.0 - smoothstep(4.5, 14.0, pxW);
              float tSh = uTime * 0.045 * spdMul + u * 0.90;
              vec2 sOff = vec2(h1 * 17.3 + h5 * 5.1, h2 * 23.7);
              vec2 w1;
              float f0 = cirrusSilkM(rpC, sOff, tSh, aa1, aa2, w1);

              /* Perturb envelope softly by macro turbulence -> ragged feathered tendrils instead of oval/bar edges! */
              vec2 lpW = lp + vec2(w1.x * 0.13, w1.y * 0.34);
              float ax = abs(lpW.x);
              float tipWidth = mix(1.0, 0.46, smoothstep(0.22, 0.96, abs(uX)));
              float ay = abs(lpW.y) / max(tipWidth, 0.28);
              if (ay >= 1.15 || ax >= 1.12) continue;

              /* Outer guard on unwarped uX ensures strict 0.0 well inside cell bounds -> ZERO cell clipping! */
              float guardX = 1.0 - smoothstep(0.58, 1.05, abs(uX));
              float endTaper = exp(-ax * ax * (kind >= 0.80 ? 1.45 : 1.70)) * (1.0 - smoothstep(0.14, 1.08, ax)) * guardX;
              float sideTaper = exp(-ay * ay * (kind >= 0.80 ? 1.55 : 1.85)) * (1.0 - smoothstep(0.10, 1.12, ay));
              float env = endTaper * sideTaper;
              if (env < 0.003) continue;

              vec2 _wDummy;
              float fSun = cirrusSilkM(rpC + sun2D * 32.0, sOff, tSh, aa1, 0.0, _wDummy);

              float shapeF = f0;
              float iceHead = 0.0;
              if (kind < 0.36) {
                /* Multi-strand feathered silk plume (organic wisps, NOT parallel laser bars) */
                float plume = smoothstep(0.18, 0.86, f0);
                float rib = mix(0.84, 0.72 + 0.28 * (0.5 + 0.5 * sin(lpW.y * (3.0 + 1.8 * h4) + f0 * 3.4 + lpW.x * 1.2)), aa1);
                shapeF = clamp(mix(f0, plume, 0.45) * rib, 0.0, 1.0);
                iceHead = smoothstep(0.54, 0.88, shapeF) * 0.48;
              } else if (kind < 0.62) {
                /* Soft luminous Uncinus head + feathered sweeping fallstreak */
                vec2 dh = (lpW - vec2(-0.42, 0.0)) * vec2(2.0, 1.8);
                iceHead = exp(-dot(dh, dh)) * (0.55 + 0.45 * f0);
                shapeF = clamp(f0 * 0.92 + iceHead * 0.34, 0.0, 1.0);
              } else if (kind < 0.80) {
                /* Airy tattered Floccus wisp (feathered periphery, zero pill look!) */
                float puff = exp(-dot(lpW * vec2(1.45, 1.50), lpW * vec2(1.45, 1.50)));
                shapeF = clamp(f0 * (0.76 + 0.42 * puff), 0.0, 1.0);
                iceHead = puff * f0 * 0.52;
              } else {
                /* Broad translucent Cirrostratus Undulatus sheet with gentle Kelvin-Helmholtz ripples */
                float khAA = 1.0 - smoothstep(14.0, 38.0, pxW);
                float khWave = mix(0.84, 0.72 + 0.28 * sin(rpC.x * (0.016 + 0.008 * h3) + rpC.y * 0.008 - uTime * 0.26 * spdMul + f0 * 2.5), khAA);
                shapeF = clamp(f0 * khWave * 0.94, 0.0, 1.0);
              }

              /* Silky lifecycle fade: gentle nucleation bloom + soft sublimation mist */
              float lifeIn  = smoothstep(0.01, 0.20, u);
              float lifeOut = 1.0 - smoothstep(0.74, 0.98, u);
              float lifeK   = lifeIn * lifeOut;
              float erodeCut = mix(0.24, 0.56, 1.0 - lifeK);
              float fil = pow(smoothstep(erodeCut, erodeCut + 0.48, shapeF), 1.12) * lifeK;
              float densVar = mix(0.45, 1.0, (h7 - actCut) / max(1.0 - actCut, 0.01)) * (kind >= 0.80 ? 0.56 : 1.0) * densMul;
              float wP = env * fil * densVar;
              if (wP > 0.002) {
                float rel = clamp(0.50 + (f0 - fSun) * 2.8, 0.0, 1.0);
                wSum = min(1.0, wSum + wP * 1.28);
                rAcc += rel * wP;
                cAcc = max(cAcc, (iceHead * 0.62 + shapeF * 0.46) * wP);
              }
            }
          }
          outWisp = clamp(wSum, 0.0, 1.0);
          outRelief = wSum > 0.004 ? clamp(rAcc / max(wSum, 0.02), 0.0, 1.0) : 0.5;
          outCore = clamp(cAcc / max(wSum, 0.04), 0.0, 1.0);
        }

        void main(){
          vec4 outC = vec4(0.0);
          if (uVeilOn > 0.5 && uVeilK > 0.01) {
            float sceneD = texture2D(tDepth, vUv).r;
            bool isSky = uRevZ > 0.5 ? (sceneD <= 0.00004) : (sceneD > 0.9992);
            /* [STRICT DIORAMA CLIP] Zero cirrus/veil spill onto outer backdrop in BOTH Ortho & Perspective! */
            if (isSky) { gl_FragColor = vec4(0.0); return; }
            vec3 pN = _wfdB(vUv, mix(0.0, 1.0, uRevZ));
            vec3 pF = _wfdB(vUv, 0.5);
            vec3 rd = normalize(pF - pN);
            vec3 ro = uIsOrthoC > 0.5 ? pN : (uCamWorldC * vec4(0.0, 0.0, 0.0, 1.0)).xyz;
            float tScene = length(_wfdB(vUv, sceneD) - ro);

            if (abs(rd.y) > 0.02) {
              /* Unified organic feathered framing INSIDE diorama perimeter for BOTH Ortho & Perspective (zero edge leak!) */
              float slabFrame = 1.0;
              if (rd.y < -0.02) {
                float tG = (0.0 - ro.y) / rd.y;
                vec2 gXZ = (ro + rd * tG).xz;
                vec2 dEG = min(gXZ - uMapXf.xy, (uMapXf.xy + uMapXf.zw) - gXZ);
                float eNG = (_qn2(gXZ * 0.0020 + vec2(4.7, 9.1)) - 0.5) * 140.0;
                slabFrame = smoothstep(20.0, 290.0, min(dEG.x, dEG.y) + eNG);
              }
              if (slabFrame > 0.004) {
                float cDens = uCirP1.y, cLen = uCirP1.z, cSpd = uCirP1.w;
                float cCyc = uCirP2.x, cCurl = uCirP2.y, cHalo = uCirP2.z;
                vec3 sunL = normalize(uSunTrue);
                vec3 moonL = normalize(uMoonTrue);
                vec3 trueL = normalize(mix(sunL, moonL, smoothstep(0.35, 0.88, uNight)));
                /* Cohesive upper-troposphere jet stream (~8° natural altitude shear, ZERO criss-cross contrail grid!) */
                vec2 wDir0 = normalize(vec2(-0.92, 0.39));
                vec2 wDir1 = normalize(vec2(-0.86, 0.51));
                vec2 sProj0 = vec2(dot(trueL.xz, wDir0), dot(trueL.xz, vec2(-wDir0.y, wDir0.x)));
                vec2 sProj1 = vec2(dot(trueL.xz, wDir1), dot(trueL.xz, vec2(-wDir1.y, wDir1.x)));
                float w0 = 0.0, r0 = 0.5, k0 = 0.0, m0 = 0.0;
                float w1 = 0.0, r1 = 0.5, k1 = 0.0, m1 = 0.0;
                vec2 suvV = vec2(0.5);

                for (int li = 0; li < 2; li++) {
                  if (li == 1 && uCirLayers <= 1.5) break;
                  float yOffL = li == 0 ? 96.0 : 154.0;
                  float tVL = (uClY + yOffL - ro.y) / rd.y;
                  if (tVL > 0.0) {
                    float depthSoft = smoothstep(tVL - 18.0, tVL + 55.0, tScene);
                    if (depthSoft > 0.004) {
                      vec3 PvL = ro + rd * tVL;
                      float pxW = max(length(fwidth(PvL.xz)), 0.5);
                      if (li == 0 || m0 <= 0.005) suvV = (PvL.xz - uMapXf.xy) / max(uMapXf.zw, vec2(1.0));
                      float perspFade = uIsOrthoC > 0.5 ? 1.0 : exp(-max(tVL - 4800.0, 0.0) / 14000.0);
                      float curL = 1.0;
                      if (uClPtr.w > 0.02) {
                        float prV = max(uClPtrRad * (li == 0 ? 1.25 : 1.35), li == 0 ? 22.0 : 24.0);
                        curL = 1.0 - (1.0 - smoothstep(0.18, 1.15, length(PvL.xz - uClPtr.xz) / prV)) * (li == 0 ? 0.55 : 0.40) * uClPtr.w;
                      }
                      float wL = 0.0, rL = 0.5, kL = 0.0;
                      evalCirrusFull(
                        PvL.xz,
                        li == 0 ? uVeilAdv : (uVeilAdv * 1.38 + vec2(520.0, -340.0)),
                        li == 0 ? 0.0 : 19.3,
                        li == 0 ? wDir0 : wDir1,
                        li == 0 ? sProj0 : sProj1,
                        li == 0 ? vec2(1580.0, 920.0) : vec2(2150.0, 1280.0),
                        li == 0 ? cLen : cLen * 1.12,
                        li == 0 ? cSpd : cSpd * 1.22,
                        li == 0 ? cCyc : cCyc * 0.78,
                        li == 0 ? cCurl : cCurl * 0.92,
                        li == 0 ? cDens : cDens * 0.68,
                        pxW,
                        li == 0 ? 0.40 : 0.44,
                        wL, rL, kL
                      );
                      float mL = depthSoft * perspFade * curL;
                      if (li == 0) { m0 = mL; w0 = wL; r0 = rL; k0 = kL; }
                      else { m1 = mL; w1 = wL; r1 = rL; k1 = kL; }
                    }
                  }
                }

                float a0 = w0 * m0;
                float a1 = w1 * m1 * 0.66;
                float wTot = clamp((a0 + a1 * (1.0 - a0 * 0.55)) * uVeilDiurnal, 0.0, 1.0);
                if (wTot > 0.004) {
                  float relMix = (r0 * a0 + r1 * a1) / max(a0 + a1, 0.001);
                  float coreMix = max(k0 * smoothstep(0.0, 0.04, a0), k1 * 0.85 * smoothstep(0.0, 0.04, a1));
                  float amK = uTodPhase.x, pmK = uTodPhase.y, twK = uTodPhase.z;
                  float cosSun = dot(rd, trueL);
                  float fwd2 = pow(max(cosSun, 0.0), 2.0);
                  float fwd4 = pow(max(cosSun, 0.0), 4.0);
                  float lowSun = (1.0 - smoothstep(0.0, 0.46, sunL.y)) * smoothstep(-0.14, 0.02, sunL.y);
                  float lowMoon = (1.0 - smoothstep(0.0, 0.46, moonL.y)) * smoothstep(-0.14, 0.02, moonL.y);
                  float halo22 = exp(-pow((cosSun - 0.927) / 0.075, 2.0)) * cHalo * mix(1.0, 0.42, uNight);
                  vec3 haloTint = mix(
                    mix(vec3(1.18, 0.96, 0.78), vec3(0.90, 1.02, 1.20), smoothstep(0.89, 0.96, cosSun)),
                    vec3(0.72, 0.86, 1.18),
                    uNight
                  );
                  vec3 goldCol = mix(vec3(1.26, 1.02, 0.82), vec3(1.52, 0.80, 0.44), clamp(pmK / max(amK + pmK, 1e-3), 0.0, 1.0));
                  goldCol = mix(goldCol, vec3(1.22, 0.58, 0.74), twK * 0.60);
                  vec3 iceShadow = mix(uCloudCol * 0.90, uSkyZenCol * 1.35 + vec3(0.46, 0.52, 0.62), 0.36);
                  vec3 iceCrest  = mix(uCloudCol * 1.22, vec3(1.14, 1.17, 1.22), 0.44);
                  vec3 daySilk = mix(iceShadow, iceCrest, clamp(0.36 + 0.54 * relMix + 0.24 * coreMix, 0.0, 1.0));
                  vec3 veilCol = daySilk
                               + mix(uCloudCol, vec3(1.0, 0.98, 0.94), 0.45) * (fwd4 * 0.50 + fwd2 * 0.14) * (1.0 - uNight)
                               + haloTint * halo22 * (0.44 + 0.36 * coreMix);
                  veilCol = mix(veilCol, goldCol * (0.90 + 0.42 * relMix + 0.20 * coreMix), lowSun * (0.58 + 0.24 * fwd2));
                  if (uNight > 0.04) {
                    float cityMapV = texture2D(uLampTex, clamp(suvV, 0.0, 1.0)).r;
                    vec3 moonSilk = vec3(0.34, 0.48, 0.80) * (0.44 + 0.64 * relMix) + vec3(0.70, 0.84, 1.0) * (fwd4 * 0.44 + fwd2 * 0.14) * (0.55 + 0.75 * lowMoon) + haloTint * halo22 * 0.56 + vec3(0.90, 0.52, 0.24) * (0.06 + 0.44 * cityMapV) * 0.24;
                    veilCol = mix(veilCol, moonSilk, uNight * 0.92);
                  }
                  veilCol *= mix(1.06, clamp(uClLightP.z, 0.30, 0.50) * 1.60, uNight);
                  float veilA = clamp(wTot * slabFrame * uVeilK * mix(0.54, 0.26, uNight), 0.0, 0.56);
                  outC = vec4(clamp(veilCol * veilA, 0.0, 12.0), veilA);
                }
              }
            }
          }
          gl_FragColor = outC;
        }`}),this.qCirrus=new Ut(this.cirrusMat),this.blitMat=new fe({depthTest:!1,depthWrite:!1,blending:t0,uniforms:{tCol:{value:null},tCloud:{value:this.rtCloud.texture},tCloudPrev:{value:(this.rtCloudPrev||this.rtCloud).texture},uCloudBlend:{value:1},tCirrus:{value:this.rtCirrus.texture},tCirrusPrev:{value:(this.rtCirrusPrev||this.rtCirrus).texture},uCirBlend:{value:1},uHasCloud:{value:1},uVeilOn:this.volCloudMat.uniforms.uVeilOn,uVeilK:Se.uVeilK},vertexShader:a,fragmentShader:`
        uniform sampler2D tCol, tCloud, tCloudPrev, tCirrus, tCirrusPrev;
        uniform float uHasCloud, uVeilOn, uVeilK, uCloudBlend, uCirBlend;
        varying vec2 vUv;
        void main(){
          vec4 base = texture2D(tCol, vUv);
          vec4 cl = vec4(0.0);
          if (uHasCloud > 0.5) {
            vec4 clCur = texture2D(tCloud, vUv);
            cl = uCloudBlend >= 0.999 ? clCur : mix(texture2D(tCloudPrev, vUv), clCur, uCloudBlend);
            base.rgb = base.rgb * (1.0 - cl.a) + cl.rgb;
          }
          if (uVeilOn > 0.5 && uVeilK > 0.01 && cl.a < 0.96) {
            vec4 cirCur = texture2D(tCirrus, vUv);
            vec4 cir = uCirBlend >= 0.999 ? cirCur : mix(texture2D(tCirrusPrev, vUv), cirCur, uCirBlend);
            float vis = 1.0 - cl.a * 0.90;
            base.rgb = base.rgb * (1.0 - cir.a * vis) + cir.rgb * vis;
          }
          gl_FragColor = vec4(clamp(base.rgb, 0.0, 12.0), base.a);
        }`}),this.blitQ=new Ut(this.blitMat),this._savedProj=new Pe,this._savedInvProj=new Pe,this._clCam=[NaN,NaN,NaN,NaN,NaN,NaN,NaN,NaN,NaN],this._cirCam=[NaN,NaN,NaN,NaN,NaN,NaN]}setScale(a){this.scaleMul=v.clamp(a,.55,1),this._lastW&&this._lastH&&this.setSize(this._lastW,this._lastH)}setSize(a,t){const o=Math.max(1,a),T=Math.max(1,t);this._lastW=o,this._lastH=T,pe.uOvlRes.value.set(o,T);const _=Math.min(k.cloudScale||(Ua?.36:.38),.38)*(this.scaleMul||1),M=Math.max(4,Math.round(o*_)),L=Math.max(4,Math.round(T*_));this.rtCloud.setSize(M,L),this.rtCloudPrev&&this.rtCloudPrev.setSize(M,L),this._cloudHasValid=!1,this._cloudPrevValid=!1,this._cloudIdlePhase=0,this._lastClT=-1e9,this._lastClF=-99,this._clCam[0]=NaN;const l=k.cirrusScale||.33,f=Math.max(4,Math.round(o*l)),c=Math.max(4,Math.round(T*l));this.rtCirrus.setSize(f,c),this.rtCirrusPrev&&this.rtCirrusPrev.setSize(f,c),this._cirHasValid=!1,this._cirPrevValid=!1,this._cirIdlePhase=0,this._lastCirT=-1e9,this._lastCirF=-99,this._cirCam[0]=NaN}render(a,t,o){const T=a.autoClear,S=y.state.cam.layers.mask;this._savedProj.copy(y.state.cam.projectionMatrix),this._savedInvProj.copy(y.state.cam.projectionMatrixInverse);try{pe.tDepth.value=fa,this.cirrusMat.uniforms.tDepth.value=fa,pe.uOvlRes.value.set(Math.max(1,o.width),Math.max(1,o.height));const _=y.state.cam.isOrthographicCamera?1:0;pe.uIsOrtho?pe.uIsOrtho.value=_:pe.uIsOrtho={value:_};const M=Bt.visible||m.uRainOn.value>.02&&m.uCel.value<.35,L=ue.visible&&m.uCel.value<.35;Ae&&Ae.projClean&&(y.state.cam.projectionMatrix.copy(Ae.projClean),y.state.cam.projectionMatrixInverse.copy(Ae.invProjClean)),this.invProj.copy(y.state.cam.projectionMatrixInverse),this.camWorld.copy(y.state.cam.matrixWorld);const l=this.volCloudMat.uniforms;l.uIsOrthoC.value=_,l.uCumOn.value=Bt.visible?1:0,l.uVeilOn.value=L?1:0,l.uCirLayers.value=k.cirrusLayers||2;let f=!1;if(M){const D=performance.now(),e=y.CAM.cur,i=this._clCam,u=m.uNight.value,z=ee.uStormK.value,w=ee.uOvercastK.value,A=ee.uClState.value;let C=0;for(let n=0;n<12;n++)C+=A[n].x+A[n].y;const d=!(Math.abs(e.x-i[0])<.001&&Math.abs(e.z-i[1])<.001&&Math.abs(e.zoom-i[2])<1e-4&&Math.abs(e.yaw-i[3])<1e-4&&Math.abs(e.proj-i[4])<1e-4&&Math.abs(u-i[5])<.002),r=!(Math.abs(z-i[6])<.005&&Math.abs(w-i[7])<.005&&Math.abs(C-i[8])<.035),R=m.uFlash.value>.01||(ee.uFlash2?.value||0)>.01,j=m.uClPtr.value.w>=.02,F=!!(y.AQ&&y.AQ.lvl>=2),g=y.state?.frame||0,H=r?2:k.mobileLite||F?4:3,K=d||R||j||!this._cloudHasValid||!this.rtCloudPrev;let s=!1,U=1;if(K)s=!0,U=1,this._cloudPrevValid=!1,this._cloudIdlePhase=0;else if(!this._cloudPrevValid||this._cloudIdlePhase>=H){const n=this.rtCloudPrev;this.rtCloudPrev=this.rtCloud,this.rtCloud=n,this.blitMat.uniforms.tCloud.value=this.rtCloud.texture,this.blitMat.uniforms.tCloudPrev.value=this.rtCloudPrev.texture,s=!0,f=!0,this._cloudPrevValid=!0,this._cloudIdlePhase=1,U=1/H}else this._cloudIdlePhase++,U=Math.min(1,this._cloudIdlePhase/H);if(this.blitMat.uniforms.uCloudBlend.value=U,s){this._lastClT=D,this._lastClF=g,this._cloudHasValid=!0,this._cloudRenderCount++,i[0]=e.x,i[1]=e.z,i[2]=e.zoom,i[3]=e.yaw,i[4]=e.proj,i[5]=u,i[6]=z,i[7]=w,i[8]=C;const n=m.uCl.value,N=ee.uClMeta.value,X=ee.uClState.value,E=ee.uClAnim.value,q=ee.uClExtra.value,ae=this.clMerge,G=this.lobeData,Ie=ee.uClWindV.value.x,de=ee.uClWindV.value.y,re=Math.max(0,Math.min(1.45,ee.uClWindV.value.z||.24)),We=performance.now(),ge=this._lastMT?Math.min(.25,Math.max(.001,(We-this._lastMT)*.001)):.016;this._lastMT=We;const _e=Q=>Q-Math.floor(Q),je=(Q,ke,Le)=>{const Ne=Math.max(0,Math.min(1,(Le-Q)/(ke-Q)));return Ne*Ne*(3-2*Ne)};for(let Q=0;Q<12;Q++){const ke=n[Q],Le=X[Q];if(ke.z<1||Le.z<.01){ae[Q].set(0,0,0,0),this.clMergeIdx[Q]=-1;continue}const Ne=N[Q],dt=E[Q],oa=q[Q],ot=h[Q],Oa=Ne.x,it=Ne.y,st=Ne.z,ba=Ne.w,Re=1/Math.max(ke.z/18,1);let Ue=-1,xa=1e9,ft=0,ia=0,Ft=0,sa=0;const i0=this.clMergeIdx[Q];for(let le=0;le<12;le++){if(le===Q)continue;const ye=n[le],Ce=X[le];if(ye.z<1||Ce.z<.14)continue;const $e=ye.x-ke.x,He=ye.y-ke.y,Xe=Math.hypot($e,He);if(Xe<1.5)continue;const Ye=Math.min(Le.y,Ce.y);if(Ye<.12)continue;const oe=(le===i0?1.44:1.3)+.28*Ye,ht=(ke.z+ye.z)*oe,Me=le===i0?Xe*.86:Xe;if(Xe<ht&&Me<xa){xa=Me,Ue=le;const Ht=ht*.38,Ta=Math.max(0,Math.min(1,(Xe-Ht)/Math.max(1e-4,ht-Ht)));sa=(1-Ta*Ta*(3-2*Ta))*Ce.z*je(.12,.65,Ye);const za=N[le].x-Oa;ft=($e*st+He*ba)*Re,ia=za*Re,Ft=(-$e*ba+He*st)*Re}}this.clMergeIdx[Q]=Ue;const wt=ae[Q],s0=Math.min(1,ge*.55);if(sa>.01)if(wt.w<.015)wt.set(ft,ia,Ft,wt.w+(sa-wt.w)*s0);else{const le=Math.min(1,ge*1.4);wt.x+=(ft-wt.x)*le,wt.y+=(ia-wt.y)*le,wt.z+=(Ft-wt.z)*le,wt.w+=(sa-wt.w)*s0}else wt.w=Math.max(0,wt.w-wt.w*s0-ge*.04);const S0=Q*42*4,Qe=(le,ye,Ce,$e,He)=>{const Xe=S0+le*4;G[Xe]=ye,G[Xe+1]=Ce,G[Xe+2]=$e,G[Xe+3]=He},F0=Le.x,f0=Le.y,P0=Le.w<0?-1:1,D0=dt.w,I0=Math.max(.35,Math.min(1.85,oa.y)),Xt=oa.w,It=D0*.24,ga=.75+.5*Math.max(0,Math.min(1,(I0-.55)/.9)),ne=je(0,.94,f0);if(ne<.99){const le=it*.37,ye=_e(it*.6180339),Ce=Ie*st+de*ba,$e=-Ie*ba+de*st,He=Ce*P0,Xe=$e,Ye=Math.max(Math.hypot(He,Xe),.001),oe=He/Ye,ht=Xe/Ye,Me=Math.max(0,re-.22)*1.9,Ht=1+.1*f0+Math.min(.14,Me*.07),Ta=1+.18*f0;for(let rt=0;rt<7;rt++){const ja=Math.sin(It+rt*1.73+it)*.22*ga,C0=Math.cos(It*.8+rt*2.11-it)*.1*ga,Ja=1+.022*Math.sin(It*1.05+rt*1.4+it),l0=Math.sin(rt*2.1+le)*10*Ht+ja,r0=5.8+rt*.7+Math.sin(rt*3+le)*.5+C0,M0=Math.cos(rt*1.7+le*.8)*5*Ht+Math.cos(It*.72+rt*1.3+it)*.14*ga,Fa=(8.2+3*Math.sin(rt*1.3+le))*Ht*Ja,h0=(2.8+.5*Math.cos(rt+le))*Ta,Yt=(5.6+1.5*Math.sin(rt*.9+le))*Ht*Ja;Qe(rt*2,l0,r0,M0,0),Qe(rt*2+1,1/Fa,1/h0,1/Yt,0)}const za=.78+.4*_e(it*1.37),lt=.78+.42*_e(it*2.13),xt=je(.25,.75,ye),la=.88+.32*xt,Wt=1.18-.34*xt,Lt=Math.sin(it*1.9)*1.8,Nt=Math.cos(it*1.3)*1.15,ra=Math.sin(It*.85+it*2.1)*.22*ga;Qe(14,-6+Lt+ra+oe*Me*.8,9.6+1.1*za,1+Nt+ht*Me*.8,4.1*la*(.86+.22*za)),Qe(15,5-Lt*.6+ra+oe*Me*1,10.5+1.1*lt,-2-Nt*.5+ht*Me*1,4.7*Wt*(.86+.22*lt)),Qe(16,5.5-Lt*.5+ra*1.2+oe*Me*1.65,13.5+1.2*lt,-2-Nt*.5+ht*Me*1.65,3.2*Wt*lt),Qe(17,-6.5+Lt*.8+ra*1.2+oe*Me*1.45,12.1+1*za,1.5+Nt*.7+ht*Me*1.45,2.7*la*za)}if(ne>.01){const le=_e(Xt*.6180339),ye=_e(Xt*.381966+.17),Ce=_e(Xt*.7548777+.43),$e=_e(Xt*.5698403+.71),He=_e(Xt*.2918341+.53),Ye=Q<8?He:He*.58,oe=Ye<.26?.56+Ye/.26*.18:Ye<.7?.86+(Ye-.26)/.44*.28:1.22+(Ye-.7)/.3*.36,ht=1+Math.max(0,re-.35)*.24,Me=.84+oe*.22,Ht=Ie*st+de*ba,Ta=-Ie*ba+de*st,za=Ht*P0,lt=Ta,xt=Math.max(Math.hypot(za,lt),.001),la=za/xt,Wt=lt/xt,Lt=Math.sin(It*.42+Xt)*.08*ga,Nt=Math.cos(It*.36+Xt*1.3)*.05*ga,ra=(le-.5)*1.8,rt=(ye-.5)*1.1,ja=15.6+oe*5.2+(Ce-.5)*1.8,C0=8+(ja-12)*.46;Qe(23,-la*(2+oe*.5)+ra*.25+Lt*.25,7.8+(ye-.5)*.5,-Wt*(1.4+oe*.3)+rt*.25+Nt*.25,(5.8+$e*.7)*Me),Qe(24,-la*1.2+ra*.48+Lt*.48,C0+(Ce-.5)*.5,-Wt*.8+rt*.45+Nt*.48,(5+le*.65)*Me),Qe(25,la*(.6+re*.7)+ra*.65+Lt*.7,ja-3.4,Wt*(.4+re*.5)+rt*.6+Nt*.7,(4.5+ye*.6)*Me);const Ja=(1.8+oe*3.4)*ht,l0=la*Ja+ra*.8+Lt,r0=Wt*(Ja*.65)+rt*.6+Nt;Qe(26,l0,ja,r0,0);const M0=Math.min(34,(19.5*oe+$e*2.6)*ht),Fa=2.45+oe*1.15+ye*.35,h0=Math.min(17.5,9.8*(.72+oe*.36)+le*1.4);Qe(27,1/M0,1/Fa,1/h0,0);for(let Yt=0;Yt<6;Yt++){const p0=Yt*1.05+Xt*2.13+Math.sin(It*.24+Yt)*.04,Va=_e(Xt*1.17+Yt*.37),Ea=_e(Xt*1.73+Yt*.41),Ia=_e(Xt*2.41+Yt*.29),Wa=(5.4+3.4*Va)*(.7+oe*.38),b0=(3.2+1.8*Ea)*(.7+oe*.34),T0=(2+.55*Ia)*(.78+oe*.26),z0=ja-(2.15+oe*.55)+Math.sin(Yt*2+Xt*1.3+It*.26)*.34;Qe(28+Yt,l0+Math.cos(p0)*Wa,z0,r0+Math.sin(p0)*b0,T0)}Qe(34,(-12.2+(le-.5)*1.6)*Me,6.4+(ye-.5)*.45,2.6+(Ce-.5)*.9,(4.7+$e*.65)*Me),Qe(35,(12.6+(ye-.5)*1.6)*Me,6.2+(le-.5)*.45,-2.2+($e-.5)*.9,(4.9+Ce*.65)*Me),Qe(36,-la*.5,5.4,-Wt*.3,0),Qe(37,1/((16.8+le*2)*Me),1/(3.25+ye*.4),1/((10.2+ye*1.4)*Me),0),$e>.16||oe<.78?Qe(38,-la*1.6+(ye-.5)*2,ja+1.9+oe*.55,-Wt*1.1+(le-.5)*1.2,(3.8+Ce*1)*(.85+oe*.2)):Qe(38,0,0,0,-1)}const Be=it*1.618,zt=4.2+(3.55-4.2)*Math.max(0,Math.min(1,F0*.45+f0*.7));Qe(39,Math.cos(Be),Math.sin(Be),.94+.06*Math.sin(D0*.35+it*3.7),zt),Qe(40,ot?ot.curFlat:oa.x,ot?ot.curDens:1.78,ot?ot.curEdge:1.48,ot?ot.curDet:1.38),Qe(41,ot&&ot.evapK||0,ee.uOvercastK.value||0,0,0)}this.lobeTex.needsUpdate=!0;const Tt=k.mobileLite?16:Math.min(k.cloudSteps||24,F?18:24);l.uClSteps.value=Tt,l.uClMaxHit.value=Math.min(k.cloudMaxPerPx||2,2),l.uClShSteps.value=k.mobileLite||F?1:Math.min(k.cloudShadowSteps||2,2);const mt=y.state.cam.isOrthographicCamera;this.blitNF.set(y.state.cam.near,y.state.cam.far,mt?1:0),this.blitTol.set(mt?Math.max(3.5,y.viewH(y.CAM.cur.zoom)*.012):1.5,mt?0:.025),a.setRenderTarget(this.rtCloud),a.autoClear=!1,this.qCloud.render(a)}}if(Dt&&Dt.visible&&(a.setRenderTarget(o),a.autoClear=!1,y.state.cam.layers.set(5),a.render(this.preCloudScene,y.state.cam)),Mt.visible&&(a.setRenderTarget(o),a.autoClear=!1,y.state.cam.layers.set(5),a.render(this.rainScene,y.state.cam)),(Ve&&Ve.visible||Ge&&Ge.visible)&&(a.setRenderTarget(o),a.autoClear=!1,y.state.cam.layers.set(5),a.render(this.cloudScene,y.state.cam)),L&&Se.uVeilK.value>.01){const D=performance.now(),e=y.CAM.cur,i=this._cirCam,u=m.uNight.value,z=!(Math.abs(e.x-i[0])<.001&&Math.abs(e.z-i[1])<.001&&Math.abs(e.zoom-i[2])<1e-4&&Math.abs(e.yaw-i[3])<1e-4&&Math.abs(e.proj-i[4])<1e-4&&Math.abs(u-i[5])<.002),w=y.state?.frame||0,A=4,C=z||m.uClPtr.value.w>.02||!this._cirHasValid||!this.rtCirrusPrev;let d=!1,r=1;if(C)d=!0,r=1,this._cirPrevValid=!1,this._cirIdlePhase=0;else if((!this._cirPrevValid||this._cirIdlePhase>=A)&&!(f&&this._cirPrevValid)){const R=this.rtCirrusPrev;this.rtCirrusPrev=this.rtCirrus,this.rtCirrus=R,this.blitMat.uniforms.tCirrus.value=this.rtCirrus.texture,this.blitMat.uniforms.tCirrusPrev.value=this.rtCirrusPrev.texture,d=!0,this._cirPrevValid=!0,this._cirIdlePhase=1,r=1/A}else this._cirIdlePhase=Math.min(A,this._cirIdlePhase+1),r=Math.min(1,this._cirIdlePhase/A);this.blitMat.uniforms.uCirBlend.value=r,d&&(i[0]=e.x,i[1]=e.z,i[2]=e.zoom,i[3]=e.yaw,i[4]=e.proj,i[5]=u,this._lastCirT=D,this._lastCirF=w,this._cirHasValid=!0,this._cirrusRenderCount++,a.setRenderTarget(this.rtCirrus),a.autoClear=!1,this.qCirrus.render(a))}const c=M||L&&Se.uVeilK.value>.01,b=!!(Mt.visible||Ve&&Ve.visible||Ge&&Ge.visible);if(!c&&!this.renderToScreen)this.needsSwap=!1,me?.uniforms?.uFuseCloud&&(me.uniforms.uFuseCloud.value=0);else if(!b&&!this.renderToScreen&&me?.uniforms?.uFuseCloud){this.needsSwap=!1;const D=me.uniforms;D.uFuseCloud.value=1,D.uFuseHasCloud.value=M?1:0,D.uFuseVeilOn.value=this.volCloudMat.uniforms.uVeilOn.value,D.uFuseVeilK.value=Se.uVeilK.value,D.tFuseCloud.value=this.rtCloud.texture,D.tFuseCloudPrev.value=(this.rtCloudPrev||this.rtCloud).texture,D.uFuseCloudBlend.value=this.blitMat.uniforms.uCloudBlend.value,D.tFuseCirrus.value=this.rtCirrus.texture,D.tFuseCirrusPrev.value=(this.rtCirrusPrev||this.rtCirrus).texture,D.uFuseCirBlend.value=this.blitMat.uniforms.uCirBlend.value}else this.needsSwap=!0,me?.uniforms?.uFuseCloud&&(me.uniforms.uFuseCloud.value=0),this.blitMat.uniforms.tCol.value=o.texture,this.blitMat.uniforms.uHasCloud.value=M?1:0,a.setRenderTarget(this.renderToScreen?null:t),a.autoClear=!1,this.blitQ.render(a)}finally{y.state.cam.projectionMatrix.copy(this._savedProj),y.state.cam.projectionMatrixInverse.copy(this._savedInvProj),y.state.cam.layers.mask=S,a.autoClear=T}}dispose(){this.rtCloud?.dispose(),this.rtCloudPrev?.dispose(),this.rtCirrus?.dispose(),this.rtCirrusPrev?.dispose(),this.lobeTex?.dispose(),this.noise3DRT?.dispose(),this.volCloudMat?.dispose(),this.cirrusMat?.dispose(),this.blitMat?.dispose()}}const Ra=new Xa;if(V){V.normalRenderTarget&&(V.normalRenderTarget.depthTexture&&V.normalRenderTarget.depthTexture.dispose(),V.normalRenderTarget.dispose(),V.normalRenderTarget={setSize(){},dispose(){},texture:null,depthTexture:null}),V.gtaoMaterial.fragmentShader=V.gtaoMaterial.fragmentShader.replace("return normalize(cross(dpdx, dpdy));","vec3 _cN = cross(dpdx, dpdy); return dot(_cN, _cN) > 1e-10 ? normalize(_cN) : vec3(0.0, 0.0, 1.0);").replace("vec2 sinHorizons = sqrt(1. - cosHorizons * cosHorizons);","cosHorizons = clamp(cosHorizons, -0.9999, 0.9999); vec2 sinHorizons = sqrt(max(vec2(0.0), 1. - cosHorizons * cosHorizons));"),nt&&(V.gtaoMaterial.fragmentShader=V.gtaoMaterial.fragmentShader.replace("vec4 clipSpacePosition = vec4(vec3(screenPosition, depth) * 2.0 - 1.0, 1.0);","vec4 clipSpacePosition = vec4(screenPosition * 2.0 - 1.0, depth, 1.0);").replace("if (depth >= 1.0)","if (depth <= 0.00002)")),V.gtaoMaterial.needsUpdate=!0,V.pdMaterial.defines.SAMPLE_LUMINANCE="a.r",V.pdMaterial.fragmentShader=V.pdMaterial.fragmentShader.replace("mat2 rotationMatrix = mat2(noiseVec.x, -noiseVec.y, noiseVec.x, noiseVec.y);","mat2 rotationMatrix = mat2(noiseVec.y, -noiseVec.x, noiseVec.x, noiseVec.y);").replace("return normalize(cross(dpdx, dpdy));","vec3 _cN = cross(dpdx, dpdy); return dot(_cN, _cN) > 1e-10 ? normalize(_cN) : vec3(0.0, 0.0, 1.0);"),nt&&(V.pdMaterial.fragmentShader=V.pdMaterial.fragmentShader.replace("vec4 clipSpacePosition = vec4(vec3(screenPosition, depth) * 2.0 - 1.0, 1.0);","vec4 clipSpacePosition = vec4(screenPosition * 2.0 - 1.0, depth, 1.0);").replace("if (depth == 1. ||","if (depth <= 0.00002 ||")),V.pdMaterial.needsUpdate=!0,ct=V.gtaoMaterial,Zt=ct.clone(),Zt.defines=Object.assign({},ct.defines,{PERSPECTIVE_CAMERA:1}),Zt.needsUpdate=!0;const x=V.setSize.bind(V);V._fullW=4,V._fullH=4,V._shrunk=!1,V._idleF=0,V.setSize=(a,t)=>{const o=Math.max(1,Math.round(a/2)),T=Math.max(1,Math.round(t/2));V._fullW=o,V._fullH=T,V.enabled?(V._shrunk=!1,x(o,T)):(V._shrunk=!0,x(4,4)),ct.uniforms.resolution.value.set(o,T),Zt.uniforms.resolution.value.set(o,T),ze?.uniforms?.uGtaoHalfRes&&ze.uniforms.uGtaoHalfRes.value.set(o,T)},V.syncActiveMemory=a=>{a?(V._idleF=0,V._shrunk&&(V._shrunk=!1,x(V._fullW,V._fullH))):!V._shrunk&&++V._idleF>=30&&(V._shrunk=!0,x(4,4))};for(const a of[V.gtaoRenderTarget,V.pdRenderTarget])a.texture.format=So,a.texture.type=y0,a.texture.minFilter=a.texture.magFilter=Oe;ze?.uniforms?.tGtao&&(ze.uniforms.tGtao.value=V.pdRenderTarget.texture),V.setSize(innerWidth*k.dpr,innerHeight*k.dpr)}const kt=k.fastMobile?{enabled:!1,setSize(){}}:new V0({uniforms:{tDiffuse:{value:null}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:"uniform sampler2D tDiffuse; varying vec2 vUv; bool bad(float x){ return (floatBitsToUint(x) & 0x7f800000u) == 0x7f800000u || abs(x) > 6e4; } void main(){ vec4 c = texture2D(tDiffuse, vUv); if (bad(c.r) || bad(c.g) || bad(c.b)) c.rgb = vec3(0.0); gl_FragColor = vec4(clamp(c.rgb, 0.0, 48.0), bad(c.a) ? 1.0 : c.a); }"});k.fastMobile||(kt.material.depthTest=kt.material.depthWrite=!1,kt.enabled=!k.taa,p.addPass(kt));const ha="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }";class Ya extends v0{constructor(){super(),this.needsSwap=!0,this.i=0,this.valid=!1;const a={type:Ot,depthBuffer:!1,minFilter:Oe,magFilter:Oe};this.hist=[new Gt(4,4,a),new Gt(4,4,a)],this.res=new fe({depthTest:!1,depthWrite:!1,uniforms:{tCur:{value:null},tHist:{value:null},tDepth:{value:null},uDepthOn:{value:0},uRevZ:m.uRevZ,uRe:{value:new Pe},uZ:{value:0},uTx:{value:new we},uA:{value:.1},uValid:{value:0},uZoomVel:{value:0}},vertexShader:ha,fragmentShader:`uniform sampler2D tCur, tHist, tDepth; uniform float uDepthOn, uRevZ; uniform mat4 uRe; uniform float uZ, uA, uValid, uZoomVel; uniform vec2 uTx; varying vec2 vUv;
        bool bad(float x){ return (floatBitsToUint(x) & 0x7f800000u) == 0x7f800000u || abs(x) > 6e4; }
        vec3 tm(vec3 c){ if (bad(c.r) || bad(c.g) || bad(c.b)) c = vec3(0.0); c = clamp(c, 0.0, 48.0); return c / (1.0 + max(max(c.r, c.g), c.b)); }
        vec3 toY(vec3 c){ return vec3(dot(c, vec3(0.25, 0.5, 0.25)), dot(c, vec3(0.5, 0.0, -0.5)), dot(c, vec3(-0.25, 0.5, -0.25))); }
        vec3 fromY(vec3 c){ return vec3(c.x + c.y - c.z, c.x + c.z, c.x - c.y - c.z); }
        vec3 hist(vec2 uv){ /* Catmull-Rom 5 tap (Jimenez) in Karis tonemapped space over linear HDR history -> zero firefly ringing & zero q2 blit pass! */
          vec2 sp = uv / uTx, tc = floor(sp - 0.5) + 0.5, f = sp - tc, f2 = f * f, f3 = f2 * f;
          vec2 w0 = f2 - 0.5 * (f3 + f), w1 = 1.5 * f3 - 2.5 * f2 + 1.0, w3 = 0.5 * (f3 - f2), w2 = 1.0 - w0 - w1 - w3, w12 = w1 + w2;
          vec2 t0 = (tc - 1.0) * uTx, t3 = (tc + 2.0) * uTx, t12 = (tc + w2 / w12) * uTx;
          vec3 r = tm(texture2D(tHist, vec2(t12.x, t0.y)).rgb) * w12.x * w0.y + tm(texture2D(tHist, vec2(t0.x, t12.y)).rgb) * w0.x * w12.y
            + tm(texture2D(tHist, t12).rgb) * w12.x * w12.y + tm(texture2D(tHist, vec2(t3.x, t12.y)).rgb) * w3.x * w12.y + tm(texture2D(tHist, vec2(t12.x, t3.y)).rgb) * w12.x * w3.y;
          float ws = w12.x * w0.y + w0.x * w12.y + w12.x * w12.y + w3.x * w12.y + w12.x * w3.y; return max(r / ws, vec3(0.0)); }
        vec3 invTm(vec3 k){ float m = max(k.r, max(k.g, k.b)); return k / max(1.0 - m, 1e-3); }
        void main(){
          vec3 m1 = vec3(0.0), m2 = vec3(0.0), mn = vec3(1e3), mx = vec3(-1e3), cc = vec3(0.0), cSoft = vec3(0.0);
          for (int j = -1; j <= 1; j++) for (int i = -1; i <= 1; i++) { vec3 s = toY(tm(texture2D(tCur, vUv + vec2(i, j) * uTx).rgb));
            float wS = (i == 0 && j == 0) ? 0.25 : ((i == 0 || j == 0) ? 0.125 : 0.0625);
            cSoft += s * wS;
            m1 += s; m2 += s * s; mn = min(mn, s); mx = max(mx, s); if (i == 0 && j == 0) cc = s; }
          /* 3x3 cross closest-depth reprojection: prevents 100..300m silhouette depth jumps during pan/orbit/persp! */
          float zN = uZ;
          if (uDepthOn > 0.5) {
            float zC = texture2D(tDepth, vUv).r;
            float zL = texture2D(tDepth, vUv - vec2(uTx.x, 0.0)).r;
            float zR = texture2D(tDepth, vUv + vec2(uTx.x, 0.0)).r;
            float zD = texture2D(tDepth, vUv - vec2(0.0, uTx.y)).r;
            float zU = texture2D(tDepth, vUv + vec2(0.0, uTx.y)).r;
            float zBest = uRevZ > 0.5 ? max(zC, max(max(zL, zR), max(zD, zU))) : min(zC, min(min(zL, zR), min(zD, zU)));
            /* Sky / infinite far-plane guard: prevent Reverse-Z w≈0 division NaN/wild UV jumps during Perspective orbit! */
            bool isSkyDepth = uRevZ > 0.5 ? (zBest <= 0.00005) : (zBest >= 0.99995);
            if (isSkyDepth) { gl_FragColor = vec4(invTm(fromY(cc)), 1.0); return; }
            zN = mix(zBest * 2.0 - 1.0, zBest, uRevZ);
          }
          vec4 p = uRe * vec4(vUv * 2.0 - 1.0, zN, 1.0);
          if (abs(p.w) < 1e-6) { gl_FragColor = vec4(invTm(fromY(cc)), 1.0); return; }
          vec2 pu = p.xy / p.w * 0.5 + 0.5;
          if (uValid < 0.5 || pu.x < 0.0 || pu.y < 0.0 || pu.x > 1.0 || pu.y > 1.0) { gl_FragColor = vec4(invTm(fromY(cc)), 1.0); return; }
          float mv = length((pu - vUv) / uTx);
          /* Pure camera zoom is a smooth affine scale, NOT parallax disocclusion: keep variance box relaxed & prefilter 1spp target! */
          float disoccMv = mv * (1.0 - 0.85 * uZoomVel);
          float gamma = mix(1.82, 1.28, smoothstep(0.05, 0.30, disoccMv));
          vec3 mu = m1 / 9.0, sg = sqrt(max(m2 / 9.0 - mu * mu, 0.0)), lo = max(mn, mu - sg * gamma), hi = min(mx, mu + sg * gamma);
          vec3 h = toY(hist(pu)), cen = 0.5 * (hi + lo), ext = max(0.5 * (hi - lo), vec3(1e-4)), dv = (h - cen) / ext, ad = abs(dv);
          float ma = max(ad.x, max(ad.y, ad.z)); if (ma > 1.0) h = cen + (h - cen) / ma; /* clip ke AABB varians, bukan clamp per kanal: tanpa geser warna */
          /* Guarantee valid GLSL clamp() bounds (minVal <= maxVal) even when uA rises to 0.45..0.55 during orbit/LOD/proj transitions! */
          float aLo = clamp(uA, 0.04, 0.85);
          float aHi = max(aLo, mix(0.28, 0.20, uZoomVel));
          float a = clamp(aLo + disoccMv * 0.012, aLo, aHi);
          vec3 curTgt = mix(cc, cSoft, clamp(uZoomVel * 0.18 + smoothstep(0.35, 2.5, mv) * 0.16, 0.0, 0.36));
          gl_FragColor = vec4(invTm(fromY(mix(h, curTgt, a))), 1.0); }`}),this.out=new fe({depthTest:!1,depthWrite:!1,uniforms:{tRes:{value:null},uTx:{value:new we},uK:{value:0}},vertexShader:ha,fragmentShader:`uniform sampler2D tRes; uniform vec2 uTx; uniform float uK; varying vec2 vUv;
        void main(){
          vec3 c = texture2D(tRes, vUv).rgb;
          if (uK < 0.005) { gl_FragColor = vec4(c, 1.0); return; }
          vec3 n = texture2D(tRes, vUv + vec2(0.0, uTx.y)).rgb, s = texture2D(tRes, vUv - vec2(0.0, uTx.y)).rgb,
            e = texture2D(tRes, vUv + vec2(uTx.x, 0.0)).rgb, w = texture2D(tRes, vUv - vec2(uTx.x, 0.0)).rgb;
          vec3 mn = min(c, min(min(n, s), min(e, w))), mx = max(c, max(max(n, s), max(e, w)));
          vec3 r = clamp(c + (4.0 * c - n - s - e - w) * uK * 0.25, mn, mx);
          gl_FragColor = vec4(r, 1.0); }`}),this.q1=new Ut(this.res),this.q2=new Ut(this.out)}setSize(a,t){this.hist.forEach(o=>o.setSize(a,t)),this.res.uniforms.uTx.value.set(1/a,1/t),this.out.uniforms.uTx.value.set(1/a,1/t),this.valid=!1}render(a,t,o){const T=this.hist[this.i],S=this.hist[1-this.i];this.res.uniforms.tCur.value=o.texture,this.res.uniforms.tHist.value=S.texture,this.res.uniforms.uValid.value=this.valid?1:0,a.setRenderTarget(T),this.q1.render(a),this.i=1-this.i,this.valid=!0;const _=!!(Ra.enabled&&(Dt&&Dt.visible||Mt.visible||Ve&&Ve.visible||Ge&&Ge.visible)),M=!!ce?.enabled;if(!this.renderToScreen&&this.out.uniforms.uK.value<.005&&!_&&!M){this.needsSwap=!1,p.readBuffer=T,p.writeBuffer=o===p.renderTarget1?p.renderTarget2:p.renderTarget1;return}this.needsSwap=!0,this.out.uniforms.tRes.value=T.texture,a.setRenderTarget(this.renderToScreen?null:t),this.q2.render(a)}}const qe=/[?&]smaa\b/.test(location.search)&&!/nosmaa/.test(location.search)&&!k.taa?(()=>{const x=new Co;return p.addPass(x),Object.values(x).forEach(a=>{a&&a.isMaterial&&(a.depthTest=a.depthWrite=!1)}),x})():{enabled:!1},Vt=k.taa&&!k.fastMobile?(()=>{const x=new Ya;return p.addPass(x),x})():{enabled:!1,valid:!1,res:{uniforms:{uRe:{value:new Pe},uZ:{value:0},tDepth:{value:null},uDepthOn:{value:0},uA:{value:.1},uZoomVel:{value:0}}},out:{uniforms:{uK:{value:0}}},setSize(){}};p.addPass(Ra);const Ae={on:!!(k.taa&&!k.fastMobile),k:0,vp:new Pe,vpPrev:new Pe,projClean:new Pe,invProjClean:new Pe,had:!1,yaw:0},vt=new Pe,Sa=new At,B=(x,a)=>{let t=1,o=0;for(;x>0;)t/=a,o+=t*(x%a),x=Math.floor(x/a);return o};class te extends v0{constructor(a,t,o=4){super(),this.needsSwap=!1,this.strength=.25,this.threshold=1.24,this.radius=.85,this.exp=1.06,this.mipCount=Math.min(3,Math.max(2,o|0));const T={type:Ot,depthBuffer:!1,minFilter:Oe,magFilter:Oe};this.mips=[];for(let _=0;_<this.mipCount;_++)this.mips.push(new Gt(4,4,T));this.setSize(a,t);const S="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }";this.preMat=new fe({depthTest:!1,depthWrite:!1,blending:t0,uniforms:{tSrc:{value:null},uTx:{value:new we},uThr:{value:1.24},uExp:{value:1.06}},vertexShader:S,fragmentShader:`
        uniform sampler2D tSrc; uniform vec2 uTx; uniform float uThr, uExp; varying vec2 vUv;
        float _kl(vec3 c){ return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
        vec3 _knee(vec3 raw){
          vec3 c = max(raw, vec3(0.0)) * uExp;
          float br = max(max(c.r, c.g), c.b);
          float kn = max(uThr * 0.25, 0.15);
          float rq = clamp(br - uThr + kn, 0.0, 2.0 * kn);
          rq = (rq * rq) / (4.0 * kn + 1e-5);
          return c * (max(rq, br - uThr) / max(br, 1e-5));
        }
        void main(){
          vec2 o = uTx * 0.75;
          vec3 c0 = _knee(texture2D(tSrc, vUv).rgb);
          vec3 c1 = _knee(texture2D(tSrc, vUv + vec2( o.x,  o.y)).rgb);
          vec3 c2 = _knee(texture2D(tSrc, vUv + vec2(-o.x,  o.y)).rgb);
          vec3 c3 = _knee(texture2D(tSrc, vUv + vec2( o.x, -o.y)).rgb);
          vec3 c4 = _knee(texture2D(tSrc, vUv + vec2(-o.x, -o.y)).rgb);
          float w0 = 2.0 / (1.0 + _kl(c0)), w1 = 1.0 / (1.0 + _kl(c1)), w2 = 1.0 / (1.0 + _kl(c2)), w3 = 1.0 / (1.0 + _kl(c3)), w4 = 1.0 / (1.0 + _kl(c4));
          vec3 res = (c0*w0 + c1*w1 + c2*w2 + c3*w3 + c4*w4) / max(w0 + w1 + w2 + w3 + w4, 1e-5);
          gl_FragColor = vec4(min(res, vec3(24.0)), 1.0);
        }`}),this.downMat=new fe({depthTest:!1,depthWrite:!1,blending:t0,uniforms:{tSrc:{value:null},uTx:{value:new we}},vertexShader:S,fragmentShader:`
        uniform sampler2D tSrc; uniform vec2 uTx; varying vec2 vUv;
        void main(){
          vec2 x = uTx;
          vec3 a = texture2D(tSrc, vUv + vec2(-2.0*x.x,  2.0*x.y)).rgb;
          vec3 b = texture2D(tSrc, vUv + vec2( 0.0,      2.0*x.y)).rgb;
          vec3 c = texture2D(tSrc, vUv + vec2( 2.0*x.x,  2.0*x.y)).rgb;
          vec3 d = texture2D(tSrc, vUv + vec2(-2.0*x.x,  0.0)).rgb;
          vec3 e = texture2D(tSrc, vUv).rgb;
          vec3 f = texture2D(tSrc, vUv + vec2( 2.0*x.x,  0.0)).rgb;
          vec3 g = texture2D(tSrc, vUv + vec2(-2.0*x.x, -2.0*x.y)).rgb;
          vec3 h = texture2D(tSrc, vUv + vec2( 0.0,     -2.0*x.y)).rgb;
          vec3 i = texture2D(tSrc, vUv + vec2( 2.0*x.x, -2.0*x.y)).rgb;
          vec3 j = texture2D(tSrc, vUv + vec2(-x.x,  x.y)).rgb;
          vec3 k = texture2D(tSrc, vUv + vec2( x.x,  x.y)).rgb;
          vec3 l = texture2D(tSrc, vUv + vec2(-x.x, -x.y)).rgb;
          vec3 m = texture2D(tSrc, vUv + vec2( x.x, -x.y)).rgb;
          vec3 res = e * 0.125 + (a + c + g + i) * 0.03125 + (b + d + f + h) * 0.0625 + (j + k + l + m) * 0.125;
          gl_FragColor = vec4(max(res, vec3(0.0)), 1.0);
        }`}),this.upMat=new fe({depthTest:!1,depthWrite:!1,blending:To,blendEquation:bo,blendSrc:ao,blendDst:ao,uniforms:{tSrc:{value:null},uTx:{value:new we},uW:{value:.56}},vertexShader:S,fragmentShader:`
        uniform sampler2D tSrc; uniform vec2 uTx; uniform float uW; varying vec2 vUv;
        void main(){
          vec2 x = uTx;
          vec3 s = texture2D(tSrc, vUv + vec2(-x.x,  x.y)).rgb
                 + texture2D(tSrc, vUv + vec2( x.x,  x.y)).rgb
                 + texture2D(tSrc, vUv + vec2(-x.x, -x.y)).rgb
                 + texture2D(tSrc, vUv + vec2( x.x, -x.y)).rgb;
          s += (texture2D(tSrc, vUv + vec2( 0.0,  x.y)).rgb
              + texture2D(tSrc, vUv + vec2( 0.0, -x.y)).rgb
              + texture2D(tSrc, vUv + vec2(-x.x,  0.0)).rgb
              + texture2D(tSrc, vUv + vec2( x.x,  0.0)).rgb) * 2.0;
          s += texture2D(tSrc, vUv).rgb * 4.0;
          gl_FragColor = vec4(s * (uW / 16.0), 1.0);
        }`}),this.qPre=new Ut(this.preMat),this.qDown=new Ut(this.downMat),this.qUp=new Ut(this.upMat)}get outputTexture(){return this.mips[0].texture}get midTexture(){return this.mips[Math.min(2,this.mips.length-1)].texture}setSize(a,t){let o=Math.max(2,Math.round(a*.25)),T=Math.max(2,Math.round(t*.25));for(let S=0;S<this.mips.length;S++)this.mips[S].setSize(o,T),o=Math.max(2,Math.round(o*.5)),T=Math.max(2,Math.round(T*.5))}render(a,t,o){const T=a.autoClear;a.autoClear=!1,this.preMat.uniforms.tSrc.value=o.texture,this.preMat.uniforms.uTx.value.set(1/Math.max(1,o.width),1/Math.max(1,o.height)),this.preMat.uniforms.uThr.value=this.threshold,this.preMat.uniforms.uExp.value=this.exp,a.setRenderTarget(this.mips[0]),this.qPre.render(a);for(let S=1;S<this.mips.length;S++){const _=this.mips[S-1],M=this.mips[S];this.downMat.uniforms.tSrc.value=_.texture,this.downMat.uniforms.uTx.value.set(1/_.width,1/_.height),a.setRenderTarget(M),this.qDown.render(a)}this.upMat.uniforms.uW.value=Math.min(.76,Math.max(.25,.56*this.radius));for(let S=this.mips.length-1;S>0;S--){const _=this.mips[S],M=this.mips[S-1];this.upMat.uniforms.tSrc.value=_.texture,this.upMat.uniforms.uTx.value.set(1.15/_.width,1.15/_.height),a.setRenderTarget(M),this.qUp.render(a)}a.autoClear=T}}const Et=k.bloomMips>0?(()=>{const x=new te(Math.round(innerWidth*k.dpr),Math.round(innerHeight*k.dpr),k.bloomMips);return p.addPass(x),x})():{enabled:!1,supported:!1,strength:0,threshold:1.24,radius:.85,exp:1.06,mips:[],outputTexture:null,midTexture:null,setSize(){}};let Z=null,pa=0;async function Ca(){if(Z)return Z;if(!y.worldBPromise){const x=pa;y.worldBPromise=_o(()=>import("./world-b-DU1a7BYS.js"),__vite__mapDeps([0,1]),import.meta.url).then(async({initWorldB:a})=>{const t=await a(y);return x!==pa?(t?.dispose?.(),null):(Z=t,y.worldB=t,t)}).catch(a=>{throw x===pa&&(y.worldBPromise=null),a})}return y.worldBPromise}function ka(){pa++,Z&&(Z.dispose?.(),Z=null),y.worldB=null,y.worldBPromise=null,y.state._rescanShadows=!0,y.state._staticVisDirty=!0}const da={get celPass(){return Z?Z.animeWorld.celPass:null},get fx(){return Z?Z.animeWorld.fx:null},update(x){Z&&Z.animeWorld.update(x)},resize(x,a,t){Z&&Z.animeWorld.resize(x,a,t)},swapTreeAtlas(x){Z&&Z.animeWorld.swapTreeAtlas(x)}},aa={get root(){return Z?Z.celWorldGeo.root:null},update(x){return Z?Z.celWorldGeo.update(x):!1}},pt={get root(){return Z?Z.worldBArch.root:null},get built(){return Z?Z.worldBArch.built:!1},update(x){return Z?Z.worldBArch.update(x):0}},ce={get enabled(){return Z?Z.animeWorld.celPass.enabled:!1},set enabled(x){Z&&(Z.animeWorld.celPass.enabled=x)}},Ga={get fx(){return Z?Z.animeWorld.fx:null}};class qt extends v0{constructor(a,t){super(),this.needsSwap=!1;const o=Math.max(2,Math.round(a*.5)),T=Math.max(2,Math.round(t*.5));this._rtOpts={type:Ot,depthBuffer:!1,minFilter:Oe,magFilter:Oe},this._hw=o,this._hh=T,this.rt=new Gt(o,T,this._rtOpts),this.uBokehOn={value:1};const S="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",_=`
      uniform sampler2D tDiffuse;
      uniform vec2 uRes;
      uniform float uFocus, uBand, uStr, uScrim, uTopH, uMaxPx;
      varying vec2 vUv;
      float scrimAt(vec2 uv){ return smoothstep(1.0 - uTopH * 1.35, 1.0, uv.y); }
      float _ign(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
      float cocAt(vec2 uv){
        float ts = smoothstep(uBand, uBand + 0.34, abs(uv.y - uFocus)) * uStr;
        float sc = scrimAt(uv) * uScrim;
        return clamp(max(ts, sc * 1.05), 0.0, 1.35);
      }`;this.mat=new fe({depthTest:!1,depthWrite:!1,blending:t0,uniforms:{tDiffuse:{value:null},uRes:{value:new we(a,t)},uFocus:{value:.5},uBand:{value:k.tilt.band},uStr:{value:1},uScrim:{value:1},uTopH:{value:.16},uMaxPx:{value:k.tilt.maxPx},uNight:m.uNight},vertexShader:S,fragmentShader:`${_}
        uniform float uNight;
        void main(){
          vec2 px = 1.0 / max(uRes, vec2(1.0));
          float ts0 = smoothstep(uBand, uBand + 0.34, abs(vUv.y - uFocus)) * uStr;
          float sc = scrimAt(vUv) * uScrim;
          float coc0 = clamp(max(ts0, sc * 1.05), 0.0, 1.35);
          float rad = coc0 * uMaxPx;
          vec3 c0 = min(max(texture2D(tDiffuse, vUv).rgb, vec3(0.0)), vec3(24.0));
          if (rad < 0.35) {
            gl_FragColor = vec4(c0, 0.0);
            return;
          }
          float gMin = max(coc0 * 0.45, 0.06);
          float phi = _ign(gl_FragCoord.xy) * 6.2831853;
          vec3 sum = c0 * 0.15;
          float wSum = 0.15;
          /* Single-pass 10-tap Vogel disc + per-pixel IGN phase dither (pre-pass 13-tap sudah dihapus: -1 FBO, -13 fetch) */
          float invN = 0.1;
          for (int i = 0; i < 10; i++) {
            float fi = float(i);
            float rN = sqrt((fi + 0.5) * invN);
            float rr = rN * rad;
            float ang = fi * 2.39996323 + phi;
            vec2 su = clamp(vUv + vec2(cos(ang), sin(ang)) * rr * px, vec2(0.001), vec2(0.999));
            vec3 c = min(max(texture2D(tDiffuse, su).rgb, vec3(0.0)), vec3(24.0));
            float cS = cocAt(su);
            float wApr = 1.0 - smoothstep(0.48, 1.06, rN);
            float wCoc = smoothstep(0.02, gMin, cS);
            float luma = dot(c, vec3(0.2126, 0.7152, 0.0722));
            /* Keep lush glowing bokeh orbs at night while preventing daytime blur-band brightening shift as uFocus moves! */
            float wBokeh = 1.0 + smoothstep(0.95, 3.0, luma) * mix(0.24, 0.95, uNight) * ts0;
            float w = wApr * wCoc * wBokeh;
            sum += c * w;
            wSum += w;
          }
          gl_FragColor = vec4(sum / max(wSum, 1e-4), clamp(coc0, 0.0, 1.0));
        }`}),this.uniforms=this.mat.uniforms,this.q=new Ut(this.mat)}get outputTexture(){return this.rt.texture}setSize(a,t){const o=Math.max(2,Math.round(a*.5)),T=Math.max(2,Math.round(t*.5));this._hw=o,this._hh=T,this.rt.setSize(o,T)}render(a,t,o){if(this.uniforms.uStr.value<.005&&this.uniforms.uScrim.value<.005){this.uBokehOn.value=0;return}this.uBokehOn.value=1;const T=a.autoClear;a.autoClear=!1,this.mat.uniforms.tDiffuse.value=o.texture,a.setRenderTarget(this.rt),this.q.render(a),a.autoClear=T}}const Ma=k.bokeh!==!1?(()=>{const x=new qt(Math.round(innerWidth*k.dpr),Math.round(innerHeight*k.dpr));return p.addPass(x),x})():{enabled:!1,rt:null,uBokehOn:{value:0},outputTexture:null,uniforms:{uRes:{value:new we(1,1)},uFocus:{value:.5},uBand:{value:k.tilt.band},uStr:{value:0},uScrim:{value:1},uTopH:{value:.16},uMaxPx:{value:0}},setSize(){}},me=new V0({uniforms:{tDiffuse:{value:null},tDepth:{value:null},tBloom:{value:null},tBloomMid:{value:null},tBokeh:{value:null},uBokehOn:{value:1},uBloomStr:{value:.25},uFxaaOn:{value:k.taa?0:1},uRes:{value:new we(innerWidth*k.dpr,innerHeight*k.dpr)},uFocus:{value:.5},uFocusUV:{value:new we(.5,.5)},uBand:{value:k.tilt.band},uStr:{value:1},uScrim:{value:1},uTopH:{value:.16},uMaxPx:{value:k.tilt.maxPx},uPersp:{value:0},uNight:m.uNight,uHour:m.uHour,uWet:m.uWet,uStyl:m.uStyl,uRevZ:m.uRevZ,uAmt:{value:1},uWarm:{value:0},uWB:{value:new I(1,1,1)},uCel:m.uCel,uExp:{value:1.06},uHeat:m.uHeat,uFlash:m.uFlash,uCamWorldG:{value:new Pe},uSmogTexG:m.uSmogTex,uSmogXfG:m.uSmogXf,uWindG:m.uWind,uSunScr:{value:new At(-2,-2,0,0)},uMoonScr:{value:new At(-2,-2,0,0)},uAsp:{value:1.5},uSunHeat:{value:new At(-2,-2,0,0)},uSunHeatG:{value:0},uInvProj:{value:new Pe},uSunView:{value:new I(0,1,0)},uSunCol:{value:new Y(1,1,1)},uAmbCol:{value:new Y(.4,.4,.4)},uTime:{value:0},uZoomG:{value:1.5},uFuseCloud:{value:0},uFuseHasCloud:{value:0},uFuseVeilOn:{value:0},uFuseVeilK:{value:0},tFuseCloud:{value:null},tFuseCloudPrev:{value:null},uFuseCloudBlend:{value:1},tFuseCirrus:{value:null},tFuseCirrusPrev:{value:null},uFuseCirBlend:{value:1}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`
    uniform sampler2D tDiffuse, tDepth, tBloom, tBloomMid, tBokeh;
    uniform sampler2D tFuseCloud, tFuseCloudPrev, tFuseCirrus, tFuseCirrusPrev;
    uniform float uFuseCloud, uFuseHasCloud, uFuseVeilOn, uFuseVeilK, uFuseCloudBlend, uFuseCirBlend;
    uniform vec2 uRes, uFocusUV;
    uniform float uFocus, uBand, uStr, uScrim, uTopH, uMaxPx, uPersp, uBloomStr, uBokehOn, uFxaaOn;
    uniform float uNight, uHour, uWet, uAmt, uWarm, uCel, uExp, uAsp, uHeat, uFlash, uRevZ; uniform float uStyl; uniform vec3 uWB;
    uniform vec4 uSunScr, uMoonScr, uSunHeat; uniform float uSunHeatG;
    uniform mat4 uInvProj, uCamWorldG; ${k.mobileShader?"":"uniform sampler2D uSmogTexG;"} uniform vec4 uSmogXfG; uniform vec3 uWindG;
    uniform vec3 uSunView, uSunCol, uAmbCol;
    uniform float uTime;
    uniform float uZoomG;
    varying vec2 vUv;
    float lum(vec3 c){ return dot(c, vec3(0.2126,0.7152,0.0722)); }
    vec3 gViewPos(vec2 uv){ float z = texture2D(tDepth, uv).r; float nz = mix(z * 2.0 - 1.0, z, uRevZ); vec4 p = uInvProj * vec4(uv * 2.0 - 1.0, nz, 1.0); return p.xyz / p.w; }
    vec3 hueOf(vec3 c){ return c / max(lum(c), 1e-4); }
    float ign(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
    float _gH(vec2 p){ vec3 p3 = fract(vec3(p.xyx) * 0.1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
    float scrimAt(vec2 uv){ return smoothstep(1.0 - uTopH * 1.35, 1.0, uv.y); }
    float linD(float z){ return 1.0 / max(1.0 - z * 0.996, 0.002); }
    ${Fo}
    bool _badF(float x){ return (floatBitsToUint(x) & 0x7f800000u) == 0x7f800000u || abs(x) > 6e4; }
    /* Exact Blender/Three.js r180 AgX Tone Mapping + Exact sRGB OETF (SATU kali saja di akhir pipeline Linear HDR!) */
    vec3 agxContrast(vec3 x){
      vec3 x2 = x * x, x4 = x2 * x2;
      return 15.5 * x4 * x2 - 40.14 * x4 * x + 31.96 * x4 - 6.868 * x2 * x + 0.4298 * x2 + 0.1191 * x - 0.00232;
    }
    vec3 agxLinearToDisplay(vec3 color){
      const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
        vec3(0.6274, 0.0691, 0.0164),
        vec3(0.3293, 0.9195, 0.0880),
        vec3(0.0433, 0.0113, 0.8956)
      );
      const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
        vec3(1.6605, -0.1246, -0.0182),
        vec3(-0.5876, 1.1329, -0.1006),
        vec3(-0.0728, -0.0083, 1.1187)
      );
      const mat3 AgXInsetMatrix = mat3(
        vec3(0.856627153315983, 0.137318972929847, 0.11189821299995),
        vec3(0.0951212405381588, 0.761241990602591, 0.0767994186031903),
        vec3(0.0482516061458583, 0.101439036467562, 0.811302368396859)
      );
      const mat3 AgXOutsetMatrix = mat3(
        vec3(1.1271005818144368, -0.1413297634984383, -0.14132976349843826),
        vec3(-0.11060664309660323, 1.157823702216272, -0.11060664309660294),
        vec3(-0.016493938717834573, -0.016493938717834257, 1.2519364065950405)
      );
      color = LINEAR_SRGB_TO_LINEAR_REC2020 * max(color, vec3(0.0));
      color = AgXInsetMatrix * color;
      color = max(color, vec3(1e-10));
      color = clamp((log2(color) + 12.47393) / 16.50000, 0.0, 1.0);
      color = agxContrast(color);
      /* Creamy Soft Cinematic AgX look (Realism): respects native Rec.2020 AgX S-curve & highlight roll-off
         without stacking harsh secondary contrast or oversaturation. Mode Cel retains its stylized curve. */
      vec3 cOld = pow(max(color, vec3(0.0)), vec3(1.20));
      cOld = mix(vec3(dot(cOld, vec3(0.2126, 0.7152, 0.0722))), cOld, 1.20);
      vec3 cNew = 0.50 + (color - 0.50) * mix(1.03, 1.06, smoothstep(0.50, 1.65, uZoomG));
      float lN = dot(cNew, vec3(0.2126, 0.7152, 0.0722));
      cNew = max(mix(vec3(lN), cNew, mix(0.92, 1.10, smoothstep(0.24, 0.70, lN))), vec3(0.0));
      color = mix(cNew, cOld, uCel);
      color = AgXOutsetMatrix * color;
      color = pow(max(vec3(0.0), color), vec3(2.2));
      vec3 lin = clamp(LINEAR_REC2020_TO_LINEAR_SRGB * color, 0.0, 1.0);
      return mix(pow(lin, vec3(1.0 / 2.4)) * 1.055 - 0.055, lin * 12.92, step(lin, vec3(0.0031308)));
    }
    void main(){
      float zC = texture2D(tDepth, vUv).r;
      float rW = 1.0 - uCel;
      vec2 px = 1.0 / max(uRes, vec2(1.0));
      /* [HEAT HAZE SIANG JAKARTA] Gelombang udara konveksi panas bergoyang tipis di atas aspal terik siang hari! */
      vec2 sUv0 = vUv;
      /* [ATMOS v3] HEAT HAZE BERJANGKAR DUNIA */
      float isSkyC = uRevZ > 0.5 ? step(zC, 0.00005) : step(0.9985, zC);
      float heatK = ${k.mobileShader?"0.0":"uHeat * rW * (1.0 - isSkyC) * clamp(smoothstep(0.9, 2.2, uZoomG) + uPersp * 0.65, 0.0, 1.0)"};
      float hotM = 0.0;
      ${k.mobileShader?"":`if (heatK > 0.02) {
        float nzC = mix(zC * 2.0 - 1.0, zC, uRevZ);
        vec4 hv = uInvProj * vec4(vUv * 2.0 - 1.0, nzC, 1.0); hv /= hv.w; vec3 hw = (uCamWorldG * hv).xyz;
        vec2 hu = clamp((hw.xz - uSmogXfG.xy) / uSmogXfG.zw, 0.0, 1.0);
        hotM = smoothstep(0.22, 0.62, texture2D(uSmogTexG, hu).r * 2.0) * (1.0 - smoothstep(0.8, 4.5, hw.y));
        if (hotM > 0.01) {
          vec2 hq = hw.xz * 0.85 - uWindG.xy * uTime * 1.1; float tH = uTime * 3.6;
          float wX = sin(hq.x * 1.7 + tH + sin(hq.y * 1.3 - tH * 0.7) * 1.4) * 0.6 + sin(hq.y * 3.1 - tH * 1.6 + hq.x * 0.8) * 0.4;
          float wY = sin(hq.y * 1.9 - tH * 1.25 + sin(hq.x * 1.1 + tH * 0.6) * 1.2) * 0.7 + 0.3;
          sUv0 = clamp(vUv + vec2(wX * 0.55, -abs(wY)) * px * heatK * hotM * 1.6, px, vec2(1.0) - px);
        }
      }`}
      /* [SOLAR HEAT MIRAGE] limb + nearby sky/clouds refract through the hot air column in front of the sun */
      vec2 sunW = sunHeatOffset(vUv, uSunHeat, uAsp, uTime);
      sUv0 = clamp(sUv0 + sunW, px, vec2(1.0) - px);
      vec3 hdr0 = texture2D(tDiffuse, sUv0).rgb;
      if (_badF(hdr0.r) || _badF(hdr0.g) || _badF(hdr0.b)) hdr0 = vec3(0.0);
      hdr0 = clamp(hdr0, 0.0, 48.0);
      if (heatK > 0.02) hdr0 += vec3(0.016, 0.012, 0.004) * heatK * hotM;
      /* [FUSED LUMA-EDGE AA (FXAA-LITE) + SUB-PIXEL LOW-PASS AA — ZERO REDUNDANT CAS SHARPENING]
         Combines directional luma-edge smoothing with FXAA 3.11 sub-pixel aliasing low-pass blending
         (0 extra FBO/pass, zero CAS edge-halo bug when TAA is active with uFxaaOn=0!). */
      if (uFxaaOn > 0.5 && rW > 0.01) {
        vec3 sN = max(texture2D(tDiffuse, sUv0 + vec2(0.0, px.y)).rgb, vec3(0.0));
        vec3 sS = max(texture2D(tDiffuse, sUv0 - vec2(0.0, px.y)).rgb, vec3(0.0));
        vec3 sE = max(texture2D(tDiffuse, sUv0 + vec2(px.x, 0.0)).rgb, vec3(0.0));
        vec3 sW = max(texture2D(tDiffuse, sUv0 - vec2(px.x, 0.0)).rgb, vec3(0.0));
        /* Perceptual Karis-compressed luma prevents bright HDR windows from over-triggering edge blur */
        float l0p = lum(hdr0), lNp = lum(sN), lSp = lum(sS), lEp = lum(sE), lWp = lum(sW);
        l0p = sqrt(l0p / (1.0 + l0p));
        lNp = sqrt(lNp / (1.0 + lNp));
        lSp = sqrt(lSp / (1.0 + lSp));
        lEp = sqrt(lEp / (1.0 + lEp));
        lWp = sqrt(lWp / (1.0 + lWp));
        float lMin = min(l0p, min(min(lNp, lSp), min(lEp, lWp)));
        float lMax = max(l0p, max(max(lNp, lSp), max(lEp, lWp)));
        float lRange = lMax - lMin;
        if (lRange >= max(0.020, lMax * 0.080)) {
          vec3 sNW = max(texture2D(tDiffuse, sUv0 + vec2(-px.x,  px.y)).rgb, vec3(0.0));
          vec3 sNE = max(texture2D(tDiffuse, sUv0 + vec2( px.x,  px.y)).rgb, vec3(0.0));
          vec3 sSW = max(texture2D(tDiffuse, sUv0 + vec2(-px.x, -px.y)).rgb, vec3(0.0));
          vec3 sSE = max(texture2D(tDiffuse, sUv0 + vec2( px.x, -px.y)).rgb, vec3(0.0));
          float lNW = lum(sNW); lNW = sqrt(lNW / (1.0 + lNW));
          float lNE = lum(sNE); lNE = sqrt(lNE / (1.0 + lNE));
          float lSW = lum(sSW); lSW = sqrt(lSW / (1.0 + lSW));
          float lSE = lum(sSE); lSE = sqrt(lSE / (1.0 + lSE));
          vec2 eDir = vec2(
            -((lNW + lNE) - (lSW + lSE)),
             ((lNW + lSW) - (lNE + lSE))
          );
          float dirReduce = max((lNW + lNE + lSW + lSE) * 0.03125, 0.0078125);
          float rcpDirMin = 1.0 / (min(abs(eDir.x), abs(eDir.y)) + dirReduce);
          eDir = clamp(eDir * rcpDirMin, vec2(-5.0), vec2(5.0)) * px;
          vec3 rgbA = 0.5 * (
            max(texture2D(tDiffuse, clamp(sUv0 + eDir * (1.0 / 3.0 - 0.5), px, vec2(1.0) - px)).rgb, vec3(0.0)) +
            max(texture2D(tDiffuse, clamp(sUv0 + eDir * (2.0 / 3.0 - 0.5), px, vec2(1.0) - px)).rgb, vec3(0.0))
          );
          vec3 rgbB = rgbA * 0.5 + 0.25 * (
            max(texture2D(tDiffuse, clamp(sUv0 + eDir * -0.5, px, vec2(1.0) - px)).rgb, vec3(0.0)) +
            max(texture2D(tDiffuse, clamp(sUv0 + eDir *  0.5, px, vec2(1.0) - px)).rgb, vec3(0.0))
          );
          float lB = lum(rgbB); lB = sqrt(lB / (1.0 + lB));
          vec3 aaRgb = (lB < lMin || lB > lMax) ? rgbA : rgbB;
          /* FXAA 3.11 sub-pixel aliasing low-pass blend: soft clean silhouettes without blurring interior detail! */
          float lAvg = (2.0 * (lNp + lSp + lEp + lWp) + (lNW + lNE + lSW + lSE)) * (1.0 / 12.0);
          vec3 rgbAvg = (2.0 * (sN + sS + sE + sW) + (sNW + sNE + sSW + sSE)) * (1.0 / 12.0);
          float subpixRaw = clamp(abs(lAvg - l0p) / max(lRange, 1e-4), 0.0, 1.0);
          float subpixS = smoothstep(0.0, 1.0, subpixRaw);
          float subpixCap = mix(0.62, 0.20, smoothstep(0.42, 1.65, uZoomG));
          float subpixK = subpixS * subpixS * subpixCap;
          vec3 filtRgb = mix(aaRgb, rgbAvg, subpixK * 0.60);
          float aaStrength = mix(0.90, 0.58, smoothstep(0.55, 1.95, uZoomG));
          float edgeK = smoothstep(0.020, 0.105, lRange);
          hdr0 = mix(hdr0, filtRgb, clamp(max(aaStrength * edgeK, subpixK), 0.0, 0.92));
        }
      }
      /* [2-STAGE LINEAR HDR OPTICAL BOKEH COMPOSITE] Full-res 4-tap soften bridges 0.25..4.5px seamlessly into half-res Vogel optical bokeh! */
      /* The sun sits at infinity: keep its disc + heat plume out of the miniature tilt-shift blur and top scrim */
      float sunKeep = uSunHeat.z > 1e-4 ? 1.0 - smoothstep(2.2, 4.5, length((vUv - uSunHeat.xy) * vec2(uAsp, 1.0) / uSunHeat.z)) : 0.0;
      float scTilt = scrimAt(vUv) * uScrim * (1.0 - sunKeep);
      float tsTilt = smoothstep(uBand, uBand + 0.34, abs(vUv.y - uFocus)) * uStr * (1.0 - sunKeep);
      float cocTilt = clamp(max(tsTilt, scTilt * 1.05), 0.0, 1.35);
      float bMix = 0.0;
      float cocPx = cocTilt * uMaxPx;
      if (uBokehOn > 0.5 && cocPx > 0.25) {
        if (cocPx < 5.5) {
          float mr = clamp(cocPx * 0.28, 0.15, 1.35);
          vec3 ms = (
            max(texture2D(tDiffuse, clamp(sUv0 + vec2( mr,  mr) * px, px, vec2(1.0) - px)).rgb, vec3(0.0)) +
            max(texture2D(tDiffuse, clamp(sUv0 + vec2(-mr,  mr) * px, px, vec2(1.0) - px)).rgb, vec3(0.0)) +
            max(texture2D(tDiffuse, clamp(sUv0 + vec2( mr, -mr) * px, px, vec2(1.0) - px)).rgb, vec3(0.0)) +
            max(texture2D(tDiffuse, clamp(sUv0 + vec2(-mr, -mr) * px, px, vec2(1.0) - px)).rgb, vec3(0.0))
          ) * 0.25;
          hdr0 = mix(hdr0, ms, smoothstep(0.25, 2.4, cocPx) * 0.72);
        }
        if (cocPx > 1.0) {
          vec3 bokehRgb = max(texture2D(tBokeh, vUv).rgb, vec3(0.0));
          bMix = smoothstep(1.0, 4.6, cocPx);
          hdr0 = mix(hdr0, bokehRgb, bMix);
        }
      }
      float _fuseClA = 0.0;
      if (uFuseCloud > 0.5) {
        vec4 _fCl = vec4(0.0);
        if (uFuseHasCloud > 0.5) {
          vec2 _fUv = vUv + sunW;
          vec4 _fCur = texture2D(tFuseCloud, _fUv);
          _fCl = uFuseCloudBlend >= 0.999 ? _fCur : mix(texture2D(tFuseCloudPrev, _fUv), _fCur, uFuseCloudBlend);
          hdr0 = hdr0 * (1.0 - _fCl.a) + _fCl.rgb;
          _fuseClA = _fCl.a;
        }
        if (uFuseVeilOn > 0.5 && uFuseVeilK > 0.01 && _fCl.a < 0.96) {
          vec4 _fCirCur = texture2D(tFuseCirrus, vUv + sunW);
          vec4 _fCir = uFuseCirBlend >= 0.999 ? _fCirCur : mix(texture2D(tFuseCirrusPrev, vUv + sunW), _fCirCur, uFuseCirBlend);
          float _fVis = 1.0 - _fCl.a * 0.90;
          hdr0 = hdr0 * (1.0 - _fCir.a * _fVis) + _fCir.rgb * _fVis;
          _fuseClA = clamp(_fuseClA + _fCir.a * _fVis, 0.0, 1.0);
        }
        hdr0 = clamp(hdr0, 0.0, 12.0);
      }
      vec3 hdr = hdr0 * uExp + vec3(0.025, 0.032, 0.050) * uFlash * rW;
      hdr += sunHeatGlow(vUv, uSunHeat, uAsp, uSunHeatG * rW, uWarm) * (1.0 - _fuseClA * 0.85);
      /* [FUSED JIMENEZ KAWASE BLOOM + DAY WARM / NIGHT WET-AIR OPTICAL HALATION] */
      if (uBloomStr > 0.005) {
        vec3 bFull = texture2D(tBloom, vUv).rgb;
        float dayHalK = rW * (1.0 - smoothstep(0.15, 0.55, uNight)) * (1.0 - uWet * 0.42);
        float nightHalK = rW * smoothstep(0.25, 0.78, uNight) * (0.45 + 0.55 * uWet);
        vec3 sunBloomTint = mix(vec3(1.0), mix(vec3(1.06, 0.99, 0.89), vec3(1.14, 0.94, 0.76), uWarm), dayHalK * 0.62);
        hdr += bFull * sunBloomTint * uBloomStr;
        if (dayHalK > 0.02 || nightHalK > 0.02) {
          vec3 bMid = texture2D(tBloomMid, vUv).rgb;
          vec3 dayHalT = mix(vec3(0.36, 0.32, 0.24), vec3(0.50, 0.30, 0.14), uWarm);
          vec3 nightHalT = mix(vec3(0.46, 0.34, 0.22), vec3(0.54, 0.38, 0.24), uWet);
          hdr += bMid * (dayHalT * (0.075 + 0.115 * uWarm) * dayHalK + nightHalT * (0.14 + 0.14 * uWet) * nightHalK);
        }
      }
      /* 1) PERSPECTIVE SCREEN-SPACE SUN RAYS & ANAMORPHIC FLARE (clipped off outer diorama void so Pagi/Sore matches Ortho!) */
      if (uCel < 0.5 && uPersp > 0.10 && uSunScr.z > 0.02 && uNight < 0.65) {
        float zHere = texture2D(tDepth, vUv).r;
        bool onDiorama = uRevZ > 0.5 ? (zHere > 0.00005) : (zHere < 0.9985);
        if (onDiorama) {
          vec2 sUv = uSunScr.xy;
          vec2 delta = (sUv - vUv);
          float dLen = length(vec2(delta.x * uAsp, delta.y));
          float skyAcc = 0.0;
          vec2 stepUv = delta * (1.0 / 9.0);
          vec2 curUv = vUv;
          float decay = 1.0;
          for (int i = 0; i < 8; i++) {
            curUv += stepUv;
            if (curUv.x >= 0.0 && curUv.x <= 1.0 && curUv.y >= 0.0 && curUv.y <= 1.0) {
              float zd = texture2D(tDepth, curUv).r;
              skyAcc += (uRevZ > 0.5 ? step(zd, 0.00005) : step(0.9985, zd)) * decay;
            }
            decay *= 0.86;
          }
          skyAcc /= 5.1;
          vec3 sunFlareC = mix(vec3(1.0, 0.94, 0.80), vec3(1.0, 0.54, 0.20), uSunScr.w);
          float radialShaft = skyAcc * exp(-dLen * 2.2) * 0.20;
          float zSunS = texture2D(tDepth, clamp(sUv, vec2(0.002), vec2(0.998))).r;
          float sunOpen = uRevZ > 0.5 ? step(zSunS, 0.00005) : step(0.9985, zSunS);
          float streak = exp(-abs(delta.y) * 42.0) * exp(-abs(delta.x) * 3.8) * sunOpen * 0.16;
          hdr += sunFlareC * (radialShaft + streak) * uSunScr.z * uPersp * (1.0 - uWet * 0.72) * (1.0 - uNight);
        }
      }
      /* 2) Linear Color Grading Bersih SEBELUM AgX (Tactile Architectural Maquette 4-Phase Diurnal Grammar; normalized sum == 1.0!) */
      vec3 hdrReal = hdr;
      float dayG   = 1.0 - smoothstep(0.35, 0.85, uNight);
      float nightG = 1.0 - dayG;
      float mornG  = smoothstep(5.2, 7.2, uHour) * (1.0 - smoothstep(8.8, 10.6, uHour)) * dayG;
      float eveG   = smoothstep(15.2, 17.0, uHour) * (1.0 - smoothstep(18.1, 19.2, uHour)) * dayG;
      float noonG  = max(0.0, dayG - mornG - eveG);
      /* Soft Filmic Highlight Knee Roll-off BEFORE AgX (preserves luminous sunlit walls & creamy specular shoulders!) */
      { float lH = lum(hdrReal), knee = mix(mix(6.2, 4.8, uWarm), 7.2, uNight);
        if (lH > knee) { float x = lH - knee; hdrReal *= (knee + x / (1.0 + x / (knee * 1.65))) / lH; } }
      if (rW > 0.01) {
        /* [AESTHETIC D] 4-PHASE DIURNAL MAQUETTE SPLIT TONING (clean linear grading; zero 4-tap clarity halos or overview pow contrast!) */
        float key = smoothstep(-5.0, 0.8, log2(max(lum(hdrReal), 1e-5)));
        vec3 sunH = hueOf(max(uSunCol, vec3(1e-4))), skyH = hueOf(max(uAmbCol, vec3(1e-4)));
        vec3 phSh = mornG * vec3(0.945, 0.985, 1.045) + noonG * vec3(0.940, 0.975, 1.045) + eveG * vec3(0.920, 0.930, 1.075) + nightG * vec3(0.915, 0.945, 1.060);
        vec3 phHi = mornG * vec3(1.068, 0.996, 0.905) + noonG * vec3(1.015, 1.005, 0.986) + eveG * vec3(1.075, 0.972, 0.885) + nightG * vec3(1.020, 0.992, 0.955);
        vec3 shTarget = mix(skyH, phSh, 0.65);
        vec3 hiTarget = mix(sunH, phHi, 0.65);
        float sH = (0.022 + 0.042 * uWarm + 0.014 * mornG + 0.018 * eveG) * dayG * rW + 0.015 * uNight * rW;
        /* Shadow split-tone = aksen tipis saja; sumber utama tint bayangan ada di lighting 3D (_mqShTint) */
        float sS = (0.017 + 0.013 * dayG + 0.011 * eveG) * rW;
        vec3 tint = mix(vec3(1.0), shTarget, (1.0 - key) * (1.0 - key) * sS) * mix(vec3(1.0), hiTarget, key * key * sH);
        hdrReal *= tint / max(lum(tint), 1e-4);
      }
      /* [LIGHT RIG C] ADAPTASI KROMATIK PARSIAL (von Kries) */
      hdrReal *= uWB;
      /* SATU panggilan Exact Rec.2020 AgX + Exact sRGB OETF per piksel */
      vec3 hdrIn = mix(hdr0 * uExp, mix(hdrReal, hdr, uCel), uAmt);
      vec3 disp = agxLinearToDisplay(hdrIn);
      if (uCel > 0.01) {
        float lA = lum(disp);
        float lcA = mix(lA, lA * lA * (3.0 - 2.0 * lA), 0.18);
        vec3 cAn = disp * (lcA / max(lA, 1e-4)); lA = lcA;
        cAn = mix(vec3(lA), cAn, 0.94 - 0.06 * uWet);
        vec3 shA = mix(vec3(0.92, 0.89, 1.04), vec3(0.88, 0.86, 1.06), uNight);
        vec3 hiA = mix(vec3(1.03, 0.95, 0.88), vec3(1.06, 0.88, 0.77), max(uWarm, 0.30 * (1.0 - uNight)));
        cAn *= mix(shA, hiA, smoothstep(0.16, 0.76, lA));
        cAn = cAn * 0.96 + mix(vec3(0.012, 0.008, 0.020), vec3(0.010, 0.009, 0.022), uNight) * (1.0 - lA);
        disp = mix(disp, clamp(cAn, 0.0, 1.0), uCel * uAmt);
      }
      /* [SOFT CINEMATIC FINISH] Pure AgX tonal roll-off (no post-AgX S-curve or highlight undo!),
         gentle canyon shadow lift & restrained vibrance for creamy architectural semi-realism. */
      if (rW > 0.01) {
        float lD = lum(disp);
        float shLift = (1.0 - lD) * (1.0 - lD) * 0.006 * (1.0 - uNight * 0.75) * rW * uAmt;
        disp = clamp(disp + vec3(shLift * 0.92, shLift * 0.98, shLift * 1.06), 0.0, 1.0);
        float mxC = max(disp.r, max(disp.g, disp.b)), mnC = min(disp.r, min(disp.g, disp.b)), satD = (mxC - mnC) / max(mxC, 1e-4);
        float vib = 0.08 * rW * uAmt * (1.0 - satD) * (1.0 - uNight * 0.42) * (1.0 - uWet * 0.22);
        disp = clamp(mix(vec3(lum(disp)), disp, 1.0 + vib), 0.0, 1.0);
      }
      /* [SR] Subtle architectural neutral finish */
      if (rW > 0.01 && uStyl > 0.01) {
        float kS = rW * uAmt * uStyl * (1.0 - uNight * 0.65), lD = lum(disp);
        vec3 tone = mix(vec3(0.98, 1.00, 1.02), vec3(1.0, 1.0, 1.0), smoothstep(0.10, 0.52, lD));
        disp = clamp(disp * mix(vec3(1.0), tone, 0.24 * kS), 0.0, 1.0);
      }
      /* [FINAL OPTICS] Top scrim darkening + gentle vignette + clean temporal 1-LSB anti-banding dither (ZERO static screen grit!) */
      disp *= 1.0 - 0.48 * scTilt * scTilt;
      { vec2 qV = vUv - 0.5;
        disp *= 1.0 - 0.14 * smoothstep(0.38, 0.88, length(qV * vec2(uRes.x / max(uRes.y, 1.0), 1.0) * 0.9)); }
      { vec2 fc = gl_FragCoord.xy + fract(uTime * 7.31) * vec2(113.0, 71.0);
        float n1 = ign(fc), n2 = ign(fc + vec2(37.0, 17.0));
        disp += (n1 + n2 - 1.0) * (1.0 / 255.0); }
      gl_FragColor = vec4(clamp(disp, 0.0, 1.0), 1.0);
    }`});me.uniforms.tDepth.value=fa,me.uniforms.tBloom.value=Et.outputTexture,me.uniforms.tBloomMid.value=Et.midTexture,me.uniforms.uHour=m.uHour,me.uniforms.tBokeh.value=Ma.outputTexture,me.uniforms.uBokehOn=Ma.uBokehOn,Object.assign(me.uniforms,{uInvProj:ze.uniforms.uInvProj,uSunView:ze.uniforms.uSunView,uSunCol:m.uSunCol,uAmbCol:m.uAmbCol,uTime:m.uTime,uCel:m.uCel,uStyl:m.uStyl,uRevZ:m.uRevZ,uHeat:m.uHeat,uFlash:m.uFlash,uSmogTexG:m.uSmogTex,uSmogXfG:m.uSmogXf,uWindG:m.uWind}),Object.assign(ze.uniforms,{uAmt:me.uniforms.uAmt,uFocus:me.uniforms.uFocus,uBand:me.uniforms.uBand,uZoomG:m.uZoom,uMoonK:m.uMoonK});const W=Math.max(1,Math.min(1.5,k.dpr));me.uniforms.uMaxPx.value=k.tilt.maxPx*W,Object.assign(Ma.uniforms,{uRes:me.uniforms.uRes,uFocus:me.uniforms.uFocus,uBand:me.uniforms.uBand,uStr:me.uniforms.uStr,uScrim:me.uniforms.uScrim,uTopH:me.uniforms.uTopH,uMaxPx:me.uniforms.uMaxPx}),p.addPass(me),Object.assign(y,{ANIME:Ga,BOKEH_PASS:Ma,CEL_PASS:ce,GRADE:me,JIT:Ae,SA:Da,TILTS:[Ma],VOL_ZREF:at,_invVP:vt,_v4:Sa,animeWorld:da,bloom:Et,celWorldGeo:aa,cloudOvlPass:Ra,composer:p,depthCopy:ma,disposeWorldB:ka,ensureWorldB:Ca,gtao:V,gtaoMatO:ct,gtaoMatP:Zt,halton:B,renderPass:Ha,sceneDepthTex:fa,smaa:qe,sscsPass:ze,taa:Vt,volPass:Kt,weatherLutPass:wa,worldBArch:pt})}export{_o as _,Bo as a,Oo as b,Uo as i};
