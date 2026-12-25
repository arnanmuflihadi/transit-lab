/*! JakSim 2.0 | Created by 0xNihilist (https://github.com/alexandephilia/JakSim) | MIT License */
import{V as fe,a4 as He,d as vt,q as Ye,aF as St,a3 as et,F as Ee,D as ct,i as Xe,K as tt,a7 as dt,_ as st,h as yt,s as At,t as ut,X as Mt,W as Fe,a8 as Ct,j as at,Q as Re,ah as Ke,I as rt,Z as Nt,n as Ze,S as Ve,B as Ce,M as ht,C as nt,k as ft,m as qe,a as _t,g as zt,x as Tt,b as xt,ab as Dt,e as Pt}from"./vendor-three-Xp1E1Kb9.js";function mt(e,o){const t=e/Math.max(o,1);return Math.max(2.25,Math.hypot(t,1)*1.15)}function Wt({U:e,depthTex:o,dpr:t}){const u=Math.max(1,Math.round(innerWidth*t)),a=Math.max(1,Math.round(innerHeight*t)),c=new He({depthTest:!1,depthWrite:!1,uniforms:{tDiffuse:{value:null},tDepth:{value:o},uRes:{value:new vt(u,a)},uInvProj:{value:new Ye},uCel:e.uCel,uNight:e.uNight,uWet:e.uWet,uZoom:e.uZoom,uCelT:e.uCelT,uRevZ:e.uRevZ||{value:0},uWarm:{value:0},uPersp:{value:0},uCamNF:{value:new vt(1,16e3)},uWpp:{value:.5},uCamDist:{value:1200},uInkPx:{value:Math.max(1.15,t*1.15)},uWipe:{value:0},uWipeDir:{value:1},uWipeMax:{value:mt(u,a)}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
      uniform sampler2D tDiffuse, tDepth;
      uniform vec2 uRes, uCamNF;
      uniform mat4 uInvProj;
      uniform float uCel, uNight, uWet, uZoom, uCelT, uRevZ, uWarm, uPersp, uWpp, uCamDist, uInkPx, uWipe, uWipeDir, uWipeMax;
      varying vec2 vUv;

      float h21(vec2 p){
        vec3 p3 = fract(vec3(p.xyx) * 0.1031);
        p3 += dot(p3, p3.yzx + 33.33);
        return fract((p3.x + p3.y) * p3.z);
      }
      float vn(vec2 p){
        vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
        return mix(mix(h21(i), h21(i + vec2(1.0, 0.0)), f.x), mix(h21(i + vec2(0.0, 1.0)), h21(i + vec2(1.0, 1.0)), f.x), f.y);
      }
      float fbm(vec2 p){ return vn(p) * 0.52 + vn(p * 2.04 + 7.1) * 0.30 + vn(p * 4.15 + 3.3) * 0.18; }
      float lumC(vec3 c){ return dot(c, vec3(0.2126, 0.7152, 0.0722)); }

      vec3 viewPos(vec2 uv){
        float z = texture2D(tDepth, clamp(uv, vec2(0.0005), vec2(0.9995))).r;
        float nz = mix(z * 2.0 - 1.0, z, uRevZ);
        vec4 vp = uInvProj * vec4(uv * 2.0 - 1.0, nz, 1.0);
        return vp.xyz / max(abs(vp.w), 1e-6);
      }

      /* Planar-compensated (2nd-order) silhouette excess on opposite depth pair (A, B) around center C:
         Exact 0.0 on any flat tilted plane (ground, roof, wall) at all zooms, razor-sharp on true silhouettes & 1px thin masts, zero background double-halo! */
      float pairExcess(float dC, float dA, float dB){
        float exA = max(0.0, (dA - dC) - max(0.0, dC - dB));
        float exB = max(0.0, (dB - dC) - max(0.0, dC - dA));
        return max(exA, exB);
      }

      /* Langit editorial woodblock Jepang: gradasi slate-biru atas ke persik-aprikot lembut di cakrawala! */
      vec3 woodblockSky(vec2 uv, float asp){
        float y = uv.y;
        float w = clamp(uWarm * 0.85 + 0.35, 0.0, 1.0);
        vec3 zenD = mix(vec3(0.30, 0.42, 0.54), vec3(0.25, 0.31, 0.44), w);
        vec3 midD = mix(vec3(0.60, 0.66, 0.72), vec3(0.86, 0.58, 0.48), w);
        vec3 horD = mix(vec3(0.92, 0.82, 0.72), vec3(0.96, 0.70, 0.54), w);
        vec3 zen = mix(zenD, vec3(0.06, 0.07, 0.16), uNight);
        vec3 mid = mix(midD, vec3(0.14, 0.15, 0.27), uNight);
        vec3 hor = mix(horD, vec3(0.27, 0.21, 0.34), uNight);
        vec3 c = mix(mix(hor, mid, smoothstep(0.0, 0.48, y)), zen, smoothstep(0.38, 1.0, y));

        vec2 p = vec2(uv.x * asp, y) * vec2(1.2, 2.2) + vec2(uCelT * 0.006, 0.0);
        float bias = (0.50 - y) * 0.34;
        float n = fbm(p * 1.55) + bias;
        float nUp = fbm(p * 1.55 + vec2(0.04, 0.10)) + bias;
        float cl = smoothstep(0.56, 0.59, n);
        float shade = cl * (1.0 - smoothstep(0.55, 0.60, nUp));

        vec3 cw = mix(vec3(0.94, 0.88, 0.80), vec3(0.96, 0.77, 0.64), w);
        vec3 cs = mix(vec3(0.52, 0.60, 0.70), vec3(0.46, 0.42, 0.56), w);
        cw = mix(cw, vec3(0.24, 0.26, 0.38), uNight);
        cs = mix(cs, vec3(0.12, 0.13, 0.24), uNight);
        c = mix(c, mix(cw, cs, shade * 0.78), cl * (1.0 - uNight * 0.50) * 0.75);

        if (uNight > 0.25) {
          vec2 sg = floor(uv * vec2(asp, 1.0) * 130.0);
          float st = step(0.993, h21(sg)) * (0.5 + 0.5 * sin(uCelT * 3.5 + h21(sg + 7.1) * 20.0));
          c += vec3(0.96, 0.88, 0.76) * st * uNight * smoothstep(0.18, 0.72, y) * (1.0 - cl);
        }
        return c;
      }

      void main(){
        vec4 base = texture2D(tDiffuse, vUv);
        float asp = uRes.x / max(uRes.y, 1.0);
        float distW = length((vUv - vec2(0.08, 0.08)) * vec2(asp, 1.0));
        float celK = uCel, ring = 0.0;
        if (uWipe > 0.001 && uWipe < uWipeMax) {
          float wave = (1.0 - smoothstep(uWipe - 0.09, uWipe + 0.09, distW));
          celK = uWipeDir > 0.0 ? wave : (1.0 - wave);
          float rdW = (distW - uWipe) * 14.0;
          ring = exp(-rdW * rdW);
        }
        if (celK < 0.002 && ring < 0.002) { gl_FragColor = base; return; }

        vec2 px = 1.0 / max(uRes, vec2(1.0));
        float zC = texture2D(tDepth, vUv).r;
        vec3 outC;

        if (uRevZ > 0.5 ? (zC <= 0.00002) : (zC > 0.99995)) {
          outC = woodblockSky(vUv, asp);
        } else {
          vec3 col = base.rgb;

          /* Symmetric 9-tap exact integer-texel depth kernel (zero NearestFilter jitter aliasing & zero bGrid checkerboard!) */
          float stepPx = floor(clamp(uInkPx, 1.0, 2.0) + 0.5);
          vec2 o = px * stepPx;
          vec3 pC  = viewPos(vUv);
          vec3 pE  = viewPos(vUv + vec2(o.x, 0.0));
          vec3 pW  = viewPos(vUv - vec2(o.x, 0.0));
          vec3 pN  = viewPos(vUv + vec2(0.0, o.y));
          vec3 pS  = viewPos(vUv - vec2(0.0, o.y));
          vec3 pNE = viewPos(vUv + o);
          vec3 pSW = viewPos(vUv - o);
          vec3 pNW = viewPos(vUv + vec2(-o.x, o.y));
          vec3 pSE = viewPos(vUv + vec2(o.x, -o.y));

          float dC  = -pC.z;
          float dE  = -pE.z,  dW  = -pW.z;
          float dN  = -pN.z,  dS  = -pS.z;
          float dNE = -pNE.z, dSW = -pSW.z;
          float dNW = -pNW.z, dSE = -pSE.z;
          float wppLoc = uWpp * mix(1.0, clamp(dC / max(uCamDist, 1.0), 0.35, 3.8), uPersp);

          /* 1) SILUET LUAR TEBAL (2nd-order planar-compensated excess across all 4 opposite pairs -> 0 false flat-ground lines!) */
          float jump = max(
            max(pairExcess(dC, dN, dS), pairExcess(dC, dE, dW)),
            max(pairExcess(dC, dNE, dSW), pairExcess(dC, dNW, dSE))
          );
          float depthEdge = smoothstep(max(0.45, wppLoc * 0.92), max(1.40, wppLoc * 2.20), jump);

          /* 2) SUDUT ARSITEKTUR 90°, BUBUNGAN ATAP, & LOBUS POHON dengan planar-continuity check */
          vec3 dXc = abs(dE - dC) < abs(dC - dW) ? (pE - pC) : (pC - pW);
          vec3 dYc = abs(dN - dC) < abs(dC - dS) ? (pN - pC) : (pC - pS);
          vec3 crC = cross(dXc, dYc);
          vec3 nC  = dot(crC, crC) > 1e-12 ? normalize(crC) : vec3(0.0, 0.0, 1.0);
          vec3 crE = cross(pE - pC, pNE - pE);
          vec3 nE  = dot(crE, crE) > 1e-12 ? normalize(crE) : nC;
          vec3 crN = cross(pNE - pN, pN - pC);
          vec3 nN  = dot(crN, crN) > 1e-12 ? normalize(crN) : nC;
          float d2E  = abs((dE - dC) - (dC - dW));
          float d2N  = abs((dN - dC) - (dC - dS));
          float d2NE = abs((dNE - dC) - (dC - dSW));
          float sLo = max(0.65, wppLoc * stepPx * 2.4);
          float sHi = max(1.80, wppLoc * stepPx * 4.6);
          float sameE  = 1.0 - smoothstep(sLo, sHi, d2E);
          float sameN  = 1.0 - smoothstep(sLo, sHi, d2N);
          float sameNE = 1.0 - smoothstep(sLo * 1.15, sHi * 1.15, d2NE);
          float nDiff = max(length(nE - nC) * sameE * sameNE, length(nN - nC) * sameN * sameNE);
          float normEdge = smoothstep(0.26, 0.54, nDiff);

          /* 3) GARIS PENA INTERIOR LIGNE CLAIRE (jendela, lis atap, kanopi, batas jalan; halus meredup di overview jauh) */
          vec3 cE = texture2D(tDiffuse, clamp(vUv + vec2(o.x, 0.0), vec2(0.001), vec2(0.999))).rgb;
          vec3 cN = texture2D(tDiffuse, clamp(vUv + vec2(0.0, o.y), vec2(0.001), vec2(0.999))).rgb;
          float cDiff = max(length(cE - col), length(cN - col));
          float colEdge = smoothstep(0.18, 0.38, cDiff) * 0.42 * smoothstep(0.28, 0.72, uZoom);

          /* 4) ATMOSFER KEDALAMAN PERSIK-APRICOT (HANYA di belakang bidang fokus & hilang di close-up -> NOL washout saat zoom-in!) */
          float zHaze = 1.0 - smoothstep(2.0, 6.5, uZoom);
          float wGlow = clamp(uWarm * 0.85 + 0.30, 0.0, 1.0);
          float farK = mix(smoothstep(0.55, 1.0, vUv.y) * 0.14, smoothstep(uCamDist * 1.15, uCamDist * 2.65, dC), uPersp) * zHaze;
          vec3 hazeDay = mix(vec3(0.82, 0.76, 0.74), vec3(0.92, 0.67, 0.52), wGlow);
          vec3 hazeCol = mix(hazeDay, vec3(0.08, 0.10, 0.21), uNight);
          col = mix(col, hazeCol, farK * mix(0.46, 0.42, uNight));
          float airGlow = smoothstep(0.62, 1.0, vUv.y) * (1.0 - uNight) * (1.0 - uWet * 0.65) * zHaze;
          col += mix(vec3(0.02, 0.018, 0.015), vec3(0.05, 0.028, 0.014), wGlow) * airGlow;

          /* Tinta Ligne Claire tegas + variasi tekanan pena kontinyu halus (bebas kotak/garis period-3!) */
          float farFade = 1.0 - farK * 0.50;
          float zoomAtt = 0.82 + 0.18 * smoothstep(0.32, 1.10, uZoom);
          float penPress = 0.86 + 0.14 * vn(vUv * vec2(asp, 1.0) * 18.0 + vec2(uCelT * 0.4, 0.0));
          float edge = clamp(max(max(depthEdge, normEdge * 0.94), colEdge), 0.0, 1.0) * farFade * zoomAtt * penPress;

          /* COLORED DISTANCE INK (persis tinta pagoda jauh di referensi!): foreground plum pekat -> background dusty terracotta-mauve! */
          vec3 nearInk = mix(vec3(0.040, 0.026, 0.068), vec3(0.015, 0.014, 0.040), uNight);
          vec3 farInk  = mix(mix(vec3(0.28, 0.24, 0.34), vec3(0.46, 0.21, 0.20), wGlow), vec3(0.08, 0.10, 0.22), uNight);
          vec3 inkCol  = mix(nearInk, farInk, farK);
          float emKeep = 1.0 - smoothstep(1.30, 2.5, lumC(col));
          col = mix(col, inkCol, edge * mix(0.92, 0.84, uNight) * emKeep);

          /* Grain kertas risograph mikro statis 1:1 piksel (0 flicker, 0 beat moire!) */
          float paper = (h21(floor(vUv * uRes)) - 0.5) * 0.028;
          col += paper * (0.65 + 0.35 * (1.0 - lumC(col)));

          outC = max(col, vec3(0.0));
        }

        outC = mix(base.rgb, outC, celK);
        if (ring > 0.002) {
          vec3 waveC = mix(vec3(0.94, 0.68, 0.52), vec3(0.54, 0.70, 0.82), clamp(vUv.y * 0.85 + 0.15, 0.0, 1.0));
          outC += waveC * ring * 0.52;
        }
        gl_FragColor = vec4(outC, base.a);
      }
    `}),s=new St(c);return s.enabled=!1,s}function Bt({scene:e,U:o,GLSL_COMMON:t,grassU:u,GPU:a,HI:c}){const s=a.tier>=2?1400:600,h=new et;h.setAttribute("position",new Ee([0,.58,0,-.42,.1,.08,.42,.1,-.08,0,-.55,.05,-.42,.1,.08,.42,.1,-.08],3)),h.setAttribute("uv",new Ee([.5,1,0,.5,1,.5,.5,0,0,.5,1,.5],2)),h.instanceCount=s;const y=new He({transparent:!0,depthWrite:!1,side:ct,uniforms:{...o,uGC:u.uGC,uGS:u.uGS,uGXZ:u.uGXZ,uGFW:u.uGFW},vertexShader:`${t}
      uniform vec3 uGC; uniform vec2 uGS, uGXZ, uGFW;
      varying vec2 vUv; varying vec3 vCol; varying float vAl;
      void main(){
        vUv = uv;
        float id = float(gl_InstanceID);
        float s1 = hash11(id * 1.73 + 0.31), s2 = hash11(id * 4.19 + 2.7), s3 = hash11(id * 9.37 + 5.1);
        float ct = uCelT; /* 12 fps hand-drawn petal cadence */
        vec2 span = max(uGS * 0.90, vec2(120.0));
        vec2 rel = vec2(s1 - 0.5, s2 - 0.5) * span;
        vec2 wp0 = uGC.xz + uGXZ * rel.x + uGFW * rel.y;
        vec2 W = windAt(wp0, ct);
        vec2 drift = W * (6.2 + s3 * 4.2) * ct + vec2(sin(ct * 1.6 + id), cos(ct * 1.2 + id * 1.7)) * 3.2;
        vec2 dW = vec2(dot(drift, uGXZ), dot(drift, uGFW));
        vec2 wRel = mod(rel + dW + span * 0.5, span) - span * 0.5;
        vec2 xz = uGC.xz + uGXZ * wRel.x + uGFW * wRel.y;
        float H = 64.0;
        float y = mod(s3 * H - ct * (2.1 + s1 * 1.6), H) + 3.0;
        float edgeFade = 1.0 - max(smoothstep(0.38, 0.5, abs(wRel.x / span.x)), smoothstep(0.38, 0.5, abs(wRel.y / span.y)));
        float yFade = smoothstep(3.0, 7.5, y) * (1.0 - smoothstep(54.0, 66.0, y));
        /* ukuran adaptif zoom agar kelopak terbaca nyata di zoom diorama maupun close-up */
        float sz = (0.62 + 0.65 * hash11(id * 13.7)) * clamp(1.55 / sqrt(max(uZoom, 0.42)), 0.55, 2.6);
        float a1 = ct * (2.8 + s1 * 2.4) + id * 3.1, a2 = ct * (2.1 + s2 * 2.0) + id * 1.7;
        float ca = cos(a1), sa = sin(a1), cb = cos(a2), sb = sin(a2);
        vec3 lp = position * sz;
        lp = vec3(lp.x * ca - lp.z * sa, lp.y, lp.x * sa + lp.z * ca);
        lp = vec3(lp.x, lp.y * cb - lp.z * sb, lp.y * sb + lp.z * cb);
        float kind = hash11(id * 6.41);
        vec3 pDay = kind < 0.58 ? mix(vec3(0.92, 0.68, 0.64), vec3(0.94, 0.82, 0.74), s1)
                  : kind < 0.82 ? vec3(0.92, 0.86, 0.78)
                  : vec3(0.88, 0.70, 0.52);
        vec3 pNight = kind < 0.58 ? vec3(1.15, 0.82, 0.52) : vec3(0.68, 0.78, 0.88);
        vCol = mix(pDay, pNight, uNight);
        vAl = edgeFade * yFade * uCel * mix(0.85, 0.75, uNight) * (1.0 - 0.5 * uWet);
        gl_Position = projectionMatrix * viewMatrix * vec4(vec3(xz.x, y, xz.y) + lp, 1.0);
      }`,fragmentShader:`varying vec2 vUv; varying vec3 vCol; varying float vAl;
      void main(){
        vec2 q = vUv * 2.0 - 1.0;
        float d = length(vec2(q.x * 1.35, q.y));
        if (d > 0.95 || vAl < 0.02) discard;
        float inkRim = smoothstep(0.72, 0.92, d);
        vec3 c = vCol * (0.90 + 0.22 * step(0.45, vUv.y));
        c = mix(c, vec3(0.28, 0.16, 0.28), inkRim * 0.45);
        gl_FragColor = vec4(c, (1.0 - smoothstep(0.84, 0.95, d)) * vAl);
      }`}),g=new Xe(h,y);g.frustumCulled=!1,g.layers.set(1),g.renderOrder=4,g.visible=!1,e.add(g);const B=a.tier>=2?80:34,S=18,N=new et;{const d=[],i=[],E=[];for(let L=0;L<=S;L++){const W=L/S;if(d.push(W,-.5,0,W,.5,0),i.push(W,0,W,1),L){const M=(L-1)*2;E.push(M,M+1,M+2,M+1,M+3,M+2)}}N.setAttribute("position",new Ee(d,3)),N.setAttribute("uv",new Ee(i,2)),N.setIndex(E),N.instanceCount=B}const z=new He({transparent:!0,depthWrite:!1,side:ct,uniforms:{...o,uGC:u.uGC,uGS:u.uGS,uGXZ:u.uGXZ,uGFW:u.uGFW,uCelT15:{value:0}},vertexShader:`${t}
      uniform vec3 uGC; uniform vec2 uGS, uGXZ, uGFW; uniform float uCelT15;
      varying vec2 vUv; varying float vAl;
      void main(){
        vUv = uv;
        float id = float(gl_InstanceID);
        float s1 = hash11(id * 2.13 + 0.7), s2 = hash11(id * 5.71 + 1.3), s3 = hash11(id * 8.43 + 4.9);
        float period = 2.8 + s3 * 2.4;
        float cyc = floor((uCelT15 + s1 * period) / period);
        float ph = fract((uCelT15 + s1 * period) / period);
        float jx = hash11(id * 11.3 + cyc * 3.7) - 0.5;
        float jz = hash11(id * 17.9 + cyc * 7.1) - 0.5;
        vec2 span = max(uGS * 0.85, vec2(150.0));
        vec2 baseXZ = uGC.xz + uGXZ * (jx * span.x) + uGFW * (jz * span.y);
        vec2 wdir = normalize(uWind.xy + vec2(1e-4, 0.0));
        vec2 wperp = vec2(-wdir.y, wdir.x);
        float len = (36.0 + s2 * 44.0) * clamp(1.25 / sqrt(max(uZoom, 0.45)), 0.55, 2.3);
        float travel = (ph - 0.5) * len * 2.4;
        float s = position.x;
        float along = travel + (s - 0.5) * len;
        /* lengkung ekspresif ala Ghibli / Wind Waker */
        float wave = sin(s * 6.2831 + ph * 4.5 + id) * (2.6 + s3 * 3.2);
        float y = 16.0 + s2 * 40.0 + sin(s * 4.2 + ph * 3.2 + id) * 2.2;
        float taper = sin(s * 3.14159);
        float wdt = (0.58 + 0.45 * s1) * taper * clamp(1.25 / sqrt(max(uZoom, 0.45)), 0.55, 2.2);
        vec2 xz = baseXZ + wdir * along + wperp * (wave + position.y * wdt);
        vAl = smoothstep(0.0, 0.16, ph) * (1.0 - smoothstep(0.68, 1.0, ph)) * uCel * mix(0.80, 0.34, uNight);
        gl_Position = projectionMatrix * viewMatrix * vec4(xz.x, y, xz.y, 1.0);
      }`,fragmentShader:`uniform float uNight; varying vec2 vUv; varying float vAl;
      void main(){
        float core = 1.0 - smoothstep(0.30, 0.92, abs(vUv.y * 2.0 - 1.0));
        float tip = smoothstep(0.0, 0.12, vUv.x) * (1.0 - smoothstep(0.76, 1.0, vUv.x));
        float a = core * tip * vAl;
        if (a < 0.02) discard;
        vec3 c = mix(vec3(1.02, 1.04, 1.12), vec3(0.68, 0.88, 1.24), uNight);
        gl_FragColor = vec4(c, a);
      }`}),U=new Xe(N,z);U.frustumCulled=!1,U.layers.set(1),U.renderOrder=4,U.visible=!1,e.add(U);const F=window.__pklBulbs||[],w=[];for(let d=0;d<F.length&&w.length<360*4;d+=Math.max(1,Math.floor(F.length/360))){const i=F[d];w.push(i[0],i[1]+.7,i[2],d*.371%1)}if(c)for(let d=0;d<36;d++){const i=d/36*6.283,E=9+d%4*8;w.push(c.c[0]+Math.cos(i)*E,1.4+d%3*1.6,c.c[1]+Math.sin(i)*E,d*.213%1)}const k=Math.floor(w.length/4),r=new et;r.setAttribute("position",new Ee([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,-.5,0,.5,.5,0,-.5,.5,0],3)),r.setAttribute("uv",new Ee([0,0,1,0,1,1,0,0,1,1,0,1],2)),r.setAttribute("aGl",new tt(new Float32Array(w.length?w:[0,-999,0,0]),4)),r.instanceCount=Math.max(1,k);const b=new He({transparent:!0,depthWrite:!1,blending:dt,uniforms:{...o},vertexShader:`${t}
      attribute vec4 aGl; varying vec2 vUv; varying float vTw; varying float vKind;
      void main(){
        vUv = uv; vKind = aGl.w;
        float tw = pow(max(0.5 + 0.5 * sin(uCelT * 3.8 + aGl.w * 31.4), 1e-4), 2.5);
        vTw = tw * uCel * mix(0.45, 1.35, uNight);
        float sz = (1.1 + 1.8 * tw) * clamp(1.3 / sqrt(max(uZoom, 0.45)), 0.6, 2.4);
        vec3 rt = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]), up = vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]);
        gl_Position = projectionMatrix * viewMatrix * vec4(aGl.xyz + (rt * position.x + up * position.y) * sz, 1.0);
      }`,fragmentShader:`uniform float uNight; varying vec2 vUv; varying float vTw; varying float vKind;
      void main(){
        vec2 q = vUv * 2.0 - 1.0;
        float s4 = max(exp(-abs(q.x) * 15.0) * exp(-abs(q.y) * 2.5), exp(-abs(q.y) * 15.0) * exp(-abs(q.x) * 2.5));
        float core = exp(-dot(q, q) * 16.0);
        float a = clamp(s4 + core * 0.95, 0.0, 1.0) * vTw;
        if (a < 0.02) discard;
        vec3 cDay = vec3(1.0, 1.05, 1.2);
        vec3 cNight = vKind < 0.72 ? vec3(1.55, 1.10, 0.48) : vec3(0.62, 1.22, 1.55);
        gl_FragColor = vec4(mix(cDay, cNight, uNight) * a, a);
      }`}),m=new Xe(r,b);return m.frustumCulled=!1,m.layers.set(1),m.renderOrder=5,m.visible=!1,e.add(m),{petals:g,steam:null,wind:U,glare:m,steamCount:0,glareCount:k,winMat:z}}function Rt({scene:e,depthTex:o,U:t,GLSL_COMMON:u,grassU:a,GPU:c,CFG:s,HI:h}){const y=Wt({U:t,depthTex:o,dpr:s.dpr}),g=Bt({scene:e,U:t,GLSL_COMMON:u,grassU:a,GPU:c,HI:h}),B=new fe,S=()=>{};function N(F,w,k){const r=Math.max(1,Math.round(F*k)),b=Math.max(1,Math.round(w*k));y.uniforms.uRes.value.set(r,b),y.uniforms.uWipeMax.value=mt(r,b)}function z({t:F,dt:w,CEL:k,cam:r,ortho:b,D:m,CAM:d,z:i,pProj:E,viewH:L,warm:W,dpr:M,innerHeight:O}){t.uCelT.value=Math.floor(F*12)/12,g.winMat.uniforms.uCelT15.value=Math.floor(F*15)/15;const se=y.uniforms.uRes.value.x,xe=Math.max(1,y.uniforms.uRes.value.y),ae=mt(se,xe);if(k.wipe>0){k.wipe+=w*(ae/.8);const ne=st.clamp(k.wipe/ae,0,1),we=ne*ne*(3-2*ne);k.cur=k.dir>0?we:1-we,k.wipe>=ae&&(k.wipe=0,k.cur=k.on?1:0)}else k.cur=k.on?1:0;t.uCel.value=k.cur;const oe=k.cur>.002||k.wipe>.001;if(y.enabled=oe,oe){const ne=y.uniforms;ne.uInvProj.value.copy(r.projectionMatrixInverse),ne.uWarm.value=W,ne.uPersp.value=E,ne.uCamNF.value.set(r.near,r.far),ne.uWpp.value=L(i)/(O*M),ne.uCamDist.value=r===b?m:r.position.distanceTo(B.set(d.cur.x,0,d.cur.z)),ne.uInkPx.value=Math.max(1.55,M*1.55),ne.uWipe.value=k.wipe,ne.uWipeDir.value=k.dir,ne.uWipeMax.value=ae}g.petals.visible=k.cur>.01,g.wind.visible=k.cur>.01,g.glare.visible=k.cur>.01&&g.glareCount>0}function U(){for(const F of[g.petals,g.wind,g.glare])F&&(e.remove(F),F.geometry?.dispose?.(),F.material?.dispose?.());g.winMat&&(g.winMat.dispose?.(),g.winMat=null),y&&(y.enabled=!1,y.material?.dispose?.(),y.fsQuad?.dispose?.(),y.dispose?.())}return{animeLeafAtlas:null,celPass:y,fx:g,swapTreeAtlas:S,resize:N,update:z,dispose:U}}function kt(e=4){const t=document.createElement("canvas");t.width=512,t.height=512;const u=t.getContext("2d"),a=[{bg:"#f2e2cb",ink:"#22182e",acc:"#d4624c",txt:"KOPI",sub:"SEDAP · 24J"},{bg:"#d96a52",ink:"#fff4e2",acc:"#22182e",txt:"BAKMI",sub:"AYAM JAMUR"},{bg:"#3e596e",ink:"#f5e6cf",acc:"#e8a272",txt:"WARKOP",sub:"TEH · ROTI"},{bg:"#efe4d2",ink:"#2a3e52",acc:"#c95c48",txt:"APOTEK",sub:"BUKA MALAM"},{bg:"#e8a06b",ink:"#1e1628",acc:"#f7ebd8",txt:"JAZZ",sub:"MUSIK & KOPI"},{bg:"#2c3d4f",ink:"#f2dec2",acc:"#de785c",txt:"SOTO",sub:"BETAWI ASLI"},{bg:"#e7d8c2",ink:"#251a30",acc:"#49687d",txt:"BUKU",sub:"PASAR BARU"},{bg:"#c85b48",ink:"#f9ecd6",acc:"#f0b878",txt:"WARUNG",sub:"NASI UDUK"}],c=512/2,s=512/4;a.forEach((y,g)=>{const B=g%2,S=Math.floor(g/2),N=B*c,z=S*s;u.fillStyle=y.bg,u.fillRect(N,z,c,s),u.strokeStyle="#1b1426",u.lineWidth=8,u.strokeRect(N+4,z+4,c-8,s-8),u.fillStyle=y.acc,u.fillRect(N+12,z+12,16,s-24),u.fillStyle=y.ink,u.font="800 44px system-ui, -apple-system, sans-serif",u.textBaseline="middle",u.fillText(y.txt,N+42,z+s*.42),u.font="600 18px ui-monospace, monospace",u.globalAlpha=.85,u.fillText(y.sub,N+44,z+s*.77),u.globalAlpha=1});const h=new At(t);return h.colorSpace=ut,h.anisotropy=Math.min(4,Math.max(1,e)),h.needsUpdate=!0,h}const Et=`
float unpackD(vec4 v){ return dot(v, vec4(0.99609375, 0.003890991, 1.5199184e-5, 5.9604645e-8)); }
float shCmpT(float zr, float d){ return uRevZ > 0.5 ? step(d, zr) : step(zr, d); }
float pcf4(sampler2D tex, mat4 mat, vec3 pOff, float bias, float tx){
  vec4 sc = mat * vec4(pOff, 1.0);
  if (sc.x <= 0.003 || sc.x >= 0.997 || sc.y <= 0.003 || sc.y >= 0.997 || (uRevZ > 0.5 ? (sc.z <= 0.001 || sc.z >= 1.0) : (sc.z <= 0.0 || sc.z >= 0.999))) return 1.0;
  float zr = uRevZ > 0.5 ? (sc.z + bias) : (sc.z - bias);
  /* Rotated 4-tap PCF: tepi tajam anti-grid & anti-flicker di sudut miring */
  float s = 0.0;
  s += shCmpT(zr, unpackD(texture2D(tex, sc.xy + vec2(-0.75 * tx, -1.15 * tx))));
  s += shCmpT(zr, unpackD(texture2D(tex, sc.xy + vec2( 1.15 * tx, -0.75 * tx))));
  s += shCmpT(zr, unpackD(texture2D(tex, sc.xy + vec2(-1.15 * tx,  0.75 * tx))));
  s += shCmpT(zr, unpackD(texture2D(tex, sc.xy + vec2( 0.75 * tx,  1.15 * tx))));
  return s * 0.25;
}
float sampleShadow4(vec3 wp, vec3 N){
  float nd = max(dot(N, uSunDir), 0.0);
  if (nd < 0.005) return 0.0;
  float slope = clamp(1.0 - nd, 0.0, 1.0);
  /* Slope-scaled normalBias + sun offset -> NOL shadow acne pada dinding miring/vertikal di semua zoom! */
  vec3 pOff = wp + N * (uShadowNrmBias * (0.78 + 1.05 * slope)) + uSunDir * (uShadowNrmBias * 0.35);
  float bias = 0.00042 + slope * 0.00058;
  vec4 sc0 = uShadowMat * vec4(pOff, 1.0);
  float c0In = smoothstep(0.0, 0.16, sc0.x) * (1.0 - smoothstep(0.84, 1.0, sc0.x)) * smoothstep(0.0, 0.16, sc0.y) * (1.0 - smoothstep(0.84, 1.0, sc0.y)) * smoothstep(0.0, 0.04, sc0.z) * (1.0 - smoothstep(0.96, 1.0, sc0.z));
  float s1 = c0In > 0.001 ? pcf4(uShadowTex, uShadowMat, pOff, bias, uShadowTexel) : 1.0;
  if (uShadowBlend > 0.001 && c0In > 0.001) {
    float s2 = pcf4(uShadowTex2, uShadowMat2, pOff, bias, uShadowTexel);
    s1 = mix(s1, s2, uShadowBlend);
  }
  if (c0In < 0.995 && uCityOn > 0.5) {
    vec3 pCity = wp + N * (uCityTexW * 0.65);
    float sCity = pcf4(uCityShTex, uCityShMat, pCity, uCityBias, uCityTexel);
    return mix(sCity, s1, c0In);
  }
  return s1;
}
`;function Ge({U:e,shadowSize:o=4096,instanced:t=!1,vertexColors:u=!0,hasUV:a=!0,side:c=yt,clippingPlanes:s=null,isBuilding:h=!1,isSign:y=!1,signMap:g=null,vertexCommon:B="",vertexMain:S="",fragCommon:N="",fragColorHook:z="",fragEmissiveHook:U=""}={}){const F={uTime:e.uTime,uCelT:e.uCelT,uNight:e.uNight,uWet:e.uWet,uRevZ:e.uRevZ,uSunDir:e.uSunDir,uWind:e.uWind,uWindAdv:e.uWindAdv,uWindPh:e.uWindPh,uWindMeta:e.uWindMeta,uZoom:e.uZoom,uShadowTex:e.uShadowTex,uShadowMat:e.uShadowMat,uShadowTex2:e.uShadowTex2||e.uShadowTex,uShadowMat2:e.uShadowMat2||e.uShadowMat,uShadowBlend:e.uShadowBlend||{value:0},uShadowTexel:e.uShadowTexel||{value:1/Math.max(1024,o)},uShadowNrmBias:e.uShadowNrmBias||{value:.38},uLampTex:e.uLampTex,uAOTex:e.uAOTex,uMapXf:e.uMapXf,uFogRef:e.uFogRef,uCityShTex:e.uCityShTex,uCityShMat:e.uCityShMat,uCityOn:e.uCityOn,uCityBias:e.uCityBias,uCityTexel:e.uCityTexel,uCityTexW:e.uCityTexW,...y?{uSignMap:{value:g}}:{}};return new He({uniforms:F,side:c,clipping:!!s,clippingPlanes:s||[],vertexShader:`
      #include <clipping_planes_pars_vertex>
      uniform float uTime, uCelT, uNight, uWet, uZoom;
      uniform vec3 uSunDir, uWind;
      uniform vec4 uWindAdv, uWindPh, uWindMeta;
      varying vec3 vWPos;
      varying vec3 vWNorm;
      varying vec3 vCol;
      varying vec2 vUv;
      varying float vCamD;
      ${u?"attribute vec3 color;":""}
      ${B}
      float hash11(float p){ p = fract(p*0.1031); p *= p+33.33; p *= p+p; return fract(p); }
      float hash12(vec2 p){ vec3 p3 = fract(vec3(p.xyx)*0.1031); p3 += dot(p3, p3.yzx+33.33); return fract((p3.x+p3.y)*p3.z); }
      void main(){
        vec3 transformed = position;
        vec3 objNorm = normal;
        vUv = ${a?"uv":"vec2(0.0)"};
        vCol = ${u?"color":"vec3(1.0)"};
        ${t?`
          #ifdef USE_INSTANCING_COLOR
            vCol *= instanceColor;
          #endif
        `:""}
        ${S}
        vec4 wp = vec4(transformed, 1.0);
        vec3 wn = objNorm;
        ${t?`
          wp = instanceMatrix * wp;
          wn = mat3(instanceMatrix) * wn;
        `:""}
        wp = modelMatrix * wp;
        wn = mat3(modelMatrix) * wn;
        float wnL2 = dot(wn, wn);
        wn = wnL2 > 1e-10 ? wn * inversesqrt(wnL2) : vec3(0.0, 1.0, 0.0);
        vWPos = wp.xyz;
        vWNorm = wn;
        vec4 mvPosition = viewMatrix * wp;
        vCamD = -mvPosition.z;
        gl_Position = projectionMatrix * mvPosition;
        #include <clipping_planes_vertex>
      }
    `,fragmentShader:`
      #include <clipping_planes_pars_fragment>
      uniform float uTime, uCelT, uNight, uWet, uRevZ, uZoom, uShadowTexel, uShadowNrmBias, uShadowBlend, uCityOn, uCityBias, uCityTexel, uCityTexW;
      uniform vec3 uSunDir, uWind, uFogRef;
      uniform sampler2D uShadowTex, uShadowTex2, uCityShTex, uLampTex, uAOTex;
      uniform mat4 uShadowMat, uShadowMat2, uCityShMat;
      uniform vec4 uMapXf;
      ${y?"uniform sampler2D uSignMap;":""}
      varying vec3 vWPos;
      varying vec3 vWNorm;
      varying vec3 vCol;
      varying vec2 vUv;
      varying float vCamD;
      ${N}
      float hash11(float p){ p = fract(p*0.1031); p *= p+33.33; p *= p+p; return fract(p); }
      float hash12(vec2 p){ vec3 p3 = fract(vec3(p.xyx)*0.1031); p3 += dot(p3, p3.yzx+33.33); return fract((p3.x+p3.y)*p3.z); }
      vec3 srgb(vec3 c){ return pow(max(c, vec3(1e-5)), vec3(2.2)); }
      vec2 mapUV(vec3 wp){ return (wp.xz - uMapXf.xy) / uMapXf.zw; }
      /* Jimenez 2016 Multi-Bounce Colored AO: menjaga saturasi warna di celah gelap (bukan abu-abu mati!) */
      vec3 multiBounceAO(float ao, vec3 alb){
        vec3 a = 2.0404 * alb - 0.3324;
        vec3 b = -4.7951 * alb + 0.6417;
        vec3 c = 2.7552 * alb + 0.6903;
        return max(vec3(ao), ((ao * a + b) * ao + c) * ao);
      }
      ${Et}

      void main(){
        #include <clipping_planes_fragment>
        float nL2 = dot(vWNorm, vWNorm);
        vec3 N = nL2 > 1e-10 ? vWNorm * inversesqrt(nL2) : vec3(0.0, 1.0, 0.0);
        if (!gl_FrontFacing) N = -N;
        vec3 alb = vCol;
        vec3 emissive = vec3(0.0);
        ${y?`
          vec4 st = texture2D(uSignMap, vUv);
          alb = st.rgb;
          float wSunS = smoothstep(0.02, 0.55, 1.0 - max(uSunDir.y, 0.0));
          emissive += alb * (0.24 + 0.50 * wSunS + 1.05 * uNight);
        `:""}
        ${z}
        ${U}

        /* 1) DIRECT SUN + 4-TAP CRISP PCF SHADOW (100% NON-PBR, ZERO FILL LEAK!) */
        float nd = max(dot(N, uSunDir), 0.0);
        float sh = sampleShadow4(vWPos, N);
        float lit = nd * sh;
        float warmF = smoothstep(0.02, 0.58, 1.0 - max(uSunDir.y, 0.0));

        /* 2) UNIFIED 3-BAND WOODBLOCK LIGHTING + DEEP DARK ANCHORS + WARM GROUND BOUNCE GI!
              Identik persis dengan CEL_LIGHTING_GLSL supaya 9.199 gedung & Landmark (GI, BCA, HI, Monas) 100% SINKRON! */
        float bMid = smoothstep(0.10, 0.21, lit);
        float bSun = smoothstep(0.44, 0.58, lit);

        vec3 shCol  = mix(vec3(0.32, 0.35, 0.52), vec3(0.30, 0.23, 0.42), warmF);
        vec3 midCol = mix(vec3(0.60, 0.65, 0.76), vec3(0.70, 0.54, 0.52), warmF);
        vec3 sunCol = mix(vec3(0.92, 0.85, 0.77), vec3(0.98, 0.73, 0.56), warmF);

        /* Arsiran pena arsitektur diagonal di Band 0 (bayangan siang/sore) */
        float hLine = smoothstep(0.56, 0.82, sin((gl_FragCoord.x + gl_FragCoord.y) * 0.92));
        float hatch = (1.0 - bMid) * (1.0 - uNight) * hLine * 0.16 * smoothstep(0.55, 1.35, uZoom);

        /* Dual-Bounce Radiosity GI: dinding bawah di bayangan menerima pantulan hangat tanah/jalan + langit sejuk di atas! */
        float skyVis = texture2D(uAOTex, mapUV(vWPos)).r;
        float gBounce = (1.0 - bMid) * exp(-max(vWPos.y, 0.0) / 22.0) * smoothstep(-0.2, 0.6, dot(N, -uSunDir)) * skyVis;
        vec3 bounceCol = mix(vec3(0.11, 0.08, 0.06), vec3(0.16, 0.08, 0.05), warmF) * gBounce;

        vec3 dayTint = mix(shCol * (1.0 - hatch) + bounceCol, midCol, bMid);
        dayTint = mix(dayTint, sunCol, bSun);
        vec3 dayC = alb * dayTint * mix(1.0, 0.84, uWet);

        /* 3) MALAM PRUSSIAN-BLUE / AUBERGINE + PANTULAN LAMPU JALAN HANGAT */
        float mLit = smoothstep(0.04, 0.12, lit);
        vec3 nightC = alb * mix(vec3(0.07, 0.10, 0.21), vec3(0.16, 0.23, 0.41), mLit);
        float lamp = texture2D(uLampTex, mapUV(vWPos)).r * exp(-max(vWPos.y - 1.0, 0.0) / 14.0);
        nightC += alb * vec3(1.05, 0.74, 0.44) * lamp * 0.55;

        vec3 col = mix(dayC, nightC, uNight);

        /* 4) RIM-LIGHT TIPIS ESTETIS */
        vec3 vRaw = cameraPosition - vWPos;
        float vL2 = dot(vRaw, vRaw);
        vec3 V = vL2 > 1e-10 ? vRaw * inversesqrt(vL2) : vec3(0.0, 1.0, 0.0);
        float fres = smoothstep(0.58, 0.72, 1.0 - max(dot(N, V), 0.0));
        float rimM = fres * mix(bMid * smoothstep(0.0, 0.45, dot(N, uSunDir)), 0.75, uNight);
        col += alb * mix(mix(vec3(1.02, 0.84, 0.66), vec3(1.16, 0.76, 0.52), warmF) * 0.34, vec3(0.42, 0.64, 0.96) * 0.44, uNight) * rimM;

        /* 5) KONTAK AO BERWARNA (JIMENEZ MULTI-BOUNCE) DI KAKI BANGUNAN & CELAH KOTA */
        float footK = exp(-max(vWPos.y, 0.0) / 4.2);
        float aoVal = mix(1.0, smoothstep(0.18, 0.72, skyVis) * 0.58 + 0.42, footK);
        col *= multiBounceAO(aoVal, alb);

        /* 6) 3-LAYER DEPTH VALUE COMPRESSION (FIXED! Hanya di belakang bidang fokus & mengecil di close-up -> NOL washout saat zoom-in!) */
        float zFade = 1.0 - smoothstep(2.0, 6.8, uZoom);
        float dRel = uFogRef.y > 0.5 ? clamp((vCamD - (uFogRef.x + uFogRef.y * 0.35)) / max(uFogRef.y * 1.85, 1.0), 0.0, 1.0) * zFade : 0.0;
        vec3 farMist = mix(mix(vec3(0.76, 0.72, 0.74), vec3(0.90, 0.65, 0.52), clamp(warmF * 0.85 + 0.30, 0.0, 1.0)), vec3(0.08, 0.10, 0.21), uNight);
        col = mix(col, farMist, dRel * dRel * mix(0.48, 0.42, uNight));

        col += emissive;
        gl_FragColor = vec4(col, 1.0);
      }
    `})}function Lt({U:e}){return new He({uniforms:{uNight:e.uNight,uSunDir:e.uSunDir,uFogRef:e.uFogRef,uRevZ:e.uRevZ},transparent:!0,depthWrite:!1,vertexShader:`
      uniform vec3 uFogRef;
      uniform float uRevZ;
      varying float vFar;
      void main(){
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        float d = -mv.z;
        vFar = uFogRef.y > 0.5 ? clamp((d - uFogRef.x * 0.78) / max(uFogRef.y * 1.35, 1.0), 0.0, 1.0) : 0.0;
        gl_Position = projectionMatrix * mv;
        /* Tarik mikro ke depan kamera supaya rusuk tinta TIDAK pernah z-fight dengan tembok/atap (skala 1:1 NDC [0..1] di Reverse-Z!) */
        gl_Position.z += mix(-0.00022, 0.00011, uRevZ) * gl_Position.w;
      }
    `,fragmentShader:`
      uniform float uNight;
      uniform vec3 uSunDir;
      varying float vFar;
      void main(){
        float warmF = smoothstep(0.02, 0.58, 1.0 - max(uSunDir.y, 0.0));
        vec3 nearInk = mix(vec3(0.042, 0.028, 0.070), vec3(0.016, 0.014, 0.042), uNight);
        vec3 farInk  = mix(mix(vec3(0.28, 0.24, 0.34), vec3(0.46, 0.21, 0.20), warmF), vec3(0.08, 0.10, 0.22), uNight);
        vec3 col = mix(nearInk, farInk, vFar);
        float alpha = mix(0.88, 0.44, vFar);
        gl_FragColor = vec4(col, alpha);
      }
    `})}function ot(e){return()=>{e|=0,e=e+1831565813|0;let o=Math.imul(e^e>>>15,1|e);return o=o+Math.imul(o^o>>>7,61|o)^o,((o^o>>>14)>>>0)/4294967296}}function q(e,o){let t;e.index?(t=e.index?e.toNonIndexed():e,e.dispose()):t=e,t.attributes.uv&&t.deleteAttribute("uv"),t.attributes.normal||t.computeVertexNormals();const u=t.attributes.position.count,a=new Float32Array(u*3),c=new at().setRGB(o[0],o[1],o[2],ut);for(let s=0;s<u;s++)a[s*3]=c.r,a[s*3+1]=c.g,a[s*3+2]=c.b;return t.setAttribute("color",new ft(a,3)),t}function lt(e){const o=qe(e);for(let t=0;t<e.length;t++)e[t].dispose();return o}function Le(e,o,t,u=7,a=9,c=5){const s=new Ve(1,Math.min(a,10),Math.min(c,5)),h=s.attributes.position;for(let S=0;S<h.count;S++){let N=h.getX(S),z=h.getY(S),U=h.getZ(S);const F=Math.atan2(U,N),w=Math.hypot(N,U),k=1+.14*Math.cos(F*u)*Math.pow(w,.8),r=z<0?z*.42:Math.pow(z,.86),b=z<.15?1.06:1-Math.max(0,z-.5)*.08;h.setXYZ(S,N*e*k*b,r*o,U*t*k*b)}s.computeVertexNormals();const y=s.attributes.normal,g=new fe,B=new fe;for(let S=0;S<h.count;S++)g.set(h.getX(S)/Math.max(e,.1),(h.getY(S)+o*.25)/Math.max(o,.1),h.getZ(S)/Math.max(t,.1)).normalize(),B.set(y.getX(S),y.getY(S),y.getZ(S)).lerp(g,.78).normalize(),y.setXYZ(S,B.x,B.y,B.z);return s}function Gt(){const e=(o,t)=>{const u=ot(o),a=[],c=t==="palm"?[.46,.35,.31]:t==="bloom"?[.3,.22,.26]:[.36,.27,.28],s=t==="palm"?9.5:t==="tall"?11.2:t==="umbrella"?5.6:t==="banana"?2.4:5.2,h=t==="umbrella"?.82:t==="palm"?.34:t==="banana"?.28:.56,y=t==="palm"?.2:t==="tall"?.22:h*.44,g=t==="palm"?1.45:t==="tall"?.25:.65,B=u()*6.28,S=6,N=[];for(let r=0;r<=S;r++){const b=r/S,m=Math.sin(b*Math.PI*1.15)*g;N.push(new fe(Math.cos(B)*m,b*s,Math.sin(B)*m))}const z=new _t(N),U=new zt(z,8,1,7,!1),F=U.attributes.position;for(let r=0;r<F.count;r++){const b=F.getY(r),m=st.clamp(b/Math.max(s,.5),0,1),d=z.getPoint(m),i=st.lerp(h,y,Math.pow(m,.65))*(m<.18?1+(.18-m)*2.4:1);F.setXYZ(r,d.x+(F.getX(r)-d.x)*i,b,d.z+(F.getZ(r)-d.z)*i)}U.computeVertexNormals(),a.push(q(U,t==="banana"?[.36,.62,.22]:c));const w=z.getPoint(1);if(t==="broadA"){const r=[[.2,.34,.43],[.29,.46,.52],[.43,.59,.59],[.64,.74,.73]];for(let m=0;m<3;m++){const d=m/3*6.28+u()*.6,i=new Ze(.16,.28,2.6,6);i.rotateZ(-.62),i.rotateY(-d),i.translate(w.x+Math.cos(d)*.9,w.y+.4,w.z+Math.sin(d)*.9),a.push(q(i,c))}const b=[[.2,2.7,.1,3.4,2,3.1,7,r[2]],[2.1,1.4,.9,2.6,1.55,2.4,6,r[1]],[-1.9,1.7,-1,2.5,1.65,2.3,6,r[1]],[.3,1.2,-2,2.2,1.45,2.1,5,r[0]],[-.8,3.7,.6,2,1.35,1.9,5,r[3]]];for(const[m,d,i,E,L,W,M,O]of b){const se=Le(E,L,W,M,12,6);se.translate(w.x+m,w.y+d,w.z+i),a.push(q(se,O))}}else if(t==="broadB"){const r=[[.24,.39,.44],[.35,.51,.51],[.5,.64,.58],[.72,.78,.73]];for(const[m,d,i,E]of[[1,2.9,2.9,1.75],[-1,1.8,2.4,1.45]]){const L=new Ze(.16,.32,3.4,6);L.rotateZ(m*.58),L.translate(w.x-m*1.1,w.y+.8,w.z+m*.4),a.push(q(L,c));const W=Le(i,E,i*.9,7,12,6);W.translate(w.x-m*2.1,w.y+d,w.z+m*.7),a.push(q(W,r[m>0?2:1]));const M=Le(i*.72,E*.75,i*.68,5,10,5);M.translate(w.x-m*1.6,w.y+d+1.15,w.z+m*.3),a.push(q(M,r[3]))}const b=Le(2.2,1.4,2.1,6,10,5);b.translate(w.x+.3,w.y+1.5,w.z-1.1),a.push(q(b,r[0]))}else if(t==="broadC"){const r=[[.19,.33,.42],[.31,.47,.53],[.47,.61,.62],[.68,.77,.76]],b=[[0,.6,0,3.4,1.15,3.2,8,r[0]],[.4,2.3,-.3,2.8,1.05,2.6,7,r[1]],[-.3,3.9,.2,2.1,.95,2,6,r[2]],[.1,4.9,0,1.35,.75,1.3,5,r[3]]];for(const[m,d,i,E,L,W,M,O]of b){const se=Le(E,L,W,M,12,5);se.translate(w.x+m,w.y+d,w.z+i),a.push(q(se,O))}}else if(t==="umbrella"||t==="umbrellaB"){const r=t==="umbrellaB"?[[.22,.37,.42],[.34,.5,.5],[.49,.63,.57],[.7,.78,.72]]:[[.18,.31,.4],[.27,.44,.5],[.41,.57,.58],[.62,.72,.72]],b=t==="umbrellaB"?-1:1,m=[[0,2.2,0,5.4,1.95,4.9,9,r[1]],[b*2.8,1.3,1.4,3.5,1.5,3.1,7,r[0]],[-b*2.6,1.5,-1.5,3.3,1.5,3.2,7,r[0]],[b*.7,3.4,-.5,3.7,1.6,3.5,7,r[2]],[-b*.6,4.3,.5,2.3,1.15,2.2,6,r[3]]];for(const[d,i,E,L,W,M,O,se]of m){const xe=Le(L,W,M,O,14,6);xe.translate(w.x+d,w.y+i,w.z+E),a.push(q(xe,se))}}else if(t==="tall"){const r=[[.18,.32,.41],[.26,.43,.49],[.38,.55,.56],[.54,.67,.65]];for(let b=0;b<4;b++){const m=2.8+b*2.35,d=2.1-b*.36,i=new nt(d,3.2-b*.25,9,2),E=i.attributes.position;for(let L=0;L<E.count;L++){const W=E.getX(L),M=E.getY(L),O=E.getZ(L),se=Math.atan2(O,W),xe=1+.12*Math.cos(se*5);E.setXYZ(L,W*xe,M,O*xe)}i.computeVertexNormals(),i.translate(w.x*(m/s),m,w.z*(m/s)),a.push(q(i,r[b]))}}else if(t==="palm"){for(let r=0;r<3;r++){const b=r/3*6.28,m=new rt(.28,1);m.translate(w.x+Math.cos(b)*.34,w.y-.35,w.z+Math.sin(b)*.34),a.push(q(m,[.48,.3,.16]))}for(let r=0;r<7;r++){const b=r/7*6.28+u()*.25,m=3.2+u()*.6,d=new Ce(m,.14,.82,6,1,2),i=d.attributes.position;for(let E=0;E<i.count;E++){const L=i.getX(E)+m*.5,W=L/m,M=Math.sin(W*Math.PI*.78)*1.15-W*W*1.55,O=i.getZ(E)*Math.sin(Math.max(.08,W)*Math.PI)*1.15;i.setXYZ(E,L,i.getY(E)+M,O)}d.computeVertexNormals(),d.rotateY(-b),d.translate(w.x,w.y+.15,w.z),a.push(q(d,r%2?[.29,.46,.5]:[.44,.59,.57]))}}else if(t==="bloom"||t==="lilac"){const r=t==="bloom"?[[.68,.45,.48],[.83,.61,.58],[.91,.75,.7],[.95,.85,.8]]:[[.47,.56,.66],[.63,.72,.79],[.76,.82,.86],[.86,.89,.91]],b=[[0,2.2,0,3.2,2,3,7,r[1]],[1.7,1.3,.9,2.4,1.6,2.3,6,r[0]],[-1.6,1.4,-.8,2.5,1.6,2.3,6,r[2]],[.3,3.1,.4,2.2,1.4,2.1,5,r[3]]];for(const[m,d,i,E,L,W,M,O]of b){const se=Le(E,L,W,M,12,6);se.translate(w.x+m,w.y+d,w.z+i),a.push(q(se,O))}}else for(let r=0;r<5;r++){const b=r/5*6.28+u()*.3,m=new Ce(2.1,.1,.72,5,1,1),d=m.attributes.position;for(let i=0;i<d.count;i++){const E=d.getX(i)+1.05,L=E/2.1;d.setXYZ(i,E,d.getY(i)+Math.sin(L*Math.PI*.75)*.95-L*L*.7,d.getZ(i)*Math.sin(Math.max(.1,L)*Math.PI))}m.computeVertexNormals(),m.rotateY(-b),m.translate(w.x,w.y,w.z),a.push(q(m,[.32,.49,.5]))}const k=qe(a);return a.forEach(r=>r.dispose()),k};return{broadA:e(101,"broadA"),broadB:e(137,"broadB"),broadC:e(179,"broadC"),umbrella:e(202,"umbrella"),umbrellaB:e(263,"umbrellaB"),tall:e(303,"tall"),palm:e(404,"palm"),bloom:e(505,"bloom"),lilac:e(606,"lilac"),banana:e(707,"banana")}}function It(){const e=(t,u,a,c,s,h,y,g)=>{const B=[];if(B.push(q(new Ze(.24,.5,c,5).translate(0,c*.5,0),t)),y)B.push(q(new nt(s,h*2.4,6).translate(0,c*.65+h,0),u)),B.push(q(new nt(s*.68,h*1.8,6).translate(0,c*.95+h*1.35,0),a));else if(g){const N=Le(s*1.15,h*.62,s*1.15,6,7,3);N.translate(0,c+.4,0),B.push(q(N,a))}else{const N=Le(s,h,s*.94,6,7,3);N.translate(0,c+h*.72,0),B.push(q(N,u));const z=Le(s*.68,h*.72,s*.65,5,6,3);z.translate(s*.22,c+h*1.48,-s*.14),B.push(q(z,a))}const S=qe(B);return B.forEach(N=>N.dispose()),S},o=[.36,.27,.28];return{broadA:e(o,[.27,.44,.5],[.54,.67,.66],4.8,3.6,2,!1,!1),broadB:e(o,[.32,.48,.49],[.62,.72,.66],4.8,3.4,1.9,!1,!1),broadC:e(o,[.28,.44,.5],[.58,.69,.69],5.2,3.2,1.8,!1,!1),umbrella:e(o,[.25,.41,.48],[.52,.65,.65],5.2,5.4,2.1,!1,!1),umbrellaB:e(o,[.3,.47,.48],[.58,.7,.64],5.2,5.2,2,!1,!1),tall:e(o,[.25,.41,.47],[.48,.61,.6],4.5,2.2,2.6,!0,!1),palm:e([.46,.35,.31],[.29,.46,.5],[.44,.59,.57],9.2,2.8,1.4,!1,!0),bloom:e([.3,.22,.26],[.78,.56,.56],[.92,.78,.73],4.8,3.3,1.9,!1,!1),lilac:e(o,[.56,.65,.73],[.8,.85,.88],4.8,3.3,1.9,!1,!1),banana:e([.32,.49,.5],[.29,.46,.48],[.44,.59,.57],2.2,2.2,1.1,!1,!0)}}function Ft(){const e=r=>{const b=[];for(const[d,i,E,L,W]of r){let M;d==="box"?M=new Ce(i[0],i[1],i[2]).translate(i[3],i[4],i[5]):d==="cyl"?M=new Ze(i[0],i[1],i[2],10).rotateX(Math.PI/2).translate(i[3],i[4],i[5]):d==="sph"&&(M=new Ve(i[0],10,8).scale(i[1],i[2],i[3]).translate(i[4],i[5],i[6]));const O=q(M,E),se=O.attributes.position.count;O.setAttribute("aLight",new ft(new Float32Array(se).fill(L||0),1)),O.setAttribute("aPaint",new ft(new Float32Array(se).fill(W||0),1)),b.push(O)}const m=qe(b);return b.forEach(d=>d.dispose()),m},o=[1,1,1],t=[.33,.49,.6],u=[.15,.14,.21],a=[.89,.84,.77],c=[.98,.86,.66],s=[.86,.32,.28],h=[.27,.43,.56],y=[.91,.86,.78],g=(r,b,m)=>r.flatMap(d=>[["cyl",[m,m,.34,d,m,b],u,0,0],["cyl",[m,m,.34,d,m,-b],u,0,0],["cyl",[m*.5,m*.5,.37,d,m,b],a,0,0],["cyl",[m*.5,m*.5,.37,d,m,-b],a,0,0]]),B=e([["box",[3.6,.86,1.92,0,.78,0],o,0,1],["box",[2.25,.92,1.72,-.18,1.56,0],o,0,1],["box",[2.32,.66,1.76,-.18,1.58,0],t,0,0],["box",[3.72,.24,1.98,0,.44,0],[.88,.86,.8],0,0],["sph",[.22,.7,1,1,1.8,.84,.62],c,1,0],["sph",[.22,.7,1,1,1.8,.84,-.62],c,1,0],["box",[.14,.26,.42,-1.82,.84,.62],s,2,0],["box",[.14,.26,.42,-1.82,.84,-.62],s,2,0],...g([1.08,-1.08],.88,.44)]),S=e([["box",[3.75,.84,1.92,0,.78,0],o,0,1],["box",[2.15,.88,1.7,-.1,1.54,0],o,0,1],["box",[2.22,.62,1.74,-.1,1.56,0],t,0,0],["box",[.52,.28,.76,-.05,2.12,0],[.98,.9,.56],1,0],["box",[3.86,.24,1.98,0,.44,0],[.88,.86,.8],0,0],["sph",[.22,.7,1,1,1.88,.84,.62],c,1,0],["sph",[.22,.7,1,1,1.88,.84,-.62],c,1,0],["box",[.14,.26,.42,-1.9,.84,.62],s,2,0],["box",[.14,.26,.42,-1.9,.84,-.62],s,2,0],...g([1.12,-1.12],.88,.44)]),N=e([["box",[1.55,1.48,1.92,1.45,1.24,0],[.92,.9,.85],0,0],["box",[.24,.74,1.78,2.16,1.52,0],t,0,0],["box",[3.05,2.02,2.04,-.82,1.58,0],o,0,1],["box",[3.08,.16,2.08,-.82,2.58,0],[.24,.28,.38],0,0],["box",[4.68,.26,2,-.05,.46,0],[.24,.26,.34],0,0],["sph",[.22,.7,1,1,2.24,.86,.64],c,1,0],["sph",[.22,.7,1,1,2.24,.86,-.64],c,1,0],["box",[.14,.28,.4,-2.36,.86,.72],s,2,0],["box",[.14,.28,.4,-2.36,.86,-.72],s,2,0],...g([1.35,-1.35],.94,.46)]),z=e([["box",[1.95,2.15,2.28,2.25,1.62,0],[.92,.72,.28],0,0],["box",[.24,.92,2.12,3.16,2.02,0],t,0,0],["box",[4.55,2.55,2.42,-1.08,1.92,0],o,0,1],["box",[6.55,.38,2.12,-.05,.62,0],[.2,.21,.28],0,0],["sph",[.24,.7,1,1,3.24,.96,.78],c,1,0],["sph",[.24,.7,1,1,3.24,.96,-.78],c,1,0],["box",[.14,.32,.46,-3.38,.88,.88],s,2,0],["box",[.14,.32,.46,-3.38,.88,-.88],s,2,0],...g([2.15,-1.95],1.12,.56)]),U=e([["box",[1.85,.62,.68,0,.66,0],o,0,1],["box",[.32,.82,.64,.68,1.12,0],o,0,1],["sph",[.2,.8,1,1,.88,1.18,0],c,1,0],["box",[.12,.2,.3,-.94,.78,0],s,2,0],["box",[.56,.78,.62,-.1,1.32,0],o,0,1],["sph",[.34,1,1.02,1,-.02,1.95,0],o,0,1],["box",[.22,.16,.44,.22,1.92,0],[.14,.18,.28],0,0],...g([.62,-.62],0,.36)]),F=e([["box",[8.6,2.75,2.55,0,1.88,0],y,0,0],["box",[8.66,.78,2.6,0,.92,0],h,0,0],["box",[8.68,.22,2.62,0,2.98,0],[.96,.52,.2],0,0],["box",[8.7,1.15,2.58,.02,2.12,0],t,0,0],["box",[4.2,.44,1.65,-.4,3.45,0],[.84,.86,.9],0,0],["sph",[.26,.7,1,1,4.32,.92,.85],c,1,0],["sph",[.26,.7,1,1,4.32,.92,-.85],c,1,0],["box",[.14,.34,.48,-4.32,1.05,.88],s,2,0],["box",[.14,.34,.48,-4.32,1.05,-.88],s,2,0],...g([2.6,-2.6],1.18,.56)]),w=e([["box",[2.45,1.15,1.48,-.1,.95,0],[.14,.58,.88],0,0],["sph",[.85,1.45,.95,.95,-.12,1.62,0],[.16,.62,.92],0,0],["box",[.26,.72,1.24,1.02,1.48,0],t,0,0],["sph",[.22,.8,1,1,1.2,.92,0],c,1,0],...g([.95],0,.34),...g([-.82],.68,.34)]),k=e([["box",[4.1,1.92,1.92,0,1.38,0],y,0,0],["box",[4.16,.52,1.96,0,.78,0],h,0,0],["box",[4.18,.82,1.95,.04,1.72,0],t,0,0],["sph",[.22,.7,1,1,2.06,.88,.64],c,1,0],["sph",[.22,.7,1,1,2.06,.88,-.64],c,1,0],["box",[.14,.26,.38,-2.06,.92,.64],s,2,0],["box",[.14,.26,.38,-2.06,.92,-.64],s,2,0],...g([1.28,-1.28],.88,.44)]);return{car:B,taxi:S,boxvan:N,truck:z,moto:U,bus:F,bajaj:w,mikro:k}}function it(e,o,t){const u=[],a=(z,U,F=0)=>{const w=q(z,U),k=w.attributes.position.count;w.setAttribute("aLight",new ft(new Float32Array(k).fill(F),1)),u.push(w)},c=[.9,.84,.76],s=[.76,.34,.3],h=[.48,.57,.66],y=[.26,.4,.52],g=[.16,.15,.22],B=[.98,.86,.66],S=[.88,.3,.26];if(a(new Ce(19.6,2.85,3.15).translate(0,2.15,0),c,0),a(new Ce(19.7,.58,3.22).translate(0,1.25,0),s,0),a(new Ce(19.7,.24,3.22).translate(0,3.28,0),s,0),a(new Ce(19.8,1.05,3.2).translate(0,2.38,0),y,4),a(new Ze(1.52,1.56,19.6,10,1,!1,0,Math.PI).rotateZ(Math.PI/2).scale(1,.35,1).translate(0,3.55,0),h,0),a(new Ce(18.2,.65,2.75).translate(0,.62,0),g,0),a(new Ce(4.8,.45,2.1).translate(0,3.92,0),[.84,.86,.9],0),e){a(new Ce(.45,1.25,2.65).translate(9.72,2.42,0),y,0);for(const z of[-.95,.95])a(new Ve(.32,10,8).translate(9.88,1.42,z),o?S:B,o?2:1);a(new Ce(.55,.55,2.95).translate(9.76,.65,0),s,0)}t&&(a(new Ce(2.2,.16,1.8).translate(4.8,4.12,0),g,0),a(new Ce(.18,1.45,1.4).rotateZ(.45).translate(5.2,4.78,0),s,0),a(new Ce(.24,.14,2.1).translate(4.8,5.45,0),[.96,.88,.42],0));const N=qe(u);return u.forEach(z=>z.dispose()),N}function Ut(e){const o=ot(e),t=[],u=7;for(let c=0;c<u;c++){const s=c/u*6.28+o()*.5,h=c===0?0:16+o()*26,y=c===0?32:18+o()*14,g=c===0?22:11+o()*11,B=y*(.78+o()*.35),S=Le(y,g,B,6,12,6);S.translate(Math.cos(s)*h,c===0?8:o()*8,Math.sin(s)*h),t.push(q(S,[1,.99,.95]))}const a=qe(t);return t.forEach(c=>c.dispose()),a}function Ot(){const e=[new fe(0,0,0),new fe(.55,.9,.2),new fe(-.35,1.4,-.1),new fe(.65,2.5,.15),new fe(-.15,3.1,0)],o=[];for(let t=0;t<e.length-1;t++){const u=e[t],a=e[t+1],c=a.clone().sub(u),s=c.length(),h=new Ze(.1,.16,s,5),y=new Fe().setFromUnitVectors(new fe(0,1,0),c.normalize());if(h.applyQuaternion(y),h.translate((u.x+a.x)/2,(u.y+a.y)/2,(u.z+a.z)/2),h.index){const g=h.index?h.toNonIndexed():h;h.dispose(),o.push(g)}else o.push(h)}return lt(o)}function Ht({scene:e,U:o,GLSL_COMMON:t,patch:u,TREES:a,PEDS:c,TRAINS:s,VEH:h,CLOUDS:y,JET_SPEC:g,MODB:B,GREEN:S,GPU:N,CFG:z,inView:U,trainAt:F,CLIP:w,SX0:k,SX1:r,SZ0:b,SZ1:m,hj:d}){const i=new Mt;i.name="WORLD_B_CEL",i.visible=!1,e.add(i);let E=!1,L=0,W=null,M=null;const O={car:0,taxi:0,boxvan:0,truck:0,moto:0,bus:0,bajaj:0,mikro:0};let se=[],xe={},ae=null,oe=[],ne=null,we=null,De=null,re=null,le=null,he=[],ge=null,pe=null;const R=new Ye,C=new Fe,X=new Fe,j=new Fe,K=new Fe,ie=new fe,de=new fe,ce=new fe(0,1,0),ze=new fe(0,0,1),me=new fe(1,0,0);function be(Ae=6){if(!W||!W.length)return!1;const J=performance.now();let Me=!1;for(;W.length&&performance.now()-J<Ae;)W.shift()(),Me=!0;return W.length||(W=null),Me}function Pe(){if(E)return;E=!0;const Ae=++L;W=[];const J=Gt(),Me=It(),ke=Ge({U:o,shadowSize:z.shadow,instanced:!0,vertexColors:!0,hasUV:!1,vertexCommon:"varying float vLocalY;",vertexMain:`
        vLocalY = transformed.y;
        vec3 _tip = vec3(instanceMatrix[3][0], instanceMatrix[3][1], instanceMatrix[3][2]);
        vec2 _wd = normalize(uWind.xy + vec2(1e-4, 0.0));
        float _h = max(0.0, transformed.y - 1.4);
        if (_h > 0.0) {
          float _seed = hash12(floor(_tip.xz));
          vec2 _wq = _tip.xz - uWindAdv.xy;
          float _wave = sin(_wq.x * 0.024 + _wq.y * 0.018) * 0.55 + sin(_wq.x * 0.014 - _wq.y * 0.027) * 0.45;
          float _osc = sin(uWindPh.x + (_seed - 0.5) * 0.78);
          float _wAmt = clamp(uWind.z, 0.14, 2.3) / (1.0 + 0.22 * uWind.z);
          float _bend = (0.58 + 0.22 * _wave + 0.20 * _osc) * 0.26 * _wAmt * (0.86 + 0.28 * _seed) * pow(_h * 0.16, 1.35);
          vec2 _wDsp = _wd * _bend + vec2(-_wd.y, _wd.x) * (0.045 * _wAmt * sin(uWindPh.y * 0.85 + _seed * 4.0) * pow(_h * 0.16, 1.35));
          float _wDy = -dot(_wDsp, _wDsp) / max(2.0 * transformed.y, 4.0);
          mat3 _cim3 = mat3(instanceMatrix);
          float _cisc2 = 1.0 / max(dot(_cim3[0], _cim3[0]), 1e-4);
          transformed += transpose(_cim3) * vec3(_wDsp.x, _wDy, _wDsp.y) * _cisc2;
        }
      `,fragCommon:`varying float vLocalY;
        float _tH2(vec2 p){ vec3 p3 = fract(vec3(p.xyx)*0.1031); p3 += dot(p3, p3.yzx+33.33); return fract((p3.x+p3.y)*p3.z); }
        float _tVn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f); return mix(mix(_tH2(i), _tH2(i+vec2(1.0,0.0)), f.x), mix(_tH2(i+vec2(0.0,1.0)), _tH2(i+vec2(1.0,1.0)), f.x), f.y); }`,fragColorHook:`
        /* 50X GHIBLI x SHINKAI PAINTERLY TREE CANOPY (3-tier leaf tufts + 24h solar/golden-hour/moonlight shift!) */
        float _isLeaf = smoothstep(1.3, 2.4, vLocalY);
        if (_isLeaf > 0.01) {
          float _wT = smoothstep(0.04, 0.56, 1.0 - max(uSunDir.y, 0.0)) * (1.0 - uNight);
          float _ndL = max(dot(N, uSunDir), 0.0);
          float _tuft1 = _tVn(vWPos.xz * 0.58 + vWPos.y * 0.45);
          float _tuft2 = _tVn(vWPos.xz * 1.65 - vWPos.y * 1.05);
          float _pat = _tuft1 * 0.62 + _tuft2 * 0.38;
          float _tierMid = smoothstep(0.32, 0.44, _pat + _ndL * 0.25);
          float _tierHi  = smoothstep(0.68, 0.78, _pat + _ndL * 0.35 + smoothstep(2.0, 7.5, vLocalY) * 0.18);
          /* Palet Ghibli cerah hidup: zamrud -> limau hangat siang, puncak aprikot-emas saat sore, bayangan teal-indigo dalam! */
          vec3 _shT = mix(vec3(0.58, 0.78, 0.88), vec3(0.60, 0.50, 0.76), _wT);
          vec3 _mdT = mix(vec3(0.98, 1.18, 0.94), vec3(1.16, 0.96, 0.72), _wT);
          vec3 _hiT = mix(vec3(1.34, 1.46, 0.88), vec3(1.48, 0.96, 0.56), _wT);
          vec3 _leafCol = alb * mix(mix(_shT, _mdT, _tierMid), _hiT, _tierHi);
          /* Percikan kilau embun/daun sunlit pada puncak tajuk */
          float _spark = step(0.84, _tuft2) * _tierHi * (1.0 - uNight) * 0.22;
          _leafCol += mix(vec3(0.95, 1.0, 0.76), vec3(1.0, 0.82, 0.52), _wT) * _spark;
          alb = mix(alb, _leafCol, _isLeaf);
        }
      `,fragEmissiveHook:`
        /* Rim cahaya matahari sore / bulan perak malam + pendaran lampu jalan di bawah tajuk! */
        float _isLeafE = smoothstep(1.3, 2.4, vLocalY);
        if (_isLeafE > 0.01) {
          float _wTE = smoothstep(0.04, 0.56, 1.0 - max(uSunDir.y, 0.0)) * (1.0 - uNight);
          float _ndE = max(dot(N, uSunDir), 0.0);
          vec3 _ve = normalize(cameraPosition - vWPos);
          float _frE = smoothstep(0.42, 0.68, 1.0 - max(dot(N, _ve), 0.0));
          float _topE = smoothstep(2.2, 7.2, vLocalY);
          vec3 _sunGlow = mix(vec3(0.32, 0.44, 0.14), vec3(0.68, 0.36, 0.12), _wTE) * _frE * _ndE * _topE * (1.0 - uNight) * 0.55;
          vec3 _moonGlow = vec3(0.18, 0.32, 0.58) * _frE * _topE * uNight * 0.65;
          float _lmpE = texture2D(uLampTex, mapUV(vWPos)).r * exp(-max(vWPos.y - 1.5, 0.0) / 8.0);
          vec3 _lmpGlow = alb * vec3(1.12, 0.76, 0.42) * _lmpE * uNight * 0.95;
          emissive += (_sunGlow + _moonGlow + _lmpGlow) * _isLeafE;
        }
      `});M={treeGeos:J,treeLod1:Me,celTreeMat:ke};const We={broadA:[],broadB:[],broadC:[],umbrella:[],umbrellaB:[],tall:[],palm:[],bloom:[],lilac:[],banana:[]};for(const n of a){const f=n[2],A=d(n[0]*.73,n[1]*.91),_=f===1||f===6||f===10?A<.5?"umbrella":"umbrellaB":f===2?"tall":f===3?"palm":f===4?"bloom":f===5?"lilac":f===8?"broadC":f===9?"banana":A<.36?"broadA":A<.68?"broadB":"broadC";We[_].push(n)}const Be=new Ct,Ne=new at;for(const[n,f]of Object.entries(We)){if(!f.length){J[n]?.dispose(),Me[n]?.dispose();continue}W.push(()=>{if(Ae!==L)return;const A=new Float32Array(f.length*16),_=new Float32Array(f.length*3);for(let P=0;P<f.length;P++){const[p,T,,V,te]=f[P],$=(V===0?1.05:.95)*(.74+.52*d(p,T))*(te||1);Be.set((d(p+1,T)-.5)*.12,d(p,T+1)*6.28,(d(p+2,T)-.5)*.12),C.setFromEuler(Be),R.compose(ie.set(p,.06,T),C,de.set($*(.9+.22*d(p*3,T)),$*(.86+.3*d(T,p)),$*(.9+.22*d(p,T*3)))),A.set(R.elements,P*16);const Q=d(p*1.3,T*1.7),ue=Q<.28?[.84,.9,.98]:Q<.65?[.96,1,.98]:Q<.85?[1.06,1.02,.92]:[1.1,1.12,1.16];_[P*3]=ue[0],_[P*3+1]=ue[1],_[P*3+2]=ue[2]}const v=new Re(J[n],ke,f.length),x=new Re(Me[n],ke,f.length);v.castShadow=!0,v.receiveShadow=!0,v.frustumCulled=!1,v.count=0,v.layers.set(0),v.userData.isTreeLOD=!0,x.castShadow=!1,x.receiveShadow=!0,x.frustumCulled=!1,x.count=0,x.layers.set(0),x.userData.isTreeLOD=!0,v.setColorAt(0,Ne.setRGB(1,1,1)),x.setColorAt(0,Ne.setRGB(1,1,1)),i.add(v,x),se.push({arr:f,mats:A,cols:_,im0:v,im1:x}),ye=""})}W.push(()=>{Ae===L&&(se.length||ke.dispose(),M=null)});const Ue=Ft(),Ie=Ge({U:o,shadowSize:z.shadow,instanced:!0,vertexColors:!0,hasUV:!1,vertexCommon:"attribute float aLight; attribute float aBrake; attribute float aPaint; varying float vLight; varying float vBrake;",vertexMain:`
        vLight = aLight; vBrake = aBrake;
        vCol = color;
        #ifdef USE_INSTANCING_COLOR
        vec3 popC = mix(vec3(dot(instanceColor.xyz, vec3(0.3, 0.55, 0.15))), instanceColor.xyz, 0.68) * 0.90 + vec3(0.14, 0.11, 0.10);
        vCol *= mix(vec3(1.0), clamp(popC, vec3(0.18), vec3(0.92)), aPaint);
        #endif
      `,fragCommon:"varying float vLight; varying float vBrake;",fragEmissiveHook:`
        if (vLight > 0.5 && vLight < 1.5) emissive += vec3(1.0, 0.88, 0.66) * (0.25 + 4.8 * uNight);
        if (vLight > 1.5 && vLight < 2.5) emissive += vec3(0.96, 0.22, 0.18) * (0.20 + 2.4 * uNight + 3.6 * vBrake);
      `});for(const n of["car","taxi","boxvan","truck","moto","bus","bajaj","mikro"]){const f=Math.max(1,z.traffic[n]||1),A=Ue[n],_=new tt(new Float32Array(f),1);_.setUsage(Ke),A.setAttribute("aBrake",_);const v=new Re(A,Ie,f);v.instanceMatrix.setUsage(Ke),v.setColorAt(0,Ne.setRGB(1,1,1)),v.instanceColor&&v.instanceColor.setUsage(Ke),v.count=0,v.visible=!1,v.frustumCulled=!1,v.castShadow=!0,v.receiveShadow=!0,v.layers.set(0),i.add(v),xe[n]=v}const ve=N.tier>=2?140:60,l=q(new rt(.45,1),[.98,.97,.92]),D=Ge({U:o,shadowSize:z.shadow,instanced:!0,vertexColors:!0,hasUV:!1});ae=new Re(l,D,ve),ae.instanceMatrix.setUsage(Ke),ae.count=0,ae.frustumCulled=!1,ae.layers.set(0),i.add(ae);for(let n=0;n<ve;n++)oe.push({x:0,y:-99,z:0,vx:0,vy:0,vz:0,age:9,life:.7});const I=Ge({U:o,shadowSize:z.shadow,instanced:!0,vertexColors:!0,hasUV:!1,clippingPlanes:w,vertexCommon:"attribute float aLight; varying float vLight;",vertexMain:"vLight = aLight;",fragCommon:"varying float vLight;",fragEmissiveHook:`
        if (vLight > 0.5 && vLight < 1.5) emissive += vec3(1.0, 0.88, 0.68) * (0.35 + 6.0 * uNight);
        if (vLight > 1.5 && vLight < 2.5) emissive += vec3(0.96, 0.22, 0.18) * (0.35 + 2.8 * uNight);
        if (vLight > 3.5) emissive += vec3(1.0, 0.86, 0.58) * uNight * 1.25;
      `}),H=Math.max(1,s.length),ee=(n,f)=>{const A=new Re(n,I,f);return A.instanceMatrix.setUsage(Ke),A.count=0,A.frustumCulled=!1,A.castShadow=!0,A.receiveShadow=!0,A.layers.set(0),i.add(A),A};ne=ee(it(!0,!1,!1),H),we=ee(it(!0,!0,!1),H),De=ee(it(!1,!1,!1),H*4),re=ee(it(!1,!1,!0),H*2);const Y=new Nt({color:10286335});le=new Re(Ot(),Y,H*2),le.instanceMatrix.setUsage(Ke),le.count=0,le.frustumCulled=!1,le.layers.set(1),i.add(le),W.push(()=>{if(Ae!==L)return;const n=ot(445566),f=[],A=[];for(let _=0;_<B.length;_++){const v=B[_];if(!v.r||v.r.lm||v.r.mon)continue;const x=v.r.h||6;if(x>=4&&x<=16&&v.A>28&&v.A<260){const P=n();P<.22?f.push([v.c[0]+(n()-.5)*2.5,x+.1,v.c[1]+(n()-.5)*2.5,.75+n()*.45,n()*6.28]):P<.36&&A.push([v.c[0]+(n()-.5)*2.5,x+.1,v.c[1]+(n()-.5)*2.5,.8+n()*.45,n()*6.28])}}if(f.length||A.length){const _=Ge({U:o,shadowSize:z.shadow,instanced:!0,vertexColors:!0,hasUV:!1});if(f.length){const v=lt([q(new Ze(.85,.92,1.55,10).translate(0,.78,0),[.8,.49,.34]),q(new Ve(.86,10,6,0,Math.PI*2,0,Math.PI*.5).translate(0,1.54,0),[.8,.49,.34]),q(new Ze(.32,.32,.22,8).translate(0,2.38,0),[.18,.2,.3])]),x=new Re(v,_,f.length);f.forEach(([P,p,T,V,te],$)=>{C.setFromAxisAngle(ce,te),R.compose(ie.set(P,p,T),C,de.setScalar(V)),x.setMatrixAt($,R)}),x.instanceMatrix.needsUpdate=!0,x.computeBoundingSphere(),x.castShadow=!0,x.layers.set(0),i.add(x)}if(A.length){const v=lt([q(new Ce(.95,2.2,.95).rotateZ(.09).translate(0,1,0),[.74,.42,.36]),q(new Ce(1.25,.28,1.25).rotateZ(.09).translate(-.1,2.12,0),[.9,.85,.77])]),x=new Re(v,_,A.length);A.forEach(([P,p,T,V,te],$)=>{C.setFromAxisAngle(ce,te),R.compose(ie.set(P,p,T),C,de.setScalar(V)),x.setMatrixAt($,R)}),x.instanceMatrix.needsUpdate=!0,x.computeBoundingSphere(),x.castShadow=!0,x.layers.set(0),i.add(x)}}});const Z=Ge({U:o,shadowSize:z.shadow,instanced:!1,vertexColors:!0,hasUV:!1}),G=12;for(let n=0;n<G;n++){const f=n/G*Math.PI*2+n%2*.14,A=2150+n%3*240,_=new Xe(Ut(900+n*37),Z);_.position.set(Math.cos(f)*A,190+n%3*55,Math.sin(f)*A),_.scale.setScalar(2.6+n%4*.55),_.userData={ang:f,dist:A,baseY:_.position.y,baseS:_.scale.x,ph:n*1.17},_.layers.set(0),i.add(_),he.push(_)}{const n=window.__pklBulbs||[],f=N.tier>=2?320:140,A=Math.max(1,Math.floor(n.length/f)),_=[];for(let x=0;x<n.length&&_.length<f*3*4;x+=A){const P=n[x];for(let p=0;p<3;p++)_.push(P[0]+(p-1)*.35,P[1]+.5,P[2]+(p===1?.3:-.25),(x*.173+p*.333)%1)}const v=Math.floor(_.length/4);if(v>0){const x=new rt(.62,1),P=new et;P.copy(x),x.dispose(),P.setAttribute("aSrc",new tt(new Float32Array(_),4)),P.instanceCount=v;const p=u(new ht({color:16710902,roughness:1,metalness:0}),"celSteam3DB",T=>{T.vertexShader=T.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 aSrc;`),T.vertexShader=T.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
            float ph = fract(uCelT * 0.24 + aSrc.w);
            float pop = smoothstep(0.0, 0.18, ph) * (1.0 - smoothstep(0.65, 1.0, ph));
            float sz = mix(0.45, 1.45, ph) * pop * smoothstep(0.65, 1.35, uZoom);
            vec2 w = windAt(aSrc.xz, uCelT);
            vec3 ctr = vec3(aSrc.x + w.x * ph * 2.4 + sin(ph * 6.28 + aSrc.w * 10.0) * 0.55, aSrc.y + ph * 6.8, aSrc.z + w.y * ph * 2.4);
            transformed = ctr + transformed * sz;`),T.fragmentShader=T.fragmentShader.replace("#include <opaque_fragment>",`{
            float _fInk = (1.0 - smoothstep(0.18, 0.42, abs(dot(normalize(vNormal), normalize(vViewPosition)))));
            outgoingLight = mix(outgoingLight, vec3(0.11, 0.12, 0.22), _fInk * 0.72);
          }
          #include <opaque_fragment>`)});ge=new Xe(P,p),ge.frustumCulled=!1,ge.layers.set(1),i.add(ge)}}{const n=f=>{f.vertexShader=f.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 aJ; uniform vec3 uC; uniform float uRing;`),f.vertexShader=f.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
          float outer = step(aJ.x, 0.7), ring = mix(uRing * 0.38, uRing, outer), n = mix(8.0, 20.0, outer);
          float jet = floor(aJ.x * 1000.0), an = (mod(jet, n) / n) * 6.2831;
          float k = clamp(uRing / 18.0, 0.28, 1.0), T = 2.2 * sqrt(k), t = fract(uCelT / T + aJ.y) * T;
          vec2 dir = vec2(cos(an), sin(an));
          float up = mix(15.5, 10.8, outer) * k, out_ = mix(1.2, -2.0, outer) * k;
          vec3 p = uC + vec3(dir.x * ring + dir.x * out_ * t, up * t - 4.9 * t * t, dir.y * ring + dir.y * out_ * t);
          float sz = (0.35 + 0.55 * sin((t / T) * 3.14159)) * step(0.0, p.y - uC.y);
          transformed = p + transformed * sz;`),f.fragmentShader=f.fragmentShader.replace("#include <opaque_fragment>",`{
          float _fInk = (1.0 - smoothstep(0.20, 0.45, abs(dot(normalize(vNormal), normalize(vViewPosition)))));
          outgoingLight = mix(outgoingLight, vec3(0.08, 0.22, 0.42), _fInk * 0.65);
        }
        #include <opaque_fragment>`)};for(const[f,A,_,v,x]of g){const P=Math.min(280,Math.max(40,Math.round(v*.45))),p=new rt(Math.max(.22,_*.018),1),T=new et;T.copy(p),p.dispose();const V=new Float32Array(P*2),te=ot(Math.round(f*17+A*31));for(let ue=0;ue<P;ue++)V[ue*2]=te(),V[ue*2+1]=te();T.setAttribute("aJ",new tt(V,2)),T.instanceCount=P;const $=new ht({color:14678271,roughness:.3,metalness:0});$.userData.uni={uC:{value:new fe(f,x,A)},uRing:{value:_}},u($,"celFount3DB",n);const Q=new Xe(T,$);Q.frustumCulled=!1,Q.layers.set(1),i.add(Q)}}W.push(()=>{if(Ae!==L)return;const n=ot(889911),f=(_,v,x)=>{let P=!1;for(let p=0,T=x.length-1;p<x.length;T=p++){const V=x[p][0],te=x[p][1],$=x[T][0],Q=x[T][1];te>v!=Q>v&&_<($-V)*(v-te)/(Q-te+1e-9)+V&&(P=!P)}return P},A=[];for(const _ of S){const v=_[0];if(!v||v.length<3)continue;let x=1e9,P=-1e9,p=1e9,T=-1e9;for(const[$,Q]of v)x=Math.min(x,$),P=Math.max(P,$),p=Math.min(p,Q),T=Math.max(T,Q);const V=(P-x)*(T-p);if(V<400)continue;const te=Math.min(180,Math.floor(V/550));for(let $=0;$<te*2&&A.length<1800;$++){const Q=x+n()*(P-x),ue=p+n()*(T-p);f(Q,ue,v)&&A.push([Q,ue,n()])}}if(A.length){const _=lt([q(new nt(.45,.72,5).translate(0,.36,0),[.3,.48,.48]),q(new Ve(.24,6,5).translate(.18,.62,.12),[.92,.8,.64]),q(new Ve(.2,6,5).translate(-.2,.56,-.1),[.86,.64,.6])]),v=Ge({U:o,shadowSize:z.shadow,instanced:!0,vertexColors:!0,hasUV:!1,vertexMain:`
            float _fh = max(0.0, transformed.y - 0.10);
            if (_fh > 0.0) {
              vec2 _fp = vec2(instanceMatrix[3][0], instanceMatrix[3][2]);
              vec2 _fw = normalize(uWind.xy + vec2(1e-4, 0.0));
              float _fAmt = clamp(uWind.z, 0.14, 2.2) / (1.0 + 0.25 * uWind.z);
              float _fs = (0.55 + 0.45 * sin(uWindPh.y + (hash12(floor(_fp)) - 0.5) * 0.9)) * 0.075 * _fAmt * _fh;
              mat3 _fim3 = mat3(instanceMatrix);
              float _fisc2 = 1.0 / max(dot(_fim3[0], _fim3[0]), 1e-4);
              transformed += transpose(_fim3) * vec3(_fw.x * _fs, 0.0, _fw.y * _fs) * _fisc2;
            }
          `});pe=new Re(_,v,A.length),A.forEach(([x,P,p],T)=>{C.setFromAxisAngle(ce,p*6.28),R.compose(ie.set(x,.12,P),C,de.setScalar(.85+p*.75)),pe.setMatrixAt(T,R)}),pe.instanceMatrix.needsUpdate=!0,pe.computeBoundingSphere(),pe.layers.set(0),i.add(pe)}}),be(5)}let _e=0,ye="";function Se({active:Ae,dt:J,t:Me,z:ke,camX:We=0,camZ:Be=0,camYaw:Ne=0}){if(Ae&&!E&&Pe(),i.visible=Ae,!Ae||!E)return!1;const Ue=W?be(6):!1,Ie=`${Math.round(We/18)},${Math.round(Be/18)},${Math.round(ke*16)},${Math.round(Ne*16)}`;if(Ie!==ye){ye=Ie;const ve=Math.max(190,Math.min(540,900/Math.max(ke,.35)*.72)),l=ve*ve;for(const D of se){let I=0,H=0;const{arr:ee,mats:Y,cols:Z,im0:G,im1:n}=D,f=G.instanceMatrix.array,A=G.instanceColor.array,_=n.instanceMatrix.array,v=n.instanceColor.array;for(let p=0;p<ee.length;p++){const T=ee[p][0],V=ee[p][1];if(!U(T,V,38))continue;const te=T-We,$=V-Be,Q=p*16,ue=p*3;te*te+$*$<l?(f.set(Y.subarray(Q,Q+16),I*16),A[I*3]=Z[ue],A[I*3+1]=Z[ue+1],A[I*3+2]=Z[ue+2],I++):(_.set(Y.subarray(Q,Q+16),H*16),v[H*3]=Z[ue],v[H*3+1]=Z[ue+1],v[H*3+2]=Z[ue+2],H++)}const x=G.count,P=n.count;G.count=I,(I>0||x>0)&&(G.instanceMatrix.needsUpdate=!0,G.instanceColor&&(G.instanceColor.needsUpdate=!0)),n.count=H,(H>0||P>0)&&(n.instanceMatrix.needsUpdate=!0,n.instanceColor&&(n.instanceColor.needsUpdate=!0))}}O.car=O.taxi=O.boxvan=O.truck=O.moto=O.bus=O.bajaj=O.mikro=0;for(let ve=0;ve<h.length;ve++){const l=h[ve];if(!l.hasRp)continue;const D=l.rpx,I=l.rpz;if(!U(D,I,20))continue;const H=xe[l.type]?l.type:l.type==="container"?"truck":l.type==="coach"?"bus":"car",ee=xe[H];if(!ee||O[H]>=ee.instanceMatrix.count)continue;const Y=O[H]++,Z=(l.sc??1)*(1-Math.min(1,l.dying||0)),G=st.clamp((l.acc||0)*.055-(l.brake||0)*.14,-.16,.22),n=Z*(1+G),f=Z*(1-G*.55),A=Z*(1-G*.35),_=Math.max(0,Math.min(l.e.pl.L,l.s)),v=l.e.yat(_),x=l.e.rd&&l.e.rd.yfn?st.clamp(Math.atan2(l.e.yat(Math.min(l.e.pl.L,_+1.5))-l.e.yat(Math.max(0,_-1.5)),3),-.22,.22):0;X.setFromAxisAngle(ce,l.ry||0),j.setFromAxisAngle(ze,(l.pit||0)*2.4+x),K.setFromAxisAngle(me,(l.rol||0)*1.8),C.copy(X).multiply(j).multiply(K),R.compose(ie.set(D,v,I),C,de.set(n,f,A)),ee.setMatrixAt(Y,R);const P=l.type==="moto"&&(l.locR||0)>.16&&l.rainCol?l.rainCol:l.col;if(ee.setColorAt(Y,P),ee.geometry.attributes.aBrake.array[Y]=l.brake||0,(l.acc>.35||l.v>6.5)&&Math.random()<J*2.4){const p=oe[_e++%oe.length],T=Math.cos(-(l.ry||0)),V=Math.sin(-(l.ry||0)),te=l.type==="bus"?4.2:l.type==="truck"?3.4:l.type==="boxvan"?2.4:l.type==="moto"?1.1:2;p.x=D-T*te,p.y=v+.42,p.z=I-V*te,p.vx=-T*1.6+(Math.random()-.5)*.8,p.vy=1.4+Math.random()*1.2,p.vz=-V*1.6+(Math.random()-.5)*.8,p.age=0,p.life=.55+Math.random()*.35}}for(const ve in xe){const l=xe[ve],D=l.count,I=O[ve]||0;l.count=I,l.visible=I>0,(I>0||D>0)&&(l.instanceMatrix.needsUpdate=!0,l.instanceColor&&(l.instanceColor.needsUpdate=!0),l.geometry.attributes.aBrake.needsUpdate=!0)}if(ae){let ve=0;for(const D of oe){if(D.age>=D.life)continue;D.age+=J,D.x+=D.vx*J,D.y+=D.vy*J,D.z+=D.vz*J;const I=D.age/D.life,H=Math.sin(I*Math.PI)*(.65+I*.85);H<=.05||(C.identity(),R.compose(ie.set(D.x,D.y,D.z),C,de.setScalar(H)),ae.setMatrixAt(ve++,R))}const l=ae.count;ae.count=ve,ae.visible=ve>0,(ve>0||l>0)&&(ae.instanceMatrix.needsUpdate=!0)}{const{NCAR:ve,PITCH:l}=s;let D=0,I=0,H=0,ee=0,Y=0;const Z=Math.floor(Me*12);for(const n of s){if(n.idle>0)continue;const{c:f,dir:A}=n,_=f.pl,v=_.L,x=n.nCars||ve,P=n.carPitch||l;for(let p=0;p<x;p++){const T=n.h-A*(p*P+P/2),V=F(_,T+A*7),te=F(_,T-A*7),$=(V[0]+te[0])/2,Q=(V[1]+te[1])/2;if(n.isMRT&&(Q<5518||T<-4||T>v+18))continue;const ue=Math.atan2(-(V[1]-te[1]),V[0]-te[0])+(p===x-1?Math.PI:0),Je=f.yAt(Math.max(0,Math.min(v,T)))+.4;C.setFromAxisAngle(ce,ue),R.compose(ie.set($,Je,Q),C,de.set(1,1,1)),p===0&&D<ne.instanceMatrix.count?ne.setMatrixAt(D++,R):p===x-1&&I<we.instanceMatrix.count?we.setMatrixAt(I++,R):!n.isLRT&&!n.isKAI&&(n.isMRT||n.isARS?p===1||p===4:p===2||p===5)?(ee<re.instanceMatrix.count&&re.setMatrixAt(ee++,R),n.v>2&&Y<le.instanceMatrix.count&&(Z+n.id*7+p*3)%11<3&&(C.setFromAxisAngle(ce,(Z*1.7+p)%6.28),R.compose(ie.set($,Je+5.3,Q),C,de.setScalar(1.15)),le.setMatrixAt(Y++,R))):H<De.instanceMatrix.count&&De.setMatrixAt(H++,R)}}const G=(n,f)=>{const A=n.count;n.count=f,n.visible=f>0,(f>0||A>0)&&(n.instanceMatrix.needsUpdate=!0)};G(ne,D),G(we,I),G(De,H),G(re,ee),G(le,Y)}return he.forEach(ve=>{const l=ve.userData,D=l.ang+Me*.0028;ve.position.set(Math.cos(D)*l.dist,l.baseY+Math.sin(Me*.35+l.ph)*8,Math.sin(D)*l.dist),ve.scale.setScalar(l.baseS*(.96+.06*Math.sin(Me*.4+l.ph))),ve.visible=!0}),pe&&(pe.visible=ke>1.35),Ue}function Te(){if(++L,W=null,M){for(const J of Object.values(M.treeGeos))J?.dispose();for(const J of Object.values(M.treeLod1))J?.dispose();M.celTreeMat?.dispose(),M=null}const Ae=new Set;i.traverse(J=>{J.isInstancedMesh&&typeof J.dispose=="function"&&J.dispose(),J.geometry&&J.geometry.dispose(),J.material&&(Array.isArray(J.material)?J.material.forEach(Me=>Ae.add(Me)):Ae.add(J.material))});for(const J of Ae)J.dispose();i.clear(),se.length=0,xe={},ae=null,oe.length=0,ne=we=De=re=le=null,he.length=0,ge=null,pe=null,ye="",E=!1}return{root:i,ensureBuilt:Pe,update:Se,dispose:Te,get built(){return E}}}function Zt(e){return()=>{e|=0,e=e+1831565813|0;let o=Math.imul(e^e>>>15,1|e);return o=o+Math.imul(o^o>>>7,61|o)^o,((o^o>>>14)>>>0)/4294967296}}function Xt(e){let o=0;for(let t=0;t<e.length;t++){const u=e[t],a=e[(t+1)%e.length];o+=u[0]*a[1]-a[0]*u[1]}return o*.5}function gt(e){const o=[];for(let t=0;t<e.length;t++){const u=e[t],a=e[(t+1)%e.length];Math.hypot(a[0]-u[0],a[1]-u[1])>=.15&&o.push(u)}return o.length<3?null:(Xt(o)<0&&o.reverse(),o)}function wt(e,o){const t=e.length,u=new Array(t);for(let a=0;a<t;a++){const c=e[(a-1+t)%t],s=e[a],h=e[(a+1)%t],y=s[0]-c[0],g=s[1]-c[1],B=Math.hypot(y,g)||1,S=h[0]-s[0],N=h[1]-s[1],z=Math.hypot(S,N)||1,U=g/B,F=-y/B,w=N/z,k=-S/z;let r=U+w,b=F+k;const m=Math.hypot(r,b);m<1e-4?(r=U,b=F):(r/=m,b/=m);const d=r*U+b*F,i=Math.min(o*1.55,o/Math.max(.45,d));u[a]=[s[0]+r*i,s[1]+b*i]}return u}function bt(e){const o=e.map(([u,a])=>new vt(u,a));return Pt.triangulateShape(o,[])}function jt({U:e,MODB:o,EXTRA_BLDG:t=[],LAMPS:u,CFG:a,GPU:c,inView:s,maxAniso:h=4}){const y=new Mt;y.name="WORLD_B_ARCH",y.visible=!1;let g=!1,B=[],S=null,N=null,z=null,U=null,F=null,w=null,k=null,r=0,b=null;function m(){return Ge({U:e,shadowSize:a.shadow,instanced:!1,vertexColors:!0,side:yt,isBuilding:!0,vertexCommon:`
        attribute vec4 aBuild;
        varying vec4 vBuild;
      `,vertexMain:`
        vBuild = aBuild;
      `,fragCommon:`
        varying vec4 vBuild;
      `,fragColorHook:`
        float seed = vBuild.x;
        float isRoof = vBuild.y;
        float glass = vBuild.z;
        float topH = max(vBuild.w, 3.0);
        float wSun = smoothstep(0.02, 0.55, 1.0 - max(uSunDir.y, 0.0));
        float hRel = clamp(vUv.y / topH, 0.0, 1.0);

        /* Uniform-control-flow derivatives hoisted before all per-pixel branches & before fract()
           (eliminates GLSL UB on Apple Metal/Mali/Adreno and 2x2 quad discontinuity gaps on window slashes!) */
        vec2 fwWPosXZ = fwidth(vWPos.xz);
        vec2 fwUv = fwidth(vUv);
        float flH = topH > 18.0 ? 3.6 : 3.0;
        float cellW = glass > 0.5 ? 2.8 : (topH > 18.0 ? 3.2 : 3.4);
        vec2 fwG = max(fwUv / vec2(cellW, flH), vec2(1e-4));
        float dgCoord = vUv.x * 0.025 + vUv.y * 0.021;
        float fwD = max(fwidth(dgCoord), 0.015);

        if (isRoof > 0.5) {
          /* ATAP SLATE-BLUE / TERAKOTA + GARIS GENTENG & PANEL PENA */
          if (isRoof > 1.5) {
            float rowP = fract(dot(vWPos.xz, vec2(0.707, 0.707)) * 0.52 + seed);
            float rowInk = 1.0 - smoothstep(0.06, 0.14, abs(rowP - 0.5));
            float lodR = 1.0 - smoothstep(0.20, 0.58, fwWPosXZ.x + fwWPosXZ.y);
            alb = mix(alb, srgb(vec3(0.11, 0.09, 0.18)), rowInk * lodR * 0.44);
          } else {
            vec2 rp = abs(fract(vWPos.xz * 0.16 + seed) - 0.5);
            float rL = (1.0 - smoothstep(0.45, 0.49, max(rp.x, rp.y))) * (1.0 - smoothstep(0.16, 0.48, fwWPosXZ.x));
            alb = mix(alb, srgb(vec3(0.16, 0.14, 0.24)), rL * 0.34);
          }
        } else {
          /* DINDING + BASE PLINTH KAKI GEDUNG (0..1.3m) + BAYANGAN OVERHANG TERITIS + JENDELA ANIME SKALA MAKRO! */
          alb *= mix(vec3(0.74, 0.76, 0.88), vec3(1.02, 0.99, 0.95), hRel);
          float plinth = 1.0 - smoothstep(0.95, 1.35, vUv.y);
          alb = mix(alb, srgb(vec3(0.22, 0.24, 0.33)), plinth * 0.65);
          float eaveSh = smoothstep(topH - 1.45, topH - 1.15, vUv.y) * (1.0 - smoothstep(0.25, 0.70, fwUv.y));
          alb *= mix(1.0, 0.48, eaveSh);
          vec2 g = vec2(vUv.x / cellW, vUv.y / flH);
          vec2 cid = floor(g);
          vec2 f = fract(g);
          vec2 fw = fwG;
          float band = step(topH > 14.0 ? 3.8 : 1.1, vUv.y) * step(vUv.y, topH - 0.85);
          vec2 hw = glass > 0.5 ? vec2(0.42, 0.38) : vec2(0.30, 0.26);
          vec2 m2 = 1.0 - smoothstep(hw - fw, hw + fw, abs(f - 0.5));
          float lodX = smoothstep(0.18, 0.55, fw.x), lodY = smoothstep(0.24, 0.62, fw.y);
          float winM = mix(m2.x, hw.x * 2.0, lodX) * mix(m2.y, hw.y * 2.0, lodY) * band;
          float frameM = (1.0 - smoothstep(0.0, 0.09, min(abs(abs(f.x - 0.5) - hw.x), abs(abs(f.y - 0.5) - hw.y)))) * band * (1.0 - max(lodX, lodY));

          /* Garis lantai / balkon horizontal Ligne Claire */
          float flLine = (1.0 - smoothstep(0.03, 0.09, f.y)) * (1.0 - lodY) * band;
          alb = mix(alb, srgb(vec3(0.15, 0.12, 0.22)), flLine * 0.42);

          if (winM > 0.35) {
            /* KACA ANIME CERAH + DIAGONAL PEACH-SKY REFLECTION SLASH LEBAR! */
            float dg = fract(dgCoord + seed * 0.37 - uCelT * 0.002);
            float slash = clamp((smoothstep(0.16 - fwD, 0.16 + fwD, dg) * (1.0 - smoothstep(0.42 - fwD, 0.42 + fwD, dg)) + 0.7 * smoothstep(0.50 - fwD, 0.50 + fwD, dg) * (1.0 - smoothstep(0.57 - fwD, 0.57 + fwD, dg))) * (1.0 - smoothstep(0.18, 0.45, fwD)), 0.0, 1.0);
            vec3 gDay = mix(
              mix(srgb(vec3(0.42, 0.60, 0.72)), srgb(vec3(0.68, 0.80, 0.88)), hRel),
              mix(srgb(vec3(0.92, 0.88, 0.82)), srgb(vec3(0.96, 0.78, 0.63)), wSun),
              slash * (glass > 0.5 ? 0.70 : 0.58)
            );
            vec3 gNight = srgb(vec3(0.09, 0.14, 0.27));
            alb = mix(alb, mix(gDay, gNight, uNight), clamp(winM, 0.0, 1.0));
            alb = mix(alb, srgb(vec3(0.13, 0.11, 0.21)), frameM * 0.80);

            /* Jendela menyala hangat merata se-kota dari senja sampai malam! */
            float wRnd = hash12(cid * 3.17 + seed * 11.3);
            float dusk = clamp(uNight + wSun * 0.48, 0.0, 1.0);
            float winLodFade = 1.0 - max(lodX, lodY); float wOn = mix(0.24 * dusk, step(mix(0.62, 0.28, uNight), wRnd) * dusk * (1.0 - frameM), winLodFade);
            vec3 wC = wRnd > 0.84 ? vec3(1.14, 0.56, 0.36) : wRnd > 0.50 ? vec3(1.32, 0.94, 0.54) : vec3(0.84, 0.92, 1.0);
            emissive += wC * wOn * mix(0.76, 1.95, uNight) * winM;
          }
          /* Pita LED mahkota menara & pendaran lobi/ruko malam hari se-Jakarta (World B!) */
          if (uNight > 0.02) {
            float _dhB = hash11(seed * 23.7 + 1.9);
            vec3 _decB = _dhB < 0.45 ? vec3(1.08, 0.84, 0.48) : _dhB < 0.75 ? vec3(0.96, 0.94, 0.88) : vec3(0.48, 0.84, 1.0);
            if (topH > 18.0 && _dhB < 0.85) {
              float _crB = 1.0 - smoothstep(0.2, 0.78, abs((topH - vUv.y) - 0.58));
              emissive += _decB * _crB * uNight * (topH > 45.0 ? 1.55 : 0.95);
            }
            if (vUv.y > 0.2 && vUv.y < 4.0 && (topH > 12.0 || glass > 0.5)) {
              float _lbB = 1.0 - smoothstep(0.0, 0.36, abs(vUv.y - 3.35));
              emissive += vec3(1.05, 0.80, 0.46) * _lbB * uNight * 0.72;
            }
          }
        }
      `})}function d(W=0,M=0){if(g)return;g=!0;const O=++r,se=m(),xe=Lt({U:e}),ae=new at,oe=360,ne=new Map,we=t.length?o.concat(t):o;for(let re=0;re<we.length;re++){const le=we[re];if(le.isPart||!le.c)continue;const[he,ge]=le.c,pe=Math.floor(he/oe)+","+Math.floor(ge/oe);let R=ne.get(pe);R||(R={cx:(Math.floor(he/oe)+.5)*oe,cz:(Math.floor(ge/oe)+.5)*oe,indices:[]},ne.set(pe,R)),R.indices.push(re)}const De=Array.from(ne.values());if(De.sort((re,le)=>{const he=s(re.cx,re.cz,280)?0:1,ge=s(le.cx,le.cz,280)?0:1;if(he!==ge)return ge-he;const pe=(re.cx-W)**2+(re.cz-M)**2;return(le.cx-W)**2+(le.cz-M)**2-pe}),b={gen:O,ALL_WB:we,bMat:se,inkMat:xe,cCol:ae,pendingCells:De,signPlacements:[],awningPlacements:[],rnd:Zt(918273),usedInk:!1,extrasDone:!1},u&&u.length){const re=c.tier>=2?780:340,le=Math.max(1,Math.floor(u.length/re)),he=[];for(let j=0;j<u.length&&he.length<re;j+=le)he.push(u[j]);const ge=new nt(4.6,8.2,10,1,!0);ge.translate(0,4.1,0),F=new He({transparent:!0,depthWrite:!1,side:ct,blending:dt,uniforms:{uNight:e.uNight,uSunDir:e.uSunDir},vertexShader:`
          varying vec2 vUv; varying vec3 vN; varying vec3 vV;
          void main(){
            vUv = uv;
            vec4 wp = modelMatrix * instanceMatrix * vec4(position, 1.0);
            vN = normalize(mat3(modelMatrix * instanceMatrix) * normal);
            vV = normalize(cameraPosition - wp.xyz);
            gl_Position = projectionMatrix * viewMatrix * wp;
          }
        `,fragmentShader:`
          uniform float uNight; uniform vec3 uSunDir;
          varying vec2 vUv; varying vec3 vN; varying vec3 vV;
          void main(){
            float warmF = smoothstep(0.05, 0.58, 1.0 - max(uSunDir.y, 0.0));
            float on = clamp(uNight * 0.92 + warmF * 0.42, 0.0, 1.0);
            float vert = smoothstep(0.0, 0.88, vUv.y) * (1.0 - smoothstep(0.92, 1.0, vUv.y));
            float edgeSoft = pow(max(abs(dot(normalize(vN), normalize(vV))), 1e-4), 1.25);
            float a = vert * edgeSoft * on * 0.24;
            if (a < 0.005) discard;
            vec3 c = mix(vec3(1.0, 0.78, 0.52), vec3(1.12, 0.86, 0.56), vUv.y);
            gl_FragColor = vec4(c * a, a);
          }
        `}),z=new Re(ge,F,he.length);const pe=new Ye,R=new Fe,C=new fe,X=new fe(1,1,1);he.forEach(([j,K],ie)=>{pe.compose(C.set(j,.2,K),R,X),z.setMatrixAt(ie,pe)}),z.instanceMatrix.needsUpdate=!0,z.layers.set(1),z.frustumCulled=!1,y.add(z)}{const re=new Tt(42,240);re.translate(0,120,0),w=new He({transparent:!0,depthWrite:!1,side:ct,blending:dt,uniforms:{uNight:e.uNight,uWet:e.uWet,uSunDir:e.uSunDir,uTime:e.uTime},vertexShader:`
          varying vec2 vUv; varying float vId;
          void main(){
            vUv = uv; vId = float(gl_InstanceID);
            vec4 wp = modelMatrix * instanceMatrix * vec4(position, 1.0);
            gl_Position = projectionMatrix * viewMatrix * wp;
          }
        `,fragmentShader:`
          uniform float uNight, uWet, uTime; uniform vec3 uSunDir;
          varying vec2 vUv; varying float vId;
          void main(){
            float warmF = smoothstep(0.05, 0.62, 1.0 - max(uSunDir.y, 0.0));
            float dayOn = (1.0 - uNight) * (1.0 - uWet * 0.8) * (0.28 + 0.72 * warmF);
            float hFade = smoothstep(0.0, 0.35, vUv.x) * (1.0 - smoothstep(0.65, 1.0, vUv.x));
            float vFade = smoothstep(0.0, 0.30, vUv.y) * (1.0 - smoothstep(0.70, 1.0, vUv.y));
            float breathe = 0.80 + 0.20 * sin(uTime * 0.45 + vId * 2.1);
            float a = hFade * vFade * dayOn * breathe * 0.075;
            if (a < 0.003) discard;
            vec3 c = mix(vec3(1.0, 0.90, 0.74), vec3(1.12, 0.78, 0.54), warmF);
            gl_FragColor = vec4(c * a, a);
          }
        `});const le=[[0,0],[-140,-180],[180,-240],[-360,-1450],[340,-1350],[-220,420],[260,520],[-180,960],[120,1180],[-420,780],[480,140],[-520,-480],[420,-720],[-60,1480],[280,-1100],[-310,140],[140,-640],[-480,320],[520,820],[-90,-980]];U=new Re(re,w,le.length);const he=new Ye,ge=new Fe,pe=new Ct,R=new fe,C=new fe;le.forEach(([X,j],K)=>{pe.set(.18,.78+K%3*.14,-.36),ge.setFromEuler(pe),C.set(.85+K%4*.32,.9+K%3*.25,1),he.compose(R.set(X,0,j),ge,C),U.setMatrixAt(K,he)}),U.instanceMatrix.needsUpdate=!0,U.layers.set(1),U.frustumCulled=!1,y.add(U)}i(5)}function i(W=6){const M=b;if(!M||M.gen!==r)return 0;const O=performance.now(),{ALL_WB:se,bMat:xe,inkMat:ae,cCol:oe,pendingCells:ne,signPlacements:we,awningPlacements:De,rnd:re}=M;let le=!1;const he=(R,C,X,j,K,ie,de,ce,ze,me)=>{const be=X[0]-C[0],Pe=X[1]-C[1],_e=X[2]-C[2],ye=j[0]-C[0],Se=j[1]-C[1],Te=j[2]-C[2];if((Pe*Te-_e*Se)*K[0]+(_e*ye-be*Te)*K[1]+(be*Se-Pe*ye)*K[2]<0){const J=X;X=j,j=J;const Me=de;de=ce,ce=Me}oe.setRGB(ze[0],ze[1],ze[2],ut),R.pos.push(C[0],C[1],C[2],X[0],X[1],X[2],j[0],j[1],j[2]),R.norm.push(K[0],K[1],K[2],K[0],K[1],K[2],K[0],K[1],K[2]),R.uv.push(ie[0],ie[1],de[0],de[1],ce[0],ce[1]),R.col.push(oe.r,oe.g,oe.b,oe.r,oe.g,oe.b,oe.r,oe.g,oe.b),R.bld.push(me[0],me[1],me[2],me[3],me[0],me[1],me[2],me[3],me[0],me[1],me[2],me[3])},ge=(R,C,X,j,K,ie,de,ce,ze,me,be,Pe)=>{he(R,C,X,j,ie,de,ce,ze,be,Pe),he(R,C,j,K,ie,de,ze,me,be,Pe)},pe=(R,C,X)=>{R.ink.push(C[0],C[1],C[2],X[0],X[1],X[2])};for(;ne.length&&performance.now()-O<W;){if(M.gen!==r)return;const R=ne.pop(),C={pos:[],norm:[],uv:[],col:[],bld:[],ink:[],cx:R.cx,cz:R.cz};for(let ie=0;ie<R.indices.length;ie++){const de=R.indices[ie],ce=se[de],ze=gt(ce.ring||[]);if(!ze)continue;const me=ce.r||{},be=Math.max(3,me.h||6),Pe=Math.max(0,ce.mh||0),_e=ce.seed||de*.37,ye=Math.abs(Math.sin(_e*19.37))%1,Se=Math.abs(Math.sin(_e*31.71))%1,Te=be>22,Ae=Te&&(me.st===2||ye<.42),J=Te?ye<.38?[.64,.72,.79]:ye<.72?[.84,.77,.68]:[.52,.62,.71]:ye<.28?[.86,.68,.55]:ye<.52?[.8,.54,.45]:ye<.74?[.57,.67,.75]:[.87,.8,.71],Me=be<=18?Se<.46?[.33,.46,.57]:Se<.72?[.69,.4,.35]:Se<.88?[.26,.38,.49]:[.76,.54,.41]:Se<.55?[.56,.63,.7]:[.75,.7,.65],ke=[.22,.25,.34],We=ce.fac&&ce.fac.length>1?ce.fac.map(([l,D,I])=>[gt(l),D,I]).filter(([l,D,I])=>l&&I>D+.1):[[ze,Pe,be]];if(!We.length)continue;for(let l=0;l<We.length;l++){const[D,I,H]=We[l],ee=l===We.length-1;let Y=0;const Z=[_e,0,Ae?1:0,H];for(let G=0;G<D.length;G++){const n=D[G],f=D[(G+1)%D.length],A=f[0]-n[0],_=f[1]-n[1],v=Math.hypot(A,_);if(v<.15)continue;const x=_/v,P=-A/v,p=[n[0],I,n[1]],T=[f[0],I,f[1]],V=[n[0],H,n[1]],te=[f[0],H,f[1]];if(ge(C,p,T,te,V,[x,0,P],[Y,I],[Y+v,I],[Y+v,H],[Y,H],J,Z),pe(C,p,V),l===0&&be>=4.2&&be<=20&&v>=4.5&&v<=24&&G===0){const $=(n[0]+f[0])*.5,Q=(n[1]+f[1])*.5,ue=Math.atan2(-_,A);re()<.32&&we.length<1300&&we.push([$+x*.95,Math.min(be-1.2,3.6+re()*2.4),Q+P*.95,ue,Math.floor(re()*8),re()<.5]),re()<.38&&De.length<1500&&De.push([$+x*.72,2.95,Q+P*.72,ue,Math.min(v*.78,8.5),Se<.5?0:1])}Y+=v}if(!ee){const G=bt(D),n=[_e,1,0,H];for(const[f,A,_]of G){const v=D[f],x=D[A],P=D[_];he(C,[v[0],H,v[1]],[x[0],H,x[1]],[P[0],H,P[1]],[0,1,0],[v[0],v[1]],[x[0],x[1]],[P[0],P[1]],Me,n)}}}const[Be,,Ne]=We[We.length-1];let Ue=0,Ie=0;for(const l of Be)Ue+=l[0],Ie+=l[1];if(Ue/=Be.length,Ie/=Be.length,We.length===1&&(Ne<=16.5&&Be.length<=10&&ce.A<520||me.hasPitch&&Be.length<=10)){const l=wt(Be,.78),D=Math.min(4.2,Math.max(1.35,Math.sqrt(Math.max(ce.A,16))*.24)),I=[Ue,Ne+D,Ie],H=[_e,2,0,Ne+D],ee=.42;for(let Y=0;Y<l.length;Y++){const Z=l[Y],G=l[(Y+1)%l.length],n=G[0]-Z[0],f=G[1]-Z[1],A=Math.hypot(n,f)||1,_=f/A,v=-n/A,x=[Z[0],Ne-ee,Z[1]],P=[G[0],Ne-ee,G[1]],p=[Z[0],Ne,Z[1]],T=[G[0],Ne,G[1]];ge(C,x,P,T,p,[_,0,v],[0,0],[1,0],[1,1],[0,1],ke,[_e,1,0,Ne]);const V=T[0]-p[0],te=T[1]-p[1],$=T[2]-p[2],Q=I[0]-p[0],ue=I[1]-p[1],Je=I[2]-p[2];let $e=te*Je-$*ue,je=$*Q-V*Je,Qe=V*ue-te*Q;const pt=Math.hypot($e,je,Qe)||1;$e/=pt,je/=pt,Qe/=pt,je<0&&($e=-$e,je=-je,Qe=-Qe),he(C,p,T,I,[$e,je,Qe],[Z[0],Z[1]],[G[0],G[1]],[Ue,Ie],Me,H),pe(C,p,T),pe(C,p,I)}}else{const l=wt(Be,.48),D=Ne+.72,I=[_e,1,0,D];for(let ee=0;ee<l.length;ee++){const Y=l[ee],Z=l[(ee+1)%l.length],G=Z[0]-Y[0],n=Z[1]-Y[1],f=Math.hypot(G,n)||1,A=n/f,_=-G/f;ge(C,[Y[0],Ne,Y[1]],[Z[0],Ne,Z[1]],[Z[0],D,Z[1]],[Y[0],D,Y[1]],[A,0,_],[0,0],[1,0],[1,1],[0,1],ke,I),pe(C,[Y[0],D,Y[1]],[Z[0],D,Z[1]])}const H=bt(l);for(const[ee,Y,Z]of H){const G=l[ee],n=l[Y],f=l[Z];he(C,[G[0],D,G[1]],[n[0],D,n[1]],[f[0],D,f[1]],[0,1,0],[G[0],G[1]],[n[0],n[1]],[f[0],f[1]],Me,I)}}}if(!C.pos.length)continue;const X=new xt;X.setAttribute("position",new Ee(C.pos,3)),X.setAttribute("normal",new Ee(C.norm,3)),X.setAttribute("uv",new Ee(C.uv,2)),X.setAttribute("color",new Ee(C.col,3)),X.setAttribute("aBuild",new Ee(C.bld,4)),X.computeBoundingSphere();const j=new Xe(X,xe);j.castShadow=!0,j.receiveShadow=!0,j.layers.set(0),y.add(j);let K=null;if(C.ink.length){const ie=new xt;ie.setAttribute("position",new Ee(C.ink,3)),ie.computeBoundingSphere(),K=new Dt(ie,ae),K.layers.set(1),y.add(K),M.usedInk=!0}B.push({cx:C.cx,cz:C.cz,mesh:j,lines:K}),le=!0}if(ne.length||M.extrasDone)return le?1:0;if(M.extrasDone=!0,B.length||xe.dispose(),M.usedInk||ae.dispose(),we.length){k=kt(h);const R=new Ce(2.6,1.35,.24),C=new tt(new Float32Array(we.length*2),2);R.setAttribute("aTile",C);const X=Ge({U:e,shadowSize:a.shadow,instanced:!0,vertexColors:!1,isSign:!0,signMap:k,vertexCommon:"attribute vec2 aTile;",vertexMain:"vUv = vec2((uv.x + aTile.x) * 0.5, (uv.y + aTile.y) * 0.25);"});S=new Re(R,X,we.length);const j=new Ye,K=new Fe,ie=new fe,de=new fe,ce=new fe(0,1,0),ze=new at(1,1,1);we.forEach(([me,be,Pe,_e,ye,Se],Te)=>{K.setFromAxisAngle(ce,_e+(Se?Math.PI*.5:0)),de.set(Se?.78:1,Se?1.45:.92,1),j.compose(ie.set(me,be,Pe),K,de),S.setMatrixAt(Te,j),S.setColorAt(Te,ze),C.setXY(Te,ye%2,Math.floor(ye/2))}),S.instanceMatrix.needsUpdate=!0,S.instanceColor&&(S.instanceColor.needsUpdate=!0),C.needsUpdate=!0,S.computeBoundingSphere(),S.layers.set(0),y.add(S)}if(De.length){const R=new Ce(1,.14,1.55);R.rotateX(.32);const C=Ge({U:e,shadowSize:a.shadow,instanced:!0,vertexColors:!1,fragColorHook:`
          float stripe = step(0.45, fract(vUv.x * 8.0));
          alb = mix(alb, alb * 0.72, stripe * 0.55);
        `});N=new Re(R,C,De.length);const X=new Ye,j=new Fe,K=new fe,ie=new fe,de=new fe(0,1,0),ce=new at;De.forEach(([ze,me,be,Pe,_e,ye],Se)=>{j.setFromAxisAngle(de,Pe),X.compose(K.set(ze,me,be),j,ie.set(_e,1,1)),N.setMatrixAt(Se,X);const Te=ye===0?[.32,.47,.58]:[.72,.41,.35];N.setColorAt(Se,ce.setRGB(Te[0],Te[1],Te[2],ut))}),N.instanceMatrix.needsUpdate=!0,N.instanceColor&&(N.instanceColor.needsUpdate=!0),N.computeBoundingSphere(),N.castShadow=!0,N.layers.set(0),y.add(N)}return b=null,2}function E({active:W,z:M,camX:O=0,camZ:se=0}){if(W&&!g&&d(O,se),y.visible=W,!W||!g)return 0;const xe=b?i(6):0;for(const ae of B){const oe=s(ae.cx,ae.cz,280);ae.mesh.visible=oe,ae.lines&&(ae.lines.visible=oe)}return S&&(S.visible=M>1.25),N&&(N.visible=M>1.35),z&&(z.visible=M>.95),xe}function L(){++r,b&&(b.bMat?.dispose(),b.inkMat?.dispose(),b=null);const W=new Set;y.traverse(M=>{M.isInstancedMesh&&typeof M.dispose=="function"&&M.dispose(),M.geometry&&M.geometry.dispose(),M.material&&(Array.isArray(M.material)?M.material.forEach(O=>W.add(O)):W.add(M.material))});for(const M of W)M.dispose();k&&(k.dispose(),k=null),y.clear(),B.length=0,S=N=z=U=null,F=w=null,g=!1}return{root:y,ensureBuilt:d,update:E,dispose:L,get built(){return g}}}const Oe=new WeakMap;function Yt(e){const o=Oe.get(e);if(o&&!o.disposed)return o.promise;const t={disposed:!1,promise:null,handle:null},u=(async()=>{let a=null,c=null,s=null;const h=e.resources?.createScope?.("worldB")||null;if(e.resources&&e.U){for(const g in e.U){const B=e.U[g]?.value;B&&B.isTexture&&e.resources.markShared(B)}e.sceneDepthTex&&e.resources.markShared(e.sceneDepthTex),e.leafAtlas&&e.resources.markShared(e.leafAtlas)}const y=()=>{if(h&&(s?.root&&h.trackObject(s.root,!0),c?.root&&h.trackObject(c.root,!0)),a){const g=e.composer?.passes?.indexOf(a.celPass)??-1;g>=0&&e.composer.passes.splice(g,1),a.dispose?.()}s&&(s.dispose?.(),e.scene?.remove?.(s.root)),c&&(c.dispose?.(),e.scene?.remove?.(c.root)),h?.dispose?.(),e.DYN&&(e.DYN.scanF=-999),e.SH&&(e.SH.needStatic=!0)};try{if(a=Rt({scene:e.scene,depthTex:e.sceneDepthTex,U:e.U,GLSL_COMMON:e.GLSL_COMMON,grassU:e.grassU,GPU:e.GPU,CFG:e.CFG,HI:e.state.HI}),c=Ht({scene:e.scene,U:e.U,GLSL_COMMON:e.GLSL_COMMON,patch:e.patch,TREES:e.TREES,PEDS:e.PEDS,TRAINS:e.TRAINS,VEH:e.VEH,CLOUDS:e.CLOUDS,JET_SPEC:e.JET_SPEC,MODB:e.MODB,GREEN:e.GREEN,GPU:e.GPU,CFG:e.CFG,inView:e.inView,trainAt:e.trainAt,CLIP:e.TRAINS.CLIP,SX0:e.SX0,SX1:e.SX1,SZ0:e.SZ0,SZ1:e.SZ1,hj:e.hj}),s=jt({U:e.U,MODB:e.MODB,EXTRA_BLDG:e.WORLD_B_EXTRA_BLDG||[],LAMPS:e.LAMPS,CFG:e.CFG,GPU:e.GPU,inView:e.inView,maxAniso:e.renderer?.capabilities?.getMaxAnisotropy?.()||4}),c.ensureBuilt(),s.ensureBuilt(e.CAM?.cur?.x||0,e.CAM?.cur?.z||0),e.renderer.compileAsync){const B=c.root.visible,S=s.root.visible,N=c.root.parent===e.scene;N&&e.scene.remove(c.root),c.root.visible=!0,s.root.visible=!0;try{await e.renderer.compileAsync(s.root,e.state.cam,e.scene),!t.disposed&&!e.state?.contextLost&&await e.renderer.compileAsync(c.root,e.state.cam,e.scene)}catch{}c.root.visible=B,s.root.visible=S,N&&!t.disposed&&e.scene.add(c.root)}if(t.disposed||e.state?.contextLost)throw y(),Oe.get(e)===t&&Oe.delete(e),new Error("World B initialization cancelled");if(s.root.parent!==e.scene&&e.scene.add(s.root),c.root.parent!==e.scene&&e.scene.add(c.root),e.DYN&&(e.DYN.scanF=-999),e.SH&&(e.SH.needStatic=!0),e.composer.passes.indexOf(a.celPass)<0){if(e.PROF&&typeof a.celPass.render=="function"&&!a.celPass._profWrapped){const N=a.celPass.render.bind(a.celPass);a.celPass._profWrapped=!0,a.celPass.render=(z,U,F,w,k)=>{const r=!e.state.__warming&&e.gpuTimerBegin?.("cel");try{return N(z,U,F,w,k)}finally{r&&e.gpuTimerEnd?.()}}}const B=e.BOKEH_PASS||e.GRADE;let S=B?e.composer.passes.indexOf(B):-1;S<0&&e.GRADE&&(S=e.composer.passes.indexOf(e.GRADE)),S>=0?e.composer.passes.splice(S,0,a.celPass):e.composer.addPass(a.celPass)}a.resize(window.innerWidth,window.innerHeight,e.CFG.dpr),h&&(h.trackObject(s.root,!0),h.trackObject(c.root,!0),a.fx?.petals&&h.trackObject(a.fx.petals,!0),a.fx?.wind&&h.trackObject(a.fx.wind,!0),a.fx?.glare&&h.trackObject(a.fx.glare,!0),a.celPass?.material&&h.trackMaterial(a.celPass.material,!0));const g={animeWorld:a,celWorldGeo:c,worldBArch:s,resize(B,S,N){t.disposed||a.resize(B,S,N)},dispose(){t.disposed||(t.disposed=!0,y(),Oe.get(e)===t&&Oe.delete(e))}};return t.handle=g,g}catch(g){throw t.disposed=!0,y(),Oe.get(e)===t&&Oe.delete(e),g}})();return t.promise=u,Oe.set(e,t),u}export{Yt as initWorldB};
