  var Is = class {
      constructor() {
        IA(this, "baseSpeed", 6);
        IA(this, "springSpeed", 12.5);
        IA(this, "fallGravity", 18);
        IA(this, "wingLift", 6.7);
        IA(this, "glideDrain", 18);
        IA(this, "eggValue", 5);
        IA(this, "chainValue", 3);
        IA(this, "bellValue", 5);
        IA(this, "bellIndex", -1);
        IA(this, "bellHit", !1);
        IA(this, "mode", 0);
        IA(this, "coins", 0);
        IA(this, "eggs", 0);
        IA(this, "hits", 0);
        IA(this, "streak", 0);
        IA(this, "maxStreak", 0);
        IA(this, "best", 0);
        IA(this, "bank", 0);
        IA(this, "nest", 0);
        IA(this, "earnings", 0);
        IA(this, "landKind", -1);
        IA(this, "lastPad", -1);
        IA(this, "flights", 0);
        IA(this, "serial", 0);
        IA(this, "claimed", 0);
        IA(this, "dashSpent", !1);
        IA(this, "dashTime", 0);
        IA(this, "paused", !1);
        IA(this, "record", !1);
        IA(this, "dive", !1);
        IA(this, "glide", !1);
        IA(this, "precision", !1);
        IA(this, "muted", !1);
        IA(this, "reduced", !1);
        IA(this, "x", 0);
        IA(this, "y", 2.71);
        IA(this, "vx", 0);
        IA(this, "vy", 0);
        IA(this, "power", 0);
        IA(this, "angle", 0.62);
        IA(this, "energy", 100);
        IA(this, "impact", 0);
        IA(this, "padAge", -1);
        IA(this, "flash", 0);
        IA(this, "flap", 0);
        IA(this, "glideWeight", 0);
        IA(this, "diveWeight", 0);
        IA(this, "time", 0);
        IA(this, "elapsed", 0);
        IA(this, "cooldown", 0);
        IA(this, "rest", 0);
        IA(this, "scale", 1);
        IA(this, "roll", 0);
        IA(this, "lastX", 0);
        IA(this, "lastY", 0);
        IA(this, "lootX", 0);
        IA(this, "lootY", 0);
        IA(this, "chain", 0);
        IA(this, "dt", 1 / 120);
        IA(this, "taken", new Int32Array(320));
        IA(this, "sounds", new Int32Array(12));
        IA(this, "count", 0);
        // --- Bird Brain edition: upgrades, boosts, obstacles, missions ---
        IA(this, "upg", Object.fromEntries(CL_SHOP.map((Q) => [Q.key, 0])));
        IA(this, "equip", { head: "", face: "", neck: "", back: "", feet: "" });
        IA(this, "bag", []);
        IA(this, "used", []);
        IA(this, "gems", 0);
        IA(this, "gemsFlight", 0);
        IA(this, "hearts", CL_LIVES);
        IA(this, "heartAt", 0);
        IA(this, "gifts", 0);
        IA(this, "world", 0);
        IA(this, "daily", { last: -1, streak: 0 });
        IA(this, "week", { id: -1, best: 0 });
        IA(this, "cupNote", "");
        IA(this, "setsOn", 0);
        IA(this, "slow", 0);
        IA(this, "left", {});
        IA(this, "done", []);
        IA(this, "level", 1);
        IA(this, "xp", 0);
        IA(this, "leveled", 0);
        IA(this, "spicy", !1);
        IA(this, "magnet", !1);
        IA(this, "fx", {});
        IA(this, "mission", 0);
        IA(this, "far", 0);
        IA(this, "farts", 0);
        IA(this, "trials", { h: 0, v: 0, d: 0 });
        IA(this, "trialNote", "");
        IA(this, "fartTime", 0);
        IA(this, "fuel", 0);
        IA(this, "fuelMax", 0);
        IA(this, "thrust", !1);
        IA(this, "burn", 0);
        IA(this, "helmets", 0);
        IA(this, "dizzy", !1);
        IA(this, "spin", 0);
        IA(this, "crashed", !1);
        IA(this, "obsHit", -1);
        IA(this, "obsAge", -1);
        IA(this, "saved", new Int32Array(64));
        IA(this, "quip", "");
        IA(this, "quipTime", 0);
        IA(this, "quipGood", !1);
        IA(this, "toast", "");
        IA(this, "toastTime", 0);
        IA(this, "stats", {});
      }
      Worn(A) {
        let B = CL_SHOP.find((g) => g.key == A);
        return !!B && this.equip[B.slot] == A && this.upg[A] > 0;
      }
      // Sums every effect from upgrades, worn gear, packed consumables in use, sets and the world
      Apply() {
        let F = {},
          add = (fx, n) => {
            for (let k in fx) F[k] = (F[k] || 0) + fx[k] * n;
          };
        for (let A of CL_SHOP) {
          let B = this.upg[A.key];
          B && (A.kind == "up" || (A.kind == "gear" && this.equip[A.slot] == A.key)) && add(A.fx, B);
        }
        for (let A of this.used) add(CL_SHOP.find((B) => B.key == A).fx, 1);
        this.setsOn = 0;
        for (let A of CL_SETS) A.items.every((B) => this.Worn(B)) && (add(A.fx, 1), this.setsOn++);
        let W = CL_WORLDS[this.world] || CL_WORLDS[0];
        ((F.wind = (F.wind || 0) + (W.wind || 0)), W.ice && F.ice && (F.roll = (F.roll || 0) + 2));
        this.fx = F;
        ((this.springSpeed = 12.5 * (1 + (F.launch || 0))),
          (this.wingLift = 6.7 + (F.lift || 0)),
          (this.glideDrain = 18 * (1 - Math.min(0.8, F.glide || 0))),
          (this.farts = Math.round(F.fart || 0)),
          (this.fuelMax = F.fuel ? F.fuel + 0.2 : 0),
          (this.fuel = this.fuelMax),
          (this.helmets = Math.round(F.shield || 0)),
          (this.left = {
            smash: F.smash || 0,
            bouncy: F.bouncy || 0,
            revive: F.revive || 0,
            bubbles: F.bubbles || 0,
            pal: F.pal || 0,
            free: F.freeFlaps || 0,
            dash: 1 + (F.dashes || 0),
            bomb: F.bomb || 0,
            horn: F.horn || 0,
            ramp: F.ramp || 0,
            pig: F.pig || 0,
            bees: F.bees || 0,
            blast: F.blast || 0,
          }),
          (this.slick = 0));
      }
      // Lives: one per launch, one comes back every 5 minutes. At 0 an ad break refills all of them.
      Hearts() {
        let A = Date.now();
        this.hearts < CL_LIVES && !this.heartAt && (this.heartAt = A + 3e5);
        for (; this.hearts < CL_LIVES && this.heartAt && A >= this.heartAt; ) (this.hearts++, (this.heartAt += 3e5));
        return (this.hearts >= CL_LIVES && (this.heartAt = 0), this.hearts);
      }
      CanFly() {
        return this.Hearts() > 0 || (this.AdBreak(), !1);
      }
      AdBreak() {
        this.panel != "hearts" && ((this.panel = "hearts"), (this.adAt = Date.now()), (this.adDone = !1));
        // A real ad SDK can be plugged in here: window.CL_ShowAd(onFinished)
        typeof window < "u" && typeof window.CL_ShowAd == "function" && !this.adAsked && ((this.adAsked = !0), window.CL_ShowAd(() => ((this.adDone = !0), (this.adAsked = !1))));
      }
      AdLeft() {
        return this.adDone ? 0 : Math.max(0, 5 - Math.floor((Date.now() - (this.adAt || 0)) / 1e3));
      }
      Active() {
        let A = [];
        for (let B = 0; B < CL_MISSIONS.length && A.length < 3; B++) this.done[B] || A.push(B);
        return A;
      }
      LevelUp() {
        for (; this.xp >= CL_Need(this.level) && this.level < CL_MAXLV; ) ((this.xp -= CL_Need(this.level)), this.level++, this.leveled++, (this.bank += 5 * (6 + 2 * this.level)));
        this.level >= CL_MAXLV && (this.xp = Math.min(this.xp, CL_Need(this.level)));
      }
      Stat(A, B = 1) {
        this.stats[A] = (this.stats[A] || 0) + B;
      }
      Quip(A, B = !1) {
        ((this.quip = A[Math.floor(Math.random() * A.length)]), (this.quipTime = 1.7), (this.quipGood = B));
      }
      // Obstacles sit between the bounce pads; which kinds depends on the world (CL_WORLDS / CL_OBS)
      ObsX(A) {
        return this.PadX(A) + 7.7 + 1.4 * Math.sin(2.3 * A);
      }
      ObsY(A) {
        return 3.6 + 2.6 * (0.5 + 0.5 * Math.sin(A * 12.9898)) + 0.25 * Math.sin(this.time * 2 + A);
      }
      ObsKind(A) {
        if (A < 2) return 0;
        let B = (A * 7919 + 13) % 13,
          g = CL_WORLDS[this.world] || CL_WORLDS[0];
        let F = this.fx;
        if (B >= 7) return B == 7 && F.trackBanana ? 18 : B == 9 && F.trackGeyser ? 14 : B == 11 && F.trackWind ? 20 : B == 12 && F.trackSuper ? 19 : 0;
        return B < 7 ? g.obs[(((Math.imul(A ^ (A >>> 3), 2654435761) >>> 0) ^ (A * 40503)) >>> 3) % g.obs.length] : 0;
      }
      Crash(A, B) {
        let g = CL_OBS[B] || CL_OBS[1];
        if (((this.saved[A % 64] = A), (this.obsHit = A), (this.obsAge = 0), (this.lastX = this.x), (this.lastY = this.y), this.elapsed < (this.fx.invuln || 0))) {
          this.Quip(["CAN'T TOUCH THIS!", "UNSTOPPABLE!"], !0);
          return;
        }
        if (((this.impact = 0.38), this.Stat("crashes"), B == 1 && this.Stat("trees"), B == 7 && this.Stat("birds"), this.Cue(15), this.left.smash > 0)) {
          (this.left.smash--, (this.vx *= 0.95), this.Stat("smash"), this.Quip(["SMASH!", "OUT OF MY WAY!", "CHICKEN COMING THROUGH!"], !0));
          return;
        }
        if (this.left.bouncy > 0) {
          (this.left.bouncy--, (this.vx = Math.max(8, this.vx * 0.9)), (this.vy = Math.max(this.vy, 9)), this.Quip(["BOING-OING!", "BOUNCY BIRD!"], !0));
          return;
        }
        if (this.helmets > 0) {
          (this.helmets--,
            this.Stat("saves"),
            this.fx.soft || (this.vx *= 0.7),
            (this.vy = Math.max(this.vy, this.fx.treeBounce && B == 1 ? 8 : 3)),
            this.Quip(["HELMET SAVE!", "CLANG! STILL FLYING!", "THANK YOU, HAT!"], !0));
          return;
        }
        ((this.crashed = !0),
          (this.dizzy = !0),
          (this.dive = !1),
          (this.glide = !1),
          (this.thrust = !1),
          (this.streak = 0),
          (this.chain = 0),
          this.Quip(
            B == 1
              ? ["BONK!", "WHO PUT A TREE THERE?", "OUCH, MY COMB!", "TREE: 1  CHICKEN: 0"]
              : B == 7
                ? ["FEATHERS EVERYWHERE!", "BIRD TRAFFIC JAM!", "EXCUSE ME, PIGEONS!"]
                : B == 15 || B == 16
                  ? ["SPACE BONK!", "HOUSTON, WE HAVE A CHICKEN!", "ABDUCTED... ALMOST!"]
                  : B == 9
                    ? ["FROSTY FACEPLANT!", "SNOW IN MY BEAK!"]
                    : ["THUNK!", "SMOOTH. REAL SMOOTH.", "WHAT A BIRD BRAIN!", "THAT WAS NOT THERE BEFORE!"],
          ),
          g.fx == "fly" || this.mode != 3 ? ((this.vx = -1.6), (this.vy = Math.min(this.vy, 1.5))) : ((this.vx = -0.6), (this.rest = Math.min(this.rest, 0.5))));
      }
      // Falling into a hole ends the flight on the spot, helmets or not
      Hole(A) {
        ((this.saved[A % 64] = A), (this.obsHit = A), (this.obsAge = 0), (this.crashed = !0), (this.vx = 0), (this.vy = 0), (this.y = 0.633), this.Stat("holes"), this.Cue(15), this.Quip(["DOWN THE HOLE!", "WHERE DID THE GROUND GO?", "SEE YOU DOWN THERE!"]), (this.mode = 3), (this.rest = 0), (this.hole = 1), this.Missions(), this.Finish());
      }
      Obstacles() {
        let A = Math.round((this.x - this.PadX(0) - 7.7) / 16);
        if (this.left.pig > 0 && Math.abs(this.x - 10.5) < 1 && this.y < 1.75 && this.vy < 0 && this.mode == 2)
          return (this.left.pig--, (this.vy = 13), (this.vx = this.Clamp(this.vx + 3, 10, 22)), (this.impact = 0.38), (this.lastX = this.x), (this.lastY = this.y), this.Cue(8), void this.Quip(["OINK BOOST!", "THANKS, PIGGY!"], !0));
        for (let B = A - 1; B <= A + 1; B++) {
          let g = this.ObsKind(B);
          if (!g || this.saved[B % 64] == B) continue;
          let C = this.x - this.ObsX(B),
            E = CL_OBS[g];
          if (E.fx == "fly") {
            Math.hypot(C, this.y - this.ObsY(B)) < 0.75 && this.mode == 2 && this.Crash(B, g);
            continue;
          }
          if (E.fx == "bounce") {
            Math.abs(C) < E.w && this.y < E.h + 0.35 && (this.vy < 0 || this.mode == 3) &&
              ((this.saved[B % 64] = B),
              (this.obsHit = B),
              (this.obsAge = 0),
              (this.mode = 2),
              (this.dizzy = !1),
              (this.vy = g == 11 ? 11.5 : g == 19 ? 16.5 : 13.5),
              (this.vx = this.Clamp(this.vx + (g == 19 ? 4 : 2), 10, g == 19 ? 25 : 22)),
              (this.impact = 0.38),
              (this.lastX = this.x),
              (this.lastY = this.y),
              this.Stat("tramps"),
              this.Cue(7),
              this.Quip(g == 11 ? ["BEACH BOUNCE!", "BALL'S IN!"] : ["BOING!", "TRAMPOLINE TIME!", "SPRINGY!"], !0));
            continue;
          }
          if (E.fx == "hole") {
            Math.abs(C) < E.w && this.y < 0.95 && this.Hole(B);
            if (this.mode == 4) return;
            continue;
          }
          if (E.fx == "slide") {
            Math.abs(C) < E.w && this.y < 1.05 && ((this.saved[B % 64] = B), (this.obsHit = B), (this.obsAge = 0), (this.slick = 3), (this.mode = 3), (this.dizzy = !1), (this.vy = 0), (this.y = 0.633), (this.vx = Math.max(this.vx, 9)), (this.rest = Math.max(this.rest, 3)), this.Stat("bananas"), this.Cue(9), this.Quip(["WHEEEE!", "BANANA SLIDE!", "SLIPPERY!"], !0));
            continue;
          }
          if (E.fx == "lift") {
            Math.abs(C) < 1 && this.y < 7 && this.mode >= 2 &&
              ((this.saved[B % 64] = B), (this.obsHit = B), (this.obsAge = 0), (this.mode = 2), (this.dizzy = !1), (this.vy = Math.max(this.vy, 14)), (this.vx = this.Clamp(this.vx + 3, 10, 24)), this.Stat("winds"), this.Cue(16), this.Quip(["WHIRLWIND!", "SPIN CYCLE!", "WHOOOSH!"], !0));
            continue;
          }
          if (E.fx == "boost") {
            Math.abs(C) < E.w && this.y < 4.5 &&
              ((this.saved[B % 64] = B), (this.obsHit = B), (this.obsAge = 0), (this.mode = 2), (this.vy = Math.max(this.vy, 12)), (this.vx = this.Clamp(this.vx + 2, 10, 22)), this.Stat("vents"), this.Cue(16), this.Quip(["STEAM LIFT!", "PSSSHHH!"], !0));
            continue;
          }
          if (g == 1 && Math.abs(C) < 1.05 && this.y > 1.85 && this.y < 2.95 && this.mode == 2) {
            // brushing through the leafy top: slows you and pops you up, no crash
            ((this.saved[B % 64] = B),
              (this.obsHit = B),
              (this.obsAge = 0),
              (this.vx = Math.max(6, this.vx * 0.72)),
              (this.vy = Math.max(this.vy, 5.5)),
              (this.flash = 0.29),
              (this.lootX = this.x),
              (this.lootY = this.y),
              this.Stat("leaves"),
              this.Cue(9),
              this.Quip(["LEAVES IN MY BEAK!", "RUSTLE RUSTLE!", "APPLE TO THE FACE!"], !0));
            return;
          }
          if (Math.abs(C) < E.w && this.y < E.h) {
            this.Crash(B, g);
            return;
          }
        }
      }
      Missions() {
        for (let B of this.Active()) {
          let A = CL_MISSIONS[B];
          A.test(this) &&
            ((this.done[B] = 1),
            A.gems ? (this.gems += A.reward) : (this.bank = Math.min(99999999, this.bank + A.reward)),
            (this.toast = "MISSION DONE: " + A.text.toUpperCase() + "  +" + A.reward + (A.gems ? " GEMS" : "")),
            (this.toastTime = 3),
            this.Cue(11));
        }
      }
      CanFart() {
        return this.mode == 2 && this.farts > 0 && !this.dizzy && this.fartTime < 0.3;
      }
      Fart() {
        this.paused ||
          !this.CanFart() ||
          (this.farts--,
          (this.fartTime = 0.75),
          (this.dive = !1),
          (this.vx = this.Clamp(this.vx + 6.5 * (1 + (this.fx.fartPow || 0)), 12, 25 + 4 * (this.fx.fartPow || 0))),
          (this.vy = this.Clamp(Math.max(this.vy, 0) + 7 * (1 + (this.fx.fartPow || 0)), 6, 13 + 3 * (this.fx.fartPow || 0))),
          this.Stat("farts"),
          this.Cue(14));
      }
      Thrust(A) {
        A && !this.thrust && this.mode == 2 && this.fuel > 0 && !this.dizzy && this.Cue(16);
        this.thrust = A;
      }
      Clamp(A, B, g) {
        return Math.min(g, Math.max(B, A));
      }
      Cue(A) {
        this.count < 12 && (this.sounds[this.count++] = A);
      }
      Distance() {
        return Math.floor(Math.max(0, this.x, this.far) * 4);
      }
      Ready() {
        this.hearts < 1 && this.mode == 4 && this.AdBreak();
        ((this.x = 0),
          (this.y = 2.71),
          (this.vx = 0),
          (this.vy = 0),
          (this.scale = 1),
          (this.dashSpent = !1),
          (this.dashTime = 0),
          (this.power = 0),
          (this.elapsed = 0),
          (this.dive = !1),
          (this.glide = !1),
          (this.paused = !1),
          (this.bellHit = !1),
          (this.bellIndex = -1),
          (this.coins = 0),
          (this.eggs = 0),
          (this.hits = 0),
          (this.streak = 0),
          (this.maxStreak = 0),
          (this.earnings = 0),
          (this.glideWeight = 0),
          (this.diveWeight = 0),
          (this.energy = 100),
          (this.padAge = -1),
          (this.impact = 0),
          (this.flap = 0),
          (this.flash = 0),
          (this.cooldown = 0),
          (this.roll = 0),
          (this.chain = 0),
          (this.rest = 0),
          (this.lastPad = -1),
          (this.landKind = -1),
          (this.record = !1),
          (this.precision = !1),
          (this.mode = 0));
        for (let A = 0; A < 320; A++) this.taken[A] = -1;
        for (let A = 0; A < 64; A++) this.saved[A] = -1;
        ((this.far = 0),
          (this.fartTime = 0),
          (this.thrust = !1),
          (this.burn = 0),
          (this.dizzy = !1),
          (this.spin = 0),
          (this.crashed = !1),
          (this.obsHit = -1),
          (this.obsAge = -1),
          (this.quipTime = 0),
          (this.stats = {}),
          (this.used = []),
          (this.hole = 0),
          (this.trail = []),
          (this.gemsFlight = 0),
          (this.slow = 0),
          (this.spicy = !1),
          this.Apply());
      }
      Suspend() {
        (this.mode == 1 && this.Ready(), this.mode < 4 && (this.paused = !0), (this.glide = !1));
      }
      Aim(A, B) {
        this.paused ||
          this.mode > 1 ||
          (this.mode == 0 && this.Cue(0),
          (this.mode = 1),
          (this.angle = this.Clamp(Math.atan2(Math.max(0, B), Math.max(0.001, A)), 0.22, 1.06)),
          (this.power = A <= 0 ? 0 : this.Clamp(Math.sqrt(A * A + B * B) / 1.98, 0, 1)),
          (this.x = -1.58 * this.power * Math.cos(this.angle)),
          (this.y = 2.71 - 1.19 * this.power * Math.sin(this.angle)),
          (this.vx = (this.baseSpeed + this.springSpeed * this.power) * Math.cos(this.angle)),
          (this.vy = (this.baseSpeed + this.springSpeed * this.power) * Math.sin(this.angle)));
      }
      Arc(A) {
        return this.y + this.vy * A - 0.5 * this.fallGravity * A * A;
      }
      Release() {
        if (!(this.paused || this.mode != 1)) {
          if (this.power < 0.13) {
            this.Ready();
            return;
          }
          ((this.mode = 2), this.serial++, this.Cue(1));
          this.Hearts() >= CL_LIVES && (this.heartAt = Date.now() + 3e5);
          this.hearts = Math.max(0, this.hearts - 1);
          for (let A of this.bag) this.upg[A] > 0 && (this.upg[A]--, this.used.push(A));
          ((this.bag = this.bag.filter((A) => this.upg[A] > 0)), this.Apply());
          let A = this.fx,
            B = 1 + (A.spicy || 0) + (this.power > 0.9 ? A.full || 0 : 0);
          ((this.spicy = this.used.includes("chili")),
            (this.vx *= B),
            (this.vy *= B * (1 + (A.angle || 0))),
            A.zap && (this.vx += 8),
            A.tow && ((this.x += A.tow), (this.far = this.x), this.Quip(["TRACTOR TOW!", "VROOOM!"], !0)),
            A.egg0 && (this.eggs += A.egg0),
            (this.slow = A.slowmo || 0),
            B > 1.25 ? this.Quip(A.boom ? ["KABOOM!", "FIRE IN THE HOLE!"] : ["SPICY SHOT!", "HOT HOT HOT!"], !0) : A.zap && this.Quip(["ZAP!", "LIGHTNING CHICKEN!"], !0),
            this.save && this.save());
        }
      }
      Flap() {
        this.paused ||
          this.mode != 2 ||
          this.cooldown > 0 ||
          this.dizzy ||
          (this.energy < this.FlapCost() && this.left.free < 1) ||
          ((this.dive = !1),
          (this.cooldown = 0.24),
          (this.flap = 0.32),
          this.left.free > 0 ? this.left.free-- : (this.energy -= this.FlapCost()),
          (this.vy = Math.min(13, Math.max(-2, this.vy) + this.wingLift)),
          (this.vx = Math.max(this.vx, Math.min(21, this.vx + 1.17))),
          this.Cue(2));
      }
      FlapCost() {
        return Math.max(12, 28 - (this.fx.flapCost || 0));
      }
      HasDash() {
        return this.mode == 2 && this.eggs > 0 && !this.dashSpent;
      }
      Dash() {
        this.paused ||
          this.dizzy ||
          !this.HasDash() ||
          (this.left.dash--,
          (this.dashSpent = this.left.dash < 1),
          (this.dashTime = 0.57),
          (this.dive = !1),
          (this.glide = !1),
          (this.vx = this.Clamp(this.vx + 7.5 * (1 + (this.fx.dashPow || 0)), 14, 26 + 3 * (this.fx.dashPow || 0))),
          (this.vy = this.Clamp(this.vy + 3.1, 4.85, 10.1)),
          this.Cue(12));
      }
      Dive() {
        this.paused ||
          this.mode != 2 ||
          this.dive ||
          this.dizzy ||
          this.y < 0.98 ||
          ((this.dive = !0), (this.vy = Math.min(-10.8, this.vy - 5)), (this.glide = !1), this.Cue(3));
      }
      PadX(A) {
        return 16.7 + 16 * A + 2.1 * Math.sin(1.58 * A);
      }
      Kind(A) {
        return (A % 3) + 1;
      }
      Height(A) {
        return A == 1 ? 0.82 : A == 2 ? 1.45 : A == 3 ? 1.21 : 0.08;
      }
      LootX(A) {
        return 2.9 + (A % 7) * 1.71 + Math.floor(A / 7) * 16;
      }
      LootY(A) {
        let B = ((A % 7) - 3) / 3;
        return (A < 7 ? 5.18 : Math.floor(A / 7) % 3 == 1 ? 5.84 : 4.12) - 1.49 * B * B;
      }
      Collect() {
        let A = Math.max(0, Math.floor((this.x - 16) / 16) * 7);
        for (let B = A; B < A + 21; B++) {
          if (this.taken[B % 320] == B) continue;
          let g = this.LootX(B) - this.x;
          let M = this.fx.magnet || 0;
          if (g > 1.2 + 1.4 * M) break;
          let C = this.LootY(B) - this.y;
          g * g + C * C > 1.09 + 4.4 * M ||
            ((this.taken[B % 320] = B),
            (this.lootX = this.x + g),
            (this.lootY = this.y + C),
            (this.flash = 0.29),
            this.IsGem(B)
              ? (this.gemsFlight++, this.Stat("gems"), this.Cue(13))
              : B % 7 == 3
                ? (this.eggs++, this.Cue(5))
                : ((this.coins += Math.random() < (this.fx.dbl || 0) ? 2 : 1), this.Cue(4)));
        }
      }
      IsGem(A) {
        return !1;
        return A % 7 == 5 && Math.floor(A / 7) % 4 == 2;
      }
      Bounce(A, B, g) {
        if (A == 0 && !this.dizzy && this.mode == 2) {
          if (this.fx.tramp && this.x < 12.5) return ((this.y = g), this.Stat("tramps"), this.Quip(["BOING!", "SAFETY TRAMPOLINE!"], !0), void this.Bounce(1, -1, g));
          if (this.left.ramp > 0) return (this.left.ramp--, (this.y = g), (this.vy = 9), (this.vx = this.Clamp(this.vx + 5, 12, 22)), (this.impact = 0.38), (this.lastX = this.x), (this.lastY = g - 0.46), this.Cue(16), void this.Quip(["RAMP JUMP!", "HAY-YAH!"], !0));
        }
        ((this.y = g),
          (this.lastX = this.x),
          (this.lastY = g - 0.46),
          (this.impact = 0.38),
          this.hits++,
          (this.padAge = A > 0 ? 0 : -1),
          (this.landKind = A),
          (this.lastPad = B),
          (this.precision = A > 0 && this.dive && Math.abs(this.PadX(B) - this.x) < 0.84),
          (this.bellHit = A == 2 && this.precision && B > this.bellIndex),
          this.bellHit && ((this.bellIndex = B), (this.coins += this.bellValue), this.Cue(13)),
          A == 1 && this.Stat("springs"),
          A == 2 && this.Stat("cows"),
          this.precision && this.Stat("perfects"),
          A > 0 && (this.dizzy = !1),
          A > 0
            ? (this.streak++,
              (this.chain = 2.9),
              (this.maxStreak = Math.max(this.maxStreak, this.streak)),
              (this.vy = (A == 1 ? 12.6 : A == 2 ? 10.1 : 8.9) + (this.precision ? 1.6 : 0) + (this.fx.superBounce ? 3 : 0)),
              (this.vx = this.Clamp(this.vx + (this.precision ? 3.1 : 1.53), 10, 21)),
              (this.energy = Math.min(100, this.energy + (this.precision ? 43 : 21))),
              this.Cue(6 + A))
            : !this.dizzy && !this.Hop() && this.vx > 9 && -this.vy < 0.75 * this.vx && -this.vy < 9
            ? ((this.streak = 0),
              (this.chain = 0),
              (this.vx *= 0.94),
              (this.vy = 0),
              (this.y = 0.633),
              (this.mode = 3),
              (this.rest = Math.max(this.rest || 0, 1.2 + 0.4 * this.Roll())),
              this.Stat("skids"),
              this.Cue(9),
              this.Quip(["SKIDDING!", "BELLY SLIDE!", "ZOOOM!"], !0))
            : ((this.streak = 0),
              (this.chain = 0),
              (this.vx *= this.dizzy ? 0.2 : this.Hop() ? 0.88 + 0.03 * this.Hop() : Math.min(0.93, 0.714 + 0.06 * this.Roll())),
              (this.vy = this.Hop() && !this.dizzy ? Math.min(9 + 2 * this.Hop(), Math.max(2 + 2 * this.Hop(), -this.vy * 0.8)) : Math.min(9, -this.vy * 0.542)),
              this.Hop() && this.Stat("hops"),
              this.Cue(6),
              (this.dizzy || this.vy < 2.39 || this.vx < (this.Hop() ? 4 : 2.94)) &&
                (this.left.revive > 0 && !this.dizzy
                  ? (this.left.revive--, (this.vy = 8), (this.vx = Math.max(this.vx, 9)), this.Quip(["SPRING BACK!", "NOT DONE YET!"], !0))
                  : ((this.mode = 3), (this.rest = 0.67 + (this.dizzy ? 0.5 : Math.min(3, 0.75 * this.Roll()))), (this.vy = 0)))),
          (this.dive = !1));
      }
      Trials() {
        let A = [];
        for (let B of CL_TRIALS) {
          let g = B.key == "d" ? this.Distance() : this.stats[B.key] || 0;
          let w = this.trials[B.key] || 0;
          for (; (this.trials[B.key] || 0) < 5 && g >= B.steps[this.trials[B.key] || 0]; ) {
            let C = this.trials[B.key] || 0;
            ((this.trials[B.key] = C + 1), (this.earnings += B.coins[C]), (this.gemsWon += B.gems[C]));
          }
          this.trials[B.key] > w && A.push(B.label + " " + "\u2605".repeat(this.trials[B.key]));
        }
        this.trialNote = A.length ? "TRIAL CLEARED:  " + A.join("   ") : "";
      }
      TrialLine() {
        let A = [];
        for (let B of CL_TRIALS) {
          let g = this.trials[B.key] || 0;
          g < 5 && A.push(B.steps[g] + B.unit);
        }
        return A.length ? "Next trials:  " + A.join("  \u2022  ") : "All trials cleared!";
      }
      TrialStars() {
        return (this.trials.h || 0) + (this.trials.v || 0) + (this.trials.d || 0);
      }
      Hop() {
        return this.fx.hop || 0;
      }
      Roll() {
        return Math.min(8, this.fx.roll || 0);
      }
      Finish() {
        this.mode != 3 ||
          this.serial == this.claimed ||
          ((this.claimed = this.serial),
          (this.record = this.Distance() > this.best),
          (this.best = Math.max(this.best, this.Distance())),
          (this.earnings =
            this.coins +
            this.eggs * this.eggValue +
            this.hits +
            this.maxStreak * this.chainValue +
            Math.floor(this.Distance() / 10)),
          (this.earnings = Math.round(this.earnings * (1 + (this.fx.coin || 0) + (CL_WORLDS[this.world] || CL_WORLDS[0]).coin))),
          (this.gemsWon = this.gemsFlight + (this.fx.gemc ? Math.floor(this.Distance() / 500) : 0)),
          this.Trials(),
          (this.gems = Math.min(99999, this.gems + this.gemsWon)),
          this.Week(),
          (this.week.best = Math.max(this.week.best, this.Distance())),
          (this.bank = Math.min(99999999, this.bank + this.earnings)),
          (this.nest = Math.min(99999999, this.nest + this.eggs)),
          (this.xp += Math.floor(this.Distance() / 4) + this.coins + 5 * this.eggs),
          (this.leveled = 0),
          this.LevelUp(),
          this.flights++,
          (this.mode = 4),
          this.Cue(this.record ? 11 : 10));
      }
      // Flight helpers from items: pushes, lifts and one-shot rescues
      Helpers(F) {
        if (this.dizzy || this.mode != 2) return;
        let A = this.left;
        (F.push && this.vx < 18 && (this.vx += F.push * this.dt),
          F.kite && this.vx > 8 && (this.vy += 3.5 * this.dt),
          F.bees && this.elapsed > 0.8 && A.bees > 0 && this.vy < 0 && ((A.bees -= this.dt), (this.vy = Math.max(this.vy, 0.4)), (this.vx = Math.max(this.vx, 10))));
        if (this.y < 1.7 && this.vy < -2) {
          if (A.pal > 0 && this.palCool <= 0) return (A.pal--, (this.palCool = 1), (this.vy = 8.5), (this.vx = Math.max(this.vx, 9)), this.Cue(2), void this.Quip(["PIGEON PULL!", "THANKS, BUDDY!"], !0));
          if (A.bubbles > 0 && this.y < 1.35) return (A.bubbles--, (this.vy = 9), this.Cue(9), void this.Quip(["POP!", "BUBBLE BOUNCE!"], !0));
          if (A.bomb > 0 && this.y < 1.5) return (A.bomb--, (this.vx = this.Clamp(this.vx + 8, 14, 26)), (this.vy = 12), this.Cue(16), void this.Quip(["FIZZ BOOM!", "SODA POWER!"], !0));
        }
        A.horn > 0 && this.elapsed > 1.5 && this.vx < 9 && (A.horn--, (this.vx += 7), (this.vy = Math.max(this.vy, 4)), this.Cue(16), this.Quip(["HOOONK!", "BEEP BEEP!"], !0));
      }
      WeekId() {
        return Math.floor((Math.floor((Date.now() - new Date().getTimezoneOffset() * 6e4) / 864e5) + 3) / 7);
      }
      // Weekly Cup against farm bots; pays out when a new week starts
      Week() {
        let A = this.WeekId();
        if (this.week.id == A) return;
        if (this.week.id >= 0 && this.week.best > 0) {
          let B = this.CupTable(this.week.id, 1).findIndex((g) => g.me) + 1,
            g = [0, 20, 10, 5, 2, 2][B] || 0;
          ((this.gems += g), (this.gifts += B <= 3 ? 1 : 0), B > 5 && (this.bank += 100), (this.cupNote = "Last week you finished #" + B + (g ? "!  +" + g + " gems" : "!  +100 coins")));
        }
        this.week = { id: A, best: 0 };
      }
      CupTable(A, B) {
        let g = (C) => {
            let E = Math.sin(A * 97.13 + C * 13.7) * 43758.5453;
            return E - Math.floor(E);
          },
          C = 1 + 0.07 * Math.min(this.level, 20),
          E = CL_BOTS.map((I, w) => ({ name: I, score: Math.floor((250 + 3200 * g(w) * g(w + 9)) * C * (0.25 + 0.75 * B)) }));
        return (E.push({ name: "You", score: this.week.best, me: 1 }), E.sort((I, w) => w.score - I.score));
      }
      CupProgress() {
        let A = (Date.now() - new Date().getTimezoneOffset() * 6e4) / 864e5 + 3;
        return Math.min(1, Math.max(0.05, (A / 7) % 1));
      }
      Today() {
        return Math.floor((Date.now() - new Date().getTimezoneOffset() * 6e4) / 864e5);
      }
      DailyReady() {
        return this.daily.last != this.Today();
      }
      DailyIndex() {
        return this.daily.last == this.Today() - 1 ? this.daily.streak % 7 : 0;
      }
      Reward(A) {
        (A.coins && (this.bank += A.coins), A.gems && (this.gems += A.gems), A.gifts && (this.gifts += A.gifts), A.item && (this.upg[A.item] += A.n), A.hearts && ((this.hearts = CL_LIVES), (this.heartAt = 0)));
      }
      ClaimDaily() {
        if (!this.DailyReady()) return;
        let A = this.DailyIndex();
        (this.Reward(CL_DAILY[A]), (this.daily = { last: this.Today(), streak: A + 1 }), this.Cue(11), this.save && this.save());
      }
      OpenGift() {
        if (this.gifts < 1) return;
        this.gifts--;
        let A = Math.random(),
          B = CL_SHOP.filter((C) => C.kind == "use" && !C.gem && C.lv <= this.level + 2),
          g = B[Math.floor(Math.random() * B.length)];
        ((this.giftWon =
          A < 0.35
            ? { coins: 50 + 25 * Math.floor(Math.random() * 11), label: "COINS" }
            : A < 0.6
              ? { gems: 1 + Math.floor(Math.random() * 5), label: "GEMS" }
              : A < 0.9
                ? { item: g.key, n: 2, label: g.name + " x2", art: g.art }
                : { hearts: 1, label: "FULL HEARTS" }),
          this.Reward(this.giftWon),
          this.Cue(11),
          this.save && this.save());
      }
      Tick() {
        if (
          this.paused ||
          this.mode == 4 ||
          ((this.time += this.dt),
          this.padAge >= 0 && (this.padAge += this.dt),
          (this.dashTime = Math.max(0, this.dashTime - this.dt)),
          (this.impact = Math.max(0, this.impact - this.dt)),
          (this.flash = Math.max(0, this.flash - this.dt)),
          (this.cooldown = Math.max(0, this.cooldown - this.dt)),
          (this.flap = Math.max(0, this.flap - this.dt)),
          (this.chain = Math.max(0, this.chain - this.dt)),
          (this.fartTime = Math.max(0, this.fartTime - this.dt)),
          (this.quipTime = Math.max(0, this.quipTime - this.dt)),
          (this.toastTime = Math.max(0, this.toastTime - this.dt)),
          (this.slow = Math.max(0, this.slow - this.dt)),
          (this.palCool = Math.max(0, (this.palCool || 0) - this.dt)),
          this.obsAge >= 0 && (this.obsAge += this.dt),
          this.dizzy && (this.spin += this.dt * 14),
          this.chain == 0 && (this.streak = 0),
          this.mode < 2)
        )
          return;
        if (((this.elapsed += this.dt), (this.scale = 0.58 + 0.42 * Math.exp(-this.elapsed * 4.5)), this.mode == 3)) {
          ((this.rest -= this.dt),
            (this.x += this.vx * this.dt),
            (this.slick = Math.max(0, this.slick - this.dt)),
            (this.vx *= this.dizzy ? 0.9 : this.slick > 0 ? 0.997 : Math.min(0.99, 0.958 + 0.0045 * this.Roll())),
            (this.roll -= this.vx * this.dt * 1.76),
            (this.far = Math.max(this.far, this.x)),
            this.Obstacles(),
            this.Missions(),
            this.rest <= 0 && this.Finish());
          return;
        }
        let A = this.y,
          B = this.glide && !this.dive && this.vy < 0 && this.energy > 0;
        ((this.glideWeight += ((B ? 1 : 0) - this.glideWeight) * 0.151),
          (this.diveWeight += ((this.dive ? 1 : 0) - this.diveWeight) * 0.18),
          B && (this.energy = Math.max(0, this.energy - this.glideDrain * this.dt)),
          this.fx.regen && (this.energy = Math.min(100, this.energy + this.fx.regen * this.dt)));
        let F = this.fx,
          W = CL_WORLDS[this.world] || CL_WORLDS[0],
          H = Math.min(3, F.hover || 0),
          g = this.dive
            ? 32
            : B
              ? Math.min(6.4 * (1 - Math.min(0.6, F.gg || 0)), H ? [3.6, 2.6, 1.4][Math.ceil(H) - 1] : 9)
              : this.fallGravity * (this.vy < 0 ? 1 - this.Clamp(F.fg || 0, -0.3, 0.45) : 1);
        ((g *= W.grav * (this.elapsed < (F.moon || 0) ? 0.5 : 1)), this.Helpers(F));
        this.thrust && this.fuel > 0 && !this.dizzy
          ? ((this.fuel = Math.max(0, this.fuel - this.dt)),
            (this.burn = Math.min(1, this.burn + this.dt * 6)),
            (this.dive = !1),
            (this.vx = Math.min((F.jet ? 26 : 23) * (1 + (F.thrust || 0)), this.vx + (F.jet ? 19 : 15) * (1 + (F.thrust || 0)) * this.dt)),
            (this.vy = Math.min(9, this.vy + (F.jet ? 34 : 31) * this.dt)),
            this.Stat("rocket", this.dt))
          : (this.burn = Math.max(0, this.burn - this.dt * 5));
        if (
          ((this.x += this.vx * this.dt),
          (this.y += this.vy * this.dt - g * this.dt * this.dt * 0.5),
          (this.vy -= g * this.dt),
          this.dashSpent && this.vx > 21 && (this.vx = Math.max(21, this.vx - 8.8 * this.dt)),
          this.elapsed > 1.2 && !this.dizzy && (this.vx = Math.max(0, this.vx - this.dt * (B ? 0.18 : 0.61) * (1 - Math.min(0.8, F.wind || 0)))),
          (this.far = Math.max(this.far, this.x)),
          this.Collect(),
          (this.stats.h = Math.max(this.stats.h || 0, Math.round((this.y - 0.63) * 4))),
          (this.stats.v = Math.max(this.stats.v || 0, Math.round(Math.hypot(this.vx, this.vy) * 10))),
          this.Obstacles(),
          this.Missions(),
          this.vy >= 0)
        )
          return;
        let C = Math.max(0, Math.floor((this.x - 8.7) / 16)),
          E = this.Kind(C),
          I = this.Height(E) + 0.553;
        Math.abs(this.PadX(C) - this.x) < 1.56 && A >= I && this.y <= I
          ? this.Bounce(E, C, I)
          : this.y <= 0.633 && this.Bounce(0, -1, 0.633);
      }
    },
    ws = class extends Is {
      constructor() {
        super(...arguments);
        IA(this, "view");
        IA(this, "cx", 2.56);
        IA(this, "cy", 2.463);
        IA(this, "span", 7.65);
        IA(this, "rigY", 2.71);
        IA(this, "rigRoll", 0);
      }
      Track(B, g) {
        if (((this.boughtTime = Math.max(0, (this.boughtTime || 0) - B)), this.shop)) {
          let A = 1 - Math.exp(-B * 6),
            I = 5;
          ((this.cx += (this.x + (0.315 * g * 720 * I) / 720 - this.cx) * A), (this.cy += (this.y + 0.35 - this.cy) * A), (this.span += (I - this.span) * A));
          return;
        }
        let C = 1 - Math.exp(-B * 7.8);
        this.mode <= 1 && Math.abs(this.cx - 2.56) > 3 && (C = 1);
        let E = this.mode <= 1 ? 7.65 : this.Clamp(8.15 + this.vx * 0.147 + Math.max(0, this.y - 5) * 0.5, 8.15, 19);
        E *= Math.max(1, 1.58 / g);
        let I = this.mode <= 1 ? 2.56 : Math.min(4.3, this.vx * 0.245),
          w = this.mode <= 1 ? 2.463 : Math.max(E * 0.369, this.y - 0.43 + this.vy * 0.108);
        ((this.cx += ((this.mode <= 1 ? 0 : this.x) + I + this.vx * (this.mode == 2 ? 0.114 : 0) - this.cx) * C),
          (this.cy += (w - this.cy) * C),
          (this.span += (E - this.span) * C));
      }
      Prop(B, g, C, E, I, w, s) {
        this.view.Put(B, g, C, E, I, I, I, w, s);
      }
      Butterfly(B, g, C, E, I) {
        let w = 0.705 + 0.609 * Math.sin(27 * E);
        (this.view.Put("Butterfly", B, g, C, I, I, I, 0.226 * Math.sin(E * 4.3), 0.3 * Math.sin(2.17 * E)),
          this.view.Joint("Left", 0, w, 0, 1, 1, 1),
          this.view.Joint("Right", 0, -w, 0, 1, 1, 1));
      }
      Countryside(B) {
        let P = (CL_WORLDS[this.world] || CL_WORLDS[0]).props,
          g = this.span * B * 0.5,
          C = this.cx - 2.56,
          E = this.cy - 2.463,
          I = Math.floor(this.cx / 8),
          w = Math.ceil(g / 8) + 1;
        for (let s = I - w; s <= I + w; s++) {
          let D = 8 * s;
          this.Prop("Meadow", D, 0, 0, 1, 0, 0);
          let M = 1.38 * Math.cos(4.713 * s),
            G = D + 1.452 + 0.466 * M;
          P == 1 && Math.abs(G - this.cx) < g + 1.57 &&
            this.Prop("Verge", G, 0.064, -1.8, 0.847 + 0.095 * M, 0.043 * Math.cos(this.time * 1.7 + s), 0.27 * M);
          let Y = this.time + 0.917 * s,
            k = D - 2.973 + 0.418 * Math.sin(Y * 2.35);
          P == 1 && (!this.reduced &&
            Math.abs(k - this.cx) < g + 0.35 &&
            this.cy < 0.5 * this.span + 2.35 &&
            this.Butterfly(k, 1.635 + 0.275 * Math.cos(Y * 2.9) + 0.091 * Math.sin(Y * 4.4), 1.667, Y, 0.553),
            this.Prop(
              "Sunflower",
              D - 3.67,
              0.064,
              1.88,
              0.762 + 0.145 * Math.cos(4 * s),
              0.052 * Math.sin(this.time + s),
              -0.3,
            ),
            this.Prop("Sunflower", D - 3.1, 0.08, 1.83, 0.474, 0.083 * Math.sin(this.time + 1 + s), 0.4));
        }
        if (P == 3) return;
        I = Math.floor((this.cx * 0.77) / 4);
        for (let s = I - 2 * w; s <= I + 2 * w; s++)
          this.Prop("Fence", s * 4 + this.cx * 0.23, 0.136 + E * 0.146, -2.61, 0.999, 0, 0);
        I = Math.floor((C * 0.41) / 28);
        for (let s = I - 1; s <= I + 1; s++) {
          let D = 28 * s + C * 0.59,
            M = 0.694 + E * 0.232;
          (P == 1 && Math.abs(D + 6.71 - this.cx) < g + 4 && this.Prop("Barn", D + 6.71, M, -9, 0.742, 0, -0.415),
            P == 1 && Math.abs(D + 3.09 - this.cx) < g + 3 &&
              (this.Prop("Tower", D + 3.09, M, -10, 0.521, 0, 0),
              this.Prop("Sails", D + 3.09, M + 1.79, -9.148, 0.521, -0.71 * this.time, 0)));
          for (let G = 0; G < 5; G++) {
            let Y = D - 2.5 + G * 5.31;
            P && Math.abs(Y - this.cx) < g + 3 &&
              this.Prop(
                "Tree",
                Y,
                0.454 + E * 0.29,
                -5.5,
                0.51 + 0.122 * Math.cos(G * 4 + s),
                0.016 * Math.sin(this.time * 1.9 + G),
                0.43 * Math.sin(G * 4 + s),
              );
          }
        }
      }
      Ease(B) {
        let g = this.Clamp(B, 0, 1);
        return g * g * (3 - 2 * g);
      }
      Stroke(B) {
        return (
          1.16 * this.Ease(B / 0.082) - 1.96 * this.Ease((B - 0.082) / 0.121) + 0.8 * this.Ease((B - 0.203) / 0.117)
        );
      }
      Rig() {
        let B = this.time,
          g = this.mode == 2,
          C = g ? this.Ease(this.elapsed / 0.156) : 0,
          E = this.mode == 1 ? this.power : g ? this.power * (1 - C) : 0,
          I = g ? Math.sin(19 * this.elapsed) * Math.exp(-7 * this.elapsed) * this.power : 0,
          w = 0.38 - this.impact,
          s = this.impact > 0 ? this.Ease(w / 0.065) - this.Ease((w - 0.065) / 0.093) : 0,
          D = this.impact > 0 ? this.Ease((w - 0.086) / 0.111) - this.Ease((w - 0.197) / 0.183) : 0,
          M = g ? this.Ease(this.dashTime / 0.21) * this.Ease((0.57 - this.dashTime) / 0.067) : 0,
          G = g ? this.diveWeight : 0,
          Y = g ? this.glideWeight * (1 - G) : 0,
          k = 0.32 - this.flap,
          i = this.Stroke(k),
          h = Math.sin(B * 4.712389),
          t = this.mode < 2 ? 0.036 * h : 0,
          P =
            this.mode < 3
              ? (-0.037 - 0.202 * E) * (1 - C) +
                C * this.Clamp(this.vy * 0.035, -0.746, 0.428) +
                0.159 * I +
                0.065 * i -
                0.078 * s
              : this.roll,
          J = (0.492 + 0.131 * Math.sin(B * 3.141593) + E * 0.219) * (1 - C) + C * (0.85 + 0.22 * G + 0.151 * M),
          _spin = this.dizzy && this.mode == 2 ? this.spin : 0,
          o = this.scale,
          e = 1 + 0.57 * t - 0.147 * E - 0.28 * s + 0.132 * D + 0.185 * I - 0.085 * M;
        ((this.rigY = this.y + t + o * (0.043 * i - 0.214 * s)), (this.rigRoll = P + _spin));
        this.view.Put("Chicky", this.x, this.rigY, 0.19, o * (2 - e), o * e, o, P + _spin, J);
        let a = this.Clamp((Math.abs((B % 4) - 2.44) - 0.021) * 17, 0.045, 1),
          L = 1 - 0.93 * s,
          f = Math.min(a, L) * (1 - 0.19 * E - 0.224 * G),
          m =
            0.102 +
            0.073 * Math.sin(B * 6.283185) -
            0.23 * E +
            0.248 * I +
            0.166 * i +
            0.178 * M +
            0.29 * D -
            0.148 * s;
        (this.view.Hinge("Jaw", this.Clamp(m, -0.16, 0.5), 0, 1), this.view.Hinge("Bill", -0.25 * m, 0, 1));
        let b = 0.012 + 0.988 * this.Ease((f - 0.1) / 0.39);
        (this.view.Joint("Eye1", 0, 0, 0, b, f, b), this.view.Joint("Eye-1", 0, 0, 0, b, f, b));
        let Z = 0.29 * E + 0.246 * G - 0.192 * D - 0.143 * i + 0.103 * M;
        (this.view.Hinge("Brow1", 0, Z - 0.096 * Math.sin(B * 3.141593), 1),
          this.view.Hinge("Brow-1", 0, -Z + 0.106 * Math.sin(B * 3.141593 + 0.4), 1));
        let x = B * 12.566371,
          T = C * (1 - G),
          q = (-0.064 + 0.079 * Math.cos(B * 3.141593)) * (1 - C) + 0.354 * E - 0.25 * G + 0.27 * s,
          u = 0.568 + 0.394 * Math.sin(x) * (1 - Y),
          O = q + T * (u + 0.308 * Y - 0.35 * M) + 1.2 * i + 0.454 * D,
          d = T * (0.394 * (Math.sin(x - 0.48) - Math.sin(x)) * (1 - Y)),
          gA = 0.4 * (this.Stroke(k - 0.046) - i) + d * 0.82,
          V = this.Clamp(T * 0.74 + 0.348 * i + 0.4 * D + 0.3 * Y, 0, 1),
          GA = O + gA - 0.177 * V,
          JA = O + gA * 1.36 + 0.122 * V,
          YA = 0.061 + 0.085 * V - 0.279 * G;
        (this.view.Joint("Wing1", YA, -0.216 * V, O, 1, 1 + 0.17 * V, 1),
          this.view.Joint("Wing-1", YA, 0.216 * V, -O, 1, 1 + 0.17 * V, 1),
          this.view.Joint("Fan1", YA, -0.24 * V, GA, 1, 1 + 0.398 * V, 1 + 0.16 * V),
          this.view.Joint("Fan-1", YA, 0.24 * V, -GA, 1, 1 + 0.398 * V, 1 + 0.16 * V),
          this.view.Joint("Fingers1", YA, -0.33 * V, JA, 1, 1 + 0.549 * V, 1),
          this.view.Joint("Fingers-1", YA, 0.33 * V, -JA, 1, 1 + 0.549 * V, 1));
        let SA = 0.081 + 0.113 * T + 0.154 * M,
          _ = 0.35 * D - 0.226 * s - 0.29 * I;
        (this.view.Hinge("Comb", -0.076 * h - 0.013 * this.vx - 0.317 * M + _, 0.082 * Math.cos(B * 4.712389), 1),
          this.view.Hinge("Ribbon", SA * Math.sin(x) + _, 0.044, 1),
          this.view.Hinge("Streamer", SA * Math.sin(x - 0.84) + _ * 0.74, 0.031, 1),
          this.view.Hinge("Tail", 0.113 * Math.sin(B * 6.283185) + _ + 0.082 * i - 0.15 * G, 0, 1),
          this.view.Hinge("Middle", 0.136 * Math.sin(B * 6.283185 - 0.43) + _ * 0.81 + 0.124 * i - 0.23 * G, 0, 1),
          this.view.Hinge("Plume", 0.126 * Math.sin(B * 6.283185 - 0.88) + _ * 0.68 + 0.159 * i - 0.374 * G, 0, 1));
        let EA = 0.059 + C * (0.92 + 0.19 * M) + 0.28 * E - 0.434 * s,
          QA = 0.249 * Math.sin(x) * C + 0.152 * i + 0.09 * E * Math.sin(x * 2);
        (this.view.Hinge("Foot1", EA + QA, 0.08 * T, 1), this.view.Hinge("Foot-1", EA - QA, -0.08 * T, 1));
      }
      Machine(B, g, C, E) {
        let I = E < 0 ? 1 : Math.cos(E * 27) * Math.exp(-E * 10),
          w = E < 0 ? 0 : Math.sin(E * 31) * Math.exp(-E * 7.7) * C,
          s = C * I,
          D = B * I,
          M = 1.577 + g * I + 0.23 * w,
          G = -0.101 * s + 0.203 * w,
          Y = 1 - 0.081 * s + 0.059 * w,
          k = 0.135 * s - 0.112 * w,
          i = 0.081 * s + 0.046 * w,
          h = 3.58 * s + 0.938 * w;
        (this.view.Put("Eggspress", 0, 0.071, 0, 1, 1, 1, 0, 0),
          this.view.Hinge("ArmL", 0, i + k, Y),
          this.view.Hinge("ArmR", 0, i - k, Y),
          this.view.Hinge("GearL", 0, h * 1.713, 1),
          this.view.Hinge("GearR", 0, -h * 1.713, 1),
          this.view.Hinge("Needle", 0, 1.79 - this.Clamp(h, -0.19, 3.682), 1),
          this.Prop("Pouch", D, M, 0.198, 1, G, 0));
        for (let t = -1; t <= 1; t += 2) {
          let P = i - t * k,
            J = t * 0.047 + t * 0.891 * Math.cos(P) - 1.488 * Y * Math.sin(P),
            o = 0.631 + t * 0.891 * Math.sin(P) + 1.488 * Y * Math.cos(P),
            e = 0.486 * t + 0.21,
            a = D + t * 0.349 * Math.cos(G) + 0.026 * Math.sin(G),
            L = M + t * 0.349 * Math.sin(G) - 0.026 * Math.cos(G),
            f = 0.198 + t * 0.218,
            m = Math.sqrt((J - a) * (J - a) + (o - L) * (o - L)),
            b = Math.sqrt(m * m + (e - f) * (e - f)),
            Z = this.Clamp(1.05 - 0.147 * b, 0.625, 1);
          this.view.Put("Band", a, L, f, b, Z, Z, Math.atan2(o - L, J - a), Math.atan2(f - e, m));
        }
      }
      Compression(B) {
        if (B < 0 || B >= 0.54) return 1;
        let g = this.Ease(B / 0.074) - this.Ease((B - 0.074) / 0.115),
          C = this.Ease((B - 0.102) / 0.135) - this.Ease((B - 0.237) / 0.217);
        return 1 - 0.25 * g + 0.134 * C;
      }
      Calf(B, g, C, E, I) {
        let w = Math.sin(E * 3.141593),
          s = I < 0 ? 0 : Math.exp(-I * 4.8),
          D = s * Math.sin(I * 22),
          M = s * Math.sin(I * 33),
          G = this.Compression(I) + 0.014 * w,
          Y = this.Clamp((Math.abs((E % 3.25) - 2.65) - 0.032) * 16, 0.024, 1),
          k = Math.min(Y, 1 - 0.966 * (I < 0 ? 0 : this.Ease(I / 0.046) - this.Ease((I - 0.094) / 0.087))),
          i = 0.008 + 0.992 * this.Ease((k - 0.18) / 0.57),
          h = I < 0 ? 0 : this.Ease((I - 0.095) / 0.11) - this.Ease((I - 0.268) / 0.233);
        (this.view.Put("Cow", B, g, C, 1 + 0.32 * (1 - G), G, 1, 0, 0),
          this.view.Joint(
            "Head",
            0.048 * Math.sin(E * 4),
            -0.14 + 0.169 * Math.sin(E * 1.8),
            0.079 * w - 0.344 * D,
            1,
            1,
            1,
          ),
          this.view.Joint("Head_EyeL", 0, 0, 0, i, k, i),
          this.view.Joint("Head_EyeR", 0, 0, 0, i, k, i));
        let t = 1.01 - i;
        (this.view.Joint("Head_LidL", 0, 0, 0, t, t, t),
          this.view.Joint("Head_LidR", 0, 0, 0, t, t, t),
          this.view.Joint("Head_Lip", 0, 0, 0, 0.01 + h, 0.01 + h, 0.01 + h));
        let P = 0.167 * Math.sin(E * 17) * this.Ease((Math.cos(E * 2.7) - 0.69) * 3.3);
        (this.view.Hinge("Head_EarL", 0, 0.067 * w + 0.432 * M + P, 1),
          this.view.Hinge("Head_EarR", 0, 0.08 * Math.sin(E * 4.3) - 0.42 * M, 1),
          this.view.Hinge("Head_Curl", -0.085 * w - 0.399 * M, 0.166 * D, 1),
          this.view.Hinge("Bell", 0.051 * w, 0.137 * Math.sin(E * 4.8) - 1.26 * s * Math.sin(I * 18), 1),
          this.view.Hinge("Swish", 0, 0.321 * Math.sin(E * 5.2) - 0.559 * D, 1));
      }
      Sling() {
        if (
          !(this.cx > this.span * 1.6) &&
          (this.Machine(
            -1.58 * this.power * Math.cos(this.angle),
            this.power * (0.138 - 1.19 * Math.sin(this.angle)),
            this.power,
            this.mode < 2 ? -1 : this.elapsed,
          ),
          this.mode == 1 && this.power > 0.13)
        )
          for (let B = 1; B <= (this.fx.aim ? 40 : 18); B++) {
            let g = 0.062 * B + ((this.time * 0.31) % 0.062);
            if (this.Arc(g) < 0.6) break;
            this.Prop("Dot", this.x + this.vx * g, this.Arc(g), 0.09, 0.108 - 0.003 * B, 0, 0);
          }
      }
      Draw(B) {
        let g = this.reduced ? 0 : Math.max(this.impact - 0.14, this.mode == 2 ? 0.242 - this.elapsed : 0);
        ((g = Math.max(0, g)),
          this.view.Camera(
            this.cx + g * 0.391 * Math.sin(93 * this.time),
            this.cy + g * 0.33 * Math.cos(119 * this.time),
            this.span,
          ),
          this.Countryside(B),
          this.Sling(),
          this.Prop("Shade", this.x, 0.081, 0, this.Clamp(1 - this.y * 0.057, 0.291, 0.885), 0, 0));
        let C = Math.max(0, Math.floor((this.cx - this.span * B * 0.5 - 20) / 16));
        for (let E = C; E <= C + 5; E++) {
          let I = this.PadX(E);
          if (Math.abs(I - this.cx) < this.span * B * 0.5 + 2) {
            let w = E == this.lastPad ? this.padAge : -1;
            if (this.Kind(E) == 2) {
              if (
                (this.Calf(I, 0.039, -0.202, this.time + 0.417 * E, w),
                this.bellHit && w >= 0 && w < 0.58 && !this.reduced)
              ) {
                let s = w / 0.58;
                for (let D = 0; D < 11; D++) {
                  let M = D * 2.39996,
                    G = 0.568 + s * 2.153;
                  this.Prop(
                    "Spark",
                    I + Math.cos(M) * G,
                    1.14 + Math.sin(M) * G * 0.56 + s * 1.58,
                    1.073,
                    0.179 * (1 - s),
                    M + s * 4,
                    0,
                  );
                }
              }
            } else
              this.view.Put(this.Kind(E) == 1 ? "Spring" : "Hay", I, 0.039, -0.202, 1, this.Compression(w), 1, 0, 0);
          }
          let _k = this.ObsKind(E),
            _x = this.ObsX(E);
          if (_k && Math.abs(_x - this.cx) < this.span * B * 0.5 + 3) {
            let w = E == this.obsHit && this.obsAge >= 0 ? this.obsAge : -1,
              s = w < 0 ? 0 : Math.sin(w * 26) * Math.exp(-w * 4.5);
            _k == 1
              ? this.Prop("Tree", _x, 0.04, -1.75, 0.7 + 0.03 * s, 0.12 * s + 0.012 * Math.sin(this.time * 1.9 + E), 0.4 * Math.sin(E))
              : _k == 2 && this.view.Put("Tower", _x, 0.02, -0.8, 0.5, 0.5 * (1 - 0.08 * s), 0.5, 0.1 * s, 0.5);
          }
          for (let w = E * 7; w < E * 7 + 7; w++) {
            if (Math.abs(this.LootX(w) - this.cx) > this.span * B * 0.5 + 0.4 || this.taken[w % 320] == w || this.IsGem(w)) continue;
            let s = w % 7 == 3;
            (this.Prop(
              s ? "Egg" : "Coin",
              this.LootX(w),
              this.LootY(w) + 0.079 * Math.sin(this.time * 4 + w),
              -0.32,
              s ? 1.18 : 1,
              0.106 * Math.sin(3 * this.time + w),
              0.86 * Math.sin(this.time * 3 + w * 0.7),
            ),
              s &&
                this.Prop(
                  "Spark",
                  this.LootX(w) + 0.29,
                  this.LootY(w) + 0.324,
                  -0.11,
                  0.105 + 0.06 * Math.sin(this.time * 6),
                  this.time,
                  0,
                ));
          }
        }
        if (this.dizzy && !this.reduced)
          for (let E = 0; E < 3; E++) {
            let I = this.time * 7 + E * 2.094;
            this.Prop("Spark", this.x + 0.42 * Math.cos(I), this.y + 0.5 + 0.13 * Math.sin(I), 0.5, 0.1, I, 0);
          }
        if (this.fartTime > 0 && !this.reduced) {
          let E = 1 - this.fartTime / 0.75;
          for (let I = 0; I < 12; I++) {
            let w = Math.min(1, E * 1.4 + I * 0.05),
              D = 0.3 + I * 0.28 + w * 0.9;
            this.Prop("Dust", this.x - D, this.y - 0.2 + 0.45 * Math.sin(I * 2.4) * w, 0.1, (0.22 + 0.42 * w) * (1 - E * 0.8), I * 1.7 + w * 2, 0);
          }
        }
        if (this.burn > 0 && this.mode == 2 && !this.reduced) {
          let E = Math.atan2(this.vy, this.vx);
          for (let I = 0; I < 6; I++) {
            let w = (this.time * 5 + I * 0.17) % 1,
              D = 0.35 + w * 1.4;
            (this.view.Put("Wisp", this.x - D * Math.cos(E), this.y - 0.1 - D * Math.sin(E), -0.4, (0.5 - 0.3 * w) * this.burn, 0.9, 0.9, E, 0),
              I % 2 == 0 && this.Prop("Spark", this.x - D * Math.cos(E), this.y - 0.1 - D * Math.sin(E) + 0.2 * Math.sin(I * 5 + this.time * 30), 0.4, 0.13 * (1 - w) * this.burn, this.time * 9 + I, 0));
          }
        }
        if ((this.Rig(), this.mode == 2 && this.dashTime > 0 && !this.reduced)) {
          let E = 1 - this.dashTime / 0.57,
            I = Math.atan2(this.vy, this.vx);
          for (let w = 0; w < 13; w++) {
            let s = (E * 2.7 + w * 0.227) % 1,
              D = Math.sin(w * 2.399 + this.time * 8) * (0.74 - 0.39 * s),
              M = 0.56 + s * 3.48,
              G = this.x - M * Math.cos(I) - D * Math.sin(I),
              Y = this.y - M * Math.sin(I) + D * Math.cos(I);
            this.Prop("Spark", G, Y, -0.21, 0.16 * (1 - s) * Math.min(1, this.dashTime * 7), this.time * 9 + w, 0);
          }
        }
        if (this.mode == 2 && (this.dive || this.vx > 12) && !this.reduced) {
          let E = Math.atan2(this.vy, this.vx);
          for (let I = 0; I < 5; I++) {
            let w = (this.time * 3 + I * 0.384) % 1,
              s = 0.75 + w * 1.93,
              D = (I % 2 == 0 ? 1 : -1) * (0.128 + 0.144 * I),
              M = (0.041 + 0.39 * Math.sin(3.14159 * w)) * (this.dive ? 1.39 : 1);
            this.view.Put(
              "Wisp",
              this.x - s * Math.cos(E) - D * Math.sin(E),
              this.y - s * Math.sin(E) + D * Math.cos(E),
              -0.61,
              M,
              0.49,
              0.42,
              E,
              0,
            );
          }
        }
        if (this.impact > 0 || (this.mode == 2 && this.elapsed < 0.38)) {
          let E = this.impact > 0 ? this.impact : 0.38 - this.elapsed;
          for (let I = 0; I < 12; I++) {
            let w = 0.38 - E,
              s = I * 2.38;
            this.Prop(
              I % 3 == 0 ? "Spark" : "Dust",
              (this.impact > 0 ? this.lastX : 0) + w * 5 * Math.cos(s),
              (this.impact > 0 ? this.lastY : 2) + w * (3.46 + Math.sin(s) * 2) - 6 * w * w,
              0.821,
              E * 0.563,
              s + w * 5,
              0,
            );
          }
        }
        if (this.flash > 0)
          for (let E = 0; E < 7; E++)
            this.Prop(
              "Spark",
              this.lootX + Math.cos(E * 2.39) * (0.29 - this.flash) * 4,
              this.lootY + Math.sin(E * 2.39) * (0.29 - this.flash) * 4,
              0.714,
              this.flash * 0.499,
              this.time * 7 + E,
              0,
            );
      }
    },
    Ds = class extends ws {
      constructor() {
        super(...arguments);
        IA(this, "ui");
        IA(this, "width", 1280);
        IA(this, "safe", 24);
        IA(this, "margin", 18);
        IA(this, "offline", !1);
        IA(this, "ink", "#163451");
        IA(this, "milk", "#fffbe9");
        IA(this, "gold", "#ffda37");
        IA(this, "pressX", 0);
        IA(this, "pressY", 0);
        IA(this, "held", !1);
        IA(this, "shop", !1);
        IA(this, "rocketHeld", !1);
        IA(this, "tab", 0);
        IA(this, "bought", "");
        IA(this, "boughtTime", 0);
        IA(this, "save", null);
        IA(this, "pages", {});
        IA(this, "panel", null);
      }
      Item(A) {
        return CL_SHOP.find((B) => B.key == A);
      }
      Cost(A) {
        let B = this.upg[A.key];
        return A.kind == "use" ? A.cost[0] : B >= A.max ? 0 : A.cost[B];
      }
      Afford(A) {
        return (A.gem ? this.gems : this.bank) >= this.Cost(A);
      }
      Buy(A) {
        let B = this.Cost(A);
        !B ||
          !this.Afford(A) ||
          this.level < A.lv ||
          (A.gem ? (this.gems -= B) : (this.bank -= B),
          this.upg[A.key]++,
          A.kind == "gear" && this.upg[A.key] == 1 && (this.equip[A.slot] = A.key),
          A.kind == "use" && !this.bag.includes(A.key) && this.bag.length < CL_BAG && this.bag.push(A.key),
          this.Apply(),
          (this.bought = A.key),
          (this.boughtTime = 0.6),
          this.Cue(4),
          this.save && this.save());
      }
      Wear(A) {
        if (A.kind == "use") {
          let B = this.bag.indexOf(A.key);
          B >= 0 ? this.bag.splice(B, 1) : this.upg[A.key] > 0 && this.bag.length < CL_BAG && this.bag.push(A.key);
          (this.Cue(2), this.save && this.save());
          return;
        }
        A.kind != "gear" ||
          this.upg[A.key] < 1 ||
          ((this.equip[A.slot] = this.equip[A.slot] == A.key ? "" : A.key), this.Apply(), this.Cue(2), this.save && this.save());
      }
      WearSet(A) {
        A.items.every((B) => this.upg[B] > 0) && (A.items.forEach((B) => (this.equip[this.Item(B).slot] = B)), this.Apply(), this.Cue(11), this.save && this.save());
      }
      Screen(B, g) {
        let C = 720 / this.span;
        return [this.width / 2 + (B - this.cx) * C, 360 - (g - this.cy) * C, C];
      }
      ShopRect() {
        let A = this.width * 0.37,
          B = this.width - this.safe - 12;
        return [A, B, B - A];
      }
      TabItems() {
        return this.tab == CL_SETTAB ? CL_SETS : CL_SHOP.filter((A) => A.tab == this.tab);
      }
      Pages() {
        return Math.ceil(this.TabItems().length / 6);
      }
      ShopCards() {
        let [A, , B] = this.ShopRect(),
          g = (B - 68) / 3,
          C = 256,
          E = (this.pages || (this.pages = {}))[this.tab] || 0;
        return this.TabItems()
          .slice(E * 6, E * 6 + 6)
          .map((I, w) => ({ item: I, x: A + 20 + g / 2 + (w % 3) * (g + 14), y: 104 + C / 2 + Math.floor(w / 3) * (C + 12), w: g, h: C }));
      }
      SlotXY(A) {
        let B = this.width * 0.185,
          g = Math.min(84, this.width * 0.064);
        return [B + (A - (CL_SLOTS.length - 1) / 2) * g, 562, g * 0.86];
      }
      BagXY(A) {
        return [this.width * 0.185 + (A - 1) * 54 + 30, 626, 44];
      }
      Fit(A, B, g) {
        return Math.min(g, (B * 1.75) / Math.max(1, A.length));
      }
      PaintShop() {
        let [A, B, g] = this.ShopRect(),
          C = this.width * 0.185;
        (this.Banner("FARM SHOP", C, 58, Math.min(62, this.width * 0.05), this.milk),
          this.ui.Box(C - 66, 122, 170, 46, 23, "#163451d9"),
          this.ui.Icon(0, C - 140, 120, 46),
          this.ui.Text("" + this.bank, C - 56, 121, 28, this.milk, 0));
        for (let I = 0; I < CL_SLOTS.length; I++) {
          let [w, s, D] = this.SlotXY(I),
            M = this.equip[CL_SLOTS[I]],
            Y = M && this.Item(M);
          (this.ui.Box(w, s + 3, D, D, D / 2, this.ink),
            this.ui.Box(w, s, D, D, D / 2, Y ? "#fff1c8" : "#ffffff80"),
            Y ? this.ui.Art(Y.art, w, s - 2, D * 0.72, 0, this.time) : this.ui.Text(CL_SLOTS[I].toUpperCase(), w, s, 14, this.ink, 0));
        }
        CL_BAG && this.ui.Text("BAG", C - 86, 625, 22, this.milk, 3);
        for (let I = 0; I < CL_BAG; I++) {
          let [w, s, D] = this.BagXY(I),
            M = this.bag[I] && this.Item(this.bag[I]);
          (this.ui.Box(w, s + 2, D, D, 12, this.ink),
            this.ui.Box(w, s, D, D, 12, M ? "#ffe3a6" : "#ffffff60"),
            M && (this.ui.Art(M.art, w, s, D * 0.78, 0, this.time), this.ui.Text("" + this.upg[M.key], w + 16, s + 15, 16, this.milk, 2)));
        }
        (this.Button(C, 684, 210, 48, "#19bccc", "#13738d"), this.ui.Text("BACK", C, 682, 30, this.milk, 4));
        (this.ui.Box((A + B) / 2, 366, g + 14, 690, 40, this.ink),
          this.ui.Box((A + B) / 2, 362, g, 676, 36, "#eda445"),
          this.ui.Box((A + B) / 2, 356, g - 4, 664, 34, "#fff1c8"));
        let I = (g - 40) / CL_TABS.length;
        for (let w = 0; w < CL_TABS.length; w++) {
          let s = A + 20 + I / 2 + w * I,
            D = w == this.tab;
          (this.ui.Box(s, 66, I - 8, 56, 20, D ? "#df8310" : w == CL_SETTAB ? "#7b3fa0" : "#13738d"),
            this.ui.Box(s, 62, I - 8, 52, 20, D ? "#ffca28" : w == CL_SETTAB ? "#b06ad6" : "#19bccc"),
            this.ui.Text(CL_TABS[w], s, 61, 25 * Math.min(1, I / 150), this.milk, 3));
        }
        let o = this.Pages(),
          q = this.pages[this.tab] || 0;
        if (o > 1) {
          (this.Button(A + 70, 664, 90, 38, q > 0 ? "#19bccc" : "#9fb0c0", q > 0 ? "#13738d" : "#6b7c8c"),
            this.ui.Text("<", A + 70, 661, 30, this.milk, 3),
            this.Button(B - 70, 664, 90, 38, q < o - 1 ? "#19bccc" : "#9fb0c0", q < o - 1 ? "#13738d" : "#6b7c8c"),
            this.ui.Text(">", B - 70, 661, 30, this.milk, 3));
          for (let w = 0; w < o; w++) this.ui.Box((A + B) / 2 + (w - (o - 1) / 2) * 30, 662, 16, 16, 8, w == q ? "#df8310" : "#d9b98a");
        }
        if (this.tab == CL_SETTAB) {
          for (let { item: w, x: s, y: D, w: M, h: G } of this.ShopCards()) {
            let Y = w.items.map((h) => this.Item(h)),
              k = w.items.every((h) => this.Worn(h)),
              i = w.items.every((h) => this.upg[h] > 0),
              P = Math.min(1, M / 240);
            (this.ui.Box(s, D + 4, M, G, 26, k ? "#439527" : "#8a4fb0"),
              this.ui.Box(s, D, M, G, 26, k ? "#d7f5b8" : "#f1e0ff"),
              this.ui.Text(w.name + " SET", s, D - G / 2 + 30, 26 * P, "#5b2a7a", 0));
            Y.forEach((h, t) => {
              let J = s + (t - 1) * 66 * P,
                L = this.upg[h.key] > 0;
              (this.ui.Box(J, D - 40, 60 * P, 60 * P, 30 * P, L ? "#fff6dc" : "#d8c4e0"),
                this.ui.Art(h.art, J, D - 40, 48 * P, 0, this.time, L ? 1 : 0.35),
                this.Worn(h.key) && this.ui.Text("\u2713", J + 22 * P, D - 18, 24, "#439527", 2));
            });
            (this.ui.Text(w.items.map((h) => this.Item(h).name).join(", "), s, D + 10, this.Fit(Y.map((h) => h.name).join(", "), M, 15), "#7a4a1e", 0),
              this.ui.Text(w.info, s, D + 40, 22 * P, "#5b2a7a", 0),
              k
                ? this.ui.Text("SET BONUS ON!", s, D + 96, 26 * P, "#439527", 0)
                : i
                  ? (this.Button(s, D + 96, M - 24, 42, "#b06ad6", "#7b3fa0"), this.ui.Text("WEAR SET", s, D + 93, 24, this.milk, 3))
                  : this.ui.Text("Collect all 3 pieces", s, D + 96, 19 * P, "#8a6a9a", 0));
          }
          return;
        }
        for (let { item: w, x: s, y: D, w: M, h: G } of this.ShopCards()) {
          let Y = this.upg[w.key],
            k = this.Cost(w),
            i = this.level < w.lv,
            h = !i && k > 0 && this.Afford(w),
            t = w.kind == "gear" && this.equip[w.slot] == w.key && Y > 0,
            n = w.kind == "use" && this.bag.includes(w.key),
            P = Math.min(1, M / 240),
            J = this.bought == w.key && this.boughtTime > 0 ? 1 + 0.25 * Math.sin(this.boughtTime * 18) * this.boughtTime : 1;
          (this.ui.Box(s, D + 4, M, G, 26, t || n ? "#439527" : "#d98b3a"),
            this.ui.Box(s, D, M, G, 26, t || n ? "#d7f5b8" : "#ffe3a6"),
            this.ui.Box(s, D - 62, 108 * P, 108 * P, 54 * P, i ? "#d8c4a0" : "#fff6dc"),
            this.ui.Art(i ? "lock" : w.art, s, D - 62, (i ? 60 : 84) * P * J, w.art == "rocket" ? -0.5 : 0, this.time),
            this.ui.Text(w.name, s, D + 10, this.Fit(w.name, M, 24), this.ink, 0),
            this.ui.Text(i ? "Unlocks at level " + w.lv : w.info, s, D + 36, this.Fit(i ? "Unlocks at level 10" : w.info, M, 17), "#7a4a1e", 0));
          if (w.kind == "use") this.ui.Text("You have " + Y, s, D + 62, 18, "#439527", 0);
          else if (w.max > 1) for (let q = 0; q < w.max; q++) this.ui.Box(s + (q - (w.max - 1) / 2) * 24 * P, D + 62, 18 * P, 10, 5, q < Y ? "#7dd938" : "#c9a97a");
          (t || n) && (this.ui.Box(s + M / 2 - 50, D - G / 2 + 22, 84, 26, 13, "#439527"), this.ui.Text(t ? "WEARING" : "IN BAG", s + M / 2 - 50, D - G / 2 + 21, 16, this.milk, 0));
          w.gem && !i && k > 0 && (this.ui.Box(s - M / 2 + 40, D - G / 2 + 22, 64, 26, 13, "#7b3fa0"), this.ui.Text("RARE", s - M / 2 + 40, D - G / 2 + 21, 16, this.milk, 0));
          let o = D + 98;
          i
            ? (this.Button(s, o, M - 24, 42, "#9fb0c0", "#6b7c8c"), this.ui.Text("LEVEL " + w.lv, s, o - 2, 24, this.milk, 3))
            : k
              ? (this.Button(s, o, M - 24, 42, h ? "#7dd938" : "#9fb0c0", h ? "#439527" : "#6b7c8c"),
                w.gem ? this.ui.Art("gem", s - 34, o - 2, 30) : this.ui.Icon(0, s - 34, o - 2, 34),
                this.ui.Text("" + k, s + 12, o - 3, 26, this.milk, 3),
                ((w.kind == "gear" && Y > 0 && !t) || (w.kind == "use" && Y > 0 && !n)) && this.ui.Text(w.kind == "use" ? "tap picture to pack" : "tap picture to wear", s, D - 6, 14, "#13738d", 0))
              : w.kind == "gear"
                ? (this.Button(s, o, M - 24, 42, t ? "#ffca28" : "#19bccc", t ? "#df8310" : "#13738d"), this.ui.Text(t ? "TAKE OFF" : "WEAR", s, o - 3, 24, this.milk, 3))
                : this.ui.Text("MAXED OUT!", s, o - 3, 26, "#439527", 0);
        }
      }
      ShopTap(B, g) {
        let [C, E, I] = this.ShopRect();
        if (Math.abs(B - this.width * 0.185) < 105 && Math.abs(g - 684) < 28) return ((this.shop = !1), void this.save?.());
        for (let w = 0; w < CL_SLOTS.length; w++) {
          let [s, D, M] = this.SlotXY(w);
          if (Math.hypot(B - s, g - D) < M / 2 && this.equip[CL_SLOTS[w]]) return ((this.equip[CL_SLOTS[w]] = ""), this.Apply(), this.Cue(2), void this.save?.());
        }
        for (let w = 0; w < CL_BAG; w++) {
          let [s, D, M] = this.BagXY(w);
          if (Math.abs(B - s) < M / 2 && Math.abs(g - D) < M / 2 && this.bag[w]) return (this.bag.splice(w, 1), this.Cue(2), void this.save?.());
        }
        let w = (I - 40) / CL_TABS.length;
        if (Math.abs(g - 62) < 30 && B > C + 20 && B < E - 20) return ((this.tab = Math.min(CL_TABS.length - 1, Math.floor((B - C - 20) / w))), void this.Cue(0));
        let s = this.Pages(),
          D = (this.pages || (this.pages = {}))[this.tab] || 0;
        if (s > 1 && Math.abs(g - 664) < 26) {
          if (Math.abs(B - (C + 70)) < 50 && D > 0) return ((this.pages[this.tab] = D - 1), void this.Cue(0));
          if (Math.abs(B - (E - 70)) < 50 && D < s - 1) return ((this.pages[this.tab] = D + 1), void this.Cue(0));
        }
        for (let { item: M, x: G, y: Y, w: k } of this.ShopCards()) {
          if (Math.abs(B - G) < k / 2 - 12 && Math.abs(g - (Y + 98)) < 26) {
            if (this.tab == CL_SETTAB) return void this.WearSet(M);
            this.Cost(M) ? this.Buy(M) : this.Wear(M);
            return;
          }
          if (this.tab != CL_SETTAB && Math.abs(B - G) < 60 && Math.abs(g - (Y - 62)) < 60 && this.level >= M.lv) {
            this.Wear(M);
            return;
          }
        }
      }
      // Gear drawn on the chicken, in screen space, following its position, size and tilt
      PaintGear() {
        if (this.mode > 3 && !this.shop) return;
        let [g, C, E] = this.Screen(this.x, this.rigY),
          I = E * this.scale,
          w = -this.rigRoll,
          s = (D, M, G, Y, k = 0, i = 1) => {
            let h = Math.cos(w),
              t = Math.sin(w),
              P = D * I,
              J = -M * I;
            this.ui.Art(G, g + P * h - J * t, C + P * t + J * h, Y * I, w + k, this.time, i);
          };
        for (let D of ["back", "feet", "neck", "face", "head"]) {
          let M = this.equip[D],
            G = M && this.Item(M);
          if (!G || !this.upg[M]) continue;
          let Y = G.on || D,
            k = typeof Y == "string" ? CL_PLACE[Y] : Y,
            i = this.time;
          Y == "feet"
            ? (s(-0.2, -0.92, G.art, 0.42), s(0.22, -0.95, G.art, 0.42))
            : Y == "pal"
              ? s(k[0], k[1] + 0.15 * Math.sin(i * 5), G.art, k[2], 0.1 * Math.sin(i * 3))
              : Y == "ball"
                ? s(k[0], k[1], G.art, k[2], 0, 0.55)
                : s(k[0], k[1], G.art, k[2], k[3] + (Y == "cape" ? 0.08 * Math.sin(i * 9) : Y == "above" ? 0.15 * Math.sin(i * 2.3) : 0));
        }
        if (this.mode == 2 && this.left.bees > 0 && this.elapsed > 0.8 && this.vy <= 0.5)
          for (let D = 0; D < 6; D++) {
            let M = this.time * 6 + D * 1.05;
            s(0.9 * Math.cos(M), 0.6 + 0.5 * Math.sin(M * 1.3), "bee", 0.3, 0.3 * Math.sin(M * 7));
          }
      }
      // 2D obstacles, gems and helpers drawn over the 3D world
      PaintWorld() {
        let A = this.width / 2 / (720 / this.span) + 3,
          B = Math.max(0, Math.floor((this.cx - A - 20) / 16));
        if (this.upg.pig && this.mode < 4 && Math.abs(10.5 - this.cx) < A) {
          let [g, C, E] = this.Screen(10.5, 0.95);
          this.ui.Art("pig", g, C, 1.5 * E, 0, this.time, this.mode == 2 && this.left.pig < 1 ? 0.5 : 1);
        }
        for (let g = B; g <= B + 5; g++) {
          let C = this.ObsKind(g),
            E = CL_OBS[C];
          if (E && E.art && Math.abs(this.ObsX(g) - this.cx) < A) {
            let I = g == this.obsHit && this.obsAge >= 0 ? this.obsAge : -1,
              w = I < 0 ? 0 : Math.sin(I * 26) * Math.exp(-I * 4.5),
              s = E.fx == "fly",
              [D, M, G] = this.Screen(this.ObsX(g) + (s ? 0.4 * Math.sin(this.time * 1.3 + g) : 0), s ? this.ObsY(g) : E.y),
              Y = this.saved[g % 64] == g && s;
            this.ui.Art(E.art, D, M, E.size * G * (1 + 0.1 * w), 0.15 * w, this.time + g, Y ? 0.35 : 1);
          }
          for (let I = g * 7; I < g * 7 + 7; I++) {
            if (!this.IsGem(I) || this.taken[I % 320] == I || Math.abs(this.LootX(I) - this.cx) > A) continue;
            let [w, s, D] = this.Screen(this.LootX(I), this.LootY(I) + 0.08 * Math.sin(this.time * 4 + I));
            this.ui.Art("gem", w, s, 0.85 * D, 0.15 * Math.sin(this.time * 3 + I), this.time);
          }
        }
      }
      Pill(B, g, C, E, I = -1) {
        let w = 74 + 16 * ("" + E).length;
        return (
          this.ui.Box(B + w / 2, g + 2, w, 52, 24, "#ffffff91"),
          this.ui.Box(B + w / 2, g, w - 2, 49, 24, "#163451ed"),
          I >= 0 ? this.ui.Icon(I, B + 21, g - 2, 66) : this.ui.Art(C, B + 24, g - 1, 46, 0, this.time),
          this.ui.Text("" + E, B + 50 + (w - 50) / 2, g - 1, 30, this.milk, 0),
          B + w + 12
        );
      }
      SideButtons() {
        return [];
        return [
          ["WORLDS", "globe", "worlds"],
          ["DAILY", "calendar", "daily"],
          ["GIFTS", "gift", "gifts"],
          ["CUP", "trophy", "cup"],
        ].map(([A, B, g], C) => ({ label: A, art: B, panel: g, x: this.safe + 58, y: 196 + C * 112 }));
      }
      PaintSide() {
        for (let A of this.SideButtons()) {
          (this.ui.Box(A.x, A.y + 4, 84, 84, 42, this.ink),
            this.ui.Box(A.x, A.y, 80, 80, 40, A.panel == "cup" ? "#ffca28" : A.panel == "gifts" ? "#ff7eb6" : A.panel == "daily" ? "#7dd938" : "#19bccc"),
            this.ui.Art(A.art, A.x, A.y - 2, 60, 0, this.time),
            this.ui.Text(A.label, A.x, A.y + 50, 20, this.milk, 3));
          let B = A.panel == "daily" ? (this.DailyReady() ? "!" : "") : A.panel == "gifts" ? (this.gifts ? "" + this.gifts : "") : "";
          B && (this.ui.Box(A.x + 30, A.y - 30, 30, 30, 15, "#ef3b2d"), this.ui.Text(B, A.x + 30, A.y - 31, 20, this.milk, 0));
        }
      }
      PanelBox() {
        let A = Math.min(this.width - 80, 940);
        return [this.width / 2, A];
      }
      PaintPanel() {
        let [A, B] = this.PanelBox(),
          g = this.panel,
          C = A - B / 2;
        (this.ui.Box(A, 360, this.width, 720, 0, "#10284697"),
          this.ui.Box(A, 372, B + 16, 600, 50, this.ink),
          this.ui.Box(A, 368, B, 584, 46, "#eda445"),
          this.ui.Box(A, 362, B - 4, 572, 44, "#fff1c8"),
          this.Banner({ worlds: "WORLDS", daily: "DAILY REWARDS", gifts: "GIFT BOXES", cup: "WEEKLY CUP", hearts: "AD BREAK" }[g], A, 100, 54, this.milk),
          this.ui.Box(C + B - 24, 96, 56, 56, 28, this.ink),
          this.ui.Box(C + B - 24, 92, 52, 52, 26, "#ef5f4a"),
          this.ui.Text("X", C + B - 24, 90, 30, this.milk, 3));
        if (g == "worlds") {
          let E = (B - 80) / 3;
          CL_WORLDS.forEach((I, w) => {
            let s = C + 30 + E / 2 + (w % 3) * (E + 10),
              D = 250 + Math.floor(w / 3) * 236,
              M = this.level < I.lv,
              G = this.world == w;
            (this.ui.Box(s, D + 4, E, 222, 24, G ? "#439527" : "#d98b3a"),
              this.ui.Box(s, D, E, 222, 24, G ? "#d7f5b8" : "#ffe3a6"),
              this.ui.Sky(s, D - 30, E - 20, 128, 18, I.sky),
              this.ui.Art(M ? "lock" : "w" + w, s, D - 30, M ? 70 : 110, 0, this.time),
              this.ui.Text(I.name, s, D + 58, 28, this.ink, 0),
              this.ui.Text(M ? "Unlocks at level " + I.lv : I.coin ? "+" + Math.round(100 * I.coin) + "% coins" + (I.grav < 1 ? ", low gravity" : "") : "Home sweet home", s, D + 88, 18, "#7a4a1e", 0),
              G && (this.ui.Box(s + E / 2 - 44, D - 92, 72, 26, 13, "#439527"), this.ui.Text("HERE", s + E / 2 - 44, D - 93, 16, this.milk, 0)));
          });
        } else if (g == "daily") {
          let E = (B - 60) / 7,
            I = this.DailyIndex(),
            w = this.DailyReady();
          CL_DAILY.forEach((s, D) => {
            let M = C + 30 + E / 2 + D * E,
              G = w && D == I,
              Y = w ? D < I : D <= (this.daily.streak - 1) % 7;
            (this.ui.Box(M, 334, E - 10, 230, 18, G ? "#ffca28" : Y ? "#b7e59a" : "#ffe3a6"),
              this.ui.Text("DAY " + (D + 1), M, 238, 22, this.ink, 0),
              s.gems ? this.ui.Art("gem", M, 312, 56) : s.item ? this.ui.Art(this.Item(s.item).art, M, 312, 60) : s.gifts ? this.ui.Art("gift", M, 312, 60) : this.ui.Icon(0, M, 312, 66),
              this.ui.Text(s.gems ? s.gems + " gems" : s.item ? s.n + "x " + this.Item(s.item).name.split(" ").pop() : s.gifts && !s.coins ? "Gift box" : s.coins + " coins", M, 380, this.Fit("10 gems + more", E, 18), this.ink, 0),
              s.coins && s.gems && this.ui.Text("+ coins & gift", M, 404, this.Fit("+ coins & gift", E, 16), "#7a4a1e", 0),
              Y && this.ui.Text("\u2713", M, 430, 34, "#439527", 2));
          });
          w
            ? (this.Button(A, 560, 300, 70, "#7dd938", "#439527"), this.ui.Text("CLAIM!", A, 556, 40, this.milk, 4))
            : this.ui.Text("Come back tomorrow for day " + ((this.daily.streak % 7) + 1) + "!", A, 556, 30, this.ink, 0);
          this.ui.Text("Miss a day and you start again at day 1", A, 490, 20, "#7a4a1e", 0);
        } else if (g == "gifts") {
          let E = this.giftWon;
          (this.ui.Art("gift", A - (E ? 200 : 0), 300, 190, this.gifts ? 0.08 * Math.sin(this.time * 9) : 0, this.time),
            this.ui.Text("You have " + this.gifts + " gift box" + (this.gifts == 1 ? "" : "es"), A, 440, 30, this.ink, 0),
            this.ui.Text("Get gifts by levelling up, daily rewards and the Weekly Cup", A, 478, 19, "#7a4a1e", 0),
            E &&
              (this.ui.Box(A + 160, 300, 300, 190, 24, "#fff6dc"),
              E.gems ? this.ui.Art("gem", A + 160, 280, 90) : E.coins ? this.ui.Icon(0, A + 160, 280, 100) : E.hearts ? this.ui.Art("heart", A + 160, 280, 90) : this.ui.Art(E.art, A + 160, 280, 90),
              this.ui.Text((E.coins ? "+" + E.coins + " " : E.gems ? "+" + E.gems + " " : "") + E.label, A + 160, 360, this.Fit(E.label + "+000 ", 300, 26), "#439527", 0)),
            this.gifts > 0 ? (this.Button(A, 560, 300, 70, "#ff7eb6", "#c2457f"), this.ui.Text("OPEN", A, 556, 40, this.milk, 4)) : this.ui.Text("No gifts right now", A, 556, 28, this.ink, 0));
        } else if (g == "cup") {
          let E = this.CupTable(this.WeekId(), this.CupProgress()),
            I = Math.ceil((1 - this.CupProgress()) * 7 * 24);
          (this.ui.Text("Fly as far as you can this week and beat the farm bots!", A, 152, 20, "#7a4a1e", 0),
            this.ui.Text("Ends in " + Math.floor(I / 24) + "d " + (I % 24) + "h   \u2022   1st: 20 gems   2nd: 10   3rd: 5", A, 180, 20, this.ink, 0));
          E.forEach((w, s) => {
            let D = 216 + s * 36;
            (w.me && this.ui.Box(A, D, B - 120, 34, 17, "#ffca28"),
              this.ui.Text("#" + (s + 1), C + 110, D, 22, s < 3 ? "#df8310" : this.ink, 0),
              this.ui.Text(w.name, A - 60, D, 22, this.ink, 0),
              this.ui.Text(w.score + " m", C + B - 130, D, 22, this.ink, 0));
          });
          this.cupNote && this.ui.Text(this.cupNote, A, 620, 22, "#439527", 0);
        } else if (g == "hearts") {
          let E = this.AdLeft(),
            I = Math.max(0, Math.ceil((this.heartAt - Date.now()) / 1e3));
          (this.ui.Text("Out of lives!", A, 168, 34, this.ink, 0),
            this.ui.Text("Watch the ad, or wait: next life in " + Math.floor(I / 60) + ":" + ("" + (I % 60)).padStart(2, "0"), A, 206, 22, "#7a4a1e", 0),
            this.ui.Box(A, 330, Math.min(480, B - 80), 210, 18, "#163451"),
            this.ui.Text("AD", A, 300, 64, "#ffffff40", 7),
            this.ui.Text(E ? "Your ad plays here  \u2022  " + E : "Thanks for watching!", A, 380, 26, this.milk, 0));
          for (let w = 0; w < CL_LIVES; w++) this.ui.Art("heart", A + (w - 3) * 60, 482, 52, 0, this.time, E ? 0.25 : 1);
          (this.Button(A, 572, 300, 70, E ? "#9fb0c0" : "#7dd938", E ? "#6b7c8c" : "#439527"),
            this.ui.Text(E ? "WAIT " + E : "GET " + CL_LIVES + " LIVES", A, 568, 34, this.milk, 3));
        }
      }
      PanelTap(B, g) {
        let [C, E] = this.PanelBox(),
          I = C - E / 2,
          w = this.panel;
        if (w == "hearts") {
          if (Math.abs(g - 572) < 40 && Math.abs(B - C) < 150) return void (!this.AdLeft() && ((this.hearts = CL_LIVES), (this.heartAt = 0), (this.panel = null), this.Cue(11), this.save?.()));
          (Math.hypot(B - (I + E - 24), g - 92) < 34 || Math.abs(B - C) > E / 2 + 10) && (this.panel = null);
          return;
        }
        if ((Math.hypot(B - (I + E - 24), g - 92) < 34 || Math.abs(B - C) > E / 2 + 10 || g < 70 || g > 672) && w) return ((this.panel = null), (this.giftWon = null), void this.save?.());
        if (w == "worlds") {
          let s = (E - 80) / 3;
          CL_WORLDS.forEach((D, M) => {
            let G = I + 30 + s / 2 + (M % 3) * (s + 10),
              Y = 250 + Math.floor(M / 3) * 236;
            Math.abs(B - G) < s / 2 && Math.abs(g - Y) < 111 && this.level >= D.lv && ((this.world = M), this.Apply(), this.Cue(11), this.save?.());
          });
        } else
          w == "daily"
            ? Math.abs(g - 560) < 40 && Math.abs(B - C) < 160 && this.ClaimDaily()
            : w == "gifts"
              ? Math.abs(g - 560) < 40 && Math.abs(B - C) < 160 && this.OpenGift()
              : w == "hearts" &&
                Math.abs(g - 540) < 40 &&
                (!1 && Math.abs(B - (C - 160)) < 140
                  ? this.gems >= 5 && ((this.gems -= 5), (this.hearts = 5), (this.heartAt = 0), this.Cue(11), this.save?.())
                  : Math.abs(B - C) < 115 && (this.panel = null));
      }
      PaintLevel(B, g) {
        let C = Math.min(1, this.xp / CL_Need(this.level));
        (this.ui.Box(B + 58, g + 2, 130, 48, 24, "#ffffff91"),
          this.ui.Box(B + 58, g, 128, 45, 23, "#163451ed"),
          this.ui.Box(B + 76, g + 11, 80, 9, 5, "#ffffff30"),
          C > 0 && this.ui.Box(B + 36 + 40 * C, g + 11, 80 * C, 9, 5, this.gold),
          this.ui.Box(B + 10, g, 50, 50, 25, "#df8310"),
          this.ui.Box(B + 10, g - 2, 46, 46, 23, "#ffca28"),
          this.ui.Text("" + this.level, B + 10, g - 2, 28, this.milk, 3),
          this.ui.Text("LEVEL", B + 76, g - 9, 19, this.milk, 0));
      }
      MissionLine() {
        let A = CL_MISSIONS[this.Active()[0]];
        return A ? "Mission: " + A.text + "  (+" + A.reward + ")" : "All missions done! Go for 5000 m";
      }
      PaintMissions(B, g) {
        let C = this.Active();
        if (!C.length) {
          (this.ui.Box(B, g + 20 + 21 * 3, 380, 52 + 42 * 3, 22, "#163451c8"), this.ui.Text("TRIALS", B, g + 22, 24, this.gold, 0));
          CL_TRIALS.forEach((E, I) => {
            let w = this.trials[E.key] || 0;
            (this.ui.Text(E.label, B - 120, g + 61 + 42 * I, 20, this.milk, 0),
              this.ui.Text("\u2605".repeat(w) + "\u2606".repeat(5 - w), B - 10, g + 61 + 42 * I, 22, this.gold, 0),
              this.ui.Text(w < 5 ? E.steps[w] + E.unit.replace(" high", "") : "DONE", B + 125, g + 61 + 42 * I, 19, this.milk, 0));
          });
          return;
        }
        (this.ui.Box(B, g + 20 + 21 * C.length, 380, 52 + 42 * C.length, 22, "#163451c8"), this.ui.Text("MISSIONS", B, g + 22, 24, this.gold, 0));
        C.forEach((E, I) => {
          let w = CL_MISSIONS[E];
          (this.ui.Box(B - 165, g + 62 + 42 * I, 18, 18, 5, "#ffffff40"),
            this.ui.Text(w.text, B + 6, g + 61 + 42 * I, Math.min(22, 600 / w.text.length), this.milk, 0),
            this.ui.Icon(0, B + 160, g + 61 + 42 * I, 26));
        });
      }
      Button(B, g, C, E, I, w) {
        let s = Math.min(29, E * 0.47);
        (this.ui.Box(B, g + 3, C + 9, E + 11, s + 4, this.ink),
          this.ui.Box(B, g + 4, C, E + 1, s, w),
          this.ui.Box(B, g - 2, C, E - 6, s, I),
          this.ui.Box(B, g - E * 0.5 + 6, C - 28, 5, 3, "#ffffff65"));
      }
      Counter(B, g, C) {
        let E = C >= 1e4 ? 192 : 139;
        (this.ui.Box(g + E / 2, this.margin + 38, E, 52, 24, "#ffffff91"),
          this.ui.Box(g + E / 2, this.margin + 36, E - 2, 49, 24, "#163451ed"),
          this.ui.Icon(B, g + 21, this.margin + 34, 66),
          this.ui.Text("" + C, g + E * 0.5 + 18, this.margin + 35, 32, this.milk, 0));
      }
      Banner(B, g, C, E, I) {
        (this.ui.Text(B, g, C + 6, E, "#b76422", E * 0.147), this.ui.Text(B, g, C, E, I, E * 0.093));
      }
      DashX() {
        return this.width - this.safe - 347;
      }
      DashY() {
        return this.width - 2 * this.safe < 770 ? 490 : 627;
      }
      Paint() {
        (this.PaintMain(), this.panel && !this.shop && this.width >= 720 && this.PaintPanel());
      }
      PaintMain() {
        let B = this.width / 2,
          g = this.width - this.safe - 40;
        if (this.width < 720) {
          (this.ui.Box(B, 360, this.width, 720, 0, this.ink),
            this.ui.Text("TURN YOUR DEVICE", B, 334, this.width * 0.076, this.gold, 0),
            this.ui.Text("Play in landscape", B, 385, this.width * 0.058, this.milk, 0));
          return;
        }
        if ((this.Hearts(), this.shop || this.PaintWorld(), this.PaintGear(), this.shop)) {
          this.PaintShop();
          return;
        }
        this.toastTime > 0 &&
          !this.paused &&
          this.mode != 4 &&
          (this.ui.Box(B, 178, Math.min(this.width - 40, 15.5 * this.toast.length + 70), 54, 27, "#163451e0"),
          this.ui.Text(this.toast, B, 177, 28, this.gold, 0));
        if (this.paused || this.mode == 4) {
          (this.ui.Box(B, 360, this.width, 720, 0, "#10284697"),
            this.ui.Box(B, 365, 572, 568, 56, this.ink),
            this.ui.Box(B, 361, 556, 548, 50, "#eda445"),
            this.ui.Box(B, 354, 554, 539, 50, "#fff1c8"),
            this.ui.Box(B, 351, 515, 502, 39, "#ffdf95"),
            this.paused
              ? (this.Banner("PIT STOP", B, 152, 64, this.milk),
                this.Button(B, 260, 404, 76, "#19bccc", "#13738d"),
                this.ui.Icon(this.muted ? 6 : 5, B - 145, 260, 56),
                this.ui.Text(this.muted ? "Sound off" : "Sound on", B + 16, 258, 37, this.milk, 3),
                this.Button(B, 364, 404, 76, "#19bccc", "#13738d"),
                this.ui.Text(this.reduced ? "Shake off" : "Shake on", B, 362, 37, this.milk, 3),
                this.ui.Text("Tap to flap   /   Hold to glide", B, 447, 28, this.ink, 0),
                this.Button(B, 532, 404, 91, "#80d739", "#419125"),
                this.ui.Text("RESUME", B, 530, 48, this.milk, 5))
              : (this.Banner(this.record ? "NEW RECORD!" : this.crashed ? "CRASH LANDING" : "TOUCHDOWN", B, 148, 59, this.gold),
                this.ui.Text("" + this.Distance() + " m", B, 237, 80, this.milk, 7),
                this.ui.Text("Best  " + this.best + " m     \u2605 " + this.TrialStars() + "/15 trials", B, 301, 30, this.ink, 0),
                this.ui.Icon(0, B - 152, 360, 54),
                this.ui.Text("" + this.coins, B - 96, 360, 37, this.ink, 0),
                this.ui.Icon(1, B + 54, 360, 54),
                this.ui.Text("" + this.eggs, B + 105, 360, 37, this.ink, 0),
                this.trialNote
                  ? this.ui.Text(this.trialNote, B, 415, 24, "#b06ad6", 0)
                  : this.leveled
                  ? this.ui.Text("LEVEL UP!  You are now level " + this.level, B, 415, 30, "#df8310", 0)
                  : this.ui.Text("" + this.hits + " bounces    /    " + this.maxStreak + "x best combo", B, 415, 28, this.ink, 0),
                this.ui.Text("+" + this.earnings + " coins" + (this.gemsWon ? "   +" + this.gemsWon + " gems" : " earned"), B, 472, 39, this.gold, 4),
                this.Button(B + 82, 553, 300, 81, "#7dd938", "#439527"),
                this.ui.Icon(8, B - 22, 552, 60),
                this.ui.Text("FLY AGAIN", B + 104, 551, 38, this.milk, 4),
                this.Button(B - 170, 553, 150, 81, "#ffca28", "#df8310"),
                this.ui.Text("SHOP", B - 170, 551, 38, this.milk, 4),
                this.ui.Text(this.TrialLine(), B, 690, 28, this.milk, 4)),
            this.offline && this.ui.Text("Storage unavailable  \u2022  Session only", B, 680, 27, this.milk, 3));
          return;
        }
        let C = this.mode >= 2;
        if (
          (C
            ? (this.Counter(0, this.safe + 8, this.coins),
              this.Counter(1, this.safe + 172, this.eggs),
              this.PaintLevel(this.safe + 172 + (this.eggs >= 1e4 ? 192 : 139) + 30, this.margin + 37),
              this.gemsFlight && this.Pill(this.safe + 8, this.margin + 165, "gem", this.gemsFlight))
            : (this.Pill(this.Pill(this.safe + 8, this.margin + 37, "", this.bank, 0), this.margin + 37, "heart", this.hearts + "/" + CL_LIVES), this.PaintLevel(this.safe + 22, this.margin + 100)),
          this.Button(g, this.margin + 39, 69, 69, "#1bb8d1", "#066b95"),
          this.ui.Icon(4, g, this.margin + 37, 55),
          this.mode == 0)
        ) {
          let E = Math.min(1, this.width / 1220),
            I = B - 31,
            w = Math.sin(this.time * 3) * 2.65;
          (this.ui.Icon(2, I - 151 * E, 66 + w, 83 * E),
            this.ui.Icon(10, I + 151 * E, 66 + w, 83 * E),
            this.Banner("CLUCK", I, 67 + w, 86 * E, this.milk),
            this.Banner("& LAUNCH", I, 138 + w, 75 * E, this.gold),
            this.ui.Text("BIRD BRAIN EDITION", I, 196 + w, 30 * E, this.milk, 4),
            CL_WORLDS.length > 1 && this.ui.Text("World: " + CL_WORLDS[this.world].name, I, 236 + w, 24 * E, this.gold, 3),
            this.panel || this.PaintSide(),
            this.PaintMissions(this.width - this.safe - 200, 150),
            this.Button(g - 140, this.margin + 39, 160, 69, "#ffca28", "#df8310"),
            this.ui.Text("SHOP", g - 140, this.margin + 37, 34, this.milk, 4),
            this.ui.Icon(3, B - 223 + Math.sin(this.time * 5) * 11, 653, 84),
            this.ui.Text("Pull back to launch", B + 29, 654, 46, this.milk, 5),
            this.best > 0 &&
              this.width > 1100 &&
              this.ui.Text("Best  " + this.best + " m", this.width - this.safe - 119, 655, 32, this.gold, 4));
        } else if (this.mode == 1)
          (this.ui.Text(this.power > 0.13 ? "Release!" : "Pull left", B, 594, 42, this.milk, 5),
            this.ui.Box(B, 655, 424, 51, 25, this.ink),
            this.power > 0.02 &&
              this.ui.Box(
                B - 204 + 204 * this.power,
                655,
                408 * this.power,
                35,
                17,
                this.power > 0.91 ? this.gold : "#58e8c1",
              ),
            this.ui.Text("" + Math.floor(this.power * 100) + "%", B, 653, 29, this.milk, 3));
        else {
          (this.ui.Text("" + this.Distance() + " m", B, this.margin + 29, 54, this.milk, 5),
            this.ui.Text("Best  " + this.best + " m", B, this.margin + 80, 26, this.gold, 3),
            this.ui.Text(Math.round(Math.hypot(this.vx, this.mode == 2 ? this.vy : 0) * 10) + " km/h    " + Math.max(0, Math.round((this.y - 0.63) * 4)) + " m up", B, this.margin + 110, 22, this.milk, 3),
            this.ui.Box(this.safe + 161, 650, 279, 43, 21, this.ink),
            this.energy > 0 &&
              this.ui.Box(this.safe + 33 + 1.285 * this.energy, 650, 2.57 * this.energy, 29, 14, "#43efc6"));
          for (let E = 1; E <= 3; E++) this.ui.Box(this.safe + 33 + 72 * E, 650, 4, 30, 1, this.ink);
          if ((this.ui.Icon(2, this.safe + 25, 644, 89), this.mode == 2)) {
            if (
              (this.Button(g - 165, 627, 128, 112, "#ee7043", "#a63336"),
              this.ui.Icon(7, g - 165, 610, 68),
              this.ui.Text("DIVE", g - 165, 659, 25, this.milk, 3),
              this.Button(g - 23, 627, 128, 112, this.energy >= 28 ? "#14c5cf" : "#829caf", "#126389"),
              this.ui.Icon(2, g - 23, 608, 73),
              this.ui.Text(this.glide ? "GLIDE" : "FLAP", g - 23, 659, 25, this.milk, 3),
              this.eggs > 0)
            ) {
              let E = this.DashX(),
                I = this.DashY();
              (this.Button(
                E,
                I,
                128,
                112,
                this.dashSpent ? "#677c98" : "#ffca28",
                this.dashSpent ? "#425371" : "#df8310",
              ),
                this.ui.Icon(1, E, I - 18, this.dashSpent ? 48 : 62 + (this.reduced ? 0 : 4 * Math.sin(this.time * 8))),
                this.ui.Text(this.dashSpent ? "USED" : "DASH", E, I + 32, 25, this.milk, 3));
            }
            if (
              (this.dashTime > 0.04 && this.ui.Text("EGG DASH!", B, 153, 43 + this.dashTime * 9, this.gold, 5),
              this.flights < 2 &&
                this.elapsed < 3.6 &&
                this.width > 1020 &&
                this.eggs == 0 &&
                this.dashTime <= 0 &&
                this.ui.Text("Tap to flap    \u2022    Hold to glide", B, 652, 29, this.milk, 3),
              this.bellHit && this.chain > 1.86)
            ) {
              let E = this.reduced ? 0 : 0.145 * Math.sin(21 * this.padAge) * Math.exp(-this.padAge * 5.5);
              (this.ui.Text("BELL BONUS!", B - 39, 207, 44 * (1 + E), this.gold, 5),
                this.ui.Icon(0, B + 107, 206, 49),
                this.ui.Text("+" + this.bellValue, B + 161, 205, 43, this.milk, 4));
            } else
              this.chain > 1.91 &&
                this.dashTime <= 0 &&
                this.ui.Text(
                  this.precision
                    ? "PERFECT DIVE!"
                    : this.landKind == 2
                      ? "MOO BOOST!"
                      : this.landKind == 1
                        ? "BOING!"
                        : "HAY DAY!",
                  B + 98,
                  201,
                  45,
                  this.gold,
                  5,
                );
            if (this.flights < 4 && !this.dive && !this.bellHit && !this.paused && this.elapsed > 0.5) {
              let E = 1 + 3 * Math.max(0, Math.floor((this.x + 15) / 48)),
                I = this.PadX(E) - this.x;
              I > 3 &&
                I < 14 &&
                this.y > 2 &&
                this.dashTime <= 0 &&
                this.chain < 1.91 &&
                this.ui.Text("Dive onto the cow for +" + this.bellValue + "!", B, 162, 29, this.milk, 4);
            }
            this.streak > 1 && this.ui.Text("" + this.streak + "x COMBO", g - 137, this.margin + 108, 33, this.gold, 4);
            let K = this.BoostX();
            if (K.blast) {
              let E = K.blast,
                I = this.left.blast > 0 && !this.dizzy;
              (this.Button(E, 530, 116, 100, I ? "#ff6b3d" : "#829caf", I ? "#a63336" : "#425371"), this.ui.Art("dynamite", E, 512, 62, 0, this.time), this.ui.Text(this.left.blast > 0 ? "BLAST x" + this.left.blast : "USED", E, 560, 23, this.milk, 3));
            }
            if (K.fart) {
              let E = K.fart,
                I = this.CanFart() || this.fartTime > 0;
              (this.Button(E, 530, 116, 100, I ? "#9bd245" : "#829caf", I ? "#5b8a22" : "#425371"),
                this.ui.Art("burrito", E, 514, 62),
                this.ui.Text("FART x" + this.farts, E, 560, 23, this.milk, 3));
            }
            if (K.rocket) {
              let E = K.rocket,
                I = this.fuel > 0 && !this.dizzy;
              (this.Button(E, 530, 116, 100, I ? (this.thrust ? "#ff8a3d" : "#ef5f4a") : "#829caf", I ? "#a63336" : "#425371"),
                this.ui.Art(this.fx.jetpack ? "churn" : "rocket", E, 514, this.fx.jetpack ? 54 : 70, this.fx.jetpack ? 0 : -0.6),
                this.ui.Box(E, 561, 84, 12, 6, this.ink),
                this.fuel > 0 && this.ui.Box(E - 42 + (42 * this.fuel) / this.fuelMax, 561, (84 * this.fuel) / this.fuelMax, 12, 6, this.gold));
            }
          }
          if (this.helmets > 0 && this.mode >= 2)
            for (let E = 0; E < this.helmets; E++) this.ui.Art("bucket", this.safe + 30 + E * 46, this.margin + 112, 38);
          if (this.quipTime > 0) {
            let E = this.reduced ? 1 : 1 + 0.25 * Math.max(0, this.quipTime - 1.45) * 4;
            this.ui.Text(this.quip, B, 250, 56 * E, this.quipGood ? this.gold : "#ff6b4a", 6);
          }
          if (this.fartTime > 0.12) this.ui.Text("PFFFFT!", B - 160, 330, 50, "#b6e35a", 5);
        }
      }
      Down(B, g) {
        let C = this.width * 0.5;
        if (!(this.width < 720)) {
          if (this.paused) {
            if (Math.abs(B - C) > 217) return;
            (Math.abs(g - 260) < 47 && (this.muted = !this.muted),
              Math.abs(g - 364) < 47 && (this.reduced = !this.reduced),
              Math.abs(g - 532) < 56 && (this.paused = !1));
            return;
          }
          if (this.shop) {
            this.ShopTap(B, g);
            return;
          }
          if (this.panel) {
            this.PanelTap(B, g);
            return;
          }
          if (this.mode == 0)
            for (let E of this.SideButtons())
              if (Math.hypot(B - E.x, g - E.y) < 46) return ((this.panel = E.panel), (this.giftWon = null), this.Week(), void this.Cue(0));
          if (this.mode == 4) {
            Math.abs(g - 553) < 50 &&
              (Math.abs(B - (C + 82)) < 155 ? this.Ready() : Math.abs(B - (C - 170)) < 80 && (this.shop = !0));
            return;
          }
          if (this.mode == 0 && Math.abs(B - (this.width - this.safe - 180)) < 82 && Math.abs(g - (this.margin + 39)) < 40) {
            this.shop = !0;
            return;
          }
          if (this.mode == 2 && Math.abs(g - 530) < 54) {
            let K = this.BoostX();
            if (K.blast && Math.abs(B - K.blast) < 60) return void this.Blast();
            if (K.fart && Math.abs(B - K.fart) < 60) {
              this.Fart();
              return;
            }
            if (K.rocket && Math.abs(B - K.rocket) < 60) {
              (this.Thrust(!0), (this.rocketHeld = !0));
              return;
            }
          }
          if (B > this.width - this.safe - 89 && g < this.margin + 90) {
            (this.Suspend(), (this.held = !1));
            return;
          }
          this.mode == 0
            ? this.CanFly() && ((this.held = !0), (this.pressX = B), (this.pressY = g), (this.pressT = performance.now()), (this.trail = []), this.Aim(0, 0))
            : this.mode == 2 &&
              (this.eggs > 0 && Math.abs(B - this.DashX()) < 69 && Math.abs(g - this.DashY()) < 66
                ? this.Dash()
                : Math.abs(B - (this.width - this.safe - 205)) < 70 && Math.abs(g - 627) < 71
                  ? this.Dive()
                  : (this.Flap(), (this.glide = !0), (this.held = !0)));
        }
      }
      Move(B, g) {
        if (!this.held || this.mode != 1) return;
        let C = performance.now();
        ((this.trail = (this.trail || []).filter((E) => C - E[2] < 160)), this.trail.push([B, g, C]), this.Aim((this.pressX - B) / 92, (g - this.pressY) / 92));
      }
      // Flick forward to kick the chicken: the swipe's speed and direction set the launch
      Kick() {
        let A = this.trail || [];
        if (!A.length) return !1;
        let [B, g, C] = A.length > 1 ? A[0] : [this.pressX, this.pressY, this.pressT || 0],
          [E, I, w] = A[A.length - 1],
          s = E - B,
          D = g - I,
          M = Math.hypot(s, D) / Math.max(16, w - C);
        if (s < 25 || D < -10 || M < 0.3 || E - this.pressX < 30) return !1;
        ((this.angle = this.Clamp(Math.atan2(Math.max(0, D), s), 0.22, 1.06)),
          (this.power = this.Clamp(M / 3.2, 0.3, 1)),
          (this.x = 0),
          (this.y = 2.71),
          (this.vx = (this.baseSpeed + this.springSpeed * this.power) * Math.cos(this.angle) * 1.08),
          (this.vy = (this.baseSpeed + this.springSpeed * this.power) * Math.sin(this.angle) * 1.08),
          this.Release(),
          this.Stat("kicks"),
          this.quipTime < 1 && this.Quip(this.power > 0.9 ? ["MEGA KICK!", "BOOT TO THE BUTT!"] : ["KICK!", "YEET!"], !0));
        return !0;
      }
      Blast() {
        this.paused ||
          this.dizzy ||
          this.left.blast < 1 ||
          (this.left.blast--, (this.dive = !1), (this.vx = this.Clamp(this.vx + 10, 14, 28)), (this.vy = this.Clamp(Math.max(this.vy, 0) + 10, 8, 15)), (this.impact = 0.38), (this.lastX = this.x), (this.lastY = this.y), this.Stat("blasts"), this.Cue(15), this.Quip(["KA-BLAM!", "DYNAMITE DASH!", "BOOM GOES THE CHICKEN!"], !0));
      }
      BoostX() {
        let A = {},
          B = this.safe + 70;
        return (this.fx.blast && ((A.blast = B), (B += 130)), this.fx.fart > 0 && ((A.fart = B), (B += 130)), this.fuelMax > 0 && (A.rocket = B), A);
      }
      Up() {
        if (this.rocketHeld) {
          ((this.rocketHeld = !1), this.Thrust(!1));
          return;
        }
        if (!this.held) return;
        (this.mode == 1 && this.Release(), (this.held = !1), (this.glide = !1), (this.trail = []));
      }
      Interrupt() {
        ((this.held = !1),
          (this.glide = !1),
          (this.rocketHeld = !1),
          (this.thrust = !1),
          this.mode == 1 ? this.Ready() : (this.mode == 2 || this.mode == 3) && this.Suspend());
      }
    },
    tt = {
      baseSpeed: 6,
      springSpeed: 12.5,
      fallGravity: 18,
      wingLift: 6.7,
      glideDrain: 18,
      eggValue: 5,
      chainValue: 3,
      bellValue: 5,
    };
