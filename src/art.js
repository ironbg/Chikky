  // ---- Hand-drawn item art (canvas vectors, 100-unit box centred on 0,0) ----
  var CL_INK = "#163451";
  function ArtPath(c, fill, draw, w = 6) {
    (c.beginPath(), draw(c), fill && ((c.fillStyle = fill), c.fill()), (c.lineWidth = w), (c.strokeStyle = CL_INK), c.stroke());
  }
  function ArtShine(c, x, y, rx, ry, a = 0.55) {
    ((c.fillStyle = "rgba(255,255,255," + a + ")"), c.beginPath(), c.ellipse(x, y, rx, ry, -0.5, 0, 6.2832), c.fill());
  }
  function ArtRound(c, x, y, w, h, r) {
    c.roundRect(x, y, w, h, r);
  }
  var CL_ART = {
    sling(c) {
      (ArtPath(c, "#b86b2e", (c) => {
        (c.moveTo(-8, 46), c.lineTo(-8, 4), c.lineTo(-34, -36), c.lineTo(-22, -42), c.lineTo(0, -8), c.lineTo(22, -42), c.lineTo(34, -36), c.lineTo(8, 4), c.lineTo(8, 46), c.closePath());
      }),
        ArtPath(c, null, (c) => {
          (c.moveTo(-30, -38), c.quadraticCurveTo(0, 8, 30, -38));
        }, 7),
        (c.strokeStyle = "#ef4b3f"),
        (c.lineWidth = 5),
        c.beginPath(),
        c.moveTo(-30, -38),
        c.quadraticCurveTo(0, 8, 30, -38),
        c.stroke(),
        ArtPath(c, "#ef4b3f", (c) => ArtRound(c, -11, -20, 22, 14, 5), 4),
        ArtShine(c, -4, 24, 3, 12, 0.35));
    },
    chili(c) {
      (ArtPath(c, "#ef3b2d", (c) => {
        (c.moveTo(-30, -24), c.bezierCurveTo(-10, -36, 30, -20, 34, 10), c.bezierCurveTo(38, 36, 20, 48, 10, 44), c.bezierCurveTo(22, 20, 0, -6, -30, -10), c.closePath());
      }),
        ArtPath(c, "#58b947", (c) => {
          (c.moveTo(-34, -26), c.quadraticCurveTo(-40, -44, -24, -46), c.lineTo(-20, -38), c.quadraticCurveTo(-30, -36, -26, -22), c.closePath());
        }, 5),
        ArtShine(c, 6, -14, 14, 5));
    },
    horseshoe(c) {
      (ArtPath(c, "#ffc93a", (c) => {
        (c.moveTo(-36, 40), c.lineTo(-40, -2), c.arc(0, -2, 40, Math.PI, 0), c.lineTo(36, 40), c.lineTo(18, 40), c.lineTo(20, -2), c.arc(0, -2, 20, 0, Math.PI, !0), c.lineTo(-18, 40), c.closePath());
      }),
        (c.fillStyle = CL_INK));
      for (let [x, y] of [[-30, 18], [-31, -6], [-20, -28], [30, 18], [31, -6], [20, -28]]) (c.beginPath(), c.arc(x, y, 3.5, 0, 6.2832), c.fill());
      ArtShine(c, -22, -26, 10, 4);
    },
    feather(c) {
      (ArtPath(c, "#ffffff", (c) => {
        (c.moveTo(-44, 30), c.bezierCurveTo(-30, -30, 20, -48, 46, -40), c.bezierCurveTo(38, -24, 34, -12, 22, -6), c.bezierCurveTo(30, 0, 26, 10, 10, 14), c.bezierCurveTo(16, 20, 4, 30, -14, 28), c.closePath());
      }),
        (c.fillStyle = "#9fe1f7"),
        c.beginPath(),
        c.moveTo(-30, 26),
        c.bezierCurveTo(-10, 18, 10, 14, 22, -6),
        c.bezierCurveTo(14, 10, 0, 22, -14, 26),
        c.fill(),
        ArtPath(c, null, (c) => {
          (c.moveTo(-44, 30), c.quadraticCurveTo(0, -10, 40, -36));
        }, 4));
    },
    goggles(c) {
      (ArtPath(c, "#8a5a2b", (c) => ArtRound(c, -48, -8, 96, 16, 8), 5),
        ArtPath(c, "#c98b3c", (c) => {
          (c.arc(-20, 0, 22, 0, 6.2832), c.moveTo(42, 0), c.arc(20, 0, 22, 0, 6.2832));
        }),
        ArtPath(c, "#5fd3ef", (c) => {
          (c.arc(-20, 0, 14, 0, 6.2832), c.moveTo(34, 0), c.arc(20, 0, 14, 0, 6.2832));
        }, 4),
        ArtShine(c, -25, -5, 5, 3, 0.9),
        ArtShine(c, 15, -5, 5, 3, 0.9));
    },
    propeller(c, t = 0) {
      (ArtPath(c, "#2f8fe8", (c) => {
        (c.moveTo(-40, 22), c.bezierCurveTo(-40, -22, 40, -22, 40, 22), c.closePath());
      }),
        (c.fillStyle = "#ffd23f"),
        c.beginPath(),
        c.moveTo(-10, 22),
        c.bezierCurveTo(-12, -6, -4, -14, 0, -14),
        c.bezierCurveTo(4, -14, 12, -6, 10, 22),
        c.fill(),
        ArtPath(c, "#ef4b3f", (c) => ArtRound(c, -44, 16, 88, 12, 6), 5),
        ArtPath(c, "#8e9aa8", (c) => ArtRound(c, -3, -30, 6, 18, 2), 4));
      let A = Math.cos(t * 20);
      (ArtPath(c, "#ef4b3f", (c) => c.ellipse(-20 * A, -32, 22 * Math.abs(A) + 3, 6, 0, 0, 6.2832), 4),
        ArtPath(c, "#ffd23f", (c) => c.ellipse(20 * A, -32, 22 * Math.abs(A) + 3, 6, 0, 0, 6.2832), 4),
        ArtPath(c, "#ffffff", (c) => c.arc(0, -32, 5, 0, 6.2832), 4));
    },
    balloon(c) {
      (ArtPath(c, null, (c) => {
        (c.moveTo(0, 20), c.bezierCurveTo(-8, 30, 8, 38, 0, 50));
      }, 3),
        ArtPath(c, "#ff4d6d", (c) => {
          (c.moveTo(0, 18), c.bezierCurveTo(-46, -2, -36, -50, 0, -50), c.bezierCurveTo(36, -50, 46, -2, 0, 18), c.closePath());
        }),
        ArtPath(c, "#ff4d6d", (c) => {
          (c.moveTo(-6, 24), c.lineTo(0, 16), c.lineTo(6, 24), c.closePath());
        }, 4),
        ArtShine(c, -14, -30, 8, 13, 0.6));
    },
    bucket(c) {
      (ArtPath(c, null, (c) => {
        (c.moveTo(-36, -20), c.bezierCurveTo(-36, -60, 36, -60, 36, -20));
      }, 5),
        ArtPath(c, "#b9c6d2", (c) => {
          (c.moveTo(-40, -22), c.lineTo(40, -22), c.lineTo(30, 40), c.lineTo(-30, 40), c.closePath());
        }),
        ArtPath(c, "#8899aa", (c) => ArtRound(c, -42, -28, 84, 12, 6), 5),
        ArtPath(c, null, (c) => {
          (c.moveTo(-34, 14), c.lineTo(34, 14));
        }, 4),
        ArtShine(c, -18, 2, 5, 16, 0.6));
    },
    skates(c) {
      (ArtPath(c, "#ff7eb6", (c) => {
        (c.moveTo(-30, -44), c.lineTo(6, -44), c.lineTo(8, -8), c.bezierCurveTo(30, -6, 42, 2, 42, 18), c.lineTo(-34, 18), c.closePath());
      }),
        ArtPath(c, "#ffffff", (c) => ArtRound(c, -32, 14, 76, 10, 5), 5));
      for (let x of [-20, 26]) (ArtPath(c, "#ffd23f", (c) => c.arc(x, 34, 11, 0, 6.2832), 5), (c.fillStyle = CL_INK), c.beginPath(), c.arc(x, 34, 3, 0, 6.2832), c.fill());
      ArtPath(c, null, (c) => {
        for (let y of [-34, -24, -14]) (c.moveTo(-6, y), c.lineTo(4, y + 4));
      }, 3);
      ArtShine(c, -18, -24, 4, 12, 0.5);
    },
    boots(c) {
      (ArtPath(c, "#59c24a", (c) => {
        (c.moveTo(-26, -46), c.lineTo(8, -46), c.lineTo(8, -12), c.bezierCurveTo(30, -10, 40, -2, 40, 12), c.lineTo(-28, 12), c.closePath());
      }),
        ArtPath(c, "#2f7d2a", (c) => ArtRound(c, -30, 8, 72, 10, 5), 5),
        ArtPath(c, null, (c) => {
          (c.moveTo(-14, 18));
          for (let i = 0; i < 4; i++) (c.lineTo(14, 22 + i * 7), c.lineTo(-14, 25 + i * 7));
        }, 5),
        ArtPath(c, "#8e9aa8", (c) => ArtRound(c, -22, 46, 44, 7, 3), 4),
        ArtShine(c, -14, -26, 4, 12, 0.5));
    },
    burrito(c) {
      (ArtPath(c, "#f2c27a", (c) => {
        c.ellipse(0, 0, 46, 24, -0.35, 0, 6.2832);
      }),
        ArtPath(c, "#6fbf4a", (c) => c.ellipse(36, -14, 11, 15, -0.35, 0, 6.2832), 5),
        (c.fillStyle = "#e5483b"),
        c.beginPath(),
        c.arc(34, -18, 4, 0, 6.2832),
        c.arc(40, -10, 4, 0, 6.2832),
        c.fill(),
        ArtPath(c, null, (c) => {
          (c.moveTo(-26, 0), c.quadraticCurveTo(-10, 8, 2, -6), c.moveTo(-10, 16), c.quadraticCurveTo(6, 18, 16, 6));
        }, 4),
        ArtShine(c, -18, -10, 12, 4, 0.45));
      (c.fillStyle = "#b6e35a"), c.globalAlpha = 0.85;
      for (let [x, y, r] of [[-46, 26, 9], [-38, 38, 7], [-52, 40, 5]]) (c.beginPath(), c.arc(x, y, r, 0, 6.2832), c.fill());
      c.globalAlpha = 1;
    },
    magnet(c) {
      (ArtPath(c, "#ef3b2d", (c) => {
        (c.moveTo(-40, 36), c.lineTo(-40, -4), c.arc(0, -4, 40, Math.PI, 0), c.lineTo(40, 36), c.lineTo(18, 36), c.lineTo(18, -4), c.arc(0, -4, 18, 0, Math.PI, !0), c.lineTo(-18, 36), c.closePath());
      }),
        ArtPath(c, "#dfe7ee", (c) => {
          (c.rect(-40, 22, 22, 18), c.rect(18, 22, 22, 18));
        }, 5),
        ArtShine(c, -24, -24, 10, 4));
      (c.fillStyle = "#ffd23f"), c.strokeStyle = CL_INK, c.lineWidth = 3;
      for (let [x, y] of [[-8, 44], [8, 46]]) (c.beginPath(), c.ellipse(x, y, 4, 6, 0, 0, 6.2832), c.fill(), c.stroke());
    },
    rocket(c) {
      (ArtPath(c, "#ffd23f", (c) => {
        (c.moveTo(-26, 8), c.lineTo(-44, 26), c.lineTo(-30, 26), c.lineTo(-16, 16), c.closePath(), c.moveTo(-26, -8), c.lineTo(-44, -26), c.lineTo(-30, -26), c.lineTo(-16, -16), c.closePath());
      }, 5),
        ArtPath(c, "#ffffff", (c) => {
          (c.moveTo(-34, -12), c.lineTo(20, -12), c.quadraticCurveTo(44, -8, 48, 0), c.quadraticCurveTo(44, 8, 20, 12), c.lineTo(-34, 12), c.closePath());
        }),
        (c.fillStyle = "#ef3b2d"),
        c.fillRect(-10, -10, 10, 20),
        c.fillRect(10, -10, 7, 20),
        ArtPath(c, null, (c) => {
          (c.moveTo(-34, -12), c.lineTo(20, -12), c.quadraticCurveTo(44, -8, 48, 0), c.quadraticCurveTo(44, 8, 20, 12), c.lineTo(-34, 12), c.closePath());
        }, 5),
        ArtPath(c, null, (c) => {
          (c.moveTo(-34, 0), c.lineTo(-48, 0));
        }, 4));
    },
    churn(c) {
      (ArtPath(c, "#dfe7ee", (c) => {
        (c.moveTo(-26, -24), c.lineTo(-30, 34), c.quadraticCurveTo(0, 44, 30, 34), c.lineTo(26, -24), c.closePath());
      }),
        ArtPath(c, "#b9c6d2", (c) => {
          (c.moveTo(-14, -24), c.lineTo(-18, -40), c.lineTo(18, -40), c.lineTo(14, -24), c.closePath());
        }, 5),
        ArtPath(c, "#2f8fe8", (c) => ArtRound(c, -22, -48, 44, 10, 5), 5),
        ArtPath(c, "#2f8fe8", (c) => ArtRound(c, -29, 4, 58, 12, 4), 5),
        ArtPath(c, "#8e9aa8", (c) => {
          (c.rect(-26, 36, 14, 12), c.rect(12, 36, 14, 12));
        }, 4),
        ArtShine(c, -14, -6, 4, 14, 0.7));
    },
    cape(c) {
      (ArtPath(c, "#e5332a", (c) => {
        (c.moveTo(-24, -42), c.lineTo(24, -42), c.bezierCurveTo(30, 0, 44, 30, 40, 46), c.bezierCurveTo(14, 36, -14, 52, -40, 44), c.bezierCurveTo(-34, 20, -30, -10, -24, -42), c.closePath());
      }),
        ArtPath(c, "#ffd23f", (c) => ArtRound(c, -30, -48, 60, 12, 6), 5),
        (c.fillStyle = "rgba(255,255,255,0.3)"),
        c.beginPath(),
        c.moveTo(-14, -36),
        c.bezierCurveTo(-18, 0, -22, 24, -26, 40),
        c.lineTo(-34, 42),
        c.bezierCurveTo(-28, 10, -26, -14, -20, -36),
        c.fill());
    },
    stache(c) {
      ArtPath(c, "#3a2414", (c) => {
        (c.moveTo(0, -8),
          c.bezierCurveTo(10, -16, 26, -16, 34, -4),
          c.bezierCurveTo(40, 4, 48, 2, 48, -8),
          c.bezierCurveTo(54, 6, 44, 20, 30, 14),
          c.bezierCurveTo(18, 10, 10, 8, 0, 6),
          c.bezierCurveTo(-10, 8, -18, 10, -30, 14),
          c.bezierCurveTo(-44, 20, -54, 6, -48, -8),
          c.bezierCurveTo(-48, 2, -40, 4, -34, -4),
          c.bezierCurveTo(-26, -16, -10, -16, 0, -8),
          c.closePath());
      }, 5);
      ArtShine(c, -20, -6, 8, 3, 0.3);
    },
    bowtie(c) {
      (ArtPath(c, "#e5332a", (c) => {
        (c.moveTo(-6, -6), c.lineTo(-42, -28), c.quadraticCurveTo(-50, 0, -42, 28), c.lineTo(-6, 6), c.moveTo(6, -6), c.lineTo(42, -28), c.quadraticCurveTo(50, 0, 42, 28), c.lineTo(6, 6));
      }),
        (c.fillStyle = "#fff"));
      for (let [x, y] of [[-30, -10], [-22, 10], [-36, 12], [30, -10], [22, 10], [36, 12]]) (c.beginPath(), c.arc(x, y, 4, 0, 6.2832), c.fill());
      ArtPath(c, "#b8231c", (c) => ArtRound(c, -10, -12, 20, 24, 6), 5);
    },
    chain(c) {
      ((c.lineWidth = 10), (c.strokeStyle = CL_INK), c.beginPath(), c.arc(0, -40, 46, 0.45, Math.PI - 0.45), c.stroke(), (c.lineWidth = 5), (c.strokeStyle = "#ffc93a"), c.setLineDash([7, 4]), c.beginPath(), c.arc(0, -40, 46, 0.45, Math.PI - 0.45), c.stroke(), c.setLineDash([]));
      ArtPath(c, "#ffc93a", (c) => c.arc(0, 18, 18, 0, 6.2832));
      ArtPath(c, "#fff3b0", (c) => {
        for (let i = 0; i < 5; i++) {
          let a = -Math.PI / 2 + (i * 4 * Math.PI) / 5;
          c.lineTo(Math.cos(a) * 10, 18 + Math.sin(a) * 10);
        }
        c.closePath();
      }, 3);
    },
    lock(c) {
      (ArtPath(c, null, (c) => {
        (c.moveTo(-18, -6), c.lineTo(-18, -22), c.arc(0, -22, 18, Math.PI, 0), c.lineTo(18, -6));
      }, 9),
        ArtPath(c, "#c9a97a", (c) => ArtRound(c, -30, -8, 60, 46, 10)),
        (c.fillStyle = CL_INK),
        c.beginPath(),
        c.arc(0, 10, 7, 0, 6.2832),
        c.fill(),
        c.fillRect(-3, 10, 6, 14));
    },
  };
