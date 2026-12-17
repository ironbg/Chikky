  var iA = new Ds(),
    yG = document.querySelector("#world"),
    ZB = document.querySelector("#hud"),
    eB = ZB.getContext("2d");
  Object.assign(iA, tt);
  if (!yG.getContext("webgl2", { antialias: !0, alpha: !1 }))
    throw (
      (document.querySelector("#load").textContent =
        "WebGL 2 is required. Open this file in a browser with graphics acceleration."),
      new Error("WebGL 2 unavailable")
    );
  var VI = new HI({ canvas: yG, antialias: !0, alpha: !1 }),
    _I = new fQ(),
    OI = new dC(-1, 1, 1, -1, 0.1, 100),
    wQ = new qQ().load("data:image/png;base64," + XI.valley);
  wQ.colorSpace = vB;
  wQ.wrapS = FC;
  _I.background = wQ;
  function KG(Q) {
    return Uint8Array.from(atob(Q), (A) => A.charCodeAt(0));
  }
  function it() {
    let Q = KG(XI.mesh),
      A = new DataView(Q.buffer),
      B = {},
      g = 4,
      C = () => ((g += 4), A.getInt32(g - 4, !0)),
      E = () => ((g += 4), A.getFloat32(g - 4, !0)),
      I = C();
    for (let w = 0; w < I; w++) {
      let s = Q[g++],
        D = new TextDecoder().decode(Q.slice(g, g + s));
      g += s;
      let [M, G] = D.split("/"),
        Y = [E(), E(), E()],
        k = C(),
        i = C(),
        h = new qA(),
        t = new Float32Array(k * 3),
        P = new Float32Array(k * 3),
        J = new Float32Array(k * 3);
      for (let o = 0; o < k; o++) {
        for (let e = 0; e < 3; e++) t[3 * o + e] = E();
        for (let e = 0; e < 3; e++) P[3 * o + e] = A.getInt8(g++) / 127;
        for (let e = 0; e < 3; e++) J[3 * o + e] = Q[g++] / 255;
        g += 4;
      }
      (h.setIndex(new wB(new Uint16Array(Q.buffer.slice(g, g + 2 * i)), 1)), (g += 2 * i));
      for (let [o, e] of [
        ["position", t],
        ["normal", P],
        ["color", J],
      ])
        h.setAttribute(o, new wB(e, 3));
      (B[M] ?? (B[M] = [])).push({ geom: h, hinge: G, pivot: Y });
    }
    if (g !== Q.length) throw Error("Archive alignment");
    return B;
  }
  var Ys = it(),
    DE = new JB({
      vertexColors: !0,
      vertexShader: `
varying vec3 norm;varying vec3 paint;varying float depth;
void main(){
 vec4 point=vec4(position,1.0);
 norm=normal;
 #ifdef USE_INSTANCING
   point=instanceMatrix*point;
   mat3 m=mat3(instanceMatrix);
   vec3 size2=vec3(dot(m[0],m[0]),dot(m[1],m[1]),dot(m[2],m[2]));
   norm=m*(norm/max(size2,vec3(.000001)));
 #endif
 vec4 v=modelMatrix*point; depth=v.z;
 norm=normalMatrix*norm;paint=color;
 gl_Position=projectionMatrix*viewMatrix*v;
}`,
      fragmentShader: `
varying vec3 norm;varying vec3 paint;varying float depth;
void main(){
 vec3 n=normalize(norm);
 vec3 light=normalize(vec3(-.43,.78,.62));
 float nd=dot(n,light);
 float soft=smoothstep(-.30,.9,nd);
 vec3 tone=mix(vec3(.71,.64,.692),vec3(1.045,1.024,.986),soft);
 tone+=vec3(.11,.076,.056)*max(0.,-n.y)+vec3(.012,.036,.083)*max(0.,n.x);
 vec3 c=paint*tone+vec3(.069,.052,.034)*pow(max(0.,dot(n,normalize(light+vec3(0,0,1)))),19.);
 float rim=pow(1.-clamp(n.z,0.,1.),3.);
 c+=vec3(.24,.182,.098)*rim*max(0.,n.y+.2);
 c=mix(c,vec3(.776,.907,.943),clamp((-depth-1.)*.023,0.,.34));
 gl_FragColor=vec4(c,1.);
}`,
    }),
    ks = new JB({
      side: oB,
      vertexColors: !0,
      vertexShader: `
varying vec3 pigment;
void main(){
 vec4 point=vec4(position,1.);
 vec3 n=normal;
 #ifdef USE_INSTANCING
   point=instanceMatrix*point;
   n=mat3(instanceMatrix)*normal;
 #endif
 vec4 v=modelViewMatrix*point;
 pigment=color;
 v.xy+=.0105*normalize(normalMatrix*n).xy;v.z-=.027;
 gl_Position=projectionMatrix*v;
}`,
      fragmentShader:
        "varying vec3 pigment; void main(){gl_FragColor=vec4(vec3(.125,.076,.121)+pigment*vec3(.259,.162,.137),1.);}",
    });
  // World colours: scenery gets its own copy of the toon shader with a tint and a fog colour
  var CLtint = { uTint: { value: [1, 1, 1] }, uFog: { value: [0.776, 0.907, 0.943] }, uMix: { value: [1, 1, 1, 0] } },
    DT = new JB({
      vertexColors: !0,
      uniforms: CLtint,
      vertexShader: DE.vertexShader,
      fragmentShader: "uniform vec3 uTint;uniform vec3 uFog;uniform vec4 uMix;\n" + DE.fragmentShader.replace("c=mix(c,vec3(.776,.907,.943)", "c=mix(c*uTint,uMix.rgb*(.75+.3*soft),uMix.a);c=mix(c,uFog"),
    }),
    CLscen = new Set(["Sunflower", "Fence", "Meadow", "Tree", "Verge"]),
    CLw = 0,
    CLorig = null,
    CLsky = {};
  function CLWorld() {
    if (iA.world === CLw) return;
    CLw = iA.world;
    let Q = CL_WORLDS[CLw] || CL_WORLDS[0];
    ((CLtint.uTint.value = Q.tint), (CLtint.uFog.value = Q.fog), (CLtint.uMix.value = Q.mix), CLorig || (CLorig = wQ.image), (wQ.image = CLw ? CLsky[CLw] || (CLsky[CLw] = CL_SkyCanvas(CLw, 1672, 941)) : CLorig), (wQ.needsUpdate = !0));
  }
  function Pt(Q, A, B) {
    let g = `
 #include <skinning_pars_vertex>
 varying vec3 norm;varying vec3 paint;varying float depth;
 varying vec3 pigment;
 void main(){
   vec3 transformed=position;
   #include <skinbase_vertex>
   #include <skinning_vertex>
   // The rigid-weight mesh has exactly one influence. Inverse transpose
   // preserves normal directions during the squash and stretch animation.
   mat3 skin=mat3(bindMatrixInverse*boneMatX*bindMatrix);
   vec3 n=normalize(normalMatrix*(transpose(inverse(skin))*normal));
   vec4 v=modelMatrix*vec4(transformed,1.);
   norm=n;depth=v.z;
   #ifdef LINEAR_TINT
   paint=pow(max(color.rgb,vec3(0.)),vec3(1./2.2));
   #else
   paint=color.rgb;
   #endif
   pigment=paint;
   v=viewMatrix*v;
   #ifdef RIM_PASS
   v.xy+=.0105*n.xy;v.z-=.027;
   #endif
   gl_Position=projectionMatrix*v;
 }`,
      C = A ? { LINEAR_TINT: 1 } : {};
    ((Q.material = new JB({ defines: C, vertexColors: !0, vertexShader: g, fragmentShader: DE.fragmentShader })),
      (Q.frustumCulled = !1));
    let E = Q.clone(!1);
    ((E.name = "Outline"),
      (E.material = new JB({
        side: oB,
        defines: { ...C, RIM_PASS: 1 },
        vertexColors: !0,
        vertexShader: g,
        fragmentShader: ks.fragmentShader,
      })),
      B.add(E));
  }
  var $D = new Map();
  function ht(Q) {
    let A = new qA(),
      B = Q.reduce((Y, k) => Y + k.geom.attributes.position.count, 0),
      g = Q.reduce((Y, k) => Y + k.geom.index.count, 0);
    if (B > 65535) throw Error("Model exceeds the 16-bit vertex budget");
    let C = new Float32Array(3 * B),
      E = new Float32Array(3 * B),
      I = new Float32Array(3 * B),
      w = new Uint16Array(4 * B),
      s = new Float32Array(4 * B),
      D = new Uint16Array(g),
      M = 0,
      G = 0;
    (Q.forEach(({ geom: Y, pivot: k }, i) => {
      let h = Y.attributes;
      (E.set(h.normal.array, M * 3), I.set(h.color.array, M * 3));
      let t = h.position.array;
      for (let P = 0; P < t.length; P++) C[M * 3 + P] = t[P] + k[P % 3];
      for (let P = 0; P < h.position.count; P++) ((w[(M + P) * 4] = i + 1), (s[(M + P) * 4] = 1));
      for (let P of Y.index.array) D[G++] = M + P;
      M += h.position.count;
    }),
      A.setIndex(new wB(D, 1)));
    for (let [Y, k, i] of [
      ["position", C, 3],
      ["normal", E, 3],
      ["color", I, 3],
      ["skinIndex", w, 4],
      ["skinWeight", s, 4],
    ])
      A.setAttribute(Y, new wB(k, i));
    return A;
  }
  function Jt(Q, A) {
    let B = Ys[A];
    $D.has(A) || $D.set(A, ht(B));
    let g = new bQ($D.get(A), DE),
      C = new Og();
    ((C.name = "Root"), g.add(C));
    let E = B.map(({ hinge: I, pivot: w }) => {
      let s = new Og();
      return ((s.name = I), s.position.set(...w), C.add(s), s);
    });
    for (let I of E) {
      let w = I.name.indexOf("_");
      if (w < 0) continue;
      let s = E.find((D) => D.name === I.name.slice(0, w));
      (I.position.sub(s.position), s.add(I));
    }
    (g.bind(new Vg([C, ...E])), Pt(g, !1, Q), Q.add(g));
  }
  var ot = new Set(["Coin", "Egg", "Spark", "Wisp", "Dust", "Dot", "Sunflower", "Fence", "Meadow", "Tree", "Verge"]),
    sE = {},
    QE = new IB(),
    As,
    Bs,
    gs,
    Cs;
  for (let Q of ot) {
    let A = Ys[Q][0].geom;
    (A.computeBoundingBox(), A.computeBoundingSphere());
    let g = (["Coin", "Egg"].includes(Q) ? [DE, ks] : [CLscen.has(Q) ? DT : DE]).map((C) => {
      let E = new TQ(A, C, 96);
      return (E.instanceMatrix.setUsage(fD), (E.frustumCulled = !1), (E.count = 0), _I.add(E), E);
    });
    sE[Q] = { draws: g, bounds: A.boundingSphere, box: A.boundingBox };
  }
  var wE = {},
    Qs,
    qB = 1,
    EE,
    NB,
    WI;
  iA.view = {
    Camera(Q, A, B) {
      let g = B * qB * 0.5;
      ((As = Q - g),
        (Bs = Q + g),
        (Cs = A - B * 0.5),
        (gs = A + B * 0.5),
        Object.assign(OI, { top: B / 2, bottom: -B / 2, left: -g, right: g }),
        OI.position.set(Q, A, 32),
        OI.updateProjectionMatrix());
      let C = Math.min(0.99, 1.778 / qB),
        E = Math.min(0.999, qB / 1.778);
      (wQ.repeat.set(E, C), wQ.offset.set(0.5 - 0.5 * E + (Q - 2.56) * 0.005, 0.5 - 0.5 * C + (A - 2.46) * 0.029));
    },
    Put(Q, A, B, g, C, E, I, w, s) {
      if (sE[Q]) {
        let { draws: G, bounds: Y, box: k } = sE[Q];
        if (
          w === 0 &&
          s === 0 &&
          (A + C * k.max.x < As || A + C * k.min.x > Bs || B + E * k.max.y < Cs || B + E * k.min.y > gs)
        )
          return;
        let i = (Y.radius + Y.center.length()) * Math.max(C, E, I);
        if (A + i < As || A - i > Bs || B + i < Cs || B - i > gs) return;
        (QE.position.set(A, B, g), QE.rotation.set(0, s, w, "ZYX"), QE.scale.set(C, E, I), QE.updateMatrix());
        for (let h of G) {
          if (h.count >= h.instanceMatrix.count) throw Error("Farm instance capacity exceeded");
          h.setMatrixAt(h.count++, QE.matrix);
        }
        return;
      }
      let D = wE[Q] ?? (wE[Q] = { list: [], idx: 0 }),
        M = D.list[D.idx++];
      if (!M)
        if (((M = new ig()), D.list.push(M), _I.add(M), ["Chicky", "Cow", "Eggspress"].includes(Q))) Jt(M, Q);
        else
          for (let { geom: G, hinge: Y, pivot: k } of Ys[Q]) {
            let i = new DB(G, DE);
            ((i.name = Y || Q),
              i.position.set(...k),
              M.add(i),
              ["Chicky", "Eggspress", "Coin", "Egg", "Pouch", "Cow", "Spring", "Hay"].includes(Q) &&
                i.add(new DB(G, ks)));
          }
      ((M.visible = !0), M.position.set(A, B, g), M.scale.set(C, E, I), M.rotation.set(0, s, w, "ZYX"), (Qs = M));
    },
    Joint(Q, A, B, g, C, E, I) {
      let w = Qs.getObjectByName(Q);
      (w.rotation.set(A, B, g, "ZYX"), w.scale.set(C, E, I));
    },
    Hinge(Q, A, B, g) {
      let C = Qs.getObjectByName(Q);
      (C.rotation.set(A, 0, B, "ZXY"), (C.scale.y = g));
    },
  };
  function NG() {
    CLWorld();
    for (let { draws: Q } of Object.values(sE)) for (let A of Q) A.count = 0;
    for (let Q of Object.values(wE)) Q.idx = 0;
    iA.Draw(qB);
    for (let Q of Object.values(wE)) for (let A = Q.idx; A < Q.list.length; A++) Q.list[A].visible = !1;
    for (let { draws: Q } of Object.values(sE))
      for (let A of Q) ((A.visible = A.count > 0), A.visible && (A.instanceMatrix.needsUpdate = !0));
    VI.render(_I, OI);
  }
  function St() {
    ((EE = innerWidth),
      (NB = innerHeight),
      (qB = EE / NB),
      (WI = Math.min(devicePixelRatio, 2, 2048 / EE)),
      VI.setPixelRatio(WI),
      VI.setSize(EE, NB, !1),
      (ZB.width = Math.round(EE * WI)),
      (ZB.height = Math.round(NB * WI)));
  }
  var ts = new Image();
  ts.src = "data:image/png;base64," + XI.icons;
  iA.ui = {
    Box(Q, A, B, g, C, E) {
      ((eB.fillStyle = E), eB.beginPath(), eB.roundRect(Q - B * 0.5, A - g * 0.5, B, g, C), eB.fill());
    },
    Text(Q, A, B, g, C, E) {
      ((eB.font = g + "px Lilita"),
        (eB.lineJoin = "round"),
        (eB.textAlign = "center"),
        (eB.textBaseline = "middle"),
        E && ((eB.lineWidth = 2 * E), (eB.strokeStyle = "#163451"), eB.strokeText(Q, A, B + g * 0.049)),
        (eB.fillStyle = C),
        eB.fillText(Q, A, B + g * 0.049));
    },
    Icon(Q, A, B, g) {
      eB.drawImage(ts, Q * 128, 0, 128, 128, A - g / 2, B - g / 2, g, g);
    },
    Art(Q, A, B, g, C = 0, E = 0, I = 1, w = 1) {
      let s = CL_ART[Q];
      s && (eB.save(), (eB.globalAlpha = I), eB.translate(A, B), eB.rotate(C), eB.scale((w * g) / 100, g / 100), (eB.lineJoin = "round"), (eB.lineCap = "round"), s(eB, E), eB.restore());
    },
    Sky(Q, A, B, g, C, E) {
      let I = eB.createLinearGradient(0, A - g / 2, 0, A + g / 2);
      (I.addColorStop(0, E[0]), I.addColorStop(1, E[1]), this.Box(Q, A, B, g, C, I));
    },
    Glyph(Q, A, B, g) {
      ((eB.font = g + 'px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif'),
        (eB.textAlign = "center"),
        (eB.textBaseline = "middle"),
        (eB.fillStyle = "#163451"),
        eB.fillText(Q, A, B));
    },
  };
  // Procedural sound effects for the Bird Brain additions (no extra audio files).
  function Synth(Q, A) {
    let B = nB.sampleRate,
      g = nB.createBuffer(1, Math.floor(Q * B), B),
      C = g.getChannelData(0);
    for (let E = 0, I = 0; E < C.length; E++) I = A(E / B, Q, I, C, E);
    return g;
  }
  function Fartish(Q, A, B, g, C) {
    let E = 62 + 26 * Math.sin(Q * 31) + 14 * Math.sin(Q * 83) - 20 * (Q / A),
      I = B + E / nB.sampleRate,
      w = Math.min(1, Q * 40) * Math.pow(1 - Q / A, 0.6),
      s = (I % 1) * 2 - 1,
      D = Math.tanh(3 * (s * 0.7 + (Math.random() * 2 - 1) * 0.35 * (0.5 + 0.5 * Math.sin(Q * 47))));
    return ((g[C] = 0.55 * w * D), I);
  }
  function Bonkish(Q, A, B, g, C) {
    let E = B + (90 + 420 * Math.exp(-Q * 22)) / nB.sampleRate,
      I = Math.exp(-Q * 11);
    return ((g[C] = I * (0.8 * Math.sin(E * 6.2832) + (Q < 0.012 ? (Math.random() * 2 - 1) * 0.6 : 0))), E);
  }
  function Whooshish(Q, A, B, g, C) {
    let E = Math.random() * 2 - 1,
      I = B * 0.92 + E * 0.08,
      w = Math.min(1, Q * 6) * Math.pow(1 - Q / A, 1.5);
    return ((g[C] = 0.9 * w * (I * 2.4 + 0.15 * E)), I);
  }
  var ZG = "cal.farm.preview.1";
  iA.save = () => is();
  function is() {
    try {
      localStorage.setItem(
        ZG,
        JSON.stringify({
          version: 1,
          bank: iA.bank,
          nest: iA.nest,
          best: iA.best,
          flights: iA.flights,
          reduced: iA.reduced,
          muted: iA.muted,
          upg: iA.upg,
          equip: iA.equip,
          done: iA.done,
          level: iA.level,
          xp: iA.xp,
          bag: iA.bag,
          gems: iA.gems,
          hearts: iA.hearts,
          heartAt: iA.heartAt,
          gifts: iA.gifts,
          world: iA.world,
          daily: iA.daily,
          week: iA.week,
          cupNote: iA.cupNote,
          trials: iA.trials,
        }),
      );
    } catch {
      iA.offline = !0;
    }
  }
  try {
    let Q = JSON.parse(localStorage.getItem(ZG));
    if (Q?.version === 1) {
      for (let A of ["best", "bank", "nest", "flights"])
        Number.isInteger(Q[A]) && Q[A] >= 0 && Q[A] <= 99999999 && (iA[A] = Q[A]);
      for (let A of ["muted", "reduced"]) typeof Q[A] == "boolean" && (iA[A] = Q[A]);
      for (let A of CL_SHOP)
        Number.isInteger(Q.upg?.[A.key]) && (iA.upg[A.key] = Math.max(0, Math.min(A.kind == "use" ? 999 : A.max || 1, Q.upg[A.key])));
      Q.equip?.head == "goggles" && ((Q.equip.face = "goggles"), (Q.equip.head = ""));
      Q.equip?.style && ((Q.equip.neck = Q.equip.style == "cape" ? "" : Q.equip.style), Q.equip.style == "stache" && ((Q.equip.face = Q.equip.face || "stache"), (Q.equip.neck = "")), Q.equip.style == "cape" && !Q.equip.back && (Q.equip.back = "cape"));
      for (let A of CL_SLOTS) {
        let B = Q.equip?.[A];
        typeof B == "string" && CL_SHOP.some((g) => g.key == B && g.slot == A) && (iA.equip[A] = B);
      }
      let N = (A, B, g) => Number.isInteger(A) && A >= B && A <= g;
      (Array.isArray(Q.bag) && (iA.bag = Q.bag.filter((A) => CL_SHOP.some((B) => B.key == A && B.kind == "use")).slice(0, CL_BAG)),
        N(Q.gems, 0, 99999) && (iA.gems = Q.gems),
        N(Q.hearts, 0, 5) && (iA.hearts = Q.hearts),
        N(Q.heartAt, 0, 1e14) && (iA.heartAt = Q.heartAt),
        N(Q.gifts, 0, 999) && (iA.gifts = Q.gifts),
        N(Q.world, 0, CL_WORLDS.length - 1) && (iA.world = Q.world),
        N(Q.daily?.last, -1, 1e6) && N(Q.daily?.streak, 0, 1e6) && (iA.daily = { last: Q.daily.last, streak: Q.daily.streak }),
        N(Q.week?.id, -1, 1e6) && N(Q.week?.best, 0, 1e8) && (iA.week = { id: Q.week.id, best: Q.week.best }),
        typeof Q.cupNote == "string" && (iA.cupNote = Q.cupNote.slice(0, 80)), Q.trials && typeof Q.trials == "object" && (iA.trials = { h: Math.min(5, Q.trials.h | 0), v: Math.min(5, Q.trials.v | 0), d: Math.min(5, Q.trials.d | 0) }));
      Q.bag || ["chili", "magnet"].forEach((A) => iA.upg[A] > 0 && iA.bag.push(A));
      // saves from the first Bird Brain build kept a single mission counter and auto-worn gear
      if (Number.isInteger(Q.mission)) for (let A = 0; A < Math.min(CL_MISSIONS.length, Q.mission); A++) iA.done[A] = 1;
      Array.isArray(Q.done) && Q.done.forEach((A, B) => B < CL_MISSIONS.length && A && (iA.done[B] = 1));
      Q.equip || (iA.upg.helmet && (iA.equip.head = "helmet"), iA.upg.rocket && (iA.equip.back = "rocket"), iA.upg.skates && (iA.equip.feet = "skates"));
      Number.isInteger(Q.level) && Q.level >= 1 && Q.level < 100 && (iA.level = Q.level);
      Q.level === void 0 && (iA.level = Math.max(1, ...CL_SHOP.filter((A) => iA.upg[A.key] > 0).map((A) => A.lv)));
      Number.isInteger(Q.xp) && Q.xp >= 0 && (iA.xp = Q.xp);
      iA.Apply();
    }
  } catch {
    iA.offline = !0;
  }
  (iA.Week(), iA.Apply(), iA.DailyReady() && location.hash !== "#qa" && (iA.panel = "daily"));
  var nB,
    IQ,
    ss,
    qI = {},
    ME,
    IE,
    Ps = !0,
    dI = new Map();
  function Ms() {
    return Ps && !iA.muted && !iA.paused && !document.hidden;
  }
  function xG() {
    if (!(!window.AudioContext || iA.muted)) {
      if (nB) {
        nB.state === "suspended" && nB.resume().catch(() => {});
        return;
      }
      try {
        ((nB = new AudioContext()), (IQ = nB.createGain()), IQ.connect(nB.destination));
      } catch {
        nB = null;
        return;
      }
      ((ME = Ms()), (IQ.gain.value = ME ? 0.76 : 0));
      try {
        ((qI[14] = Synth(0.75, Fartish)), (qI[15] = Synth(0.32, Bonkish)), (qI[16] = Synth(0.7, Whooshish)));
      } catch {}
      for (let [Q, A] of Object.entries(XI))
        (Q === "OrchardReel" || /^\d\d_/.test(Q)) &&
          nB
            .decodeAudioData(KG(A).buffer)
            .then((B) => {
              if (Q === "OrchardReel") ((ss = B), Gs(ss, 0.32, !0));
              else {
                let g = parseInt(Q, 10);
                qI[g] = B;
                let C = dI.get(g);
                (dI.delete(g),
                  C > performance.now() && Ms() && (g !== 0 || iA.mode === 1) && Gs(B, g === 4 ? 0.31 : 0.63));
              }
            })
            .catch(() => {});
    }
  }
  function Gs(Q, A, B = !1) {
    if (!Q || !nB) return;
    let g = nB.createBufferSource(),
      C = nB.createGain();
    ((C.gain.value = A), B && (IE = C.gain), (g.buffer = Q), (g.loop = B), g.connect(C), C.connect(IQ), g.start());
  }
  function sQ() {
    let Q = Ms();
    (Q || dI.clear(), Q !== ME && IQ && ((ME = Q), IQ.gain.setTargetAtTime(Q ? 0.76 : 0, nB.currentTime, 0.018)));
    for (let A = 0; A < iA.count; A++) {
      let B = iA.sounds[A];
      if (Q && IE && (B === 1 || B === 5 || (B >= 10 && B < 14))) {
        let g = nB.currentTime;
        (IE.cancelScheduledValues(g), IE.setTargetAtTime(0.14, g, 0.045), IE.setTargetAtTime(0.32, g + 0.46, 0.17));
      }
      !Q || (qI[B] ? Gs(qI[B], B === 4 ? 0.31 : 0.63) : nB && dI.set(B, performance.now() + (B === 0 ? 800 : 250)));
    }
    iA.count = 0;
  }
  function uG() {
    St();
    let Q = getComputedStyle(document.getElementById("safe"));
    ((iA.width = qB * 720),
      (iA.safe = 24 + (720 / NB) * Math.max(parseFloat(Q.paddingRight), parseFloat(Q.paddingLeft))),
      (iA.margin = 18 + (720 / NB) * parseFloat(Q.paddingTop)));
  }
  var lg = null,
    DQ = !1;
  function GE() {
    ((lg = null), (DQ = !1), iA.Interrupt(), sQ());
  }
  function zG() {
    (iA.Ready(), iA.Track(1, qB));
  }
  function HG() {
    (qB >= 1 && NG(),
      eB.setTransform(ZB.height / 720, 0, 0, ZB.height / 720, 0, 0),
      eB.clearRect(0, 0, iA.width + 1, 720),
      iA.Paint());
  }
  function et(Q) {
    lg !== null ||
      DQ ||
      Q.button !== 0 ||
      (Q.preventDefault(),
      ZB.setPointerCapture(Q.pointerId),
      (lg = Q.pointerId),
      iA.Down((Q.clientX * 720) / NB, (Q.clientY * 720) / NB),
      xG(),
      sQ(),
      iA.paused && is());
  }
  ZB.onpointerdown = et;
  ZB.onpointermove = (Q) => {
    lg === Q.pointerId && iA.Move((Q.clientX * 720) / NB, (Q.clientY * 720) / NB);
  };
  ZB.onpointerup = (Q) => {
    lg === Q.pointerId && (iA.Move((Q.clientX * 720) / NB, (Q.clientY * 720) / NB), iA.Up(), (lg = null), sQ());
  };
  ZB.onpointercancel = GE;
  ZB.onlostpointercapture = (Q) => {
    Q.pointerId === lg && GE();
  };
  ZB.oncontextmenu = (Q) => Q.preventDefault();
  addEventListener("keydown", (Q) => {
    if (
      !(Q.repeat || qB < 1) &&
      (xG(),
      !iA.shop &&
        (Q.code === "Escape" || Q.code === "KeyP") &&
        (iA.paused ? (iA.paused = !1) : iA.Suspend(), (DQ = !1), (iA.held = !1)),
      !iA.paused)
    ) {
      if (iA.shop || iA.panel) {
        Q.code === "Escape" && ((iA.shop = !1), (iA.panel = null));
        return;
      }
      if (Q.code === "Space" && lg === null) {
        if ((Q.preventDefault(), iA.mode === 4)) {
          zG();
          return;
        }
        iA.mode === 0 ? !iA.panel && iA.CanFly() && (iA.Aim(1.7, 1.05), (DQ = !0)) : iA.mode === 2 && (iA.Flap(), (iA.glide = !0));
      }
      ((Q.code === "ArrowDown" || Q.code === "KeyS") && iA.Dive(),
        Q.code === "KeyB" && iA.Dash(),
        Q.code === "KeyQ" && iA.Fart(),
        (Q.code === "KeyR" || Q.code === "ShiftLeft" || Q.code === "ShiftRight") && iA.Thrust(!0),
        Q.code === "KeyM" && ((iA.muted = !iA.muted), is()),
        Q.code === "KeyF" &&
          (document.fullscreenElement
            ? document.exitFullscreen()
            : document.documentElement.requestFullscreen?.().catch(() => {})));
    }
  });
  addEventListener("keyup", (Q) => {
    Q.code === "Space" && (DQ && iA.Release(), (iA.glide = !1), (DQ = !1));
    (Q.code === "KeyR" || Q.code === "ShiftLeft" || Q.code === "ShiftRight") && iA.Thrust(!1);
  });
  addEventListener("blur", () => {
    ((Ps = !1), GE());
  });
  addEventListener("focus", () => {
    ((Ps = !0), sQ());
  });
  document.addEventListener("visibilitychange", () => {
    (document.hidden && GE(), sQ());
  });
  addEventListener("resize", () => {
    (GE(), uG());
  });
  var Es = 0,
    TG = 0,
    mG = -1;
  function pG(Q) {
    let A = Math.min(0.09, Math.max(0, (Q - TG) / 1e3));
    if (((TG = Q), !iA.paused && qB >= 1)) {
      for (Es += A * (iA.slow > 0 && iA.mode === 2 ? 0.5 : 1); Es >= iA.dt; ) (iA.Tick(), (Es -= iA.dt));
      iA.Track(A, qB);
    }
    (iA.mode === 4 && iA.serial !== mG && (is(), (mG = iA.serial)), sQ(), HG(), requestAnimationFrame(pG));
  }
  async function vt() {
    (await Promise.all([
      document.fonts.load("36px Lilita"),
      ts.decode(),
      new Promise((Q) => {
        function A() {
          wQ.image ? Q() : requestAnimationFrame(A);
        }
        A();
      }),
    ]),
      uG(),
      zG(),
      document.querySelector("#load").remove(),
      location.hash === "#qa" &&
        (window.test = {
          game: iA,
          data: { shop: CL_SHOP, art: CL_ART, worlds: CL_WORLDS, sets: CL_SETS, tint: CLtint, DT },
          world: NG,
          renderer: VI,
          draw: HG,
          audio: () => [Object.keys(qI).length, ss?.duration, nB?.state, ME],
        }),
      requestAnimationFrame(pG));
  }
  vt().catch(() => (document.querySelector("#load").textContent = "Unable to load the farm. Reload to try again."));
})();
/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */

