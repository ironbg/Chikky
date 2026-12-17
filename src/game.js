  // ---- Bird Brain edition data ----------------------------------------
  var CL_MISSIONS = [
      { text: "Fly 100 m", reward: 20, test: (Q) => Q.Distance() >= 100 },
      { text: "Bonk into a tree", reward: 25, test: (Q) => Q.stats.trees >= 1 },
      { text: "Bounce on 2 springs in one flight", reward: 30, test: (Q) => Q.stats.springs >= 2 },
      { text: "Grab 15 coins in one flight", reward: 35, test: (Q) => Q.coins >= 15 },
      { text: "Fly 300 m", reward: 50, test: (Q) => Q.Distance() >= 300 },
      { text: "Use a fart boost", reward: 40, test: (Q) => Q.stats.farts >= 1 },
      { text: "Get a 4x bounce combo", reward: 60, test: (Q) => Q.maxStreak >= 4 },
      { text: "Land a perfect dive", reward: 60, test: (Q) => Q.stats.perfects >= 1 },
      { text: "Fly 600 m", reward: 100, test: (Q) => Q.Distance() >= 600 },
      { text: "Crash into 3 things in one flight", reward: 80, test: (Q) => Q.stats.crashes >= 3 },
      { text: "Ride the rocket for 2 seconds", reward: 120, test: (Q) => Q.stats.rocket >= 2 },
      { text: "Fly 1000 m", reward: 200, test: (Q) => Q.Distance() >= 1000 },
      { text: "Moo-boost off 3 cows in one flight", reward: 150, test: (Q) => Q.stats.cows >= 3 },
      { text: "Fly 2000 m", reward: 400, test: (Q) => Q.Distance() >= 2000 },
      { text: "Launch with a Hot Chili", reward: 60, test: (Q) => Q.spicy && Q.mode >= 2 },
      { text: "Hop 3 times on Spring Boots", reward: 120, test: (Q) => Q.stats.hops >= 3 },
      { text: "Grab 40 coins in one flight", reward: 150, test: (Q) => Q.coins >= 40 },
      { text: "Fly 3000 m", reward: 600, test: (Q) => Q.Distance() >= 3000 },
    ],
    CL_TABS = ["LAUNCH", "FLIGHT", "GEAR", "BOOSTS", "STYLE"],
    CL_SLOTS = ["head", "back", "feet", "style"],
    // kind: up = upgrade levels, gear = owned + equipped in a slot (levels if max > 1), use = consumable stock
    CL_SHOP = [
      { key: "band", tab: 0, kind: "up", art: "sling", name: "Super Slingshot", info: "Launch much harder", max: 5, cost: [30, 70, 150, 300, 550], lv: 1 },
      { key: "chili", tab: 0, kind: "use", art: "chili", name: "Hot Chili", info: "Spicy Shot: +30% launch, 1 flight", cost: [25], lv: 2 },
      { key: "shoe", tab: 0, kind: "up", art: "horseshoe", name: "Lucky Horseshoe", info: "+20% coins earned per level", max: 3, cost: [90, 220, 480], lv: 3 },
      { key: "wings", tab: 1, kind: "up", art: "feather", name: "Big Wings", info: "Stronger flaps, longer glides", max: 5, cost: [35, 80, 170, 320, 600], lv: 1 },
      { key: "goggles", tab: 1, kind: "gear", slot: "head", art: "goggles", name: "Aviator Goggles", info: "Gliding costs 35% less energy", cost: [150], lv: 3 },
      { key: "balloon", tab: 1, kind: "gear", slot: "back", art: "balloon", name: "Party Balloon", info: "Fall slower, float longer", cost: [260], lv: 3 },
      { key: "propeller", tab: 1, kind: "gear", slot: "head", art: "propeller", name: "Propeller Cap", info: "Hold to hover while gliding", cost: [420], lv: 6 },
      { key: "helmet", tab: 2, kind: "gear", slot: "head", art: "bucket", name: "Bucket Helmet", info: "Survive one crash per level", max: 3, cost: [70, 180, 400], lv: 1 },
      { key: "skates", tab: 2, kind: "gear", slot: "feet", art: "skates", name: "Roller Skates", info: "Keep rolling after landing", max: 3, cost: [40, 110, 250], lv: 2 },
      { key: "boots", tab: 2, kind: "gear", slot: "feet", art: "boots", name: "Spring Boots", info: "Bounce off the ground", cost: [320], lv: 5 },
      { key: "fart", tab: 3, kind: "up", art: "burrito", name: "Bean Burrito", info: "Fart boosts per flight", max: 3, cost: [60, 160, 380], lv: 1 },
      { key: "magnet", tab: 3, kind: "use", art: "magnet", name: "Corn Magnet", info: "Pulls in coins, 1 flight", cost: [30], lv: 4 },
      { key: "rocket", tab: 3, kind: "gear", slot: "back", art: "rocket", name: "Bottle Rocket", info: "Hold for rocket thrust", max: 3, cost: [120, 300, 650], lv: 4 },
      { key: "jetpack", tab: 3, kind: "gear", slot: "back", art: "churn", name: "Milk Jetpack", info: "Huge, long-lasting thrust", cost: [950], lv: 8 },
      { key: "stache", tab: 4, kind: "gear", slot: "style", art: "stache", name: "Fancy Mustache", info: "Very distinguished", cost: [40], lv: 1 },
      { key: "bowtie", tab: 4, kind: "gear", slot: "style", art: "bowtie", name: "Polka Bow Tie", info: "Dressed for the crash", cost: [50], lv: 1 },
      { key: "cape", tab: 4, kind: "gear", slot: "style", art: "cape", name: "Hero Cape", info: "Looks heroic. Mostly.", cost: [80], lv: 2 },
      { key: "chain", tab: 4, kind: "gear", slot: "style", art: "chain", name: "Gold Chain", info: "Maximum bling", cost: [300], lv: 5 },
    ];
  function CL_Need(Q) {
    return 60 + 45 * Q;
  }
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
        IA(this, "equip", { head: "", back: "", feet: "", style: "" });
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
      Apply() {
        let A = this.upg,
          B = (this.fx = {
            skates: this.Worn("skates") ? A.skates : 0,
            boots: this.Worn("boots"),
            balloon: this.Worn("balloon"),
            propeller: this.Worn("propeller"),
            goggles: this.Worn("goggles"),
            jetpack: this.Worn("jetpack"),
          });
        ((this.springSpeed = 12.5 * (1 + 0.1 * A.band)),
          (this.wingLift = 6.7 + 0.45 * A.wings),
          (this.glideDrain = (18 - 2.2 * A.wings) * (B.goggles ? 0.65 : 1)),
          (this.farts = A.fart),
          (this.fuelMax = B.jetpack ? 3.2 : this.Worn("rocket") ? 0.9 + 0.55 * A.rocket : 0),
          (this.fuel = this.fuelMax),
          (this.helmets = this.Worn("helmet") ? A.helmet : 0));
      }
      Active() {
        let A = [];
        for (let B = 0; B < CL_MISSIONS.length && A.length < 3; B++) this.done[B] || A.push(B);
        return A;
      }
      LevelUp() {
        for (; this.xp >= CL_Need(this.level) && this.level < 99; )
          ((this.xp -= CL_Need(this.level)), this.level++, this.leveled++, (this.bank += 20 * this.level));
      }
      Stat(A, B = 1) {
        this.stats[A] = (this.stats[A] || 0) + B;
      }
      Quip(A, B = !1) {
        ((this.quip = A[Math.floor(Math.random() * A.length)]), (this.quipTime = 1.7), (this.quipGood = B));
      }
      // Obstacles sit between the bounce pads: 1 = apple tree, 2 = little grain silo
      ObsX(A) {
        return this.PadX(A) + 7.7 + 1.4 * Math.sin(2.3 * A);
      }
      ObsKind(A) {
        if (A < 2) return 0;
        let B = (A * 7919 + 13) % 13;
        return B < 4 ? 1 : B < 7 ? 2 : 0;
      }
      Crash(A, B) {
        if (((this.obsHit = A), (this.obsAge = 0), (this.lastX = this.x), (this.lastY = this.y), (this.impact = 0.38), this.Stat("crashes"), B == 1 && this.Stat("trees"), this.Cue(15), this.helmets > 0)) {
          (this.helmets--, (this.saved[A % 64] = A), (this.vx *= 0.7), (this.vy = Math.max(this.vy, 3)), this.Quip(["HELMET SAVE!", "CLANG! STILL FLYING!", "THANK YOU, BUCKET!"], !0));
          return;
        }
        ((this.saved[A % 64] = A),
          (this.crashed = !0),
          (this.dizzy = !0),
          (this.dive = !1),
          (this.glide = !1),
          (this.thrust = !1),
          (this.streak = 0),
          (this.chain = 0),
          this.Quip(
            B == 1
              ? ["BONK!", "WHO PUT A TREE THERE?", "OUCH, MY COMB!", "TREE: 1  CHICKEN: 0"]
              : ["THUNK!", "SMOOTH. REAL SMOOTH.", "SILO SMOOCH!", "WHAT A BIRD BRAIN!"],
          ),
          this.mode == 3 ? ((this.vx = -0.6), (this.rest = Math.min(this.rest, 0.5))) : ((this.vx = -1.6), (this.vy = Math.min(this.vy, 1.5))));
      }
      Obstacles() {
        let A = Math.round((this.x - this.PadX(0) - 7.7) / 16);
        for (let B = A - 1; B <= A + 1; B++) {
          let g = this.ObsKind(B);
          if (!g || this.saved[B % 64] == B) continue;
          let C = this.x - this.ObsX(B);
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
          if (g == 1 ? Math.abs(C) < 0.6 && this.y < 1.85 : Math.abs(C) < 0.55 && this.y < 2.25) {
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
            (this.bank = Math.min(99999999, this.bank + A.reward)),
            (this.toast = "MISSION DONE: " + A.text.toUpperCase() + "  +" + A.reward),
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
          (this.vx = this.Clamp(this.vx + 6.5, 12, 25)),
          (this.vy = this.Clamp(Math.max(this.vy, 0) + 7, 6, 13)),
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
          ((this.spicy = this.upg.chili > 0),
            this.spicy && (this.upg.chili--, (this.vx *= 1.3), (this.vy *= 1.3), this.Quip(["SPICY SHOT!", "HOT HOT HOT!"], !0)),
            (this.magnet = this.upg.magnet > 0),
            this.magnet && this.upg.magnet--,
            this.save && this.save());
        }
      }
      Flap() {
        this.paused ||
          this.mode != 2 ||
          this.cooldown > 0 ||
          this.dizzy ||
          this.energy < 28 ||
          ((this.dive = !1),
          (this.cooldown = 0.24),
          (this.flap = 0.32),
          (this.energy -= 28),
          (this.vy = Math.min(13, Math.max(-2, this.vy) + this.wingLift)),
          (this.vx = Math.max(this.vx, Math.min(21, this.vx + 1.17))),
          this.Cue(2));
      }
      HasDash() {
        return this.mode == 2 && this.eggs > 0 && !this.dashSpent;
      }
      Dash() {
        this.paused ||
          this.dizzy ||
          !this.HasDash() ||
          ((this.dashSpent = !0),
          (this.dashTime = 0.57),
          (this.dive = !1),
          (this.glide = !1),
          (this.vx = this.Clamp(this.vx + 7.5, 14, 26)),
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
          if (g > (this.magnet ? 2.6 : 1.2)) break;
          let C = this.LootY(B) - this.y;
          g * g + C * C > (this.magnet ? 5.5 : 1.09) ||
            ((this.taken[B % 320] = B),
            (this.lootX = this.x + g),
            (this.lootY = this.y + C),
            (this.flash = 0.29),
            B % 7 == 3 ? (this.eggs++, this.Cue(5)) : (this.coins++, this.Cue(4)));
        }
      }
      Bounce(A, B, g) {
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
              (this.vy = (A == 1 ? 12.6 : A == 2 ? 10.1 : 8.9) + (this.precision ? 1.6 : 0)),
              (this.vx = this.Clamp(this.vx + (this.precision ? 3.1 : 1.53), 10, 21)),
              (this.energy = Math.min(100, this.energy + (this.precision ? 43 : 21))),
              this.Cue(6 + A))
            : ((this.streak = 0),
              (this.chain = 0),
              (this.vx *= this.dizzy ? 0.2 : this.fx.boots ? 0.9 : 0.714 + 0.06 * this.fx.skates),
              (this.vy = this.fx.boots && !this.dizzy ? Math.min(11, Math.max(4, -this.vy * 0.8)) : Math.min(9, -this.vy * 0.542)),
              this.fx.boots && this.Stat("hops"),
              this.Cue(6),
              (this.dizzy || this.vy < 2.39 || this.vx < (this.fx.boots ? 4 : 2.94)) &&
                ((this.mode = 3), (this.rest = 0.67 + (this.dizzy ? 0.5 : 0.75 * this.fx.skates)), (this.vy = 0))),
          (this.dive = !1));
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
          (this.earnings = Math.round(this.earnings * (1 + 0.2 * this.upg.shoe))),
          (this.bank = Math.min(99999999, this.bank + this.earnings)),
          (this.nest = Math.min(99999999, this.nest + this.eggs)),
          (this.xp += Math.floor(this.Distance() / 4) + this.coins + 5 * this.eggs),
          (this.leveled = 0),
          this.LevelUp(),
          this.flights++,
          (this.mode = 4),
          this.Cue(this.record ? 11 : 10));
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
          this.obsAge >= 0 && (this.obsAge += this.dt),
          this.dizzy && (this.spin += this.dt * 14),
          this.chain == 0 && (this.streak = 0),
          this.mode < 2)
        )
          return;
        if (((this.elapsed += this.dt), (this.scale = 0.58 + 0.42 * Math.exp(-this.elapsed * 4.5)), this.mode == 3)) {
          ((this.rest -= this.dt),
            (this.x += this.vx * this.dt),
            (this.vx *= this.dizzy ? 0.9 : 0.958 + 0.009 * this.fx.skates),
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
          B && (this.energy = Math.max(0, this.energy - this.glideDrain * this.dt)));
        let g = this.dive ? 32 : B ? (this.fx.propeller ? 3.6 : this.fx.balloon ? 5.2 : 6.4) : this.fallGravity * (this.fx.balloon && this.vy < 0 ? 0.78 : 1);
        this.thrust && this.fuel > 0 && !this.dizzy
          ? ((this.fuel = Math.max(0, this.fuel - this.dt)),
            (this.burn = Math.min(1, this.burn + this.dt * 6)),
            (this.dive = !1),
            (this.vx = Math.min(this.fx.jetpack ? 26 : 23, this.vx + (this.fx.jetpack ? 19 : 15) * this.dt)),
            (this.vy = Math.min(9, this.vy + (this.fx.jetpack ? 34 : 31) * this.dt)),
            this.Stat("rocket", this.dt))
          : (this.burn = Math.max(0, this.burn - this.dt * 5));
        if (
          ((this.x += this.vx * this.dt),
          (this.y += this.vy * this.dt - g * this.dt * this.dt * 0.5),
          (this.vy -= g * this.dt),
          this.dashSpent && this.vx > 21 && (this.vx = Math.max(21, this.vx - 8.8 * this.dt)),
          this.elapsed > 1.2 && !this.dizzy && (this.vx = Math.max(0, this.vx - this.dt * (B ? 0.18 : 0.61))),
          (this.far = Math.max(this.far, this.x)),
          this.Collect(),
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
        let E = this.mode <= 1 ? 7.65 : this.Clamp(8.15 + this.vx * 0.147 + Math.max(0, this.y - 6) * 0.36, 8.15, 13);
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
        let g = this.span * B * 0.5,
          C = this.cx - 2.56,
          E = this.cy - 2.463,
          I = Math.floor(this.cx / 8),
          w = Math.ceil(g / 8) + 1;
        for (let s = I - w; s <= I + w; s++) {
          let D = 8 * s;
          this.Prop("Meadow", D, 0, 0, 1, 0, 0);
          let M = 1.38 * Math.cos(4.713 * s),
            G = D + 1.452 + 0.466 * M;
          Math.abs(G - this.cx) < g + 1.57 &&
            this.Prop("Verge", G, 0.064, -1.8, 0.847 + 0.095 * M, 0.043 * Math.cos(this.time * 1.7 + s), 0.27 * M);
          let Y = this.time + 0.917 * s,
            k = D - 2.973 + 0.418 * Math.sin(Y * 2.35);
          (!this.reduced &&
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
        I = Math.floor((this.cx * 0.77) / 4);
        for (let s = I - 2 * w; s <= I + 2 * w; s++)
          this.Prop("Fence", s * 4 + this.cx * 0.23, 0.136 + E * 0.146, -2.61, 0.999, 0, 0);
        I = Math.floor((C * 0.41) / 28);
        for (let s = I - 1; s <= I + 1; s++) {
          let D = 28 * s + C * 0.59,
            M = 0.694 + E * 0.232;
          (Math.abs(D + 6.71 - this.cx) < g + 4 && this.Prop("Barn", D + 6.71, M, -9, 0.742, 0, -0.415),
            Math.abs(D + 3.09 - this.cx) < g + 3 &&
              (this.Prop("Tower", D + 3.09, M, -10, 0.521, 0, 0),
              this.Prop("Sails", D + 3.09, M + 1.79, -9.148, 0.521, -0.71 * this.time, 0)));
          for (let G = 0; G < 5; G++) {
            let Y = D - 2.5 + G * 5.31;
            Math.abs(Y - this.cx) < g + 3 &&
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
          for (let B = 1; B <= 18; B++) {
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
              : this.view.Put("Tower", _x, 0.02, -0.8, 0.5, 0.5 * (1 - 0.08 * s), 0.5, 0.1 * s, 0.5);
          }
          for (let w = E * 7; w < E * 7 + 7; w++) {
            if (Math.abs(this.LootX(w) - this.cx) > this.span * B * 0.5 + 0.4 || this.taken[w % 320] == w) continue;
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
      }
      Cost(A) {
        let B = this.upg[A.key];
        return A.kind == "use" ? A.cost[0] : B >= (A.max || 1) ? 0 : A.cost[B];
      }
      Buy(A) {
        let B = this.Cost(A);
        !B ||
          this.bank < B ||
          this.level < A.lv ||
          ((this.bank -= B),
          this.upg[A.key]++,
          A.kind == "gear" && this.upg[A.key] == 1 && (this.equip[A.slot] = A.key),
          this.Apply(),
          (this.bought = A.key),
          (this.boughtTime = 0.6),
          this.Cue(4),
          this.save && this.save());
      }
      Wear(A) {
        A.kind != "gear" ||
          this.upg[A.key] < 1 ||
          ((this.equip[A.slot] = this.equip[A.slot] == A.key ? "" : A.key), this.Apply(), this.Cue(2), this.save && this.save());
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
      ShopCards() {
        let [A, , B] = this.ShopRect(),
          g = (B - 60) / 2,
          C = 268;
        return CL_SHOP.filter((E) => E.tab == this.tab).map((E, I) => ({
          item: E,
          x: A + 20 + g / 2 + (I % 2) * (g + 20),
          y: 118 + C / 2 + Math.floor(I / 2) * (C + 14),
          w: g,
          h: C,
        }));
      }
      SlotXY(A) {
        let B = this.width * 0.185,
          g = Math.min(96, this.width * 0.075);
        return [B + (A - 1.5) * g, 566, g * 0.84];
      }
      PaintShop() {
        let [A, B, g] = this.ShopRect(),
          C = this.width * 0.185,
          E = Math.min(1, g / 780);
        // left: title, wallet, level
        (this.Banner("FARM SHOP", C, 62, Math.min(62, this.width * 0.05), this.milk),
          this.ui.Box(C, 128, 250, 50, 25, "#163451d9"),
          this.ui.Icon(0, C - 92, 126, 50),
          this.ui.Text("" + this.bank, C + 12, 127, 32, this.milk, 0));
        for (let I = 0; I < 4; I++) {
          let [w, s, D] = this.SlotXY(I),
            M = CL_SLOTS[I],
            G = this.equip[M],
            Y = G && CL_SHOP.find((k) => k.key == G);
          (this.ui.Box(w, s + 3, D, D, D / 2, this.ink),
            this.ui.Box(w, s, D, D, D / 2, Y ? "#fff1c8" : "#ffffff80"),
            Y ? this.ui.Art(Y.art, w, s - 2, D * 0.72, 0, this.time) : this.ui.Text(M.toUpperCase(), w, s, 15, this.ink, 0));
        }
        (this.ui.Text("Tap a slot to take it off", C, 624, 21, this.milk, 3),
          this.Button(C, 690 - 6, 210, 52, "#19bccc", "#13738d"),
          this.ui.Text("BACK", C, 682, 32, this.milk, 4));
        // right: panel, tabs, cards
        (this.ui.Box((A + B) / 2, 368, g + 14, 690, 40, this.ink),
          this.ui.Box((A + B) / 2, 364, g, 676, 36, "#eda445"),
          this.ui.Box((A + B) / 2, 358, g - 4, 664, 34, "#fff1c8"));
        let I = (g - 40) / CL_TABS.length;
        for (let w = 0; w < CL_TABS.length; w++) {
          let s = A + 20 + I / 2 + w * I,
            D = w == this.tab;
          (this.ui.Box(s, 66, I - 8, 56, 20, D ? "#df8310" : "#13738d"),
            this.ui.Box(s, 62, I - 8, 52, 20, D ? "#ffca28" : "#19bccc"),
            this.ui.Text(CL_TABS[w], s, 61, 25 * Math.min(1, I / 150), this.milk, 3));
        }
        for (let { item: w, x: s, y: D, w: M, h: G } of this.ShopCards()) {
          let Y = this.upg[w.key],
            k = this.Cost(w),
            i = this.level < w.lv,
            h = !i && k > 0 && this.bank >= k,
            t = w.kind == "gear" && this.equip[w.slot] == w.key && Y > 0,
            P = Math.min(1, M / 340),
            J = this.bought == w.key && this.boughtTime > 0 ? 1 + 0.25 * Math.sin(this.boughtTime * 18) * this.boughtTime : 1;
          (this.ui.Box(s, D + 4, M, G, 26, t ? "#439527" : "#d98b3a"),
            this.ui.Box(s, D, M, G, 26, t ? "#d7f5b8" : "#ffe3a6"),
            this.ui.Box(s, D - 66, 124 * P, 124 * P, 62 * P, i ? "#d8c4a0" : "#fff6dc"),
            this.ui.Art(i ? "lock" : w.art, s, D - 66, (i ? 70 : 96) * P * J, w.art == "rocket" ? -0.5 : 0, this.time),
            this.ui.Text(w.name, s, D + 18, 29 * P, this.ink, 0),
            this.ui.Text(i ? "Unlocks at level " + w.lv : w.info, s, D + 47, 19 * P, "#7a4a1e", 0));
          if (w.kind == "use") this.ui.Text("You have " + Y, s, D + 74, 20 * P, "#439527", 0);
          else if ((w.max || 1) > 1) for (let q = 0; q < w.max; q++) this.ui.Box(s + (q - (w.max - 1) / 2) * 28 * P, D + 74, 20 * P, 11, 6, q < Y ? "#7dd938" : "#c9a97a");
          t && (this.ui.Box(s + M / 2 - 58 * P, D - G / 2 + 24, 96 * P, 30, 15, "#439527"), this.ui.Text("WEARING", s + M / 2 - 58 * P, D - G / 2 + 23, 19 * P, this.milk, 0));
          let o = D + 108;
          i
            ? (this.Button(s, o, M - 40, 46, "#9fb0c0", "#6b7c8c"), this.ui.Text("LEVEL " + w.lv, s, o - 2, 26, this.milk, 3))
            : k
              ? (this.Button(s, o, M - 40, 46, h ? "#7dd938" : "#9fb0c0", h ? "#439527" : "#6b7c8c"),
                this.ui.Icon(0, s - 40, o - 2, 36),
                this.ui.Text("" + k, s + 12, o - 3, 28, this.milk, 3),
                w.kind == "gear" && Y > 0 && !t && this.ui.Text("tap picture to wear", s, D - 66 + 70 * P, 16, "#13738d", 0))
              : w.kind == "gear"
                ? (this.Button(s, o, M - 40, 46, t ? "#ffca28" : "#19bccc", t ? "#df8310" : "#13738d"), this.ui.Text(t ? "TAKE OFF" : "WEAR", s, o - 3, 26, this.milk, 3))
                : this.ui.Text("MAXED OUT!", s, o - 3, 28, "#439527", 0);
        }
      }
      ShopTap(B, g) {
        let [C, E, I] = this.ShopRect();
        if (Math.abs(B - this.width * 0.185) < 105 && Math.abs(g - 680) < 30) return ((this.shop = !1), void this.save?.());
        for (let w = 0; w < 4; w++) {
          let [s, D, M] = this.SlotXY(w);
          if (Math.hypot(B - s, g - D) < M / 2 && this.equip[CL_SLOTS[w]]) return ((this.equip[CL_SLOTS[w]] = ""), this.Apply(), this.Cue(2), void this.save?.());
        }
        let w = (I - 40) / CL_TABS.length;
        if (Math.abs(g - 62) < 30 && B > C + 20 && B < E - 20) return ((this.tab = Math.min(CL_TABS.length - 1, Math.floor((B - C - 20) / w))), void this.Cue(0));
        for (let { item: s, x: D, y: M, w: G } of this.ShopCards()) {
          if (Math.abs(B - D) < G / 2 - 20 && Math.abs(g - (M + 108)) < 28) {
            this.Cost(s) ? this.Buy(s) : this.Wear(s);
            return;
          }
          if (Math.abs(B - D) < 70 && Math.abs(g - (M - 66)) < 66 && this.level >= s.lv) {
            this.Wear(s);
            return;
          }
        }
      }
      // Gear drawn on the chicken, in screen space, following its position, size and tilt
      PaintGear(B) {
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
          },
          D = this.equip;
        (D.style == "cape" && this.upg.cape && s(-0.78, -0.12, "cape", 0.95, 1.1 + 0.08 * Math.sin(this.time * 9)),
          D.back == "balloon" && this.upg.balloon && s(-0.55, 1.55, "balloon", 1, 0.15 * Math.sin(this.time * 2.3)),
          D.back == "rocket" && this.upg.rocket && s(-0.85, 0.02, "rocket", 0.8, 0),
          D.back == "jetpack" && this.upg.jetpack && s(-0.82, 0.05, "churn", 0.75, 0),
          D.feet == "skates" && this.upg.skates && (s(-0.2, -0.92, "skates", 0.42), s(0.22, -0.95, "skates", 0.42)),
          D.feet == "boots" && this.upg.boots && (s(-0.2, -0.92, "boots", 0.42), s(0.22, -0.95, "boots", 0.42)),
          D.style == "chain" && this.upg.chain && s(0.1, -0.22, "chain", 0.55),
          D.style == "bowtie" && this.upg.bowtie && s(0.2, -0.02, "bowtie", 0.42),
          D.style == "stache" && this.upg.stache && s(0.36, 0.24, "stache", 0.36),
          D.head == "helmet" && this.upg.helmet && s(0.04, 1.02, "bucket", 0.78, 3.1416),
          D.head == "goggles" && this.upg.goggles && s(0.3, 0.5, "goggles", 0.78),
          D.head == "propeller" && this.upg.propeller && s(0.04, 1.02, "propeller", 0.78));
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
        if (!C.length) return;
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
        let B = this.width / 2,
          g = this.width - this.safe - 40;
        if (this.width < 720) {
          (this.ui.Box(B, 360, this.width, 720, 0, this.ink),
            this.ui.Text("TURN YOUR DEVICE", B, 334, this.width * 0.076, this.gold, 0),
            this.ui.Text("Play in landscape", B, 385, this.width * 0.058, this.milk, 0));
          return;
        }
        if ((this.PaintGear(), this.shop)) {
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
                this.ui.Text("Best  " + this.best + " m", B, 301, 30, this.ink, 0),
                this.ui.Icon(0, B - 152, 360, 54),
                this.ui.Text("" + this.coins, B - 96, 360, 37, this.ink, 0),
                this.ui.Icon(1, B + 54, 360, 54),
                this.ui.Text("" + this.eggs, B + 105, 360, 37, this.ink, 0),
                this.leveled
                  ? this.ui.Text("LEVEL UP!  You are now level " + this.level, B, 415, 30, "#df8310", 0)
                  : this.ui.Text("" + this.hits + " bounces    /    " + this.maxStreak + "x best combo", B, 415, 28, this.ink, 0),
                this.ui.Text("+" + this.earnings + " coins earned", B, 472, 39, this.gold, 4),
                this.Button(B + 82, 553, 300, 81, "#7dd938", "#439527"),
                this.ui.Icon(8, B - 22, 552, 60),
                this.ui.Text("FLY AGAIN", B + 104, 551, 38, this.milk, 4),
                this.Button(B - 170, 553, 150, 81, "#ffca28", "#df8310"),
                this.ui.Text("SHOP", B - 170, 551, 38, this.milk, 4),
                this.ui.Text(this.MissionLine(), B, 690, 28, this.milk, 4)),
            this.offline && this.ui.Text("Storage unavailable  \u2022  Session only", B, 680, 27, this.milk, 3));
          return;
        }
        let C = this.mode >= 2;
        if (
          (this.Counter(0, this.safe + 8, C ? this.coins : this.bank),
          this.Counter(1, this.safe + (this.bank >= 1e4 && !C ? 227 : 172), C ? this.eggs : this.nest),
          this.Button(g, this.margin + 39, 69, 69, "#1bb8d1", "#066b95"),
          this.ui.Icon(4, g, this.margin + 37, 55),
          this.PaintLevel(this.safe + (this.bank >= 1e4 && !C ? 227 : 172) + ((C ? this.eggs : this.nest) >= 1e4 ? 192 : 139) + 30, this.margin + 37),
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
            if (this.upg.fart > 0) {
              let E = this.safe + 70,
                I = this.CanFart() || this.fartTime > 0;
              (this.Button(E, 530, 116, 100, I ? "#9bd245" : "#829caf", I ? "#5b8a22" : "#425371"),
                this.ui.Art("burrito", E, 514, 62),
                this.ui.Text("FART x" + this.farts, E, 560, 23, this.milk, 3));
            }
            if (this.fuelMax > 0) {
              let E = this.safe + (this.upg.fart > 0 ? 200 : 70),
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
            let E = this.upg.fart > 0 ? this.safe + 200 : this.safe + 70;
            if (this.upg.fart > 0 && Math.abs(B - (this.safe + 70)) < 60) {
              this.Fart();
              return;
            }
            if (this.fuelMax > 0 && Math.abs(B - E) < 60) {
              (this.Thrust(!0), (this.rocketHeld = !0));
              return;
            }
          }
          if (B > this.width - this.safe - 89 && g < this.margin + 90) {
            (this.Suspend(), (this.held = !1));
            return;
          }
          this.mode == 0
            ? ((this.held = !0), (this.pressX = B), (this.pressY = g), this.Aim(0, 0))
            : this.mode == 2 &&
              (this.eggs > 0 && Math.abs(B - this.DashX()) < 69 && Math.abs(g - this.DashY()) < 66
                ? this.Dash()
                : Math.abs(B - (this.width - this.safe - 205)) < 70 && Math.abs(g - 627) < 71
                  ? this.Dive()
                  : (this.Flap(), (this.glide = !0), (this.held = !0)));
        }
      }
      Move(B, g) {
        this.held && this.mode == 1 && this.Aim((this.pressX - B) / 92, (g - this.pressY) / 92);
      }
      Up() {
        if (this.rocketHeld) {
          ((this.rocketHeld = !1), this.Thrust(!1));
          return;
        }
        !this.held || (this.mode == 1 && this.Release(), (this.held = !1), (this.glide = !1));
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
