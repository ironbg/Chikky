  // ---- More hand-drawn art: the 100-item catalogue, obstacles, rewards and world icons ----
  // Same rules as art.js: 100-unit box centred on 0,0, ink outlines, flat fills, one shine.
  function Pc(c, f, x, y, r, w = 6) {
    ArtPath(c, f, (c) => c.arc(x, y, r, 0, 6.2832), w);
  }
  function Pe(c, f, x, y, rx, ry, a = 0, w = 6) {
    ArtPath(c, f, (c) => c.ellipse(x, y, rx, ry, a, 0, 6.2832), w);
  }
  function Pr(c, f, x, y, w, h, r = 6, lw = 6) {
    ArtPath(c, f, (c) => c.roundRect(x, y, w, h, r), lw);
  }
  function Pp(c, f, p, lw = 6, close = !0) {
    ArtPath(c, f, (c) => {
      c.moveTo(p[0], p[1]);
      for (let i = 2; i < p.length; i += 2) c.lineTo(p[i], p[i + 1]);
      close && c.closePath();
    }, lw);
  }
  function Pl(c, p, lw = 5, col = CL_INK) {
    (c.beginPath(), c.moveTo(p[0], p[1]));
    for (let i = 2; i < p.length; i += 2) c.lineTo(p[i], p[i + 1]);
    ((c.lineWidth = lw), (c.strokeStyle = col), c.stroke());
  }
  function Pq(c, f, d, lw = 6) {
    // d: list of [cmd, ...args] for curvy shapes
    ArtPath(c, f, (c) => {
      for (let [k, ...a] of d) c[k](...a);
      f && c.closePath();
    }, lw);
  }
  function Pstar(c, f, x, y, r, lw = 4, n = 5, k = 0.45) {
    ArtPath(c, f, (c) => {
      for (let i = 0; i < 2 * n; i++) {
        let a = -Math.PI / 2 + (i * Math.PI) / n,
          q = i % 2 ? r * k : r;
        c.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q);
      }
      c.closePath();
    }, lw);
  }
  function Dots(c, col, pts, r = 4) {
    c.fillStyle = col;
    for (let i = 0; i < pts.length; i += 2) (c.beginPath(), c.arc(pts[i], pts[i + 1], r, 0, 6.2832), c.fill());
  }
  // a feathery wing pointing back (left) and up
  function Wing(c, f, g, sharp = 0) {
    Pq(c, f, [["moveTo", 30, 20], ["bezierCurveTo", 0, -30, -30, -44, -48, -40], ["lineTo", -36, -24], ["lineTo", -48, -16], ["lineTo", -34, -4], ["lineTo", -44, 8], ["lineTo", -26, 12], ["lineTo", -32, 26], ["bezierCurveTo", -8, 30, 16, 30, 30, 20]]);
    g && Pq(c, null, [["moveTo", 18, 16], ["bezierCurveTo", -4, -10, -20, -20, -34, -26]], 3);
    sharp && Pl(c, [-48, -40, -54, -50], 4);
  }
  function Hat(c, crown, brim, top = -30, w = 34, bw = 48) {
    (Pq(c, crown, [["moveTo", -w, 24], ["bezierCurveTo", -w, top, w, top, w, 24]]), Pe(c, brim, 0, 26, bw, 10));
  }
  function Bottle(c, f, label) {
    (Pq(c, f, [["moveTo", -16, -26], ["lineTo", -16, -40], ["lineTo", 16, -40], ["lineTo", 16, -26], ["bezierCurveTo", 30, -20, 30, -10, 30, 0], ["lineTo", 30, 40], ["bezierCurveTo", 30, 48, -30, 48, -30, 40], ["lineTo", -30, 0], ["bezierCurveTo", -30, -10, -30, -20, -16, -26]]),
      label && Pr(c, label, -30, 0, 60, 22, 2, 5),
      ArtShine(c, -18, 14, 4, 14, 0.5));
  }
  Object.assign(CL_ART, {
    // ---------------- LAUNCH ----------------
    catapult(c) {
      (Pr(c, "#b86b2e", -46, 26, 92, 16, 6), Pc(c, "#8a5a2b", -30, 42, 9), Pc(c, "#8a5a2b", 30, 42, 9), Pp(c, "#c98b3c", [-8, 26, 34, -38, 42, -32, 4, 26]), Pe(c, "#8a5a2b", 38, -40, 16, 8, -0.6), Pp(c, "#9b6a35", [-30, 26, -16, -6, -4, 26], 5));
    },
    cannon(c) {
      (Pq(c, "#4b5563", [["moveTo", -40, -2], ["lineTo", 30, -34], ["lineTo", 40, -16], ["lineTo", -28, 22]]), Pe(c, "#2b3440", 36, -25, 8, 12, -0.45), Pc(c, "#b86b2e", -14, 26, 20), Pc(c, "#8a5a2b", -14, 26, 6, 4), ArtShine(c, 0, -10, 18, 4, 0.35));
      (c.fillStyle = "#ffb03b"), Pstar(c, "#ffd23f", 46, -36, 12, 3, 6);
    },
    trampoline(c) {
      (Pl(c, [-34, 10, -40, 40], 7), Pl(c, [34, 10, 40, 40], 7), Pl(c, [0, 14, 0, 40], 7), Pe(c, "#3f7be0", 0, 4, 48, 14), Pe(c, "#1d3f7a", 0, 2, 38, 8, 0, 3), ArtShine(c, -16, 0, 12, 3, 0.4));
    },
    rubber(c) {
      (Pe(c, "#ff7eb6", 0, 0, 40, 26, -0.2, 10), (c.lineWidth = 6), (c.strokeStyle = "#ff7eb6"), c.beginPath(), c.ellipse(0, 0, 40, 26, -0.2, 0, 6.2832), c.stroke(), Pe(c, null, 0, 0, 30, 16, -0.2, 3));
    },
    pump(c) {
      (Pr(c, "#ef4b3f", -18, -20, 36, 60, 8), Pr(c, "#8e9aa8", -4, -44, 8, 26, 3, 4), Pr(c, "#2b3440", -26, -52, 52, 12, 6, 5), Pr(c, "#2b3440", -30, 36, 60, 10, 5, 5), Pq(c, null, [["moveTo", 18, 20], ["bezierCurveTo", 44, 20, 44, -10, 34, -22]], 5), ArtShine(c, -8, 6, 4, 14));
    },
    windsock(c) {
      (Pl(c, [-40, -40, -40, 46], 7), Pq(c, "#ff6b3d", [["moveTo", -38, -38], ["lineTo", 40, -26], ["lineTo", 40, -6], ["lineTo", -38, 2]]), (c.fillStyle = "#fff"), c.fillRect(-14, -34, 14, 30), c.fillRect(14, -29, 12, 22), Pq(c, null, [["moveTo", -38, -38], ["lineTo", 40, -26], ["lineTo", 40, -6], ["lineTo", -38, 2]], 6));
    },
    eggcannon(c) {
      (Pr(c, "#19bccc", -40, -4, 60, 30, 10), Pe(c, "#13738d", 22, 11, 8, 15), Pe(c, "#fff3c4", 40, -18, 13, 17, 0.4), ArtShine(c, 36, -24, 4, 6, 0.8), Pc(c, "#8e9aa8", -24, 34, 9), Pc(c, "#8e9aa8", 8, 34, 9));
    },
    wasabi(c) {
      (Pq(c, "#7cc242", [["moveTo", -36, 30], ["bezierCurveTo", -40, -10, -10, -30, 0, -40], ["bezierCurveTo", 10, -30, 40, -10, 36, 30], ["bezierCurveTo", 20, 40, -20, 40, -36, 30]]), Pq(c, null, [["moveTo", -16, 0], ["bezierCurveTo", -10, 10, 10, 10, 16, 0]], 4), Dots(c, CL_INK, [-12, -10, 12, -10], 4), ArtShine(c, -16, -14, 6, 10));
    },
    corn(c) {
      (Pe(c, "#ffd23f", 6, -6, 18, 40, 0.5), Pq(c, "#58b947", [["moveTo", -30, 44], ["bezierCurveTo", -26, 10, -6, -10, 4, -30], ["bezierCurveTo", -8, 0, -10, 20, -4, 40]]), Pq(c, "#6fd157", [["moveTo", -26, 44], ["bezierCurveTo", 10, 30, 24, 10, 34, -12], ["bezierCurveTo", 20, 24, 10, 38, 0, 46]]));
      Dots(c, "#e0a800", [4, -30, 14, -20, -2, -14, 10, -6, 20, -10], 3);
    },
    clover(c) {
      for (let a = 0; a < 4; a++) {
        let x = Math.cos(a * 1.5708 + 0.785) * 20,
          y = Math.sin(a * 1.5708 + 0.785) * 20 - 6;
        Pc(c, "#3fbf5a", x, y, 18);
      }
      (Pc(c, "#2f9a46", 0, -6, 8, 4), Pq(c, null, [["moveTo", 0, 6], ["bezierCurveTo", 4, 26, 14, 36, 24, 44]], 6));
    },
    laser(c) {
      (Pr(c, "#4b5563", -40, -12, 50, 24, 8), Pr(c, "#ef3b2d", 8, -6, 10, 12, 2, 4), (c.strokeStyle = "#ff4d4d"), (c.lineWidth = 5), c.setLineDash([8, 7]), c.beginPath(), c.moveTo(20, 0), c.lineTo(48, -24), c.stroke(), c.setLineDash([]), Pc(c, "#ffd23f", -26, 0, 5, 3));
    },
    ramp(c) {
      (Pp(c, "#e6c25a", [-46, 36, 46, 36, 46, -20]), Pl(c, [-20, 36, 46, -6], 3), Pl(c, [10, 36, 46, 8], 3), Pl(c, [-30, 30, 30, -6], 3, "#c99a2e"), Pp(c, null, [-46, 36, 46, 36, 46, -20], 6));
    },
    horn(c) {
      (Pq(c, "#ffc93a", [["moveTo", -40, -6], ["lineTo", 10, -20], ["lineTo", 40, -40], ["lineTo", 40, 40], ["lineTo", 10, 20], ["lineTo", -40, 6]]), Pe(c, "#df8310", 40, 0, 8, 40), Pl(c, [-10, -12, -10, 12], 4), ArtShine(c, 18, -14, 10, 3, 0.5));
    },
    seat(c) {
      (Pr(c, "#ef4b3f", -36, -24, 72, 24, 10), Pq(c, null, [["moveTo", -20, 0], ["lineTo", -30, 10], ["lineTo", -10, 18], ["lineTo", -30, 26], ["lineTo", -10, 34], ["lineTo", -20, 44]], 5), Pq(c, null, [["moveTo", 20, 0], ["lineTo", 30, 10], ["lineTo", 10, 18], ["lineTo", 30, 26], ["lineTo", 10, 34], ["lineTo", 20, 44]], 5), ArtShine(c, -14, -16, 14, 4));
    },
    coffee(c) {
      (Pe(c, "#7a4a1e", 0, 0, 30, 40, 0.3), Pq(c, null, [["moveTo", -8, -34], ["bezierCurveTo", 14, -10, -14, 10, 8, 34]], 5), ArtShine(c, -12, -16, 5, 10, 0.35));
    },
    pig(c, t = 0) {
      (Pe(c, "#ffa3c4", 0, 6, 42, 30), Pc(c, "#ffa3c4", 30, -10, 20), Pe(c, "#ff7eb6", 46, -6, 9, 7), Dots(c, CL_INK, [43, -7, 49, -7], 2), Dots(c, CL_INK, [32, -18], 3), Pp(c, "#ff7eb6", [16, -26, 20, -40, 28, -26], 4), Pr(c, "#ff7eb6", -28, 30, 12, 14, 4, 4), Pr(c, "#ff7eb6", 14, 30, 12, 14, 4, 4), Pq(c, null, [["moveTo", -42, 0], ["bezierCurveTo", -54, -6, -46, -18, -54, -18]], 4), ArtShine(c, -12, -8, 14, 5, 0.4));
    },
    moonboot(c) {
      (Pq(c, "#cfd8e3", [["moveTo", -26, -44], ["lineTo", 10, -44], ["lineTo", 12, -10], ["bezierCurveTo", 34, -8, 44, 4, 44, 20], ["lineTo", -32, 20]]), Pr(c, "#8e9aa8", -36, 18, 84, 16, 6), Pr(c, "#ffd23f", -24, -28, 30, 8, 3, 4), Pstar(c, "#ffd23f", 26, -40, 10, 3));
    },
    firework(c) {
      (Pr(c, "#ef3b2d", -12, -16, 24, 56, 4), Pp(c, "#ffd23f", [-14, -16, 0, -38, 14, -16]), Pl(c, [0, 40, 0, 50], 4), Pstar(c, "#ffd23f", 28, -32, 14, 3, 8, 0.4), Pstar(c, "#7dd938", -30, -30, 10, 3, 8, 0.4));
    },
    tractor(c) {
      (Pr(c, "#4fae3a", -40, -10, 64, 28, 6), Pr(c, "#4fae3a", -10, -38, 30, 30, 4), Pr(c, "#bfe6ff", -4, -32, 18, 18, 2, 4), Pr(c, "#4b5563", 26, -30, 6, 20, 2, 4), Pc(c, "#2b3440", -24, 26, 18), Pc(c, "#ffd23f", -24, 26, 7, 4), Pc(c, "#2b3440", 28, 32, 12), Pc(c, "#ffd23f", 28, 32, 5, 4));
    },
    megasling(c) {
      (CL_ART.sling(c), Pstar(c, "#ffd23f", 32, -40, 12, 3), Pstar(c, "#ffd23f", -36, 26, 8, 3));
    },
    // ---------------- FLIGHT ----------------
    paperplane(c) {
      (Pp(c, "#ffffff", [48, -6, -44, -36, -18, 4]), Pp(c, "#dbe9f6", [48, -6, -18, 4, -30, 30]), Pl(c, [48, -6, -18, 4], 4));
    },
    umbrella(c) {
      (Pq(c, "#ef3b2d", [["moveTo", -46, 8], ["bezierCurveTo", -44, -44, 44, -44, 46, 8], ["bezierCurveTo", 36, 0, 26, 0, 16, 8], ["bezierCurveTo", 6, 0, -6, 0, -16, 8], ["bezierCurveTo", -26, 0, -36, 0, -46, 8]]), Pq(c, "#ffffff", [["moveTo", -16, 8], ["bezierCurveTo", -14, -30, 14, -30, 16, 8], ["bezierCurveTo", 6, 0, -6, 0, -16, 8]], 4), Pq(c, null, [["moveTo", 0, 4], ["lineTo", 0, 40], ["bezierCurveTo", 0, 50, -14, 50, -14, 40]], 6));
    },
    kite(c, t = 0) {
      (Pp(c, "#ffca28", [0, -48, 30, -6, 0, 30, -30, -6]), Pp(c, "#ef4b3f", [0, -48, 0, 30, -30, -6], 4), Pl(c, [0, -48, 0, 30], 4), Pl(c, [-30, -6, 30, -6], 4), Pq(c, null, [["moveTo", 0, 30], ["bezierCurveTo", -10, 40 + 3 * Math.sin(t * 6), 10, 44, 0, 52]], 3));
      (Pp(c, "#19bccc", [-6, 38, 6, 38, 0, 44], 3));
    },
    hangglider(c) {
      (Pp(c, "#ff6b3d", [-48, 10, 0, -22, 48, 10, 0, 0]), Pp(c, "#ffd23f", [-24, -6, 0, -22, 0, 0, -26, 6], 3), Pl(c, [0, 0, -10, 36, 12, 36, 0, 0], 4));
    },
    pigeon(c, t = 0) {
      let w = Math.sin(t * 14) * 14;
      (Pe(c, "#9aa7b8", 0, 6, 30, 20), Pc(c, "#9aa7b8", 26, -14, 14), Pp(c, "#ffb03b", [38, -16, 50, -12, 38, -8], 3), Dots(c, CL_INK, [30, -18], 3), Pe(c, "#6fbfa0", 14, 0, 8, 6), Pp(c, "#7d8a9c", [-6, 0, -30, -20 - w, 6, -6], 5), Pp(c, "#7d8a9c", [-28, 6, -46, 0, -28, 16], 4), Pl(c, [-4, 24, -6, 34], 3, "#ffb03b"), Pl(c, [8, 24, 8, 34], 3, "#ffb03b"));
    },
    gum(c) {
      (Pc(c, "#ff9ccf", 0, -6, 36), Pc(c, null, 0, -6, 26, 2), ArtShine(c, -14, -20, 10, 6, 0.7), Pr(c, "#ff7eb6", -16, 30, 32, 14, 4, 5));
    },
    duster(c) {
      (Pr(c, "#b86b2e", -6, 6, 12, 44, 4, 5), Pq(c, "#ffd0e4", [["moveTo", 0, 8], ["bezierCurveTo", -40, 0, -46, -40, -20, -48], ["bezierCurveTo", -10, -30, 0, -52, 10, -48], ["bezierCurveTo", 10, -30, 30, -52, 34, -40], ["bezierCurveTo", 44, -20, 30, 0, 0, 8]]));
    },
    heli(c, t = 0) {
      (Hat(c, "#7dd938", "#4fae3a", -24, 34, 44), Pr(c, "#8e9aa8", -3, -34, 6, 20, 2, 4));
      let A = Math.cos(t * 24);
      (Pr(c, "#ef4b3f", -50 * Math.abs(A), -40, 100 * Math.abs(A) + 2, 8, 4, 4), Pc(c, "#ffd23f", 0, -36, 6, 4));
    },
    cloudboard(c) {
      (Pq(c, "#ffffff", [["moveTo", -44, 20], ["bezierCurveTo", -52, 0, -30, -12, -20, -4], ["bezierCurveTo", -14, -22, 14, -22, 18, -6], ["bezierCurveTo", 30, -14, 52, 0, 44, 20]]), Pr(c, "#bfe6ff", -40, 14, 80, 10, 5, 5));
    },
    parachute(c) {
      (Pr(c, "#4fae3a", -30, -34, 60, 70, 14), Pr(c, "#2f7d2a", -20, -10, 40, 30, 6, 4), Pl(c, [-24, -34, -24, -46, 24, -46, 24, -34], 4), Pc(c, "#ffd23f", 0, 5, 5, 3));
    },
    mask(c) {
      (Pq(c, "#e5332a", [["moveTo", -48, -4], ["bezierCurveTo", -40, -24, -10, -18, 0, -10], ["bezierCurveTo", 10, -18, 40, -24, 48, -4], ["bezierCurveTo", 40, 18, 10, 14, 0, 4], ["bezierCurveTo", -10, 14, -40, 18, -48, -4]]), Pe(c, "#ffffff", -22, -4, 10, 6, 0, 3), Pe(c, "#ffffff", 22, -4, 10, 6, 0, 3));
    },
    blimp(c) {
      (Pe(c, "#9b7bd6", 0, -10, 46, 22), Pp(c, "#7b3fa0", [-40, -10, -54, -26, -54, 6], 4), Pr(c, "#ffd23f", -14, 12, 28, 12, 4, 4), Pl(c, [-10, 10, -6, 12], 3), Pl(c, [-20, -10, 30, -10], 3, "#ffffff"), ArtShine(c, -10, -22, 18, 5, 0.45));
    },
    fanpack(c, t = 0) {
      (Pr(c, "#8e9aa8", -30, -30, 60, 60, 14), Pc(c, "#dfe7ee", 0, 0, 22));
      for (let i = 0; i < 3; i++) {
        let a = t * 18 + (i * 2 * Math.PI) / 3;
        Pe(c, "#19bccc", Math.cos(a) * 11, Math.sin(a) * 11, 12, 6, a, 3);
      }
      Pc(c, "#ffd23f", 0, 0, 5, 3);
    },
    batwings(c) {
      Pq(c, "#4b3a66", [["moveTo", 36, 16], ["lineTo", -4, -40], ["lineTo", -48, -30], ["bezierCurveTo", -40, -18, -40, -8, -46, 2], ["bezierCurveTo", -34, -2, -26, 6, -26, 14], ["bezierCurveTo", -14, 8, -4, 14, 0, 22], ["bezierCurveTo", 10, 14, 24, 14, 36, 16]]);
      Pl(c, [-4, -40, -26, 14], 3);
      Pl(c, [-4, -40, 0, 22], 3);
    },
    scarf(c) {
      (Pq(c, "#ef3b2d", [["moveTo", -40, -10], ["bezierCurveTo", -10, -22, 10, -22, 40, -10], ["lineTo", 40, 6], ["bezierCurveTo", 10, -6, -10, -6, -40, 6]]), Pp(c, "#ef3b2d", [-30, 0, -46, 40, -30, 44, -18, 2]), (c.fillStyle = "#fff"), c.fillRect(-42, 26, 16, 5), c.fillRect(-10, -17, 6, 12), c.fillRect(14, -17, 6, 12));
    },
    hotair(c) {
      (Pq(c, "#ef3b2d", [["moveTo", -16, 22], ["bezierCurveTo", -50, -4, -44, -50, 0, -50], ["bezierCurveTo", 44, -50, 50, -4, 16, 22]]), Pq(c, "#ffd23f", [["moveTo", -6, 22], ["bezierCurveTo", -20, -10, -16, -48, 0, -50], ["bezierCurveTo", 16, -48, 20, -10, 6, 22]], 4), Pl(c, [-14, 22, -10, 34], 3), Pl(c, [14, 22, 10, 34], 3), Pr(c, "#b86b2e", -12, 32, 24, 14, 3, 4), ArtShine(c, -22, -28, 6, 12, 0.5));
    },
    owl(c) {
      (Pc(c, "#ffd23f", -20, 0, 22), Pc(c, "#ffd23f", 20, 0, 22), Pc(c, "#ffffff", -20, 0, 14, 4), Pc(c, "#ffffff", 20, 0, 14, 4), Dots(c, CL_INK, [-18, 0, 22, 0], 7), Pl(c, [-2, 0, 2, 0], 6), ArtShine(c, -26, -8, 4, 3, 0.9));
    },
    swan(c) {
      (Wing(c, "#ffffff", 1), Pq(c, null, [["moveTo", 10, 10], ["bezierCurveTo", -10, -6, -20, -14, -30, -16]], 3));
    },
    leaf(c) {
      (Pq(c, "#6fd157", [["moveTo", -44, 30], ["bezierCurveTo", -40, -30, 20, -44, 46, -40], ["bezierCurveTo", 40, -10, 10, 36, -44, 30]]), Pq(c, null, [["moveTo", -44, 30], ["bezierCurveTo", -10, 0, 10, -20, 40, -36]], 4));
    },
    dragon(c) {
      Pq(c, "#3fbf5a", [["moveTo", 34, 18], ["lineTo", 0, -46], ["lineTo", -50, -40], ["bezierCurveTo", -40, -30, -38, -20, -48, -10], ["bezierCurveTo", -36, -10, -30, -2, -32, 8], ["bezierCurveTo", -18, 4, -10, 12, -8, 22], ["bezierCurveTo", 6, 14, 22, 14, 34, 18]]);
      (Pl(c, [0, -46, -32, 8], 4), Pl(c, [0, -46, -8, 22], 4), Pp(c, "#ffd23f", [0, -46, 6, -56, 8, -42], 3), ArtShine(c, -18, -26, 10, 3, 0.4));
    },
    // ---------------- GEAR ----------------
    pot(c) {
      (Pq(c, "#8e9aa8", [["moveTo", -36, 26], ["lineTo", -36, -10], ["bezierCurveTo", -36, -30, 36, -30, 36, -10], ["lineTo", 36, 26]]), Pr(c, "#6b7c8c", -44, 20, 88, 12, 6), Pr(c, "#4b5563", 34, -10, 20, 8, 4, 5), ArtShine(c, -18, -6, 5, 12, 0.6));
    },
    football(c) {
      (Pq(c, "#ef4b3f", [["moveTo", -40, 24], ["bezierCurveTo", -46, -40, 40, -44, 42, 10], ["lineTo", 30, 24]]), Pr(c, "#ffffff", -4, -30, 8, 50, 3, 4), Pl(c, [28, 6, 48, 6, 48, 24, 30, 24], 5, "#8e9aa8"), ArtShine(c, -20, -14, 6, 12, 0.5));
    },
    viking(c) {
      (Hat(c, "#8e9aa8", "#b86b2e", -30, 34, 40), Pq(c, "#fff3c4", [["moveTo", -30, 0], ["bezierCurveTo", -50, -6, -54, -30, -44, -44], ["bezierCurveTo", -40, -30, -34, -20, -24, -16]]), Pq(c, "#fff3c4", [["moveTo", 30, 0], ["bezierCurveTo", 50, -6, 54, -30, 44, -44], ["bezierCurveTo", 40, -30, 34, -20, 24, -16]]), Dots(c, CL_INK, [-16, 26, 0, 26, 16, 26], 3));
    },
    skateboard(c) {
      (Pq(c, "#ff6b3d", [["moveTo", -48, -4], ["bezierCurveTo", -50, 8, -40, 10, -30, 8], ["lineTo", 30, 8], ["bezierCurveTo", 40, 10, 50, 8, 48, -4], ["lineTo", -48, -4]]), Pc(c, "#ffd23f", -26, 18, 8, 4), Pc(c, "#ffd23f", 26, 18, 8, 4), Pl(c, [-20, 0, 20, 0], 3, "#ffffff"));
    },
    blades(c) {
      (Pq(c, "#3f7be0", [["moveTo", -30, -44], ["lineTo", 6, -44], ["lineTo", 8, -8], ["bezierCurveTo", 30, -6, 42, 2, 42, 18], ["lineTo", -34, 18]]), Pr(c, "#2b3440", -32, 16, 76, 8, 4, 4));
      for (let x of [-22, -4, 14, 32]) Pc(c, "#ffd23f", x, 32, 8, 4);
    },
    pogo(c) {
      (Pr(c, "#ef4b3f", -4, -44, 8, 70, 3, 4), Pr(c, "#2b3440", -26, -44, 52, 8, 4, 4), Pr(c, "#2b3440", -24, 0, 48, 8, 4, 4), Pq(c, null, [["moveTo", 0, 26], ["lineTo", -10, 30], ["lineTo", 10, 34], ["lineTo", -10, 38], ["lineTo", 10, 42], ["lineTo", 0, 46]], 4));
    },
    duckring(c) {
      (Pe(c, "#ffd23f", 0, 8, 48, 20), Pe(c, "#e9b10e", 0, 4, 34, 10, 0, 4), Pc(c, "#ffd23f", 38, -14, 14), Pp(c, "#ff8a3d", [48, -14, 58, -10, 48, -6], 3), Dots(c, CL_INK, [40, -18], 3));
    },
    wrap(c) {
      Pr(c, "rgba(220,240,255,0.8)", -46, -22, 92, 44, 18);
      for (let x = -32; x <= 32; x += 16) for (let y = -10; y <= 10; y += 16) Pc(c, "rgba(255,255,255,0.7)", x + (y > 0 ? 8 : 0), y, 6, 2);
    },
    armor(c) {
      (Pq(c, "#b9c6d2", [["moveTo", -44, -24], ["lineTo", 44, -24], ["bezierCurveTo", 46, 10, 30, 26, 0, 30], ["bezierCurveTo", -30, 26, -46, 10, -44, -24]]), Pl(c, [0, -24, 0, 30], 4), Pstar(c, "#ffd23f", -20, 0, 9, 3), ArtShine(c, 20, -8, 5, 12, 0.6));
    },
    iceskates(c) {
      (Pq(c, "#ffffff", [["moveTo", -30, -44], ["lineTo", 6, -44], ["lineTo", 8, -8], ["bezierCurveTo", 30, -6, 42, 2, 42, 18], ["lineTo", -34, 18]]), Pl(c, [-30, 30, 44, 30, 48, 24], 5, "#8e9aa8"), Pl(c, [-20, 18, -20, 30], 4), Pl(c, [30, 18, 30, 30], 4), Pl(c, [-30, 30, 44, 30, 48, 24], 3, CL_INK));
    },
    snowboard(c) {
      (Pq(c, "#3f7be0", [["moveTo", -48, 0], ["bezierCurveTo", -48, -12, 48, -12, 48, 0], ["bezierCurveTo", 48, 12, -48, 12, -48, 0]]), Pl(c, [-30, 0, 30, 0], 4, "#ffffff"), Pstar(c, "#ffd23f", 0, 0, 7, 3));
    },
    bouncy(c) {
      (Pe(c, "#ff7eb6", 0, 0, 48, 26), Pe(c, "#ffd23f", -22, -4, 8, 8, 0, 3), Pe(c, "#19bccc", 8, 8, 8, 8, 0, 3), Pe(c, "#7dd938", 26, -8, 8, 8, 0, 3), ArtShine(c, -26, -12, 12, 4, 0.5));
    },
    barrow(c) {
      (Pq(c, "#4fae3a", [["moveTo", -46, -20], ["lineTo", 30, -20], ["lineTo", 20, 12], ["lineTo", -36, 12]]), Pl(c, [30, -18, 50, -24], 5), Pc(c, "#2b3440", 30, 28, 14), Pc(c, "#ffd23f", 30, 28, 5, 3), Pl(c, [-30, 12, -34, 36], 5));
    },
    cart(c) {
      (Pq(c, "rgba(220,230,240,0.85)", [["moveTo", -48, -26], ["lineTo", 36, -26], ["lineTo", 28, 12], ["lineTo", -40, 12]]), Pl(c, [-30, -26, -26, 12], 3), Pl(c, [-10, -26, -8, 12], 3), Pl(c, [10, -26, 10, 12], 3), Pl(c, [-44, -8, 32, -8], 3), Pl(c, [36, -26, 50, -40], 5), Pl(c, [-40, 12, -40, 24, 28, 24], 4), Pc(c, "#2b3440", -30, 34, 7), Pc(c, "#2b3440", 22, 34, 7));
    },
    pillow(c) {
      (Pq(c, "#fff3c4", [["moveTo", -36, -30], ["bezierCurveTo", -20, -20, 20, -20, 36, -30], ["bezierCurveTo", 26, 0, 26, 0, 36, 30], ["bezierCurveTo", 20, 20, -20, 20, -36, 30], ["bezierCurveTo", -26, 0, -26, 0, -36, -30]]), Pstar(c, "#ffca28", 0, 0, 10, 3));
    },
    spikes(c) {
      (Pq(c, "#4b5563", [["moveTo", -30, -40], ["lineTo", 6, -40], ["lineTo", 8, -8], ["bezierCurveTo", 30, -6, 42, 2, 42, 18], ["lineTo", -34, 18]]), Pp(c, "#dfe7ee", [-30, 18, -24, 32, -18, 18, -10, 32, -2, 18, 6, 32, 14, 18, 22, 32, 30, 18, 38, 32, 42, 18], 4, !1));
    },
    hamster(c) {
      (Pc(c, "rgba(190,230,255,0.35)", 0, 0, 46), Pc(c, null, 0, 0, 38, 2), ArtShine(c, -22, -24, 12, 6, 0.6), Pl(c, [-40, 10, 40, 10], 2, "rgba(22,52,81,0.5)"));
    },
    bumper(c) {
      (Pq(c, "#ef3b2d", [["moveTo", -46, 14], ["lineTo", -40, -16], ["lineTo", 40, -16], ["lineTo", 46, 14]]), Pr(c, "#2b3440", -50, 10, 100, 14, 7), Pl(c, [30, -16, 30, -40], 4), Pc(c, "#ffd23f", 30, -42, 5, 3), Pstar(c, "#ffd23f", -10, -2, 9, 3));
    },
    lid(c) {
      (Pe(c, "#9fb0c0", 0, 6, 46, 18), Pe(c, "#b9c6d2", 0, 0, 46, 18), Pr(c, "#6b7c8c", -14, -22, 28, 14, 6, 5), ArtShine(c, -20, -4, 12, 4, 0.6));
    },
    goldhelmet(c) {
      (Pq(c, "#ffc93a", [["moveTo", -40, 24], ["bezierCurveTo", -46, -40, 40, -44, 42, 10], ["lineTo", 30, 24]]), Pstar(c, "#ffffff", -2, -8, 12, 3), Pl(c, [28, 6, 48, 6, 48, 24, 30, 24], 5, "#e0a800"), ArtShine(c, -22, -14, 6, 12, 0.7));
    },
    // ---------------- BOOSTS ----------------
    turbo(c) {
      (CL_ART.burrito(c), Pp(c, "#ffd23f", [-10, -44, 6, -44, -2, -30, 10, -30, -10, -8, -4, -24, -14, -24], 3));
    },
    soda(c) {
      (Pr(c, "#ef3b2d", -22, -36, 44, 76, 10), Pr(c, "#dfe7ee", -18, -44, 36, 10, 4, 4), Pr(c, "#ffffff", -22, -6, 44, 16, 2, 4), Pl(c, [-14, 2, 14, 2], 4, "#ef3b2d"), ArtShine(c, -12, -20, 3, 10, 0.6));
    },
    sodabomb(c) {
      (Bottle(c, "#58b947", "#ffffff"), Dots(c, "#ffffff", [-6, -50, 6, -56, 0, -64], 5));
    },
    fireworks(c) {
      for (let [x, col] of [[-22, "#ef3b2d"], [0, "#19bccc"], [22, "#ffca28"]]) (Pr(c, col, x - 9, -14, 18, 54, 3, 4), Pp(c, col, [x - 10, -14, x, -32, x + 10, -14], 4));
      Pr(c, "#b86b2e", -34, 18, 68, 12, 3, 4);
    },
    magnetxl(c) {
      (c.save(), c.scale(1.15, 1.15), CL_ART.magnet(c), c.restore(), Pr(c, "#7b3fa0", -18, -52, 36, 20, 8, 4), (c.fillStyle = "#fff"), (c.font = "bold 16px sans-serif"), (c.textAlign = "center"), (c.textBaseline = "middle"), c.fillText("XL", 0, -41));
    },
    eggbomb(c) {
      (Pe(c, "#fff3c4", 0, 6, 30, 38), Pl(c, [0, -32, 6, -44, 16, -48], 4), Pstar(c, "#ffca28", 18, -50, 8, 3, 6), Pp(c, "#ef3b2d", [-20, 8, -10, 0, 0, 10, 10, 0, 20, 8], 4, !1), ArtShine(c, -12, -10, 6, 12, 0.6));
    },
    dashfeather(c) {
      (CL_ART.feather(c), Pl(c, [-44, -20, -20, -20], 4, "#ffca28"), Pl(c, [-44, -8, -26, -8], 4, "#ffca28"));
    },
    banana(c) {
      (Pq(c, "#ffd23f", [["moveTo", -44, -10], ["bezierCurveTo", -30, 30, 30, 34, 46, -12], ["bezierCurveTo", 30, 10, -20, 10, -44, -10]]), Pl(c, [-44, -10, -48, -18], 5), Pq(c, "#ffe98a", [["moveTo", -30, 4], ["bezierCurveTo", -20, 10, -10, 12, 0, 14], ["lineTo", -6, 30], ["lineTo", -30, 4]], 4));
    },
    coinrain(c) {
      (Pq(c, "#dfe7ee", [["moveTo", -40, -10], ["bezierCurveTo", -50, -30, -24, -44, -14, -32], ["bezierCurveTo", -8, -50, 26, -48, 24, -30], ["bezierCurveTo", 44, -36, 50, -8, 34, -6], ["lineTo", -40, -10]]));
      for (let [x, y] of [[-26, 16], [0, 30], [24, 12], [-10, 44]]) (Pc(c, "#ffd23f", x, y, 9, 4), Pl(c, [x, y - 4, x, y + 4], 3, "#e0a800"));
    },
    clock(c) {
      (Pc(c, "#ffffff", 0, 4, 38), Pc(c, null, 0, 4, 30, 3), Pl(c, [0, 4, 0, -18], 5), Pl(c, [0, 4, 16, 12], 5), Pr(c, "#ef3b2d", -10, -46, 20, 10, 4, 4), Pc(c, "#ef3b2d", -30, -26, 8, 4), Pc(c, "#ef3b2d", 30, -26, 8, 4));
    },
    turbofan(c, t = 0) {
      (Pr(c, "#ef3b2d", -34, -34, 68, 68, 16), Pc(c, "#2b3440", 0, 0, 26));
      for (let i = 0; i < 4; i++) {
        let a = t * 30 + (i * Math.PI) / 2;
        Pe(c, "#dfe7ee", Math.cos(a) * 13, Math.sin(a) * 13, 13, 6, a, 3);
      }
      Pc(c, "#ffd23f", 0, 0, 6, 3);
    },
    coil(c) {
      Pq(c, null, [["moveTo", -30, 40], ["lineTo", 30, 30], ["lineTo", -30, 20], ["lineTo", 30, 10], ["lineTo", -30, 0], ["lineTo", 30, -10], ["lineTo", -30, -20], ["lineTo", 30, -30], ["lineTo", -30, -40]], 9);
      Pl(c, [-30, 40, 30, 30, -30, 20, 30, 10, -30, 0, 30, -10, -30, -20, 30, -30, -30, -40], 5, "#b9c6d2");
    },
    rocketskates(c) {
      (CL_ART.skates(c), Pp(c, "#ff8a3d", [-36, -10, -52, -4, -36, 2], 3), Pr(c, "#ef3b2d", -40, -20, 14, 26, 4, 4));
    },
    bees(c, t = 0) {
      for (let i = 0; i < 3; i++) (c.save(), c.translate(-24 + i * 24, 10 * Math.sin(t * 8 + i * 2) - (i % 2) * 18), c.scale(0.55, 0.55), CL_ART.bee(c, t + i), c.restore());
    },
    bee(c, t = 0) {
      (Pe(c, "rgba(255,255,255,0.8)", -6, -22, 14, 10, -0.5 + 0.4 * Math.sin(t * 40), 4), Pe(c, "#ffd23f", 0, 0, 30, 20), (c.fillStyle = CL_INK), c.fillRect(-10, -18, 7, 36), c.fillRect(6, -18, 7, 36), Pe(c, null, 0, 0, 30, 20), Dots(c, CL_INK, [22, -4], 3));
    },
    bolt(c) {
      Pp(c, "#ffd23f", [10, -48, -26, 4, -2, 4, -12, 48, 28, -8, 4, -8, 18, -48]);
    },
    spacejet(c) {
      (Pr(c, "#dfe7ee", -26, -40, 52, 70, 16), Pc(c, "#5fd3ef", 0, -12, 12), Pp(c, "#7b3fa0", [-26, 10, -40, 34, -26, 30]), Pp(c, "#7b3fa0", [26, 10, 40, 34, 26, 30]), Pr(c, "#4b5563", -16, 30, 32, 12, 4, 4), Pstar(c, "#ffd23f", 0, 14, 7, 3));
    },
    shield(c) {
      (Pc(c, "rgba(120,220,255,0.35)", 0, 0, 44), Pc(c, null, 0, 0, 36, 2), ArtShine(c, -20, -22, 12, 6, 0.8), Pstar(c, "#ffffff", 16, 16, 6, 2));
    },
    goldrush(c) {
      for (let [x, y] of [[-20, 16], [16, 18], [-2, -4], [22, -12], [-24, -14]]) (Pc(c, "#ffd23f", x, y, 15, 4), Pstar(c, "#ffef9a", x, y, 7, 2));
      Pstar(c, "#ffffff", 30, -36, 8, 2, 4, 0.3);
    },
    airhorn(c) {
      (Pr(c, "#ef3b2d", -38, -6, 30, 40, 8), Pq(c, "#dfe7ee", [["moveTo", -14, 0], ["lineTo", 34, -26], ["lineTo", 34, 26], ["lineTo", -14, 10]]), Pe(c, "#b9c6d2", 34, 0, 6, 26), Pr(c, "#2b3440", -32, -16, 18, 12, 4, 4));
    },
    nukechili(c) {
      (CL_ART.chili(c), Pc(c, "#ffd23f", -2, 8, 12, 3), (c.fillStyle = CL_INK));
      for (let a = 0; a < 3; a++) (c.beginPath(), c.moveTo(-2, 8), c.arc(-2, 8, 10, a * 2.094, a * 2.094 + 1), c.fill());
    },
    // ---------------- STYLE ----------------
    shades(c) {
      (Pl(c, [-46, -8, 46, -8], 6), Pq(c, "#2b3440", [["moveTo", -44, -10], ["lineTo", -6, -10], ["bezierCurveTo", -6, 14, -40, 16, -44, -10]]), Pq(c, "#2b3440", [["moveTo", 6, -10], ["lineTo", 44, -10], ["bezierCurveTo", 42, 16, 8, 14, 6, -10]]), ArtShine(c, -30, -2, 6, 3, 0.6), ArtShine(c, 20, -2, 6, 3, 0.6));
    },
    piratehat(c) {
      (Pq(c, "#2b3440", [["moveTo", -48, 24], ["bezierCurveTo", -40, -10, -20, -26, 0, -26], ["bezierCurveTo", 20, -26, 40, -10, 48, 24], ["bezierCurveTo", 20, 14, -20, 14, -48, 24]]), Pc(c, "#ffffff", 0, -2, 9, 3), Pl(c, [-6, 10, 6, 14], 3, "#ffffff"), Pl(c, [6, 10, -6, 14], 3, "#ffffff"), Pl(c, [-40, 18, 40, 18], 3, "#ffd23f"));
    },
    tophat(c) {
      (Pr(c, "#2b3440", -24, -40, 48, 64, 4), Pr(c, "#ef3b2d", -24, 6, 48, 10, 2, 4), Pe(c, "#2b3440", 0, 26, 42, 8));
    },
    crown(c) {
      (Pp(c, "#ffc93a", [-38, 24, -42, -24, -20, 0, 0, -32, 20, 0, 42, -24, 38, 24]), Dots(c, "#ef3b2d", [-20, 12, 20, 12], 5), Dots(c, "#19bccc", [0, 10], 6), Dots(c, "#ffffff", [-42, -24, 0, -32, 42, -24], 4));
    },
    chefhat(c) {
      (Pq(c, "#ffffff", [["moveTo", -24, 24], ["lineTo", -24, -6], ["bezierCurveTo", -48, -10, -40, -44, -16, -36], ["bezierCurveTo", -10, -54, 10, -54, 16, -36], ["bezierCurveTo", 40, -44, 48, -10, 24, -6], ["lineTo", 24, 24]]), Pl(c, [-24, 10, 24, 10], 3));
    },
    cowboy(c) {
      (Pq(c, "#b86b2e", [["moveTo", -26, 20], ["bezierCurveTo", -30, -30, -6, -24, 0, -14], ["bezierCurveTo", 6, -24, 30, -30, 26, 20]]), Pq(c, "#9b5a24", [["moveTo", -50, 10], ["bezierCurveTo", -40, 30, 40, 30, 50, 10], ["bezierCurveTo", 30, 20, -30, 20, -50, 10]]), Pl(c, [-26, 10, 26, 10], 4, "#ffd23f"));
    },
    partyhat(c) {
      (Pp(c, "#b06ad6", [-26, 26, 0, -40, 26, 26]), Dots(c, "#ffd23f", [-6, 10, 8, -6, -2, -18, 10, 16], 4), Pc(c, "#ff7eb6", 0, -42, 8, 4), Pe(c, "#7b3fa0", 0, 26, 28, 5, 0, 4));
    },
    clownnose(c) {
      (Pc(c, "#ef3b2d", 0, 0, 36), ArtShine(c, -12, -14, 10, 6, 0.7));
    },
    bandana(c) {
      (Pq(c, "#ef3b2d", [["moveTo", -44, -14], ["bezierCurveTo", -10, -4, 10, -4, 44, -14], ["lineTo", 0, 34]]), Dots(c, "#ffffff", [-20, -4, 0, 2, 20, -4, -8, 14, 8, 14, 0, 24], 3), Pp(c, "#ef3b2d", [-44, -14, -50, -30, -36, -18], 4));
    },
    supercape(c) {
      (Pq(c, "#3f7be0", [["moveTo", -24, -42], ["lineTo", 24, -42], ["bezierCurveTo", 30, 0, 44, 30, 40, 46], ["bezierCurveTo", 14, 36, -14, 52, -40, 44], ["bezierCurveTo", -34, 20, -30, -10, -24, -42]]), Pr(c, "#ef3b2d", -30, -48, 60, 12, 6, 5), Pstar(c, "#ffd23f", 2, 4, 14, 3));
    },
    ninja(c) {
      (Pr(c, "#2b3440", -48, -16, 96, 28, 12), Pe(c, "#ffffff", -18, -2, 12, 6, 0.15, 3), Pe(c, "#ffffff", 18, -2, 12, 6, -0.15, 3), Dots(c, CL_INK, [-16, -2, 16, -2], 3), Pp(c, "#2b3440", [-46, -4, -60, -20, -56, 6], 4));
    },
    santahat(c) {
      (Pq(c, "#e5332a", [["moveTo", -34, 22], ["bezierCurveTo", -30, -30, 20, -44, 44, -20], ["bezierCurveTo", 30, -20, 24, -10, 34, 22]]), Pr(c, "#ffffff", -40, 14, 80, 16, 8, 5), Pc(c, "#ffffff", 44, -20, 10, 5));
    },
    lei(c) {
      for (let i = 0; i < 9; i++) {
        let a = 0.3 + (i * (Math.PI - 0.6)) / 8,
          x = Math.cos(a) * 42,
          y = -30 + Math.sin(a) * 42;
        (Pc(c, ["#ff7eb6", "#ffd23f", "#ff6b3d"][i % 3], x, y, 10, 3), Dots(c, "#ffffff", [x, y], 3));
      }
    },
    tutu(c) {
      (Pq(c, "#ffb3d6", [["moveTo", -30, -10], ["lineTo", 30, -10], ["lineTo", 50, 14], ["lineTo", 36, 10], ["lineTo", 28, 20], ["lineTo", 14, 12], ["lineTo", 0, 22], ["lineTo", -14, 12], ["lineTo", -28, 20], ["lineTo", -36, 10], ["lineTo", -50, 14]]), Pr(c, "#ff7eb6", -32, -16, 64, 10, 5, 4));
    },
    bow(c) {
      (Pq(c, "#ff4d8a", [["moveTo", -6, -4], ["bezierCurveTo", -40, -36, -50, 20, -6, 4]]), Pq(c, "#ff4d8a", [["moveTo", 6, -4], ["bezierCurveTo", 40, -36, 50, 20, 6, 4]]), Pc(c, "#d92a6a", 0, 0, 9, 4), Dots(c, "#ffffff", [-24, -8, 24, -8], 4));
    },
    goldteeth(c) {
      (Pr(c, "#ffc93a", -36, -14, 72, 28, 8), Pl(c, [-12, -14, -12, 14], 3), Pl(c, [12, -14, 12, 14], 3), Pl(c, [-36, 0, 36, 0], 3), ArtShine(c, -24, -6, 6, 3, 0.9), Pstar(c, "#ffffff", 26, -20, 6, 2, 4, 0.3));
    },
    rainbowwings(c) {
      let A = ["#ef3b2d", "#ff8a3d", "#ffd23f", "#7dd938", "#3f7be0", "#b06ad6"];
      for (let i = 0; i < 6; i++) Pq(c, A[i], [["moveTo", 30, 20], ["bezierCurveTo", 0, -30 + i * 8, -30, -44 + i * 10, -48 + i * 4, -40 + i * 12], ["bezierCurveTo", -20, -20 + i * 8, 0, 10 + i * 2, 30, 20]], 3);
    },
    wizardhat(c) {
      (Pq(c, "#3b3f9e", [["moveTo", -28, 22], ["lineTo", 0, -36], ["bezierCurveTo", 10, -52, 30, -46, 34, -40], ["bezierCurveTo", 20, -40, 14, -36, 10, -22], ["lineTo", 28, 22]]), Pe(c, "#3b3f9e", 0, 24, 46, 8), Pstar(c, "#ffd23f", -6, 0, 8, 3), Pstar(c, "#ffd23f", 10, -16, 5, 2));
    },
    monocle(c) {
      (Pc(c, "rgba(200,240,255,0.5)", 0, 0, 30, 7), Pc(c, null, 0, 0, 30, 4), (c.strokeStyle = "#ffc93a"), (c.lineWidth = 4), c.beginPath(), c.arc(0, 0, 30, 0, 6.2832), c.stroke(), Pq(c, null, [["moveTo", 26, 16], ["bezierCurveTo", 40, 40, 20, 50, 30, 60]], 3), ArtShine(c, -10, -10, 8, 4, 0.8));
    },
    disco(c) {
      (CL_ART.chain(c), Pc(c, "#b9c6d2", 0, 18, 20, 5));
      for (let x = -12; x <= 12; x += 8) Pl(c, [x, 0, x, 36], 2, "#6b7c8c");
      (Pl(c, [-18, 10, 18, 10], 2, "#6b7c8c"), Pl(c, [-18, 26, 18, 26], 2, "#6b7c8c"), ArtShine(c, -6, 10, 5, 4, 0.9));
    },
    // ---------------- obstacles ----------------
    trashcan(c, t = 0) {
      (Pq(c, "#7d8a9c", [["moveTo", -30, -30], ["lineTo", 30, -30], ["lineTo", 24, 44], ["lineTo", -24, 44]]), Pl(c, [-12, -22, -10, 38], 3), Pl(c, [12, -22, 10, 38], 3), Pe(c, "#9fb0c0", 0, -32, 36, 9), Pr(c, "#6b7c8c", -10, -48, 20, 10, 4, 4), Pq(c, "#7dd938", [["moveTo", 24, -36], ["bezierCurveTo", 30, -46, 40, -40, 36, -32]], 3));
    },
    combine(c, t = 0) {
      (Pr(c, "#ef3b2d", -30, -32, 70, 44, 8), Pr(c, "#bfe6ff", 6, -26, 24, 18, 3, 4), Pr(c, "#ef3b2d", -10, -46, 6, 16, 2, 4), Pr(c, "#e6c25a", -50, 6, 22, 20, 4, 4));
      for (let i = 0; i < 4; i++) Pl(c, [-50, 9 + i * 5, -28, 9 + i * 5 + 2 * Math.sin(t * 20 + i)], 2);
      (Pc(c, "#2b3440", 20, 26, 16), Pc(c, "#ffd23f", 20, 26, 6, 3), Pc(c, "#2b3440", -16, 30, 11), Pc(c, "#ffd23f", -16, 30, 4, 3));
    },
    flock(c, t = 0) {
      for (let [x, y, s] of [[-24, 4, 1], [10, -12, 0.85], [26, 14, 0.7]]) {
        let w = Math.sin(t * 12 + x) * 12 * s;
        (Pe(c, "#9aa7b8", x, y, 12 * s, 8 * s, 0, 4), Pc(c, "#9aa7b8", x + 11 * s, y - 5 * s, 6 * s, 3), Pp(c, "#7d8a9c", [x - 4 * s, y, x - 14 * s, y - 14 * s - w, x + 4 * s, y - 2 * s], 3), Pp(c, "#ffb03b", [x + 16 * s, y - 6 * s, x + 22 * s, y - 4 * s, x + 16 * s, y - 2 * s], 2));
      }
    },
    hydrant(c) {
      (Pr(c, "#ef3b2d", -18, -26, 36, 66, 8), Pq(c, "#ef3b2d", [["moveTo", -20, -24], ["bezierCurveTo", -20, -48, 20, -48, 20, -24]]), Pr(c, "#c2261f", -30, -10, 60, 14, 6, 4), Pr(c, "#c2261f", -24, 36, 48, 10, 4, 4), Pc(c, "#ffd23f", 0, -42, 5, 3), ArtShine(c, -8, 10, 3, 12, 0.5));
    },
    snowman(c) {
      (Pc(c, "#ffffff", 0, 22, 26), Pc(c, "#ffffff", 0, -14, 18), Pp(c, "#ff8a3d", [4, -14, 26, -10, 4, -8], 3), Dots(c, CL_INK, [-6, -20, 6, -20, 0, 10, 0, 22, 0, 34], 3), Pr(c, "#2b3440", -14, -46, 28, 16, 2, 4), Pr(c, "#2b3440", -20, -32, 40, 5, 2, 3), Pl(c, [-20, 4, -40, -10], 4, "#8a5a2b"), Pl(c, [20, 4, 40, -12], 4, "#8a5a2b"));
    },
    sandcastle(c) {
      (Pp(c, "#e6c25a", [-44, 44, -44, -4, -34, -4, -34, -12, -24, -12, -24, -4, -14, -4, -14, -24, -4, -24, -4, -32, 6, -32, 6, -24, 16, -24, 16, -4, 26, -4, 26, -12, 36, -12, 36, -4, 44, -4, 44, 44]), Pr(c, "#c99a2e", -6, 20, 12, 24, 6, 4), Pl(c, [0, -32, 0, -48], 3), Pp(c, "#ef3b2d", [0, -48, 14, -44, 0, -40], 3));
    },
    beachball(c, t = 0) {
      (c.save(), c.rotate(t * 2), Pc(c, "#ffffff", 0, 0, 44));
      for (let [a, col] of [[0, "#ef3b2d"], [2.094, "#3f7be0"], [4.189, "#ffd23f"]]) Pq(c, col, [["moveTo", 0, 0], ["arc", 0, 0, 44, a, a + 1.05]], 4);
      (Pc(c, "#ffffff", 0, 0, 8, 3), c.restore(), ArtShine(c, -16, -18, 10, 6, 0.6));
    },
    cog(c, t = 0) {
      (c.save(), c.rotate(t * 1.2));
      ArtPath(c, "#b86b2e", (c) => {
        for (let i = 0; i < 24; i++) {
          let a = (i * Math.PI) / 12,
            r = i % 2 ? 36 : 46;
          (c.lineTo(Math.cos(a - 0.12) * r, Math.sin(a - 0.12) * r), c.lineTo(Math.cos(a + 0.12) * r, Math.sin(a + 0.12) * r));
        }
        c.closePath();
      });
      (Pc(c, "#7a4a1e", 0, 0, 14), Pc(c, "#ffc93a", 0, 0, 6, 3), c.restore());
    },
    pipe(c, t = 0) {
      (Pr(c, "#9b6a35", -16, -40, 32, 88, 4), Pr(c, "#c98b3c", -22, -48, 44, 14, 4), Pr(c, "#c98b3c", -22, 4, 44, 10, 3, 4), Dots(c, "#ffc93a", [-14, -41, 14, -41, -14, 9, 14, 9], 3));
      for (let i = 0; i < 3; i++) Pc(c, "rgba(255,255,255,0.7)", 6 * Math.sin(t * 3 + i * 2), -56 - ((t * 30 + i * 12) % 36), 7 + i * 2, 2);
    },
    vent(c, t = 0) {
      (Pr(c, "#6b7c8c", -40, 20, 80, 24, 6), Pr(c, "#2b3440", -30, 14, 60, 10, 4, 4));
      for (let i = 0; i < 4; i++) {
        let y = 6 - ((t * 60 + i * 16) % 64);
        Pc(c, "rgba(255,255,255,0.75)", -16 + i * 10 + 4 * Math.sin(t * 5 + i), y, 10 + (6 - y / 10), 2);
      }
    },
    asteroid(c, t = 0) {
      (c.save(), c.rotate(t * 0.8), Pp(c, "#8a7a6a", [-40, -6, -26, -34, 6, -40, 36, -22, 42, 10, 22, 38, -14, 40, -38, 22]), Pc(c, "#6b5d4f", -10, -10, 9, 3), Pc(c, "#6b5d4f", 16, 14, 7, 3), Pc(c, "#6b5d4f", -18, 20, 5, 3), c.restore());
    },
    ufo(c, t = 0) {
      (Pq(c, "#bfe6ff", [["moveTo", -22, -2], ["bezierCurveTo", -22, -34, 22, -34, 22, -2]]), Pe(c, "#9fb0c0", 0, 4, 48, 14), Dots(c, ["#ffd23f", "#ef3b2d"][Math.floor(t * 4) % 2], [-30, 6, 0, 10, 30, 6], 4), Pc(c, "#7dd938", 0, -14, 8, 3), Dots(c, CL_INK, [-3, -16, 3, -16], 2));
    },
    whirlwind(c, t = 0) {
      for (let i = 0; i < 6; i++) {
        let y = -40 + i * 15,
          r = 40 - i * 6;
        Pe(c, "rgba(210,235,245,0.75)", 4 * Math.sin(t * 8 + i), y, r, 6, 0.05 * Math.sin(t * 6 + i), 4);
      }
      Pl(c, [-20 + 6 * Math.sin(t * 9), -30, 20 + 6 * Math.sin(t * 9), -30], 3, "#ffffff");
    },
    crackerpants(c, t = 0) {
      (Pq(c, "#3f7be0", [["moveTo", -36, -24], ["lineTo", 36, -24], ["lineTo", 40, 30], ["lineTo", 6, 30], ["lineTo", 0, 6], ["lineTo", -6, 30], ["lineTo", -40, 30]]), Pr(c, "#2b5fb8", -38, -30, 76, 10, 4, 5));
      for (let x of [-24, -10]) (Pr(c, "#ef3b2d", x - 5, -50, 10, 26, 3, 4), Pstar(c, "#ffd23f", x, -54, 5 + 2 * Math.sin(t * 20 + x), 2, 6));
    },
    gassypants(c) {
      (Pq(c, "#7dd938", [["moveTo", -36, -24], ["lineTo", 36, -24], ["lineTo", 40, 30], ["lineTo", 6, 30], ["lineTo", 0, 6], ["lineTo", -6, 30], ["lineTo", -40, 30]]), Pr(c, "#4fae3a", -38, -30, 76, 10, 4, 5), Dots(c, "#b6e35a", [-46, 0, -54, -12, -50, 14], 7));
    },
    turbopants(c) {
      (Pq(c, "#b06ad6", [["moveTo", -36, -24], ["lineTo", 36, -24], ["lineTo", 40, 30], ["lineTo", 6, 30], ["lineTo", 0, 6], ["lineTo", -6, 30], ["lineTo", -40, 30]]), Pr(c, "#7b3fa0", -38, -30, 76, 10, 4, 5), Pp(c, "#ffd23f", [-6, -18, 8, -18, 0, -4, 10, -4, -8, 20, -2, 2, -12, 2], 3));
    },
    hardhat(c) {
      (Pq(c, "#ffca28", [["moveTo", -40, 22], ["bezierCurveTo", -40, -34, 40, -34, 40, 22]]), Pr(c, "#e0a800", -48, 16, 96, 12, 6), Pr(c, "#e0a800", -6, -30, 12, 46, 4, 4), ArtShine(c, -20, -6, 6, 10, 0.6));
    },
    steelhelm(c) {
      (Pq(c, "#b9c6d2", [["moveTo", -40, 24], ["bezierCurveTo", -44, -40, 44, -40, 40, 24]]), Pr(c, "#2b3440", -30, 0, 60, 8, 3, 3), Pl(c, [0, -30, 0, 24], 4), Dots(c, "#6b7c8c", [-30, 16, 30, 16, -34, -4, 34, -4], 3), ArtShine(c, -18, -14, 6, 10, 0.7));
    },
    beaniecopter(c, t = 0) {
      (Pq(c, "#ef3b2d", [["moveTo", -38, 22], ["bezierCurveTo", -38, -30, 38, -30, 38, 22]]), Pr(c, "#ffffff", -40, 14, 80, 12, 6, 5), Pq(c, "#ffd23f", [["moveTo", -10, -14], ["bezierCurveTo", -10, -22, 10, -22, 10, -14]], 3), Pr(c, "#8e9aa8", -3, -32, 6, 14, 2, 3));
      let A = Math.cos(t * 26);
      Pr(c, "#19bccc", -40 * Math.abs(A), -38, 80 * Math.abs(A) + 2, 7, 3, 3);
    },
    manhole(c) {
      (Pe(c, "#1c1c24", 0, 14, 40, 12), Pe(c, null, 0, 14, 40, 12, 0, 5), (c.save(), c.translate(30, -10), c.rotate(-0.9), Pe(c, "#7d8a9c", 0, 0, 30, 9), Pl(c, [-18, 0, 18, 0], 3), Pl(c, [-12, -5, 12, -5], 2), Pl(c, [-12, 5, 12, 5], 2), c.restore()), Pp(c, "#ffd23f", [-46, -26, -30, -46, -14, -26], 4), Pl(c, [-30, -38, -30, -32], 3), Dots(c, CL_INK, [-30, -29], 2));
    },
    superpad(c, t = 0) {
      (Pl(c, [-34, 10, -40, 40], 7), Pl(c, [34, 10, 40, 40], 7), Pl(c, [0, 14, 0, 40], 7), Pe(c, "#ffc93a", 0, 4, 48, 14), Pe(c, "#df8310", 0, 2, 38, 8, 0, 3), Pstar(c, "#ffffff", 0, -24 - 4 * Math.sin(t * 6), 10, 3), ArtShine(c, -16, 0, 12, 3, 0.5));
    },
    dynamite(c, t = 0) {
      for (let x of [-20, 0, 20]) (Pr(c, "#ef3b2d", x - 9, -20, 18, 58, 4, 5), Pl(c, [x - 9, -10, x + 9, -10], 3, "#ffd8c8"));
      (Pr(c, "#8a5a2b", -32, 8, 64, 10, 3, 4), Pq(c, null, [["moveTo", 0, -20], ["bezierCurveTo", 6, -34, 18, -32, 22, -44]], 4), Pstar(c, "#ffd23f", 24, -46, 8 + 2 * Math.sin(t * 20), 3, 6));
    },
    // ---------------- rewards, icons and worlds ----------------
    gem(c) {
      (Pp(c, "#b06ad6", [-30, -14, -16, -32, 16, -32, 30, -14, 0, 34]), Pp(c, "#d59bf2", [-30, -14, 30, -14, 0, 34], 4), Pp(c, "#e9c6ff", [-16, -32, 0, -14, 16, -32], 3), ArtShine(c, -12, -20, 6, 3, 0.9));
    },
    heart(c) {
      (Pq(c, "#ff4d6d", [["moveTo", 0, 38], ["bezierCurveTo", -60, 0, -40, -50, 0, -22], ["bezierCurveTo", 40, -50, 60, 0, 0, 38]]), ArtShine(c, -20, -18, 8, 5, 0.7));
    },
    gift(c) {
      (Pr(c, "#ff7eb6", -36, -10, 72, 52, 6), Pr(c, "#ff4d8a", -42, -24, 84, 18, 5), Pr(c, "#ffd23f", -7, -24, 14, 66, 2, 4), Pq(c, "#ffd23f", [["moveTo", 0, -24], ["bezierCurveTo", -30, -50, -40, -24, 0, -24]], 4), Pq(c, "#ffd23f", [["moveTo", 0, -24], ["bezierCurveTo", 30, -50, 40, -24, 0, -24]], 4));
    },
    globe(c) {
      (Pc(c, "#3f9be0", 0, 0, 40), Pq(c, "#7dd938", [["moveTo", -26, -24], ["bezierCurveTo", -6, -30, 0, -10, -12, -2], ["bezierCurveTo", -20, 6, -30, 0, -34, -10]], 4), Pq(c, "#7dd938", [["moveTo", 8, 6], ["bezierCurveTo", 30, 0, 36, 18, 20, 30], ["bezierCurveTo", 10, 36, 4, 20, 8, 6]], 4), Pq(c, "#7dd938", [["moveTo", 10, -34], ["bezierCurveTo", 24, -32, 30, -20, 22, -14], ["bezierCurveTo", 12, -18, 8, -28, 10, -34]], 4), ArtShine(c, -16, -20, 8, 5, 0.5));
    },
    calendar(c) {
      (Pr(c, "#ffffff", -36, -30, 72, 66, 8), Pr(c, "#ef3b2d", -36, -30, 72, 20, 6), Pl(c, [-18, -40, -18, -24], 6), Pl(c, [18, -40, 18, -24], 6), Pstar(c, "#ffd23f", 0, 12, 16, 3));
    },
    trophy(c) {
      (Pq(c, "#ffc93a", [["moveTo", -28, -34], ["lineTo", 28, -34], ["bezierCurveTo", 28, 0, 14, 12, 0, 12], ["bezierCurveTo", -14, 12, -28, 0, -28, -34]]), Pq(c, null, [["moveTo", -28, -24], ["bezierCurveTo", -48, -24, -44, 2, -20, 2]], 5), Pq(c, null, [["moveTo", 28, -24], ["bezierCurveTo", 48, -24, 44, 2, 20, 2]], 5), Pr(c, "#ffc93a", -6, 10, 12, 16, 2, 4), Pr(c, "#b86b2e", -22, 24, 44, 14, 4), Pstar(c, "#fff3b0", 0, -16, 9, 3));
    },
    w0(c) {
      (Pp(c, "#e5332a", [-30, 30, -30, -6, 0, -30, 30, -6, 30, 30]), Pr(c, "#ffffff", -10, 6, 20, 24, 2, 4), Pl(c, [-10, 6, 10, 30], 3), Pl(c, [10, 6, -10, 30], 3), Pp(c, "#8a3a2a", [-36, -2, 0, -36, 36, -2, 30, -6, 0, -30, -30, -6], 4));
    },
    w1(c) {
      (Pr(c, "#7d8a9c", -40, -10, 24, 46, 2), Pr(c, "#9fb0c0", -14, -40, 28, 76, 2), Pr(c, "#6b7c8c", 16, -20, 24, 56, 2));
      for (let y = -30; y < 30; y += 12) Dots(c, "#ffe98a", [-6, y, 6, y], 3);
    },
    w2(c) {
      (Pp(c, "#dbe9f6", [-46, 36, -10, -30, 26, 36]), Pp(c, "#ffffff", [-22, -8, -10, -30, 2, -8, -4, -2, -10, -8, -16, -2], 3), Pp(c, "#c9d9ea", [0, 36, 26, -10, 50, 36], 5), c.save(), c.translate(-20, 12), c.scale(0.5, 0.5), CL_ART.snowman(c), c.restore());
    },
    w3(c) {
      (Pq(c, "#3fb6e8", [["moveTo", -46, 20], ["bezierCurveTo", -20, 10, 20, 30, 46, 20], ["lineTo", 46, 40], ["lineTo", -46, 40]]), Pq(c, null, [["moveTo", 10, 30], ["bezierCurveTo", 14, 0, 10, -20, 0, -30]], 6), Pq(c, "#58b947", [["moveTo", 0, -30], ["bezierCurveTo", -20, -40, -40, -30, -44, -16], ["bezierCurveTo", -26, -26, -14, -26, 0, -30], ["bezierCurveTo", 20, -44, 40, -36, 44, -20], ["bezierCurveTo", 26, -30, 14, -30, 0, -30]], 4), Pc(c, "#ffd23f", 30, -2, 10, 3));
    },
    w4(c, t = 0) {
      (c.save(), c.translate(-12, 6), c.scale(0.6, 0.6), CL_ART.cog(c, t), c.restore(), c.save(), c.translate(22, -14), c.scale(0.4, 0.4), CL_ART.cog(c, -t * 1.5), c.restore(), Pr(c, "#9b6a35", 26, 4, 14, 36, 2, 4));
    },
    w5(c, t = 0) {
      (Pc(c, "#ff9c5b", -14, 4, 28), Pe(c, null, -14, 4, 46, 10, -0.3, 5), Pe(c, "#ffd0a8", -14, 4, 46, 10, -0.3, 0), Pstar(c, "#ffffff", 30, -26, 6, 2, 4, 0.3), Pstar(c, "#ffffff", 34, 20, 4, 2, 4, 0.3), Pstar(c, "#ffffff", -40, -30, 5, 2, 4, 0.3));
    },
  });
  // Background paintings for the worlds (the farm keeps its original painting)
  function CL_SkyCanvas(A, W, H) {
    let c = document.createElement("canvas");
    ((c.width = W), (c.height = H));
    let g = c.getContext("2d"),
      w = CL_WORLDS[A],
      rnd = ((s) => () => ((s = (s * 16807) % 2147483647), s / 2147483647))(A * 9973 + 7),
      grad = g.createLinearGradient(0, 0, 0, H);
    (grad.addColorStop(0, w.sky[0]), grad.addColorStop(0.75, w.sky[1]), (g.fillStyle = grad), g.fillRect(0, 0, W, H));
    let hill = (y, amp, col, n = 4) => {
      ((g.fillStyle = col), g.beginPath(), g.moveTo(0, H));
      for (let x = 0; x <= W; x += 16) g.lineTo(x, y + amp * Math.sin((x / W) * Math.PI * n + A) + amp * 0.4 * Math.sin((x / W) * Math.PI * n * 2.7));
      (g.lineTo(W, H), g.fill());
    };
    let cloud = (x, y, s, col) => {
      g.fillStyle = col;
      for (let [dx, dy, r] of [[0, 0, 40], [40, -14, 50], [90, 0, 40], [46, 10, 44]]) (g.beginPath(), g.arc(x + dx * s, y + dy * s, r * s, 0, 6.2832), g.fill());
    };
    if (A == 1) {
      for (let i = 0; i < 5; i++) cloud(rnd() * W, 60 + rnd() * 200, 0.6 + rnd() * 0.6, "rgba(255,255,255,0.8)");
      for (let k = 0; k < 2; k++)
        for (let x = -20; x < W; ) {
          let bw = 60 + rnd() * 90,
            bh = (k ? 180 : 300) + rnd() * (k ? 200 : 260),
            y = H * 0.82 - bh;
          ((g.fillStyle = k ? "#7f8fa8" : "#a9b6c9"), g.fillRect(x, y, bw, bh + 200), (g.fillStyle = k ? "#ffe9a0" : "#d9e3ef"));
          for (let wy = y + 16; wy < H * 0.8; wy += 26) for (let wx = x + 10; wx < x + bw - 14; wx += 20) rnd() < 0.6 && g.fillRect(wx, wy, 10, 14);
          x += bw + 6 + rnd() * 20;
        }
      hill(H * 0.86, 4, "#6b7c8c", 2);
    } else if (A == 2) {
      for (let i = 0; i < 4; i++) cloud(rnd() * W, 60 + rnd() * 160, 0.7 + rnd() * 0.5, "rgba(255,255,255,0.85)");
      ((g.fillStyle = "#c9d9ea"), g.beginPath(), g.moveTo(0, H * 0.75));
      for (let x = 0; x <= W; x += W / 7) (g.lineTo(x + W / 14, H * (0.3 + 0.15 * rnd())), g.lineTo(x + W / 7, H * 0.72));
      (g.lineTo(W, H), g.lineTo(0, H), g.fill(), hill(H * 0.74, 22, "#e8f1fb", 3), hill(H * 0.84, 14, "#ffffff", 5));
      g.fillStyle = "#ffffff";
      for (let i = 0; i < 160; i++) (g.beginPath(), g.arc(rnd() * W, rnd() * H * 0.8, 2 + rnd() * 3, 0, 6.2832), g.fill());
    } else if (A == 3) {
      ((g.fillStyle = "#fff6b0"), g.beginPath(), g.arc(W * 0.78, H * 0.22, 70, 0, 6.2832), g.fill());
      for (let i = 0; i < 4; i++) cloud(rnd() * W, 60 + rnd() * 160, 0.6 + rnd() * 0.5, "rgba(255,255,255,0.85)");
      ((g.fillStyle = "#1e9bd6"), g.fillRect(0, H * 0.62, W, H), (g.fillStyle = "rgba(255,255,255,0.5)"));
      for (let i = 0; i < 40; i++) g.fillRect(rnd() * W, H * (0.64 + rnd() * 0.12), 30 + rnd() * 50, 3);
      hill(H * 0.8, 10, "#f3dc9a", 3);
      for (let i = 0; i < 6; i++) {
        let x = rnd() * W,
          y = H * 0.8;
        ((g.strokeStyle = "#8a5a2b"), (g.lineWidth = 10), g.beginPath(), g.moveTo(x, y), g.quadraticCurveTo(x + 20, y - 80, x + 6, y - 150), g.stroke(), (g.fillStyle = "#3fae4a"));
        for (let k = 0; k < 5; k++) (g.beginPath(), g.ellipse(x + 6 + Math.cos(k * 1.3) * 40, y - 150 + Math.sin(k * 1.3) * 10, 50, 14, k * 1.3, 0, 6.2832), g.fill());
      }
    } else if (A == 4) {
      for (let i = 0; i < 10; i++) {
        let x = rnd() * W,
          h = 200 + rnd() * 300;
        ((g.fillStyle = "#5a4030"), g.fillRect(x, H * 0.8 - h, 40 + rnd() * 30, h + 200), (g.fillStyle = "rgba(255,255,255,0.35)"));
        for (let k = 0; k < 4; k++) (g.beginPath(), g.arc(x + 30 + k * 18, H * 0.8 - h - 30 - k * 40, 26 + k * 10, 0, 6.2832), g.fill());
      }
      for (let i = 0; i < 6; i++) {
        let x = rnd() * W,
          y = H * (0.45 + rnd() * 0.3),
          r = 50 + rnd() * 80;
        ((g.fillStyle = "#8a5a2b"), g.beginPath());
        for (let k = 0; k < 24; k++) {
          let a = (k * Math.PI) / 12,
            q = k % 2 ? r : r * 0.82;
          g.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q);
        }
        (g.fill(), (g.fillStyle = "#5a4030"), g.beginPath(), g.arc(x, y, r * 0.35, 0, 6.2832), g.fill());
      }
      hill(H * 0.84, 6, "#4a3424", 2);
    } else if (A == 5) {
      g.fillStyle = "#ffffff";
      for (let i = 0; i < 300; i++) (g.globalAlpha = 0.4 + 0.6 * rnd(), g.beginPath(), g.arc(rnd() * W, rnd() * H * 0.85, 1 + rnd() * 2.2, 0, 6.2832), g.fill());
      ((g.globalAlpha = 1), (g.fillStyle = "#ff9c5b"), g.beginPath(), g.arc(W * 0.72, H * 0.3, 110, 0, 6.2832), g.fill(), (g.strokeStyle = "#ffd0a8"), (g.lineWidth = 14), g.beginPath(), g.ellipse(W * 0.72, H * 0.3, 190, 34, -0.3, 0, 6.2832), g.stroke(), (g.fillStyle = "#bfe6ff"), g.beginPath(), g.arc(W * 0.2, H * 0.2, 40, 0, 6.2832), g.fill());
      (hill(H * 0.8, 20, "#4b3f7a", 3), hill(H * 0.86, 10, "#3a2f63", 5));
    }
    return c;
  }
