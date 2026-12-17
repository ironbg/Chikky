(() => {
  var _G = Object.defineProperty;
  var $G = (Q, A, B) => (A in Q ? _G(Q, A, { enumerable: !0, configurable: !0, writable: !0, value: B }) : (Q[A] = B));
  var IA = (Q, A, B) => ($G(Q, typeof A != "symbol" ? A + "" : A, B), B);
  var WE = "180";
  var EM = 0,
    Hw = 1,
    IM = 2;
  var pw = 1,
    wM = 2,
    Eg = 3,
    XC = 0,
    oB = 1,
    Ig = 2,
    jg = 0,
    dQ = 1,
    Ww = 2,
    Ow = 3,
    Vw = 4,
    DM = 5,
    _C = 100,
    sM = 101,
    MM = 102,
    GM = 103,
    YM = 104,
    kM = 200,
    tM = 201,
    iM = 202,
    PM = 203,
    hM = 204,
    JM = 205,
    oM = 206,
    SM = 207,
    eM = 208,
    vM = 209,
    rM = 210,
    nM = 211,
    FM = 212,
    aM = 213,
    cM = 214,
    eI = 0,
    vI = 1,
    rI = 2,
    XQ = 3,
    nI = 4,
    FI = 5,
    aI = 6,
    cI = 7,
    LM = 0,
    RM = 1,
    UM = 2,
    Sg = 0,
    fM = 1,
    bM = 2,
    jM = 3,
    lM = 4,
    TM = 5,
    mM = 6,
    yM = 7,
    Tw = "attached",
    KM = "detached",
    qw = 300,
    $C = 301,
    $g = 302,
    LI = 303,
    RI = 304,
    _Q = 306,
    OE = 1e3,
    nC = 1001,
    FC = 1002,
    Bg = 1003,
    NM = 1004;
  var $Q = 1005;
  var gg = 1006,
    UI = 1007;
  var AC = 1008;
  var eg = 1009,
    dw = 1010,
    Xw = 1011,
    AQ = 1012,
    fI = 1013,
    BC = 1014,
    yB = 1015,
    BQ = 1016,
    bI = 1017,
    jI = 1018,
    gQ = 1020,
    _w = 35902,
    $w = 35899,
    ZM = 1021,
    xM = 1022,
    KB = 1023,
    AE = 1026,
    BE = 1027,
    lI = 1028,
    TI = 1029,
    uM = 1030,
    AD = 1031;
  var BD = 1033,
    mI = 33776,
    yI = 33777,
    KI = 33778,
    NI = 33779,
    gD = 35840,
    CD = 35841,
    QD = 35842,
    ED = 35843,
    ID = 36196,
    wD = 37492,
    DD = 37496,
    sD = 37808,
    MD = 37809,
    GD = 37810,
    YD = 37811,
    kD = 37812,
    tD = 37813,
    iD = 37814,
    PD = 37815,
    hD = 37816,
    JD = 37817,
    oD = 37818,
    SD = 37819,
    eD = 37820,
    vD = 37821,
    rD = 36492,
    nD = 36494,
    FD = 36495,
    aD = 36283,
    cD = 36284,
    LD = 36285,
    RD = 36286;
  var vQ = 2300,
    VE = 2301,
    zE = 2302,
    mw = 2400,
    yw = 2401,
    Kw = 2402;
  var zM = 3201;
  var HM = 0,
    pM = 1,
    gC = "",
    vB = "srgb",
    Hg = "srgb-linear",
    rQ = "linear",
    OA = "srgb";
  var zg = 7680;
  var WM = 512,
    OM = 513,
    VM = 514,
    UD = 515,
    qM = 516,
    dM = 517,
    XM = 518,
    _M = 519,
    Nw = 35044,
    fD = 35048;
  var bD = "300 es",
    hg = 2e3,
    nQ = 2001;
  var Jg = class {
      addEventListener(A, B) {
        this._listeners === void 0 && (this._listeners = {});
        let g = this._listeners;
        (g[A] === void 0 && (g[A] = []), g[A].indexOf(B) === -1 && g[A].push(B));
      }
      hasEventListener(A, B) {
        let g = this._listeners;
        return g !== void 0 && g[A] !== void 0 && g[A].indexOf(B) !== -1;
      }
      removeEventListener(A, B) {
        let g = this._listeners;
        if (g === void 0) return;
        let C = g[A];
        if (C !== void 0) {
          let E = C.indexOf(B);
          E !== -1 && C.splice(E, 1);
        }
      }
      dispatchEvent(A) {
        let B = this._listeners;
        if (B === void 0) return;
        let g = B[A.type];
        if (g !== void 0) {
          A.target = this;
          let C = g.slice(0);
          for (let E = 0, I = C.length; E < I; E++) C[E].call(this, A);
          A.target = null;
        }
      }
    },
    PB = [
      "00",
      "01",
      "02",
      "03",
      "04",
      "05",
      "06",
      "07",
      "08",
      "09",
      "0a",
      "0b",
      "0c",
      "0d",
      "0e",
      "0f",
      "10",
      "11",
      "12",
      "13",
      "14",
      "15",
      "16",
      "17",
      "18",
      "19",
      "1a",
      "1b",
      "1c",
      "1d",
      "1e",
      "1f",
      "20",
      "21",
      "22",
      "23",
      "24",
      "25",
      "26",
      "27",
      "28",
      "29",
      "2a",
      "2b",
      "2c",
      "2d",
      "2e",
      "2f",
      "30",
      "31",
      "32",
      "33",
      "34",
      "35",
      "36",
      "37",
      "38",
      "39",
      "3a",
      "3b",
      "3c",
      "3d",
      "3e",
      "3f",
      "40",
      "41",
      "42",
      "43",
      "44",
      "45",
      "46",
      "47",
      "48",
      "49",
      "4a",
      "4b",
      "4c",
      "4d",
      "4e",
      "4f",
      "50",
      "51",
      "52",
      "53",
      "54",
      "55",
      "56",
      "57",
      "58",
      "59",
      "5a",
      "5b",
      "5c",
      "5d",
      "5e",
      "5f",
      "60",
      "61",
      "62",
      "63",
      "64",
      "65",
      "66",
      "67",
      "68",
      "69",
      "6a",
      "6b",
      "6c",
      "6d",
      "6e",
      "6f",
      "70",
      "71",
      "72",
      "73",
      "74",
      "75",
      "76",
      "77",
      "78",
      "79",
      "7a",
      "7b",
      "7c",
      "7d",
      "7e",
      "7f",
      "80",
      "81",
      "82",
      "83",
      "84",
      "85",
      "86",
      "87",
      "88",
      "89",
      "8a",
      "8b",
      "8c",
      "8d",
      "8e",
      "8f",
      "90",
      "91",
      "92",
      "93",
      "94",
      "95",
      "96",
      "97",
      "98",
      "99",
      "9a",
      "9b",
      "9c",
      "9d",
      "9e",
      "9f",
      "a0",
      "a1",
      "a2",
      "a3",
      "a4",
      "a5",
      "a6",
      "a7",
      "a8",
      "a9",
      "aa",
      "ab",
      "ac",
      "ad",
      "ae",
      "af",
      "b0",
      "b1",
      "b2",
      "b3",
      "b4",
      "b5",
      "b6",
      "b7",
      "b8",
      "b9",
      "ba",
      "bb",
      "bc",
      "bd",
      "be",
      "bf",
      "c0",
      "c1",
      "c2",
      "c3",
      "c4",
      "c5",
      "c6",
      "c7",
      "c8",
      "c9",
      "ca",
      "cb",
      "cc",
      "cd",
      "ce",
      "cf",
      "d0",
      "d1",
      "d2",
      "d3",
      "d4",
      "d5",
      "d6",
      "d7",
      "d8",
      "d9",
      "da",
      "db",
      "dc",
      "dd",
      "de",
      "df",
      "e0",
      "e1",
      "e2",
      "e3",
      "e4",
      "e5",
      "e6",
      "e7",
      "e8",
      "e9",
      "ea",
      "eb",
      "ec",
      "ed",
      "ee",
      "ef",
      "f0",
      "f1",
      "f2",
      "f3",
      "f4",
      "f5",
      "f6",
      "f7",
      "f8",
      "f9",
      "fa",
      "fb",
      "fc",
      "fd",
      "fe",
      "ff",
    ];
  var HE = Math.PI / 180,
    qE = 180 / Math.PI;
  function CC() {
    let Q = (4294967295 * Math.random()) | 0,
      A = (4294967295 * Math.random()) | 0,
      B = (4294967295 * Math.random()) | 0,
      g = (4294967295 * Math.random()) | 0;
    return (
      PB[255 & Q] +
      PB[(Q >> 8) & 255] +
      PB[(Q >> 16) & 255] +
      PB[(Q >> 24) & 255] +
      "-" +
      PB[255 & A] +
      PB[(A >> 8) & 255] +
      "-" +
      PB[((A >> 16) & 15) | 64] +
      PB[(A >> 24) & 255] +
      "-" +
      PB[(63 & B) | 128] +
      PB[(B >> 8) & 255] +
      "-" +
      PB[(B >> 16) & 255] +
      PB[(B >> 24) & 255] +
      PB[255 & g] +
      PB[(g >> 8) & 255] +
      PB[(g >> 16) & 255] +
      PB[(g >> 24) & 255]
    ).toLowerCase();
  }
  function TA(Q, A, B) {
    return Math.max(A, Math.min(B, Q));
  }
  function AY(Q, A) {
    return ((Q % A) + A) % A;
  }
  function Iw(Q, A, B) {
    return (1 - B) * Q + B * A;
  }
  function YQ(Q, A) {
    switch (A.constructor) {
      case Float32Array:
        return Q;
      case Uint32Array:
        return Q / 4294967295;
      case Uint16Array:
        return Q / 65535;
      case Uint8Array:
        return Q / 255;
      case Int32Array:
        return Math.max(Q / 2147483647, -1);
      case Int16Array:
        return Math.max(Q / 32767, -1);
      case Int8Array:
        return Math.max(Q / 127, -1);
      default:
        throw new Error("Invalid component type.");
    }
  }
  function FB(Q, A) {
    switch (A.constructor) {
      case Float32Array:
        return Q;
      case Uint32Array:
        return Math.round(4294967295 * Q);
      case Uint16Array:
        return Math.round(65535 * Q);
      case Uint8Array:
        return Math.round(255 * Q);
      case Int32Array:
        return Math.round(2147483647 * Q);
      case Int16Array:
        return Math.round(32767 * Q);
      case Int8Array:
        return Math.round(127 * Q);
      default:
        throw new Error("Invalid component type.");
    }
  }
  var CA = class {
      constructor(A = 0, B = 0) {
        ((CA.prototype.isVector2 = !0), (this.x = A), (this.y = B));
      }
      get width() {
        return this.x;
      }
      set width(A) {
        this.x = A;
      }
      get height() {
        return this.y;
      }
      set height(A) {
        this.y = A;
      }
      set(A, B) {
        return ((this.x = A), (this.y = B), this);
      }
      setScalar(A) {
        return ((this.x = A), (this.y = A), this);
      }
      setX(A) {
        return ((this.x = A), this);
      }
      setY(A) {
        return ((this.y = A), this);
      }
      setComponent(A, B) {
        switch (A) {
          case 0:
            this.x = B;
            break;
          case 1:
            this.y = B;
            break;
          default:
            throw new Error("index is out of range: " + A);
        }
        return this;
      }
      getComponent(A) {
        switch (A) {
          case 0:
            return this.x;
          case 1:
            return this.y;
          default:
            throw new Error("index is out of range: " + A);
        }
      }
      clone() {
        return new this.constructor(this.x, this.y);
      }
      copy(A) {
        return ((this.x = A.x), (this.y = A.y), this);
      }
      add(A) {
        return ((this.x += A.x), (this.y += A.y), this);
      }
      addScalar(A) {
        return ((this.x += A), (this.y += A), this);
      }
      addVectors(A, B) {
        return ((this.x = A.x + B.x), (this.y = A.y + B.y), this);
      }
      addScaledVector(A, B) {
        return ((this.x += A.x * B), (this.y += A.y * B), this);
      }
      sub(A) {
        return ((this.x -= A.x), (this.y -= A.y), this);
      }
      subScalar(A) {
        return ((this.x -= A), (this.y -= A), this);
      }
      subVectors(A, B) {
        return ((this.x = A.x - B.x), (this.y = A.y - B.y), this);
      }
      multiply(A) {
        return ((this.x *= A.x), (this.y *= A.y), this);
      }
      multiplyScalar(A) {
        return ((this.x *= A), (this.y *= A), this);
      }
      divide(A) {
        return ((this.x /= A.x), (this.y /= A.y), this);
      }
      divideScalar(A) {
        return this.multiplyScalar(1 / A);
      }
      applyMatrix3(A) {
        let B = this.x,
          g = this.y,
          C = A.elements;
        return ((this.x = C[0] * B + C[3] * g + C[6]), (this.y = C[1] * B + C[4] * g + C[7]), this);
      }
      min(A) {
        return ((this.x = Math.min(this.x, A.x)), (this.y = Math.min(this.y, A.y)), this);
      }
      max(A) {
        return ((this.x = Math.max(this.x, A.x)), (this.y = Math.max(this.y, A.y)), this);
      }
      clamp(A, B) {
        return ((this.x = TA(this.x, A.x, B.x)), (this.y = TA(this.y, A.y, B.y)), this);
      }
      clampScalar(A, B) {
        return ((this.x = TA(this.x, A, B)), (this.y = TA(this.y, A, B)), this);
      }
      clampLength(A, B) {
        let g = this.length();
        return this.divideScalar(g || 1).multiplyScalar(TA(g, A, B));
      }
      floor() {
        return ((this.x = Math.floor(this.x)), (this.y = Math.floor(this.y)), this);
      }
      ceil() {
        return ((this.x = Math.ceil(this.x)), (this.y = Math.ceil(this.y)), this);
      }
      round() {
        return ((this.x = Math.round(this.x)), (this.y = Math.round(this.y)), this);
      }
      roundToZero() {
        return ((this.x = Math.trunc(this.x)), (this.y = Math.trunc(this.y)), this);
      }
      negate() {
        return ((this.x = -this.x), (this.y = -this.y), this);
      }
      dot(A) {
        return this.x * A.x + this.y * A.y;
      }
      cross(A) {
        return this.x * A.y - this.y * A.x;
      }
      lengthSq() {
        return this.x * this.x + this.y * this.y;
      }
      length() {
        return Math.sqrt(this.x * this.x + this.y * this.y);
      }
      manhattanLength() {
        return Math.abs(this.x) + Math.abs(this.y);
      }
      normalize() {
        return this.divideScalar(this.length() || 1);
      }
      angle() {
        return Math.atan2(-this.y, -this.x) + Math.PI;
      }
      angleTo(A) {
        let B = Math.sqrt(this.lengthSq() * A.lengthSq());
        if (B === 0) return Math.PI / 2;
        let g = this.dot(A) / B;
        return Math.acos(TA(g, -1, 1));
      }
      distanceTo(A) {
        return Math.sqrt(this.distanceToSquared(A));
      }
      distanceToSquared(A) {
        let B = this.x - A.x,
          g = this.y - A.y;
        return B * B + g * g;
      }
      manhattanDistanceTo(A) {
        return Math.abs(this.x - A.x) + Math.abs(this.y - A.y);
      }
      setLength(A) {
        return this.normalize().multiplyScalar(A);
      }
      lerp(A, B) {
        return ((this.x += (A.x - this.x) * B), (this.y += (A.y - this.y) * B), this);
      }
      lerpVectors(A, B, g) {
        return ((this.x = A.x + (B.x - A.x) * g), (this.y = A.y + (B.y - A.y) * g), this);
      }
      equals(A) {
        return A.x === this.x && A.y === this.y;
      }
      fromArray(A, B = 0) {
        return ((this.x = A[B]), (this.y = A[B + 1]), this);
      }
      toArray(A = [], B = 0) {
        return ((A[B] = this.x), (A[B + 1] = this.y), A);
      }
      fromBufferAttribute(A, B) {
        return ((this.x = A.getX(B)), (this.y = A.getY(B)), this);
      }
      rotateAround(A, B) {
        let g = Math.cos(B),
          C = Math.sin(B),
          E = this.x - A.x,
          I = this.y - A.y;
        return ((this.x = E * g - I * C + A.x), (this.y = E * C + I * g + A.y), this);
      }
      random() {
        return ((this.x = Math.random()), (this.y = Math.random()), this);
      }
      *[Symbol.iterator]() {
        (yield this.x, yield this.y);
      }
    },
    VB = class {
      constructor(A = 0, B = 0, g = 0, C = 1) {
        ((this.isQuaternion = !0), (this._x = A), (this._y = B), (this._z = g), (this._w = C));
      }
      static slerpFlat(A, B, g, C, E, I, w) {
        let s = g[C + 0],
          D = g[C + 1],
          M = g[C + 2],
          G = g[C + 3],
          Y = E[I + 0],
          k = E[I + 1],
          i = E[I + 2],
          h = E[I + 3];
        if (w === 0) return ((A[B + 0] = s), (A[B + 1] = D), (A[B + 2] = M), void (A[B + 3] = G));
        if (w === 1) return ((A[B + 0] = Y), (A[B + 1] = k), (A[B + 2] = i), void (A[B + 3] = h));
        if (G !== h || s !== Y || D !== k || M !== i) {
          let t = 1 - w,
            P = s * Y + D * k + M * i + G * h,
            J = P >= 0 ? 1 : -1,
            o = 1 - P * P;
          if (o > Number.EPSILON) {
            let a = Math.sqrt(o),
              L = Math.atan2(a, P * J);
            ((t = Math.sin(t * L) / a), (w = Math.sin(w * L) / a));
          }
          let e = w * J;
          if (((s = s * t + Y * e), (D = D * t + k * e), (M = M * t + i * e), (G = G * t + h * e), t === 1 - w)) {
            let a = 1 / Math.sqrt(s * s + D * D + M * M + G * G);
            ((s *= a), (D *= a), (M *= a), (G *= a));
          }
        }
        ((A[B] = s), (A[B + 1] = D), (A[B + 2] = M), (A[B + 3] = G));
      }
      static multiplyQuaternionsFlat(A, B, g, C, E, I) {
        let w = g[C],
          s = g[C + 1],
          D = g[C + 2],
          M = g[C + 3],
          G = E[I],
          Y = E[I + 1],
          k = E[I + 2],
          i = E[I + 3];
        return (
          (A[B] = w * i + M * G + s * k - D * Y),
          (A[B + 1] = s * i + M * Y + D * G - w * k),
          (A[B + 2] = D * i + M * k + w * Y - s * G),
          (A[B + 3] = M * i - w * G - s * Y - D * k),
          A
        );
      }
      get x() {
        return this._x;
      }
      set x(A) {
        ((this._x = A), this._onChangeCallback());
      }
      get y() {
        return this._y;
      }
      set y(A) {
        ((this._y = A), this._onChangeCallback());
      }
      get z() {
        return this._z;
      }
      set z(A) {
        ((this._z = A), this._onChangeCallback());
      }
      get w() {
        return this._w;
      }
      set w(A) {
        ((this._w = A), this._onChangeCallback());
      }
      set(A, B, g, C) {
        return ((this._x = A), (this._y = B), (this._z = g), (this._w = C), this._onChangeCallback(), this);
      }
      clone() {
        return new this.constructor(this._x, this._y, this._z, this._w);
      }
      copy(A) {
        return ((this._x = A.x), (this._y = A.y), (this._z = A.z), (this._w = A.w), this._onChangeCallback(), this);
      }
      setFromEuler(A, B = !0) {
        let g = A._x,
          C = A._y,
          E = A._z,
          I = A._order,
          w = Math.cos,
          s = Math.sin,
          D = w(g / 2),
          M = w(C / 2),
          G = w(E / 2),
          Y = s(g / 2),
          k = s(C / 2),
          i = s(E / 2);
        switch (I) {
          case "XYZ":
            ((this._x = Y * M * G + D * k * i),
              (this._y = D * k * G - Y * M * i),
              (this._z = D * M * i + Y * k * G),
              (this._w = D * M * G - Y * k * i));
            break;
          case "YXZ":
            ((this._x = Y * M * G + D * k * i),
              (this._y = D * k * G - Y * M * i),
              (this._z = D * M * i - Y * k * G),
              (this._w = D * M * G + Y * k * i));
            break;
          case "ZXY":
            ((this._x = Y * M * G - D * k * i),
              (this._y = D * k * G + Y * M * i),
              (this._z = D * M * i + Y * k * G),
              (this._w = D * M * G - Y * k * i));
            break;
          case "ZYX":
            ((this._x = Y * M * G - D * k * i),
              (this._y = D * k * G + Y * M * i),
              (this._z = D * M * i - Y * k * G),
              (this._w = D * M * G + Y * k * i));
            break;
          case "YZX":
            ((this._x = Y * M * G + D * k * i),
              (this._y = D * k * G + Y * M * i),
              (this._z = D * M * i - Y * k * G),
              (this._w = D * M * G - Y * k * i));
            break;
          case "XZY":
            ((this._x = Y * M * G - D * k * i),
              (this._y = D * k * G - Y * M * i),
              (this._z = D * M * i + Y * k * G),
              (this._w = D * M * G + Y * k * i));
            break;
          default:
            console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: " + I);
        }
        return (B === !0 && this._onChangeCallback(), this);
      }
      setFromAxisAngle(A, B) {
        let g = B / 2,
          C = Math.sin(g);
        return (
          (this._x = A.x * C),
          (this._y = A.y * C),
          (this._z = A.z * C),
          (this._w = Math.cos(g)),
          this._onChangeCallback(),
          this
        );
      }
      setFromRotationMatrix(A) {
        let B = A.elements,
          g = B[0],
          C = B[4],
          E = B[8],
          I = B[1],
          w = B[5],
          s = B[9],
          D = B[2],
          M = B[6],
          G = B[10],
          Y = g + w + G;
        if (Y > 0) {
          let k = 0.5 / Math.sqrt(Y + 1);
          ((this._w = 0.25 / k), (this._x = (M - s) * k), (this._y = (E - D) * k), (this._z = (I - C) * k));
        } else if (g > w && g > G) {
          let k = 2 * Math.sqrt(1 + g - w - G);
          ((this._w = (M - s) / k), (this._x = 0.25 * k), (this._y = (C + I) / k), (this._z = (E + D) / k));
        } else if (w > G) {
          let k = 2 * Math.sqrt(1 + w - g - G);
          ((this._w = (E - D) / k), (this._x = (C + I) / k), (this._y = 0.25 * k), (this._z = (s + M) / k));
        } else {
          let k = 2 * Math.sqrt(1 + G - g - w);
          ((this._w = (I - C) / k), (this._x = (E + D) / k), (this._y = (s + M) / k), (this._z = 0.25 * k));
        }
        return (this._onChangeCallback(), this);
      }
      setFromUnitVectors(A, B) {
        let g = A.dot(B) + 1;
        return (
          g < 1e-8
            ? ((g = 0),
              Math.abs(A.x) > Math.abs(A.z)
                ? ((this._x = -A.y), (this._y = A.x), (this._z = 0), (this._w = g))
                : ((this._x = 0), (this._y = -A.z), (this._z = A.y), (this._w = g)))
            : ((this._x = A.y * B.z - A.z * B.y),
              (this._y = A.z * B.x - A.x * B.z),
              (this._z = A.x * B.y - A.y * B.x),
              (this._w = g)),
          this.normalize()
        );
      }
      angleTo(A) {
        return 2 * Math.acos(Math.abs(TA(this.dot(A), -1, 1)));
      }
      rotateTowards(A, B) {
        let g = this.angleTo(A);
        if (g === 0) return this;
        let C = Math.min(1, B / g);
        return (this.slerp(A, C), this);
      }
      identity() {
        return this.set(0, 0, 0, 1);
      }
      invert() {
        return this.conjugate();
      }
      conjugate() {
        return ((this._x *= -1), (this._y *= -1), (this._z *= -1), this._onChangeCallback(), this);
      }
      dot(A) {
        return this._x * A._x + this._y * A._y + this._z * A._z + this._w * A._w;
      }
      lengthSq() {
        return this._x * this._x + this._y * this._y + this._z * this._z + this._w * this._w;
      }
      length() {
        return Math.sqrt(this._x * this._x + this._y * this._y + this._z * this._z + this._w * this._w);
      }
      normalize() {
        let A = this.length();
        return (
          A === 0
            ? ((this._x = 0), (this._y = 0), (this._z = 0), (this._w = 1))
            : ((A = 1 / A),
              (this._x = this._x * A),
              (this._y = this._y * A),
              (this._z = this._z * A),
              (this._w = this._w * A)),
          this._onChangeCallback(),
          this
        );
      }
      multiply(A) {
        return this.multiplyQuaternions(this, A);
      }
      premultiply(A) {
        return this.multiplyQuaternions(A, this);
      }
      multiplyQuaternions(A, B) {
        let g = A._x,
          C = A._y,
          E = A._z,
          I = A._w,
          w = B._x,
          s = B._y,
          D = B._z,
          M = B._w;
        return (
          (this._x = g * M + I * w + C * D - E * s),
          (this._y = C * M + I * s + E * w - g * D),
          (this._z = E * M + I * D + g * s - C * w),
          (this._w = I * M - g * w - C * s - E * D),
          this._onChangeCallback(),
          this
        );
      }
      slerp(A, B) {
        if (B === 0) return this;
        if (B === 1) return this.copy(A);
        let g = this._x,
          C = this._y,
          E = this._z,
          I = this._w,
          w = I * A._w + g * A._x + C * A._y + E * A._z;
        if (
          (w < 0
            ? ((this._w = -A._w), (this._x = -A._x), (this._y = -A._y), (this._z = -A._z), (w = -w))
            : this.copy(A),
          w >= 1)
        )
          return ((this._w = I), (this._x = g), (this._y = C), (this._z = E), this);
        let s = 1 - w * w;
        if (s <= Number.EPSILON) {
          let k = 1 - B;
          return (
            (this._w = k * I + B * this._w),
            (this._x = k * g + B * this._x),
            (this._y = k * C + B * this._y),
            (this._z = k * E + B * this._z),
            this.normalize(),
            this
          );
        }
        let D = Math.sqrt(s),
          M = Math.atan2(D, w),
          G = Math.sin((1 - B) * M) / D,
          Y = Math.sin(B * M) / D;
        return (
          (this._w = I * G + this._w * Y),
          (this._x = g * G + this._x * Y),
          (this._y = C * G + this._y * Y),
          (this._z = E * G + this._z * Y),
          this._onChangeCallback(),
          this
        );
      }
      slerpQuaternions(A, B, g) {
        return this.copy(A).slerp(B, g);
      }
      random() {
        let A = 2 * Math.PI * Math.random(),
          B = 2 * Math.PI * Math.random(),
          g = Math.random(),
          C = Math.sqrt(1 - g),
          E = Math.sqrt(g);
        return this.set(C * Math.sin(A), C * Math.cos(A), E * Math.sin(B), E * Math.cos(B));
      }
      equals(A) {
        return A._x === this._x && A._y === this._y && A._z === this._z && A._w === this._w;
      }
      fromArray(A, B = 0) {
        return (
          (this._x = A[B]),
          (this._y = A[B + 1]),
          (this._z = A[B + 2]),
          (this._w = A[B + 3]),
          this._onChangeCallback(),
          this
        );
      }
      toArray(A = [], B = 0) {
        return ((A[B] = this._x), (A[B + 1] = this._y), (A[B + 2] = this._z), (A[B + 3] = this._w), A);
      }
      fromBufferAttribute(A, B) {
        return (
          (this._x = A.getX(B)),
          (this._y = A.getY(B)),
          (this._z = A.getZ(B)),
          (this._w = A.getW(B)),
          this._onChangeCallback(),
          this
        );
      }
      toJSON() {
        return this.toArray();
      }
      _onChange(A) {
        return ((this._onChangeCallback = A), this);
      }
      _onChangeCallback() {}
      *[Symbol.iterator]() {
        (yield this._x, yield this._y, yield this._z, yield this._w);
      }
    },
    c = class {
      constructor(A = 0, B = 0, g = 0) {
        ((c.prototype.isVector3 = !0), (this.x = A), (this.y = B), (this.z = g));
      }
      set(A, B, g) {
        return (g === void 0 && (g = this.z), (this.x = A), (this.y = B), (this.z = g), this);
      }
      setScalar(A) {
        return ((this.x = A), (this.y = A), (this.z = A), this);
      }
      setX(A) {
        return ((this.x = A), this);
      }
      setY(A) {
        return ((this.y = A), this);
      }
      setZ(A) {
        return ((this.z = A), this);
      }
      setComponent(A, B) {
        switch (A) {
          case 0:
            this.x = B;
            break;
          case 1:
            this.y = B;
            break;
          case 2:
            this.z = B;
            break;
          default:
            throw new Error("index is out of range: " + A);
        }
        return this;
      }
      getComponent(A) {
        switch (A) {
          case 0:
            return this.x;
          case 1:
            return this.y;
          case 2:
            return this.z;
          default:
            throw new Error("index is out of range: " + A);
        }
      }
      clone() {
        return new this.constructor(this.x, this.y, this.z);
      }
      copy(A) {
        return ((this.x = A.x), (this.y = A.y), (this.z = A.z), this);
      }
      add(A) {
        return ((this.x += A.x), (this.y += A.y), (this.z += A.z), this);
      }
      addScalar(A) {
        return ((this.x += A), (this.y += A), (this.z += A), this);
      }
      addVectors(A, B) {
        return ((this.x = A.x + B.x), (this.y = A.y + B.y), (this.z = A.z + B.z), this);
      }
      addScaledVector(A, B) {
        return ((this.x += A.x * B), (this.y += A.y * B), (this.z += A.z * B), this);
      }
      sub(A) {
        return ((this.x -= A.x), (this.y -= A.y), (this.z -= A.z), this);
      }
      subScalar(A) {
        return ((this.x -= A), (this.y -= A), (this.z -= A), this);
      }
      subVectors(A, B) {
        return ((this.x = A.x - B.x), (this.y = A.y - B.y), (this.z = A.z - B.z), this);
      }
      multiply(A) {
        return ((this.x *= A.x), (this.y *= A.y), (this.z *= A.z), this);
      }
      multiplyScalar(A) {
        return ((this.x *= A), (this.y *= A), (this.z *= A), this);
      }
      multiplyVectors(A, B) {
        return ((this.x = A.x * B.x), (this.y = A.y * B.y), (this.z = A.z * B.z), this);
      }
      applyEuler(A) {
        return this.applyQuaternion(Ls.setFromEuler(A));
      }
      applyAxisAngle(A, B) {
        return this.applyQuaternion(Ls.setFromAxisAngle(A, B));
      }
      applyMatrix3(A) {
        let B = this.x,
          g = this.y,
          C = this.z,
          E = A.elements;
        return (
          (this.x = E[0] * B + E[3] * g + E[6] * C),
          (this.y = E[1] * B + E[4] * g + E[7] * C),
          (this.z = E[2] * B + E[5] * g + E[8] * C),
          this
        );
      }
      applyNormalMatrix(A) {
        return this.applyMatrix3(A).normalize();
      }
      applyMatrix4(A) {
        let B = this.x,
          g = this.y,
          C = this.z,
          E = A.elements,
          I = 1 / (E[3] * B + E[7] * g + E[11] * C + E[15]);
        return (
          (this.x = (E[0] * B + E[4] * g + E[8] * C + E[12]) * I),
          (this.y = (E[1] * B + E[5] * g + E[9] * C + E[13]) * I),
          (this.z = (E[2] * B + E[6] * g + E[10] * C + E[14]) * I),
          this
        );
      }
      applyQuaternion(A) {
        let B = this.x,
          g = this.y,
          C = this.z,
          E = A.x,
          I = A.y,
          w = A.z,
          s = A.w,
          D = 2 * (I * C - w * g),
          M = 2 * (w * B - E * C),
          G = 2 * (E * g - I * B);
        return (
          (this.x = B + s * D + I * G - w * M),
          (this.y = g + s * M + w * D - E * G),
          (this.z = C + s * G + E * M - I * D),
          this
        );
      }
      project(A) {
        return this.applyMatrix4(A.matrixWorldInverse).applyMatrix4(A.projectionMatrix);
      }
      unproject(A) {
        return this.applyMatrix4(A.projectionMatrixInverse).applyMatrix4(A.matrixWorld);
      }
      transformDirection(A) {
        let B = this.x,
          g = this.y,
          C = this.z,
          E = A.elements;
        return (
          (this.x = E[0] * B + E[4] * g + E[8] * C),
          (this.y = E[1] * B + E[5] * g + E[9] * C),
          (this.z = E[2] * B + E[6] * g + E[10] * C),
          this.normalize()
        );
      }
      divide(A) {
        return ((this.x /= A.x), (this.y /= A.y), (this.z /= A.z), this);
      }
      divideScalar(A) {
        return this.multiplyScalar(1 / A);
      }
      min(A) {
        return (
          (this.x = Math.min(this.x, A.x)),
          (this.y = Math.min(this.y, A.y)),
          (this.z = Math.min(this.z, A.z)),
          this
        );
      }
      max(A) {
        return (
          (this.x = Math.max(this.x, A.x)),
          (this.y = Math.max(this.y, A.y)),
          (this.z = Math.max(this.z, A.z)),
          this
        );
      }
      clamp(A, B) {
        return (
          (this.x = TA(this.x, A.x, B.x)),
          (this.y = TA(this.y, A.y, B.y)),
          (this.z = TA(this.z, A.z, B.z)),
          this
        );
      }
      clampScalar(A, B) {
        return ((this.x = TA(this.x, A, B)), (this.y = TA(this.y, A, B)), (this.z = TA(this.z, A, B)), this);
      }
      clampLength(A, B) {
        let g = this.length();
        return this.divideScalar(g || 1).multiplyScalar(TA(g, A, B));
      }
      floor() {
        return ((this.x = Math.floor(this.x)), (this.y = Math.floor(this.y)), (this.z = Math.floor(this.z)), this);
      }
      ceil() {
        return ((this.x = Math.ceil(this.x)), (this.y = Math.ceil(this.y)), (this.z = Math.ceil(this.z)), this);
      }
      round() {
        return ((this.x = Math.round(this.x)), (this.y = Math.round(this.y)), (this.z = Math.round(this.z)), this);
      }
      roundToZero() {
        return ((this.x = Math.trunc(this.x)), (this.y = Math.trunc(this.y)), (this.z = Math.trunc(this.z)), this);
      }
      negate() {
        return ((this.x = -this.x), (this.y = -this.y), (this.z = -this.z), this);
      }
      dot(A) {
        return this.x * A.x + this.y * A.y + this.z * A.z;
      }
      lengthSq() {
        return this.x * this.x + this.y * this.y + this.z * this.z;
      }
      length() {
        return Math.sqrt(this.x * this.x + this.y * this.y + this.z * this.z);
      }
      manhattanLength() {
        return Math.abs(this.x) + Math.abs(this.y) + Math.abs(this.z);
      }
      normalize() {
        return this.divideScalar(this.length() || 1);
      }
      setLength(A) {
        return this.normalize().multiplyScalar(A);
      }
      lerp(A, B) {
        return ((this.x += (A.x - this.x) * B), (this.y += (A.y - this.y) * B), (this.z += (A.z - this.z) * B), this);
      }
      lerpVectors(A, B, g) {
        return (
          (this.x = A.x + (B.x - A.x) * g),
          (this.y = A.y + (B.y - A.y) * g),
          (this.z = A.z + (B.z - A.z) * g),
          this
        );
      }
      cross(A) {
        return this.crossVectors(this, A);
      }
      crossVectors(A, B) {
        let g = A.x,
          C = A.y,
          E = A.z,
          I = B.x,
          w = B.y,
          s = B.z;
        return ((this.x = C * s - E * w), (this.y = E * I - g * s), (this.z = g * w - C * I), this);
      }
      projectOnVector(A) {
        let B = A.lengthSq();
        if (B === 0) return this.set(0, 0, 0);
        let g = A.dot(this) / B;
        return this.copy(A).multiplyScalar(g);
      }
      projectOnPlane(A) {
        return (ww.copy(this).projectOnVector(A), this.sub(ww));
      }
      reflect(A) {
        return this.sub(ww.copy(A).multiplyScalar(2 * this.dot(A)));
      }
      angleTo(A) {
        let B = Math.sqrt(this.lengthSq() * A.lengthSq());
        if (B === 0) return Math.PI / 2;
        let g = this.dot(A) / B;
        return Math.acos(TA(g, -1, 1));
      }
      distanceTo(A) {
        return Math.sqrt(this.distanceToSquared(A));
      }
      distanceToSquared(A) {
        let B = this.x - A.x,
          g = this.y - A.y,
          C = this.z - A.z;
        return B * B + g * g + C * C;
      }
      manhattanDistanceTo(A) {
        return Math.abs(this.x - A.x) + Math.abs(this.y - A.y) + Math.abs(this.z - A.z);
      }
      setFromSpherical(A) {
        return this.setFromSphericalCoords(A.radius, A.phi, A.theta);
      }
      setFromSphericalCoords(A, B, g) {
        let C = Math.sin(B) * A;
        return ((this.x = C * Math.sin(g)), (this.y = Math.cos(B) * A), (this.z = C * Math.cos(g)), this);
      }
      setFromCylindrical(A) {
        return this.setFromCylindricalCoords(A.radius, A.theta, A.y);
      }
      setFromCylindricalCoords(A, B, g) {
        return ((this.x = A * Math.sin(B)), (this.y = g), (this.z = A * Math.cos(B)), this);
      }
      setFromMatrixPosition(A) {
        let B = A.elements;
        return ((this.x = B[12]), (this.y = B[13]), (this.z = B[14]), this);
      }
      setFromMatrixScale(A) {
        let B = this.setFromMatrixColumn(A, 0).length(),
          g = this.setFromMatrixColumn(A, 1).length(),
          C = this.setFromMatrixColumn(A, 2).length();
        return ((this.x = B), (this.y = g), (this.z = C), this);
      }
      setFromMatrixColumn(A, B) {
        return this.fromArray(A.elements, 4 * B);
      }
      setFromMatrix3Column(A, B) {
        return this.fromArray(A.elements, 3 * B);
      }
      setFromEuler(A) {
        return ((this.x = A._x), (this.y = A._y), (this.z = A._z), this);
      }
      setFromColor(A) {
        return ((this.x = A.r), (this.y = A.g), (this.z = A.b), this);
      }
      equals(A) {
        return A.x === this.x && A.y === this.y && A.z === this.z;
      }
      fromArray(A, B = 0) {
        return ((this.x = A[B]), (this.y = A[B + 1]), (this.z = A[B + 2]), this);
      }
      toArray(A = [], B = 0) {
        return ((A[B] = this.x), (A[B + 1] = this.y), (A[B + 2] = this.z), A);
      }
      fromBufferAttribute(A, B) {
        return ((this.x = A.getX(B)), (this.y = A.getY(B)), (this.z = A.getZ(B)), this);
      }
      random() {
        return ((this.x = Math.random()), (this.y = Math.random()), (this.z = Math.random()), this);
      }
      randomDirection() {
        let A = Math.random() * Math.PI * 2,
          B = 2 * Math.random() - 1,
          g = Math.sqrt(1 - B * B);
        return ((this.x = g * Math.cos(A)), (this.y = B), (this.z = g * Math.sin(A)), this);
      }
      *[Symbol.iterator]() {
        (yield this.x, yield this.y, yield this.z);
      }
    },
    ww = new c(),
    Ls = new VB(),
    RA = class {
      constructor(A, B, g, C, E, I, w, s, D) {
        ((RA.prototype.isMatrix3 = !0),
          (this.elements = [1, 0, 0, 0, 1, 0, 0, 0, 1]),
          A !== void 0 && this.set(A, B, g, C, E, I, w, s, D));
      }
      set(A, B, g, C, E, I, w, s, D) {
        let M = this.elements;
        return (
          (M[0] = A),
          (M[1] = C),
          (M[2] = w),
          (M[3] = B),
          (M[4] = E),
          (M[5] = s),
          (M[6] = g),
          (M[7] = I),
          (M[8] = D),
          this
        );
      }
      identity() {
        return (this.set(1, 0, 0, 0, 1, 0, 0, 0, 1), this);
      }
      copy(A) {
        let B = this.elements,
          g = A.elements;
        return (
          (B[0] = g[0]),
          (B[1] = g[1]),
          (B[2] = g[2]),
          (B[3] = g[3]),
          (B[4] = g[4]),
          (B[5] = g[5]),
          (B[6] = g[6]),
          (B[7] = g[7]),
          (B[8] = g[8]),
          this
        );
      }
      extractBasis(A, B, g) {
        return (
          A.setFromMatrix3Column(this, 0),
          B.setFromMatrix3Column(this, 1),
          g.setFromMatrix3Column(this, 2),
          this
        );
      }
      setFromMatrix4(A) {
        let B = A.elements;
        return (this.set(B[0], B[4], B[8], B[1], B[5], B[9], B[2], B[6], B[10]), this);
      }
      multiply(A) {
        return this.multiplyMatrices(this, A);
      }
      premultiply(A) {
        return this.multiplyMatrices(A, this);
      }
      multiplyMatrices(A, B) {
        let g = A.elements,
          C = B.elements,
          E = this.elements,
          I = g[0],
          w = g[3],
          s = g[6],
          D = g[1],
          M = g[4],
          G = g[7],
          Y = g[2],
          k = g[5],
          i = g[8],
          h = C[0],
          t = C[3],
          P = C[6],
          J = C[1],
          o = C[4],
          e = C[7],
          a = C[2],
          L = C[5],
          f = C[8];
        return (
          (E[0] = I * h + w * J + s * a),
          (E[3] = I * t + w * o + s * L),
          (E[6] = I * P + w * e + s * f),
          (E[1] = D * h + M * J + G * a),
          (E[4] = D * t + M * o + G * L),
          (E[7] = D * P + M * e + G * f),
          (E[2] = Y * h + k * J + i * a),
          (E[5] = Y * t + k * o + i * L),
          (E[8] = Y * P + k * e + i * f),
          this
        );
      }
      multiplyScalar(A) {
        let B = this.elements;
        return (
          (B[0] *= A),
          (B[3] *= A),
          (B[6] *= A),
          (B[1] *= A),
          (B[4] *= A),
          (B[7] *= A),
          (B[2] *= A),
          (B[5] *= A),
          (B[8] *= A),
          this
        );
      }
      determinant() {
        let A = this.elements,
          B = A[0],
          g = A[1],
          C = A[2],
          E = A[3],
          I = A[4],
          w = A[5],
          s = A[6],
          D = A[7],
          M = A[8];
        return B * I * M - B * w * D - g * E * M + g * w * s + C * E * D - C * I * s;
      }
      invert() {
        let A = this.elements,
          B = A[0],
          g = A[1],
          C = A[2],
          E = A[3],
          I = A[4],
          w = A[5],
          s = A[6],
          D = A[7],
          M = A[8],
          G = M * I - w * D,
          Y = w * s - M * E,
          k = D * E - I * s,
          i = B * G + g * Y + C * k;
        if (i === 0) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0);
        let h = 1 / i;
        return (
          (A[0] = G * h),
          (A[1] = (C * D - M * g) * h),
          (A[2] = (w * g - C * I) * h),
          (A[3] = Y * h),
          (A[4] = (M * B - C * s) * h),
          (A[5] = (C * E - w * B) * h),
          (A[6] = k * h),
          (A[7] = (g * s - D * B) * h),
          (A[8] = (I * B - g * E) * h),
          this
        );
      }
      transpose() {
        let A,
          B = this.elements;
        return (
          (A = B[1]),
          (B[1] = B[3]),
          (B[3] = A),
          (A = B[2]),
          (B[2] = B[6]),
          (B[6] = A),
          (A = B[5]),
          (B[5] = B[7]),
          (B[7] = A),
          this
        );
      }
      getNormalMatrix(A) {
        return this.setFromMatrix4(A).invert().transpose();
      }
      transposeIntoArray(A) {
        let B = this.elements;
        return (
          (A[0] = B[0]),
          (A[1] = B[3]),
          (A[2] = B[6]),
          (A[3] = B[1]),
          (A[4] = B[4]),
          (A[5] = B[7]),
          (A[6] = B[2]),
          (A[7] = B[5]),
          (A[8] = B[8]),
          this
        );
      }
      setUvTransform(A, B, g, C, E, I, w) {
        let s = Math.cos(E),
          D = Math.sin(E);
        return (
          this.set(g * s, g * D, -g * (s * I + D * w) + I + A, -C * D, C * s, -C * (-D * I + s * w) + w + B, 0, 0, 1),
          this
        );
      }
      scale(A, B) {
        return (this.premultiply(Dw.makeScale(A, B)), this);
      }
      rotate(A) {
        return (this.premultiply(Dw.makeRotation(-A)), this);
      }
      translate(A, B) {
        return (this.premultiply(Dw.makeTranslation(A, B)), this);
      }
      makeTranslation(A, B) {
        return (A.isVector2 ? this.set(1, 0, A.x, 0, 1, A.y, 0, 0, 1) : this.set(1, 0, A, 0, 1, B, 0, 0, 1), this);
      }
      makeRotation(A) {
        let B = Math.cos(A),
          g = Math.sin(A);
        return (this.set(B, -g, 0, g, B, 0, 0, 0, 1), this);
      }
      makeScale(A, B) {
        return (this.set(A, 0, 0, 0, B, 0, 0, 0, 1), this);
      }
      equals(A) {
        let B = this.elements,
          g = A.elements;
        for (let C = 0; C < 9; C++) if (B[C] !== g[C]) return !1;
        return !0;
      }
      fromArray(A, B = 0) {
        for (let g = 0; g < 9; g++) this.elements[g] = A[g + B];
        return this;
      }
      toArray(A = [], B = 0) {
        let g = this.elements;
        return (
          (A[B] = g[0]),
          (A[B + 1] = g[1]),
          (A[B + 2] = g[2]),
          (A[B + 3] = g[3]),
          (A[B + 4] = g[4]),
          (A[B + 5] = g[5]),
          (A[B + 6] = g[6]),
          (A[B + 7] = g[7]),
          (A[B + 8] = g[8]),
          A
        );
      }
      clone() {
        return new this.constructor().fromArray(this.elements);
      }
    },
    Dw = new RA();
  function jD(Q) {
    for (let A = Q.length - 1; A >= 0; --A) if (Q[A] >= 65535) return !0;
    return !1;
  }
  function aC(Q) {
    return document.createElementNS("http://www.w3.org/1999/xhtml", Q);
  }
  function $M() {
    let Q = aC("canvas");
    return ((Q.style.display = "block"), Q);
  }
  var Rs = {};
  function cC(Q) {
    Q in Rs || ((Rs[Q] = !0), console.warn(Q));
  }
  function AG(Q, A, B) {
    return new Promise(function (g, C) {
      setTimeout(function E() {
        switch (Q.clientWaitSync(A, Q.SYNC_FLUSH_COMMANDS_BIT, 0)) {
          case Q.WAIT_FAILED:
            C();
            break;
          case Q.TIMEOUT_EXPIRED:
            setTimeout(E, B);
            break;
          default:
            g();
        }
      }, B);
    });
  }
  var Us = new RA().set(
      0.4123908,
      0.3575843,
      0.1804808,
      0.212639,
      0.7151687,
      0.0721923,
      0.0193308,
      0.1191948,
      0.9505322,
    ),
    fs = new RA().set(
      3.2409699,
      -1.5373832,
      -0.4986108,
      -0.9692436,
      1.8759675,
      0.0415551,
      0.0556301,
      -0.203977,
      1.0569715,
    );
  function BY() {
    let Q = {
        enabled: !0,
        workingColorSpace: Hg,
        spaces: {},
        convert: function (C, E, I) {
          return (
            this.enabled !== !1 &&
              E !== I &&
              E &&
              I &&
              (this.spaces[E].transfer === OA && ((C.r = Pg(C.r)), (C.g = Pg(C.g)), (C.b = Pg(C.b))),
              this.spaces[E].primaries !== this.spaces[I].primaries &&
                (C.applyMatrix3(this.spaces[E].toXYZ), C.applyMatrix3(this.spaces[I].fromXYZ)),
              this.spaces[I].transfer === OA && ((C.r = rC(C.r)), (C.g = rC(C.g)), (C.b = rC(C.b)))),
            C
          );
        },
        workingToColorSpace: function (C, E) {
          return this.convert(C, this.workingColorSpace, E);
        },
        colorSpaceToWorking: function (C, E) {
          return this.convert(C, E, this.workingColorSpace);
        },
        getPrimaries: function (C) {
          return this.spaces[C].primaries;
        },
        getTransfer: function (C) {
          return C === "" ? rQ : this.spaces[C].transfer;
        },
        getToneMappingMode: function (C) {
          return this.spaces[C].outputColorSpaceConfig.toneMappingMode || "standard";
        },
        getLuminanceCoefficients: function (C, E = this.workingColorSpace) {
          return C.fromArray(this.spaces[E].luminanceCoefficients);
        },
        define: function (C) {
          Object.assign(this.spaces, C);
        },
        _getMatrix: function (C, E, I) {
          return C.copy(this.spaces[E].toXYZ).multiply(this.spaces[I].fromXYZ);
        },
        _getDrawingBufferColorSpace: function (C) {
          return this.spaces[C].outputColorSpaceConfig.drawingBufferColorSpace;
        },
        _getUnpackColorSpace: function (C = this.workingColorSpace) {
          return this.spaces[C].workingColorSpaceConfig.unpackColorSpace;
        },
        fromWorkingColorSpace: function (C, E) {
          return (
            cC("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),
            Q.workingToColorSpace(C, E)
          );
        },
        toWorkingColorSpace: function (C, E) {
          return (
            cC("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),
            Q.colorSpaceToWorking(C, E)
          );
        },
      },
      A = [0.64, 0.33, 0.3, 0.6, 0.15, 0.06],
      B = [0.2126, 0.7152, 0.0722],
      g = [0.3127, 0.329];
    return (
      Q.define({
        [Hg]: {
          primaries: A,
          whitePoint: g,
          transfer: rQ,
          toXYZ: Us,
          fromXYZ: fs,
          luminanceCoefficients: B,
          workingColorSpaceConfig: { unpackColorSpace: vB },
          outputColorSpaceConfig: { drawingBufferColorSpace: vB },
        },
        [vB]: {
          primaries: A,
          whitePoint: g,
          transfer: OA,
          toXYZ: Us,
          fromXYZ: fs,
          luminanceCoefficients: B,
          outputColorSpaceConfig: { drawingBufferColorSpace: vB },
        },
      }),
      Q
    );
  }
  var uA = BY();
  function Pg(Q) {
    return Q < 0.04045 ? 0.0773993808 * Q : Math.pow(0.9478672986 * Q + 0.0521327014, 2.4);
  }
  function rC(Q) {
    return Q < 0.0031308 ? 12.92 * Q : 1.055 * Math.pow(Q, 0.41666) - 0.055;
  }
  var MC,
    dE = class {
      static getDataURL(A, B = "image/png") {
        if (/^data:/i.test(A.src) || typeof HTMLCanvasElement > "u") return A.src;
        let g;
        if (A instanceof HTMLCanvasElement) g = A;
        else {
          (MC === void 0 && (MC = aC("canvas")), (MC.width = A.width), (MC.height = A.height));
          let C = MC.getContext("2d");
          (A instanceof ImageData ? C.putImageData(A, 0, 0) : C.drawImage(A, 0, 0, A.width, A.height), (g = MC));
        }
        return g.toDataURL(B);
      }
      static sRGBToLinear(A) {
        if (
          (typeof HTMLImageElement < "u" && A instanceof HTMLImageElement) ||
          (typeof HTMLCanvasElement < "u" && A instanceof HTMLCanvasElement) ||
          (typeof ImageBitmap < "u" && A instanceof ImageBitmap)
        ) {
          let B = aC("canvas");
          ((B.width = A.width), (B.height = A.height));
          let g = B.getContext("2d");
          g.drawImage(A, 0, 0, A.width, A.height);
          let C = g.getImageData(0, 0, A.width, A.height),
            E = C.data;
          for (let I = 0; I < E.length; I++) E[I] = 255 * Pg(E[I] / 255);
          return (g.putImageData(C, 0, 0), B);
        }
        if (A.data) {
          let B = A.data.slice(0);
          for (let g = 0; g < B.length; g++)
            B instanceof Uint8Array || B instanceof Uint8ClampedArray
              ? (B[g] = Math.floor(255 * Pg(B[g] / 255)))
              : (B[g] = Pg(B[g]));
          return { data: B, width: A.width, height: A.height };
        }
        return (
          console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),
          A
        );
      }
    },
    gY = 0,
    LC = class {
      constructor(A = null) {
        ((this.isSource = !0),
          Object.defineProperty(this, "id", { value: gY++ }),
          (this.uuid = CC()),
          (this.data = A),
          (this.dataReady = !0),
          (this.version = 0));
      }
      getSize(A) {
        let B = this.data;
        return (
          typeof HTMLVideoElement < "u" && B instanceof HTMLVideoElement
            ? A.set(B.videoWidth, B.videoHeight, 0)
            : B instanceof VideoFrame
              ? A.set(B.displayHeight, B.displayWidth, 0)
              : B !== null
                ? A.set(B.width, B.height, B.depth || 0)
                : A.set(0, 0, 0),
          A
        );
      }
      set needsUpdate(A) {
        A === !0 && this.version++;
      }
      toJSON(A) {
        let B = A === void 0 || typeof A == "string";
        if (!B && A.images[this.uuid] !== void 0) return A.images[this.uuid];
        let g = { uuid: this.uuid, url: "" },
          C = this.data;
        if (C !== null) {
          let E;
          if (Array.isArray(C)) {
            E = [];
            for (let I = 0, w = C.length; I < w; I++) C[I].isDataTexture ? E.push(sw(C[I].image)) : E.push(sw(C[I]));
          } else E = sw(C);
          g.url = E;
        }
        return (B || (A.images[this.uuid] = g), g);
      }
    };
  function sw(Q) {
    return (typeof HTMLImageElement < "u" && Q instanceof HTMLImageElement) ||
      (typeof HTMLCanvasElement < "u" && Q instanceof HTMLCanvasElement) ||
      (typeof ImageBitmap < "u" && Q instanceof ImageBitmap)
      ? dE.getDataURL(Q)
      : Q.data
        ? { data: Array.from(Q.data), width: Q.width, height: Q.height, type: Q.data.constructor.name }
        : (console.warn("THREE.Texture: Unable to serialize Texture."), {});
  }
  var CY = 0,
    Mw = new c(),
    EB = class extends Jg {
      constructor(
        A = EB.DEFAULT_IMAGE,
        B = EB.DEFAULT_MAPPING,
        g = 1001,
        C = 1001,
        E = 1006,
        I = 1008,
        w = 1023,
        s = 1009,
        D = EB.DEFAULT_ANISOTROPY,
        M = "",
      ) {
        (super(),
          (this.isTexture = !0),
          Object.defineProperty(this, "id", { value: CY++ }),
          (this.uuid = CC()),
          (this.name = ""),
          (this.source = new LC(A)),
          (this.mipmaps = []),
          (this.mapping = B),
          (this.channel = 0),
          (this.wrapS = g),
          (this.wrapT = C),
          (this.magFilter = E),
          (this.minFilter = I),
          (this.anisotropy = D),
          (this.format = w),
          (this.internalFormat = null),
          (this.type = s),
          (this.offset = new CA(0, 0)),
          (this.repeat = new CA(1, 1)),
          (this.center = new CA(0, 0)),
          (this.rotation = 0),
          (this.matrixAutoUpdate = !0),
          (this.matrix = new RA()),
          (this.generateMipmaps = !0),
          (this.premultiplyAlpha = !1),
          (this.flipY = !0),
          (this.unpackAlignment = 4),
          (this.colorSpace = M),
          (this.userData = {}),
          (this.updateRanges = []),
          (this.version = 0),
          (this.onUpdate = null),
          (this.renderTarget = null),
          (this.isRenderTargetTexture = !1),
          (this.isArrayTexture = !!(A && A.depth && A.depth > 1)),
          (this.pmremVersion = 0));
      }
      get width() {
        return this.source.getSize(Mw).x;
      }
      get height() {
        return this.source.getSize(Mw).y;
      }
      get depth() {
        return this.source.getSize(Mw).z;
      }
      get image() {
        return this.source.data;
      }
      set image(A = null) {
        this.source.data = A;
      }
      updateMatrix() {
        this.matrix.setUvTransform(
          this.offset.x,
          this.offset.y,
          this.repeat.x,
          this.repeat.y,
          this.rotation,
          this.center.x,
          this.center.y,
        );
      }
      addUpdateRange(A, B) {
        this.updateRanges.push({ start: A, count: B });
      }
      clearUpdateRanges() {
        this.updateRanges.length = 0;
      }
      clone() {
        return new this.constructor().copy(this);
      }
      copy(A) {
        return (
          (this.name = A.name),
          (this.source = A.source),
          (this.mipmaps = A.mipmaps.slice(0)),
          (this.mapping = A.mapping),
          (this.channel = A.channel),
          (this.wrapS = A.wrapS),
          (this.wrapT = A.wrapT),
          (this.magFilter = A.magFilter),
          (this.minFilter = A.minFilter),
          (this.anisotropy = A.anisotropy),
          (this.format = A.format),
          (this.internalFormat = A.internalFormat),
          (this.type = A.type),
          this.offset.copy(A.offset),
          this.repeat.copy(A.repeat),
          this.center.copy(A.center),
          (this.rotation = A.rotation),
          (this.matrixAutoUpdate = A.matrixAutoUpdate),
          this.matrix.copy(A.matrix),
          (this.generateMipmaps = A.generateMipmaps),
          (this.premultiplyAlpha = A.premultiplyAlpha),
          (this.flipY = A.flipY),
          (this.unpackAlignment = A.unpackAlignment),
          (this.colorSpace = A.colorSpace),
          (this.renderTarget = A.renderTarget),
          (this.isRenderTargetTexture = A.isRenderTargetTexture),
          (this.isArrayTexture = A.isArrayTexture),
          (this.userData = JSON.parse(JSON.stringify(A.userData))),
          (this.needsUpdate = !0),
          this
        );
      }
      setValues(A) {
        for (let B in A) {
          let g = A[B];
          if (g === void 0) {
            console.warn(`THREE.Texture.setValues(): parameter '${B}' has value of undefined.`);
            continue;
          }
          let C = this[B];
          C !== void 0
            ? (C && g && C.isVector2 && g.isVector2) ||
              (C && g && C.isVector3 && g.isVector3) ||
              (C && g && C.isMatrix3 && g.isMatrix3)
              ? C.copy(g)
              : (this[B] = g)
            : console.warn(`THREE.Texture.setValues(): property '${B}' does not exist.`);
        }
      }
      toJSON(A) {
        let B = A === void 0 || typeof A == "string";
        if (!B && A.textures[this.uuid] !== void 0) return A.textures[this.uuid];
        let g = {
          metadata: { version: 4.7, type: "Texture", generator: "Texture.toJSON" },
          uuid: this.uuid,
          name: this.name,
          image: this.source.toJSON(A).uuid,
          mapping: this.mapping,
          channel: this.channel,
          repeat: [this.repeat.x, this.repeat.y],
          offset: [this.offset.x, this.offset.y],
          center: [this.center.x, this.center.y],
          rotation: this.rotation,
          wrap: [this.wrapS, this.wrapT],
          format: this.format,
          internalFormat: this.internalFormat,
          type: this.type,
          colorSpace: this.colorSpace,
          minFilter: this.minFilter,
          magFilter: this.magFilter,
          anisotropy: this.anisotropy,
          flipY: this.flipY,
          generateMipmaps: this.generateMipmaps,
          premultiplyAlpha: this.premultiplyAlpha,
          unpackAlignment: this.unpackAlignment,
        };
        return (
          Object.keys(this.userData).length > 0 && (g.userData = this.userData),
          B || (A.textures[this.uuid] = g),
          g
        );
      }
      dispose() {
        this.dispatchEvent({ type: "dispose" });
      }
      transformUv(A) {
        if (this.mapping !== qw) return A;
        if ((A.applyMatrix3(this.matrix), A.x < 0 || A.x > 1))
          switch (this.wrapS) {
            case OE:
              A.x = A.x - Math.floor(A.x);
              break;
            case nC:
              A.x = A.x < 0 ? 0 : 1;
              break;
            case FC:
              Math.abs(Math.floor(A.x) % 2) === 1 ? (A.x = Math.ceil(A.x) - A.x) : (A.x = A.x - Math.floor(A.x));
          }
        if (A.y < 0 || A.y > 1)
          switch (this.wrapT) {
            case OE:
              A.y = A.y - Math.floor(A.y);
              break;
            case nC:
              A.y = A.y < 0 ? 0 : 1;
              break;
            case FC:
              Math.abs(Math.floor(A.y) % 2) === 1 ? (A.y = Math.ceil(A.y) - A.y) : (A.y = A.y - Math.floor(A.y));
          }
        return (this.flipY && (A.y = 1 - A.y), A);
      }
      set needsUpdate(A) {
        A === !0 && (this.version++, (this.source.needsUpdate = !0));
      }
      set needsPMREMUpdate(A) {
        A === !0 && this.pmremVersion++;
      }
    };
  ((EB.DEFAULT_IMAGE = null), (EB.DEFAULT_MAPPING = qw), (EB.DEFAULT_ANISOTROPY = 1));
  var VA = class {
      constructor(A = 0, B = 0, g = 0, C = 1) {
        ((VA.prototype.isVector4 = !0), (this.x = A), (this.y = B), (this.z = g), (this.w = C));
      }
      get width() {
        return this.z;
      }
      set width(A) {
        this.z = A;
      }
      get height() {
        return this.w;
      }
      set height(A) {
        this.w = A;
      }
      set(A, B, g, C) {
        return ((this.x = A), (this.y = B), (this.z = g), (this.w = C), this);
      }
      setScalar(A) {
        return ((this.x = A), (this.y = A), (this.z = A), (this.w = A), this);
      }
      setX(A) {
        return ((this.x = A), this);
      }
      setY(A) {
        return ((this.y = A), this);
      }
      setZ(A) {
        return ((this.z = A), this);
      }
      setW(A) {
        return ((this.w = A), this);
      }
      setComponent(A, B) {
        switch (A) {
          case 0:
            this.x = B;
            break;
          case 1:
            this.y = B;
            break;
          case 2:
            this.z = B;
            break;
          case 3:
            this.w = B;
            break;
          default:
            throw new Error("index is out of range: " + A);
        }
        return this;
      }
      getComponent(A) {
        switch (A) {
          case 0:
            return this.x;
          case 1:
            return this.y;
          case 2:
            return this.z;
          case 3:
            return this.w;
          default:
            throw new Error("index is out of range: " + A);
        }
      }
      clone() {
        return new this.constructor(this.x, this.y, this.z, this.w);
      }
      copy(A) {
        return ((this.x = A.x), (this.y = A.y), (this.z = A.z), (this.w = A.w !== void 0 ? A.w : 1), this);
      }
      add(A) {
        return ((this.x += A.x), (this.y += A.y), (this.z += A.z), (this.w += A.w), this);
      }
      addScalar(A) {
        return ((this.x += A), (this.y += A), (this.z += A), (this.w += A), this);
      }
      addVectors(A, B) {
        return ((this.x = A.x + B.x), (this.y = A.y + B.y), (this.z = A.z + B.z), (this.w = A.w + B.w), this);
      }
      addScaledVector(A, B) {
        return ((this.x += A.x * B), (this.y += A.y * B), (this.z += A.z * B), (this.w += A.w * B), this);
      }
      sub(A) {
        return ((this.x -= A.x), (this.y -= A.y), (this.z -= A.z), (this.w -= A.w), this);
      }
      subScalar(A) {
        return ((this.x -= A), (this.y -= A), (this.z -= A), (this.w -= A), this);
      }
      subVectors(A, B) {
        return ((this.x = A.x - B.x), (this.y = A.y - B.y), (this.z = A.z - B.z), (this.w = A.w - B.w), this);
      }
      multiply(A) {
        return ((this.x *= A.x), (this.y *= A.y), (this.z *= A.z), (this.w *= A.w), this);
      }
      multiplyScalar(A) {
        return ((this.x *= A), (this.y *= A), (this.z *= A), (this.w *= A), this);
      }
      applyMatrix4(A) {
        let B = this.x,
          g = this.y,
          C = this.z,
          E = this.w,
          I = A.elements;
        return (
          (this.x = I[0] * B + I[4] * g + I[8] * C + I[12] * E),
          (this.y = I[1] * B + I[5] * g + I[9] * C + I[13] * E),
          (this.z = I[2] * B + I[6] * g + I[10] * C + I[14] * E),
          (this.w = I[3] * B + I[7] * g + I[11] * C + I[15] * E),
          this
        );
      }
      divide(A) {
        return ((this.x /= A.x), (this.y /= A.y), (this.z /= A.z), (this.w /= A.w), this);
      }
      divideScalar(A) {
        return this.multiplyScalar(1 / A);
      }
      setAxisAngleFromQuaternion(A) {
        this.w = 2 * Math.acos(A.w);
        let B = Math.sqrt(1 - A.w * A.w);
        return (
          B < 1e-4
            ? ((this.x = 1), (this.y = 0), (this.z = 0))
            : ((this.x = A.x / B), (this.y = A.y / B), (this.z = A.z / B)),
          this
        );
      }
      setAxisAngleFromRotationMatrix(A) {
        let B,
          g,
          C,
          E,
          s = A.elements,
          D = s[0],
          M = s[4],
          G = s[8],
          Y = s[1],
          k = s[5],
          i = s[9],
          h = s[2],
          t = s[6],
          P = s[10];
        if (Math.abs(M - Y) < 0.01 && Math.abs(G - h) < 0.01 && Math.abs(i - t) < 0.01) {
          if (Math.abs(M + Y) < 0.1 && Math.abs(G + h) < 0.1 && Math.abs(i + t) < 0.1 && Math.abs(D + k + P - 3) < 0.1)
            return (this.set(1, 0, 0, 0), this);
          B = Math.PI;
          let o = (D + 1) / 2,
            e = (k + 1) / 2,
            a = (P + 1) / 2,
            L = (M + Y) / 4,
            f = (G + h) / 4,
            m = (i + t) / 4;
          return (
            o > e && o > a
              ? o < 0.01
                ? ((g = 0), (C = 0.707106781), (E = 0.707106781))
                : ((g = Math.sqrt(o)), (C = L / g), (E = f / g))
              : e > a
                ? e < 0.01
                  ? ((g = 0.707106781), (C = 0), (E = 0.707106781))
                  : ((C = Math.sqrt(e)), (g = L / C), (E = m / C))
                : a < 0.01
                  ? ((g = 0.707106781), (C = 0.707106781), (E = 0))
                  : ((E = Math.sqrt(a)), (g = f / E), (C = m / E)),
            this.set(g, C, E, B),
            this
          );
        }
        let J = Math.sqrt((t - i) * (t - i) + (G - h) * (G - h) + (Y - M) * (Y - M));
        return (
          Math.abs(J) < 0.001 && (J = 1),
          (this.x = (t - i) / J),
          (this.y = (G - h) / J),
          (this.z = (Y - M) / J),
          (this.w = Math.acos((D + k + P - 1) / 2)),
          this
        );
      }
      setFromMatrixPosition(A) {
        let B = A.elements;
        return ((this.x = B[12]), (this.y = B[13]), (this.z = B[14]), (this.w = B[15]), this);
      }
      min(A) {
        return (
          (this.x = Math.min(this.x, A.x)),
          (this.y = Math.min(this.y, A.y)),
          (this.z = Math.min(this.z, A.z)),
          (this.w = Math.min(this.w, A.w)),
          this
        );
      }
      max(A) {
        return (
          (this.x = Math.max(this.x, A.x)),
          (this.y = Math.max(this.y, A.y)),
          (this.z = Math.max(this.z, A.z)),
          (this.w = Math.max(this.w, A.w)),
          this
        );
      }
      clamp(A, B) {
        return (
          (this.x = TA(this.x, A.x, B.x)),
          (this.y = TA(this.y, A.y, B.y)),
          (this.z = TA(this.z, A.z, B.z)),
          (this.w = TA(this.w, A.w, B.w)),
          this
        );
      }
      clampScalar(A, B) {
        return (
          (this.x = TA(this.x, A, B)),
          (this.y = TA(this.y, A, B)),
          (this.z = TA(this.z, A, B)),
          (this.w = TA(this.w, A, B)),
          this
        );
      }
      clampLength(A, B) {
        let g = this.length();
        return this.divideScalar(g || 1).multiplyScalar(TA(g, A, B));
      }
      floor() {
        return (
          (this.x = Math.floor(this.x)),
          (this.y = Math.floor(this.y)),
          (this.z = Math.floor(this.z)),
          (this.w = Math.floor(this.w)),
          this
        );
      }
      ceil() {
        return (
          (this.x = Math.ceil(this.x)),
          (this.y = Math.ceil(this.y)),
          (this.z = Math.ceil(this.z)),
          (this.w = Math.ceil(this.w)),
          this
        );
      }
      round() {
        return (
          (this.x = Math.round(this.x)),
          (this.y = Math.round(this.y)),
          (this.z = Math.round(this.z)),
          (this.w = Math.round(this.w)),
          this
        );
      }
      roundToZero() {
        return (
          (this.x = Math.trunc(this.x)),
          (this.y = Math.trunc(this.y)),
          (this.z = Math.trunc(this.z)),
          (this.w = Math.trunc(this.w)),
          this
        );
      }
      negate() {
        return ((this.x = -this.x), (this.y = -this.y), (this.z = -this.z), (this.w = -this.w), this);
      }
      dot(A) {
        return this.x * A.x + this.y * A.y + this.z * A.z + this.w * A.w;
      }
      lengthSq() {
        return this.x * this.x + this.y * this.y + this.z * this.z + this.w * this.w;
      }
      length() {
        return Math.sqrt(this.x * this.x + this.y * this.y + this.z * this.z + this.w * this.w);
      }
      manhattanLength() {
        return Math.abs(this.x) + Math.abs(this.y) + Math.abs(this.z) + Math.abs(this.w);
      }
      normalize() {
        return this.divideScalar(this.length() || 1);
      }
      setLength(A) {
        return this.normalize().multiplyScalar(A);
      }
      lerp(A, B) {
        return (
          (this.x += (A.x - this.x) * B),
          (this.y += (A.y - this.y) * B),
          (this.z += (A.z - this.z) * B),
          (this.w += (A.w - this.w) * B),
          this
        );
      }
      lerpVectors(A, B, g) {
        return (
          (this.x = A.x + (B.x - A.x) * g),
          (this.y = A.y + (B.y - A.y) * g),
          (this.z = A.z + (B.z - A.z) * g),
          (this.w = A.w + (B.w - A.w) * g),
          this
        );
      }
      equals(A) {
        return A.x === this.x && A.y === this.y && A.z === this.z && A.w === this.w;
      }
      fromArray(A, B = 0) {
        return ((this.x = A[B]), (this.y = A[B + 1]), (this.z = A[B + 2]), (this.w = A[B + 3]), this);
      }
      toArray(A = [], B = 0) {
        return ((A[B] = this.x), (A[B + 1] = this.y), (A[B + 2] = this.z), (A[B + 3] = this.w), A);
      }
      fromBufferAttribute(A, B) {
        return ((this.x = A.getX(B)), (this.y = A.getY(B)), (this.z = A.getZ(B)), (this.w = A.getW(B)), this);
      }
      random() {
        return (
          (this.x = Math.random()),
          (this.y = Math.random()),
          (this.z = Math.random()),
          (this.w = Math.random()),
          this
        );
      }
      *[Symbol.iterator]() {
        (yield this.x, yield this.y, yield this.z, yield this.w);
      }
    },
    XE = class extends Jg {
      constructor(A = 1, B = 1, g = {}) {
        (super(),
          (g = Object.assign(
            {
              generateMipmaps: !1,
              internalFormat: null,
              minFilter: gg,
              depthBuffer: !0,
              stencilBuffer: !1,
              resolveDepthBuffer: !0,
              resolveStencilBuffer: !0,
              depthTexture: null,
              samples: 0,
              count: 1,
              depth: 1,
              multiview: !1,
            },
            g,
          )),
          (this.isRenderTarget = !0),
          (this.width = A),
          (this.height = B),
          (this.depth = g.depth),
          (this.scissor = new VA(0, 0, A, B)),
          (this.scissorTest = !1),
          (this.viewport = new VA(0, 0, A, B)));
        let C = { width: A, height: B, depth: g.depth },
          E = new EB(C);
        this.textures = [];
        let I = g.count;
        for (let w = 0; w < I; w++)
          ((this.textures[w] = E.clone()),
            (this.textures[w].isRenderTargetTexture = !0),
            (this.textures[w].renderTarget = this));
        (this._setTextureOptions(g),
          (this.depthBuffer = g.depthBuffer),
          (this.stencilBuffer = g.stencilBuffer),
          (this.resolveDepthBuffer = g.resolveDepthBuffer),
          (this.resolveStencilBuffer = g.resolveStencilBuffer),
          (this._depthTexture = null),
          (this.depthTexture = g.depthTexture),
          (this.samples = g.samples),
          (this.multiview = g.multiview));
      }
      _setTextureOptions(A = {}) {
        let B = { minFilter: gg, generateMipmaps: !1, flipY: !1, internalFormat: null };
        (A.mapping !== void 0 && (B.mapping = A.mapping),
          A.wrapS !== void 0 && (B.wrapS = A.wrapS),
          A.wrapT !== void 0 && (B.wrapT = A.wrapT),
          A.wrapR !== void 0 && (B.wrapR = A.wrapR),
          A.magFilter !== void 0 && (B.magFilter = A.magFilter),
          A.minFilter !== void 0 && (B.minFilter = A.minFilter),
          A.format !== void 0 && (B.format = A.format),
          A.type !== void 0 && (B.type = A.type),
          A.anisotropy !== void 0 && (B.anisotropy = A.anisotropy),
          A.colorSpace !== void 0 && (B.colorSpace = A.colorSpace),
          A.flipY !== void 0 && (B.flipY = A.flipY),
          A.generateMipmaps !== void 0 && (B.generateMipmaps = A.generateMipmaps),
          A.internalFormat !== void 0 && (B.internalFormat = A.internalFormat));
        for (let g = 0; g < this.textures.length; g++) this.textures[g].setValues(B);
      }
      get texture() {
        return this.textures[0];
      }
      set texture(A) {
        this.textures[0] = A;
      }
      set depthTexture(A) {
        (this._depthTexture !== null && (this._depthTexture.renderTarget = null),
          A !== null && (A.renderTarget = this),
          (this._depthTexture = A));
      }
      get depthTexture() {
        return this._depthTexture;
      }
      setSize(A, B, g = 1) {
        if (this.width !== A || this.height !== B || this.depth !== g) {
          ((this.width = A), (this.height = B), (this.depth = g));
          for (let C = 0, E = this.textures.length; C < E; C++)
            ((this.textures[C].image.width = A),
              (this.textures[C].image.height = B),
              (this.textures[C].image.depth = g),
              (this.textures[C].isArrayTexture = this.textures[C].image.depth > 1));
          this.dispose();
        }
        (this.viewport.set(0, 0, A, B), this.scissor.set(0, 0, A, B));
      }
      clone() {
        return new this.constructor().copy(this);
      }
      copy(A) {
        ((this.width = A.width),
          (this.height = A.height),
          (this.depth = A.depth),
          this.scissor.copy(A.scissor),
          (this.scissorTest = A.scissorTest),
          this.viewport.copy(A.viewport),
          (this.textures.length = 0));
        for (let B = 0, g = A.textures.length; B < g; B++) {
          ((this.textures[B] = A.textures[B].clone()),
            (this.textures[B].isRenderTargetTexture = !0),
            (this.textures[B].renderTarget = this));
          let C = Object.assign({}, A.textures[B].image);
          this.textures[B].source = new LC(C);
        }
        return (
          (this.depthBuffer = A.depthBuffer),
          (this.stencilBuffer = A.stencilBuffer),
          (this.resolveDepthBuffer = A.resolveDepthBuffer),
          (this.resolveStencilBuffer = A.resolveStencilBuffer),
          A.depthTexture !== null && (this.depthTexture = A.depthTexture.clone()),
          (this.samples = A.samples),
          this
        );
      }
      dispose() {
        this.dispatchEvent({ type: "dispose" });
      }
    },
    Cg = class extends XE {
      constructor(A = 1, B = 1, g = {}) {
        (super(A, B, g), (this.isWebGLRenderTarget = !0));
      }
    },
    FQ = class extends EB {
      constructor(A = null, B = 1, g = 1, C = 1) {
        (super(null),
          (this.isDataArrayTexture = !0),
          (this.image = { data: A, width: B, height: g, depth: C }),
          (this.magFilter = Bg),
          (this.minFilter = Bg),
          (this.wrapR = nC),
          (this.generateMipmaps = !1),
          (this.flipY = !1),
          (this.unpackAlignment = 1),
          (this.layerUpdates = new Set()));
      }
      addLayerUpdate(A) {
        this.layerUpdates.add(A);
      }
      clearLayerUpdates() {
        this.layerUpdates.clear();
      }
    };
  var _E = class extends EB {
    constructor(A = null, B = 1, g = 1, C = 1) {
      (super(null),
        (this.isData3DTexture = !0),
        (this.image = { data: A, width: B, height: g, depth: C }),
        (this.magFilter = Bg),
        (this.minFilter = Bg),
        (this.wrapR = nC),
        (this.generateMipmaps = !1),
        (this.flipY = !1),
        (this.unpackAlignment = 1));
    }
  };
  var UB = class {
      constructor(A = new c(1 / 0, 1 / 0, 1 / 0), B = new c(-1 / 0, -1 / 0, -1 / 0)) {
        ((this.isBox3 = !0), (this.min = A), (this.max = B));
      }
      set(A, B) {
        return (this.min.copy(A), this.max.copy(B), this);
      }
      setFromArray(A) {
        this.makeEmpty();
        for (let B = 0, g = A.length; B < g; B += 3) this.expandByPoint(pB.fromArray(A, B));
        return this;
      }
      setFromBufferAttribute(A) {
        this.makeEmpty();
        for (let B = 0, g = A.count; B < g; B++) this.expandByPoint(pB.fromBufferAttribute(A, B));
        return this;
      }
      setFromPoints(A) {
        this.makeEmpty();
        for (let B = 0, g = A.length; B < g; B++) this.expandByPoint(A[B]);
        return this;
      }
      setFromCenterAndSize(A, B) {
        let g = pB.copy(B).multiplyScalar(0.5);
        return (this.min.copy(A).sub(g), this.max.copy(A).add(g), this);
      }
      setFromObject(A, B = !1) {
        return (this.makeEmpty(), this.expandByObject(A, B));
      }
      clone() {
        return new this.constructor().copy(this);
      }
      copy(A) {
        return (this.min.copy(A.min), this.max.copy(A.max), this);
      }
      makeEmpty() {
        return ((this.min.x = this.min.y = this.min.z = 1 / 0), (this.max.x = this.max.y = this.max.z = -1 / 0), this);
      }
      isEmpty() {
        return this.max.x < this.min.x || this.max.y < this.min.y || this.max.z < this.min.z;
      }
      getCenter(A) {
        return this.isEmpty() ? A.set(0, 0, 0) : A.addVectors(this.min, this.max).multiplyScalar(0.5);
      }
      getSize(A) {
        return this.isEmpty() ? A.set(0, 0, 0) : A.subVectors(this.max, this.min);
      }
      expandByPoint(A) {
        return (this.min.min(A), this.max.max(A), this);
      }
      expandByVector(A) {
        return (this.min.sub(A), this.max.add(A), this);
      }
      expandByScalar(A) {
        return (this.min.addScalar(-A), this.max.addScalar(A), this);
      }
      expandByObject(A, B = !1) {
        A.updateWorldMatrix(!1, !1);
        let g = A.geometry;
        if (g !== void 0) {
          let E = g.getAttribute("position");
          if (B === !0 && E !== void 0 && A.isInstancedMesh !== !0)
            for (let I = 0, w = E.count; I < w; I++)
              (A.isMesh === !0 ? A.getVertexPosition(I, pB) : pB.fromBufferAttribute(E, I),
                pB.applyMatrix4(A.matrixWorld),
                this.expandByPoint(pB));
          else
            (A.boundingBox !== void 0
              ? (A.boundingBox === null && A.computeBoundingBox(), hE.copy(A.boundingBox))
              : (g.boundingBox === null && g.computeBoundingBox(), hE.copy(g.boundingBox)),
              hE.applyMatrix4(A.matrixWorld),
              this.union(hE));
        }
        let C = A.children;
        for (let E = 0, I = C.length; E < I; E++) this.expandByObject(C[E], B);
        return this;
      }
      containsPoint(A) {
        return (
          A.x >= this.min.x &&
          A.x <= this.max.x &&
          A.y >= this.min.y &&
          A.y <= this.max.y &&
          A.z >= this.min.z &&
          A.z <= this.max.z
        );
      }
      containsBox(A) {
        return (
          this.min.x <= A.min.x &&
          A.max.x <= this.max.x &&
          this.min.y <= A.min.y &&
          A.max.y <= this.max.y &&
          this.min.z <= A.min.z &&
          A.max.z <= this.max.z
        );
      }
      getParameter(A, B) {
        return B.set(
          (A.x - this.min.x) / (this.max.x - this.min.x),
          (A.y - this.min.y) / (this.max.y - this.min.y),
          (A.z - this.min.z) / (this.max.z - this.min.z),
        );
      }
      intersectsBox(A) {
        return (
          A.max.x >= this.min.x &&
          A.min.x <= this.max.x &&
          A.max.y >= this.min.y &&
          A.min.y <= this.max.y &&
          A.max.z >= this.min.z &&
          A.min.z <= this.max.z
        );
      }
      intersectsSphere(A) {
        return (this.clampPoint(A.center, pB), pB.distanceToSquared(A.center) <= A.radius * A.radius);
      }
      intersectsPlane(A) {
        let B, g;
        return (
          A.normal.x > 0
            ? ((B = A.normal.x * this.min.x), (g = A.normal.x * this.max.x))
            : ((B = A.normal.x * this.max.x), (g = A.normal.x * this.min.x)),
          A.normal.y > 0
            ? ((B += A.normal.y * this.min.y), (g += A.normal.y * this.max.y))
            : ((B += A.normal.y * this.max.y), (g += A.normal.y * this.min.y)),
          A.normal.z > 0
            ? ((B += A.normal.z * this.min.z), (g += A.normal.z * this.max.z))
            : ((B += A.normal.z * this.max.z), (g += A.normal.z * this.min.z)),
          B <= -A.constant && g >= -A.constant
        );
      }
      intersectsTriangle(A) {
        if (this.isEmpty()) return !1;
        (this.getCenter(kQ),
          JE.subVectors(this.max, kQ),
          GC.subVectors(A.a, kQ),
          YC.subVectors(A.b, kQ),
          kC.subVectors(A.c, kQ),
          ng.subVectors(YC, GC),
          Fg.subVectors(kC, YC),
          Ng.subVectors(GC, kC));
        let B = [
          0,
          -ng.z,
          ng.y,
          0,
          -Fg.z,
          Fg.y,
          0,
          -Ng.z,
          Ng.y,
          ng.z,
          0,
          -ng.x,
          Fg.z,
          0,
          -Fg.x,
          Ng.z,
          0,
          -Ng.x,
          -ng.y,
          ng.x,
          0,
          -Fg.y,
          Fg.x,
          0,
          -Ng.y,
          Ng.x,
          0,
        ];
        return (
          !!Gw(B, GC, YC, kC, JE) &&
          ((B = [1, 0, 0, 0, 1, 0, 0, 0, 1]),
          !!Gw(B, GC, YC, kC, JE) && (oE.crossVectors(ng, Fg), (B = [oE.x, oE.y, oE.z]), Gw(B, GC, YC, kC, JE)))
        );
      }
      clampPoint(A, B) {
        return B.copy(A).clamp(this.min, this.max);
      }
      distanceToPoint(A) {
        return this.clampPoint(A, pB).distanceTo(A);
      }
      getBoundingSphere(A) {
        return (
          this.isEmpty() ? A.makeEmpty() : (this.getCenter(A.center), (A.radius = 0.5 * this.getSize(pB).length())),
          A
        );
      }
      intersect(A) {
        return (this.min.max(A.min), this.max.min(A.max), this.isEmpty() && this.makeEmpty(), this);
      }
      union(A) {
        return (this.min.min(A.min), this.max.max(A.max), this);
      }
      applyMatrix4(A) {
        return (
          this.isEmpty() ||
            (Mg[0].set(this.min.x, this.min.y, this.min.z).applyMatrix4(A),
            Mg[1].set(this.min.x, this.min.y, this.max.z).applyMatrix4(A),
            Mg[2].set(this.min.x, this.max.y, this.min.z).applyMatrix4(A),
            Mg[3].set(this.min.x, this.max.y, this.max.z).applyMatrix4(A),
            Mg[4].set(this.max.x, this.min.y, this.min.z).applyMatrix4(A),
            Mg[5].set(this.max.x, this.min.y, this.max.z).applyMatrix4(A),
            Mg[6].set(this.max.x, this.max.y, this.min.z).applyMatrix4(A),
            Mg[7].set(this.max.x, this.max.y, this.max.z).applyMatrix4(A),
            this.setFromPoints(Mg)),
          this
        );
      }
      translate(A) {
        return (this.min.add(A), this.max.add(A), this);
      }
      equals(A) {
        return A.min.equals(this.min) && A.max.equals(this.max);
      }
      toJSON() {
        return { min: this.min.toArray(), max: this.max.toArray() };
      }
      fromJSON(A) {
        return (this.min.fromArray(A.min), this.max.fromArray(A.max), this);
      }
    },
    Mg = [new c(), new c(), new c(), new c(), new c(), new c(), new c(), new c()],
    pB = new c(),
    hE = new UB(),
    GC = new c(),
    YC = new c(),
    kC = new c(),
    ng = new c(),
    Fg = new c(),
    Ng = new c(),
    kQ = new c(),
    JE = new c(),
    oE = new c(),
    Zg = new c();
  function Gw(Q, A, B, g, C) {
    for (let E = 0, I = Q.length - 3; E <= I; E += 3) {
      Zg.fromArray(Q, E);
      let w = C.x * Math.abs(Zg.x) + C.y * Math.abs(Zg.y) + C.z * Math.abs(Zg.z),
        s = A.dot(Zg),
        D = B.dot(Zg),
        M = g.dot(Zg);
      if (Math.max(-Math.max(s, D, M), Math.min(s, D, M)) > w) return !1;
    }
    return !0;
  }
  var QY = new UB(),
    tQ = new c(),
    Yw = new c(),
    fB = class {
      constructor(A = new c(), B = -1) {
        ((this.isSphere = !0), (this.center = A), (this.radius = B));
      }
      set(A, B) {
        return (this.center.copy(A), (this.radius = B), this);
      }
      setFromPoints(A, B) {
        let g = this.center;
        B !== void 0 ? g.copy(B) : QY.setFromPoints(A).getCenter(g);
        let C = 0;
        for (let E = 0, I = A.length; E < I; E++) C = Math.max(C, g.distanceToSquared(A[E]));
        return ((this.radius = Math.sqrt(C)), this);
      }
      copy(A) {
        return (this.center.copy(A.center), (this.radius = A.radius), this);
      }
      isEmpty() {
        return this.radius < 0;
      }
      makeEmpty() {
        return (this.center.set(0, 0, 0), (this.radius = -1), this);
      }
      containsPoint(A) {
        return A.distanceToSquared(this.center) <= this.radius * this.radius;
      }
      distanceToPoint(A) {
        return A.distanceTo(this.center) - this.radius;
      }
      intersectsSphere(A) {
        let B = this.radius + A.radius;
        return A.center.distanceToSquared(this.center) <= B * B;
      }
      intersectsBox(A) {
        return A.intersectsSphere(this);
      }
      intersectsPlane(A) {
        return Math.abs(A.distanceToPoint(this.center)) <= this.radius;
      }
      clampPoint(A, B) {
        let g = this.center.distanceToSquared(A);
        return (
          B.copy(A),
          g > this.radius * this.radius &&
            (B.sub(this.center).normalize(), B.multiplyScalar(this.radius).add(this.center)),
          B
        );
      }
      getBoundingBox(A) {
        return this.isEmpty()
          ? (A.makeEmpty(), A)
          : (A.set(this.center, this.center), A.expandByScalar(this.radius), A);
      }
      applyMatrix4(A) {
        return (this.center.applyMatrix4(A), (this.radius = this.radius * A.getMaxScaleOnAxis()), this);
      }
      translate(A) {
        return (this.center.add(A), this);
      }
      expandByPoint(A) {
        if (this.isEmpty()) return (this.center.copy(A), (this.radius = 0), this);
        tQ.subVectors(A, this.center);
        let B = tQ.lengthSq();
        if (B > this.radius * this.radius) {
          let g = Math.sqrt(B),
            C = 0.5 * (g - this.radius);
          (this.center.addScaledVector(tQ, C / g), (this.radius += C));
        }
        return this;
      }
      union(A) {
        return A.isEmpty()
          ? this
          : this.isEmpty()
            ? (this.copy(A), this)
            : (this.center.equals(A.center) === !0
                ? (this.radius = Math.max(this.radius, A.radius))
                : (Yw.subVectors(A.center, this.center).setLength(A.radius),
                  this.expandByPoint(tQ.copy(A.center).add(Yw)),
                  this.expandByPoint(tQ.copy(A.center).sub(Yw))),
              this);
      }
      equals(A) {
        return A.center.equals(this.center) && A.radius === this.radius;
      }
      clone() {
        return new this.constructor().copy(this);
      }
      toJSON() {
        return { radius: this.radius, center: this.center.toArray() };
      }
      fromJSON(A) {
        return ((this.radius = A.radius), this.center.fromArray(A.center), this);
      }
    },
    Gg = new c(),
    kw = new c(),
    SE = new c(),
    ag = new c(),
    tw = new c(),
    eE = new c(),
    iw = new c(),
    pg = class {
      constructor(A = new c(), B = new c(0, 0, -1)) {
        ((this.origin = A), (this.direction = B));
      }
      set(A, B) {
        return (this.origin.copy(A), this.direction.copy(B), this);
      }
      copy(A) {
        return (this.origin.copy(A.origin), this.direction.copy(A.direction), this);
      }
      at(A, B) {
        return B.copy(this.origin).addScaledVector(this.direction, A);
      }
      lookAt(A) {
        return (this.direction.copy(A).sub(this.origin).normalize(), this);
      }
      recast(A) {
        return (this.origin.copy(this.at(A, Gg)), this);
      }
      closestPointToPoint(A, B) {
        B.subVectors(A, this.origin);
        let g = B.dot(this.direction);
        return g < 0 ? B.copy(this.origin) : B.copy(this.origin).addScaledVector(this.direction, g);
      }
      distanceToPoint(A) {
        return Math.sqrt(this.distanceSqToPoint(A));
      }
      distanceSqToPoint(A) {
        let B = Gg.subVectors(A, this.origin).dot(this.direction);
        return B < 0
          ? this.origin.distanceToSquared(A)
          : (Gg.copy(this.origin).addScaledVector(this.direction, B), Gg.distanceToSquared(A));
      }
      distanceSqToSegment(A, B, g, C) {
        (kw.copy(A).add(B).multiplyScalar(0.5), SE.copy(B).sub(A).normalize(), ag.copy(this.origin).sub(kw));
        let E = 0.5 * A.distanceTo(B),
          I = -this.direction.dot(SE),
          w = ag.dot(this.direction),
          s = -ag.dot(SE),
          D = ag.lengthSq(),
          M = Math.abs(1 - I * I),
          G,
          Y,
          k,
          i;
        if (M > 0)
          if (((G = I * s - w), (Y = I * w - s), (i = E * M), G >= 0))
            if (Y >= -i)
              if (Y <= i) {
                let h = 1 / M;
                ((G *= h), (Y *= h), (k = G * (G + I * Y + 2 * w) + Y * (I * G + Y + 2 * s) + D));
              } else ((Y = E), (G = Math.max(0, -(I * Y + w))), (k = -G * G + Y * (Y + 2 * s) + D));
            else ((Y = -E), (G = Math.max(0, -(I * Y + w))), (k = -G * G + Y * (Y + 2 * s) + D));
          else
            Y <= -i
              ? ((G = Math.max(0, -(-I * E + w))),
                (Y = G > 0 ? -E : Math.min(Math.max(-E, -s), E)),
                (k = -G * G + Y * (Y + 2 * s) + D))
              : Y <= i
                ? ((G = 0), (Y = Math.min(Math.max(-E, -s), E)), (k = Y * (Y + 2 * s) + D))
                : ((G = Math.max(0, -(I * E + w))),
                  (Y = G > 0 ? E : Math.min(Math.max(-E, -s), E)),
                  (k = -G * G + Y * (Y + 2 * s) + D));
        else ((Y = I > 0 ? -E : E), (G = Math.max(0, -(I * Y + w))), (k = -G * G + Y * (Y + 2 * s) + D));
        return (g && g.copy(this.origin).addScaledVector(this.direction, G), C && C.copy(kw).addScaledVector(SE, Y), k);
      }
      intersectSphere(A, B) {
        Gg.subVectors(A.center, this.origin);
        let g = Gg.dot(this.direction),
          C = Gg.dot(Gg) - g * g,
          E = A.radius * A.radius;
        if (C > E) return null;
        let I = Math.sqrt(E - C),
          w = g - I,
          s = g + I;
        return s < 0 ? null : w < 0 ? this.at(s, B) : this.at(w, B);
      }
      intersectsSphere(A) {
        return !(A.radius < 0) && this.distanceSqToPoint(A.center) <= A.radius * A.radius;
      }
      distanceToPlane(A) {
        let B = A.normal.dot(this.direction);
        if (B === 0) return A.distanceToPoint(this.origin) === 0 ? 0 : null;
        let g = -(this.origin.dot(A.normal) + A.constant) / B;
        return g >= 0 ? g : null;
      }
      intersectPlane(A, B) {
        let g = this.distanceToPlane(A);
        return g === null ? null : this.at(g, B);
      }
      intersectsPlane(A) {
        let B = A.distanceToPoint(this.origin);
        return B === 0 ? !0 : A.normal.dot(this.direction) * B < 0;
      }
      intersectBox(A, B) {
        let g,
          C,
          E,
          I,
          w,
          s,
          D = 1 / this.direction.x,
          M = 1 / this.direction.y,
          G = 1 / this.direction.z,
          Y = this.origin;
        return (
          D >= 0
            ? ((g = (A.min.x - Y.x) * D), (C = (A.max.x - Y.x) * D))
            : ((g = (A.max.x - Y.x) * D), (C = (A.min.x - Y.x) * D)),
          M >= 0
            ? ((E = (A.min.y - Y.y) * M), (I = (A.max.y - Y.y) * M))
            : ((E = (A.max.y - Y.y) * M), (I = (A.min.y - Y.y) * M)),
          g > I || E > C
            ? null
            : ((E > g || isNaN(g)) && (g = E),
              (I < C || isNaN(C)) && (C = I),
              G >= 0
                ? ((w = (A.min.z - Y.z) * G), (s = (A.max.z - Y.z) * G))
                : ((w = (A.max.z - Y.z) * G), (s = (A.min.z - Y.z) * G)),
              g > s || w > C
                ? null
                : ((w > g || g != g) && (g = w),
                  (s < C || C != C) && (C = s),
                  C < 0 ? null : this.at(g >= 0 ? g : C, B)))
        );
      }
      intersectsBox(A) {
        return this.intersectBox(A, Gg) !== null;
      }
      intersectTriangle(A, B, g, C, E) {
        (tw.subVectors(B, A), eE.subVectors(g, A), iw.crossVectors(tw, eE));
        let I,
          w = this.direction.dot(iw);
        if (w > 0) {
          if (C) return null;
          I = 1;
        } else {
          if (!(w < 0)) return null;
          ((I = -1), (w = -w));
        }
        ag.subVectors(this.origin, A);
        let s = I * this.direction.dot(eE.crossVectors(ag, eE));
        if (s < 0) return null;
        let D = I * this.direction.dot(tw.cross(ag));
        if (D < 0 || s + D > w) return null;
        let M = -I * ag.dot(iw);
        return M < 0 ? null : this.at(M / w, E);
      }
      applyMatrix4(A) {
        return (this.origin.applyMatrix4(A), this.direction.transformDirection(A), this);
      }
      equals(A) {
        return A.origin.equals(this.origin) && A.direction.equals(this.direction);
      }
      clone() {
        return new this.constructor().copy(this);
      }
    },
    nA = class {
      constructor(A, B, g, C, E, I, w, s, D, M, G, Y, k, i, h, t) {
        ((nA.prototype.isMatrix4 = !0),
          (this.elements = [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]),
          A !== void 0 && this.set(A, B, g, C, E, I, w, s, D, M, G, Y, k, i, h, t));
      }
      set(A, B, g, C, E, I, w, s, D, M, G, Y, k, i, h, t) {
        let P = this.elements;
        return (
          (P[0] = A),
          (P[4] = B),
          (P[8] = g),
          (P[12] = C),
          (P[1] = E),
          (P[5] = I),
          (P[9] = w),
          (P[13] = s),
          (P[2] = D),
          (P[6] = M),
          (P[10] = G),
          (P[14] = Y),
          (P[3] = k),
          (P[7] = i),
          (P[11] = h),
          (P[15] = t),
          this
        );
      }
      identity() {
        return (this.set(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1), this);
      }
      clone() {
        return new nA().fromArray(this.elements);
      }
      copy(A) {
        let B = this.elements,
          g = A.elements;
        return (
          (B[0] = g[0]),
          (B[1] = g[1]),
          (B[2] = g[2]),
          (B[3] = g[3]),
          (B[4] = g[4]),
          (B[5] = g[5]),
          (B[6] = g[6]),
          (B[7] = g[7]),
          (B[8] = g[8]),
          (B[9] = g[9]),
          (B[10] = g[10]),
          (B[11] = g[11]),
          (B[12] = g[12]),
          (B[13] = g[13]),
          (B[14] = g[14]),
          (B[15] = g[15]),
          this
        );
      }
      copyPosition(A) {
        let B = this.elements,
          g = A.elements;
        return ((B[12] = g[12]), (B[13] = g[13]), (B[14] = g[14]), this);
      }
      setFromMatrix3(A) {
        let B = A.elements;
        return (this.set(B[0], B[3], B[6], 0, B[1], B[4], B[7], 0, B[2], B[5], B[8], 0, 0, 0, 0, 1), this);
      }
      extractBasis(A, B, g) {
        return (A.setFromMatrixColumn(this, 0), B.setFromMatrixColumn(this, 1), g.setFromMatrixColumn(this, 2), this);
      }
      makeBasis(A, B, g) {
        return (this.set(A.x, B.x, g.x, 0, A.y, B.y, g.y, 0, A.z, B.z, g.z, 0, 0, 0, 0, 1), this);
      }
      extractRotation(A) {
        let B = this.elements,
          g = A.elements,
          C = 1 / tC.setFromMatrixColumn(A, 0).length(),
          E = 1 / tC.setFromMatrixColumn(A, 1).length(),
          I = 1 / tC.setFromMatrixColumn(A, 2).length();
        return (
          (B[0] = g[0] * C),
          (B[1] = g[1] * C),
          (B[2] = g[2] * C),
          (B[3] = 0),
          (B[4] = g[4] * E),
          (B[5] = g[5] * E),
          (B[6] = g[6] * E),
          (B[7] = 0),
          (B[8] = g[8] * I),
          (B[9] = g[9] * I),
          (B[10] = g[10] * I),
          (B[11] = 0),
          (B[12] = 0),
          (B[13] = 0),
          (B[14] = 0),
          (B[15] = 1),
          this
        );
      }
      makeRotationFromEuler(A) {
        let B = this.elements,
          g = A.x,
          C = A.y,
          E = A.z,
          I = Math.cos(g),
          w = Math.sin(g),
          s = Math.cos(C),
          D = Math.sin(C),
          M = Math.cos(E),
          G = Math.sin(E);
        if (A.order === "XYZ") {
          let Y = I * M,
            k = I * G,
            i = w * M,
            h = w * G;
          ((B[0] = s * M),
            (B[4] = -s * G),
            (B[8] = D),
            (B[1] = k + i * D),
            (B[5] = Y - h * D),
            (B[9] = -w * s),
            (B[2] = h - Y * D),
            (B[6] = i + k * D),
            (B[10] = I * s));
        } else if (A.order === "YXZ") {
          let Y = s * M,
            k = s * G,
            i = D * M,
            h = D * G;
          ((B[0] = Y + h * w),
            (B[4] = i * w - k),
            (B[8] = I * D),
            (B[1] = I * G),
            (B[5] = I * M),
            (B[9] = -w),
            (B[2] = k * w - i),
            (B[6] = h + Y * w),
            (B[10] = I * s));
        } else if (A.order === "ZXY") {
          let Y = s * M,
            k = s * G,
            i = D * M,
            h = D * G;
          ((B[0] = Y - h * w),
            (B[4] = -I * G),
            (B[8] = i + k * w),
            (B[1] = k + i * w),
            (B[5] = I * M),
            (B[9] = h - Y * w),
            (B[2] = -I * D),
            (B[6] = w),
            (B[10] = I * s));
        } else if (A.order === "ZYX") {
          let Y = I * M,
            k = I * G,
            i = w * M,
            h = w * G;
          ((B[0] = s * M),
            (B[4] = i * D - k),
            (B[8] = Y * D + h),
            (B[1] = s * G),
            (B[5] = h * D + Y),
            (B[9] = k * D - i),
            (B[2] = -D),
            (B[6] = w * s),
            (B[10] = I * s));
        } else if (A.order === "YZX") {
          let Y = I * s,
            k = I * D,
            i = w * s,
            h = w * D;
          ((B[0] = s * M),
            (B[4] = h - Y * G),
            (B[8] = i * G + k),
            (B[1] = G),
            (B[5] = I * M),
            (B[9] = -w * M),
            (B[2] = -D * M),
            (B[6] = k * G + i),
            (B[10] = Y - h * G));
        } else if (A.order === "XZY") {
          let Y = I * s,
            k = I * D,
            i = w * s,
            h = w * D;
          ((B[0] = s * M),
            (B[4] = -G),
            (B[8] = D * M),
            (B[1] = Y * G + h),
            (B[5] = I * M),
            (B[9] = k * G - i),
            (B[2] = i * G - k),
            (B[6] = w * M),
            (B[10] = h * G + Y));
        }
        return ((B[3] = 0), (B[7] = 0), (B[11] = 0), (B[12] = 0), (B[13] = 0), (B[14] = 0), (B[15] = 1), this);
      }
      makeRotationFromQuaternion(A) {
        return this.compose(EY, A, IY);
      }
      lookAt(A, B, g) {
        let C = this.elements;
        return (
          cB.subVectors(A, B),
          cB.lengthSq() === 0 && (cB.z = 1),
          cB.normalize(),
          cg.crossVectors(g, cB),
          cg.lengthSq() === 0 &&
            (Math.abs(g.z) === 1 ? (cB.x += 1e-4) : (cB.z += 1e-4), cB.normalize(), cg.crossVectors(g, cB)),
          cg.normalize(),
          vE.crossVectors(cB, cg),
          (C[0] = cg.x),
          (C[4] = vE.x),
          (C[8] = cB.x),
          (C[1] = cg.y),
          (C[5] = vE.y),
          (C[9] = cB.y),
          (C[2] = cg.z),
          (C[6] = vE.z),
          (C[10] = cB.z),
          this
        );
      }
      multiply(A) {
        return this.multiplyMatrices(this, A);
      }
      premultiply(A) {
        return this.multiplyMatrices(A, this);
      }
      multiplyMatrices(A, B) {
        let g = A.elements,
          C = B.elements,
          E = this.elements,
          I = g[0],
          w = g[4],
          s = g[8],
          D = g[12],
          M = g[1],
          G = g[5],
          Y = g[9],
          k = g[13],
          i = g[2],
          h = g[6],
          t = g[10],
          P = g[14],
          J = g[3],
          o = g[7],
          e = g[11],
          a = g[15],
          L = C[0],
          f = C[4],
          m = C[8],
          b = C[12],
          Z = C[1],
          x = C[5],
          T = C[9],
          q = C[13],
          u = C[2],
          O = C[6],
          d = C[10],
          gA = C[14],
          V = C[3],
          GA = C[7],
          JA = C[11],
          YA = C[15];
        return (
          (E[0] = I * L + w * Z + s * u + D * V),
          (E[4] = I * f + w * x + s * O + D * GA),
          (E[8] = I * m + w * T + s * d + D * JA),
          (E[12] = I * b + w * q + s * gA + D * YA),
          (E[1] = M * L + G * Z + Y * u + k * V),
          (E[5] = M * f + G * x + Y * O + k * GA),
          (E[9] = M * m + G * T + Y * d + k * JA),
          (E[13] = M * b + G * q + Y * gA + k * YA),
          (E[2] = i * L + h * Z + t * u + P * V),
          (E[6] = i * f + h * x + t * O + P * GA),
          (E[10] = i * m + h * T + t * d + P * JA),
          (E[14] = i * b + h * q + t * gA + P * YA),
          (E[3] = J * L + o * Z + e * u + a * V),
          (E[7] = J * f + o * x + e * O + a * GA),
          (E[11] = J * m + o * T + e * d + a * JA),
          (E[15] = J * b + o * q + e * gA + a * YA),
          this
        );
      }
      multiplyScalar(A) {
        let B = this.elements;
        return (
          (B[0] *= A),
          (B[4] *= A),
          (B[8] *= A),
          (B[12] *= A),
          (B[1] *= A),
          (B[5] *= A),
          (B[9] *= A),
          (B[13] *= A),
          (B[2] *= A),
          (B[6] *= A),
          (B[10] *= A),
          (B[14] *= A),
          (B[3] *= A),
          (B[7] *= A),
          (B[11] *= A),
          (B[15] *= A),
          this
        );
      }
      determinant() {
        let A = this.elements,
          B = A[0],
          g = A[4],
          C = A[8],
          E = A[12],
          I = A[1],
          w = A[5],
          s = A[9],
          D = A[13],
          M = A[2],
          G = A[6],
          Y = A[10],
          k = A[14];
        return (
          A[3] * (+E * s * G - C * D * G - E * w * Y + g * D * Y + C * w * k - g * s * k) +
          A[7] * (+B * s * k - B * D * Y + E * I * Y - C * I * k + C * D * M - E * s * M) +
          A[11] * (+B * D * G - B * w * k - E * I * G + g * I * k + E * w * M - g * D * M) +
          A[15] * (-C * w * M - B * s * G + B * w * Y + C * I * G - g * I * Y + g * s * M)
        );
      }
      transpose() {
        let A = this.elements,
          B;
        return (
          (B = A[1]),
          (A[1] = A[4]),
          (A[4] = B),
          (B = A[2]),
          (A[2] = A[8]),
          (A[8] = B),
          (B = A[6]),
          (A[6] = A[9]),
          (A[9] = B),
          (B = A[3]),
          (A[3] = A[12]),
          (A[12] = B),
          (B = A[7]),
          (A[7] = A[13]),
          (A[13] = B),
          (B = A[11]),
          (A[11] = A[14]),
          (A[14] = B),
          this
        );
      }
      setPosition(A, B, g) {
        let C = this.elements;
        return (
          A.isVector3 ? ((C[12] = A.x), (C[13] = A.y), (C[14] = A.z)) : ((C[12] = A), (C[13] = B), (C[14] = g)),
          this
        );
      }
      invert() {
        let A = this.elements,
          B = A[0],
          g = A[1],
          C = A[2],
          E = A[3],
          I = A[4],
          w = A[5],
          s = A[6],
          D = A[7],
          M = A[8],
          G = A[9],
          Y = A[10],
          k = A[11],
          i = A[12],
          h = A[13],
          t = A[14],
          P = A[15],
          J = G * t * D - h * Y * D + h * s * k - w * t * k - G * s * P + w * Y * P,
          o = i * Y * D - M * t * D - i * s * k + I * t * k + M * s * P - I * Y * P,
          e = M * h * D - i * G * D + i * w * k - I * h * k - M * w * P + I * G * P,
          a = i * G * s - M * h * s - i * w * Y + I * h * Y + M * w * t - I * G * t,
          L = B * J + g * o + C * e + E * a;
        if (L === 0) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
        let f = 1 / L;
        return (
          (A[0] = J * f),
          (A[1] = (h * Y * E - G * t * E - h * C * k + g * t * k + G * C * P - g * Y * P) * f),
          (A[2] = (w * t * E - h * s * E + h * C * D - g * t * D - w * C * P + g * s * P) * f),
          (A[3] = (G * s * E - w * Y * E - G * C * D + g * Y * D + w * C * k - g * s * k) * f),
          (A[4] = o * f),
          (A[5] = (M * t * E - i * Y * E + i * C * k - B * t * k - M * C * P + B * Y * P) * f),
          (A[6] = (i * s * E - I * t * E - i * C * D + B * t * D + I * C * P - B * s * P) * f),
          (A[7] = (I * Y * E - M * s * E + M * C * D - B * Y * D - I * C * k + B * s * k) * f),
          (A[8] = e * f),
          (A[9] = (i * G * E - M * h * E - i * g * k + B * h * k + M * g * P - B * G * P) * f),
          (A[10] = (I * h * E - i * w * E + i * g * D - B * h * D - I * g * P + B * w * P) * f),
          (A[11] = (M * w * E - I * G * E - M * g * D + B * G * D + I * g * k - B * w * k) * f),
          (A[12] = a * f),
          (A[13] = (M * h * C - i * G * C + i * g * Y - B * h * Y - M * g * t + B * G * t) * f),
          (A[14] = (i * w * C - I * h * C - i * g * s + B * h * s + I * g * t - B * w * t) * f),
          (A[15] = (I * G * C - M * w * C + M * g * s - B * G * s - I * g * Y + B * w * Y) * f),
          this
        );
      }
      scale(A) {
        let B = this.elements,
          g = A.x,
          C = A.y,
          E = A.z;
        return (
          (B[0] *= g),
          (B[4] *= C),
          (B[8] *= E),
          (B[1] *= g),
          (B[5] *= C),
          (B[9] *= E),
          (B[2] *= g),
          (B[6] *= C),
          (B[10] *= E),
          (B[3] *= g),
          (B[7] *= C),
          (B[11] *= E),
          this
        );
      }
      getMaxScaleOnAxis() {
        let A = this.elements,
          B = A[0] * A[0] + A[1] * A[1] + A[2] * A[2],
          g = A[4] * A[4] + A[5] * A[5] + A[6] * A[6],
          C = A[8] * A[8] + A[9] * A[9] + A[10] * A[10];
        return Math.sqrt(Math.max(B, g, C));
      }
      makeTranslation(A, B, g) {
        return (
          A.isVector3
            ? this.set(1, 0, 0, A.x, 0, 1, 0, A.y, 0, 0, 1, A.z, 0, 0, 0, 1)
            : this.set(1, 0, 0, A, 0, 1, 0, B, 0, 0, 1, g, 0, 0, 0, 1),
          this
        );
      }
      makeRotationX(A) {
        let B = Math.cos(A),
          g = Math.sin(A);
        return (this.set(1, 0, 0, 0, 0, B, -g, 0, 0, g, B, 0, 0, 0, 0, 1), this);
      }
      makeRotationY(A) {
        let B = Math.cos(A),
          g = Math.sin(A);
        return (this.set(B, 0, g, 0, 0, 1, 0, 0, -g, 0, B, 0, 0, 0, 0, 1), this);
      }
      makeRotationZ(A) {
        let B = Math.cos(A),
          g = Math.sin(A);
        return (this.set(B, -g, 0, 0, g, B, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1), this);
      }
      makeRotationAxis(A, B) {
        let g = Math.cos(B),
          C = Math.sin(B),
          E = 1 - g,
          I = A.x,
          w = A.y,
          s = A.z,
          D = E * I,
          M = E * w;
        return (
          this.set(
            D * I + g,
            D * w - C * s,
            D * s + C * w,
            0,
            D * w + C * s,
            M * w + g,
            M * s - C * I,
            0,
            D * s - C * w,
            M * s + C * I,
            E * s * s + g,
            0,
            0,
            0,
            0,
            1,
          ),
          this
        );
      }
      makeScale(A, B, g) {
        return (this.set(A, 0, 0, 0, 0, B, 0, 0, 0, 0, g, 0, 0, 0, 0, 1), this);
      }
      makeShear(A, B, g, C, E, I) {
        return (this.set(1, g, E, 0, A, 1, I, 0, B, C, 1, 0, 0, 0, 0, 1), this);
      }
      compose(A, B, g) {
        let C = this.elements,
          E = B._x,
          I = B._y,
          w = B._z,
          s = B._w,
          D = E + E,
          M = I + I,
          G = w + w,
          Y = E * D,
          k = E * M,
          i = E * G,
          h = I * M,
          t = I * G,
          P = w * G,
          J = s * D,
          o = s * M,
          e = s * G,
          a = g.x,
          L = g.y,
          f = g.z;
        return (
          (C[0] = (1 - (h + P)) * a),
          (C[1] = (k + e) * a),
          (C[2] = (i - o) * a),
          (C[3] = 0),
          (C[4] = (k - e) * L),
          (C[5] = (1 - (Y + P)) * L),
          (C[6] = (t + J) * L),
          (C[7] = 0),
          (C[8] = (i + o) * f),
          (C[9] = (t - J) * f),
          (C[10] = (1 - (Y + h)) * f),
          (C[11] = 0),
          (C[12] = A.x),
          (C[13] = A.y),
          (C[14] = A.z),
          (C[15] = 1),
          this
        );
      }
      decompose(A, B, g) {
        let C = this.elements,
          E = tC.set(C[0], C[1], C[2]).length(),
          I = tC.set(C[4], C[5], C[6]).length(),
          w = tC.set(C[8], C[9], C[10]).length();
        (this.determinant() < 0 && (E = -E), (A.x = C[12]), (A.y = C[13]), (A.z = C[14]), WB.copy(this));
        let s = 1 / E,
          D = 1 / I,
          M = 1 / w;
        return (
          (WB.elements[0] *= s),
          (WB.elements[1] *= s),
          (WB.elements[2] *= s),
          (WB.elements[4] *= D),
          (WB.elements[5] *= D),
          (WB.elements[6] *= D),
          (WB.elements[8] *= M),
          (WB.elements[9] *= M),
          (WB.elements[10] *= M),
          B.setFromRotationMatrix(WB),
          (g.x = E),
          (g.y = I),
          (g.z = w),
          this
        );
      }
      makePerspective(A, B, g, C, E, I, w = 2e3, s = !1) {
        let D = this.elements,
          M = (2 * E) / (B - A),
          G = (2 * E) / (g - C),
          Y = (B + A) / (B - A),
          k = (g + C) / (g - C),
          i,
          h;
        if (s) ((i = E / (I - E)), (h = (I * E) / (I - E)));
        else if (w === hg) ((i = -(I + E) / (I - E)), (h = (-2 * I * E) / (I - E)));
        else {
          if (w !== nQ) throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: " + w);
          ((i = -I / (I - E)), (h = (-I * E) / (I - E)));
        }
        return (
          (D[0] = M),
          (D[4] = 0),
          (D[8] = Y),
          (D[12] = 0),
          (D[1] = 0),
          (D[5] = G),
          (D[9] = k),
          (D[13] = 0),
          (D[2] = 0),
          (D[6] = 0),
          (D[10] = i),
          (D[14] = h),
          (D[3] = 0),
          (D[7] = 0),
          (D[11] = -1),
          (D[15] = 0),
          this
        );
      }
      makeOrthographic(A, B, g, C, E, I, w = 2e3, s = !1) {
        let D = this.elements,
          M = 2 / (B - A),
          G = 2 / (g - C),
          Y = -(B + A) / (B - A),
          k = -(g + C) / (g - C),
          i,
          h;
        if (s) ((i = 1 / (I - E)), (h = I / (I - E)));
        else if (w === hg) ((i = -2 / (I - E)), (h = -(I + E) / (I - E)));
        else {
          if (w !== nQ) throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: " + w);
          ((i = -1 / (I - E)), (h = -E / (I - E)));
        }
        return (
          (D[0] = M),
          (D[4] = 0),
          (D[8] = 0),
          (D[12] = Y),
          (D[1] = 0),
          (D[5] = G),
          (D[9] = 0),
          (D[13] = k),
          (D[2] = 0),
          (D[6] = 0),
          (D[10] = i),
          (D[14] = h),
          (D[3] = 0),
          (D[7] = 0),
          (D[11] = 0),
          (D[15] = 1),
          this
        );
      }
      equals(A) {
        let B = this.elements,
          g = A.elements;
        for (let C = 0; C < 16; C++) if (B[C] !== g[C]) return !1;
        return !0;
      }
      fromArray(A, B = 0) {
        for (let g = 0; g < 16; g++) this.elements[g] = A[g + B];
        return this;
      }
      toArray(A = [], B = 0) {
        let g = this.elements;
        return (
          (A[B] = g[0]),
          (A[B + 1] = g[1]),
          (A[B + 2] = g[2]),
          (A[B + 3] = g[3]),
          (A[B + 4] = g[4]),
          (A[B + 5] = g[5]),
          (A[B + 6] = g[6]),
          (A[B + 7] = g[7]),
          (A[B + 8] = g[8]),
          (A[B + 9] = g[9]),
          (A[B + 10] = g[10]),
          (A[B + 11] = g[11]),
          (A[B + 12] = g[12]),
          (A[B + 13] = g[13]),
          (A[B + 14] = g[14]),
          (A[B + 15] = g[15]),
          A
        );
      }
    },
    tC = new c(),
    WB = new nA(),
    EY = new c(0, 0, 0),
    IY = new c(1, 1, 1),
    cg = new c(),
    vE = new c(),
    cB = new c(),
    bs = new nA(),
    js = new VB(),
    mB = class {
      constructor(A = 0, B = 0, g = 0, C = mB.DEFAULT_ORDER) {
        ((this.isEuler = !0), (this._x = A), (this._y = B), (this._z = g), (this._order = C));
      }
      get x() {
        return this._x;
      }
      set x(A) {
        ((this._x = A), this._onChangeCallback());
      }
      get y() {
        return this._y;
      }
      set y(A) {
        ((this._y = A), this._onChangeCallback());
      }
      get z() {
        return this._z;
      }
      set z(A) {
        ((this._z = A), this._onChangeCallback());
      }
      get order() {
        return this._order;
      }
      set order(A) {
        ((this._order = A), this._onChangeCallback());
      }
      set(A, B, g, C = this._order) {
        return ((this._x = A), (this._y = B), (this._z = g), (this._order = C), this._onChangeCallback(), this);
      }
      clone() {
        return new this.constructor(this._x, this._y, this._z, this._order);
      }
      copy(A) {
        return (
          (this._x = A._x),
          (this._y = A._y),
          (this._z = A._z),
          (this._order = A._order),
          this._onChangeCallback(),
          this
        );
      }
      setFromRotationMatrix(A, B = this._order, g = !0) {
        let C = A.elements,
          E = C[0],
          I = C[4],
          w = C[8],
          s = C[1],
          D = C[5],
          M = C[9],
          G = C[2],
          Y = C[6],
          k = C[10];
        switch (B) {
          case "XYZ":
            ((this._y = Math.asin(TA(w, -1, 1))),
              Math.abs(w) < 0.9999999
                ? ((this._x = Math.atan2(-M, k)), (this._z = Math.atan2(-I, E)))
                : ((this._x = Math.atan2(Y, D)), (this._z = 0)));
            break;
          case "YXZ":
            ((this._x = Math.asin(-TA(M, -1, 1))),
              Math.abs(M) < 0.9999999
                ? ((this._y = Math.atan2(w, k)), (this._z = Math.atan2(s, D)))
                : ((this._y = Math.atan2(-G, E)), (this._z = 0)));
            break;
          case "ZXY":
            ((this._x = Math.asin(TA(Y, -1, 1))),
              Math.abs(Y) < 0.9999999
                ? ((this._y = Math.atan2(-G, k)), (this._z = Math.atan2(-I, D)))
                : ((this._y = 0), (this._z = Math.atan2(s, E))));
            break;
          case "ZYX":
            ((this._y = Math.asin(-TA(G, -1, 1))),
              Math.abs(G) < 0.9999999
                ? ((this._x = Math.atan2(Y, k)), (this._z = Math.atan2(s, E)))
                : ((this._x = 0), (this._z = Math.atan2(-I, D))));
            break;
          case "YZX":
            ((this._z = Math.asin(TA(s, -1, 1))),
              Math.abs(s) < 0.9999999
                ? ((this._x = Math.atan2(-M, D)), (this._y = Math.atan2(-G, E)))
                : ((this._x = 0), (this._y = Math.atan2(w, k))));
            break;
          case "XZY":
            ((this._z = Math.asin(-TA(I, -1, 1))),
              Math.abs(I) < 0.9999999
                ? ((this._x = Math.atan2(Y, D)), (this._y = Math.atan2(w, E)))
                : ((this._x = Math.atan2(-M, k)), (this._y = 0)));
            break;
          default:
            console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: " + B);
        }
        return ((this._order = B), g === !0 && this._onChangeCallback(), this);
      }
      setFromQuaternion(A, B, g) {
        return (bs.makeRotationFromQuaternion(A), this.setFromRotationMatrix(bs, B, g));
      }
      setFromVector3(A, B = this._order) {
        return this.set(A.x, A.y, A.z, B);
      }
      reorder(A) {
        return (js.setFromEuler(this), this.setFromQuaternion(js, A));
      }
      equals(A) {
        return A._x === this._x && A._y === this._y && A._z === this._z && A._order === this._order;
      }
      fromArray(A) {
        return (
          (this._x = A[0]),
          (this._y = A[1]),
          (this._z = A[2]),
          A[3] !== void 0 && (this._order = A[3]),
          this._onChangeCallback(),
          this
        );
      }
      toArray(A = [], B = 0) {
        return ((A[B] = this._x), (A[B + 1] = this._y), (A[B + 2] = this._z), (A[B + 3] = this._order), A);
      }
      _onChange(A) {
        return ((this._onChangeCallback = A), this);
      }
      _onChangeCallback() {}
      *[Symbol.iterator]() {
        (yield this._x, yield this._y, yield this._z, yield this._order);
      }
    };
  mB.DEFAULT_ORDER = "XYZ";
  var aQ = class {
      constructor() {
        this.mask = 1;
      }
      set(A) {
        this.mask = (1 << A) >>> 0;
      }
      enable(A) {
        this.mask |= 1 << A;
      }
      enableAll() {
        this.mask = -1;
      }
      toggle(A) {
        this.mask ^= 1 << A;
      }
      disable(A) {
        this.mask &= ~(1 << A);
      }
      disableAll() {
        this.mask = 0;
      }
      test(A) {
        return (this.mask & A.mask) !== 0;
      }
      isEnabled(A) {
        return !!(this.mask & (1 << A));
      }
    },
    wY = 0,
    ls = new c(),
    iC = new VB(),
    Yg = new nA(),
    rE = new c(),
    iQ = new c(),
    DY = new c(),
    sY = new VB(),
    Ts = new c(1, 0, 0),
    ms = new c(0, 1, 0),
    ys = new c(0, 0, 1),
    Ks = { type: "added" },
    MY = { type: "removed" },
    PC = { type: "childadded", child: null },
    Pw = { type: "childremoved", child: null },
    IB = class extends Jg {
      constructor() {
        (super(),
          (this.isObject3D = !0),
          Object.defineProperty(this, "id", { value: wY++ }),
          (this.uuid = CC()),
          (this.name = ""),
          (this.type = "Object3D"),
          (this.parent = null),
          (this.children = []),
          (this.up = IB.DEFAULT_UP.clone()));
        let A = new c(),
          B = new mB(),
          g = new VB(),
          C = new c(1, 1, 1);
        (B._onChange(function () {
          g.setFromEuler(B, !1);
        }),
          g._onChange(function () {
            B.setFromQuaternion(g, void 0, !1);
          }),
          Object.defineProperties(this, {
            position: { configurable: !0, enumerable: !0, value: A },
            rotation: { configurable: !0, enumerable: !0, value: B },
            quaternion: { configurable: !0, enumerable: !0, value: g },
            scale: { configurable: !0, enumerable: !0, value: C },
            modelViewMatrix: { value: new nA() },
            normalMatrix: { value: new RA() },
          }),
          (this.matrix = new nA()),
          (this.matrixWorld = new nA()),
          (this.matrixAutoUpdate = IB.DEFAULT_MATRIX_AUTO_UPDATE),
          (this.matrixWorldAutoUpdate = IB.DEFAULT_MATRIX_WORLD_AUTO_UPDATE),
          (this.matrixWorldNeedsUpdate = !1),
          (this.layers = new aQ()),
          (this.visible = !0),
          (this.castShadow = !1),
          (this.receiveShadow = !1),
          (this.frustumCulled = !0),
          (this.renderOrder = 0),
          (this.animations = []),
          (this.customDepthMaterial = void 0),
          (this.customDistanceMaterial = void 0),
          (this.userData = {}));
      }
      onBeforeShadow() {}
      onAfterShadow() {}
      onBeforeRender() {}
      onAfterRender() {}
      applyMatrix4(A) {
        (this.matrixAutoUpdate && this.updateMatrix(),
          this.matrix.premultiply(A),
          this.matrix.decompose(this.position, this.quaternion, this.scale));
      }
      applyQuaternion(A) {
        return (this.quaternion.premultiply(A), this);
      }
      setRotationFromAxisAngle(A, B) {
        this.quaternion.setFromAxisAngle(A, B);
      }
      setRotationFromEuler(A) {
        this.quaternion.setFromEuler(A, !0);
      }
      setRotationFromMatrix(A) {
        this.quaternion.setFromRotationMatrix(A);
      }
      setRotationFromQuaternion(A) {
        this.quaternion.copy(A);
      }
      rotateOnAxis(A, B) {
        return (iC.setFromAxisAngle(A, B), this.quaternion.multiply(iC), this);
      }
      rotateOnWorldAxis(A, B) {
        return (iC.setFromAxisAngle(A, B), this.quaternion.premultiply(iC), this);
      }
      rotateX(A) {
        return this.rotateOnAxis(Ts, A);
      }
      rotateY(A) {
        return this.rotateOnAxis(ms, A);
      }
      rotateZ(A) {
        return this.rotateOnAxis(ys, A);
      }
      translateOnAxis(A, B) {
        return (ls.copy(A).applyQuaternion(this.quaternion), this.position.add(ls.multiplyScalar(B)), this);
      }
      translateX(A) {
        return this.translateOnAxis(Ts, A);
      }
      translateY(A) {
        return this.translateOnAxis(ms, A);
      }
      translateZ(A) {
        return this.translateOnAxis(ys, A);
      }
      localToWorld(A) {
        return (this.updateWorldMatrix(!0, !1), A.applyMatrix4(this.matrixWorld));
      }
      worldToLocal(A) {
        return (this.updateWorldMatrix(!0, !1), A.applyMatrix4(Yg.copy(this.matrixWorld).invert()));
      }
      lookAt(A, B, g) {
        A.isVector3 ? rE.copy(A) : rE.set(A, B, g);
        let C = this.parent;
        (this.updateWorldMatrix(!0, !1),
          iQ.setFromMatrixPosition(this.matrixWorld),
          this.isCamera || this.isLight ? Yg.lookAt(iQ, rE, this.up) : Yg.lookAt(rE, iQ, this.up),
          this.quaternion.setFromRotationMatrix(Yg),
          C &&
            (Yg.extractRotation(C.matrixWorld),
            iC.setFromRotationMatrix(Yg),
            this.quaternion.premultiply(iC.invert())));
      }
      add(A) {
        if (arguments.length > 1) {
          for (let B = 0; B < arguments.length; B++) this.add(arguments[B]);
          return this;
        }
        return A === this
          ? (console.error("THREE.Object3D.add: object can't be added as a child of itself.", A), this)
          : (A && A.isObject3D
              ? (A.removeFromParent(),
                (A.parent = this),
                this.children.push(A),
                A.dispatchEvent(Ks),
                (PC.child = A),
                this.dispatchEvent(PC),
                (PC.child = null))
              : console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.", A),
            this);
      }
      remove(A) {
        if (arguments.length > 1) {
          for (let g = 0; g < arguments.length; g++) this.remove(arguments[g]);
          return this;
        }
        let B = this.children.indexOf(A);
        return (
          B !== -1 &&
            ((A.parent = null),
            this.children.splice(B, 1),
            A.dispatchEvent(MY),
            (Pw.child = A),
            this.dispatchEvent(Pw),
            (Pw.child = null)),
          this
        );
      }
      removeFromParent() {
        let A = this.parent;
        return (A !== null && A.remove(this), this);
      }
      clear() {
        return this.remove(...this.children);
      }
      attach(A) {
        return (
          this.updateWorldMatrix(!0, !1),
          Yg.copy(this.matrixWorld).invert(),
          A.parent !== null && (A.parent.updateWorldMatrix(!0, !1), Yg.multiply(A.parent.matrixWorld)),
          A.applyMatrix4(Yg),
          A.removeFromParent(),
          (A.parent = this),
          this.children.push(A),
          A.updateWorldMatrix(!1, !0),
          A.dispatchEvent(Ks),
          (PC.child = A),
          this.dispatchEvent(PC),
          (PC.child = null),
          this
        );
      }
      getObjectById(A) {
        return this.getObjectByProperty("id", A);
      }
      getObjectByName(A) {
        return this.getObjectByProperty("name", A);
      }
      getObjectByProperty(A, B) {
        if (this[A] === B) return this;
        for (let g = 0, C = this.children.length; g < C; g++) {
          let E = this.children[g].getObjectByProperty(A, B);
          if (E !== void 0) return E;
        }
      }
      getObjectsByProperty(A, B, g = []) {
        this[A] === B && g.push(this);
        let C = this.children;
        for (let E = 0, I = C.length; E < I; E++) C[E].getObjectsByProperty(A, B, g);
        return g;
      }
      getWorldPosition(A) {
        return (this.updateWorldMatrix(!0, !1), A.setFromMatrixPosition(this.matrixWorld));
      }
      getWorldQuaternion(A) {
        return (this.updateWorldMatrix(!0, !1), this.matrixWorld.decompose(iQ, A, DY), A);
      }
      getWorldScale(A) {
        return (this.updateWorldMatrix(!0, !1), this.matrixWorld.decompose(iQ, sY, A), A);
      }
      getWorldDirection(A) {
        this.updateWorldMatrix(!0, !1);
        let B = this.matrixWorld.elements;
        return A.set(B[8], B[9], B[10]).normalize();
      }
      raycast() {}
      traverse(A) {
        A(this);
        let B = this.children;
        for (let g = 0, C = B.length; g < C; g++) B[g].traverse(A);
      }
      traverseVisible(A) {
        if (this.visible === !1) return;
        A(this);
        let B = this.children;
        for (let g = 0, C = B.length; g < C; g++) B[g].traverseVisible(A);
      }
      traverseAncestors(A) {
        let B = this.parent;
        B !== null && (A(B), B.traverseAncestors(A));
      }
      updateMatrix() {
        (this.matrix.compose(this.position, this.quaternion, this.scale), (this.matrixWorldNeedsUpdate = !0));
      }
      updateMatrixWorld(A) {
        (this.matrixAutoUpdate && this.updateMatrix(),
          (this.matrixWorldNeedsUpdate || A) &&
            (this.matrixWorldAutoUpdate === !0 &&
              (this.parent === null
                ? this.matrixWorld.copy(this.matrix)
                : this.matrixWorld.multiplyMatrices(this.parent.matrixWorld, this.matrix)),
            (this.matrixWorldNeedsUpdate = !1),
            (A = !0)));
        let B = this.children;
        for (let g = 0, C = B.length; g < C; g++) B[g].updateMatrixWorld(A);
      }
      updateWorldMatrix(A, B) {
        let g = this.parent;
        if (
          (A === !0 && g !== null && g.updateWorldMatrix(!0, !1),
          this.matrixAutoUpdate && this.updateMatrix(),
          this.matrixWorldAutoUpdate === !0 &&
            (this.parent === null
              ? this.matrixWorld.copy(this.matrix)
              : this.matrixWorld.multiplyMatrices(this.parent.matrixWorld, this.matrix)),
          B === !0)
        ) {
          let C = this.children;
          for (let E = 0, I = C.length; E < I; E++) C[E].updateWorldMatrix(!1, !0);
        }
      }
      toJSON(A) {
        let B = A === void 0 || typeof A == "string",
          g = {};
        B &&
          ((A = {
            geometries: {},
            materials: {},
            textures: {},
            images: {},
            shapes: {},
            skeletons: {},
            animations: {},
            nodes: {},
          }),
          (g.metadata = { version: 4.7, type: "Object", generator: "Object3D.toJSON" }));
        let C = {};
        function E(w, s) {
          return (w[s.uuid] === void 0 && (w[s.uuid] = s.toJSON(A)), s.uuid);
        }
        if (
          ((C.uuid = this.uuid),
          (C.type = this.type),
          this.name !== "" && (C.name = this.name),
          this.castShadow === !0 && (C.castShadow = !0),
          this.receiveShadow === !0 && (C.receiveShadow = !0),
          this.visible === !1 && (C.visible = !1),
          this.frustumCulled === !1 && (C.frustumCulled = !1),
          this.renderOrder !== 0 && (C.renderOrder = this.renderOrder),
          Object.keys(this.userData).length > 0 && (C.userData = this.userData),
          (C.layers = this.layers.mask),
          (C.matrix = this.matrix.toArray()),
          (C.up = this.up.toArray()),
          this.matrixAutoUpdate === !1 && (C.matrixAutoUpdate = !1),
          this.isInstancedMesh &&
            ((C.type = "InstancedMesh"),
            (C.count = this.count),
            (C.instanceMatrix = this.instanceMatrix.toJSON()),
            this.instanceColor !== null && (C.instanceColor = this.instanceColor.toJSON())),
          this.isBatchedMesh &&
            ((C.type = "BatchedMesh"),
            (C.perObjectFrustumCulled = this.perObjectFrustumCulled),
            (C.sortObjects = this.sortObjects),
            (C.drawRanges = this._drawRanges),
            (C.reservedRanges = this._reservedRanges),
            (C.geometryInfo = this._geometryInfo.map((w) => ({
              ...w,
              boundingBox: w.boundingBox ? w.boundingBox.toJSON() : void 0,
              boundingSphere: w.boundingSphere ? w.boundingSphere.toJSON() : void 0,
            }))),
            (C.instanceInfo = this._instanceInfo.map((w) => ({ ...w }))),
            (C.availableInstanceIds = this._availableInstanceIds.slice()),
            (C.availableGeometryIds = this._availableGeometryIds.slice()),
            (C.nextIndexStart = this._nextIndexStart),
            (C.nextVertexStart = this._nextVertexStart),
            (C.geometryCount = this._geometryCount),
            (C.maxInstanceCount = this._maxInstanceCount),
            (C.maxVertexCount = this._maxVertexCount),
            (C.maxIndexCount = this._maxIndexCount),
            (C.geometryInitialized = this._geometryInitialized),
            (C.matricesTexture = this._matricesTexture.toJSON(A)),
            (C.indirectTexture = this._indirectTexture.toJSON(A)),
            this._colorsTexture !== null && (C.colorsTexture = this._colorsTexture.toJSON(A)),
            this.boundingSphere !== null && (C.boundingSphere = this.boundingSphere.toJSON()),
            this.boundingBox !== null && (C.boundingBox = this.boundingBox.toJSON())),
          this.isScene)
        )
          (this.background &&
            (this.background.isColor
              ? (C.background = this.background.toJSON())
              : this.background.isTexture && (C.background = this.background.toJSON(A).uuid)),
            this.environment &&
              this.environment.isTexture &&
              this.environment.isRenderTargetTexture !== !0 &&
              (C.environment = this.environment.toJSON(A).uuid));
        else if (this.isMesh || this.isLine || this.isPoints) {
          C.geometry = E(A.geometries, this.geometry);
          let w = this.geometry.parameters;
          if (w !== void 0 && w.shapes !== void 0) {
            let s = w.shapes;
            if (Array.isArray(s))
              for (let D = 0, M = s.length; D < M; D++) {
                let G = s[D];
                E(A.shapes, G);
              }
            else E(A.shapes, s);
          }
        }
        if (
          (this.isSkinnedMesh &&
            ((C.bindMode = this.bindMode),
            (C.bindMatrix = this.bindMatrix.toArray()),
            this.skeleton !== void 0 && (E(A.skeletons, this.skeleton), (C.skeleton = this.skeleton.uuid))),
          this.material !== void 0)
        )
          if (Array.isArray(this.material)) {
            let w = [];
            for (let s = 0, D = this.material.length; s < D; s++) w.push(E(A.materials, this.material[s]));
            C.material = w;
          } else C.material = E(A.materials, this.material);
        if (this.children.length > 0) {
          C.children = [];
          for (let w = 0; w < this.children.length; w++) C.children.push(this.children[w].toJSON(A).object);
        }
        if (this.animations.length > 0) {
          C.animations = [];
          for (let w = 0; w < this.animations.length; w++) {
            let s = this.animations[w];
            C.animations.push(E(A.animations, s));
          }
        }
        if (B) {
          let w = I(A.geometries),
            s = I(A.materials),
            D = I(A.textures),
            M = I(A.images),
            G = I(A.shapes),
            Y = I(A.skeletons),
            k = I(A.animations),
            i = I(A.nodes);
          (w.length > 0 && (g.geometries = w),
            s.length > 0 && (g.materials = s),
            D.length > 0 && (g.textures = D),
            M.length > 0 && (g.images = M),
            G.length > 0 && (g.shapes = G),
            Y.length > 0 && (g.skeletons = Y),
            k.length > 0 && (g.animations = k),
            i.length > 0 && (g.nodes = i));
        }
        return ((g.object = C), g);
        function I(w) {
          let s = [];
          for (let D in w) {
            let M = w[D];
            (delete M.metadata, s.push(M));
          }
          return s;
        }
      }
      clone(A) {
        return new this.constructor().copy(this, A);
      }
      copy(A, B = !0) {
        if (
          ((this.name = A.name),
          this.up.copy(A.up),
          this.position.copy(A.position),
          (this.rotation.order = A.rotation.order),
          this.quaternion.copy(A.quaternion),
          this.scale.copy(A.scale),
          this.matrix.copy(A.matrix),
          this.matrixWorld.copy(A.matrixWorld),
          (this.matrixAutoUpdate = A.matrixAutoUpdate),
          (this.matrixWorldAutoUpdate = A.matrixWorldAutoUpdate),
          (this.matrixWorldNeedsUpdate = A.matrixWorldNeedsUpdate),
          (this.layers.mask = A.layers.mask),
          (this.visible = A.visible),
          (this.castShadow = A.castShadow),
          (this.receiveShadow = A.receiveShadow),
          (this.frustumCulled = A.frustumCulled),
          (this.renderOrder = A.renderOrder),
          (this.animations = A.animations.slice()),
          (this.userData = JSON.parse(JSON.stringify(A.userData))),
          B === !0)
        )
          for (let g = 0; g < A.children.length; g++) {
            let C = A.children[g];
            this.add(C.clone());
          }
        return this;
      }
    };
  ((IB.DEFAULT_UP = new c(0, 1, 0)), (IB.DEFAULT_MATRIX_AUTO_UPDATE = !0), (IB.DEFAULT_MATRIX_WORLD_AUTO_UPDATE = !0));
  var OB = new c(),
    kg = new c(),
    hw = new c(),
    tg = new c(),
    hC = new c(),
    JC = new c(),
    Ns = new c(),
    Jw = new c(),
    ow = new c(),
    Sw = new c(),
    ew = new VA(),
    vw = new VA(),
    rw = new VA(),
    rB = class {
      constructor(A = new c(), B = new c(), g = new c()) {
        ((this.a = A), (this.b = B), (this.c = g));
      }
      static getNormal(A, B, g, C) {
        (C.subVectors(g, B), OB.subVectors(A, B), C.cross(OB));
        let E = C.lengthSq();
        return E > 0 ? C.multiplyScalar(1 / Math.sqrt(E)) : C.set(0, 0, 0);
      }
      static getBarycoord(A, B, g, C, E) {
        (OB.subVectors(C, B), kg.subVectors(g, B), hw.subVectors(A, B));
        let I = OB.dot(OB),
          w = OB.dot(kg),
          s = OB.dot(hw),
          D = kg.dot(kg),
          M = kg.dot(hw),
          G = I * D - w * w;
        if (G === 0) return (E.set(0, 0, 0), null);
        let Y = 1 / G,
          k = (D * s - w * M) * Y,
          i = (I * M - w * s) * Y;
        return E.set(1 - k - i, i, k);
      }
      static containsPoint(A, B, g, C) {
        return this.getBarycoord(A, B, g, C, tg) !== null && tg.x >= 0 && tg.y >= 0 && tg.x + tg.y <= 1;
      }
      static getInterpolation(A, B, g, C, E, I, w, s) {
        return this.getBarycoord(A, B, g, C, tg) === null
          ? ((s.x = 0), (s.y = 0), "z" in s && (s.z = 0), "w" in s && (s.w = 0), null)
          : (s.setScalar(0), s.addScaledVector(E, tg.x), s.addScaledVector(I, tg.y), s.addScaledVector(w, tg.z), s);
      }
      static getInterpolatedAttribute(A, B, g, C, E, I) {
        return (
          ew.setScalar(0),
          vw.setScalar(0),
          rw.setScalar(0),
          ew.fromBufferAttribute(A, B),
          vw.fromBufferAttribute(A, g),
          rw.fromBufferAttribute(A, C),
          I.setScalar(0),
          I.addScaledVector(ew, E.x),
          I.addScaledVector(vw, E.y),
          I.addScaledVector(rw, E.z),
          I
        );
      }
      static isFrontFacing(A, B, g, C) {
        return (OB.subVectors(g, B), kg.subVectors(A, B), OB.cross(kg).dot(C) < 0);
      }
      set(A, B, g) {
        return (this.a.copy(A), this.b.copy(B), this.c.copy(g), this);
      }
      setFromPointsAndIndices(A, B, g, C) {
        return (this.a.copy(A[B]), this.b.copy(A[g]), this.c.copy(A[C]), this);
      }
      setFromAttributeAndIndices(A, B, g, C) {
        return (
          this.a.fromBufferAttribute(A, B),
          this.b.fromBufferAttribute(A, g),
          this.c.fromBufferAttribute(A, C),
          this
        );
      }
      clone() {
        return new this.constructor().copy(this);
      }
      copy(A) {
        return (this.a.copy(A.a), this.b.copy(A.b), this.c.copy(A.c), this);
      }
      getArea() {
        return (OB.subVectors(this.c, this.b), kg.subVectors(this.a, this.b), 0.5 * OB.cross(kg).length());
      }
      getMidpoint(A) {
        return A.addVectors(this.a, this.b)
          .add(this.c)
          .multiplyScalar(1 / 3);
      }
      getNormal(A) {
        return rB.getNormal(this.a, this.b, this.c, A);
      }
      getPlane(A) {
        return A.setFromCoplanarPoints(this.a, this.b, this.c);
      }
      getBarycoord(A, B) {
        return rB.getBarycoord(A, this.a, this.b, this.c, B);
      }
      getInterpolation(A, B, g, C, E) {
        return rB.getInterpolation(A, this.a, this.b, this.c, B, g, C, E);
      }
      containsPoint(A) {
        return rB.containsPoint(A, this.a, this.b, this.c);
      }
      isFrontFacing(A) {
        return rB.isFrontFacing(this.a, this.b, this.c, A);
      }
      intersectsBox(A) {
        return A.intersectsTriangle(this);
      }
      closestPointToPoint(A, B) {
        let g = this.a,
          C = this.b,
          E = this.c,
          I,
          w;
        (hC.subVectors(C, g), JC.subVectors(E, g), Jw.subVectors(A, g));
        let s = hC.dot(Jw),
          D = JC.dot(Jw);
        if (s <= 0 && D <= 0) return B.copy(g);
        ow.subVectors(A, C);
        let M = hC.dot(ow),
          G = JC.dot(ow);
        if (M >= 0 && G <= M) return B.copy(C);
        let Y = s * G - M * D;
        if (Y <= 0 && s >= 0 && M <= 0) return ((I = s / (s - M)), B.copy(g).addScaledVector(hC, I));
        Sw.subVectors(A, E);
        let k = hC.dot(Sw),
          i = JC.dot(Sw);
        if (i >= 0 && k <= i) return B.copy(E);
        let h = k * D - s * i;
        if (h <= 0 && D >= 0 && i <= 0) return ((w = D / (D - i)), B.copy(g).addScaledVector(JC, w));
        let t = M * i - k * G;
        if (t <= 0 && G - M >= 0 && k - i >= 0)
          return (Ns.subVectors(E, C), (w = (G - M) / (G - M + (k - i))), B.copy(C).addScaledVector(Ns, w));
        let P = 1 / (t + h + Y);
        return ((I = h * P), (w = Y * P), B.copy(g).addScaledVector(hC, I).addScaledVector(JC, w));
      }
      equals(A) {
        return A.a.equals(this.a) && A.b.equals(this.b) && A.c.equals(this.c);
      }
    },
    BG = {
      aliceblue: 15792383,
      antiquewhite: 16444375,
      aqua: 65535,
      aquamarine: 8388564,
      azure: 15794175,
      beige: 16119260,
      bisque: 16770244,
      black: 0,
      blanchedalmond: 16772045,
      blue: 255,
      blueviolet: 9055202,
      brown: 10824234,
      burlywood: 14596231,
      cadetblue: 6266528,
      chartreuse: 8388352,
      chocolate: 13789470,
      coral: 16744272,
      cornflowerblue: 6591981,
      cornsilk: 16775388,
      crimson: 14423100,
      cyan: 65535,
      darkblue: 139,
      darkcyan: 35723,
      darkgoldenrod: 12092939,
      darkgray: 11119017,
      darkgreen: 25600,
      darkgrey: 11119017,
      darkkhaki: 12433259,
      darkmagenta: 9109643,
      darkolivegreen: 5597999,
      darkorange: 16747520,
      darkorchid: 10040012,
      darkred: 9109504,
      darksalmon: 15308410,
      darkseagreen: 9419919,
      darkslateblue: 4734347,
      darkslategray: 3100495,
      darkslategrey: 3100495,
      darkturquoise: 52945,
      darkviolet: 9699539,
      deeppink: 16716947,
      deepskyblue: 49151,
      dimgray: 6908265,
      dimgrey: 6908265,
      dodgerblue: 2003199,
      firebrick: 11674146,
      floralwhite: 16775920,
      forestgreen: 2263842,
      fuchsia: 16711935,
      gainsboro: 14474460,
      ghostwhite: 16316671,
      gold: 16766720,
      goldenrod: 14329120,
      gray: 8421504,
      green: 32768,
      greenyellow: 11403055,
      grey: 8421504,
      honeydew: 15794160,
      hotpink: 16738740,
      indianred: 13458524,
      indigo: 4915330,
      ivory: 16777200,
      khaki: 15787660,
      lavender: 15132410,
      lavenderblush: 16773365,
      lawngreen: 8190976,
      lemonchiffon: 16775885,
      lightblue: 11393254,
      lightcoral: 15761536,
      lightcyan: 14745599,
      lightgoldenrodyellow: 16448210,
      lightgray: 13882323,
      lightgreen: 9498256,
      lightgrey: 13882323,
      lightpink: 16758465,
      lightsalmon: 16752762,
      lightseagreen: 2142890,
      lightskyblue: 8900346,
      lightslategray: 7833753,
      lightslategrey: 7833753,
      lightsteelblue: 11584734,
      lightyellow: 16777184,
      lime: 65280,
      limegreen: 3329330,
      linen: 16445670,
      magenta: 16711935,
      maroon: 8388608,
      mediumaquamarine: 6737322,
      mediumblue: 205,
      mediumorchid: 12211667,
      mediumpurple: 9662683,
      mediumseagreen: 3978097,
      mediumslateblue: 8087790,
      mediumspringgreen: 64154,
      mediumturquoise: 4772300,
      mediumvioletred: 13047173,
      midnightblue: 1644912,
      mintcream: 16121850,
      mistyrose: 16770273,
      moccasin: 16770229,
      navajowhite: 16768685,
      navy: 128,
      oldlace: 16643558,
      olive: 8421376,
      olivedrab: 7048739,
      orange: 16753920,
      orangered: 16729344,
      orchid: 14315734,
      palegoldenrod: 15657130,
      palegreen: 10025880,
      paleturquoise: 11529966,
      palevioletred: 14381203,
      papayawhip: 16773077,
      peachpuff: 16767673,
      peru: 13468991,
      pink: 16761035,
      plum: 14524637,
      powderblue: 11591910,
      purple: 8388736,
      rebeccapurple: 6697881,
      red: 16711680,
      rosybrown: 12357519,
      royalblue: 4286945,
      saddlebrown: 9127187,
      salmon: 16416882,
      sandybrown: 16032864,
      seagreen: 3050327,
      seashell: 16774638,
      sienna: 10506797,
      silver: 12632256,
      skyblue: 8900331,
      slateblue: 6970061,
      slategray: 7372944,
      slategrey: 7372944,
      snow: 16775930,
      springgreen: 65407,
      steelblue: 4620980,
      tan: 13808780,
      teal: 32896,
      thistle: 14204888,
      tomato: 16737095,
      turquoise: 4251856,
      violet: 15631086,
      wheat: 16113331,
      white: 16777215,
      whitesmoke: 16119285,
      yellow: 16776960,
      yellowgreen: 10145074,
    },
    Lg = { h: 0, s: 0, l: 0 },
    nE = { h: 0, s: 0, l: 0 };
  function nw(Q, A, B) {
    return (
      B < 0 && (B += 1),
      B > 1 && (B -= 1),
      B < 1 / 6 ? Q + 6 * (A - Q) * B : B < 0.5 ? A : B < 2 / 3 ? Q + 6 * (A - Q) * (2 / 3 - B) : Q
    );
  }
  var xA = class {
      constructor(A, B, g) {
        return ((this.isColor = !0), (this.r = 1), (this.g = 1), (this.b = 1), this.set(A, B, g));
      }
      set(A, B, g) {
        if (B === void 0 && g === void 0) {
          let C = A;
          C && C.isColor
            ? this.copy(C)
            : typeof C == "number"
              ? this.setHex(C)
              : typeof C == "string" && this.setStyle(C);
        } else this.setRGB(A, B, g);
        return this;
      }
      setScalar(A) {
        return ((this.r = A), (this.g = A), (this.b = A), this);
      }
      setHex(A, B = vB) {
        return (
          (A = Math.floor(A)),
          (this.r = ((A >> 16) & 255) / 255),
          (this.g = ((A >> 8) & 255) / 255),
          (this.b = (255 & A) / 255),
          uA.colorSpaceToWorking(this, B),
          this
        );
      }
      setRGB(A, B, g, C = uA.workingColorSpace) {
        return ((this.r = A), (this.g = B), (this.b = g), uA.colorSpaceToWorking(this, C), this);
      }
      setHSL(A, B, g, C = uA.workingColorSpace) {
        if (((A = AY(A, 1)), (B = TA(B, 0, 1)), (g = TA(g, 0, 1)), B === 0)) this.r = this.g = this.b = g;
        else {
          let E = g <= 0.5 ? g * (1 + B) : g + B - g * B,
            I = 2 * g - E;
          ((this.r = nw(I, E, A + 1 / 3)), (this.g = nw(I, E, A)), (this.b = nw(I, E, A - 1 / 3)));
        }
        return (uA.colorSpaceToWorking(this, C), this);
      }
      setStyle(A, B = vB) {
        function g(E) {
          E !== void 0 &&
            parseFloat(E) < 1 &&
            console.warn("THREE.Color: Alpha component of " + A + " will be ignored.");
        }
        let C;
        if ((C = /^(\w+)\(([^\)]*)\)/.exec(A))) {
          let E,
            I = C[1],
            w = C[2];
          switch (I) {
            case "rgb":
            case "rgba":
              if ((E = /^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(w)))
                return (
                  g(E[4]),
                  this.setRGB(
                    Math.min(255, parseInt(E[1], 10)) / 255,
                    Math.min(255, parseInt(E[2], 10)) / 255,
                    Math.min(255, parseInt(E[3], 10)) / 255,
                    B,
                  )
                );
              if ((E = /^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(w)))
                return (
                  g(E[4]),
                  this.setRGB(
                    Math.min(100, parseInt(E[1], 10)) / 100,
                    Math.min(100, parseInt(E[2], 10)) / 100,
                    Math.min(100, parseInt(E[3], 10)) / 100,
                    B,
                  )
                );
              break;
            case "hsl":
            case "hsla":
              if ((E = /^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(w)))
                return (
                  g(E[4]),
                  this.setHSL(parseFloat(E[1]) / 360, parseFloat(E[2]) / 100, parseFloat(E[3]) / 100, B)
                );
              break;
            default:
              console.warn("THREE.Color: Unknown color model " + A);
          }
        } else if ((C = /^\#([A-Fa-f\d]+)$/.exec(A))) {
          let E = C[1],
            I = E.length;
          if (I === 3)
            return this.setRGB(
              parseInt(E.charAt(0), 16) / 15,
              parseInt(E.charAt(1), 16) / 15,
              parseInt(E.charAt(2), 16) / 15,
              B,
            );
          if (I === 6) return this.setHex(parseInt(E, 16), B);
          console.warn("THREE.Color: Invalid hex color " + A);
        } else if (A && A.length > 0) return this.setColorName(A, B);
        return this;
      }
      setColorName(A, B = vB) {
        let g = BG[A.toLowerCase()];
        return (g !== void 0 ? this.setHex(g, B) : console.warn("THREE.Color: Unknown color " + A), this);
      }
      clone() {
        return new this.constructor(this.r, this.g, this.b);
      }
      copy(A) {
        return ((this.r = A.r), (this.g = A.g), (this.b = A.b), this);
      }
      copySRGBToLinear(A) {
        return ((this.r = Pg(A.r)), (this.g = Pg(A.g)), (this.b = Pg(A.b)), this);
      }
      copyLinearToSRGB(A) {
        return ((this.r = rC(A.r)), (this.g = rC(A.g)), (this.b = rC(A.b)), this);
      }
      convertSRGBToLinear() {
        return (this.copySRGBToLinear(this), this);
      }
      convertLinearToSRGB() {
        return (this.copyLinearToSRGB(this), this);
      }
      getHex(A = vB) {
        return (
          uA.workingToColorSpace(hB.copy(this), A),
          65536 * Math.round(TA(255 * hB.r, 0, 255)) +
            256 * Math.round(TA(255 * hB.g, 0, 255)) +
            Math.round(TA(255 * hB.b, 0, 255))
        );
      }
      getHexString(A = vB) {
        return ("000000" + this.getHex(A).toString(16)).slice(-6);
      }
      getHSL(A, B = uA.workingColorSpace) {
        uA.workingToColorSpace(hB.copy(this), B);
        let g = hB.r,
          C = hB.g,
          E = hB.b,
          I = Math.max(g, C, E),
          w = Math.min(g, C, E),
          s,
          D,
          M = (w + I) / 2;
        if (w === I) ((s = 0), (D = 0));
        else {
          let G = I - w;
          switch (((D = M <= 0.5 ? G / (I + w) : G / (2 - I - w)), I)) {
            case g:
              s = (C - E) / G + (C < E ? 6 : 0);
              break;
            case C:
              s = (E - g) / G + 2;
              break;
            case E:
              s = (g - C) / G + 4;
          }
          s /= 6;
        }
        return ((A.h = s), (A.s = D), (A.l = M), A);
      }
      getRGB(A, B = uA.workingColorSpace) {
        return (uA.workingToColorSpace(hB.copy(this), B), (A.r = hB.r), (A.g = hB.g), (A.b = hB.b), A);
      }
      getStyle(A = vB) {
        uA.workingToColorSpace(hB.copy(this), A);
        let B = hB.r,
          g = hB.g,
          C = hB.b;
        return A !== vB
          ? `color(${A} ${B.toFixed(3)} ${g.toFixed(3)} ${C.toFixed(3)})`
          : `rgb(${Math.round(255 * B)},${Math.round(255 * g)},${Math.round(255 * C)})`;
      }
      offsetHSL(A, B, g) {
        return (this.getHSL(Lg), this.setHSL(Lg.h + A, Lg.s + B, Lg.l + g));
      }
      add(A) {
        return ((this.r += A.r), (this.g += A.g), (this.b += A.b), this);
      }
      addColors(A, B) {
        return ((this.r = A.r + B.r), (this.g = A.g + B.g), (this.b = A.b + B.b), this);
      }
      addScalar(A) {
        return ((this.r += A), (this.g += A), (this.b += A), this);
      }
      sub(A) {
        return (
          (this.r = Math.max(0, this.r - A.r)),
          (this.g = Math.max(0, this.g - A.g)),
          (this.b = Math.max(0, this.b - A.b)),
          this
        );
      }
      multiply(A) {
        return ((this.r *= A.r), (this.g *= A.g), (this.b *= A.b), this);
      }
      multiplyScalar(A) {
        return ((this.r *= A), (this.g *= A), (this.b *= A), this);
      }
      lerp(A, B) {
        return ((this.r += (A.r - this.r) * B), (this.g += (A.g - this.g) * B), (this.b += (A.b - this.b) * B), this);
      }
      lerpColors(A, B, g) {
        return (
          (this.r = A.r + (B.r - A.r) * g),
          (this.g = A.g + (B.g - A.g) * g),
          (this.b = A.b + (B.b - A.b) * g),
          this
        );
      }
      lerpHSL(A, B) {
        (this.getHSL(Lg), A.getHSL(nE));
        let g = Iw(Lg.h, nE.h, B),
          C = Iw(Lg.s, nE.s, B),
          E = Iw(Lg.l, nE.l, B);
        return (this.setHSL(g, C, E), this);
      }
      setFromVector3(A) {
        return ((this.r = A.x), (this.g = A.y), (this.b = A.z), this);
      }
      applyMatrix3(A) {
        let B = this.r,
          g = this.g,
          C = this.b,
          E = A.elements;
        return (
          (this.r = E[0] * B + E[3] * g + E[6] * C),
          (this.g = E[1] * B + E[4] * g + E[7] * C),
          (this.b = E[2] * B + E[5] * g + E[8] * C),
          this
        );
      }
      equals(A) {
        return A.r === this.r && A.g === this.g && A.b === this.b;
      }
      fromArray(A, B = 0) {
        return ((this.r = A[B]), (this.g = A[B + 1]), (this.b = A[B + 2]), this);
      }
      toArray(A = [], B = 0) {
        return ((A[B] = this.r), (A[B + 1] = this.g), (A[B + 2] = this.b), A);
      }
      fromBufferAttribute(A, B) {
        return ((this.r = A.getX(B)), (this.g = A.getY(B)), (this.b = A.getZ(B)), this);
      }
      toJSON() {
        return this.getHex();
      }
      *[Symbol.iterator]() {
        (yield this.r, yield this.g, yield this.b);
      }
    },
    hB = new xA();
  xA.NAMES = BG;
  var GY = 0,
    Wg = class extends Jg {
      constructor() {
        (super(),
          (this.isMaterial = !0),
          Object.defineProperty(this, "id", { value: GY++ }),
          (this.uuid = CC()),
          (this.name = ""),
          (this.type = "Material"),
          (this.blending = 1),
          (this.side = 0),
          (this.vertexColors = !1),
          (this.opacity = 1),
          (this.transparent = !1),
          (this.alphaHash = !1),
          (this.blendSrc = 204),
          (this.blendDst = 205),
          (this.blendEquation = 100),
          (this.blendSrcAlpha = null),
          (this.blendDstAlpha = null),
          (this.blendEquationAlpha = null),
          (this.blendColor = new xA(0, 0, 0)),
          (this.blendAlpha = 0),
          (this.depthFunc = 3),
          (this.depthTest = !0),
          (this.depthWrite = !0),
          (this.stencilWriteMask = 255),
          (this.stencilFunc = 519),
          (this.stencilRef = 0),
          (this.stencilFuncMask = 255),
          (this.stencilFail = zg),
          (this.stencilZFail = zg),
          (this.stencilZPass = zg),
          (this.stencilWrite = !1),
          (this.clippingPlanes = null),
          (this.clipIntersection = !1),
          (this.clipShadows = !1),
          (this.shadowSide = null),
          (this.colorWrite = !0),
          (this.precision = null),
          (this.polygonOffset = !1),
          (this.polygonOffsetFactor = 0),
          (this.polygonOffsetUnits = 0),
          (this.dithering = !1),
          (this.alphaToCoverage = !1),
          (this.premultipliedAlpha = !1),
          (this.forceSinglePass = !1),
          (this.allowOverride = !0),
          (this.visible = !0),
          (this.toneMapped = !0),
          (this.userData = {}),
          (this.version = 0),
          (this._alphaTest = 0));
      }
      get alphaTest() {
        return this._alphaTest;
      }
      set alphaTest(A) {
        (this._alphaTest > 0 != A > 0 && this.version++, (this._alphaTest = A));
      }
      onBeforeRender() {}
      onBeforeCompile() {}
      customProgramCacheKey() {
        return this.onBeforeCompile.toString();
      }
      setValues(A) {
        if (A !== void 0)
          for (let B in A) {
            let g = A[B];
            if (g === void 0) {
              console.warn(`THREE.Material: parameter '${B}' has value of undefined.`);
              continue;
            }
            let C = this[B];
            C !== void 0
              ? C && C.isColor
                ? C.set(g)
                : C && C.isVector3 && g && g.isVector3
                  ? C.copy(g)
                  : (this[B] = g)
              : console.warn(`THREE.Material: '${B}' is not a property of THREE.${this.type}.`);
          }
      }
      toJSON(A) {
        let B = A === void 0 || typeof A == "string";
        B && (A = { textures: {}, images: {} });
        let g = { metadata: { version: 4.7, type: "Material", generator: "Material.toJSON" } };
        function C(E) {
          let I = [];
          for (let w in E) {
            let s = E[w];
            (delete s.metadata, I.push(s));
          }
          return I;
        }
        if (
          ((g.uuid = this.uuid),
          (g.type = this.type),
          this.name !== "" && (g.name = this.name),
          this.color && this.color.isColor && (g.color = this.color.getHex()),
          this.roughness !== void 0 && (g.roughness = this.roughness),
          this.metalness !== void 0 && (g.metalness = this.metalness),
          this.sheen !== void 0 && (g.sheen = this.sheen),
          this.sheenColor && this.sheenColor.isColor && (g.sheenColor = this.sheenColor.getHex()),
          this.sheenRoughness !== void 0 && (g.sheenRoughness = this.sheenRoughness),
          this.emissive && this.emissive.isColor && (g.emissive = this.emissive.getHex()),
          this.emissiveIntensity !== void 0 &&
            this.emissiveIntensity !== 1 &&
            (g.emissiveIntensity = this.emissiveIntensity),
          this.specular && this.specular.isColor && (g.specular = this.specular.getHex()),
          this.specularIntensity !== void 0 && (g.specularIntensity = this.specularIntensity),
          this.specularColor && this.specularColor.isColor && (g.specularColor = this.specularColor.getHex()),
          this.shininess !== void 0 && (g.shininess = this.shininess),
          this.clearcoat !== void 0 && (g.clearcoat = this.clearcoat),
          this.clearcoatRoughness !== void 0 && (g.clearcoatRoughness = this.clearcoatRoughness),
          this.clearcoatMap && this.clearcoatMap.isTexture && (g.clearcoatMap = this.clearcoatMap.toJSON(A).uuid),
          this.clearcoatRoughnessMap &&
            this.clearcoatRoughnessMap.isTexture &&
            (g.clearcoatRoughnessMap = this.clearcoatRoughnessMap.toJSON(A).uuid),
          this.clearcoatNormalMap &&
            this.clearcoatNormalMap.isTexture &&
            ((g.clearcoatNormalMap = this.clearcoatNormalMap.toJSON(A).uuid),
            (g.clearcoatNormalScale = this.clearcoatNormalScale.toArray())),
          this.sheenColorMap && this.sheenColorMap.isTexture && (g.sheenColorMap = this.sheenColorMap.toJSON(A).uuid),
          this.sheenRoughnessMap &&
            this.sheenRoughnessMap.isTexture &&
            (g.sheenRoughnessMap = this.sheenRoughnessMap.toJSON(A).uuid),
          this.dispersion !== void 0 && (g.dispersion = this.dispersion),
          this.iridescence !== void 0 && (g.iridescence = this.iridescence),
          this.iridescenceIOR !== void 0 && (g.iridescenceIOR = this.iridescenceIOR),
          this.iridescenceThicknessRange !== void 0 && (g.iridescenceThicknessRange = this.iridescenceThicknessRange),
          this.iridescenceMap &&
            this.iridescenceMap.isTexture &&
            (g.iridescenceMap = this.iridescenceMap.toJSON(A).uuid),
          this.iridescenceThicknessMap &&
            this.iridescenceThicknessMap.isTexture &&
            (g.iridescenceThicknessMap = this.iridescenceThicknessMap.toJSON(A).uuid),
          this.anisotropy !== void 0 && (g.anisotropy = this.anisotropy),
          this.anisotropyRotation !== void 0 && (g.anisotropyRotation = this.anisotropyRotation),
          this.anisotropyMap && this.anisotropyMap.isTexture && (g.anisotropyMap = this.anisotropyMap.toJSON(A).uuid),
          this.map && this.map.isTexture && (g.map = this.map.toJSON(A).uuid),
          this.matcap && this.matcap.isTexture && (g.matcap = this.matcap.toJSON(A).uuid),
          this.alphaMap && this.alphaMap.isTexture && (g.alphaMap = this.alphaMap.toJSON(A).uuid),
          this.lightMap &&
            this.lightMap.isTexture &&
            ((g.lightMap = this.lightMap.toJSON(A).uuid), (g.lightMapIntensity = this.lightMapIntensity)),
          this.aoMap &&
            this.aoMap.isTexture &&
            ((g.aoMap = this.aoMap.toJSON(A).uuid), (g.aoMapIntensity = this.aoMapIntensity)),
          this.bumpMap &&
            this.bumpMap.isTexture &&
            ((g.bumpMap = this.bumpMap.toJSON(A).uuid), (g.bumpScale = this.bumpScale)),
          this.normalMap &&
            this.normalMap.isTexture &&
            ((g.normalMap = this.normalMap.toJSON(A).uuid),
            (g.normalMapType = this.normalMapType),
            (g.normalScale = this.normalScale.toArray())),
          this.displacementMap &&
            this.displacementMap.isTexture &&
            ((g.displacementMap = this.displacementMap.toJSON(A).uuid),
            (g.displacementScale = this.displacementScale),
            (g.displacementBias = this.displacementBias)),
          this.roughnessMap && this.roughnessMap.isTexture && (g.roughnessMap = this.roughnessMap.toJSON(A).uuid),
          this.metalnessMap && this.metalnessMap.isTexture && (g.metalnessMap = this.metalnessMap.toJSON(A).uuid),
          this.emissiveMap && this.emissiveMap.isTexture && (g.emissiveMap = this.emissiveMap.toJSON(A).uuid),
          this.specularMap && this.specularMap.isTexture && (g.specularMap = this.specularMap.toJSON(A).uuid),
          this.specularIntensityMap &&
            this.specularIntensityMap.isTexture &&
            (g.specularIntensityMap = this.specularIntensityMap.toJSON(A).uuid),
          this.specularColorMap &&
            this.specularColorMap.isTexture &&
            (g.specularColorMap = this.specularColorMap.toJSON(A).uuid),
          this.envMap &&
            this.envMap.isTexture &&
            ((g.envMap = this.envMap.toJSON(A).uuid), this.combine !== void 0 && (g.combine = this.combine)),
          this.envMapRotation !== void 0 && (g.envMapRotation = this.envMapRotation.toArray()),
          this.envMapIntensity !== void 0 && (g.envMapIntensity = this.envMapIntensity),
          this.reflectivity !== void 0 && (g.reflectivity = this.reflectivity),
          this.refractionRatio !== void 0 && (g.refractionRatio = this.refractionRatio),
          this.gradientMap && this.gradientMap.isTexture && (g.gradientMap = this.gradientMap.toJSON(A).uuid),
          this.transmission !== void 0 && (g.transmission = this.transmission),
          this.transmissionMap &&
            this.transmissionMap.isTexture &&
            (g.transmissionMap = this.transmissionMap.toJSON(A).uuid),
          this.thickness !== void 0 && (g.thickness = this.thickness),
          this.thicknessMap && this.thicknessMap.isTexture && (g.thicknessMap = this.thicknessMap.toJSON(A).uuid),
          this.attenuationDistance !== void 0 &&
            this.attenuationDistance !== 1 / 0 &&
            (g.attenuationDistance = this.attenuationDistance),
          this.attenuationColor !== void 0 && (g.attenuationColor = this.attenuationColor.getHex()),
          this.size !== void 0 && (g.size = this.size),
          this.shadowSide !== null && (g.shadowSide = this.shadowSide),
          this.sizeAttenuation !== void 0 && (g.sizeAttenuation = this.sizeAttenuation),
          this.blending !== 1 && (g.blending = this.blending),
          this.side !== 0 && (g.side = this.side),
          this.vertexColors === !0 && (g.vertexColors = !0),
          this.opacity < 1 && (g.opacity = this.opacity),
          this.transparent === !0 && (g.transparent = !0),
          this.blendSrc !== 204 && (g.blendSrc = this.blendSrc),
          this.blendDst !== 205 && (g.blendDst = this.blendDst),
          this.blendEquation !== 100 && (g.blendEquation = this.blendEquation),
          this.blendSrcAlpha !== null && (g.blendSrcAlpha = this.blendSrcAlpha),
          this.blendDstAlpha !== null && (g.blendDstAlpha = this.blendDstAlpha),
          this.blendEquationAlpha !== null && (g.blendEquationAlpha = this.blendEquationAlpha),
          this.blendColor && this.blendColor.isColor && (g.blendColor = this.blendColor.getHex()),
          this.blendAlpha !== 0 && (g.blendAlpha = this.blendAlpha),
          this.depthFunc !== 3 && (g.depthFunc = this.depthFunc),
          this.depthTest === !1 && (g.depthTest = this.depthTest),
          this.depthWrite === !1 && (g.depthWrite = this.depthWrite),
          this.colorWrite === !1 && (g.colorWrite = this.colorWrite),
          this.stencilWriteMask !== 255 && (g.stencilWriteMask = this.stencilWriteMask),
          this.stencilFunc !== 519 && (g.stencilFunc = this.stencilFunc),
          this.stencilRef !== 0 && (g.stencilRef = this.stencilRef),
          this.stencilFuncMask !== 255 && (g.stencilFuncMask = this.stencilFuncMask),
          this.stencilFail !== zg && (g.stencilFail = this.stencilFail),
          this.stencilZFail !== zg && (g.stencilZFail = this.stencilZFail),
          this.stencilZPass !== zg && (g.stencilZPass = this.stencilZPass),
          this.stencilWrite === !0 && (g.stencilWrite = this.stencilWrite),
          this.rotation !== void 0 && this.rotation !== 0 && (g.rotation = this.rotation),
          this.polygonOffset === !0 && (g.polygonOffset = !0),
          this.polygonOffsetFactor !== 0 && (g.polygonOffsetFactor = this.polygonOffsetFactor),
          this.polygonOffsetUnits !== 0 && (g.polygonOffsetUnits = this.polygonOffsetUnits),
          this.linewidth !== void 0 && this.linewidth !== 1 && (g.linewidth = this.linewidth),
          this.dashSize !== void 0 && (g.dashSize = this.dashSize),
          this.gapSize !== void 0 && (g.gapSize = this.gapSize),
          this.scale !== void 0 && (g.scale = this.scale),
          this.dithering === !0 && (g.dithering = !0),
          this.alphaTest > 0 && (g.alphaTest = this.alphaTest),
          this.alphaHash === !0 && (g.alphaHash = !0),
          this.alphaToCoverage === !0 && (g.alphaToCoverage = !0),
          this.premultipliedAlpha === !0 && (g.premultipliedAlpha = !0),
          this.forceSinglePass === !0 && (g.forceSinglePass = !0),
          this.wireframe === !0 && (g.wireframe = !0),
          this.wireframeLinewidth > 1 && (g.wireframeLinewidth = this.wireframeLinewidth),
          this.wireframeLinecap !== "round" && (g.wireframeLinecap = this.wireframeLinecap),
          this.wireframeLinejoin !== "round" && (g.wireframeLinejoin = this.wireframeLinejoin),
          this.flatShading === !0 && (g.flatShading = !0),
          this.visible === !1 && (g.visible = !1),
          this.toneMapped === !1 && (g.toneMapped = !1),
          this.fog === !1 && (g.fog = !1),
          Object.keys(this.userData).length > 0 && (g.userData = this.userData),
          B)
        ) {
          let E = C(A.textures),
            I = C(A.images);
          (E.length > 0 && (g.textures = E), I.length > 0 && (g.images = I));
        }
        return g;
      }
      clone() {
        return new this.constructor().copy(this);
      }
      copy(A) {
        ((this.name = A.name),
          (this.blending = A.blending),
          (this.side = A.side),
          (this.vertexColors = A.vertexColors),
          (this.opacity = A.opacity),
          (this.transparent = A.transparent),
          (this.blendSrc = A.blendSrc),
          (this.blendDst = A.blendDst),
          (this.blendEquation = A.blendEquation),
          (this.blendSrcAlpha = A.blendSrcAlpha),
          (this.blendDstAlpha = A.blendDstAlpha),
          (this.blendEquationAlpha = A.blendEquationAlpha),
          this.blendColor.copy(A.blendColor),
          (this.blendAlpha = A.blendAlpha),
          (this.depthFunc = A.depthFunc),
          (this.depthTest = A.depthTest),
          (this.depthWrite = A.depthWrite),
          (this.stencilWriteMask = A.stencilWriteMask),
          (this.stencilFunc = A.stencilFunc),
          (this.stencilRef = A.stencilRef),
          (this.stencilFuncMask = A.stencilFuncMask),
          (this.stencilFail = A.stencilFail),
          (this.stencilZFail = A.stencilZFail),
          (this.stencilZPass = A.stencilZPass),
          (this.stencilWrite = A.stencilWrite));
        let B = A.clippingPlanes,
          g = null;
        if (B !== null) {
          let C = B.length;
          g = new Array(C);
          for (let E = 0; E !== C; ++E) g[E] = B[E].clone();
        }
        return (
          (this.clippingPlanes = g),
          (this.clipIntersection = A.clipIntersection),
          (this.clipShadows = A.clipShadows),
          (this.shadowSide = A.shadowSide),
          (this.colorWrite = A.colorWrite),
          (this.precision = A.precision),
          (this.polygonOffset = A.polygonOffset),
          (this.polygonOffsetFactor = A.polygonOffsetFactor),
          (this.polygonOffsetUnits = A.polygonOffsetUnits),
          (this.dithering = A.dithering),
          (this.alphaTest = A.alphaTest),
          (this.alphaHash = A.alphaHash),
          (this.alphaToCoverage = A.alphaToCoverage),
          (this.premultipliedAlpha = A.premultipliedAlpha),
          (this.forceSinglePass = A.forceSinglePass),
          (this.visible = A.visible),
          (this.toneMapped = A.toneMapped),
          (this.userData = JSON.parse(JSON.stringify(A.userData))),
          this
        );
      }
      dispose() {
        this.dispatchEvent({ type: "dispose" });
      }
      set needsUpdate(A) {
        A === !0 && this.version++;
      }
    },
    cQ = class extends Wg {
      constructor(A) {
        (super(),
          (this.isMeshBasicMaterial = !0),
          (this.type = "MeshBasicMaterial"),
          (this.color = new xA(16777215)),
          (this.map = null),
          (this.lightMap = null),
          (this.lightMapIntensity = 1),
          (this.aoMap = null),
          (this.aoMapIntensity = 1),
          (this.specularMap = null),
          (this.alphaMap = null),
          (this.envMap = null),
          (this.envMapRotation = new mB()),
          (this.combine = 0),
          (this.reflectivity = 1),
          (this.refractionRatio = 0.98),
          (this.wireframe = !1),
          (this.wireframeLinewidth = 1),
          (this.wireframeLinecap = "round"),
          (this.wireframeLinejoin = "round"),
          (this.fog = !0),
          this.setValues(A));
      }
      copy(A) {
        return (
          super.copy(A),
          this.color.copy(A.color),
          (this.map = A.map),
          (this.lightMap = A.lightMap),
          (this.lightMapIntensity = A.lightMapIntensity),
          (this.aoMap = A.aoMap),
          (this.aoMapIntensity = A.aoMapIntensity),
          (this.specularMap = A.specularMap),
          (this.alphaMap = A.alphaMap),
          (this.envMap = A.envMap),
          this.envMapRotation.copy(A.envMapRotation),
          (this.combine = A.combine),
          (this.reflectivity = A.reflectivity),
          (this.refractionRatio = A.refractionRatio),
          (this.wireframe = A.wireframe),
          (this.wireframeLinewidth = A.wireframeLinewidth),
          (this.wireframeLinecap = A.wireframeLinecap),
          (this.wireframeLinejoin = A.wireframeLinejoin),
          (this.fog = A.fog),
          this
        );
      }
    },
    nt = YY();
  function YY() {
    let Q = new ArrayBuffer(4),
      A = new Float32Array(Q),
      B = new Uint32Array(Q),
      g = new Uint32Array(512),
      C = new Uint32Array(512);
    for (let s = 0; s < 256; ++s) {
      let D = s - 127;
      D < -27
        ? ((g[s] = 0), (g[256 | s] = 32768), (C[s] = 24), (C[256 | s] = 24))
        : D < -14
          ? ((g[s] = 1024 >> (-D - 14)),
            (g[256 | s] = (1024 >> (-D - 14)) | 32768),
            (C[s] = -D - 1),
            (C[256 | s] = -D - 1))
          : D <= 15
            ? ((g[s] = (D + 15) << 10), (g[256 | s] = ((D + 15) << 10) | 32768), (C[s] = 13), (C[256 | s] = 13))
            : D < 128
              ? ((g[s] = 31744), (g[256 | s] = 64512), (C[s] = 24), (C[256 | s] = 24))
              : ((g[s] = 31744), (g[256 | s] = 64512), (C[s] = 13), (C[256 | s] = 13));
    }
    let E = new Uint32Array(2048),
      I = new Uint32Array(64),
      w = new Uint32Array(64);
    for (let s = 1; s < 1024; ++s) {
      let D = s << 13,
        M = 0;
      for (; !(8388608 & D); ) ((D <<= 1), (M -= 8388608));
      ((D &= -8388609), (M += 947912704), (E[s] = D | M));
    }
    for (let s = 1024; s < 2048; ++s) E[s] = 939524096 + ((s - 1024) << 13);
    for (let s = 1; s < 31; ++s) I[s] = s << 23;
    ((I[31] = 1199570944), (I[32] = 2147483648));
    for (let s = 33; s < 63; ++s) I[s] = 2147483648 + ((s - 32) << 23);
    I[63] = 3347054592;
    for (let s = 1; s < 64; ++s) s !== 32 && (w[s] = 1024);
    return {
      floatView: A,
      uint32View: B,
      baseTable: g,
      shiftTable: C,
      mantissaTable: E,
      exponentTable: I,
      offsetTable: w,
    };
  }
  var QB = new c(),
    FE = new CA(),
    kY = 0,
    wB = class {
      constructor(A, B, g = !1) {
        if (Array.isArray(A)) throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");
        ((this.isBufferAttribute = !0),
          Object.defineProperty(this, "id", { value: kY++ }),
          (this.name = ""),
          (this.array = A),
          (this.itemSize = B),
          (this.count = A !== void 0 ? A.length / B : 0),
          (this.normalized = g),
          (this.usage = Nw),
          (this.updateRanges = []),
          (this.gpuType = yB),
          (this.version = 0));
      }
      onUploadCallback() {}
      set needsUpdate(A) {
        A === !0 && this.version++;
      }
      setUsage(A) {
        return ((this.usage = A), this);
      }
      addUpdateRange(A, B) {
        this.updateRanges.push({ start: A, count: B });
      }
      clearUpdateRanges() {
        this.updateRanges.length = 0;
      }
      copy(A) {
        return (
          (this.name = A.name),
          (this.array = new A.array.constructor(A.array)),
          (this.itemSize = A.itemSize),
          (this.count = A.count),
          (this.normalized = A.normalized),
          (this.usage = A.usage),
          (this.gpuType = A.gpuType),
          this
        );
      }
      copyAt(A, B, g) {
        ((A *= this.itemSize), (g *= B.itemSize));
        for (let C = 0, E = this.itemSize; C < E; C++) this.array[A + C] = B.array[g + C];
        return this;
      }
      copyArray(A) {
        return (this.array.set(A), this);
      }
      applyMatrix3(A) {
        if (this.itemSize === 2)
          for (let B = 0, g = this.count; B < g; B++)
            (FE.fromBufferAttribute(this, B), FE.applyMatrix3(A), this.setXY(B, FE.x, FE.y));
        else if (this.itemSize === 3)
          for (let B = 0, g = this.count; B < g; B++)
            (QB.fromBufferAttribute(this, B), QB.applyMatrix3(A), this.setXYZ(B, QB.x, QB.y, QB.z));
        return this;
      }
      applyMatrix4(A) {
        for (let B = 0, g = this.count; B < g; B++)
          (QB.fromBufferAttribute(this, B), QB.applyMatrix4(A), this.setXYZ(B, QB.x, QB.y, QB.z));
        return this;
      }
      applyNormalMatrix(A) {
        for (let B = 0, g = this.count; B < g; B++)
          (QB.fromBufferAttribute(this, B), QB.applyNormalMatrix(A), this.setXYZ(B, QB.x, QB.y, QB.z));
        return this;
      }
      transformDirection(A) {
        for (let B = 0, g = this.count; B < g; B++)
          (QB.fromBufferAttribute(this, B), QB.transformDirection(A), this.setXYZ(B, QB.x, QB.y, QB.z));
        return this;
      }
      set(A, B = 0) {
        return (this.array.set(A, B), this);
      }
      getComponent(A, B) {
        let g = this.array[A * this.itemSize + B];
        return (this.normalized && (g = YQ(g, this.array)), g);
      }
      setComponent(A, B, g) {
        return (this.normalized && (g = FB(g, this.array)), (this.array[A * this.itemSize + B] = g), this);
      }
      getX(A) {
        let B = this.array[A * this.itemSize];
        return (this.normalized && (B = YQ(B, this.array)), B);
      }
      setX(A, B) {
        return (this.normalized && (B = FB(B, this.array)), (this.array[A * this.itemSize] = B), this);
      }
      getY(A) {
        let B = this.array[A * this.itemSize + 1];
        return (this.normalized && (B = YQ(B, this.array)), B);
      }
      setY(A, B) {
        return (this.normalized && (B = FB(B, this.array)), (this.array[A * this.itemSize + 1] = B), this);
      }
      getZ(A) {
        let B = this.array[A * this.itemSize + 2];
        return (this.normalized && (B = YQ(B, this.array)), B);
      }
      setZ(A, B) {
        return (this.normalized && (B = FB(B, this.array)), (this.array[A * this.itemSize + 2] = B), this);
      }
      getW(A) {
        let B = this.array[A * this.itemSize + 3];
        return (this.normalized && (B = YQ(B, this.array)), B);
      }
      setW(A, B) {
        return (this.normalized && (B = FB(B, this.array)), (this.array[A * this.itemSize + 3] = B), this);
      }
      setXY(A, B, g) {
        return (
          (A *= this.itemSize),
          this.normalized && ((B = FB(B, this.array)), (g = FB(g, this.array))),
          (this.array[A + 0] = B),
          (this.array[A + 1] = g),
          this
        );
      }
      setXYZ(A, B, g, C) {
        return (
          (A *= this.itemSize),
          this.normalized && ((B = FB(B, this.array)), (g = FB(g, this.array)), (C = FB(C, this.array))),
          (this.array[A + 0] = B),
          (this.array[A + 1] = g),
          (this.array[A + 2] = C),
          this
        );
      }
      setXYZW(A, B, g, C, E) {
        return (
          (A *= this.itemSize),
          this.normalized &&
            ((B = FB(B, this.array)), (g = FB(g, this.array)), (C = FB(C, this.array)), (E = FB(E, this.array))),
          (this.array[A + 0] = B),
          (this.array[A + 1] = g),
          (this.array[A + 2] = C),
          (this.array[A + 3] = E),
          this
        );
      }
      onUpload(A) {
        return ((this.onUploadCallback = A), this);
      }
      clone() {
        return new this.constructor(this.array, this.itemSize).copy(this);
      }
      toJSON() {
        let A = {
          itemSize: this.itemSize,
          type: this.array.constructor.name,
          array: Array.from(this.array),
          normalized: this.normalized,
        };
        return (this.name !== "" && (A.name = this.name), this.usage !== Nw && (A.usage = this.usage), A);
      }
    };
  var LQ = class extends wB {
    constructor(A, B, g) {
      super(new Uint16Array(A), B, g);
    }
  };
  var RQ = class extends wB {
    constructor(A, B, g) {
      super(new Uint32Array(A), B, g);
    }
  };
  var FA = class extends wB {
      constructor(A, B, g) {
        super(new Float32Array(A), B, g);
      }
    },
    tY = 0,
    lB = new nA(),
    Fw = new IB(),
    oC = new c(),
    LB = new UB(),
    PQ = new UB(),
    YB = new c(),
    qA = class extends Jg {
      constructor() {
        (super(),
          (this.isBufferGeometry = !0),
          Object.defineProperty(this, "id", { value: tY++ }),
          (this.uuid = CC()),
          (this.name = ""),
          (this.type = "BufferGeometry"),
          (this.index = null),
          (this.indirect = null),
          (this.attributes = {}),
          (this.morphAttributes = {}),
          (this.morphTargetsRelative = !1),
          (this.groups = []),
          (this.boundingBox = null),
          (this.boundingSphere = null),
          (this.drawRange = { start: 0, count: 1 / 0 }),
          (this.userData = {}));
      }
      getIndex() {
        return this.index;
      }
      setIndex(A) {
        return (Array.isArray(A) ? (this.index = new (jD(A) ? RQ : LQ)(A, 1)) : (this.index = A), this);
      }
      setIndirect(A) {
        return ((this.indirect = A), this);
      }
      getIndirect() {
        return this.indirect;
      }
      getAttribute(A) {
        return this.attributes[A];
      }
      setAttribute(A, B) {
        return ((this.attributes[A] = B), this);
      }
      deleteAttribute(A) {
        return (delete this.attributes[A], this);
      }
      hasAttribute(A) {
        return this.attributes[A] !== void 0;
      }
      addGroup(A, B, g = 0) {
        this.groups.push({ start: A, count: B, materialIndex: g });
      }
      clearGroups() {
        this.groups = [];
      }
      setDrawRange(A, B) {
        ((this.drawRange.start = A), (this.drawRange.count = B));
      }
      applyMatrix4(A) {
        let B = this.attributes.position;
        B !== void 0 && (B.applyMatrix4(A), (B.needsUpdate = !0));
        let g = this.attributes.normal;
        if (g !== void 0) {
          let E = new RA().getNormalMatrix(A);
          (g.applyNormalMatrix(E), (g.needsUpdate = !0));
        }
        let C = this.attributes.tangent;
        return (
          C !== void 0 && (C.transformDirection(A), (C.needsUpdate = !0)),
          this.boundingBox !== null && this.computeBoundingBox(),
          this.boundingSphere !== null && this.computeBoundingSphere(),
          this
        );
      }
      applyQuaternion(A) {
        return (lB.makeRotationFromQuaternion(A), this.applyMatrix4(lB), this);
      }
      rotateX(A) {
        return (lB.makeRotationX(A), this.applyMatrix4(lB), this);
      }
      rotateY(A) {
        return (lB.makeRotationY(A), this.applyMatrix4(lB), this);
      }
      rotateZ(A) {
        return (lB.makeRotationZ(A), this.applyMatrix4(lB), this);
      }
      translate(A, B, g) {
        return (lB.makeTranslation(A, B, g), this.applyMatrix4(lB), this);
      }
      scale(A, B, g) {
        return (lB.makeScale(A, B, g), this.applyMatrix4(lB), this);
      }
      lookAt(A) {
        return (Fw.lookAt(A), Fw.updateMatrix(), this.applyMatrix4(Fw.matrix), this);
      }
      center() {
        return (
          this.computeBoundingBox(),
          this.boundingBox.getCenter(oC).negate(),
          this.translate(oC.x, oC.y, oC.z),
          this
        );
      }
      setFromPoints(A) {
        let B = this.getAttribute("position");
        if (B === void 0) {
          let g = [];
          for (let C = 0, E = A.length; C < E; C++) {
            let I = A[C];
            g.push(I.x, I.y, I.z || 0);
          }
          this.setAttribute("position", new FA(g, 3));
        } else {
          let g = Math.min(A.length, B.count);
          for (let C = 0; C < g; C++) {
            let E = A[C];
            B.setXYZ(C, E.x, E.y, E.z || 0);
          }
          (A.length > B.count &&
            console.warn(
              "THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.",
            ),
            (B.needsUpdate = !0));
        }
        return this;
      }
      computeBoundingBox() {
        this.boundingBox === null && (this.boundingBox = new UB());
        let A = this.attributes.position,
          B = this.morphAttributes.position;
        if (A && A.isGLBufferAttribute)
          return (
            console.error(
              "THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",
              this,
            ),
            void this.boundingBox.set(new c(-1 / 0, -1 / 0, -1 / 0), new c(1 / 0, 1 / 0, 1 / 0))
          );
        if (A !== void 0) {
          if ((this.boundingBox.setFromBufferAttribute(A), B))
            for (let g = 0, C = B.length; g < C; g++) {
              let E = B[g];
              (LB.setFromBufferAttribute(E),
                this.morphTargetsRelative
                  ? (YB.addVectors(this.boundingBox.min, LB.min),
                    this.boundingBox.expandByPoint(YB),
                    YB.addVectors(this.boundingBox.max, LB.max),
                    this.boundingBox.expandByPoint(YB))
                  : (this.boundingBox.expandByPoint(LB.min), this.boundingBox.expandByPoint(LB.max)));
            }
        } else this.boundingBox.makeEmpty();
        (isNaN(this.boundingBox.min.x) || isNaN(this.boundingBox.min.y) || isNaN(this.boundingBox.min.z)) &&
          console.error(
            'THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',
            this,
          );
      }
      computeBoundingSphere() {
        this.boundingSphere === null && (this.boundingSphere = new fB());
        let A = this.attributes.position,
          B = this.morphAttributes.position;
        if (A && A.isGLBufferAttribute)
          return (
            console.error(
              "THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",
              this,
            ),
            void this.boundingSphere.set(new c(), 1 / 0)
          );
        if (A) {
          let g = this.boundingSphere.center;
          if ((LB.setFromBufferAttribute(A), B))
            for (let E = 0, I = B.length; E < I; E++) {
              let w = B[E];
              (PQ.setFromBufferAttribute(w),
                this.morphTargetsRelative
                  ? (YB.addVectors(LB.min, PQ.min),
                    LB.expandByPoint(YB),
                    YB.addVectors(LB.max, PQ.max),
                    LB.expandByPoint(YB))
                  : (LB.expandByPoint(PQ.min), LB.expandByPoint(PQ.max)));
            }
          LB.getCenter(g);
          let C = 0;
          for (let E = 0, I = A.count; E < I; E++)
            (YB.fromBufferAttribute(A, E), (C = Math.max(C, g.distanceToSquared(YB))));
          if (B)
            for (let E = 0, I = B.length; E < I; E++) {
              let w = B[E],
                s = this.morphTargetsRelative;
              for (let D = 0, M = w.count; D < M; D++)
                (YB.fromBufferAttribute(w, D),
                  s && (oC.fromBufferAttribute(A, D), YB.add(oC)),
                  (C = Math.max(C, g.distanceToSquared(YB))));
            }
          ((this.boundingSphere.radius = Math.sqrt(C)),
            isNaN(this.boundingSphere.radius) &&
              console.error(
                'THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',
                this,
              ));
        }
      }
      computeTangents() {
        let A = this.index,
          B = this.attributes;
        if (A === null || B.position === void 0 || B.normal === void 0 || B.uv === void 0)
          return void console.error(
            "THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)",
          );
        let g = B.position,
          C = B.normal,
          E = B.uv;
        this.hasAttribute("tangent") === !1 && this.setAttribute("tangent", new wB(new Float32Array(4 * g.count), 4));
        let I = this.getAttribute("tangent"),
          w = [],
          s = [];
        for (let m = 0; m < g.count; m++) ((w[m] = new c()), (s[m] = new c()));
        let D = new c(),
          M = new c(),
          G = new c(),
          Y = new CA(),
          k = new CA(),
          i = new CA(),
          h = new c(),
          t = new c();
        function P(m, b, Z) {
          (D.fromBufferAttribute(g, m),
            M.fromBufferAttribute(g, b),
            G.fromBufferAttribute(g, Z),
            Y.fromBufferAttribute(E, m),
            k.fromBufferAttribute(E, b),
            i.fromBufferAttribute(E, Z),
            M.sub(D),
            G.sub(D),
            k.sub(Y),
            i.sub(Y));
          let x = 1 / (k.x * i.y - i.x * k.y);
          isFinite(x) &&
            (h.copy(M).multiplyScalar(i.y).addScaledVector(G, -k.y).multiplyScalar(x),
            t.copy(G).multiplyScalar(k.x).addScaledVector(M, -i.x).multiplyScalar(x),
            w[m].add(h),
            w[b].add(h),
            w[Z].add(h),
            s[m].add(t),
            s[b].add(t),
            s[Z].add(t));
        }
        let J = this.groups;
        J.length === 0 && (J = [{ start: 0, count: A.count }]);
        for (let m = 0, b = J.length; m < b; ++m) {
          let Z = J[m],
            x = Z.start;
          for (let T = x, q = x + Z.count; T < q; T += 3) P(A.getX(T + 0), A.getX(T + 1), A.getX(T + 2));
        }
        let o = new c(),
          e = new c(),
          a = new c(),
          L = new c();
        function f(m) {
          (a.fromBufferAttribute(C, m), L.copy(a));
          let b = w[m];
          (o.copy(b), o.sub(a.multiplyScalar(a.dot(b))).normalize(), e.crossVectors(L, b));
          let Z = e.dot(s[m]) < 0 ? -1 : 1;
          I.setXYZW(m, o.x, o.y, o.z, Z);
        }
        for (let m = 0, b = J.length; m < b; ++m) {
          let Z = J[m],
            x = Z.start;
          for (let T = x, q = x + Z.count; T < q; T += 3) (f(A.getX(T + 0)), f(A.getX(T + 1)), f(A.getX(T + 2)));
        }
      }
      computeVertexNormals() {
        let A = this.index,
          B = this.getAttribute("position");
        if (B !== void 0) {
          let g = this.getAttribute("normal");
          if (g === void 0) ((g = new wB(new Float32Array(3 * B.count), 3)), this.setAttribute("normal", g));
          else for (let Y = 0, k = g.count; Y < k; Y++) g.setXYZ(Y, 0, 0, 0);
          let C = new c(),
            E = new c(),
            I = new c(),
            w = new c(),
            s = new c(),
            D = new c(),
            M = new c(),
            G = new c();
          if (A)
            for (let Y = 0, k = A.count; Y < k; Y += 3) {
              let i = A.getX(Y + 0),
                h = A.getX(Y + 1),
                t = A.getX(Y + 2);
              (C.fromBufferAttribute(B, i),
                E.fromBufferAttribute(B, h),
                I.fromBufferAttribute(B, t),
                M.subVectors(I, E),
                G.subVectors(C, E),
                M.cross(G),
                w.fromBufferAttribute(g, i),
                s.fromBufferAttribute(g, h),
                D.fromBufferAttribute(g, t),
                w.add(M),
                s.add(M),
                D.add(M),
                g.setXYZ(i, w.x, w.y, w.z),
                g.setXYZ(h, s.x, s.y, s.z),
                g.setXYZ(t, D.x, D.y, D.z));
            }
          else
            for (let Y = 0, k = B.count; Y < k; Y += 3)
              (C.fromBufferAttribute(B, Y + 0),
                E.fromBufferAttribute(B, Y + 1),
                I.fromBufferAttribute(B, Y + 2),
                M.subVectors(I, E),
                G.subVectors(C, E),
                M.cross(G),
                g.setXYZ(Y + 0, M.x, M.y, M.z),
                g.setXYZ(Y + 1, M.x, M.y, M.z),
                g.setXYZ(Y + 2, M.x, M.y, M.z));
          (this.normalizeNormals(), (g.needsUpdate = !0));
        }
      }
      normalizeNormals() {
        let A = this.attributes.normal;
        for (let B = 0, g = A.count; B < g; B++)
          (YB.fromBufferAttribute(A, B), YB.normalize(), A.setXYZ(B, YB.x, YB.y, YB.z));
      }
      toNonIndexed() {
        function A(w, s) {
          let D = w.array,
            M = w.itemSize,
            G = w.normalized,
            Y = new D.constructor(s.length * M),
            k = 0,
            i = 0;
          for (let h = 0, t = s.length; h < t; h++) {
            k = w.isInterleavedBufferAttribute ? s[h] * w.data.stride + w.offset : s[h] * M;
            for (let P = 0; P < M; P++) Y[i++] = D[k++];
          }
          return new wB(Y, M, G);
        }
        if (this.index === null)
          return (console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."), this);
        let B = new qA(),
          g = this.index.array,
          C = this.attributes;
        for (let w in C) {
          let s = A(C[w], g);
          B.setAttribute(w, s);
        }
        let E = this.morphAttributes;
        for (let w in E) {
          let s = [],
            D = E[w];
          for (let M = 0, G = D.length; M < G; M++) {
            let Y = A(D[M], g);
            s.push(Y);
          }
          B.morphAttributes[w] = s;
        }
        B.morphTargetsRelative = this.morphTargetsRelative;
        let I = this.groups;
        for (let w = 0, s = I.length; w < s; w++) {
          let D = I[w];
          B.addGroup(D.start, D.count, D.materialIndex);
        }
        return B;
      }
      toJSON() {
        let A = { metadata: { version: 4.7, type: "BufferGeometry", generator: "BufferGeometry.toJSON" } };
        if (
          ((A.uuid = this.uuid),
          (A.type = this.type),
          this.name !== "" && (A.name = this.name),
          Object.keys(this.userData).length > 0 && (A.userData = this.userData),
          this.parameters !== void 0)
        ) {
          let s = this.parameters;
          for (let D in s) s[D] !== void 0 && (A[D] = s[D]);
          return A;
        }
        A.data = { attributes: {} };
        let B = this.index;
        B !== null && (A.data.index = { type: B.array.constructor.name, array: Array.prototype.slice.call(B.array) });
        let g = this.attributes;
        for (let s in g) {
          let D = g[s];
          A.data.attributes[s] = D.toJSON(A.data);
        }
        let C = {},
          E = !1;
        for (let s in this.morphAttributes) {
          let D = this.morphAttributes[s],
            M = [];
          for (let G = 0, Y = D.length; G < Y; G++) {
            let k = D[G];
            M.push(k.toJSON(A.data));
          }
          M.length > 0 && ((C[s] = M), (E = !0));
        }
        E && ((A.data.morphAttributes = C), (A.data.morphTargetsRelative = this.morphTargetsRelative));
        let I = this.groups;
        I.length > 0 && (A.data.groups = JSON.parse(JSON.stringify(I)));
        let w = this.boundingSphere;
        return (w !== null && (A.data.boundingSphere = w.toJSON()), A);
      }
      clone() {
        return new this.constructor().copy(this);
      }
      copy(A) {
        ((this.index = null),
          (this.attributes = {}),
          (this.morphAttributes = {}),
          (this.groups = []),
          (this.boundingBox = null),
          (this.boundingSphere = null));
        let B = {};
        this.name = A.name;
        let g = A.index;
        g !== null && this.setIndex(g.clone());
        let C = A.attributes;
        for (let D in C) {
          let M = C[D];
          this.setAttribute(D, M.clone(B));
        }
        let E = A.morphAttributes;
        for (let D in E) {
          let M = [],
            G = E[D];
          for (let Y = 0, k = G.length; Y < k; Y++) M.push(G[Y].clone(B));
          this.morphAttributes[D] = M;
        }
        this.morphTargetsRelative = A.morphTargetsRelative;
        let I = A.groups;
        for (let D = 0, M = I.length; D < M; D++) {
          let G = I[D];
          this.addGroup(G.start, G.count, G.materialIndex);
        }
        let w = A.boundingBox;
        w !== null && (this.boundingBox = w.clone());
        let s = A.boundingSphere;
        return (
          s !== null && (this.boundingSphere = s.clone()),
          (this.drawRange.start = A.drawRange.start),
          (this.drawRange.count = A.drawRange.count),
          (this.userData = A.userData),
          this
        );
      }
      dispose() {
        this.dispatchEvent({ type: "dispose" });
      }
    },
    Zs = new nA(),
    xg = new pg(),
    aE = new fB(),
    xs = new c(),
    cE = new c(),
    LE = new c(),
    RE = new c(),
    aw = new c(),
    UE = new c(),
    us = new c(),
    fE = new c(),
    DB = class extends IB {
      constructor(A = new qA(), B = new cQ()) {
        (super(),
          (this.isMesh = !0),
          (this.type = "Mesh"),
          (this.geometry = A),
          (this.material = B),
          (this.morphTargetDictionary = void 0),
          (this.morphTargetInfluences = void 0),
          (this.count = 1),
          this.updateMorphTargets());
      }
      copy(A, B) {
        return (
          super.copy(A, B),
          A.morphTargetInfluences !== void 0 && (this.morphTargetInfluences = A.morphTargetInfluences.slice()),
          A.morphTargetDictionary !== void 0 &&
            (this.morphTargetDictionary = Object.assign({}, A.morphTargetDictionary)),
          (this.material = Array.isArray(A.material) ? A.material.slice() : A.material),
          (this.geometry = A.geometry),
          this
        );
      }
      updateMorphTargets() {
        let A = this.geometry.morphAttributes,
          B = Object.keys(A);
        if (B.length > 0) {
          let g = A[B[0]];
          if (g !== void 0) {
            ((this.morphTargetInfluences = []), (this.morphTargetDictionary = {}));
            for (let C = 0, E = g.length; C < E; C++) {
              let I = g[C].name || String(C);
              (this.morphTargetInfluences.push(0), (this.morphTargetDictionary[I] = C));
            }
          }
        }
      }
      getVertexPosition(A, B) {
        let g = this.geometry,
          C = g.attributes.position,
          E = g.morphAttributes.position,
          I = g.morphTargetsRelative;
        B.fromBufferAttribute(C, A);
        let w = this.morphTargetInfluences;
        if (E && w) {
          UE.set(0, 0, 0);
          for (let s = 0, D = E.length; s < D; s++) {
            let M = w[s],
              G = E[s];
            M !== 0 && (aw.fromBufferAttribute(G, A), I ? UE.addScaledVector(aw, M) : UE.addScaledVector(aw.sub(B), M));
          }
          B.add(UE);
        }
        return B;
      }
      raycast(A, B) {
        let g = this.geometry,
          C = this.material,
          E = this.matrixWorld;
        if (C !== void 0) {
          if (
            (g.boundingSphere === null && g.computeBoundingSphere(),
            aE.copy(g.boundingSphere),
            aE.applyMatrix4(E),
            xg.copy(A.ray).recast(A.near),
            aE.containsPoint(xg.origin) === !1 &&
              (xg.intersectSphere(aE, xs) === null || xg.origin.distanceToSquared(xs) > (A.far - A.near) ** 2))
          )
            return;
          (Zs.copy(E).invert(),
            xg.copy(A.ray).applyMatrix4(Zs),
            (g.boundingBox !== null && xg.intersectsBox(g.boundingBox) === !1) || this._computeIntersections(A, B, xg));
        }
      }
      _computeIntersections(A, B, g) {
        let C,
          E = this.geometry,
          I = this.material,
          w = E.index,
          s = E.attributes.position,
          D = E.attributes.uv,
          M = E.attributes.uv1,
          G = E.attributes.normal,
          Y = E.groups,
          k = E.drawRange;
        if (w !== null)
          if (Array.isArray(I))
            for (let i = 0, h = Y.length; i < h; i++) {
              let t = Y[i],
                P = I[t.materialIndex];
              for (
                let J = Math.max(t.start, k.start),
                  o = Math.min(w.count, Math.min(t.start + t.count, k.start + k.count));
                J < o;
                J += 3
              )
                ((C = bE(this, P, A, g, D, M, G, w.getX(J), w.getX(J + 1), w.getX(J + 2))),
                  C && ((C.faceIndex = Math.floor(J / 3)), (C.face.materialIndex = t.materialIndex), B.push(C)));
            }
          else
            for (let i = Math.max(0, k.start), h = Math.min(w.count, k.start + k.count); i < h; i += 3)
              ((C = bE(this, I, A, g, D, M, G, w.getX(i), w.getX(i + 1), w.getX(i + 2))),
                C && ((C.faceIndex = Math.floor(i / 3)), B.push(C)));
        else if (s !== void 0)
          if (Array.isArray(I))
            for (let i = 0, h = Y.length; i < h; i++) {
              let t = Y[i],
                P = I[t.materialIndex];
              for (
                let J = Math.max(t.start, k.start),
                  o = Math.min(s.count, Math.min(t.start + t.count, k.start + k.count));
                J < o;
                J += 3
              )
                ((C = bE(this, P, A, g, D, M, G, J, J + 1, J + 2)),
                  C && ((C.faceIndex = Math.floor(J / 3)), (C.face.materialIndex = t.materialIndex), B.push(C)));
            }
          else
            for (let i = Math.max(0, k.start), h = Math.min(s.count, k.start + k.count); i < h; i += 3)
              ((C = bE(this, I, A, g, D, M, G, i, i + 1, i + 2)), C && ((C.faceIndex = Math.floor(i / 3)), B.push(C)));
      }
    };
  function bE(Q, A, B, g, C, E, I, w, s, D) {
    (Q.getVertexPosition(w, cE), Q.getVertexPosition(s, LE), Q.getVertexPosition(D, RE));
    let M = (function (G, Y, k, i, h, t, P, J) {
      let o;
      if (
        ((o = Y.side === 1 ? i.intersectTriangle(P, t, h, !0, J) : i.intersectTriangle(h, t, P, Y.side === 0, J)),
        o === null)
      )
        return null;
      (fE.copy(J), fE.applyMatrix4(G.matrixWorld));
      let e = k.ray.origin.distanceTo(fE);
      return e < k.near || e > k.far ? null : { distance: e, point: fE.clone(), object: G };
    })(Q, A, B, g, cE, LE, RE, us);
    if (M) {
      let G = new c();
      (rB.getBarycoord(us, cE, LE, RE, G),
        C && (M.uv = rB.getInterpolatedAttribute(C, w, s, D, G, new CA())),
        E && (M.uv1 = rB.getInterpolatedAttribute(E, w, s, D, G, new CA())),
        I &&
          ((M.normal = rB.getInterpolatedAttribute(I, w, s, D, G, new c())),
          M.normal.dot(g.direction) > 0 && M.normal.multiplyScalar(-1)));
      let Y = { a: w, b: s, c: D, normal: new c(), materialIndex: 0 };
      (rB.getNormal(cE, LE, RE, Y.normal), (M.face = Y), (M.barycoord = G));
    }
    return M;
  }
  var og = class extends qA {
    constructor(A = 1, B = 1, g = 1, C = 1, E = 1, I = 1) {
      (super(),
        (this.type = "BoxGeometry"),
        (this.parameters = { width: A, height: B, depth: g, widthSegments: C, heightSegments: E, depthSegments: I }));
      let w = this;
      ((C = Math.floor(C)), (E = Math.floor(E)), (I = Math.floor(I)));
      let s = [],
        D = [],
        M = [],
        G = [],
        Y = 0,
        k = 0;
      function i(h, t, P, J, o, e, a, L, f, m, b) {
        let Z = e / f,
          x = a / m,
          T = e / 2,
          q = a / 2,
          u = L / 2,
          O = f + 1,
          d = m + 1,
          gA = 0,
          V = 0,
          GA = new c();
        for (let JA = 0; JA < d; JA++) {
          let YA = JA * x - q;
          for (let SA = 0; SA < O; SA++) {
            let _ = SA * Z - T;
            ((GA[h] = _ * J),
              (GA[t] = YA * o),
              (GA[P] = u),
              D.push(GA.x, GA.y, GA.z),
              (GA[h] = 0),
              (GA[t] = 0),
              (GA[P] = L > 0 ? 1 : -1),
              M.push(GA.x, GA.y, GA.z),
              G.push(SA / f),
              G.push(1 - JA / m),
              (gA += 1));
          }
        }
        for (let JA = 0; JA < m; JA++)
          for (let YA = 0; YA < f; YA++) {
            let SA = Y + YA + O * JA,
              _ = Y + YA + O * (JA + 1),
              EA = Y + (YA + 1) + O * (JA + 1),
              QA = Y + (YA + 1) + O * JA;
            (s.push(SA, _, QA), s.push(_, EA, QA), (V += 6));
          }
        (w.addGroup(k, V, b), (k += V), (Y += gA));
      }
      (i("z", "y", "x", -1, -1, g, B, A, I, E, 0),
        i("z", "y", "x", 1, -1, g, B, -A, I, E, 1),
        i("x", "z", "y", 1, 1, A, g, B, C, I, 2),
        i("x", "z", "y", 1, -1, A, g, -B, C, I, 3),
        i("x", "y", "z", 1, -1, A, B, g, C, E, 4),
        i("x", "y", "z", -1, -1, A, B, -g, C, E, 5),
        this.setIndex(s),
        this.setAttribute("position", new FA(D, 3)),
        this.setAttribute("normal", new FA(M, 3)),
        this.setAttribute("uv", new FA(G, 2)));
    }
    copy(A) {
      return (super.copy(A), (this.parameters = Object.assign({}, A.parameters)), this);
    }
    static fromJSON(A) {
      return new og(A.width, A.height, A.depth, A.widthSegments, A.heightSegments, A.depthSegments);
    }
  };
  function QC(Q) {
    let A = {};
    for (let B in Q) {
      A[B] = {};
      for (let g in Q[B]) {
        let C = Q[B][g];
        C &&
        (C.isColor ||
          C.isMatrix3 ||
          C.isMatrix4 ||
          C.isVector2 ||
          C.isVector3 ||
          C.isVector4 ||
          C.isTexture ||
          C.isQuaternion)
          ? C.isRenderTargetTexture
            ? (console.warn(
                "UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().",
              ),
              (A[B][g] = null))
            : (A[B][g] = C.clone())
          : Array.isArray(C)
            ? (A[B][g] = C.slice())
            : (A[B][g] = C);
      }
    }
    return A;
  }
  function SB(Q) {
    let A = {};
    for (let B = 0; B < Q.length; B++) {
      let g = QC(Q[B]);
      for (let C in g) A[C] = g[C];
    }
    return A;
  }
  function lD(Q) {
    let A = Q.getRenderTarget();
    return A === null ? Q.outputColorSpace : A.isXRRenderTarget === !0 ? A.texture.colorSpace : uA.workingColorSpace;
  }
  var gG = { clone: QC, merge: SB },
    JB = class extends Wg {
      constructor(A) {
        (super(),
          (this.isShaderMaterial = !0),
          (this.type = "ShaderMaterial"),
          (this.defines = {}),
          (this.uniforms = {}),
          (this.uniformsGroups = []),
          (this.vertexShader = `void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`),
          (this.fragmentShader = `void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`),
          (this.linewidth = 1),
          (this.wireframe = !1),
          (this.wireframeLinewidth = 1),
          (this.fog = !1),
          (this.lights = !1),
          (this.clipping = !1),
          (this.forceSinglePass = !0),
          (this.extensions = { clipCullDistance: !1, multiDraw: !1 }),
          (this.defaultAttributeValues = { color: [1, 1, 1], uv: [0, 0], uv1: [0, 0] }),
          (this.index0AttributeName = void 0),
          (this.uniformsNeedUpdate = !1),
          (this.glslVersion = null),
          A !== void 0 && this.setValues(A));
      }
      copy(A) {
        return (
          super.copy(A),
          (this.fragmentShader = A.fragmentShader),
          (this.vertexShader = A.vertexShader),
          (this.uniforms = QC(A.uniforms)),
          (this.uniformsGroups = (function (B) {
            let g = [];
            for (let C = 0; C < B.length; C++) g.push(B[C].clone());
            return g;
          })(A.uniformsGroups)),
          (this.defines = Object.assign({}, A.defines)),
          (this.wireframe = A.wireframe),
          (this.wireframeLinewidth = A.wireframeLinewidth),
          (this.fog = A.fog),
          (this.lights = A.lights),
          (this.clipping = A.clipping),
          (this.extensions = Object.assign({}, A.extensions)),
          (this.glslVersion = A.glslVersion),
          this
        );
      }
      toJSON(A) {
        let B = super.toJSON(A);
        ((B.glslVersion = this.glslVersion), (B.uniforms = {}));
        for (let C in this.uniforms) {
          let E = this.uniforms[C].value;
          E && E.isTexture
            ? (B.uniforms[C] = { type: "t", value: E.toJSON(A).uuid })
            : E && E.isColor
              ? (B.uniforms[C] = { type: "c", value: E.getHex() })
              : E && E.isVector2
                ? (B.uniforms[C] = { type: "v2", value: E.toArray() })
                : E && E.isVector3
                  ? (B.uniforms[C] = { type: "v3", value: E.toArray() })
                  : E && E.isVector4
                    ? (B.uniforms[C] = { type: "v4", value: E.toArray() })
                    : E && E.isMatrix3
                      ? (B.uniforms[C] = { type: "m3", value: E.toArray() })
                      : E && E.isMatrix4
                        ? (B.uniforms[C] = { type: "m4", value: E.toArray() })
                        : (B.uniforms[C] = { value: E });
        }
        (Object.keys(this.defines).length > 0 && (B.defines = this.defines),
          (B.vertexShader = this.vertexShader),
          (B.fragmentShader = this.fragmentShader),
          (B.lights = this.lights),
          (B.clipping = this.clipping));
        let g = {};
        for (let C in this.extensions) this.extensions[C] === !0 && (g[C] = !0);
        return (Object.keys(g).length > 0 && (B.extensions = g), B);
      }
    },
    RC = class extends IB {
      constructor() {
        (super(),
          (this.isCamera = !0),
          (this.type = "Camera"),
          (this.matrixWorldInverse = new nA()),
          (this.projectionMatrix = new nA()),
          (this.projectionMatrixInverse = new nA()),
          (this.coordinateSystem = hg),
          (this._reversedDepth = !1));
      }
      get reversedDepth() {
        return this._reversedDepth;
      }
      copy(A, B) {
        return (
          super.copy(A, B),
          this.matrixWorldInverse.copy(A.matrixWorldInverse),
          this.projectionMatrix.copy(A.projectionMatrix),
          this.projectionMatrixInverse.copy(A.projectionMatrixInverse),
          (this.coordinateSystem = A.coordinateSystem),
          this
        );
      }
      getWorldDirection(A) {
        return super.getWorldDirection(A).negate();
      }
      updateMatrixWorld(A) {
        (super.updateMatrixWorld(A), this.matrixWorldInverse.copy(this.matrixWorld).invert());
      }
      updateWorldMatrix(A, B) {
        (super.updateWorldMatrix(A, B), this.matrixWorldInverse.copy(this.matrixWorld).invert());
      }
      clone() {
        return new this.constructor().copy(this);
      }
    },
    Rg = new c(),
    zs = new CA(),
    Hs = new CA(),
    aB = class extends RC {
      constructor(A = 50, B = 1, g = 0.1, C = 2e3) {
        (super(),
          (this.isPerspectiveCamera = !0),
          (this.type = "PerspectiveCamera"),
          (this.fov = A),
          (this.zoom = 1),
          (this.near = g),
          (this.far = C),
          (this.focus = 10),
          (this.aspect = B),
          (this.view = null),
          (this.filmGauge = 35),
          (this.filmOffset = 0),
          this.updateProjectionMatrix());
      }
      copy(A, B) {
        return (
          super.copy(A, B),
          (this.fov = A.fov),
          (this.zoom = A.zoom),
          (this.near = A.near),
          (this.far = A.far),
          (this.focus = A.focus),
          (this.aspect = A.aspect),
          (this.view = A.view === null ? null : Object.assign({}, A.view)),
          (this.filmGauge = A.filmGauge),
          (this.filmOffset = A.filmOffset),
          this
        );
      }
      setFocalLength(A) {
        let B = (0.5 * this.getFilmHeight()) / A;
        ((this.fov = 2 * qE * Math.atan(B)), this.updateProjectionMatrix());
      }
      getFocalLength() {
        let A = Math.tan(0.5 * HE * this.fov);
        return (0.5 * this.getFilmHeight()) / A;
      }
      getEffectiveFOV() {
        return 2 * qE * Math.atan(Math.tan(0.5 * HE * this.fov) / this.zoom);
      }
      getFilmWidth() {
        return this.filmGauge * Math.min(this.aspect, 1);
      }
      getFilmHeight() {
        return this.filmGauge / Math.max(this.aspect, 1);
      }
      getViewBounds(A, B, g) {
        (Rg.set(-1, -1, 0.5).applyMatrix4(this.projectionMatrixInverse),
          B.set(Rg.x, Rg.y).multiplyScalar(-A / Rg.z),
          Rg.set(1, 1, 0.5).applyMatrix4(this.projectionMatrixInverse),
          g.set(Rg.x, Rg.y).multiplyScalar(-A / Rg.z));
      }
      getViewSize(A, B) {
        return (this.getViewBounds(A, zs, Hs), B.subVectors(Hs, zs));
      }
      setViewOffset(A, B, g, C, E, I) {
        ((this.aspect = A / B),
          this.view === null &&
            (this.view = { enabled: !0, fullWidth: 1, fullHeight: 1, offsetX: 0, offsetY: 0, width: 1, height: 1 }),
          (this.view.enabled = !0),
          (this.view.fullWidth = A),
          (this.view.fullHeight = B),
          (this.view.offsetX = g),
          (this.view.offsetY = C),
          (this.view.width = E),
          (this.view.height = I),
          this.updateProjectionMatrix());
      }
      clearViewOffset() {
        (this.view !== null && (this.view.enabled = !1), this.updateProjectionMatrix());
      }
      updateProjectionMatrix() {
        let A = this.near,
          B = (A * Math.tan(0.5 * HE * this.fov)) / this.zoom,
          g = 2 * B,
          C = this.aspect * g,
          E = -0.5 * C,
          I = this.view;
        if (this.view !== null && this.view.enabled) {
          let s = I.fullWidth,
            D = I.fullHeight;
          ((E += (I.offsetX * C) / s), (B -= (I.offsetY * g) / D), (C *= I.width / s), (g *= I.height / D));
        }
        let w = this.filmOffset;
        (w !== 0 && (E += (A * w) / this.getFilmWidth()),
          this.projectionMatrix.makePerspective(
            E,
            E + C,
            B,
            B - g,
            A,
            this.far,
            this.coordinateSystem,
            this.reversedDepth,
          ),
          this.projectionMatrixInverse.copy(this.projectionMatrix).invert());
      }
      toJSON(A) {
        let B = super.toJSON(A);
        return (
          (B.object.fov = this.fov),
          (B.object.zoom = this.zoom),
          (B.object.near = this.near),
          (B.object.far = this.far),
          (B.object.focus = this.focus),
          (B.object.aspect = this.aspect),
          this.view !== null && (B.object.view = Object.assign({}, this.view)),
          (B.object.filmGauge = this.filmGauge),
          (B.object.filmOffset = this.filmOffset),
          B
        );
      }
    },
    SC = -90,
    $E = class extends IB {
      constructor(A, B, g) {
        (super(),
          (this.type = "CubeCamera"),
          (this.renderTarget = g),
          (this.coordinateSystem = null),
          (this.activeMipmapLevel = 0));
        let C = new aB(SC, 1, A, B);
        ((C.layers = this.layers), this.add(C));
        let E = new aB(SC, 1, A, B);
        ((E.layers = this.layers), this.add(E));
        let I = new aB(SC, 1, A, B);
        ((I.layers = this.layers), this.add(I));
        let w = new aB(SC, 1, A, B);
        ((w.layers = this.layers), this.add(w));
        let s = new aB(SC, 1, A, B);
        ((s.layers = this.layers), this.add(s));
        let D = new aB(SC, 1, A, B);
        ((D.layers = this.layers), this.add(D));
      }
      updateCoordinateSystem() {
        let A = this.coordinateSystem,
          B = this.children.concat(),
          [g, C, E, I, w, s] = B;
        for (let D of B) this.remove(D);
        if (A === hg)
          (g.up.set(0, 1, 0),
            g.lookAt(1, 0, 0),
            C.up.set(0, 1, 0),
            C.lookAt(-1, 0, 0),
            E.up.set(0, 0, -1),
            E.lookAt(0, 1, 0),
            I.up.set(0, 0, 1),
            I.lookAt(0, -1, 0),
            w.up.set(0, 1, 0),
            w.lookAt(0, 0, 1),
            s.up.set(0, 1, 0),
            s.lookAt(0, 0, -1));
        else {
          if (A !== nQ) throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: " + A);
          (g.up.set(0, -1, 0),
            g.lookAt(-1, 0, 0),
            C.up.set(0, -1, 0),
            C.lookAt(1, 0, 0),
            E.up.set(0, 0, 1),
            E.lookAt(0, 1, 0),
            I.up.set(0, 0, -1),
            I.lookAt(0, -1, 0),
            w.up.set(0, -1, 0),
            w.lookAt(0, 0, 1),
            s.up.set(0, -1, 0),
            s.lookAt(0, 0, -1));
        }
        for (let D of B) (this.add(D), D.updateMatrixWorld());
      }
      update(A, B) {
        this.parent === null && this.updateMatrixWorld();
        let { renderTarget: g, activeMipmapLevel: C } = this;
        this.coordinateSystem !== A.coordinateSystem &&
          ((this.coordinateSystem = A.coordinateSystem), this.updateCoordinateSystem());
        let [E, I, w, s, D, M] = this.children,
          G = A.getRenderTarget(),
          Y = A.getActiveCubeFace(),
          k = A.getActiveMipmapLevel(),
          i = A.xr.enabled;
        A.xr.enabled = !1;
        let h = g.texture.generateMipmaps;
        ((g.texture.generateMipmaps = !1),
          A.setRenderTarget(g, 0, C),
          A.render(B, E),
          A.setRenderTarget(g, 1, C),
          A.render(B, I),
          A.setRenderTarget(g, 2, C),
          A.render(B, w),
          A.setRenderTarget(g, 3, C),
          A.render(B, s),
          A.setRenderTarget(g, 4, C),
          A.render(B, D),
          (g.texture.generateMipmaps = h),
          A.setRenderTarget(g, 5, C),
          A.render(B, M),
          A.setRenderTarget(G, Y, k),
          (A.xr.enabled = i),
          (g.texture.needsPMREMUpdate = !0));
      }
    },
    UQ = class extends EB {
      constructor(A = [], B = 301, g, C, E, I, w, s, D, M) {
        (super(A, B, g, C, E, I, w, s, D, M), (this.isCubeTexture = !0), (this.flipY = !1));
      }
      get images() {
        return this.image;
      }
      set images(A) {
        this.image = A;
      }
    },
    AI = class extends Cg {
      constructor(A = 1, B = {}) {
        (super(A, A, B), (this.isWebGLCubeRenderTarget = !0));
        let g = { width: A, height: A, depth: 1 },
          C = [g, g, g, g, g, g];
        ((this.texture = new UQ(C)), this._setTextureOptions(B), (this.texture.isRenderTargetTexture = !0));
      }
      fromEquirectangularTexture(A, B) {
        ((this.texture.type = B.type),
          (this.texture.colorSpace = B.colorSpace),
          (this.texture.generateMipmaps = B.generateMipmaps),
          (this.texture.minFilter = B.minFilter),
          (this.texture.magFilter = B.magFilter));
        let g = {
            uniforms: { tEquirect: { value: null } },
            vertexShader: `

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,
            fragmentShader: `

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`,
          },
          C = new og(5, 5, 5),
          E = new JB({
            name: "CubemapFromEquirect",
            uniforms: QC(g.uniforms),
            vertexShader: g.vertexShader,
            fragmentShader: g.fragmentShader,
            side: 1,
            blending: 0,
          });
        E.uniforms.tEquirect.value = B;
        let I = new DB(C, E),
          w = B.minFilter;
        return (
          B.minFilter === AC && (B.minFilter = gg),
          new $E(1, 10, this).update(A, I),
          (B.minFilter = w),
          I.geometry.dispose(),
          I.material.dispose(),
          this
        );
      }
      clear(A, B = !0, g = !0, C = !0) {
        let E = A.getRenderTarget();
        for (let I = 0; I < 6; I++) (A.setRenderTarget(this, I), A.clear(B, g, C));
        A.setRenderTarget(E);
      }
    },
    ig = class extends IB {
      constructor() {
        (super(), (this.isGroup = !0), (this.type = "Group"));
      }
    },
    iY = { type: "move" },
    UC = class {
      constructor() {
        ((this._targetRay = null), (this._grip = null), (this._hand = null));
      }
      getHandSpace() {
        return (
          this._hand === null &&
            ((this._hand = new ig()),
            (this._hand.matrixAutoUpdate = !1),
            (this._hand.visible = !1),
            (this._hand.joints = {}),
            (this._hand.inputState = { pinching: !1 })),
          this._hand
        );
      }
      getTargetRaySpace() {
        return (
          this._targetRay === null &&
            ((this._targetRay = new ig()),
            (this._targetRay.matrixAutoUpdate = !1),
            (this._targetRay.visible = !1),
            (this._targetRay.hasLinearVelocity = !1),
            (this._targetRay.linearVelocity = new c()),
            (this._targetRay.hasAngularVelocity = !1),
            (this._targetRay.angularVelocity = new c())),
          this._targetRay
        );
      }
      getGripSpace() {
        return (
          this._grip === null &&
            ((this._grip = new ig()),
            (this._grip.matrixAutoUpdate = !1),
            (this._grip.visible = !1),
            (this._grip.hasLinearVelocity = !1),
            (this._grip.linearVelocity = new c()),
            (this._grip.hasAngularVelocity = !1),
            (this._grip.angularVelocity = new c())),
          this._grip
        );
      }
      dispatchEvent(A) {
        return (
          this._targetRay !== null && this._targetRay.dispatchEvent(A),
          this._grip !== null && this._grip.dispatchEvent(A),
          this._hand !== null && this._hand.dispatchEvent(A),
          this
        );
      }
      connect(A) {
        if (A && A.hand) {
          let B = this._hand;
          if (B) for (let g of A.hand.values()) this._getHandJoint(B, g);
        }
        return (this.dispatchEvent({ type: "connected", data: A }), this);
      }
      disconnect(A) {
        return (
          this.dispatchEvent({ type: "disconnected", data: A }),
          this._targetRay !== null && (this._targetRay.visible = !1),
          this._grip !== null && (this._grip.visible = !1),
          this._hand !== null && (this._hand.visible = !1),
          this
        );
      }
      update(A, B, g) {
        let C = null,
          E = null,
          I = null,
          w = this._targetRay,
          s = this._grip,
          D = this._hand;
        if (A && B.session.visibilityState !== "visible-blurred") {
          if (D && A.hand) {
            I = !0;
            for (let h of A.hand.values()) {
              let t = B.getJointPose(h, g),
                P = this._getHandJoint(D, h);
              (t !== null &&
                (P.matrix.fromArray(t.transform.matrix),
                P.matrix.decompose(P.position, P.rotation, P.scale),
                (P.matrixWorldNeedsUpdate = !0),
                (P.jointRadius = t.radius)),
                (P.visible = t !== null));
            }
            let M = D.joints["index-finger-tip"],
              G = D.joints["thumb-tip"],
              Y = M.position.distanceTo(G.position),
              k = 0.02,
              i = 0.005;
            D.inputState.pinching && Y > k + i
              ? ((D.inputState.pinching = !1),
                this.dispatchEvent({ type: "pinchend", handedness: A.handedness, target: this }))
              : !D.inputState.pinching &&
                Y <= k - i &&
                ((D.inputState.pinching = !0),
                this.dispatchEvent({ type: "pinchstart", handedness: A.handedness, target: this }));
          } else
            s !== null &&
              A.gripSpace &&
              ((E = B.getPose(A.gripSpace, g)),
              E !== null &&
                (s.matrix.fromArray(E.transform.matrix),
                s.matrix.decompose(s.position, s.rotation, s.scale),
                (s.matrixWorldNeedsUpdate = !0),
                E.linearVelocity
                  ? ((s.hasLinearVelocity = !0), s.linearVelocity.copy(E.linearVelocity))
                  : (s.hasLinearVelocity = !1),
                E.angularVelocity
                  ? ((s.hasAngularVelocity = !0), s.angularVelocity.copy(E.angularVelocity))
                  : (s.hasAngularVelocity = !1)));
          w !== null &&
            ((C = B.getPose(A.targetRaySpace, g)),
            C === null && E !== null && (C = E),
            C !== null &&
              (w.matrix.fromArray(C.transform.matrix),
              w.matrix.decompose(w.position, w.rotation, w.scale),
              (w.matrixWorldNeedsUpdate = !0),
              C.linearVelocity
                ? ((w.hasLinearVelocity = !0), w.linearVelocity.copy(C.linearVelocity))
                : (w.hasLinearVelocity = !1),
              C.angularVelocity
                ? ((w.hasAngularVelocity = !0), w.angularVelocity.copy(C.angularVelocity))
                : (w.hasAngularVelocity = !1),
              this.dispatchEvent(iY)));
        }
        return (
          w !== null && (w.visible = C !== null),
          s !== null && (s.visible = E !== null),
          D !== null && (D.visible = I !== null),
          this
        );
      }
      _getHandJoint(A, B) {
        if (A.joints[B.jointName] === void 0) {
          let g = new ig();
          ((g.matrixAutoUpdate = !1), (g.visible = !1), (A.joints[B.jointName] = g), A.add(g));
        }
        return A.joints[B.jointName];
      }
    };
  var fQ = class extends IB {
    constructor() {
      (super(),
        (this.isScene = !0),
        (this.type = "Scene"),
        (this.background = null),
        (this.environment = null),
        (this.fog = null),
        (this.backgroundBlurriness = 0),
        (this.backgroundIntensity = 1),
        (this.backgroundRotation = new mB()),
        (this.environmentIntensity = 1),
        (this.environmentRotation = new mB()),
        (this.overrideMaterial = null),
        typeof __THREE_DEVTOOLS__ < "u" &&
          __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe", { detail: this })));
    }
    copy(A, B) {
      return (
        super.copy(A, B),
        A.background !== null && (this.background = A.background.clone()),
        A.environment !== null && (this.environment = A.environment.clone()),
        A.fog !== null && (this.fog = A.fog.clone()),
        (this.backgroundBlurriness = A.backgroundBlurriness),
        (this.backgroundIntensity = A.backgroundIntensity),
        this.backgroundRotation.copy(A.backgroundRotation),
        (this.environmentIntensity = A.environmentIntensity),
        this.environmentRotation.copy(A.environmentRotation),
        A.overrideMaterial !== null && (this.overrideMaterial = A.overrideMaterial.clone()),
        (this.matrixAutoUpdate = A.matrixAutoUpdate),
        this
      );
    }
    toJSON(A) {
      let B = super.toJSON(A);
      return (
        this.fog !== null && (B.object.fog = this.fog.toJSON()),
        this.backgroundBlurriness > 0 && (B.object.backgroundBlurriness = this.backgroundBlurriness),
        this.backgroundIntensity !== 1 && (B.object.backgroundIntensity = this.backgroundIntensity),
        (B.object.backgroundRotation = this.backgroundRotation.toArray()),
        this.environmentIntensity !== 1 && (B.object.environmentIntensity = this.environmentIntensity),
        (B.object.environmentRotation = this.environmentRotation.toArray()),
        B
      );
    }
  };
  var Ft = new c();
  var at = new c(),
    ct = new c(),
    Lt = new c(),
    Rt = new CA(),
    Ut = new CA(),
    ft = new nA(),
    bt = new c(),
    jt = new c(),
    lt = new c(),
    Tt = new CA(),
    mt = new CA(),
    yt = new CA();
  var Kt = new c(),
    Nt = new c();
  var ps = new c(),
    Ws = new VA(),
    Os = new VA(),
    PY = new c(),
    Vs = new nA(),
    jE = new c(),
    cw = new fB(),
    qs = new nA(),
    Lw = new pg(),
    bQ = class extends DB {
      constructor(A, B) {
        (super(A, B),
          (this.isSkinnedMesh = !0),
          (this.type = "SkinnedMesh"),
          (this.bindMode = Tw),
          (this.bindMatrix = new nA()),
          (this.bindMatrixInverse = new nA()),
          (this.boundingBox = null),
          (this.boundingSphere = null));
      }
      computeBoundingBox() {
        let A = this.geometry;
        (this.boundingBox === null && (this.boundingBox = new UB()), this.boundingBox.makeEmpty());
        let B = A.getAttribute("position");
        for (let g = 0; g < B.count; g++) (this.getVertexPosition(g, jE), this.boundingBox.expandByPoint(jE));
      }
      computeBoundingSphere() {
        let A = this.geometry;
        (this.boundingSphere === null && (this.boundingSphere = new fB()), this.boundingSphere.makeEmpty());
        let B = A.getAttribute("position");
        for (let g = 0; g < B.count; g++) (this.getVertexPosition(g, jE), this.boundingSphere.expandByPoint(jE));
      }
      copy(A, B) {
        return (
          super.copy(A, B),
          (this.bindMode = A.bindMode),
          this.bindMatrix.copy(A.bindMatrix),
          this.bindMatrixInverse.copy(A.bindMatrixInverse),
          (this.skeleton = A.skeleton),
          A.boundingBox !== null && (this.boundingBox = A.boundingBox.clone()),
          A.boundingSphere !== null && (this.boundingSphere = A.boundingSphere.clone()),
          this
        );
      }
      raycast(A, B) {
        let g = this.material,
          C = this.matrixWorld;
        g !== void 0 &&
          (this.boundingSphere === null && this.computeBoundingSphere(),
          cw.copy(this.boundingSphere),
          cw.applyMatrix4(C),
          A.ray.intersectsSphere(cw) !== !1 &&
            (qs.copy(C).invert(),
            Lw.copy(A.ray).applyMatrix4(qs),
            (this.boundingBox !== null && Lw.intersectsBox(this.boundingBox) === !1) ||
              this._computeIntersections(A, B, Lw)));
      }
      getVertexPosition(A, B) {
        return (super.getVertexPosition(A, B), this.applyBoneTransform(A, B), B);
      }
      bind(A, B) {
        ((this.skeleton = A),
          B === void 0 && (this.updateMatrixWorld(!0), this.skeleton.calculateInverses(), (B = this.matrixWorld)),
          this.bindMatrix.copy(B),
          this.bindMatrixInverse.copy(B).invert());
      }
      pose() {
        this.skeleton.pose();
      }
      normalizeSkinWeights() {
        let A = new VA(),
          B = this.geometry.attributes.skinWeight;
        for (let g = 0, C = B.count; g < C; g++) {
          A.fromBufferAttribute(B, g);
          let E = 1 / A.manhattanLength();
          (E !== 1 / 0 ? A.multiplyScalar(E) : A.set(1, 0, 0, 0), B.setXYZW(g, A.x, A.y, A.z, A.w));
        }
      }
      updateMatrixWorld(A) {
        (super.updateMatrixWorld(A),
          this.bindMode === Tw
            ? this.bindMatrixInverse.copy(this.matrixWorld).invert()
            : this.bindMode === KM
              ? this.bindMatrixInverse.copy(this.bindMatrix).invert()
              : console.warn("THREE.SkinnedMesh: Unrecognized bindMode: " + this.bindMode));
      }
      applyBoneTransform(A, B) {
        let g = this.skeleton,
          C = this.geometry;
        (Ws.fromBufferAttribute(C.attributes.skinIndex, A),
          Os.fromBufferAttribute(C.attributes.skinWeight, A),
          ps.copy(B).applyMatrix4(this.bindMatrix),
          B.set(0, 0, 0));
        for (let E = 0; E < 4; E++) {
          let I = Os.getComponent(E);
          if (I !== 0) {
            let w = Ws.getComponent(E);
            (Vs.multiplyMatrices(g.bones[w].matrixWorld, g.boneInverses[w]),
              B.addScaledVector(PY.copy(ps).applyMatrix4(Vs), I));
          }
        }
        return B.applyMatrix4(this.bindMatrixInverse);
      }
    },
    Og = class extends IB {
      constructor() {
        (super(), (this.isBone = !0), (this.type = "Bone"));
      }
    },
    jQ = class extends EB {
      constructor(A = null, B = 1, g = 1, C, E, I, w, s, D = 1003, M = 1003, G, Y) {
        (super(null, I, w, s, D, M, C, E, G, Y),
          (this.isDataTexture = !0),
          (this.image = { data: A, width: B, height: g }),
          (this.generateMipmaps = !1),
          (this.flipY = !1),
          (this.unpackAlignment = 1));
      }
    },
    ds = new nA(),
    hY = new nA(),
    Vg = class {
      constructor(A = [], B = []) {
        ((this.uuid = CC()),
          (this.bones = A.slice(0)),
          (this.boneInverses = B),
          (this.boneMatrices = null),
          (this.boneTexture = null),
          this.init());
      }
      init() {
        let A = this.bones,
          B = this.boneInverses;
        if (((this.boneMatrices = new Float32Array(16 * A.length)), B.length === 0)) this.calculateInverses();
        else if (A.length !== B.length) {
          (console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),
            (this.boneInverses = []));
          for (let g = 0, C = this.bones.length; g < C; g++) this.boneInverses.push(new nA());
        }
      }
      calculateInverses() {
        this.boneInverses.length = 0;
        for (let A = 0, B = this.bones.length; A < B; A++) {
          let g = new nA();
          (this.bones[A] && g.copy(this.bones[A].matrixWorld).invert(), this.boneInverses.push(g));
        }
      }
      pose() {
        for (let A = 0, B = this.bones.length; A < B; A++) {
          let g = this.bones[A];
          g && g.matrixWorld.copy(this.boneInverses[A]).invert();
        }
        for (let A = 0, B = this.bones.length; A < B; A++) {
          let g = this.bones[A];
          g &&
            (g.parent && g.parent.isBone
              ? (g.matrix.copy(g.parent.matrixWorld).invert(), g.matrix.multiply(g.matrixWorld))
              : g.matrix.copy(g.matrixWorld),
            g.matrix.decompose(g.position, g.quaternion, g.scale));
        }
      }
      update() {
        let A = this.bones,
          B = this.boneInverses,
          g = this.boneMatrices,
          C = this.boneTexture;
        for (let E = 0, I = A.length; E < I; E++) {
          let w = A[E] ? A[E].matrixWorld : hY;
          (ds.multiplyMatrices(w, B[E]), ds.toArray(g, 16 * E));
        }
        C !== null && (C.needsUpdate = !0);
      }
      clone() {
        return new Vg(this.bones, this.boneInverses);
      }
      computeBoneTexture() {
        let A = Math.sqrt(4 * this.bones.length);
        ((A = 4 * Math.ceil(A / 4)), (A = Math.max(A, 4)));
        let B = new Float32Array(A * A * 4);
        B.set(this.boneMatrices);
        let g = new jQ(B, A, A, KB, yB);
        return ((g.needsUpdate = !0), (this.boneMatrices = B), (this.boneTexture = g), this);
      }
      getBoneByName(A) {
        for (let B = 0, g = this.bones.length; B < g; B++) {
          let C = this.bones[B];
          if (C.name === A) return C;
        }
      }
      dispose() {
        this.boneTexture !== null && (this.boneTexture.dispose(), (this.boneTexture = null));
      }
      fromJSON(A, B) {
        this.uuid = A.uuid;
        for (let g = 0, C = A.bones.length; g < C; g++) {
          let E = A.bones[g],
            I = B[E];
          (I === void 0 && (console.warn("THREE.Skeleton: No bone found with UUID:", E), (I = new Og())),
            this.bones.push(I),
            this.boneInverses.push(new nA().fromArray(A.boneInverses[g])));
        }
        return (this.init(), this);
      }
      toJSON() {
        let A = {
          metadata: { version: 4.7, type: "Skeleton", generator: "Skeleton.toJSON" },
          bones: [],
          boneInverses: [],
        };
        A.uuid = this.uuid;
        let B = this.bones,
          g = this.boneInverses;
        for (let C = 0, E = B.length; C < E; C++) {
          let I = B[C];
          A.bones.push(I.uuid);
          let w = g[C];
          A.boneInverses.push(w.toArray());
        }
        return A;
      }
    },
    lQ = class extends wB {
      constructor(A, B, g, C = 1) {
        (super(A, B, g), (this.isInstancedBufferAttribute = !0), (this.meshPerAttribute = C));
      }
      copy(A) {
        return (super.copy(A), (this.meshPerAttribute = A.meshPerAttribute), this);
      }
      toJSON() {
        let A = super.toJSON();
        return ((A.meshPerAttribute = this.meshPerAttribute), (A.isInstancedBufferAttribute = !0), A);
      }
    },
    eC = new nA(),
    Xs = new nA(),
    lE = [],
    _s = new UB(),
    JY = new nA(),
    hQ = new DB(),
    JQ = new fB(),
    TQ = class extends DB {
      constructor(A, B, g) {
        (super(A, B),
          (this.isInstancedMesh = !0),
          (this.instanceMatrix = new lQ(new Float32Array(16 * g), 16)),
          (this.instanceColor = null),
          (this.morphTexture = null),
          (this.count = g),
          (this.boundingBox = null),
          (this.boundingSphere = null));
        for (let C = 0; C < g; C++) this.setMatrixAt(C, JY);
      }
      computeBoundingBox() {
        let A = this.geometry,
          B = this.count;
        (this.boundingBox === null && (this.boundingBox = new UB()),
          A.boundingBox === null && A.computeBoundingBox(),
          this.boundingBox.makeEmpty());
        for (let g = 0; g < B; g++)
          (this.getMatrixAt(g, eC), _s.copy(A.boundingBox).applyMatrix4(eC), this.boundingBox.union(_s));
      }
      computeBoundingSphere() {
        let A = this.geometry,
          B = this.count;
        (this.boundingSphere === null && (this.boundingSphere = new fB()),
          A.boundingSphere === null && A.computeBoundingSphere(),
          this.boundingSphere.makeEmpty());
        for (let g = 0; g < B; g++)
          (this.getMatrixAt(g, eC), JQ.copy(A.boundingSphere).applyMatrix4(eC), this.boundingSphere.union(JQ));
      }
      copy(A, B) {
        return (
          super.copy(A, B),
          this.instanceMatrix.copy(A.instanceMatrix),
          A.morphTexture !== null && (this.morphTexture = A.morphTexture.clone()),
          A.instanceColor !== null && (this.instanceColor = A.instanceColor.clone()),
          (this.count = A.count),
          A.boundingBox !== null && (this.boundingBox = A.boundingBox.clone()),
          A.boundingSphere !== null && (this.boundingSphere = A.boundingSphere.clone()),
          this
        );
      }
      getColorAt(A, B) {
        B.fromArray(this.instanceColor.array, 3 * A);
      }
      getMatrixAt(A, B) {
        B.fromArray(this.instanceMatrix.array, 16 * A);
      }
      getMorphAt(A, B) {
        let g = B.morphTargetInfluences,
          C = this.morphTexture.source.data.data,
          E = A * (g.length + 1) + 1;
        for (let I = 0; I < g.length; I++) g[I] = C[E + I];
      }
      raycast(A, B) {
        let g = this.matrixWorld,
          C = this.count;
        if (
          ((hQ.geometry = this.geometry),
          (hQ.material = this.material),
          hQ.material !== void 0 &&
            (this.boundingSphere === null && this.computeBoundingSphere(),
            JQ.copy(this.boundingSphere),
            JQ.applyMatrix4(g),
            A.ray.intersectsSphere(JQ) !== !1))
        )
          for (let E = 0; E < C; E++) {
            (this.getMatrixAt(E, eC), Xs.multiplyMatrices(g, eC), (hQ.matrixWorld = Xs), hQ.raycast(A, lE));
            for (let I = 0, w = lE.length; I < w; I++) {
              let s = lE[I];
              ((s.instanceId = E), (s.object = this), B.push(s));
            }
            lE.length = 0;
          }
      }
      setColorAt(A, B) {
        (this.instanceColor === null &&
          (this.instanceColor = new lQ(new Float32Array(3 * this.instanceMatrix.count).fill(1), 3)),
          B.toArray(this.instanceColor.array, 3 * A));
      }
      setMatrixAt(A, B) {
        B.toArray(this.instanceMatrix.array, 16 * A);
      }
      setMorphAt(A, B) {
        let g = B.morphTargetInfluences,
          C = g.length + 1;
        this.morphTexture === null &&
          (this.morphTexture = new jQ(new Float32Array(C * this.count), C, this.count, lI, yB));
        let E = this.morphTexture.source.data.data,
          I = 0;
        for (let D = 0; D < g.length; D++) I += g[D];
        let w = this.geometry.morphTargetsRelative ? 1 : 1 - I,
          s = C * A;
        ((E[s] = w), E.set(g, s + 1));
      }
      updateMorphTargets() {}
      dispose() {
        (this.dispatchEvent({ type: "dispose" }),
          this.morphTexture !== null && (this.morphTexture.dispose(), (this.morphTexture = null)));
      }
    },
    Rw = new c(),
    oY = new c(),
    SY = new RA(),
    Ag = class {
      constructor(A = new c(1, 0, 0), B = 0) {
        ((this.isPlane = !0), (this.normal = A), (this.constant = B));
      }
      set(A, B) {
        return (this.normal.copy(A), (this.constant = B), this);
      }
      setComponents(A, B, g, C) {
        return (this.normal.set(A, B, g), (this.constant = C), this);
      }
      setFromNormalAndCoplanarPoint(A, B) {
        return (this.normal.copy(A), (this.constant = -B.dot(this.normal)), this);
      }
      setFromCoplanarPoints(A, B, g) {
        let C = Rw.subVectors(g, B).cross(oY.subVectors(A, B)).normalize();
        return (this.setFromNormalAndCoplanarPoint(C, A), this);
      }
      copy(A) {
        return (this.normal.copy(A.normal), (this.constant = A.constant), this);
      }
      normalize() {
        let A = 1 / this.normal.length();
        return (this.normal.multiplyScalar(A), (this.constant *= A), this);
      }
      negate() {
        return ((this.constant *= -1), this.normal.negate(), this);
      }
      distanceToPoint(A) {
        return this.normal.dot(A) + this.constant;
      }
      distanceToSphere(A) {
        return this.distanceToPoint(A.center) - A.radius;
      }
      projectPoint(A, B) {
        return B.copy(A).addScaledVector(this.normal, -this.distanceToPoint(A));
      }
      intersectLine(A, B) {
        let g = A.delta(Rw),
          C = this.normal.dot(g);
        if (C === 0) return this.distanceToPoint(A.start) === 0 ? B.copy(A.start) : null;
        let E = -(A.start.dot(this.normal) + this.constant) / C;
        return E < 0 || E > 1 ? null : B.copy(A.start).addScaledVector(g, E);
      }
      intersectsLine(A) {
        let B = this.distanceToPoint(A.start),
          g = this.distanceToPoint(A.end);
        return (B < 0 && g > 0) || (g < 0 && B > 0);
      }
      intersectsBox(A) {
        return A.intersectsPlane(this);
      }
      intersectsSphere(A) {
        return A.intersectsPlane(this);
      }
      coplanarPoint(A) {
        return A.copy(this.normal).multiplyScalar(-this.constant);
      }
      applyMatrix4(A, B) {
        let g = B || SY.getNormalMatrix(A),
          C = this.coplanarPoint(Rw).applyMatrix4(A),
          E = this.normal.applyMatrix3(g).normalize();
        return ((this.constant = -C.dot(E)), this);
      }
      translate(A) {
        return ((this.constant -= A.dot(this.normal)), this);
      }
      equals(A) {
        return A.normal.equals(this.normal) && A.constant === this.constant;
      }
      clone() {
        return new this.constructor().copy(this);
      }
    },
    ug = new fB(),
    eY = new CA(0.5, 0.5),
    TE = new c(),
    qg = class {
      constructor(A = new Ag(), B = new Ag(), g = new Ag(), C = new Ag(), E = new Ag(), I = new Ag()) {
        this.planes = [A, B, g, C, E, I];
      }
      set(A, B, g, C, E, I) {
        let w = this.planes;
        return (w[0].copy(A), w[1].copy(B), w[2].copy(g), w[3].copy(C), w[4].copy(E), w[5].copy(I), this);
      }
      copy(A) {
        let B = this.planes;
        for (let g = 0; g < 6; g++) B[g].copy(A.planes[g]);
        return this;
      }
      setFromProjectionMatrix(A, B = 2e3, g = !1) {
        let C = this.planes,
          E = A.elements,
          I = E[0],
          w = E[1],
          s = E[2],
          D = E[3],
          M = E[4],
          G = E[5],
          Y = E[6],
          k = E[7],
          i = E[8],
          h = E[9],
          t = E[10],
          P = E[11],
          J = E[12],
          o = E[13],
          e = E[14],
          a = E[15];
        if (
          (C[0].setComponents(D - I, k - M, P - i, a - J).normalize(),
          C[1].setComponents(D + I, k + M, P + i, a + J).normalize(),
          C[2].setComponents(D + w, k + G, P + h, a + o).normalize(),
          C[3].setComponents(D - w, k - G, P - h, a - o).normalize(),
          g)
        )
          (C[4].setComponents(s, Y, t, e).normalize(), C[5].setComponents(D - s, k - Y, P - t, a - e).normalize());
        else if ((C[4].setComponents(D - s, k - Y, P - t, a - e).normalize(), B === hg))
          C[5].setComponents(D + s, k + Y, P + t, a + e).normalize();
        else {
          if (B !== nQ) throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: " + B);
          C[5].setComponents(s, Y, t, e).normalize();
        }
        return this;
      }
      intersectsObject(A) {
        if (A.boundingSphere !== void 0)
          (A.boundingSphere === null && A.computeBoundingSphere(),
            ug.copy(A.boundingSphere).applyMatrix4(A.matrixWorld));
        else {
          let B = A.geometry;
          (B.boundingSphere === null && B.computeBoundingSphere(),
            ug.copy(B.boundingSphere).applyMatrix4(A.matrixWorld));
        }
        return this.intersectsSphere(ug);
      }
      intersectsSprite(A) {
        ug.center.set(0, 0, 0);
        let B = eY.distanceTo(A.center);
        return ((ug.radius = 0.7071067811865476 + B), ug.applyMatrix4(A.matrixWorld), this.intersectsSphere(ug));
      }
      intersectsSphere(A) {
        let B = this.planes,
          g = A.center,
          C = -A.radius;
        for (let E = 0; E < 6; E++) if (B[E].distanceToPoint(g) < C) return !1;
        return !0;
      }
      intersectsBox(A) {
        let B = this.planes;
        for (let g = 0; g < 6; g++) {
          let C = B[g];
          if (
            ((TE.x = C.normal.x > 0 ? A.max.x : A.min.x),
            (TE.y = C.normal.y > 0 ? A.max.y : A.min.y),
            (TE.z = C.normal.z > 0 ? A.max.z : A.min.z),
            C.distanceToPoint(TE) < 0)
          )
            return !1;
        }
        return !0;
      }
      containsPoint(A) {
        let B = this.planes;
        for (let g = 0; g < 6; g++) if (B[g].distanceToPoint(A) < 0) return !1;
        return !0;
      }
      clone() {
        return new this.constructor().copy(this);
      }
    },
    _B = new nA(),
    $B = new qg(),
    fC = class {
      constructor() {
        this.coordinateSystem = hg;
      }
      intersectsObject(A, B) {
        if (!B.isArrayCamera || B.cameras.length === 0) return !1;
        for (let g = 0; g < B.cameras.length; g++) {
          let C = B.cameras[g];
          if (
            (_B.multiplyMatrices(C.projectionMatrix, C.matrixWorldInverse),
            $B.setFromProjectionMatrix(_B, C.coordinateSystem, C.reversedDepth),
            $B.intersectsObject(A))
          )
            return !0;
        }
        return !1;
      }
      intersectsSprite(A, B) {
        if (!B || !B.cameras || B.cameras.length === 0) return !1;
        for (let g = 0; g < B.cameras.length; g++) {
          let C = B.cameras[g];
          if (
            (_B.multiplyMatrices(C.projectionMatrix, C.matrixWorldInverse),
            $B.setFromProjectionMatrix(_B, C.coordinateSystem, C.reversedDepth),
            $B.intersectsSprite(A))
          )
            return !0;
        }
        return !1;
      }
      intersectsSphere(A, B) {
        if (!B || !B.cameras || B.cameras.length === 0) return !1;
        for (let g = 0; g < B.cameras.length; g++) {
          let C = B.cameras[g];
          if (
            (_B.multiplyMatrices(C.projectionMatrix, C.matrixWorldInverse),
            $B.setFromProjectionMatrix(_B, C.coordinateSystem, C.reversedDepth),
            $B.intersectsSphere(A))
          )
            return !0;
        }
        return !1;
      }
      intersectsBox(A, B) {
        if (!B || !B.cameras || B.cameras.length === 0) return !1;
        for (let g = 0; g < B.cameras.length; g++) {
          let C = B.cameras[g];
          if (
            (_B.multiplyMatrices(C.projectionMatrix, C.matrixWorldInverse),
            $B.setFromProjectionMatrix(_B, C.coordinateSystem, C.reversedDepth),
            $B.intersectsBox(A))
          )
            return !0;
        }
        return !1;
      }
      containsPoint(A, B) {
        if (!B || !B.cameras || B.cameras.length === 0) return !1;
        for (let g = 0; g < B.cameras.length; g++) {
          let C = B.cameras[g];
          if (
            (_B.multiplyMatrices(C.projectionMatrix, C.matrixWorldInverse),
            $B.setFromProjectionMatrix(_B, C.coordinateSystem, C.reversedDepth),
            $B.containsPoint(A))
          )
            return !0;
        }
        return !1;
      }
      clone() {
        return new fC();
      }
    };
  var Zw = class {
      constructor() {
        ((this.index = 0), (this.pool = []), (this.list = []));
      }
      push(A, B, g, C) {
        let E = this.pool,
          I = this.list;
        this.index >= E.length && E.push({ start: -1, count: -1, z: -1, index: -1 });
        let w = E[this.index];
        (I.push(w), this.index++, (w.start = A), (w.count = B), (w.z = g), (w.index = C));
      }
      reset() {
        ((this.list.length = 0), (this.index = 0));
      }
    },
    Zt = new nA(),
    xt = new xA(1, 1, 1),
    ut = new qg(),
    zt = new fC(),
    Ht = new UB(),
    pt = new fB(),
    Wt = new c(),
    Ot = new c(),
    Vt = new c(),
    qt = new Zw(),
    dt = new DB();
  var Xt = new c(),
    _t = new c(),
    $t = new nA(),
    Ai = new pg(),
    Bi = new fB(),
    gi = new c(),
    Ci = new c();
  var Qi = new c(),
    Ei = new c();
  var Ii = new nA(),
    wi = new pg(),
    Di = new fB(),
    si = new c();
  var mQ = class extends EB {
      constructor(A, B, g = 1014, C, E, I, w = 1003, s = 1003, D, M = 1026, G = 1) {
        if (M !== AE && M !== 1027)
          throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");
        (super({ width: A, height: B, depth: G }, C, E, I, w, s, M, g, D),
          (this.isDepthTexture = !0),
          (this.flipY = !1),
          (this.generateMipmaps = !1),
          (this.compareFunction = null));
      }
      copy(A) {
        return (
          super.copy(A),
          (this.source = new LC(Object.assign({}, A.image))),
          (this.compareFunction = A.compareFunction),
          this
        );
      }
      toJSON(A) {
        let B = super.toJSON(A);
        return (this.compareFunction !== null && (B.compareFunction = this.compareFunction), B);
      }
    },
    yQ = class extends EB {
      constructor(A = null) {
        (super(), (this.sourceTexture = A), (this.isExternalTexture = !0));
      }
      copy(A) {
        return (super.copy(A), (this.sourceTexture = A.sourceTexture), this);
      }
    },
    bC = class extends qA {
      constructor(A = 1, B = 1, g = 4, C = 8, E = 1) {
        (super(),
          (this.type = "CapsuleGeometry"),
          (this.parameters = { radius: A, height: B, capSegments: g, radialSegments: C, heightSegments: E }),
          (B = Math.max(0, B)),
          (g = Math.max(1, Math.floor(g))),
          (C = Math.max(3, Math.floor(C))),
          (E = Math.max(1, Math.floor(E))));
        let I = [],
          w = [],
          s = [],
          D = [],
          M = B / 2,
          G = (Math.PI / 2) * A,
          Y = B,
          k = 2 * G + Y,
          i = 2 * g + E,
          h = C + 1,
          t = new c(),
          P = new c();
        for (let J = 0; J <= i; J++) {
          let o = 0,
            e = 0,
            a = 0,
            L = 0;
          if (J <= g) {
            let b = J / g,
              Z = (b * Math.PI) / 2;
            ((e = -M - A * Math.cos(Z)), (a = A * Math.sin(Z)), (L = -A * Math.cos(Z)), (o = b * G));
          } else if (J <= g + E) {
            let b = (J - g) / E;
            ((e = b * B - M), (a = A), (L = 0), (o = G + b * Y));
          } else {
            let b = (J - g - E) / g,
              Z = (b * Math.PI) / 2;
            ((e = M + A * Math.sin(Z)), (a = A * Math.cos(Z)), (L = A * Math.sin(Z)), (o = G + Y + b * G));
          }
          let f = Math.max(0, Math.min(1, o / k)),
            m = 0;
          J === 0 ? (m = 0.5 / C) : J === i && (m = -0.5 / C);
          for (let b = 0; b <= C; b++) {
            let Z = b / C,
              x = Z * Math.PI * 2,
              T = Math.sin(x),
              q = Math.cos(x);
            ((P.x = -a * q),
              (P.y = e),
              (P.z = a * T),
              w.push(P.x, P.y, P.z),
              t.set(-a * q, L, a * T),
              t.normalize(),
              s.push(t.x, t.y, t.z),
              D.push(Z + m, f));
          }
          if (J > 0) {
            let b = (J - 1) * h;
            for (let Z = 0; Z < C; Z++) {
              let x = b + Z,
                T = b + Z + 1,
                q = J * h + Z,
                u = J * h + Z + 1;
              (I.push(x, T, q), I.push(T, u, q));
            }
          }
        }
        (this.setIndex(I),
          this.setAttribute("position", new FA(w, 3)),
          this.setAttribute("normal", new FA(s, 3)),
          this.setAttribute("uv", new FA(D, 2)));
      }
      copy(A) {
        return (super.copy(A), (this.parameters = Object.assign({}, A.parameters)), this);
      }
      static fromJSON(A) {
        return new bC(A.radius, A.height, A.capSegments, A.radialSegments, A.heightSegments);
      }
    },
    jC = class extends qA {
      constructor(A = 1, B = 32, g = 0, C = 2 * Math.PI) {
        (super(),
          (this.type = "CircleGeometry"),
          (this.parameters = { radius: A, segments: B, thetaStart: g, thetaLength: C }),
          (B = Math.max(3, B)));
        let E = [],
          I = [],
          w = [],
          s = [],
          D = new c(),
          M = new CA();
        (I.push(0, 0, 0), w.push(0, 0, 1), s.push(0.5, 0.5));
        for (let G = 0, Y = 3; G <= B; G++, Y += 3) {
          let k = g + (G / B) * C;
          ((D.x = A * Math.cos(k)),
            (D.y = A * Math.sin(k)),
            I.push(D.x, D.y, D.z),
            w.push(0, 0, 1),
            (M.x = (I[Y] / A + 1) / 2),
            (M.y = (I[Y + 1] / A + 1) / 2),
            s.push(M.x, M.y));
        }
        for (let G = 1; G <= B; G++) E.push(G, G + 1, 0);
        (this.setIndex(E),
          this.setAttribute("position", new FA(I, 3)),
          this.setAttribute("normal", new FA(w, 3)),
          this.setAttribute("uv", new FA(s, 2)));
      }
      copy(A) {
        return (super.copy(A), (this.parameters = Object.assign({}, A.parameters)), this);
      }
      static fromJSON(A) {
        return new jC(A.radius, A.segments, A.thetaStart, A.thetaLength);
      }
    },
    dg = class extends qA {
      constructor(A = 1, B = 1, g = 1, C = 32, E = 1, I = !1, w = 0, s = 2 * Math.PI) {
        (super(),
          (this.type = "CylinderGeometry"),
          (this.parameters = {
            radiusTop: A,
            radiusBottom: B,
            height: g,
            radialSegments: C,
            heightSegments: E,
            openEnded: I,
            thetaStart: w,
            thetaLength: s,
          }));
        let D = this;
        ((C = Math.floor(C)), (E = Math.floor(E)));
        let M = [],
          G = [],
          Y = [],
          k = [],
          i = 0,
          h = [],
          t = g / 2,
          P = 0;
        function J(o) {
          let e = i,
            a = new CA(),
            L = new c(),
            f = 0,
            m = o === !0 ? A : B,
            b = o === !0 ? 1 : -1;
          for (let x = 1; x <= C; x++) (G.push(0, t * b, 0), Y.push(0, b, 0), k.push(0.5, 0.5), i++);
          let Z = i;
          for (let x = 0; x <= C; x++) {
            let T = (x / C) * s + w,
              q = Math.cos(T),
              u = Math.sin(T);
            ((L.x = m * u),
              (L.y = t * b),
              (L.z = m * q),
              G.push(L.x, L.y, L.z),
              Y.push(0, b, 0),
              (a.x = 0.5 * q + 0.5),
              (a.y = 0.5 * u * b + 0.5),
              k.push(a.x, a.y),
              i++);
          }
          for (let x = 0; x < C; x++) {
            let T = e + x,
              q = Z + x;
            (o === !0 ? M.push(q, q + 1, T) : M.push(q + 1, q, T), (f += 3));
          }
          (D.addGroup(P, f, o === !0 ? 1 : 2), (P += f));
        }
        ((function () {
          let o = new c(),
            e = new c(),
            a = 0,
            L = (B - A) / g;
          for (let f = 0; f <= E; f++) {
            let m = [],
              b = f / E,
              Z = b * (B - A) + A;
            for (let x = 0; x <= C; x++) {
              let T = x / C,
                q = T * s + w,
                u = Math.sin(q),
                O = Math.cos(q);
              ((e.x = Z * u),
                (e.y = -b * g + t),
                (e.z = Z * O),
                G.push(e.x, e.y, e.z),
                o.set(u, L, O).normalize(),
                Y.push(o.x, o.y, o.z),
                k.push(T, 1 - b),
                m.push(i++));
            }
            h.push(m);
          }
          for (let f = 0; f < C; f++)
            for (let m = 0; m < E; m++) {
              let b = h[m][f],
                Z = h[m + 1][f],
                x = h[m + 1][f + 1],
                T = h[m][f + 1];
              ((A > 0 || m !== 0) && (M.push(b, Z, T), (a += 3)),
                (B > 0 || m !== E - 1) && (M.push(Z, x, T), (a += 3)));
            }
          (D.addGroup(P, a, 0), (P += a));
        })(),
          I === !1 && (A > 0 && J(!0), B > 0 && J(!1)),
          this.setIndex(M),
          this.setAttribute("position", new FA(G, 3)),
          this.setAttribute("normal", new FA(Y, 3)),
          this.setAttribute("uv", new FA(k, 2)));
      }
      copy(A) {
        return (super.copy(A), (this.parameters = Object.assign({}, A.parameters)), this);
      }
      static fromJSON(A) {
        return new dg(
          A.radiusTop,
          A.radiusBottom,
          A.height,
          A.radialSegments,
          A.heightSegments,
          A.openEnded,
          A.thetaStart,
          A.thetaLength,
        );
      }
    },
    lC = class extends dg {
      constructor(A = 1, B = 1, g = 32, C = 1, E = !1, I = 0, w = 2 * Math.PI) {
        (super(0, A, B, g, C, E, I, w),
          (this.type = "ConeGeometry"),
          (this.parameters = {
            radius: A,
            height: B,
            radialSegments: g,
            heightSegments: C,
            openEnded: E,
            thetaStart: I,
            thetaLength: w,
          }));
      }
      static fromJSON(A) {
        return new lC(A.radius, A.height, A.radialSegments, A.heightSegments, A.openEnded, A.thetaStart, A.thetaLength);
      }
    },
    Qg = class extends qA {
      constructor(A = [], B = [], g = 1, C = 0) {
        (super(),
          (this.type = "PolyhedronGeometry"),
          (this.parameters = { vertices: A, indices: B, radius: g, detail: C }));
        let E = [],
          I = [];
        function w(k, i, h, t) {
          let P = t + 1,
            J = [];
          for (let o = 0; o <= P; o++) {
            J[o] = [];
            let e = k.clone().lerp(h, o / P),
              a = i.clone().lerp(h, o / P),
              L = P - o;
            for (let f = 0; f <= L; f++) J[o][f] = f === 0 && o === P ? e : e.clone().lerp(a, f / L);
          }
          for (let o = 0; o < P; o++)
            for (let e = 0; e < 2 * (P - o) - 1; e++) {
              let a = Math.floor(e / 2);
              e % 2 == 0
                ? (s(J[o][a + 1]), s(J[o + 1][a]), s(J[o][a]))
                : (s(J[o][a + 1]), s(J[o + 1][a + 1]), s(J[o + 1][a]));
            }
        }
        function s(k) {
          E.push(k.x, k.y, k.z);
        }
        function D(k, i) {
          let h = 3 * k;
          ((i.x = A[h + 0]), (i.y = A[h + 1]), (i.z = A[h + 2]));
        }
        function M(k, i, h, t) {
          (t < 0 && k.x === 1 && (I[i] = k.x - 1), h.x === 0 && h.z === 0 && (I[i] = t / 2 / Math.PI + 0.5));
        }
        function G(k) {
          return Math.atan2(k.z, -k.x);
        }
        function Y(k) {
          return Math.atan2(-k.y, Math.sqrt(k.x * k.x + k.z * k.z));
        }
        ((function (k) {
          let i = new c(),
            h = new c(),
            t = new c();
          for (let P = 0; P < B.length; P += 3) (D(B[P + 0], i), D(B[P + 1], h), D(B[P + 2], t), w(i, h, t, k));
        })(C),
          (function (k) {
            let i = new c();
            for (let h = 0; h < E.length; h += 3)
              ((i.x = E[h + 0]),
                (i.y = E[h + 1]),
                (i.z = E[h + 2]),
                i.normalize().multiplyScalar(k),
                (E[h + 0] = i.x),
                (E[h + 1] = i.y),
                (E[h + 2] = i.z));
          })(g),
          (function () {
            let k = new c();
            for (let i = 0; i < E.length; i += 3) {
              ((k.x = E[i + 0]), (k.y = E[i + 1]), (k.z = E[i + 2]));
              let h = G(k) / 2 / Math.PI + 0.5,
                t = Y(k) / Math.PI + 0.5;
              I.push(h, 1 - t);
            }
            ((function () {
              let i = new c(),
                h = new c(),
                t = new c(),
                P = new c(),
                J = new CA(),
                o = new CA(),
                e = new CA();
              for (let a = 0, L = 0; a < E.length; a += 9, L += 6) {
                (i.set(E[a + 0], E[a + 1], E[a + 2]),
                  h.set(E[a + 3], E[a + 4], E[a + 5]),
                  t.set(E[a + 6], E[a + 7], E[a + 8]),
                  J.set(I[L + 0], I[L + 1]),
                  o.set(I[L + 2], I[L + 3]),
                  e.set(I[L + 4], I[L + 5]),
                  P.copy(i).add(h).add(t).divideScalar(3));
                let f = G(P);
                (M(J, L + 0, i, f), M(o, L + 2, h, f), M(e, L + 4, t, f));
              }
            })(),
              (function () {
                for (let i = 0; i < I.length; i += 6) {
                  let h = I[i + 0],
                    t = I[i + 2],
                    P = I[i + 4],
                    J = Math.max(h, t, P),
                    o = Math.min(h, t, P);
                  J > 0.9 &&
                    o < 0.1 &&
                    (h < 0.2 && (I[i + 0] += 1), t < 0.2 && (I[i + 2] += 1), P < 0.2 && (I[i + 4] += 1));
                }
              })());
          })(),
          this.setAttribute("position", new FA(E, 3)),
          this.setAttribute("normal", new FA(E.slice(), 3)),
          this.setAttribute("uv", new FA(I, 2)),
          C === 0 ? this.computeVertexNormals() : this.normalizeNormals());
      }
      copy(A) {
        return (super.copy(A), (this.parameters = Object.assign({}, A.parameters)), this);
      }
      static fromJSON(A) {
        return new Qg(A.vertices, A.indices, A.radius, A.details);
      }
    },
    TC = class extends Qg {
      constructor(A = 1, B = 0) {
        let g = (1 + Math.sqrt(5)) / 2,
          C = 1 / g;
        (super(
          [
            -1,
            -1,
            -1,
            -1,
            -1,
            1,
            -1,
            1,
            -1,
            -1,
            1,
            1,
            1,
            -1,
            -1,
            1,
            -1,
            1,
            1,
            1,
            -1,
            1,
            1,
            1,
            0,
            -C,
            -g,
            0,
            -C,
            g,
            0,
            C,
            -g,
            0,
            C,
            g,
            -C,
            -g,
            0,
            -C,
            g,
            0,
            C,
            -g,
            0,
            C,
            g,
            0,
            -g,
            0,
            -C,
            g,
            0,
            -C,
            -g,
            0,
            C,
            g,
            0,
            C,
          ],
          [
            3, 11, 7, 3, 7, 15, 3, 15, 13, 7, 19, 17, 7, 17, 6, 7, 6, 15, 17, 4, 8, 17, 8, 10, 17, 10, 6, 8, 0, 16, 8,
            16, 2, 8, 2, 10, 0, 12, 1, 0, 1, 18, 0, 18, 16, 6, 10, 2, 6, 2, 13, 6, 13, 15, 2, 16, 18, 2, 18, 3, 2, 3,
            13, 18, 1, 9, 18, 9, 11, 18, 11, 3, 4, 14, 12, 4, 12, 0, 4, 0, 8, 11, 9, 5, 11, 5, 19, 11, 19, 7, 19, 5, 14,
            19, 14, 4, 19, 4, 17, 1, 12, 14, 1, 14, 5, 1, 5, 9,
          ],
          A,
          B,
        ),
          (this.type = "DodecahedronGeometry"),
          (this.parameters = { radius: A, detail: B }));
      }
      static fromJSON(A) {
        return new TC(A.radius, A.detail);
      }
    },
    mE = new c(),
    yE = new c(),
    Uw = new c(),
    KE = new rB(),
    BI = class extends qA {
      constructor(A = null, B = 1) {
        if (
          (super(), (this.type = "EdgesGeometry"), (this.parameters = { geometry: A, thresholdAngle: B }), A !== null)
        ) {
          let C = Math.pow(10, 4),
            E = Math.cos(HE * B),
            I = A.getIndex(),
            w = A.getAttribute("position"),
            s = I ? I.count : w.count,
            D = [0, 0, 0],
            M = ["a", "b", "c"],
            G = new Array(3),
            Y = {},
            k = [];
          for (let i = 0; i < s; i += 3) {
            I
              ? ((D[0] = I.getX(i)), (D[1] = I.getX(i + 1)), (D[2] = I.getX(i + 2)))
              : ((D[0] = i), (D[1] = i + 1), (D[2] = i + 2));
            let { a: h, b: t, c: P } = KE;
            if (
              (h.fromBufferAttribute(w, D[0]),
              t.fromBufferAttribute(w, D[1]),
              P.fromBufferAttribute(w, D[2]),
              KE.getNormal(Uw),
              (G[0] = `${Math.round(h.x * C)},${Math.round(h.y * C)},${Math.round(h.z * C)}`),
              (G[1] = `${Math.round(t.x * C)},${Math.round(t.y * C)},${Math.round(t.z * C)}`),
              (G[2] = `${Math.round(P.x * C)},${Math.round(P.y * C)},${Math.round(P.z * C)}`),
              G[0] !== G[1] && G[1] !== G[2] && G[2] !== G[0])
            )
              for (let J = 0; J < 3; J++) {
                let o = (J + 1) % 3,
                  e = G[J],
                  a = G[o],
                  L = KE[M[J]],
                  f = KE[M[o]],
                  m = `${e}_${a}`,
                  b = `${a}_${e}`;
                b in Y && Y[b]
                  ? (Uw.dot(Y[b].normal) <= E && (k.push(L.x, L.y, L.z), k.push(f.x, f.y, f.z)), (Y[b] = null))
                  : m in Y || (Y[m] = { index0: D[J], index1: D[o], normal: Uw.clone() });
              }
          }
          for (let i in Y)
            if (Y[i]) {
              let { index0: h, index1: t } = Y[i];
              (mE.fromBufferAttribute(w, h),
                yE.fromBufferAttribute(w, t),
                k.push(mE.x, mE.y, mE.z),
                k.push(yE.x, yE.y, yE.z));
            }
          this.setAttribute("position", new FA(k, 3));
        }
      }
      copy(A) {
        return (super.copy(A), (this.parameters = Object.assign({}, A.parameters)), this);
      }
    },
    bB = class {
      constructor() {
        ((this.type = "Curve"),
          (this.arcLengthDivisions = 200),
          (this.needsUpdate = !1),
          (this.cacheArcLengths = null));
      }
      getPoint() {
        console.warn("THREE.Curve: .getPoint() not implemented.");
      }
      getPointAt(A, B) {
        let g = this.getUtoTmapping(A);
        return this.getPoint(g, B);
      }
      getPoints(A = 5) {
        let B = [];
        for (let g = 0; g <= A; g++) B.push(this.getPoint(g / A));
        return B;
      }
      getSpacedPoints(A = 5) {
        let B = [];
        for (let g = 0; g <= A; g++) B.push(this.getPointAt(g / A));
        return B;
      }
      getLength() {
        let A = this.getLengths();
        return A[A.length - 1];
      }
      getLengths(A = this.arcLengthDivisions) {
        if (this.cacheArcLengths && this.cacheArcLengths.length === A + 1 && !this.needsUpdate)
          return this.cacheArcLengths;
        this.needsUpdate = !1;
        let B = [],
          g,
          C = this.getPoint(0),
          E = 0;
        B.push(0);
        for (let I = 1; I <= A; I++) ((g = this.getPoint(I / A)), (E += g.distanceTo(C)), B.push(E), (C = g));
        return ((this.cacheArcLengths = B), B);
      }
      updateArcLengths() {
        ((this.needsUpdate = !0), this.getLengths());
      }
      getUtoTmapping(A, B = null) {
        let g = this.getLengths(),
          C = 0,
          E = g.length,
          I;
        I = B || A * g[E - 1];
        let w,
          s = 0,
          D = E - 1;
        for (; s <= D; )
          if (((C = Math.floor(s + (D - s) / 2)), (w = g[C] - I), w < 0)) s = C + 1;
          else {
            if (!(w > 0)) {
              D = C;
              break;
            }
            D = C - 1;
          }
        if (((C = D), g[C] === I)) return C / (E - 1);
        let M = g[C];
        return (C + (I - M) / (g[C + 1] - M)) / (E - 1);
      }
      getTangent(A, B) {
        let C = A - 1e-4,
          E = A + 1e-4;
        (C < 0 && (C = 0), E > 1 && (E = 1));
        let I = this.getPoint(C),
          w = this.getPoint(E),
          s = B || (I.isVector2 ? new CA() : new c());
        return (s.copy(w).sub(I).normalize(), s);
      }
      getTangentAt(A, B) {
        let g = this.getUtoTmapping(A);
        return this.getTangent(g, B);
      }
      computeFrenetFrames(A, B = !1) {
        let g = new c(),
          C = [],
          E = [],
          I = [],
          w = new c(),
          s = new nA();
        for (let k = 0; k <= A; k++) {
          let i = k / A;
          C[k] = this.getTangentAt(i, new c());
        }
        ((E[0] = new c()), (I[0] = new c()));
        let D = Number.MAX_VALUE,
          M = Math.abs(C[0].x),
          G = Math.abs(C[0].y),
          Y = Math.abs(C[0].z);
        (M <= D && ((D = M), g.set(1, 0, 0)),
          G <= D && ((D = G), g.set(0, 1, 0)),
          Y <= D && g.set(0, 0, 1),
          w.crossVectors(C[0], g).normalize(),
          E[0].crossVectors(C[0], w),
          I[0].crossVectors(C[0], E[0]));
        for (let k = 1; k <= A; k++) {
          if (
            ((E[k] = E[k - 1].clone()),
            (I[k] = I[k - 1].clone()),
            w.crossVectors(C[k - 1], C[k]),
            w.length() > Number.EPSILON)
          ) {
            w.normalize();
            let i = Math.acos(TA(C[k - 1].dot(C[k]), -1, 1));
            E[k].applyMatrix4(s.makeRotationAxis(w, i));
          }
          I[k].crossVectors(C[k], E[k]);
        }
        if (B === !0) {
          let k = Math.acos(TA(E[0].dot(E[A]), -1, 1));
          ((k /= A), C[0].dot(w.crossVectors(E[0], E[A])) > 0 && (k = -k));
          for (let i = 1; i <= A; i++)
            (E[i].applyMatrix4(s.makeRotationAxis(C[i], k * i)), I[i].crossVectors(C[i], E[i]));
        }
        return { tangents: C, normals: E, binormals: I };
      }
      clone() {
        return new this.constructor().copy(this);
      }
      copy(A) {
        return ((this.arcLengthDivisions = A.arcLengthDivisions), this);
      }
      toJSON() {
        let A = { metadata: { version: 4.7, type: "Curve", generator: "Curve.toJSON" } };
        return ((A.arcLengthDivisions = this.arcLengthDivisions), (A.type = this.type), A);
      }
      fromJSON(A) {
        return ((this.arcLengthDivisions = A.arcLengthDivisions), this);
      }
    },
    mC = class extends bB {
      constructor(A = 0, B = 0, g = 1, C = 1, E = 0, I = 2 * Math.PI, w = !1, s = 0) {
        (super(),
          (this.isEllipseCurve = !0),
          (this.type = "EllipseCurve"),
          (this.aX = A),
          (this.aY = B),
          (this.xRadius = g),
          (this.yRadius = C),
          (this.aStartAngle = E),
          (this.aEndAngle = I),
          (this.aClockwise = w),
          (this.aRotation = s));
      }
      getPoint(A, B = new CA()) {
        let g = B,
          C = 2 * Math.PI,
          E = this.aEndAngle - this.aStartAngle,
          I = Math.abs(E) < Number.EPSILON;
        for (; E < 0; ) E += C;
        for (; E > C; ) E -= C;
        (E < Number.EPSILON && (E = I ? 0 : C), this.aClockwise !== !0 || I || (E === C ? (E = -C) : (E -= C)));
        let w = this.aStartAngle + A * E,
          s = this.aX + this.xRadius * Math.cos(w),
          D = this.aY + this.yRadius * Math.sin(w);
        if (this.aRotation !== 0) {
          let M = Math.cos(this.aRotation),
            G = Math.sin(this.aRotation),
            Y = s - this.aX,
            k = D - this.aY;
          ((s = Y * M - k * G + this.aX), (D = Y * G + k * M + this.aY));
        }
        return g.set(s, D);
      }
      copy(A) {
        return (
          super.copy(A),
          (this.aX = A.aX),
          (this.aY = A.aY),
          (this.xRadius = A.xRadius),
          (this.yRadius = A.yRadius),
          (this.aStartAngle = A.aStartAngle),
          (this.aEndAngle = A.aEndAngle),
          (this.aClockwise = A.aClockwise),
          (this.aRotation = A.aRotation),
          this
        );
      }
      toJSON() {
        let A = super.toJSON();
        return (
          (A.aX = this.aX),
          (A.aY = this.aY),
          (A.xRadius = this.xRadius),
          (A.yRadius = this.yRadius),
          (A.aStartAngle = this.aStartAngle),
          (A.aEndAngle = this.aEndAngle),
          (A.aClockwise = this.aClockwise),
          (A.aRotation = this.aRotation),
          A
        );
      }
      fromJSON(A) {
        return (
          super.fromJSON(A),
          (this.aX = A.aX),
          (this.aY = A.aY),
          (this.xRadius = A.xRadius),
          (this.yRadius = A.yRadius),
          (this.aStartAngle = A.aStartAngle),
          (this.aEndAngle = A.aEndAngle),
          (this.aClockwise = A.aClockwise),
          (this.aRotation = A.aRotation),
          this
        );
      }
    },
    gI = class extends mC {
      constructor(A, B, g, C, E, I) {
        (super(A, B, g, g, C, E, I), (this.isArcCurve = !0), (this.type = "ArcCurve"));
      }
    };
  function TD() {
    let Q = 0,
      A = 0,
      B = 0,
      g = 0;
    function C(E, I, w, s) {
      ((Q = E), (A = w), (B = -3 * E + 3 * I - 2 * w - s), (g = 2 * E - 2 * I + w + s));
    }
    return {
      initCatmullRom: function (E, I, w, s, D) {
        C(I, w, D * (w - E), D * (s - I));
      },
      initNonuniformCatmullRom: function (E, I, w, s, D, M, G) {
        let Y = (I - E) / D - (w - E) / (D + M) + (w - I) / M,
          k = (w - I) / M - (s - I) / (M + G) + (s - w) / G;
        ((Y *= M), (k *= M), C(I, w, Y, k));
      },
      calc: function (E) {
        let I = E * E;
        return Q + A * E + B * I + g * (I * E);
      },
    };
  }
  var NE = new c(),
    fw = new TD(),
    bw = new TD(),
    jw = new TD(),
    CI = class extends bB {
      constructor(A = [], B = !1, g = "centripetal", C = 0.5) {
        (super(),
          (this.isCatmullRomCurve3 = !0),
          (this.type = "CatmullRomCurve3"),
          (this.points = A),
          (this.closed = B),
          (this.curveType = g),
          (this.tension = C));
      }
      getPoint(A, B = new c()) {
        let g = B,
          C = this.points,
          E = C.length,
          I = (E - (this.closed ? 0 : 1)) * A,
          w,
          s,
          D = Math.floor(I),
          M = I - D;
        (this.closed
          ? (D += D > 0 ? 0 : (Math.floor(Math.abs(D) / E) + 1) * E)
          : M === 0 && D === E - 1 && ((D = E - 2), (M = 1)),
          this.closed || D > 0 ? (w = C[(D - 1) % E]) : (NE.subVectors(C[0], C[1]).add(C[0]), (w = NE)));
        let G = C[D % E],
          Y = C[(D + 1) % E];
        if (
          (this.closed || D + 2 < E
            ? (s = C[(D + 2) % E])
            : (NE.subVectors(C[E - 1], C[E - 2]).add(C[E - 1]), (s = NE)),
          this.curveType === "centripetal" || this.curveType === "chordal")
        ) {
          let k = this.curveType === "chordal" ? 0.5 : 0.25,
            i = Math.pow(w.distanceToSquared(G), k),
            h = Math.pow(G.distanceToSquared(Y), k),
            t = Math.pow(Y.distanceToSquared(s), k);
          (h < 1e-4 && (h = 1),
            i < 1e-4 && (i = h),
            t < 1e-4 && (t = h),
            fw.initNonuniformCatmullRom(w.x, G.x, Y.x, s.x, i, h, t),
            bw.initNonuniformCatmullRom(w.y, G.y, Y.y, s.y, i, h, t),
            jw.initNonuniformCatmullRom(w.z, G.z, Y.z, s.z, i, h, t));
        } else
          this.curveType === "catmullrom" &&
            (fw.initCatmullRom(w.x, G.x, Y.x, s.x, this.tension),
            bw.initCatmullRom(w.y, G.y, Y.y, s.y, this.tension),
            jw.initCatmullRom(w.z, G.z, Y.z, s.z, this.tension));
        return (g.set(fw.calc(M), bw.calc(M), jw.calc(M)), g);
      }
      copy(A) {
        (super.copy(A), (this.points = []));
        for (let B = 0, g = A.points.length; B < g; B++) {
          let C = A.points[B];
          this.points.push(C.clone());
        }
        return ((this.closed = A.closed), (this.curveType = A.curveType), (this.tension = A.tension), this);
      }
      toJSON() {
        let A = super.toJSON();
        A.points = [];
        for (let B = 0, g = this.points.length; B < g; B++) {
          let C = this.points[B];
          A.points.push(C.toArray());
        }
        return ((A.closed = this.closed), (A.curveType = this.curveType), (A.tension = this.tension), A);
      }
      fromJSON(A) {
        (super.fromJSON(A), (this.points = []));
        for (let B = 0, g = A.points.length; B < g; B++) {
          let C = A.points[B];
          this.points.push(new c().fromArray(C));
        }
        return ((this.closed = A.closed), (this.curveType = A.curveType), (this.tension = A.tension), this);
      }
    };
  function $s(Q, A, B, g, C) {
    let E = 0.5 * (g - A),
      I = 0.5 * (C - B),
      w = Q * Q;
    return (2 * B - 2 * g + E + I) * (Q * w) + (-3 * B + 3 * g - 2 * E - I) * w + E * Q + B;
  }
  function SQ(Q, A, B, g) {
    return (
      (function (C, E) {
        let I = 1 - C;
        return I * I * E;
      })(Q, A) +
      (function (C, E) {
        return 2 * (1 - C) * C * E;
      })(Q, B) +
      (function (C, E) {
        return C * C * E;
      })(Q, g)
    );
  }
  function eQ(Q, A, B, g, C) {
    return (
      (function (E, I) {
        let w = 1 - E;
        return w * w * w * I;
      })(Q, A) +
      (function (E, I) {
        let w = 1 - E;
        return 3 * w * w * E * I;
      })(Q, B) +
      (function (E, I) {
        return 3 * (1 - E) * E * E * I;
      })(Q, g) +
      (function (E, I) {
        return E * E * E * I;
      })(Q, C)
    );
  }
  var KQ = class extends bB {
      constructor(A = new CA(), B = new CA(), g = new CA(), C = new CA()) {
        (super(),
          (this.isCubicBezierCurve = !0),
          (this.type = "CubicBezierCurve"),
          (this.v0 = A),
          (this.v1 = B),
          (this.v2 = g),
          (this.v3 = C));
      }
      getPoint(A, B = new CA()) {
        let g = B,
          C = this.v0,
          E = this.v1,
          I = this.v2,
          w = this.v3;
        return (g.set(eQ(A, C.x, E.x, I.x, w.x), eQ(A, C.y, E.y, I.y, w.y)), g);
      }
      copy(A) {
        return (super.copy(A), this.v0.copy(A.v0), this.v1.copy(A.v1), this.v2.copy(A.v2), this.v3.copy(A.v3), this);
      }
      toJSON() {
        let A = super.toJSON();
        return (
          (A.v0 = this.v0.toArray()),
          (A.v1 = this.v1.toArray()),
          (A.v2 = this.v2.toArray()),
          (A.v3 = this.v3.toArray()),
          A
        );
      }
      fromJSON(A) {
        return (
          super.fromJSON(A),
          this.v0.fromArray(A.v0),
          this.v1.fromArray(A.v1),
          this.v2.fromArray(A.v2),
          this.v3.fromArray(A.v3),
          this
        );
      }
    },
    QI = class extends bB {
      constructor(A = new c(), B = new c(), g = new c(), C = new c()) {
        (super(),
          (this.isCubicBezierCurve3 = !0),
          (this.type = "CubicBezierCurve3"),
          (this.v0 = A),
          (this.v1 = B),
          (this.v2 = g),
          (this.v3 = C));
      }
      getPoint(A, B = new c()) {
        let g = B,
          C = this.v0,
          E = this.v1,
          I = this.v2,
          w = this.v3;
        return (g.set(eQ(A, C.x, E.x, I.x, w.x), eQ(A, C.y, E.y, I.y, w.y), eQ(A, C.z, E.z, I.z, w.z)), g);
      }
      copy(A) {
        return (super.copy(A), this.v0.copy(A.v0), this.v1.copy(A.v1), this.v2.copy(A.v2), this.v3.copy(A.v3), this);
      }
      toJSON() {
        let A = super.toJSON();
        return (
          (A.v0 = this.v0.toArray()),
          (A.v1 = this.v1.toArray()),
          (A.v2 = this.v2.toArray()),
          (A.v3 = this.v3.toArray()),
          A
        );
      }
      fromJSON(A) {
        return (
          super.fromJSON(A),
          this.v0.fromArray(A.v0),
          this.v1.fromArray(A.v1),
          this.v2.fromArray(A.v2),
          this.v3.fromArray(A.v3),
          this
        );
      }
    },
    NQ = class extends bB {
      constructor(A = new CA(), B = new CA()) {
        (super(), (this.isLineCurve = !0), (this.type = "LineCurve"), (this.v1 = A), (this.v2 = B));
      }
      getPoint(A, B = new CA()) {
        let g = B;
        return (A === 1 ? g.copy(this.v2) : (g.copy(this.v2).sub(this.v1), g.multiplyScalar(A).add(this.v1)), g);
      }
      getPointAt(A, B) {
        return this.getPoint(A, B);
      }
      getTangent(A, B = new CA()) {
        return B.subVectors(this.v2, this.v1).normalize();
      }
      getTangentAt(A, B) {
        return this.getTangent(A, B);
      }
      copy(A) {
        return (super.copy(A), this.v1.copy(A.v1), this.v2.copy(A.v2), this);
      }
      toJSON() {
        let A = super.toJSON();
        return ((A.v1 = this.v1.toArray()), (A.v2 = this.v2.toArray()), A);
      }
      fromJSON(A) {
        return (super.fromJSON(A), this.v1.fromArray(A.v1), this.v2.fromArray(A.v2), this);
      }
    },
    EI = class extends bB {
      constructor(A = new c(), B = new c()) {
        (super(), (this.isLineCurve3 = !0), (this.type = "LineCurve3"), (this.v1 = A), (this.v2 = B));
      }
      getPoint(A, B = new c()) {
        let g = B;
        return (A === 1 ? g.copy(this.v2) : (g.copy(this.v2).sub(this.v1), g.multiplyScalar(A).add(this.v1)), g);
      }
      getPointAt(A, B) {
        return this.getPoint(A, B);
      }
      getTangent(A, B = new c()) {
        return B.subVectors(this.v2, this.v1).normalize();
      }
      getTangentAt(A, B) {
        return this.getTangent(A, B);
      }
      copy(A) {
        return (super.copy(A), this.v1.copy(A.v1), this.v2.copy(A.v2), this);
      }
      toJSON() {
        let A = super.toJSON();
        return ((A.v1 = this.v1.toArray()), (A.v2 = this.v2.toArray()), A);
      }
      fromJSON(A) {
        return (super.fromJSON(A), this.v1.fromArray(A.v1), this.v2.fromArray(A.v2), this);
      }
    },
    ZQ = class extends bB {
      constructor(A = new CA(), B = new CA(), g = new CA()) {
        (super(),
          (this.isQuadraticBezierCurve = !0),
          (this.type = "QuadraticBezierCurve"),
          (this.v0 = A),
          (this.v1 = B),
          (this.v2 = g));
      }
      getPoint(A, B = new CA()) {
        let g = B,
          C = this.v0,
          E = this.v1,
          I = this.v2;
        return (g.set(SQ(A, C.x, E.x, I.x), SQ(A, C.y, E.y, I.y)), g);
      }
      copy(A) {
        return (super.copy(A), this.v0.copy(A.v0), this.v1.copy(A.v1), this.v2.copy(A.v2), this);
      }
      toJSON() {
        let A = super.toJSON();
        return ((A.v0 = this.v0.toArray()), (A.v1 = this.v1.toArray()), (A.v2 = this.v2.toArray()), A);
      }
      fromJSON(A) {
        return (super.fromJSON(A), this.v0.fromArray(A.v0), this.v1.fromArray(A.v1), this.v2.fromArray(A.v2), this);
      }
    },
    xQ = class extends bB {
      constructor(A = new c(), B = new c(), g = new c()) {
        (super(),
          (this.isQuadraticBezierCurve3 = !0),
          (this.type = "QuadraticBezierCurve3"),
          (this.v0 = A),
          (this.v1 = B),
          (this.v2 = g));
      }
      getPoint(A, B = new c()) {
        let g = B,
          C = this.v0,
          E = this.v1,
          I = this.v2;
        return (g.set(SQ(A, C.x, E.x, I.x), SQ(A, C.y, E.y, I.y), SQ(A, C.z, E.z, I.z)), g);
      }
      copy(A) {
        return (super.copy(A), this.v0.copy(A.v0), this.v1.copy(A.v1), this.v2.copy(A.v2), this);
      }
      toJSON() {
        let A = super.toJSON();
        return ((A.v0 = this.v0.toArray()), (A.v1 = this.v1.toArray()), (A.v2 = this.v2.toArray()), A);
      }
      fromJSON(A) {
        return (super.fromJSON(A), this.v0.fromArray(A.v0), this.v1.fromArray(A.v1), this.v2.fromArray(A.v2), this);
      }
    },
    uQ = class extends bB {
      constructor(A = []) {
        (super(), (this.isSplineCurve = !0), (this.type = "SplineCurve"), (this.points = A));
      }
      getPoint(A, B = new CA()) {
        let g = B,
          C = this.points,
          E = (C.length - 1) * A,
          I = Math.floor(E),
          w = E - I,
          s = C[I === 0 ? I : I - 1],
          D = C[I],
          M = C[I > C.length - 2 ? C.length - 1 : I + 1],
          G = C[I > C.length - 3 ? C.length - 1 : I + 2];
        return (g.set($s(w, s.x, D.x, M.x, G.x), $s(w, s.y, D.y, M.y, G.y)), g);
      }
      copy(A) {
        (super.copy(A), (this.points = []));
        for (let B = 0, g = A.points.length; B < g; B++) {
          let C = A.points[B];
          this.points.push(C.clone());
        }
        return this;
      }
      toJSON() {
        let A = super.toJSON();
        A.points = [];
        for (let B = 0, g = this.points.length; B < g; B++) {
          let C = this.points[B];
          A.points.push(C.toArray());
        }
        return A;
      }
      fromJSON(A) {
        (super.fromJSON(A), (this.points = []));
        for (let B = 0, g = A.points.length; B < g; B++) {
          let C = A.points[B];
          this.points.push(new CA().fromArray(C));
        }
        return this;
      }
    },
    II = Object.freeze({
      __proto__: null,
      ArcCurve: gI,
      CatmullRomCurve3: CI,
      CubicBezierCurve: KQ,
      CubicBezierCurve3: QI,
      EllipseCurve: mC,
      LineCurve: NQ,
      LineCurve3: EI,
      QuadraticBezierCurve: ZQ,
      QuadraticBezierCurve3: xQ,
      SplineCurve: uQ,
    }),
    wI = class extends bB {
      constructor() {
        (super(), (this.type = "CurvePath"), (this.curves = []), (this.autoClose = !1));
      }
      add(A) {
        this.curves.push(A);
      }
      closePath() {
        let A = this.curves[0].getPoint(0),
          B = this.curves[this.curves.length - 1].getPoint(1);
        if (!A.equals(B)) {
          let g = A.isVector2 === !0 ? "LineCurve" : "LineCurve3";
          this.curves.push(new II[g](B, A));
        }
        return this;
      }
      getPoint(A, B) {
        let g = A * this.getLength(),
          C = this.getCurveLengths(),
          E = 0;
        for (; E < C.length; ) {
          if (C[E] >= g) {
            let I = C[E] - g,
              w = this.curves[E],
              s = w.getLength(),
              D = s === 0 ? 0 : 1 - I / s;
            return w.getPointAt(D, B);
          }
          E++;
        }
        return null;
      }
      getLength() {
        let A = this.getCurveLengths();
        return A[A.length - 1];
      }
      updateArcLengths() {
        ((this.needsUpdate = !0), (this.cacheLengths = null), this.getCurveLengths());
      }
      getCurveLengths() {
        if (this.cacheLengths && this.cacheLengths.length === this.curves.length) return this.cacheLengths;
        let A = [],
          B = 0;
        for (let g = 0, C = this.curves.length; g < C; g++) ((B += this.curves[g].getLength()), A.push(B));
        return ((this.cacheLengths = A), A);
      }
      getSpacedPoints(A = 40) {
        let B = [];
        for (let g = 0; g <= A; g++) B.push(this.getPoint(g / A));
        return (this.autoClose && B.push(B[0]), B);
      }
      getPoints(A = 12) {
        let B = [],
          g;
        for (let C = 0, E = this.curves; C < E.length; C++) {
          let I = E[C],
            w = I.isEllipseCurve
              ? 2 * A
              : I.isLineCurve || I.isLineCurve3
                ? 1
                : I.isSplineCurve
                  ? A * I.points.length
                  : A,
            s = I.getPoints(w);
          for (let D = 0; D < s.length; D++) {
            let M = s[D];
            (g && g.equals(M)) || (B.push(M), (g = M));
          }
        }
        return (this.autoClose && B.length > 1 && !B[B.length - 1].equals(B[0]) && B.push(B[0]), B);
      }
      copy(A) {
        (super.copy(A), (this.curves = []));
        for (let B = 0, g = A.curves.length; B < g; B++) {
          let C = A.curves[B];
          this.curves.push(C.clone());
        }
        return ((this.autoClose = A.autoClose), this);
      }
      toJSON() {
        let A = super.toJSON();
        ((A.autoClose = this.autoClose), (A.curves = []));
        for (let B = 0, g = this.curves.length; B < g; B++) {
          let C = this.curves[B];
          A.curves.push(C.toJSON());
        }
        return A;
      }
      fromJSON(A) {
        (super.fromJSON(A), (this.autoClose = A.autoClose), (this.curves = []));
        for (let B = 0, g = A.curves.length; B < g; B++) {
          let C = A.curves[B];
          this.curves.push(new II[C.type]().fromJSON(C));
        }
        return this;
      }
    },
    zQ = class extends wI {
      constructor(A) {
        (super(), (this.type = "Path"), (this.currentPoint = new CA()), A && this.setFromPoints(A));
      }
      setFromPoints(A) {
        this.moveTo(A[0].x, A[0].y);
        for (let B = 1, g = A.length; B < g; B++) this.lineTo(A[B].x, A[B].y);
        return this;
      }
      moveTo(A, B) {
        return (this.currentPoint.set(A, B), this);
      }
      lineTo(A, B) {
        let g = new NQ(this.currentPoint.clone(), new CA(A, B));
        return (this.curves.push(g), this.currentPoint.set(A, B), this);
      }
      quadraticCurveTo(A, B, g, C) {
        let E = new ZQ(this.currentPoint.clone(), new CA(A, B), new CA(g, C));
        return (this.curves.push(E), this.currentPoint.set(g, C), this);
      }
      bezierCurveTo(A, B, g, C, E, I) {
        let w = new KQ(this.currentPoint.clone(), new CA(A, B), new CA(g, C), new CA(E, I));
        return (this.curves.push(w), this.currentPoint.set(E, I), this);
      }
      splineThru(A) {
        let B = [this.currentPoint.clone()].concat(A),
          g = new uQ(B);
        return (this.curves.push(g), this.currentPoint.copy(A[A.length - 1]), this);
      }
      arc(A, B, g, C, E, I) {
        let w = this.currentPoint.x,
          s = this.currentPoint.y;
        return (this.absarc(A + w, B + s, g, C, E, I), this);
      }
      absarc(A, B, g, C, E, I) {
        return (this.absellipse(A, B, g, g, C, E, I), this);
      }
      ellipse(A, B, g, C, E, I, w, s) {
        let D = this.currentPoint.x,
          M = this.currentPoint.y;
        return (this.absellipse(A + D, B + M, g, C, E, I, w, s), this);
      }
      absellipse(A, B, g, C, E, I, w, s) {
        let D = new mC(A, B, g, C, E, I, w, s);
        if (this.curves.length > 0) {
          let G = D.getPoint(0);
          G.equals(this.currentPoint) || this.lineTo(G.x, G.y);
        }
        this.curves.push(D);
        let M = D.getPoint(1);
        return (this.currentPoint.copy(M), this);
      }
      copy(A) {
        return (super.copy(A), this.currentPoint.copy(A.currentPoint), this);
      }
      toJSON() {
        let A = super.toJSON();
        return ((A.currentPoint = this.currentPoint.toArray()), A);
      }
      fromJSON(A) {
        return (super.fromJSON(A), this.currentPoint.fromArray(A.currentPoint), this);
      }
    },
    HQ = class extends zQ {
      constructor(A) {
        (super(A), (this.uuid = CC()), (this.type = "Shape"), (this.holes = []));
      }
      getPointsHoles(A) {
        let B = [];
        for (let g = 0, C = this.holes.length; g < C; g++) B[g] = this.holes[g].getPoints(A);
        return B;
      }
      extractPoints(A) {
        return { shape: this.getPoints(A), holes: this.getPointsHoles(A) };
      }
      copy(A) {
        (super.copy(A), (this.holes = []));
        for (let B = 0, g = A.holes.length; B < g; B++) {
          let C = A.holes[B];
          this.holes.push(C.clone());
        }
        return this;
      }
      toJSON() {
        let A = super.toJSON();
        ((A.uuid = this.uuid), (A.holes = []));
        for (let B = 0, g = this.holes.length; B < g; B++) {
          let C = this.holes[B];
          A.holes.push(C.toJSON());
        }
        return A;
      }
      fromJSON(A) {
        (super.fromJSON(A), (this.uuid = A.uuid), (this.holes = []));
        for (let B = 0, g = A.holes.length; B < g; B++) {
          let C = A.holes[B];
          this.holes.push(new zQ().fromJSON(C));
        }
        return this;
      }
    };
  function vY(Q, A, B = 2) {
    let g = A && A.length,
      C = g ? A[0] * B : Q.length,
      E = AM(Q, 0, C, B, !0),
      I = [];
    if (!E || E.next === E.prev) return I;
    let w, s, D;
    if (
      (g &&
        (E = (function (M, G, Y, k) {
          let i = [];
          for (let h = 0, t = G.length; h < t; h++) {
            let P = AM(M, G[h] * k, h < t - 1 ? G[h + 1] * k : M.length, k, !1);
            (P === P.next && (P.steiner = !0), i.push(UY(P)));
          }
          i.sort(cY);
          for (let h = 0; h < i.length; h++) Y = LY(i[h], Y);
          return Y;
        })(Q, A, E, B)),
      Q.length > 80 * B)
    ) {
      ((w = 1 / 0), (s = 1 / 0));
      let M = -1 / 0,
        G = -1 / 0;
      for (let Y = B; Y < C; Y += B) {
        let k = Q[Y],
          i = Q[Y + 1];
        (k < w && (w = k), i < s && (s = i), k > M && (M = k), i > G && (G = i));
      }
      ((D = Math.max(M - w, G - s)), (D = D !== 0 ? 32767 / D : 0));
    }
    return (pQ(E, I, B, w, s, D, 0), I);
  }
  function AM(Q, A, B, g, C) {
    let E;
    if (
      C ===
      (function (I, w, s, D) {
        let M = 0;
        for (let G = w, Y = s - D; G < s; G += D) ((M += (I[Y] - I[G]) * (I[G + 1] + I[Y + 1])), (Y = G));
        return M;
      })(Q, A, B, g) >
        0
    )
      for (let I = A; I < B; I += g) E = BM((I / g) | 0, Q[I], Q[I + 1], E);
    else for (let I = B - g; I >= A; I -= g) E = BM((I / g) | 0, Q[I], Q[I + 1], E);
    return (E && yC(E, E.next) && (OQ(E), (E = E.next)), E);
  }
  function Xg(Q, A) {
    if (!Q) return Q;
    A || (A = Q);
    let B,
      g = Q;
    do
      if (((B = !1), g.steiner || (!yC(g, g.next) && AB(g.prev, g, g.next) !== 0))) g = g.next;
      else {
        if ((OQ(g), (g = A = g.prev), g === g.next)) break;
        B = !0;
      }
    while (B || g !== A);
    return A;
  }
  function pQ(Q, A, B, g, C, E, I) {
    if (!Q) return;
    !I &&
      E &&
      (function (s, D, M, G) {
        let Y = s;
        do (Y.z === 0 && (Y.z = xw(Y.x, Y.y, D, M, G)), (Y.prevZ = Y.prev), (Y.nextZ = Y.next), (Y = Y.next));
        while (Y !== s);
        ((Y.prevZ.nextZ = null),
          (Y.prevZ = null),
          (function (k) {
            let i,
              h = 1;
            do {
              let t,
                P = k;
              k = null;
              let J = null;
              for (i = 0; P; ) {
                i++;
                let o = P,
                  e = 0;
                for (let L = 0; L < h && (e++, (o = o.nextZ), o); L++);
                let a = h;
                for (; e > 0 || (a > 0 && o); )
                  (e !== 0 && (a === 0 || !o || P.z <= o.z)
                    ? ((t = P), (P = P.nextZ), e--)
                    : ((t = o), (o = o.nextZ), a--),
                    J ? (J.nextZ = t) : (k = t),
                    (t.prevZ = J),
                    (J = t));
                P = o;
              }
              ((J.nextZ = null), (h *= 2));
            } while (i > 1);
          })(Y));
      })(Q, g, C, E);
    let w = Q;
    for (; Q.prev !== Q.next; ) {
      let s = Q.prev,
        D = Q.next;
      if (E ? nY(Q, g, C, E) : rY(Q)) (A.push(s.i, Q.i, D.i), OQ(Q), (Q = D.next), (w = D.next));
      else if ((Q = D) === w) {
        I
          ? I === 1
            ? pQ((Q = FY(Xg(Q), A)), A, B, g, C, E, 2)
            : I === 2 && aY(Q, A, B, g, C, E)
          : pQ(Xg(Q), A, B, g, C, E, 1);
        break;
      }
    }
  }
  function rY(Q) {
    let A = Q.prev,
      B = Q,
      g = Q.next;
    if (AB(A, B, g) >= 0) return !1;
    let C = A.x,
      E = B.x,
      I = g.x,
      w = A.y,
      s = B.y,
      D = g.y,
      M = Math.min(C, E, I),
      G = Math.min(w, s, D),
      Y = Math.max(C, E, I),
      k = Math.max(w, s, D),
      i = g.next;
    for (; i !== A; ) {
      if (i.x >= M && i.x <= Y && i.y >= G && i.y <= k && oQ(C, w, E, s, I, D, i.x, i.y) && AB(i.prev, i, i.next) >= 0)
        return !1;
      i = i.next;
    }
    return !0;
  }
  function nY(Q, A, B, g) {
    let C = Q.prev,
      E = Q,
      I = Q.next;
    if (AB(C, E, I) >= 0) return !1;
    let w = C.x,
      s = E.x,
      D = I.x,
      M = C.y,
      G = E.y,
      Y = I.y,
      k = Math.min(w, s, D),
      i = Math.min(M, G, Y),
      h = Math.max(w, s, D),
      t = Math.max(M, G, Y),
      P = xw(k, i, A, B, g),
      J = xw(h, t, A, B, g),
      o = Q.prevZ,
      e = Q.nextZ;
    for (; o && o.z >= P && e && e.z <= J; ) {
      if (
        (o.x >= k &&
          o.x <= h &&
          o.y >= i &&
          o.y <= t &&
          o !== C &&
          o !== I &&
          oQ(w, M, s, G, D, Y, o.x, o.y) &&
          AB(o.prev, o, o.next) >= 0) ||
        ((o = o.prevZ),
        e.x >= k &&
          e.x <= h &&
          e.y >= i &&
          e.y <= t &&
          e !== C &&
          e !== I &&
          oQ(w, M, s, G, D, Y, e.x, e.y) &&
          AB(e.prev, e, e.next) >= 0)
      )
        return !1;
      e = e.nextZ;
    }
    for (; o && o.z >= P; ) {
      if (
        o.x >= k &&
        o.x <= h &&
        o.y >= i &&
        o.y <= t &&
        o !== C &&
        o !== I &&
        oQ(w, M, s, G, D, Y, o.x, o.y) &&
        AB(o.prev, o, o.next) >= 0
      )
        return !1;
      o = o.prevZ;
    }
    for (; e && e.z <= J; ) {
      if (
        e.x >= k &&
        e.x <= h &&
        e.y >= i &&
        e.y <= t &&
        e !== C &&
        e !== I &&
        oQ(w, M, s, G, D, Y, e.x, e.y) &&
        AB(e.prev, e, e.next) >= 0
      )
        return !1;
      e = e.nextZ;
    }
    return !0;
  }
  function FY(Q, A) {
    let B = Q;
    do {
      let g = B.prev,
        C = B.next.next;
      (!yC(g, C) &&
        QG(g, B, B.next, C) &&
        WQ(g, C) &&
        WQ(C, g) &&
        (A.push(g.i, B.i, C.i), OQ(B), OQ(B.next), (B = Q = C)),
        (B = B.next));
    } while (B !== Q);
    return Xg(B);
  }
  function aY(Q, A, B, g, C, E) {
    let I = Q;
    do {
      let w = I.next.next;
      for (; w !== I.prev; ) {
        if (I.i !== w.i && fY(I, w)) {
          let s = EG(I, w);
          return ((I = Xg(I, I.next)), (s = Xg(s, s.next)), pQ(I, A, B, g, C, E, 0), void pQ(s, A, B, g, C, E, 0));
        }
        w = w.next;
      }
      I = I.next;
    } while (I !== Q);
  }
  function cY(Q, A) {
    let B = Q.x - A.x;
    return (
      B === 0 &&
        ((B = Q.y - A.y), B === 0) &&
        (B = (Q.next.y - Q.y) / (Q.next.x - Q.x) - (A.next.y - A.y) / (A.next.x - A.x)),
      B
    );
  }
  function LY(Q, A) {
    let B = (function (C, E) {
      let I = E,
        w = C.x,
        s = C.y,
        D,
        M = -1 / 0;
      if (yC(C, I)) return I;
      do {
        if (yC(C, I.next)) return I.next;
        if (s <= I.y && s >= I.next.y && I.next.y !== I.y) {
          let h = I.x + ((s - I.y) * (I.next.x - I.x)) / (I.next.y - I.y);
          if (h <= w && h > M && ((M = h), (D = I.x < I.next.x ? I : I.next), h === w)) return D;
        }
        I = I.next;
      } while (I !== E);
      if (!D) return null;
      let G = D,
        Y = D.x,
        k = D.y,
        i = 1 / 0;
      I = D;
      do {
        if (w >= I.x && I.x >= Y && w !== I.x && CG(s < k ? w : M, s, Y, k, s < k ? M : w, s, I.x, I.y)) {
          let h = Math.abs(s - I.y) / (w - I.x);
          WQ(I, C) && (h < i || (h === i && (I.x > D.x || (I.x === D.x && RY(D, I))))) && ((D = I), (i = h));
        }
        I = I.next;
      } while (I !== G);
      return D;
    })(Q, A);
    if (!B) return A;
    let g = EG(B, Q);
    return (Xg(g, g.next), Xg(B, B.next));
  }
  function RY(Q, A) {
    return AB(Q.prev, Q, A.prev) < 0 && AB(A.next, Q, Q.next) < 0;
  }
  function xw(Q, A, B, g, C) {
    return (
      (Q =
        1431655765 &
        ((Q =
          858993459 &
          ((Q = 252645135 & ((Q = 16711935 & ((Q = ((Q - B) * C) | 0) | (Q << 8))) | (Q << 4))) | (Q << 2))) |
          (Q << 1))) |
      ((A =
        1431655765 &
        ((A =
          858993459 &
          ((A = 252645135 & ((A = 16711935 & ((A = ((A - g) * C) | 0) | (A << 8))) | (A << 4))) | (A << 2))) |
          (A << 1))) <<
        1)
    );
  }
  function UY(Q) {
    let A = Q,
      B = Q;
    do ((A.x < B.x || (A.x === B.x && A.y < B.y)) && (B = A), (A = A.next));
    while (A !== Q);
    return B;
  }
  function CG(Q, A, B, g, C, E, I, w) {
    return (
      (C - I) * (A - w) >= (Q - I) * (E - w) &&
      (Q - I) * (g - w) >= (B - I) * (A - w) &&
      (B - I) * (E - w) >= (C - I) * (g - w)
    );
  }
  function oQ(Q, A, B, g, C, E, I, w) {
    return !(Q === I && A === w) && CG(Q, A, B, g, C, E, I, w);
  }
  function fY(Q, A) {
    return (
      Q.next.i !== A.i &&
      Q.prev.i !== A.i &&
      !(function (B, g) {
        let C = B;
        do {
          if (C.i !== B.i && C.next.i !== B.i && C.i !== g.i && C.next.i !== g.i && QG(C, C.next, B, g)) return !0;
          C = C.next;
        } while (C !== B);
        return !1;
      })(Q, A) &&
      ((WQ(Q, A) &&
        WQ(A, Q) &&
        (function (B, g) {
          let C = B,
            E = !1,
            I = (B.x + g.x) / 2,
            w = (B.y + g.y) / 2;
          do
            (C.y > w != C.next.y > w &&
              C.next.y !== C.y &&
              I < ((C.next.x - C.x) * (w - C.y)) / (C.next.y - C.y) + C.x &&
              (E = !E),
              (C = C.next));
          while (C !== B);
          return E;
        })(Q, A) &&
        (AB(Q.prev, Q, A.prev) || AB(Q, A.prev, A))) ||
        (yC(Q, A) && AB(Q.prev, Q, Q.next) > 0 && AB(A.prev, A, A.next) > 0))
    );
  }
  function AB(Q, A, B) {
    return (A.y - Q.y) * (B.x - A.x) - (A.x - Q.x) * (B.y - A.y);
  }
  function yC(Q, A) {
    return Q.x === A.x && Q.y === A.y;
  }
  function QG(Q, A, B, g) {
    let C = xE(AB(Q, A, B)),
      E = xE(AB(Q, A, g)),
      I = xE(AB(B, g, Q)),
      w = xE(AB(B, g, A));
    return (
      (C !== E && I !== w) ||
      !(C !== 0 || !ZE(Q, B, A)) ||
      !(E !== 0 || !ZE(Q, g, A)) ||
      !(I !== 0 || !ZE(B, Q, g)) ||
      !(w !== 0 || !ZE(B, A, g))
    );
  }
  function ZE(Q, A, B) {
    return (
      A.x <= Math.max(Q.x, B.x) && A.x >= Math.min(Q.x, B.x) && A.y <= Math.max(Q.y, B.y) && A.y >= Math.min(Q.y, B.y)
    );
  }
  function xE(Q) {
    return Q > 0 ? 1 : Q < 0 ? -1 : 0;
  }
  function WQ(Q, A) {
    return AB(Q.prev, Q, Q.next) < 0
      ? AB(Q, A, Q.next) >= 0 && AB(Q, Q.prev, A) >= 0
      : AB(Q, A, Q.prev) < 0 || AB(Q, Q.next, A) < 0;
  }
  function EG(Q, A) {
    let B = uw(Q.i, Q.x, Q.y),
      g = uw(A.i, A.x, A.y),
      C = Q.next,
      E = A.prev;
    return (
      (Q.next = A),
      (A.prev = Q),
      (B.next = C),
      (C.prev = B),
      (g.next = B),
      (B.prev = g),
      (E.next = g),
      (g.prev = E),
      g
    );
  }
  function BM(Q, A, B, g) {
    let C = uw(Q, A, B);
    return (g ? ((C.next = g.next), (C.prev = g), (g.next.prev = C), (g.next = C)) : ((C.prev = C), (C.next = C)), C);
  }
  function OQ(Q) {
    ((Q.next.prev = Q.prev),
      (Q.prev.next = Q.next),
      Q.prevZ && (Q.prevZ.nextZ = Q.nextZ),
      Q.nextZ && (Q.nextZ.prevZ = Q.prevZ));
  }
  function uw(Q, A, B) {
    return { i: Q, x: A, y: B, prev: null, next: null, z: 0, prevZ: null, nextZ: null, steiner: !1 };
  }
  var zw = class {
      static triangulate(A, B, g = 2) {
        return vY(A, B, g);
      }
    },
    TB = class {
      static area(A) {
        let B = A.length,
          g = 0;
        for (let C = B - 1, E = 0; E < B; C = E++) g += A[C].x * A[E].y - A[E].x * A[C].y;
        return 0.5 * g;
      }
      static isClockWise(A) {
        return TB.area(A) < 0;
      }
      static triangulateShape(A, B) {
        let g = [],
          C = [],
          E = [];
        (gM(A), CM(g, A));
        let I = A.length;
        B.forEach(gM);
        for (let s = 0; s < B.length; s++) (C.push(I), (I += B[s].length), CM(g, B[s]));
        let w = zw.triangulate(g, C);
        for (let s = 0; s < w.length; s += 3) E.push(w.slice(s, s + 3));
        return E;
      }
    };
  function gM(Q) {
    let A = Q.length;
    A > 2 && Q[A - 1].equals(Q[0]) && Q.pop();
  }
  function CM(Q, A) {
    for (let B = 0; B < A.length; B++) (Q.push(A[B].x), Q.push(A[B].y));
  }
  var KC = class extends qA {
      constructor(A = new HQ([new CA(0.5, 0.5), new CA(-0.5, 0.5), new CA(-0.5, -0.5), new CA(0.5, -0.5)]), B = {}) {
        (super(),
          (this.type = "ExtrudeGeometry"),
          (this.parameters = { shapes: A, options: B }),
          (A = Array.isArray(A) ? A : [A]));
        let g = this,
          C = [],
          E = [];
        for (let w = 0, s = A.length; w < s; w++) I(A[w]);
        function I(w) {
          let s = [],
            D = B.curveSegments !== void 0 ? B.curveSegments : 12,
            M = B.steps !== void 0 ? B.steps : 1,
            G = B.depth !== void 0 ? B.depth : 1,
            Y = B.bevelEnabled === void 0 || B.bevelEnabled,
            k = B.bevelThickness !== void 0 ? B.bevelThickness : 0.2,
            i = B.bevelSize !== void 0 ? B.bevelSize : k - 0.1,
            h = B.bevelOffset !== void 0 ? B.bevelOffset : 0,
            t = B.bevelSegments !== void 0 ? B.bevelSegments : 3,
            P = B.extrudePath,
            J = B.UVGenerator !== void 0 ? B.UVGenerator : bY,
            o,
            e,
            a,
            L,
            f,
            m = !1;
          (P &&
            ((o = P.getSpacedPoints(M)),
            (m = !0),
            (Y = !1),
            (e = P.computeFrenetFrames(M, !1)),
            (a = new c()),
            (L = new c()),
            (f = new c())),
            Y || ((t = 0), (k = 0), (i = 0), (h = 0)));
          let b = w.extractPoints(D),
            Z = b.shape,
            x = b.holes;
          if (!TB.isClockWise(Z)) {
            Z = Z.reverse();
            for (let U = 0, S = x.length; U < S; U++) {
              let F = x[U];
              TB.isClockWise(F) && (x[U] = F.reverse());
            }
          }
          function T(U) {
            let S = 10000000000000001e-36,
              F = U[0];
            for (let l = 1; l <= U.length; l++) {
              let R = l % U.length,
                p = U[R],
                K = p.x - F.x,
                N = p.y - F.y,
                AA = K * K + N * N,
                DA = Math.max(Math.abs(p.x), Math.abs(p.y), Math.abs(F.x), Math.abs(F.y));
              AA <= S * DA * DA ? (U.splice(R, 1), l--) : (F = p);
            }
          }
          (T(Z), x.forEach(T));
          let q = x.length,
            u = Z;
          for (let U = 0; U < q; U++) {
            let S = x[U];
            Z = Z.concat(S);
          }
          function O(U, S, F) {
            return (S || console.error("THREE.ExtrudeGeometry: vec does not exist"), U.clone().addScaledVector(S, F));
          }
          let d = Z.length;
          function gA(U, S, F) {
            let l,
              R,
              p,
              K = U.x - S.x,
              N = U.y - S.y,
              AA = F.x - U.x,
              DA = F.y - U.y,
              BA = K * K + N * N,
              kA = K * DA - N * AA;
            if (Math.abs(kA) > Number.EPSILON) {
              let hA = Math.sqrt(BA),
                eA = Math.sqrt(AA * AA + DA * DA),
                yA = S.x - N / hA,
                zA = S.y + K / hA,
                HA = ((F.x - DA / eA - yA) * DA - (F.y + AA / eA - zA) * AA) / (K * DA - N * AA);
              ((l = yA + K * HA - U.x), (R = zA + N * HA - U.y));
              let sA = l * l + R * R;
              if (sA <= 2) return new CA(l, R);
              p = Math.sqrt(sA / 2);
            } else {
              let hA = !1;
              (K > Number.EPSILON
                ? AA > Number.EPSILON && (hA = !0)
                : K < -Number.EPSILON
                  ? AA < -Number.EPSILON && (hA = !0)
                  : Math.sign(N) === Math.sign(DA) && (hA = !0),
                hA ? ((l = -N), (R = K), (p = Math.sqrt(BA))) : ((l = K), (R = N), (p = Math.sqrt(BA / 2))));
            }
            return new CA(l / p, R / p);
          }
          let V = [];
          for (let U = 0, S = u.length, F = S - 1, l = U + 1; U < S; U++, F++, l++)
            (F === S && (F = 0), l === S && (l = 0), (V[U] = gA(u[U], u[F], u[l])));
          let GA = [],
            JA,
            YA,
            SA = V.concat();
          for (let U = 0, S = q; U < S; U++) {
            let F = x[U];
            JA = [];
            for (let l = 0, R = F.length, p = R - 1, K = l + 1; l < R; l++, p++, K++)
              (p === R && (p = 0), K === R && (K = 0), (JA[l] = gA(F[l], F[p], F[K])));
            (GA.push(JA), (SA = SA.concat(JA)));
          }
          if (t === 0) YA = TB.triangulateShape(u, x);
          else {
            let U = [],
              S = [];
            for (let F = 0; F < t; F++) {
              let l = F / t,
                R = k * Math.cos((l * Math.PI) / 2),
                p = i * Math.sin((l * Math.PI) / 2) + h;
              for (let K = 0, N = u.length; K < N; K++) {
                let AA = O(u[K], V[K], p);
                (vA(AA.x, AA.y, -R), l === 0 && U.push(AA));
              }
              for (let K = 0, N = q; K < N; K++) {
                let AA = x[K];
                JA = GA[K];
                let DA = [];
                for (let BA = 0, kA = AA.length; BA < kA; BA++) {
                  let hA = O(AA[BA], JA[BA], p);
                  (vA(hA.x, hA.y, -R), l === 0 && DA.push(hA));
                }
                l === 0 && S.push(DA);
              }
            }
            YA = TB.triangulateShape(U, S);
          }
          let _ = YA.length,
            EA = i + h;
          for (let U = 0; U < d; U++) {
            let S = Y ? O(Z[U], SA[U], EA) : Z[U];
            m
              ? (L.copy(e.normals[0]).multiplyScalar(S.x),
                a.copy(e.binormals[0]).multiplyScalar(S.y),
                f.copy(o[0]).add(L).add(a),
                vA(f.x, f.y, f.z))
              : vA(S.x, S.y, 0);
          }
          for (let U = 1; U <= M; U++)
            for (let S = 0; S < d; S++) {
              let F = Y ? O(Z[S], SA[S], EA) : Z[S];
              m
                ? (L.copy(e.normals[U]).multiplyScalar(F.x),
                  a.copy(e.binormals[U]).multiplyScalar(F.y),
                  f.copy(o[U]).add(L).add(a),
                  vA(f.x, f.y, f.z))
                : vA(F.x, F.y, (G / M) * U);
            }
          for (let U = t - 1; U >= 0; U--) {
            let S = U / t,
              F = k * Math.cos((S * Math.PI) / 2),
              l = i * Math.sin((S * Math.PI) / 2) + h;
            for (let R = 0, p = u.length; R < p; R++) {
              let K = O(u[R], V[R], l);
              vA(K.x, K.y, G + F);
            }
            for (let R = 0, p = x.length; R < p; R++) {
              let K = x[R];
              JA = GA[R];
              for (let N = 0, AA = K.length; N < AA; N++) {
                let DA = O(K[N], JA[N], l);
                m ? vA(DA.x, DA.y + o[M - 1].y, o[M - 1].x + F) : vA(DA.x, DA.y, G + F);
              }
            }
          }
          function QA(U, S) {
            let F = U.length;
            for (; --F >= 0; ) {
              let l = F,
                R = F - 1;
              R < 0 && (R = U.length - 1);
              for (let p = 0, K = M + 2 * t; p < K; p++) {
                let N = d * p,
                  AA = d * (p + 1);
                r(S + l + N, S + R + N, S + R + AA, S + l + AA);
              }
            }
          }
          function vA(U, S, F) {
            (s.push(U), s.push(S), s.push(F));
          }
          function fA(U, S, F) {
            (v(U), v(S), v(F));
            let l = C.length / 3,
              R = J.generateTopUV(g, C, l - 3, l - 2, l - 1);
            (y(R[0]), y(R[1]), y(R[2]));
          }
          function r(U, S, F, l) {
            (v(U), v(S), v(l), v(S), v(F), v(l));
            let R = C.length / 3,
              p = J.generateSideWallUV(g, C, R - 6, R - 3, R - 2, R - 1);
            (y(p[0]), y(p[1]), y(p[3]), y(p[1]), y(p[2]), y(p[3]));
          }
          function v(U) {
            (C.push(s[3 * U + 0]), C.push(s[3 * U + 1]), C.push(s[3 * U + 2]));
          }
          function y(U) {
            (E.push(U.x), E.push(U.y));
          }
          ((function () {
            let U = C.length / 3;
            if (Y) {
              let S = 0,
                F = d * S;
              for (let l = 0; l < _; l++) {
                let R = YA[l];
                fA(R[2] + F, R[1] + F, R[0] + F);
              }
              ((S = M + 2 * t), (F = d * S));
              for (let l = 0; l < _; l++) {
                let R = YA[l];
                fA(R[0] + F, R[1] + F, R[2] + F);
              }
            } else {
              for (let S = 0; S < _; S++) {
                let F = YA[S];
                fA(F[2], F[1], F[0]);
              }
              for (let S = 0; S < _; S++) {
                let F = YA[S];
                fA(F[0] + d * M, F[1] + d * M, F[2] + d * M);
              }
            }
            g.addGroup(U, C.length / 3 - U, 0);
          })(),
            (function () {
              let U = C.length / 3,
                S = 0;
              (QA(u, S), (S += u.length));
              for (let F = 0, l = x.length; F < l; F++) {
                let R = x[F];
                (QA(R, S), (S += R.length));
              }
              g.addGroup(U, C.length / 3 - U, 1);
            })());
        }
        (this.setAttribute("position", new FA(C, 3)),
          this.setAttribute("uv", new FA(E, 2)),
          this.computeVertexNormals());
      }
      copy(A) {
        return (super.copy(A), (this.parameters = Object.assign({}, A.parameters)), this);
      }
      toJSON() {
        let A = super.toJSON();
        return (function (B, g, C) {
          if (((C.shapes = []), Array.isArray(B)))
            for (let E = 0, I = B.length; E < I; E++) {
              let w = B[E];
              C.shapes.push(w.uuid);
            }
          else C.shapes.push(B.uuid);
          return (
            (C.options = Object.assign({}, g)),
            g.extrudePath !== void 0 && (C.options.extrudePath = g.extrudePath.toJSON()),
            C
          );
        })(this.parameters.shapes, this.parameters.options, A);
      }
      static fromJSON(A, B) {
        let g = [];
        for (let E = 0, I = A.shapes.length; E < I; E++) {
          let w = B[A.shapes[E]];
          g.push(w);
        }
        let C = A.options.extrudePath;
        return (C !== void 0 && (A.options.extrudePath = new II[C.type]().fromJSON(C)), new KC(g, A.options));
      }
    },
    bY = {
      generateTopUV: function (Q, A, B, g, C) {
        let E = A[3 * B],
          I = A[3 * B + 1],
          w = A[3 * g],
          s = A[3 * g + 1],
          D = A[3 * C],
          M = A[3 * C + 1];
        return [new CA(E, I), new CA(w, s), new CA(D, M)];
      },
      generateSideWallUV: function (Q, A, B, g, C, E) {
        let I = A[3 * B],
          w = A[3 * B + 1],
          s = A[3 * B + 2],
          D = A[3 * g],
          M = A[3 * g + 1],
          G = A[3 * g + 2],
          Y = A[3 * C],
          k = A[3 * C + 1],
          i = A[3 * C + 2],
          h = A[3 * E],
          t = A[3 * E + 1],
          P = A[3 * E + 2];
        return Math.abs(w - M) < Math.abs(I - D)
          ? [new CA(I, 1 - s), new CA(D, 1 - G), new CA(Y, 1 - i), new CA(h, 1 - P)]
          : [new CA(w, 1 - s), new CA(M, 1 - G), new CA(k, 1 - i), new CA(t, 1 - P)];
      },
    },
    NC = class extends Qg {
      constructor(A = 1, B = 0) {
        let g = (1 + Math.sqrt(5)) / 2;
        (super(
          [
            -1,
            g,
            0,
            1,
            g,
            0,
            -1,
            -g,
            0,
            1,
            -g,
            0,
            0,
            -1,
            g,
            0,
            1,
            g,
            0,
            -1,
            -g,
            0,
            1,
            -g,
            g,
            0,
            -1,
            g,
            0,
            1,
            -g,
            0,
            -1,
            -g,
            0,
            1,
          ],
          [
            0, 11, 5, 0, 5, 1, 0, 1, 7, 0, 7, 10, 0, 10, 11, 1, 5, 9, 5, 11, 4, 11, 10, 2, 10, 7, 6, 7, 1, 8, 3, 9, 4,
            3, 4, 2, 3, 2, 6, 3, 6, 8, 3, 8, 9, 4, 9, 5, 2, 4, 11, 6, 2, 10, 8, 6, 7, 9, 8, 1,
          ],
          A,
          B,
        ),
          (this.type = "IcosahedronGeometry"),
          (this.parameters = { radius: A, detail: B }));
      }
      static fromJSON(A) {
        return new NC(A.radius, A.detail);
      }
    },
    ZC = class extends qA {
      constructor(A = [new CA(0, -0.5), new CA(0.5, 0), new CA(0, 0.5)], B = 12, g = 0, C = 2 * Math.PI) {
        (super(),
          (this.type = "LatheGeometry"),
          (this.parameters = { points: A, segments: B, phiStart: g, phiLength: C }),
          (B = Math.floor(B)),
          (C = TA(C, 0, 2 * Math.PI)));
        let E = [],
          I = [],
          w = [],
          s = [],
          D = [],
          M = 1 / B,
          G = new c(),
          Y = new CA(),
          k = new c(),
          i = new c(),
          h = new c(),
          t = 0,
          P = 0;
        for (let J = 0; J <= A.length - 1; J++)
          switch (J) {
            case 0:
              ((t = A[J + 1].x - A[J].x),
                (P = A[J + 1].y - A[J].y),
                (k.x = 1 * P),
                (k.y = -t),
                (k.z = 0 * P),
                h.copy(k),
                k.normalize(),
                s.push(k.x, k.y, k.z));
              break;
            case A.length - 1:
              s.push(h.x, h.y, h.z);
              break;
            default:
              ((t = A[J + 1].x - A[J].x),
                (P = A[J + 1].y - A[J].y),
                (k.x = 1 * P),
                (k.y = -t),
                (k.z = 0 * P),
                i.copy(k),
                (k.x += h.x),
                (k.y += h.y),
                (k.z += h.z),
                k.normalize(),
                s.push(k.x, k.y, k.z),
                h.copy(i));
          }
        for (let J = 0; J <= B; J++) {
          let o = g + J * M * C,
            e = Math.sin(o),
            a = Math.cos(o);
          for (let L = 0; L <= A.length - 1; L++) {
            ((G.x = A[L].x * e),
              (G.y = A[L].y),
              (G.z = A[L].x * a),
              I.push(G.x, G.y, G.z),
              (Y.x = J / B),
              (Y.y = L / (A.length - 1)),
              w.push(Y.x, Y.y));
            let f = s[3 * L + 0] * e,
              m = s[3 * L + 1],
              b = s[3 * L + 0] * a;
            D.push(f, m, b);
          }
        }
        for (let J = 0; J < B; J++)
          for (let o = 0; o < A.length - 1; o++) {
            let e = o + J * A.length,
              a = e,
              L = e + A.length,
              f = e + A.length + 1,
              m = e + 1;
            (E.push(a, L, m), E.push(f, m, L));
          }
        (this.setIndex(E),
          this.setAttribute("position", new FA(I, 3)),
          this.setAttribute("uv", new FA(w, 2)),
          this.setAttribute("normal", new FA(D, 3)));
      }
      copy(A) {
        return (super.copy(A), (this.parameters = Object.assign({}, A.parameters)), this);
      }
      static fromJSON(A) {
        return new ZC(A.points, A.segments, A.phiStart, A.phiLength);
      }
    },
    xC = class extends Qg {
      constructor(A = 1, B = 0) {
        (super(
          [1, 0, 0, -1, 0, 0, 0, 1, 0, 0, -1, 0, 0, 0, 1, 0, 0, -1],
          [0, 2, 4, 0, 4, 3, 0, 3, 5, 0, 5, 2, 1, 2, 5, 1, 5, 3, 1, 3, 4, 1, 4, 2],
          A,
          B,
        ),
          (this.type = "OctahedronGeometry"),
          (this.parameters = { radius: A, detail: B }));
      }
      static fromJSON(A) {
        return new xC(A.radius, A.detail);
      }
    },
    bg = class extends qA {
      constructor(A = 1, B = 1, g = 1, C = 1) {
        (super(),
          (this.type = "PlaneGeometry"),
          (this.parameters = { width: A, height: B, widthSegments: g, heightSegments: C }));
        let E = A / 2,
          I = B / 2,
          w = Math.floor(g),
          s = Math.floor(C),
          D = w + 1,
          M = s + 1,
          G = A / w,
          Y = B / s,
          k = [],
          i = [],
          h = [],
          t = [];
        for (let P = 0; P < M; P++) {
          let J = P * Y - I;
          for (let o = 0; o < D; o++) {
            let e = o * G - E;
            (i.push(e, -J, 0), h.push(0, 0, 1), t.push(o / w), t.push(1 - P / s));
          }
        }
        for (let P = 0; P < s; P++)
          for (let J = 0; J < w; J++) {
            let o = J + D * P,
              e = J + D * (P + 1),
              a = J + 1 + D * (P + 1),
              L = J + 1 + D * P;
            (k.push(o, e, L), k.push(e, a, L));
          }
        (this.setIndex(k),
          this.setAttribute("position", new FA(i, 3)),
          this.setAttribute("normal", new FA(h, 3)),
          this.setAttribute("uv", new FA(t, 2)));
      }
      copy(A) {
        return (super.copy(A), (this.parameters = Object.assign({}, A.parameters)), this);
      }
      static fromJSON(A) {
        return new bg(A.width, A.height, A.widthSegments, A.heightSegments);
      }
    },
    uC = class extends qA {
      constructor(A = 0.5, B = 1, g = 32, C = 1, E = 0, I = 2 * Math.PI) {
        (super(),
          (this.type = "RingGeometry"),
          (this.parameters = {
            innerRadius: A,
            outerRadius: B,
            thetaSegments: g,
            phiSegments: C,
            thetaStart: E,
            thetaLength: I,
          }),
          (g = Math.max(3, g)));
        let w = [],
          s = [],
          D = [],
          M = [],
          G = A,
          Y = (B - A) / (C = Math.max(1, C)),
          k = new c(),
          i = new CA();
        for (let h = 0; h <= C; h++) {
          for (let t = 0; t <= g; t++) {
            let P = E + (t / g) * I;
            ((k.x = G * Math.cos(P)),
              (k.y = G * Math.sin(P)),
              s.push(k.x, k.y, k.z),
              D.push(0, 0, 1),
              (i.x = (k.x / B + 1) / 2),
              (i.y = (k.y / B + 1) / 2),
              M.push(i.x, i.y));
          }
          G += Y;
        }
        for (let h = 0; h < C; h++) {
          let t = h * (g + 1);
          for (let P = 0; P < g; P++) {
            let J = P + t,
              o = J,
              e = J + g + 1,
              a = J + g + 2,
              L = J + 1;
            (w.push(o, e, L), w.push(e, a, L));
          }
        }
        (this.setIndex(w),
          this.setAttribute("position", new FA(s, 3)),
          this.setAttribute("normal", new FA(D, 3)),
          this.setAttribute("uv", new FA(M, 2)));
      }
      copy(A) {
        return (super.copy(A), (this.parameters = Object.assign({}, A.parameters)), this);
      }
      static fromJSON(A) {
        return new uC(A.innerRadius, A.outerRadius, A.thetaSegments, A.phiSegments, A.thetaStart, A.thetaLength);
      }
    },
    zC = class extends qA {
      constructor(A = new HQ([new CA(0, 0.5), new CA(-0.5, -0.5), new CA(0.5, -0.5)]), B = 12) {
        (super(), (this.type = "ShapeGeometry"), (this.parameters = { shapes: A, curveSegments: B }));
        let g = [],
          C = [],
          E = [],
          I = [],
          w = 0,
          s = 0;
        if (Array.isArray(A) === !1) D(A);
        else for (let M = 0; M < A.length; M++) (D(A[M]), this.addGroup(w, s, M), (w += s), (s = 0));
        function D(M) {
          let G = C.length / 3,
            Y = M.extractPoints(B),
            k = Y.shape,
            i = Y.holes;
          TB.isClockWise(k) === !1 && (k = k.reverse());
          for (let t = 0, P = i.length; t < P; t++) {
            let J = i[t];
            TB.isClockWise(J) === !0 && (i[t] = J.reverse());
          }
          let h = TB.triangulateShape(k, i);
          for (let t = 0, P = i.length; t < P; t++) {
            let J = i[t];
            k = k.concat(J);
          }
          for (let t = 0, P = k.length; t < P; t++) {
            let J = k[t];
            (C.push(J.x, J.y, 0), E.push(0, 0, 1), I.push(J.x, J.y));
          }
          for (let t = 0, P = h.length; t < P; t++) {
            let J = h[t],
              o = J[0] + G,
              e = J[1] + G,
              a = J[2] + G;
            (g.push(o, e, a), (s += 3));
          }
        }
        (this.setIndex(g),
          this.setAttribute("position", new FA(C, 3)),
          this.setAttribute("normal", new FA(E, 3)),
          this.setAttribute("uv", new FA(I, 2)));
      }
      copy(A) {
        return (super.copy(A), (this.parameters = Object.assign({}, A.parameters)), this);
      }
      toJSON() {
        let A = super.toJSON();
        return (function (B, g) {
          if (((g.shapes = []), Array.isArray(B)))
            for (let C = 0, E = B.length; C < E; C++) {
              let I = B[C];
              g.shapes.push(I.uuid);
            }
          else g.shapes.push(B.uuid);
          return g;
        })(this.parameters.shapes, A);
      }
      static fromJSON(A, B) {
        let g = [];
        for (let C = 0, E = A.shapes.length; C < E; C++) {
          let I = B[A.shapes[C]];
          g.push(I);
        }
        return new zC(g, A.curveSegments);
      }
    },
    HC = class extends qA {
      constructor(A = 1, B = 32, g = 16, C = 0, E = 2 * Math.PI, I = 0, w = Math.PI) {
        (super(),
          (this.type = "SphereGeometry"),
          (this.parameters = {
            radius: A,
            widthSegments: B,
            heightSegments: g,
            phiStart: C,
            phiLength: E,
            thetaStart: I,
            thetaLength: w,
          }),
          (B = Math.max(3, Math.floor(B))),
          (g = Math.max(2, Math.floor(g))));
        let s = Math.min(I + w, Math.PI),
          D = 0,
          M = [],
          G = new c(),
          Y = new c(),
          k = [],
          i = [],
          h = [],
          t = [];
        for (let P = 0; P <= g; P++) {
          let J = [],
            o = P / g,
            e = 0;
          P === 0 && I === 0 ? (e = 0.5 / B) : P === g && s === Math.PI && (e = -0.5 / B);
          for (let a = 0; a <= B; a++) {
            let L = a / B;
            ((G.x = -A * Math.cos(C + L * E) * Math.sin(I + o * w)),
              (G.y = A * Math.cos(I + o * w)),
              (G.z = A * Math.sin(C + L * E) * Math.sin(I + o * w)),
              i.push(G.x, G.y, G.z),
              Y.copy(G).normalize(),
              h.push(Y.x, Y.y, Y.z),
              t.push(L + e, 1 - o),
              J.push(D++));
          }
          M.push(J);
        }
        for (let P = 0; P < g; P++)
          for (let J = 0; J < B; J++) {
            let o = M[P][J + 1],
              e = M[P][J],
              a = M[P + 1][J],
              L = M[P + 1][J + 1];
            ((P !== 0 || I > 0) && k.push(o, e, L), (P !== g - 1 || s < Math.PI) && k.push(e, a, L));
          }
        (this.setIndex(k),
          this.setAttribute("position", new FA(i, 3)),
          this.setAttribute("normal", new FA(h, 3)),
          this.setAttribute("uv", new FA(t, 2)));
      }
      copy(A) {
        return (super.copy(A), (this.parameters = Object.assign({}, A.parameters)), this);
      }
      static fromJSON(A) {
        return new HC(
          A.radius,
          A.widthSegments,
          A.heightSegments,
          A.phiStart,
          A.phiLength,
          A.thetaStart,
          A.thetaLength,
        );
      }
    },
    pC = class extends Qg {
      constructor(A = 1, B = 0) {
        (super([1, 1, 1, -1, -1, 1, -1, 1, -1, 1, -1, -1], [2, 1, 0, 0, 3, 2, 1, 3, 0, 2, 3, 1], A, B),
          (this.type = "TetrahedronGeometry"),
          (this.parameters = { radius: A, detail: B }));
      }
      static fromJSON(A) {
        return new pC(A.radius, A.detail);
      }
    },
    WC = class extends qA {
      constructor(A = 1, B = 0.4, g = 12, C = 48, E = 2 * Math.PI) {
        (super(),
          (this.type = "TorusGeometry"),
          (this.parameters = { radius: A, tube: B, radialSegments: g, tubularSegments: C, arc: E }),
          (g = Math.floor(g)),
          (C = Math.floor(C)));
        let I = [],
          w = [],
          s = [],
          D = [],
          M = new c(),
          G = new c(),
          Y = new c();
        for (let k = 0; k <= g; k++)
          for (let i = 0; i <= C; i++) {
            let h = (i / C) * E,
              t = (k / g) * Math.PI * 2;
            ((G.x = (A + B * Math.cos(t)) * Math.cos(h)),
              (G.y = (A + B * Math.cos(t)) * Math.sin(h)),
              (G.z = B * Math.sin(t)),
              w.push(G.x, G.y, G.z),
              (M.x = A * Math.cos(h)),
              (M.y = A * Math.sin(h)),
              Y.subVectors(G, M).normalize(),
              s.push(Y.x, Y.y, Y.z),
              D.push(i / C),
              D.push(k / g));
          }
        for (let k = 1; k <= g; k++)
          for (let i = 1; i <= C; i++) {
            let h = (C + 1) * k + i - 1,
              t = (C + 1) * (k - 1) + i - 1,
              P = (C + 1) * (k - 1) + i,
              J = (C + 1) * k + i;
            (I.push(h, t, J), I.push(t, P, J));
          }
        (this.setIndex(I),
          this.setAttribute("position", new FA(w, 3)),
          this.setAttribute("normal", new FA(s, 3)),
          this.setAttribute("uv", new FA(D, 2)));
      }
      copy(A) {
        return (super.copy(A), (this.parameters = Object.assign({}, A.parameters)), this);
      }
      static fromJSON(A) {
        return new WC(A.radius, A.tube, A.radialSegments, A.tubularSegments, A.arc);
      }
    },
    OC = class extends qA {
      constructor(A = 1, B = 0.4, g = 64, C = 8, E = 2, I = 3) {
        (super(),
          (this.type = "TorusKnotGeometry"),
          (this.parameters = { radius: A, tube: B, tubularSegments: g, radialSegments: C, p: E, q: I }),
          (g = Math.floor(g)),
          (C = Math.floor(C)));
        let w = [],
          s = [],
          D = [],
          M = [],
          G = new c(),
          Y = new c(),
          k = new c(),
          i = new c(),
          h = new c(),
          t = new c(),
          P = new c();
        for (let o = 0; o <= g; ++o) {
          let e = (o / g) * E * Math.PI * 2;
          (J(e, E, I, A, k),
            J(e + 0.01, E, I, A, i),
            t.subVectors(i, k),
            P.addVectors(i, k),
            h.crossVectors(t, P),
            P.crossVectors(h, t),
            h.normalize(),
            P.normalize());
          for (let a = 0; a <= C; ++a) {
            let L = (a / C) * Math.PI * 2,
              f = -B * Math.cos(L),
              m = B * Math.sin(L);
            ((G.x = k.x + (f * P.x + m * h.x)),
              (G.y = k.y + (f * P.y + m * h.y)),
              (G.z = k.z + (f * P.z + m * h.z)),
              s.push(G.x, G.y, G.z),
              Y.subVectors(G, k).normalize(),
              D.push(Y.x, Y.y, Y.z),
              M.push(o / g),
              M.push(a / C));
          }
        }
        for (let o = 1; o <= g; o++)
          for (let e = 1; e <= C; e++) {
            let a = (C + 1) * (o - 1) + (e - 1),
              L = (C + 1) * o + (e - 1),
              f = (C + 1) * o + e,
              m = (C + 1) * (o - 1) + e;
            (w.push(a, L, m), w.push(L, f, m));
          }
        function J(o, e, a, L, f) {
          let m = Math.cos(o),
            b = Math.sin(o),
            Z = (a / e) * o,
            x = Math.cos(Z);
          ((f.x = L * (2 + x) * 0.5 * m), (f.y = L * (2 + x) * b * 0.5), (f.z = L * Math.sin(Z) * 0.5));
        }
        (this.setIndex(w),
          this.setAttribute("position", new FA(s, 3)),
          this.setAttribute("normal", new FA(D, 3)),
          this.setAttribute("uv", new FA(M, 2)));
      }
      copy(A) {
        return (super.copy(A), (this.parameters = Object.assign({}, A.parameters)), this);
      }
      static fromJSON(A) {
        return new OC(A.radius, A.tube, A.tubularSegments, A.radialSegments, A.p, A.q);
      }
    },
    VC = class extends qA {
      constructor(A = new xQ(new c(-1, -1, 0), new c(-1, 1, 0), new c(1, 1, 0)), B = 64, g = 1, C = 8, E = !1) {
        (super(),
          (this.type = "TubeGeometry"),
          (this.parameters = { path: A, tubularSegments: B, radius: g, radialSegments: C, closed: E }));
        let I = A.computeFrenetFrames(B, E);
        ((this.tangents = I.tangents), (this.normals = I.normals), (this.binormals = I.binormals));
        let w = new c(),
          s = new c(),
          D = new CA(),
          M = new c(),
          G = [],
          Y = [],
          k = [],
          i = [];
        function h(t) {
          M = A.getPointAt(t / B, M);
          let P = I.normals[t],
            J = I.binormals[t];
          for (let o = 0; o <= C; o++) {
            let e = (o / C) * Math.PI * 2,
              a = Math.sin(e),
              L = -Math.cos(e);
            ((s.x = L * P.x + a * J.x),
              (s.y = L * P.y + a * J.y),
              (s.z = L * P.z + a * J.z),
              s.normalize(),
              Y.push(s.x, s.y, s.z),
              (w.x = M.x + g * s.x),
              (w.y = M.y + g * s.y),
              (w.z = M.z + g * s.z),
              G.push(w.x, w.y, w.z));
          }
        }
        ((function () {
          for (let t = 0; t < B; t++) h(t);
          (h(E === !1 ? B : 0),
            (function () {
              for (let t = 0; t <= B; t++)
                for (let P = 0; P <= C; P++) ((D.x = t / B), (D.y = P / C), k.push(D.x, D.y));
            })(),
            (function () {
              for (let t = 1; t <= B; t++)
                for (let P = 1; P <= C; P++) {
                  let J = (C + 1) * (t - 1) + (P - 1),
                    o = (C + 1) * t + (P - 1),
                    e = (C + 1) * t + P,
                    a = (C + 1) * (t - 1) + P;
                  (i.push(J, o, a), i.push(o, e, a));
                }
            })());
        })(),
          this.setIndex(i),
          this.setAttribute("position", new FA(G, 3)),
          this.setAttribute("normal", new FA(Y, 3)),
          this.setAttribute("uv", new FA(k, 2)));
      }
      copy(A) {
        return (super.copy(A), (this.parameters = Object.assign({}, A.parameters)), this);
      }
      toJSON() {
        let A = super.toJSON();
        return ((A.path = this.parameters.path.toJSON()), A);
      }
      static fromJSON(A) {
        return new VC(new II[A.path.type]().fromJSON(A.path), A.tubularSegments, A.radius, A.radialSegments, A.closed);
      }
    },
    DI = class extends qA {
      constructor(A = null) {
        if ((super(), (this.type = "WireframeGeometry"), (this.parameters = { geometry: A }), A !== null)) {
          let B = [],
            g = new Set(),
            C = new c(),
            E = new c();
          if (A.index !== null) {
            let I = A.attributes.position,
              w = A.index,
              s = A.groups;
            s.length === 0 && (s = [{ start: 0, count: w.count, materialIndex: 0 }]);
            for (let D = 0, M = s.length; D < M; ++D) {
              let G = s[D],
                Y = G.start;
              for (let k = Y, i = Y + G.count; k < i; k += 3)
                for (let h = 0; h < 3; h++) {
                  let t = w.getX(k + h),
                    P = w.getX(k + ((h + 1) % 3));
                  (C.fromBufferAttribute(I, t),
                    E.fromBufferAttribute(I, P),
                    QM(C, E, g) === !0 && (B.push(C.x, C.y, C.z), B.push(E.x, E.y, E.z)));
                }
            }
          } else {
            let I = A.attributes.position;
            for (let w = 0, s = I.count / 3; w < s; w++)
              for (let D = 0; D < 3; D++) {
                let M = 3 * w + D,
                  G = 3 * w + ((D + 1) % 3);
                (C.fromBufferAttribute(I, M),
                  E.fromBufferAttribute(I, G),
                  QM(C, E, g) === !0 && (B.push(C.x, C.y, C.z), B.push(E.x, E.y, E.z)));
              }
          }
          this.setAttribute("position", new FA(B, 3));
        }
      }
      copy(A) {
        return (super.copy(A), (this.parameters = Object.assign({}, A.parameters)), this);
      }
    };
  function QM(Q, A, B) {
    let g = `${Q.x},${Q.y},${Q.z}-${A.x},${A.y},${A.z}`,
      C = `${A.x},${A.y},${A.z}-${Q.x},${Q.y},${Q.z}`;
    return B.has(g) !== !0 && B.has(C) !== !0 && (B.add(g), B.add(C), !0);
  }
  var Mi = Object.freeze({
    __proto__: null,
    BoxGeometry: og,
    CapsuleGeometry: bC,
    CircleGeometry: jC,
    ConeGeometry: lC,
    CylinderGeometry: dg,
    DodecahedronGeometry: TC,
    EdgesGeometry: BI,
    ExtrudeGeometry: KC,
    IcosahedronGeometry: NC,
    LatheGeometry: ZC,
    OctahedronGeometry: xC,
    PlaneGeometry: bg,
    PolyhedronGeometry: Qg,
    RingGeometry: uC,
    ShapeGeometry: zC,
    SphereGeometry: HC,
    TetrahedronGeometry: pC,
    TorusGeometry: WC,
    TorusKnotGeometry: OC,
    TubeGeometry: VC,
    WireframeGeometry: DI,
  });
  var sI = class extends Wg {
      constructor(A) {
        (super(),
          (this.isMeshDepthMaterial = !0),
          (this.type = "MeshDepthMaterial"),
          (this.depthPacking = 3200),
          (this.map = null),
          (this.alphaMap = null),
          (this.displacementMap = null),
          (this.displacementScale = 1),
          (this.displacementBias = 0),
          (this.wireframe = !1),
          (this.wireframeLinewidth = 1),
          this.setValues(A));
      }
      copy(A) {
        return (
          super.copy(A),
          (this.depthPacking = A.depthPacking),
          (this.map = A.map),
          (this.alphaMap = A.alphaMap),
          (this.displacementMap = A.displacementMap),
          (this.displacementScale = A.displacementScale),
          (this.displacementBias = A.displacementBias),
          (this.wireframe = A.wireframe),
          (this.wireframeLinewidth = A.wireframeLinewidth),
          this
        );
      }
    },
    MI = class extends Wg {
      constructor(A) {
        (super(),
          (this.isMeshDistanceMaterial = !0),
          (this.type = "MeshDistanceMaterial"),
          (this.map = null),
          (this.alphaMap = null),
          (this.displacementMap = null),
          (this.displacementScale = 1),
          (this.displacementBias = 0),
          this.setValues(A));
      }
      copy(A) {
        return (
          super.copy(A),
          (this.map = A.map),
          (this.alphaMap = A.alphaMap),
          (this.displacementMap = A.displacementMap),
          (this.displacementScale = A.displacementScale),
          (this.displacementBias = A.displacementBias),
          this
        );
      }
    };
  function uE(Q, A) {
    return Q && Q.constructor !== A
      ? typeof A.BYTES_PER_ELEMENT == "number"
        ? new A(Q)
        : Array.prototype.slice.call(Q)
      : Q;
  }
  function jY(Q) {
    return ArrayBuffer.isView(Q) && !(Q instanceof DataView);
  }
  var _g = class {
      constructor(A, B, g, C) {
        ((this.parameterPositions = A),
          (this._cachedIndex = 0),
          (this.resultBuffer = C !== void 0 ? C : new B.constructor(g)),
          (this.sampleValues = B),
          (this.valueSize = g),
          (this.settings = null),
          (this.DefaultSettings_ = {}));
      }
      evaluate(A) {
        let B = this.parameterPositions,
          g = this._cachedIndex,
          C = B[g],
          E = B[g - 1];
        g: {
          A: {
            let I;
            B: {
              C: if (!(A < C)) {
                for (let w = g + 2; ; ) {
                  if (C === void 0) {
                    if (A < E) break C;
                    return ((g = B.length), (this._cachedIndex = g), this.copySampleValue_(g - 1));
                  }
                  if (g === w) break;
                  if (((E = C), (C = B[++g]), A < C)) break A;
                }
                I = B.length;
                break B;
              }
              if (!(A >= E)) {
                let w = B[1];
                A < w && ((g = 2), (E = w));
                for (let s = g - 2; ; ) {
                  if (E === void 0) return ((this._cachedIndex = 0), this.copySampleValue_(0));
                  if (g === s) break;
                  if (((C = E), (E = B[--g - 1]), A >= E)) break A;
                }
                ((I = g), (g = 0));
                break B;
              }
              break g;
            }
            for (; g < I; ) {
              let w = (g + I) >>> 1;
              A < B[w] ? (I = w) : (g = w + 1);
            }
            if (((C = B[g]), (E = B[g - 1]), E === void 0)) return ((this._cachedIndex = 0), this.copySampleValue_(0));
            if (C === void 0) return ((g = B.length), (this._cachedIndex = g), this.copySampleValue_(g - 1));
          }
          ((this._cachedIndex = g), this.intervalChanged_(g, E, C));
        }
        return this.interpolate_(g, E, A, C);
      }
      getSettings_() {
        return this.settings || this.DefaultSettings_;
      }
      copySampleValue_(A) {
        let B = this.resultBuffer,
          g = this.sampleValues,
          C = this.valueSize,
          E = A * C;
        for (let I = 0; I !== C; ++I) B[I] = g[E + I];
        return B;
      }
      interpolate_() {
        throw new Error("call to abstract method");
      }
      intervalChanged_() {}
    },
    GI = class extends _g {
      constructor(A, B, g, C) {
        (super(A, B, g, C),
          (this._weightPrev = -0),
          (this._offsetPrev = -0),
          (this._weightNext = -0),
          (this._offsetNext = -0),
          (this.DefaultSettings_ = { endingStart: mw, endingEnd: mw }));
      }
      intervalChanged_(A, B, g) {
        let C = this.parameterPositions,
          E = A - 2,
          I = A + 1,
          w = C[E],
          s = C[I];
        if (w === void 0)
          switch (this.getSettings_().endingStart) {
            case yw:
              ((E = A), (w = 2 * B - g));
              break;
            case Kw:
              ((E = C.length - 2), (w = B + C[E] - C[E + 1]));
              break;
            default:
              ((E = A), (w = g));
          }
        if (s === void 0)
          switch (this.getSettings_().endingEnd) {
            case yw:
              ((I = A), (s = 2 * g - B));
              break;
            case Kw:
              ((I = 1), (s = g + C[1] - C[0]));
              break;
            default:
              ((I = A - 1), (s = B));
          }
        let D = 0.5 * (g - B),
          M = this.valueSize;
        ((this._weightPrev = D / (B - w)),
          (this._weightNext = D / (s - g)),
          (this._offsetPrev = E * M),
          (this._offsetNext = I * M));
      }
      interpolate_(A, B, g, C) {
        let E = this.resultBuffer,
          I = this.sampleValues,
          w = this.valueSize,
          s = A * w,
          D = s - w,
          M = this._offsetPrev,
          G = this._offsetNext,
          Y = this._weightPrev,
          k = this._weightNext,
          i = (g - B) / (C - B),
          h = i * i,
          t = h * i,
          P = -Y * t + 2 * Y * h - Y * i,
          J = (1 + Y) * t + (-1.5 - 2 * Y) * h + (-0.5 + Y) * i + 1,
          o = (-1 - k) * t + (1.5 + k) * h + 0.5 * i,
          e = k * t - k * h;
        for (let a = 0; a !== w; ++a) E[a] = P * I[M + a] + J * I[D + a] + o * I[s + a] + e * I[G + a];
        return E;
      }
    },
    YI = class extends _g {
      constructor(A, B, g, C) {
        super(A, B, g, C);
      }
      interpolate_(A, B, g, C) {
        let E = this.resultBuffer,
          I = this.sampleValues,
          w = this.valueSize,
          s = A * w,
          D = s - w,
          M = (g - B) / (C - B),
          G = 1 - M;
        for (let Y = 0; Y !== w; ++Y) E[Y] = I[D + Y] * G + I[s + Y] * M;
        return E;
      }
    },
    kI = class extends _g {
      constructor(A, B, g, C) {
        super(A, B, g, C);
      }
      interpolate_(A) {
        return this.copySampleValue_(A - 1);
      }
    },
    RB = class {
      constructor(A, B, g, C) {
        if (A === void 0) throw new Error("THREE.KeyframeTrack: track name is undefined");
        if (B === void 0 || B.length === 0) throw new Error("THREE.KeyframeTrack: no keyframes in track named " + A);
        ((this.name = A),
          (this.times = uE(B, this.TimeBufferType)),
          (this.values = uE(g, this.ValueBufferType)),
          this.setInterpolation(C || this.DefaultInterpolation));
      }
      static toJSON(A) {
        let B = A.constructor,
          g;
        if (B.toJSON !== this.toJSON) g = B.toJSON(A);
        else {
          g = { name: A.name, times: uE(A.times, Array), values: uE(A.values, Array) };
          let C = A.getInterpolation();
          C !== A.DefaultInterpolation && (g.interpolation = C);
        }
        return ((g.type = A.ValueTypeName), g);
      }
      InterpolantFactoryMethodDiscrete(A) {
        return new kI(this.times, this.values, this.getValueSize(), A);
      }
      InterpolantFactoryMethodLinear(A) {
        return new YI(this.times, this.values, this.getValueSize(), A);
      }
      InterpolantFactoryMethodSmooth(A) {
        return new GI(this.times, this.values, this.getValueSize(), A);
      }
      setInterpolation(A) {
        let B;
        switch (A) {
          case vQ:
            B = this.InterpolantFactoryMethodDiscrete;
            break;
          case VE:
            B = this.InterpolantFactoryMethodLinear;
            break;
          case zE:
            B = this.InterpolantFactoryMethodSmooth;
        }
        if (B === void 0) {
          let g = "unsupported interpolation for " + this.ValueTypeName + " keyframe track named " + this.name;
          if (this.createInterpolant === void 0) {
            if (A === this.DefaultInterpolation) throw new Error(g);
            this.setInterpolation(this.DefaultInterpolation);
          }
          return (console.warn("THREE.KeyframeTrack:", g), this);
        }
        return ((this.createInterpolant = B), this);
      }
      getInterpolation() {
        switch (this.createInterpolant) {
          case this.InterpolantFactoryMethodDiscrete:
            return vQ;
          case this.InterpolantFactoryMethodLinear:
            return VE;
          case this.InterpolantFactoryMethodSmooth:
            return zE;
        }
      }
      getValueSize() {
        return this.values.length / this.times.length;
      }
      shift(A) {
        if (A !== 0) {
          let B = this.times;
          for (let g = 0, C = B.length; g !== C; ++g) B[g] += A;
        }
        return this;
      }
      scale(A) {
        if (A !== 1) {
          let B = this.times;
          for (let g = 0, C = B.length; g !== C; ++g) B[g] *= A;
        }
        return this;
      }
      trim(A, B) {
        let g = this.times,
          C = g.length,
          E = 0,
          I = C - 1;
        for (; E !== C && g[E] < A; ) ++E;
        for (; I !== -1 && g[I] > B; ) --I;
        if ((++I, E !== 0 || I !== C)) {
          E >= I && ((I = Math.max(I, 1)), (E = I - 1));
          let w = this.getValueSize();
          ((this.times = g.slice(E, I)), (this.values = this.values.slice(E * w, I * w)));
        }
        return this;
      }
      validate() {
        let A = !0,
          B = this.getValueSize();
        B - Math.floor(B) !== 0 && (console.error("THREE.KeyframeTrack: Invalid value size in track.", this), (A = !1));
        let g = this.times,
          C = this.values,
          E = g.length;
        E === 0 && (console.error("THREE.KeyframeTrack: Track is empty.", this), (A = !1));
        let I = null;
        for (let w = 0; w !== E; w++) {
          let s = g[w];
          if (typeof s == "number" && isNaN(s)) {
            (console.error("THREE.KeyframeTrack: Time is not a valid number.", this, w, s), (A = !1));
            break;
          }
          if (I !== null && I > s) {
            (console.error("THREE.KeyframeTrack: Out of order keys.", this, w, s, I), (A = !1));
            break;
          }
          I = s;
        }
        if (C !== void 0 && jY(C))
          for (let w = 0, s = C.length; w !== s; ++w) {
            let D = C[w];
            if (isNaN(D)) {
              (console.error("THREE.KeyframeTrack: Value is not a valid number.", this, w, D), (A = !1));
              break;
            }
          }
        return A;
      }
      optimize() {
        let A = this.times.slice(),
          B = this.values.slice(),
          g = this.getValueSize(),
          C = this.getInterpolation() === zE,
          E = A.length - 1,
          I = 1;
        for (let w = 1; w < E; ++w) {
          let s = !1,
            D = A[w];
          if (D !== A[w + 1] && (w !== 1 || D !== A[0]))
            if (C) s = !0;
            else {
              let M = w * g,
                G = M - g,
                Y = M + g;
              for (let k = 0; k !== g; ++k) {
                let i = B[M + k];
                if (i !== B[G + k] || i !== B[Y + k]) {
                  s = !0;
                  break;
                }
              }
            }
          if (s) {
            if (w !== I) {
              A[I] = A[w];
              let M = w * g,
                G = I * g;
              for (let Y = 0; Y !== g; ++Y) B[G + Y] = B[M + Y];
            }
            ++I;
          }
        }
        if (E > 0) {
          A[I] = A[E];
          for (let w = E * g, s = I * g, D = 0; D !== g; ++D) B[s + D] = B[w + D];
          ++I;
        }
        return (
          I !== A.length
            ? ((this.times = A.slice(0, I)), (this.values = B.slice(0, I * g)))
            : ((this.times = A), (this.values = B)),
          this
        );
      }
      clone() {
        let A = this.times.slice(),
          B = this.values.slice(),
          g = new this.constructor(this.name, A, B);
        return ((g.createInterpolant = this.createInterpolant), g);
      }
    };
  ((RB.prototype.ValueTypeName = ""),
    (RB.prototype.TimeBufferType = Float32Array),
    (RB.prototype.ValueBufferType = Float32Array),
    (RB.prototype.DefaultInterpolation = VE));
  var Ug = class extends RB {
    constructor(A, B, g) {
      super(A, B, g);
    }
  };
  ((Ug.prototype.ValueTypeName = "bool"),
    (Ug.prototype.ValueBufferType = Array),
    (Ug.prototype.DefaultInterpolation = vQ),
    (Ug.prototype.InterpolantFactoryMethodLinear = void 0),
    (Ug.prototype.InterpolantFactoryMethodSmooth = void 0));
  var tI = class extends RB {
    constructor(A, B, g, C) {
      super(A, B, g, C);
    }
  };
  tI.prototype.ValueTypeName = "color";
  var iI = class extends RB {
    constructor(A, B, g, C) {
      super(A, B, g, C);
    }
  };
  iI.prototype.ValueTypeName = "number";
  var PI = class extends _g {
      constructor(A, B, g, C) {
        super(A, B, g, C);
      }
      interpolate_(A, B, g, C) {
        let E = this.resultBuffer,
          I = this.sampleValues,
          w = this.valueSize,
          s = (g - B) / (C - B),
          D = A * w;
        for (let M = D + w; D !== M; D += 4) VB.slerpFlat(E, 0, I, D - w, I, D, s);
        return E;
      }
    },
    VQ = class extends RB {
      constructor(A, B, g, C) {
        super(A, B, g, C);
      }
      InterpolantFactoryMethodLinear(A) {
        return new PI(this.times, this.values, this.getValueSize(), A);
      }
    };
  ((VQ.prototype.ValueTypeName = "quaternion"), (VQ.prototype.InterpolantFactoryMethodSmooth = void 0));
  var fg = class extends RB {
    constructor(A, B, g) {
      super(A, B, g);
    }
  };
  ((fg.prototype.ValueTypeName = "string"),
    (fg.prototype.ValueBufferType = Array),
    (fg.prototype.DefaultInterpolation = vQ),
    (fg.prototype.InterpolantFactoryMethodLinear = void 0),
    (fg.prototype.InterpolantFactoryMethodSmooth = void 0));
  var hI = class extends RB {
    constructor(A, B, g, C) {
      super(A, B, g, C);
    }
  };
  hI.prototype.ValueTypeName = "vector";
  var pE = {
      enabled: !1,
      files: {},
      add: function (Q, A) {
        this.enabled !== !1 && (this.files[Q] = A);
      },
      get: function (Q) {
        if (this.enabled !== !1) return this.files[Q];
      },
      remove: function (Q) {
        delete this.files[Q];
      },
      clear: function () {
        this.files = {};
      },
    },
    JI = class {
      constructor(A, B, g) {
        let C = this,
          E,
          I = !1,
          w = 0,
          s = 0,
          D = [];
        ((this.onStart = void 0),
          (this.onLoad = A),
          (this.onProgress = B),
          (this.onError = g),
          (this.abortController = new AbortController()),
          (this.itemStart = function (M) {
            (s++, I === !1 && C.onStart !== void 0 && C.onStart(M, w, s), (I = !0));
          }),
          (this.itemEnd = function (M) {
            (w++,
              C.onProgress !== void 0 && C.onProgress(M, w, s),
              w === s && ((I = !1), C.onLoad !== void 0 && C.onLoad()));
          }),
          (this.itemError = function (M) {
            C.onError !== void 0 && C.onError(M);
          }),
          (this.resolveURL = function (M) {
            return E ? E(M) : M;
          }),
          (this.setURLModifier = function (M) {
            return ((E = M), this);
          }),
          (this.addHandler = function (M, G) {
            return (D.push(M, G), this);
          }),
          (this.removeHandler = function (M) {
            let G = D.indexOf(M);
            return (G !== -1 && D.splice(G, 2), this);
          }),
          (this.getHandler = function (M) {
            for (let G = 0, Y = D.length; G < Y; G += 2) {
              let k = D[G],
                i = D[G + 1];
              if ((k.global && (k.lastIndex = 0), k.test(M))) return i;
            }
            return null;
          }),
          (this.abort = function () {
            return (this.abortController.abort(), (this.abortController = new AbortController()), this);
          }));
      }
    },
    IG = new JI(),
    qC = class {
      constructor(A) {
        ((this.manager = A !== void 0 ? A : IG),
          (this.crossOrigin = "anonymous"),
          (this.withCredentials = !1),
          (this.path = ""),
          (this.resourcePath = ""),
          (this.requestHeader = {}));
      }
      load() {}
      loadAsync(A, B) {
        let g = this;
        return new Promise(function (C, E) {
          g.load(A, C, B, E);
        });
      }
      parse() {}
      setCrossOrigin(A) {
        return ((this.crossOrigin = A), this);
      }
      setWithCredentials(A) {
        return ((this.withCredentials = A), this);
      }
      setPath(A) {
        return ((this.path = A), this);
      }
      setResourcePath(A) {
        return ((this.resourcePath = A), this);
      }
      setRequestHeader(A) {
        return ((this.requestHeader = A), this);
      }
      abort() {
        return this;
      }
    };
  qC.DEFAULT_MATERIAL_NAME = "__DEFAULT";
  var vC = new WeakMap(),
    oI = class extends qC {
      constructor(A) {
        super(A);
      }
      load(A, B, g, C) {
        (this.path !== void 0 && (A = this.path + A), (A = this.manager.resolveURL(A)));
        let E = this,
          I = pE.get(`image:${A}`);
        if (I !== void 0) {
          if (I.complete === !0)
            (E.manager.itemStart(A),
              setTimeout(function () {
                (B && B(I), E.manager.itemEnd(A));
              }, 0));
          else {
            let G = vC.get(I);
            (G === void 0 && ((G = []), vC.set(I, G)), G.push({ onLoad: B, onError: C }));
          }
          return I;
        }
        let w = aC("img");
        function s() {
          (M(), B && B(this));
          let G = vC.get(this) || [];
          for (let Y = 0; Y < G.length; Y++) {
            let k = G[Y];
            k.onLoad && k.onLoad(this);
          }
          (vC.delete(this), E.manager.itemEnd(A));
        }
        function D(G) {
          (M(), C && C(G), pE.remove(`image:${A}`));
          let Y = vC.get(this) || [];
          for (let k = 0; k < Y.length; k++) {
            let i = Y[k];
            i.onError && i.onError(G);
          }
          (vC.delete(this), E.manager.itemError(A), E.manager.itemEnd(A));
        }
        function M() {
          (w.removeEventListener("load", s, !1), w.removeEventListener("error", D, !1));
        }
        return (
          w.addEventListener("load", s, !1),
          w.addEventListener("error", D, !1),
          A.slice(0, 5) !== "data:" && this.crossOrigin !== void 0 && (w.crossOrigin = this.crossOrigin),
          pE.add(`image:${A}`, w),
          E.manager.itemStart(A),
          (w.src = A),
          w
        );
      }
    };
  var qQ = class extends qC {
    constructor(A) {
      super(A);
    }
    load(A, B, g, C) {
      let E = new EB(),
        I = new oI(this.manager);
      return (
        I.setCrossOrigin(this.crossOrigin),
        I.setPath(this.path),
        I.load(
          A,
          function (w) {
            ((E.image = w), (E.needsUpdate = !0), B !== void 0 && B(E));
          },
          g,
          C,
        ),
        E
      );
    }
  };
  var Gi = new nA(),
    Yi = new c(),
    ki = new c();
  var ti = new nA(),
    ii = new c(),
    Pi = new c();
  var dC = class extends RC {
    constructor(A = -1, B = 1, g = 1, C = -1, E = 0.1, I = 2e3) {
      (super(),
        (this.isOrthographicCamera = !0),
        (this.type = "OrthographicCamera"),
        (this.zoom = 1),
        (this.view = null),
        (this.left = A),
        (this.right = B),
        (this.top = g),
        (this.bottom = C),
        (this.near = E),
        (this.far = I),
        this.updateProjectionMatrix());
    }
    copy(A, B) {
      return (
        super.copy(A, B),
        (this.left = A.left),
        (this.right = A.right),
        (this.top = A.top),
        (this.bottom = A.bottom),
        (this.near = A.near),
        (this.far = A.far),
        (this.zoom = A.zoom),
        (this.view = A.view === null ? null : Object.assign({}, A.view)),
        this
      );
    }
    setViewOffset(A, B, g, C, E, I) {
      (this.view === null &&
        (this.view = { enabled: !0, fullWidth: 1, fullHeight: 1, offsetX: 0, offsetY: 0, width: 1, height: 1 }),
        (this.view.enabled = !0),
        (this.view.fullWidth = A),
        (this.view.fullHeight = B),
        (this.view.offsetX = g),
        (this.view.offsetY = C),
        (this.view.width = E),
        (this.view.height = I),
        this.updateProjectionMatrix());
    }
    clearViewOffset() {
      (this.view !== null && (this.view.enabled = !1), this.updateProjectionMatrix());
    }
    updateProjectionMatrix() {
      let A = (this.right - this.left) / (2 * this.zoom),
        B = (this.top - this.bottom) / (2 * this.zoom),
        g = (this.right + this.left) / 2,
        C = (this.top + this.bottom) / 2,
        E = g - A,
        I = g + A,
        w = C + B,
        s = C - B;
      if (this.view !== null && this.view.enabled) {
        let D = (this.right - this.left) / this.view.fullWidth / this.zoom,
          M = (this.top - this.bottom) / this.view.fullHeight / this.zoom;
        ((E += D * this.view.offsetX),
          (I = E + D * this.view.width),
          (w -= M * this.view.offsetY),
          (s = w - M * this.view.height));
      }
      (this.projectionMatrix.makeOrthographic(
        E,
        I,
        w,
        s,
        this.near,
        this.far,
        this.coordinateSystem,
        this.reversedDepth,
      ),
        this.projectionMatrixInverse.copy(this.projectionMatrix).invert());
    }
    toJSON(A) {
      let B = super.toJSON(A);
      return (
        (B.object.zoom = this.zoom),
        (B.object.left = this.left),
        (B.object.right = this.right),
        (B.object.top = this.top),
        (B.object.bottom = this.bottom),
        (B.object.near = this.near),
        (B.object.far = this.far),
        this.view !== null && (B.object.view = Object.assign({}, this.view)),
        B
      );
    }
  };
  var hi = new nA(),
    Ji = new nA(),
    oi = new nA();
  var SI = class extends aB {
    constructor(A = []) {
      (super(), (this.isArrayCamera = !0), (this.isMultiViewCamera = !1), (this.cameras = A));
    }
  };
  var Si = new c(),
    ei = new VB(),
    vi = new c(),
    ri = new c(),
    ni = new c();
  var Fi = new c(),
    ai = new VB(),
    ci = new c(),
    Li = new c();
  var mD = "\\[\\]\\.:\\/",
    lY = new RegExp("[" + mD + "]", "g"),
    lw = "[^" + mD + "]",
    TY = "[^" + mD.replace("\\.", "") + "]",
    mY = new RegExp(
      "^" +
        /((?:WC+[\/:])*)/.source.replace("WC", lw) +
        /(WCOD+)?/.source.replace("WCOD", TY) +
        /(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC", lw) +
        /\.(WC+)(?:\[(.+)\])?/.source.replace("WC", lw) +
        "$",
    ),
    yY = ["material", "materials", "bones", "map"],
    WA = class {
      constructor(A, B, g) {
        ((this.path = B),
          (this.parsedPath = g || WA.parseTrackName(B)),
          (this.node = WA.findNode(A, this.parsedPath.nodeName)),
          (this.rootNode = A),
          (this.getValue = this._getValue_unbound),
          (this.setValue = this._setValue_unbound));
      }
      static create(A, B, g) {
        return A && A.isAnimationObjectGroup ? new WA.Composite(A, B, g) : new WA(A, B, g);
      }
      static sanitizeNodeName(A) {
        return A.replace(/\s/g, "_").replace(lY, "");
      }
      static parseTrackName(A) {
        let B = mY.exec(A);
        if (B === null) throw new Error("PropertyBinding: Cannot parse trackName: " + A);
        let g = { nodeName: B[2], objectName: B[3], objectIndex: B[4], propertyName: B[5], propertyIndex: B[6] },
          C = g.nodeName && g.nodeName.lastIndexOf(".");
        if (C !== void 0 && C !== -1) {
          let E = g.nodeName.substring(C + 1);
          yY.indexOf(E) !== -1 && ((g.nodeName = g.nodeName.substring(0, C)), (g.objectName = E));
        }
        if (g.propertyName === null || g.propertyName.length === 0)
          throw new Error("PropertyBinding: can not parse propertyName from trackName: " + A);
        return g;
      }
      static findNode(A, B) {
        if (B === void 0 || B === "" || B === "." || B === -1 || B === A.name || B === A.uuid) return A;
        if (A.skeleton) {
          let g = A.skeleton.getBoneByName(B);
          if (g !== void 0) return g;
        }
        if (A.children) {
          let g = function (E) {
              for (let I = 0; I < E.length; I++) {
                let w = E[I];
                if (w.name === B || w.uuid === B) return w;
                let s = g(w.children);
                if (s) return s;
              }
              return null;
            },
            C = g(A.children);
          if (C) return C;
        }
        return null;
      }
      _getValue_unavailable() {}
      _setValue_unavailable() {}
      _getValue_direct(A, B) {
        A[B] = this.targetObject[this.propertyName];
      }
      _getValue_array(A, B) {
        let g = this.resolvedProperty;
        for (let C = 0, E = g.length; C !== E; ++C) A[B++] = g[C];
      }
      _getValue_arrayElement(A, B) {
        A[B] = this.resolvedProperty[this.propertyIndex];
      }
      _getValue_toArray(A, B) {
        this.resolvedProperty.toArray(A, B);
      }
      _setValue_direct(A, B) {
        this.targetObject[this.propertyName] = A[B];
      }
      _setValue_direct_setNeedsUpdate(A, B) {
        ((this.targetObject[this.propertyName] = A[B]), (this.targetObject.needsUpdate = !0));
      }
      _setValue_direct_setMatrixWorldNeedsUpdate(A, B) {
        ((this.targetObject[this.propertyName] = A[B]), (this.targetObject.matrixWorldNeedsUpdate = !0));
      }
      _setValue_array(A, B) {
        let g = this.resolvedProperty;
        for (let C = 0, E = g.length; C !== E; ++C) g[C] = A[B++];
      }
      _setValue_array_setNeedsUpdate(A, B) {
        let g = this.resolvedProperty;
        for (let C = 0, E = g.length; C !== E; ++C) g[C] = A[B++];
        this.targetObject.needsUpdate = !0;
      }
      _setValue_array_setMatrixWorldNeedsUpdate(A, B) {
        let g = this.resolvedProperty;
        for (let C = 0, E = g.length; C !== E; ++C) g[C] = A[B++];
        this.targetObject.matrixWorldNeedsUpdate = !0;
      }
      _setValue_arrayElement(A, B) {
        this.resolvedProperty[this.propertyIndex] = A[B];
      }
      _setValue_arrayElement_setNeedsUpdate(A, B) {
        ((this.resolvedProperty[this.propertyIndex] = A[B]), (this.targetObject.needsUpdate = !0));
      }
      _setValue_arrayElement_setMatrixWorldNeedsUpdate(A, B) {
        ((this.resolvedProperty[this.propertyIndex] = A[B]), (this.targetObject.matrixWorldNeedsUpdate = !0));
      }
      _setValue_fromArray(A, B) {
        this.resolvedProperty.fromArray(A, B);
      }
      _setValue_fromArray_setNeedsUpdate(A, B) {
        (this.resolvedProperty.fromArray(A, B), (this.targetObject.needsUpdate = !0));
      }
      _setValue_fromArray_setMatrixWorldNeedsUpdate(A, B) {
        (this.resolvedProperty.fromArray(A, B), (this.targetObject.matrixWorldNeedsUpdate = !0));
      }
      _getValue_unbound(A, B) {
        (this.bind(), this.getValue(A, B));
      }
      _setValue_unbound(A, B) {
        (this.bind(), this.setValue(A, B));
      }
      bind() {
        let A = this.node,
          B = this.parsedPath,
          g = B.objectName,
          C = B.propertyName,
          E = B.propertyIndex;
        if (
          (A || ((A = WA.findNode(this.rootNode, B.nodeName)), (this.node = A)),
          (this.getValue = this._getValue_unavailable),
          (this.setValue = this._setValue_unavailable),
          !A)
        )
          return void console.warn("THREE.PropertyBinding: No target node found for track: " + this.path + ".");
        if (g) {
          let D = B.objectIndex;
          switch (g) {
            case "materials":
              if (!A.material)
                return void console.error(
                  "THREE.PropertyBinding: Can not bind to material as node does not have a material.",
                  this,
                );
              if (!A.material.materials)
                return void console.error(
                  "THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",
                  this,
                );
              A = A.material.materials;
              break;
            case "bones":
              if (!A.skeleton)
                return void console.error(
                  "THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",
                  this,
                );
              A = A.skeleton.bones;
              for (let M = 0; M < A.length; M++)
                if (A[M].name === D) {
                  D = M;
                  break;
                }
              break;
            case "map":
              if ("map" in A) {
                A = A.map;
                break;
              }
              if (!A.material)
                return void console.error(
                  "THREE.PropertyBinding: Can not bind to material as node does not have a material.",
                  this,
                );
              if (!A.material.map)
                return void console.error(
                  "THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",
                  this,
                );
              A = A.material.map;
              break;
            default:
              if (A[g] === void 0)
                return void console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.", this);
              A = A[g];
          }
          if (D !== void 0) {
            if (A[D] === void 0)
              return void console.error(
                "THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",
                this,
                A,
              );
            A = A[D];
          }
        }
        let I = A[C];
        if (I === void 0) {
          let D = B.nodeName;
          return void console.error(
            "THREE.PropertyBinding: Trying to update property for track: " + D + "." + C + " but it wasn't found.",
            A,
          );
        }
        let w = this.Versioning.None;
        ((this.targetObject = A),
          A.isMaterial === !0
            ? (w = this.Versioning.NeedsUpdate)
            : A.isObject3D === !0 && (w = this.Versioning.MatrixWorldNeedsUpdate));
        let s = this.BindingType.Direct;
        if (E !== void 0) {
          if (C === "morphTargetInfluences") {
            if (!A.geometry)
              return void console.error(
                "THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",
                this,
              );
            if (!A.geometry.morphAttributes)
              return void console.error(
                "THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",
                this,
              );
            A.morphTargetDictionary[E] !== void 0 && (E = A.morphTargetDictionary[E]);
          }
          ((s = this.BindingType.ArrayElement), (this.resolvedProperty = I), (this.propertyIndex = E));
        } else
          I.fromArray !== void 0 && I.toArray !== void 0
            ? ((s = this.BindingType.HasFromToArray), (this.resolvedProperty = I))
            : Array.isArray(I)
              ? ((s = this.BindingType.EntireArray), (this.resolvedProperty = I))
              : (this.propertyName = C);
        ((this.getValue = this.GetterByBindingType[s]), (this.setValue = this.SetterByBindingTypeAndVersioning[s][w]));
      }
      unbind() {
        ((this.node = null), (this.getValue = this._getValue_unbound), (this.setValue = this._setValue_unbound));
      }
    };
  ((WA.Composite = class {
    constructor(Q, A, B) {
      let g = B || WA.parseTrackName(A);
      ((this._targetGroup = Q), (this._bindings = Q.subscribe_(A, g)));
    }
    getValue(Q, A) {
      this.bind();
      let B = this._targetGroup.nCachedObjects_,
        g = this._bindings[B];
      g !== void 0 && g.getValue(Q, A);
    }
    setValue(Q, A) {
      let B = this._bindings;
      for (let g = this._targetGroup.nCachedObjects_, C = B.length; g !== C; ++g) B[g].setValue(Q, A);
    }
    bind() {
      let Q = this._bindings;
      for (let A = this._targetGroup.nCachedObjects_, B = Q.length; A !== B; ++A) Q[A].bind();
    }
    unbind() {
      let Q = this._bindings;
      for (let A = this._targetGroup.nCachedObjects_, B = Q.length; A !== B; ++A) Q[A].unbind();
    }
  }),
    (WA.prototype.BindingType = { Direct: 0, EntireArray: 1, ArrayElement: 2, HasFromToArray: 3 }),
    (WA.prototype.Versioning = { None: 0, NeedsUpdate: 1, MatrixWorldNeedsUpdate: 2 }),
    (WA.prototype.GetterByBindingType = [
      WA.prototype._getValue_direct,
      WA.prototype._getValue_array,
      WA.prototype._getValue_arrayElement,
      WA.prototype._getValue_toArray,
    ]),
    (WA.prototype.SetterByBindingTypeAndVersioning = [
      [
        WA.prototype._setValue_direct,
        WA.prototype._setValue_direct_setNeedsUpdate,
        WA.prototype._setValue_direct_setMatrixWorldNeedsUpdate,
      ],
      [
        WA.prototype._setValue_array,
        WA.prototype._setValue_array_setNeedsUpdate,
        WA.prototype._setValue_array_setMatrixWorldNeedsUpdate,
      ],
      [
        WA.prototype._setValue_arrayElement,
        WA.prototype._setValue_arrayElement_setNeedsUpdate,
        WA.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate,
      ],
      [
        WA.prototype._setValue_fromArray,
        WA.prototype._setValue_fromArray_setNeedsUpdate,
        WA.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate,
      ],
    ]));
  var Ri = new Float32Array(1);
  var Ui = new nA();
  var fi = new CA();
  var bi = new c(),
    ji = new c(),
    li = new c(),
    Ti = new c(),
    mi = new c(),
    yi = new c(),
    Ki = new c();
  var Ni = new c();
  var Zi = new c(),
    xi = new nA(),
    ui = new nA();
  var zi = new c(),
    Hi = new xA(),
    pi = new xA();
  var Wi = new c(),
    Oi = new c(),
    Vi = new c();
  var qi = new c(),
    di = new RC();
  var Xi = new UB();
  var _i = new c();
  function yD(Q, A, B, g) {
    let C = (function (E) {
      switch (E) {
        case eg:
        case dw:
          return { byteLength: 1, components: 1 };
        case AQ:
        case Xw:
        case BQ:
          return { byteLength: 2, components: 1 };
        case bI:
        case jI:
          return { byteLength: 2, components: 4 };
        case BC:
        case fI:
        case yB:
          return { byteLength: 4, components: 1 };
        case _w:
        case $w:
          return { byteLength: 4, components: 3 };
      }
      throw new Error(`Unknown texture type ${E}.`);
    })(g);
    switch (B) {
      case 1021:
        return Q * A;
      case lI:
      case TI:
        return ((Q * A) / C.components) * C.byteLength;
      case 1030:
      case 1031:
        return ((Q * A * 2) / C.components) * C.byteLength;
      case 1022:
        return ((Q * A * 3) / C.components) * C.byteLength;
      case KB:
      case 1033:
        return ((Q * A * 4) / C.components) * C.byteLength;
      case 33776:
      case 33777:
        return Math.floor((Q + 3) / 4) * Math.floor((A + 3) / 4) * 8;
      case 33778:
      case 33779:
        return Math.floor((Q + 3) / 4) * Math.floor((A + 3) / 4) * 16;
      case 35841:
      case 35843:
        return (Math.max(Q, 16) * Math.max(A, 8)) / 4;
      case 35840:
      case 35842:
        return (Math.max(Q, 8) * Math.max(A, 8)) / 2;
      case 36196:
      case 37492:
        return Math.floor((Q + 3) / 4) * Math.floor((A + 3) / 4) * 8;
      case 37496:
      case 37808:
        return Math.floor((Q + 3) / 4) * Math.floor((A + 3) / 4) * 16;
      case 37809:
        return Math.floor((Q + 4) / 5) * Math.floor((A + 3) / 4) * 16;
      case 37810:
        return Math.floor((Q + 4) / 5) * Math.floor((A + 4) / 5) * 16;
      case 37811:
        return Math.floor((Q + 5) / 6) * Math.floor((A + 4) / 5) * 16;
      case 37812:
        return Math.floor((Q + 5) / 6) * Math.floor((A + 5) / 6) * 16;
      case 37813:
        return Math.floor((Q + 7) / 8) * Math.floor((A + 4) / 5) * 16;
      case 37814:
        return Math.floor((Q + 7) / 8) * Math.floor((A + 5) / 6) * 16;
      case 37815:
        return Math.floor((Q + 7) / 8) * Math.floor((A + 7) / 8) * 16;
      case 37816:
        return Math.floor((Q + 9) / 10) * Math.floor((A + 4) / 5) * 16;
      case 37817:
        return Math.floor((Q + 9) / 10) * Math.floor((A + 5) / 6) * 16;
      case 37818:
        return Math.floor((Q + 9) / 10) * Math.floor((A + 7) / 8) * 16;
      case 37819:
        return Math.floor((Q + 9) / 10) * Math.floor((A + 9) / 10) * 16;
      case 37820:
        return Math.floor((Q + 11) / 12) * Math.floor((A + 9) / 10) * 16;
      case 37821:
        return Math.floor((Q + 11) / 12) * Math.floor((A + 11) / 12) * 16;
      case 36492:
      case 36494:
      case 36495:
        return Math.ceil(Q / 4) * Math.ceil(A / 4) * 16;
      case 36283:
      case 36284:
        return Math.ceil(Q / 4) * Math.ceil(A / 4) * 8;
      case 36285:
      case 36286:
        return Math.ceil(Q / 4) * Math.ceil(A / 4) * 16;
    }
    throw new Error(`Unable to determine texture byte length for ${B} format.`);
  }
  (typeof __THREE_DEVTOOLS__ < "u" &&
    __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register", { detail: { revision: WE } })),
    typeof window < "u" &&
      (window.__THREE__
        ? console.warn("WARNING: Multiple instances of Three.js being imported.")
        : (window.__THREE__ = WE)));
  function UG() {
    let Q = null,
      A = !1,
      B = null,
      g = null;
    function C(E, I) {
      (B(E, I), (g = Q.requestAnimationFrame(C)));
    }
    return {
      start: function () {
        A !== !0 && B !== null && ((g = Q.requestAnimationFrame(C)), (A = !0));
      },
      stop: function () {
        (Q.cancelAnimationFrame(g), (A = !1));
      },
      setAnimationLoop: function (E) {
        B = E;
      },
      setContext: function (E) {
        Q = E;
      },
    };
  }
  function KY(Q) {
    let A = new WeakMap();
    return {
      get: function (B) {
        return (B.isInterleavedBufferAttribute && (B = B.data), A.get(B));
      },
      remove: function (B) {
        B.isInterleavedBufferAttribute && (B = B.data);
        let g = A.get(B);
        g && (Q.deleteBuffer(g.buffer), A.delete(B));
      },
      update: function (B, g) {
        if ((B.isInterleavedBufferAttribute && (B = B.data), B.isGLBufferAttribute)) {
          let E = A.get(B);
          return void (
            (!E || E.version < B.version) &&
            A.set(B, { buffer: B.buffer, type: B.type, bytesPerElement: B.elementSize, version: B.version })
          );
        }
        let C = A.get(B);
        if (C === void 0)
          A.set(
            B,
            (function (E, I) {
              let w = E.array,
                s = E.usage,
                D = w.byteLength,
                M = Q.createBuffer(),
                G;
              if ((Q.bindBuffer(I, M), Q.bufferData(I, w, s), E.onUploadCallback(), w instanceof Float32Array))
                G = Q.FLOAT;
              else if (typeof Float16Array < "u" && w instanceof Float16Array) G = Q.HALF_FLOAT;
              else if (w instanceof Uint16Array) G = E.isFloat16BufferAttribute ? Q.HALF_FLOAT : Q.UNSIGNED_SHORT;
              else if (w instanceof Int16Array) G = Q.SHORT;
              else if (w instanceof Uint32Array) G = Q.UNSIGNED_INT;
              else if (w instanceof Int32Array) G = Q.INT;
              else if (w instanceof Int8Array) G = Q.BYTE;
              else if (w instanceof Uint8Array) G = Q.UNSIGNED_BYTE;
              else {
                if (!(w instanceof Uint8ClampedArray))
                  throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: " + w);
                G = Q.UNSIGNED_BYTE;
              }
              return { buffer: M, type: G, bytesPerElement: w.BYTES_PER_ELEMENT, version: E.version, size: D };
            })(B, g),
          );
        else if (C.version < B.version) {
          if (C.size !== B.array.byteLength)
            throw new Error(
              "THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.",
            );
          ((function (E, I, w) {
            let s = I.array,
              D = I.updateRanges;
            if ((Q.bindBuffer(w, E), D.length === 0)) Q.bufferSubData(w, 0, s);
            else {
              D.sort((G, Y) => G.start - Y.start);
              let M = 0;
              for (let G = 1; G < D.length; G++) {
                let Y = D[M],
                  k = D[G];
                k.start <= Y.start + Y.count + 1
                  ? (Y.count = Math.max(Y.count, k.start + k.count - Y.start))
                  : (++M, (D[M] = k));
              }
              D.length = M + 1;
              for (let G = 0, Y = D.length; G < Y; G++) {
                let k = D[G];
                Q.bufferSubData(w, k.start * s.BYTES_PER_ELEMENT, s, k.start, k.count);
              }
              I.clearUpdateRanges();
            }
            I.onUploadCallback();
          })(C.buffer, B, g),
            (C.version = B.version));
        }
      },
    };
  }
  var bA = {
      alphahash_fragment: `#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,
      alphahash_pars_fragment: `#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,
      alphamap_fragment: `#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,
      alphamap_pars_fragment: `#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,
      alphatest_fragment: `#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,
      alphatest_pars_fragment: `#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,
      aomap_fragment: `#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,
      aomap_pars_fragment: `#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,
      batching_pars_vertex: `#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,
      batching_vertex: `#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,
      begin_vertex: `vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,
      beginnormal_vertex: `vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,
      bsdfs: `float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,
      iridescence_fragment: `#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,
      bumpmap_pars_fragment: `#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,
      clipping_planes_fragment: `#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,
      clipping_planes_pars_fragment: `#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,
      clipping_planes_pars_vertex: `#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,
      clipping_planes_vertex: `#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,
      color_fragment: `#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,
      color_pars_fragment: `#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,
      color_pars_vertex: `#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,
      color_vertex: `#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,
      common: `#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,
      cube_uv_reflection_fragment: `#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,
      defaultnormal_vertex: `vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,
      displacementmap_pars_vertex: `#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,
      displacementmap_vertex: `#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,
      emissivemap_fragment: `#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,
      emissivemap_pars_fragment: `#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,
      colorspace_fragment: "gl_FragColor = linearToOutputTexel( gl_FragColor );",
      colorspace_pars_fragment: `vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,
      envmap_fragment: `#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,
      envmap_common_pars_fragment: `#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,
      envmap_pars_fragment: `#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,
      envmap_pars_vertex: `#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,
      envmap_physical_pars_fragment: `#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,
      envmap_vertex: `#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,
      fog_vertex: `#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,
      fog_pars_vertex: `#ifdef USE_FOG
	varying float vFogDepth;
#endif`,
      fog_fragment: `#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,
      fog_pars_fragment: `#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,
      gradientmap_pars_fragment: `#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,
      lightmap_pars_fragment: `#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,
      lights_lambert_fragment: `LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,
      lights_lambert_pars_fragment: `varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,
      lights_pars_begin: `uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,
      lights_toon_fragment: `ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,
      lights_toon_pars_fragment: `varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,
      lights_phong_fragment: `BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,
      lights_phong_pars_fragment: `varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,
      lights_physical_fragment: `PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,
      lights_physical_pars_fragment: `struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,
      lights_fragment_begin: `
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,
      lights_fragment_maps: `#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,
      lights_fragment_end: `#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,
      logdepthbuf_fragment: `#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,
      logdepthbuf_pars_fragment: `#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,
      logdepthbuf_pars_vertex: `#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,
      logdepthbuf_vertex: `#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,
      map_fragment: `#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,
      map_pars_fragment: `#ifdef USE_MAP
	uniform sampler2D map;
#endif`,
      map_particle_fragment: `#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,
      map_particle_pars_fragment: `#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,
      metalnessmap_fragment: `float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,
      metalnessmap_pars_fragment: `#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,
      morphinstance_vertex: `#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,
      morphcolor_vertex: `#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,
      morphnormal_vertex: `#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,
      morphtarget_pars_vertex: `#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,
      morphtarget_vertex: `#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,
      normal_fragment_begin: `float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,
      normal_fragment_maps: `#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,
      normal_pars_fragment: `#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,
      normal_pars_vertex: `#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,
      normal_vertex: `#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,
      normalmap_pars_fragment: `#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,
      clearcoat_normal_fragment_begin: `#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,
      clearcoat_normal_fragment_maps: `#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,
      clearcoat_pars_fragment: `#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,
      iridescence_pars_fragment: `#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,
      opaque_fragment: `#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,
      packing: `vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,
      premultiplied_alpha_fragment: `#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,
      project_vertex: `vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,
      dithering_fragment: `#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,
      dithering_pars_fragment: `#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,
      roughnessmap_fragment: `float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,
      roughnessmap_pars_fragment: `#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,
      shadowmap_pars_fragment: `#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,
      shadowmap_pars_vertex: `#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,
      shadowmap_vertex: `#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,
      shadowmask_pars_fragment: `float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,
      skinbase_vertex: `#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,
      skinning_pars_vertex: `#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,
      skinning_vertex: `#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,
      skinnormal_vertex: `#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,
      specularmap_fragment: `float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,
      specularmap_pars_fragment: `#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,
      tonemapping_fragment: `#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,
      tonemapping_pars_fragment: `#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,
      transmission_fragment: `#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,
      transmission_pars_fragment: `#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,
      uv_pars_fragment: `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,
      uv_pars_vertex: `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,
      uv_vertex: `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,
      worldpos_vertex: `#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,
      background_vert: `varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,
      background_frag: `uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,
      backgroundCube_vert: `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,
      backgroundCube_frag: `#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,
      cube_vert: `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,
      cube_frag: `uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,
      depth_vert: `#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,
      depth_frag: `#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,
      distanceRGBA_vert: `#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,
      distanceRGBA_frag: `#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,
      equirect_vert: `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,
      equirect_frag: `uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,
      linedashed_vert: `uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,
      linedashed_frag: `uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,
      meshbasic_vert: `#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,
      meshbasic_frag: `uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,
      meshlambert_vert: `#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,
      meshlambert_frag: `#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,
      meshmatcap_vert: `#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,
      meshmatcap_frag: `#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,
      meshnormal_vert: `#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,
      meshnormal_frag: `#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,
      meshphong_vert: `#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,
      meshphong_frag: `#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,
      meshphysical_vert: `#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,
      meshphysical_frag: `#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,
      meshtoon_vert: `#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,
      meshtoon_frag: `#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,
      points_vert: `uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,
      points_frag: `uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,
      shadow_vert: `#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,
      shadow_frag: `uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,
      sprite_vert: `uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,
      sprite_frag: `uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,
    },
    wA = {
      common: {
        diffuse: { value: new xA(16777215) },
        opacity: { value: 1 },
        map: { value: null },
        mapTransform: { value: new RA() },
        alphaMap: { value: null },
        alphaMapTransform: { value: new RA() },
        alphaTest: { value: 0 },
      },
      specularmap: { specularMap: { value: null }, specularMapTransform: { value: new RA() } },
      envmap: {
        envMap: { value: null },
        envMapRotation: { value: new RA() },
        flipEnvMap: { value: -1 },
        reflectivity: { value: 1 },
        ior: { value: 1.5 },
        refractionRatio: { value: 0.98 },
      },
      aomap: { aoMap: { value: null }, aoMapIntensity: { value: 1 }, aoMapTransform: { value: new RA() } },
      lightmap: { lightMap: { value: null }, lightMapIntensity: { value: 1 }, lightMapTransform: { value: new RA() } },
      bumpmap: { bumpMap: { value: null }, bumpMapTransform: { value: new RA() }, bumpScale: { value: 1 } },
      normalmap: {
        normalMap: { value: null },
        normalMapTransform: { value: new RA() },
        normalScale: { value: new CA(1, 1) },
      },
      displacementmap: {
        displacementMap: { value: null },
        displacementMapTransform: { value: new RA() },
        displacementScale: { value: 1 },
        displacementBias: { value: 0 },
      },
      emissivemap: { emissiveMap: { value: null }, emissiveMapTransform: { value: new RA() } },
      metalnessmap: { metalnessMap: { value: null }, metalnessMapTransform: { value: new RA() } },
      roughnessmap: { roughnessMap: { value: null }, roughnessMapTransform: { value: new RA() } },
      gradientmap: { gradientMap: { value: null } },
      fog: {
        fogDensity: { value: 25e-5 },
        fogNear: { value: 1 },
        fogFar: { value: 2e3 },
        fogColor: { value: new xA(16777215) },
      },
      lights: {
        ambientLightColor: { value: [] },
        lightProbe: { value: [] },
        directionalLights: { value: [], properties: { direction: {}, color: {} } },
        directionalLightShadows: {
          value: [],
          properties: { shadowIntensity: 1, shadowBias: {}, shadowNormalBias: {}, shadowRadius: {}, shadowMapSize: {} },
        },
        directionalShadowMap: { value: [] },
        directionalShadowMatrix: { value: [] },
        spotLights: {
          value: [],
          properties: { color: {}, position: {}, direction: {}, distance: {}, coneCos: {}, penumbraCos: {}, decay: {} },
        },
        spotLightShadows: {
          value: [],
          properties: { shadowIntensity: 1, shadowBias: {}, shadowNormalBias: {}, shadowRadius: {}, shadowMapSize: {} },
        },
        spotLightMap: { value: [] },
        spotShadowMap: { value: [] },
        spotLightMatrix: { value: [] },
        pointLights: { value: [], properties: { color: {}, position: {}, decay: {}, distance: {} } },
        pointLightShadows: {
          value: [],
          properties: {
            shadowIntensity: 1,
            shadowBias: {},
            shadowNormalBias: {},
            shadowRadius: {},
            shadowMapSize: {},
            shadowCameraNear: {},
            shadowCameraFar: {},
          },
        },
        pointShadowMap: { value: [] },
        pointShadowMatrix: { value: [] },
        hemisphereLights: { value: [], properties: { direction: {}, skyColor: {}, groundColor: {} } },
        rectAreaLights: { value: [], properties: { color: {}, position: {}, width: {}, height: {} } },
        ltc_1: { value: null },
        ltc_2: { value: null },
      },
      points: {
        diffuse: { value: new xA(16777215) },
        opacity: { value: 1 },
        size: { value: 1 },
        scale: { value: 1 },
        map: { value: null },
        alphaMap: { value: null },
        alphaMapTransform: { value: new RA() },
        alphaTest: { value: 0 },
        uvTransform: { value: new RA() },
      },
      sprite: {
        diffuse: { value: new xA(16777215) },
        opacity: { value: 1 },
        center: { value: new CA(0.5, 0.5) },
        rotation: { value: 0 },
        map: { value: null },
        mapTransform: { value: new RA() },
        alphaMap: { value: null },
        alphaMapTransform: { value: new RA() },
        alphaTest: { value: 0 },
      },
    },
    wg = {
      basic: {
        uniforms: SB([wA.common, wA.specularmap, wA.envmap, wA.aomap, wA.lightmap, wA.fog]),
        vertexShader: bA.meshbasic_vert,
        fragmentShader: bA.meshbasic_frag,
      },
      lambert: {
        uniforms: SB([
          wA.common,
          wA.specularmap,
          wA.envmap,
          wA.aomap,
          wA.lightmap,
          wA.emissivemap,
          wA.bumpmap,
          wA.normalmap,
          wA.displacementmap,
          wA.fog,
          wA.lights,
          { emissive: { value: new xA(0) } },
        ]),
        vertexShader: bA.meshlambert_vert,
        fragmentShader: bA.meshlambert_frag,
      },
      phong: {
        uniforms: SB([
          wA.common,
          wA.specularmap,
          wA.envmap,
          wA.aomap,
          wA.lightmap,
          wA.emissivemap,
          wA.bumpmap,
          wA.normalmap,
          wA.displacementmap,
          wA.fog,
          wA.lights,
          { emissive: { value: new xA(0) }, specular: { value: new xA(1118481) }, shininess: { value: 30 } },
        ]),
        vertexShader: bA.meshphong_vert,
        fragmentShader: bA.meshphong_frag,
      },
      standard: {
        uniforms: SB([
          wA.common,
          wA.envmap,
          wA.aomap,
          wA.lightmap,
          wA.emissivemap,
          wA.bumpmap,
          wA.normalmap,
          wA.displacementmap,
          wA.roughnessmap,
          wA.metalnessmap,
          wA.fog,
          wA.lights,
          {
            emissive: { value: new xA(0) },
            roughness: { value: 1 },
            metalness: { value: 0 },
            envMapIntensity: { value: 1 },
          },
        ]),
        vertexShader: bA.meshphysical_vert,
        fragmentShader: bA.meshphysical_frag,
      },
      toon: {
        uniforms: SB([
          wA.common,
          wA.aomap,
          wA.lightmap,
          wA.emissivemap,
          wA.bumpmap,
          wA.normalmap,
          wA.displacementmap,
          wA.gradientmap,
          wA.fog,
          wA.lights,
          { emissive: { value: new xA(0) } },
        ]),
        vertexShader: bA.meshtoon_vert,
        fragmentShader: bA.meshtoon_frag,
      },
      matcap: {
        uniforms: SB([wA.common, wA.bumpmap, wA.normalmap, wA.displacementmap, wA.fog, { matcap: { value: null } }]),
        vertexShader: bA.meshmatcap_vert,
        fragmentShader: bA.meshmatcap_frag,
      },
      points: { uniforms: SB([wA.points, wA.fog]), vertexShader: bA.points_vert, fragmentShader: bA.points_frag },
      dashed: {
        uniforms: SB([wA.common, wA.fog, { scale: { value: 1 }, dashSize: { value: 1 }, totalSize: { value: 2 } }]),
        vertexShader: bA.linedashed_vert,
        fragmentShader: bA.linedashed_frag,
      },
      depth: {
        uniforms: SB([wA.common, wA.displacementmap]),
        vertexShader: bA.depth_vert,
        fragmentShader: bA.depth_frag,
      },
      normal: {
        uniforms: SB([wA.common, wA.bumpmap, wA.normalmap, wA.displacementmap, { opacity: { value: 1 } }]),
        vertexShader: bA.meshnormal_vert,
        fragmentShader: bA.meshnormal_frag,
      },
      sprite: { uniforms: SB([wA.sprite, wA.fog]), vertexShader: bA.sprite_vert, fragmentShader: bA.sprite_frag },
      background: {
        uniforms: { uvTransform: { value: new RA() }, t2D: { value: null }, backgroundIntensity: { value: 1 } },
        vertexShader: bA.background_vert,
        fragmentShader: bA.background_frag,
      },
      backgroundCube: {
        uniforms: {
          envMap: { value: null },
          flipEnvMap: { value: -1 },
          backgroundBlurriness: { value: 0 },
          backgroundIntensity: { value: 1 },
          backgroundRotation: { value: new RA() },
        },
        vertexShader: bA.backgroundCube_vert,
        fragmentShader: bA.backgroundCube_frag,
      },
      cube: {
        uniforms: { tCube: { value: null }, tFlip: { value: -1 }, opacity: { value: 1 } },
        vertexShader: bA.cube_vert,
        fragmentShader: bA.cube_frag,
      },
      equirect: {
        uniforms: { tEquirect: { value: null } },
        vertexShader: bA.equirect_vert,
        fragmentShader: bA.equirect_frag,
      },
      distanceRGBA: {
        uniforms: SB([
          wA.common,
          wA.displacementmap,
          { referencePosition: { value: new c() }, nearDistance: { value: 1 }, farDistance: { value: 1e3 } },
        ]),
        vertexShader: bA.distanceRGBA_vert,
        fragmentShader: bA.distanceRGBA_frag,
      },
      shadow: {
        uniforms: SB([wA.lights, wA.fog, { color: { value: new xA(0) }, opacity: { value: 1 } }]),
        vertexShader: bA.shadow_vert,
        fragmentShader: bA.shadow_frag,
      },
    };
  wg.physical = {
    uniforms: SB([
      wg.standard.uniforms,
      {
        clearcoat: { value: 0 },
        clearcoatMap: { value: null },
        clearcoatMapTransform: { value: new RA() },
        clearcoatNormalMap: { value: null },
        clearcoatNormalMapTransform: { value: new RA() },
        clearcoatNormalScale: { value: new CA(1, 1) },
        clearcoatRoughness: { value: 0 },
        clearcoatRoughnessMap: { value: null },
        clearcoatRoughnessMapTransform: { value: new RA() },
        dispersion: { value: 0 },
        iridescence: { value: 0 },
        iridescenceMap: { value: null },
        iridescenceMapTransform: { value: new RA() },
        iridescenceIOR: { value: 1.3 },
        iridescenceThicknessMinimum: { value: 100 },
        iridescenceThicknessMaximum: { value: 400 },
        iridescenceThicknessMap: { value: null },
        iridescenceThicknessMapTransform: { value: new RA() },
        sheen: { value: 0 },
        sheenColor: { value: new xA(0) },
        sheenColorMap: { value: null },
        sheenColorMapTransform: { value: new RA() },
        sheenRoughness: { value: 1 },
        sheenRoughnessMap: { value: null },
        sheenRoughnessMapTransform: { value: new RA() },
        transmission: { value: 0 },
        transmissionMap: { value: null },
        transmissionMapTransform: { value: new RA() },
        transmissionSamplerSize: { value: new CA() },
        transmissionSamplerMap: { value: null },
        thickness: { value: 0 },
        thicknessMap: { value: null },
        thicknessMapTransform: { value: new RA() },
        attenuationDistance: { value: 0 },
        attenuationColor: { value: new xA(0) },
        specularColor: { value: new xA(1, 1, 1) },
        specularColorMap: { value: null },
        specularColorMapTransform: { value: new RA() },
        specularIntensity: { value: 1 },
        specularIntensityMap: { value: null },
        specularIntensityMapTransform: { value: new RA() },
        anisotropyVector: { value: new CA() },
        anisotropyMap: { value: null },
        anisotropyMapTransform: { value: new RA() },
      },
    ]),
    vertexShader: bA.meshphysical_vert,
    fragmentShader: bA.meshphysical_frag,
  };
  var ZI = { r: 0, b: 0, g: 0 },
    EC = new mB(),
    NY = new nA();
  function ZY(Q, A, B, g, C, E, I) {
    let w = new xA(0),
      s,
      D,
      M = E === !0 ? 0 : 1,
      G = null,
      Y = 0,
      k = null;
    function i(t) {
      let P = t.isScene === !0 ? t.background : null;
      return (P && P.isTexture && (P = (t.backgroundBlurriness > 0 ? B : A).get(P)), P);
    }
    function h(t, P) {
      (t.getRGB(ZI, lD(Q)), g.buffers.color.setClear(ZI.r, ZI.g, ZI.b, P, I));
    }
    return {
      getClearColor: function () {
        return w;
      },
      setClearColor: function (t, P = 1) {
        (w.set(t), (M = P), h(w, M));
      },
      getClearAlpha: function () {
        return M;
      },
      setClearAlpha: function (t) {
        ((M = t), h(w, M));
      },
      render: function (t) {
        let P = !1,
          J = i(t);
        J === null ? h(w, M) : J && J.isColor && (h(J, 1), (P = !0));
        let o = Q.xr.getEnvironmentBlendMode();
        (o === "additive"
          ? g.buffers.color.setClear(0, 0, 0, 1, I)
          : o === "alpha-blend" && g.buffers.color.setClear(0, 0, 0, 0, I),
          (Q.autoClear || P) &&
            (g.buffers.depth.setTest(!0),
            g.buffers.depth.setMask(!0),
            g.buffers.color.setMask(!0),
            Q.clear(Q.autoClearColor, Q.autoClearDepth, Q.autoClearStencil)));
      },
      addToRenderList: function (t, P) {
        let J = i(P);
        J && (J.isCubeTexture || J.mapping === _Q)
          ? (D === void 0 &&
              ((D = new DB(
                new og(1, 1, 1),
                new JB({
                  name: "BackgroundCubeMaterial",
                  uniforms: QC(wg.backgroundCube.uniforms),
                  vertexShader: wg.backgroundCube.vertexShader,
                  fragmentShader: wg.backgroundCube.fragmentShader,
                  side: oB,
                  depthTest: !1,
                  depthWrite: !1,
                  fog: !1,
                  allowOverride: !1,
                }),
              )),
              D.geometry.deleteAttribute("normal"),
              D.geometry.deleteAttribute("uv"),
              (D.onBeforeRender = function (o, e, a) {
                this.matrixWorld.copyPosition(a.matrixWorld);
              }),
              Object.defineProperty(D.material, "envMap", {
                get: function () {
                  return this.uniforms.envMap.value;
                },
              }),
              C.update(D)),
            EC.copy(P.backgroundRotation),
            (EC.x *= -1),
            (EC.y *= -1),
            (EC.z *= -1),
            J.isCubeTexture && J.isRenderTargetTexture === !1 && ((EC.y *= -1), (EC.z *= -1)),
            (D.material.uniforms.envMap.value = J),
            (D.material.uniforms.flipEnvMap.value = J.isCubeTexture && J.isRenderTargetTexture === !1 ? -1 : 1),
            (D.material.uniforms.backgroundBlurriness.value = P.backgroundBlurriness),
            (D.material.uniforms.backgroundIntensity.value = P.backgroundIntensity),
            D.material.uniforms.backgroundRotation.value.setFromMatrix4(NY.makeRotationFromEuler(EC)),
            (D.material.toneMapped = uA.getTransfer(J.colorSpace) !== OA),
            (G === J && Y === J.version && k === Q.toneMapping) ||
              ((D.material.needsUpdate = !0), (G = J), (Y = J.version), (k = Q.toneMapping)),
            D.layers.enableAll(),
            t.unshift(D, D.geometry, D.material, 0, 0, null))
          : J &&
            J.isTexture &&
            (s === void 0 &&
              ((s = new DB(
                new bg(2, 2),
                new JB({
                  name: "BackgroundMaterial",
                  uniforms: QC(wg.background.uniforms),
                  vertexShader: wg.background.vertexShader,
                  fragmentShader: wg.background.fragmentShader,
                  side: XC,
                  depthTest: !1,
                  depthWrite: !1,
                  fog: !1,
                  allowOverride: !1,
                }),
              )),
              s.geometry.deleteAttribute("normal"),
              Object.defineProperty(s.material, "map", {
                get: function () {
                  return this.uniforms.t2D.value;
                },
              }),
              C.update(s)),
            (s.material.uniforms.t2D.value = J),
            (s.material.uniforms.backgroundIntensity.value = P.backgroundIntensity),
            (s.material.toneMapped = uA.getTransfer(J.colorSpace) !== OA),
            J.matrixAutoUpdate === !0 && J.updateMatrix(),
            s.material.uniforms.uvTransform.value.copy(J.matrix),
            (G === J && Y === J.version && k === Q.toneMapping) ||
              ((s.material.needsUpdate = !0), (G = J), (Y = J.version), (k = Q.toneMapping)),
            s.layers.enableAll(),
            t.unshift(s, s.geometry, s.material, 0, 0, null));
      },
      dispose: function () {
        (D !== void 0 && (D.geometry.dispose(), D.material.dispose(), (D = void 0)),
          s !== void 0 && (s.geometry.dispose(), s.material.dispose(), (s = void 0)));
      },
    };
  }
  function xY(Q, A) {
    let B = Q.getParameter(Q.MAX_VERTEX_ATTRIBS),
      g = {},
      C = D(null),
      E = C,
      I = !1;
    function w(P) {
      return Q.bindVertexArray(P);
    }
    function s(P) {
      return Q.deleteVertexArray(P);
    }
    function D(P) {
      let J = [],
        o = [],
        e = [];
      for (let a = 0; a < B; a++) ((J[a] = 0), (o[a] = 0), (e[a] = 0));
      return {
        geometry: null,
        program: null,
        wireframe: !1,
        newAttributes: J,
        enabledAttributes: o,
        attributeDivisors: e,
        object: P,
        attributes: {},
        index: null,
      };
    }
    function M() {
      let P = E.newAttributes;
      for (let J = 0, o = P.length; J < o; J++) P[J] = 0;
    }
    function G(P) {
      Y(P, 0);
    }
    function Y(P, J) {
      let o = E.newAttributes,
        e = E.enabledAttributes,
        a = E.attributeDivisors;
      ((o[P] = 1),
        e[P] === 0 && (Q.enableVertexAttribArray(P), (e[P] = 1)),
        a[P] !== J && (Q.vertexAttribDivisor(P, J), (a[P] = J)));
    }
    function k() {
      let P = E.newAttributes,
        J = E.enabledAttributes;
      for (let o = 0, e = J.length; o < e; o++) J[o] !== P[o] && (Q.disableVertexAttribArray(o), (J[o] = 0));
    }
    function i(P, J, o, e, a, L, f) {
      f === !0 ? Q.vertexAttribIPointer(P, J, o, a, L) : Q.vertexAttribPointer(P, J, o, e, a, L);
    }
    function h() {
      (t(), (I = !0), E !== C && ((E = C), w(E.object)));
    }
    function t() {
      ((C.geometry = null), (C.program = null), (C.wireframe = !1));
    }
    return {
      setup: function (P, J, o, e, a) {
        let L = !1,
          f = (function (m, b, Z) {
            let x = Z.wireframe === !0,
              T = g[m.id];
            T === void 0 && ((T = {}), (g[m.id] = T));
            let q = T[b.id];
            q === void 0 && ((q = {}), (T[b.id] = q));
            let u = q[x];
            return (u === void 0 && ((u = D(Q.createVertexArray())), (q[x] = u)), u);
          })(e, o, J);
        (E !== f && ((E = f), w(E.object)),
          (L = (function (m, b, Z, x) {
            let T = E.attributes,
              q = b.attributes,
              u = 0,
              O = Z.getAttributes();
            for (let d in O)
              if (O[d].location >= 0) {
                let gA = T[d],
                  V = q[d];
                if (
                  (V === void 0 &&
                    (d === "instanceMatrix" && m.instanceMatrix && (V = m.instanceMatrix),
                    d === "instanceColor" && m.instanceColor && (V = m.instanceColor)),
                  gA === void 0 || gA.attribute !== V || (V && gA.data !== V.data))
                )
                  return !0;
                u++;
              }
            return E.attributesNum !== u || E.index !== x;
          })(P, e, o, a)),
          L &&
            (function (m, b, Z, x) {
              let T = {},
                q = b.attributes,
                u = 0,
                O = Z.getAttributes();
              for (let d in O)
                if (O[d].location >= 0) {
                  let gA = q[d];
                  gA === void 0 &&
                    (d === "instanceMatrix" && m.instanceMatrix && (gA = m.instanceMatrix),
                    d === "instanceColor" && m.instanceColor && (gA = m.instanceColor));
                  let V = {};
                  ((V.attribute = gA), gA && gA.data && (V.data = gA.data), (T[d] = V), u++);
                }
              ((E.attributes = T), (E.attributesNum = u), (E.index = x));
            })(P, e, o, a),
          a !== null && A.update(a, Q.ELEMENT_ARRAY_BUFFER),
          (L || I) &&
            ((I = !1),
            (function (m, b, Z, x) {
              M();
              let T = x.attributes,
                q = Z.getAttributes(),
                u = b.defaultAttributeValues;
              for (let O in q) {
                let d = q[O];
                if (d.location >= 0) {
                  let gA = T[O];
                  if (
                    (gA === void 0 &&
                      (O === "instanceMatrix" && m.instanceMatrix && (gA = m.instanceMatrix),
                      O === "instanceColor" && m.instanceColor && (gA = m.instanceColor)),
                    gA !== void 0)
                  ) {
                    let V = gA.normalized,
                      GA = gA.itemSize,
                      JA = A.get(gA);
                    if (JA === void 0) continue;
                    let YA = JA.buffer,
                      SA = JA.type,
                      _ = JA.bytesPerElement,
                      EA = SA === Q.INT || SA === Q.UNSIGNED_INT || gA.gpuType === fI;
                    if (gA.isInterleavedBufferAttribute) {
                      let QA = gA.data,
                        vA = QA.stride,
                        fA = gA.offset;
                      if (QA.isInstancedInterleavedBuffer) {
                        for (let r = 0; r < d.locationSize; r++) Y(d.location + r, QA.meshPerAttribute);
                        m.isInstancedMesh !== !0 &&
                          x._maxInstanceCount === void 0 &&
                          (x._maxInstanceCount = QA.meshPerAttribute * QA.count);
                      } else for (let r = 0; r < d.locationSize; r++) G(d.location + r);
                      Q.bindBuffer(Q.ARRAY_BUFFER, YA);
                      for (let r = 0; r < d.locationSize; r++)
                        i(d.location + r, GA / d.locationSize, SA, V, vA * _, (fA + (GA / d.locationSize) * r) * _, EA);
                    } else {
                      if (gA.isInstancedBufferAttribute) {
                        for (let QA = 0; QA < d.locationSize; QA++) Y(d.location + QA, gA.meshPerAttribute);
                        m.isInstancedMesh !== !0 &&
                          x._maxInstanceCount === void 0 &&
                          (x._maxInstanceCount = gA.meshPerAttribute * gA.count);
                      } else for (let QA = 0; QA < d.locationSize; QA++) G(d.location + QA);
                      Q.bindBuffer(Q.ARRAY_BUFFER, YA);
                      for (let QA = 0; QA < d.locationSize; QA++)
                        i(d.location + QA, GA / d.locationSize, SA, V, GA * _, (GA / d.locationSize) * QA * _, EA);
                    }
                  } else if (u !== void 0) {
                    let V = u[O];
                    if (V !== void 0)
                      switch (V.length) {
                        case 2:
                          Q.vertexAttrib2fv(d.location, V);
                          break;
                        case 3:
                          Q.vertexAttrib3fv(d.location, V);
                          break;
                        case 4:
                          Q.vertexAttrib4fv(d.location, V);
                          break;
                        default:
                          Q.vertexAttrib1fv(d.location, V);
                      }
                  }
                }
              }
              k();
            })(P, J, o, e),
            a !== null && Q.bindBuffer(Q.ELEMENT_ARRAY_BUFFER, A.get(a).buffer)));
      },
      reset: h,
      resetDefaultState: t,
      dispose: function () {
        h();
        for (let P in g) {
          let J = g[P];
          for (let o in J) {
            let e = J[o];
            for (let a in e) (s(e[a].object), delete e[a]);
            delete J[o];
          }
          delete g[P];
        }
      },
      releaseStatesOfGeometry: function (P) {
        if (g[P.id] === void 0) return;
        let J = g[P.id];
        for (let o in J) {
          let e = J[o];
          for (let a in e) (s(e[a].object), delete e[a]);
          delete J[o];
        }
        delete g[P.id];
      },
      releaseStatesOfProgram: function (P) {
        for (let J in g) {
          let o = g[J];
          if (o[P.id] === void 0) continue;
          let e = o[P.id];
          for (let a in e) (s(e[a].object), delete e[a]);
          delete o[P.id];
        }
      },
      initAttributes: M,
      enableAttribute: G,
      disableUnusedAttributes: k,
    };
  }
  function uY(Q, A, B) {
    let g;
    function C(E, I, w) {
      w !== 0 && (Q.drawArraysInstanced(g, E, I, w), B.update(I, g, w));
    }
    ((this.setMode = function (E) {
      g = E;
    }),
      (this.render = function (E, I) {
        (Q.drawArrays(g, E, I), B.update(I, g, 1));
      }),
      (this.renderInstances = C),
      (this.renderMultiDraw = function (E, I, w) {
        if (w === 0) return;
        A.get("WEBGL_multi_draw").multiDrawArraysWEBGL(g, E, 0, I, 0, w);
        let s = 0;
        for (let D = 0; D < w; D++) s += I[D];
        B.update(s, g, 1);
      }),
      (this.renderMultiDrawInstances = function (E, I, w, s) {
        if (w === 0) return;
        let D = A.get("WEBGL_multi_draw");
        if (D === null) for (let M = 0; M < E.length; M++) C(E[M], I[M], s[M]);
        else {
          D.multiDrawArraysInstancedWEBGL(g, E, 0, I, 0, s, 0, w);
          let M = 0;
          for (let G = 0; G < w; G++) M += I[G] * s[G];
          B.update(M, g, 1);
        }
      }));
  }
  function zY(Q, A, B, g) {
    let C;
    function E(Y) {
      if (Y === "highp") {
        if (
          Q.getShaderPrecisionFormat(Q.VERTEX_SHADER, Q.HIGH_FLOAT).precision > 0 &&
          Q.getShaderPrecisionFormat(Q.FRAGMENT_SHADER, Q.HIGH_FLOAT).precision > 0
        )
          return "highp";
        Y = "mediump";
      }
      return Y === "mediump" &&
        Q.getShaderPrecisionFormat(Q.VERTEX_SHADER, Q.MEDIUM_FLOAT).precision > 0 &&
        Q.getShaderPrecisionFormat(Q.FRAGMENT_SHADER, Q.MEDIUM_FLOAT).precision > 0
        ? "mediump"
        : "lowp";
    }
    let I = B.precision !== void 0 ? B.precision : "highp",
      w = E(I);
    w !== I && (console.warn("THREE.WebGLRenderer:", I, "not supported, using", w, "instead."), (I = w));
    let s = B.logarithmicDepthBuffer === !0,
      D = B.reversedDepthBuffer === !0 && A.has("EXT_clip_control"),
      M = Q.getParameter(Q.MAX_TEXTURE_IMAGE_UNITS),
      G = Q.getParameter(Q.MAX_VERTEX_TEXTURE_IMAGE_UNITS);
    return {
      isWebGL2: !0,
      getMaxAnisotropy: function () {
        if (C !== void 0) return C;
        if (A.has("EXT_texture_filter_anisotropic") === !0) {
          let Y = A.get("EXT_texture_filter_anisotropic");
          C = Q.getParameter(Y.MAX_TEXTURE_MAX_ANISOTROPY_EXT);
        } else C = 0;
        return C;
      },
      getMaxPrecision: E,
      textureFormatReadable: function (Y) {
        return Y === KB || g.convert(Y) === Q.getParameter(Q.IMPLEMENTATION_COLOR_READ_FORMAT);
      },
      textureTypeReadable: function (Y) {
        let k = Y === BQ && (A.has("EXT_color_buffer_half_float") || A.has("EXT_color_buffer_float"));
        return !(Y !== eg && g.convert(Y) !== Q.getParameter(Q.IMPLEMENTATION_COLOR_READ_TYPE) && Y !== yB && !k);
      },
      precision: I,
      logarithmicDepthBuffer: s,
      reversedDepthBuffer: D,
      maxTextures: M,
      maxVertexTextures: G,
      maxTextureSize: Q.getParameter(Q.MAX_TEXTURE_SIZE),
      maxCubemapSize: Q.getParameter(Q.MAX_CUBE_MAP_TEXTURE_SIZE),
      maxAttributes: Q.getParameter(Q.MAX_VERTEX_ATTRIBS),
      maxVertexUniforms: Q.getParameter(Q.MAX_VERTEX_UNIFORM_VECTORS),
      maxVaryings: Q.getParameter(Q.MAX_VARYING_VECTORS),
      maxFragmentUniforms: Q.getParameter(Q.MAX_FRAGMENT_UNIFORM_VECTORS),
      vertexTextures: G > 0,
      maxSamples: Q.getParameter(Q.MAX_SAMPLES),
    };
  }
  function HY(Q) {
    let A = this,
      B = null,
      g = 0,
      C = !1,
      E = !1,
      I = new Ag(),
      w = new RA(),
      s = { value: null, needsUpdate: !1 };
    function D(M, G, Y, k) {
      let i = M !== null ? M.length : 0,
        h = null;
      if (i !== 0) {
        if (((h = s.value), k !== !0 || h === null)) {
          let t = Y + 4 * i,
            P = G.matrixWorldInverse;
          (w.getNormalMatrix(P), (h === null || h.length < t) && (h = new Float32Array(t)));
          for (let J = 0, o = Y; J !== i; ++J, o += 4)
            (I.copy(M[J]).applyMatrix4(P, w), I.normal.toArray(h, o), (h[o + 3] = I.constant));
        }
        ((s.value = h), (s.needsUpdate = !0));
      }
      return ((A.numPlanes = i), (A.numIntersection = 0), h);
    }
    ((this.uniform = s),
      (this.numPlanes = 0),
      (this.numIntersection = 0),
      (this.init = function (M, G) {
        let Y = M.length !== 0 || G || g !== 0 || C;
        return ((C = G), (g = M.length), Y);
      }),
      (this.beginShadows = function () {
        ((E = !0), D(null));
      }),
      (this.endShadows = function () {
        E = !1;
      }),
      (this.setGlobalState = function (M, G) {
        B = D(M, G, 0);
      }),
      (this.setState = function (M, G, Y) {
        let k = M.clippingPlanes,
          i = M.clipIntersection,
          h = M.clipShadows,
          t = Q.get(M);
        if (!C || k === null || k.length === 0 || (E && !h))
          E
            ? D(null)
            : (function () {
                (s.value !== B && ((s.value = B), (s.needsUpdate = g > 0)), (A.numPlanes = g), (A.numIntersection = 0));
              })();
        else {
          let P = E ? 0 : g,
            J = 4 * P,
            o = t.clippingState || null;
          ((s.value = o), (o = D(k, G, J, Y)));
          for (let e = 0; e !== J; ++e) o[e] = B[e];
          ((t.clippingState = o), (this.numIntersection = i ? this.numPlanes : 0), (this.numPlanes += P));
        }
      }));
  }
  function pY(Q) {
    let A = new WeakMap();
    function B(C, E) {
      return (E === LI ? (C.mapping = $C) : E === RI && (C.mapping = $g), C);
    }
    function g(C) {
      let E = C.target;
      E.removeEventListener("dispose", g);
      let I = A.get(E);
      I !== void 0 && (A.delete(E), I.dispose());
    }
    return {
      get: function (C) {
        if (C && C.isTexture) {
          let E = C.mapping;
          if (E === LI || E === RI) {
            if (A.has(C)) return B(A.get(C).texture, C.mapping);
            {
              let I = C.image;
              if (I && I.height > 0) {
                let w = new AI(I.height);
                return (
                  w.fromEquirectangularTexture(Q, C),
                  A.set(C, w),
                  C.addEventListener("dispose", g),
                  B(w.texture, C.mapping)
                );
              }
              return null;
            }
          }
        }
        return C;
      },
      dispose: function () {
        A = new WeakMap();
      },
    };
  }
  var wG = [0.125, 0.215, 0.35, 0.446, 0.526, 0.582],
    gE = 20,
    KD = new dC(),
    DG = new xA(),
    ND = null,
    ZD = 0,
    xD = 0,
    uD = !1,
    wC = (1 + Math.sqrt(5)) / 2,
    CQ = 1 / wC,
    sG = [
      new c(-wC, CQ, 0),
      new c(wC, CQ, 0),
      new c(-CQ, 0, wC),
      new c(CQ, 0, wC),
      new c(0, wC, -CQ),
      new c(0, wC, CQ),
      new c(-1, 1, -1),
      new c(1, 1, -1),
      new c(-1, 1, 1),
      new c(1, 1, 1),
    ],
    WY = new c(),
    zI = class {
      constructor(A) {
        ((this._renderer = A),
          (this._pingPongRenderTarget = null),
          (this._lodMax = 0),
          (this._cubeSize = 0),
          (this._lodPlanes = []),
          (this._sizeLods = []),
          (this._sigmas = []),
          (this._blurMaterial = null),
          (this._cubemapMaterial = null),
          (this._equirectMaterial = null),
          this._compileMaterial(this._blurMaterial));
      }
      fromScene(A, B = 0, g = 0.1, C = 100, E = {}) {
        let { size: I = 256, position: w = WY } = E;
        ((ND = this._renderer.getRenderTarget()),
          (ZD = this._renderer.getActiveCubeFace()),
          (xD = this._renderer.getActiveMipmapLevel()),
          (uD = this._renderer.xr.enabled),
          (this._renderer.xr.enabled = !1),
          this._setSize(I));
        let s = this._allocateTargets();
        return (
          (s.depthBuffer = !0),
          this._sceneToCubeUV(A, g, C, s, w),
          B > 0 && this._blur(s, 0, 0, B),
          this._applyPMREM(s),
          this._cleanup(s),
          s
        );
      }
      fromEquirectangular(A, B = null) {
        return this._fromTexture(A, B);
      }
      fromCubemap(A, B = null) {
        return this._fromTexture(A, B);
      }
      compileCubemapShader() {
        this._cubemapMaterial === null &&
          ((this._cubemapMaterial = YG()), this._compileMaterial(this._cubemapMaterial));
      }
      compileEquirectangularShader() {
        this._equirectMaterial === null &&
          ((this._equirectMaterial = GG()), this._compileMaterial(this._equirectMaterial));
      }
      dispose() {
        (this._dispose(),
          this._cubemapMaterial !== null && this._cubemapMaterial.dispose(),
          this._equirectMaterial !== null && this._equirectMaterial.dispose());
      }
      _setSize(A) {
        ((this._lodMax = Math.floor(Math.log2(A))), (this._cubeSize = Math.pow(2, this._lodMax)));
      }
      _dispose() {
        (this._blurMaterial !== null && this._blurMaterial.dispose(),
          this._pingPongRenderTarget !== null && this._pingPongRenderTarget.dispose());
        for (let A = 0; A < this._lodPlanes.length; A++) this._lodPlanes[A].dispose();
      }
      _cleanup(A) {
        (this._renderer.setRenderTarget(ND, ZD, xD),
          (this._renderer.xr.enabled = uD),
          (A.scissorTest = !1),
          xI(A, 0, 0, A.width, A.height));
      }
      _fromTexture(A, B) {
        (A.mapping === $C || A.mapping === $g
          ? this._setSize(A.image.length === 0 ? 16 : A.image[0].width || A.image[0].image.width)
          : this._setSize(A.image.width / 4),
          (ND = this._renderer.getRenderTarget()),
          (ZD = this._renderer.getActiveCubeFace()),
          (xD = this._renderer.getActiveMipmapLevel()),
          (uD = this._renderer.xr.enabled),
          (this._renderer.xr.enabled = !1));
        let g = B || this._allocateTargets();
        return (this._textureToCubeUV(A, g), this._applyPMREM(g), this._cleanup(g), g);
      }
      _allocateTargets() {
        let A = 3 * Math.max(this._cubeSize, 112),
          B = 4 * this._cubeSize,
          g = {
            magFilter: gg,
            minFilter: gg,
            generateMipmaps: !1,
            type: BQ,
            format: KB,
            colorSpace: Hg,
            depthBuffer: !1,
          },
          C = MG(A, B, g);
        if (
          this._pingPongRenderTarget === null ||
          this._pingPongRenderTarget.width !== A ||
          this._pingPongRenderTarget.height !== B
        ) {
          (this._pingPongRenderTarget !== null && this._dispose(), (this._pingPongRenderTarget = MG(A, B, g)));
          let { _lodMax: E } = this;
          (({
            sizeLods: this._sizeLods,
            lodPlanes: this._lodPlanes,
            sigmas: this._sigmas,
          } = (function (I) {
            let w = [],
              s = [],
              D = [],
              M = I,
              G = I - 4 + 1 + wG.length;
            for (let Y = 0; Y < G; Y++) {
              let k = Math.pow(2, M);
              s.push(k);
              let i = 1 / k;
              (Y > I - 4 ? (i = wG[Y - I + 4 - 1]) : Y === 0 && (i = 0), D.push(i));
              let h = 1 / (k - 2),
                t = -h,
                P = 1 + h,
                J = [t, t, P, t, P, P, t, t, P, P, t, P],
                o = 6,
                e = 6,
                a = 3,
                L = 2,
                f = 1,
                m = new Float32Array(a * e * o),
                b = new Float32Array(L * e * o),
                Z = new Float32Array(f * e * o);
              for (let T = 0; T < o; T++) {
                let q = ((T % 3) * 2) / 3 - 1,
                  u = T > 2 ? 0 : -1,
                  O = [q, u, 0, q + 2 / 3, u, 0, q + 2 / 3, u + 1, 0, q, u, 0, q + 2 / 3, u + 1, 0, q, u + 1, 0];
                (m.set(O, a * e * T), b.set(J, L * e * T));
                let d = [T, T, T, T, T, T];
                Z.set(d, f * e * T);
              }
              let x = new qA();
              (x.setAttribute("position", new wB(m, a)),
                x.setAttribute("uv", new wB(b, L)),
                x.setAttribute("faceIndex", new wB(Z, f)),
                w.push(x),
                M > 4 && M--);
            }
            return { lodPlanes: w, sizeLods: s, sigmas: D };
          })(E)),
            (this._blurMaterial = (function (I, w, s) {
              let D = new Float32Array(gE),
                M = new c(0, 1, 0);
              return new JB({
                name: "SphericalGaussianBlur",
                defines: { n: gE, CUBEUV_TEXEL_WIDTH: 1 / w, CUBEUV_TEXEL_HEIGHT: 1 / s, CUBEUV_MAX_MIP: `${I}.0` },
                uniforms: {
                  envMap: { value: null },
                  samples: { value: 1 },
                  weights: { value: D },
                  latitudinal: { value: !1 },
                  dTheta: { value: 0 },
                  mipInt: { value: 0 },
                  poleAxis: { value: M },
                },
                vertexShader: _D(),
                fragmentShader: `

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,
                blending: jg,
                depthTest: !1,
                depthWrite: !1,
              });
            })(E, A, B)));
        }
        return C;
      }
      _compileMaterial(A) {
        let B = new DB(this._lodPlanes[0], A);
        this._renderer.compile(B, KD);
      }
      _sceneToCubeUV(A, B, g, C, E) {
        let I = new aB(90, 1, B, g),
          w = [1, -1, 1, 1, 1, 1],
          s = [1, 1, 1, -1, -1, -1],
          D = this._renderer,
          M = D.autoClear,
          G = D.toneMapping;
        (D.getClearColor(DG),
          (D.toneMapping = Sg),
          (D.autoClear = !1),
          D.state.buffers.depth.getReversed() && (D.setRenderTarget(C), D.clearDepth(), D.setRenderTarget(null)));
        let Y = new cQ({ name: "PMREM.Background", side: oB, depthWrite: !1, depthTest: !1 }),
          k = new DB(new og(), Y),
          i = !1,
          h = A.background;
        h ? h.isColor && (Y.color.copy(h), (A.background = null), (i = !0)) : (Y.color.copy(DG), (i = !0));
        for (let t = 0; t < 6; t++) {
          let P = t % 3;
          P === 0
            ? (I.up.set(0, w[t], 0), I.position.set(E.x, E.y, E.z), I.lookAt(E.x + s[t], E.y, E.z))
            : P === 1
              ? (I.up.set(0, 0, w[t]), I.position.set(E.x, E.y, E.z), I.lookAt(E.x, E.y + s[t], E.z))
              : (I.up.set(0, w[t], 0), I.position.set(E.x, E.y, E.z), I.lookAt(E.x, E.y, E.z + s[t]));
          let J = this._cubeSize;
          (xI(C, P * J, t > 2 ? J : 0, J, J), D.setRenderTarget(C), i && D.render(k, I), D.render(A, I));
        }
        (k.geometry.dispose(), k.material.dispose(), (D.toneMapping = G), (D.autoClear = M), (A.background = h));
      }
      _textureToCubeUV(A, B) {
        let g = this._renderer,
          C = A.mapping === $C || A.mapping === $g;
        C
          ? (this._cubemapMaterial === null && (this._cubemapMaterial = YG()),
            (this._cubemapMaterial.uniforms.flipEnvMap.value = A.isRenderTargetTexture === !1 ? -1 : 1))
          : this._equirectMaterial === null && (this._equirectMaterial = GG());
        let E = C ? this._cubemapMaterial : this._equirectMaterial,
          I = new DB(this._lodPlanes[0], E);
        E.uniforms.envMap.value = A;
        let w = this._cubeSize;
        (xI(B, 0, 0, 3 * w, 2 * w), g.setRenderTarget(B), g.render(I, KD));
      }
      _applyPMREM(A) {
        let B = this._renderer,
          g = B.autoClear;
        B.autoClear = !1;
        let C = this._lodPlanes.length;
        for (let E = 1; E < C; E++) {
          let I = Math.sqrt(this._sigmas[E] * this._sigmas[E] - this._sigmas[E - 1] * this._sigmas[E - 1]),
            w = sG[(C - E - 1) % sG.length];
          this._blur(A, E - 1, E, I, w);
        }
        B.autoClear = g;
      }
      _blur(A, B, g, C, E) {
        let I = this._pingPongRenderTarget;
        (this._halfBlur(A, I, B, g, C, "latitudinal", E), this._halfBlur(I, A, g, g, C, "longitudinal", E));
      }
      _halfBlur(A, B, g, C, E, I, w) {
        let s = this._renderer,
          D = this._blurMaterial;
        I !== "latitudinal" &&
          I !== "longitudinal" &&
          console.error("blur direction must be either latitudinal or longitudinal!");
        let M = new DB(this._lodPlanes[C], D),
          G = D.uniforms,
          Y = this._sizeLods[g] - 1,
          k = isFinite(E) ? Math.PI / (2 * Y) : (2 * Math.PI) / 39,
          i = E / k,
          h = isFinite(E) ? 1 + Math.floor(3 * i) : gE;
        h > gE &&
          console.warn(
            `sigmaRadians, ${E}, is too large and will clip, as it requested ${h} samples when the maximum is set to 20`,
          );
        let t = [],
          P = 0;
        for (let e = 0; e < gE; ++e) {
          let a = e / i,
            L = Math.exp((-a * a) / 2);
          (t.push(L), e === 0 ? (P += L) : e < h && (P += 2 * L));
        }
        for (let e = 0; e < t.length; e++) t[e] = t[e] / P;
        ((G.envMap.value = A.texture),
          (G.samples.value = h),
          (G.weights.value = t),
          (G.latitudinal.value = I === "latitudinal"),
          w && (G.poleAxis.value = w));
        let { _lodMax: J } = this;
        ((G.dTheta.value = k), (G.mipInt.value = J - g));
        let o = this._sizeLods[C];
        (xI(B, 3 * o * (C > J - 4 ? C - J + 4 : 0), 4 * (this._cubeSize - o), 3 * o, 2 * o),
          s.setRenderTarget(B),
          s.render(M, KD));
      }
    };
  function MG(Q, A, B) {
    let g = new Cg(Q, A, B);
    return ((g.texture.mapping = _Q), (g.texture.name = "PMREM.cubeUv"), (g.scissorTest = !0), g);
  }
  function xI(Q, A, B, g, C) {
    (Q.viewport.set(A, B, g, C), Q.scissor.set(A, B, g, C));
  }
  function GG() {
    return new JB({
      name: "EquirectangularToCubeUV",
      uniforms: { envMap: { value: null } },
      vertexShader: _D(),
      fragmentShader: `

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,
      blending: jg,
      depthTest: !1,
      depthWrite: !1,
    });
  }
  function YG() {
    return new JB({
      name: "CubemapToCubeUV",
      uniforms: { envMap: { value: null }, flipEnvMap: { value: -1 } },
      vertexShader: _D(),
      fragmentShader: `

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,
      blending: jg,
      depthTest: !1,
      depthWrite: !1,
    });
  }
  function _D() {
    return `

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`;
  }
  function OY(Q) {
    let A = new WeakMap(),
      B = null;
    function g(C) {
      let E = C.target;
      E.removeEventListener("dispose", g);
      let I = A.get(E);
      I !== void 0 && (A.delete(E), I.dispose());
    }
    return {
      get: function (C) {
        if (C && C.isTexture) {
          let E = C.mapping,
            I = E === LI || E === RI,
            w = E === $C || E === $g;
          if (I || w) {
            let s = A.get(C),
              D = s !== void 0 ? s.texture.pmremVersion : 0;
            if (C.isRenderTargetTexture && C.pmremVersion !== D)
              return (
                B === null && (B = new zI(Q)),
                (s = I ? B.fromEquirectangular(C, s) : B.fromCubemap(C, s)),
                (s.texture.pmremVersion = C.pmremVersion),
                A.set(C, s),
                s.texture
              );
            if (s !== void 0) return s.texture;
            {
              let M = C.image;
              return (I && M && M.height > 0) ||
                (w &&
                  M &&
                  (function (G) {
                    let Y = 0,
                      k = 6;
                    for (let i = 0; i < k; i++) G[i] !== void 0 && Y++;
                    return Y === k;
                  })(M))
                ? (B === null && (B = new zI(Q)),
                  (s = I ? B.fromEquirectangular(C) : B.fromCubemap(C)),
                  (s.texture.pmremVersion = C.pmremVersion),
                  A.set(C, s),
                  C.addEventListener("dispose", g),
                  s.texture)
                : null;
            }
          }
        }
        return C;
      },
      dispose: function () {
        ((A = new WeakMap()), B !== null && (B.dispose(), (B = null)));
      },
    };
  }
  function VY(Q) {
    let A = {};
    function B(g) {
      if (A[g] !== void 0) return A[g];
      let C;
      switch (g) {
        case "WEBGL_depth_texture":
          C =
            Q.getExtension("WEBGL_depth_texture") ||
            Q.getExtension("MOZ_WEBGL_depth_texture") ||
            Q.getExtension("WEBKIT_WEBGL_depth_texture");
          break;
        case "EXT_texture_filter_anisotropic":
          C =
            Q.getExtension("EXT_texture_filter_anisotropic") ||
            Q.getExtension("MOZ_EXT_texture_filter_anisotropic") ||
            Q.getExtension("WEBKIT_EXT_texture_filter_anisotropic");
          break;
        case "WEBGL_compressed_texture_s3tc":
          C =
            Q.getExtension("WEBGL_compressed_texture_s3tc") ||
            Q.getExtension("MOZ_WEBGL_compressed_texture_s3tc") ||
            Q.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");
          break;
        case "WEBGL_compressed_texture_pvrtc":
          C =
            Q.getExtension("WEBGL_compressed_texture_pvrtc") || Q.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");
          break;
        default:
          C = Q.getExtension(g);
      }
      return ((A[g] = C), C);
    }
    return {
      has: function (g) {
        return B(g) !== null;
      },
      init: function () {
        (B("EXT_color_buffer_float"),
          B("WEBGL_clip_cull_distance"),
          B("OES_texture_float_linear"),
          B("EXT_color_buffer_half_float"),
          B("WEBGL_multisampled_render_to_texture"),
          B("WEBGL_render_shared_exponent"));
      },
      get: function (g) {
        let C = B(g);
        return (C === null && cC("THREE.WebGLRenderer: " + g + " extension not supported."), C);
      },
    };
  }
  function qY(Q, A, B, g) {
    let C = {},
      E = new WeakMap();
    function I(s) {
      let D = s.target;
      D.index !== null && A.remove(D.index);
      for (let G in D.attributes) A.remove(D.attributes[G]);
      (D.removeEventListener("dispose", I), delete C[D.id]);
      let M = E.get(D);
      (M && (A.remove(M), E.delete(D)),
        g.releaseStatesOfGeometry(D),
        D.isInstancedBufferGeometry === !0 && delete D._maxInstanceCount,
        B.memory.geometries--);
    }
    function w(s) {
      let D = [],
        M = s.index,
        G = s.attributes.position,
        Y = 0;
      if (M !== null) {
        let h = M.array;
        Y = M.version;
        for (let t = 0, P = h.length; t < P; t += 3) {
          let J = h[t + 0],
            o = h[t + 1],
            e = h[t + 2];
          D.push(J, o, o, e, e, J);
        }
      } else {
        if (G === void 0) return;
        {
          let h = G.array;
          Y = G.version;
          for (let t = 0, P = h.length / 3 - 1; t < P; t += 3) {
            let J = t + 0,
              o = t + 1,
              e = t + 2;
            D.push(J, o, o, e, e, J);
          }
        }
      }
      let k = new (jD(D) ? RQ : LQ)(D, 1);
      k.version = Y;
      let i = E.get(s);
      (i && A.remove(i), E.set(s, k));
    }
    return {
      get: function (s, D) {
        return (C[D.id] === !0 || (D.addEventListener("dispose", I), (C[D.id] = !0), B.memory.geometries++), D);
      },
      update: function (s) {
        let D = s.attributes;
        for (let M in D) A.update(D[M], Q.ARRAY_BUFFER);
      },
      getWireframeAttribute: function (s) {
        let D = E.get(s);
        if (D) {
          let M = s.index;
          M !== null && D.version < M.version && w(s);
        } else w(s);
        return E.get(s);
      },
    };
  }
  function dY(Q, A, B) {
    let g, C, E;
    function I(w, s, D) {
      D !== 0 && (Q.drawElementsInstanced(g, s, C, w * E, D), B.update(s, g, D));
    }
    ((this.setMode = function (w) {
      g = w;
    }),
      (this.setIndex = function (w) {
        ((C = w.type), (E = w.bytesPerElement));
      }),
      (this.render = function (w, s) {
        (Q.drawElements(g, s, C, w * E), B.update(s, g, 1));
      }),
      (this.renderInstances = I),
      (this.renderMultiDraw = function (w, s, D) {
        if (D === 0) return;
        A.get("WEBGL_multi_draw").multiDrawElementsWEBGL(g, s, 0, C, w, 0, D);
        let M = 0;
        for (let G = 0; G < D; G++) M += s[G];
        B.update(M, g, 1);
      }),
      (this.renderMultiDrawInstances = function (w, s, D, M) {
        if (D === 0) return;
        let G = A.get("WEBGL_multi_draw");
        if (G === null) for (let Y = 0; Y < w.length; Y++) I(w[Y] / E, s[Y], M[Y]);
        else {
          G.multiDrawElementsInstancedWEBGL(g, s, 0, C, w, 0, M, 0, D);
          let Y = 0;
          for (let k = 0; k < D; k++) Y += s[k] * M[k];
          B.update(Y, g, 1);
        }
      }));
  }
  function XY(Q) {
    let A = { frame: 0, calls: 0, triangles: 0, points: 0, lines: 0 };
    return {
      memory: { geometries: 0, textures: 0 },
      render: A,
      programs: null,
      autoReset: !0,
      reset: function () {
        ((A.calls = 0), (A.triangles = 0), (A.points = 0), (A.lines = 0));
      },
      update: function (B, g, C) {
        switch ((A.calls++, g)) {
          case Q.TRIANGLES:
            A.triangles += C * (B / 3);
            break;
          case Q.LINES:
            A.lines += C * (B / 2);
            break;
          case Q.LINE_STRIP:
            A.lines += C * (B - 1);
            break;
          case Q.LINE_LOOP:
            A.lines += C * B;
            break;
          case Q.POINTS:
            A.points += C * B;
            break;
          default:
            console.error("THREE.WebGLInfo: Unknown draw mode:", g);
        }
      },
    };
  }
  function _Y(Q, A, B) {
    let g = new WeakMap(),
      C = new VA();
    return {
      update: function (E, I, w) {
        let s = E.morphTargetInfluences,
          D = I.morphAttributes.position || I.morphAttributes.normal || I.morphAttributes.color,
          M = D !== void 0 ? D.length : 0,
          G = g.get(I);
        if (G === void 0 || G.count !== M) {
          let m = function () {
            (L.dispose(), g.delete(I), I.removeEventListener("dispose", m));
          };
          G !== void 0 && G.texture.dispose();
          let Y = I.morphAttributes.position !== void 0,
            k = I.morphAttributes.normal !== void 0,
            i = I.morphAttributes.color !== void 0,
            h = I.morphAttributes.position || [],
            t = I.morphAttributes.normal || [],
            P = I.morphAttributes.color || [],
            J = 0;
          (Y === !0 && (J = 1), k === !0 && (J = 2), i === !0 && (J = 3));
          let o = I.attributes.position.count * J,
            e = 1;
          o > A.maxTextureSize && ((e = Math.ceil(o / A.maxTextureSize)), (o = A.maxTextureSize));
          let a = new Float32Array(o * e * 4 * M),
            L = new FQ(a, o, e, M);
          ((L.type = yB), (L.needsUpdate = !0));
          let f = 4 * J;
          for (let b = 0; b < M; b++) {
            let Z = h[b],
              x = t[b],
              T = P[b],
              q = o * e * 4 * b;
            for (let u = 0; u < Z.count; u++) {
              let O = u * f;
              (Y === !0 &&
                (C.fromBufferAttribute(Z, u),
                (a[q + O + 0] = C.x),
                (a[q + O + 1] = C.y),
                (a[q + O + 2] = C.z),
                (a[q + O + 3] = 0)),
                k === !0 &&
                  (C.fromBufferAttribute(x, u),
                  (a[q + O + 4] = C.x),
                  (a[q + O + 5] = C.y),
                  (a[q + O + 6] = C.z),
                  (a[q + O + 7] = 0)),
                i === !0 &&
                  (C.fromBufferAttribute(T, u),
                  (a[q + O + 8] = C.x),
                  (a[q + O + 9] = C.y),
                  (a[q + O + 10] = C.z),
                  (a[q + O + 11] = T.itemSize === 4 ? C.w : 1)));
            }
          }
          ((G = { count: M, texture: L, size: new CA(o, e) }), g.set(I, G), I.addEventListener("dispose", m));
        }
        if (E.isInstancedMesh === !0 && E.morphTexture !== null)
          w.getUniforms().setValue(Q, "morphTexture", E.morphTexture, B);
        else {
          let Y = 0;
          for (let i = 0; i < s.length; i++) Y += s[i];
          let k = I.morphTargetsRelative ? 1 : 1 - Y;
          (w.getUniforms().setValue(Q, "morphTargetBaseInfluence", k),
            w.getUniforms().setValue(Q, "morphTargetInfluences", s));
        }
        (w.getUniforms().setValue(Q, "morphTargetsTexture", G.texture, B),
          w.getUniforms().setValue(Q, "morphTargetsTextureSize", G.size));
      },
    };
  }
  function $Y(Q, A, B, g) {
    let C = new WeakMap();
    function E(I) {
      let w = I.target;
      (w.removeEventListener("dispose", E),
        B.remove(w.instanceMatrix),
        w.instanceColor !== null && B.remove(w.instanceColor));
    }
    return {
      update: function (I) {
        let w = g.render.frame,
          s = I.geometry,
          D = A.get(I, s);
        if (
          (C.get(D) !== w && (A.update(D), C.set(D, w)),
          I.isInstancedMesh &&
            (I.hasEventListener("dispose", E) === !1 && I.addEventListener("dispose", E),
            C.get(I) !== w &&
              (B.update(I.instanceMatrix, Q.ARRAY_BUFFER),
              I.instanceColor !== null && B.update(I.instanceColor, Q.ARRAY_BUFFER),
              C.set(I, w))),
          I.isSkinnedMesh)
        ) {
          let M = I.skeleton;
          C.get(M) !== w && (M.update(), C.set(M, w));
        }
        return D;
      },
      dispose: function () {
        C = new WeakMap();
      },
    };
  }
  var fG = new EB(),
    kG = new mQ(1, 1),
    bG = new FQ(),
    jG = new _E(),
    lG = new UQ(),
    tG = [],
    iG = [],
    PG = new Float32Array(16),
    hG = new Float32Array(9),
    JG = new Float32Array(4);
  function EQ(Q, A, B) {
    let g = Q[0];
    if (g <= 0 || g > 0) return Q;
    let C = A * B,
      E = tG[C];
    if ((E === void 0 && ((E = new Float32Array(C)), (tG[C] = E)), A !== 0)) {
      g.toArray(E, 0);
      for (let I = 1, w = 0; I !== A; ++I) ((w += B), Q[I].toArray(E, w));
    }
    return E;
  }
  function sB(Q, A) {
    if (Q.length !== A.length) return !1;
    for (let B = 0, g = Q.length; B < g; B++) if (Q[B] !== A[B]) return !1;
    return !0;
  }
  function MB(Q, A) {
    for (let B = 0, g = A.length; B < g; B++) Q[B] = A[B];
  }
  function pI(Q, A) {
    let B = iG[A];
    B === void 0 && ((B = new Int32Array(A)), (iG[A] = B));
    for (let g = 0; g !== A; ++g) B[g] = Q.allocateTextureUnit();
    return B;
  }
  function Ak(Q, A) {
    let B = this.cache;
    B[0] !== A && (Q.uniform1f(this.addr, A), (B[0] = A));
  }
  function Bk(Q, A) {
    let B = this.cache;
    if (A.x !== void 0)
      (B[0] === A.x && B[1] === A.y) || (Q.uniform2f(this.addr, A.x, A.y), (B[0] = A.x), (B[1] = A.y));
    else {
      if (sB(B, A)) return;
      (Q.uniform2fv(this.addr, A), MB(B, A));
    }
  }
  function gk(Q, A) {
    let B = this.cache;
    if (A.x !== void 0)
      (B[0] === A.x && B[1] === A.y && B[2] === A.z) ||
        (Q.uniform3f(this.addr, A.x, A.y, A.z), (B[0] = A.x), (B[1] = A.y), (B[2] = A.z));
    else if (A.r !== void 0)
      (B[0] === A.r && B[1] === A.g && B[2] === A.b) ||
        (Q.uniform3f(this.addr, A.r, A.g, A.b), (B[0] = A.r), (B[1] = A.g), (B[2] = A.b));
    else {
      if (sB(B, A)) return;
      (Q.uniform3fv(this.addr, A), MB(B, A));
    }
  }
  function Ck(Q, A) {
    let B = this.cache;
    if (A.x !== void 0)
      (B[0] === A.x && B[1] === A.y && B[2] === A.z && B[3] === A.w) ||
        (Q.uniform4f(this.addr, A.x, A.y, A.z, A.w), (B[0] = A.x), (B[1] = A.y), (B[2] = A.z), (B[3] = A.w));
    else {
      if (sB(B, A)) return;
      (Q.uniform4fv(this.addr, A), MB(B, A));
    }
  }
  function Qk(Q, A) {
    let B = this.cache,
      g = A.elements;
    if (g === void 0) {
      if (sB(B, A)) return;
      (Q.uniformMatrix2fv(this.addr, !1, A), MB(B, A));
    } else {
      if (sB(B, g)) return;
      (JG.set(g), Q.uniformMatrix2fv(this.addr, !1, JG), MB(B, g));
    }
  }
  function Ek(Q, A) {
    let B = this.cache,
      g = A.elements;
    if (g === void 0) {
      if (sB(B, A)) return;
      (Q.uniformMatrix3fv(this.addr, !1, A), MB(B, A));
    } else {
      if (sB(B, g)) return;
      (hG.set(g), Q.uniformMatrix3fv(this.addr, !1, hG), MB(B, g));
    }
  }
  function Ik(Q, A) {
    let B = this.cache,
      g = A.elements;
    if (g === void 0) {
      if (sB(B, A)) return;
      (Q.uniformMatrix4fv(this.addr, !1, A), MB(B, A));
    } else {
      if (sB(B, g)) return;
      (PG.set(g), Q.uniformMatrix4fv(this.addr, !1, PG), MB(B, g));
    }
  }
  function wk(Q, A) {
    let B = this.cache;
    B[0] !== A && (Q.uniform1i(this.addr, A), (B[0] = A));
  }
  function Dk(Q, A) {
    let B = this.cache;
    if (A.x !== void 0)
      (B[0] === A.x && B[1] === A.y) || (Q.uniform2i(this.addr, A.x, A.y), (B[0] = A.x), (B[1] = A.y));
    else {
      if (sB(B, A)) return;
      (Q.uniform2iv(this.addr, A), MB(B, A));
    }
  }
  function sk(Q, A) {
    let B = this.cache;
    if (A.x !== void 0)
      (B[0] === A.x && B[1] === A.y && B[2] === A.z) ||
        (Q.uniform3i(this.addr, A.x, A.y, A.z), (B[0] = A.x), (B[1] = A.y), (B[2] = A.z));
    else {
      if (sB(B, A)) return;
      (Q.uniform3iv(this.addr, A), MB(B, A));
    }
  }
  function Mk(Q, A) {
    let B = this.cache;
    if (A.x !== void 0)
      (B[0] === A.x && B[1] === A.y && B[2] === A.z && B[3] === A.w) ||
        (Q.uniform4i(this.addr, A.x, A.y, A.z, A.w), (B[0] = A.x), (B[1] = A.y), (B[2] = A.z), (B[3] = A.w));
    else {
      if (sB(B, A)) return;
      (Q.uniform4iv(this.addr, A), MB(B, A));
    }
  }
  function Gk(Q, A) {
    let B = this.cache;
    B[0] !== A && (Q.uniform1ui(this.addr, A), (B[0] = A));
  }
  function Yk(Q, A) {
    let B = this.cache;
    if (A.x !== void 0)
      (B[0] === A.x && B[1] === A.y) || (Q.uniform2ui(this.addr, A.x, A.y), (B[0] = A.x), (B[1] = A.y));
    else {
      if (sB(B, A)) return;
      (Q.uniform2uiv(this.addr, A), MB(B, A));
    }
  }
  function kk(Q, A) {
    let B = this.cache;
    if (A.x !== void 0)
      (B[0] === A.x && B[1] === A.y && B[2] === A.z) ||
        (Q.uniform3ui(this.addr, A.x, A.y, A.z), (B[0] = A.x), (B[1] = A.y), (B[2] = A.z));
    else {
      if (sB(B, A)) return;
      (Q.uniform3uiv(this.addr, A), MB(B, A));
    }
  }
  function tk(Q, A) {
    let B = this.cache;
    if (A.x !== void 0)
      (B[0] === A.x && B[1] === A.y && B[2] === A.z && B[3] === A.w) ||
        (Q.uniform4ui(this.addr, A.x, A.y, A.z, A.w), (B[0] = A.x), (B[1] = A.y), (B[2] = A.z), (B[3] = A.w));
    else {
      if (sB(B, A)) return;
      (Q.uniform4uiv(this.addr, A), MB(B, A));
    }
  }
  function ik(Q, A, B) {
    let g = this.cache,
      C = B.allocateTextureUnit(),
      E;
    (g[0] !== C && (Q.uniform1i(this.addr, C), (g[0] = C)),
      this.type === Q.SAMPLER_2D_SHADOW ? ((kG.compareFunction = UD), (E = kG)) : (E = fG),
      B.setTexture2D(A || E, C));
  }
  function Pk(Q, A, B) {
    let g = this.cache,
      C = B.allocateTextureUnit();
    (g[0] !== C && (Q.uniform1i(this.addr, C), (g[0] = C)), B.setTexture3D(A || jG, C));
  }
  function hk(Q, A, B) {
    let g = this.cache,
      C = B.allocateTextureUnit();
    (g[0] !== C && (Q.uniform1i(this.addr, C), (g[0] = C)), B.setTextureCube(A || lG, C));
  }
  function Jk(Q, A, B) {
    let g = this.cache,
      C = B.allocateTextureUnit();
    (g[0] !== C && (Q.uniform1i(this.addr, C), (g[0] = C)), B.setTexture2DArray(A || bG, C));
  }
  function ok(Q, A) {
    Q.uniform1fv(this.addr, A);
  }
  function Sk(Q, A) {
    let B = EQ(A, this.size, 2);
    Q.uniform2fv(this.addr, B);
  }
  function ek(Q, A) {
    let B = EQ(A, this.size, 3);
    Q.uniform3fv(this.addr, B);
  }
  function vk(Q, A) {
    let B = EQ(A, this.size, 4);
    Q.uniform4fv(this.addr, B);
  }
  function rk(Q, A) {
    let B = EQ(A, this.size, 4);
    Q.uniformMatrix2fv(this.addr, !1, B);
  }
  function nk(Q, A) {
    let B = EQ(A, this.size, 9);
    Q.uniformMatrix3fv(this.addr, !1, B);
  }
  function Fk(Q, A) {
    let B = EQ(A, this.size, 16);
    Q.uniformMatrix4fv(this.addr, !1, B);
  }
  function ak(Q, A) {
    Q.uniform1iv(this.addr, A);
  }
  function ck(Q, A) {
    Q.uniform2iv(this.addr, A);
  }
  function Lk(Q, A) {
    Q.uniform3iv(this.addr, A);
  }
  function Rk(Q, A) {
    Q.uniform4iv(this.addr, A);
  }
  function Uk(Q, A) {
    Q.uniform1uiv(this.addr, A);
  }
  function fk(Q, A) {
    Q.uniform2uiv(this.addr, A);
  }
  function bk(Q, A) {
    Q.uniform3uiv(this.addr, A);
  }
  function jk(Q, A) {
    Q.uniform4uiv(this.addr, A);
  }
  function lk(Q, A, B) {
    let g = this.cache,
      C = A.length,
      E = pI(B, C);
    sB(g, E) || (Q.uniform1iv(this.addr, E), MB(g, E));
    for (let I = 0; I !== C; ++I) B.setTexture2D(A[I] || fG, E[I]);
  }
  function Tk(Q, A, B) {
    let g = this.cache,
      C = A.length,
      E = pI(B, C);
    sB(g, E) || (Q.uniform1iv(this.addr, E), MB(g, E));
    for (let I = 0; I !== C; ++I) B.setTexture3D(A[I] || jG, E[I]);
  }
  function mk(Q, A, B) {
    let g = this.cache,
      C = A.length,
      E = pI(B, C);
    sB(g, E) || (Q.uniform1iv(this.addr, E), MB(g, E));
    for (let I = 0; I !== C; ++I) B.setTextureCube(A[I] || lG, E[I]);
  }
  function yk(Q, A, B) {
    let g = this.cache,
      C = A.length,
      E = pI(B, C);
    sB(g, E) || (Q.uniform1iv(this.addr, E), MB(g, E));
    for (let I = 0; I !== C; ++I) B.setTexture2DArray(A[I] || bG, E[I]);
  }
  var HD = class {
      constructor(A, B, g) {
        ((this.id = A),
          (this.addr = g),
          (this.cache = []),
          (this.type = B.type),
          (this.setValue = (function (C) {
            switch (C) {
              case 5126:
                return Ak;
              case 35664:
                return Bk;
              case 35665:
                return gk;
              case 35666:
                return Ck;
              case 35674:
                return Qk;
              case 35675:
                return Ek;
              case 35676:
                return Ik;
              case 5124:
              case 35670:
                return wk;
              case 35667:
              case 35671:
                return Dk;
              case 35668:
              case 35672:
                return sk;
              case 35669:
              case 35673:
                return Mk;
              case 5125:
                return Gk;
              case 36294:
                return Yk;
              case 36295:
                return kk;
              case 36296:
                return tk;
              case 35678:
              case 36198:
              case 36298:
              case 36306:
              case 35682:
                return ik;
              case 35679:
              case 36299:
              case 36307:
                return Pk;
              case 35680:
              case 36300:
              case 36308:
              case 36293:
                return hk;
              case 36289:
              case 36303:
              case 36311:
              case 36292:
                return Jk;
            }
          })(B.type)));
      }
    },
    pD = class {
      constructor(A, B, g) {
        ((this.id = A),
          (this.addr = g),
          (this.cache = []),
          (this.type = B.type),
          (this.size = B.size),
          (this.setValue = (function (C) {
            switch (C) {
              case 5126:
                return ok;
              case 35664:
                return Sk;
              case 35665:
                return ek;
              case 35666:
                return vk;
              case 35674:
                return rk;
              case 35675:
                return nk;
              case 35676:
                return Fk;
              case 5124:
              case 35670:
                return ak;
              case 35667:
              case 35671:
                return ck;
              case 35668:
              case 35672:
                return Lk;
              case 35669:
              case 35673:
                return Rk;
              case 5125:
                return Uk;
              case 36294:
                return fk;
              case 36295:
                return bk;
              case 36296:
                return jk;
              case 35678:
              case 36198:
              case 36298:
              case 36306:
              case 35682:
                return lk;
              case 35679:
              case 36299:
              case 36307:
                return Tk;
              case 35680:
              case 36300:
              case 36308:
              case 36293:
                return mk;
              case 36289:
              case 36303:
              case 36311:
              case 36292:
                return yk;
            }
          })(B.type)));
      }
    },
    WD = class {
      constructor(A) {
        ((this.id = A), (this.seq = []), (this.map = {}));
      }
      setValue(A, B, g) {
        let C = this.seq;
        for (let E = 0, I = C.length; E !== I; ++E) {
          let w = C[E];
          w.setValue(A, B[w.id], g);
        }
      }
    },
    zD = /(\w+)(\])?(\[|\.)?/g;
  function oG(Q, A) {
    (Q.seq.push(A), (Q.map[A.id] = A));
  }
  function Kk(Q, A, B) {
    let g = Q.name,
      C = g.length;
    for (zD.lastIndex = 0; ; ) {
      let E = zD.exec(g),
        I = zD.lastIndex,
        w = E[1],
        s = E[2] === "]",
        D = E[3];
      if ((s && (w |= 0), D === void 0 || (D === "[" && I + 2 === C))) {
        oG(B, D === void 0 ? new HD(w, Q, A) : new pD(w, Q, A));
        break;
      }
      {
        let M = B.map[w];
        (M === void 0 && ((M = new WD(w)), oG(B, M)), (B = M));
      }
    }
  }
  var QQ = class {
    constructor(A, B) {
      ((this.seq = []), (this.map = {}));
      let g = A.getProgramParameter(B, A.ACTIVE_UNIFORMS);
      for (let C = 0; C < g; ++C) {
        let E = A.getActiveUniform(B, C);
        Kk(E, A.getUniformLocation(B, E.name), this);
      }
    }
    setValue(A, B, g, C) {
      let E = this.map[B];
      E !== void 0 && E.setValue(A, g, C);
    }
    setOptional(A, B, g) {
      let C = B[g];
      C !== void 0 && this.setValue(A, g, C);
    }
    static upload(A, B, g, C) {
      for (let E = 0, I = B.length; E !== I; ++E) {
        let w = B[E],
          s = g[w.id];
        s.needsUpdate !== !1 && w.setValue(A, s.value, C);
      }
    }
    static seqWithValue(A, B) {
      let g = [];
      for (let C = 0, E = A.length; C !== E; ++C) {
        let I = A[C];
        I.id in B && g.push(I);
      }
      return g;
    }
  };
  function SG(Q, A, B) {
    let g = Q.createShader(A);
    return (Q.shaderSource(g, B), Q.compileShader(g), g);
  }
  var Nk = 0,
    eG = new RA();
  function vG(Q, A, B) {
    let g = Q.getShaderParameter(A, Q.COMPILE_STATUS),
      C = (Q.getShaderInfoLog(A) || "").trim();
    if (g && C === "") return "";
    let E = /ERROR: 0:(\d+)/.exec(C);
    if (E) {
      let I = parseInt(E[1]);
      return (
        B.toUpperCase() +
        `

` +
        C +
        `

` +
        (function (w, s) {
          let D = w.split(`
`),
            M = [],
            G = Math.max(s - 6, 0),
            Y = Math.min(s + 6, D.length);
          for (let k = G; k < Y; k++) {
            let i = k + 1;
            M.push(`${i === s ? ">" : " "} ${i}: ${D[k]}`);
          }
          return M.join(`
`);
        })(Q.getShaderSource(A), I)
      );
    }
    return C;
  }
  function Zk(Q, A) {
    let B = (function (g) {
      uA._getMatrix(eG, uA.workingColorSpace, g);
      let C = `mat3( ${eG.elements.map((E) => E.toFixed(4))} )`;
      switch (uA.getTransfer(g)) {
        case rQ:
          return [C, "LinearTransferOETF"];
        case OA:
          return [C, "sRGBTransferOETF"];
        default:
          return (console.warn("THREE.WebGLProgram: Unsupported color space: ", g), [C, "LinearTransferOETF"]);
      }
    })(A);
    return [`vec4 ${Q}( vec4 value ) {`, `	return ${B[1]}( vec4( value.rgb * ${B[0]}, value.a ) );`, "}"].join(`
`);
  }
  function xk(Q, A) {
    let B;
    switch (A) {
      case fM:
        B = "Linear";
        break;
      case bM:
        B = "Reinhard";
        break;
      case jM:
        B = "Cineon";
        break;
      case lM:
        B = "ACESFilmic";
        break;
      case mM:
        B = "AgX";
        break;
      case yM:
        B = "Neutral";
        break;
      case TM:
        B = "Custom";
        break;
      default:
        (console.warn("THREE.WebGLProgram: Unsupported toneMapping:", A), (B = "Linear"));
    }
    return "vec3 " + Q + "( vec3 color ) { return " + B + "ToneMapping( color ); }";
  }
  var uI = new c();
  function uk() {
    return (
      uA.getLuminanceCoefficients(uI),
      [
        "float luminance( const in vec3 rgb ) {",
        `	const vec3 weights = vec3( ${uI.x.toFixed(4)}, ${uI.y.toFixed(4)}, ${uI.z.toFixed(4)} );`,
        "	return dot( weights, rgb );",
        "}",
      ].join(`
`)
    );
  }
  function CE(Q) {
    return Q !== "";
  }
  function rG(Q, A) {
    let B = A.numSpotLightShadows + A.numSpotLightMaps - A.numSpotLightShadowsWithMaps;
    return Q.replace(/NUM_DIR_LIGHTS/g, A.numDirLights)
      .replace(/NUM_SPOT_LIGHTS/g, A.numSpotLights)
      .replace(/NUM_SPOT_LIGHT_MAPS/g, A.numSpotLightMaps)
      .replace(/NUM_SPOT_LIGHT_COORDS/g, B)
      .replace(/NUM_RECT_AREA_LIGHTS/g, A.numRectAreaLights)
      .replace(/NUM_POINT_LIGHTS/g, A.numPointLights)
      .replace(/NUM_HEMI_LIGHTS/g, A.numHemiLights)
      .replace(/NUM_DIR_LIGHT_SHADOWS/g, A.numDirLightShadows)
      .replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g, A.numSpotLightShadowsWithMaps)
      .replace(/NUM_SPOT_LIGHT_SHADOWS/g, A.numSpotLightShadows)
      .replace(/NUM_POINT_LIGHT_SHADOWS/g, A.numPointLightShadows);
  }
  function nG(Q, A) {
    return Q.replace(/NUM_CLIPPING_PLANES/g, A.numClippingPlanes).replace(
      /UNION_CLIPPING_PLANES/g,
      A.numClippingPlanes - A.numClipIntersection,
    );
  }
  var zk = /^[ \t]*#include +<([\w\d./]+)>/gm;
  function OD(Q) {
    return Q.replace(zk, pk);
  }
  var Hk = new Map();
  function pk(Q, A) {
    let B = bA[A];
    if (B === void 0) {
      let g = Hk.get(A);
      if (g === void 0) throw new Error("Can not resolve #include <" + A + ">");
      ((B = bA[g]),
        console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.', A, g));
    }
    return OD(B);
  }
  var Wk =
    /#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;
  function FG(Q) {
    return Q.replace(Wk, Ok);
  }
  function Ok(Q, A, B, g) {
    let C = "";
    for (let E = parseInt(A); E < parseInt(B); E++)
      C += g.replace(/\[\s*i\s*\]/g, "[ " + E + " ]").replace(/UNROLLED_LOOP_INDEX/g, E);
    return C;
  }
  function aG(Q) {
    let A = `precision ${Q.precision} float;
	precision ${Q.precision} int;
	precision ${Q.precision} sampler2D;
	precision ${Q.precision} samplerCube;
	precision ${Q.precision} sampler3D;
	precision ${Q.precision} sampler2DArray;
	precision ${Q.precision} sampler2DShadow;
	precision ${Q.precision} samplerCubeShadow;
	precision ${Q.precision} sampler2DArrayShadow;
	precision ${Q.precision} isampler2D;
	precision ${Q.precision} isampler3D;
	precision ${Q.precision} isamplerCube;
	precision ${Q.precision} isampler2DArray;
	precision ${Q.precision} usampler2D;
	precision ${Q.precision} usampler3D;
	precision ${Q.precision} usamplerCube;
	precision ${Q.precision} usampler2DArray;
	`;
    return (
      Q.precision === "highp"
        ? (A += `
#define HIGH_PRECISION`)
        : Q.precision === "mediump"
          ? (A += `
#define MEDIUM_PRECISION`)
          : Q.precision === "lowp" &&
            (A += `
#define LOW_PRECISION`),
      A
    );
  }
  function Vk(Q, A, B, g) {
    let C = Q.getContext(),
      E = B.defines,
      I = B.vertexShader,
      w = B.fragmentShader,
      s = (function (x) {
        let T = "SHADOWMAP_TYPE_BASIC";
        return (
          x.shadowMapType === pw
            ? (T = "SHADOWMAP_TYPE_PCF")
            : x.shadowMapType === wM
              ? (T = "SHADOWMAP_TYPE_PCF_SOFT")
              : x.shadowMapType === Eg && (T = "SHADOWMAP_TYPE_VSM"),
          T
        );
      })(B),
      D = (function (x) {
        let T = "ENVMAP_TYPE_CUBE";
        if (x.envMap)
          switch (x.envMapMode) {
            case $C:
            case $g:
              T = "ENVMAP_TYPE_CUBE";
              break;
            case _Q:
              T = "ENVMAP_TYPE_CUBE_UV";
          }
        return T;
      })(B),
      M = (function (x) {
        let T = "ENVMAP_MODE_REFLECTION";
        return (x.envMap && x.envMapMode === $g && (T = "ENVMAP_MODE_REFRACTION"), T);
      })(B),
      G = (function (x) {
        let T = "ENVMAP_BLENDING_NONE";
        if (x.envMap)
          switch (x.combine) {
            case LM:
              T = "ENVMAP_BLENDING_MULTIPLY";
              break;
            case RM:
              T = "ENVMAP_BLENDING_MIX";
              break;
            case UM:
              T = "ENVMAP_BLENDING_ADD";
          }
        return T;
      })(B),
      Y = (function (x) {
        let T = x.envMapCubeUVHeight;
        if (T === null) return null;
        let q = Math.log2(T) - 2,
          u = 1 / T;
        return { texelWidth: 1 / (3 * Math.max(Math.pow(2, q), 112)), texelHeight: u, maxMip: q };
      })(B),
      k = (function (x) {
        return [
          x.extensionClipCullDistance ? "#extension GL_ANGLE_clip_cull_distance : require" : "",
          x.extensionMultiDraw ? "#extension GL_ANGLE_multi_draw : require" : "",
        ].filter(CE).join(`
`);
      })(B),
      i = (function (x) {
        let T = [];
        for (let q in x) {
          let u = x[q];
          u !== !1 && T.push("#define " + q + " " + u);
        }
        return T.join(`
`);
      })(E),
      h = C.createProgram(),
      t,
      P,
      J = B.glslVersion
        ? "#version " +
          B.glslVersion +
          `
`
        : "";
    (B.isRawShaderMaterial
      ? ((t = ["#define SHADER_TYPE " + B.shaderType, "#define SHADER_NAME " + B.shaderName, i].filter(CE).join(`
`)),
        t.length > 0 &&
          (t += `
`),
        (P = ["#define SHADER_TYPE " + B.shaderType, "#define SHADER_NAME " + B.shaderName, i].filter(CE).join(`
`)),
        P.length > 0 &&
          (P += `
`))
      : ((t = [
          aG(B),
          "#define SHADER_TYPE " + B.shaderType,
          "#define SHADER_NAME " + B.shaderName,
          i,
          B.extensionClipCullDistance ? "#define USE_CLIP_DISTANCE" : "",
          B.batching ? "#define USE_BATCHING" : "",
          B.batchingColor ? "#define USE_BATCHING_COLOR" : "",
          B.instancing ? "#define USE_INSTANCING" : "",
          B.instancingColor ? "#define USE_INSTANCING_COLOR" : "",
          B.instancingMorph ? "#define USE_INSTANCING_MORPH" : "",
          B.useFog && B.fog ? "#define USE_FOG" : "",
          B.useFog && B.fogExp2 ? "#define FOG_EXP2" : "",
          B.map ? "#define USE_MAP" : "",
          B.envMap ? "#define USE_ENVMAP" : "",
          B.envMap ? "#define " + M : "",
          B.lightMap ? "#define USE_LIGHTMAP" : "",
          B.aoMap ? "#define USE_AOMAP" : "",
          B.bumpMap ? "#define USE_BUMPMAP" : "",
          B.normalMap ? "#define USE_NORMALMAP" : "",
          B.normalMapObjectSpace ? "#define USE_NORMALMAP_OBJECTSPACE" : "",
          B.normalMapTangentSpace ? "#define USE_NORMALMAP_TANGENTSPACE" : "",
          B.displacementMap ? "#define USE_DISPLACEMENTMAP" : "",
          B.emissiveMap ? "#define USE_EMISSIVEMAP" : "",
          B.anisotropy ? "#define USE_ANISOTROPY" : "",
          B.anisotropyMap ? "#define USE_ANISOTROPYMAP" : "",
          B.clearcoatMap ? "#define USE_CLEARCOATMAP" : "",
          B.clearcoatRoughnessMap ? "#define USE_CLEARCOAT_ROUGHNESSMAP" : "",
          B.clearcoatNormalMap ? "#define USE_CLEARCOAT_NORMALMAP" : "",
          B.iridescenceMap ? "#define USE_IRIDESCENCEMAP" : "",
          B.iridescenceThicknessMap ? "#define USE_IRIDESCENCE_THICKNESSMAP" : "",
          B.specularMap ? "#define USE_SPECULARMAP" : "",
          B.specularColorMap ? "#define USE_SPECULAR_COLORMAP" : "",
          B.specularIntensityMap ? "#define USE_SPECULAR_INTENSITYMAP" : "",
          B.roughnessMap ? "#define USE_ROUGHNESSMAP" : "",
          B.metalnessMap ? "#define USE_METALNESSMAP" : "",
          B.alphaMap ? "#define USE_ALPHAMAP" : "",
          B.alphaHash ? "#define USE_ALPHAHASH" : "",
          B.transmission ? "#define USE_TRANSMISSION" : "",
          B.transmissionMap ? "#define USE_TRANSMISSIONMAP" : "",
          B.thicknessMap ? "#define USE_THICKNESSMAP" : "",
          B.sheenColorMap ? "#define USE_SHEEN_COLORMAP" : "",
          B.sheenRoughnessMap ? "#define USE_SHEEN_ROUGHNESSMAP" : "",
          B.mapUv ? "#define MAP_UV " + B.mapUv : "",
          B.alphaMapUv ? "#define ALPHAMAP_UV " + B.alphaMapUv : "",
          B.lightMapUv ? "#define LIGHTMAP_UV " + B.lightMapUv : "",
          B.aoMapUv ? "#define AOMAP_UV " + B.aoMapUv : "",
          B.emissiveMapUv ? "#define EMISSIVEMAP_UV " + B.emissiveMapUv : "",
          B.bumpMapUv ? "#define BUMPMAP_UV " + B.bumpMapUv : "",
          B.normalMapUv ? "#define NORMALMAP_UV " + B.normalMapUv : "",
          B.displacementMapUv ? "#define DISPLACEMENTMAP_UV " + B.displacementMapUv : "",
          B.metalnessMapUv ? "#define METALNESSMAP_UV " + B.metalnessMapUv : "",
          B.roughnessMapUv ? "#define ROUGHNESSMAP_UV " + B.roughnessMapUv : "",
          B.anisotropyMapUv ? "#define ANISOTROPYMAP_UV " + B.anisotropyMapUv : "",
          B.clearcoatMapUv ? "#define CLEARCOATMAP_UV " + B.clearcoatMapUv : "",
          B.clearcoatNormalMapUv ? "#define CLEARCOAT_NORMALMAP_UV " + B.clearcoatNormalMapUv : "",
          B.clearcoatRoughnessMapUv ? "#define CLEARCOAT_ROUGHNESSMAP_UV " + B.clearcoatRoughnessMapUv : "",
          B.iridescenceMapUv ? "#define IRIDESCENCEMAP_UV " + B.iridescenceMapUv : "",
          B.iridescenceThicknessMapUv ? "#define IRIDESCENCE_THICKNESSMAP_UV " + B.iridescenceThicknessMapUv : "",
          B.sheenColorMapUv ? "#define SHEEN_COLORMAP_UV " + B.sheenColorMapUv : "",
          B.sheenRoughnessMapUv ? "#define SHEEN_ROUGHNESSMAP_UV " + B.sheenRoughnessMapUv : "",
          B.specularMapUv ? "#define SPECULARMAP_UV " + B.specularMapUv : "",
          B.specularColorMapUv ? "#define SPECULAR_COLORMAP_UV " + B.specularColorMapUv : "",
          B.specularIntensityMapUv ? "#define SPECULAR_INTENSITYMAP_UV " + B.specularIntensityMapUv : "",
          B.transmissionMapUv ? "#define TRANSMISSIONMAP_UV " + B.transmissionMapUv : "",
          B.thicknessMapUv ? "#define THICKNESSMAP_UV " + B.thicknessMapUv : "",
          B.vertexTangents && B.flatShading === !1 ? "#define USE_TANGENT" : "",
          B.vertexColors ? "#define USE_COLOR" : "",
          B.vertexAlphas ? "#define USE_COLOR_ALPHA" : "",
          B.vertexUv1s ? "#define USE_UV1" : "",
          B.vertexUv2s ? "#define USE_UV2" : "",
          B.vertexUv3s ? "#define USE_UV3" : "",
          B.pointsUvs ? "#define USE_POINTS_UV" : "",
          B.flatShading ? "#define FLAT_SHADED" : "",
          B.skinning ? "#define USE_SKINNING" : "",
          B.morphTargets ? "#define USE_MORPHTARGETS" : "",
          B.morphNormals && B.flatShading === !1 ? "#define USE_MORPHNORMALS" : "",
          B.morphColors ? "#define USE_MORPHCOLORS" : "",
          B.morphTargetsCount > 0 ? "#define MORPHTARGETS_TEXTURE_STRIDE " + B.morphTextureStride : "",
          B.morphTargetsCount > 0 ? "#define MORPHTARGETS_COUNT " + B.morphTargetsCount : "",
          B.doubleSided ? "#define DOUBLE_SIDED" : "",
          B.flipSided ? "#define FLIP_SIDED" : "",
          B.shadowMapEnabled ? "#define USE_SHADOWMAP" : "",
          B.shadowMapEnabled ? "#define " + s : "",
          B.sizeAttenuation ? "#define USE_SIZEATTENUATION" : "",
          B.numLightProbes > 0 ? "#define USE_LIGHT_PROBES" : "",
          B.logarithmicDepthBuffer ? "#define USE_LOGARITHMIC_DEPTH_BUFFER" : "",
          B.reversedDepthBuffer ? "#define USE_REVERSED_DEPTH_BUFFER" : "",
          "uniform mat4 modelMatrix;",
          "uniform mat4 modelViewMatrix;",
          "uniform mat4 projectionMatrix;",
          "uniform mat4 viewMatrix;",
          "uniform mat3 normalMatrix;",
          "uniform vec3 cameraPosition;",
          "uniform bool isOrthographic;",
          "#ifdef USE_INSTANCING",
          "	attribute mat4 instanceMatrix;",
          "#endif",
          "#ifdef USE_INSTANCING_COLOR",
          "	attribute vec3 instanceColor;",
          "#endif",
          "#ifdef USE_INSTANCING_MORPH",
          "	uniform sampler2D morphTexture;",
          "#endif",
          "attribute vec3 position;",
          "attribute vec3 normal;",
          "attribute vec2 uv;",
          "#ifdef USE_UV1",
          "	attribute vec2 uv1;",
          "#endif",
          "#ifdef USE_UV2",
          "	attribute vec2 uv2;",
          "#endif",
          "#ifdef USE_UV3",
          "	attribute vec2 uv3;",
          "#endif",
          "#ifdef USE_TANGENT",
          "	attribute vec4 tangent;",
          "#endif",
          "#if defined( USE_COLOR_ALPHA )",
          "	attribute vec4 color;",
          "#elif defined( USE_COLOR )",
          "	attribute vec3 color;",
          "#endif",
          "#ifdef USE_SKINNING",
          "	attribute vec4 skinIndex;",
          "	attribute vec4 skinWeight;",
          "#endif",
          `
`,
        ].filter(CE).join(`
`)),
        (P = [
          aG(B),
          "#define SHADER_TYPE " + B.shaderType,
          "#define SHADER_NAME " + B.shaderName,
          i,
          B.useFog && B.fog ? "#define USE_FOG" : "",
          B.useFog && B.fogExp2 ? "#define FOG_EXP2" : "",
          B.alphaToCoverage ? "#define ALPHA_TO_COVERAGE" : "",
          B.map ? "#define USE_MAP" : "",
          B.matcap ? "#define USE_MATCAP" : "",
          B.envMap ? "#define USE_ENVMAP" : "",
          B.envMap ? "#define " + D : "",
          B.envMap ? "#define " + M : "",
          B.envMap ? "#define " + G : "",
          Y ? "#define CUBEUV_TEXEL_WIDTH " + Y.texelWidth : "",
          Y ? "#define CUBEUV_TEXEL_HEIGHT " + Y.texelHeight : "",
          Y ? "#define CUBEUV_MAX_MIP " + Y.maxMip + ".0" : "",
          B.lightMap ? "#define USE_LIGHTMAP" : "",
          B.aoMap ? "#define USE_AOMAP" : "",
          B.bumpMap ? "#define USE_BUMPMAP" : "",
          B.normalMap ? "#define USE_NORMALMAP" : "",
          B.normalMapObjectSpace ? "#define USE_NORMALMAP_OBJECTSPACE" : "",
          B.normalMapTangentSpace ? "#define USE_NORMALMAP_TANGENTSPACE" : "",
          B.emissiveMap ? "#define USE_EMISSIVEMAP" : "",
          B.anisotropy ? "#define USE_ANISOTROPY" : "",
          B.anisotropyMap ? "#define USE_ANISOTROPYMAP" : "",
          B.clearcoat ? "#define USE_CLEARCOAT" : "",
          B.clearcoatMap ? "#define USE_CLEARCOATMAP" : "",
          B.clearcoatRoughnessMap ? "#define USE_CLEARCOAT_ROUGHNESSMAP" : "",
          B.clearcoatNormalMap ? "#define USE_CLEARCOAT_NORMALMAP" : "",
          B.dispersion ? "#define USE_DISPERSION" : "",
          B.iridescence ? "#define USE_IRIDESCENCE" : "",
          B.iridescenceMap ? "#define USE_IRIDESCENCEMAP" : "",
          B.iridescenceThicknessMap ? "#define USE_IRIDESCENCE_THICKNESSMAP" : "",
          B.specularMap ? "#define USE_SPECULARMAP" : "",
          B.specularColorMap ? "#define USE_SPECULAR_COLORMAP" : "",
          B.specularIntensityMap ? "#define USE_SPECULAR_INTENSITYMAP" : "",
          B.roughnessMap ? "#define USE_ROUGHNESSMAP" : "",
          B.metalnessMap ? "#define USE_METALNESSMAP" : "",
          B.alphaMap ? "#define USE_ALPHAMAP" : "",
          B.alphaTest ? "#define USE_ALPHATEST" : "",
          B.alphaHash ? "#define USE_ALPHAHASH" : "",
          B.sheen ? "#define USE_SHEEN" : "",
          B.sheenColorMap ? "#define USE_SHEEN_COLORMAP" : "",
          B.sheenRoughnessMap ? "#define USE_SHEEN_ROUGHNESSMAP" : "",
          B.transmission ? "#define USE_TRANSMISSION" : "",
          B.transmissionMap ? "#define USE_TRANSMISSIONMAP" : "",
          B.thicknessMap ? "#define USE_THICKNESSMAP" : "",
          B.vertexTangents && B.flatShading === !1 ? "#define USE_TANGENT" : "",
          B.vertexColors || B.instancingColor || B.batchingColor ? "#define USE_COLOR" : "",
          B.vertexAlphas ? "#define USE_COLOR_ALPHA" : "",
          B.vertexUv1s ? "#define USE_UV1" : "",
          B.vertexUv2s ? "#define USE_UV2" : "",
          B.vertexUv3s ? "#define USE_UV3" : "",
          B.pointsUvs ? "#define USE_POINTS_UV" : "",
          B.gradientMap ? "#define USE_GRADIENTMAP" : "",
          B.flatShading ? "#define FLAT_SHADED" : "",
          B.doubleSided ? "#define DOUBLE_SIDED" : "",
          B.flipSided ? "#define FLIP_SIDED" : "",
          B.shadowMapEnabled ? "#define USE_SHADOWMAP" : "",
          B.shadowMapEnabled ? "#define " + s : "",
          B.premultipliedAlpha ? "#define PREMULTIPLIED_ALPHA" : "",
          B.numLightProbes > 0 ? "#define USE_LIGHT_PROBES" : "",
          B.decodeVideoTexture ? "#define DECODE_VIDEO_TEXTURE" : "",
          B.decodeVideoTextureEmissive ? "#define DECODE_VIDEO_TEXTURE_EMISSIVE" : "",
          B.logarithmicDepthBuffer ? "#define USE_LOGARITHMIC_DEPTH_BUFFER" : "",
          B.reversedDepthBuffer ? "#define USE_REVERSED_DEPTH_BUFFER" : "",
          "uniform mat4 viewMatrix;",
          "uniform vec3 cameraPosition;",
          "uniform bool isOrthographic;",
          B.toneMapping !== Sg ? "#define TONE_MAPPING" : "",
          B.toneMapping !== Sg ? bA.tonemapping_pars_fragment : "",
          B.toneMapping !== Sg ? xk("toneMapping", B.toneMapping) : "",
          B.dithering ? "#define DITHERING" : "",
          B.opaque ? "#define OPAQUE" : "",
          bA.colorspace_pars_fragment,
          Zk("linearToOutputTexel", B.outputColorSpace),
          uk(),
          B.useDepthPacking ? "#define DEPTH_PACKING " + B.depthPacking : "",
          `
`,
        ].filter(CE).join(`
`))),
      (I = OD(I)),
      (I = rG(I, B)),
      (I = nG(I, B)),
      (w = OD(w)),
      (w = rG(w, B)),
      (w = nG(w, B)),
      (I = FG(I)),
      (w = FG(w)),
      B.isRawShaderMaterial !== !0 &&
        ((J = `#version 300 es
`),
        (t =
          [k, "#define attribute in", "#define varying out", "#define texture2D texture"].join(`
`) +
          `
` +
          t),
        (P =
          [
            "#define varying in",
            B.glslVersion === bD ? "" : "layout(location = 0) out highp vec4 pc_fragColor;",
            B.glslVersion === bD ? "" : "#define gl_FragColor pc_fragColor",
            "#define gl_FragDepthEXT gl_FragDepth",
            "#define texture2D texture",
            "#define textureCube texture",
            "#define texture2DProj textureProj",
            "#define texture2DLodEXT textureLod",
            "#define texture2DProjLodEXT textureProjLod",
            "#define textureCubeLodEXT textureLod",
            "#define texture2DGradEXT textureGrad",
            "#define texture2DProjGradEXT textureProjGrad",
            "#define textureCubeGradEXT textureGrad",
          ].join(`
`) +
          `
` +
          P)));
    let o = J + t + I,
      e = J + P + w,
      a = SG(C, C.VERTEX_SHADER, o),
      L = SG(C, C.FRAGMENT_SHADER, e);
    function f(x) {
      if (Q.debug.checkShaderErrors) {
        let T = C.getProgramInfoLog(h) || "",
          q = C.getShaderInfoLog(a) || "",
          u = C.getShaderInfoLog(L) || "",
          O = T.trim(),
          d = q.trim(),
          gA = u.trim(),
          V = !0,
          GA = !0;
        if (C.getProgramParameter(h, C.LINK_STATUS) === !1)
          if (((V = !1), typeof Q.debug.onShaderError == "function")) Q.debug.onShaderError(C, h, a, L);
          else {
            let JA = vG(C, a, "vertex"),
              YA = vG(C, L, "fragment");
            console.error(
              "THREE.WebGLProgram: Shader Error " +
                C.getError() +
                " - VALIDATE_STATUS " +
                C.getProgramParameter(h, C.VALIDATE_STATUS) +
                `

Material Name: ` +
                x.name +
                `
Material Type: ` +
                x.type +
                `

Program Info Log: ` +
                O +
                `
` +
                JA +
                `
` +
                YA,
            );
          }
        else O !== "" ? console.warn("THREE.WebGLProgram: Program Info Log:", O) : (d !== "" && gA !== "") || (GA = !1);
        GA &&
          (x.diagnostics = {
            runnable: V,
            programLog: O,
            vertexShader: { log: d, prefix: t },
            fragmentShader: { log: gA, prefix: P },
          });
      }
      (C.deleteShader(a),
        C.deleteShader(L),
        (m = new QQ(C, h)),
        (b = (function (T, q) {
          let u = {},
            O = T.getProgramParameter(q, T.ACTIVE_ATTRIBUTES);
          for (let d = 0; d < O; d++) {
            let gA = T.getActiveAttrib(q, d),
              V = gA.name,
              GA = 1;
            (gA.type === T.FLOAT_MAT2 && (GA = 2),
              gA.type === T.FLOAT_MAT3 && (GA = 3),
              gA.type === T.FLOAT_MAT4 && (GA = 4),
              (u[V] = { type: gA.type, location: T.getAttribLocation(q, V), locationSize: GA }));
          }
          return u;
        })(C, h)));
    }
    let m, b;
    (C.attachShader(h, a),
      C.attachShader(h, L),
      B.index0AttributeName !== void 0
        ? C.bindAttribLocation(h, 0, B.index0AttributeName)
        : B.morphTargets === !0 && C.bindAttribLocation(h, 0, "position"),
      C.linkProgram(h),
      (this.getUniforms = function () {
        return (m === void 0 && f(this), m);
      }),
      (this.getAttributes = function () {
        return (b === void 0 && f(this), b);
      }));
    let Z = B.rendererExtensionParallelShaderCompile === !1;
    return (
      (this.isReady = function () {
        return (Z === !1 && (Z = C.getProgramParameter(h, 37297)), Z);
      }),
      (this.destroy = function () {
        (g.releaseStatesOfProgram(this), C.deleteProgram(h), (this.program = void 0));
      }),
      (this.type = B.shaderType),
      (this.name = B.shaderName),
      (this.id = Nk++),
      (this.cacheKey = A),
      (this.usedTimes = 1),
      (this.program = h),
      (this.vertexShader = a),
      (this.fragmentShader = L),
      this
    );
  }
  var qk = 0,
    VD = class {
      constructor() {
        ((this.shaderCache = new Map()), (this.materialCache = new Map()));
      }
      update(A) {
        let B = A.vertexShader,
          g = A.fragmentShader,
          C = this._getShaderStage(B),
          E = this._getShaderStage(g),
          I = this._getShaderCacheForMaterial(A);
        return (I.has(C) === !1 && (I.add(C), C.usedTimes++), I.has(E) === !1 && (I.add(E), E.usedTimes++), this);
      }
      remove(A) {
        let B = this.materialCache.get(A);
        for (let g of B) (g.usedTimes--, g.usedTimes === 0 && this.shaderCache.delete(g.code));
        return (this.materialCache.delete(A), this);
      }
      getVertexShaderID(A) {
        return this._getShaderStage(A.vertexShader).id;
      }
      getFragmentShaderID(A) {
        return this._getShaderStage(A.fragmentShader).id;
      }
      dispose() {
        (this.shaderCache.clear(), this.materialCache.clear());
      }
      _getShaderCacheForMaterial(A) {
        let B = this.materialCache,
          g = B.get(A);
        return (g === void 0 && ((g = new Set()), B.set(A, g)), g);
      }
      _getShaderStage(A) {
        let B = this.shaderCache,
          g = B.get(A);
        return (g === void 0 && ((g = new qD(A)), B.set(A, g)), g);
      }
    },
    qD = class {
      constructor(A) {
        ((this.id = qk++), (this.code = A), (this.usedTimes = 0));
      }
    };
  function dk(Q, A, B, g, C, E, I) {
    let w = new aQ(),
      s = new VD(),
      D = new Set(),
      M = [],
      G = C.logarithmicDepthBuffer,
      Y = C.vertexTextures,
      k = C.precision,
      i = {
        MeshDepthMaterial: "depth",
        MeshDistanceMaterial: "distanceRGBA",
        MeshNormalMaterial: "normal",
        MeshBasicMaterial: "basic",
        MeshLambertMaterial: "lambert",
        MeshPhongMaterial: "phong",
        MeshToonMaterial: "toon",
        MeshStandardMaterial: "physical",
        MeshPhysicalMaterial: "physical",
        MeshMatcapMaterial: "matcap",
        LineBasicMaterial: "basic",
        LineDashedMaterial: "dashed",
        PointsMaterial: "points",
        ShadowMaterial: "shadow",
        SpriteMaterial: "sprite",
      };
    function h(t) {
      return (D.add(t), t === 0 ? "uv" : `uv${t}`);
    }
    return {
      getParameters: function (t, P, J, o, e) {
        let a = o.fog,
          L = e.geometry,
          f = t.isMeshStandardMaterial ? o.environment : null,
          m = (t.isMeshStandardMaterial ? B : A).get(t.envMap || f),
          b = m && m.mapping === _Q ? m.image.height : null,
          Z = i[t.type];
        t.precision !== null &&
          ((k = C.getMaxPrecision(t.precision)),
          k !== t.precision &&
            console.warn("THREE.WebGLProgram.getParameters:", t.precision, "not supported, using", k, "instead."));
        let x = L.morphAttributes.position || L.morphAttributes.normal || L.morphAttributes.color,
          T = x !== void 0 ? x.length : 0,
          q,
          u,
          O,
          d,
          gA = 0;
        if (
          (L.morphAttributes.position !== void 0 && (gA = 1),
          L.morphAttributes.normal !== void 0 && (gA = 2),
          L.morphAttributes.color !== void 0 && (gA = 3),
          Z)
        ) {
          let iB = wg[Z];
          ((q = iB.vertexShader), (u = iB.fragmentShader));
        } else
          ((q = t.vertexShader),
            (u = t.fragmentShader),
            s.update(t),
            (O = s.getVertexShaderID(t)),
            (d = s.getFragmentShaderID(t)));
        let V = Q.getRenderTarget(),
          GA = Q.state.buffers.depth.getReversed(),
          JA = e.isInstancedMesh === !0,
          YA = e.isBatchedMesh === !0,
          SA = !!t.map,
          _ = !!t.matcap,
          EA = !!m,
          QA = !!t.aoMap,
          vA = !!t.lightMap,
          fA = !!t.bumpMap,
          r = !!t.normalMap,
          v = !!t.displacementMap,
          y = !!t.emissiveMap,
          U = !!t.metalnessMap,
          S = !!t.roughnessMap,
          F = t.anisotropy > 0,
          l = t.clearcoat > 0,
          R = t.dispersion > 0,
          p = t.iridescence > 0,
          K = t.sheen > 0,
          N = t.transmission > 0,
          AA = F && !!t.anisotropyMap,
          DA = l && !!t.clearcoatMap,
          BA = l && !!t.clearcoatNormalMap,
          kA = l && !!t.clearcoatRoughnessMap,
          hA = p && !!t.iridescenceMap,
          eA = p && !!t.iridescenceThicknessMap,
          yA = K && !!t.sheenColorMap,
          zA = K && !!t.sheenRoughnessMap,
          HA = !!t.specularMap,
          sA = !!t.specularColorMap,
          rA = !!t.specularIntensityMap,
          mA = N && !!t.transmissionMap,
          tB = N && !!t.thicknessMap,
          PA = !!t.gradientMap,
          pA = !!t.alphaMap,
          KA = t.alphaTest > 0,
          xB = !!t.alphaHash,
          Dg = !!t.extensions,
          j = Sg;
        t.toneMapped && ((V !== null && V.isXRRenderTarget !== !0) || (j = Q.toneMapping));
        let GB = {
          shaderID: Z,
          shaderType: t.type,
          shaderName: t.name,
          vertexShader: q,
          fragmentShader: u,
          defines: t.defines,
          customVertexShaderID: O,
          customFragmentShaderID: d,
          isRawShaderMaterial: t.isRawShaderMaterial === !0,
          glslVersion: t.glslVersion,
          precision: k,
          batching: YA,
          batchingColor: YA && e._colorsTexture !== null,
          instancing: JA,
          instancingColor: JA && e.instanceColor !== null,
          instancingMorph: JA && e.morphTexture !== null,
          supportsVertexTextures: Y,
          outputColorSpace: V === null ? Q.outputColorSpace : V.isXRRenderTarget === !0 ? V.texture.colorSpace : Hg,
          alphaToCoverage: !!t.alphaToCoverage,
          map: SA,
          matcap: _,
          envMap: EA,
          envMapMode: EA && m.mapping,
          envMapCubeUVHeight: b,
          aoMap: QA,
          lightMap: vA,
          bumpMap: fA,
          normalMap: r,
          displacementMap: Y && v,
          emissiveMap: y,
          normalMapObjectSpace: r && t.normalMapType === pM,
          normalMapTangentSpace: r && t.normalMapType === HM,
          metalnessMap: U,
          roughnessMap: S,
          anisotropy: F,
          anisotropyMap: AA,
          clearcoat: l,
          clearcoatMap: DA,
          clearcoatNormalMap: BA,
          clearcoatRoughnessMap: kA,
          dispersion: R,
          iridescence: p,
          iridescenceMap: hA,
          iridescenceThicknessMap: eA,
          sheen: K,
          sheenColorMap: yA,
          sheenRoughnessMap: zA,
          specularMap: HA,
          specularColorMap: sA,
          specularIntensityMap: rA,
          transmission: N,
          transmissionMap: mA,
          thicknessMap: tB,
          gradientMap: PA,
          opaque: t.transparent === !1 && t.blending === dQ && t.alphaToCoverage === !1,
          alphaMap: pA,
          alphaTest: KA,
          alphaHash: xB,
          combine: t.combine,
          mapUv: SA && h(t.map.channel),
          aoMapUv: QA && h(t.aoMap.channel),
          lightMapUv: vA && h(t.lightMap.channel),
          bumpMapUv: fA && h(t.bumpMap.channel),
          normalMapUv: r && h(t.normalMap.channel),
          displacementMapUv: v && h(t.displacementMap.channel),
          emissiveMapUv: y && h(t.emissiveMap.channel),
          metalnessMapUv: U && h(t.metalnessMap.channel),
          roughnessMapUv: S && h(t.roughnessMap.channel),
          anisotropyMapUv: AA && h(t.anisotropyMap.channel),
          clearcoatMapUv: DA && h(t.clearcoatMap.channel),
          clearcoatNormalMapUv: BA && h(t.clearcoatNormalMap.channel),
          clearcoatRoughnessMapUv: kA && h(t.clearcoatRoughnessMap.channel),
          iridescenceMapUv: hA && h(t.iridescenceMap.channel),
          iridescenceThicknessMapUv: eA && h(t.iridescenceThicknessMap.channel),
          sheenColorMapUv: yA && h(t.sheenColorMap.channel),
          sheenRoughnessMapUv: zA && h(t.sheenRoughnessMap.channel),
          specularMapUv: HA && h(t.specularMap.channel),
          specularColorMapUv: sA && h(t.specularColorMap.channel),
          specularIntensityMapUv: rA && h(t.specularIntensityMap.channel),
          transmissionMapUv: mA && h(t.transmissionMap.channel),
          thicknessMapUv: tB && h(t.thicknessMap.channel),
          alphaMapUv: pA && h(t.alphaMap.channel),
          vertexTangents: !!L.attributes.tangent && (r || F),
          vertexColors: t.vertexColors,
          vertexAlphas: t.vertexColors === !0 && !!L.attributes.color && L.attributes.color.itemSize === 4,
          pointsUvs: e.isPoints === !0 && !!L.attributes.uv && (SA || pA),
          fog: !!a,
          useFog: t.fog === !0,
          fogExp2: !!a && a.isFogExp2,
          flatShading: t.flatShading === !0 && t.wireframe === !1,
          sizeAttenuation: t.sizeAttenuation === !0,
          logarithmicDepthBuffer: G,
          reversedDepthBuffer: GA,
          skinning: e.isSkinnedMesh === !0,
          morphTargets: L.morphAttributes.position !== void 0,
          morphNormals: L.morphAttributes.normal !== void 0,
          morphColors: L.morphAttributes.color !== void 0,
          morphTargetsCount: T,
          morphTextureStride: gA,
          numDirLights: P.directional.length,
          numPointLights: P.point.length,
          numSpotLights: P.spot.length,
          numSpotLightMaps: P.spotLightMap.length,
          numRectAreaLights: P.rectArea.length,
          numHemiLights: P.hemi.length,
          numDirLightShadows: P.directionalShadowMap.length,
          numPointLightShadows: P.pointShadowMap.length,
          numSpotLightShadows: P.spotShadowMap.length,
          numSpotLightShadowsWithMaps: P.numSpotLightShadowsWithMaps,
          numLightProbes: P.numLightProbes,
          numClippingPlanes: I.numPlanes,
          numClipIntersection: I.numIntersection,
          dithering: t.dithering,
          shadowMapEnabled: Q.shadowMap.enabled && J.length > 0,
          shadowMapType: Q.shadowMap.type,
          toneMapping: j,
          decodeVideoTexture: SA && t.map.isVideoTexture === !0 && uA.getTransfer(t.map.colorSpace) === OA,
          decodeVideoTextureEmissive:
            y && t.emissiveMap.isVideoTexture === !0 && uA.getTransfer(t.emissiveMap.colorSpace) === OA,
          premultipliedAlpha: t.premultipliedAlpha,
          doubleSided: t.side === Ig,
          flipSided: t.side === oB,
          useDepthPacking: t.depthPacking >= 0,
          depthPacking: t.depthPacking || 0,
          index0AttributeName: t.index0AttributeName,
          extensionClipCullDistance: Dg && t.extensions.clipCullDistance === !0 && g.has("WEBGL_clip_cull_distance"),
          extensionMultiDraw: ((Dg && t.extensions.multiDraw === !0) || YA) && g.has("WEBGL_multi_draw"),
          rendererExtensionParallelShaderCompile: g.has("KHR_parallel_shader_compile"),
          customProgramCacheKey: t.customProgramCacheKey(),
        };
        return ((GB.vertexUv1s = D.has(1)), (GB.vertexUv2s = D.has(2)), (GB.vertexUv3s = D.has(3)), D.clear(), GB);
      },
      getProgramCacheKey: function (t) {
        let P = [];
        if (
          (t.shaderID ? P.push(t.shaderID) : (P.push(t.customVertexShaderID), P.push(t.customFragmentShaderID)),
          t.defines !== void 0)
        )
          for (let J in t.defines) (P.push(J), P.push(t.defines[J]));
        return (
          t.isRawShaderMaterial === !1 &&
            ((function (J, o) {
              (J.push(o.precision),
                J.push(o.outputColorSpace),
                J.push(o.envMapMode),
                J.push(o.envMapCubeUVHeight),
                J.push(o.mapUv),
                J.push(o.alphaMapUv),
                J.push(o.lightMapUv),
                J.push(o.aoMapUv),
                J.push(o.bumpMapUv),
                J.push(o.normalMapUv),
                J.push(o.displacementMapUv),
                J.push(o.emissiveMapUv),
                J.push(o.metalnessMapUv),
                J.push(o.roughnessMapUv),
                J.push(o.anisotropyMapUv),
                J.push(o.clearcoatMapUv),
                J.push(o.clearcoatNormalMapUv),
                J.push(o.clearcoatRoughnessMapUv),
                J.push(o.iridescenceMapUv),
                J.push(o.iridescenceThicknessMapUv),
                J.push(o.sheenColorMapUv),
                J.push(o.sheenRoughnessMapUv),
                J.push(o.specularMapUv),
                J.push(o.specularColorMapUv),
                J.push(o.specularIntensityMapUv),
                J.push(o.transmissionMapUv),
                J.push(o.thicknessMapUv),
                J.push(o.combine),
                J.push(o.fogExp2),
                J.push(o.sizeAttenuation),
                J.push(o.morphTargetsCount),
                J.push(o.morphAttributeCount),
                J.push(o.numDirLights),
                J.push(o.numPointLights),
                J.push(o.numSpotLights),
                J.push(o.numSpotLightMaps),
                J.push(o.numHemiLights),
                J.push(o.numRectAreaLights),
                J.push(o.numDirLightShadows),
                J.push(o.numPointLightShadows),
                J.push(o.numSpotLightShadows),
                J.push(o.numSpotLightShadowsWithMaps),
                J.push(o.numLightProbes),
                J.push(o.shadowMapType),
                J.push(o.toneMapping),
                J.push(o.numClippingPlanes),
                J.push(o.numClipIntersection),
                J.push(o.depthPacking));
            })(P, t),
            (function (J, o) {
              (w.disableAll(),
                o.supportsVertexTextures && w.enable(0),
                o.instancing && w.enable(1),
                o.instancingColor && w.enable(2),
                o.instancingMorph && w.enable(3),
                o.matcap && w.enable(4),
                o.envMap && w.enable(5),
                o.normalMapObjectSpace && w.enable(6),
                o.normalMapTangentSpace && w.enable(7),
                o.clearcoat && w.enable(8),
                o.iridescence && w.enable(9),
                o.alphaTest && w.enable(10),
                o.vertexColors && w.enable(11),
                o.vertexAlphas && w.enable(12),
                o.vertexUv1s && w.enable(13),
                o.vertexUv2s && w.enable(14),
                o.vertexUv3s && w.enable(15),
                o.vertexTangents && w.enable(16),
                o.anisotropy && w.enable(17),
                o.alphaHash && w.enable(18),
                o.batching && w.enable(19),
                o.dispersion && w.enable(20),
                o.batchingColor && w.enable(21),
                o.gradientMap && w.enable(22),
                J.push(w.mask),
                w.disableAll(),
                o.fog && w.enable(0),
                o.useFog && w.enable(1),
                o.flatShading && w.enable(2),
                o.logarithmicDepthBuffer && w.enable(3),
                o.reversedDepthBuffer && w.enable(4),
                o.skinning && w.enable(5),
                o.morphTargets && w.enable(6),
                o.morphNormals && w.enable(7),
                o.morphColors && w.enable(8),
                o.premultipliedAlpha && w.enable(9),
                o.shadowMapEnabled && w.enable(10),
                o.doubleSided && w.enable(11),
                o.flipSided && w.enable(12),
                o.useDepthPacking && w.enable(13),
                o.dithering && w.enable(14),
                o.transmission && w.enable(15),
                o.sheen && w.enable(16),
                o.opaque && w.enable(17),
                o.pointsUvs && w.enable(18),
                o.decodeVideoTexture && w.enable(19),
                o.decodeVideoTextureEmissive && w.enable(20),
                o.alphaToCoverage && w.enable(21),
                J.push(w.mask));
            })(P, t),
            P.push(Q.outputColorSpace)),
          P.push(t.customProgramCacheKey),
          P.join()
        );
      },
      getUniforms: function (t) {
        let P = i[t.type],
          J;
        if (P) {
          let o = wg[P];
          J = gG.clone(o.uniforms);
        } else J = t.uniforms;
        return J;
      },
      acquireProgram: function (t, P) {
        let J;
        for (let o = 0, e = M.length; o < e; o++) {
          let a = M[o];
          if (a.cacheKey === P) {
            ((J = a), ++J.usedTimes);
            break;
          }
        }
        return (J === void 0 && ((J = new Vk(Q, P, t, E)), M.push(J)), J);
      },
      releaseProgram: function (t) {
        if (--t.usedTimes === 0) {
          let P = M.indexOf(t);
          ((M[P] = M[M.length - 1]), M.pop(), t.destroy());
        }
      },
      releaseShaderCache: function (t) {
        s.remove(t);
      },
      programs: M,
      dispose: function () {
        s.dispose();
      },
    };
  }
  function Xk() {
    let Q = new WeakMap();
    return {
      has: function (A) {
        return Q.has(A);
      },
      get: function (A) {
        let B = Q.get(A);
        return (B === void 0 && ((B = {}), Q.set(A, B)), B);
      },
      remove: function (A) {
        Q.delete(A);
      },
      update: function (A, B, g) {
        Q.get(A)[B] = g;
      },
      dispose: function () {
        Q = new WeakMap();
      },
    };
  }
  function _k(Q, A) {
    return Q.groupOrder !== A.groupOrder
      ? Q.groupOrder - A.groupOrder
      : Q.renderOrder !== A.renderOrder
        ? Q.renderOrder - A.renderOrder
        : Q.material.id !== A.material.id
          ? Q.material.id - A.material.id
          : Q.z !== A.z
            ? Q.z - A.z
            : Q.id - A.id;
  }
  function cG(Q, A) {
    return Q.groupOrder !== A.groupOrder
      ? Q.groupOrder - A.groupOrder
      : Q.renderOrder !== A.renderOrder
        ? Q.renderOrder - A.renderOrder
        : Q.z !== A.z
          ? A.z - Q.z
          : Q.id - A.id;
  }
  function LG() {
    let Q = [],
      A = 0,
      B = [],
      g = [],
      C = [];
    function E(I, w, s, D, M, G) {
      let Y = Q[A];
      return (
        Y === void 0
          ? ((Y = {
              id: I.id,
              object: I,
              geometry: w,
              material: s,
              groupOrder: D,
              renderOrder: I.renderOrder,
              z: M,
              group: G,
            }),
            (Q[A] = Y))
          : ((Y.id = I.id),
            (Y.object = I),
            (Y.geometry = w),
            (Y.material = s),
            (Y.groupOrder = D),
            (Y.renderOrder = I.renderOrder),
            (Y.z = M),
            (Y.group = G)),
        A++,
        Y
      );
    }
    return {
      opaque: B,
      transmissive: g,
      transparent: C,
      init: function () {
        ((A = 0), (B.length = 0), (g.length = 0), (C.length = 0));
      },
      push: function (I, w, s, D, M, G) {
        let Y = E(I, w, s, D, M, G);
        s.transmission > 0 ? g.push(Y) : s.transparent === !0 ? C.push(Y) : B.push(Y);
      },
      unshift: function (I, w, s, D, M, G) {
        let Y = E(I, w, s, D, M, G);
        s.transmission > 0 ? g.unshift(Y) : s.transparent === !0 ? C.unshift(Y) : B.unshift(Y);
      },
      finish: function () {
        for (let I = A, w = Q.length; I < w; I++) {
          let s = Q[I];
          if (s.id === null) break;
          ((s.id = null), (s.object = null), (s.geometry = null), (s.material = null), (s.group = null));
        }
      },
      sort: function (I, w) {
        (B.length > 1 && B.sort(I || _k), g.length > 1 && g.sort(w || cG), C.length > 1 && C.sort(w || cG));
      },
    };
  }
  function $k() {
    let Q = new WeakMap();
    return {
      get: function (A, B) {
        let g = Q.get(A),
          C;
        return (
          g === void 0 ? ((C = new LG()), Q.set(A, [C])) : B >= g.length ? ((C = new LG()), g.push(C)) : (C = g[B]),
          C
        );
      },
      dispose: function () {
        Q = new WeakMap();
      },
    };
  }
  function At() {
    let Q = {};
    return {
      get: function (A) {
        if (Q[A.id] !== void 0) return Q[A.id];
        let B;
        switch (A.type) {
          case "DirectionalLight":
            B = { direction: new c(), color: new xA() };
            break;
          case "SpotLight":
            B = {
              position: new c(),
              direction: new c(),
              color: new xA(),
              distance: 0,
              coneCos: 0,
              penumbraCos: 0,
              decay: 0,
            };
            break;
          case "PointLight":
            B = { position: new c(), color: new xA(), distance: 0, decay: 0 };
            break;
          case "HemisphereLight":
            B = { direction: new c(), skyColor: new xA(), groundColor: new xA() };
            break;
          case "RectAreaLight":
            B = { color: new xA(), position: new c(), halfWidth: new c(), halfHeight: new c() };
        }
        return ((Q[A.id] = B), B);
      },
    };
  }
  var Bt = 0;
  function gt(Q, A) {
    return (A.castShadow ? 2 : 0) - (Q.castShadow ? 2 : 0) + (A.map ? 1 : 0) - (Q.map ? 1 : 0);
  }
  function Ct(Q) {
    let A = new At(),
      B = (function () {
        let w = {};
        return {
          get: function (s) {
            if (w[s.id] !== void 0) return w[s.id];
            let D;
            switch (s.type) {
              case "DirectionalLight":
              case "SpotLight":
                D = {
                  shadowIntensity: 1,
                  shadowBias: 0,
                  shadowNormalBias: 0,
                  shadowRadius: 1,
                  shadowMapSize: new CA(),
                };
                break;
              case "PointLight":
                D = {
                  shadowIntensity: 1,
                  shadowBias: 0,
                  shadowNormalBias: 0,
                  shadowRadius: 1,
                  shadowMapSize: new CA(),
                  shadowCameraNear: 1,
                  shadowCameraFar: 1e3,
                };
            }
            return ((w[s.id] = D), D);
          },
        };
      })(),
      g = {
        version: 0,
        hash: {
          directionalLength: -1,
          pointLength: -1,
          spotLength: -1,
          rectAreaLength: -1,
          hemiLength: -1,
          numDirectionalShadows: -1,
          numPointShadows: -1,
          numSpotShadows: -1,
          numSpotMaps: -1,
          numLightProbes: -1,
        },
        ambient: [0, 0, 0],
        probe: [],
        directional: [],
        directionalShadow: [],
        directionalShadowMap: [],
        directionalShadowMatrix: [],
        spot: [],
        spotLightMap: [],
        spotShadow: [],
        spotShadowMap: [],
        spotLightMatrix: [],
        rectArea: [],
        rectAreaLTC1: null,
        rectAreaLTC2: null,
        point: [],
        pointShadow: [],
        pointShadowMap: [],
        pointShadowMatrix: [],
        hemi: [],
        numSpotLightShadowsWithMaps: 0,
        numLightProbes: 0,
      };
    for (let w = 0; w < 9; w++) g.probe.push(new c());
    let C = new c(),
      E = new nA(),
      I = new nA();
    return {
      setup: function (w) {
        let s = 0,
          D = 0,
          M = 0;
        for (let f = 0; f < 9; f++) g.probe[f].set(0, 0, 0);
        let G = 0,
          Y = 0,
          k = 0,
          i = 0,
          h = 0,
          t = 0,
          P = 0,
          J = 0,
          o = 0,
          e = 0,
          a = 0;
        w.sort(gt);
        for (let f = 0, m = w.length; f < m; f++) {
          let b = w[f],
            Z = b.color,
            x = b.intensity,
            T = b.distance,
            q = b.shadow && b.shadow.map ? b.shadow.map.texture : null;
          if (b.isAmbientLight) ((s += Z.r * x), (D += Z.g * x), (M += Z.b * x));
          else if (b.isLightProbe) {
            for (let u = 0; u < 9; u++) g.probe[u].addScaledVector(b.sh.coefficients[u], x);
            a++;
          } else if (b.isDirectionalLight) {
            let u = A.get(b);
            if ((u.color.copy(b.color).multiplyScalar(b.intensity), b.castShadow)) {
              let O = b.shadow,
                d = B.get(b);
              ((d.shadowIntensity = O.intensity),
                (d.shadowBias = O.bias),
                (d.shadowNormalBias = O.normalBias),
                (d.shadowRadius = O.radius),
                (d.shadowMapSize = O.mapSize),
                (g.directionalShadow[G] = d),
                (g.directionalShadowMap[G] = q),
                (g.directionalShadowMatrix[G] = b.shadow.matrix),
                t++);
            }
            ((g.directional[G] = u), G++);
          } else if (b.isSpotLight) {
            let u = A.get(b);
            (u.position.setFromMatrixPosition(b.matrixWorld),
              u.color.copy(Z).multiplyScalar(x),
              (u.distance = T),
              (u.coneCos = Math.cos(b.angle)),
              (u.penumbraCos = Math.cos(b.angle * (1 - b.penumbra))),
              (u.decay = b.decay),
              (g.spot[k] = u));
            let O = b.shadow;
            if (
              (b.map && ((g.spotLightMap[o] = b.map), o++, O.updateMatrices(b), b.castShadow && e++),
              (g.spotLightMatrix[k] = O.matrix),
              b.castShadow)
            ) {
              let d = B.get(b);
              ((d.shadowIntensity = O.intensity),
                (d.shadowBias = O.bias),
                (d.shadowNormalBias = O.normalBias),
                (d.shadowRadius = O.radius),
                (d.shadowMapSize = O.mapSize),
                (g.spotShadow[k] = d),
                (g.spotShadowMap[k] = q),
                J++);
            }
            k++;
          } else if (b.isRectAreaLight) {
            let u = A.get(b);
            (u.color.copy(Z).multiplyScalar(x),
              u.halfWidth.set(0.5 * b.width, 0, 0),
              u.halfHeight.set(0, 0.5 * b.height, 0),
              (g.rectArea[i] = u),
              i++);
          } else if (b.isPointLight) {
            let u = A.get(b);
            if (
              (u.color.copy(b.color).multiplyScalar(b.intensity),
              (u.distance = b.distance),
              (u.decay = b.decay),
              b.castShadow)
            ) {
              let O = b.shadow,
                d = B.get(b);
              ((d.shadowIntensity = O.intensity),
                (d.shadowBias = O.bias),
                (d.shadowNormalBias = O.normalBias),
                (d.shadowRadius = O.radius),
                (d.shadowMapSize = O.mapSize),
                (d.shadowCameraNear = O.camera.near),
                (d.shadowCameraFar = O.camera.far),
                (g.pointShadow[Y] = d),
                (g.pointShadowMap[Y] = q),
                (g.pointShadowMatrix[Y] = b.shadow.matrix),
                P++);
            }
            ((g.point[Y] = u), Y++);
          } else if (b.isHemisphereLight) {
            let u = A.get(b);
            (u.skyColor.copy(b.color).multiplyScalar(x),
              u.groundColor.copy(b.groundColor).multiplyScalar(x),
              (g.hemi[h] = u),
              h++);
          }
        }
        (i > 0 &&
          (Q.has("OES_texture_float_linear") === !0
            ? ((g.rectAreaLTC1 = wA.LTC_FLOAT_1), (g.rectAreaLTC2 = wA.LTC_FLOAT_2))
            : ((g.rectAreaLTC1 = wA.LTC_HALF_1), (g.rectAreaLTC2 = wA.LTC_HALF_2))),
          (g.ambient[0] = s),
          (g.ambient[1] = D),
          (g.ambient[2] = M));
        let L = g.hash;
        (L.directionalLength === G &&
          L.pointLength === Y &&
          L.spotLength === k &&
          L.rectAreaLength === i &&
          L.hemiLength === h &&
          L.numDirectionalShadows === t &&
          L.numPointShadows === P &&
          L.numSpotShadows === J &&
          L.numSpotMaps === o &&
          L.numLightProbes === a) ||
          ((g.directional.length = G),
          (g.spot.length = k),
          (g.rectArea.length = i),
          (g.point.length = Y),
          (g.hemi.length = h),
          (g.directionalShadow.length = t),
          (g.directionalShadowMap.length = t),
          (g.pointShadow.length = P),
          (g.pointShadowMap.length = P),
          (g.spotShadow.length = J),
          (g.spotShadowMap.length = J),
          (g.directionalShadowMatrix.length = t),
          (g.pointShadowMatrix.length = P),
          (g.spotLightMatrix.length = J + o - e),
          (g.spotLightMap.length = o),
          (g.numSpotLightShadowsWithMaps = e),
          (g.numLightProbes = a),
          (L.directionalLength = G),
          (L.pointLength = Y),
          (L.spotLength = k),
          (L.rectAreaLength = i),
          (L.hemiLength = h),
          (L.numDirectionalShadows = t),
          (L.numPointShadows = P),
          (L.numSpotShadows = J),
          (L.numSpotMaps = o),
          (L.numLightProbes = a),
          (g.version = Bt++));
      },
      setupView: function (w, s) {
        let D = 0,
          M = 0,
          G = 0,
          Y = 0,
          k = 0,
          i = s.matrixWorldInverse;
        for (let h = 0, t = w.length; h < t; h++) {
          let P = w[h];
          if (P.isDirectionalLight) {
            let J = g.directional[D];
            (J.direction.setFromMatrixPosition(P.matrixWorld),
              C.setFromMatrixPosition(P.target.matrixWorld),
              J.direction.sub(C),
              J.direction.transformDirection(i),
              D++);
          } else if (P.isSpotLight) {
            let J = g.spot[G];
            (J.position.setFromMatrixPosition(P.matrixWorld),
              J.position.applyMatrix4(i),
              J.direction.setFromMatrixPosition(P.matrixWorld),
              C.setFromMatrixPosition(P.target.matrixWorld),
              J.direction.sub(C),
              J.direction.transformDirection(i),
              G++);
          } else if (P.isRectAreaLight) {
            let J = g.rectArea[Y];
            (J.position.setFromMatrixPosition(P.matrixWorld),
              J.position.applyMatrix4(i),
              I.identity(),
              E.copy(P.matrixWorld),
              E.premultiply(i),
              I.extractRotation(E),
              J.halfWidth.set(0.5 * P.width, 0, 0),
              J.halfHeight.set(0, 0.5 * P.height, 0),
              J.halfWidth.applyMatrix4(I),
              J.halfHeight.applyMatrix4(I),
              Y++);
          } else if (P.isPointLight) {
            let J = g.point[M];
            (J.position.setFromMatrixPosition(P.matrixWorld), J.position.applyMatrix4(i), M++);
          } else if (P.isHemisphereLight) {
            let J = g.hemi[k];
            (J.direction.setFromMatrixPosition(P.matrixWorld), J.direction.transformDirection(i), k++);
          }
        }
      },
      state: g,
    };
  }
  function RG(Q) {
    let A = new Ct(Q),
      B = [],
      g = [],
      C = { lightsArray: B, shadowsArray: g, camera: null, lights: A, transmissionRenderTarget: {} };
    return {
      init: function (E) {
        ((C.camera = E), (B.length = 0), (g.length = 0));
      },
      state: C,
      setupLights: function () {
        A.setup(B);
      },
      setupLightsView: function (E) {
        A.setupView(B, E);
      },
      pushLight: function (E) {
        B.push(E);
      },
      pushShadow: function (E) {
        g.push(E);
      },
    };
  }
  function Qt(Q) {
    let A = new WeakMap();
    return {
      get: function (B, g = 0) {
        let C = A.get(B),
          E;
        return (
          C === void 0 ? ((E = new RG(Q)), A.set(B, [E])) : g >= C.length ? ((E = new RG(Q)), C.push(E)) : (E = C[g]),
          E
        );
      },
      dispose: function () {
        A = new WeakMap();
      },
    };
  }
  function Et(Q, A, B) {
    let g = new qg(),
      C = new CA(),
      E = new CA(),
      I = new VA(),
      w = new sI({ depthPacking: zM }),
      s = new MI(),
      D = {},
      M = B.maxTextureSize,
      G = { [XC]: oB, [oB]: XC, [Ig]: Ig },
      Y = new JB({
        defines: { VSM_SAMPLES: 8 },
        uniforms: { shadow_pass: { value: null }, resolution: { value: new CA() }, radius: { value: 4 } },
        vertexShader: `void main() {
	gl_Position = vec4( position, 1.0 );
}`,
        fragmentShader: `uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`,
      }),
      k = Y.clone();
    k.defines.HORIZONTAL_PASS = 1;
    let i = new qA();
    i.setAttribute("position", new wB(new Float32Array([-1, -1, 0.5, 3, -1, 0.5, -1, 3, 0.5]), 3));
    let h = new DB(i, Y),
      t = this;
    ((this.enabled = !1), (this.autoUpdate = !0), (this.needsUpdate = !1), (this.type = pw));
    let P = this.type;
    function J(L, f) {
      let m = A.update(h);
      (Y.defines.VSM_SAMPLES !== L.blurSamples &&
        ((Y.defines.VSM_SAMPLES = L.blurSamples),
        (k.defines.VSM_SAMPLES = L.blurSamples),
        (Y.needsUpdate = !0),
        (k.needsUpdate = !0)),
        L.mapPass === null && (L.mapPass = new Cg(C.x, C.y)),
        (Y.uniforms.shadow_pass.value = L.map.texture),
        (Y.uniforms.resolution.value = L.mapSize),
        (Y.uniforms.radius.value = L.radius),
        Q.setRenderTarget(L.mapPass),
        Q.clear(),
        Q.renderBufferDirect(f, null, m, Y, h, null),
        (k.uniforms.shadow_pass.value = L.mapPass.texture),
        (k.uniforms.resolution.value = L.mapSize),
        (k.uniforms.radius.value = L.radius),
        Q.setRenderTarget(L.map),
        Q.clear(),
        Q.renderBufferDirect(f, null, m, k, h, null));
    }
    function o(L, f, m, b) {
      let Z = null,
        x = m.isPointLight === !0 ? L.customDistanceMaterial : L.customDepthMaterial;
      if (x !== void 0) Z = x;
      else if (
        ((Z = m.isPointLight === !0 ? s : w),
        (Q.localClippingEnabled &&
          f.clipShadows === !0 &&
          Array.isArray(f.clippingPlanes) &&
          f.clippingPlanes.length !== 0) ||
          (f.displacementMap && f.displacementScale !== 0) ||
          (f.alphaMap && f.alphaTest > 0) ||
          (f.map && f.alphaTest > 0) ||
          f.alphaToCoverage === !0)
      ) {
        let T = Z.uuid,
          q = f.uuid,
          u = D[T];
        u === void 0 && ((u = {}), (D[T] = u));
        let O = u[q];
        (O === void 0 && ((O = Z.clone()), (u[q] = O), f.addEventListener("dispose", a)), (Z = O));
      }
      return (
        (Z.visible = f.visible),
        (Z.wireframe = f.wireframe),
        (Z.side =
          b === Eg
            ? f.shadowSide !== null
              ? f.shadowSide
              : f.side
            : f.shadowSide !== null
              ? f.shadowSide
              : G[f.side]),
        (Z.alphaMap = f.alphaMap),
        (Z.alphaTest = f.alphaToCoverage === !0 ? 0.5 : f.alphaTest),
        (Z.map = f.map),
        (Z.clipShadows = f.clipShadows),
        (Z.clippingPlanes = f.clippingPlanes),
        (Z.clipIntersection = f.clipIntersection),
        (Z.displacementMap = f.displacementMap),
        (Z.displacementScale = f.displacementScale),
        (Z.displacementBias = f.displacementBias),
        (Z.wireframeLinewidth = f.wireframeLinewidth),
        (Z.linewidth = f.linewidth),
        m.isPointLight === !0 && Z.isMeshDistanceMaterial === !0 && (Q.properties.get(Z).light = m),
        Z
      );
    }
    function e(L, f, m, b, Z) {
      if (L.visible === !1) return;
      if (
        L.layers.test(f.layers) &&
        (L.isMesh || L.isLine || L.isPoints) &&
        (L.castShadow || (L.receiveShadow && Z === Eg)) &&
        (!L.frustumCulled || g.intersectsObject(L))
      ) {
        L.modelViewMatrix.multiplyMatrices(m.matrixWorldInverse, L.matrixWorld);
        let T = A.update(L),
          q = L.material;
        if (Array.isArray(q)) {
          let u = T.groups;
          for (let O = 0, d = u.length; O < d; O++) {
            let gA = u[O],
              V = q[gA.materialIndex];
            if (V && V.visible) {
              let GA = o(L, V, b, Z);
              (L.onBeforeShadow(Q, L, f, m, T, GA, gA),
                Q.renderBufferDirect(m, null, T, GA, L, gA),
                L.onAfterShadow(Q, L, f, m, T, GA, gA));
            }
          }
        } else if (q.visible) {
          let u = o(L, q, b, Z);
          (L.onBeforeShadow(Q, L, f, m, T, u, null),
            Q.renderBufferDirect(m, null, T, u, L, null),
            L.onAfterShadow(Q, L, f, m, T, u, null));
        }
      }
      let x = L.children;
      for (let T = 0, q = x.length; T < q; T++) e(x[T], f, m, b, Z);
    }
    function a(L) {
      L.target.removeEventListener("dispose", a);
      for (let f in D) {
        let m = D[f],
          b = L.target.uuid;
        b in m && (m[b].dispose(), delete m[b]);
      }
    }
    this.render = function (L, f, m) {
      if (t.enabled === !1 || (t.autoUpdate === !1 && t.needsUpdate === !1) || L.length === 0) return;
      let b = Q.getRenderTarget(),
        Z = Q.getActiveCubeFace(),
        x = Q.getActiveMipmapLevel(),
        T = Q.state;
      (T.setBlending(jg),
        T.buffers.depth.getReversed() === !0
          ? T.buffers.color.setClear(0, 0, 0, 0)
          : T.buffers.color.setClear(1, 1, 1, 1),
        T.buffers.depth.setTest(!0),
        T.setScissorTest(!1));
      let q = P !== Eg && this.type === Eg,
        u = P === Eg && this.type !== Eg;
      for (let O = 0, d = L.length; O < d; O++) {
        let gA = L[O],
          V = gA.shadow;
        if (V === void 0) {
          console.warn("THREE.WebGLShadowMap:", gA, "has no shadow.");
          continue;
        }
        if (V.autoUpdate === !1 && V.needsUpdate === !1) continue;
        C.copy(V.mapSize);
        let GA = V.getFrameExtents();
        if (
          (C.multiply(GA),
          E.copy(V.mapSize),
          (C.x > M || C.y > M) &&
            (C.x > M && ((E.x = Math.floor(M / GA.x)), (C.x = E.x * GA.x), (V.mapSize.x = E.x)),
            C.y > M && ((E.y = Math.floor(M / GA.y)), (C.y = E.y * GA.y), (V.mapSize.y = E.y))),
          V.map === null || q === !0 || u === !0)
        ) {
          let YA = this.type !== Eg ? { minFilter: Bg, magFilter: Bg } : {};
          (V.map !== null && V.map.dispose(),
            (V.map = new Cg(C.x, C.y, YA)),
            (V.map.texture.name = gA.name + ".shadowMap"),
            V.camera.updateProjectionMatrix());
        }
        (Q.setRenderTarget(V.map), Q.clear());
        let JA = V.getViewportCount();
        for (let YA = 0; YA < JA; YA++) {
          let SA = V.getViewport(YA);
          (I.set(E.x * SA.x, E.y * SA.y, E.x * SA.z, E.y * SA.w),
            T.viewport(I),
            V.updateMatrices(gA, YA),
            (g = V.getFrustum()),
            e(f, m, V.camera, gA, this.type));
        }
        (V.isPointLightShadow !== !0 && this.type === Eg && J(V, m), (V.needsUpdate = !1));
      }
      ((P = this.type), (t.needsUpdate = !1), Q.setRenderTarget(b, Z, x));
    };
  }
  var It = { [eI]: vI, [rI]: aI, [nI]: cI, [XQ]: FI, [vI]: eI, [aI]: rI, [cI]: nI, [FI]: XQ };
  function wt(Q, A) {
    let B = new (function () {
        let S = !1,
          F = new VA(),
          l = null,
          R = new VA(0, 0, 0, 0);
        return {
          setMask: function (p) {
            l === p || S || (Q.colorMask(p, p, p, p), (l = p));
          },
          setLocked: function (p) {
            S = p;
          },
          setClear: function (p, K, N, AA, DA) {
            (DA === !0 && ((p *= AA), (K *= AA), (N *= AA)),
              F.set(p, K, N, AA),
              R.equals(F) === !1 && (Q.clearColor(p, K, N, AA), R.copy(F)));
          },
          reset: function () {
            ((S = !1), (l = null), R.set(-1, 0, 0, 0));
          },
        };
      })(),
      g = new (function () {
        let S = !1,
          F = !1,
          l = null,
          R = null,
          p = null;
        return {
          setReversed: function (K) {
            if (F !== K) {
              let N = A.get("EXT_clip_control");
              (K
                ? N.clipControlEXT(N.LOWER_LEFT_EXT, N.ZERO_TO_ONE_EXT)
                : N.clipControlEXT(N.LOWER_LEFT_EXT, N.NEGATIVE_ONE_TO_ONE_EXT),
                (F = K));
              let AA = p;
              ((p = null), this.setClear(AA));
            }
          },
          getReversed: function () {
            return F;
          },
          setTest: function (K) {
            K ? EA(Q.DEPTH_TEST) : QA(Q.DEPTH_TEST);
          },
          setMask: function (K) {
            l === K || S || (Q.depthMask(K), (l = K));
          },
          setFunc: function (K) {
            if ((F && (K = It[K]), R !== K)) {
              switch (K) {
                case eI:
                  Q.depthFunc(Q.NEVER);
                  break;
                case vI:
                  Q.depthFunc(Q.ALWAYS);
                  break;
                case rI:
                  Q.depthFunc(Q.LESS);
                  break;
                case XQ:
                  Q.depthFunc(Q.LEQUAL);
                  break;
                case nI:
                  Q.depthFunc(Q.EQUAL);
                  break;
                case FI:
                  Q.depthFunc(Q.GEQUAL);
                  break;
                case aI:
                  Q.depthFunc(Q.GREATER);
                  break;
                case cI:
                  Q.depthFunc(Q.NOTEQUAL);
                  break;
                default:
                  Q.depthFunc(Q.LEQUAL);
              }
              R = K;
            }
          },
          setLocked: function (K) {
            S = K;
          },
          setClear: function (K) {
            p !== K && (F && (K = 1 - K), Q.clearDepth(K), (p = K));
          },
          reset: function () {
            ((S = !1), (l = null), (R = null), (p = null), (F = !1));
          },
        };
      })(),
      C = new (function () {
        let S = !1,
          F = null,
          l = null,
          R = null,
          p = null,
          K = null,
          N = null,
          AA = null,
          DA = null;
        return {
          setTest: function (BA) {
            S || (BA ? EA(Q.STENCIL_TEST) : QA(Q.STENCIL_TEST));
          },
          setMask: function (BA) {
            F === BA || S || (Q.stencilMask(BA), (F = BA));
          },
          setFunc: function (BA, kA, hA) {
            (l === BA && R === kA && p === hA) || (Q.stencilFunc(BA, kA, hA), (l = BA), (R = kA), (p = hA));
          },
          setOp: function (BA, kA, hA) {
            (K === BA && N === kA && AA === hA) || (Q.stencilOp(BA, kA, hA), (K = BA), (N = kA), (AA = hA));
          },
          setLocked: function (BA) {
            S = BA;
          },
          setClear: function (BA) {
            DA !== BA && (Q.clearStencil(BA), (DA = BA));
          },
          reset: function () {
            ((S = !1),
              (F = null),
              (l = null),
              (R = null),
              (p = null),
              (K = null),
              (N = null),
              (AA = null),
              (DA = null));
          },
        };
      })(),
      E = new WeakMap(),
      I = new WeakMap(),
      w = {},
      s = {},
      D = new WeakMap(),
      M = [],
      G = null,
      Y = !1,
      k = null,
      i = null,
      h = null,
      t = null,
      P = null,
      J = null,
      o = null,
      e = new xA(0, 0, 0),
      a = 0,
      L = !1,
      f = null,
      m = null,
      b = null,
      Z = null,
      x = null,
      T = Q.getParameter(Q.MAX_COMBINED_TEXTURE_IMAGE_UNITS),
      q = !1,
      u = 0,
      O = Q.getParameter(Q.VERSION);
    O.indexOf("WebGL") !== -1
      ? ((u = parseFloat(/^WebGL (\d)/.exec(O)[1])), (q = u >= 1))
      : O.indexOf("OpenGL ES") !== -1 && ((u = parseFloat(/^OpenGL ES (\d)/.exec(O)[1])), (q = u >= 2));
    let d = null,
      gA = {},
      V = Q.getParameter(Q.SCISSOR_BOX),
      GA = Q.getParameter(Q.VIEWPORT),
      JA = new VA().fromArray(V),
      YA = new VA().fromArray(GA);
    function SA(S, F, l, R) {
      let p = new Uint8Array(4),
        K = Q.createTexture();
      (Q.bindTexture(S, K),
        Q.texParameteri(S, Q.TEXTURE_MIN_FILTER, Q.NEAREST),
        Q.texParameteri(S, Q.TEXTURE_MAG_FILTER, Q.NEAREST));
      for (let N = 0; N < l; N++)
        S === Q.TEXTURE_3D || S === Q.TEXTURE_2D_ARRAY
          ? Q.texImage3D(F, 0, Q.RGBA, 1, 1, R, 0, Q.RGBA, Q.UNSIGNED_BYTE, p)
          : Q.texImage2D(F + N, 0, Q.RGBA, 1, 1, 0, Q.RGBA, Q.UNSIGNED_BYTE, p);
      return K;
    }
    let _ = {};
    function EA(S) {
      w[S] !== !0 && (Q.enable(S), (w[S] = !0));
    }
    function QA(S) {
      w[S] !== !1 && (Q.disable(S), (w[S] = !1));
    }
    ((_[Q.TEXTURE_2D] = SA(Q.TEXTURE_2D, Q.TEXTURE_2D, 1)),
      (_[Q.TEXTURE_CUBE_MAP] = SA(Q.TEXTURE_CUBE_MAP, Q.TEXTURE_CUBE_MAP_POSITIVE_X, 6)),
      (_[Q.TEXTURE_2D_ARRAY] = SA(Q.TEXTURE_2D_ARRAY, Q.TEXTURE_2D_ARRAY, 1, 1)),
      (_[Q.TEXTURE_3D] = SA(Q.TEXTURE_3D, Q.TEXTURE_3D, 1, 1)),
      B.setClear(0, 0, 0, 1),
      g.setClear(1),
      C.setClear(0),
      EA(Q.DEPTH_TEST),
      g.setFunc(XQ),
      v(!1),
      y(Hw),
      EA(Q.CULL_FACE),
      r(jg));
    let vA = { [_C]: Q.FUNC_ADD, [sM]: Q.FUNC_SUBTRACT, [MM]: Q.FUNC_REVERSE_SUBTRACT };
    ((vA[GM] = Q.MIN), (vA[YM] = Q.MAX));
    let fA = {
      [kM]: Q.ZERO,
      [tM]: Q.ONE,
      [iM]: Q.SRC_COLOR,
      [hM]: Q.SRC_ALPHA,
      [rM]: Q.SRC_ALPHA_SATURATE,
      [eM]: Q.DST_COLOR,
      [oM]: Q.DST_ALPHA,
      [PM]: Q.ONE_MINUS_SRC_COLOR,
      [JM]: Q.ONE_MINUS_SRC_ALPHA,
      [vM]: Q.ONE_MINUS_DST_COLOR,
      [SM]: Q.ONE_MINUS_DST_ALPHA,
      [nM]: Q.CONSTANT_COLOR,
      [FM]: Q.ONE_MINUS_CONSTANT_COLOR,
      [aM]: Q.CONSTANT_ALPHA,
      [cM]: Q.ONE_MINUS_CONSTANT_ALPHA,
    };
    function r(S, F, l, R, p, K, N, AA, DA, BA) {
      if (S !== jg) {
        if ((Y === !1 && (EA(Q.BLEND), (Y = !0)), S === DM))
          ((p = p || F),
            (K = K || l),
            (N = N || R),
            (F === i && p === P) || (Q.blendEquationSeparate(vA[F], vA[p]), (i = F), (P = p)),
            (l === h && R === t && K === J && N === o) ||
              (Q.blendFuncSeparate(fA[l], fA[R], fA[K], fA[N]), (h = l), (t = R), (J = K), (o = N)),
            (AA.equals(e) !== !1 && DA === a) || (Q.blendColor(AA.r, AA.g, AA.b, DA), e.copy(AA), (a = DA)),
            (k = S),
            (L = !1));
        else if (S !== k || BA !== L) {
          if (((i === _C && P === _C) || (Q.blendEquation(Q.FUNC_ADD), (i = _C), (P = _C)), BA))
            switch (S) {
              case dQ:
                Q.blendFuncSeparate(Q.ONE, Q.ONE_MINUS_SRC_ALPHA, Q.ONE, Q.ONE_MINUS_SRC_ALPHA);
                break;
              case Ww:
                Q.blendFunc(Q.ONE, Q.ONE);
                break;
              case Ow:
                Q.blendFuncSeparate(Q.ZERO, Q.ONE_MINUS_SRC_COLOR, Q.ZERO, Q.ONE);
                break;
              case Vw:
                Q.blendFuncSeparate(Q.DST_COLOR, Q.ONE_MINUS_SRC_ALPHA, Q.ZERO, Q.ONE);
                break;
              default:
                console.error("THREE.WebGLState: Invalid blending: ", S);
            }
          else
            switch (S) {
              case dQ:
                Q.blendFuncSeparate(Q.SRC_ALPHA, Q.ONE_MINUS_SRC_ALPHA, Q.ONE, Q.ONE_MINUS_SRC_ALPHA);
                break;
              case Ww:
                Q.blendFuncSeparate(Q.SRC_ALPHA, Q.ONE, Q.ONE, Q.ONE);
                break;
              case Ow:
                console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");
                break;
              case Vw:
                console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");
                break;
              default:
                console.error("THREE.WebGLState: Invalid blending: ", S);
            }
          ((h = null), (t = null), (J = null), (o = null), e.set(0, 0, 0), (a = 0), (k = S), (L = BA));
        }
      } else Y === !0 && (QA(Q.BLEND), (Y = !1));
    }
    function v(S) {
      f !== S && (S ? Q.frontFace(Q.CW) : Q.frontFace(Q.CCW), (f = S));
    }
    function y(S) {
      (S !== EM
        ? (EA(Q.CULL_FACE),
          S !== m && (S === Hw ? Q.cullFace(Q.BACK) : S === IM ? Q.cullFace(Q.FRONT) : Q.cullFace(Q.FRONT_AND_BACK)))
        : QA(Q.CULL_FACE),
        (m = S));
    }
    function U(S, F, l) {
      S
        ? (EA(Q.POLYGON_OFFSET_FILL), (Z === F && x === l) || (Q.polygonOffset(F, l), (Z = F), (x = l)))
        : QA(Q.POLYGON_OFFSET_FILL);
    }
    return {
      buffers: { color: B, depth: g, stencil: C },
      enable: EA,
      disable: QA,
      bindFramebuffer: function (S, F) {
        return (
          s[S] !== F &&
          (Q.bindFramebuffer(S, F),
          (s[S] = F),
          S === Q.DRAW_FRAMEBUFFER && (s[Q.FRAMEBUFFER] = F),
          S === Q.FRAMEBUFFER && (s[Q.DRAW_FRAMEBUFFER] = F),
          !0)
        );
      },
      drawBuffers: function (S, F) {
        let l = M,
          R = !1;
        if (S) {
          ((l = D.get(F)), l === void 0 && ((l = []), D.set(F, l)));
          let p = S.textures;
          if (l.length !== p.length || l[0] !== Q.COLOR_ATTACHMENT0) {
            for (let K = 0, N = p.length; K < N; K++) l[K] = Q.COLOR_ATTACHMENT0 + K;
            ((l.length = p.length), (R = !0));
          }
        } else l[0] !== Q.BACK && ((l[0] = Q.BACK), (R = !0));
        R && Q.drawBuffers(l);
      },
      useProgram: function (S) {
        return G !== S && (Q.useProgram(S), (G = S), !0);
      },
      setBlending: r,
      setMaterial: function (S, F) {
        S.side === Ig ? QA(Q.CULL_FACE) : EA(Q.CULL_FACE);
        let l = S.side === oB;
        (F && (l = !l),
          v(l),
          S.blending === dQ && S.transparent === !1
            ? r(jg)
            : r(
                S.blending,
                S.blendEquation,
                S.blendSrc,
                S.blendDst,
                S.blendEquationAlpha,
                S.blendSrcAlpha,
                S.blendDstAlpha,
                S.blendColor,
                S.blendAlpha,
                S.premultipliedAlpha,
              ),
          g.setFunc(S.depthFunc),
          g.setTest(S.depthTest),
          g.setMask(S.depthWrite),
          B.setMask(S.colorWrite));
        let R = S.stencilWrite;
        (C.setTest(R),
          R &&
            (C.setMask(S.stencilWriteMask),
            C.setFunc(S.stencilFunc, S.stencilRef, S.stencilFuncMask),
            C.setOp(S.stencilFail, S.stencilZFail, S.stencilZPass)),
          U(S.polygonOffset, S.polygonOffsetFactor, S.polygonOffsetUnits),
          S.alphaToCoverage === !0 ? EA(Q.SAMPLE_ALPHA_TO_COVERAGE) : QA(Q.SAMPLE_ALPHA_TO_COVERAGE));
      },
      setFlipSided: v,
      setCullFace: y,
      setLineWidth: function (S) {
        S !== b && (q && Q.lineWidth(S), (b = S));
      },
      setPolygonOffset: U,
      setScissorTest: function (S) {
        S ? EA(Q.SCISSOR_TEST) : QA(Q.SCISSOR_TEST);
      },
      activeTexture: function (S) {
        (S === void 0 && (S = Q.TEXTURE0 + T - 1), d !== S && (Q.activeTexture(S), (d = S)));
      },
      bindTexture: function (S, F, l) {
        l === void 0 && (l = d === null ? Q.TEXTURE0 + T - 1 : d);
        let R = gA[l];
        (R === void 0 && ((R = { type: void 0, texture: void 0 }), (gA[l] = R)),
          (R.type === S && R.texture === F) ||
            (d !== l && (Q.activeTexture(l), (d = l)), Q.bindTexture(S, F || _[S]), (R.type = S), (R.texture = F)));
      },
      unbindTexture: function () {
        let S = gA[d];
        S !== void 0 && S.type !== void 0 && (Q.bindTexture(S.type, null), (S.type = void 0), (S.texture = void 0));
      },
      compressedTexImage2D: function () {
        try {
          Q.compressedTexImage2D(...arguments);
        } catch (S) {
          console.error("THREE.WebGLState:", S);
        }
      },
      compressedTexImage3D: function () {
        try {
          Q.compressedTexImage3D(...arguments);
        } catch (S) {
          console.error("THREE.WebGLState:", S);
        }
      },
      texImage2D: function () {
        try {
          Q.texImage2D(...arguments);
        } catch (S) {
          console.error("THREE.WebGLState:", S);
        }
      },
      texImage3D: function () {
        try {
          Q.texImage3D(...arguments);
        } catch (S) {
          console.error("THREE.WebGLState:", S);
        }
      },
      updateUBOMapping: function (S, F) {
        let l = I.get(F);
        l === void 0 && ((l = new WeakMap()), I.set(F, l));
        let R = l.get(S);
        R === void 0 && ((R = Q.getUniformBlockIndex(F, S.name)), l.set(S, R));
      },
      uniformBlockBinding: function (S, F) {
        let l = I.get(F).get(S);
        E.get(F) !== l && (Q.uniformBlockBinding(F, l, S.__bindingPointIndex), E.set(F, l));
      },
      texStorage2D: function () {
        try {
          Q.texStorage2D(...arguments);
        } catch (S) {
          console.error("THREE.WebGLState:", S);
        }
      },
      texStorage3D: function () {
        try {
          Q.texStorage3D(...arguments);
        } catch (S) {
          console.error("THREE.WebGLState:", S);
        }
      },
      texSubImage2D: function () {
        try {
          Q.texSubImage2D(...arguments);
        } catch (S) {
          console.error("THREE.WebGLState:", S);
        }
      },
      texSubImage3D: function () {
        try {
          Q.texSubImage3D(...arguments);
        } catch (S) {
          console.error("THREE.WebGLState:", S);
        }
      },
      compressedTexSubImage2D: function () {
        try {
          Q.compressedTexSubImage2D(...arguments);
        } catch (S) {
          console.error("THREE.WebGLState:", S);
        }
      },
      compressedTexSubImage3D: function () {
        try {
          Q.compressedTexSubImage3D(...arguments);
        } catch (S) {
          console.error("THREE.WebGLState:", S);
        }
      },
      scissor: function (S) {
        JA.equals(S) === !1 && (Q.scissor(S.x, S.y, S.z, S.w), JA.copy(S));
      },
      viewport: function (S) {
        YA.equals(S) === !1 && (Q.viewport(S.x, S.y, S.z, S.w), YA.copy(S));
      },
      reset: function () {
        (Q.disable(Q.BLEND),
          Q.disable(Q.CULL_FACE),
          Q.disable(Q.DEPTH_TEST),
          Q.disable(Q.POLYGON_OFFSET_FILL),
          Q.disable(Q.SCISSOR_TEST),
          Q.disable(Q.STENCIL_TEST),
          Q.disable(Q.SAMPLE_ALPHA_TO_COVERAGE),
          Q.blendEquation(Q.FUNC_ADD),
          Q.blendFunc(Q.ONE, Q.ZERO),
          Q.blendFuncSeparate(Q.ONE, Q.ZERO, Q.ONE, Q.ZERO),
          Q.blendColor(0, 0, 0, 0),
          Q.colorMask(!0, !0, !0, !0),
          Q.clearColor(0, 0, 0, 0),
          Q.depthMask(!0),
          Q.depthFunc(Q.LESS),
          g.setReversed(!1),
          Q.clearDepth(1),
          Q.stencilMask(4294967295),
          Q.stencilFunc(Q.ALWAYS, 0, 4294967295),
          Q.stencilOp(Q.KEEP, Q.KEEP, Q.KEEP),
          Q.clearStencil(0),
          Q.cullFace(Q.BACK),
          Q.frontFace(Q.CCW),
          Q.polygonOffset(0, 0),
          Q.activeTexture(Q.TEXTURE0),
          Q.bindFramebuffer(Q.FRAMEBUFFER, null),
          Q.bindFramebuffer(Q.DRAW_FRAMEBUFFER, null),
          Q.bindFramebuffer(Q.READ_FRAMEBUFFER, null),
          Q.useProgram(null),
          Q.lineWidth(1),
          Q.scissor(0, 0, Q.canvas.width, Q.canvas.height),
          Q.viewport(0, 0, Q.canvas.width, Q.canvas.height),
          (w = {}),
          (d = null),
          (gA = {}),
          (s = {}),
          (D = new WeakMap()),
          (M = []),
          (G = null),
          (Y = !1),
          (k = null),
          (i = null),
          (h = null),
          (t = null),
          (P = null),
          (J = null),
          (o = null),
          (e = new xA(0, 0, 0)),
          (a = 0),
          (L = !1),
          (f = null),
          (m = null),
          (b = null),
          (Z = null),
          (x = null),
          JA.set(0, 0, Q.canvas.width, Q.canvas.height),
          YA.set(0, 0, Q.canvas.width, Q.canvas.height),
          B.reset(),
          g.reset(),
          C.reset());
      },
    };
  }
  function Dt(Q, A, B, g, C, E, I) {
    let w = A.has("WEBGL_multisampled_render_to_texture") ? A.get("WEBGL_multisampled_render_to_texture") : null,
      s = typeof navigator < "u" && /OculusBrowser/g.test(navigator.userAgent),
      D = new CA(),
      M = new WeakMap(),
      G,
      Y = new WeakMap(),
      k = !1;
    try {
      k = typeof OffscreenCanvas < "u" && new OffscreenCanvas(1, 1).getContext("2d") !== null;
    } catch {}
    function i(r, v) {
      return k ? new OffscreenCanvas(r, v) : aC("canvas");
    }
    function h(r, v, y) {
      let U = 1,
        S = fA(r);
      if (((S.width > y || S.height > y) && (U = y / Math.max(S.width, S.height)), U < 1)) {
        if (
          (typeof HTMLImageElement < "u" && r instanceof HTMLImageElement) ||
          (typeof HTMLCanvasElement < "u" && r instanceof HTMLCanvasElement) ||
          (typeof ImageBitmap < "u" && r instanceof ImageBitmap) ||
          (typeof VideoFrame < "u" && r instanceof VideoFrame)
        ) {
          let F = Math.floor(U * S.width),
            l = Math.floor(U * S.height);
          G === void 0 && (G = i(F, l));
          let R = v ? i(F, l) : G;
          return (
            (R.width = F),
            (R.height = l),
            R.getContext("2d").drawImage(r, 0, 0, F, l),
            console.warn(
              "THREE.WebGLRenderer: Texture has been resized from (" +
                S.width +
                "x" +
                S.height +
                ") to (" +
                F +
                "x" +
                l +
                ").",
            ),
            R
          );
        }
        return (
          "data" in r &&
            console.warn("THREE.WebGLRenderer: Image in DataTexture is too big (" + S.width + "x" + S.height + ")."),
          r
        );
      }
      return r;
    }
    function t(r) {
      return r.generateMipmaps;
    }
    function P(r) {
      Q.generateMipmap(r);
    }
    function J(r) {
      return r.isWebGLCubeRenderTarget
        ? Q.TEXTURE_CUBE_MAP
        : r.isWebGL3DRenderTarget
          ? Q.TEXTURE_3D
          : r.isWebGLArrayRenderTarget || r.isCompressedArrayTexture
            ? Q.TEXTURE_2D_ARRAY
            : Q.TEXTURE_2D;
    }
    function o(r, v, y, U, S = !1) {
      if (r !== null) {
        if (Q[r] !== void 0) return Q[r];
        console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '" + r + "'");
      }
      let F = v;
      if (
        (v === Q.RED &&
          (y === Q.FLOAT && (F = Q.R32F), y === Q.HALF_FLOAT && (F = Q.R16F), y === Q.UNSIGNED_BYTE && (F = Q.R8)),
        v === Q.RED_INTEGER &&
          (y === Q.UNSIGNED_BYTE && (F = Q.R8UI),
          y === Q.UNSIGNED_SHORT && (F = Q.R16UI),
          y === Q.UNSIGNED_INT && (F = Q.R32UI),
          y === Q.BYTE && (F = Q.R8I),
          y === Q.SHORT && (F = Q.R16I),
          y === Q.INT && (F = Q.R32I)),
        v === Q.RG &&
          (y === Q.FLOAT && (F = Q.RG32F), y === Q.HALF_FLOAT && (F = Q.RG16F), y === Q.UNSIGNED_BYTE && (F = Q.RG8)),
        v === Q.RG_INTEGER &&
          (y === Q.UNSIGNED_BYTE && (F = Q.RG8UI),
          y === Q.UNSIGNED_SHORT && (F = Q.RG16UI),
          y === Q.UNSIGNED_INT && (F = Q.RG32UI),
          y === Q.BYTE && (F = Q.RG8I),
          y === Q.SHORT && (F = Q.RG16I),
          y === Q.INT && (F = Q.RG32I)),
        v === Q.RGB_INTEGER &&
          (y === Q.UNSIGNED_BYTE && (F = Q.RGB8UI),
          y === Q.UNSIGNED_SHORT && (F = Q.RGB16UI),
          y === Q.UNSIGNED_INT && (F = Q.RGB32UI),
          y === Q.BYTE && (F = Q.RGB8I),
          y === Q.SHORT && (F = Q.RGB16I),
          y === Q.INT && (F = Q.RGB32I)),
        v === Q.RGBA_INTEGER &&
          (y === Q.UNSIGNED_BYTE && (F = Q.RGBA8UI),
          y === Q.UNSIGNED_SHORT && (F = Q.RGBA16UI),
          y === Q.UNSIGNED_INT && (F = Q.RGBA32UI),
          y === Q.BYTE && (F = Q.RGBA8I),
          y === Q.SHORT && (F = Q.RGBA16I),
          y === Q.INT && (F = Q.RGBA32I)),
        v === Q.RGB &&
          (y === Q.UNSIGNED_INT_5_9_9_9_REV && (F = Q.RGB9_E5),
          y === Q.UNSIGNED_INT_10F_11F_11F_REV && (F = Q.R11F_G11F_B10F)),
        v === Q.RGBA)
      ) {
        let l = S ? rQ : uA.getTransfer(U);
        (y === Q.FLOAT && (F = Q.RGBA32F),
          y === Q.HALF_FLOAT && (F = Q.RGBA16F),
          y === Q.UNSIGNED_BYTE && (F = l === OA ? Q.SRGB8_ALPHA8 : Q.RGBA8),
          y === Q.UNSIGNED_SHORT_4_4_4_4 && (F = Q.RGBA4),
          y === Q.UNSIGNED_SHORT_5_5_5_1 && (F = Q.RGB5_A1));
      }
      return (
        (F !== Q.R16F && F !== Q.R32F && F !== Q.RG16F && F !== Q.RG32F && F !== Q.RGBA16F && F !== Q.RGBA32F) ||
          A.get("EXT_color_buffer_float"),
        F
      );
    }
    function e(r, v) {
      let y;
      return (
        r
          ? v === null || v === BC || v === gQ
            ? (y = Q.DEPTH24_STENCIL8)
            : v === yB
              ? (y = Q.DEPTH32F_STENCIL8)
              : v === AQ &&
                ((y = Q.DEPTH24_STENCIL8),
                console.warn(
                  "DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.",
                ))
          : v === null || v === BC || v === gQ
            ? (y = Q.DEPTH_COMPONENT24)
            : v === yB
              ? (y = Q.DEPTH_COMPONENT32F)
              : v === AQ && (y = Q.DEPTH_COMPONENT16),
        y
      );
    }
    function a(r, v) {
      return t(r) === !0 || (r.isFramebufferTexture && r.minFilter !== Bg && r.minFilter !== gg)
        ? Math.log2(Math.max(v.width, v.height)) + 1
        : r.mipmaps !== void 0 && r.mipmaps.length > 0
          ? r.mipmaps.length
          : r.isCompressedTexture && Array.isArray(r.image)
            ? v.mipmaps.length
            : 1;
    }
    function L(r) {
      let v = r.target;
      (v.removeEventListener("dispose", L),
        (function (y) {
          let U = g.get(y);
          if (U.__webglInit === void 0) return;
          let S = y.source,
            F = Y.get(S);
          if (F) {
            let l = F[U.__cacheKey];
            (l.usedTimes--, l.usedTimes === 0 && m(y), Object.keys(F).length === 0 && Y.delete(S));
          }
          g.remove(y);
        })(v),
        v.isVideoTexture && M.delete(v));
    }
    function f(r) {
      let v = r.target;
      (v.removeEventListener("dispose", f),
        (function (y) {
          let U = g.get(y);
          if ((y.depthTexture && (y.depthTexture.dispose(), g.remove(y.depthTexture)), y.isWebGLCubeRenderTarget))
            for (let F = 0; F < 6; F++) {
              if (Array.isArray(U.__webglFramebuffer[F]))
                for (let l = 0; l < U.__webglFramebuffer[F].length; l++)
                  Q.deleteFramebuffer(U.__webglFramebuffer[F][l]);
              else Q.deleteFramebuffer(U.__webglFramebuffer[F]);
              U.__webglDepthbuffer && Q.deleteRenderbuffer(U.__webglDepthbuffer[F]);
            }
          else {
            if (Array.isArray(U.__webglFramebuffer))
              for (let F = 0; F < U.__webglFramebuffer.length; F++) Q.deleteFramebuffer(U.__webglFramebuffer[F]);
            else Q.deleteFramebuffer(U.__webglFramebuffer);
            if (
              (U.__webglDepthbuffer && Q.deleteRenderbuffer(U.__webglDepthbuffer),
              U.__webglMultisampledFramebuffer && Q.deleteFramebuffer(U.__webglMultisampledFramebuffer),
              U.__webglColorRenderbuffer)
            )
              for (let F = 0; F < U.__webglColorRenderbuffer.length; F++)
                U.__webglColorRenderbuffer[F] && Q.deleteRenderbuffer(U.__webglColorRenderbuffer[F]);
            U.__webglDepthRenderbuffer && Q.deleteRenderbuffer(U.__webglDepthRenderbuffer);
          }
          let S = y.textures;
          for (let F = 0, l = S.length; F < l; F++) {
            let R = g.get(S[F]);
            (R.__webglTexture && (Q.deleteTexture(R.__webglTexture), I.memory.textures--), g.remove(S[F]));
          }
          g.remove(y);
        })(v));
    }
    function m(r) {
      let v = g.get(r);
      Q.deleteTexture(v.__webglTexture);
      let y = r.source;
      (delete Y.get(y)[v.__cacheKey], I.memory.textures--);
    }
    let b = 0;
    function Z(r, v) {
      let y = g.get(r);
      if (
        (r.isVideoTexture &&
          (function (U) {
            let S = I.render.frame;
            M.get(U) !== S && (M.set(U, S), U.update());
          })(r),
        r.isRenderTargetTexture === !1 && r.isExternalTexture !== !0 && r.version > 0 && y.__version !== r.version)
      ) {
        let U = r.image;
        if (U === null) console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");
        else {
          if (U.complete !== !1) return void gA(y, r, v);
          console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");
        }
      } else r.isExternalTexture && (y.__webglTexture = r.sourceTexture ? r.sourceTexture : null);
      B.bindTexture(Q.TEXTURE_2D, y.__webglTexture, Q.TEXTURE0 + v);
    }
    let x = { [OE]: Q.REPEAT, [nC]: Q.CLAMP_TO_EDGE, [FC]: Q.MIRRORED_REPEAT },
      T = {
        [Bg]: Q.NEAREST,
        [NM]: Q.NEAREST_MIPMAP_NEAREST,
        [$Q]: Q.NEAREST_MIPMAP_LINEAR,
        [gg]: Q.LINEAR,
        [UI]: Q.LINEAR_MIPMAP_NEAREST,
        [AC]: Q.LINEAR_MIPMAP_LINEAR,
      },
      q = {
        [WM]: Q.NEVER,
        [_M]: Q.ALWAYS,
        [OM]: Q.LESS,
        [UD]: Q.LEQUAL,
        [VM]: Q.EQUAL,
        [XM]: Q.GEQUAL,
        [qM]: Q.GREATER,
        [dM]: Q.NOTEQUAL,
      };
    function u(r, v) {
      if (
        (v.type !== yB ||
          A.has("OES_texture_float_linear") !== !1 ||
          (v.magFilter !== gg &&
            v.magFilter !== UI &&
            v.magFilter !== $Q &&
            v.magFilter !== AC &&
            v.minFilter !== gg &&
            v.minFilter !== UI &&
            v.minFilter !== $Q &&
            v.minFilter !== AC) ||
          console.warn(
            "THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.",
          ),
        Q.texParameteri(r, Q.TEXTURE_WRAP_S, x[v.wrapS]),
        Q.texParameteri(r, Q.TEXTURE_WRAP_T, x[v.wrapT]),
        (r !== Q.TEXTURE_3D && r !== Q.TEXTURE_2D_ARRAY) || Q.texParameteri(r, Q.TEXTURE_WRAP_R, x[v.wrapR]),
        Q.texParameteri(r, Q.TEXTURE_MAG_FILTER, T[v.magFilter]),
        Q.texParameteri(r, Q.TEXTURE_MIN_FILTER, T[v.minFilter]),
        v.compareFunction &&
          (Q.texParameteri(r, Q.TEXTURE_COMPARE_MODE, Q.COMPARE_REF_TO_TEXTURE),
          Q.texParameteri(r, Q.TEXTURE_COMPARE_FUNC, q[v.compareFunction])),
        A.has("EXT_texture_filter_anisotropic") === !0)
      ) {
        if (
          v.magFilter === Bg ||
          (v.minFilter !== $Q && v.minFilter !== AC) ||
          (v.type === yB && A.has("OES_texture_float_linear") === !1)
        )
          return;
        if (v.anisotropy > 1 || g.get(v).__currentAnisotropy) {
          let y = A.get("EXT_texture_filter_anisotropic");
          (Q.texParameterf(r, y.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(v.anisotropy, C.getMaxAnisotropy())),
            (g.get(v).__currentAnisotropy = v.anisotropy));
        }
      }
    }
    function O(r, v) {
      let y = !1;
      r.__webglInit === void 0 && ((r.__webglInit = !0), v.addEventListener("dispose", L));
      let U = v.source,
        S = Y.get(U);
      S === void 0 && ((S = {}), Y.set(U, S));
      let F = (function (l) {
        let R = [];
        return (
          R.push(l.wrapS),
          R.push(l.wrapT),
          R.push(l.wrapR || 0),
          R.push(l.magFilter),
          R.push(l.minFilter),
          R.push(l.anisotropy),
          R.push(l.internalFormat),
          R.push(l.format),
          R.push(l.type),
          R.push(l.generateMipmaps),
          R.push(l.premultiplyAlpha),
          R.push(l.flipY),
          R.push(l.unpackAlignment),
          R.push(l.colorSpace),
          R.join()
        );
      })(v);
      if (F !== r.__cacheKey) {
        (S[F] === void 0 && ((S[F] = { texture: Q.createTexture(), usedTimes: 0 }), I.memory.textures++, (y = !0)),
          S[F].usedTimes++);
        let l = S[r.__cacheKey];
        (l !== void 0 && (S[r.__cacheKey].usedTimes--, l.usedTimes === 0 && m(v)),
          (r.__cacheKey = F),
          (r.__webglTexture = S[F].texture));
      }
      return y;
    }
    function d(r, v, y) {
      return Math.floor(Math.floor(r / y) / v);
    }
    function gA(r, v, y) {
      let U = Q.TEXTURE_2D;
      ((v.isDataArrayTexture || v.isCompressedArrayTexture) && (U = Q.TEXTURE_2D_ARRAY),
        v.isData3DTexture && (U = Q.TEXTURE_3D));
      let S = O(r, v),
        F = v.source;
      B.bindTexture(U, r.__webglTexture, Q.TEXTURE0 + y);
      let l = g.get(F);
      if (F.version !== l.__version || S === !0) {
        B.activeTexture(Q.TEXTURE0 + y);
        let R = uA.getPrimaries(uA.workingColorSpace),
          p = v.colorSpace === gC ? null : uA.getPrimaries(v.colorSpace),
          K = v.colorSpace === gC || R === p ? Q.NONE : Q.BROWSER_DEFAULT_WEBGL;
        (Q.pixelStorei(Q.UNPACK_FLIP_Y_WEBGL, v.flipY),
          Q.pixelStorei(Q.UNPACK_PREMULTIPLY_ALPHA_WEBGL, v.premultiplyAlpha),
          Q.pixelStorei(Q.UNPACK_ALIGNMENT, v.unpackAlignment),
          Q.pixelStorei(Q.UNPACK_COLORSPACE_CONVERSION_WEBGL, K));
        let N = h(v.image, !1, C.maxTextureSize);
        N = vA(v, N);
        let AA = E.convert(v.format, v.colorSpace),
          DA = E.convert(v.type),
          BA,
          kA = o(v.internalFormat, AA, DA, v.colorSpace, v.isVideoTexture);
        u(U, v);
        let hA = v.mipmaps,
          eA = v.isVideoTexture !== !0,
          yA = l.__version === void 0 || S === !0,
          zA = F.dataReady,
          HA = a(v, N);
        if (v.isDepthTexture)
          ((kA = e(v.format === BE, v.type)),
            yA &&
              (eA
                ? B.texStorage2D(Q.TEXTURE_2D, 1, kA, N.width, N.height)
                : B.texImage2D(Q.TEXTURE_2D, 0, kA, N.width, N.height, 0, AA, DA, null)));
        else if (v.isDataTexture)
          if (hA.length > 0) {
            eA && yA && B.texStorage2D(Q.TEXTURE_2D, HA, kA, hA[0].width, hA[0].height);
            for (let sA = 0, rA = hA.length; sA < rA; sA++)
              ((BA = hA[sA]),
                eA
                  ? zA && B.texSubImage2D(Q.TEXTURE_2D, sA, 0, 0, BA.width, BA.height, AA, DA, BA.data)
                  : B.texImage2D(Q.TEXTURE_2D, sA, kA, BA.width, BA.height, 0, AA, DA, BA.data));
            v.generateMipmaps = !1;
          } else
            eA
              ? (yA && B.texStorage2D(Q.TEXTURE_2D, HA, kA, N.width, N.height),
                zA &&
                  (function (sA, rA, mA, tB) {
                    let PA = sA.updateRanges;
                    if (PA.length === 0) B.texSubImage2D(Q.TEXTURE_2D, 0, 0, 0, rA.width, rA.height, mA, tB, rA.data);
                    else {
                      PA.sort((j, GB) => j.start - GB.start);
                      let pA = 0;
                      for (let j = 1; j < PA.length; j++) {
                        let GB = PA[pA],
                          iB = PA[j],
                          _A = GB.start + GB.count,
                          Tg = d(iB.start, rA.width, 4),
                          mg = d(GB.start, rA.width, 4);
                        iB.start <= _A + 1 && Tg === mg && d(iB.start + iB.count - 1, rA.width, 4) === Tg
                          ? (GB.count = Math.max(GB.count, iB.start + iB.count - GB.start))
                          : (++pA, (PA[pA] = iB));
                      }
                      PA.length = pA + 1;
                      let KA = Q.getParameter(Q.UNPACK_ROW_LENGTH),
                        xB = Q.getParameter(Q.UNPACK_SKIP_PIXELS),
                        Dg = Q.getParameter(Q.UNPACK_SKIP_ROWS);
                      Q.pixelStorei(Q.UNPACK_ROW_LENGTH, rA.width);
                      for (let j = 0, GB = PA.length; j < GB; j++) {
                        let iB = PA[j],
                          _A = Math.floor(iB.start / 4),
                          Tg = Math.ceil(iB.count / 4),
                          mg = _A % rA.width,
                          MQ = Math.floor(_A / rA.width),
                          YE = Tg,
                          kE = 1;
                        (Q.pixelStorei(Q.UNPACK_SKIP_PIXELS, mg),
                          Q.pixelStorei(Q.UNPACK_SKIP_ROWS, MQ),
                          B.texSubImage2D(Q.TEXTURE_2D, 0, mg, MQ, YE, kE, mA, tB, rA.data));
                      }
                      (sA.clearUpdateRanges(),
                        Q.pixelStorei(Q.UNPACK_ROW_LENGTH, KA),
                        Q.pixelStorei(Q.UNPACK_SKIP_PIXELS, xB),
                        Q.pixelStorei(Q.UNPACK_SKIP_ROWS, Dg));
                    }
                  })(v, N, AA, DA))
              : B.texImage2D(Q.TEXTURE_2D, 0, kA, N.width, N.height, 0, AA, DA, N.data);
        else if (v.isCompressedTexture)
          if (v.isCompressedArrayTexture) {
            eA && yA && B.texStorage3D(Q.TEXTURE_2D_ARRAY, HA, kA, hA[0].width, hA[0].height, N.depth);
            for (let sA = 0, rA = hA.length; sA < rA; sA++)
              if (((BA = hA[sA]), v.format !== KB))
                if (AA !== null)
                  if (eA) {
                    if (zA)
                      if (v.layerUpdates.size > 0) {
                        let mA = yD(BA.width, BA.height, v.format, v.type);
                        for (let tB of v.layerUpdates) {
                          let PA = BA.data.subarray(
                            (tB * mA) / BA.data.BYTES_PER_ELEMENT,
                            ((tB + 1) * mA) / BA.data.BYTES_PER_ELEMENT,
                          );
                          B.compressedTexSubImage3D(Q.TEXTURE_2D_ARRAY, sA, 0, 0, tB, BA.width, BA.height, 1, AA, PA);
                        }
                        v.clearLayerUpdates();
                      } else
                        B.compressedTexSubImage3D(
                          Q.TEXTURE_2D_ARRAY,
                          sA,
                          0,
                          0,
                          0,
                          BA.width,
                          BA.height,
                          N.depth,
                          AA,
                          BA.data,
                        );
                  } else
                    B.compressedTexImage3D(Q.TEXTURE_2D_ARRAY, sA, kA, BA.width, BA.height, N.depth, 0, BA.data, 0, 0);
                else
                  console.warn(
                    "THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()",
                  );
              else
                eA
                  ? zA &&
                    B.texSubImage3D(Q.TEXTURE_2D_ARRAY, sA, 0, 0, 0, BA.width, BA.height, N.depth, AA, DA, BA.data)
                  : B.texImage3D(Q.TEXTURE_2D_ARRAY, sA, kA, BA.width, BA.height, N.depth, 0, AA, DA, BA.data);
          } else {
            eA && yA && B.texStorage2D(Q.TEXTURE_2D, HA, kA, hA[0].width, hA[0].height);
            for (let sA = 0, rA = hA.length; sA < rA; sA++)
              ((BA = hA[sA]),
                v.format !== KB
                  ? AA !== null
                    ? eA
                      ? zA && B.compressedTexSubImage2D(Q.TEXTURE_2D, sA, 0, 0, BA.width, BA.height, AA, BA.data)
                      : B.compressedTexImage2D(Q.TEXTURE_2D, sA, kA, BA.width, BA.height, 0, BA.data)
                    : console.warn(
                        "THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()",
                      )
                  : eA
                    ? zA && B.texSubImage2D(Q.TEXTURE_2D, sA, 0, 0, BA.width, BA.height, AA, DA, BA.data)
                    : B.texImage2D(Q.TEXTURE_2D, sA, kA, BA.width, BA.height, 0, AA, DA, BA.data));
          }
        else if (v.isDataArrayTexture)
          if (eA) {
            if ((yA && B.texStorage3D(Q.TEXTURE_2D_ARRAY, HA, kA, N.width, N.height, N.depth), zA))
              if (v.layerUpdates.size > 0) {
                let sA = yD(N.width, N.height, v.format, v.type);
                for (let rA of v.layerUpdates) {
                  let mA = N.data.subarray(
                    (rA * sA) / N.data.BYTES_PER_ELEMENT,
                    ((rA + 1) * sA) / N.data.BYTES_PER_ELEMENT,
                  );
                  B.texSubImage3D(Q.TEXTURE_2D_ARRAY, 0, 0, 0, rA, N.width, N.height, 1, AA, DA, mA);
                }
                v.clearLayerUpdates();
              } else B.texSubImage3D(Q.TEXTURE_2D_ARRAY, 0, 0, 0, 0, N.width, N.height, N.depth, AA, DA, N.data);
          } else B.texImage3D(Q.TEXTURE_2D_ARRAY, 0, kA, N.width, N.height, N.depth, 0, AA, DA, N.data);
        else if (v.isData3DTexture)
          eA
            ? (yA && B.texStorage3D(Q.TEXTURE_3D, HA, kA, N.width, N.height, N.depth),
              zA && B.texSubImage3D(Q.TEXTURE_3D, 0, 0, 0, 0, N.width, N.height, N.depth, AA, DA, N.data))
            : B.texImage3D(Q.TEXTURE_3D, 0, kA, N.width, N.height, N.depth, 0, AA, DA, N.data);
        else if (v.isFramebufferTexture) {
          if (yA)
            if (eA) B.texStorage2D(Q.TEXTURE_2D, HA, kA, N.width, N.height);
            else {
              let sA = N.width,
                rA = N.height;
              for (let mA = 0; mA < HA; mA++)
                (B.texImage2D(Q.TEXTURE_2D, mA, kA, sA, rA, 0, AA, DA, null), (sA >>= 1), (rA >>= 1));
            }
        } else if (hA.length > 0) {
          if (eA && yA) {
            let sA = fA(hA[0]);
            B.texStorage2D(Q.TEXTURE_2D, HA, kA, sA.width, sA.height);
          }
          for (let sA = 0, rA = hA.length; sA < rA; sA++)
            ((BA = hA[sA]),
              eA
                ? zA && B.texSubImage2D(Q.TEXTURE_2D, sA, 0, 0, AA, DA, BA)
                : B.texImage2D(Q.TEXTURE_2D, sA, kA, AA, DA, BA));
          v.generateMipmaps = !1;
        } else if (eA) {
          if (yA) {
            let sA = fA(N);
            B.texStorage2D(Q.TEXTURE_2D, HA, kA, sA.width, sA.height);
          }
          zA && B.texSubImage2D(Q.TEXTURE_2D, 0, 0, 0, AA, DA, N);
        } else B.texImage2D(Q.TEXTURE_2D, 0, kA, AA, DA, N);
        (t(v) && P(U), (l.__version = F.version), v.onUpdate && v.onUpdate(v));
      }
      r.__version = v.version;
    }
    function V(r, v, y, U, S, F) {
      let l = E.convert(y.format, y.colorSpace),
        R = E.convert(y.type),
        p = o(y.internalFormat, l, R, y.colorSpace),
        K = g.get(v),
        N = g.get(y);
      if (((N.__renderTarget = v), !K.__hasExternalTextures)) {
        let AA = Math.max(1, v.width >> F),
          DA = Math.max(1, v.height >> F);
        S === Q.TEXTURE_3D || S === Q.TEXTURE_2D_ARRAY
          ? B.texImage3D(S, F, p, AA, DA, v.depth, 0, l, R, null)
          : B.texImage2D(S, F, p, AA, DA, 0, l, R, null);
      }
      (B.bindFramebuffer(Q.FRAMEBUFFER, r),
        QA(v)
          ? w.framebufferTexture2DMultisampleEXT(Q.FRAMEBUFFER, U, S, N.__webglTexture, 0, EA(v))
          : (S === Q.TEXTURE_2D || (S >= Q.TEXTURE_CUBE_MAP_POSITIVE_X && S <= Q.TEXTURE_CUBE_MAP_NEGATIVE_Z)) &&
            Q.framebufferTexture2D(Q.FRAMEBUFFER, U, S, N.__webglTexture, F),
        B.bindFramebuffer(Q.FRAMEBUFFER, null));
    }
    function GA(r, v, y) {
      if ((Q.bindRenderbuffer(Q.RENDERBUFFER, r), v.depthBuffer)) {
        let U = v.depthTexture,
          S = U && U.isDepthTexture ? U.type : null,
          F = e(v.stencilBuffer, S),
          l = v.stencilBuffer ? Q.DEPTH_STENCIL_ATTACHMENT : Q.DEPTH_ATTACHMENT,
          R = EA(v);
        (QA(v)
          ? w.renderbufferStorageMultisampleEXT(Q.RENDERBUFFER, R, F, v.width, v.height)
          : y
            ? Q.renderbufferStorageMultisample(Q.RENDERBUFFER, R, F, v.width, v.height)
            : Q.renderbufferStorage(Q.RENDERBUFFER, F, v.width, v.height),
          Q.framebufferRenderbuffer(Q.FRAMEBUFFER, l, Q.RENDERBUFFER, r));
      } else {
        let U = v.textures;
        for (let S = 0; S < U.length; S++) {
          let F = U[S],
            l = E.convert(F.format, F.colorSpace),
            R = E.convert(F.type),
            p = o(F.internalFormat, l, R, F.colorSpace),
            K = EA(v);
          y && QA(v) === !1
            ? Q.renderbufferStorageMultisample(Q.RENDERBUFFER, K, p, v.width, v.height)
            : QA(v)
              ? w.renderbufferStorageMultisampleEXT(Q.RENDERBUFFER, K, p, v.width, v.height)
              : Q.renderbufferStorage(Q.RENDERBUFFER, p, v.width, v.height);
        }
      }
      Q.bindRenderbuffer(Q.RENDERBUFFER, null);
    }
    function JA(r, v) {
      if (v && v.isWebGLCubeRenderTarget) throw new Error("Depth Texture with cube render targets is not supported");
      if ((B.bindFramebuffer(Q.FRAMEBUFFER, r), !v.depthTexture || !v.depthTexture.isDepthTexture))
        throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");
      let y = g.get(v.depthTexture);
      ((y.__renderTarget = v),
        (y.__webglTexture && v.depthTexture.image.width === v.width && v.depthTexture.image.height === v.height) ||
          ((v.depthTexture.image.width = v.width),
          (v.depthTexture.image.height = v.height),
          (v.depthTexture.needsUpdate = !0)),
        Z(v.depthTexture, 0));
      let U = y.__webglTexture,
        S = EA(v);
      if (v.depthTexture.format === AE)
        QA(v)
          ? w.framebufferTexture2DMultisampleEXT(Q.FRAMEBUFFER, Q.DEPTH_ATTACHMENT, Q.TEXTURE_2D, U, 0, S)
          : Q.framebufferTexture2D(Q.FRAMEBUFFER, Q.DEPTH_ATTACHMENT, Q.TEXTURE_2D, U, 0);
      else {
        if (v.depthTexture.format !== BE) throw new Error("Unknown depthTexture format");
        QA(v)
          ? w.framebufferTexture2DMultisampleEXT(Q.FRAMEBUFFER, Q.DEPTH_STENCIL_ATTACHMENT, Q.TEXTURE_2D, U, 0, S)
          : Q.framebufferTexture2D(Q.FRAMEBUFFER, Q.DEPTH_STENCIL_ATTACHMENT, Q.TEXTURE_2D, U, 0);
      }
    }
    function YA(r) {
      let v = g.get(r),
        y = r.isWebGLCubeRenderTarget === !0;
      if (v.__boundDepthTexture !== r.depthTexture) {
        let U = r.depthTexture;
        if ((v.__depthDisposeCallback && v.__depthDisposeCallback(), U)) {
          let S = () => {
            (delete v.__boundDepthTexture, delete v.__depthDisposeCallback, U.removeEventListener("dispose", S));
          };
          (U.addEventListener("dispose", S), (v.__depthDisposeCallback = S));
        }
        v.__boundDepthTexture = U;
      }
      if (r.depthTexture && !v.__autoAllocateDepthBuffer) {
        if (y) throw new Error("target.depthTexture not supported in Cube render targets");
        let U = r.texture.mipmaps;
        U && U.length > 0 ? JA(v.__webglFramebuffer[0], r) : JA(v.__webglFramebuffer, r);
      } else if (y) {
        v.__webglDepthbuffer = [];
        for (let U = 0; U < 6; U++)
          if ((B.bindFramebuffer(Q.FRAMEBUFFER, v.__webglFramebuffer[U]), v.__webglDepthbuffer[U] === void 0))
            ((v.__webglDepthbuffer[U] = Q.createRenderbuffer()), GA(v.__webglDepthbuffer[U], r, !1));
          else {
            let S = r.stencilBuffer ? Q.DEPTH_STENCIL_ATTACHMENT : Q.DEPTH_ATTACHMENT,
              F = v.__webglDepthbuffer[U];
            (Q.bindRenderbuffer(Q.RENDERBUFFER, F), Q.framebufferRenderbuffer(Q.FRAMEBUFFER, S, Q.RENDERBUFFER, F));
          }
      } else {
        let U = r.texture.mipmaps;
        if (
          (U && U.length > 0
            ? B.bindFramebuffer(Q.FRAMEBUFFER, v.__webglFramebuffer[0])
            : B.bindFramebuffer(Q.FRAMEBUFFER, v.__webglFramebuffer),
          v.__webglDepthbuffer === void 0)
        )
          ((v.__webglDepthbuffer = Q.createRenderbuffer()), GA(v.__webglDepthbuffer, r, !1));
        else {
          let S = r.stencilBuffer ? Q.DEPTH_STENCIL_ATTACHMENT : Q.DEPTH_ATTACHMENT,
            F = v.__webglDepthbuffer;
          (Q.bindRenderbuffer(Q.RENDERBUFFER, F), Q.framebufferRenderbuffer(Q.FRAMEBUFFER, S, Q.RENDERBUFFER, F));
        }
      }
      B.bindFramebuffer(Q.FRAMEBUFFER, null);
    }
    let SA = [],
      _ = [];
    function EA(r) {
      return Math.min(C.maxSamples, r.samples);
    }
    function QA(r) {
      let v = g.get(r);
      return r.samples > 0 && A.has("WEBGL_multisampled_render_to_texture") === !0 && v.__useRenderToTexture !== !1;
    }
    function vA(r, v) {
      let y = r.colorSpace,
        U = r.format,
        S = r.type;
      return (
        r.isCompressedTexture === !0 ||
          r.isVideoTexture === !0 ||
          (y !== Hg &&
            y !== gC &&
            (uA.getTransfer(y) === OA
              ? (U === KB && S === eg) ||
                console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")
              : console.error("THREE.WebGLTextures: Unsupported texture color space:", y))),
        v
      );
    }
    function fA(r) {
      return (
        typeof HTMLImageElement < "u" && r instanceof HTMLImageElement
          ? ((D.width = r.naturalWidth || r.width), (D.height = r.naturalHeight || r.height))
          : typeof VideoFrame < "u" && r instanceof VideoFrame
            ? ((D.width = r.displayWidth), (D.height = r.displayHeight))
            : ((D.width = r.width), (D.height = r.height)),
        D
      );
    }
    ((this.allocateTextureUnit = function () {
      let r = b;
      return (
        r >= C.maxTextures &&
          console.warn(
            "THREE.WebGLTextures: Trying to use " + r + " texture units while this GPU supports only " + C.maxTextures,
          ),
        (b += 1),
        r
      );
    }),
      (this.resetTextureUnits = function () {
        b = 0;
      }),
      (this.setTexture2D = Z),
      (this.setTexture2DArray = function (r, v) {
        let y = g.get(r);
        r.isRenderTargetTexture === !1 && r.version > 0 && y.__version !== r.version
          ? gA(y, r, v)
          : B.bindTexture(Q.TEXTURE_2D_ARRAY, y.__webglTexture, Q.TEXTURE0 + v);
      }),
      (this.setTexture3D = function (r, v) {
        let y = g.get(r);
        r.isRenderTargetTexture === !1 && r.version > 0 && y.__version !== r.version
          ? gA(y, r, v)
          : B.bindTexture(Q.TEXTURE_3D, y.__webglTexture, Q.TEXTURE0 + v);
      }),
      (this.setTextureCube = function (r, v) {
        let y = g.get(r);
        r.version > 0 && y.__version !== r.version
          ? (function (U, S, F) {
              if (S.image.length !== 6) return;
              let l = O(U, S),
                R = S.source;
              B.bindTexture(Q.TEXTURE_CUBE_MAP, U.__webglTexture, Q.TEXTURE0 + F);
              let p = g.get(R);
              if (R.version !== p.__version || l === !0) {
                B.activeTexture(Q.TEXTURE0 + F);
                let K = uA.getPrimaries(uA.workingColorSpace),
                  N = S.colorSpace === gC ? null : uA.getPrimaries(S.colorSpace),
                  AA = S.colorSpace === gC || K === N ? Q.NONE : Q.BROWSER_DEFAULT_WEBGL;
                (Q.pixelStorei(Q.UNPACK_FLIP_Y_WEBGL, S.flipY),
                  Q.pixelStorei(Q.UNPACK_PREMULTIPLY_ALPHA_WEBGL, S.premultiplyAlpha),
                  Q.pixelStorei(Q.UNPACK_ALIGNMENT, S.unpackAlignment),
                  Q.pixelStorei(Q.UNPACK_COLORSPACE_CONVERSION_WEBGL, AA));
                let DA = S.isCompressedTexture || S.image[0].isCompressedTexture,
                  BA = S.image[0] && S.image[0].isDataTexture,
                  kA = [];
                for (let PA = 0; PA < 6; PA++)
                  ((kA[PA] = DA || BA ? (BA ? S.image[PA].image : S.image[PA]) : h(S.image[PA], !0, C.maxCubemapSize)),
                    (kA[PA] = vA(S, kA[PA])));
                let hA = kA[0],
                  eA = E.convert(S.format, S.colorSpace),
                  yA = E.convert(S.type),
                  zA = o(S.internalFormat, eA, yA, S.colorSpace),
                  HA = S.isVideoTexture !== !0,
                  sA = p.__version === void 0 || l === !0,
                  rA = R.dataReady,
                  mA,
                  tB = a(S, hA);
                if ((u(Q.TEXTURE_CUBE_MAP, S), DA)) {
                  HA && sA && B.texStorage2D(Q.TEXTURE_CUBE_MAP, tB, zA, hA.width, hA.height);
                  for (let PA = 0; PA < 6; PA++) {
                    mA = kA[PA].mipmaps;
                    for (let pA = 0; pA < mA.length; pA++) {
                      let KA = mA[pA];
                      S.format !== KB
                        ? eA !== null
                          ? HA
                            ? rA &&
                              B.compressedTexSubImage2D(
                                Q.TEXTURE_CUBE_MAP_POSITIVE_X + PA,
                                pA,
                                0,
                                0,
                                KA.width,
                                KA.height,
                                eA,
                                KA.data,
                              )
                            : B.compressedTexImage2D(
                                Q.TEXTURE_CUBE_MAP_POSITIVE_X + PA,
                                pA,
                                zA,
                                KA.width,
                                KA.height,
                                0,
                                KA.data,
                              )
                          : console.warn(
                              "THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()",
                            )
                        : HA
                          ? rA &&
                            B.texSubImage2D(
                              Q.TEXTURE_CUBE_MAP_POSITIVE_X + PA,
                              pA,
                              0,
                              0,
                              KA.width,
                              KA.height,
                              eA,
                              yA,
                              KA.data,
                            )
                          : B.texImage2D(
                              Q.TEXTURE_CUBE_MAP_POSITIVE_X + PA,
                              pA,
                              zA,
                              KA.width,
                              KA.height,
                              0,
                              eA,
                              yA,
                              KA.data,
                            );
                    }
                  }
                } else {
                  if (((mA = S.mipmaps), HA && sA)) {
                    mA.length > 0 && tB++;
                    let PA = fA(kA[0]);
                    B.texStorage2D(Q.TEXTURE_CUBE_MAP, tB, zA, PA.width, PA.height);
                  }
                  for (let PA = 0; PA < 6; PA++)
                    if (BA) {
                      HA
                        ? rA &&
                          B.texSubImage2D(
                            Q.TEXTURE_CUBE_MAP_POSITIVE_X + PA,
                            0,
                            0,
                            0,
                            kA[PA].width,
                            kA[PA].height,
                            eA,
                            yA,
                            kA[PA].data,
                          )
                        : B.texImage2D(
                            Q.TEXTURE_CUBE_MAP_POSITIVE_X + PA,
                            0,
                            zA,
                            kA[PA].width,
                            kA[PA].height,
                            0,
                            eA,
                            yA,
                            kA[PA].data,
                          );
                      for (let pA = 0; pA < mA.length; pA++) {
                        let KA = mA[pA].image[PA].image;
                        HA
                          ? rA &&
                            B.texSubImage2D(
                              Q.TEXTURE_CUBE_MAP_POSITIVE_X + PA,
                              pA + 1,
                              0,
                              0,
                              KA.width,
                              KA.height,
                              eA,
                              yA,
                              KA.data,
                            )
                          : B.texImage2D(
                              Q.TEXTURE_CUBE_MAP_POSITIVE_X + PA,
                              pA + 1,
                              zA,
                              KA.width,
                              KA.height,
                              0,
                              eA,
                              yA,
                              KA.data,
                            );
                      }
                    } else {
                      HA
                        ? rA && B.texSubImage2D(Q.TEXTURE_CUBE_MAP_POSITIVE_X + PA, 0, 0, 0, eA, yA, kA[PA])
                        : B.texImage2D(Q.TEXTURE_CUBE_MAP_POSITIVE_X + PA, 0, zA, eA, yA, kA[PA]);
                      for (let pA = 0; pA < mA.length; pA++) {
                        let KA = mA[pA];
                        HA
                          ? rA &&
                            B.texSubImage2D(Q.TEXTURE_CUBE_MAP_POSITIVE_X + PA, pA + 1, 0, 0, eA, yA, KA.image[PA])
                          : B.texImage2D(Q.TEXTURE_CUBE_MAP_POSITIVE_X + PA, pA + 1, zA, eA, yA, KA.image[PA]);
                      }
                    }
                }
                (t(S) && P(Q.TEXTURE_CUBE_MAP), (p.__version = R.version), S.onUpdate && S.onUpdate(S));
              }
              U.__version = S.version;
            })(y, r, v)
          : B.bindTexture(Q.TEXTURE_CUBE_MAP, y.__webglTexture, Q.TEXTURE0 + v);
      }),
      (this.rebindTextures = function (r, v, y) {
        let U = g.get(r);
        (v !== void 0 && V(U.__webglFramebuffer, r, r.texture, Q.COLOR_ATTACHMENT0, Q.TEXTURE_2D, 0),
          y !== void 0 && YA(r));
      }),
      (this.setupRenderTarget = function (r) {
        let v = r.texture,
          y = g.get(r),
          U = g.get(v);
        r.addEventListener("dispose", f);
        let S = r.textures,
          F = r.isWebGLCubeRenderTarget === !0,
          l = S.length > 1;
        if (
          (l ||
            (U.__webglTexture === void 0 && (U.__webglTexture = Q.createTexture()),
            (U.__version = v.version),
            I.memory.textures++),
          F)
        ) {
          y.__webglFramebuffer = [];
          for (let R = 0; R < 6; R++)
            if (v.mipmaps && v.mipmaps.length > 0) {
              y.__webglFramebuffer[R] = [];
              for (let p = 0; p < v.mipmaps.length; p++) y.__webglFramebuffer[R][p] = Q.createFramebuffer();
            } else y.__webglFramebuffer[R] = Q.createFramebuffer();
        } else {
          if (v.mipmaps && v.mipmaps.length > 0) {
            y.__webglFramebuffer = [];
            for (let R = 0; R < v.mipmaps.length; R++) y.__webglFramebuffer[R] = Q.createFramebuffer();
          } else y.__webglFramebuffer = Q.createFramebuffer();
          if (l)
            for (let R = 0, p = S.length; R < p; R++) {
              let K = g.get(S[R]);
              K.__webglTexture === void 0 && ((K.__webglTexture = Q.createTexture()), I.memory.textures++);
            }
          if (r.samples > 0 && QA(r) === !1) {
            ((y.__webglMultisampledFramebuffer = Q.createFramebuffer()),
              (y.__webglColorRenderbuffer = []),
              B.bindFramebuffer(Q.FRAMEBUFFER, y.__webglMultisampledFramebuffer));
            for (let R = 0; R < S.length; R++) {
              let p = S[R];
              ((y.__webglColorRenderbuffer[R] = Q.createRenderbuffer()),
                Q.bindRenderbuffer(Q.RENDERBUFFER, y.__webglColorRenderbuffer[R]));
              let K = E.convert(p.format, p.colorSpace),
                N = E.convert(p.type),
                AA = o(p.internalFormat, K, N, p.colorSpace, r.isXRRenderTarget === !0),
                DA = EA(r);
              (Q.renderbufferStorageMultisample(Q.RENDERBUFFER, DA, AA, r.width, r.height),
                Q.framebufferRenderbuffer(
                  Q.FRAMEBUFFER,
                  Q.COLOR_ATTACHMENT0 + R,
                  Q.RENDERBUFFER,
                  y.__webglColorRenderbuffer[R],
                ));
            }
            (Q.bindRenderbuffer(Q.RENDERBUFFER, null),
              r.depthBuffer &&
                ((y.__webglDepthRenderbuffer = Q.createRenderbuffer()), GA(y.__webglDepthRenderbuffer, r, !0)),
              B.bindFramebuffer(Q.FRAMEBUFFER, null));
          }
        }
        if (F) {
          (B.bindTexture(Q.TEXTURE_CUBE_MAP, U.__webglTexture), u(Q.TEXTURE_CUBE_MAP, v));
          for (let R = 0; R < 6; R++)
            if (v.mipmaps && v.mipmaps.length > 0)
              for (let p = 0; p < v.mipmaps.length; p++)
                V(y.__webglFramebuffer[R][p], r, v, Q.COLOR_ATTACHMENT0, Q.TEXTURE_CUBE_MAP_POSITIVE_X + R, p);
            else V(y.__webglFramebuffer[R], r, v, Q.COLOR_ATTACHMENT0, Q.TEXTURE_CUBE_MAP_POSITIVE_X + R, 0);
          (t(v) && P(Q.TEXTURE_CUBE_MAP), B.unbindTexture());
        } else if (l) {
          for (let R = 0, p = S.length; R < p; R++) {
            let K = S[R],
              N = g.get(K),
              AA = Q.TEXTURE_2D;
            ((r.isWebGL3DRenderTarget || r.isWebGLArrayRenderTarget) &&
              (AA = r.isWebGL3DRenderTarget ? Q.TEXTURE_3D : Q.TEXTURE_2D_ARRAY),
              B.bindTexture(AA, N.__webglTexture),
              u(AA, K),
              V(y.__webglFramebuffer, r, K, Q.COLOR_ATTACHMENT0 + R, AA, 0),
              t(K) && P(AA));
          }
          B.unbindTexture();
        } else {
          let R = Q.TEXTURE_2D;
          if (
            ((r.isWebGL3DRenderTarget || r.isWebGLArrayRenderTarget) &&
              (R = r.isWebGL3DRenderTarget ? Q.TEXTURE_3D : Q.TEXTURE_2D_ARRAY),
            B.bindTexture(R, U.__webglTexture),
            u(R, v),
            v.mipmaps && v.mipmaps.length > 0)
          )
            for (let p = 0; p < v.mipmaps.length; p++) V(y.__webglFramebuffer[p], r, v, Q.COLOR_ATTACHMENT0, R, p);
          else V(y.__webglFramebuffer, r, v, Q.COLOR_ATTACHMENT0, R, 0);
          (t(v) && P(R), B.unbindTexture());
        }
        r.depthBuffer && YA(r);
      }),
      (this.updateRenderTargetMipmap = function (r) {
        let v = r.textures;
        for (let y = 0, U = v.length; y < U; y++) {
          let S = v[y];
          if (t(S)) {
            let F = J(r),
              l = g.get(S).__webglTexture;
            (B.bindTexture(F, l), P(F), B.unbindTexture());
          }
        }
      }),
      (this.updateMultisampleRenderTarget = function (r) {
        if (r.samples > 0) {
          if (QA(r) === !1) {
            let v = r.textures,
              y = r.width,
              U = r.height,
              S = Q.COLOR_BUFFER_BIT,
              F = r.stencilBuffer ? Q.DEPTH_STENCIL_ATTACHMENT : Q.DEPTH_ATTACHMENT,
              l = g.get(r),
              R = v.length > 1;
            if (R)
              for (let K = 0; K < v.length; K++)
                (B.bindFramebuffer(Q.FRAMEBUFFER, l.__webglMultisampledFramebuffer),
                  Q.framebufferRenderbuffer(Q.FRAMEBUFFER, Q.COLOR_ATTACHMENT0 + K, Q.RENDERBUFFER, null),
                  B.bindFramebuffer(Q.FRAMEBUFFER, l.__webglFramebuffer),
                  Q.framebufferTexture2D(Q.DRAW_FRAMEBUFFER, Q.COLOR_ATTACHMENT0 + K, Q.TEXTURE_2D, null, 0));
            B.bindFramebuffer(Q.READ_FRAMEBUFFER, l.__webglMultisampledFramebuffer);
            let p = r.texture.mipmaps;
            p && p.length > 0
              ? B.bindFramebuffer(Q.DRAW_FRAMEBUFFER, l.__webglFramebuffer[0])
              : B.bindFramebuffer(Q.DRAW_FRAMEBUFFER, l.__webglFramebuffer);
            for (let K = 0; K < v.length; K++) {
              if (
                (r.resolveDepthBuffer &&
                  (r.depthBuffer && (S |= Q.DEPTH_BUFFER_BIT),
                  r.stencilBuffer && r.resolveStencilBuffer && (S |= Q.STENCIL_BUFFER_BIT)),
                R)
              ) {
                Q.framebufferRenderbuffer(
                  Q.READ_FRAMEBUFFER,
                  Q.COLOR_ATTACHMENT0,
                  Q.RENDERBUFFER,
                  l.__webglColorRenderbuffer[K],
                );
                let N = g.get(v[K]).__webglTexture;
                Q.framebufferTexture2D(Q.DRAW_FRAMEBUFFER, Q.COLOR_ATTACHMENT0, Q.TEXTURE_2D, N, 0);
              }
              (Q.blitFramebuffer(0, 0, y, U, 0, 0, y, U, S, Q.NEAREST),
                s === !0 &&
                  ((SA.length = 0),
                  (_.length = 0),
                  SA.push(Q.COLOR_ATTACHMENT0 + K),
                  r.depthBuffer &&
                    r.resolveDepthBuffer === !1 &&
                    (SA.push(F), _.push(F), Q.invalidateFramebuffer(Q.DRAW_FRAMEBUFFER, _)),
                  Q.invalidateFramebuffer(Q.READ_FRAMEBUFFER, SA)));
            }
            if ((B.bindFramebuffer(Q.READ_FRAMEBUFFER, null), B.bindFramebuffer(Q.DRAW_FRAMEBUFFER, null), R))
              for (let K = 0; K < v.length; K++) {
                (B.bindFramebuffer(Q.FRAMEBUFFER, l.__webglMultisampledFramebuffer),
                  Q.framebufferRenderbuffer(
                    Q.FRAMEBUFFER,
                    Q.COLOR_ATTACHMENT0 + K,
                    Q.RENDERBUFFER,
                    l.__webglColorRenderbuffer[K],
                  ));
                let N = g.get(v[K]).__webglTexture;
                (B.bindFramebuffer(Q.FRAMEBUFFER, l.__webglFramebuffer),
                  Q.framebufferTexture2D(Q.DRAW_FRAMEBUFFER, Q.COLOR_ATTACHMENT0 + K, Q.TEXTURE_2D, N, 0));
              }
            B.bindFramebuffer(Q.DRAW_FRAMEBUFFER, l.__webglMultisampledFramebuffer);
          } else if (r.depthBuffer && r.resolveDepthBuffer === !1 && s) {
            let v = r.stencilBuffer ? Q.DEPTH_STENCIL_ATTACHMENT : Q.DEPTH_ATTACHMENT;
            Q.invalidateFramebuffer(Q.DRAW_FRAMEBUFFER, [v]);
          }
        }
      }),
      (this.setupDepthRenderbuffer = YA),
      (this.setupFrameBufferTexture = V),
      (this.useMultisampledRTT = QA));
  }
  function st(Q, A) {
    return {
      convert: function (B, g = gC) {
        let C,
          E = uA.getTransfer(g);
        if (B === eg) return Q.UNSIGNED_BYTE;
        if (B === bI) return Q.UNSIGNED_SHORT_4_4_4_4;
        if (B === jI) return Q.UNSIGNED_SHORT_5_5_5_1;
        if (B === _w) return Q.UNSIGNED_INT_5_9_9_9_REV;
        if (B === $w) return Q.UNSIGNED_INT_10F_11F_11F_REV;
        if (B === dw) return Q.BYTE;
        if (B === Xw) return Q.SHORT;
        if (B === AQ) return Q.UNSIGNED_SHORT;
        if (B === fI) return Q.INT;
        if (B === BC) return Q.UNSIGNED_INT;
        if (B === yB) return Q.FLOAT;
        if (B === BQ) return Q.HALF_FLOAT;
        if (B === ZM) return Q.ALPHA;
        if (B === xM) return Q.RGB;
        if (B === KB) return Q.RGBA;
        if (B === AE) return Q.DEPTH_COMPONENT;
        if (B === BE) return Q.DEPTH_STENCIL;
        if (B === lI) return Q.RED;
        if (B === TI) return Q.RED_INTEGER;
        if (B === uM) return Q.RG;
        if (B === AD) return Q.RG_INTEGER;
        if (B === BD) return Q.RGBA_INTEGER;
        if (B === mI || B === yI || B === KI || B === NI)
          if (E === OA) {
            if (((C = A.get("WEBGL_compressed_texture_s3tc_srgb")), C === null)) return null;
            if (B === mI) return C.COMPRESSED_SRGB_S3TC_DXT1_EXT;
            if (B === yI) return C.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;
            if (B === KI) return C.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;
            if (B === NI) return C.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT;
          } else {
            if (((C = A.get("WEBGL_compressed_texture_s3tc")), C === null)) return null;
            if (B === mI) return C.COMPRESSED_RGB_S3TC_DXT1_EXT;
            if (B === yI) return C.COMPRESSED_RGBA_S3TC_DXT1_EXT;
            if (B === KI) return C.COMPRESSED_RGBA_S3TC_DXT3_EXT;
            if (B === NI) return C.COMPRESSED_RGBA_S3TC_DXT5_EXT;
          }
        if (B === gD || B === CD || B === QD || B === ED) {
          if (((C = A.get("WEBGL_compressed_texture_pvrtc")), C === null)) return null;
          if (B === gD) return C.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;
          if (B === CD) return C.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;
          if (B === QD) return C.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;
          if (B === ED) return C.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG;
        }
        if (B === ID || B === wD || B === DD) {
          if (((C = A.get("WEBGL_compressed_texture_etc")), C === null)) return null;
          if (B === ID || B === wD) return E === OA ? C.COMPRESSED_SRGB8_ETC2 : C.COMPRESSED_RGB8_ETC2;
          if (B === DD) return E === OA ? C.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC : C.COMPRESSED_RGBA8_ETC2_EAC;
        }
        if (
          B === sD ||
          B === MD ||
          B === GD ||
          B === YD ||
          B === kD ||
          B === tD ||
          B === iD ||
          B === PD ||
          B === hD ||
          B === JD ||
          B === oD ||
          B === SD ||
          B === eD ||
          B === vD
        ) {
          if (((C = A.get("WEBGL_compressed_texture_astc")), C === null)) return null;
          if (B === sD) return E === OA ? C.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR : C.COMPRESSED_RGBA_ASTC_4x4_KHR;
          if (B === MD) return E === OA ? C.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR : C.COMPRESSED_RGBA_ASTC_5x4_KHR;
          if (B === GD) return E === OA ? C.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR : C.COMPRESSED_RGBA_ASTC_5x5_KHR;
          if (B === YD) return E === OA ? C.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR : C.COMPRESSED_RGBA_ASTC_6x5_KHR;
          if (B === kD) return E === OA ? C.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR : C.COMPRESSED_RGBA_ASTC_6x6_KHR;
          if (B === tD) return E === OA ? C.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR : C.COMPRESSED_RGBA_ASTC_8x5_KHR;
          if (B === iD) return E === OA ? C.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR : C.COMPRESSED_RGBA_ASTC_8x6_KHR;
          if (B === PD) return E === OA ? C.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR : C.COMPRESSED_RGBA_ASTC_8x8_KHR;
          if (B === hD) return E === OA ? C.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR : C.COMPRESSED_RGBA_ASTC_10x5_KHR;
          if (B === JD) return E === OA ? C.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR : C.COMPRESSED_RGBA_ASTC_10x6_KHR;
          if (B === oD) return E === OA ? C.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR : C.COMPRESSED_RGBA_ASTC_10x8_KHR;
          if (B === SD) return E === OA ? C.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR : C.COMPRESSED_RGBA_ASTC_10x10_KHR;
          if (B === eD) return E === OA ? C.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR : C.COMPRESSED_RGBA_ASTC_12x10_KHR;
          if (B === vD) return E === OA ? C.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR : C.COMPRESSED_RGBA_ASTC_12x12_KHR;
        }
        if (B === rD || B === nD || B === FD) {
          if (((C = A.get("EXT_texture_compression_bptc")), C === null)) return null;
          if (B === rD) return E === OA ? C.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT : C.COMPRESSED_RGBA_BPTC_UNORM_EXT;
          if (B === nD) return C.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;
          if (B === FD) return C.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT;
        }
        if (B === aD || B === cD || B === LD || B === RD) {
          if (((C = A.get("EXT_texture_compression_rgtc")), C === null)) return null;
          if (B === aD) return C.COMPRESSED_RED_RGTC1_EXT;
          if (B === cD) return C.COMPRESSED_SIGNED_RED_RGTC1_EXT;
          if (B === LD) return C.COMPRESSED_RED_GREEN_RGTC2_EXT;
          if (B === RD) return C.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT;
        }
        return B === gQ ? Q.UNSIGNED_INT_24_8 : Q[B] !== void 0 ? Q[B] : null;
      },
    };
  }
  var dD = class {
      constructor() {
        ((this.texture = null), (this.mesh = null), (this.depthNear = 0), (this.depthFar = 0));
      }
      init(A, B) {
        if (this.texture === null) {
          let g = new yQ(A.texture);
          ((A.depthNear === B.depthNear && A.depthFar === B.depthFar) ||
            ((this.depthNear = A.depthNear), (this.depthFar = A.depthFar)),
            (this.texture = g));
        }
      }
      getMesh(A) {
        if (this.texture !== null && this.mesh === null) {
          let B = A.cameras[0].viewport,
            g = new JB({
              vertexShader: `
void main() {

	gl_Position = vec4( position, 1.0 );

}`,
              fragmentShader: `
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,
              uniforms: {
                depthColor: { value: this.texture },
                depthWidth: { value: B.z },
                depthHeight: { value: B.w },
              },
            });
          this.mesh = new DB(new bg(20, 20), g);
        }
        return this.mesh;
      }
      reset() {
        ((this.texture = null), (this.mesh = null));
      }
      getDepthTexture() {
        return this.texture;
      }
    },
    XD = class extends Jg {
      constructor(A, B) {
        super();
        let g = this,
          C = null,
          E = 1,
          I = null,
          w = "local-floor",
          s = 1,
          D = null,
          M = null,
          G = null,
          Y = null,
          k = null,
          i = null,
          h = typeof XRWebGLBinding < "u",
          t = new dD(),
          P = {},
          J = B.getContextAttributes(),
          o = null,
          e = null,
          a = [],
          L = [],
          f = new CA(),
          m = null,
          b = new aB();
        b.viewport = new VA();
        let Z = new aB();
        Z.viewport = new VA();
        let x = [b, Z],
          T = new SI(),
          q = null,
          u = null;
        function O(_) {
          let EA = L.indexOf(_.inputSource);
          if (EA === -1) return;
          let QA = a[EA];
          QA !== void 0 &&
            (QA.update(_.inputSource, _.frame, D || I), QA.dispatchEvent({ type: _.type, data: _.inputSource }));
        }
        function d() {
          (C.removeEventListener("select", O),
            C.removeEventListener("selectstart", O),
            C.removeEventListener("selectend", O),
            C.removeEventListener("squeeze", O),
            C.removeEventListener("squeezestart", O),
            C.removeEventListener("squeezeend", O),
            C.removeEventListener("end", d),
            C.removeEventListener("inputsourceschange", gA));
          for (let _ = 0; _ < a.length; _++) {
            let EA = L[_];
            EA !== null && ((L[_] = null), a[_].disconnect(EA));
          }
          ((q = null), (u = null), t.reset());
          for (let _ in P) delete P[_];
          (A.setRenderTarget(o),
            (k = null),
            (Y = null),
            (G = null),
            (C = null),
            (e = null),
            SA.stop(),
            (g.isPresenting = !1),
            A.setPixelRatio(m),
            A.setSize(f.width, f.height, !1),
            g.dispatchEvent({ type: "sessionend" }));
        }
        function gA(_) {
          for (let EA = 0; EA < _.removed.length; EA++) {
            let QA = _.removed[EA],
              vA = L.indexOf(QA);
            vA >= 0 && ((L[vA] = null), a[vA].disconnect(QA));
          }
          for (let EA = 0; EA < _.added.length; EA++) {
            let QA = _.added[EA],
              vA = L.indexOf(QA);
            if (vA === -1) {
              for (let r = 0; r < a.length; r++) {
                if (r >= L.length) {
                  (L.push(QA), (vA = r));
                  break;
                }
                if (L[r] === null) {
                  ((L[r] = QA), (vA = r));
                  break;
                }
              }
              if (vA === -1) break;
            }
            let fA = a[vA];
            fA && fA.connect(QA);
          }
        }
        ((this.cameraAutoUpdate = !0),
          (this.enabled = !1),
          (this.isPresenting = !1),
          (this.getController = function (_) {
            let EA = a[_];
            return (EA === void 0 && ((EA = new UC()), (a[_] = EA)), EA.getTargetRaySpace());
          }),
          (this.getControllerGrip = function (_) {
            let EA = a[_];
            return (EA === void 0 && ((EA = new UC()), (a[_] = EA)), EA.getGripSpace());
          }),
          (this.getHand = function (_) {
            let EA = a[_];
            return (EA === void 0 && ((EA = new UC()), (a[_] = EA)), EA.getHandSpace());
          }),
          (this.setFramebufferScaleFactor = function (_) {
            ((E = _),
              g.isPresenting === !0 &&
                console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting."));
          }),
          (this.setReferenceSpaceType = function (_) {
            ((w = _),
              g.isPresenting === !0 &&
                console.warn("THREE.WebXRManager: Cannot change reference space type while presenting."));
          }),
          (this.getReferenceSpace = function () {
            return D || I;
          }),
          (this.setReferenceSpace = function (_) {
            D = _;
          }),
          (this.getBaseLayer = function () {
            return Y !== null ? Y : k;
          }),
          (this.getBinding = function () {
            return (G === null && h && (G = new XRWebGLBinding(C, B)), G);
          }),
          (this.getFrame = function () {
            return i;
          }),
          (this.getSession = function () {
            return C;
          }),
          (this.setSession = async function (_) {
            if (((C = _), C !== null)) {
              if (
                ((o = A.getRenderTarget()),
                C.addEventListener("select", O),
                C.addEventListener("selectstart", O),
                C.addEventListener("selectend", O),
                C.addEventListener("squeeze", O),
                C.addEventListener("squeezestart", O),
                C.addEventListener("squeezeend", O),
                C.addEventListener("end", d),
                C.addEventListener("inputsourceschange", gA),
                J.xrCompatible !== !0 && (await B.makeXRCompatible()),
                (m = A.getPixelRatio()),
                A.getSize(f),
                h && "createProjectionLayer" in XRWebGLBinding.prototype)
              ) {
                let EA = null,
                  QA = null,
                  vA = null;
                J.depth &&
                  ((vA = J.stencil ? B.DEPTH24_STENCIL8 : B.DEPTH_COMPONENT24),
                  (EA = J.stencil ? BE : AE),
                  (QA = J.stencil ? gQ : BC));
                let fA = { colorFormat: B.RGBA8, depthFormat: vA, scaleFactor: E };
                ((G = this.getBinding()),
                  (Y = G.createProjectionLayer(fA)),
                  C.updateRenderState({ layers: [Y] }),
                  A.setPixelRatio(1),
                  A.setSize(Y.textureWidth, Y.textureHeight, !1),
                  (e = new Cg(Y.textureWidth, Y.textureHeight, {
                    format: KB,
                    type: eg,
                    depthTexture: new mQ(
                      Y.textureWidth,
                      Y.textureHeight,
                      QA,
                      void 0,
                      void 0,
                      void 0,
                      void 0,
                      void 0,
                      void 0,
                      EA,
                    ),
                    stencilBuffer: J.stencil,
                    colorSpace: A.outputColorSpace,
                    samples: J.antialias ? 4 : 0,
                    resolveDepthBuffer: Y.ignoreDepthValues === !1,
                    resolveStencilBuffer: Y.ignoreDepthValues === !1,
                  })));
              } else {
                let EA = {
                  antialias: J.antialias,
                  alpha: !0,
                  depth: J.depth,
                  stencil: J.stencil,
                  framebufferScaleFactor: E,
                };
                ((k = new XRWebGLLayer(C, B, EA)),
                  C.updateRenderState({ baseLayer: k }),
                  A.setPixelRatio(1),
                  A.setSize(k.framebufferWidth, k.framebufferHeight, !1),
                  (e = new Cg(k.framebufferWidth, k.framebufferHeight, {
                    format: KB,
                    type: eg,
                    colorSpace: A.outputColorSpace,
                    stencilBuffer: J.stencil,
                    resolveDepthBuffer: k.ignoreDepthValues === !1,
                    resolveStencilBuffer: k.ignoreDepthValues === !1,
                  })));
              }
              ((e.isXRRenderTarget = !0),
                this.setFoveation(s),
                (D = null),
                (I = await C.requestReferenceSpace(w)),
                SA.setContext(C),
                SA.start(),
                (g.isPresenting = !0),
                g.dispatchEvent({ type: "sessionstart" }));
            }
          }),
          (this.getEnvironmentBlendMode = function () {
            if (C !== null) return C.environmentBlendMode;
          }),
          (this.getDepthTexture = function () {
            return t.getDepthTexture();
          }));
        let V = new c(),
          GA = new c();
        function JA(_, EA) {
          (EA === null ? _.matrixWorld.copy(_.matrix) : _.matrixWorld.multiplyMatrices(EA.matrixWorld, _.matrix),
            _.matrixWorldInverse.copy(_.matrixWorld).invert());
        }
        ((this.updateCamera = function (_) {
          if (C === null) return;
          let EA = _.near,
            QA = _.far;
          (t.texture !== null && (t.depthNear > 0 && (EA = t.depthNear), t.depthFar > 0 && (QA = t.depthFar)),
            (T.near = Z.near = b.near = EA),
            (T.far = Z.far = b.far = QA),
            (q === T.near && u === T.far) ||
              (C.updateRenderState({ depthNear: T.near, depthFar: T.far }), (q = T.near), (u = T.far)),
            (T.layers.mask = 6 | _.layers.mask),
            (b.layers.mask = 3 & T.layers.mask),
            (Z.layers.mask = 5 & T.layers.mask));
          let vA = _.parent,
            fA = T.cameras;
          JA(T, vA);
          for (let r = 0; r < fA.length; r++) JA(fA[r], vA);
          (fA.length === 2
            ? (function (r, v, y) {
                (V.setFromMatrixPosition(v.matrixWorld), GA.setFromMatrixPosition(y.matrixWorld));
                let U = V.distanceTo(GA),
                  S = v.projectionMatrix.elements,
                  F = y.projectionMatrix.elements,
                  l = S[14] / (S[10] - 1),
                  R = S[14] / (S[10] + 1),
                  p = (S[9] + 1) / S[5],
                  K = (S[9] - 1) / S[5],
                  N = (S[8] - 1) / S[0],
                  AA = (F[8] + 1) / F[0],
                  DA = l * N,
                  BA = l * AA,
                  kA = U / (-N + AA),
                  hA = kA * -N;
                if (
                  (v.matrixWorld.decompose(r.position, r.quaternion, r.scale),
                  r.translateX(hA),
                  r.translateZ(kA),
                  r.matrixWorld.compose(r.position, r.quaternion, r.scale),
                  r.matrixWorldInverse.copy(r.matrixWorld).invert(),
                  S[10] === -1)
                )
                  (r.projectionMatrix.copy(v.projectionMatrix),
                    r.projectionMatrixInverse.copy(v.projectionMatrixInverse));
                else {
                  let eA = l + kA,
                    yA = R + kA,
                    zA = DA - hA,
                    HA = BA + (U - hA),
                    sA = ((p * R) / yA) * eA,
                    rA = ((K * R) / yA) * eA;
                  (r.projectionMatrix.makePerspective(zA, HA, sA, rA, eA, yA),
                    r.projectionMatrixInverse.copy(r.projectionMatrix).invert());
                }
              })(T, b, Z)
            : T.projectionMatrix.copy(b.projectionMatrix),
            (function (r, v, y) {
              (y === null
                ? r.matrix.copy(v.matrixWorld)
                : (r.matrix.copy(y.matrixWorld), r.matrix.invert(), r.matrix.multiply(v.matrixWorld)),
                r.matrix.decompose(r.position, r.quaternion, r.scale),
                r.updateMatrixWorld(!0),
                r.projectionMatrix.copy(v.projectionMatrix),
                r.projectionMatrixInverse.copy(v.projectionMatrixInverse),
                r.isPerspectiveCamera &&
                  ((r.fov = 2 * qE * Math.atan(1 / r.projectionMatrix.elements[5])), (r.zoom = 1)));
            })(_, T, vA));
        }),
          (this.getCamera = function () {
            return T;
          }),
          (this.getFoveation = function () {
            if (Y !== null || k !== null) return s;
          }),
          (this.setFoveation = function (_) {
            ((s = _),
              Y !== null && (Y.fixedFoveation = _),
              k !== null && k.fixedFoveation !== void 0 && (k.fixedFoveation = _));
          }),
          (this.hasDepthSensing = function () {
            return t.texture !== null;
          }),
          (this.getDepthSensingMesh = function () {
            return t.getMesh(T);
          }),
          (this.getCameraTexture = function (_) {
            return P[_];
          }));
        let YA = null,
          SA = new UG();
        (SA.setAnimationLoop(function (_, EA) {
          if (((M = EA.getViewerPose(D || I)), (i = EA), M !== null)) {
            let QA = M.views;
            k !== null && (A.setRenderTargetFramebuffer(e, k.framebuffer), A.setRenderTarget(e));
            let vA = !1;
            QA.length !== T.cameras.length && ((T.cameras.length = 0), (vA = !0));
            for (let r = 0; r < QA.length; r++) {
              let v = QA[r],
                y = null;
              if (k !== null) y = k.getViewport(v);
              else {
                let S = G.getViewSubImage(Y, v);
                ((y = S.viewport),
                  r === 0 &&
                    (A.setRenderTargetTextures(e, S.colorTexture, S.depthStencilTexture), A.setRenderTarget(e)));
              }
              let U = x[r];
              (U === void 0 && ((U = new aB()), U.layers.enable(r), (U.viewport = new VA()), (x[r] = U)),
                U.matrix.fromArray(v.transform.matrix),
                U.matrix.decompose(U.position, U.quaternion, U.scale),
                U.projectionMatrix.fromArray(v.projectionMatrix),
                U.projectionMatrixInverse.copy(U.projectionMatrix).invert(),
                U.viewport.set(y.x, y.y, y.width, y.height),
                r === 0 && (T.matrix.copy(U.matrix), T.matrix.decompose(T.position, T.quaternion, T.scale)),
                vA === !0 && T.cameras.push(U));
            }
            let fA = C.enabledFeatures;
            if (fA && fA.includes("depth-sensing") && C.depthUsage == "gpu-optimized" && h) {
              G = g.getBinding();
              let r = G.getDepthInformation(QA[0]);
              r && r.isValid && r.texture && t.init(r, C.renderState);
            }
            if (fA && fA.includes("camera-access") && h) {
              (A.state.unbindTexture(), (G = g.getBinding()));
              for (let r = 0; r < QA.length; r++) {
                let v = QA[r].camera;
                if (v) {
                  let y = P[v];
                  y || ((y = new yQ()), (P[v] = y));
                  let U = G.getCameraImage(v);
                  y.sourceTexture = U;
                }
              }
            }
          }
          for (let QA = 0; QA < a.length; QA++) {
            let vA = L[QA],
              fA = a[QA];
            vA !== null && fA !== void 0 && fA.update(vA, EA, D || I);
          }
          (YA && YA(_, EA), EA.detectedPlanes && g.dispatchEvent({ type: "planesdetected", data: EA }), (i = null));
        }),
          (this.setAnimationLoop = function (_) {
            YA = _;
          }),
          (this.dispose = function () {}));
      }
    },
    IC = new mB(),
    Mt = new nA();
  function Gt(Q, A) {
    function B(C, E) {
      (C.matrixAutoUpdate === !0 && C.updateMatrix(), E.value.copy(C.matrix));
    }
    function g(C, E) {
      ((C.opacity.value = E.opacity),
        E.color && C.diffuse.value.copy(E.color),
        E.emissive && C.emissive.value.copy(E.emissive).multiplyScalar(E.emissiveIntensity),
        E.map && ((C.map.value = E.map), B(E.map, C.mapTransform)),
        E.alphaMap && ((C.alphaMap.value = E.alphaMap), B(E.alphaMap, C.alphaMapTransform)),
        E.bumpMap &&
          ((C.bumpMap.value = E.bumpMap),
          B(E.bumpMap, C.bumpMapTransform),
          (C.bumpScale.value = E.bumpScale),
          E.side === oB && (C.bumpScale.value *= -1)),
        E.normalMap &&
          ((C.normalMap.value = E.normalMap),
          B(E.normalMap, C.normalMapTransform),
          C.normalScale.value.copy(E.normalScale),
          E.side === oB && C.normalScale.value.negate()),
        E.displacementMap &&
          ((C.displacementMap.value = E.displacementMap),
          B(E.displacementMap, C.displacementMapTransform),
          (C.displacementScale.value = E.displacementScale),
          (C.displacementBias.value = E.displacementBias)),
        E.emissiveMap && ((C.emissiveMap.value = E.emissiveMap), B(E.emissiveMap, C.emissiveMapTransform)),
        E.specularMap && ((C.specularMap.value = E.specularMap), B(E.specularMap, C.specularMapTransform)),
        E.alphaTest > 0 && (C.alphaTest.value = E.alphaTest));
      let I = A.get(E),
        w = I.envMap,
        s = I.envMapRotation;
      (w &&
        ((C.envMap.value = w),
        IC.copy(s),
        (IC.x *= -1),
        (IC.y *= -1),
        (IC.z *= -1),
        w.isCubeTexture && w.isRenderTargetTexture === !1 && ((IC.y *= -1), (IC.z *= -1)),
        C.envMapRotation.value.setFromMatrix4(Mt.makeRotationFromEuler(IC)),
        (C.flipEnvMap.value = w.isCubeTexture && w.isRenderTargetTexture === !1 ? -1 : 1),
        (C.reflectivity.value = E.reflectivity),
        (C.ior.value = E.ior),
        (C.refractionRatio.value = E.refractionRatio)),
        E.lightMap &&
          ((C.lightMap.value = E.lightMap),
          (C.lightMapIntensity.value = E.lightMapIntensity),
          B(E.lightMap, C.lightMapTransform)),
        E.aoMap &&
          ((C.aoMap.value = E.aoMap), (C.aoMapIntensity.value = E.aoMapIntensity), B(E.aoMap, C.aoMapTransform)));
    }
    return {
      refreshFogUniforms: function (C, E) {
        (E.color.getRGB(C.fogColor.value, lD(Q)),
          E.isFog
            ? ((C.fogNear.value = E.near), (C.fogFar.value = E.far))
            : E.isFogExp2 && (C.fogDensity.value = E.density));
      },
      refreshMaterialUniforms: function (C, E, I, w, s) {
        E.isMeshBasicMaterial || E.isMeshLambertMaterial
          ? g(C, E)
          : E.isMeshToonMaterial
            ? (g(C, E),
              (function (D, M) {
                M.gradientMap && (D.gradientMap.value = M.gradientMap);
              })(C, E))
            : E.isMeshPhongMaterial
              ? (g(C, E),
                (function (D, M) {
                  (D.specular.value.copy(M.specular), (D.shininess.value = Math.max(M.shininess, 1e-4)));
                })(C, E))
              : E.isMeshStandardMaterial
                ? (g(C, E),
                  (function (D, M) {
                    ((D.metalness.value = M.metalness),
                      M.metalnessMap &&
                        ((D.metalnessMap.value = M.metalnessMap), B(M.metalnessMap, D.metalnessMapTransform)),
                      (D.roughness.value = M.roughness),
                      M.roughnessMap &&
                        ((D.roughnessMap.value = M.roughnessMap), B(M.roughnessMap, D.roughnessMapTransform)),
                      M.envMap && (D.envMapIntensity.value = M.envMapIntensity));
                  })(C, E),
                  E.isMeshPhysicalMaterial &&
                    (function (D, M, G) {
                      ((D.ior.value = M.ior),
                        M.sheen > 0 &&
                          (D.sheenColor.value.copy(M.sheenColor).multiplyScalar(M.sheen),
                          (D.sheenRoughness.value = M.sheenRoughness),
                          M.sheenColorMap &&
                            ((D.sheenColorMap.value = M.sheenColorMap), B(M.sheenColorMap, D.sheenColorMapTransform)),
                          M.sheenRoughnessMap &&
                            ((D.sheenRoughnessMap.value = M.sheenRoughnessMap),
                            B(M.sheenRoughnessMap, D.sheenRoughnessMapTransform))),
                        M.clearcoat > 0 &&
                          ((D.clearcoat.value = M.clearcoat),
                          (D.clearcoatRoughness.value = M.clearcoatRoughness),
                          M.clearcoatMap &&
                            ((D.clearcoatMap.value = M.clearcoatMap), B(M.clearcoatMap, D.clearcoatMapTransform)),
                          M.clearcoatRoughnessMap &&
                            ((D.clearcoatRoughnessMap.value = M.clearcoatRoughnessMap),
                            B(M.clearcoatRoughnessMap, D.clearcoatRoughnessMapTransform)),
                          M.clearcoatNormalMap &&
                            ((D.clearcoatNormalMap.value = M.clearcoatNormalMap),
                            B(M.clearcoatNormalMap, D.clearcoatNormalMapTransform),
                            D.clearcoatNormalScale.value.copy(M.clearcoatNormalScale),
                            M.side === oB && D.clearcoatNormalScale.value.negate())),
                        M.dispersion > 0 && (D.dispersion.value = M.dispersion),
                        M.iridescence > 0 &&
                          ((D.iridescence.value = M.iridescence),
                          (D.iridescenceIOR.value = M.iridescenceIOR),
                          (D.iridescenceThicknessMinimum.value = M.iridescenceThicknessRange[0]),
                          (D.iridescenceThicknessMaximum.value = M.iridescenceThicknessRange[1]),
                          M.iridescenceMap &&
                            ((D.iridescenceMap.value = M.iridescenceMap),
                            B(M.iridescenceMap, D.iridescenceMapTransform)),
                          M.iridescenceThicknessMap &&
                            ((D.iridescenceThicknessMap.value = M.iridescenceThicknessMap),
                            B(M.iridescenceThicknessMap, D.iridescenceThicknessMapTransform))),
                        M.transmission > 0 &&
                          ((D.transmission.value = M.transmission),
                          (D.transmissionSamplerMap.value = G.texture),
                          D.transmissionSamplerSize.value.set(G.width, G.height),
                          M.transmissionMap &&
                            ((D.transmissionMap.value = M.transmissionMap),
                            B(M.transmissionMap, D.transmissionMapTransform)),
                          (D.thickness.value = M.thickness),
                          M.thicknessMap &&
                            ((D.thicknessMap.value = M.thicknessMap), B(M.thicknessMap, D.thicknessMapTransform)),
                          (D.attenuationDistance.value = M.attenuationDistance),
                          D.attenuationColor.value.copy(M.attenuationColor)),
                        M.anisotropy > 0 &&
                          (D.anisotropyVector.value.set(
                            M.anisotropy * Math.cos(M.anisotropyRotation),
                            M.anisotropy * Math.sin(M.anisotropyRotation),
                          ),
                          M.anisotropyMap &&
                            ((D.anisotropyMap.value = M.anisotropyMap), B(M.anisotropyMap, D.anisotropyMapTransform))),
                        (D.specularIntensity.value = M.specularIntensity),
                        D.specularColor.value.copy(M.specularColor),
                        M.specularColorMap &&
                          ((D.specularColorMap.value = M.specularColorMap),
                          B(M.specularColorMap, D.specularColorMapTransform)),
                        M.specularIntensityMap &&
                          ((D.specularIntensityMap.value = M.specularIntensityMap),
                          B(M.specularIntensityMap, D.specularIntensityMapTransform)));
                    })(C, E, s))
                : E.isMeshMatcapMaterial
                  ? (g(C, E),
                    (function (D, M) {
                      M.matcap && (D.matcap.value = M.matcap);
                    })(C, E))
                  : E.isMeshDepthMaterial
                    ? g(C, E)
                    : E.isMeshDistanceMaterial
                      ? (g(C, E),
                        (function (D, M) {
                          let G = A.get(M).light;
                          (D.referencePosition.value.setFromMatrixPosition(G.matrixWorld),
                            (D.nearDistance.value = G.shadow.camera.near),
                            (D.farDistance.value = G.shadow.camera.far));
                        })(C, E))
                      : E.isMeshNormalMaterial
                        ? g(C, E)
                        : E.isLineBasicMaterial
                          ? ((function (D, M) {
                              (D.diffuse.value.copy(M.color),
                                (D.opacity.value = M.opacity),
                                M.map && ((D.map.value = M.map), B(M.map, D.mapTransform)));
                            })(C, E),
                            E.isLineDashedMaterial &&
                              (function (D, M) {
                                ((D.dashSize.value = M.dashSize),
                                  (D.totalSize.value = M.dashSize + M.gapSize),
                                  (D.scale.value = M.scale));
                              })(C, E))
                          : E.isPointsMaterial
                            ? (function (D, M, G, Y) {
                                (D.diffuse.value.copy(M.color),
                                  (D.opacity.value = M.opacity),
                                  (D.size.value = M.size * G),
                                  (D.scale.value = 0.5 * Y),
                                  M.map && ((D.map.value = M.map), B(M.map, D.uvTransform)),
                                  M.alphaMap && ((D.alphaMap.value = M.alphaMap), B(M.alphaMap, D.alphaMapTransform)),
                                  M.alphaTest > 0 && (D.alphaTest.value = M.alphaTest));
                              })(C, E, I, w)
                            : E.isSpriteMaterial
                              ? (function (D, M) {
                                  (D.diffuse.value.copy(M.color),
                                    (D.opacity.value = M.opacity),
                                    (D.rotation.value = M.rotation),
                                    M.map && ((D.map.value = M.map), B(M.map, D.mapTransform)),
                                    M.alphaMap && ((D.alphaMap.value = M.alphaMap), B(M.alphaMap, D.alphaMapTransform)),
                                    M.alphaTest > 0 && (D.alphaTest.value = M.alphaTest));
                                })(C, E)
                              : E.isShadowMaterial
                                ? (C.color.value.copy(E.color), (C.opacity.value = E.opacity))
                                : E.isShaderMaterial && (E.uniformsNeedUpdate = !1);
      },
    };
  }
  function Yt(Q, A, B, g) {
    let C = {},
      E = {},
      I = [],
      w = Q.getParameter(Q.MAX_UNIFORM_BUFFER_BINDINGS);
    function s(G, Y, k, i) {
      let h = G.value,
        t = Y + "_" + k;
      if (i[t] === void 0) return ((i[t] = typeof h == "number" || typeof h == "boolean" ? h : h.clone()), !0);
      {
        let P = i[t];
        if (typeof h == "number" || typeof h == "boolean") {
          if (P !== h) return ((i[t] = h), !0);
        } else if (P.equals(h) === !1) return (P.copy(h), !0);
      }
      return !1;
    }
    function D(G) {
      let Y = { boundary: 0, storage: 0 };
      return (
        typeof G == "number" || typeof G == "boolean"
          ? ((Y.boundary = 4), (Y.storage = 4))
          : G.isVector2
            ? ((Y.boundary = 8), (Y.storage = 8))
            : G.isVector3 || G.isColor
              ? ((Y.boundary = 16), (Y.storage = 12))
              : G.isVector4
                ? ((Y.boundary = 16), (Y.storage = 16))
                : G.isMatrix3
                  ? ((Y.boundary = 48), (Y.storage = 48))
                  : G.isMatrix4
                    ? ((Y.boundary = 64), (Y.storage = 64))
                    : G.isTexture
                      ? console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group.")
                      : console.warn("THREE.WebGLRenderer: Unsupported uniform value type.", G),
        Y
      );
    }
    function M(G) {
      let Y = G.target;
      Y.removeEventListener("dispose", M);
      let k = I.indexOf(Y.__bindingPointIndex);
      (I.splice(k, 1), Q.deleteBuffer(C[Y.id]), delete C[Y.id], delete E[Y.id]);
    }
    return {
      bind: function (G, Y) {
        let k = Y.program;
        g.uniformBlockBinding(G, k);
      },
      update: function (G, Y) {
        let k = C[G.id];
        k === void 0 &&
          ((function (t) {
            let P = t.uniforms,
              J = 0,
              o = 16;
            for (let a = 0, L = P.length; a < L; a++) {
              let f = Array.isArray(P[a]) ? P[a] : [P[a]];
              for (let m = 0, b = f.length; m < b; m++) {
                let Z = f[m],
                  x = Array.isArray(Z.value) ? Z.value : [Z.value];
                for (let T = 0, q = x.length; T < q; T++) {
                  let u = D(x[T]),
                    O = J % o,
                    d = O % u.boundary,
                    gA = O + d;
                  ((J += d),
                    gA !== 0 && o - gA < u.storage && (J += o - gA),
                    (Z.__data = new Float32Array(u.storage / Float32Array.BYTES_PER_ELEMENT)),
                    (Z.__offset = J),
                    (J += u.storage));
                }
              }
            }
            let e = J % o;
            (e > 0 && (J += o - e), (t.__size = J), (t.__cache = {}));
          })(G),
          (k = (function (t) {
            let P = (function () {
              for (let a = 0; a < w; a++) if (I.indexOf(a) === -1) return (I.push(a), a);
              return (
                console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),
                0
              );
            })();
            t.__bindingPointIndex = P;
            let J = Q.createBuffer(),
              o = t.__size,
              e = t.usage;
            return (
              Q.bindBuffer(Q.UNIFORM_BUFFER, J),
              Q.bufferData(Q.UNIFORM_BUFFER, o, e),
              Q.bindBuffer(Q.UNIFORM_BUFFER, null),
              Q.bindBufferBase(Q.UNIFORM_BUFFER, P, J),
              J
            );
          })(G)),
          (C[G.id] = k),
          G.addEventListener("dispose", M));
        let i = Y.program;
        g.updateUBOMapping(G, i);
        let h = A.render.frame;
        E[G.id] !== h &&
          ((function (t) {
            let P = C[t.id],
              J = t.uniforms,
              o = t.__cache;
            Q.bindBuffer(Q.UNIFORM_BUFFER, P);
            for (let e = 0, a = J.length; e < a; e++) {
              let L = Array.isArray(J[e]) ? J[e] : [J[e]];
              for (let f = 0, m = L.length; f < m; f++) {
                let b = L[f];
                if (s(b, e, f, o) === !0) {
                  let Z = b.__offset,
                    x = Array.isArray(b.value) ? b.value : [b.value],
                    T = 0;
                  for (let q = 0; q < x.length; q++) {
                    let u = x[q],
                      O = D(u);
                    typeof u == "number" || typeof u == "boolean"
                      ? ((b.__data[0] = u), Q.bufferSubData(Q.UNIFORM_BUFFER, Z + T, b.__data))
                      : u.isMatrix3
                        ? ((b.__data[0] = u.elements[0]),
                          (b.__data[1] = u.elements[1]),
                          (b.__data[2] = u.elements[2]),
                          (b.__data[3] = 0),
                          (b.__data[4] = u.elements[3]),
                          (b.__data[5] = u.elements[4]),
                          (b.__data[6] = u.elements[5]),
                          (b.__data[7] = 0),
                          (b.__data[8] = u.elements[6]),
                          (b.__data[9] = u.elements[7]),
                          (b.__data[10] = u.elements[8]),
                          (b.__data[11] = 0))
                        : (u.toArray(b.__data, T), (T += O.storage / Float32Array.BYTES_PER_ELEMENT));
                  }
                  Q.bufferSubData(Q.UNIFORM_BUFFER, Z, b.__data);
                }
              }
            }
            Q.bindBuffer(Q.UNIFORM_BUFFER, null);
          })(G),
          (E[G.id] = h));
      },
      dispose: function () {
        for (let G in C) Q.deleteBuffer(C[G]);
        ((I = []), (C = {}), (E = {}));
      },
    };
  }
  var HI = class {
    constructor(A = {}) {
      let {
          canvas: B = $M(),
          context: g = null,
          depth: C = !0,
          stencil: E = !1,
          alpha: I = !1,
          antialias: w = !1,
          premultipliedAlpha: s = !0,
          preserveDrawingBuffer: D = !1,
          powerPreference: M = "default",
          failIfMajorPerformanceCaveat: G = !1,
          reversedDepthBuffer: Y = !1,
        } = A,
        k;
      if (((this.isWebGLRenderer = !0), g !== null)) {
        if (typeof WebGLRenderingContext < "u" && g instanceof WebGLRenderingContext)
          throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");
        k = g.getContextAttributes().alpha;
      } else k = I;
      let i = new Uint32Array(4),
        h = new Int32Array(4),
        t = null,
        P = null,
        J = [],
        o = [];
      ((this.domElement = B),
        (this.debug = { checkShaderErrors: !0, onShaderError: null }),
        (this.autoClear = !0),
        (this.autoClearColor = !0),
        (this.autoClearDepth = !0),
        (this.autoClearStencil = !0),
        (this.sortObjects = !0),
        (this.clippingPlanes = []),
        (this.localClippingEnabled = !1),
        (this.toneMapping = Sg),
        (this.toneMappingExposure = 1),
        (this.transmissionResolutionScale = 1));
      let e = this,
        a = !1;
      this._outputColorSpace = vB;
      let L = 0,
        f = 0,
        m = null,
        b = -1,
        Z = null,
        x = new VA(),
        T = new VA(),
        q = null,
        u = new xA(0),
        O = 0,
        d = B.width,
        gA = B.height,
        V = 1,
        GA = null,
        JA = null,
        YA = new VA(0, 0, d, gA),
        SA = new VA(0, 0, d, gA),
        _ = !1,
        EA = new qg(),
        QA = !1,
        vA = !1,
        fA = new nA(),
        r = new c(),
        v = new VA(),
        y = { background: null, fog: null, environment: null, overrideMaterial: null, isScene: !0 },
        U = !1;
      function S() {
        return m === null ? V : 1;
      }
      let F,
        l,
        R,
        p,
        K,
        N,
        AA,
        DA,
        BA,
        kA,
        hA,
        eA,
        yA,
        zA,
        HA,
        sA,
        rA,
        mA,
        tB,
        PA,
        pA,
        KA,
        xB,
        Dg,
        j = g;
      function GB(n, z) {
        return B.getContext(n, z);
      }
      try {
        let n = {
          alpha: !0,
          depth: C,
          stencil: E,
          antialias: w,
          premultipliedAlpha: s,
          preserveDrawingBuffer: D,
          powerPreference: M,
          failIfMajorPerformanceCaveat: G,
        };
        if (
          ("setAttribute" in B && B.setAttribute("data-engine", `three.js r${WE}`),
          B.addEventListener("webglcontextlost", Tg, !1),
          B.addEventListener("webglcontextrestored", mg, !1),
          B.addEventListener("webglcontextcreationerror", MQ, !1),
          j === null)
        ) {
          let z = "webgl2";
          if (((j = GB(z, n)), j === null))
            throw GB(z)
              ? new Error("Error creating WebGL context with your selected attributes.")
              : new Error("Error creating WebGL context.");
        }
      } catch (n) {
        throw (console.error("THREE.WebGLRenderer: " + n.message), n);
      }
      function iB() {
        ((F = new VY(j)),
          F.init(),
          (KA = new st(j, F)),
          (l = new zY(j, F, A, KA)),
          (R = new wt(j, F)),
          l.reversedDepthBuffer && Y && R.buffers.depth.setReversed(!0),
          (p = new XY(j)),
          (K = new Xk()),
          (N = new Dt(j, F, R, K, l, KA, p)),
          (AA = new pY(e)),
          (DA = new OY(e)),
          (BA = new KY(j)),
          (xB = new xY(j, BA)),
          (kA = new qY(j, BA, p, xB)),
          (hA = new $Y(j, kA, BA, p)),
          (tB = new _Y(j, l, N)),
          (sA = new HY(K)),
          (eA = new dk(e, AA, DA, F, l, xB, sA)),
          (yA = new Gt(e, K)),
          (zA = new $k()),
          (HA = new Qt(F)),
          (mA = new ZY(e, AA, DA, R, hA, k, s)),
          (rA = new Et(e, hA, l)),
          (Dg = new Yt(j, p, l, R)),
          (PA = new uY(j, F, p)),
          (pA = new dY(j, F, p)),
          (p.programs = eA.programs),
          (e.capabilities = l),
          (e.extensions = F),
          (e.properties = K),
          (e.renderLists = zA),
          (e.shadowMap = rA),
          (e.state = R),
          (e.info = p));
      }
      iB();
      let _A = new XD(e, j);
      function Tg(n) {
        (n.preventDefault(), console.log("THREE.WebGLRenderer: Context Lost."), (a = !0));
      }
      function mg() {
        (console.log("THREE.WebGLRenderer: Context Restored."), (a = !1));
        let n = p.autoReset,
          z = rA.enabled,
          W = rA.autoUpdate,
          X = rA.needsUpdate,
          H = rA.type;
        (iB(), (p.autoReset = n), (rA.enabled = z), (rA.autoUpdate = W), (rA.needsUpdate = X), (rA.type = H));
      }
      function MQ(n) {
        console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ", n.statusMessage);
      }
      function YE(n) {
        let z = n.target;
        (z.removeEventListener("dispose", YE),
          (function (W) {
            ((function (X) {
              let H = K.get(X).programs;
              H !== void 0 &&
                (H.forEach(function ($) {
                  eA.releaseProgram($);
                }),
                X.isShaderMaterial && eA.releaseShaderCache(X));
            })(W),
              K.remove(W));
          })(z));
      }
      function kE(n, z, W) {
        n.transparent === !0 && n.side === Ig && n.forceSinglePass === !1
          ? ((n.side = oB),
            (n.needsUpdate = !0),
            iE(n, z, W),
            (n.side = XC),
            (n.needsUpdate = !0),
            iE(n, z, W),
            (n.side = Ig))
          : iE(n, z, W);
      }
      ((this.xr = _A),
        (this.getContext = function () {
          return j;
        }),
        (this.getContextAttributes = function () {
          return j.getContextAttributes();
        }),
        (this.forceContextLoss = function () {
          let n = F.get("WEBGL_lose_context");
          n && n.loseContext();
        }),
        (this.forceContextRestore = function () {
          let n = F.get("WEBGL_lose_context");
          n && n.restoreContext();
        }),
        (this.getPixelRatio = function () {
          return V;
        }),
        (this.setPixelRatio = function (n) {
          n !== void 0 && ((V = n), this.setSize(d, gA, !1));
        }),
        (this.getSize = function (n) {
          return n.set(d, gA);
        }),
        (this.setSize = function (n, z, W = !0) {
          _A.isPresenting
            ? console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.")
            : ((d = n),
              (gA = z),
              (B.width = Math.floor(n * V)),
              (B.height = Math.floor(z * V)),
              W === !0 && ((B.style.width = n + "px"), (B.style.height = z + "px")),
              this.setViewport(0, 0, n, z));
        }),
        (this.getDrawingBufferSize = function (n) {
          return n.set(d * V, gA * V).floor();
        }),
        (this.setDrawingBufferSize = function (n, z, W) {
          ((d = n),
            (gA = z),
            (V = W),
            (B.width = Math.floor(n * W)),
            (B.height = Math.floor(z * W)),
            this.setViewport(0, 0, n, z));
        }),
        (this.getCurrentViewport = function (n) {
          return n.copy(x);
        }),
        (this.getViewport = function (n) {
          return n.copy(YA);
        }),
        (this.setViewport = function (n, z, W, X) {
          (n.isVector4 ? YA.set(n.x, n.y, n.z, n.w) : YA.set(n, z, W, X),
            R.viewport(x.copy(YA).multiplyScalar(V).round()));
        }),
        (this.getScissor = function (n) {
          return n.copy(SA);
        }),
        (this.setScissor = function (n, z, W, X) {
          (n.isVector4 ? SA.set(n.x, n.y, n.z, n.w) : SA.set(n, z, W, X),
            R.scissor(T.copy(SA).multiplyScalar(V).round()));
        }),
        (this.getScissorTest = function () {
          return _;
        }),
        (this.setScissorTest = function (n) {
          R.setScissorTest((_ = n));
        }),
        (this.setOpaqueSort = function (n) {
          GA = n;
        }),
        (this.setTransparentSort = function (n) {
          JA = n;
        }),
        (this.getClearColor = function (n) {
          return n.copy(mA.getClearColor());
        }),
        (this.setClearColor = function () {
          mA.setClearColor(...arguments);
        }),
        (this.getClearAlpha = function () {
          return mA.getClearAlpha();
        }),
        (this.setClearAlpha = function () {
          mA.setClearAlpha(...arguments);
        }),
        (this.clear = function (n = !0, z = !0, W = !0) {
          let X = 0;
          if (n) {
            let H = !1;
            if (m !== null) {
              let $ = m.texture.format;
              H = $ === BD || $ === AD || $ === TI;
            }
            if (H) {
              let $ = m.texture.type,
                MA = $ === eg || $ === BC || $ === AQ || $ === gQ || $ === bI || $ === jI,
                tA = mA.getClearColor(),
                oA = mA.getClearAlpha(),
                aA = tA.r,
                LA = tA.g,
                cA = tA.b;
              MA
                ? ((i[0] = aA), (i[1] = LA), (i[2] = cA), (i[3] = oA), j.clearBufferuiv(j.COLOR, 0, i))
                : ((h[0] = aA), (h[1] = LA), (h[2] = cA), (h[3] = oA), j.clearBufferiv(j.COLOR, 0, h));
            } else X |= j.COLOR_BUFFER_BIT;
          }
          (z && (X |= j.DEPTH_BUFFER_BIT),
            W && ((X |= j.STENCIL_BUFFER_BIT), this.state.buffers.stencil.setMask(4294967295)),
            j.clear(X));
        }),
        (this.clearColor = function () {
          this.clear(!0, !1, !1);
        }),
        (this.clearDepth = function () {
          this.clear(!1, !0, !1);
        }),
        (this.clearStencil = function () {
          this.clear(!1, !1, !0);
        }),
        (this.dispose = function () {
          (B.removeEventListener("webglcontextlost", Tg, !1),
            B.removeEventListener("webglcontextrestored", mg, !1),
            B.removeEventListener("webglcontextcreationerror", MQ, !1),
            mA.dispose(),
            zA.dispose(),
            HA.dispose(),
            K.dispose(),
            AA.dispose(),
            DA.dispose(),
            hA.dispose(),
            xB.dispose(),
            Dg.dispose(),
            eA.dispose(),
            _A.dispose(),
            _A.removeEventListener("sessionstart", hs),
            _A.removeEventListener("sessionend", Js),
            yg.stop());
        }),
        (this.renderBufferDirect = function (n, z, W, X, H, $) {
          z === null && (z = y);
          let MA = H.isMesh && H.matrixWorld.determinant() < 0,
            tA = (function (NA, $A, kB, lA, UA) {
              ($A.isScene !== !0 && ($A = y), N.resetTextureUnits());
              let uB = $A.fog,
                Bw = lA.isMeshStandardMaterial ? $A.environment : null,
                PE = m === null ? e.outputColorSpace : m.isXRRenderTarget === !0 ? m.texture.colorSpace : Hg,
                vg = (lA.isMeshStandardMaterial ? DA : AA).get(lA.envMap || Bw),
                dB = lA.vertexColors === !0 && !!kB.attributes.color && kB.attributes.color.itemSize === 4,
                DC = !!kB.attributes.tangent && (!!lA.normalMap || lA.anisotropy > 0),
                sg = !!kB.morphAttributes.position,
                gw = !!kB.morphAttributes.normal,
                sC = !!kB.morphAttributes.color,
                ns = Sg;
              lA.toneMapped && ((m !== null && m.isXRRenderTarget !== !0) || (ns = e.toneMapping));
              let Fs = kB.morphAttributes.position || kB.morphAttributes.normal || kB.morphAttributes.color,
                qG = Fs !== void 0 ? Fs.length : 0,
                ZA = K.get(lA),
                dG = P.state.lights;
              if (QA === !0 && (vA === !0 || NA !== Z)) {
                let jB = NA === Z && lA.id === b;
                sA.setState(lA, NA, jB);
              }
              let zB = !1;
              lA.version === ZA.__version
                ? (ZA.needsLights && ZA.lightsStateVersion !== dG.state.version) ||
                  ZA.outputColorSpace !== PE ||
                  (UA.isBatchedMesh && ZA.batching === !1)
                  ? (zB = !0)
                  : UA.isBatchedMesh || ZA.batching !== !0
                    ? (UA.isBatchedMesh && ZA.batchingColor === !0 && UA.colorTexture === null) ||
                      (UA.isBatchedMesh && ZA.batchingColor === !1 && UA.colorTexture !== null) ||
                      (UA.isInstancedMesh && ZA.instancing === !1)
                      ? (zB = !0)
                      : UA.isInstancedMesh || ZA.instancing !== !0
                        ? UA.isSkinnedMesh && ZA.skinning === !1
                          ? (zB = !0)
                          : UA.isSkinnedMesh || ZA.skinning !== !0
                            ? (UA.isInstancedMesh && ZA.instancingColor === !0 && UA.instanceColor === null) ||
                              (UA.isInstancedMesh && ZA.instancingColor === !1 && UA.instanceColor !== null) ||
                              (UA.isInstancedMesh && ZA.instancingMorph === !0 && UA.morphTexture === null) ||
                              (UA.isInstancedMesh && ZA.instancingMorph === !1 && UA.morphTexture !== null) ||
                              ZA.envMap !== vg ||
                              (lA.fog === !0 && ZA.fog !== uB)
                              ? (zB = !0)
                              : ZA.numClippingPlanes === void 0 ||
                                  (ZA.numClippingPlanes === sA.numPlanes && ZA.numIntersection === sA.numIntersection)
                                ? (ZA.vertexAlphas !== dB ||
                                    ZA.vertexTangents !== DC ||
                                    ZA.morphTargets !== sg ||
                                    ZA.morphNormals !== gw ||
                                    ZA.morphColors !== sC ||
                                    ZA.toneMapping !== ns ||
                                    ZA.morphTargetsCount !== qG) &&
                                  (zB = !0)
                                : (zB = !0)
                            : (zB = !0)
                        : (zB = !0)
                    : (zB = !0)
                : ((zB = !0), (ZA.__version = lA.version));
              let Kg = ZA.currentProgram;
              zB === !0 && (Kg = iE(lA, $A, UA));
              let as = !1,
                GQ = !1,
                Cw = !1,
                CB = Kg.getUniforms(),
                rg = ZA.uniforms;
              if (
                (R.useProgram(Kg.program) && ((as = !0), (GQ = !0), (Cw = !0)),
                lA.id !== b && ((b = lA.id), (GQ = !0)),
                as || Z !== NA)
              ) {
                (R.buffers.depth.getReversed() &&
                  NA.reversedDepth !== !0 &&
                  ((NA._reversedDepth = !0), NA.updateProjectionMatrix()),
                  CB.setValue(j, "projectionMatrix", NA.projectionMatrix),
                  CB.setValue(j, "viewMatrix", NA.matrixWorldInverse));
                let jB = CB.map.cameraPosition;
                (jB !== void 0 && jB.setValue(j, r.setFromMatrixPosition(NA.matrixWorld)),
                  l.logarithmicDepthBuffer && CB.setValue(j, "logDepthBufFC", 2 / (Math.log(NA.far + 1) / Math.LN2)),
                  (lA.isMeshPhongMaterial ||
                    lA.isMeshToonMaterial ||
                    lA.isMeshLambertMaterial ||
                    lA.isMeshBasicMaterial ||
                    lA.isMeshStandardMaterial ||
                    lA.isShaderMaterial) &&
                    CB.setValue(j, "isOrthographic", NA.isOrthographicCamera === !0),
                  Z !== NA && ((Z = NA), (GQ = !0), (Cw = !0)));
              }
              if (UA.isSkinnedMesh) {
                (CB.setOptional(j, UA, "bindMatrix"), CB.setOptional(j, UA, "bindMatrixInverse"));
                let jB = UA.skeleton;
                jB &&
                  (jB.boneTexture === null && jB.computeBoneTexture(),
                  CB.setValue(j, "boneTexture", jB.boneTexture, N));
              }
              UA.isBatchedMesh &&
                (CB.setOptional(j, UA, "batchingTexture"),
                CB.setValue(j, "batchingTexture", UA._matricesTexture, N),
                CB.setOptional(j, UA, "batchingIdTexture"),
                CB.setValue(j, "batchingIdTexture", UA._indirectTexture, N),
                CB.setOptional(j, UA, "batchingColorTexture"),
                UA._colorsTexture !== null && CB.setValue(j, "batchingColorTexture", UA._colorsTexture, N));
              let Qw = kB.morphAttributes;
              ((Qw.position === void 0 && Qw.normal === void 0 && Qw.color === void 0) || tB.update(UA, kB, Kg),
                (GQ || ZA.receiveShadow !== UA.receiveShadow) &&
                  ((ZA.receiveShadow = UA.receiveShadow), CB.setValue(j, "receiveShadow", UA.receiveShadow)),
                lA.isMeshGouraudMaterial &&
                  lA.envMap !== null &&
                  ((rg.envMap.value = vg),
                  (rg.flipEnvMap.value = vg.isCubeTexture && vg.isRenderTargetTexture === !1 ? -1 : 1)),
                lA.isMeshStandardMaterial &&
                  lA.envMap === null &&
                  $A.environment !== null &&
                  (rg.envMapIntensity.value = $A.environmentIntensity),
                GQ &&
                  (CB.setValue(j, "toneMappingExposure", e.toneMappingExposure),
                  ZA.needsLights &&
                    ((HB = Cw),
                    ((XB = rg).ambientLightColor.needsUpdate = HB),
                    (XB.lightProbe.needsUpdate = HB),
                    (XB.directionalLights.needsUpdate = HB),
                    (XB.directionalLightShadows.needsUpdate = HB),
                    (XB.pointLights.needsUpdate = HB),
                    (XB.pointLightShadows.needsUpdate = HB),
                    (XB.spotLights.needsUpdate = HB),
                    (XB.spotLightShadows.needsUpdate = HB),
                    (XB.rectAreaLights.needsUpdate = HB),
                    (XB.hemisphereLights.needsUpdate = HB)),
                  uB && lA.fog === !0 && yA.refreshFogUniforms(rg, uB),
                  yA.refreshMaterialUniforms(rg, lA, V, gA, P.state.transmissionRenderTarget[NA.id]),
                  QQ.upload(j, vs(ZA), rg, N)));
              var XB, HB;
              if (
                (lA.isShaderMaterial &&
                  lA.uniformsNeedUpdate === !0 &&
                  (QQ.upload(j, vs(ZA), rg, N), (lA.uniformsNeedUpdate = !1)),
                lA.isSpriteMaterial && CB.setValue(j, "center", UA.center),
                CB.setValue(j, "modelViewMatrix", UA.modelViewMatrix),
                CB.setValue(j, "normalMatrix", UA.normalMatrix),
                CB.setValue(j, "modelMatrix", UA.matrixWorld),
                lA.isShaderMaterial || lA.isRawShaderMaterial)
              ) {
                let jB = lA.uniformsGroups;
                for (let Ew = 0, XG = jB.length; Ew < XG; Ew++) {
                  let cs = jB[Ew];
                  (Dg.update(cs, Kg), Dg.bind(cs, Kg));
                }
              }
              return Kg;
            })(n, z, W, X, H);
          R.setMaterial(X, MA);
          let oA = W.index,
            aA = 1;
          if (X.wireframe === !0) {
            if (((oA = kA.getWireframeAttribute(W)), oA === void 0)) return;
            aA = 2;
          }
          let LA = W.drawRange,
            cA = W.attributes.position,
            jA = LA.start * aA,
            dA = (LA.start + LA.count) * aA;
          ($ !== null && ((jA = Math.max(jA, $.start * aA)), (dA = Math.min(dA, ($.start + $.count) * aA))),
            oA !== null
              ? ((jA = Math.max(jA, 0)), (dA = Math.min(dA, oA.count)))
              : cA != null && ((jA = Math.max(jA, 0)), (dA = Math.min(dA, cA.count))));
          let BB = dA - jA;
          if (BB < 0 || BB === 1 / 0) return;
          let gB;
          xB.setup(H, X, tA, W, oA);
          let XA = PA;
          if ((oA !== null && ((gB = BA.get(oA)), (XA = pA), XA.setIndex(gB)), H.isMesh))
            X.wireframe === !0
              ? (R.setLineWidth(X.wireframeLinewidth * S()), XA.setMode(j.LINES))
              : XA.setMode(j.TRIANGLES);
          else if (H.isLine) {
            let NA = X.linewidth;
            (NA === void 0 && (NA = 1),
              R.setLineWidth(NA * S()),
              H.isLineSegments
                ? XA.setMode(j.LINES)
                : H.isLineLoop
                  ? XA.setMode(j.LINE_LOOP)
                  : XA.setMode(j.LINE_STRIP));
          } else H.isPoints ? XA.setMode(j.POINTS) : H.isSprite && XA.setMode(j.TRIANGLES);
          if (H.isBatchedMesh)
            if (H._multiDrawInstances !== null)
              (cC(
                "THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection.",
              ),
                XA.renderMultiDrawInstances(
                  H._multiDrawStarts,
                  H._multiDrawCounts,
                  H._multiDrawCount,
                  H._multiDrawInstances,
                ));
            else if (F.get("WEBGL_multi_draw"))
              XA.renderMultiDraw(H._multiDrawStarts, H._multiDrawCounts, H._multiDrawCount);
            else {
              let NA = H._multiDrawStarts,
                $A = H._multiDrawCounts,
                kB = H._multiDrawCount,
                lA = oA ? BA.get(oA).bytesPerElement : 1,
                UA = K.get(X).currentProgram.getUniforms();
              for (let uB = 0; uB < kB; uB++) (UA.setValue(j, "_gl_DrawID", uB), XA.render(NA[uB] / lA, $A[uB]));
            }
          else if (H.isInstancedMesh) XA.renderInstances(jA, BB, H.count);
          else if (W.isInstancedBufferGeometry) {
            let NA = W._maxInstanceCount !== void 0 ? W._maxInstanceCount : 1 / 0,
              $A = Math.min(W.instanceCount, NA);
            XA.renderInstances(jA, BB, $A);
          } else XA.render(jA, BB);
        }),
        (this.compile = function (n, z, W = null) {
          (W === null && (W = n),
            (P = HA.get(W)),
            P.init(z),
            o.push(P),
            W.traverseVisible(function (H) {
              H.isLight && H.layers.test(z.layers) && (P.pushLight(H), H.castShadow && P.pushShadow(H));
            }),
            n !== W &&
              n.traverseVisible(function (H) {
                H.isLight && H.layers.test(z.layers) && (P.pushLight(H), H.castShadow && P.pushShadow(H));
              }),
            P.setupLights());
          let X = new Set();
          return (
            n.traverse(function (H) {
              if (!(H.isMesh || H.isPoints || H.isLine || H.isSprite)) return;
              let $ = H.material;
              if ($)
                if (Array.isArray($))
                  for (let MA = 0; MA < $.length; MA++) {
                    let tA = $[MA];
                    (kE(tA, W, H), X.add(tA));
                  }
                else (kE($, W, H), X.add($));
            }),
            (P = o.pop()),
            X
          );
        }),
        (this.compileAsync = function (n, z, W = null) {
          let X = this.compile(n, z, W);
          return new Promise((H) => {
            function $() {
              (X.forEach(function (MA) {
                K.get(MA).currentProgram.isReady() && X.delete(MA);
              }),
                X.size !== 0 ? setTimeout($, 10) : H(n));
            }
            F.get("KHR_parallel_shader_compile") !== null ? $() : setTimeout($, 10);
          });
        }));
      let $I = null;
      function hs() {
        yg.stop();
      }
      function Js() {
        yg.start();
      }
      let yg = new UG();
      function Aw(n, z, W, X) {
        if (n.visible === !1) return;
        if (n.layers.test(z.layers)) {
          if (n.isGroup) W = n.renderOrder;
          else if (n.isLOD) n.autoUpdate === !0 && n.update(z);
          else if (n.isLight) (P.pushLight(n), n.castShadow && P.pushShadow(n));
          else if (n.isSprite) {
            if (!n.frustumCulled || EA.intersectsSprite(n)) {
              X && v.setFromMatrixPosition(n.matrixWorld).applyMatrix4(fA);
              let $ = hA.update(n),
                MA = n.material;
              MA.visible && t.push(n, $, MA, W, v.z, null);
            }
          } else if ((n.isMesh || n.isLine || n.isPoints) && (!n.frustumCulled || EA.intersectsObject(n))) {
            let $ = hA.update(n),
              MA = n.material;
            if (
              (X &&
                (n.boundingSphere !== void 0
                  ? (n.boundingSphere === null && n.computeBoundingSphere(), v.copy(n.boundingSphere.center))
                  : ($.boundingSphere === null && $.computeBoundingSphere(), v.copy($.boundingSphere.center)),
                v.applyMatrix4(n.matrixWorld).applyMatrix4(fA)),
              Array.isArray(MA))
            ) {
              let tA = $.groups;
              for (let oA = 0, aA = tA.length; oA < aA; oA++) {
                let LA = tA[oA],
                  cA = MA[LA.materialIndex];
                cA && cA.visible && t.push(n, $, cA, W, v.z, LA);
              }
            } else MA.visible && t.push(n, $, MA, W, v.z, null);
          }
        }
        let H = n.children;
        for (let $ = 0, MA = H.length; $ < MA; $++) Aw(H[$], z, W, X);
      }
      function os(n, z, W, X) {
        let H = n.opaque,
          $ = n.transmissive,
          MA = n.transparent;
        (P.setupLightsView(W),
          QA === !0 && sA.setGlobalState(e.clippingPlanes, W),
          X && R.viewport(x.copy(X)),
          H.length > 0 && tE(H, z, W),
          $.length > 0 && tE($, z, W),
          MA.length > 0 && tE(MA, z, W),
          R.buffers.depth.setTest(!0),
          R.buffers.depth.setMask(!0),
          R.buffers.color.setMask(!0),
          R.setPolygonOffset(!1));
      }
      function Ss(n, z, W, X) {
        if ((W.isScene === !0 ? W.overrideMaterial : null) !== null) return;
        P.state.transmissionRenderTarget[X.id] === void 0 &&
          (P.state.transmissionRenderTarget[X.id] = new Cg(1, 1, {
            generateMipmaps: !0,
            type: F.has("EXT_color_buffer_half_float") || F.has("EXT_color_buffer_float") ? BQ : eg,
            minFilter: AC,
            samples: 4,
            stencilBuffer: E,
            resolveDepthBuffer: !1,
            resolveStencilBuffer: !1,
            colorSpace: uA.workingColorSpace,
          }));
        let H = P.state.transmissionRenderTarget[X.id],
          $ = X.viewport || x;
        H.setSize($.z * e.transmissionResolutionScale, $.w * e.transmissionResolutionScale);
        let MA = e.getRenderTarget(),
          tA = e.getActiveCubeFace(),
          oA = e.getActiveMipmapLevel();
        (e.setRenderTarget(H),
          e.getClearColor(u),
          (O = e.getClearAlpha()),
          O < 1 && e.setClearColor(16777215, 0.5),
          e.clear(),
          U && mA.render(W));
        let aA = e.toneMapping;
        e.toneMapping = Sg;
        let LA = X.viewport;
        if (
          (X.viewport !== void 0 && (X.viewport = void 0),
          P.setupLightsView(X),
          QA === !0 && sA.setGlobalState(e.clippingPlanes, X),
          tE(n, W, X),
          N.updateMultisampleRenderTarget(H),
          N.updateRenderTargetMipmap(H),
          F.has("WEBGL_multisampled_render_to_texture") === !1)
        ) {
          let cA = !1;
          for (let jA = 0, dA = z.length; jA < dA; jA++) {
            let BB = z[jA],
              gB = BB.object,
              XA = BB.geometry,
              NA = BB.material,
              $A = BB.group;
            if (NA.side === Ig && gB.layers.test(X.layers)) {
              let kB = NA.side;
              ((NA.side = oB),
                (NA.needsUpdate = !0),
                es(gB, W, X, XA, NA, $A),
                (NA.side = kB),
                (NA.needsUpdate = !0),
                (cA = !0));
            }
          }
          cA === !0 && (N.updateMultisampleRenderTarget(H), N.updateRenderTargetMipmap(H));
        }
        (e.setRenderTarget(MA, tA, oA),
          e.setClearColor(u, O),
          LA !== void 0 && (X.viewport = LA),
          (e.toneMapping = aA));
      }
      function tE(n, z, W) {
        let X = z.isScene === !0 ? z.overrideMaterial : null;
        for (let H = 0, $ = n.length; H < $; H++) {
          let MA = n[H],
            tA = MA.object,
            oA = MA.geometry,
            aA = MA.group,
            LA = MA.material;
          (LA.allowOverride === !0 && X !== null && (LA = X), tA.layers.test(W.layers) && es(tA, z, W, oA, LA, aA));
        }
      }
      function es(n, z, W, X, H, $) {
        (n.onBeforeRender(e, z, W, X, H, $),
          n.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse, n.matrixWorld),
          n.normalMatrix.getNormalMatrix(n.modelViewMatrix),
          H.onBeforeRender(e, z, W, X, n, $),
          H.transparent === !0 && H.side === Ig && H.forceSinglePass === !1
            ? ((H.side = oB),
              (H.needsUpdate = !0),
              e.renderBufferDirect(W, z, X, H, n, $),
              (H.side = XC),
              (H.needsUpdate = !0),
              e.renderBufferDirect(W, z, X, H, n, $),
              (H.side = Ig))
            : e.renderBufferDirect(W, z, X, H, n, $),
          n.onAfterRender(e, z, W, X, H, $));
      }
      function iE(n, z, W) {
        z.isScene !== !0 && (z = y);
        let X = K.get(n),
          H = P.state.lights,
          $ = P.state.shadowsArray,
          MA = H.state.version,
          tA = eA.getParameters(n, H.state, $, z, W),
          oA = eA.getProgramCacheKey(tA),
          aA = X.programs;
        ((X.environment = n.isMeshStandardMaterial ? z.environment : null),
          (X.fog = z.fog),
          (X.envMap = (n.isMeshStandardMaterial ? DA : AA).get(n.envMap || X.environment)),
          (X.envMapRotation = X.environment !== null && n.envMap === null ? z.environmentRotation : n.envMapRotation),
          aA === void 0 && (n.addEventListener("dispose", YE), (aA = new Map()), (X.programs = aA)));
        let LA = aA.get(oA);
        if (LA !== void 0) {
          if (X.currentProgram === LA && X.lightsStateVersion === MA) return (rs(n, tA), LA);
        } else
          ((tA.uniforms = eA.getUniforms(n)),
            n.onBeforeCompile(tA, e),
            (LA = eA.acquireProgram(tA, oA)),
            aA.set(oA, LA),
            (X.uniforms = tA.uniforms));
        let cA = X.uniforms;
        return (
          ((n.isShaderMaterial || n.isRawShaderMaterial) && n.clipping !== !0) || (cA.clippingPlanes = sA.uniform),
          rs(n, tA),
          (X.needsLights = (function (jA) {
            return (
              jA.isMeshLambertMaterial ||
              jA.isMeshToonMaterial ||
              jA.isMeshPhongMaterial ||
              jA.isMeshStandardMaterial ||
              jA.isShadowMaterial ||
              (jA.isShaderMaterial && jA.lights === !0)
            );
          })(n)),
          (X.lightsStateVersion = MA),
          X.needsLights &&
            ((cA.ambientLightColor.value = H.state.ambient),
            (cA.lightProbe.value = H.state.probe),
            (cA.directionalLights.value = H.state.directional),
            (cA.directionalLightShadows.value = H.state.directionalShadow),
            (cA.spotLights.value = H.state.spot),
            (cA.spotLightShadows.value = H.state.spotShadow),
            (cA.rectAreaLights.value = H.state.rectArea),
            (cA.ltc_1.value = H.state.rectAreaLTC1),
            (cA.ltc_2.value = H.state.rectAreaLTC2),
            (cA.pointLights.value = H.state.point),
            (cA.pointLightShadows.value = H.state.pointShadow),
            (cA.hemisphereLights.value = H.state.hemi),
            (cA.directionalShadowMap.value = H.state.directionalShadowMap),
            (cA.directionalShadowMatrix.value = H.state.directionalShadowMatrix),
            (cA.spotShadowMap.value = H.state.spotShadowMap),
            (cA.spotLightMatrix.value = H.state.spotLightMatrix),
            (cA.spotLightMap.value = H.state.spotLightMap),
            (cA.pointShadowMap.value = H.state.pointShadowMap),
            (cA.pointShadowMatrix.value = H.state.pointShadowMatrix)),
          (X.currentProgram = LA),
          (X.uniformsList = null),
          LA
        );
      }
      function vs(n) {
        if (n.uniformsList === null) {
          let z = n.currentProgram.getUniforms();
          n.uniformsList = QQ.seqWithValue(z.seq, n.uniforms);
        }
        return n.uniformsList;
      }
      function rs(n, z) {
        let W = K.get(n);
        ((W.outputColorSpace = z.outputColorSpace),
          (W.batching = z.batching),
          (W.batchingColor = z.batchingColor),
          (W.instancing = z.instancing),
          (W.instancingColor = z.instancingColor),
          (W.instancingMorph = z.instancingMorph),
          (W.skinning = z.skinning),
          (W.morphTargets = z.morphTargets),
          (W.morphNormals = z.morphNormals),
          (W.morphColors = z.morphColors),
          (W.morphTargetsCount = z.morphTargetsCount),
          (W.numClippingPlanes = z.numClippingPlanes),
          (W.numIntersection = z.numClipIntersection),
          (W.vertexAlphas = z.vertexAlphas),
          (W.vertexTangents = z.vertexTangents),
          (W.toneMapping = z.toneMapping));
      }
      (yg.setAnimationLoop(function (n) {
        $I && $I(n);
      }),
        typeof self < "u" && yg.setContext(self),
        (this.setAnimationLoop = function (n) {
          (($I = n), _A.setAnimationLoop(n), n === null ? yg.stop() : yg.start());
        }),
        _A.addEventListener("sessionstart", hs),
        _A.addEventListener("sessionend", Js),
        (this.render = function (n, z) {
          if (z !== void 0 && z.isCamera !== !0)
            return void console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");
          if (a === !0) return;
          if (
            (n.matrixWorldAutoUpdate === !0 && n.updateMatrixWorld(),
            z.parent === null && z.matrixWorldAutoUpdate === !0 && z.updateMatrixWorld(),
            _A.enabled === !0 &&
              _A.isPresenting === !0 &&
              (_A.cameraAutoUpdate === !0 && _A.updateCamera(z), (z = _A.getCamera())),
            n.isScene === !0 && n.onBeforeRender(e, n, z, m),
            (P = HA.get(n, o.length)),
            P.init(z),
            o.push(P),
            fA.multiplyMatrices(z.projectionMatrix, z.matrixWorldInverse),
            EA.setFromProjectionMatrix(fA, hg, z.reversedDepth),
            (vA = this.localClippingEnabled),
            (QA = sA.init(this.clippingPlanes, vA)),
            (t = zA.get(n, J.length)),
            t.init(),
            J.push(t),
            _A.enabled === !0 && _A.isPresenting === !0)
          ) {
            let $ = e.xr.getDepthSensingMesh();
            $ !== null && Aw($, z, -1 / 0, e.sortObjects);
          }
          (Aw(n, z, 0, e.sortObjects),
            t.finish(),
            e.sortObjects === !0 && t.sort(GA, JA),
            (U = _A.enabled === !1 || _A.isPresenting === !1 || _A.hasDepthSensing() === !1),
            U && mA.addToRenderList(t, n),
            this.info.render.frame++,
            QA === !0 && sA.beginShadows());
          let W = P.state.shadowsArray;
          (rA.render(W, n, z), QA === !0 && sA.endShadows(), this.info.autoReset === !0 && this.info.reset());
          let X = t.opaque,
            H = t.transmissive;
          if ((P.setupLights(), z.isArrayCamera)) {
            let $ = z.cameras;
            if (H.length > 0) for (let MA = 0, tA = $.length; MA < tA; MA++) Ss(X, H, n, $[MA]);
            U && mA.render(n);
            for (let MA = 0, tA = $.length; MA < tA; MA++) {
              let oA = $[MA];
              os(t, n, oA, oA.viewport);
            }
          } else (H.length > 0 && Ss(X, H, n, z), U && mA.render(n), os(t, n, z));
          (m !== null && f === 0 && (N.updateMultisampleRenderTarget(m), N.updateRenderTargetMipmap(m)),
            n.isScene === !0 && n.onAfterRender(e, n, z),
            xB.resetDefaultState(),
            (b = -1),
            (Z = null),
            o.pop(),
            o.length > 0
              ? ((P = o[o.length - 1]), QA === !0 && sA.setGlobalState(e.clippingPlanes, P.state.camera))
              : (P = null),
            J.pop(),
            (t = J.length > 0 ? J[J.length - 1] : null));
        }),
        (this.getActiveCubeFace = function () {
          return L;
        }),
        (this.getActiveMipmapLevel = function () {
          return f;
        }),
        (this.getRenderTarget = function () {
          return m;
        }),
        (this.setRenderTargetTextures = function (n, z, W) {
          let X = K.get(n);
          ((X.__autoAllocateDepthBuffer = n.resolveDepthBuffer === !1),
            X.__autoAllocateDepthBuffer === !1 && (X.__useRenderToTexture = !1),
            (K.get(n.texture).__webglTexture = z),
            (K.get(n.depthTexture).__webglTexture = X.__autoAllocateDepthBuffer ? void 0 : W),
            (X.__hasExternalTextures = !0));
        }),
        (this.setRenderTargetFramebuffer = function (n, z) {
          let W = K.get(n);
          ((W.__webglFramebuffer = z), (W.__useDefaultFramebuffer = z === void 0));
        }));
      let WG = j.createFramebuffer();
      ((this.setRenderTarget = function (n, z = 0, W = 0) {
        ((m = n), (L = z), (f = W));
        let X = !0,
          H = null,
          $ = !1,
          MA = !1;
        if (n) {
          let tA = K.get(n);
          if (tA.__useDefaultFramebuffer !== void 0) (R.bindFramebuffer(j.FRAMEBUFFER, null), (X = !1));
          else if (tA.__webglFramebuffer === void 0) N.setupRenderTarget(n);
          else if (tA.__hasExternalTextures)
            N.rebindTextures(n, K.get(n.texture).__webglTexture, K.get(n.depthTexture).__webglTexture);
          else if (n.depthBuffer) {
            let LA = n.depthTexture;
            if (tA.__boundDepthTexture !== LA) {
              if (LA !== null && K.has(LA) && (n.width !== LA.image.width || n.height !== LA.image.height))
                throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");
              N.setupDepthRenderbuffer(n);
            }
          }
          let oA = n.texture;
          (oA.isData3DTexture || oA.isDataArrayTexture || oA.isCompressedArrayTexture) && (MA = !0);
          let aA = K.get(n).__webglFramebuffer;
          (n.isWebGLCubeRenderTarget
            ? ((H = Array.isArray(aA[z]) ? aA[z][W] : aA[z]), ($ = !0))
            : (H =
                n.samples > 0 && N.useMultisampledRTT(n) === !1
                  ? K.get(n).__webglMultisampledFramebuffer
                  : Array.isArray(aA)
                    ? aA[W]
                    : aA),
            x.copy(n.viewport),
            T.copy(n.scissor),
            (q = n.scissorTest));
        } else (x.copy(YA).multiplyScalar(V).floor(), T.copy(SA).multiplyScalar(V).floor(), (q = _));
        if (
          (W !== 0 && (H = WG),
          R.bindFramebuffer(j.FRAMEBUFFER, H) && X && R.drawBuffers(n, H),
          R.viewport(x),
          R.scissor(T),
          R.setScissorTest(q),
          $)
        ) {
          let tA = K.get(n.texture);
          j.framebufferTexture2D(
            j.FRAMEBUFFER,
            j.COLOR_ATTACHMENT0,
            j.TEXTURE_CUBE_MAP_POSITIVE_X + z,
            tA.__webglTexture,
            W,
          );
        } else if (MA) {
          let tA = z;
          for (let oA = 0; oA < n.textures.length; oA++) {
            let aA = K.get(n.textures[oA]);
            j.framebufferTextureLayer(j.FRAMEBUFFER, j.COLOR_ATTACHMENT0 + oA, aA.__webglTexture, W, tA);
          }
        } else if (n !== null && W !== 0) {
          let tA = K.get(n.texture);
          j.framebufferTexture2D(j.FRAMEBUFFER, j.COLOR_ATTACHMENT0, j.TEXTURE_2D, tA.__webglTexture, W);
        }
        b = -1;
      }),
        (this.readRenderTargetPixels = function (n, z, W, X, H, $, MA, tA = 0) {
          if (!n || !n.isWebGLRenderTarget)
            return void console.error(
              "THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.",
            );
          let oA = K.get(n).__webglFramebuffer;
          if ((n.isWebGLCubeRenderTarget && MA !== void 0 && (oA = oA[MA]), oA)) {
            R.bindFramebuffer(j.FRAMEBUFFER, oA);
            try {
              let aA = n.textures[tA],
                LA = aA.format,
                cA = aA.type;
              if (!l.textureFormatReadable(LA))
                return void console.error(
                  "THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.",
                );
              if (!l.textureTypeReadable(cA))
                return void console.error(
                  "THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.",
                );
              z >= 0 &&
                z <= n.width - X &&
                W >= 0 &&
                W <= n.height - H &&
                (n.textures.length > 1 && j.readBuffer(j.COLOR_ATTACHMENT0 + tA),
                j.readPixels(z, W, X, H, KA.convert(LA), KA.convert(cA), $));
            } finally {
              let aA = m !== null ? K.get(m).__webglFramebuffer : null;
              R.bindFramebuffer(j.FRAMEBUFFER, aA);
            }
          }
        }),
        (this.readRenderTargetPixelsAsync = async function (n, z, W, X, H, $, MA, tA = 0) {
          if (!n || !n.isWebGLRenderTarget)
            throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");
          let oA = K.get(n).__webglFramebuffer;
          if ((n.isWebGLCubeRenderTarget && MA !== void 0 && (oA = oA[MA]), oA)) {
            if (z >= 0 && z <= n.width - X && W >= 0 && W <= n.height - H) {
              R.bindFramebuffer(j.FRAMEBUFFER, oA);
              let aA = n.textures[tA],
                LA = aA.format,
                cA = aA.type;
              if (!l.textureFormatReadable(LA))
                throw new Error(
                  "THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.",
                );
              if (!l.textureTypeReadable(cA))
                throw new Error(
                  "THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.",
                );
              let jA = j.createBuffer();
              (j.bindBuffer(j.PIXEL_PACK_BUFFER, jA),
                j.bufferData(j.PIXEL_PACK_BUFFER, $.byteLength, j.STREAM_READ),
                n.textures.length > 1 && j.readBuffer(j.COLOR_ATTACHMENT0 + tA),
                j.readPixels(z, W, X, H, KA.convert(LA), KA.convert(cA), 0));
              let dA = m !== null ? K.get(m).__webglFramebuffer : null;
              R.bindFramebuffer(j.FRAMEBUFFER, dA);
              let BB = j.fenceSync(j.SYNC_GPU_COMMANDS_COMPLETE, 0);
              return (
                j.flush(),
                await AG(j, BB, 4),
                j.bindBuffer(j.PIXEL_PACK_BUFFER, jA),
                j.getBufferSubData(j.PIXEL_PACK_BUFFER, 0, $),
                j.deleteBuffer(jA),
                j.deleteSync(BB),
                $
              );
            }
            throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.");
          }
        }),
        (this.copyFramebufferToTexture = function (n, z = null, W = 0) {
          let X = Math.pow(2, -W),
            H = Math.floor(n.image.width * X),
            $ = Math.floor(n.image.height * X),
            MA = z !== null ? z.x : 0,
            tA = z !== null ? z.y : 0;
          (N.setTexture2D(n, 0), j.copyTexSubImage2D(j.TEXTURE_2D, W, 0, 0, MA, tA, H, $), R.unbindTexture());
        }));
      let OG = j.createFramebuffer(),
        VG = j.createFramebuffer();
      ((this.copyTextureToTexture = function (n, z, W = null, X = null, H = 0, $ = null) {
        let MA, tA, oA, aA, LA, cA, jA, dA, BB;
        $ === null &&
          (H !== 0
            ? (cC(
                "WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels.",
              ),
              ($ = H),
              (H = 0))
            : ($ = 0));
        let gB = n.isCompressedTexture ? n.mipmaps[$] : n.image;
        if (W !== null)
          ((MA = W.max.x - W.min.x),
            (tA = W.max.y - W.min.y),
            (oA = W.isBox3 ? W.max.z - W.min.z : 1),
            (aA = W.min.x),
            (LA = W.min.y),
            (cA = W.isBox3 ? W.min.z : 0));
        else {
          let dB = Math.pow(2, -H);
          ((MA = Math.floor(gB.width * dB)),
            (tA = Math.floor(gB.height * dB)),
            (oA = n.isDataArrayTexture ? gB.depth : n.isData3DTexture ? Math.floor(gB.depth * dB) : 1),
            (aA = 0),
            (LA = 0),
            (cA = 0));
        }
        X !== null ? ((jA = X.x), (dA = X.y), (BB = X.z)) : ((jA = 0), (dA = 0), (BB = 0));
        let XA = KA.convert(z.format),
          NA = KA.convert(z.type),
          $A;
        (z.isData3DTexture
          ? (N.setTexture3D(z, 0), ($A = j.TEXTURE_3D))
          : z.isDataArrayTexture || z.isCompressedArrayTexture
            ? (N.setTexture2DArray(z, 0), ($A = j.TEXTURE_2D_ARRAY))
            : (N.setTexture2D(z, 0), ($A = j.TEXTURE_2D)),
          j.pixelStorei(j.UNPACK_FLIP_Y_WEBGL, z.flipY),
          j.pixelStorei(j.UNPACK_PREMULTIPLY_ALPHA_WEBGL, z.premultiplyAlpha),
          j.pixelStorei(j.UNPACK_ALIGNMENT, z.unpackAlignment));
        let kB = j.getParameter(j.UNPACK_ROW_LENGTH),
          lA = j.getParameter(j.UNPACK_IMAGE_HEIGHT),
          UA = j.getParameter(j.UNPACK_SKIP_PIXELS),
          uB = j.getParameter(j.UNPACK_SKIP_ROWS),
          Bw = j.getParameter(j.UNPACK_SKIP_IMAGES);
        (j.pixelStorei(j.UNPACK_ROW_LENGTH, gB.width),
          j.pixelStorei(j.UNPACK_IMAGE_HEIGHT, gB.height),
          j.pixelStorei(j.UNPACK_SKIP_PIXELS, aA),
          j.pixelStorei(j.UNPACK_SKIP_ROWS, LA),
          j.pixelStorei(j.UNPACK_SKIP_IMAGES, cA));
        let PE = n.isDataArrayTexture || n.isData3DTexture,
          vg = z.isDataArrayTexture || z.isData3DTexture;
        if (n.isDepthTexture) {
          let dB = K.get(n),
            DC = K.get(z),
            sg = K.get(dB.__renderTarget),
            gw = K.get(DC.__renderTarget);
          (R.bindFramebuffer(j.READ_FRAMEBUFFER, sg.__webglFramebuffer),
            R.bindFramebuffer(j.DRAW_FRAMEBUFFER, gw.__webglFramebuffer));
          for (let sC = 0; sC < oA; sC++)
            (PE &&
              (j.framebufferTextureLayer(j.READ_FRAMEBUFFER, j.COLOR_ATTACHMENT0, K.get(n).__webglTexture, H, cA + sC),
              j.framebufferTextureLayer(j.DRAW_FRAMEBUFFER, j.COLOR_ATTACHMENT0, K.get(z).__webglTexture, $, BB + sC)),
              j.blitFramebuffer(aA, LA, MA, tA, jA, dA, MA, tA, j.DEPTH_BUFFER_BIT, j.NEAREST));
          (R.bindFramebuffer(j.READ_FRAMEBUFFER, null), R.bindFramebuffer(j.DRAW_FRAMEBUFFER, null));
        } else if (H !== 0 || n.isRenderTargetTexture || K.has(n)) {
          let dB = K.get(n),
            DC = K.get(z);
          (R.bindFramebuffer(j.READ_FRAMEBUFFER, OG), R.bindFramebuffer(j.DRAW_FRAMEBUFFER, VG));
          for (let sg = 0; sg < oA; sg++)
            (PE
              ? j.framebufferTextureLayer(j.READ_FRAMEBUFFER, j.COLOR_ATTACHMENT0, dB.__webglTexture, H, cA + sg)
              : j.framebufferTexture2D(j.READ_FRAMEBUFFER, j.COLOR_ATTACHMENT0, j.TEXTURE_2D, dB.__webglTexture, H),
              vg
                ? j.framebufferTextureLayer(j.DRAW_FRAMEBUFFER, j.COLOR_ATTACHMENT0, DC.__webglTexture, $, BB + sg)
                : j.framebufferTexture2D(j.DRAW_FRAMEBUFFER, j.COLOR_ATTACHMENT0, j.TEXTURE_2D, DC.__webglTexture, $),
              H !== 0
                ? j.blitFramebuffer(aA, LA, MA, tA, jA, dA, MA, tA, j.COLOR_BUFFER_BIT, j.NEAREST)
                : vg
                  ? j.copyTexSubImage3D($A, $, jA, dA, BB + sg, aA, LA, MA, tA)
                  : j.copyTexSubImage2D($A, $, jA, dA, aA, LA, MA, tA));
          (R.bindFramebuffer(j.READ_FRAMEBUFFER, null), R.bindFramebuffer(j.DRAW_FRAMEBUFFER, null));
        } else
          vg
            ? n.isDataTexture || n.isData3DTexture
              ? j.texSubImage3D($A, $, jA, dA, BB, MA, tA, oA, XA, NA, gB.data)
              : z.isCompressedArrayTexture
                ? j.compressedTexSubImage3D($A, $, jA, dA, BB, MA, tA, oA, XA, gB.data)
                : j.texSubImage3D($A, $, jA, dA, BB, MA, tA, oA, XA, NA, gB)
            : n.isDataTexture
              ? j.texSubImage2D(j.TEXTURE_2D, $, jA, dA, MA, tA, XA, NA, gB.data)
              : n.isCompressedTexture
                ? j.compressedTexSubImage2D(j.TEXTURE_2D, $, jA, dA, gB.width, gB.height, XA, gB.data)
                : j.texSubImage2D(j.TEXTURE_2D, $, jA, dA, MA, tA, XA, NA, gB);
        (j.pixelStorei(j.UNPACK_ROW_LENGTH, kB),
          j.pixelStorei(j.UNPACK_IMAGE_HEIGHT, lA),
          j.pixelStorei(j.UNPACK_SKIP_PIXELS, UA),
          j.pixelStorei(j.UNPACK_SKIP_ROWS, uB),
          j.pixelStorei(j.UNPACK_SKIP_IMAGES, Bw),
          $ === 0 && z.generateMipmaps && j.generateMipmap($A),
          R.unbindTexture());
      }),
        (this.initRenderTarget = function (n) {
          K.get(n).__webglFramebuffer === void 0 && N.setupRenderTarget(n);
        }),
        (this.initTexture = function (n) {
          (n.isCubeTexture
            ? N.setTextureCube(n, 0)
            : n.isData3DTexture
              ? N.setTexture3D(n, 0)
              : n.isDataArrayTexture || n.isCompressedArrayTexture
                ? N.setTexture2DArray(n, 0)
                : N.setTexture2D(n, 0),
            R.unbindTexture());
        }),
        (this.resetState = function () {
          ((L = 0), (f = 0), (m = null), R.reset(), xB.reset());
        }),
        typeof __THREE_DEVTOOLS__ < "u" &&
          __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe", { detail: this })));
    }
    get coordinateSystem() {
      return hg;
    }
    get outputColorSpace() {
      return this._outputColorSpace;
    }
    set outputColorSpace(A) {
      this._outputColorSpace = A;
      let B = this.getContext();
      ((B.drawingBufferColorSpace = uA._getDrawingBufferColorSpace(A)),
        (B.unpackColorSpace = uA._getUnpackColorSpace()));
    }
  };
