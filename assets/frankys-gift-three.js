/* three.js r128 (MIT licence), trimmed to the parts the FRANKY'S gift card page uses */
(() => {
  var Sc = 0, La = 1, Ec = 2;
  var Xl = 1, ca = 2, yi = 3, us = 0, $e = 1, ri = 2, Yl = 1;
  var _i = 0, wi = 1, Pr = 2, Ra = 3, Ca = 4, Tc = 5, Gn = 100, Ac = 101, Lc = 102, Pa = 103, Ia = 104, Rc = 200, Cc = 201, Pc = 202, Ic = 203, Zl = 204, Jl = 205, Dc = 206, Fc = 207, Nc = 208, Bc = 209, zc = 210, Oc = 0, Uc = 1, Hc = 2, $s = 3, Gc = 4, kc = 5, Vc = 6, Wc = 7, ds = 0, qc = 1, Xc = 2, bi = 0, Yc = 1, Zc = 2, Jc = 3, jc = 4, $c = 5, jl = 300, ha = 301, ua = 302, Da = 303, Fa = 304, da = 306, fa = 307, Li = 1e3, mt = 1001, Qs = 1002, ot = 1003, Na = 1004;
  var Ba = 1005;
  var xt = 1006, Qc = 1007;
  var pa = 1008;
  var ma = 1009, Kc = 1010, eh = 1011, Ir = 1012, th = 1013, Rr = 1014, en = 1015, Dr = 1016, nh = 1017, ih = 1018, rh = 1019, Mi = 1020, sh = 1021, xn = 1022, Et = 1023, oh = 1024, ah = 1025;
  var qn = 1026, Ri = 1027, lh = 1028, ch = 1029, hh = 1030, uh = 1031, dh = 1032, fh = 1033, za = 33776, Oa = 33777, Ua = 33778, Ha = 33779, Ga = 35840, ka = 35841, Va = 35842, Wa = 35843, ph = 36196, qa = 37492, Xa = 37496, mh = 37808, gh = 37809, xh = 37810, yh = 37811, vh = 37812, _h = 37813, wh = 37814, bh = 37815, Mh = 37816, Sh = 37817, Eh = 37818, Th = 37819, Ah = 37820, Lh = 37821, Rh = 36492, Ch = 37840, Ph = 37841, Ih = 37842, Dh = 37843, Fh = 37844, Nh = 37845, Bh = 37846, zh = 37847, Oh = 37848, Uh = 37849, Hh = 37850, Gh = 37851, kh = 37852, Vh = 37853, Wh = 2200, qh = 2201, Xh = 2202, Fr = 2300, Nr = 2301, gs = 2302, kn = 2400, Vn = 2401, Br = 2402, ga = 2500, $l = 2501, Yh = 0;
  var si = 3e3, Qi = 3001, Ql = 3007, Kl = 3002, Zh = 3003, ec = 3004, tc = 3005, nc = 3006, Jh = 3200, xa = 3201, oi = 0, jh = 1;
  var xs = 7680;
  var $h = 519, Ci = 35044, zr = 35048;
  var Ya = "300 es", Vt = class {
    addEventListener(e, t) {
      this._listeners === void 0 && (this._listeners = {});
      let n = this._listeners;
      n[e] === void 0 && (n[e] = []), n[e].indexOf(t) === -1 && n[e].push(t);
    }
    hasEventListener(e, t) {
      if (this._listeners === void 0) return false;
      let n = this._listeners;
      return n[e] !== void 0 && n[e].indexOf(t) !== -1;
    }
    removeEventListener(e, t) {
      if (this._listeners === void 0) return;
      let i = this._listeners[e];
      if (i !== void 0) {
        let s = i.indexOf(t);
        s !== -1 && i.splice(s, 1);
      }
    }
    dispatchEvent(e) {
      if (this._listeners === void 0) return;
      let n = this._listeners[e.type];
      if (n !== void 0) {
        e.target = this;
        let i = n.slice(0);
        for (let s = 0, o = i.length; s < o; s++)
          i[s].call(this, e);
        e.target = null;
      }
    }
  }, Ke = [];
  for (let r = 0; r < 256; r++)
    Ke[r] = (r < 16 ? "0" : "") + r.toString(16);
  var ys = Math.PI / 180, Ks = 180 / Math.PI;
  function Tt() {
    let r = Math.random() * 4294967295 | 0, e = Math.random() * 4294967295 | 0, t = Math.random() * 4294967295 | 0, n = Math.random() * 4294967295 | 0;
    return (Ke[r & 255] + Ke[r >> 8 & 255] + Ke[r >> 16 & 255] + Ke[r >> 24 & 255] + "-" + Ke[e & 255] + Ke[e >> 8 & 255] + "-" + Ke[e >> 16 & 15 | 64] + Ke[e >> 24 & 255] + "-" + Ke[t & 63 | 128] + Ke[t >> 8 & 255] + "-" + Ke[t >> 16 & 255] + Ke[t >> 24 & 255] + Ke[n & 255] + Ke[n >> 8 & 255] + Ke[n >> 16 & 255] + Ke[n >> 24 & 255]).toUpperCase();
  }
  function ht(r, e, t) {
    return Math.max(e, Math.min(t, r));
  }
  function Qh(r, e) {
    return (r % e + e) % e;
  }
  function vs(r, e, t) {
    return (1 - t) * r + t * e;
  }
  function Za(r) {
    return (r & r - 1) === 0 && r !== 0;
  }
  function Kh(r) {
    return Math.pow(2, Math.ceil(Math.log(r) / Math.LN2));
  }
  function eu(r) {
    return Math.pow(2, Math.floor(Math.log(r) / Math.LN2));
  }
  var X = class {
    constructor(e = 0, t = 0) {
      this.x = e, this.y = t;
    }
    get width() {
      return this.x;
    }
    set width(e) {
      this.x = e;
    }
    get height() {
      return this.y;
    }
    set height(e) {
      this.y = e;
    }
    set(e, t) {
      return this.x = e, this.y = t, this;
    }
    setScalar(e) {
      return this.x = e, this.y = e, this;
    }
    setX(e) {
      return this.x = e, this;
    }
    setY(e) {
      return this.y = e, this;
    }
    setComponent(e, t) {
      switch (e) {
        case 0:
          this.x = t;
          break;
        case 1:
          this.y = t;
          break;
        default:
          throw new Error("index is out of range: " + e);
      }
      return this;
    }
    getComponent(e) {
      switch (e) {
        case 0:
          return this.x;
        case 1:
          return this.y;
        default:
          throw new Error("index is out of range: " + e);
      }
    }
    clone() {
      return new this.constructor(this.x, this.y);
    }
    copy(e) {
      return this.x = e.x, this.y = e.y, this;
    }
    add(e, t) {
      return t !== void 0 ? (console.warn("THREE.Vector2: .add() now only accepts one argument. Use .addVectors( a, b ) instead."), this.addVectors(e, t)) : (this.x += e.x, this.y += e.y, this);
    }
    addScalar(e) {
      return this.x += e, this.y += e, this;
    }
    addVectors(e, t) {
      return this.x = e.x + t.x, this.y = e.y + t.y, this;
    }
    addScaledVector(e, t) {
      return this.x += e.x * t, this.y += e.y * t, this;
    }
    sub(e, t) {
      return t !== void 0 ? (console.warn("THREE.Vector2: .sub() now only accepts one argument. Use .subVectors( a, b ) instead."), this.subVectors(e, t)) : (this.x -= e.x, this.y -= e.y, this);
    }
    subScalar(e) {
      return this.x -= e, this.y -= e, this;
    }
    subVectors(e, t) {
      return this.x = e.x - t.x, this.y = e.y - t.y, this;
    }
    multiply(e) {
      return this.x *= e.x, this.y *= e.y, this;
    }
    multiplyScalar(e) {
      return this.x *= e, this.y *= e, this;
    }
    divide(e) {
      return this.x /= e.x, this.y /= e.y, this;
    }
    divideScalar(e) {
      return this.multiplyScalar(1 / e);
    }
    applyMatrix3(e) {
      let t = this.x, n = this.y, i = e.elements;
      return this.x = i[0] * t + i[3] * n + i[6], this.y = i[1] * t + i[4] * n + i[7], this;
    }
    min(e) {
      return this.x = Math.min(this.x, e.x), this.y = Math.min(this.y, e.y), this;
    }
    max(e) {
      return this.x = Math.max(this.x, e.x), this.y = Math.max(this.y, e.y), this;
    }
    clamp(e, t) {
      return this.x = Math.max(e.x, Math.min(t.x, this.x)), this.y = Math.max(e.y, Math.min(t.y, this.y)), this;
    }
    clampScalar(e, t) {
      return this.x = Math.max(e, Math.min(t, this.x)), this.y = Math.max(e, Math.min(t, this.y)), this;
    }
    clampLength(e, t) {
      let n = this.length();
      return this.divideScalar(n || 1).multiplyScalar(Math.max(e, Math.min(t, n)));
    }
    floor() {
      return this.x = Math.floor(this.x), this.y = Math.floor(this.y), this;
    }
    ceil() {
      return this.x = Math.ceil(this.x), this.y = Math.ceil(this.y), this;
    }
    round() {
      return this.x = Math.round(this.x), this.y = Math.round(this.y), this;
    }
    roundToZero() {
      return this.x = this.x < 0 ? Math.ceil(this.x) : Math.floor(this.x), this.y = this.y < 0 ? Math.ceil(this.y) : Math.floor(this.y), this;
    }
    negate() {
      return this.x = -this.x, this.y = -this.y, this;
    }
    dot(e) {
      return this.x * e.x + this.y * e.y;
    }
    cross(e) {
      return this.x * e.y - this.y * e.x;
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
    distanceTo(e) {
      return Math.sqrt(this.distanceToSquared(e));
    }
    distanceToSquared(e) {
      let t = this.x - e.x, n = this.y - e.y;
      return t * t + n * n;
    }
    manhattanDistanceTo(e) {
      return Math.abs(this.x - e.x) + Math.abs(this.y - e.y);
    }
    setLength(e) {
      return this.normalize().multiplyScalar(e);
    }
    lerp(e, t) {
      return this.x += (e.x - this.x) * t, this.y += (e.y - this.y) * t, this;
    }
    lerpVectors(e, t, n) {
      return this.x = e.x + (t.x - e.x) * n, this.y = e.y + (t.y - e.y) * n, this;
    }
    equals(e) {
      return e.x === this.x && e.y === this.y;
    }
    fromArray(e, t = 0) {
      return this.x = e[t], this.y = e[t + 1], this;
    }
    toArray(e = [], t = 0) {
      return e[t] = this.x, e[t + 1] = this.y, e;
    }
    fromBufferAttribute(e, t, n) {
      return n !== void 0 && console.warn("THREE.Vector2: offset has been removed from .fromBufferAttribute()."), this.x = e.getX(t), this.y = e.getY(t), this;
    }
    rotateAround(e, t) {
      let n = Math.cos(t), i = Math.sin(t), s = this.x - e.x, o = this.y - e.y;
      return this.x = s * n - o * i + e.x, this.y = s * i + o * n + e.y, this;
    }
    random() {
      return this.x = Math.random(), this.y = Math.random(), this;
    }
  };
  X.prototype.isVector2 = true;
  var Ze = class {
    constructor() {
      this.elements = [
        1,
        0,
        0,
        0,
        1,
        0,
        0,
        0,
        1
      ], arguments.length > 0 && console.error("THREE.Matrix3: the constructor no longer reads arguments. use .set() instead.");
    }
    set(e, t, n, i, s, o, a, l, c) {
      let h = this.elements;
      return h[0] = e, h[1] = i, h[2] = a, h[3] = t, h[4] = s, h[5] = l, h[6] = n, h[7] = o, h[8] = c, this;
    }
    identity() {
      return this.set(
        1,
        0,
        0,
        0,
        1,
        0,
        0,
        0,
        1
      ), this;
    }
    copy(e) {
      let t = this.elements, n = e.elements;
      return t[0] = n[0], t[1] = n[1], t[2] = n[2], t[3] = n[3], t[4] = n[4], t[5] = n[5], t[6] = n[6], t[7] = n[7], t[8] = n[8], this;
    }
    extractBasis(e, t, n) {
      return e.setFromMatrix3Column(this, 0), t.setFromMatrix3Column(this, 1), n.setFromMatrix3Column(this, 2), this;
    }
    setFromMatrix4(e) {
      let t = e.elements;
      return this.set(
        t[0],
        t[4],
        t[8],
        t[1],
        t[5],
        t[9],
        t[2],
        t[6],
        t[10]
      ), this;
    }
    multiply(e) {
      return this.multiplyMatrices(this, e);
    }
    premultiply(e) {
      return this.multiplyMatrices(e, this);
    }
    multiplyMatrices(e, t) {
      let n = e.elements, i = t.elements, s = this.elements, o = n[0], a = n[3], l = n[6], c = n[1], h = n[4], u = n[7], d = n[2], f = n[5], m = n[8], x = i[0], y = i[3], g = i[6], p = i[1], E = i[4], S = i[7], T = i[2], v = i[5], C = i[8];
      return s[0] = o * x + a * p + l * T, s[3] = o * y + a * E + l * v, s[6] = o * g + a * S + l * C, s[1] = c * x + h * p + u * T, s[4] = c * y + h * E + u * v, s[7] = c * g + h * S + u * C, s[2] = d * x + f * p + m * T, s[5] = d * y + f * E + m * v, s[8] = d * g + f * S + m * C, this;
    }
    multiplyScalar(e) {
      let t = this.elements;
      return t[0] *= e, t[3] *= e, t[6] *= e, t[1] *= e, t[4] *= e, t[7] *= e, t[2] *= e, t[5] *= e, t[8] *= e, this;
    }
    determinant() {
      let e = this.elements, t = e[0], n = e[1], i = e[2], s = e[3], o = e[4], a = e[5], l = e[6], c = e[7], h = e[8];
      return t * o * h - t * a * c - n * s * h + n * a * l + i * s * c - i * o * l;
    }
    invert() {
      let e = this.elements, t = e[0], n = e[1], i = e[2], s = e[3], o = e[4], a = e[5], l = e[6], c = e[7], h = e[8], u = h * o - a * c, d = a * l - h * s, f = c * s - o * l, m = t * u + n * d + i * f;
      if (m === 0) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0);
      let x = 1 / m;
      return e[0] = u * x, e[1] = (i * c - h * n) * x, e[2] = (a * n - i * o) * x, e[3] = d * x, e[4] = (h * t - i * l) * x, e[5] = (i * s - a * t) * x, e[6] = f * x, e[7] = (n * l - c * t) * x, e[8] = (o * t - n * s) * x, this;
    }
    transpose() {
      let e, t = this.elements;
      return e = t[1], t[1] = t[3], t[3] = e, e = t[2], t[2] = t[6], t[6] = e, e = t[5], t[5] = t[7], t[7] = e, this;
    }
    getNormalMatrix(e) {
      return this.setFromMatrix4(e).invert().transpose();
    }
    transposeIntoArray(e) {
      let t = this.elements;
      return e[0] = t[0], e[1] = t[3], e[2] = t[6], e[3] = t[1], e[4] = t[4], e[5] = t[7], e[6] = t[2], e[7] = t[5], e[8] = t[8], this;
    }
    setUvTransform(e, t, n, i, s, o, a) {
      let l = Math.cos(s), c = Math.sin(s);
      return this.set(
        n * l,
        n * c,
        -n * (l * o + c * a) + o + e,
        -i * c,
        i * l,
        -i * (-c * o + l * a) + a + t,
        0,
        0,
        1
      ), this;
    }
    scale(e, t) {
      let n = this.elements;
      return n[0] *= e, n[3] *= e, n[6] *= e, n[1] *= t, n[4] *= t, n[7] *= t, this;
    }
    rotate(e) {
      let t = Math.cos(e), n = Math.sin(e), i = this.elements, s = i[0], o = i[3], a = i[6], l = i[1], c = i[4], h = i[7];
      return i[0] = t * s + n * l, i[3] = t * o + n * c, i[6] = t * a + n * h, i[1] = -n * s + t * l, i[4] = -n * o + t * c, i[7] = -n * a + t * h, this;
    }
    translate(e, t) {
      let n = this.elements;
      return n[0] += e * n[2], n[3] += e * n[5], n[6] += e * n[8], n[1] += t * n[2], n[4] += t * n[5], n[7] += t * n[8], this;
    }
    equals(e) {
      let t = this.elements, n = e.elements;
      for (let i = 0; i < 9; i++)
        if (t[i] !== n[i]) return false;
      return true;
    }
    fromArray(e, t = 0) {
      for (let n = 0; n < 9; n++)
        this.elements[n] = e[n + t];
      return this;
    }
    toArray(e = [], t = 0) {
      let n = this.elements;
      return e[t] = n[0], e[t + 1] = n[1], e[t + 2] = n[2], e[t + 3] = n[3], e[t + 4] = n[4], e[t + 5] = n[5], e[t + 6] = n[6], e[t + 7] = n[7], e[t + 8] = n[8], e;
    }
    clone() {
      return new this.constructor().fromArray(this.elements);
    }
  };
  Ze.prototype.isMatrix3 = true;
  var Mn, nn = class {
    static getDataURL(e) {
      if (/^data:/i.test(e.src) || typeof HTMLCanvasElement > "u")
        return e.src;
      let t;
      if (e instanceof HTMLCanvasElement)
        t = e;
      else {
        Mn === void 0 && (Mn = document.createElementNS("http://www.w3.org/1999/xhtml", "canvas")), Mn.width = e.width, Mn.height = e.height;
        let n = Mn.getContext("2d");
        e instanceof ImageData ? n.putImageData(e, 0, 0) : n.drawImage(e, 0, 0, e.width, e.height), t = Mn;
      }
      return t.width > 2048 || t.height > 2048 ? (console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons", e), t.toDataURL("image/jpeg", 0.6)) : t.toDataURL("image/png");
    }
  }, tu = 0, it = class r extends Vt {
    constructor(e = r.DEFAULT_IMAGE, t = r.DEFAULT_MAPPING, n = mt, i = mt, s = xt, o = pa, a = Et, l = ma, c = 1, h = si) {
      super(), Object.defineProperty(this, "id", { value: tu++ }), this.uuid = Tt(), this.name = "", this.image = e, this.mipmaps = [], this.mapping = t, this.wrapS = n, this.wrapT = i, this.magFilter = s, this.minFilter = o, this.anisotropy = c, this.format = a, this.internalFormat = null, this.type = l, this.offset = new X(0, 0), this.repeat = new X(1, 1), this.center = new X(0, 0), this.rotation = 0, this.matrixAutoUpdate = true, this.matrix = new Ze(), this.generateMipmaps = true, this.premultiplyAlpha = false, this.flipY = true, this.unpackAlignment = 4, this.encoding = h, this.version = 0, this.onUpdate = null;
    }
    updateMatrix() {
      this.matrix.setUvTransform(this.offset.x, this.offset.y, this.repeat.x, this.repeat.y, this.rotation, this.center.x, this.center.y);
    }
    clone() {
      return new this.constructor().copy(this);
    }
    copy(e) {
      return this.name = e.name, this.image = e.image, this.mipmaps = e.mipmaps.slice(0), this.mapping = e.mapping, this.wrapS = e.wrapS, this.wrapT = e.wrapT, this.magFilter = e.magFilter, this.minFilter = e.minFilter, this.anisotropy = e.anisotropy, this.format = e.format, this.internalFormat = e.internalFormat, this.type = e.type, this.offset.copy(e.offset), this.repeat.copy(e.repeat), this.center.copy(e.center), this.rotation = e.rotation, this.matrixAutoUpdate = e.matrixAutoUpdate, this.matrix.copy(e.matrix), this.generateMipmaps = e.generateMipmaps, this.premultiplyAlpha = e.premultiplyAlpha, this.flipY = e.flipY, this.unpackAlignment = e.unpackAlignment, this.encoding = e.encoding, this;
    }
    toJSON(e) {
      let t = e === void 0 || typeof e == "string";
      if (!t && e.textures[this.uuid] !== void 0)
        return e.textures[this.uuid];
      let n = {
        metadata: {
          version: 4.5,
          type: "Texture",
          generator: "Texture.toJSON"
        },
        uuid: this.uuid,
        name: this.name,
        mapping: this.mapping,
        repeat: [this.repeat.x, this.repeat.y],
        offset: [this.offset.x, this.offset.y],
        center: [this.center.x, this.center.y],
        rotation: this.rotation,
        wrap: [this.wrapS, this.wrapT],
        format: this.format,
        type: this.type,
        encoding: this.encoding,
        minFilter: this.minFilter,
        magFilter: this.magFilter,
        anisotropy: this.anisotropy,
        flipY: this.flipY,
        premultiplyAlpha: this.premultiplyAlpha,
        unpackAlignment: this.unpackAlignment
      };
      if (this.image !== void 0) {
        let i = this.image;
        if (i.uuid === void 0 && (i.uuid = Tt()), !t && e.images[i.uuid] === void 0) {
          let s;
          if (Array.isArray(i)) {
            s = [];
            for (let o = 0, a = i.length; o < a; o++)
              i[o].isDataTexture ? s.push(_s(i[o].image)) : s.push(_s(i[o]));
          } else
            s = _s(i);
          e.images[i.uuid] = {
            uuid: i.uuid,
            url: s
          };
        }
        n.image = i.uuid;
      }
      return t || (e.textures[this.uuid] = n), n;
    }
    dispose() {
      this.dispatchEvent({ type: "dispose" });
    }
    transformUv(e) {
      if (this.mapping !== jl) return e;
      if (e.applyMatrix3(this.matrix), e.x < 0 || e.x > 1)
        switch (this.wrapS) {
          case Li:
            e.x = e.x - Math.floor(e.x);
            break;
          case mt:
            e.x = e.x < 0 ? 0 : 1;
            break;
          case Qs:
            Math.abs(Math.floor(e.x) % 2) === 1 ? e.x = Math.ceil(e.x) - e.x : e.x = e.x - Math.floor(e.x);
            break;
        }
      if (e.y < 0 || e.y > 1)
        switch (this.wrapT) {
          case Li:
            e.y = e.y - Math.floor(e.y);
            break;
          case mt:
            e.y = e.y < 0 ? 0 : 1;
            break;
          case Qs:
            Math.abs(Math.floor(e.y) % 2) === 1 ? e.y = Math.ceil(e.y) - e.y : e.y = e.y - Math.floor(e.y);
            break;
        }
      return this.flipY && (e.y = 1 - e.y), e;
    }
    set needsUpdate(e) {
      e === true && this.version++;
    }
  };
  it.DEFAULT_IMAGE = void 0;
  it.DEFAULT_MAPPING = jl;
  it.prototype.isTexture = true;
  function _s(r) {
    return typeof HTMLImageElement < "u" && r instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && r instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && r instanceof ImageBitmap ? nn.getDataURL(r) : r.data ? {
      data: Array.prototype.slice.call(r.data),
      width: r.width,
      height: r.height,
      type: r.data.constructor.name
    } : (console.warn("THREE.Texture: Unable to serialize Texture."), {});
  }
  var Re = class {
    constructor(e = 0, t = 0, n = 0, i = 1) {
      this.x = e, this.y = t, this.z = n, this.w = i;
    }
    get width() {
      return this.z;
    }
    set width(e) {
      this.z = e;
    }
    get height() {
      return this.w;
    }
    set height(e) {
      this.w = e;
    }
    set(e, t, n, i) {
      return this.x = e, this.y = t, this.z = n, this.w = i, this;
    }
    setScalar(e) {
      return this.x = e, this.y = e, this.z = e, this.w = e, this;
    }
    setX(e) {
      return this.x = e, this;
    }
    setY(e) {
      return this.y = e, this;
    }
    setZ(e) {
      return this.z = e, this;
    }
    setW(e) {
      return this.w = e, this;
    }
    setComponent(e, t) {
      switch (e) {
        case 0:
          this.x = t;
          break;
        case 1:
          this.y = t;
          break;
        case 2:
          this.z = t;
          break;
        case 3:
          this.w = t;
          break;
        default:
          throw new Error("index is out of range: " + e);
      }
      return this;
    }
    getComponent(e) {
      switch (e) {
        case 0:
          return this.x;
        case 1:
          return this.y;
        case 2:
          return this.z;
        case 3:
          return this.w;
        default:
          throw new Error("index is out of range: " + e);
      }
    }
    clone() {
      return new this.constructor(this.x, this.y, this.z, this.w);
    }
    copy(e) {
      return this.x = e.x, this.y = e.y, this.z = e.z, this.w = e.w !== void 0 ? e.w : 1, this;
    }
    add(e, t) {
      return t !== void 0 ? (console.warn("THREE.Vector4: .add() now only accepts one argument. Use .addVectors( a, b ) instead."), this.addVectors(e, t)) : (this.x += e.x, this.y += e.y, this.z += e.z, this.w += e.w, this);
    }
    addScalar(e) {
      return this.x += e, this.y += e, this.z += e, this.w += e, this;
    }
    addVectors(e, t) {
      return this.x = e.x + t.x, this.y = e.y + t.y, this.z = e.z + t.z, this.w = e.w + t.w, this;
    }
    addScaledVector(e, t) {
      return this.x += e.x * t, this.y += e.y * t, this.z += e.z * t, this.w += e.w * t, this;
    }
    sub(e, t) {
      return t !== void 0 ? (console.warn("THREE.Vector4: .sub() now only accepts one argument. Use .subVectors( a, b ) instead."), this.subVectors(e, t)) : (this.x -= e.x, this.y -= e.y, this.z -= e.z, this.w -= e.w, this);
    }
    subScalar(e) {
      return this.x -= e, this.y -= e, this.z -= e, this.w -= e, this;
    }
    subVectors(e, t) {
      return this.x = e.x - t.x, this.y = e.y - t.y, this.z = e.z - t.z, this.w = e.w - t.w, this;
    }
    multiply(e) {
      return this.x *= e.x, this.y *= e.y, this.z *= e.z, this.w *= e.w, this;
    }
    multiplyScalar(e) {
      return this.x *= e, this.y *= e, this.z *= e, this.w *= e, this;
    }
    applyMatrix4(e) {
      let t = this.x, n = this.y, i = this.z, s = this.w, o = e.elements;
      return this.x = o[0] * t + o[4] * n + o[8] * i + o[12] * s, this.y = o[1] * t + o[5] * n + o[9] * i + o[13] * s, this.z = o[2] * t + o[6] * n + o[10] * i + o[14] * s, this.w = o[3] * t + o[7] * n + o[11] * i + o[15] * s, this;
    }
    divideScalar(e) {
      return this.multiplyScalar(1 / e);
    }
    setAxisAngleFromQuaternion(e) {
      this.w = 2 * Math.acos(e.w);
      let t = Math.sqrt(1 - e.w * e.w);
      return t < 1e-4 ? (this.x = 1, this.y = 0, this.z = 0) : (this.x = e.x / t, this.y = e.y / t, this.z = e.z / t), this;
    }
    setAxisAngleFromRotationMatrix(e) {
      let t, n, i, s, l = e.elements, c = l[0], h = l[4], u = l[8], d = l[1], f = l[5], m = l[9], x = l[2], y = l[6], g = l[10];
      if (Math.abs(h - d) < 0.01 && Math.abs(u - x) < 0.01 && Math.abs(m - y) < 0.01) {
        if (Math.abs(h + d) < 0.1 && Math.abs(u + x) < 0.1 && Math.abs(m + y) < 0.1 && Math.abs(c + f + g - 3) < 0.1)
          return this.set(1, 0, 0, 0), this;
        t = Math.PI;
        let E = (c + 1) / 2, S = (f + 1) / 2, T = (g + 1) / 2, v = (h + d) / 4, C = (u + x) / 4, F = (m + y) / 4;
        return E > S && E > T ? E < 0.01 ? (n = 0, i = 0.707106781, s = 0.707106781) : (n = Math.sqrt(E), i = v / n, s = C / n) : S > T ? S < 0.01 ? (n = 0.707106781, i = 0, s = 0.707106781) : (i = Math.sqrt(S), n = v / i, s = F / i) : T < 0.01 ? (n = 0.707106781, i = 0.707106781, s = 0) : (s = Math.sqrt(T), n = C / s, i = F / s), this.set(n, i, s, t), this;
      }
      let p = Math.sqrt((y - m) * (y - m) + (u - x) * (u - x) + (d - h) * (d - h));
      return Math.abs(p) < 1e-3 && (p = 1), this.x = (y - m) / p, this.y = (u - x) / p, this.z = (d - h) / p, this.w = Math.acos((c + f + g - 1) / 2), this;
    }
    min(e) {
      return this.x = Math.min(this.x, e.x), this.y = Math.min(this.y, e.y), this.z = Math.min(this.z, e.z), this.w = Math.min(this.w, e.w), this;
    }
    max(e) {
      return this.x = Math.max(this.x, e.x), this.y = Math.max(this.y, e.y), this.z = Math.max(this.z, e.z), this.w = Math.max(this.w, e.w), this;
    }
    clamp(e, t) {
      return this.x = Math.max(e.x, Math.min(t.x, this.x)), this.y = Math.max(e.y, Math.min(t.y, this.y)), this.z = Math.max(e.z, Math.min(t.z, this.z)), this.w = Math.max(e.w, Math.min(t.w, this.w)), this;
    }
    clampScalar(e, t) {
      return this.x = Math.max(e, Math.min(t, this.x)), this.y = Math.max(e, Math.min(t, this.y)), this.z = Math.max(e, Math.min(t, this.z)), this.w = Math.max(e, Math.min(t, this.w)), this;
    }
    clampLength(e, t) {
      let n = this.length();
      return this.divideScalar(n || 1).multiplyScalar(Math.max(e, Math.min(t, n)));
    }
    floor() {
      return this.x = Math.floor(this.x), this.y = Math.floor(this.y), this.z = Math.floor(this.z), this.w = Math.floor(this.w), this;
    }
    ceil() {
      return this.x = Math.ceil(this.x), this.y = Math.ceil(this.y), this.z = Math.ceil(this.z), this.w = Math.ceil(this.w), this;
    }
    round() {
      return this.x = Math.round(this.x), this.y = Math.round(this.y), this.z = Math.round(this.z), this.w = Math.round(this.w), this;
    }
    roundToZero() {
      return this.x = this.x < 0 ? Math.ceil(this.x) : Math.floor(this.x), this.y = this.y < 0 ? Math.ceil(this.y) : Math.floor(this.y), this.z = this.z < 0 ? Math.ceil(this.z) : Math.floor(this.z), this.w = this.w < 0 ? Math.ceil(this.w) : Math.floor(this.w), this;
    }
    negate() {
      return this.x = -this.x, this.y = -this.y, this.z = -this.z, this.w = -this.w, this;
    }
    dot(e) {
      return this.x * e.x + this.y * e.y + this.z * e.z + this.w * e.w;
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
    setLength(e) {
      return this.normalize().multiplyScalar(e);
    }
    lerp(e, t) {
      return this.x += (e.x - this.x) * t, this.y += (e.y - this.y) * t, this.z += (e.z - this.z) * t, this.w += (e.w - this.w) * t, this;
    }
    lerpVectors(e, t, n) {
      return this.x = e.x + (t.x - e.x) * n, this.y = e.y + (t.y - e.y) * n, this.z = e.z + (t.z - e.z) * n, this.w = e.w + (t.w - e.w) * n, this;
    }
    equals(e) {
      return e.x === this.x && e.y === this.y && e.z === this.z && e.w === this.w;
    }
    fromArray(e, t = 0) {
      return this.x = e[t], this.y = e[t + 1], this.z = e[t + 2], this.w = e[t + 3], this;
    }
    toArray(e = [], t = 0) {
      return e[t] = this.x, e[t + 1] = this.y, e[t + 2] = this.z, e[t + 3] = this.w, e;
    }
    fromBufferAttribute(e, t, n) {
      return n !== void 0 && console.warn("THREE.Vector4: offset has been removed from .fromBufferAttribute()."), this.x = e.getX(t), this.y = e.getY(t), this.z = e.getZ(t), this.w = e.getW(t), this;
    }
    random() {
      return this.x = Math.random(), this.y = Math.random(), this.z = Math.random(), this.w = Math.random(), this;
    }
  };
  Re.prototype.isVector4 = true;
  var Gt = class extends Vt {
    constructor(e, t, n) {
      super(), this.width = e, this.height = t, this.depth = 1, this.scissor = new Re(0, 0, e, t), this.scissorTest = false, this.viewport = new Re(0, 0, e, t), n = n || {}, this.texture = new it(void 0, n.mapping, n.wrapS, n.wrapT, n.magFilter, n.minFilter, n.format, n.type, n.anisotropy, n.encoding), this.texture.image = {}, this.texture.image.width = e, this.texture.image.height = t, this.texture.image.depth = 1, this.texture.generateMipmaps = n.generateMipmaps !== void 0 ? n.generateMipmaps : false, this.texture.minFilter = n.minFilter !== void 0 ? n.minFilter : xt, this.depthBuffer = n.depthBuffer !== void 0 ? n.depthBuffer : true, this.stencilBuffer = n.stencilBuffer !== void 0 ? n.stencilBuffer : false, this.depthTexture = n.depthTexture !== void 0 ? n.depthTexture : null;
    }
    setTexture(e) {
      e.image = {
        width: this.width,
        height: this.height,
        depth: this.depth
      }, this.texture = e;
    }
    setSize(e, t, n = 1) {
      (this.width !== e || this.height !== t || this.depth !== n) && (this.width = e, this.height = t, this.depth = n, this.texture.image.width = e, this.texture.image.height = t, this.texture.image.depth = n, this.dispose()), this.viewport.set(0, 0, e, t), this.scissor.set(0, 0, e, t);
    }
    clone() {
      return new this.constructor().copy(this);
    }
    copy(e) {
      return this.width = e.width, this.height = e.height, this.depth = e.depth, this.viewport.copy(e.viewport), this.texture = e.texture.clone(), this.depthBuffer = e.depthBuffer, this.stencilBuffer = e.stencilBuffer, this.depthTexture = e.depthTexture, this;
    }
    dispose() {
      this.dispatchEvent({ type: "dispose" });
    }
  };
  Gt.prototype.isWebGLRenderTarget = true;
  var eo = class extends Gt {
    constructor(e, t, n) {
      super(e, t, n), this.samples = 4;
    }
    copy(e) {
      return super.copy.call(this, e), this.samples = e.samples, this;
    }
  };
  eo.prototype.isWebGLMultisampleRenderTarget = true;
  var Je = class {
    constructor(e = 0, t = 0, n = 0, i = 1) {
      this._x = e, this._y = t, this._z = n, this._w = i;
    }
    static slerp(e, t, n, i) {
      return console.warn("THREE.Quaternion: Static .slerp() has been deprecated. Use qm.slerpQuaternions( qa, qb, t ) instead."), n.slerpQuaternions(e, t, i);
    }
    static slerpFlat(e, t, n, i, s, o, a) {
      let l = n[i + 0], c = n[i + 1], h = n[i + 2], u = n[i + 3], d = s[o + 0], f = s[o + 1], m = s[o + 2], x = s[o + 3];
      if (a === 0) {
        e[t + 0] = l, e[t + 1] = c, e[t + 2] = h, e[t + 3] = u;
        return;
      }
      if (a === 1) {
        e[t + 0] = d, e[t + 1] = f, e[t + 2] = m, e[t + 3] = x;
        return;
      }
      if (u !== x || l !== d || c !== f || h !== m) {
        let y = 1 - a, g = l * d + c * f + h * m + u * x, p = g >= 0 ? 1 : -1, E = 1 - g * g;
        if (E > Number.EPSILON) {
          let T = Math.sqrt(E), v = Math.atan2(T, g * p);
          y = Math.sin(y * v) / T, a = Math.sin(a * v) / T;
        }
        let S = a * p;
        if (l = l * y + d * S, c = c * y + f * S, h = h * y + m * S, u = u * y + x * S, y === 1 - a) {
          let T = 1 / Math.sqrt(l * l + c * c + h * h + u * u);
          l *= T, c *= T, h *= T, u *= T;
        }
      }
      e[t] = l, e[t + 1] = c, e[t + 2] = h, e[t + 3] = u;
    }
    static multiplyQuaternionsFlat(e, t, n, i, s, o) {
      let a = n[i], l = n[i + 1], c = n[i + 2], h = n[i + 3], u = s[o], d = s[o + 1], f = s[o + 2], m = s[o + 3];
      return e[t] = a * m + h * u + l * f - c * d, e[t + 1] = l * m + h * d + c * u - a * f, e[t + 2] = c * m + h * f + a * d - l * u, e[t + 3] = h * m - a * u - l * d - c * f, e;
    }
    get x() {
      return this._x;
    }
    set x(e) {
      this._x = e, this._onChangeCallback();
    }
    get y() {
      return this._y;
    }
    set y(e) {
      this._y = e, this._onChangeCallback();
    }
    get z() {
      return this._z;
    }
    set z(e) {
      this._z = e, this._onChangeCallback();
    }
    get w() {
      return this._w;
    }
    set w(e) {
      this._w = e, this._onChangeCallback();
    }
    set(e, t, n, i) {
      return this._x = e, this._y = t, this._z = n, this._w = i, this._onChangeCallback(), this;
    }
    clone() {
      return new this.constructor(this._x, this._y, this._z, this._w);
    }
    copy(e) {
      return this._x = e.x, this._y = e.y, this._z = e.z, this._w = e.w, this._onChangeCallback(), this;
    }
    setFromEuler(e, t) {
      if (!(e && e.isEuler))
        throw new Error("THREE.Quaternion: .setFromEuler() now expects an Euler rotation rather than a Vector3 and order.");
      let n = e._x, i = e._y, s = e._z, o = e._order, a = Math.cos, l = Math.sin, c = a(n / 2), h = a(i / 2), u = a(s / 2), d = l(n / 2), f = l(i / 2), m = l(s / 2);
      switch (o) {
        case "XYZ":
          this._x = d * h * u + c * f * m, this._y = c * f * u - d * h * m, this._z = c * h * m + d * f * u, this._w = c * h * u - d * f * m;
          break;
        case "YXZ":
          this._x = d * h * u + c * f * m, this._y = c * f * u - d * h * m, this._z = c * h * m - d * f * u, this._w = c * h * u + d * f * m;
          break;
        case "ZXY":
          this._x = d * h * u - c * f * m, this._y = c * f * u + d * h * m, this._z = c * h * m + d * f * u, this._w = c * h * u - d * f * m;
          break;
        case "ZYX":
          this._x = d * h * u - c * f * m, this._y = c * f * u + d * h * m, this._z = c * h * m - d * f * u, this._w = c * h * u + d * f * m;
          break;
        case "YZX":
          this._x = d * h * u + c * f * m, this._y = c * f * u + d * h * m, this._z = c * h * m - d * f * u, this._w = c * h * u - d * f * m;
          break;
        case "XZY":
          this._x = d * h * u - c * f * m, this._y = c * f * u - d * h * m, this._z = c * h * m + d * f * u, this._w = c * h * u + d * f * m;
          break;
        default:
          console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: " + o);
      }
      return t !== false && this._onChangeCallback(), this;
    }
    setFromAxisAngle(e, t) {
      let n = t / 2, i = Math.sin(n);
      return this._x = e.x * i, this._y = e.y * i, this._z = e.z * i, this._w = Math.cos(n), this._onChangeCallback(), this;
    }
    setFromRotationMatrix(e) {
      let t = e.elements, n = t[0], i = t[4], s = t[8], o = t[1], a = t[5], l = t[9], c = t[2], h = t[6], u = t[10], d = n + a + u;
      if (d > 0) {
        let f = 0.5 / Math.sqrt(d + 1);
        this._w = 0.25 / f, this._x = (h - l) * f, this._y = (s - c) * f, this._z = (o - i) * f;
      } else if (n > a && n > u) {
        let f = 2 * Math.sqrt(1 + n - a - u);
        this._w = (h - l) / f, this._x = 0.25 * f, this._y = (i + o) / f, this._z = (s + c) / f;
      } else if (a > u) {
        let f = 2 * Math.sqrt(1 + a - n - u);
        this._w = (s - c) / f, this._x = (i + o) / f, this._y = 0.25 * f, this._z = (l + h) / f;
      } else {
        let f = 2 * Math.sqrt(1 + u - n - a);
        this._w = (o - i) / f, this._x = (s + c) / f, this._y = (l + h) / f, this._z = 0.25 * f;
      }
      return this._onChangeCallback(), this;
    }
    setFromUnitVectors(e, t) {
      let n = e.dot(t) + 1;
      return n < Number.EPSILON ? (n = 0, Math.abs(e.x) > Math.abs(e.z) ? (this._x = -e.y, this._y = e.x, this._z = 0, this._w = n) : (this._x = 0, this._y = -e.z, this._z = e.y, this._w = n)) : (this._x = e.y * t.z - e.z * t.y, this._y = e.z * t.x - e.x * t.z, this._z = e.x * t.y - e.y * t.x, this._w = n), this.normalize();
    }
    angleTo(e) {
      return 2 * Math.acos(Math.abs(ht(this.dot(e), -1, 1)));
    }
    rotateTowards(e, t) {
      let n = this.angleTo(e);
      if (n === 0) return this;
      let i = Math.min(1, t / n);
      return this.slerp(e, i), this;
    }
    identity() {
      return this.set(0, 0, 0, 1);
    }
    invert() {
      return this.conjugate();
    }
    conjugate() {
      return this._x *= -1, this._y *= -1, this._z *= -1, this._onChangeCallback(), this;
    }
    dot(e) {
      return this._x * e._x + this._y * e._y + this._z * e._z + this._w * e._w;
    }
    lengthSq() {
      return this._x * this._x + this._y * this._y + this._z * this._z + this._w * this._w;
    }
    length() {
      return Math.sqrt(this._x * this._x + this._y * this._y + this._z * this._z + this._w * this._w);
    }
    normalize() {
      let e = this.length();
      return e === 0 ? (this._x = 0, this._y = 0, this._z = 0, this._w = 1) : (e = 1 / e, this._x = this._x * e, this._y = this._y * e, this._z = this._z * e, this._w = this._w * e), this._onChangeCallback(), this;
    }
    multiply(e, t) {
      return t !== void 0 ? (console.warn("THREE.Quaternion: .multiply() now only accepts one argument. Use .multiplyQuaternions( a, b ) instead."), this.multiplyQuaternions(e, t)) : this.multiplyQuaternions(this, e);
    }
    premultiply(e) {
      return this.multiplyQuaternions(e, this);
    }
    multiplyQuaternions(e, t) {
      let n = e._x, i = e._y, s = e._z, o = e._w, a = t._x, l = t._y, c = t._z, h = t._w;
      return this._x = n * h + o * a + i * c - s * l, this._y = i * h + o * l + s * a - n * c, this._z = s * h + o * c + n * l - i * a, this._w = o * h - n * a - i * l - s * c, this._onChangeCallback(), this;
    }
    slerp(e, t) {
      if (t === 0) return this;
      if (t === 1) return this.copy(e);
      let n = this._x, i = this._y, s = this._z, o = this._w, a = o * e._w + n * e._x + i * e._y + s * e._z;
      if (a < 0 ? (this._w = -e._w, this._x = -e._x, this._y = -e._y, this._z = -e._z, a = -a) : this.copy(e), a >= 1)
        return this._w = o, this._x = n, this._y = i, this._z = s, this;
      let l = 1 - a * a;
      if (l <= Number.EPSILON) {
        let f = 1 - t;
        return this._w = f * o + t * this._w, this._x = f * n + t * this._x, this._y = f * i + t * this._y, this._z = f * s + t * this._z, this.normalize(), this._onChangeCallback(), this;
      }
      let c = Math.sqrt(l), h = Math.atan2(c, a), u = Math.sin((1 - t) * h) / c, d = Math.sin(t * h) / c;
      return this._w = o * u + this._w * d, this._x = n * u + this._x * d, this._y = i * u + this._y * d, this._z = s * u + this._z * d, this._onChangeCallback(), this;
    }
    slerpQuaternions(e, t, n) {
      this.copy(e).slerp(t, n);
    }
    equals(e) {
      return e._x === this._x && e._y === this._y && e._z === this._z && e._w === this._w;
    }
    fromArray(e, t = 0) {
      return this._x = e[t], this._y = e[t + 1], this._z = e[t + 2], this._w = e[t + 3], this._onChangeCallback(), this;
    }
    toArray(e = [], t = 0) {
      return e[t] = this._x, e[t + 1] = this._y, e[t + 2] = this._z, e[t + 3] = this._w, e;
    }
    fromBufferAttribute(e, t) {
      return this._x = e.getX(t), this._y = e.getY(t), this._z = e.getZ(t), this._w = e.getW(t), this;
    }
    _onChange(e) {
      return this._onChangeCallback = e, this;
    }
    _onChangeCallback() {
    }
  };
  Je.prototype.isQuaternion = true;
  var b = class {
    constructor(e = 0, t = 0, n = 0) {
      this.x = e, this.y = t, this.z = n;
    }
    set(e, t, n) {
      return n === void 0 && (n = this.z), this.x = e, this.y = t, this.z = n, this;
    }
    setScalar(e) {
      return this.x = e, this.y = e, this.z = e, this;
    }
    setX(e) {
      return this.x = e, this;
    }
    setY(e) {
      return this.y = e, this;
    }
    setZ(e) {
      return this.z = e, this;
    }
    setComponent(e, t) {
      switch (e) {
        case 0:
          this.x = t;
          break;
        case 1:
          this.y = t;
          break;
        case 2:
          this.z = t;
          break;
        default:
          throw new Error("index is out of range: " + e);
      }
      return this;
    }
    getComponent(e) {
      switch (e) {
        case 0:
          return this.x;
        case 1:
          return this.y;
        case 2:
          return this.z;
        default:
          throw new Error("index is out of range: " + e);
      }
    }
    clone() {
      return new this.constructor(this.x, this.y, this.z);
    }
    copy(e) {
      return this.x = e.x, this.y = e.y, this.z = e.z, this;
    }
    add(e, t) {
      return t !== void 0 ? (console.warn("THREE.Vector3: .add() now only accepts one argument. Use .addVectors( a, b ) instead."), this.addVectors(e, t)) : (this.x += e.x, this.y += e.y, this.z += e.z, this);
    }
    addScalar(e) {
      return this.x += e, this.y += e, this.z += e, this;
    }
    addVectors(e, t) {
      return this.x = e.x + t.x, this.y = e.y + t.y, this.z = e.z + t.z, this;
    }
    addScaledVector(e, t) {
      return this.x += e.x * t, this.y += e.y * t, this.z += e.z * t, this;
    }
    sub(e, t) {
      return t !== void 0 ? (console.warn("THREE.Vector3: .sub() now only accepts one argument. Use .subVectors( a, b ) instead."), this.subVectors(e, t)) : (this.x -= e.x, this.y -= e.y, this.z -= e.z, this);
    }
    subScalar(e) {
      return this.x -= e, this.y -= e, this.z -= e, this;
    }
    subVectors(e, t) {
      return this.x = e.x - t.x, this.y = e.y - t.y, this.z = e.z - t.z, this;
    }
    multiply(e, t) {
      return t !== void 0 ? (console.warn("THREE.Vector3: .multiply() now only accepts one argument. Use .multiplyVectors( a, b ) instead."), this.multiplyVectors(e, t)) : (this.x *= e.x, this.y *= e.y, this.z *= e.z, this);
    }
    multiplyScalar(e) {
      return this.x *= e, this.y *= e, this.z *= e, this;
    }
    multiplyVectors(e, t) {
      return this.x = e.x * t.x, this.y = e.y * t.y, this.z = e.z * t.z, this;
    }
    applyEuler(e) {
      return e && e.isEuler || console.error("THREE.Vector3: .applyEuler() now expects an Euler rotation rather than a Vector3 and order."), this.applyQuaternion(Ja.setFromEuler(e));
    }
    applyAxisAngle(e, t) {
      return this.applyQuaternion(Ja.setFromAxisAngle(e, t));
    }
    applyMatrix3(e) {
      let t = this.x, n = this.y, i = this.z, s = e.elements;
      return this.x = s[0] * t + s[3] * n + s[6] * i, this.y = s[1] * t + s[4] * n + s[7] * i, this.z = s[2] * t + s[5] * n + s[8] * i, this;
    }
    applyNormalMatrix(e) {
      return this.applyMatrix3(e).normalize();
    }
    applyMatrix4(e) {
      let t = this.x, n = this.y, i = this.z, s = e.elements, o = 1 / (s[3] * t + s[7] * n + s[11] * i + s[15]);
      return this.x = (s[0] * t + s[4] * n + s[8] * i + s[12]) * o, this.y = (s[1] * t + s[5] * n + s[9] * i + s[13]) * o, this.z = (s[2] * t + s[6] * n + s[10] * i + s[14]) * o, this;
    }
    applyQuaternion(e) {
      let t = this.x, n = this.y, i = this.z, s = e.x, o = e.y, a = e.z, l = e.w, c = l * t + o * i - a * n, h = l * n + a * t - s * i, u = l * i + s * n - o * t, d = -s * t - o * n - a * i;
      return this.x = c * l + d * -s + h * -a - u * -o, this.y = h * l + d * -o + u * -s - c * -a, this.z = u * l + d * -a + c * -o - h * -s, this;
    }
    project(e) {
      return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix);
    }
    unproject(e) {
      return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld);
    }
    transformDirection(e) {
      let t = this.x, n = this.y, i = this.z, s = e.elements;
      return this.x = s[0] * t + s[4] * n + s[8] * i, this.y = s[1] * t + s[5] * n + s[9] * i, this.z = s[2] * t + s[6] * n + s[10] * i, this.normalize();
    }
    divide(e) {
      return this.x /= e.x, this.y /= e.y, this.z /= e.z, this;
    }
    divideScalar(e) {
      return this.multiplyScalar(1 / e);
    }
    min(e) {
      return this.x = Math.min(this.x, e.x), this.y = Math.min(this.y, e.y), this.z = Math.min(this.z, e.z), this;
    }
    max(e) {
      return this.x = Math.max(this.x, e.x), this.y = Math.max(this.y, e.y), this.z = Math.max(this.z, e.z), this;
    }
    clamp(e, t) {
      return this.x = Math.max(e.x, Math.min(t.x, this.x)), this.y = Math.max(e.y, Math.min(t.y, this.y)), this.z = Math.max(e.z, Math.min(t.z, this.z)), this;
    }
    clampScalar(e, t) {
      return this.x = Math.max(e, Math.min(t, this.x)), this.y = Math.max(e, Math.min(t, this.y)), this.z = Math.max(e, Math.min(t, this.z)), this;
    }
    clampLength(e, t) {
      let n = this.length();
      return this.divideScalar(n || 1).multiplyScalar(Math.max(e, Math.min(t, n)));
    }
    floor() {
      return this.x = Math.floor(this.x), this.y = Math.floor(this.y), this.z = Math.floor(this.z), this;
    }
    ceil() {
      return this.x = Math.ceil(this.x), this.y = Math.ceil(this.y), this.z = Math.ceil(this.z), this;
    }
    round() {
      return this.x = Math.round(this.x), this.y = Math.round(this.y), this.z = Math.round(this.z), this;
    }
    roundToZero() {
      return this.x = this.x < 0 ? Math.ceil(this.x) : Math.floor(this.x), this.y = this.y < 0 ? Math.ceil(this.y) : Math.floor(this.y), this.z = this.z < 0 ? Math.ceil(this.z) : Math.floor(this.z), this;
    }
    negate() {
      return this.x = -this.x, this.y = -this.y, this.z = -this.z, this;
    }
    dot(e) {
      return this.x * e.x + this.y * e.y + this.z * e.z;
    }
    // TODO lengthSquared?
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
    setLength(e) {
      return this.normalize().multiplyScalar(e);
    }
    lerp(e, t) {
      return this.x += (e.x - this.x) * t, this.y += (e.y - this.y) * t, this.z += (e.z - this.z) * t, this;
    }
    lerpVectors(e, t, n) {
      return this.x = e.x + (t.x - e.x) * n, this.y = e.y + (t.y - e.y) * n, this.z = e.z + (t.z - e.z) * n, this;
    }
    cross(e, t) {
      return t !== void 0 ? (console.warn("THREE.Vector3: .cross() now only accepts one argument. Use .crossVectors( a, b ) instead."), this.crossVectors(e, t)) : this.crossVectors(this, e);
    }
    crossVectors(e, t) {
      let n = e.x, i = e.y, s = e.z, o = t.x, a = t.y, l = t.z;
      return this.x = i * l - s * a, this.y = s * o - n * l, this.z = n * a - i * o, this;
    }
    projectOnVector(e) {
      let t = e.lengthSq();
      if (t === 0) return this.set(0, 0, 0);
      let n = e.dot(this) / t;
      return this.copy(e).multiplyScalar(n);
    }
    projectOnPlane(e) {
      return ws.copy(this).projectOnVector(e), this.sub(ws);
    }
    reflect(e) {
      return this.sub(ws.copy(e).multiplyScalar(2 * this.dot(e)));
    }
    angleTo(e) {
      let t = Math.sqrt(this.lengthSq() * e.lengthSq());
      if (t === 0) return Math.PI / 2;
      let n = this.dot(e) / t;
      return Math.acos(ht(n, -1, 1));
    }
    distanceTo(e) {
      return Math.sqrt(this.distanceToSquared(e));
    }
    distanceToSquared(e) {
      let t = this.x - e.x, n = this.y - e.y, i = this.z - e.z;
      return t * t + n * n + i * i;
    }
    manhattanDistanceTo(e) {
      return Math.abs(this.x - e.x) + Math.abs(this.y - e.y) + Math.abs(this.z - e.z);
    }
    setFromSpherical(e) {
      return this.setFromSphericalCoords(e.radius, e.phi, e.theta);
    }
    setFromSphericalCoords(e, t, n) {
      let i = Math.sin(t) * e;
      return this.x = i * Math.sin(n), this.y = Math.cos(t) * e, this.z = i * Math.cos(n), this;
    }
    setFromCylindrical(e) {
      return this.setFromCylindricalCoords(e.radius, e.theta, e.y);
    }
    setFromCylindricalCoords(e, t, n) {
      return this.x = e * Math.sin(t), this.y = n, this.z = e * Math.cos(t), this;
    }
    setFromMatrixPosition(e) {
      let t = e.elements;
      return this.x = t[12], this.y = t[13], this.z = t[14], this;
    }
    setFromMatrixScale(e) {
      let t = this.setFromMatrixColumn(e, 0).length(), n = this.setFromMatrixColumn(e, 1).length(), i = this.setFromMatrixColumn(e, 2).length();
      return this.x = t, this.y = n, this.z = i, this;
    }
    setFromMatrixColumn(e, t) {
      return this.fromArray(e.elements, t * 4);
    }
    setFromMatrix3Column(e, t) {
      return this.fromArray(e.elements, t * 3);
    }
    equals(e) {
      return e.x === this.x && e.y === this.y && e.z === this.z;
    }
    fromArray(e, t = 0) {
      return this.x = e[t], this.y = e[t + 1], this.z = e[t + 2], this;
    }
    toArray(e = [], t = 0) {
      return e[t] = this.x, e[t + 1] = this.y, e[t + 2] = this.z, e;
    }
    fromBufferAttribute(e, t, n) {
      return n !== void 0 && console.warn("THREE.Vector3: offset has been removed from .fromBufferAttribute()."), this.x = e.getX(t), this.y = e.getY(t), this.z = e.getZ(t), this;
    }
    random() {
      return this.x = Math.random(), this.y = Math.random(), this.z = Math.random(), this;
    }
  };
  b.prototype.isVector3 = true;
  var ws = /* @__PURE__ */ new b(), Ja = /* @__PURE__ */ new Je(), ut = class {
    constructor(e = new b(1 / 0, 1 / 0, 1 / 0), t = new b(-1 / 0, -1 / 0, -1 / 0)) {
      this.min = e, this.max = t;
    }
    set(e, t) {
      return this.min.copy(e), this.max.copy(t), this;
    }
    setFromArray(e) {
      let t = 1 / 0, n = 1 / 0, i = 1 / 0, s = -1 / 0, o = -1 / 0, a = -1 / 0;
      for (let l = 0, c = e.length; l < c; l += 3) {
        let h = e[l], u = e[l + 1], d = e[l + 2];
        h < t && (t = h), u < n && (n = u), d < i && (i = d), h > s && (s = h), u > o && (o = u), d > a && (a = d);
      }
      return this.min.set(t, n, i), this.max.set(s, o, a), this;
    }
    setFromBufferAttribute(e) {
      let t = 1 / 0, n = 1 / 0, i = 1 / 0, s = -1 / 0, o = -1 / 0, a = -1 / 0;
      for (let l = 0, c = e.count; l < c; l++) {
        let h = e.getX(l), u = e.getY(l), d = e.getZ(l);
        h < t && (t = h), u < n && (n = u), d < i && (i = d), h > s && (s = h), u > o && (o = u), d > a && (a = d);
      }
      return this.min.set(t, n, i), this.max.set(s, o, a), this;
    }
    setFromPoints(e) {
      this.makeEmpty();
      for (let t = 0, n = e.length; t < n; t++)
        this.expandByPoint(e[t]);
      return this;
    }
    setFromCenterAndSize(e, t) {
      let n = li.copy(t).multiplyScalar(0.5);
      return this.min.copy(e).sub(n), this.max.copy(e).add(n), this;
    }
    setFromObject(e) {
      return this.makeEmpty(), this.expandByObject(e);
    }
    clone() {
      return new this.constructor().copy(this);
    }
    copy(e) {
      return this.min.copy(e.min), this.max.copy(e.max), this;
    }
    makeEmpty() {
      return this.min.x = this.min.y = this.min.z = 1 / 0, this.max.x = this.max.y = this.max.z = -1 / 0, this;
    }
    isEmpty() {
      return this.max.x < this.min.x || this.max.y < this.min.y || this.max.z < this.min.z;
    }
    getCenter(e) {
      return e === void 0 && (console.warn("THREE.Box3: .getCenter() target is now required"), e = new b()), this.isEmpty() ? e.set(0, 0, 0) : e.addVectors(this.min, this.max).multiplyScalar(0.5);
    }
    getSize(e) {
      return e === void 0 && (console.warn("THREE.Box3: .getSize() target is now required"), e = new b()), this.isEmpty() ? e.set(0, 0, 0) : e.subVectors(this.max, this.min);
    }
    expandByPoint(e) {
      return this.min.min(e), this.max.max(e), this;
    }
    expandByVector(e) {
      return this.min.sub(e), this.max.add(e), this;
    }
    expandByScalar(e) {
      return this.min.addScalar(-e), this.max.addScalar(e), this;
    }
    expandByObject(e) {
      e.updateWorldMatrix(false, false);
      let t = e.geometry;
      t !== void 0 && (t.boundingBox === null && t.computeBoundingBox(), bs.copy(t.boundingBox), bs.applyMatrix4(e.matrixWorld), this.union(bs));
      let n = e.children;
      for (let i = 0, s = n.length; i < s; i++)
        this.expandByObject(n[i]);
      return this;
    }
    containsPoint(e) {
      return !(e.x < this.min.x || e.x > this.max.x || e.y < this.min.y || e.y > this.max.y || e.z < this.min.z || e.z > this.max.z);
    }
    containsBox(e) {
      return this.min.x <= e.min.x && e.max.x <= this.max.x && this.min.y <= e.min.y && e.max.y <= this.max.y && this.min.z <= e.min.z && e.max.z <= this.max.z;
    }
    getParameter(e, t) {
      return t === void 0 && (console.warn("THREE.Box3: .getParameter() target is now required"), t = new b()), t.set(
        (e.x - this.min.x) / (this.max.x - this.min.x),
        (e.y - this.min.y) / (this.max.y - this.min.y),
        (e.z - this.min.z) / (this.max.z - this.min.z)
      );
    }
    intersectsBox(e) {
      return !(e.max.x < this.min.x || e.min.x > this.max.x || e.max.y < this.min.y || e.min.y > this.max.y || e.max.z < this.min.z || e.min.z > this.max.z);
    }
    intersectsSphere(e) {
      return this.clampPoint(e.center, li), li.distanceToSquared(e.center) <= e.radius * e.radius;
    }
    intersectsPlane(e) {
      let t, n;
      return e.normal.x > 0 ? (t = e.normal.x * this.min.x, n = e.normal.x * this.max.x) : (t = e.normal.x * this.max.x, n = e.normal.x * this.min.x), e.normal.y > 0 ? (t += e.normal.y * this.min.y, n += e.normal.y * this.max.y) : (t += e.normal.y * this.max.y, n += e.normal.y * this.min.y), e.normal.z > 0 ? (t += e.normal.z * this.min.z, n += e.normal.z * this.max.z) : (t += e.normal.z * this.max.z, n += e.normal.z * this.min.z), t <= -e.constant && n >= -e.constant;
    }
    intersectsTriangle(e) {
      if (this.isEmpty())
        return false;
      this.getCenter(ci), Ki.subVectors(this.max, ci), Sn.subVectors(e.a, ci), En.subVectors(e.b, ci), Tn.subVectors(e.c, ci), Xt.subVectors(En, Sn), Yt.subVectors(Tn, En), pn.subVectors(Sn, Tn);
      let t = [
        0,
        -Xt.z,
        Xt.y,
        0,
        -Yt.z,
        Yt.y,
        0,
        -pn.z,
        pn.y,
        Xt.z,
        0,
        -Xt.x,
        Yt.z,
        0,
        -Yt.x,
        pn.z,
        0,
        -pn.x,
        -Xt.y,
        Xt.x,
        0,
        -Yt.y,
        Yt.x,
        0,
        -pn.y,
        pn.x,
        0
      ];
      return !Ms(t, Sn, En, Tn, Ki) || (t = [1, 0, 0, 0, 1, 0, 0, 0, 1], !Ms(t, Sn, En, Tn, Ki)) ? false : (er.crossVectors(Xt, Yt), t = [er.x, er.y, er.z], Ms(t, Sn, En, Tn, Ki));
    }
    clampPoint(e, t) {
      return t === void 0 && (console.warn("THREE.Box3: .clampPoint() target is now required"), t = new b()), t.copy(e).clamp(this.min, this.max);
    }
    distanceToPoint(e) {
      return li.copy(e).clamp(this.min, this.max).sub(e).length();
    }
    getBoundingSphere(e) {
      return e === void 0 && console.error("THREE.Box3: .getBoundingSphere() target is now required"), this.getCenter(e.center), e.radius = this.getSize(li).length() * 0.5, e;
    }
    intersect(e) {
      return this.min.max(e.min), this.max.min(e.max), this.isEmpty() && this.makeEmpty(), this;
    }
    union(e) {
      return this.min.min(e.min), this.max.max(e.max), this;
    }
    applyMatrix4(e) {
      return this.isEmpty() ? this : (Nt[0].set(this.min.x, this.min.y, this.min.z).applyMatrix4(e), Nt[1].set(this.min.x, this.min.y, this.max.z).applyMatrix4(e), Nt[2].set(this.min.x, this.max.y, this.min.z).applyMatrix4(e), Nt[3].set(this.min.x, this.max.y, this.max.z).applyMatrix4(e), Nt[4].set(this.max.x, this.min.y, this.min.z).applyMatrix4(e), Nt[5].set(this.max.x, this.min.y, this.max.z).applyMatrix4(e), Nt[6].set(this.max.x, this.max.y, this.min.z).applyMatrix4(e), Nt[7].set(this.max.x, this.max.y, this.max.z).applyMatrix4(e), this.setFromPoints(Nt), this);
    }
    translate(e) {
      return this.min.add(e), this.max.add(e), this;
    }
    equals(e) {
      return e.min.equals(this.min) && e.max.equals(this.max);
    }
  };
  ut.prototype.isBox3 = true;
  var Nt = [
    /* @__PURE__ */ new b(),
    /* @__PURE__ */ new b(),
    /* @__PURE__ */ new b(),
    /* @__PURE__ */ new b(),
    /* @__PURE__ */ new b(),
    /* @__PURE__ */ new b(),
    /* @__PURE__ */ new b(),
    /* @__PURE__ */ new b()
  ], li = /* @__PURE__ */ new b(), bs = /* @__PURE__ */ new ut(), Sn = /* @__PURE__ */ new b(), En = /* @__PURE__ */ new b(), Tn = /* @__PURE__ */ new b(), Xt = /* @__PURE__ */ new b(), Yt = /* @__PURE__ */ new b(), pn = /* @__PURE__ */ new b(), ci = /* @__PURE__ */ new b(), Ki = /* @__PURE__ */ new b(), er = /* @__PURE__ */ new b(), mn = /* @__PURE__ */ new b();
  function Ms(r, e, t, n, i) {
    for (let s = 0, o = r.length - 3; s <= o; s += 3) {
      mn.fromArray(r, s);
      let a = i.x * Math.abs(mn.x) + i.y * Math.abs(mn.y) + i.z * Math.abs(mn.z), l = e.dot(mn), c = t.dot(mn), h = n.dot(mn);
      if (Math.max(-Math.max(l, c, h), Math.min(l, c, h)) > a)
        return false;
    }
    return true;
  }
  var nu = /* @__PURE__ */ new ut(), ja = /* @__PURE__ */ new b(), Ss = /* @__PURE__ */ new b(), Es = /* @__PURE__ */ new b(), rn = class {
    constructor(e = new b(), t = -1) {
      this.center = e, this.radius = t;
    }
    set(e, t) {
      return this.center.copy(e), this.radius = t, this;
    }
    setFromPoints(e, t) {
      let n = this.center;
      t !== void 0 ? n.copy(t) : nu.setFromPoints(e).getCenter(n);
      let i = 0;
      for (let s = 0, o = e.length; s < o; s++)
        i = Math.max(i, n.distanceToSquared(e[s]));
      return this.radius = Math.sqrt(i), this;
    }
    copy(e) {
      return this.center.copy(e.center), this.radius = e.radius, this;
    }
    isEmpty() {
      return this.radius < 0;
    }
    makeEmpty() {
      return this.center.set(0, 0, 0), this.radius = -1, this;
    }
    containsPoint(e) {
      return e.distanceToSquared(this.center) <= this.radius * this.radius;
    }
    distanceToPoint(e) {
      return e.distanceTo(this.center) - this.radius;
    }
    intersectsSphere(e) {
      let t = this.radius + e.radius;
      return e.center.distanceToSquared(this.center) <= t * t;
    }
    intersectsBox(e) {
      return e.intersectsSphere(this);
    }
    intersectsPlane(e) {
      return Math.abs(e.distanceToPoint(this.center)) <= this.radius;
    }
    clampPoint(e, t) {
      let n = this.center.distanceToSquared(e);
      return t === void 0 && (console.warn("THREE.Sphere: .clampPoint() target is now required"), t = new b()), t.copy(e), n > this.radius * this.radius && (t.sub(this.center).normalize(), t.multiplyScalar(this.radius).add(this.center)), t;
    }
    getBoundingBox(e) {
      return e === void 0 && (console.warn("THREE.Sphere: .getBoundingBox() target is now required"), e = new ut()), this.isEmpty() ? (e.makeEmpty(), e) : (e.set(this.center, this.center), e.expandByScalar(this.radius), e);
    }
    applyMatrix4(e) {
      return this.center.applyMatrix4(e), this.radius = this.radius * e.getMaxScaleOnAxis(), this;
    }
    translate(e) {
      return this.center.add(e), this;
    }
    expandByPoint(e) {
      Es.subVectors(e, this.center);
      let t = Es.lengthSq();
      if (t > this.radius * this.radius) {
        let n = Math.sqrt(t), i = (n - this.radius) * 0.5;
        this.center.add(Es.multiplyScalar(i / n)), this.radius += i;
      }
      return this;
    }
    union(e) {
      return Ss.subVectors(e.center, this.center).normalize().multiplyScalar(e.radius), this.expandByPoint(ja.copy(e.center).add(Ss)), this.expandByPoint(ja.copy(e.center).sub(Ss)), this;
    }
    equals(e) {
      return e.center.equals(this.center) && e.radius === this.radius;
    }
    clone() {
      return new this.constructor().copy(this);
    }
  }, Bt = /* @__PURE__ */ new b(), Ts = /* @__PURE__ */ new b(), tr = /* @__PURE__ */ new b(), Zt = /* @__PURE__ */ new b(), As = /* @__PURE__ */ new b(), nr = /* @__PURE__ */ new b(), Ls = /* @__PURE__ */ new b(), Wt = class {
    constructor(e = new b(), t = new b(0, 0, -1)) {
      this.origin = e, this.direction = t;
    }
    set(e, t) {
      return this.origin.copy(e), this.direction.copy(t), this;
    }
    copy(e) {
      return this.origin.copy(e.origin), this.direction.copy(e.direction), this;
    }
    at(e, t) {
      return t === void 0 && (console.warn("THREE.Ray: .at() target is now required"), t = new b()), t.copy(this.direction).multiplyScalar(e).add(this.origin);
    }
    lookAt(e) {
      return this.direction.copy(e).sub(this.origin).normalize(), this;
    }
    recast(e) {
      return this.origin.copy(this.at(e, Bt)), this;
    }
    closestPointToPoint(e, t) {
      t === void 0 && (console.warn("THREE.Ray: .closestPointToPoint() target is now required"), t = new b()), t.subVectors(e, this.origin);
      let n = t.dot(this.direction);
      return n < 0 ? t.copy(this.origin) : t.copy(this.direction).multiplyScalar(n).add(this.origin);
    }
    distanceToPoint(e) {
      return Math.sqrt(this.distanceSqToPoint(e));
    }
    distanceSqToPoint(e) {
      let t = Bt.subVectors(e, this.origin).dot(this.direction);
      return t < 0 ? this.origin.distanceToSquared(e) : (Bt.copy(this.direction).multiplyScalar(t).add(this.origin), Bt.distanceToSquared(e));
    }
    distanceSqToSegment(e, t, n, i) {
      Ts.copy(e).add(t).multiplyScalar(0.5), tr.copy(t).sub(e).normalize(), Zt.copy(this.origin).sub(Ts);
      let s = e.distanceTo(t) * 0.5, o = -this.direction.dot(tr), a = Zt.dot(this.direction), l = -Zt.dot(tr), c = Zt.lengthSq(), h = Math.abs(1 - o * o), u, d, f, m;
      if (h > 0)
        if (u = o * l - a, d = o * a - l, m = s * h, u >= 0)
          if (d >= -m)
            if (d <= m) {
              let x = 1 / h;
              u *= x, d *= x, f = u * (u + o * d + 2 * a) + d * (o * u + d + 2 * l) + c;
            } else
              d = s, u = Math.max(0, -(o * d + a)), f = -u * u + d * (d + 2 * l) + c;
          else
            d = -s, u = Math.max(0, -(o * d + a)), f = -u * u + d * (d + 2 * l) + c;
        else
          d <= -m ? (u = Math.max(0, -(-o * s + a)), d = u > 0 ? -s : Math.min(Math.max(-s, -l), s), f = -u * u + d * (d + 2 * l) + c) : d <= m ? (u = 0, d = Math.min(Math.max(-s, -l), s), f = d * (d + 2 * l) + c) : (u = Math.max(0, -(o * s + a)), d = u > 0 ? s : Math.min(Math.max(-s, -l), s), f = -u * u + d * (d + 2 * l) + c);
      else
        d = o > 0 ? -s : s, u = Math.max(0, -(o * d + a)), f = -u * u + d * (d + 2 * l) + c;
      return n && n.copy(this.direction).multiplyScalar(u).add(this.origin), i && i.copy(tr).multiplyScalar(d).add(Ts), f;
    }
    intersectSphere(e, t) {
      Bt.subVectors(e.center, this.origin);
      let n = Bt.dot(this.direction), i = Bt.dot(Bt) - n * n, s = e.radius * e.radius;
      if (i > s) return null;
      let o = Math.sqrt(s - i), a = n - o, l = n + o;
      return a < 0 && l < 0 ? null : a < 0 ? this.at(l, t) : this.at(a, t);
    }
    intersectsSphere(e) {
      return this.distanceSqToPoint(e.center) <= e.radius * e.radius;
    }
    distanceToPlane(e) {
      let t = e.normal.dot(this.direction);
      if (t === 0)
        return e.distanceToPoint(this.origin) === 0 ? 0 : null;
      let n = -(this.origin.dot(e.normal) + e.constant) / t;
      return n >= 0 ? n : null;
    }
    intersectPlane(e, t) {
      let n = this.distanceToPlane(e);
      return n === null ? null : this.at(n, t);
    }
    intersectsPlane(e) {
      let t = e.distanceToPoint(this.origin);
      return t === 0 || e.normal.dot(this.direction) * t < 0;
    }
    intersectBox(e, t) {
      let n, i, s, o, a, l, c = 1 / this.direction.x, h = 1 / this.direction.y, u = 1 / this.direction.z, d = this.origin;
      return c >= 0 ? (n = (e.min.x - d.x) * c, i = (e.max.x - d.x) * c) : (n = (e.max.x - d.x) * c, i = (e.min.x - d.x) * c), h >= 0 ? (s = (e.min.y - d.y) * h, o = (e.max.y - d.y) * h) : (s = (e.max.y - d.y) * h, o = (e.min.y - d.y) * h), n > o || s > i || ((s > n || n !== n) && (n = s), (o < i || i !== i) && (i = o), u >= 0 ? (a = (e.min.z - d.z) * u, l = (e.max.z - d.z) * u) : (a = (e.max.z - d.z) * u, l = (e.min.z - d.z) * u), n > l || a > i) || ((a > n || n !== n) && (n = a), (l < i || i !== i) && (i = l), i < 0) ? null : this.at(n >= 0 ? n : i, t);
    }
    intersectsBox(e) {
      return this.intersectBox(e, Bt) !== null;
    }
    intersectTriangle(e, t, n, i, s) {
      As.subVectors(t, e), nr.subVectors(n, e), Ls.crossVectors(As, nr);
      let o = this.direction.dot(Ls), a;
      if (o > 0) {
        if (i) return null;
        a = 1;
      } else if (o < 0)
        a = -1, o = -o;
      else
        return null;
      Zt.subVectors(this.origin, e);
      let l = a * this.direction.dot(nr.crossVectors(Zt, nr));
      if (l < 0)
        return null;
      let c = a * this.direction.dot(As.cross(Zt));
      if (c < 0 || l + c > o)
        return null;
      let h = -a * Zt.dot(Ls);
      return h < 0 ? null : this.at(h / o, s);
    }
    applyMatrix4(e) {
      return this.origin.applyMatrix4(e), this.direction.transformDirection(e), this;
    }
    equals(e) {
      return e.origin.equals(this.origin) && e.direction.equals(this.direction);
    }
    clone() {
      return new this.constructor().copy(this);
    }
  }, he = class r {
    constructor() {
      this.elements = [
        1,
        0,
        0,
        0,
        0,
        1,
        0,
        0,
        0,
        0,
        1,
        0,
        0,
        0,
        0,
        1
      ], arguments.length > 0 && console.error("THREE.Matrix4: the constructor no longer reads arguments. use .set() instead.");
    }
    set(e, t, n, i, s, o, a, l, c, h, u, d, f, m, x, y) {
      let g = this.elements;
      return g[0] = e, g[4] = t, g[8] = n, g[12] = i, g[1] = s, g[5] = o, g[9] = a, g[13] = l, g[2] = c, g[6] = h, g[10] = u, g[14] = d, g[3] = f, g[7] = m, g[11] = x, g[15] = y, this;
    }
    identity() {
      return this.set(
        1,
        0,
        0,
        0,
        0,
        1,
        0,
        0,
        0,
        0,
        1,
        0,
        0,
        0,
        0,
        1
      ), this;
    }
    clone() {
      return new r().fromArray(this.elements);
    }
    copy(e) {
      let t = this.elements, n = e.elements;
      return t[0] = n[0], t[1] = n[1], t[2] = n[2], t[3] = n[3], t[4] = n[4], t[5] = n[5], t[6] = n[6], t[7] = n[7], t[8] = n[8], t[9] = n[9], t[10] = n[10], t[11] = n[11], t[12] = n[12], t[13] = n[13], t[14] = n[14], t[15] = n[15], this;
    }
    copyPosition(e) {
      let t = this.elements, n = e.elements;
      return t[12] = n[12], t[13] = n[13], t[14] = n[14], this;
    }
    setFromMatrix3(e) {
      let t = e.elements;
      return this.set(
        t[0],
        t[3],
        t[6],
        0,
        t[1],
        t[4],
        t[7],
        0,
        t[2],
        t[5],
        t[8],
        0,
        0,
        0,
        0,
        1
      ), this;
    }
    extractBasis(e, t, n) {
      return e.setFromMatrixColumn(this, 0), t.setFromMatrixColumn(this, 1), n.setFromMatrixColumn(this, 2), this;
    }
    makeBasis(e, t, n) {
      return this.set(
        e.x,
        t.x,
        n.x,
        0,
        e.y,
        t.y,
        n.y,
        0,
        e.z,
        t.z,
        n.z,
        0,
        0,
        0,
        0,
        1
      ), this;
    }
    extractRotation(e) {
      let t = this.elements, n = e.elements, i = 1 / An.setFromMatrixColumn(e, 0).length(), s = 1 / An.setFromMatrixColumn(e, 1).length(), o = 1 / An.setFromMatrixColumn(e, 2).length();
      return t[0] = n[0] * i, t[1] = n[1] * i, t[2] = n[2] * i, t[3] = 0, t[4] = n[4] * s, t[5] = n[5] * s, t[6] = n[6] * s, t[7] = 0, t[8] = n[8] * o, t[9] = n[9] * o, t[10] = n[10] * o, t[11] = 0, t[12] = 0, t[13] = 0, t[14] = 0, t[15] = 1, this;
    }
    makeRotationFromEuler(e) {
      e && e.isEuler || console.error("THREE.Matrix4: .makeRotationFromEuler() now expects a Euler rotation rather than a Vector3 and order.");
      let t = this.elements, n = e.x, i = e.y, s = e.z, o = Math.cos(n), a = Math.sin(n), l = Math.cos(i), c = Math.sin(i), h = Math.cos(s), u = Math.sin(s);
      if (e.order === "XYZ") {
        let d = o * h, f = o * u, m = a * h, x = a * u;
        t[0] = l * h, t[4] = -l * u, t[8] = c, t[1] = f + m * c, t[5] = d - x * c, t[9] = -a * l, t[2] = x - d * c, t[6] = m + f * c, t[10] = o * l;
      } else if (e.order === "YXZ") {
        let d = l * h, f = l * u, m = c * h, x = c * u;
        t[0] = d + x * a, t[4] = m * a - f, t[8] = o * c, t[1] = o * u, t[5] = o * h, t[9] = -a, t[2] = f * a - m, t[6] = x + d * a, t[10] = o * l;
      } else if (e.order === "ZXY") {
        let d = l * h, f = l * u, m = c * h, x = c * u;
        t[0] = d - x * a, t[4] = -o * u, t[8] = m + f * a, t[1] = f + m * a, t[5] = o * h, t[9] = x - d * a, t[2] = -o * c, t[6] = a, t[10] = o * l;
      } else if (e.order === "ZYX") {
        let d = o * h, f = o * u, m = a * h, x = a * u;
        t[0] = l * h, t[4] = m * c - f, t[8] = d * c + x, t[1] = l * u, t[5] = x * c + d, t[9] = f * c - m, t[2] = -c, t[6] = a * l, t[10] = o * l;
      } else if (e.order === "YZX") {
        let d = o * l, f = o * c, m = a * l, x = a * c;
        t[0] = l * h, t[4] = x - d * u, t[8] = m * u + f, t[1] = u, t[5] = o * h, t[9] = -a * h, t[2] = -c * h, t[6] = f * u + m, t[10] = d - x * u;
      } else if (e.order === "XZY") {
        let d = o * l, f = o * c, m = a * l, x = a * c;
        t[0] = l * h, t[4] = -u, t[8] = c * h, t[1] = d * u + x, t[5] = o * h, t[9] = f * u - m, t[2] = m * u - f, t[6] = a * h, t[10] = x * u + d;
      }
      return t[3] = 0, t[7] = 0, t[11] = 0, t[12] = 0, t[13] = 0, t[14] = 0, t[15] = 1, this;
    }
    makeRotationFromQuaternion(e) {
      return this.compose(iu, e, ru);
    }
    lookAt(e, t, n) {
      let i = this.elements;
      return ft.subVectors(e, t), ft.lengthSq() === 0 && (ft.z = 1), ft.normalize(), Jt.crossVectors(n, ft), Jt.lengthSq() === 0 && (Math.abs(n.z) === 1 ? ft.x += 1e-4 : ft.z += 1e-4, ft.normalize(), Jt.crossVectors(n, ft)), Jt.normalize(), ir.crossVectors(ft, Jt), i[0] = Jt.x, i[4] = ir.x, i[8] = ft.x, i[1] = Jt.y, i[5] = ir.y, i[9] = ft.y, i[2] = Jt.z, i[6] = ir.z, i[10] = ft.z, this;
    }
    multiply(e, t) {
      return t !== void 0 ? (console.warn("THREE.Matrix4: .multiply() now only accepts one argument. Use .multiplyMatrices( a, b ) instead."), this.multiplyMatrices(e, t)) : this.multiplyMatrices(this, e);
    }
    premultiply(e) {
      return this.multiplyMatrices(e, this);
    }
    multiplyMatrices(e, t) {
      let n = e.elements, i = t.elements, s = this.elements, o = n[0], a = n[4], l = n[8], c = n[12], h = n[1], u = n[5], d = n[9], f = n[13], m = n[2], x = n[6], y = n[10], g = n[14], p = n[3], E = n[7], S = n[11], T = n[15], v = i[0], C = i[4], F = i[8], B = i[12], z = i[1], W = i[5], U = i[9], L = i[13], P = i[2], I = i[6], R = i[10], q = i[14], $ = i[3], Z = i[7], se = i[11], re = i[15];
      return s[0] = o * v + a * z + l * P + c * $, s[4] = o * C + a * W + l * I + c * Z, s[8] = o * F + a * U + l * R + c * se, s[12] = o * B + a * L + l * q + c * re, s[1] = h * v + u * z + d * P + f * $, s[5] = h * C + u * W + d * I + f * Z, s[9] = h * F + u * U + d * R + f * se, s[13] = h * B + u * L + d * q + f * re, s[2] = m * v + x * z + y * P + g * $, s[6] = m * C + x * W + y * I + g * Z, s[10] = m * F + x * U + y * R + g * se, s[14] = m * B + x * L + y * q + g * re, s[3] = p * v + E * z + S * P + T * $, s[7] = p * C + E * W + S * I + T * Z, s[11] = p * F + E * U + S * R + T * se, s[15] = p * B + E * L + S * q + T * re, this;
    }
    multiplyScalar(e) {
      let t = this.elements;
      return t[0] *= e, t[4] *= e, t[8] *= e, t[12] *= e, t[1] *= e, t[5] *= e, t[9] *= e, t[13] *= e, t[2] *= e, t[6] *= e, t[10] *= e, t[14] *= e, t[3] *= e, t[7] *= e, t[11] *= e, t[15] *= e, this;
    }
    determinant() {
      let e = this.elements, t = e[0], n = e[4], i = e[8], s = e[12], o = e[1], a = e[5], l = e[9], c = e[13], h = e[2], u = e[6], d = e[10], f = e[14], m = e[3], x = e[7], y = e[11], g = e[15];
      return m * (+s * l * u - i * c * u - s * a * d + n * c * d + i * a * f - n * l * f) + x * (+t * l * f - t * c * d + s * o * d - i * o * f + i * c * h - s * l * h) + y * (+t * c * u - t * a * f - s * o * u + n * o * f + s * a * h - n * c * h) + g * (-i * a * h - t * l * u + t * a * d + i * o * u - n * o * d + n * l * h);
    }
    transpose() {
      let e = this.elements, t;
      return t = e[1], e[1] = e[4], e[4] = t, t = e[2], e[2] = e[8], e[8] = t, t = e[6], e[6] = e[9], e[9] = t, t = e[3], e[3] = e[12], e[12] = t, t = e[7], e[7] = e[13], e[13] = t, t = e[11], e[11] = e[14], e[14] = t, this;
    }
    setPosition(e, t, n) {
      let i = this.elements;
      return e.isVector3 ? (i[12] = e.x, i[13] = e.y, i[14] = e.z) : (i[12] = e, i[13] = t, i[14] = n), this;
    }
    invert() {
      let e = this.elements, t = e[0], n = e[1], i = e[2], s = e[3], o = e[4], a = e[5], l = e[6], c = e[7], h = e[8], u = e[9], d = e[10], f = e[11], m = e[12], x = e[13], y = e[14], g = e[15], p = u * y * c - x * d * c + x * l * f - a * y * f - u * l * g + a * d * g, E = m * d * c - h * y * c - m * l * f + o * y * f + h * l * g - o * d * g, S = h * x * c - m * u * c + m * a * f - o * x * f - h * a * g + o * u * g, T = m * u * l - h * x * l - m * a * d + o * x * d + h * a * y - o * u * y, v = t * p + n * E + i * S + s * T;
      if (v === 0) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
      let C = 1 / v;
      return e[0] = p * C, e[1] = (x * d * s - u * y * s - x * i * f + n * y * f + u * i * g - n * d * g) * C, e[2] = (a * y * s - x * l * s + x * i * c - n * y * c - a * i * g + n * l * g) * C, e[3] = (u * l * s - a * d * s - u * i * c + n * d * c + a * i * f - n * l * f) * C, e[4] = E * C, e[5] = (h * y * s - m * d * s + m * i * f - t * y * f - h * i * g + t * d * g) * C, e[6] = (m * l * s - o * y * s - m * i * c + t * y * c + o * i * g - t * l * g) * C, e[7] = (o * d * s - h * l * s + h * i * c - t * d * c - o * i * f + t * l * f) * C, e[8] = S * C, e[9] = (m * u * s - h * x * s - m * n * f + t * x * f + h * n * g - t * u * g) * C, e[10] = (o * x * s - m * a * s + m * n * c - t * x * c - o * n * g + t * a * g) * C, e[11] = (h * a * s - o * u * s - h * n * c + t * u * c + o * n * f - t * a * f) * C, e[12] = T * C, e[13] = (h * x * i - m * u * i + m * n * d - t * x * d - h * n * y + t * u * y) * C, e[14] = (m * a * i - o * x * i - m * n * l + t * x * l + o * n * y - t * a * y) * C, e[15] = (o * u * i - h * a * i + h * n * l - t * u * l - o * n * d + t * a * d) * C, this;
    }
    scale(e) {
      let t = this.elements, n = e.x, i = e.y, s = e.z;
      return t[0] *= n, t[4] *= i, t[8] *= s, t[1] *= n, t[5] *= i, t[9] *= s, t[2] *= n, t[6] *= i, t[10] *= s, t[3] *= n, t[7] *= i, t[11] *= s, this;
    }
    getMaxScaleOnAxis() {
      let e = this.elements, t = e[0] * e[0] + e[1] * e[1] + e[2] * e[2], n = e[4] * e[4] + e[5] * e[5] + e[6] * e[6], i = e[8] * e[8] + e[9] * e[9] + e[10] * e[10];
      return Math.sqrt(Math.max(t, n, i));
    }
    makeTranslation(e, t, n) {
      return this.set(
        1,
        0,
        0,
        e,
        0,
        1,
        0,
        t,
        0,
        0,
        1,
        n,
        0,
        0,
        0,
        1
      ), this;
    }
    makeRotationX(e) {
      let t = Math.cos(e), n = Math.sin(e);
      return this.set(
        1,
        0,
        0,
        0,
        0,
        t,
        -n,
        0,
        0,
        n,
        t,
        0,
        0,
        0,
        0,
        1
      ), this;
    }
    makeRotationY(e) {
      let t = Math.cos(e), n = Math.sin(e);
      return this.set(
        t,
        0,
        n,
        0,
        0,
        1,
        0,
        0,
        -n,
        0,
        t,
        0,
        0,
        0,
        0,
        1
      ), this;
    }
    makeRotationZ(e) {
      let t = Math.cos(e), n = Math.sin(e);
      return this.set(
        t,
        -n,
        0,
        0,
        n,
        t,
        0,
        0,
        0,
        0,
        1,
        0,
        0,
        0,
        0,
        1
      ), this;
    }
    makeRotationAxis(e, t) {
      let n = Math.cos(t), i = Math.sin(t), s = 1 - n, o = e.x, a = e.y, l = e.z, c = s * o, h = s * a;
      return this.set(
        c * o + n,
        c * a - i * l,
        c * l + i * a,
        0,
        c * a + i * l,
        h * a + n,
        h * l - i * o,
        0,
        c * l - i * a,
        h * l + i * o,
        s * l * l + n,
        0,
        0,
        0,
        0,
        1
      ), this;
    }
    makeScale(e, t, n) {
      return this.set(
        e,
        0,
        0,
        0,
        0,
        t,
        0,
        0,
        0,
        0,
        n,
        0,
        0,
        0,
        0,
        1
      ), this;
    }
    makeShear(e, t, n) {
      return this.set(
        1,
        t,
        n,
        0,
        e,
        1,
        n,
        0,
        e,
        t,
        1,
        0,
        0,
        0,
        0,
        1
      ), this;
    }
    compose(e, t, n) {
      let i = this.elements, s = t._x, o = t._y, a = t._z, l = t._w, c = s + s, h = o + o, u = a + a, d = s * c, f = s * h, m = s * u, x = o * h, y = o * u, g = a * u, p = l * c, E = l * h, S = l * u, T = n.x, v = n.y, C = n.z;
      return i[0] = (1 - (x + g)) * T, i[1] = (f + S) * T, i[2] = (m - E) * T, i[3] = 0, i[4] = (f - S) * v, i[5] = (1 - (d + g)) * v, i[6] = (y + p) * v, i[7] = 0, i[8] = (m + E) * C, i[9] = (y - p) * C, i[10] = (1 - (d + x)) * C, i[11] = 0, i[12] = e.x, i[13] = e.y, i[14] = e.z, i[15] = 1, this;
    }
    decompose(e, t, n) {
      let i = this.elements, s = An.set(i[0], i[1], i[2]).length(), o = An.set(i[4], i[5], i[6]).length(), a = An.set(i[8], i[9], i[10]).length();
      this.determinant() < 0 && (s = -s), e.x = i[12], e.y = i[13], e.z = i[14], wt.copy(this);
      let c = 1 / s, h = 1 / o, u = 1 / a;
      return wt.elements[0] *= c, wt.elements[1] *= c, wt.elements[2] *= c, wt.elements[4] *= h, wt.elements[5] *= h, wt.elements[6] *= h, wt.elements[8] *= u, wt.elements[9] *= u, wt.elements[10] *= u, t.setFromRotationMatrix(wt), n.x = s, n.y = o, n.z = a, this;
    }
    makePerspective(e, t, n, i, s, o) {
      o === void 0 && console.warn("THREE.Matrix4: .makePerspective() has been redefined and has a new signature. Please check the docs.");
      let a = this.elements, l = 2 * s / (t - e), c = 2 * s / (n - i), h = (t + e) / (t - e), u = (n + i) / (n - i), d = -(o + s) / (o - s), f = -2 * o * s / (o - s);
      return a[0] = l, a[4] = 0, a[8] = h, a[12] = 0, a[1] = 0, a[5] = c, a[9] = u, a[13] = 0, a[2] = 0, a[6] = 0, a[10] = d, a[14] = f, a[3] = 0, a[7] = 0, a[11] = -1, a[15] = 0, this;
    }
    makeOrthographic(e, t, n, i, s, o) {
      let a = this.elements, l = 1 / (t - e), c = 1 / (n - i), h = 1 / (o - s), u = (t + e) * l, d = (n + i) * c, f = (o + s) * h;
      return a[0] = 2 * l, a[4] = 0, a[8] = 0, a[12] = -u, a[1] = 0, a[5] = 2 * c, a[9] = 0, a[13] = -d, a[2] = 0, a[6] = 0, a[10] = -2 * h, a[14] = -f, a[3] = 0, a[7] = 0, a[11] = 0, a[15] = 1, this;
    }
    equals(e) {
      let t = this.elements, n = e.elements;
      for (let i = 0; i < 16; i++)
        if (t[i] !== n[i]) return false;
      return true;
    }
    fromArray(e, t = 0) {
      for (let n = 0; n < 16; n++)
        this.elements[n] = e[n + t];
      return this;
    }
    toArray(e = [], t = 0) {
      let n = this.elements;
      return e[t] = n[0], e[t + 1] = n[1], e[t + 2] = n[2], e[t + 3] = n[3], e[t + 4] = n[4], e[t + 5] = n[5], e[t + 6] = n[6], e[t + 7] = n[7], e[t + 8] = n[8], e[t + 9] = n[9], e[t + 10] = n[10], e[t + 11] = n[11], e[t + 12] = n[12], e[t + 13] = n[13], e[t + 14] = n[14], e[t + 15] = n[15], e;
    }
  };
  he.prototype.isMatrix4 = true;
  var An = /* @__PURE__ */ new b(), wt = /* @__PURE__ */ new he(), iu = /* @__PURE__ */ new b(0, 0, 0), ru = /* @__PURE__ */ new b(1, 1, 1), Jt = /* @__PURE__ */ new b(), ir = /* @__PURE__ */ new b(), ft = /* @__PURE__ */ new b(), $a = /* @__PURE__ */ new he(), Qa = /* @__PURE__ */ new Je(), Xn = class r {
    constructor(e = 0, t = 0, n = 0, i = r.DefaultOrder) {
      this._x = e, this._y = t, this._z = n, this._order = i;
    }
    get x() {
      return this._x;
    }
    set x(e) {
      this._x = e, this._onChangeCallback();
    }
    get y() {
      return this._y;
    }
    set y(e) {
      this._y = e, this._onChangeCallback();
    }
    get z() {
      return this._z;
    }
    set z(e) {
      this._z = e, this._onChangeCallback();
    }
    get order() {
      return this._order;
    }
    set order(e) {
      this._order = e, this._onChangeCallback();
    }
    set(e, t, n, i) {
      return this._x = e, this._y = t, this._z = n, this._order = i || this._order, this._onChangeCallback(), this;
    }
    clone() {
      return new this.constructor(this._x, this._y, this._z, this._order);
    }
    copy(e) {
      return this._x = e._x, this._y = e._y, this._z = e._z, this._order = e._order, this._onChangeCallback(), this;
    }
    setFromRotationMatrix(e, t, n) {
      let i = e.elements, s = i[0], o = i[4], a = i[8], l = i[1], c = i[5], h = i[9], u = i[2], d = i[6], f = i[10];
      switch (t = t || this._order, t) {
        case "XYZ":
          this._y = Math.asin(ht(a, -1, 1)), Math.abs(a) < 0.9999999 ? (this._x = Math.atan2(-h, f), this._z = Math.atan2(-o, s)) : (this._x = Math.atan2(d, c), this._z = 0);
          break;
        case "YXZ":
          this._x = Math.asin(-ht(h, -1, 1)), Math.abs(h) < 0.9999999 ? (this._y = Math.atan2(a, f), this._z = Math.atan2(l, c)) : (this._y = Math.atan2(-u, s), this._z = 0);
          break;
        case "ZXY":
          this._x = Math.asin(ht(d, -1, 1)), Math.abs(d) < 0.9999999 ? (this._y = Math.atan2(-u, f), this._z = Math.atan2(-o, c)) : (this._y = 0, this._z = Math.atan2(l, s));
          break;
        case "ZYX":
          this._y = Math.asin(-ht(u, -1, 1)), Math.abs(u) < 0.9999999 ? (this._x = Math.atan2(d, f), this._z = Math.atan2(l, s)) : (this._x = 0, this._z = Math.atan2(-o, c));
          break;
        case "YZX":
          this._z = Math.asin(ht(l, -1, 1)), Math.abs(l) < 0.9999999 ? (this._x = Math.atan2(-h, c), this._y = Math.atan2(-u, s)) : (this._x = 0, this._y = Math.atan2(a, f));
          break;
        case "XZY":
          this._z = Math.asin(-ht(o, -1, 1)), Math.abs(o) < 0.9999999 ? (this._x = Math.atan2(d, c), this._y = Math.atan2(a, s)) : (this._x = Math.atan2(-h, f), this._y = 0);
          break;
        default:
          console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: " + t);
      }
      return this._order = t, n !== false && this._onChangeCallback(), this;
    }
    setFromQuaternion(e, t, n) {
      return $a.makeRotationFromQuaternion(e), this.setFromRotationMatrix($a, t, n);
    }
    setFromVector3(e, t) {
      return this.set(e.x, e.y, e.z, t || this._order);
    }
    reorder(e) {
      return Qa.setFromEuler(this), this.setFromQuaternion(Qa, e);
    }
    equals(e) {
      return e._x === this._x && e._y === this._y && e._z === this._z && e._order === this._order;
    }
    fromArray(e) {
      return this._x = e[0], this._y = e[1], this._z = e[2], e[3] !== void 0 && (this._order = e[3]), this._onChangeCallback(), this;
    }
    toArray(e = [], t = 0) {
      return e[t] = this._x, e[t + 1] = this._y, e[t + 2] = this._z, e[t + 3] = this._order, e;
    }
    toVector3(e) {
      return e ? e.set(this._x, this._y, this._z) : new b(this._x, this._y, this._z);
    }
    _onChange(e) {
      return this._onChangeCallback = e, this;
    }
    _onChangeCallback() {
    }
  };
  Xn.prototype.isEuler = true;
  Xn.DefaultOrder = "XYZ";
  Xn.RotationOrders = ["XYZ", "YZX", "ZXY", "XZY", "YXZ", "ZYX"];
  var Or = class {
    constructor() {
      this.mask = 1;
    }
    set(e) {
      this.mask = 1 << e | 0;
    }
    enable(e) {
      this.mask |= 1 << e | 0;
    }
    enableAll() {
      this.mask = -1;
    }
    toggle(e) {
      this.mask ^= 1 << e | 0;
    }
    disable(e) {
      this.mask &= ~(1 << e | 0);
    }
    disableAll() {
      this.mask = 0;
    }
    test(e) {
      return (this.mask & e.mask) !== 0;
    }
  }, su = 0, Ka = new b(), Ln = new Je(), zt = new he(), rr = new b(), hi = new b(), ou = new b(), au = new Je(), el = new b(1, 0, 0), tl = new b(0, 1, 0), nl = new b(0, 0, 1), lu = { type: "added" }, il = { type: "removed" }, Ie = class r extends Vt {
    constructor() {
      super(), Object.defineProperty(this, "id", { value: su++ }), this.uuid = Tt(), this.name = "", this.type = "Object3D", this.parent = null, this.children = [], this.up = r.DefaultUp.clone();
      let e = new b(), t = new Xn(), n = new Je(), i = new b(1, 1, 1);
      function s() {
        n.setFromEuler(t, false);
      }
      function o() {
        t.setFromQuaternion(n, void 0, false);
      }
      t._onChange(s), n._onChange(o), Object.defineProperties(this, {
        position: {
          configurable: true,
          enumerable: true,
          value: e
        },
        rotation: {
          configurable: true,
          enumerable: true,
          value: t
        },
        quaternion: {
          configurable: true,
          enumerable: true,
          value: n
        },
        scale: {
          configurable: true,
          enumerable: true,
          value: i
        },
        modelViewMatrix: {
          value: new he()
        },
        normalMatrix: {
          value: new Ze()
        }
      }), this.matrix = new he(), this.matrixWorld = new he(), this.matrixAutoUpdate = r.DefaultMatrixAutoUpdate, this.matrixWorldNeedsUpdate = false, this.layers = new Or(), this.visible = true, this.castShadow = false, this.receiveShadow = false, this.frustumCulled = true, this.renderOrder = 0, this.animations = [], this.userData = {};
    }
    onBeforeRender() {
    }
    onAfterRender() {
    }
    applyMatrix4(e) {
      this.matrixAutoUpdate && this.updateMatrix(), this.matrix.premultiply(e), this.matrix.decompose(this.position, this.quaternion, this.scale);
    }
    applyQuaternion(e) {
      return this.quaternion.premultiply(e), this;
    }
    setRotationFromAxisAngle(e, t) {
      this.quaternion.setFromAxisAngle(e, t);
    }
    setRotationFromEuler(e) {
      this.quaternion.setFromEuler(e, true);
    }
    setRotationFromMatrix(e) {
      this.quaternion.setFromRotationMatrix(e);
    }
    setRotationFromQuaternion(e) {
      this.quaternion.copy(e);
    }
    rotateOnAxis(e, t) {
      return Ln.setFromAxisAngle(e, t), this.quaternion.multiply(Ln), this;
    }
    rotateOnWorldAxis(e, t) {
      return Ln.setFromAxisAngle(e, t), this.quaternion.premultiply(Ln), this;
    }
    rotateX(e) {
      return this.rotateOnAxis(el, e);
    }
    rotateY(e) {
      return this.rotateOnAxis(tl, e);
    }
    rotateZ(e) {
      return this.rotateOnAxis(nl, e);
    }
    translateOnAxis(e, t) {
      return Ka.copy(e).applyQuaternion(this.quaternion), this.position.add(Ka.multiplyScalar(t)), this;
    }
    translateX(e) {
      return this.translateOnAxis(el, e);
    }
    translateY(e) {
      return this.translateOnAxis(tl, e);
    }
    translateZ(e) {
      return this.translateOnAxis(nl, e);
    }
    localToWorld(e) {
      return e.applyMatrix4(this.matrixWorld);
    }
    worldToLocal(e) {
      return e.applyMatrix4(zt.copy(this.matrixWorld).invert());
    }
    lookAt(e, t, n) {
      e.isVector3 ? rr.copy(e) : rr.set(e, t, n);
      let i = this.parent;
      this.updateWorldMatrix(true, false), hi.setFromMatrixPosition(this.matrixWorld), this.isCamera || this.isLight ? zt.lookAt(hi, rr, this.up) : zt.lookAt(rr, hi, this.up), this.quaternion.setFromRotationMatrix(zt), i && (zt.extractRotation(i.matrixWorld), Ln.setFromRotationMatrix(zt), this.quaternion.premultiply(Ln.invert()));
    }
    add(e) {
      if (arguments.length > 1) {
        for (let t = 0; t < arguments.length; t++)
          this.add(arguments[t]);
        return this;
      }
      return e === this ? (console.error("THREE.Object3D.add: object can't be added as a child of itself.", e), this) : (e && e.isObject3D ? (e.parent !== null && e.parent.remove(e), e.parent = this, this.children.push(e), e.dispatchEvent(lu)) : console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.", e), this);
    }
    remove(e) {
      if (arguments.length > 1) {
        for (let n = 0; n < arguments.length; n++)
          this.remove(arguments[n]);
        return this;
      }
      let t = this.children.indexOf(e);
      return t !== -1 && (e.parent = null, this.children.splice(t, 1), e.dispatchEvent(il)), this;
    }
    clear() {
      for (let e = 0; e < this.children.length; e++) {
        let t = this.children[e];
        t.parent = null, t.dispatchEvent(il);
      }
      return this.children.length = 0, this;
    }
    attach(e) {
      return this.updateWorldMatrix(true, false), zt.copy(this.matrixWorld).invert(), e.parent !== null && (e.parent.updateWorldMatrix(true, false), zt.multiply(e.parent.matrixWorld)), e.applyMatrix4(zt), this.add(e), e.updateWorldMatrix(false, true), this;
    }
    getObjectById(e) {
      return this.getObjectByProperty("id", e);
    }
    getObjectByName(e) {
      return this.getObjectByProperty("name", e);
    }
    getObjectByProperty(e, t) {
      if (this[e] === t) return this;
      for (let n = 0, i = this.children.length; n < i; n++) {
        let o = this.children[n].getObjectByProperty(e, t);
        if (o !== void 0)
          return o;
      }
    }
    getWorldPosition(e) {
      return e === void 0 && (console.warn("THREE.Object3D: .getWorldPosition() target is now required"), e = new b()), this.updateWorldMatrix(true, false), e.setFromMatrixPosition(this.matrixWorld);
    }
    getWorldQuaternion(e) {
      return e === void 0 && (console.warn("THREE.Object3D: .getWorldQuaternion() target is now required"), e = new Je()), this.updateWorldMatrix(true, false), this.matrixWorld.decompose(hi, e, ou), e;
    }
    getWorldScale(e) {
      return e === void 0 && (console.warn("THREE.Object3D: .getWorldScale() target is now required"), e = new b()), this.updateWorldMatrix(true, false), this.matrixWorld.decompose(hi, au, e), e;
    }
    getWorldDirection(e) {
      e === void 0 && (console.warn("THREE.Object3D: .getWorldDirection() target is now required"), e = new b()), this.updateWorldMatrix(true, false);
      let t = this.matrixWorld.elements;
      return e.set(t[8], t[9], t[10]).normalize();
    }
    raycast() {
    }
    traverse(e) {
      e(this);
      let t = this.children;
      for (let n = 0, i = t.length; n < i; n++)
        t[n].traverse(e);
    }
    traverseVisible(e) {
      if (this.visible === false) return;
      e(this);
      let t = this.children;
      for (let n = 0, i = t.length; n < i; n++)
        t[n].traverseVisible(e);
    }
    traverseAncestors(e) {
      let t = this.parent;
      t !== null && (e(t), t.traverseAncestors(e));
    }
    updateMatrix() {
      this.matrix.compose(this.position, this.quaternion, this.scale), this.matrixWorldNeedsUpdate = true;
    }
    updateMatrixWorld(e) {
      this.matrixAutoUpdate && this.updateMatrix(), (this.matrixWorldNeedsUpdate || e) && (this.parent === null ? this.matrixWorld.copy(this.matrix) : this.matrixWorld.multiplyMatrices(this.parent.matrixWorld, this.matrix), this.matrixWorldNeedsUpdate = false, e = true);
      let t = this.children;
      for (let n = 0, i = t.length; n < i; n++)
        t[n].updateMatrixWorld(e);
    }
    updateWorldMatrix(e, t) {
      let n = this.parent;
      if (e === true && n !== null && n.updateWorldMatrix(true, false), this.matrixAutoUpdate && this.updateMatrix(), this.parent === null ? this.matrixWorld.copy(this.matrix) : this.matrixWorld.multiplyMatrices(this.parent.matrixWorld, this.matrix), t === true) {
        let i = this.children;
        for (let s = 0, o = i.length; s < o; s++)
          i[s].updateWorldMatrix(false, true);
      }
    }
    toJSON(e) {
      let t = e === void 0 || typeof e == "string", n = {};
      t && (e = {
        geometries: {},
        materials: {},
        textures: {},
        images: {},
        shapes: {},
        skeletons: {},
        animations: {}
      }, n.metadata = {
        version: 4.5,
        type: "Object",
        generator: "Object3D.toJSON"
      });
      let i = {};
      i.uuid = this.uuid, i.type = this.type, this.name !== "" && (i.name = this.name), this.castShadow === true && (i.castShadow = true), this.receiveShadow === true && (i.receiveShadow = true), this.visible === false && (i.visible = false), this.frustumCulled === false && (i.frustumCulled = false), this.renderOrder !== 0 && (i.renderOrder = this.renderOrder), JSON.stringify(this.userData) !== "{}" && (i.userData = this.userData), i.layers = this.layers.mask, i.matrix = this.matrix.toArray(), this.matrixAutoUpdate === false && (i.matrixAutoUpdate = false), this.isInstancedMesh && (i.type = "InstancedMesh", i.count = this.count, i.instanceMatrix = this.instanceMatrix.toJSON(), this.instanceColor !== null && (i.instanceColor = this.instanceColor.toJSON()));
      function s(a, l) {
        return a[l.uuid] === void 0 && (a[l.uuid] = l.toJSON(e)), l.uuid;
      }
      if (this.isMesh || this.isLine || this.isPoints) {
        i.geometry = s(e.geometries, this.geometry);
        let a = this.geometry.parameters;
        if (a !== void 0 && a.shapes !== void 0) {
          let l = a.shapes;
          if (Array.isArray(l))
            for (let c = 0, h = l.length; c < h; c++) {
              let u = l[c];
              s(e.shapes, u);
            }
          else
            s(e.shapes, l);
        }
      }
      if (this.isSkinnedMesh && (i.bindMode = this.bindMode, i.bindMatrix = this.bindMatrix.toArray(), this.skeleton !== void 0 && (s(e.skeletons, this.skeleton), i.skeleton = this.skeleton.uuid)), this.material !== void 0)
        if (Array.isArray(this.material)) {
          let a = [];
          for (let l = 0, c = this.material.length; l < c; l++)
            a.push(s(e.materials, this.material[l]));
          i.material = a;
        } else
          i.material = s(e.materials, this.material);
      if (this.children.length > 0) {
        i.children = [];
        for (let a = 0; a < this.children.length; a++)
          i.children.push(this.children[a].toJSON(e).object);
      }
      if (this.animations.length > 0) {
        i.animations = [];
        for (let a = 0; a < this.animations.length; a++) {
          let l = this.animations[a];
          i.animations.push(s(e.animations, l));
        }
      }
      if (t) {
        let a = o(e.geometries), l = o(e.materials), c = o(e.textures), h = o(e.images), u = o(e.shapes), d = o(e.skeletons), f = o(e.animations);
        a.length > 0 && (n.geometries = a), l.length > 0 && (n.materials = l), c.length > 0 && (n.textures = c), h.length > 0 && (n.images = h), u.length > 0 && (n.shapes = u), d.length > 0 && (n.skeletons = d), f.length > 0 && (n.animations = f);
      }
      return n.object = i, n;
      function o(a) {
        let l = [];
        for (let c in a) {
          let h = a[c];
          delete h.metadata, l.push(h);
        }
        return l;
      }
    }
    clone(e) {
      return new this.constructor().copy(this, e);
    }
    copy(e, t = true) {
      if (this.name = e.name, this.up.copy(e.up), this.position.copy(e.position), this.rotation.order = e.rotation.order, this.quaternion.copy(e.quaternion), this.scale.copy(e.scale), this.matrix.copy(e.matrix), this.matrixWorld.copy(e.matrixWorld), this.matrixAutoUpdate = e.matrixAutoUpdate, this.matrixWorldNeedsUpdate = e.matrixWorldNeedsUpdate, this.layers.mask = e.layers.mask, this.visible = e.visible, this.castShadow = e.castShadow, this.receiveShadow = e.receiveShadow, this.frustumCulled = e.frustumCulled, this.renderOrder = e.renderOrder, this.userData = JSON.parse(JSON.stringify(e.userData)), t === true)
        for (let n = 0; n < e.children.length; n++) {
          let i = e.children[n];
          this.add(i.clone());
        }
      return this;
    }
  };
  Ie.DefaultUp = new b(0, 1, 0);
  Ie.DefaultMatrixAutoUpdate = true;
  Ie.prototype.isObject3D = true;
  var Rs = /* @__PURE__ */ new b(), cu = /* @__PURE__ */ new b(), hu = /* @__PURE__ */ new Ze(), gt = class {
    constructor(e = new b(1, 0, 0), t = 0) {
      this.normal = e, this.constant = t;
    }
    set(e, t) {
      return this.normal.copy(e), this.constant = t, this;
    }
    setComponents(e, t, n, i) {
      return this.normal.set(e, t, n), this.constant = i, this;
    }
    setFromNormalAndCoplanarPoint(e, t) {
      return this.normal.copy(e), this.constant = -t.dot(this.normal), this;
    }
    setFromCoplanarPoints(e, t, n) {
      let i = Rs.subVectors(n, t).cross(cu.subVectors(e, t)).normalize();
      return this.setFromNormalAndCoplanarPoint(i, e), this;
    }
    copy(e) {
      return this.normal.copy(e.normal), this.constant = e.constant, this;
    }
    normalize() {
      let e = 1 / this.normal.length();
      return this.normal.multiplyScalar(e), this.constant *= e, this;
    }
    negate() {
      return this.constant *= -1, this.normal.negate(), this;
    }
    distanceToPoint(e) {
      return this.normal.dot(e) + this.constant;
    }
    distanceToSphere(e) {
      return this.distanceToPoint(e.center) - e.radius;
    }
    projectPoint(e, t) {
      return t === void 0 && (console.warn("THREE.Plane: .projectPoint() target is now required"), t = new b()), t.copy(this.normal).multiplyScalar(-this.distanceToPoint(e)).add(e);
    }
    intersectLine(e, t) {
      t === void 0 && (console.warn("THREE.Plane: .intersectLine() target is now required"), t = new b());
      let n = e.delta(Rs), i = this.normal.dot(n);
      if (i === 0)
        return this.distanceToPoint(e.start) === 0 ? t.copy(e.start) : null;
      let s = -(e.start.dot(this.normal) + this.constant) / i;
      return s < 0 || s > 1 ? null : t.copy(n).multiplyScalar(s).add(e.start);
    }
    intersectsLine(e) {
      let t = this.distanceToPoint(e.start), n = this.distanceToPoint(e.end);
      return t < 0 && n > 0 || n < 0 && t > 0;
    }
    intersectsBox(e) {
      return e.intersectsPlane(this);
    }
    intersectsSphere(e) {
      return e.intersectsPlane(this);
    }
    coplanarPoint(e) {
      return e === void 0 && (console.warn("THREE.Plane: .coplanarPoint() target is now required"), e = new b()), e.copy(this.normal).multiplyScalar(-this.constant);
    }
    applyMatrix4(e, t) {
      let n = t || hu.getNormalMatrix(e), i = this.coplanarPoint(Rs).applyMatrix4(e), s = this.normal.applyMatrix3(n).normalize();
      return this.constant = -i.dot(s), this;
    }
    translate(e) {
      return this.constant -= e.dot(this.normal), this;
    }
    equals(e) {
      return e.normal.equals(this.normal) && e.constant === this.constant;
    }
    clone() {
      return new this.constructor().copy(this);
    }
  };
  gt.prototype.isPlane = true;
  var bt = /* @__PURE__ */ new b(), Ot = /* @__PURE__ */ new b(), Cs = /* @__PURE__ */ new b(), Ut = /* @__PURE__ */ new b(), Rn = /* @__PURE__ */ new b(), Cn = /* @__PURE__ */ new b(), rl = /* @__PURE__ */ new b(), Ps = /* @__PURE__ */ new b(), Is = /* @__PURE__ */ new b(), Ds = /* @__PURE__ */ new b(), nt = class r {
    constructor(e = new b(), t = new b(), n = new b()) {
      this.a = e, this.b = t, this.c = n;
    }
    static getNormal(e, t, n, i) {
      i === void 0 && (console.warn("THREE.Triangle: .getNormal() target is now required"), i = new b()), i.subVectors(n, t), bt.subVectors(e, t), i.cross(bt);
      let s = i.lengthSq();
      return s > 0 ? i.multiplyScalar(1 / Math.sqrt(s)) : i.set(0, 0, 0);
    }
    // static/instance method to calculate barycentric coordinates
    // based on: http://www.blackpawn.com/texts/pointinpoly/default.html
    static getBarycoord(e, t, n, i, s) {
      bt.subVectors(i, t), Ot.subVectors(n, t), Cs.subVectors(e, t);
      let o = bt.dot(bt), a = bt.dot(Ot), l = bt.dot(Cs), c = Ot.dot(Ot), h = Ot.dot(Cs), u = o * c - a * a;
      if (s === void 0 && (console.warn("THREE.Triangle: .getBarycoord() target is now required"), s = new b()), u === 0)
        return s.set(-2, -1, -1);
      let d = 1 / u, f = (c * l - a * h) * d, m = (o * h - a * l) * d;
      return s.set(1 - f - m, m, f);
    }
    static containsPoint(e, t, n, i) {
      return this.getBarycoord(e, t, n, i, Ut), Ut.x >= 0 && Ut.y >= 0 && Ut.x + Ut.y <= 1;
    }
    static getUV(e, t, n, i, s, o, a, l) {
      return this.getBarycoord(e, t, n, i, Ut), l.set(0, 0), l.addScaledVector(s, Ut.x), l.addScaledVector(o, Ut.y), l.addScaledVector(a, Ut.z), l;
    }
    static isFrontFacing(e, t, n, i) {
      return bt.subVectors(n, t), Ot.subVectors(e, t), bt.cross(Ot).dot(i) < 0;
    }
    set(e, t, n) {
      return this.a.copy(e), this.b.copy(t), this.c.copy(n), this;
    }
    setFromPointsAndIndices(e, t, n, i) {
      return this.a.copy(e[t]), this.b.copy(e[n]), this.c.copy(e[i]), this;
    }
    clone() {
      return new this.constructor().copy(this);
    }
    copy(e) {
      return this.a.copy(e.a), this.b.copy(e.b), this.c.copy(e.c), this;
    }
    getArea() {
      return bt.subVectors(this.c, this.b), Ot.subVectors(this.a, this.b), bt.cross(Ot).length() * 0.5;
    }
    getMidpoint(e) {
      return e === void 0 && (console.warn("THREE.Triangle: .getMidpoint() target is now required"), e = new b()), e.addVectors(this.a, this.b).add(this.c).multiplyScalar(1 / 3);
    }
    getNormal(e) {
      return r.getNormal(this.a, this.b, this.c, e);
    }
    getPlane(e) {
      return e === void 0 && (console.warn("THREE.Triangle: .getPlane() target is now required"), e = new gt()), e.setFromCoplanarPoints(this.a, this.b, this.c);
    }
    getBarycoord(e, t) {
      return r.getBarycoord(e, this.a, this.b, this.c, t);
    }
    getUV(e, t, n, i, s) {
      return r.getUV(e, this.a, this.b, this.c, t, n, i, s);
    }
    containsPoint(e) {
      return r.containsPoint(e, this.a, this.b, this.c);
    }
    isFrontFacing(e) {
      return r.isFrontFacing(this.a, this.b, this.c, e);
    }
    intersectsBox(e) {
      return e.intersectsTriangle(this);
    }
    closestPointToPoint(e, t) {
      t === void 0 && (console.warn("THREE.Triangle: .closestPointToPoint() target is now required"), t = new b());
      let n = this.a, i = this.b, s = this.c, o, a;
      Rn.subVectors(i, n), Cn.subVectors(s, n), Ps.subVectors(e, n);
      let l = Rn.dot(Ps), c = Cn.dot(Ps);
      if (l <= 0 && c <= 0)
        return t.copy(n);
      Is.subVectors(e, i);
      let h = Rn.dot(Is), u = Cn.dot(Is);
      if (h >= 0 && u <= h)
        return t.copy(i);
      let d = l * u - h * c;
      if (d <= 0 && l >= 0 && h <= 0)
        return o = l / (l - h), t.copy(n).addScaledVector(Rn, o);
      Ds.subVectors(e, s);
      let f = Rn.dot(Ds), m = Cn.dot(Ds);
      if (m >= 0 && f <= m)
        return t.copy(s);
      let x = f * c - l * m;
      if (x <= 0 && c >= 0 && m <= 0)
        return a = c / (c - m), t.copy(n).addScaledVector(Cn, a);
      let y = h * m - f * u;
      if (y <= 0 && u - h >= 0 && f - m >= 0)
        return rl.subVectors(s, i), a = (u - h) / (u - h + (f - m)), t.copy(i).addScaledVector(rl, a);
      let g = 1 / (y + x + d);
      return o = x * g, a = d * g, t.copy(n).addScaledVector(Rn, o).addScaledVector(Cn, a);
    }
    equals(e) {
      return e.a.equals(this.a) && e.b.equals(this.b) && e.c.equals(this.c);
    }
  }, uu = 0;
  function Qe() {
    Object.defineProperty(this, "id", { value: uu++ }), this.uuid = Tt(), this.name = "", this.type = "Material", this.fog = true, this.blending = wi, this.side = us, this.vertexColors = false, this.opacity = 1, this.transparent = false, this.blendSrc = Zl, this.blendDst = Jl, this.blendEquation = Gn, this.blendSrcAlpha = null, this.blendDstAlpha = null, this.blendEquationAlpha = null, this.depthFunc = $s, this.depthTest = true, this.depthWrite = true, this.stencilWriteMask = 255, this.stencilFunc = $h, this.stencilRef = 0, this.stencilFuncMask = 255, this.stencilFail = xs, this.stencilZFail = xs, this.stencilZPass = xs, this.stencilWrite = false, this.clippingPlanes = null, this.clipIntersection = false, this.clipShadows = false, this.shadowSide = null, this.colorWrite = true, this.precision = null, this.polygonOffset = false, this.polygonOffsetFactor = 0, this.polygonOffsetUnits = 0, this.dithering = false, this.alphaTest = 0, this.alphaToCoverage = false, this.premultipliedAlpha = false, this.visible = true, this.toneMapped = true, this.userData = {}, this.version = 0;
  }
  Qe.prototype = Object.assign(Object.create(Vt.prototype), {
    constructor: Qe,
    isMaterial: true,
    onBuild: function() {
    },
    onBeforeCompile: function() {
    },
    customProgramCacheKey: function() {
      return this.onBeforeCompile.toString();
    },
    setValues: function(r) {
      if (r !== void 0)
        for (let e in r) {
          let t = r[e];
          if (t === void 0) {
            console.warn("THREE.Material: '" + e + "' parameter is undefined.");
            continue;
          }
          if (e === "shading") {
            console.warn("THREE." + this.type + ": .shading has been removed. Use the boolean .flatShading instead."), this.flatShading = t === Yl;
            continue;
          }
          let n = this[e];
          if (n === void 0) {
            console.warn("THREE." + this.type + ": '" + e + "' is not a property of this material.");
            continue;
          }
          n && n.isColor ? n.set(t) : n && n.isVector3 && t && t.isVector3 ? n.copy(t) : this[e] = t;
        }
    },
    toJSON: function(r) {
      let e = r === void 0 || typeof r == "string";
      e && (r = {
        textures: {},
        images: {}
      });
      let t = {
        metadata: {
          version: 4.5,
          type: "Material",
          generator: "Material.toJSON"
        }
      };
      t.uuid = this.uuid, t.type = this.type, this.name !== "" && (t.name = this.name), this.color && this.color.isColor && (t.color = this.color.getHex()), this.roughness !== void 0 && (t.roughness = this.roughness), this.metalness !== void 0 && (t.metalness = this.metalness), this.sheen && this.sheen.isColor && (t.sheen = this.sheen.getHex()), this.emissive && this.emissive.isColor && (t.emissive = this.emissive.getHex()), this.emissiveIntensity && this.emissiveIntensity !== 1 && (t.emissiveIntensity = this.emissiveIntensity), this.specular && this.specular.isColor && (t.specular = this.specular.getHex()), this.shininess !== void 0 && (t.shininess = this.shininess), this.clearcoat !== void 0 && (t.clearcoat = this.clearcoat), this.clearcoatRoughness !== void 0 && (t.clearcoatRoughness = this.clearcoatRoughness), this.clearcoatMap && this.clearcoatMap.isTexture && (t.clearcoatMap = this.clearcoatMap.toJSON(r).uuid), this.clearcoatRoughnessMap && this.clearcoatRoughnessMap.isTexture && (t.clearcoatRoughnessMap = this.clearcoatRoughnessMap.toJSON(r).uuid), this.clearcoatNormalMap && this.clearcoatNormalMap.isTexture && (t.clearcoatNormalMap = this.clearcoatNormalMap.toJSON(r).uuid, t.clearcoatNormalScale = this.clearcoatNormalScale.toArray()), this.map && this.map.isTexture && (t.map = this.map.toJSON(r).uuid), this.matcap && this.matcap.isTexture && (t.matcap = this.matcap.toJSON(r).uuid), this.alphaMap && this.alphaMap.isTexture && (t.alphaMap = this.alphaMap.toJSON(r).uuid), this.lightMap && this.lightMap.isTexture && (t.lightMap = this.lightMap.toJSON(r).uuid, t.lightMapIntensity = this.lightMapIntensity), this.aoMap && this.aoMap.isTexture && (t.aoMap = this.aoMap.toJSON(r).uuid, t.aoMapIntensity = this.aoMapIntensity), this.bumpMap && this.bumpMap.isTexture && (t.bumpMap = this.bumpMap.toJSON(r).uuid, t.bumpScale = this.bumpScale), this.normalMap && this.normalMap.isTexture && (t.normalMap = this.normalMap.toJSON(r).uuid, t.normalMapType = this.normalMapType, t.normalScale = this.normalScale.toArray()), this.displacementMap && this.displacementMap.isTexture && (t.displacementMap = this.displacementMap.toJSON(r).uuid, t.displacementScale = this.displacementScale, t.displacementBias = this.displacementBias), this.roughnessMap && this.roughnessMap.isTexture && (t.roughnessMap = this.roughnessMap.toJSON(r).uuid), this.metalnessMap && this.metalnessMap.isTexture && (t.metalnessMap = this.metalnessMap.toJSON(r).uuid), this.emissiveMap && this.emissiveMap.isTexture && (t.emissiveMap = this.emissiveMap.toJSON(r).uuid), this.specularMap && this.specularMap.isTexture && (t.specularMap = this.specularMap.toJSON(r).uuid), this.envMap && this.envMap.isTexture && (t.envMap = this.envMap.toJSON(r).uuid, this.combine !== void 0 && (t.combine = this.combine)), this.envMapIntensity !== void 0 && (t.envMapIntensity = this.envMapIntensity), this.reflectivity !== void 0 && (t.reflectivity = this.reflectivity), this.refractionRatio !== void 0 && (t.refractionRatio = this.refractionRatio), this.gradientMap && this.gradientMap.isTexture && (t.gradientMap = this.gradientMap.toJSON(r).uuid), this.size !== void 0 && (t.size = this.size), this.shadowSide !== null && (t.shadowSide = this.shadowSide), this.sizeAttenuation !== void 0 && (t.sizeAttenuation = this.sizeAttenuation), this.blending !== wi && (t.blending = this.blending), this.side !== us && (t.side = this.side), this.vertexColors && (t.vertexColors = true), this.opacity < 1 && (t.opacity = this.opacity), this.transparent === true && (t.transparent = this.transparent), t.depthFunc = this.depthFunc, t.depthTest = this.depthTest, t.depthWrite = this.depthWrite, t.colorWrite = this.colorWrite, t.stencilWrite = this.stencilWrite, t.stencilWriteMask = this.stencilWriteMask, t.stencilFunc = this.stencilFunc, t.stencilRef = this.stencilRef, t.stencilFuncMask = this.stencilFuncMask, t.stencilFail = this.stencilFail, t.stencilZFail = this.stencilZFail, t.stencilZPass = this.stencilZPass, this.rotation && this.rotation !== 0 && (t.rotation = this.rotation), this.polygonOffset === true && (t.polygonOffset = true), this.polygonOffsetFactor !== 0 && (t.polygonOffsetFactor = this.polygonOffsetFactor), this.polygonOffsetUnits !== 0 && (t.polygonOffsetUnits = this.polygonOffsetUnits), this.linewidth && this.linewidth !== 1 && (t.linewidth = this.linewidth), this.dashSize !== void 0 && (t.dashSize = this.dashSize), this.gapSize !== void 0 && (t.gapSize = this.gapSize), this.scale !== void 0 && (t.scale = this.scale), this.dithering === true && (t.dithering = true), this.alphaTest > 0 && (t.alphaTest = this.alphaTest), this.alphaToCoverage === true && (t.alphaToCoverage = this.alphaToCoverage), this.premultipliedAlpha === true && (t.premultipliedAlpha = this.premultipliedAlpha), this.wireframe === true && (t.wireframe = this.wireframe), this.wireframeLinewidth > 1 && (t.wireframeLinewidth = this.wireframeLinewidth), this.wireframeLinecap !== "round" && (t.wireframeLinecap = this.wireframeLinecap), this.wireframeLinejoin !== "round" && (t.wireframeLinejoin = this.wireframeLinejoin), this.morphTargets === true && (t.morphTargets = true), this.morphNormals === true && (t.morphNormals = true), this.skinning === true && (t.skinning = true), this.flatShading === true && (t.flatShading = this.flatShading), this.visible === false && (t.visible = false), this.toneMapped === false && (t.toneMapped = false), JSON.stringify(this.userData) !== "{}" && (t.userData = this.userData);
      function n(i) {
        let s = [];
        for (let o in i) {
          let a = i[o];
          delete a.metadata, s.push(a);
        }
        return s;
      }
      if (e) {
        let i = n(r.textures), s = n(r.images);
        i.length > 0 && (t.textures = i), s.length > 0 && (t.images = s);
      }
      return t;
    },
    clone: function() {
      return new this.constructor().copy(this);
    },
    copy: function(r) {
      this.name = r.name, this.fog = r.fog, this.blending = r.blending, this.side = r.side, this.vertexColors = r.vertexColors, this.opacity = r.opacity, this.transparent = r.transparent, this.blendSrc = r.blendSrc, this.blendDst = r.blendDst, this.blendEquation = r.blendEquation, this.blendSrcAlpha = r.blendSrcAlpha, this.blendDstAlpha = r.blendDstAlpha, this.blendEquationAlpha = r.blendEquationAlpha, this.depthFunc = r.depthFunc, this.depthTest = r.depthTest, this.depthWrite = r.depthWrite, this.stencilWriteMask = r.stencilWriteMask, this.stencilFunc = r.stencilFunc, this.stencilRef = r.stencilRef, this.stencilFuncMask = r.stencilFuncMask, this.stencilFail = r.stencilFail, this.stencilZFail = r.stencilZFail, this.stencilZPass = r.stencilZPass, this.stencilWrite = r.stencilWrite;
      let e = r.clippingPlanes, t = null;
      if (e !== null) {
        let n = e.length;
        t = new Array(n);
        for (let i = 0; i !== n; ++i)
          t[i] = e[i].clone();
      }
      return this.clippingPlanes = t, this.clipIntersection = r.clipIntersection, this.clipShadows = r.clipShadows, this.shadowSide = r.shadowSide, this.colorWrite = r.colorWrite, this.precision = r.precision, this.polygonOffset = r.polygonOffset, this.polygonOffsetFactor = r.polygonOffsetFactor, this.polygonOffsetUnits = r.polygonOffsetUnits, this.dithering = r.dithering, this.alphaTest = r.alphaTest, this.alphaToCoverage = r.alphaToCoverage, this.premultipliedAlpha = r.premultipliedAlpha, this.visible = r.visible, this.toneMapped = r.toneMapped, this.userData = JSON.parse(JSON.stringify(r.userData)), this;
    },
    dispose: function() {
      this.dispatchEvent({ type: "dispose" });
    }
  });
  Object.defineProperty(Qe.prototype, "needsUpdate", {
    set: function(r) {
      r === true && this.version++;
    }
  });
  var ic = {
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
    yellowgreen: 10145074
  }, Mt = { h: 0, s: 0, l: 0 }, sr = { h: 0, s: 0, l: 0 };
  function Fs(r, e, t) {
    return t < 0 && (t += 1), t > 1 && (t -= 1), t < 1 / 6 ? r + (e - r) * 6 * t : t < 1 / 2 ? e : t < 2 / 3 ? r + (e - r) * 6 * (2 / 3 - t) : r;
  }
  function Ns(r) {
    return r < 0.04045 ? r * 0.0773993808 : Math.pow(r * 0.9478672986 + 0.0521327014, 2.4);
  }
  function Bs(r) {
    return r < 31308e-7 ? r * 12.92 : 1.055 * Math.pow(r, 0.41666) - 0.055;
  }
  var oe = class {
    constructor(e, t, n) {
      return t === void 0 && n === void 0 ? this.set(e) : this.setRGB(e, t, n);
    }
    set(e) {
      return e && e.isColor ? this.copy(e) : typeof e == "number" ? this.setHex(e) : typeof e == "string" && this.setStyle(e), this;
    }
    setScalar(e) {
      return this.r = e, this.g = e, this.b = e, this;
    }
    setHex(e) {
      return e = Math.floor(e), this.r = (e >> 16 & 255) / 255, this.g = (e >> 8 & 255) / 255, this.b = (e & 255) / 255, this;
    }
    setRGB(e, t, n) {
      return this.r = e, this.g = t, this.b = n, this;
    }
    setHSL(e, t, n) {
      if (e = Qh(e, 1), t = ht(t, 0, 1), n = ht(n, 0, 1), t === 0)
        this.r = this.g = this.b = n;
      else {
        let i = n <= 0.5 ? n * (1 + t) : n + t - n * t, s = 2 * n - i;
        this.r = Fs(s, i, e + 1 / 3), this.g = Fs(s, i, e), this.b = Fs(s, i, e - 1 / 3);
      }
      return this;
    }
    setStyle(e) {
      function t(i) {
        i !== void 0 && parseFloat(i) < 1 && console.warn("THREE.Color: Alpha component of " + e + " will be ignored.");
      }
      let n;
      if (n = /^((?:rgb|hsl)a?)\(([^\)]*)\)/.exec(e)) {
        let i, s = n[1], o = n[2];
        switch (s) {
          case "rgb":
          case "rgba":
            if (i = /^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))
              return this.r = Math.min(255, parseInt(i[1], 10)) / 255, this.g = Math.min(255, parseInt(i[2], 10)) / 255, this.b = Math.min(255, parseInt(i[3], 10)) / 255, t(i[4]), this;
            if (i = /^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))
              return this.r = Math.min(100, parseInt(i[1], 10)) / 100, this.g = Math.min(100, parseInt(i[2], 10)) / 100, this.b = Math.min(100, parseInt(i[3], 10)) / 100, t(i[4]), this;
            break;
          case "hsl":
          case "hsla":
            if (i = /^\s*(\d*\.?\d+)\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o)) {
              let a = parseFloat(i[1]) / 360, l = parseInt(i[2], 10) / 100, c = parseInt(i[3], 10) / 100;
              return t(i[4]), this.setHSL(a, l, c);
            }
            break;
        }
      } else if (n = /^\#([A-Fa-f\d]+)$/.exec(e)) {
        let i = n[1], s = i.length;
        if (s === 3)
          return this.r = parseInt(i.charAt(0) + i.charAt(0), 16) / 255, this.g = parseInt(i.charAt(1) + i.charAt(1), 16) / 255, this.b = parseInt(i.charAt(2) + i.charAt(2), 16) / 255, this;
        if (s === 6)
          return this.r = parseInt(i.charAt(0) + i.charAt(1), 16) / 255, this.g = parseInt(i.charAt(2) + i.charAt(3), 16) / 255, this.b = parseInt(i.charAt(4) + i.charAt(5), 16) / 255, this;
      }
      return e && e.length > 0 ? this.setColorName(e) : this;
    }
    setColorName(e) {
      let t = ic[e.toLowerCase()];
      return t !== void 0 ? this.setHex(t) : console.warn("THREE.Color: Unknown color " + e), this;
    }
    clone() {
      return new this.constructor(this.r, this.g, this.b);
    }
    copy(e) {
      return this.r = e.r, this.g = e.g, this.b = e.b, this;
    }
    copyGammaToLinear(e, t = 2) {
      return this.r = Math.pow(e.r, t), this.g = Math.pow(e.g, t), this.b = Math.pow(e.b, t), this;
    }
    copyLinearToGamma(e, t = 2) {
      let n = t > 0 ? 1 / t : 1;
      return this.r = Math.pow(e.r, n), this.g = Math.pow(e.g, n), this.b = Math.pow(e.b, n), this;
    }
    convertGammaToLinear(e) {
      return this.copyGammaToLinear(this, e), this;
    }
    convertLinearToGamma(e) {
      return this.copyLinearToGamma(this, e), this;
    }
    copySRGBToLinear(e) {
      return this.r = Ns(e.r), this.g = Ns(e.g), this.b = Ns(e.b), this;
    }
    copyLinearToSRGB(e) {
      return this.r = Bs(e.r), this.g = Bs(e.g), this.b = Bs(e.b), this;
    }
    convertSRGBToLinear() {
      return this.copySRGBToLinear(this), this;
    }
    convertLinearToSRGB() {
      return this.copyLinearToSRGB(this), this;
    }
    getHex() {
      return this.r * 255 << 16 ^ this.g * 255 << 8 ^ this.b * 255 << 0;
    }
    getHexString() {
      return ("000000" + this.getHex().toString(16)).slice(-6);
    }
    getHSL(e) {
      e === void 0 && (console.warn("THREE.Color: .getHSL() target is now required"), e = { h: 0, s: 0, l: 0 });
      let t = this.r, n = this.g, i = this.b, s = Math.max(t, n, i), o = Math.min(t, n, i), a, l, c = (o + s) / 2;
      if (o === s)
        a = 0, l = 0;
      else {
        let h = s - o;
        switch (l = c <= 0.5 ? h / (s + o) : h / (2 - s - o), s) {
          case t:
            a = (n - i) / h + (n < i ? 6 : 0);
            break;
          case n:
            a = (i - t) / h + 2;
            break;
          case i:
            a = (t - n) / h + 4;
            break;
        }
        a /= 6;
      }
      return e.h = a, e.s = l, e.l = c, e;
    }
    getStyle() {
      return "rgb(" + (this.r * 255 | 0) + "," + (this.g * 255 | 0) + "," + (this.b * 255 | 0) + ")";
    }
    offsetHSL(e, t, n) {
      return this.getHSL(Mt), Mt.h += e, Mt.s += t, Mt.l += n, this.setHSL(Mt.h, Mt.s, Mt.l), this;
    }
    add(e) {
      return this.r += e.r, this.g += e.g, this.b += e.b, this;
    }
    addColors(e, t) {
      return this.r = e.r + t.r, this.g = e.g + t.g, this.b = e.b + t.b, this;
    }
    addScalar(e) {
      return this.r += e, this.g += e, this.b += e, this;
    }
    sub(e) {
      return this.r = Math.max(0, this.r - e.r), this.g = Math.max(0, this.g - e.g), this.b = Math.max(0, this.b - e.b), this;
    }
    multiply(e) {
      return this.r *= e.r, this.g *= e.g, this.b *= e.b, this;
    }
    multiplyScalar(e) {
      return this.r *= e, this.g *= e, this.b *= e, this;
    }
    lerp(e, t) {
      return this.r += (e.r - this.r) * t, this.g += (e.g - this.g) * t, this.b += (e.b - this.b) * t, this;
    }
    lerpColors(e, t, n) {
      return this.r = e.r + (t.r - e.r) * n, this.g = e.g + (t.g - e.g) * n, this.b = e.b + (t.b - e.b) * n, this;
    }
    lerpHSL(e, t) {
      this.getHSL(Mt), e.getHSL(sr);
      let n = vs(Mt.h, sr.h, t), i = vs(Mt.s, sr.s, t), s = vs(Mt.l, sr.l, t);
      return this.setHSL(n, i, s), this;
    }
    equals(e) {
      return e.r === this.r && e.g === this.g && e.b === this.b;
    }
    fromArray(e, t = 0) {
      return this.r = e[t], this.g = e[t + 1], this.b = e[t + 2], this;
    }
    toArray(e = [], t = 0) {
      return e[t] = this.r, e[t + 1] = this.g, e[t + 2] = this.b, e;
    }
    fromBufferAttribute(e, t) {
      return this.r = e.getX(t), this.g = e.getY(t), this.b = e.getZ(t), e.normalized === true && (this.r /= 255, this.g /= 255, this.b /= 255), this;
    }
    toJSON() {
      return this.getHex();
    }
  };
  oe.NAMES = ic;
  oe.prototype.isColor = true;
  oe.prototype.r = 1;
  oe.prototype.g = 1;
  oe.prototype.b = 1;
  var yn = class extends Qe {
    constructor(e) {
      super(), this.type = "MeshBasicMaterial", this.color = new oe(16777215), this.map = null, this.lightMap = null, this.lightMapIntensity = 1, this.aoMap = null, this.aoMapIntensity = 1, this.specularMap = null, this.alphaMap = null, this.envMap = null, this.combine = ds, this.reflectivity = 1, this.refractionRatio = 0.98, this.wireframe = false, this.wireframeLinewidth = 1, this.wireframeLinecap = "round", this.wireframeLinejoin = "round", this.skinning = false, this.morphTargets = false, this.setValues(e);
    }
    copy(e) {
      return super.copy(e), this.color.copy(e.color), this.map = e.map, this.lightMap = e.lightMap, this.lightMapIntensity = e.lightMapIntensity, this.aoMap = e.aoMap, this.aoMapIntensity = e.aoMapIntensity, this.specularMap = e.specularMap, this.alphaMap = e.alphaMap, this.envMap = e.envMap, this.combine = e.combine, this.reflectivity = e.reflectivity, this.refractionRatio = e.refractionRatio, this.wireframe = e.wireframe, this.wireframeLinewidth = e.wireframeLinewidth, this.wireframeLinecap = e.wireframeLinecap, this.wireframeLinejoin = e.wireframeLinejoin, this.skinning = e.skinning, this.morphTargets = e.morphTargets, this;
    }
  };
  yn.prototype.isMeshBasicMaterial = true;
  var Oe = new b(), or = new X(), Ge = class {
    constructor(e, t, n) {
      if (Array.isArray(e))
        throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");
      this.name = "", this.array = e, this.itemSize = t, this.count = e !== void 0 ? e.length / t : 0, this.normalized = n === true, this.usage = Ci, this.updateRange = { offset: 0, count: -1 }, this.version = 0, this.onUploadCallback = function() {
      };
    }
    set needsUpdate(e) {
      e === true && this.version++;
    }
    setUsage(e) {
      return this.usage = e, this;
    }
    copy(e) {
      return this.name = e.name, this.array = new e.array.constructor(e.array), this.itemSize = e.itemSize, this.count = e.count, this.normalized = e.normalized, this.usage = e.usage, this;
    }
    copyAt(e, t, n) {
      e *= this.itemSize, n *= t.itemSize;
      for (let i = 0, s = this.itemSize; i < s; i++)
        this.array[e + i] = t.array[n + i];
      return this;
    }
    copyArray(e) {
      return this.array.set(e), this;
    }
    copyColorsArray(e) {
      let t = this.array, n = 0;
      for (let i = 0, s = e.length; i < s; i++) {
        let o = e[i];
        o === void 0 && (console.warn("THREE.BufferAttribute.copyColorsArray(): color is undefined", i), o = new oe()), t[n++] = o.r, t[n++] = o.g, t[n++] = o.b;
      }
      return this;
    }
    copyVector2sArray(e) {
      let t = this.array, n = 0;
      for (let i = 0, s = e.length; i < s; i++) {
        let o = e[i];
        o === void 0 && (console.warn("THREE.BufferAttribute.copyVector2sArray(): vector is undefined", i), o = new X()), t[n++] = o.x, t[n++] = o.y;
      }
      return this;
    }
    copyVector3sArray(e) {
      let t = this.array, n = 0;
      for (let i = 0, s = e.length; i < s; i++) {
        let o = e[i];
        o === void 0 && (console.warn("THREE.BufferAttribute.copyVector3sArray(): vector is undefined", i), o = new b()), t[n++] = o.x, t[n++] = o.y, t[n++] = o.z;
      }
      return this;
    }
    copyVector4sArray(e) {
      let t = this.array, n = 0;
      for (let i = 0, s = e.length; i < s; i++) {
        let o = e[i];
        o === void 0 && (console.warn("THREE.BufferAttribute.copyVector4sArray(): vector is undefined", i), o = new Re()), t[n++] = o.x, t[n++] = o.y, t[n++] = o.z, t[n++] = o.w;
      }
      return this;
    }
    applyMatrix3(e) {
      if (this.itemSize === 2)
        for (let t = 0, n = this.count; t < n; t++)
          or.fromBufferAttribute(this, t), or.applyMatrix3(e), this.setXY(t, or.x, or.y);
      else if (this.itemSize === 3)
        for (let t = 0, n = this.count; t < n; t++)
          Oe.fromBufferAttribute(this, t), Oe.applyMatrix3(e), this.setXYZ(t, Oe.x, Oe.y, Oe.z);
      return this;
    }
    applyMatrix4(e) {
      for (let t = 0, n = this.count; t < n; t++)
        Oe.x = this.getX(t), Oe.y = this.getY(t), Oe.z = this.getZ(t), Oe.applyMatrix4(e), this.setXYZ(t, Oe.x, Oe.y, Oe.z);
      return this;
    }
    applyNormalMatrix(e) {
      for (let t = 0, n = this.count; t < n; t++)
        Oe.x = this.getX(t), Oe.y = this.getY(t), Oe.z = this.getZ(t), Oe.applyNormalMatrix(e), this.setXYZ(t, Oe.x, Oe.y, Oe.z);
      return this;
    }
    transformDirection(e) {
      for (let t = 0, n = this.count; t < n; t++)
        Oe.x = this.getX(t), Oe.y = this.getY(t), Oe.z = this.getZ(t), Oe.transformDirection(e), this.setXYZ(t, Oe.x, Oe.y, Oe.z);
      return this;
    }
    set(e, t = 0) {
      return this.array.set(e, t), this;
    }
    getX(e) {
      return this.array[e * this.itemSize];
    }
    setX(e, t) {
      return this.array[e * this.itemSize] = t, this;
    }
    getY(e) {
      return this.array[e * this.itemSize + 1];
    }
    setY(e, t) {
      return this.array[e * this.itemSize + 1] = t, this;
    }
    getZ(e) {
      return this.array[e * this.itemSize + 2];
    }
    setZ(e, t) {
      return this.array[e * this.itemSize + 2] = t, this;
    }
    getW(e) {
      return this.array[e * this.itemSize + 3];
    }
    setW(e, t) {
      return this.array[e * this.itemSize + 3] = t, this;
    }
    setXY(e, t, n) {
      return e *= this.itemSize, this.array[e + 0] = t, this.array[e + 1] = n, this;
    }
    setXYZ(e, t, n, i) {
      return e *= this.itemSize, this.array[e + 0] = t, this.array[e + 1] = n, this.array[e + 2] = i, this;
    }
    setXYZW(e, t, n, i, s) {
      return e *= this.itemSize, this.array[e + 0] = t, this.array[e + 1] = n, this.array[e + 2] = i, this.array[e + 3] = s, this;
    }
    onUpload(e) {
      return this.onUploadCallback = e, this;
    }
    clone() {
      return new this.constructor(this.array, this.itemSize).copy(this);
    }
    toJSON() {
      let e = {
        itemSize: this.itemSize,
        type: this.array.constructor.name,
        array: Array.prototype.slice.call(this.array),
        normalized: this.normalized
      };
      return this.name !== "" && (e.name = this.name), this.usage !== Ci && (e.usage = this.usage), (this.updateRange.offset !== 0 || this.updateRange.count !== -1) && (e.updateRange = this.updateRange), e;
    }
  };
  Ge.prototype.isBufferAttribute = true;
  var Ur = class extends Ge {
    constructor(e, t, n) {
      super(new Uint16Array(e), t, n);
    }
  };
  var Hr = class extends Ge {
    constructor(e, t, n) {
      super(new Uint32Array(e), t, n);
    }
  }, to = class extends Ge {
    constructor(e, t, n) {
      super(new Uint16Array(e), t, n);
    }
  };
  to.prototype.isFloat16BufferAttribute = true;
  var ke = class extends Ge {
    constructor(e, t, n) {
      super(new Float32Array(e), t, n);
    }
  };
  function rc(r) {
    if (r.length === 0) return -1 / 0;
    let e = r[0];
    for (let t = 1, n = r.length; t < n; ++t)
      r[t] > e && (e = r[t]);
    return e;
  }
  var du = 0, Lt = new he(), zs = new Ie(), Pn = new b(), pt = new ut(), ui = new ut(), je = new b(), ze = class r extends Vt {
    constructor() {
      super(), Object.defineProperty(this, "id", { value: du++ }), this.uuid = Tt(), this.name = "", this.type = "BufferGeometry", this.index = null, this.attributes = {}, this.morphAttributes = {}, this.morphTargetsRelative = false, this.groups = [], this.boundingBox = null, this.boundingSphere = null, this.drawRange = { start: 0, count: 1 / 0 }, this.userData = {};
    }
    getIndex() {
      return this.index;
    }
    setIndex(e) {
      return Array.isArray(e) ? this.index = new (rc(e) > 65535 ? Hr : Ur)(e, 1) : this.index = e, this;
    }
    getAttribute(e) {
      return this.attributes[e];
    }
    setAttribute(e, t) {
      return this.attributes[e] = t, this;
    }
    deleteAttribute(e) {
      return delete this.attributes[e], this;
    }
    hasAttribute(e) {
      return this.attributes[e] !== void 0;
    }
    addGroup(e, t, n = 0) {
      this.groups.push({
        start: e,
        count: t,
        materialIndex: n
      });
    }
    clearGroups() {
      this.groups = [];
    }
    setDrawRange(e, t) {
      this.drawRange.start = e, this.drawRange.count = t;
    }
    applyMatrix4(e) {
      let t = this.attributes.position;
      t !== void 0 && (t.applyMatrix4(e), t.needsUpdate = true);
      let n = this.attributes.normal;
      if (n !== void 0) {
        let s = new Ze().getNormalMatrix(e);
        n.applyNormalMatrix(s), n.needsUpdate = true;
      }
      let i = this.attributes.tangent;
      return i !== void 0 && (i.transformDirection(e), i.needsUpdate = true), this.boundingBox !== null && this.computeBoundingBox(), this.boundingSphere !== null && this.computeBoundingSphere(), this;
    }
    rotateX(e) {
      return Lt.makeRotationX(e), this.applyMatrix4(Lt), this;
    }
    rotateY(e) {
      return Lt.makeRotationY(e), this.applyMatrix4(Lt), this;
    }
    rotateZ(e) {
      return Lt.makeRotationZ(e), this.applyMatrix4(Lt), this;
    }
    translate(e, t, n) {
      return Lt.makeTranslation(e, t, n), this.applyMatrix4(Lt), this;
    }
    scale(e, t, n) {
      return Lt.makeScale(e, t, n), this.applyMatrix4(Lt), this;
    }
    lookAt(e) {
      return zs.lookAt(e), zs.updateMatrix(), this.applyMatrix4(zs.matrix), this;
    }
    center() {
      return this.computeBoundingBox(), this.boundingBox.getCenter(Pn).negate(), this.translate(Pn.x, Pn.y, Pn.z), this;
    }
    setFromPoints(e) {
      let t = [];
      for (let n = 0, i = e.length; n < i; n++) {
        let s = e[n];
        t.push(s.x, s.y, s.z || 0);
      }
      return this.setAttribute("position", new ke(t, 3)), this;
    }
    computeBoundingBox() {
      this.boundingBox === null && (this.boundingBox = new ut());
      let e = this.attributes.position, t = this.morphAttributes.position;
      if (e && e.isGLBufferAttribute) {
        console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".', this), this.boundingBox.set(
          new b(-1 / 0, -1 / 0, -1 / 0),
          new b(1 / 0, 1 / 0, 1 / 0)
        );
        return;
      }
      if (e !== void 0) {
        if (this.boundingBox.setFromBufferAttribute(e), t)
          for (let n = 0, i = t.length; n < i; n++) {
            let s = t[n];
            pt.setFromBufferAttribute(s), this.morphTargetsRelative ? (je.addVectors(this.boundingBox.min, pt.min), this.boundingBox.expandByPoint(je), je.addVectors(this.boundingBox.max, pt.max), this.boundingBox.expandByPoint(je)) : (this.boundingBox.expandByPoint(pt.min), this.boundingBox.expandByPoint(pt.max));
          }
      } else
        this.boundingBox.makeEmpty();
      (isNaN(this.boundingBox.min.x) || isNaN(this.boundingBox.min.y) || isNaN(this.boundingBox.min.z)) && console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.', this);
    }
    computeBoundingSphere() {
      this.boundingSphere === null && (this.boundingSphere = new rn());
      let e = this.attributes.position, t = this.morphAttributes.position;
      if (e && e.isGLBufferAttribute) {
        console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".', this), this.boundingSphere.set(new b(), 1 / 0);
        return;
      }
      if (e) {
        let n = this.boundingSphere.center;
        if (pt.setFromBufferAttribute(e), t)
          for (let s = 0, o = t.length; s < o; s++) {
            let a = t[s];
            ui.setFromBufferAttribute(a), this.morphTargetsRelative ? (je.addVectors(pt.min, ui.min), pt.expandByPoint(je), je.addVectors(pt.max, ui.max), pt.expandByPoint(je)) : (pt.expandByPoint(ui.min), pt.expandByPoint(ui.max));
          }
        pt.getCenter(n);
        let i = 0;
        for (let s = 0, o = e.count; s < o; s++)
          je.fromBufferAttribute(e, s), i = Math.max(i, n.distanceToSquared(je));
        if (t)
          for (let s = 0, o = t.length; s < o; s++) {
            let a = t[s], l = this.morphTargetsRelative;
            for (let c = 0, h = a.count; c < h; c++)
              je.fromBufferAttribute(a, c), l && (Pn.fromBufferAttribute(e, c), je.add(Pn)), i = Math.max(i, n.distanceToSquared(je));
          }
        this.boundingSphere.radius = Math.sqrt(i), isNaN(this.boundingSphere.radius) && console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.', this);
      }
    }
    computeFaceNormals() {
    }
    computeTangents() {
      let e = this.index, t = this.attributes;
      if (e === null || t.position === void 0 || t.normal === void 0 || t.uv === void 0) {
        console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");
        return;
      }
      let n = e.array, i = t.position.array, s = t.normal.array, o = t.uv.array, a = i.length / 3;
      t.tangent === void 0 && this.setAttribute("tangent", new Ge(new Float32Array(4 * a), 4));
      let l = t.tangent.array, c = [], h = [];
      for (let z = 0; z < a; z++)
        c[z] = new b(), h[z] = new b();
      let u = new b(), d = new b(), f = new b(), m = new X(), x = new X(), y = new X(), g = new b(), p = new b();
      function E(z, W, U) {
        u.fromArray(i, z * 3), d.fromArray(i, W * 3), f.fromArray(i, U * 3), m.fromArray(o, z * 2), x.fromArray(o, W * 2), y.fromArray(o, U * 2), d.sub(u), f.sub(u), x.sub(m), y.sub(m);
        let L = 1 / (x.x * y.y - y.x * x.y);
        isFinite(L) && (g.copy(d).multiplyScalar(y.y).addScaledVector(f, -x.y).multiplyScalar(L), p.copy(f).multiplyScalar(x.x).addScaledVector(d, -y.x).multiplyScalar(L), c[z].add(g), c[W].add(g), c[U].add(g), h[z].add(p), h[W].add(p), h[U].add(p));
      }
      let S = this.groups;
      S.length === 0 && (S = [{
        start: 0,
        count: n.length
      }]);
      for (let z = 0, W = S.length; z < W; ++z) {
        let U = S[z], L = U.start, P = U.count;
        for (let I = L, R = L + P; I < R; I += 3)
          E(
            n[I + 0],
            n[I + 1],
            n[I + 2]
          );
      }
      let T = new b(), v = new b(), C = new b(), F = new b();
      function B(z) {
        C.fromArray(s, z * 3), F.copy(C);
        let W = c[z];
        T.copy(W), T.sub(C.multiplyScalar(C.dot(W))).normalize(), v.crossVectors(F, W);
        let L = v.dot(h[z]) < 0 ? -1 : 1;
        l[z * 4] = T.x, l[z * 4 + 1] = T.y, l[z * 4 + 2] = T.z, l[z * 4 + 3] = L;
      }
      for (let z = 0, W = S.length; z < W; ++z) {
        let U = S[z], L = U.start, P = U.count;
        for (let I = L, R = L + P; I < R; I += 3)
          B(n[I + 0]), B(n[I + 1]), B(n[I + 2]);
      }
    }
    computeVertexNormals() {
      let e = this.index, t = this.getAttribute("position");
      if (t !== void 0) {
        let n = this.getAttribute("normal");
        if (n === void 0)
          n = new Ge(new Float32Array(t.count * 3), 3), this.setAttribute("normal", n);
        else
          for (let d = 0, f = n.count; d < f; d++)
            n.setXYZ(d, 0, 0, 0);
        let i = new b(), s = new b(), o = new b(), a = new b(), l = new b(), c = new b(), h = new b(), u = new b();
        if (e)
          for (let d = 0, f = e.count; d < f; d += 3) {
            let m = e.getX(d + 0), x = e.getX(d + 1), y = e.getX(d + 2);
            i.fromBufferAttribute(t, m), s.fromBufferAttribute(t, x), o.fromBufferAttribute(t, y), h.subVectors(o, s), u.subVectors(i, s), h.cross(u), a.fromBufferAttribute(n, m), l.fromBufferAttribute(n, x), c.fromBufferAttribute(n, y), a.add(h), l.add(h), c.add(h), n.setXYZ(m, a.x, a.y, a.z), n.setXYZ(x, l.x, l.y, l.z), n.setXYZ(y, c.x, c.y, c.z);
          }
        else
          for (let d = 0, f = t.count; d < f; d += 3)
            i.fromBufferAttribute(t, d + 0), s.fromBufferAttribute(t, d + 1), o.fromBufferAttribute(t, d + 2), h.subVectors(o, s), u.subVectors(i, s), h.cross(u), n.setXYZ(d + 0, h.x, h.y, h.z), n.setXYZ(d + 1, h.x, h.y, h.z), n.setXYZ(d + 2, h.x, h.y, h.z);
        this.normalizeNormals(), n.needsUpdate = true;
      }
    }
    merge(e, t) {
      if (!(e && e.isBufferGeometry)) {
        console.error("THREE.BufferGeometry.merge(): geometry not an instance of THREE.BufferGeometry.", e);
        return;
      }
      t === void 0 && (t = 0, console.warn(
        "THREE.BufferGeometry.merge(): Overwriting original geometry, starting at offset=0. Use BufferGeometryUtils.mergeBufferGeometries() for lossless merge."
      ));
      let n = this.attributes;
      for (let i in n) {
        if (e.attributes[i] === void 0) continue;
        let o = n[i].array, a = e.attributes[i], l = a.array, c = a.itemSize * t, h = Math.min(l.length, o.length - c);
        for (let u = 0, d = c; u < h; u++, d++)
          o[d] = l[u];
      }
      return this;
    }
    normalizeNormals() {
      let e = this.attributes.normal;
      for (let t = 0, n = e.count; t < n; t++)
        je.fromBufferAttribute(e, t), je.normalize(), e.setXYZ(t, je.x, je.y, je.z);
    }
    toNonIndexed() {
      function e(a, l) {
        let c = a.array, h = a.itemSize, u = a.normalized, d = new c.constructor(l.length * h), f = 0, m = 0;
        for (let x = 0, y = l.length; x < y; x++) {
          f = l[x] * h;
          for (let g = 0; g < h; g++)
            d[m++] = c[f++];
        }
        return new Ge(d, h, u);
      }
      if (this.index === null)
        return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."), this;
      let t = new r(), n = this.index.array, i = this.attributes;
      for (let a in i) {
        let l = i[a], c = e(l, n);
        t.setAttribute(a, c);
      }
      let s = this.morphAttributes;
      for (let a in s) {
        let l = [], c = s[a];
        for (let h = 0, u = c.length; h < u; h++) {
          let d = c[h], f = e(d, n);
          l.push(f);
        }
        t.morphAttributes[a] = l;
      }
      t.morphTargetsRelative = this.morphTargetsRelative;
      let o = this.groups;
      for (let a = 0, l = o.length; a < l; a++) {
        let c = o[a];
        t.addGroup(c.start, c.count, c.materialIndex);
      }
      return t;
    }
    toJSON() {
      let e = {
        metadata: {
          version: 4.5,
          type: "BufferGeometry",
          generator: "BufferGeometry.toJSON"
        }
      };
      if (e.uuid = this.uuid, e.type = this.type, this.name !== "" && (e.name = this.name), Object.keys(this.userData).length > 0 && (e.userData = this.userData), this.parameters !== void 0) {
        let l = this.parameters;
        for (let c in l)
          l[c] !== void 0 && (e[c] = l[c]);
        return e;
      }
      e.data = { attributes: {} };
      let t = this.index;
      t !== null && (e.data.index = {
        type: t.array.constructor.name,
        array: Array.prototype.slice.call(t.array)
      });
      let n = this.attributes;
      for (let l in n) {
        let c = n[l];
        e.data.attributes[l] = c.toJSON(e.data);
      }
      let i = {}, s = false;
      for (let l in this.morphAttributes) {
        let c = this.morphAttributes[l], h = [];
        for (let u = 0, d = c.length; u < d; u++) {
          let f = c[u];
          h.push(f.toJSON(e.data));
        }
        h.length > 0 && (i[l] = h, s = true);
      }
      s && (e.data.morphAttributes = i, e.data.morphTargetsRelative = this.morphTargetsRelative);
      let o = this.groups;
      o.length > 0 && (e.data.groups = JSON.parse(JSON.stringify(o)));
      let a = this.boundingSphere;
      return a !== null && (e.data.boundingSphere = {
        center: a.center.toArray(),
        radius: a.radius
      }), e;
    }
    clone() {
      return new r().copy(this);
    }
    copy(e) {
      this.index = null, this.attributes = {}, this.morphAttributes = {}, this.groups = [], this.boundingBox = null, this.boundingSphere = null;
      let t = {};
      this.name = e.name;
      let n = e.index;
      n !== null && this.setIndex(n.clone(t));
      let i = e.attributes;
      for (let c in i) {
        let h = i[c];
        this.setAttribute(c, h.clone(t));
      }
      let s = e.morphAttributes;
      for (let c in s) {
        let h = [], u = s[c];
        for (let d = 0, f = u.length; d < f; d++)
          h.push(u[d].clone(t));
        this.morphAttributes[c] = h;
      }
      this.morphTargetsRelative = e.morphTargetsRelative;
      let o = e.groups;
      for (let c = 0, h = o.length; c < h; c++) {
        let u = o[c];
        this.addGroup(u.start, u.count, u.materialIndex);
      }
      let a = e.boundingBox;
      a !== null && (this.boundingBox = a.clone());
      let l = e.boundingSphere;
      return l !== null && (this.boundingSphere = l.clone()), this.drawRange.start = e.drawRange.start, this.drawRange.count = e.drawRange.count, this.userData = e.userData, this;
    }
    dispose() {
      this.dispatchEvent({ type: "dispose" });
    }
  };
  ze.prototype.isBufferGeometry = true;
  var sl = /* @__PURE__ */ new he(), In = /* @__PURE__ */ new Wt(), Os = /* @__PURE__ */ new rn(), jt = /* @__PURE__ */ new b(), $t = /* @__PURE__ */ new b(), Qt = /* @__PURE__ */ new b(), Us = /* @__PURE__ */ new b(), Hs = /* @__PURE__ */ new b(), Gs = /* @__PURE__ */ new b(), ar = /* @__PURE__ */ new b(), lr = /* @__PURE__ */ new b(), cr = /* @__PURE__ */ new b(), hr = /* @__PURE__ */ new X(), ur = /* @__PURE__ */ new X(), dr = /* @__PURE__ */ new X(), ks = /* @__PURE__ */ new b(), fr = /* @__PURE__ */ new b(), at = class extends Ie {
    constructor(e = new ze(), t = new yn()) {
      super(), this.type = "Mesh", this.geometry = e, this.material = t, this.updateMorphTargets();
    }
    copy(e) {
      return super.copy(e), e.morphTargetInfluences !== void 0 && (this.morphTargetInfluences = e.morphTargetInfluences.slice()), e.morphTargetDictionary !== void 0 && (this.morphTargetDictionary = Object.assign({}, e.morphTargetDictionary)), this.material = e.material, this.geometry = e.geometry, this;
    }
    updateMorphTargets() {
      let e = this.geometry;
      if (e.isBufferGeometry) {
        let t = e.morphAttributes, n = Object.keys(t);
        if (n.length > 0) {
          let i = t[n[0]];
          if (i !== void 0) {
            this.morphTargetInfluences = [], this.morphTargetDictionary = {};
            for (let s = 0, o = i.length; s < o; s++) {
              let a = i[s].name || String(s);
              this.morphTargetInfluences.push(0), this.morphTargetDictionary[a] = s;
            }
          }
        }
      } else {
        let t = e.morphTargets;
        t !== void 0 && t.length > 0 && console.error("THREE.Mesh.updateMorphTargets() no longer supports THREE.Geometry. Use THREE.BufferGeometry instead.");
      }
    }
    raycast(e, t) {
      let n = this.geometry, i = this.material, s = this.matrixWorld;
      if (i === void 0 || (n.boundingSphere === null && n.computeBoundingSphere(), Os.copy(n.boundingSphere), Os.applyMatrix4(s), e.ray.intersectsSphere(Os) === false) || (sl.copy(s).invert(), In.copy(e.ray).applyMatrix4(sl), n.boundingBox !== null && In.intersectsBox(n.boundingBox) === false))
        return;
      let o;
      if (n.isBufferGeometry) {
        let a = n.index, l = n.attributes.position, c = n.morphAttributes.position, h = n.morphTargetsRelative, u = n.attributes.uv, d = n.attributes.uv2, f = n.groups, m = n.drawRange;
        if (a !== null)
          if (Array.isArray(i))
            for (let x = 0, y = f.length; x < y; x++) {
              let g = f[x], p = i[g.materialIndex], E = Math.max(g.start, m.start), S = Math.min(g.start + g.count, m.start + m.count);
              for (let T = E, v = S; T < v; T += 3) {
                let C = a.getX(T), F = a.getX(T + 1), B = a.getX(T + 2);
                o = pr(this, p, e, In, l, c, h, u, d, C, F, B), o && (o.faceIndex = Math.floor(T / 3), o.face.materialIndex = g.materialIndex, t.push(o));
              }
            }
          else {
            let x = Math.max(0, m.start), y = Math.min(a.count, m.start + m.count);
            for (let g = x, p = y; g < p; g += 3) {
              let E = a.getX(g), S = a.getX(g + 1), T = a.getX(g + 2);
              o = pr(this, i, e, In, l, c, h, u, d, E, S, T), o && (o.faceIndex = Math.floor(g / 3), t.push(o));
            }
          }
        else if (l !== void 0)
          if (Array.isArray(i))
            for (let x = 0, y = f.length; x < y; x++) {
              let g = f[x], p = i[g.materialIndex], E = Math.max(g.start, m.start), S = Math.min(g.start + g.count, m.start + m.count);
              for (let T = E, v = S; T < v; T += 3) {
                let C = T, F = T + 1, B = T + 2;
                o = pr(this, p, e, In, l, c, h, u, d, C, F, B), o && (o.faceIndex = Math.floor(T / 3), o.face.materialIndex = g.materialIndex, t.push(o));
              }
            }
          else {
            let x = Math.max(0, m.start), y = Math.min(l.count, m.start + m.count);
            for (let g = x, p = y; g < p; g += 3) {
              let E = g, S = g + 1, T = g + 2;
              o = pr(this, i, e, In, l, c, h, u, d, E, S, T), o && (o.faceIndex = Math.floor(g / 3), t.push(o));
            }
          }
      } else n.isGeometry && console.error("THREE.Mesh.raycast() no longer supports THREE.Geometry. Use THREE.BufferGeometry instead.");
    }
  };
  at.prototype.isMesh = true;
  function fu(r, e, t, n, i, s, o, a) {
    let l;
    if (e.side === $e ? l = n.intersectTriangle(o, s, i, true, a) : l = n.intersectTriangle(i, s, o, e.side !== ri, a), l === null) return null;
    fr.copy(a), fr.applyMatrix4(r.matrixWorld);
    let c = t.ray.origin.distanceTo(fr);
    return c < t.near || c > t.far ? null : {
      distance: c,
      point: fr.clone(),
      object: r
    };
  }
  function pr(r, e, t, n, i, s, o, a, l, c, h, u) {
    jt.fromBufferAttribute(i, c), $t.fromBufferAttribute(i, h), Qt.fromBufferAttribute(i, u);
    let d = r.morphTargetInfluences;
    if (e.morphTargets && s && d) {
      ar.set(0, 0, 0), lr.set(0, 0, 0), cr.set(0, 0, 0);
      for (let m = 0, x = s.length; m < x; m++) {
        let y = d[m], g = s[m];
        y !== 0 && (Us.fromBufferAttribute(g, c), Hs.fromBufferAttribute(g, h), Gs.fromBufferAttribute(g, u), o ? (ar.addScaledVector(Us, y), lr.addScaledVector(Hs, y), cr.addScaledVector(Gs, y)) : (ar.addScaledVector(Us.sub(jt), y), lr.addScaledVector(Hs.sub($t), y), cr.addScaledVector(Gs.sub(Qt), y)));
      }
      jt.add(ar), $t.add(lr), Qt.add(cr);
    }
    r.isSkinnedMesh && e.skinning && (r.boneTransform(c, jt), r.boneTransform(h, $t), r.boneTransform(u, Qt));
    let f = fu(r, e, t, n, jt, $t, Qt, ks);
    if (f) {
      a && (hr.fromBufferAttribute(a, c), ur.fromBufferAttribute(a, h), dr.fromBufferAttribute(a, u), f.uv = nt.getUV(ks, jt, $t, Qt, hr, ur, dr, new X())), l && (hr.fromBufferAttribute(l, c), ur.fromBufferAttribute(l, h), dr.fromBufferAttribute(l, u), f.uv2 = nt.getUV(ks, jt, $t, Qt, hr, ur, dr, new X()));
      let m = {
        a: c,
        b: h,
        c: u,
        normal: new b(),
        materialIndex: 0
      };
      nt.getNormal(jt, $t, Qt, m.normal), f.face = m;
    }
    return f;
  }
  var Pi = class extends ze {
    constructor(e = 1, t = 1, n = 1, i = 1, s = 1, o = 1) {
      super(), this.type = "BoxGeometry", this.parameters = {
        width: e,
        height: t,
        depth: n,
        widthSegments: i,
        heightSegments: s,
        depthSegments: o
      };
      let a = this;
      i = Math.floor(i), s = Math.floor(s), o = Math.floor(o);
      let l = [], c = [], h = [], u = [], d = 0, f = 0;
      m("z", "y", "x", -1, -1, n, t, e, o, s, 0), m("z", "y", "x", 1, -1, n, t, -e, o, s, 1), m("x", "z", "y", 1, 1, e, n, t, i, o, 2), m("x", "z", "y", 1, -1, e, n, -t, i, o, 3), m("x", "y", "z", 1, -1, e, t, n, i, s, 4), m("x", "y", "z", -1, -1, e, t, -n, i, s, 5), this.setIndex(l), this.setAttribute("position", new ke(c, 3)), this.setAttribute("normal", new ke(h, 3)), this.setAttribute("uv", new ke(u, 2));
      function m(x, y, g, p, E, S, T, v, C, F, B) {
        let z = S / C, W = T / F, U = S / 2, L = T / 2, P = v / 2, I = C + 1, R = F + 1, q = 0, $ = 0, Z = new b();
        for (let se = 0; se < R; se++) {
          let re = se * W - L;
          for (let ue = 0; ue < I; ue++) {
            let xe = ue * z - U;
            Z[x] = xe * p, Z[y] = re * E, Z[g] = P, c.push(Z.x, Z.y, Z.z), Z[x] = 0, Z[y] = 0, Z[g] = v > 0 ? 1 : -1, h.push(Z.x, Z.y, Z.z), u.push(ue / C), u.push(1 - se / F), q += 1;
          }
        }
        for (let se = 0; se < F; se++)
          for (let re = 0; re < C; re++) {
            let ue = d + re + I * se, xe = d + re + I * (se + 1), H = d + (re + 1) + I * (se + 1), Ne = d + (re + 1) + I * se;
            l.push(ue, xe, Ne), l.push(xe, H, Ne), $ += 6;
          }
        a.addGroup(f, $, B), f += $, d += q;
      }
    }
  };
  function Yn(r) {
    let e = {};
    for (let t in r) {
      e[t] = {};
      for (let n in r[t]) {
        let i = r[t][n];
        i && (i.isColor || i.isMatrix3 || i.isMatrix4 || i.isVector2 || i.isVector3 || i.isVector4 || i.isTexture || i.isQuaternion) ? e[t][n] = i.clone() : Array.isArray(i) ? e[t][n] = i.slice() : e[t][n] = i;
      }
    }
    return e;
  }
  function tt(r) {
    let e = {};
    for (let t = 0; t < r.length; t++) {
      let n = Yn(r[t]);
      for (let i in n)
        e[i] = n[i];
    }
    return e;
  }
  var pu = { clone: Yn, merge: tt }, mu = `void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`, gu = `void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`, qt = class extends Qe {
    constructor(e) {
      super(), this.type = "ShaderMaterial", this.defines = {}, this.uniforms = {}, this.vertexShader = mu, this.fragmentShader = gu, this.linewidth = 1, this.wireframe = false, this.wireframeLinewidth = 1, this.fog = false, this.lights = false, this.clipping = false, this.skinning = false, this.morphTargets = false, this.morphNormals = false, this.extensions = {
        derivatives: false,
        // set to use derivatives
        fragDepth: false,
        // set to use fragment depth values
        drawBuffers: false,
        // set to use draw buffers
        shaderTextureLOD: false
        // set to use shader texture LOD
      }, this.defaultAttributeValues = {
        color: [1, 1, 1],
        uv: [0, 0],
        uv2: [0, 0]
      }, this.index0AttributeName = void 0, this.uniformsNeedUpdate = false, this.glslVersion = null, e !== void 0 && (e.attributes !== void 0 && console.error("THREE.ShaderMaterial: attributes should now be defined in THREE.BufferGeometry instead."), this.setValues(e));
    }
    copy(e) {
      return super.copy(e), this.fragmentShader = e.fragmentShader, this.vertexShader = e.vertexShader, this.uniforms = Yn(e.uniforms), this.defines = Object.assign({}, e.defines), this.wireframe = e.wireframe, this.wireframeLinewidth = e.wireframeLinewidth, this.lights = e.lights, this.clipping = e.clipping, this.skinning = e.skinning, this.morphTargets = e.morphTargets, this.morphNormals = e.morphNormals, this.extensions = Object.assign({}, e.extensions), this.glslVersion = e.glslVersion, this;
    }
    toJSON(e) {
      let t = super.toJSON(e);
      t.glslVersion = this.glslVersion, t.uniforms = {};
      for (let i in this.uniforms) {
        let o = this.uniforms[i].value;
        o && o.isTexture ? t.uniforms[i] = {
          type: "t",
          value: o.toJSON(e).uuid
        } : o && o.isColor ? t.uniforms[i] = {
          type: "c",
          value: o.getHex()
        } : o && o.isVector2 ? t.uniforms[i] = {
          type: "v2",
          value: o.toArray()
        } : o && o.isVector3 ? t.uniforms[i] = {
          type: "v3",
          value: o.toArray()
        } : o && o.isVector4 ? t.uniforms[i] = {
          type: "v4",
          value: o.toArray()
        } : o && o.isMatrix3 ? t.uniforms[i] = {
          type: "m3",
          value: o.toArray()
        } : o && o.isMatrix4 ? t.uniforms[i] = {
          type: "m4",
          value: o.toArray()
        } : t.uniforms[i] = {
          value: o
        };
      }
      Object.keys(this.defines).length > 0 && (t.defines = this.defines), t.vertexShader = this.vertexShader, t.fragmentShader = this.fragmentShader;
      let n = {};
      for (let i in this.extensions)
        this.extensions[i] === true && (n[i] = true);
      return Object.keys(n).length > 0 && (t.extensions = n), t;
    }
  };
  qt.prototype.isShaderMaterial = true;
  var Ii = class extends Ie {
    constructor() {
      super(), this.type = "Camera", this.matrixWorldInverse = new he(), this.projectionMatrix = new he(), this.projectionMatrixInverse = new he();
    }
    copy(e, t) {
      return super.copy(e, t), this.matrixWorldInverse.copy(e.matrixWorldInverse), this.projectionMatrix.copy(e.projectionMatrix), this.projectionMatrixInverse.copy(e.projectionMatrixInverse), this;
    }
    getWorldDirection(e) {
      e === void 0 && (console.warn("THREE.Camera: .getWorldDirection() target is now required"), e = new b()), this.updateWorldMatrix(true, false);
      let t = this.matrixWorld.elements;
      return e.set(-t[8], -t[9], -t[10]).normalize();
    }
    updateMatrixWorld(e) {
      super.updateMatrixWorld(e), this.matrixWorldInverse.copy(this.matrixWorld).invert();
    }
    updateWorldMatrix(e, t) {
      super.updateWorldMatrix(e, t), this.matrixWorldInverse.copy(this.matrixWorld).invert();
    }
    clone() {
      return new this.constructor().copy(this);
    }
  };
  Ii.prototype.isCamera = true;
  var et = class extends Ii {
    constructor(e = 50, t = 1, n = 0.1, i = 2e3) {
      super(), this.type = "PerspectiveCamera", this.fov = e, this.zoom = 1, this.near = n, this.far = i, this.focus = 10, this.aspect = t, this.view = null, this.filmGauge = 35, this.filmOffset = 0, this.updateProjectionMatrix();
    }
    copy(e, t) {
      return super.copy(e, t), this.fov = e.fov, this.zoom = e.zoom, this.near = e.near, this.far = e.far, this.focus = e.focus, this.aspect = e.aspect, this.view = e.view === null ? null : Object.assign({}, e.view), this.filmGauge = e.filmGauge, this.filmOffset = e.filmOffset, this;
    }
    /**
     * Sets the FOV by focal length in respect to the current .filmGauge.
     *
     * The default film gauge is 35, so that the focal length can be specified for
     * a 35mm (full frame) camera.
     *
     * Values for focal length and film gauge must have the same unit.
     */
    setFocalLength(e) {
      let t = 0.5 * this.getFilmHeight() / e;
      this.fov = Ks * 2 * Math.atan(t), this.updateProjectionMatrix();
    }
    /**
     * Calculates the focal length from the current .fov and .filmGauge.
     */
    getFocalLength() {
      let e = Math.tan(ys * 0.5 * this.fov);
      return 0.5 * this.getFilmHeight() / e;
    }
    getEffectiveFOV() {
      return Ks * 2 * Math.atan(
        Math.tan(ys * 0.5 * this.fov) / this.zoom
      );
    }
    getFilmWidth() {
      return this.filmGauge * Math.min(this.aspect, 1);
    }
    getFilmHeight() {
      return this.filmGauge / Math.max(this.aspect, 1);
    }
    /**
     * Sets an offset in a larger frustum. This is useful for multi-window or
     * multi-monitor/multi-machine setups.
     *
     * For example, if you have 3x2 monitors and each monitor is 1920x1080 and
     * the monitors are in grid like this
     *
     *   +---+---+---+
     *   | A | B | C |
     *   +---+---+---+
     *   | D | E | F |
     *   +---+---+---+
     *
     * then for each monitor you would call it like this
     *
     *   const w = 1920;
     *   const h = 1080;
     *   const fullWidth = w * 3;
     *   const fullHeight = h * 2;
     *
     *   --A--
     *   camera.setViewOffset( fullWidth, fullHeight, w * 0, h * 0, w, h );
     *   --B--
     *   camera.setViewOffset( fullWidth, fullHeight, w * 1, h * 0, w, h );
     *   --C--
     *   camera.setViewOffset( fullWidth, fullHeight, w * 2, h * 0, w, h );
     *   --D--
     *   camera.setViewOffset( fullWidth, fullHeight, w * 0, h * 1, w, h );
     *   --E--
     *   camera.setViewOffset( fullWidth, fullHeight, w * 1, h * 1, w, h );
     *   --F--
     *   camera.setViewOffset( fullWidth, fullHeight, w * 2, h * 1, w, h );
     *
     *   Note there is no reason monitors have to be the same size or in a grid.
     */
    setViewOffset(e, t, n, i, s, o) {
      this.aspect = e / t, this.view === null && (this.view = {
        enabled: true,
        fullWidth: 1,
        fullHeight: 1,
        offsetX: 0,
        offsetY: 0,
        width: 1,
        height: 1
      }), this.view.enabled = true, this.view.fullWidth = e, this.view.fullHeight = t, this.view.offsetX = n, this.view.offsetY = i, this.view.width = s, this.view.height = o, this.updateProjectionMatrix();
    }
    clearViewOffset() {
      this.view !== null && (this.view.enabled = false), this.updateProjectionMatrix();
    }
    updateProjectionMatrix() {
      let e = this.near, t = e * Math.tan(ys * 0.5 * this.fov) / this.zoom, n = 2 * t, i = this.aspect * n, s = -0.5 * i, o = this.view;
      if (this.view !== null && this.view.enabled) {
        let l = o.fullWidth, c = o.fullHeight;
        s += o.offsetX * i / l, t -= o.offsetY * n / c, i *= o.width / l, n *= o.height / c;
      }
      let a = this.filmOffset;
      a !== 0 && (s += e * a / this.getFilmWidth()), this.projectionMatrix.makePerspective(s, s + i, t, t - n, e, this.far), this.projectionMatrixInverse.copy(this.projectionMatrix).invert();
    }
    toJSON(e) {
      let t = super.toJSON(e);
      return t.object.fov = this.fov, t.object.zoom = this.zoom, t.object.near = this.near, t.object.far = this.far, t.object.focus = this.focus, t.object.aspect = this.aspect, this.view !== null && (t.object.view = Object.assign({}, this.view)), t.object.filmGauge = this.filmGauge, t.object.filmOffset = this.filmOffset, t;
    }
  };
  et.prototype.isPerspectiveCamera = true;
  var Dn = 90, Fn = 1, Di = class extends Ie {
    constructor(e, t, n) {
      if (super(), this.type = "CubeCamera", n.isWebGLCubeRenderTarget !== true) {
        console.error("THREE.CubeCamera: The constructor now expects an instance of WebGLCubeRenderTarget as third parameter.");
        return;
      }
      this.renderTarget = n;
      let i = new et(Dn, Fn, e, t);
      i.layers = this.layers, i.up.set(0, -1, 0), i.lookAt(new b(1, 0, 0)), this.add(i);
      let s = new et(Dn, Fn, e, t);
      s.layers = this.layers, s.up.set(0, -1, 0), s.lookAt(new b(-1, 0, 0)), this.add(s);
      let o = new et(Dn, Fn, e, t);
      o.layers = this.layers, o.up.set(0, 0, 1), o.lookAt(new b(0, 1, 0)), this.add(o);
      let a = new et(Dn, Fn, e, t);
      a.layers = this.layers, a.up.set(0, 0, -1), a.lookAt(new b(0, -1, 0)), this.add(a);
      let l = new et(Dn, Fn, e, t);
      l.layers = this.layers, l.up.set(0, -1, 0), l.lookAt(new b(0, 0, 1)), this.add(l);
      let c = new et(Dn, Fn, e, t);
      c.layers = this.layers, c.up.set(0, -1, 0), c.lookAt(new b(0, 0, -1)), this.add(c);
    }
    update(e, t) {
      this.parent === null && this.updateMatrixWorld();
      let n = this.renderTarget, [i, s, o, a, l, c] = this.children, h = e.xr.enabled, u = e.getRenderTarget();
      e.xr.enabled = false;
      let d = n.texture.generateMipmaps;
      n.texture.generateMipmaps = false, e.setRenderTarget(n, 0), e.render(t, i), e.setRenderTarget(n, 1), e.render(t, s), e.setRenderTarget(n, 2), e.render(t, o), e.setRenderTarget(n, 3), e.render(t, a), e.setRenderTarget(n, 4), e.render(t, l), n.texture.generateMipmaps = d, e.setRenderTarget(n, 5), e.render(t, c), e.setRenderTarget(u), e.xr.enabled = h;
    }
  }, Zn = class extends it {
    constructor(e, t, n, i, s, o, a, l, c, h) {
      e = e !== void 0 ? e : [], t = t !== void 0 ? t : ha, a = a !== void 0 ? a : xn, super(e, t, n, i, s, o, a, l, c, h), this._needsFlipEnvMap = true, this.flipY = false;
    }
    get images() {
      return this.image;
    }
    set images(e) {
      this.image = e;
    }
  };
  Zn.prototype.isCubeTexture = true;
  var Gr = class extends Gt {
    constructor(e, t, n) {
      Number.isInteger(t) && (console.warn("THREE.WebGLCubeRenderTarget: constructor signature is now WebGLCubeRenderTarget( size, options )"), t = n), super(e, e, t), t = t || {}, this.texture = new Zn(void 0, t.mapping, t.wrapS, t.wrapT, t.magFilter, t.minFilter, t.format, t.type, t.anisotropy, t.encoding), this.texture.generateMipmaps = t.generateMipmaps !== void 0 ? t.generateMipmaps : false, this.texture.minFilter = t.minFilter !== void 0 ? t.minFilter : xt, this.texture._needsFlipEnvMap = false;
    }
    fromEquirectangularTexture(e, t) {
      this.texture.type = t.type, this.texture.format = Et, this.texture.encoding = t.encoding, this.texture.generateMipmaps = t.generateMipmaps, this.texture.minFilter = t.minFilter, this.texture.magFilter = t.magFilter;
      let n = {
        uniforms: {
          tEquirect: { value: null }
        },
        vertexShader: (
          /* glsl */
          `

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`
        ),
        fragmentShader: (
          /* glsl */
          `

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`
        )
      }, i = new Pi(5, 5, 5), s = new qt({
        name: "CubemapFromEquirect",
        uniforms: Yn(n.uniforms),
        vertexShader: n.vertexShader,
        fragmentShader: n.fragmentShader,
        side: $e,
        blending: _i
      });
      s.uniforms.tEquirect.value = t;
      let o = new at(i, s), a = t.minFilter;
      return t.minFilter === pa && (t.minFilter = xt), new Di(1, 10, this).update(e, o), t.minFilter = a, o.geometry.dispose(), o.material.dispose(), this;
    }
    clear(e, t, n, i) {
      let s = e.getRenderTarget();
      for (let o = 0; o < 6; o++)
        e.setRenderTarget(this, o), e.clear(t, n, i);
      e.setRenderTarget(s);
    }
  };
  Gr.prototype.isWebGLCubeRenderTarget = true;
  var kr = class extends it {
    constructor(e, t, n, i, s, o, a, l, c, h, u, d) {
      super(null, o, a, l, c, h, i, s, u, d), this.image = { data: e || null, width: t || 1, height: n || 1 }, this.magFilter = c !== void 0 ? c : ot, this.minFilter = h !== void 0 ? h : ot, this.generateMipmaps = false, this.flipY = false, this.unpackAlignment = 1, this.needsUpdate = true;
    }
  };
  kr.prototype.isDataTexture = true;
  var Nn = /* @__PURE__ */ new rn(), mr = /* @__PURE__ */ new b(), Jn = class {
    constructor(e = new gt(), t = new gt(), n = new gt(), i = new gt(), s = new gt(), o = new gt()) {
      this.planes = [e, t, n, i, s, o];
    }
    set(e, t, n, i, s, o) {
      let a = this.planes;
      return a[0].copy(e), a[1].copy(t), a[2].copy(n), a[3].copy(i), a[4].copy(s), a[5].copy(o), this;
    }
    copy(e) {
      let t = this.planes;
      for (let n = 0; n < 6; n++)
        t[n].copy(e.planes[n]);
      return this;
    }
    setFromProjectionMatrix(e) {
      let t = this.planes, n = e.elements, i = n[0], s = n[1], o = n[2], a = n[3], l = n[4], c = n[5], h = n[6], u = n[7], d = n[8], f = n[9], m = n[10], x = n[11], y = n[12], g = n[13], p = n[14], E = n[15];
      return t[0].setComponents(a - i, u - l, x - d, E - y).normalize(), t[1].setComponents(a + i, u + l, x + d, E + y).normalize(), t[2].setComponents(a + s, u + c, x + f, E + g).normalize(), t[3].setComponents(a - s, u - c, x - f, E - g).normalize(), t[4].setComponents(a - o, u - h, x - m, E - p).normalize(), t[5].setComponents(a + o, u + h, x + m, E + p).normalize(), this;
    }
    intersectsObject(e) {
      let t = e.geometry;
      return t.boundingSphere === null && t.computeBoundingSphere(), Nn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld), this.intersectsSphere(Nn);
    }
    intersectsSprite(e) {
      return Nn.center.set(0, 0, 0), Nn.radius = 0.7071067811865476, Nn.applyMatrix4(e.matrixWorld), this.intersectsSphere(Nn);
    }
    intersectsSphere(e) {
      let t = this.planes, n = e.center, i = -e.radius;
      for (let s = 0; s < 6; s++)
        if (t[s].distanceToPoint(n) < i)
          return false;
      return true;
    }
    intersectsBox(e) {
      let t = this.planes;
      for (let n = 0; n < 6; n++) {
        let i = t[n];
        if (mr.x = i.normal.x > 0 ? e.max.x : e.min.x, mr.y = i.normal.y > 0 ? e.max.y : e.min.y, mr.z = i.normal.z > 0 ? e.max.z : e.min.z, i.distanceToPoint(mr) < 0)
          return false;
      }
      return true;
    }
    containsPoint(e) {
      let t = this.planes;
      for (let n = 0; n < 6; n++)
        if (t[n].distanceToPoint(e) < 0)
          return false;
      return true;
    }
    clone() {
      return new this.constructor().copy(this);
    }
  };
  function sc() {
    let r = null, e = false, t = null, n = null;
    function i(s, o) {
      t(s, o), n = r.requestAnimationFrame(i);
    }
    return {
      start: function() {
        e !== true && t !== null && (n = r.requestAnimationFrame(i), e = true);
      },
      stop: function() {
        r.cancelAnimationFrame(n), e = false;
      },
      setAnimationLoop: function(s) {
        t = s;
      },
      setContext: function(s) {
        r = s;
      }
    };
  }
  function xu(r, e) {
    let t = e.isWebGL2, n = /* @__PURE__ */ new WeakMap();
    function i(c, h) {
      let u = c.array, d = c.usage, f = r.createBuffer();
      r.bindBuffer(h, f), r.bufferData(h, u, d), c.onUploadCallback();
      let m = 5126;
      return u instanceof Float32Array ? m = 5126 : u instanceof Float64Array ? console.warn("THREE.WebGLAttributes: Unsupported data buffer format: Float64Array.") : u instanceof Uint16Array ? c.isFloat16BufferAttribute ? t ? m = 5131 : console.warn("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.") : m = 5123 : u instanceof Int16Array ? m = 5122 : u instanceof Uint32Array ? m = 5125 : u instanceof Int32Array ? m = 5124 : u instanceof Int8Array ? m = 5120 : u instanceof Uint8Array && (m = 5121), {
        buffer: f,
        type: m,
        bytesPerElement: u.BYTES_PER_ELEMENT,
        version: c.version
      };
    }
    function s(c, h, u) {
      let d = h.array, f = h.updateRange;
      r.bindBuffer(u, c), f.count === -1 ? r.bufferSubData(u, 0, d) : (t ? r.bufferSubData(
        u,
        f.offset * d.BYTES_PER_ELEMENT,
        d,
        f.offset,
        f.count
      ) : r.bufferSubData(
        u,
        f.offset * d.BYTES_PER_ELEMENT,
        d.subarray(f.offset, f.offset + f.count)
      ), f.count = -1);
    }
    function o(c) {
      return c.isInterleavedBufferAttribute && (c = c.data), n.get(c);
    }
    function a(c) {
      c.isInterleavedBufferAttribute && (c = c.data);
      let h = n.get(c);
      h && (r.deleteBuffer(h.buffer), n.delete(c));
    }
    function l(c, h) {
      if (c.isGLBufferAttribute) {
        let d = n.get(c);
        (!d || d.version < c.version) && n.set(c, {
          buffer: c.buffer,
          type: c.type,
          bytesPerElement: c.elementSize,
          version: c.version
        });
        return;
      }
      c.isInterleavedBufferAttribute && (c = c.data);
      let u = n.get(c);
      u === void 0 ? n.set(c, i(c, h)) : u.version < c.version && (s(u.buffer, c, h), u.version = c.version);
    }
    return {
      get: o,
      remove: a,
      update: l
    };
  }
  var Fi = class extends ze {
    constructor(e = 1, t = 1, n = 1, i = 1) {
      super(), this.type = "PlaneGeometry", this.parameters = {
        width: e,
        height: t,
        widthSegments: n,
        heightSegments: i
      };
      let s = e / 2, o = t / 2, a = Math.floor(n), l = Math.floor(i), c = a + 1, h = l + 1, u = e / a, d = t / l, f = [], m = [], x = [], y = [];
      for (let g = 0; g < h; g++) {
        let p = g * d - o;
        for (let E = 0; E < c; E++) {
          let S = E * u - s;
          m.push(S, -p, 0), x.push(0, 0, 1), y.push(E / a), y.push(1 - g / l);
        }
      }
      for (let g = 0; g < l; g++)
        for (let p = 0; p < a; p++) {
          let E = p + c * g, S = p + c * (g + 1), T = p + 1 + c * (g + 1), v = p + 1 + c * g;
          f.push(E, S, v), f.push(S, T, v);
        }
      this.setIndex(f), this.setAttribute("position", new ke(m, 3)), this.setAttribute("normal", new ke(x, 3)), this.setAttribute("uv", new ke(y, 2));
    }
  }, yu = `#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vUv ).g;
#endif`, vu = `#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`, _u = `#ifdef ALPHATEST
	if ( diffuseColor.a < ALPHATEST ) discard;
#endif`, wu = `#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vUv2 ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometry.normal, geometry.viewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.specularRoughness );
	#endif
#endif`, bu = `#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`, Mu = "vec3 transformed = vec3( position );", Su = `vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`, Eu = `vec2 integrateSpecularBRDF( const in float dotNV, const in float roughness ) {
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	return vec2( -1.04, 1.04 ) * a004 + r.zw;
}
float punctualLightIntensityToIrradianceFactor( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
#if defined ( PHYSICALLY_CORRECT_LIGHTS )
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
#else
	if( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
		return pow( saturate( -lightDistance / cutoffDistance + 1.0 ), decayExponent );
	}
	return 1.0;
#endif
}
vec3 BRDF_Diffuse_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 specularColor, const in float dotLH ) {
	float fresnel = exp2( ( -5.55473 * dotLH - 6.98316 ) * dotLH );
	return ( 1.0 - specularColor ) * fresnel + specularColor;
}
vec3 F_Schlick_RoughnessDependent( const in vec3 F0, const in float dotNV, const in float roughness ) {
	float fresnel = exp2( ( -5.55473 * dotNV - 6.98316 ) * dotNV );
	vec3 Fr = max( vec3( 1.0 - roughness ), F0 ) - F0;
	return Fr * fresnel + F0;
}
float G_GGX_Smith( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gl = dotNL + sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	float gv = dotNV + sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	return 1.0 / ( gl * gv );
}
float G_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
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
vec3 BRDF_Specular_GGX( const in IncidentLight incidentLight, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float roughness ) {
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( incidentLight.direction + viewDir );
	float dotNL = saturate( dot( normal, incidentLight.direction ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotLH = saturate( dot( incidentLight.direction, halfDir ) );
	vec3 F = F_Schlick( specularColor, dotLH );
	float G = G_GGX_SmithCorrelated( alpha, dotNL, dotNV );
	float D = D_GGX( alpha, dotNH );
	return F * ( G * D );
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
vec3 BRDF_Specular_GGX_Environment( const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 brdf = integrateSpecularBRDF( dotNV, roughness );
	return specularColor * brdf.x + brdf.y;
}
void BRDF_Specular_Multiscattering_Environment( const in GeometricContext geometry, const in vec3 specularColor, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
	float dotNV = saturate( dot( geometry.normal, geometry.viewDir ) );
	vec3 F = F_Schlick_RoughnessDependent( specularColor, dotNV, roughness );
	vec2 brdf = integrateSpecularBRDF( dotNV, roughness );
	vec3 FssEss = F * brdf.x + brdf.y;
	float Ess = brdf.x + brdf.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = specularColor + ( 1.0 - specularColor ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_Specular_BlinnPhong( const in IncidentLight incidentLight, const in GeometricContext geometry, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( incidentLight.direction + geometry.viewDir );
	float dotNH = saturate( dot( geometry.normal, halfDir ) );
	float dotLH = saturate( dot( incidentLight.direction, halfDir ) );
	vec3 F = F_Schlick( specularColor, dotLH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
}
float GGXRoughnessToBlinnExponent( const in float ggxRoughness ) {
	return ( 2.0 / pow2( ggxRoughness + 0.0001 ) - 2.0 );
}
float BlinnExponentToGGXRoughness( const in float blinnExponent ) {
	return sqrt( 2.0 / ( blinnExponent + 2.0 ) );
}
#if defined( USE_SHEEN )
float D_Charlie(float roughness, float NoH) {
	float invAlpha = 1.0 / roughness;
	float cos2h = NoH * NoH;
	float sin2h = max(1.0 - cos2h, 0.0078125);	return (2.0 + invAlpha) * pow(sin2h, invAlpha * 0.5) / (2.0 * PI);
}
float V_Neubelt(float NoV, float NoL) {
	return saturate(1.0 / (4.0 * (NoL + NoV - NoL * NoV)));
}
vec3 BRDF_Specular_Sheen( const in float roughness, const in vec3 L, const in GeometricContext geometry, vec3 specularColor ) {
	vec3 N = geometry.normal;
	vec3 V = geometry.viewDir;
	vec3 H = normalize( V + L );
	float dotNH = saturate( dot( N, H ) );
	return specularColor * D_Charlie( roughness, dotNH ) * V_Neubelt( dot(N, V), dot(N, L) );
}
#endif`, Tu = `#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vUv );
		vec2 dSTdy = dFdy( vUv );
		float Hll = bumpScale * texture2D( bumpMap, vUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = vec3( dFdx( surf_pos.x ), dFdx( surf_pos.y ), dFdx( surf_pos.z ) );
		vec3 vSigmaY = vec3( dFdy( surf_pos.x ), dFdy( surf_pos.y ), dFdy( surf_pos.z ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`, Au = `#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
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
#endif`, Lu = `#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`, Ru = `#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`, Cu = `#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`, Pu = `#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`, Iu = `#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`, Du = `#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`, Fu = `#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`, Nu = `#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate(a) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement(a) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float average( const in vec3 color ) { return dot( color, vec3( 0.3333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract(sin(sn) * c);
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float max3( vec3 v ) { return max( max( v.x, v.y ), v.z ); }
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
struct GeometricContext {
	vec3 position;
	vec3 normal;
	vec3 viewDir;
#ifdef CLEARCOAT
	vec3 clearcoatNormal;
#endif
};
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
vec3 projectOnPlane(in vec3 point, in vec3 pointOnPlane, in vec3 planeNormal ) {
	float distance = dot( planeNormal, point - pointOnPlane );
	return - distance * planeNormal + point;
}
float sideOfPlane( in vec3 point, in vec3 pointOnPlane, in vec3 planeNormal ) {
	return sign( dot( point - pointOnPlane, planeNormal ) );
}
vec3 linePlaneIntersect( in vec3 pointOnLine, in vec3 lineDirection, in vec3 pointOnPlane, in vec3 planeNormal ) {
	return lineDirection * ( dot( planeNormal, pointOnPlane - pointOnLine ) / dot( planeNormal, lineDirection ) ) + pointOnLine;
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
float linearToRelativeLuminance( const in vec3 color ) {
	vec3 weights = vec3( 0.2126, 0.7152, 0.0722 );
	return dot( weights, color.rgb );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}`, Bu = `#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_maxMipLevel 8.0
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_maxTileSize 256.0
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
		float texelSize = 1.0 / ( 3.0 * cubeUV_maxTileSize );
		vec2 uv = getUV( direction, face ) * ( faceSize - 1.0 );
		vec2 f = fract( uv );
		uv += 0.5 - f;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		if ( mipInt < cubeUV_maxMipLevel ) {
			uv.y += 2.0 * cubeUV_maxTileSize;
		}
		uv.y += filterInt * 2.0 * cubeUV_minTileSize;
		uv.x += 3.0 * max( 0.0, cubeUV_maxTileSize - 2.0 * faceSize );
		uv *= texelSize;
		vec3 tl = envMapTexelToLinear( texture2D( envMap, uv ) ).rgb;
		uv.x += texelSize;
		vec3 tr = envMapTexelToLinear( texture2D( envMap, uv ) ).rgb;
		uv.y += texelSize;
		vec3 br = envMapTexelToLinear( texture2D( envMap, uv ) ).rgb;
		uv.x -= texelSize;
		vec3 bl = envMapTexelToLinear( texture2D( envMap, uv ) ).rgb;
		vec3 tm = mix( tl, tr, f.x );
		vec3 bm = mix( bl, br, f.x );
		return mix( tm, bm, f.y );
	}
	#define r0 1.0
	#define v0 0.339
	#define m0 - 2.0
	#define r1 0.8
	#define v1 0.276
	#define m1 - 1.0
	#define r4 0.4
	#define v4 0.046
	#define m4 2.0
	#define r5 0.305
	#define v5 0.016
	#define m5 3.0
	#define r6 0.21
	#define v6 0.0038
	#define m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= r1 ) {
			mip = ( r0 - roughness ) * ( m1 - m0 ) / ( r0 - r1 ) + m0;
		} else if ( roughness >= r4 ) {
			mip = ( r1 - roughness ) * ( m4 - m1 ) / ( r1 - r4 ) + m1;
		} else if ( roughness >= r5 ) {
			mip = ( r4 - roughness ) * ( m5 - m4 ) / ( r4 - r5 ) + m4;
		} else if ( roughness >= r6 ) {
			mip = ( r5 - roughness ) * ( m6 - m5 ) / ( r5 - r6 ) + m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), m0, cubeUV_maxMipLevel );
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
#endif`, zu = `vec3 transformedNormal = objectNormal;
#ifdef USE_INSTANCING
	mat3 m = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( m[ 0 ], m[ 0 ] ), dot( m[ 1 ], m[ 1 ] ), dot( m[ 2 ], m[ 2 ] ) );
	transformedNormal = m * transformedNormal;
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	vec3 transformedTangent = ( modelViewMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`, Ou = `#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`, Uu = `#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vUv ).x * displacementScale + displacementBias );
#endif`, Hu = `#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vUv );
	emissiveColor.rgb = emissiveMapTexelToLinear( emissiveColor ).rgb;
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`, Gu = `#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`, ku = "gl_FragColor = linearToOutputTexel( gl_FragColor );", Vu = `
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 GammaToLinear( in vec4 value, in float gammaFactor ) {
	return vec4( pow( value.rgb, vec3( gammaFactor ) ), value.a );
}
vec4 LinearToGamma( in vec4 value, in float gammaFactor ) {
	return vec4( pow( value.rgb, vec3( 1.0 / gammaFactor ) ), value.a );
}
vec4 sRGBToLinear( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 LinearTosRGB( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 RGBEToLinear( in vec4 value ) {
	return vec4( value.rgb * exp2( value.a * 255.0 - 128.0 ), 1.0 );
}
vec4 LinearToRGBE( in vec4 value ) {
	float maxComponent = max( max( value.r, value.g ), value.b );
	float fExp = clamp( ceil( log2( maxComponent ) ), -128.0, 127.0 );
	return vec4( value.rgb / exp2( fExp ), ( fExp + 128.0 ) / 255.0 );
}
vec4 RGBMToLinear( in vec4 value, in float maxRange ) {
	return vec4( value.rgb * value.a * maxRange, 1.0 );
}
vec4 LinearToRGBM( in vec4 value, in float maxRange ) {
	float maxRGB = max( value.r, max( value.g, value.b ) );
	float M = clamp( maxRGB / maxRange, 0.0, 1.0 );
	M = ceil( M * 255.0 ) / 255.0;
	return vec4( value.rgb / ( M * maxRange ), M );
}
vec4 RGBDToLinear( in vec4 value, in float maxRange ) {
	return vec4( value.rgb * ( ( maxRange / 255.0 ) / value.a ), 1.0 );
}
vec4 LinearToRGBD( in vec4 value, in float maxRange ) {
	float maxRGB = max( value.r, max( value.g, value.b ) );
	float D = max( maxRange / maxRGB, 1.0 );
	D = clamp( floor( D ) / 255.0, 0.0, 1.0 );
	return vec4( value.rgb * ( D * ( 255.0 / maxRange ) ), D );
}
const mat3 cLogLuvM = mat3( 0.2209, 0.3390, 0.4184, 0.1138, 0.6780, 0.7319, 0.0102, 0.1130, 0.2969 );
vec4 LinearToLogLuv( in vec4 value ) {
	vec3 Xp_Y_XYZp = cLogLuvM * value.rgb;
	Xp_Y_XYZp = max( Xp_Y_XYZp, vec3( 1e-6, 1e-6, 1e-6 ) );
	vec4 vResult;
	vResult.xy = Xp_Y_XYZp.xy / Xp_Y_XYZp.z;
	float Le = 2.0 * log2(Xp_Y_XYZp.y) + 127.0;
	vResult.w = fract( Le );
	vResult.z = ( Le - ( floor( vResult.w * 255.0 ) ) / 255.0 ) / 255.0;
	return vResult;
}
const mat3 cLogLuvInverseM = mat3( 6.0014, -2.7008, -1.7996, -1.3320, 3.1029, -5.7721, 0.3008, -1.0882, 5.6268 );
vec4 LogLuvToLinear( in vec4 value ) {
	float Le = value.z * 255.0 + value.w;
	vec3 Xp_Y_XYZp;
	Xp_Y_XYZp.y = exp2( ( Le - 127.0 ) / 2.0 );
	Xp_Y_XYZp.z = Xp_Y_XYZp.y / value.y;
	Xp_Y_XYZp.x = value.x * Xp_Y_XYZp.z;
	vec3 vRGB = cLogLuvInverseM * Xp_Y_XYZp.rgb;
	return vec4( max( vRGB, 0.0 ), 1.0 );
}`, Wu = `#ifdef USE_ENVMAP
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
		vec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 envColor = textureCubeUV( envMap, reflectVec, 0.0 );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifndef ENVMAP_TYPE_CUBE_UV
		envColor = envMapTexelToLinear( envColor );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`, qu = `#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform int maxMipLevel;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`, Xu = `#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`, Yu = `#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) ||defined( PHONG )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`, Zu = `#ifdef USE_ENVMAP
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
#endif`, Ju = `#ifdef USE_FOG
	fogDepth = - mvPosition.z;
#endif`, ju = `#ifdef USE_FOG
	varying float fogDepth;
#endif`, $u = `#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * fogDepth * fogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, fogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`, Qu = `#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float fogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`, Ku = `#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return texture2D( gradientMap, coord ).rgb;
	#else
		return ( coord.x < 0.7 ) ? vec3( 0.7 ) : vec3( 1.0 );
	#endif
}`, ed = `#ifdef USE_LIGHTMAP
	vec4 lightMapTexel= texture2D( lightMap, vUv2 );
	reflectedLight.indirectDiffuse += PI * lightMapTexelToLinear( lightMapTexel ).rgb * lightMapIntensity;
#endif`, td = `#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`, nd = `vec3 diffuse = vec3( 1.0 );
GeometricContext geometry;
geometry.position = mvPosition.xyz;
geometry.normal = normalize( transformedNormal );
geometry.viewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( -mvPosition.xyz );
GeometricContext backGeometry;
backGeometry.position = geometry.position;
backGeometry.normal = -geometry.normal;
backGeometry.viewDir = geometry.viewDir;
vLightFront = vec3( 0.0 );
vIndirectFront = vec3( 0.0 );
#ifdef DOUBLE_SIDED
	vLightBack = vec3( 0.0 );
	vIndirectBack = vec3( 0.0 );
#endif
IncidentLight directLight;
float dotNL;
vec3 directLightColor_Diffuse;
vIndirectFront += getAmbientLightIrradiance( ambientLightColor );
vIndirectFront += getLightProbeIrradiance( lightProbe, geometry );
#ifdef DOUBLE_SIDED
	vIndirectBack += getAmbientLightIrradiance( ambientLightColor );
	vIndirectBack += getLightProbeIrradiance( lightProbe, backGeometry );
#endif
#if NUM_POINT_LIGHTS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		getPointDirectLightIrradiance( pointLights[ i ], geometry, directLight );
		dotNL = dot( geometry.normal, directLight.direction );
		directLightColor_Diffuse = PI * directLight.color;
		vLightFront += saturate( dotNL ) * directLightColor_Diffuse;
		#ifdef DOUBLE_SIDED
			vLightBack += saturate( -dotNL ) * directLightColor_Diffuse;
		#endif
	}
	#pragma unroll_loop_end
#endif
#if NUM_SPOT_LIGHTS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		getSpotDirectLightIrradiance( spotLights[ i ], geometry, directLight );
		dotNL = dot( geometry.normal, directLight.direction );
		directLightColor_Diffuse = PI * directLight.color;
		vLightFront += saturate( dotNL ) * directLightColor_Diffuse;
		#ifdef DOUBLE_SIDED
			vLightBack += saturate( -dotNL ) * directLightColor_Diffuse;
		#endif
	}
	#pragma unroll_loop_end
#endif
#if NUM_DIR_LIGHTS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		getDirectionalDirectLightIrradiance( directionalLights[ i ], geometry, directLight );
		dotNL = dot( geometry.normal, directLight.direction );
		directLightColor_Diffuse = PI * directLight.color;
		vLightFront += saturate( dotNL ) * directLightColor_Diffuse;
		#ifdef DOUBLE_SIDED
			vLightBack += saturate( -dotNL ) * directLightColor_Diffuse;
		#endif
	}
	#pragma unroll_loop_end
#endif
#if NUM_HEMI_LIGHTS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
		vIndirectFront += getHemisphereLightIrradiance( hemisphereLights[ i ], geometry );
		#ifdef DOUBLE_SIDED
			vIndirectBack += getHemisphereLightIrradiance( hemisphereLights[ i ], backGeometry );
		#endif
	}
	#pragma unroll_loop_end
#endif`, id = `uniform bool receiveShadow;
uniform vec3 ambientLightColor;
uniform vec3 lightProbe[ 9 ];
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
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in GeometricContext geometry ) {
	vec3 worldNormal = inverseTransformDirection( geometry.normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	#ifndef PHYSICALLY_CORRECT_LIGHTS
		irradiance *= PI;
	#endif
	return irradiance;
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalDirectLightIrradiance( const in DirectionalLight directionalLight, const in GeometricContext geometry, out IncidentLight directLight ) {
		directLight.color = directionalLight.color;
		directLight.direction = directionalLight.direction;
		directLight.visible = true;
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
	void getPointDirectLightIrradiance( const in PointLight pointLight, const in GeometricContext geometry, out IncidentLight directLight ) {
		vec3 lVector = pointLight.position - geometry.position;
		directLight.direction = normalize( lVector );
		float lightDistance = length( lVector );
		directLight.color = pointLight.color;
		directLight.color *= punctualLightIntensityToIrradianceFactor( lightDistance, pointLight.distance, pointLight.decay );
		directLight.visible = ( directLight.color != vec3( 0.0 ) );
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
	void getSpotDirectLightIrradiance( const in SpotLight spotLight, const in GeometricContext geometry, out IncidentLight directLight ) {
		vec3 lVector = spotLight.position - geometry.position;
		directLight.direction = normalize( lVector );
		float lightDistance = length( lVector );
		float angleCos = dot( directLight.direction, spotLight.direction );
		if ( angleCos > spotLight.coneCos ) {
			float spotEffect = smoothstep( spotLight.coneCos, spotLight.penumbraCos, angleCos );
			directLight.color = spotLight.color;
			directLight.color *= spotEffect * punctualLightIntensityToIrradianceFactor( lightDistance, spotLight.distance, spotLight.decay );
			directLight.visible = true;
		} else {
			directLight.color = vec3( 0.0 );
			directLight.visible = false;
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
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in GeometricContext geometry ) {
		float dotNL = dot( geometry.normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		#ifndef PHYSICALLY_CORRECT_LIGHTS
			irradiance *= PI;
		#endif
		return irradiance;
	}
#endif`, rd = `#if defined( USE_ENVMAP )
	#ifdef ENVMAP_MODE_REFRACTION
		uniform float refractionRatio;
	#endif
	vec3 getLightProbeIndirectIrradiance( const in GeometricContext geometry, const in int maxMIPLevel ) {
		vec3 worldNormal = inverseTransformDirection( geometry.normal, viewMatrix );
		#ifdef ENVMAP_TYPE_CUBE
			vec3 queryVec = vec3( flipEnvMap * worldNormal.x, worldNormal.yz );
			#ifdef TEXTURE_LOD_EXT
				vec4 envMapColor = textureCubeLodEXT( envMap, queryVec, float( maxMIPLevel ) );
			#else
				vec4 envMapColor = textureCube( envMap, queryVec, float( maxMIPLevel ) );
			#endif
			envMapColor.rgb = envMapTexelToLinear( envMapColor ).rgb;
		#elif defined( ENVMAP_TYPE_CUBE_UV )
			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );
		#else
			vec4 envMapColor = vec4( 0.0 );
		#endif
		return PI * envMapColor.rgb * envMapIntensity;
	}
	float getSpecularMIPLevel( const in float roughness, const in int maxMIPLevel ) {
		float maxMIPLevelScalar = float( maxMIPLevel );
		float sigma = PI * roughness * roughness / ( 1.0 + roughness );
		float desiredMIPLevel = maxMIPLevelScalar + log2( sigma );
		return clamp( desiredMIPLevel, 0.0, maxMIPLevelScalar );
	}
	vec3 getLightProbeIndirectRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in int maxMIPLevel ) {
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( -viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
		#else
			vec3 reflectVec = refract( -viewDir, normal, refractionRatio );
		#endif
		reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
		float specularMIPLevel = getSpecularMIPLevel( roughness, maxMIPLevel );
		#ifdef ENVMAP_TYPE_CUBE
			vec3 queryReflectVec = vec3( flipEnvMap * reflectVec.x, reflectVec.yz );
			#ifdef TEXTURE_LOD_EXT
				vec4 envMapColor = textureCubeLodEXT( envMap, queryReflectVec, specularMIPLevel );
			#else
				vec4 envMapColor = textureCube( envMap, queryReflectVec, specularMIPLevel );
			#endif
			envMapColor.rgb = envMapTexelToLinear( envMapColor ).rgb;
		#elif defined( ENVMAP_TYPE_CUBE_UV )
			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );
		#endif
		return envMapColor.rgb * envMapIntensity;
	}
#endif`, sd = `ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`, od = `varying vec3 vViewPosition;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in GeometricContext geometry, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometry.normal, directLight.direction ) * directLight.color;
	#ifndef PHYSICALLY_CORRECT_LIGHTS
		irradiance *= PI;
	#endif
	reflectedLight.directDiffuse += irradiance * BRDF_Diffuse_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in GeometricContext geometry, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Diffuse_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon
#define Material_LightProbeLOD( material )	(0)`, ad = `BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`, ld = `varying vec3 vViewPosition;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in GeometricContext geometry, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometry.normal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifndef PHYSICALLY_CORRECT_LIGHTS
		irradiance *= PI;
	#endif
	reflectedLight.directDiffuse += irradiance * BRDF_Diffuse_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_Specular_BlinnPhong( directLight, geometry, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in GeometricContext geometry, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Diffuse_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong
#define Material_LightProbeLOD( material )	(0)`, cd = `PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( geometryNormal ) ), abs( dFdy( geometryNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.specularRoughness = max( roughnessFactor, 0.0525 );material.specularRoughness += geometryRoughness;
material.specularRoughness = min( material.specularRoughness, 1.0 );
#ifdef REFLECTIVITY
	material.specularColor = mix( vec3( MAXIMUM_SPECULAR_COEFFICIENT * pow2( reflectivity ) ), diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( DEFAULT_SPECULAR_COEFFICIENT ), diffuseColor.rgb, metalnessFactor );
#endif
#ifdef CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheen;
#endif`, hd = `struct PhysicalMaterial {
	vec3 diffuseColor;
	float specularRoughness;
	vec3 specularColor;
#ifdef CLEARCOAT
	float clearcoat;
	float clearcoatRoughness;
#endif
#ifdef USE_SHEEN
	vec3 sheenColor;
#endif
};
#define MAXIMUM_SPECULAR_COEFFICIENT 0.16
#define DEFAULT_SPECULAR_COEFFICIENT 0.04
float clearcoatDHRApprox( const in float roughness, const in float dotNL ) {
	return DEFAULT_SPECULAR_COEFFICIENT + ( 1.0 - DEFAULT_SPECULAR_COEFFICIENT ) * ( pow( 1.0 - dotNL, 5.0 ) * pow( 1.0 - roughness, 2.0 ) );
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in GeometricContext geometry, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometry.normal;
		vec3 viewDir = geometry.viewDir;
		vec3 position = geometry.position;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.specularRoughness;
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
void RE_Direct_Physical( const in IncidentLight directLight, const in GeometricContext geometry, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometry.normal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifndef PHYSICALLY_CORRECT_LIGHTS
		irradiance *= PI;
	#endif
	#ifdef CLEARCOAT
		float ccDotNL = saturate( dot( geometry.clearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = ccDotNL * directLight.color;
		#ifndef PHYSICALLY_CORRECT_LIGHTS
			ccIrradiance *= PI;
		#endif
		float clearcoatDHR = material.clearcoat * clearcoatDHRApprox( material.clearcoatRoughness, ccDotNL );
		reflectedLight.directSpecular += ccIrradiance * material.clearcoat * BRDF_Specular_GGX( directLight, geometry.viewDir, geometry.clearcoatNormal, vec3( DEFAULT_SPECULAR_COEFFICIENT ), material.clearcoatRoughness );
	#else
		float clearcoatDHR = 0.0;
	#endif
	#ifdef USE_SHEEN
		reflectedLight.directSpecular += ( 1.0 - clearcoatDHR ) * irradiance * BRDF_Specular_Sheen(
			material.specularRoughness,
			directLight.direction,
			geometry,
			material.sheenColor
		);
	#else
		reflectedLight.directSpecular += ( 1.0 - clearcoatDHR ) * irradiance * BRDF_Specular_GGX( directLight, geometry.viewDir, geometry.normal, material.specularColor, material.specularRoughness);
	#endif
	reflectedLight.directDiffuse += ( 1.0 - clearcoatDHR ) * irradiance * BRDF_Diffuse_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in GeometricContext geometry, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Diffuse_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in GeometricContext geometry, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef CLEARCOAT
		float ccDotNV = saturate( dot( geometry.clearcoatNormal, geometry.viewDir ) );
		reflectedLight.indirectSpecular += clearcoatRadiance * material.clearcoat * BRDF_Specular_GGX_Environment( geometry.viewDir, geometry.clearcoatNormal, vec3( DEFAULT_SPECULAR_COEFFICIENT ), material.clearcoatRoughness );
		float ccDotNL = ccDotNV;
		float clearcoatDHR = material.clearcoat * clearcoatDHRApprox( material.clearcoatRoughness, ccDotNL );
	#else
		float clearcoatDHR = 0.0;
	#endif
	float clearcoatInv = 1.0 - clearcoatDHR;
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	BRDF_Specular_Multiscattering_Environment( geometry, material.specularColor, material.specularRoughness, singleScattering, multiScattering );
	vec3 diffuse = material.diffuseColor * ( 1.0 - ( singleScattering + multiScattering ) );
	reflectedLight.indirectSpecular += clearcoatInv * radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`, ud = `
GeometricContext geometry;
geometry.position = - vViewPosition;
geometry.normal = normal;
geometry.viewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
#ifdef CLEARCOAT
	geometry.clearcoatNormal = clearcoatNormal;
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
		getPointDirectLightIrradiance( pointLight, geometry, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= all( bvec2( directLight.visible, receiveShadow ) ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometry, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotDirectLightIrradiance( spotLight, geometry, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= all( bvec2( directLight.visible, receiveShadow ) ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometry, material, reflectedLight );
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
		getDirectionalDirectLightIrradiance( directionalLight, geometry, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= all( bvec2( directLight.visible, receiveShadow ) ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometry, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometry, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	irradiance += getLightProbeIrradiance( lightProbe, geometry );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometry );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`, dd = `#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel= texture2D( lightMap, vUv2 );
		vec3 lightMapIrradiance = lightMapTexelToLinear( lightMapTexel ).rgb * lightMapIntensity;
		#ifndef PHYSICALLY_CORRECT_LIGHTS
			lightMapIrradiance *= PI;
		#endif
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getLightProbeIndirectIrradiance( geometry, maxMipLevel );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	radiance += getLightProbeIndirectRadiance( geometry.viewDir, geometry.normal, material.specularRoughness, maxMipLevel );
	#ifdef CLEARCOAT
		clearcoatRadiance += getLightProbeIndirectRadiance( geometry.viewDir, geometry.clearcoatNormal, material.clearcoatRoughness, maxMipLevel );
	#endif
#endif`, fd = `#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometry, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometry, material, reflectedLight );
#endif`, pd = `#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`, md = `#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`, gd = `#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`, xd = `#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`, yd = `#ifdef USE_MAP
	vec4 texelColor = texture2D( map, vUv );
	texelColor = mapTexelToLinear( texelColor );
	diffuseColor *= texelColor;
#endif`, vd = `#ifdef USE_MAP
	uniform sampler2D map;
#endif`, _d = `#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
#endif
#ifdef USE_MAP
	vec4 mapTexel = texture2D( map, uv );
	diffuseColor *= mapTexelToLinear( mapTexel );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`, wd = `#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	uniform mat3 uvTransform;
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`, bd = `float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vUv );
	metalnessFactor *= texelMetalness.b;
#endif`, Md = `#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`, Sd = `#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
	objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
	objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
	objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
#endif`, Ed = `#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifndef USE_MORPHNORMALS
		uniform float morphTargetInfluences[ 8 ];
	#else
		uniform float morphTargetInfluences[ 4 ];
	#endif
#endif`, Td = `#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	transformed += morphTarget0 * morphTargetInfluences[ 0 ];
	transformed += morphTarget1 * morphTargetInfluences[ 1 ];
	transformed += morphTarget2 * morphTargetInfluences[ 2 ];
	transformed += morphTarget3 * morphTargetInfluences[ 3 ];
	#ifndef USE_MORPHNORMALS
		transformed += morphTarget4 * morphTargetInfluences[ 4 ];
		transformed += morphTarget5 * morphTargetInfluences[ 5 ];
		transformed += morphTarget6 * morphTargetInfluences[ 6 ];
		transformed += morphTarget7 * morphTargetInfluences[ 7 ];
	#endif
#endif`, Ad = `float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = vec3( dFdx( vViewPosition.x ), dFdx( vViewPosition.y ), dFdx( vViewPosition.z ) );
	vec3 fdy = vec3( dFdy( vViewPosition.x ), dFdy( vViewPosition.y ), dFdy( vViewPosition.z ) );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	#ifdef USE_TANGENT
		vec3 tangent = normalize( vTangent );
		vec3 bitangent = normalize( vBitangent );
		#ifdef DOUBLE_SIDED
			tangent = tangent * faceDirection;
			bitangent = bitangent * faceDirection;
		#endif
		#if defined( TANGENTSPACE_NORMALMAP ) || defined( USE_CLEARCOAT_NORMALMAP )
			mat3 vTBN = mat3( tangent, bitangent, normal );
		#endif
	#endif
#endif
vec3 geometryNormal = normal;`, Ld = `#ifdef OBJECTSPACE_NORMALMAP
	normal = texture2D( normalMap, vUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( TANGENTSPACE_NORMALMAP )
	vec3 mapN = texture2D( normalMap, vUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	#ifdef USE_TANGENT
		normal = normalize( vTBN * mapN );
	#else
		normal = perturbNormal2Arb( -vViewPosition, normal, mapN, faceDirection );
	#endif
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( -vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`, Rd = `#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef OBJECTSPACE_NORMALMAP
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( TANGENTSPACE_NORMALMAP ) || defined ( USE_CLEARCOAT_NORMALMAP ) )
	vec3 perturbNormal2Arb( vec3 eye_pos, vec3 surf_norm, vec3 mapN, float faceDirection ) {
		vec3 q0 = vec3( dFdx( eye_pos.x ), dFdx( eye_pos.y ), dFdx( eye_pos.z ) );
		vec3 q1 = vec3( dFdy( eye_pos.x ), dFdy( eye_pos.y ), dFdy( eye_pos.z ) );
		vec2 st0 = dFdx( vUv.st );
		vec2 st1 = dFdy( vUv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : faceDirection * inversesqrt( det );
		return normalize( T * ( mapN.x * scale ) + B * ( mapN.y * scale ) + N * mapN.z );
	}
#endif`, Cd = `#ifdef CLEARCOAT
	vec3 clearcoatNormal = geometryNormal;
#endif`, Pd = `#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	#ifdef USE_TANGENT
		clearcoatNormal = normalize( vTBN * clearcoatMapN );
	#else
		clearcoatNormal = perturbNormal2Arb( - vViewPosition, clearcoatNormal, clearcoatMapN, faceDirection );
	#endif
#endif`, Id = `#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif`, Dd = `vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ));
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w);
}
vec2 unpackRGBATo2Half( vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float linearClipZ, const in float near, const in float far ) {
	return linearClipZ * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return (( near + viewZ ) * far ) / (( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float invClipZ, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * invClipZ - far );
}`, Fd = `#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`, Nd = `vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`, Bd = `#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`, zd = `#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`, Od = `float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vUv );
	roughnessFactor *= texelRoughness.g;
#endif`, Ud = `#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`, Hd = `#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		varying vec4 vSpotShadowCoord[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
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
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bvec4 inFrustumVec = bvec4 ( shadowCoord.x >= 0.0, shadowCoord.x <= 1.0, shadowCoord.y >= 0.0, shadowCoord.y <= 1.0 );
		bool inFrustum = all( inFrustumVec );
		bvec2 frustumTestVec = bvec2( inFrustum, shadowCoord.z <= 1.0 );
		bool frustumTest = all( frustumTestVec );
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
		return shadow;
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
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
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
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`, Gd = `#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform mat4 spotShadowMatrix[ NUM_SPOT_LIGHT_SHADOWS ];
		varying vec4 vSpotShadowCoord[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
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
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`, kd = `#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SPOT_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0
		vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		vec4 shadowWorldPosition;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
		vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias, 0 );
		vSpotShadowCoord[ i ] = spotShadowMatrix[ i ] * shadowWorldPosition;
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
#endif`, Vd = `float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`, Wd = `#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`, qd = `#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	#ifdef BONE_TEXTURE
		uniform highp sampler2D boneTexture;
		uniform int boneTextureSize;
		mat4 getBoneMatrix( const in float i ) {
			float j = i * 4.0;
			float x = mod( j, float( boneTextureSize ) );
			float y = floor( j / float( boneTextureSize ) );
			float dx = 1.0 / float( boneTextureSize );
			float dy = 1.0 / float( boneTextureSize );
			y = dy * ( y + 0.5 );
			vec4 v1 = texture2D( boneTexture, vec2( dx * ( x + 0.5 ), y ) );
			vec4 v2 = texture2D( boneTexture, vec2( dx * ( x + 1.5 ), y ) );
			vec4 v3 = texture2D( boneTexture, vec2( dx * ( x + 2.5 ), y ) );
			vec4 v4 = texture2D( boneTexture, vec2( dx * ( x + 3.5 ), y ) );
			mat4 bone = mat4( v1, v2, v3, v4 );
			return bone;
		}
	#else
		uniform mat4 boneMatrices[ MAX_BONES ];
		mat4 getBoneMatrix( const in float i ) {
			mat4 bone = boneMatrices[ int(i) ];
			return bone;
		}
	#endif
#endif`, Xd = `#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`, Yd = `#ifdef USE_SKINNING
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
#endif`, Zd = `float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`, Jd = `#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`, jd = `#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`, $d = `#ifndef saturate
#define saturate(a) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return toneMappingExposure * color;
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 OptimizedCineonToneMapping( vec3 color ) {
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
vec3 CustomToneMapping( vec3 color ) { return color; }`, Qd = `#ifdef USE_TRANSMISSIONMAP
	totalTransmission *= texture2D( transmissionMap, vUv ).r;
#endif`, Kd = `#ifdef USE_TRANSMISSIONMAP
	uniform sampler2D transmissionMap;
#endif`, ef = `#if ( defined( USE_UV ) && ! defined( UVS_VERTEX_ONLY ) )
	varying vec2 vUv;
#endif`, tf = `#ifdef USE_UV
	#ifdef UVS_VERTEX_ONLY
		vec2 vUv;
	#else
		varying vec2 vUv;
	#endif
	uniform mat3 uvTransform;
#endif`, nf = `#ifdef USE_UV
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
#endif`, rf = `#if defined( USE_LIGHTMAP ) || defined( USE_AOMAP )
	varying vec2 vUv2;
#endif`, sf = `#if defined( USE_LIGHTMAP ) || defined( USE_AOMAP )
	attribute vec2 uv2;
	varying vec2 vUv2;
	uniform mat3 uv2Transform;
#endif`, of = `#if defined( USE_LIGHTMAP ) || defined( USE_AOMAP )
	vUv2 = ( uv2Transform * vec3( uv2, 1 ) ).xy;
#endif`, af = `#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP )
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`, lf = `uniform sampler2D t2D;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	gl_FragColor = mapTexelToLinear( texColor );
	#include <tonemapping_fragment>
	#include <encodings_fragment>
}`, cf = `varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`, hf = `#include <envmap_common_pars_fragment>
uniform float opacity;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	vec3 vReflect = vWorldDirection;
	#include <envmap_fragment>
	gl_FragColor = envColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <encodings_fragment>
}`, uf = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`, df = `#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#endif
}`, ff = `#include <common>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <skinbase_vertex>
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
}`, pf = `#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`, mf = `#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <skinbase_vertex>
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
}`, gf = `uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	vec4 texColor = texture2D( tEquirect, sampleUV );
	gl_FragColor = mapTexelToLinear( texColor );
	#include <tonemapping_fragment>
	#include <encodings_fragment>
}`, xf = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`, yf = `uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	gl_FragColor = vec4( outgoingLight, diffuseColor.a );
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`, vf = `uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <color_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`, _f = `uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <uv2_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
	
		vec4 lightMapTexel= texture2D( lightMap, vUv2 );
		reflectedLight.indirectDiffuse += lightMapTexelToLinear( lightMapTexel ).rgb * lightMapIntensity;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	gl_FragColor = vec4( outgoingLight, diffuseColor.a );
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`, wf = `#include <common>
#include <uv_pars_vertex>
#include <uv2_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <uv2_vertex>
	#include <color_vertex>
	#include <skinbase_vertex>
	#ifdef USE_ENVMAP
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`, bf = `uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
varying vec3 vLightFront;
varying vec3 vIndirectFront;
#ifdef DOUBLE_SIDED
	varying vec3 vLightBack;
	varying vec3 vIndirectBack;
#endif
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <uv2_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <fog_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <specularmap_fragment>
	#include <emissivemap_fragment>
	#ifdef DOUBLE_SIDED
		reflectedLight.indirectDiffuse += ( gl_FrontFacing ) ? vIndirectFront : vIndirectBack;
	#else
		reflectedLight.indirectDiffuse += vIndirectFront;
	#endif
	#include <lightmap_fragment>
	reflectedLight.indirectDiffuse *= BRDF_Diffuse_Lambert( diffuseColor.rgb );
	#ifdef DOUBLE_SIDED
		reflectedLight.directDiffuse = ( gl_FrontFacing ) ? vLightFront : vLightBack;
	#else
		reflectedLight.directDiffuse = vLightFront;
	#endif
	reflectedLight.directDiffuse *= BRDF_Diffuse_Lambert( diffuseColor.rgb ) * getShadowMask();
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	gl_FragColor = vec4( outgoingLight, diffuseColor.a );
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`, Mf = `#define LAMBERT
varying vec3 vLightFront;
varying vec3 vIndirectFront;
#ifdef DOUBLE_SIDED
	varying vec3 vLightBack;
	varying vec3 vIndirectBack;
#endif
#include <common>
#include <uv_pars_vertex>
#include <uv2_pars_vertex>
#include <envmap_pars_vertex>
#include <bsdfs>
#include <lights_pars_begin>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <uv2_vertex>
	#include <color_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <lights_lambert_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`, Sf = `#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <fog_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
		matcapColor = matcapTexelToLinear( matcapColor );
	#else
		vec4 matcapColor = vec4( 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	gl_FragColor = vec4( outgoingLight, diffuseColor.a );
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`, Ef = `#define MATCAP
varying vec3 vViewPosition;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#ifndef FLAT_SHADED
		vNormal = normalize( transformedNormal );
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`, Tf = `#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <uv2_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	gl_FragColor = vec4( outgoingLight, diffuseColor.a );
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`, Af = `#define TOON
varying vec3 vViewPosition;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <uv_pars_vertex>
#include <uv2_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <uv2_vertex>
	#include <color_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
#endif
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
}`, Lf = `#define PHONG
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
#include <uv2_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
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
	gl_FragColor = vec4( outgoingLight, diffuseColor.a );
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`, Rf = `#define PHONG
varying vec3 vViewPosition;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <uv_pars_vertex>
#include <uv2_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <uv2_vertex>
	#include <color_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
#endif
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
}`, Cf = `#define STANDARD
#ifdef PHYSICAL
	#define REFLECTIVITY
	#define CLEARCOAT
	#define TRANSMISSION
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef TRANSMISSION
	uniform float transmission;
#endif
#ifdef REFLECTIVITY
	uniform float reflectivity;
#endif
#ifdef CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheen;
#endif
varying vec3 vViewPosition;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <uv2_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <transmissionmap_pars_fragment>
#include <bsdfs>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <lights_physical_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#ifdef TRANSMISSION
		float totalTransmission = transmission;
	#endif
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <transmissionmap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#ifdef TRANSMISSION
		diffuseColor.a *= mix( saturate( 1. - totalTransmission + linearToRelativeLuminance( reflectedLight.directSpecular + reflectedLight.indirectSpecular ) ), 1.0, metalness );
	#endif
	gl_FragColor = vec4( outgoingLight, diffuseColor.a );
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`, Pf = `#define STANDARD
varying vec3 vViewPosition;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif
#include <common>
#include <uv_pars_vertex>
#include <uv2_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <uv2_vertex>
	#include <color_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif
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
}`, If = `#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( TANGENTSPACE_NORMALMAP )
	varying vec3 vViewPosition;
#endif
#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif
#include <packing>
#include <uv_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), opacity );
}`, Df = `#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( TANGENTSPACE_NORMALMAP )
	varying vec3 vViewPosition;
#endif
#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif
#include <common>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( TANGENTSPACE_NORMALMAP )
	vViewPosition = - mvPosition.xyz;
#endif
}`, Ff = `uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	outgoingLight = diffuseColor.rgb;
	gl_FragColor = vec4( outgoingLight, diffuseColor.a );
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`, Nf = `uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <color_vertex>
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
}`, Bf = `uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
}`, zf = `#include <common>
#include <fog_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <begin_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`, Of = `uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	outgoingLight = diffuseColor.rgb;
	gl_FragColor = vec4( outgoingLight, diffuseColor.a );
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
}`, Uf = `uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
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
}`, be = {
    alphamap_fragment: yu,
    alphamap_pars_fragment: vu,
    alphatest_fragment: _u,
    aomap_fragment: wu,
    aomap_pars_fragment: bu,
    begin_vertex: Mu,
    beginnormal_vertex: Su,
    bsdfs: Eu,
    bumpmap_pars_fragment: Tu,
    clipping_planes_fragment: Au,
    clipping_planes_pars_fragment: Lu,
    clipping_planes_pars_vertex: Ru,
    clipping_planes_vertex: Cu,
    color_fragment: Pu,
    color_pars_fragment: Iu,
    color_pars_vertex: Du,
    color_vertex: Fu,
    common: Nu,
    cube_uv_reflection_fragment: Bu,
    defaultnormal_vertex: zu,
    displacementmap_pars_vertex: Ou,
    displacementmap_vertex: Uu,
    emissivemap_fragment: Hu,
    emissivemap_pars_fragment: Gu,
    encodings_fragment: ku,
    encodings_pars_fragment: Vu,
    envmap_fragment: Wu,
    envmap_common_pars_fragment: qu,
    envmap_pars_fragment: Xu,
    envmap_pars_vertex: Yu,
    envmap_physical_pars_fragment: rd,
    envmap_vertex: Zu,
    fog_vertex: Ju,
    fog_pars_vertex: ju,
    fog_fragment: $u,
    fog_pars_fragment: Qu,
    gradientmap_pars_fragment: Ku,
    lightmap_fragment: ed,
    lightmap_pars_fragment: td,
    lights_lambert_vertex: nd,
    lights_pars_begin: id,
    lights_toon_fragment: sd,
    lights_toon_pars_fragment: od,
    lights_phong_fragment: ad,
    lights_phong_pars_fragment: ld,
    lights_physical_fragment: cd,
    lights_physical_pars_fragment: hd,
    lights_fragment_begin: ud,
    lights_fragment_maps: dd,
    lights_fragment_end: fd,
    logdepthbuf_fragment: pd,
    logdepthbuf_pars_fragment: md,
    logdepthbuf_pars_vertex: gd,
    logdepthbuf_vertex: xd,
    map_fragment: yd,
    map_pars_fragment: vd,
    map_particle_fragment: _d,
    map_particle_pars_fragment: wd,
    metalnessmap_fragment: bd,
    metalnessmap_pars_fragment: Md,
    morphnormal_vertex: Sd,
    morphtarget_pars_vertex: Ed,
    morphtarget_vertex: Td,
    normal_fragment_begin: Ad,
    normal_fragment_maps: Ld,
    normalmap_pars_fragment: Rd,
    clearcoat_normal_fragment_begin: Cd,
    clearcoat_normal_fragment_maps: Pd,
    clearcoat_pars_fragment: Id,
    packing: Dd,
    premultiplied_alpha_fragment: Fd,
    project_vertex: Nd,
    dithering_fragment: Bd,
    dithering_pars_fragment: zd,
    roughnessmap_fragment: Od,
    roughnessmap_pars_fragment: Ud,
    shadowmap_pars_fragment: Hd,
    shadowmap_pars_vertex: Gd,
    shadowmap_vertex: kd,
    shadowmask_pars_fragment: Vd,
    skinbase_vertex: Wd,
    skinning_pars_vertex: qd,
    skinning_vertex: Xd,
    skinnormal_vertex: Yd,
    specularmap_fragment: Zd,
    specularmap_pars_fragment: Jd,
    tonemapping_fragment: jd,
    tonemapping_pars_fragment: $d,
    transmissionmap_fragment: Qd,
    transmissionmap_pars_fragment: Kd,
    uv_pars_fragment: ef,
    uv_pars_vertex: tf,
    uv_vertex: nf,
    uv2_pars_fragment: rf,
    uv2_pars_vertex: sf,
    uv2_vertex: of,
    worldpos_vertex: af,
    background_frag: lf,
    background_vert: cf,
    cube_frag: hf,
    cube_vert: uf,
    depth_frag: df,
    depth_vert: ff,
    distanceRGBA_frag: pf,
    distanceRGBA_vert: mf,
    equirect_frag: gf,
    equirect_vert: xf,
    linedashed_frag: yf,
    linedashed_vert: vf,
    meshbasic_frag: _f,
    meshbasic_vert: wf,
    meshlambert_frag: bf,
    meshlambert_vert: Mf,
    meshmatcap_frag: Sf,
    meshmatcap_vert: Ef,
    meshtoon_frag: Tf,
    meshtoon_vert: Af,
    meshphong_frag: Lf,
    meshphong_vert: Rf,
    meshphysical_frag: Cf,
    meshphysical_vert: Pf,
    normal_frag: If,
    normal_vert: Df,
    points_frag: Ff,
    points_vert: Nf,
    shadow_frag: Bf,
    shadow_vert: zf,
    sprite_frag: Of,
    sprite_vert: Uf
  }, K = {
    common: {
      diffuse: { value: new oe(15658734) },
      opacity: { value: 1 },
      map: { value: null },
      uvTransform: { value: new Ze() },
      uv2Transform: { value: new Ze() },
      alphaMap: { value: null }
    },
    specularmap: {
      specularMap: { value: null }
    },
    envmap: {
      envMap: { value: null },
      flipEnvMap: { value: -1 },
      reflectivity: { value: 1 },
      refractionRatio: { value: 0.98 },
      maxMipLevel: { value: 0 }
    },
    aomap: {
      aoMap: { value: null },
      aoMapIntensity: { value: 1 }
    },
    lightmap: {
      lightMap: { value: null },
      lightMapIntensity: { value: 1 }
    },
    emissivemap: {
      emissiveMap: { value: null }
    },
    bumpmap: {
      bumpMap: { value: null },
      bumpScale: { value: 1 }
    },
    normalmap: {
      normalMap: { value: null },
      normalScale: { value: new X(1, 1) }
    },
    displacementmap: {
      displacementMap: { value: null },
      displacementScale: { value: 1 },
      displacementBias: { value: 0 }
    },
    roughnessmap: {
      roughnessMap: { value: null }
    },
    metalnessmap: {
      metalnessMap: { value: null }
    },
    gradientmap: {
      gradientMap: { value: null }
    },
    fog: {
      fogDensity: { value: 25e-5 },
      fogNear: { value: 1 },
      fogFar: { value: 2e3 },
      fogColor: { value: new oe(16777215) }
    },
    lights: {
      ambientLightColor: { value: [] },
      lightProbe: { value: [] },
      directionalLights: { value: [], properties: {
        direction: {},
        color: {}
      } },
      directionalLightShadows: { value: [], properties: {
        shadowBias: {},
        shadowNormalBias: {},
        shadowRadius: {},
        shadowMapSize: {}
      } },
      directionalShadowMap: { value: [] },
      directionalShadowMatrix: { value: [] },
      spotLights: { value: [], properties: {
        color: {},
        position: {},
        direction: {},
        distance: {},
        coneCos: {},
        penumbraCos: {},
        decay: {}
      } },
      spotLightShadows: { value: [], properties: {
        shadowBias: {},
        shadowNormalBias: {},
        shadowRadius: {},
        shadowMapSize: {}
      } },
      spotShadowMap: { value: [] },
      spotShadowMatrix: { value: [] },
      pointLights: { value: [], properties: {
        color: {},
        position: {},
        decay: {},
        distance: {}
      } },
      pointLightShadows: { value: [], properties: {
        shadowBias: {},
        shadowNormalBias: {},
        shadowRadius: {},
        shadowMapSize: {},
        shadowCameraNear: {},
        shadowCameraFar: {}
      } },
      pointShadowMap: { value: [] },
      pointShadowMatrix: { value: [] },
      hemisphereLights: { value: [], properties: {
        direction: {},
        skyColor: {},
        groundColor: {}
      } },
      // TODO (abelnation): RectAreaLight BRDF data needs to be moved from example to main src
      rectAreaLights: { value: [], properties: {
        color: {},
        position: {},
        width: {},
        height: {}
      } },
      ltc_1: { value: null },
      ltc_2: { value: null }
    },
    points: {
      diffuse: { value: new oe(15658734) },
      opacity: { value: 1 },
      size: { value: 1 },
      scale: { value: 1 },
      map: { value: null },
      alphaMap: { value: null },
      uvTransform: { value: new Ze() }
    },
    sprite: {
      diffuse: { value: new oe(15658734) },
      opacity: { value: 1 },
      center: { value: new X(0.5, 0.5) },
      rotation: { value: 0 },
      map: { value: null },
      alphaMap: { value: null },
      uvTransform: { value: new Ze() }
    }
  }, Rt = {
    basic: {
      uniforms: tt([
        K.common,
        K.specularmap,
        K.envmap,
        K.aomap,
        K.lightmap,
        K.fog
      ]),
      vertexShader: be.meshbasic_vert,
      fragmentShader: be.meshbasic_frag
    },
    lambert: {
      uniforms: tt([
        K.common,
        K.specularmap,
        K.envmap,
        K.aomap,
        K.lightmap,
        K.emissivemap,
        K.fog,
        K.lights,
        {
          emissive: { value: new oe(0) }
        }
      ]),
      vertexShader: be.meshlambert_vert,
      fragmentShader: be.meshlambert_frag
    },
    phong: {
      uniforms: tt([
        K.common,
        K.specularmap,
        K.envmap,
        K.aomap,
        K.lightmap,
        K.emissivemap,
        K.bumpmap,
        K.normalmap,
        K.displacementmap,
        K.fog,
        K.lights,
        {
          emissive: { value: new oe(0) },
          specular: { value: new oe(1118481) },
          shininess: { value: 30 }
        }
      ]),
      vertexShader: be.meshphong_vert,
      fragmentShader: be.meshphong_frag
    },
    standard: {
      uniforms: tt([
        K.common,
        K.envmap,
        K.aomap,
        K.lightmap,
        K.emissivemap,
        K.bumpmap,
        K.normalmap,
        K.displacementmap,
        K.roughnessmap,
        K.metalnessmap,
        K.fog,
        K.lights,
        {
          emissive: { value: new oe(0) },
          roughness: { value: 1 },
          metalness: { value: 0 },
          envMapIntensity: { value: 1 }
          // temporary
        }
      ]),
      vertexShader: be.meshphysical_vert,
      fragmentShader: be.meshphysical_frag
    },
    toon: {
      uniforms: tt([
        K.common,
        K.aomap,
        K.lightmap,
        K.emissivemap,
        K.bumpmap,
        K.normalmap,
        K.displacementmap,
        K.gradientmap,
        K.fog,
        K.lights,
        {
          emissive: { value: new oe(0) }
        }
      ]),
      vertexShader: be.meshtoon_vert,
      fragmentShader: be.meshtoon_frag
    },
    matcap: {
      uniforms: tt([
        K.common,
        K.bumpmap,
        K.normalmap,
        K.displacementmap,
        K.fog,
        {
          matcap: { value: null }
        }
      ]),
      vertexShader: be.meshmatcap_vert,
      fragmentShader: be.meshmatcap_frag
    },
    points: {
      uniforms: tt([
        K.points,
        K.fog
      ]),
      vertexShader: be.points_vert,
      fragmentShader: be.points_frag
    },
    dashed: {
      uniforms: tt([
        K.common,
        K.fog,
        {
          scale: { value: 1 },
          dashSize: { value: 1 },
          totalSize: { value: 2 }
        }
      ]),
      vertexShader: be.linedashed_vert,
      fragmentShader: be.linedashed_frag
    },
    depth: {
      uniforms: tt([
        K.common,
        K.displacementmap
      ]),
      vertexShader: be.depth_vert,
      fragmentShader: be.depth_frag
    },
    normal: {
      uniforms: tt([
        K.common,
        K.bumpmap,
        K.normalmap,
        K.displacementmap,
        {
          opacity: { value: 1 }
        }
      ]),
      vertexShader: be.normal_vert,
      fragmentShader: be.normal_frag
    },
    sprite: {
      uniforms: tt([
        K.sprite,
        K.fog
      ]),
      vertexShader: be.sprite_vert,
      fragmentShader: be.sprite_frag
    },
    background: {
      uniforms: {
        uvTransform: { value: new Ze() },
        t2D: { value: null }
      },
      vertexShader: be.background_vert,
      fragmentShader: be.background_frag
    },
    /* -------------------------------------------------------------------------
    //	Cube map shader
     ------------------------------------------------------------------------- */
    cube: {
      uniforms: tt([
        K.envmap,
        {
          opacity: { value: 1 }
        }
      ]),
      vertexShader: be.cube_vert,
      fragmentShader: be.cube_frag
    },
    equirect: {
      uniforms: {
        tEquirect: { value: null }
      },
      vertexShader: be.equirect_vert,
      fragmentShader: be.equirect_frag
    },
    distanceRGBA: {
      uniforms: tt([
        K.common,
        K.displacementmap,
        {
          referencePosition: { value: new b() },
          nearDistance: { value: 1 },
          farDistance: { value: 1e3 }
        }
      ]),
      vertexShader: be.distanceRGBA_vert,
      fragmentShader: be.distanceRGBA_frag
    },
    shadow: {
      uniforms: tt([
        K.lights,
        K.fog,
        {
          color: { value: new oe(0) },
          opacity: { value: 1 }
        }
      ]),
      vertexShader: be.shadow_vert,
      fragmentShader: be.shadow_frag
    }
  };
  Rt.physical = {
    uniforms: tt([
      Rt.standard.uniforms,
      {
        clearcoat: { value: 0 },
        clearcoatMap: { value: null },
        clearcoatRoughness: { value: 0 },
        clearcoatRoughnessMap: { value: null },
        clearcoatNormalScale: { value: new X(1, 1) },
        clearcoatNormalMap: { value: null },
        sheen: { value: new oe(0) },
        transmission: { value: 0 },
        transmissionMap: { value: null }
      }
    ]),
    vertexShader: be.meshphysical_vert,
    fragmentShader: be.meshphysical_frag
  };
  function Hf(r, e, t, n, i) {
    let s = new oe(0), o = 0, a, l, c = null, h = 0, u = null;
    function d(m, x, y, g) {
      let p = x.isScene === true ? x.background : null;
      p && p.isTexture && (p = e.get(p));
      let E = r.xr, S = E.getSession && E.getSession();
      S && S.environmentBlendMode === "additive" && (p = null), p === null ? f(s, o) : p && p.isColor && (f(p, 1), g = true), (r.autoClear || g) && r.clear(r.autoClearColor, r.autoClearDepth, r.autoClearStencil), p && (p.isCubeTexture || p.mapping === da) ? (l === void 0 && (l = new at(
        new Pi(1, 1, 1),
        new qt({
          name: "BackgroundCubeMaterial",
          uniforms: Yn(Rt.cube.uniforms),
          vertexShader: Rt.cube.vertexShader,
          fragmentShader: Rt.cube.fragmentShader,
          side: $e,
          depthTest: false,
          depthWrite: false,
          fog: false
        })
      ), l.geometry.deleteAttribute("normal"), l.geometry.deleteAttribute("uv"), l.onBeforeRender = function(T, v, C) {
        this.matrixWorld.copyPosition(C.matrixWorld);
      }, Object.defineProperty(l.material, "envMap", {
        get: function() {
          return this.uniforms.envMap.value;
        }
      }), n.update(l)), l.material.uniforms.envMap.value = p, l.material.uniforms.flipEnvMap.value = p.isCubeTexture && p._needsFlipEnvMap ? -1 : 1, (c !== p || h !== p.version || u !== r.toneMapping) && (l.material.needsUpdate = true, c = p, h = p.version, u = r.toneMapping), m.unshift(l, l.geometry, l.material, 0, 0, null)) : p && p.isTexture && (a === void 0 && (a = new at(
        new Fi(2, 2),
        new qt({
          name: "BackgroundMaterial",
          uniforms: Yn(Rt.background.uniforms),
          vertexShader: Rt.background.vertexShader,
          fragmentShader: Rt.background.fragmentShader,
          side: us,
          depthTest: false,
          depthWrite: false,
          fog: false
        })
      ), a.geometry.deleteAttribute("normal"), Object.defineProperty(a.material, "map", {
        get: function() {
          return this.uniforms.t2D.value;
        }
      }), n.update(a)), a.material.uniforms.t2D.value = p, p.matrixAutoUpdate === true && p.updateMatrix(), a.material.uniforms.uvTransform.value.copy(p.matrix), (c !== p || h !== p.version || u !== r.toneMapping) && (a.material.needsUpdate = true, c = p, h = p.version, u = r.toneMapping), m.unshift(a, a.geometry, a.material, 0, 0, null));
    }
    function f(m, x) {
      t.buffers.color.setClear(m.r, m.g, m.b, x, i);
    }
    return {
      getClearColor: function() {
        return s;
      },
      setClearColor: function(m, x = 1) {
        s.set(m), o = x, f(s, o);
      },
      getClearAlpha: function() {
        return o;
      },
      setClearAlpha: function(m) {
        o = m, f(s, o);
      },
      render: d
    };
  }
  function Gf(r, e, t, n) {
    let i = r.getParameter(34921), s = n.isWebGL2 ? null : e.get("OES_vertex_array_object"), o = n.isWebGL2 || s !== null, a = {}, l = x(null), c = l;
    function h(L, P, I, R, q) {
      let $ = false;
      if (o) {
        let Z = m(R, I, P);
        c !== Z && (c = Z, d(c.object)), $ = y(R, q), $ && g(R, q);
      } else {
        let Z = P.wireframe === true;
        (c.geometry !== R.id || c.program !== I.id || c.wireframe !== Z) && (c.geometry = R.id, c.program = I.id, c.wireframe = Z, $ = true);
      }
      L.isInstancedMesh === true && ($ = true), q !== null && t.update(q, 34963), $ && (C(L, P, I, R), q !== null && r.bindBuffer(34963, t.get(q).buffer));
    }
    function u() {
      return n.isWebGL2 ? r.createVertexArray() : s.createVertexArrayOES();
    }
    function d(L) {
      return n.isWebGL2 ? r.bindVertexArray(L) : s.bindVertexArrayOES(L);
    }
    function f(L) {
      return n.isWebGL2 ? r.deleteVertexArray(L) : s.deleteVertexArrayOES(L);
    }
    function m(L, P, I) {
      let R = I.wireframe === true, q = a[L.id];
      q === void 0 && (q = {}, a[L.id] = q);
      let $ = q[P.id];
      $ === void 0 && ($ = {}, q[P.id] = $);
      let Z = $[R];
      return Z === void 0 && (Z = x(u()), $[R] = Z), Z;
    }
    function x(L) {
      let P = [], I = [], R = [];
      for (let q = 0; q < i; q++)
        P[q] = 0, I[q] = 0, R[q] = 0;
      return {
        // for backward compatibility on non-VAO support browser
        geometry: null,
        program: null,
        wireframe: false,
        newAttributes: P,
        enabledAttributes: I,
        attributeDivisors: R,
        object: L,
        attributes: {},
        index: null
      };
    }
    function y(L, P) {
      let I = c.attributes, R = L.attributes, q = 0;
      for (let $ in R) {
        let Z = I[$], se = R[$];
        if (Z === void 0 || Z.attribute !== se || Z.data !== se.data) return true;
        q++;
      }
      return c.attributesNum !== q || c.index !== P;
    }
    function g(L, P) {
      let I = {}, R = L.attributes, q = 0;
      for (let $ in R) {
        let Z = R[$], se = {};
        se.attribute = Z, Z.data && (se.data = Z.data), I[$] = se, q++;
      }
      c.attributes = I, c.attributesNum = q, c.index = P;
    }
    function p() {
      let L = c.newAttributes;
      for (let P = 0, I = L.length; P < I; P++)
        L[P] = 0;
    }
    function E(L) {
      S(L, 0);
    }
    function S(L, P) {
      let I = c.newAttributes, R = c.enabledAttributes, q = c.attributeDivisors;
      I[L] = 1, R[L] === 0 && (r.enableVertexAttribArray(L), R[L] = 1), q[L] !== P && ((n.isWebGL2 ? r : e.get("ANGLE_instanced_arrays"))[n.isWebGL2 ? "vertexAttribDivisor" : "vertexAttribDivisorANGLE"](L, P), q[L] = P);
    }
    function T() {
      let L = c.newAttributes, P = c.enabledAttributes;
      for (let I = 0, R = P.length; I < R; I++)
        P[I] !== L[I] && (r.disableVertexAttribArray(I), P[I] = 0);
    }
    function v(L, P, I, R, q, $) {
      n.isWebGL2 === true && (I === 5124 || I === 5125) ? r.vertexAttribIPointer(L, P, I, q, $) : r.vertexAttribPointer(L, P, I, R, q, $);
    }
    function C(L, P, I, R) {
      if (n.isWebGL2 === false && (L.isInstancedMesh || R.isInstancedBufferGeometry) && e.get("ANGLE_instanced_arrays") === null)
        return;
      p();
      let q = R.attributes, $ = I.getAttributes(), Z = P.defaultAttributeValues;
      for (let se in $) {
        let re = $[se];
        if (re >= 0) {
          let ue = q[se];
          if (ue !== void 0) {
            let xe = ue.normalized, H = ue.itemSize, Ne = t.get(ue);
            if (Ne === void 0) continue;
            let Se = Ne.buffer, ye = Ne.type, de = Ne.bytesPerElement;
            if (ue.isInterleavedBufferAttribute) {
              let Te = ue.data, we = Te.stride, Me = ue.offset;
              Te && Te.isInstancedInterleavedBuffer ? (S(re, Te.meshPerAttribute), R._maxInstanceCount === void 0 && (R._maxInstanceCount = Te.meshPerAttribute * Te.count)) : E(re), r.bindBuffer(34962, Se), v(re, H, ye, xe, we * de, Me * de);
            } else
              ue.isInstancedBufferAttribute ? (S(re, ue.meshPerAttribute), R._maxInstanceCount === void 0 && (R._maxInstanceCount = ue.meshPerAttribute * ue.count)) : E(re), r.bindBuffer(34962, Se), v(re, H, ye, xe, 0, 0);
          } else if (se === "instanceMatrix") {
            let xe = t.get(L.instanceMatrix);
            if (xe === void 0) continue;
            let H = xe.buffer, Ne = xe.type;
            S(re + 0, 1), S(re + 1, 1), S(re + 2, 1), S(re + 3, 1), r.bindBuffer(34962, H), r.vertexAttribPointer(re + 0, 4, Ne, false, 64, 0), r.vertexAttribPointer(re + 1, 4, Ne, false, 64, 16), r.vertexAttribPointer(re + 2, 4, Ne, false, 64, 32), r.vertexAttribPointer(re + 3, 4, Ne, false, 64, 48);
          } else if (se === "instanceColor") {
            let xe = t.get(L.instanceColor);
            if (xe === void 0) continue;
            let H = xe.buffer, Ne = xe.type;
            S(re, 1), r.bindBuffer(34962, H), r.vertexAttribPointer(re, 3, Ne, false, 12, 0);
          } else if (Z !== void 0) {
            let xe = Z[se];
            if (xe !== void 0)
              switch (xe.length) {
                case 2:
                  r.vertexAttrib2fv(re, xe);
                  break;
                case 3:
                  r.vertexAttrib3fv(re, xe);
                  break;
                case 4:
                  r.vertexAttrib4fv(re, xe);
                  break;
                default:
                  r.vertexAttrib1fv(re, xe);
              }
          }
        }
      }
      T();
    }
    function F() {
      W();
      for (let L in a) {
        let P = a[L];
        for (let I in P) {
          let R = P[I];
          for (let q in R)
            f(R[q].object), delete R[q];
          delete P[I];
        }
        delete a[L];
      }
    }
    function B(L) {
      if (a[L.id] === void 0) return;
      let P = a[L.id];
      for (let I in P) {
        let R = P[I];
        for (let q in R)
          f(R[q].object), delete R[q];
        delete P[I];
      }
      delete a[L.id];
    }
    function z(L) {
      for (let P in a) {
        let I = a[P];
        if (I[L.id] === void 0) continue;
        let R = I[L.id];
        for (let q in R)
          f(R[q].object), delete R[q];
        delete I[L.id];
      }
    }
    function W() {
      U(), c !== l && (c = l, d(c.object));
    }
    function U() {
      l.geometry = null, l.program = null, l.wireframe = false;
    }
    return {
      setup: h,
      reset: W,
      resetDefaultState: U,
      dispose: F,
      releaseStatesOfGeometry: B,
      releaseStatesOfProgram: z,
      initAttributes: p,
      enableAttribute: E,
      disableUnusedAttributes: T
    };
  }
  function kf(r, e, t, n) {
    let i = n.isWebGL2, s;
    function o(c) {
      s = c;
    }
    function a(c, h) {
      r.drawArrays(s, c, h), t.update(h, s, 1);
    }
    function l(c, h, u) {
      if (u === 0) return;
      let d, f;
      if (i)
        d = r, f = "drawArraysInstanced";
      else if (d = e.get("ANGLE_instanced_arrays"), f = "drawArraysInstancedANGLE", d === null) {
        console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");
        return;
      }
      d[f](s, c, h, u), t.update(h, s, u);
    }
    this.setMode = o, this.render = a, this.renderInstances = l;
  }
  function Vf(r, e, t) {
    let n;
    function i() {
      if (n !== void 0) return n;
      if (e.has("EXT_texture_filter_anisotropic") === true) {
        let v = e.get("EXT_texture_filter_anisotropic");
        n = r.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT);
      } else
        n = 0;
      return n;
    }
    function s(v) {
      if (v === "highp") {
        if (r.getShaderPrecisionFormat(35633, 36338).precision > 0 && r.getShaderPrecisionFormat(35632, 36338).precision > 0)
          return "highp";
        v = "mediump";
      }
      return v === "mediump" && r.getShaderPrecisionFormat(35633, 36337).precision > 0 && r.getShaderPrecisionFormat(35632, 36337).precision > 0 ? "mediump" : "lowp";
    }
    let o = typeof WebGL2RenderingContext < "u" && r instanceof WebGL2RenderingContext || typeof WebGL2ComputeRenderingContext < "u" && r instanceof WebGL2ComputeRenderingContext, a = t.precision !== void 0 ? t.precision : "highp", l = s(a);
    l !== a && (console.warn("THREE.WebGLRenderer:", a, "not supported, using", l, "instead."), a = l);
    let c = t.logarithmicDepthBuffer === true, h = r.getParameter(34930), u = r.getParameter(35660), d = r.getParameter(3379), f = r.getParameter(34076), m = r.getParameter(34921), x = r.getParameter(36347), y = r.getParameter(36348), g = r.getParameter(36349), p = u > 0, E = o || e.has("OES_texture_float"), S = p && E, T = o ? r.getParameter(36183) : 0;
    return {
      isWebGL2: o,
      getMaxAnisotropy: i,
      getMaxPrecision: s,
      precision: a,
      logarithmicDepthBuffer: c,
      maxTextures: h,
      maxVertexTextures: u,
      maxTextureSize: d,
      maxCubemapSize: f,
      maxAttributes: m,
      maxVertexUniforms: x,
      maxVaryings: y,
      maxFragmentUniforms: g,
      vertexTextures: p,
      floatFragmentTextures: E,
      floatVertexTextures: S,
      maxSamples: T
    };
  }
  function Wf(r) {
    let e = this, t = null, n = 0, i = false, s = false, o = new gt(), a = new Ze(), l = { value: null, needsUpdate: false };
    this.uniform = l, this.numPlanes = 0, this.numIntersection = 0, this.init = function(u, d, f) {
      let m = u.length !== 0 || d || // enable state of previous frame - the clipping code has to
      // run another frame in order to reset the state:
      n !== 0 || i;
      return i = d, t = h(u, f, 0), n = u.length, m;
    }, this.beginShadows = function() {
      s = true, h(null);
    }, this.endShadows = function() {
      s = false, c();
    }, this.setState = function(u, d, f) {
      let m = u.clippingPlanes, x = u.clipIntersection, y = u.clipShadows, g = r.get(u);
      if (!i || m === null || m.length === 0 || s && !y)
        s ? h(null) : c();
      else {
        let p = s ? 0 : n, E = p * 4, S = g.clippingState || null;
        l.value = S, S = h(m, d, E, f);
        for (let T = 0; T !== E; ++T)
          S[T] = t[T];
        g.clippingState = S, this.numIntersection = x ? this.numPlanes : 0, this.numPlanes += p;
      }
    };
    function c() {
      l.value !== t && (l.value = t, l.needsUpdate = n > 0), e.numPlanes = n, e.numIntersection = 0;
    }
    function h(u, d, f, m) {
      let x = u !== null ? u.length : 0, y = null;
      if (x !== 0) {
        if (y = l.value, m !== true || y === null) {
          let g = f + x * 4, p = d.matrixWorldInverse;
          a.getNormalMatrix(p), (y === null || y.length < g) && (y = new Float32Array(g));
          for (let E = 0, S = f; E !== x; ++E, S += 4)
            o.copy(u[E]).applyMatrix4(p, a), o.normal.toArray(y, S), y[S + 3] = o.constant;
        }
        l.value = y, l.needsUpdate = true;
      }
      return e.numPlanes = x, e.numIntersection = 0, y;
    }
  }
  function qf(r) {
    let e = /* @__PURE__ */ new WeakMap();
    function t(o, a) {
      return a === Da ? o.mapping = ha : a === Fa && (o.mapping = ua), o;
    }
    function n(o) {
      if (o && o.isTexture) {
        let a = o.mapping;
        if (a === Da || a === Fa)
          if (e.has(o)) {
            let l = e.get(o).texture;
            return t(l, o.mapping);
          } else {
            let l = o.image;
            if (l && l.height > 0) {
              let c = r.getRenderTarget(), h = new Gr(l.height / 2);
              return h.fromEquirectangularTexture(r, o), e.set(o, h), r.setRenderTarget(c), o.addEventListener("dispose", i), t(h.texture, o.mapping);
            } else
              return null;
          }
      }
      return o;
    }
    function i(o) {
      let a = o.target;
      a.removeEventListener("dispose", i);
      let l = e.get(a);
      l !== void 0 && (e.delete(a), l.dispose());
    }
    function s() {
      e = /* @__PURE__ */ new WeakMap();
    }
    return {
      get: n,
      dispose: s
    };
  }
  function Xf(r) {
    let e = {};
    function t(n) {
      if (e[n] !== void 0)
        return e[n];
      let i;
      switch (n) {
        case "WEBGL_depth_texture":
          i = r.getExtension("WEBGL_depth_texture") || r.getExtension("MOZ_WEBGL_depth_texture") || r.getExtension("WEBKIT_WEBGL_depth_texture");
          break;
        case "EXT_texture_filter_anisotropic":
          i = r.getExtension("EXT_texture_filter_anisotropic") || r.getExtension("MOZ_EXT_texture_filter_anisotropic") || r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");
          break;
        case "WEBGL_compressed_texture_s3tc":
          i = r.getExtension("WEBGL_compressed_texture_s3tc") || r.getExtension("MOZ_WEBGL_compressed_texture_s3tc") || r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");
          break;
        case "WEBGL_compressed_texture_pvrtc":
          i = r.getExtension("WEBGL_compressed_texture_pvrtc") || r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");
          break;
        default:
          i = r.getExtension(n);
      }
      return e[n] = i, i;
    }
    return {
      has: function(n) {
        return t(n) !== null;
      },
      init: function(n) {
        n.isWebGL2 ? t("EXT_color_buffer_float") : (t("WEBGL_depth_texture"), t("OES_texture_float"), t("OES_texture_half_float"), t("OES_texture_half_float_linear"), t("OES_standard_derivatives"), t("OES_element_index_uint"), t("OES_vertex_array_object"), t("ANGLE_instanced_arrays")), t("OES_texture_float_linear"), t("EXT_color_buffer_half_float");
      },
      get: function(n) {
        let i = t(n);
        return i === null && console.warn("THREE.WebGLRenderer: " + n + " extension not supported."), i;
      }
    };
  }
  function Yf(r, e, t, n) {
    let i = {}, s = /* @__PURE__ */ new WeakMap();
    function o(u) {
      let d = u.target;
      d.index !== null && e.remove(d.index);
      for (let m in d.attributes)
        e.remove(d.attributes[m]);
      d.removeEventListener("dispose", o), delete i[d.id];
      let f = s.get(d);
      f && (e.remove(f), s.delete(d)), n.releaseStatesOfGeometry(d), d.isInstancedBufferGeometry === true && delete d._maxInstanceCount, t.memory.geometries--;
    }
    function a(u, d) {
      return i[d.id] === true || (d.addEventListener("dispose", o), i[d.id] = true, t.memory.geometries++), d;
    }
    function l(u) {
      let d = u.attributes;
      for (let m in d)
        e.update(d[m], 34962);
      let f = u.morphAttributes;
      for (let m in f) {
        let x = f[m];
        for (let y = 0, g = x.length; y < g; y++)
          e.update(x[y], 34962);
      }
    }
    function c(u) {
      let d = [], f = u.index, m = u.attributes.position, x = 0;
      if (f !== null) {
        let p = f.array;
        x = f.version;
        for (let E = 0, S = p.length; E < S; E += 3) {
          let T = p[E + 0], v = p[E + 1], C = p[E + 2];
          d.push(T, v, v, C, C, T);
        }
      } else {
        let p = m.array;
        x = m.version;
        for (let E = 0, S = p.length / 3 - 1; E < S; E += 3) {
          let T = E + 0, v = E + 1, C = E + 2;
          d.push(T, v, v, C, C, T);
        }
      }
      let y = new (rc(d) > 65535 ? Hr : Ur)(d, 1);
      y.version = x;
      let g = s.get(u);
      g && e.remove(g), s.set(u, y);
    }
    function h(u) {
      let d = s.get(u);
      if (d) {
        let f = u.index;
        f !== null && d.version < f.version && c(u);
      } else
        c(u);
      return s.get(u);
    }
    return {
      get: a,
      update: l,
      getWireframeAttribute: h
    };
  }
  function Zf(r, e, t, n) {
    let i = n.isWebGL2, s;
    function o(d) {
      s = d;
    }
    let a, l;
    function c(d) {
      a = d.type, l = d.bytesPerElement;
    }
    function h(d, f) {
      r.drawElements(s, f, a, d * l), t.update(f, s, 1);
    }
    function u(d, f, m) {
      if (m === 0) return;
      let x, y;
      if (i)
        x = r, y = "drawElementsInstanced";
      else if (x = e.get("ANGLE_instanced_arrays"), y = "drawElementsInstancedANGLE", x === null) {
        console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");
        return;
      }
      x[y](s, f, a, d * l, m), t.update(f, s, m);
    }
    this.setMode = o, this.setIndex = c, this.render = h, this.renderInstances = u;
  }
  function Jf(r) {
    let e = {
      geometries: 0,
      textures: 0
    }, t = {
      frame: 0,
      calls: 0,
      triangles: 0,
      points: 0,
      lines: 0
    };
    function n(s, o, a) {
      switch (t.calls++, o) {
        case 4:
          t.triangles += a * (s / 3);
          break;
        case 1:
          t.lines += a * (s / 2);
          break;
        case 3:
          t.lines += a * (s - 1);
          break;
        case 2:
          t.lines += a * s;
          break;
        case 0:
          t.points += a * s;
          break;
        default:
          console.error("THREE.WebGLInfo: Unknown draw mode:", o);
          break;
      }
    }
    function i() {
      t.frame++, t.calls = 0, t.triangles = 0, t.points = 0, t.lines = 0;
    }
    return {
      memory: e,
      render: t,
      programs: null,
      autoReset: true,
      reset: i,
      update: n
    };
  }
  function jf(r, e) {
    return r[0] - e[0];
  }
  function $f(r, e) {
    return Math.abs(e[1]) - Math.abs(r[1]);
  }
  function Qf(r) {
    let e = {}, t = new Float32Array(8), n = [];
    for (let s = 0; s < 8; s++)
      n[s] = [s, 0];
    function i(s, o, a, l) {
      let c = s.morphTargetInfluences, h = c === void 0 ? 0 : c.length, u = e[o.id];
      if (u === void 0) {
        u = [];
        for (let y = 0; y < h; y++)
          u[y] = [y, 0];
        e[o.id] = u;
      }
      for (let y = 0; y < h; y++) {
        let g = u[y];
        g[0] = y, g[1] = c[y];
      }
      u.sort($f);
      for (let y = 0; y < 8; y++)
        y < h && u[y][1] ? (n[y][0] = u[y][0], n[y][1] = u[y][1]) : (n[y][0] = Number.MAX_SAFE_INTEGER, n[y][1] = 0);
      n.sort(jf);
      let d = a.morphTargets && o.morphAttributes.position, f = a.morphNormals && o.morphAttributes.normal, m = 0;
      for (let y = 0; y < 8; y++) {
        let g = n[y], p = g[0], E = g[1];
        p !== Number.MAX_SAFE_INTEGER && E ? (d && o.getAttribute("morphTarget" + y) !== d[p] && o.setAttribute("morphTarget" + y, d[p]), f && o.getAttribute("morphNormal" + y) !== f[p] && o.setAttribute("morphNormal" + y, f[p]), t[y] = E, m += E) : (d && o.hasAttribute("morphTarget" + y) === true && o.deleteAttribute("morphTarget" + y), f && o.hasAttribute("morphNormal" + y) === true && o.deleteAttribute("morphNormal" + y), t[y] = 0);
      }
      let x = o.morphTargetsRelative ? 1 : 1 - m;
      l.getUniforms().setValue(r, "morphTargetBaseInfluence", x), l.getUniforms().setValue(r, "morphTargetInfluences", t);
    }
    return {
      update: i
    };
  }
  function Kf(r, e, t, n) {
    let i = /* @__PURE__ */ new WeakMap();
    function s(l) {
      let c = n.render.frame, h = l.geometry, u = e.get(l, h);
      return i.get(u) !== c && (e.update(u), i.set(u, c)), l.isInstancedMesh && (l.hasEventListener("dispose", a) === false && l.addEventListener("dispose", a), t.update(l.instanceMatrix, 34962), l.instanceColor !== null && t.update(l.instanceColor, 34962)), u;
    }
    function o() {
      i = /* @__PURE__ */ new WeakMap();
    }
    function a(l) {
      let c = l.target;
      c.removeEventListener("dispose", a), t.remove(c.instanceMatrix), c.instanceColor !== null && t.remove(c.instanceColor);
    }
    return {
      update: s,
      dispose: o
    };
  }
  var Vr = class extends it {
    constructor(e = null, t = 1, n = 1, i = 1) {
      super(null), this.image = { data: e, width: t, height: n, depth: i }, this.magFilter = ot, this.minFilter = ot, this.wrapR = mt, this.generateMipmaps = false, this.flipY = false, this.unpackAlignment = 1, this.needsUpdate = true;
    }
  };
  Vr.prototype.isDataTexture2DArray = true;
  var Wr = class extends it {
    constructor(e = null, t = 1, n = 1, i = 1) {
      super(null), this.image = { data: e, width: t, height: n, depth: i }, this.magFilter = ot, this.minFilter = ot, this.wrapR = mt, this.generateMipmaps = false, this.flipY = false, this.unpackAlignment = 1, this.needsUpdate = true;
    }
  };
  Wr.prototype.isDataTexture3D = true;
  var oc = new it(), ep = new Vr(), tp = new Wr(), ac = new Zn(), ol = [], al = [], ll = new Float32Array(16), cl = new Float32Array(9), hl = new Float32Array(4);
  function ai(r, e, t) {
    let n = r[0];
    if (n <= 0 || n > 0) return r;
    let i = e * t, s = ol[i];
    if (s === void 0 && (s = new Float32Array(i), ol[i] = s), e !== 0) {
      n.toArray(s, 0);
      for (let o = 1, a = 0; o !== e; ++o)
        a += t, r[o].toArray(s, a);
    }
    return s;
  }
  function lt(r, e) {
    if (r.length !== e.length) return false;
    for (let t = 0, n = r.length; t < n; t++)
      if (r[t] !== e[t]) return false;
    return true;
  }
  function rt(r, e) {
    for (let t = 0, n = e.length; t < n; t++)
      r[t] = e[t];
  }
  function lc(r, e) {
    let t = al[e];
    t === void 0 && (t = new Int32Array(e), al[e] = t);
    for (let n = 0; n !== e; ++n)
      t[n] = r.allocateTextureUnit();
    return t;
  }
  function np(r, e) {
    let t = this.cache;
    t[0] !== e && (r.uniform1f(this.addr, e), t[0] = e);
  }
  function ip(r, e) {
    let t = this.cache;
    if (e.x !== void 0)
      (t[0] !== e.x || t[1] !== e.y) && (r.uniform2f(this.addr, e.x, e.y), t[0] = e.x, t[1] = e.y);
    else {
      if (lt(t, e)) return;
      r.uniform2fv(this.addr, e), rt(t, e);
    }
  }
  function rp(r, e) {
    let t = this.cache;
    if (e.x !== void 0)
      (t[0] !== e.x || t[1] !== e.y || t[2] !== e.z) && (r.uniform3f(this.addr, e.x, e.y, e.z), t[0] = e.x, t[1] = e.y, t[2] = e.z);
    else if (e.r !== void 0)
      (t[0] !== e.r || t[1] !== e.g || t[2] !== e.b) && (r.uniform3f(this.addr, e.r, e.g, e.b), t[0] = e.r, t[1] = e.g, t[2] = e.b);
    else {
      if (lt(t, e)) return;
      r.uniform3fv(this.addr, e), rt(t, e);
    }
  }
  function sp(r, e) {
    let t = this.cache;
    if (e.x !== void 0)
      (t[0] !== e.x || t[1] !== e.y || t[2] !== e.z || t[3] !== e.w) && (r.uniform4f(this.addr, e.x, e.y, e.z, e.w), t[0] = e.x, t[1] = e.y, t[2] = e.z, t[3] = e.w);
    else {
      if (lt(t, e)) return;
      r.uniform4fv(this.addr, e), rt(t, e);
    }
  }
  function op(r, e) {
    let t = this.cache, n = e.elements;
    if (n === void 0) {
      if (lt(t, e)) return;
      r.uniformMatrix2fv(this.addr, false, e), rt(t, e);
    } else {
      if (lt(t, n)) return;
      hl.set(n), r.uniformMatrix2fv(this.addr, false, hl), rt(t, n);
    }
  }
  function ap(r, e) {
    let t = this.cache, n = e.elements;
    if (n === void 0) {
      if (lt(t, e)) return;
      r.uniformMatrix3fv(this.addr, false, e), rt(t, e);
    } else {
      if (lt(t, n)) return;
      cl.set(n), r.uniformMatrix3fv(this.addr, false, cl), rt(t, n);
    }
  }
  function lp(r, e) {
    let t = this.cache, n = e.elements;
    if (n === void 0) {
      if (lt(t, e)) return;
      r.uniformMatrix4fv(this.addr, false, e), rt(t, e);
    } else {
      if (lt(t, n)) return;
      ll.set(n), r.uniformMatrix4fv(this.addr, false, ll), rt(t, n);
    }
  }
  function cp(r, e) {
    let t = this.cache;
    t[0] !== e && (r.uniform1i(this.addr, e), t[0] = e);
  }
  function hp(r, e) {
    let t = this.cache;
    lt(t, e) || (r.uniform2iv(this.addr, e), rt(t, e));
  }
  function up(r, e) {
    let t = this.cache;
    lt(t, e) || (r.uniform3iv(this.addr, e), rt(t, e));
  }
  function dp(r, e) {
    let t = this.cache;
    lt(t, e) || (r.uniform4iv(this.addr, e), rt(t, e));
  }
  function fp(r, e) {
    let t = this.cache;
    t[0] !== e && (r.uniform1ui(this.addr, e), t[0] = e);
  }
  function pp(r, e) {
    let t = this.cache;
    lt(t, e) || (r.uniform2uiv(this.addr, e), rt(t, e));
  }
  function mp(r, e) {
    let t = this.cache;
    lt(t, e) || (r.uniform3uiv(this.addr, e), rt(t, e));
  }
  function gp(r, e) {
    let t = this.cache;
    lt(t, e) || (r.uniform4uiv(this.addr, e), rt(t, e));
  }
  function xp(r, e, t) {
    let n = this.cache, i = t.allocateTextureUnit();
    n[0] !== i && (r.uniform1i(this.addr, i), n[0] = i), t.safeSetTexture2D(e || oc, i);
  }
  function yp(r, e, t) {
    let n = this.cache, i = t.allocateTextureUnit();
    n[0] !== i && (r.uniform1i(this.addr, i), n[0] = i), t.setTexture3D(e || tp, i);
  }
  function vp(r, e, t) {
    let n = this.cache, i = t.allocateTextureUnit();
    n[0] !== i && (r.uniform1i(this.addr, i), n[0] = i), t.safeSetTextureCube(e || ac, i);
  }
  function _p(r, e, t) {
    let n = this.cache, i = t.allocateTextureUnit();
    n[0] !== i && (r.uniform1i(this.addr, i), n[0] = i), t.setTexture2DArray(e || ep, i);
  }
  function wp(r) {
    switch (r) {
      case 5126:
        return np;
      // FLOAT
      case 35664:
        return ip;
      // _VEC2
      case 35665:
        return rp;
      // _VEC3
      case 35666:
        return sp;
      // _VEC4
      case 35674:
        return op;
      // _MAT2
      case 35675:
        return ap;
      // _MAT3
      case 35676:
        return lp;
      // _MAT4
      case 5124:
      case 35670:
        return cp;
      // INT, BOOL
      case 35667:
      case 35671:
        return hp;
      // _VEC2
      case 35668:
      case 35672:
        return up;
      // _VEC3
      case 35669:
      case 35673:
        return dp;
      // _VEC4
      case 5125:
        return fp;
      // UINT
      case 36294:
        return pp;
      // _VEC2
      case 36295:
        return mp;
      // _VEC3
      case 36296:
        return gp;
      // _VEC4
      case 35678:
      // SAMPLER_2D
      case 36198:
      // SAMPLER_EXTERNAL_OES
      case 36298:
      // INT_SAMPLER_2D
      case 36306:
      // UNSIGNED_INT_SAMPLER_2D
      case 35682:
        return xp;
      case 35679:
      // SAMPLER_3D
      case 36299:
      // INT_SAMPLER_3D
      case 36307:
        return yp;
      case 35680:
      // SAMPLER_CUBE
      case 36300:
      // INT_SAMPLER_CUBE
      case 36308:
      // UNSIGNED_INT_SAMPLER_CUBE
      case 36293:
        return vp;
      case 36289:
      // SAMPLER_2D_ARRAY
      case 36303:
      // INT_SAMPLER_2D_ARRAY
      case 36311:
      // UNSIGNED_INT_SAMPLER_2D_ARRAY
      case 36292:
        return _p;
    }
  }
  function bp(r, e) {
    r.uniform1fv(this.addr, e);
  }
  function Mp(r, e) {
    let t = ai(e, this.size, 2);
    r.uniform2fv(this.addr, t);
  }
  function Sp(r, e) {
    let t = ai(e, this.size, 3);
    r.uniform3fv(this.addr, t);
  }
  function Ep(r, e) {
    let t = ai(e, this.size, 4);
    r.uniform4fv(this.addr, t);
  }
  function Tp(r, e) {
    let t = ai(e, this.size, 4);
    r.uniformMatrix2fv(this.addr, false, t);
  }
  function Ap(r, e) {
    let t = ai(e, this.size, 9);
    r.uniformMatrix3fv(this.addr, false, t);
  }
  function Lp(r, e) {
    let t = ai(e, this.size, 16);
    r.uniformMatrix4fv(this.addr, false, t);
  }
  function Rp(r, e) {
    r.uniform1iv(this.addr, e);
  }
  function Cp(r, e) {
    r.uniform2iv(this.addr, e);
  }
  function Pp(r, e) {
    r.uniform3iv(this.addr, e);
  }
  function Ip(r, e) {
    r.uniform4iv(this.addr, e);
  }
  function Dp(r, e) {
    r.uniform1uiv(this.addr, e);
  }
  function Fp(r, e) {
    r.uniform2uiv(this.addr, e);
  }
  function Np(r, e) {
    r.uniform3uiv(this.addr, e);
  }
  function Bp(r, e) {
    r.uniform4uiv(this.addr, e);
  }
  function zp(r, e, t) {
    let n = e.length, i = lc(t, n);
    r.uniform1iv(this.addr, i);
    for (let s = 0; s !== n; ++s)
      t.safeSetTexture2D(e[s] || oc, i[s]);
  }
  function Op(r, e, t) {
    let n = e.length, i = lc(t, n);
    r.uniform1iv(this.addr, i);
    for (let s = 0; s !== n; ++s)
      t.safeSetTextureCube(e[s] || ac, i[s]);
  }
  function Up(r) {
    switch (r) {
      case 5126:
        return bp;
      // FLOAT
      case 35664:
        return Mp;
      // _VEC2
      case 35665:
        return Sp;
      // _VEC3
      case 35666:
        return Ep;
      // _VEC4
      case 35674:
        return Tp;
      // _MAT2
      case 35675:
        return Ap;
      // _MAT3
      case 35676:
        return Lp;
      // _MAT4
      case 5124:
      case 35670:
        return Rp;
      // INT, BOOL
      case 35667:
      case 35671:
        return Cp;
      // _VEC2
      case 35668:
      case 35672:
        return Pp;
      // _VEC3
      case 35669:
      case 35673:
        return Ip;
      // _VEC4
      case 5125:
        return Dp;
      // UINT
      case 36294:
        return Fp;
      // _VEC2
      case 36295:
        return Np;
      // _VEC3
      case 36296:
        return Bp;
      // _VEC4
      case 35678:
      // SAMPLER_2D
      case 36198:
      // SAMPLER_EXTERNAL_OES
      case 36298:
      // INT_SAMPLER_2D
      case 36306:
      // UNSIGNED_INT_SAMPLER_2D
      case 35682:
        return zp;
      case 35680:
      // SAMPLER_CUBE
      case 36300:
      // INT_SAMPLER_CUBE
      case 36308:
      // UNSIGNED_INT_SAMPLER_CUBE
      case 36293:
        return Op;
    }
  }
  function Hp(r, e, t) {
    this.id = r, this.addr = t, this.cache = [], this.setValue = wp(e.type);
  }
  function cc(r, e, t) {
    this.id = r, this.addr = t, this.cache = [], this.size = e.size, this.setValue = Up(e.type);
  }
  cc.prototype.updateCache = function(r) {
    let e = this.cache;
    r instanceof Float32Array && e.length !== r.length && (this.cache = new Float32Array(r.length)), rt(e, r);
  };
  function hc(r) {
    this.id = r, this.seq = [], this.map = {};
  }
  hc.prototype.setValue = function(r, e, t) {
    let n = this.seq;
    for (let i = 0, s = n.length; i !== s; ++i) {
      let o = n[i];
      o.setValue(r, e[o.id], t);
    }
  };
  var Vs = /(\w+)(\])?(\[|\.)?/g;
  function ul(r, e) {
    r.seq.push(e), r.map[e.id] = e;
  }
  function Gp(r, e, t) {
    let n = r.name, i = n.length;
    for (Vs.lastIndex = 0; ; ) {
      let s = Vs.exec(n), o = Vs.lastIndex, a = s[1], l = s[2] === "]", c = s[3];
      if (l && (a = a | 0), c === void 0 || c === "[" && o + 2 === i) {
        ul(t, c === void 0 ? new Hp(a, r, e) : new cc(a, r, e));
        break;
      } else {
        let u = t.map[a];
        u === void 0 && (u = new hc(a), ul(t, u)), t = u;
      }
    }
  }
  function tn(r, e) {
    this.seq = [], this.map = {};
    let t = r.getProgramParameter(e, 35718);
    for (let n = 0; n < t; ++n) {
      let i = r.getActiveUniform(e, n), s = r.getUniformLocation(e, i.name);
      Gp(i, s, this);
    }
  }
  tn.prototype.setValue = function(r, e, t, n) {
    let i = this.map[e];
    i !== void 0 && i.setValue(r, t, n);
  };
  tn.prototype.setOptional = function(r, e, t) {
    let n = e[t];
    n !== void 0 && this.setValue(r, t, n);
  };
  tn.upload = function(r, e, t, n) {
    for (let i = 0, s = e.length; i !== s; ++i) {
      let o = e[i], a = t[o.id];
      a.needsUpdate !== false && o.setValue(r, a.value, n);
    }
  };
  tn.seqWithValue = function(r, e) {
    let t = [];
    for (let n = 0, i = r.length; n !== i; ++n) {
      let s = r[n];
      s.id in e && t.push(s);
    }
    return t;
  };
  function dl(r, e, t) {
    let n = r.createShader(e);
    return r.shaderSource(n, t), r.compileShader(n), n;
  }
  var kp = 0;
  function Vp(r) {
    let e = r.split(`
`);
    for (let t = 0; t < e.length; t++)
      e[t] = t + 1 + ": " + e[t];
    return e.join(`
`);
  }
  function uc(r) {
    switch (r) {
      case si:
        return ["Linear", "( value )"];
      case Qi:
        return ["sRGB", "( value )"];
      case Kl:
        return ["RGBE", "( value )"];
      case ec:
        return ["RGBM", "( value, 7.0 )"];
      case tc:
        return ["RGBM", "( value, 16.0 )"];
      case nc:
        return ["RGBD", "( value, 256.0 )"];
      case Ql:
        return ["Gamma", "( value, float( GAMMA_FACTOR ) )"];
      case Zh:
        return ["LogLuv", "( value )"];
      default:
        return console.warn("THREE.WebGLProgram: Unsupported encoding:", r), ["Linear", "( value )"];
    }
  }
  function fl(r, e, t) {
    let n = r.getShaderParameter(e, 35713), i = r.getShaderInfoLog(e).trim();
    if (n && i === "") return "";
    let s = r.getShaderSource(e);
    return "THREE.WebGLShader: gl.getShaderInfoLog() " + t + `
` + i + Vp(s);
  }
  function di(r, e) {
    let t = uc(e);
    return "vec4 " + r + "( vec4 value ) { return " + t[0] + "ToLinear" + t[1] + "; }";
  }
  function Wp(r, e) {
    let t = uc(e);
    return "vec4 " + r + "( vec4 value ) { return LinearTo" + t[0] + t[1] + "; }";
  }
  function qp(r, e) {
    let t;
    switch (e) {
      case Yc:
        t = "Linear";
        break;
      case Zc:
        t = "Reinhard";
        break;
      case Jc:
        t = "OptimizedCineon";
        break;
      case jc:
        t = "ACESFilmic";
        break;
      case $c:
        t = "Custom";
        break;
      default:
        console.warn("THREE.WebGLProgram: Unsupported toneMapping:", e), t = "Linear";
    }
    return "vec3 " + r + "( vec3 color ) { return " + t + "ToneMapping( color ); }";
  }
  function Xp(r) {
    return [
      r.extensionDerivatives || r.envMapCubeUV || r.bumpMap || r.tangentSpaceNormalMap || r.clearcoatNormalMap || r.flatShading || r.shaderID === "physical" ? "#extension GL_OES_standard_derivatives : enable" : "",
      (r.extensionFragDepth || r.logarithmicDepthBuffer) && r.rendererExtensionFragDepth ? "#extension GL_EXT_frag_depth : enable" : "",
      r.extensionDrawBuffers && r.rendererExtensionDrawBuffers ? "#extension GL_EXT_draw_buffers : require" : "",
      (r.extensionShaderTextureLOD || r.envMap) && r.rendererExtensionShaderTextureLod ? "#extension GL_EXT_shader_texture_lod : enable" : ""
    ].filter(vi).join(`
`);
  }
  function Yp(r) {
    let e = [];
    for (let t in r) {
      let n = r[t];
      n !== false && e.push("#define " + t + " " + n);
    }
    return e.join(`
`);
  }
  function Zp(r, e) {
    let t = {}, n = r.getProgramParameter(e, 35721);
    for (let i = 0; i < n; i++) {
      let o = r.getActiveAttrib(e, i).name;
      t[o] = r.getAttribLocation(e, o);
    }
    return t;
  }
  function vi(r) {
    return r !== "";
  }
  function pl(r, e) {
    return r.replace(/NUM_DIR_LIGHTS/g, e.numDirLights).replace(/NUM_SPOT_LIGHTS/g, e.numSpotLights).replace(/NUM_RECT_AREA_LIGHTS/g, e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g, e.numPointLights).replace(/NUM_HEMI_LIGHTS/g, e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g, e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS/g, e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g, e.numPointLightShadows);
  }
  function ml(r, e) {
    return r.replace(/NUM_CLIPPING_PLANES/g, e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g, e.numClippingPlanes - e.numClipIntersection);
  }
  var Jp = /^[ \t]*#include +<([\w\d./]+)>/gm;
  function no(r) {
    return r.replace(Jp, jp);
  }
  function jp(r, e) {
    let t = be[e];
    if (t === void 0)
      throw new Error("Can not resolve #include <" + e + ">");
    return no(t);
  }
  var $p = /#pragma unroll_loop[\s]+?for \( int i \= (\d+)\; i < (\d+)\; i \+\+ \) \{([\s\S]+?)(?=\})\}/g, Qp = /#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;
  function gl(r) {
    return r.replace(Qp, dc).replace($p, Kp);
  }
  function Kp(r, e, t, n) {
    return console.warn("WebGLProgram: #pragma unroll_loop shader syntax is deprecated. Please use #pragma unroll_loop_start syntax instead."), dc(r, e, t, n);
  }
  function dc(r, e, t, n) {
    let i = "";
    for (let s = parseInt(e); s < parseInt(t); s++)
      i += n.replace(/\[\s*i\s*\]/g, "[ " + s + " ]").replace(/UNROLLED_LOOP_INDEX/g, s);
    return i;
  }
  function xl(r) {
    let e = "precision " + r.precision + ` float;
precision ` + r.precision + " int;";
    return r.precision === "highp" ? e += `
#define HIGH_PRECISION` : r.precision === "mediump" ? e += `
#define MEDIUM_PRECISION` : r.precision === "lowp" && (e += `
#define LOW_PRECISION`), e;
  }
  function em(r) {
    let e = "SHADOWMAP_TYPE_BASIC";
    return r.shadowMapType === Xl ? e = "SHADOWMAP_TYPE_PCF" : r.shadowMapType === ca ? e = "SHADOWMAP_TYPE_PCF_SOFT" : r.shadowMapType === yi && (e = "SHADOWMAP_TYPE_VSM"), e;
  }
  function tm(r) {
    let e = "ENVMAP_TYPE_CUBE";
    if (r.envMap)
      switch (r.envMapMode) {
        case ha:
        case ua:
          e = "ENVMAP_TYPE_CUBE";
          break;
        case da:
        case fa:
          e = "ENVMAP_TYPE_CUBE_UV";
          break;
      }
    return e;
  }
  function nm(r) {
    let e = "ENVMAP_MODE_REFLECTION";
    if (r.envMap)
      switch (r.envMapMode) {
        case ua:
        case fa:
          e = "ENVMAP_MODE_REFRACTION";
          break;
      }
    return e;
  }
  function im(r) {
    let e = "ENVMAP_BLENDING_NONE";
    if (r.envMap)
      switch (r.combine) {
        case ds:
          e = "ENVMAP_BLENDING_MULTIPLY";
          break;
        case qc:
          e = "ENVMAP_BLENDING_MIX";
          break;
        case Xc:
          e = "ENVMAP_BLENDING_ADD";
          break;
      }
    return e;
  }
  function rm(r, e, t, n) {
    let i = r.getContext(), s = t.defines, o = t.vertexShader, a = t.fragmentShader, l = em(t), c = tm(t), h = nm(t), u = im(t), d = r.gammaFactor > 0 ? r.gammaFactor : 1, f = t.isWebGL2 ? "" : Xp(t), m = Yp(s), x = i.createProgram(), y, g, p = t.glslVersion ? "#version " + t.glslVersion + `
` : "";
    t.isRawShaderMaterial ? (y = [
      m
    ].filter(vi).join(`
`), y.length > 0 && (y += `
`), g = [
      f,
      m
    ].filter(vi).join(`
`), g.length > 0 && (g += `
`)) : (y = [
      xl(t),
      "#define SHADER_NAME " + t.shaderName,
      m,
      t.instancing ? "#define USE_INSTANCING" : "",
      t.instancingColor ? "#define USE_INSTANCING_COLOR" : "",
      t.supportsVertexTextures ? "#define VERTEX_TEXTURES" : "",
      "#define GAMMA_FACTOR " + d,
      "#define MAX_BONES " + t.maxBones,
      t.useFog && t.fog ? "#define USE_FOG" : "",
      t.useFog && t.fogExp2 ? "#define FOG_EXP2" : "",
      t.map ? "#define USE_MAP" : "",
      t.envMap ? "#define USE_ENVMAP" : "",
      t.envMap ? "#define " + h : "",
      t.lightMap ? "#define USE_LIGHTMAP" : "",
      t.aoMap ? "#define USE_AOMAP" : "",
      t.emissiveMap ? "#define USE_EMISSIVEMAP" : "",
      t.bumpMap ? "#define USE_BUMPMAP" : "",
      t.normalMap ? "#define USE_NORMALMAP" : "",
      t.normalMap && t.objectSpaceNormalMap ? "#define OBJECTSPACE_NORMALMAP" : "",
      t.normalMap && t.tangentSpaceNormalMap ? "#define TANGENTSPACE_NORMALMAP" : "",
      t.clearcoatMap ? "#define USE_CLEARCOATMAP" : "",
      t.clearcoatRoughnessMap ? "#define USE_CLEARCOAT_ROUGHNESSMAP" : "",
      t.clearcoatNormalMap ? "#define USE_CLEARCOAT_NORMALMAP" : "",
      t.displacementMap && t.supportsVertexTextures ? "#define USE_DISPLACEMENTMAP" : "",
      t.specularMap ? "#define USE_SPECULARMAP" : "",
      t.roughnessMap ? "#define USE_ROUGHNESSMAP" : "",
      t.metalnessMap ? "#define USE_METALNESSMAP" : "",
      t.alphaMap ? "#define USE_ALPHAMAP" : "",
      t.transmissionMap ? "#define USE_TRANSMISSIONMAP" : "",
      t.vertexTangents ? "#define USE_TANGENT" : "",
      t.vertexColors ? "#define USE_COLOR" : "",
      t.vertexAlphas ? "#define USE_COLOR_ALPHA" : "",
      t.vertexUvs ? "#define USE_UV" : "",
      t.uvsVertexOnly ? "#define UVS_VERTEX_ONLY" : "",
      t.flatShading ? "#define FLAT_SHADED" : "",
      t.skinning ? "#define USE_SKINNING" : "",
      t.useVertexTexture ? "#define BONE_TEXTURE" : "",
      t.morphTargets ? "#define USE_MORPHTARGETS" : "",
      t.morphNormals && t.flatShading === false ? "#define USE_MORPHNORMALS" : "",
      t.doubleSided ? "#define DOUBLE_SIDED" : "",
      t.flipSided ? "#define FLIP_SIDED" : "",
      t.shadowMapEnabled ? "#define USE_SHADOWMAP" : "",
      t.shadowMapEnabled ? "#define " + l : "",
      t.sizeAttenuation ? "#define USE_SIZEATTENUATION" : "",
      t.logarithmicDepthBuffer ? "#define USE_LOGDEPTHBUF" : "",
      t.logarithmicDepthBuffer && t.rendererExtensionFragDepth ? "#define USE_LOGDEPTHBUF_EXT" : "",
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
      "attribute vec3 position;",
      "attribute vec3 normal;",
      "attribute vec2 uv;",
      "#ifdef USE_TANGENT",
      "	attribute vec4 tangent;",
      "#endif",
      "#if defined( USE_COLOR_ALPHA )",
      "	attribute vec4 color;",
      "#elif defined( USE_COLOR )",
      "	attribute vec3 color;",
      "#endif",
      "#ifdef USE_MORPHTARGETS",
      "	attribute vec3 morphTarget0;",
      "	attribute vec3 morphTarget1;",
      "	attribute vec3 morphTarget2;",
      "	attribute vec3 morphTarget3;",
      "	#ifdef USE_MORPHNORMALS",
      "		attribute vec3 morphNormal0;",
      "		attribute vec3 morphNormal1;",
      "		attribute vec3 morphNormal2;",
      "		attribute vec3 morphNormal3;",
      "	#else",
      "		attribute vec3 morphTarget4;",
      "		attribute vec3 morphTarget5;",
      "		attribute vec3 morphTarget6;",
      "		attribute vec3 morphTarget7;",
      "	#endif",
      "#endif",
      "#ifdef USE_SKINNING",
      "	attribute vec4 skinIndex;",
      "	attribute vec4 skinWeight;",
      "#endif",
      `
`
    ].filter(vi).join(`
`), g = [
      f,
      xl(t),
      "#define SHADER_NAME " + t.shaderName,
      m,
      t.alphaTest ? "#define ALPHATEST " + t.alphaTest + (t.alphaTest % 1 ? "" : ".0") : "",
      // add '.0' if integer
      "#define GAMMA_FACTOR " + d,
      t.useFog && t.fog ? "#define USE_FOG" : "",
      t.useFog && t.fogExp2 ? "#define FOG_EXP2" : "",
      t.map ? "#define USE_MAP" : "",
      t.matcap ? "#define USE_MATCAP" : "",
      t.envMap ? "#define USE_ENVMAP" : "",
      t.envMap ? "#define " + c : "",
      t.envMap ? "#define " + h : "",
      t.envMap ? "#define " + u : "",
      t.lightMap ? "#define USE_LIGHTMAP" : "",
      t.aoMap ? "#define USE_AOMAP" : "",
      t.emissiveMap ? "#define USE_EMISSIVEMAP" : "",
      t.bumpMap ? "#define USE_BUMPMAP" : "",
      t.normalMap ? "#define USE_NORMALMAP" : "",
      t.normalMap && t.objectSpaceNormalMap ? "#define OBJECTSPACE_NORMALMAP" : "",
      t.normalMap && t.tangentSpaceNormalMap ? "#define TANGENTSPACE_NORMALMAP" : "",
      t.clearcoatMap ? "#define USE_CLEARCOATMAP" : "",
      t.clearcoatRoughnessMap ? "#define USE_CLEARCOAT_ROUGHNESSMAP" : "",
      t.clearcoatNormalMap ? "#define USE_CLEARCOAT_NORMALMAP" : "",
      t.specularMap ? "#define USE_SPECULARMAP" : "",
      t.roughnessMap ? "#define USE_ROUGHNESSMAP" : "",
      t.metalnessMap ? "#define USE_METALNESSMAP" : "",
      t.alphaMap ? "#define USE_ALPHAMAP" : "",
      t.sheen ? "#define USE_SHEEN" : "",
      t.transmissionMap ? "#define USE_TRANSMISSIONMAP" : "",
      t.vertexTangents ? "#define USE_TANGENT" : "",
      t.vertexColors || t.instancingColor ? "#define USE_COLOR" : "",
      t.vertexAlphas ? "#define USE_COLOR_ALPHA" : "",
      t.vertexUvs ? "#define USE_UV" : "",
      t.uvsVertexOnly ? "#define UVS_VERTEX_ONLY" : "",
      t.gradientMap ? "#define USE_GRADIENTMAP" : "",
      t.flatShading ? "#define FLAT_SHADED" : "",
      t.doubleSided ? "#define DOUBLE_SIDED" : "",
      t.flipSided ? "#define FLIP_SIDED" : "",
      t.shadowMapEnabled ? "#define USE_SHADOWMAP" : "",
      t.shadowMapEnabled ? "#define " + l : "",
      t.premultipliedAlpha ? "#define PREMULTIPLIED_ALPHA" : "",
      t.physicallyCorrectLights ? "#define PHYSICALLY_CORRECT_LIGHTS" : "",
      t.logarithmicDepthBuffer ? "#define USE_LOGDEPTHBUF" : "",
      t.logarithmicDepthBuffer && t.rendererExtensionFragDepth ? "#define USE_LOGDEPTHBUF_EXT" : "",
      (t.extensionShaderTextureLOD || t.envMap) && t.rendererExtensionShaderTextureLod ? "#define TEXTURE_LOD_EXT" : "",
      "uniform mat4 viewMatrix;",
      "uniform vec3 cameraPosition;",
      "uniform bool isOrthographic;",
      t.toneMapping !== bi ? "#define TONE_MAPPING" : "",
      t.toneMapping !== bi ? be.tonemapping_pars_fragment : "",
      // this code is required here because it is used by the toneMapping() function defined below
      t.toneMapping !== bi ? qp("toneMapping", t.toneMapping) : "",
      t.dithering ? "#define DITHERING" : "",
      be.encodings_pars_fragment,
      // this code is required here because it is used by the various encoding/decoding function defined below
      t.map ? di("mapTexelToLinear", t.mapEncoding) : "",
      t.matcap ? di("matcapTexelToLinear", t.matcapEncoding) : "",
      t.envMap ? di("envMapTexelToLinear", t.envMapEncoding) : "",
      t.emissiveMap ? di("emissiveMapTexelToLinear", t.emissiveMapEncoding) : "",
      t.lightMap ? di("lightMapTexelToLinear", t.lightMapEncoding) : "",
      Wp("linearToOutputTexel", t.outputEncoding),
      t.depthPacking ? "#define DEPTH_PACKING " + t.depthPacking : "",
      `
`
    ].filter(vi).join(`
`)), o = no(o), o = pl(o, t), o = ml(o, t), a = no(a), a = pl(a, t), a = ml(a, t), o = gl(o), a = gl(a), t.isWebGL2 && t.isRawShaderMaterial !== true && (p = `#version 300 es
`, y = [
      "#define attribute in",
      "#define varying out",
      "#define texture2D texture"
    ].join(`
`) + `
` + y, g = [
      "#define varying in",
      t.glslVersion === Ya ? "" : "out highp vec4 pc_fragColor;",
      t.glslVersion === Ya ? "" : "#define gl_FragColor pc_fragColor",
      "#define gl_FragDepthEXT gl_FragDepth",
      "#define texture2D texture",
      "#define textureCube texture",
      "#define texture2DProj textureProj",
      "#define texture2DLodEXT textureLod",
      "#define texture2DProjLodEXT textureProjLod",
      "#define textureCubeLodEXT textureLod",
      "#define texture2DGradEXT textureGrad",
      "#define texture2DProjGradEXT textureProjGrad",
      "#define textureCubeGradEXT textureGrad"
    ].join(`
`) + `
` + g);
    let E = p + y + o, S = p + g + a, T = dl(i, 35633, E), v = dl(i, 35632, S);
    if (i.attachShader(x, T), i.attachShader(x, v), t.index0AttributeName !== void 0 ? i.bindAttribLocation(x, 0, t.index0AttributeName) : t.morphTargets === true && i.bindAttribLocation(x, 0, "position"), i.linkProgram(x), r.debug.checkShaderErrors) {
      let B = i.getProgramInfoLog(x).trim(), z = i.getShaderInfoLog(T).trim(), W = i.getShaderInfoLog(v).trim(), U = true, L = true;
      if (i.getProgramParameter(x, 35714) === false) {
        U = false;
        let P = fl(i, T, "vertex"), I = fl(i, v, "fragment");
        console.error("THREE.WebGLProgram: shader error: ", i.getError(), "35715", i.getProgramParameter(x, 35715), "gl.getProgramInfoLog", B, P, I);
      } else B !== "" ? console.warn("THREE.WebGLProgram: gl.getProgramInfoLog()", B) : (z === "" || W === "") && (L = false);
      L && (this.diagnostics = {
        runnable: U,
        programLog: B,
        vertexShader: {
          log: z,
          prefix: y
        },
        fragmentShader: {
          log: W,
          prefix: g
        }
      });
    }
    i.deleteShader(T), i.deleteShader(v);
    let C;
    this.getUniforms = function() {
      return C === void 0 && (C = new tn(i, x)), C;
    };
    let F;
    return this.getAttributes = function() {
      return F === void 0 && (F = Zp(i, x)), F;
    }, this.destroy = function() {
      n.releaseStatesOfProgram(this), i.deleteProgram(x), this.program = void 0;
    }, this.name = t.shaderName, this.id = kp++, this.cacheKey = e, this.usedTimes = 1, this.program = x, this.vertexShader = T, this.fragmentShader = v, this;
  }
  function sm(r, e, t, n, i, s) {
    let o = [], a = n.isWebGL2, l = n.logarithmicDepthBuffer, c = n.floatVertexTextures, h = n.maxVertexUniforms, u = n.vertexTextures, d = n.precision, f = {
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
      SpriteMaterial: "sprite"
    }, m = [
      "precision",
      "isWebGL2",
      "supportsVertexTextures",
      "outputEncoding",
      "instancing",
      "instancingColor",
      "map",
      "mapEncoding",
      "matcap",
      "matcapEncoding",
      "envMap",
      "envMapMode",
      "envMapEncoding",
      "envMapCubeUV",
      "lightMap",
      "lightMapEncoding",
      "aoMap",
      "emissiveMap",
      "emissiveMapEncoding",
      "bumpMap",
      "normalMap",
      "objectSpaceNormalMap",
      "tangentSpaceNormalMap",
      "clearcoatMap",
      "clearcoatRoughnessMap",
      "clearcoatNormalMap",
      "displacementMap",
      "specularMap",
      "roughnessMap",
      "metalnessMap",
      "gradientMap",
      "alphaMap",
      "combine",
      "vertexColors",
      "vertexAlphas",
      "vertexTangents",
      "vertexUvs",
      "uvsVertexOnly",
      "fog",
      "useFog",
      "fogExp2",
      "flatShading",
      "sizeAttenuation",
      "logarithmicDepthBuffer",
      "skinning",
      "maxBones",
      "useVertexTexture",
      "morphTargets",
      "morphNormals",
      "premultipliedAlpha",
      "numDirLights",
      "numPointLights",
      "numSpotLights",
      "numHemiLights",
      "numRectAreaLights",
      "numDirLightShadows",
      "numPointLightShadows",
      "numSpotLightShadows",
      "shadowMapEnabled",
      "shadowMapType",
      "toneMapping",
      "physicallyCorrectLights",
      "alphaTest",
      "doubleSided",
      "flipSided",
      "numClippingPlanes",
      "numClipIntersection",
      "depthPacking",
      "dithering",
      "sheen",
      "transmissionMap"
    ];
    function x(v) {
      let F = v.skeleton.bones;
      if (c)
        return 1024;
      {
        let z = Math.floor((h - 20) / 4), W = Math.min(z, F.length);
        return W < F.length ? (console.warn("THREE.WebGLRenderer: Skeleton has " + F.length + " bones. This GPU supports " + W + "."), 0) : W;
      }
    }
    function y(v) {
      let C;
      return v && v.isTexture ? C = v.encoding : v && v.isWebGLRenderTarget ? (console.warn("THREE.WebGLPrograms.getTextureEncodingFromMap: don't use render targets as textures. Use their .texture property instead."), C = v.texture.encoding) : C = si, C;
    }
    function g(v, C, F, B, z) {
      let W = B.fog, U = v.isMeshStandardMaterial ? B.environment : null, L = e.get(v.envMap || U), P = f[v.type], I = z.isSkinnedMesh ? x(z) : 0;
      v.precision !== null && (d = n.getMaxPrecision(v.precision), d !== v.precision && console.warn("THREE.WebGLProgram.getParameters:", v.precision, "not supported, using", d, "instead."));
      let R, q;
      if (P) {
        let se = Rt[P];
        R = se.vertexShader, q = se.fragmentShader;
      } else
        R = v.vertexShader, q = v.fragmentShader;
      let $ = r.getRenderTarget();
      return {
        isWebGL2: a,
        shaderID: P,
        shaderName: v.type,
        vertexShader: R,
        fragmentShader: q,
        defines: v.defines,
        isRawShaderMaterial: v.isRawShaderMaterial === true,
        glslVersion: v.glslVersion,
        precision: d,
        instancing: z.isInstancedMesh === true,
        instancingColor: z.isInstancedMesh === true && z.instanceColor !== null,
        supportsVertexTextures: u,
        outputEncoding: $ !== null ? y($.texture) : r.outputEncoding,
        map: !!v.map,
        mapEncoding: y(v.map),
        matcap: !!v.matcap,
        matcapEncoding: y(v.matcap),
        envMap: !!L,
        envMapMode: L && L.mapping,
        envMapEncoding: y(L),
        envMapCubeUV: !!L && (L.mapping === da || L.mapping === fa),
        lightMap: !!v.lightMap,
        lightMapEncoding: y(v.lightMap),
        aoMap: !!v.aoMap,
        emissiveMap: !!v.emissiveMap,
        emissiveMapEncoding: y(v.emissiveMap),
        bumpMap: !!v.bumpMap,
        normalMap: !!v.normalMap,
        objectSpaceNormalMap: v.normalMapType === jh,
        tangentSpaceNormalMap: v.normalMapType === oi,
        clearcoatMap: !!v.clearcoatMap,
        clearcoatRoughnessMap: !!v.clearcoatRoughnessMap,
        clearcoatNormalMap: !!v.clearcoatNormalMap,
        displacementMap: !!v.displacementMap,
        roughnessMap: !!v.roughnessMap,
        metalnessMap: !!v.metalnessMap,
        specularMap: !!v.specularMap,
        alphaMap: !!v.alphaMap,
        gradientMap: !!v.gradientMap,
        sheen: !!v.sheen,
        transmissionMap: !!v.transmissionMap,
        combine: v.combine,
        vertexTangents: v.normalMap && v.vertexTangents,
        vertexColors: v.vertexColors,
        vertexAlphas: v.vertexColors === true && z.geometry && z.geometry.attributes.color && z.geometry.attributes.color.itemSize === 4,
        vertexUvs: !!v.map || !!v.bumpMap || !!v.normalMap || !!v.specularMap || !!v.alphaMap || !!v.emissiveMap || !!v.roughnessMap || !!v.metalnessMap || !!v.clearcoatMap || !!v.clearcoatRoughnessMap || !!v.clearcoatNormalMap || !!v.displacementMap || !!v.transmissionMap,
        uvsVertexOnly: !(v.map || v.bumpMap || v.normalMap || v.specularMap || v.alphaMap || v.emissiveMap || v.roughnessMap || v.metalnessMap || v.clearcoatNormalMap || v.transmissionMap) && !!v.displacementMap,
        fog: !!W,
        useFog: v.fog,
        fogExp2: W && W.isFogExp2,
        flatShading: !!v.flatShading,
        sizeAttenuation: v.sizeAttenuation,
        logarithmicDepthBuffer: l,
        skinning: v.skinning && I > 0,
        maxBones: I,
        useVertexTexture: c,
        morphTargets: v.morphTargets,
        morphNormals: v.morphNormals,
        numDirLights: C.directional.length,
        numPointLights: C.point.length,
        numSpotLights: C.spot.length,
        numRectAreaLights: C.rectArea.length,
        numHemiLights: C.hemi.length,
        numDirLightShadows: C.directionalShadowMap.length,
        numPointLightShadows: C.pointShadowMap.length,
        numSpotLightShadows: C.spotShadowMap.length,
        numClippingPlanes: s.numPlanes,
        numClipIntersection: s.numIntersection,
        dithering: v.dithering,
        shadowMapEnabled: r.shadowMap.enabled && F.length > 0,
        shadowMapType: r.shadowMap.type,
        toneMapping: v.toneMapped ? r.toneMapping : bi,
        physicallyCorrectLights: r.physicallyCorrectLights,
        premultipliedAlpha: v.premultipliedAlpha,
        alphaTest: v.alphaTest,
        doubleSided: v.side === ri,
        flipSided: v.side === $e,
        depthPacking: v.depthPacking !== void 0 ? v.depthPacking : false,
        index0AttributeName: v.index0AttributeName,
        extensionDerivatives: v.extensions && v.extensions.derivatives,
        extensionFragDepth: v.extensions && v.extensions.fragDepth,
        extensionDrawBuffers: v.extensions && v.extensions.drawBuffers,
        extensionShaderTextureLOD: v.extensions && v.extensions.shaderTextureLOD,
        rendererExtensionFragDepth: a || t.has("EXT_frag_depth"),
        rendererExtensionDrawBuffers: a || t.has("WEBGL_draw_buffers"),
        rendererExtensionShaderTextureLod: a || t.has("EXT_shader_texture_lod"),
        customProgramCacheKey: v.customProgramCacheKey()
      };
    }
    function p(v) {
      let C = [];
      if (v.shaderID ? C.push(v.shaderID) : (C.push(v.fragmentShader), C.push(v.vertexShader)), v.defines !== void 0)
        for (let F in v.defines)
          C.push(F), C.push(v.defines[F]);
      if (v.isRawShaderMaterial === false) {
        for (let F = 0; F < m.length; F++)
          C.push(v[m[F]]);
        C.push(r.outputEncoding), C.push(r.gammaFactor);
      }
      return C.push(v.customProgramCacheKey), C.join();
    }
    function E(v) {
      let C = f[v.type], F;
      if (C) {
        let B = Rt[C];
        F = pu.clone(B.uniforms);
      } else
        F = v.uniforms;
      return F;
    }
    function S(v, C) {
      let F;
      for (let B = 0, z = o.length; B < z; B++) {
        let W = o[B];
        if (W.cacheKey === C) {
          F = W, ++F.usedTimes;
          break;
        }
      }
      return F === void 0 && (F = new rm(r, C, v, i), o.push(F)), F;
    }
    function T(v) {
      if (--v.usedTimes === 0) {
        let C = o.indexOf(v);
        o[C] = o[o.length - 1], o.pop(), v.destroy();
      }
    }
    return {
      getParameters: g,
      getProgramCacheKey: p,
      getUniforms: E,
      acquireProgram: S,
      releaseProgram: T,
      // Exposed for resource monitoring & error feedback via renderer.info:
      programs: o
    };
  }
  function om() {
    let r = /* @__PURE__ */ new WeakMap();
    function e(s) {
      let o = r.get(s);
      return o === void 0 && (o = {}, r.set(s, o)), o;
    }
    function t(s) {
      r.delete(s);
    }
    function n(s, o, a) {
      r.get(s)[o] = a;
    }
    function i() {
      r = /* @__PURE__ */ new WeakMap();
    }
    return {
      get: e,
      remove: t,
      update: n,
      dispose: i
    };
  }
  function am(r, e) {
    return r.groupOrder !== e.groupOrder ? r.groupOrder - e.groupOrder : r.renderOrder !== e.renderOrder ? r.renderOrder - e.renderOrder : r.program !== e.program ? r.program.id - e.program.id : r.material.id !== e.material.id ? r.material.id - e.material.id : r.z !== e.z ? r.z - e.z : r.id - e.id;
  }
  function lm(r, e) {
    return r.groupOrder !== e.groupOrder ? r.groupOrder - e.groupOrder : r.renderOrder !== e.renderOrder ? r.renderOrder - e.renderOrder : r.z !== e.z ? e.z - r.z : r.id - e.id;
  }
  function yl(r) {
    let e = [], t = 0, n = [], i = [], s = { id: -1 };
    function o() {
      t = 0, n.length = 0, i.length = 0;
    }
    function a(d, f, m, x, y, g) {
      let p = e[t], E = r.get(m);
      return p === void 0 ? (p = {
        id: d.id,
        object: d,
        geometry: f,
        material: m,
        program: E.program || s,
        groupOrder: x,
        renderOrder: d.renderOrder,
        z: y,
        group: g
      }, e[t] = p) : (p.id = d.id, p.object = d, p.geometry = f, p.material = m, p.program = E.program || s, p.groupOrder = x, p.renderOrder = d.renderOrder, p.z = y, p.group = g), t++, p;
    }
    function l(d, f, m, x, y, g) {
      let p = a(d, f, m, x, y, g);
      (m.transparent === true ? i : n).push(p);
    }
    function c(d, f, m, x, y, g) {
      let p = a(d, f, m, x, y, g);
      (m.transparent === true ? i : n).unshift(p);
    }
    function h(d, f) {
      n.length > 1 && n.sort(d || am), i.length > 1 && i.sort(f || lm);
    }
    function u() {
      for (let d = t, f = e.length; d < f; d++) {
        let m = e[d];
        if (m.id === null) break;
        m.id = null, m.object = null, m.geometry = null, m.material = null, m.program = null, m.group = null;
      }
    }
    return {
      opaque: n,
      transparent: i,
      init: o,
      push: l,
      unshift: c,
      finish: u,
      sort: h
    };
  }
  function cm(r) {
    let e = /* @__PURE__ */ new WeakMap();
    function t(i, s) {
      let o;
      return e.has(i) === false ? (o = new yl(r), e.set(i, [o])) : s >= e.get(i).length ? (o = new yl(r), e.get(i).push(o)) : o = e.get(i)[s], o;
    }
    function n() {
      e = /* @__PURE__ */ new WeakMap();
    }
    return {
      get: t,
      dispose: n
    };
  }
  function hm() {
    let r = {};
    return {
      get: function(e) {
        if (r[e.id] !== void 0)
          return r[e.id];
        let t;
        switch (e.type) {
          case "DirectionalLight":
            t = {
              direction: new b(),
              color: new oe()
            };
            break;
          case "SpotLight":
            t = {
              position: new b(),
              direction: new b(),
              color: new oe(),
              distance: 0,
              coneCos: 0,
              penumbraCos: 0,
              decay: 0
            };
            break;
          case "PointLight":
            t = {
              position: new b(),
              color: new oe(),
              distance: 0,
              decay: 0
            };
            break;
          case "HemisphereLight":
            t = {
              direction: new b(),
              skyColor: new oe(),
              groundColor: new oe()
            };
            break;
          case "RectAreaLight":
            t = {
              color: new oe(),
              position: new b(),
              halfWidth: new b(),
              halfHeight: new b()
            };
            break;
        }
        return r[e.id] = t, t;
      }
    };
  }
  function um() {
    let r = {};
    return {
      get: function(e) {
        if (r[e.id] !== void 0)
          return r[e.id];
        let t;
        switch (e.type) {
          case "DirectionalLight":
            t = {
              shadowBias: 0,
              shadowNormalBias: 0,
              shadowRadius: 1,
              shadowMapSize: new X()
            };
            break;
          case "SpotLight":
            t = {
              shadowBias: 0,
              shadowNormalBias: 0,
              shadowRadius: 1,
              shadowMapSize: new X()
            };
            break;
          case "PointLight":
            t = {
              shadowBias: 0,
              shadowNormalBias: 0,
              shadowRadius: 1,
              shadowMapSize: new X(),
              shadowCameraNear: 1,
              shadowCameraFar: 1e3
            };
            break;
        }
        return r[e.id] = t, t;
      }
    };
  }
  var dm = 0;
  function fm(r, e) {
    return (e.castShadow ? 1 : 0) - (r.castShadow ? 1 : 0);
  }
  function pm(r, e) {
    let t = new hm(), n = um(), i = {
      version: 0,
      hash: {
        directionalLength: -1,
        pointLength: -1,
        spotLength: -1,
        rectAreaLength: -1,
        hemiLength: -1,
        numDirectionalShadows: -1,
        numPointShadows: -1,
        numSpotShadows: -1
      },
      ambient: [0, 0, 0],
      probe: [],
      directional: [],
      directionalShadow: [],
      directionalShadowMap: [],
      directionalShadowMatrix: [],
      spot: [],
      spotShadow: [],
      spotShadowMap: [],
      spotShadowMatrix: [],
      rectArea: [],
      rectAreaLTC1: null,
      rectAreaLTC2: null,
      point: [],
      pointShadow: [],
      pointShadowMap: [],
      pointShadowMatrix: [],
      hemi: []
    };
    for (let h = 0; h < 9; h++) i.probe.push(new b());
    let s = new b(), o = new he(), a = new he();
    function l(h) {
      let u = 0, d = 0, f = 0;
      for (let C = 0; C < 9; C++) i.probe[C].set(0, 0, 0);
      let m = 0, x = 0, y = 0, g = 0, p = 0, E = 0, S = 0, T = 0;
      h.sort(fm);
      for (let C = 0, F = h.length; C < F; C++) {
        let B = h[C], z = B.color, W = B.intensity, U = B.distance, L = B.shadow && B.shadow.map ? B.shadow.map.texture : null;
        if (B.isAmbientLight)
          u += z.r * W, d += z.g * W, f += z.b * W;
        else if (B.isLightProbe)
          for (let P = 0; P < 9; P++)
            i.probe[P].addScaledVector(B.sh.coefficients[P], W);
        else if (B.isDirectionalLight) {
          let P = t.get(B);
          if (P.color.copy(B.color).multiplyScalar(B.intensity), B.castShadow) {
            let I = B.shadow, R = n.get(B);
            R.shadowBias = I.bias, R.shadowNormalBias = I.normalBias, R.shadowRadius = I.radius, R.shadowMapSize = I.mapSize, i.directionalShadow[m] = R, i.directionalShadowMap[m] = L, i.directionalShadowMatrix[m] = B.shadow.matrix, E++;
          }
          i.directional[m] = P, m++;
        } else if (B.isSpotLight) {
          let P = t.get(B);
          if (P.position.setFromMatrixPosition(B.matrixWorld), P.color.copy(z).multiplyScalar(W), P.distance = U, P.coneCos = Math.cos(B.angle), P.penumbraCos = Math.cos(B.angle * (1 - B.penumbra)), P.decay = B.decay, B.castShadow) {
            let I = B.shadow, R = n.get(B);
            R.shadowBias = I.bias, R.shadowNormalBias = I.normalBias, R.shadowRadius = I.radius, R.shadowMapSize = I.mapSize, i.spotShadow[y] = R, i.spotShadowMap[y] = L, i.spotShadowMatrix[y] = B.shadow.matrix, T++;
          }
          i.spot[y] = P, y++;
        } else if (B.isRectAreaLight) {
          let P = t.get(B);
          P.color.copy(z).multiplyScalar(W), P.halfWidth.set(B.width * 0.5, 0, 0), P.halfHeight.set(0, B.height * 0.5, 0), i.rectArea[g] = P, g++;
        } else if (B.isPointLight) {
          let P = t.get(B);
          if (P.color.copy(B.color).multiplyScalar(B.intensity), P.distance = B.distance, P.decay = B.decay, B.castShadow) {
            let I = B.shadow, R = n.get(B);
            R.shadowBias = I.bias, R.shadowNormalBias = I.normalBias, R.shadowRadius = I.radius, R.shadowMapSize = I.mapSize, R.shadowCameraNear = I.camera.near, R.shadowCameraFar = I.camera.far, i.pointShadow[x] = R, i.pointShadowMap[x] = L, i.pointShadowMatrix[x] = B.shadow.matrix, S++;
          }
          i.point[x] = P, x++;
        } else if (B.isHemisphereLight) {
          let P = t.get(B);
          P.skyColor.copy(B.color).multiplyScalar(W), P.groundColor.copy(B.groundColor).multiplyScalar(W), i.hemi[p] = P, p++;
        }
      }
      g > 0 && (e.isWebGL2 || r.has("OES_texture_float_linear") === true ? (i.rectAreaLTC1 = K.LTC_FLOAT_1, i.rectAreaLTC2 = K.LTC_FLOAT_2) : r.has("OES_texture_half_float_linear") === true ? (i.rectAreaLTC1 = K.LTC_HALF_1, i.rectAreaLTC2 = K.LTC_HALF_2) : console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")), i.ambient[0] = u, i.ambient[1] = d, i.ambient[2] = f;
      let v = i.hash;
      (v.directionalLength !== m || v.pointLength !== x || v.spotLength !== y || v.rectAreaLength !== g || v.hemiLength !== p || v.numDirectionalShadows !== E || v.numPointShadows !== S || v.numSpotShadows !== T) && (i.directional.length = m, i.spot.length = y, i.rectArea.length = g, i.point.length = x, i.hemi.length = p, i.directionalShadow.length = E, i.directionalShadowMap.length = E, i.pointShadow.length = S, i.pointShadowMap.length = S, i.spotShadow.length = T, i.spotShadowMap.length = T, i.directionalShadowMatrix.length = E, i.pointShadowMatrix.length = S, i.spotShadowMatrix.length = T, v.directionalLength = m, v.pointLength = x, v.spotLength = y, v.rectAreaLength = g, v.hemiLength = p, v.numDirectionalShadows = E, v.numPointShadows = S, v.numSpotShadows = T, i.version = dm++);
    }
    function c(h, u) {
      let d = 0, f = 0, m = 0, x = 0, y = 0, g = u.matrixWorldInverse;
      for (let p = 0, E = h.length; p < E; p++) {
        let S = h[p];
        if (S.isDirectionalLight) {
          let T = i.directional[d];
          T.direction.setFromMatrixPosition(S.matrixWorld), s.setFromMatrixPosition(S.target.matrixWorld), T.direction.sub(s), T.direction.transformDirection(g), d++;
        } else if (S.isSpotLight) {
          let T = i.spot[m];
          T.position.setFromMatrixPosition(S.matrixWorld), T.position.applyMatrix4(g), T.direction.setFromMatrixPosition(S.matrixWorld), s.setFromMatrixPosition(S.target.matrixWorld), T.direction.sub(s), T.direction.transformDirection(g), m++;
        } else if (S.isRectAreaLight) {
          let T = i.rectArea[x];
          T.position.setFromMatrixPosition(S.matrixWorld), T.position.applyMatrix4(g), a.identity(), o.copy(S.matrixWorld), o.premultiply(g), a.extractRotation(o), T.halfWidth.set(S.width * 0.5, 0, 0), T.halfHeight.set(0, S.height * 0.5, 0), T.halfWidth.applyMatrix4(a), T.halfHeight.applyMatrix4(a), x++;
        } else if (S.isPointLight) {
          let T = i.point[f];
          T.position.setFromMatrixPosition(S.matrixWorld), T.position.applyMatrix4(g), f++;
        } else if (S.isHemisphereLight) {
          let T = i.hemi[y];
          T.direction.setFromMatrixPosition(S.matrixWorld), T.direction.transformDirection(g), T.direction.normalize(), y++;
        }
      }
    }
    return {
      setup: l,
      setupView: c,
      state: i
    };
  }
  function vl(r, e) {
    let t = new pm(r, e), n = [], i = [];
    function s() {
      n.length = 0, i.length = 0;
    }
    function o(u) {
      n.push(u);
    }
    function a(u) {
      i.push(u);
    }
    function l() {
      t.setup(n);
    }
    function c(u) {
      t.setupView(n, u);
    }
    return {
      init: s,
      state: {
        lightsArray: n,
        shadowsArray: i,
        lights: t
      },
      setupLights: l,
      setupLightsView: c,
      pushLight: o,
      pushShadow: a
    };
  }
  function mm(r, e) {
    let t = /* @__PURE__ */ new WeakMap();
    function n(s, o = 0) {
      let a;
      return t.has(s) === false ? (a = new vl(r, e), t.set(s, [a])) : o >= t.get(s).length ? (a = new vl(r, e), t.get(s).push(a)) : a = t.get(s)[o], a;
    }
    function i() {
      t = /* @__PURE__ */ new WeakMap();
    }
    return {
      get: n,
      dispose: i
    };
  }
  var jn = class extends Qe {
    constructor(e) {
      super(), this.type = "MeshDepthMaterial", this.depthPacking = Jh, this.skinning = false, this.morphTargets = false, this.map = null, this.alphaMap = null, this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.wireframe = false, this.wireframeLinewidth = 1, this.fog = false, this.setValues(e);
    }
    copy(e) {
      return super.copy(e), this.depthPacking = e.depthPacking, this.skinning = e.skinning, this.morphTargets = e.morphTargets, this.map = e.map, this.alphaMap = e.alphaMap, this.displacementMap = e.displacementMap, this.displacementScale = e.displacementScale, this.displacementBias = e.displacementBias, this.wireframe = e.wireframe, this.wireframeLinewidth = e.wireframeLinewidth, this;
    }
  };
  jn.prototype.isMeshDepthMaterial = true;
  var qr = class extends Qe {
    constructor(e) {
      super(), this.type = "MeshDistanceMaterial", this.referencePosition = new b(), this.nearDistance = 1, this.farDistance = 1e3, this.skinning = false, this.morphTargets = false, this.map = null, this.alphaMap = null, this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.fog = false, this.setValues(e);
    }
    copy(e) {
      return super.copy(e), this.referencePosition.copy(e.referencePosition), this.nearDistance = e.nearDistance, this.farDistance = e.farDistance, this.skinning = e.skinning, this.morphTargets = e.morphTargets, this.map = e.map, this.alphaMap = e.alphaMap, this.displacementMap = e.displacementMap, this.displacementScale = e.displacementScale, this.displacementBias = e.displacementBias, this;
    }
  };
  qr.prototype.isMeshDistanceMaterial = true;
  var gm = `uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	float mean = 0.0;
	float squared_mean = 0.0;
	float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy ) / resolution ) );
	for ( float i = -1.0; i < 1.0 ; i += SAMPLE_RATE) {
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( i, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, i ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean * HALF_SAMPLE_RATE;
	squared_mean = squared_mean * HALF_SAMPLE_RATE;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`, xm = `void main() {
	gl_Position = vec4( position, 1.0 );
}`;
  function fc(r, e, t) {
    let n = new Jn(), i = new X(), s = new X(), o = new Re(), a = [], l = [], c = {}, h = t.maxTextureSize, u = { 0: $e, 1: us, 2: ri }, d = new qt({
      defines: {
        SAMPLE_RATE: 2 / 8,
        HALF_SAMPLE_RATE: 1 / 8
      },
      uniforms: {
        shadow_pass: { value: null },
        resolution: { value: new X() },
        radius: { value: 4 }
      },
      vertexShader: xm,
      fragmentShader: gm
    }), f = d.clone();
    f.defines.HORIZONTAL_PASS = 1;
    let m = new ze();
    m.setAttribute(
      "position",
      new Ge(
        new Float32Array([-1, -1, 0.5, 3, -1, 0.5, -1, 3, 0.5]),
        3
      )
    );
    let x = new at(m, d), y = this;
    this.enabled = false, this.autoUpdate = true, this.needsUpdate = false, this.type = Xl, this.render = function(v, C, F) {
      if (y.enabled === false || y.autoUpdate === false && y.needsUpdate === false || v.length === 0) return;
      let B = r.getRenderTarget(), z = r.getActiveCubeFace(), W = r.getActiveMipmapLevel(), U = r.state;
      U.setBlending(_i), U.buffers.color.setClear(1, 1, 1, 1), U.buffers.depth.setTest(true), U.setScissorTest(false);
      for (let L = 0, P = v.length; L < P; L++) {
        let I = v[L], R = I.shadow;
        if (R === void 0) {
          console.warn("THREE.WebGLShadowMap:", I, "has no shadow.");
          continue;
        }
        if (R.autoUpdate === false && R.needsUpdate === false) continue;
        i.copy(R.mapSize);
        let q = R.getFrameExtents();
        if (i.multiply(q), s.copy(R.mapSize), (i.x > h || i.y > h) && (i.x > h && (s.x = Math.floor(h / q.x), i.x = s.x * q.x, R.mapSize.x = s.x), i.y > h && (s.y = Math.floor(h / q.y), i.y = s.y * q.y, R.mapSize.y = s.y)), R.map === null && !R.isPointLightShadow && this.type === yi) {
          let Z = { minFilter: xt, magFilter: xt, format: Et };
          R.map = new Gt(i.x, i.y, Z), R.map.texture.name = I.name + ".shadowMap", R.mapPass = new Gt(i.x, i.y, Z), R.camera.updateProjectionMatrix();
        }
        if (R.map === null) {
          let Z = { minFilter: ot, magFilter: ot, format: Et };
          R.map = new Gt(i.x, i.y, Z), R.map.texture.name = I.name + ".shadowMap", R.camera.updateProjectionMatrix();
        }
        r.setRenderTarget(R.map), r.clear();
        let $ = R.getViewportCount();
        for (let Z = 0; Z < $; Z++) {
          let se = R.getViewport(Z);
          o.set(
            s.x * se.x,
            s.y * se.y,
            s.x * se.z,
            s.y * se.w
          ), U.viewport(o), R.updateMatrices(I, Z), n = R.getFrustum(), T(C, F, R.camera, I, this.type);
        }
        !R.isPointLightShadow && this.type === yi && g(R, F), R.needsUpdate = false;
      }
      y.needsUpdate = false, r.setRenderTarget(B, z, W);
    };
    function g(v, C) {
      let F = e.update(x);
      d.uniforms.shadow_pass.value = v.map.texture, d.uniforms.resolution.value = v.mapSize, d.uniforms.radius.value = v.radius, r.setRenderTarget(v.mapPass), r.clear(), r.renderBufferDirect(C, null, F, d, x, null), f.uniforms.shadow_pass.value = v.mapPass.texture, f.uniforms.resolution.value = v.mapSize, f.uniforms.radius.value = v.radius, r.setRenderTarget(v.map), r.clear(), r.renderBufferDirect(C, null, F, f, x, null);
    }
    function p(v, C, F) {
      let B = v << 0 | C << 1 | F << 2, z = a[B];
      return z === void 0 && (z = new jn({
        depthPacking: xa,
        morphTargets: v,
        skinning: C
      }), a[B] = z), z;
    }
    function E(v, C, F) {
      let B = v << 0 | C << 1 | F << 2, z = l[B];
      return z === void 0 && (z = new qr({
        morphTargets: v,
        skinning: C
      }), l[B] = z), z;
    }
    function S(v, C, F, B, z, W, U) {
      let L = null, P = p, I = v.customDepthMaterial;
      if (B.isPointLight === true && (P = E, I = v.customDistanceMaterial), I === void 0) {
        let R = false;
        F.morphTargets === true && (R = C.morphAttributes && C.morphAttributes.position && C.morphAttributes.position.length > 0);
        let q = false;
        v.isSkinnedMesh === true && (F.skinning === true ? q = true : console.warn("THREE.WebGLShadowMap: THREE.SkinnedMesh with material.skinning set to false:", v));
        let $ = v.isInstancedMesh === true;
        L = P(R, q, $);
      } else
        L = I;
      if (r.localClippingEnabled && F.clipShadows === true && F.clippingPlanes.length !== 0) {
        let R = L.uuid, q = F.uuid, $ = c[R];
        $ === void 0 && ($ = {}, c[R] = $);
        let Z = $[q];
        Z === void 0 && (Z = L.clone(), $[q] = Z), L = Z;
      }
      return L.visible = F.visible, L.wireframe = F.wireframe, U === yi ? L.side = F.shadowSide !== null ? F.shadowSide : F.side : L.side = F.shadowSide !== null ? F.shadowSide : u[F.side], L.clipShadows = F.clipShadows, L.clippingPlanes = F.clippingPlanes, L.clipIntersection = F.clipIntersection, L.wireframeLinewidth = F.wireframeLinewidth, L.linewidth = F.linewidth, B.isPointLight === true && L.isMeshDistanceMaterial === true && (L.referencePosition.setFromMatrixPosition(B.matrixWorld), L.nearDistance = z, L.farDistance = W), L;
    }
    function T(v, C, F, B, z) {
      if (v.visible === false) return;
      if (v.layers.test(C.layers) && (v.isMesh || v.isLine || v.isPoints) && (v.castShadow || v.receiveShadow && z === yi) && (!v.frustumCulled || n.intersectsObject(v))) {
        v.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse, v.matrixWorld);
        let L = e.update(v), P = v.material;
        if (Array.isArray(P)) {
          let I = L.groups;
          for (let R = 0, q = I.length; R < q; R++) {
            let $ = I[R], Z = P[$.materialIndex];
            if (Z && Z.visible) {
              let se = S(v, L, Z, B, F.near, F.far, z);
              r.renderBufferDirect(F, null, L, se, v, $);
            }
          }
        } else if (P.visible) {
          let I = S(v, L, P, B, F.near, F.far, z);
          r.renderBufferDirect(F, null, L, I, v, null);
        }
      }
      let U = v.children;
      for (let L = 0, P = U.length; L < P; L++)
        T(U[L], C, F, B, z);
    }
  }
  function ym(r, e, t) {
    let n = t.isWebGL2;
    function i() {
      let A = false, J = new Re(), Q = null, ce = new Re(0, 0, 0, 0);
      return {
        setMask: function(V) {
          Q !== V && !A && (r.colorMask(V, V, V, V), Q = V);
        },
        setLocked: function(V) {
          A = V;
        },
        setClear: function(V, fe, Ce, qe, hn) {
          hn === true && (V *= qe, fe *= qe, Ce *= qe), J.set(V, fe, Ce, qe), ce.equals(J) === false && (r.clearColor(V, fe, Ce, qe), ce.copy(J));
        },
        reset: function() {
          A = false, Q = null, ce.set(-1, 0, 0, 0);
        }
      };
    }
    function s() {
      let A = false, J = null, Q = null, ce = null;
      return {
        setTest: function(V) {
          V ? ue(2929) : xe(2929);
        },
        setMask: function(V) {
          J !== V && !A && (r.depthMask(V), J = V);
        },
        setFunc: function(V) {
          if (Q !== V) {
            if (V)
              switch (V) {
                case Oc:
                  r.depthFunc(512);
                  break;
                case Uc:
                  r.depthFunc(519);
                  break;
                case Hc:
                  r.depthFunc(513);
                  break;
                case $s:
                  r.depthFunc(515);
                  break;
                case Gc:
                  r.depthFunc(514);
                  break;
                case kc:
                  r.depthFunc(518);
                  break;
                case Vc:
                  r.depthFunc(516);
                  break;
                case Wc:
                  r.depthFunc(517);
                  break;
                default:
                  r.depthFunc(515);
              }
            else
              r.depthFunc(515);
            Q = V;
          }
        },
        setLocked: function(V) {
          A = V;
        },
        setClear: function(V) {
          ce !== V && (r.clearDepth(V), ce = V);
        },
        reset: function() {
          A = false, J = null, Q = null, ce = null;
        }
      };
    }
    function o() {
      let A = false, J = null, Q = null, ce = null, V = null, fe = null, Ce = null, qe = null, hn = null;
      return {
        setTest: function(Ve) {
          A || (Ve ? ue(2960) : xe(2960));
        },
        setMask: function(Ve) {
          J !== Ve && !A && (r.stencilMask(Ve), J = Ve);
        },
        setFunc: function(Ve, Dt, _t) {
          (Q !== Ve || ce !== Dt || V !== _t) && (r.stencilFunc(Ve, Dt, _t), Q = Ve, ce = Dt, V = _t);
        },
        setOp: function(Ve, Dt, _t) {
          (fe !== Ve || Ce !== Dt || qe !== _t) && (r.stencilOp(Ve, Dt, _t), fe = Ve, Ce = Dt, qe = _t);
        },
        setLocked: function(Ve) {
          A = Ve;
        },
        setClear: function(Ve) {
          hn !== Ve && (r.clearStencil(Ve), hn = Ve);
        },
        reset: function() {
          A = false, J = null, Q = null, ce = null, V = null, fe = null, Ce = null, qe = null, hn = null;
        }
      };
    }
    let a = new i(), l = new s(), c = new o(), h = {}, u = null, d = {}, f = null, m = false, x = null, y = null, g = null, p = null, E = null, S = null, T = null, v = false, C = null, F = null, B = null, z = null, W = null, U = r.getParameter(35661), L = false, P = 0, I = r.getParameter(7938);
    I.indexOf("WebGL") !== -1 ? (P = parseFloat(/^WebGL (\d)/.exec(I)[1]), L = P >= 1) : I.indexOf("OpenGL ES") !== -1 && (P = parseFloat(/^OpenGL ES (\d)/.exec(I)[1]), L = P >= 2);
    let R = null, q = {}, $ = new Re(0, 0, r.canvas.width, r.canvas.height), Z = new Re(0, 0, r.canvas.width, r.canvas.height);
    function se(A, J, Q) {
      let ce = new Uint8Array(4), V = r.createTexture();
      r.bindTexture(A, V), r.texParameteri(A, 10241, 9728), r.texParameteri(A, 10240, 9728);
      for (let fe = 0; fe < Q; fe++)
        r.texImage2D(J + fe, 0, 6408, 1, 1, 0, 6408, 5121, ce);
      return V;
    }
    let re = {};
    re[3553] = se(3553, 3553, 1), re[34067] = se(34067, 34069, 6), a.setClear(0, 0, 0, 1), l.setClear(1), c.setClear(0), ue(2929), l.setFunc($s), Me(false), Y(La), ue(2884), Te(_i);
    function ue(A) {
      h[A] !== true && (r.enable(A), h[A] = true);
    }
    function xe(A) {
      h[A] !== false && (r.disable(A), h[A] = false);
    }
    function H(A) {
      A !== u && (r.bindFramebuffer(36160, A), u = A);
    }
    function Ne(A, J) {
      J === null && u !== null && (J = u), d[A] !== J && (r.bindFramebuffer(A, J), d[A] = J, n && (A === 36009 && (d[36160] = J), A === 36160 && (d[36009] = J)));
    }
    function Se(A) {
      return f !== A ? (r.useProgram(A), f = A, true) : false;
    }
    let ye = {
      [Gn]: 32774,
      [Ac]: 32778,
      [Lc]: 32779
    };
    if (n)
      ye[Pa] = 32775, ye[Ia] = 32776;
    else {
      let A = e.get("EXT_blend_minmax");
      A !== null && (ye[Pa] = A.MIN_EXT, ye[Ia] = A.MAX_EXT);
    }
    let de = {
      [Rc]: 0,
      [Cc]: 1,
      [Pc]: 768,
      [Zl]: 770,
      [zc]: 776,
      [Nc]: 774,
      [Dc]: 772,
      [Ic]: 769,
      [Jl]: 771,
      [Bc]: 775,
      [Fc]: 773
    };
    function Te(A, J, Q, ce, V, fe, Ce, qe) {
      if (A === _i) {
        m === true && (xe(3042), m = false);
        return;
      }
      if (m === false && (ue(3042), m = true), A !== Tc) {
        if (A !== x || qe !== v) {
          if ((y !== Gn || E !== Gn) && (r.blendEquation(32774), y = Gn, E = Gn), qe)
            switch (A) {
              case wi:
                r.blendFuncSeparate(1, 771, 1, 771);
                break;
              case Pr:
                r.blendFunc(1, 1);
                break;
              case Ra:
                r.blendFuncSeparate(0, 0, 769, 771);
                break;
              case Ca:
                r.blendFuncSeparate(0, 768, 0, 770);
                break;
              default:
                console.error("THREE.WebGLState: Invalid blending: ", A);
                break;
            }
          else
            switch (A) {
              case wi:
                r.blendFuncSeparate(770, 771, 1, 771);
                break;
              case Pr:
                r.blendFunc(770, 1);
                break;
              case Ra:
                r.blendFunc(0, 769);
                break;
              case Ca:
                r.blendFunc(0, 768);
                break;
              default:
                console.error("THREE.WebGLState: Invalid blending: ", A);
                break;
            }
          g = null, p = null, S = null, T = null, x = A, v = qe;
        }
        return;
      }
      V = V || J, fe = fe || Q, Ce = Ce || ce, (J !== y || V !== E) && (r.blendEquationSeparate(ye[J], ye[V]), y = J, E = V), (Q !== g || ce !== p || fe !== S || Ce !== T) && (r.blendFuncSeparate(de[Q], de[ce], de[fe], de[Ce]), g = Q, p = ce, S = fe, T = Ce), x = A, v = null;
    }
    function we(A, J) {
      A.side === ri ? xe(2884) : ue(2884);
      let Q = A.side === $e;
      J && (Q = !Q), Me(Q), A.blending === wi && A.transparent === false ? Te(_i) : Te(A.blending, A.blendEquation, A.blendSrc, A.blendDst, A.blendEquationAlpha, A.blendSrcAlpha, A.blendDstAlpha, A.premultipliedAlpha), l.setFunc(A.depthFunc), l.setTest(A.depthTest), l.setMask(A.depthWrite), a.setMask(A.colorWrite);
      let ce = A.stencilWrite;
      c.setTest(ce), ce && (c.setMask(A.stencilWriteMask), c.setFunc(A.stencilFunc, A.stencilRef, A.stencilFuncMask), c.setOp(A.stencilFail, A.stencilZFail, A.stencilZPass)), ee(A.polygonOffset, A.polygonOffsetFactor, A.polygonOffsetUnits), A.alphaToCoverage === true ? ue(32926) : xe(32926);
    }
    function Me(A) {
      C !== A && (A ? r.frontFace(2304) : r.frontFace(2305), C = A);
    }
    function Y(A) {
      A !== Sc ? (ue(2884), A !== F && (A === La ? r.cullFace(1029) : A === Ec ? r.cullFace(1028) : r.cullFace(1032))) : xe(2884), F = A;
    }
    function j(A) {
      A !== B && (L && r.lineWidth(A), B = A);
    }
    function ee(A, J, Q) {
      A ? (ue(32823), (z !== J || W !== Q) && (r.polygonOffset(J, Q), z = J, W = Q)) : xe(32823);
    }
    function le(A) {
      A ? ue(3089) : xe(3089);
    }
    function ne(A) {
      A === void 0 && (A = 33984 + U - 1), R !== A && (r.activeTexture(A), R = A);
    }
    function M(A, J) {
      R === null && ne();
      let Q = q[R];
      Q === void 0 && (Q = { type: void 0, texture: void 0 }, q[R] = Q), (Q.type !== A || Q.texture !== J) && (r.bindTexture(A, J || re[A]), Q.type = A, Q.texture = J);
    }
    function w() {
      let A = q[R];
      A !== void 0 && A.type !== void 0 && (r.bindTexture(A.type, null), A.type = void 0, A.texture = void 0);
    }
    function G() {
      try {
        r.compressedTexImage2D.apply(r, arguments);
      } catch (A) {
        console.error("THREE.WebGLState:", A);
      }
    }
    function k() {
      try {
        r.texImage2D.apply(r, arguments);
      } catch (A) {
        console.error("THREE.WebGLState:", A);
      }
    }
    function ie() {
      try {
        r.texImage3D.apply(r, arguments);
      } catch (A) {
        console.error("THREE.WebGLState:", A);
      }
    }
    function ae(A) {
      $.equals(A) === false && (r.scissor(A.x, A.y, A.z, A.w), $.copy(A));
    }
    function Ae(A) {
      Z.equals(A) === false && (r.viewport(A.x, A.y, A.z, A.w), Z.copy(A));
    }
    function pe() {
      r.disable(3042), r.disable(2884), r.disable(2929), r.disable(32823), r.disable(3089), r.disable(2960), r.disable(32926), r.blendEquation(32774), r.blendFunc(1, 0), r.blendFuncSeparate(1, 0, 1, 0), r.colorMask(true, true, true, true), r.clearColor(0, 0, 0, 0), r.depthMask(true), r.depthFunc(513), r.clearDepth(1), r.stencilMask(4294967295), r.stencilFunc(519, 0, 4294967295), r.stencilOp(7680, 7680, 7680), r.clearStencil(0), r.cullFace(1029), r.frontFace(2305), r.polygonOffset(0, 0), r.activeTexture(33984), r.bindFramebuffer(36160, null), n === true && (r.bindFramebuffer(36009, null), r.bindFramebuffer(36008, null)), r.useProgram(null), r.lineWidth(1), r.scissor(0, 0, r.canvas.width, r.canvas.height), r.viewport(0, 0, r.canvas.width, r.canvas.height), h = {}, R = null, q = {}, u = null, d = {}, f = null, m = false, x = null, y = null, g = null, p = null, E = null, S = null, T = null, v = false, C = null, F = null, B = null, z = null, W = null, $.set(0, 0, r.canvas.width, r.canvas.height), Z.set(0, 0, r.canvas.width, r.canvas.height), a.reset(), l.reset(), c.reset();
    }
    return {
      buffers: {
        color: a,
        depth: l,
        stencil: c
      },
      enable: ue,
      disable: xe,
      bindFramebuffer: Ne,
      bindXRFramebuffer: H,
      useProgram: Se,
      setBlending: Te,
      setMaterial: we,
      setFlipSided: Me,
      setCullFace: Y,
      setLineWidth: j,
      setPolygonOffset: ee,
      setScissorTest: le,
      activeTexture: ne,
      bindTexture: M,
      unbindTexture: w,
      compressedTexImage2D: G,
      texImage2D: k,
      texImage3D: ie,
      scissor: ae,
      viewport: Ae,
      reset: pe
    };
  }
  function vm(r, e, t, n, i, s, o) {
    let a = i.isWebGL2, l = i.maxTextures, c = i.maxCubemapSize, h = i.maxTextureSize, u = i.maxSamples, d = /* @__PURE__ */ new WeakMap(), f, m = false;
    try {
      m = typeof OffscreenCanvas < "u" && new OffscreenCanvas(1, 1).getContext("2d") !== null;
    } catch (e2) {
    }
    function x(M, w) {
      return m ? new OffscreenCanvas(M, w) : document.createElementNS("http://www.w3.org/1999/xhtml", "canvas");
    }
    function y(M, w, G, k) {
      let ie = 1;
      if ((M.width > k || M.height > k) && (ie = k / Math.max(M.width, M.height)), ie < 1 || w === true)
        if (typeof HTMLImageElement < "u" && M instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && M instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && M instanceof ImageBitmap) {
          let ae = w ? eu : Math.floor, Ae = ae(ie * M.width), pe = ae(ie * M.height);
          f === void 0 && (f = x(Ae, pe));
          let A = G ? x(Ae, pe) : f;
          return A.width = Ae, A.height = pe, A.getContext("2d").drawImage(M, 0, 0, Ae, pe), console.warn("THREE.WebGLRenderer: Texture has been resized from (" + M.width + "x" + M.height + ") to (" + Ae + "x" + pe + ")."), A;
        } else
          return "data" in M && console.warn("THREE.WebGLRenderer: Image in DataTexture is too big (" + M.width + "x" + M.height + ")."), M;
      return M;
    }
    function g(M) {
      return Za(M.width) && Za(M.height);
    }
    function p(M) {
      return a ? false : M.wrapS !== mt || M.wrapT !== mt || M.minFilter !== ot && M.minFilter !== xt;
    }
    function E(M, w) {
      return M.generateMipmaps && w && M.minFilter !== ot && M.minFilter !== xt;
    }
    function S(M, w, G, k) {
      r.generateMipmap(M);
      let ie = n.get(w);
      ie.__maxMipLevel = Math.log2(Math.max(G, k));
    }
    function T(M, w, G) {
      if (a === false) return w;
      if (M !== null) {
        if (r[M] !== void 0) return r[M];
        console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '" + M + "'");
      }
      let k = w;
      return w === 6403 && (G === 5126 && (k = 33326), G === 5131 && (k = 33325), G === 5121 && (k = 33321)), w === 6407 && (G === 5126 && (k = 34837), G === 5131 && (k = 34843), G === 5121 && (k = 32849)), w === 6408 && (G === 5126 && (k = 34836), G === 5131 && (k = 34842), G === 5121 && (k = 32856)), (k === 33325 || k === 33326 || k === 34842 || k === 34836) && e.get("EXT_color_buffer_float"), k;
    }
    function v(M) {
      return M === ot || M === Na || M === Ba ? 9728 : 9729;
    }
    function C(M) {
      let w = M.target;
      w.removeEventListener("dispose", C), B(w), w.isVideoTexture && d.delete(w), o.memory.textures--;
    }
    function F(M) {
      let w = M.target;
      w.removeEventListener("dispose", F), z(w), o.memory.textures--;
    }
    function B(M) {
      let w = n.get(M);
      w.__webglInit !== void 0 && (r.deleteTexture(w.__webglTexture), n.remove(M));
    }
    function z(M) {
      let w = M.texture, G = n.get(M), k = n.get(w);
      if (M) {
        if (k.__webglTexture !== void 0 && r.deleteTexture(k.__webglTexture), M.depthTexture && M.depthTexture.dispose(), M.isWebGLCubeRenderTarget)
          for (let ie = 0; ie < 6; ie++)
            r.deleteFramebuffer(G.__webglFramebuffer[ie]), G.__webglDepthbuffer && r.deleteRenderbuffer(G.__webglDepthbuffer[ie]);
        else
          r.deleteFramebuffer(G.__webglFramebuffer), G.__webglDepthbuffer && r.deleteRenderbuffer(G.__webglDepthbuffer), G.__webglMultisampledFramebuffer && r.deleteFramebuffer(G.__webglMultisampledFramebuffer), G.__webglColorRenderbuffer && r.deleteRenderbuffer(G.__webglColorRenderbuffer), G.__webglDepthRenderbuffer && r.deleteRenderbuffer(G.__webglDepthRenderbuffer);
        n.remove(w), n.remove(M);
      }
    }
    let W = 0;
    function U() {
      W = 0;
    }
    function L() {
      let M = W;
      return M >= l && console.warn("THREE.WebGLTextures: Trying to use " + M + " texture units while this GPU supports only " + l), W += 1, M;
    }
    function P(M, w) {
      let G = n.get(M);
      if (M.isVideoTexture && Y(M), M.version > 0 && G.__version !== M.version) {
        let k = M.image;
        if (k === void 0)
          console.warn("THREE.WebGLRenderer: Texture marked for update but image is undefined");
        else if (k.complete === false)
          console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");
        else {
          ue(G, M, w);
          return;
        }
      }
      t.activeTexture(33984 + w), t.bindTexture(3553, G.__webglTexture);
    }
    function I(M, w) {
      let G = n.get(M);
      if (M.version > 0 && G.__version !== M.version) {
        ue(G, M, w);
        return;
      }
      t.activeTexture(33984 + w), t.bindTexture(35866, G.__webglTexture);
    }
    function R(M, w) {
      let G = n.get(M);
      if (M.version > 0 && G.__version !== M.version) {
        ue(G, M, w);
        return;
      }
      t.activeTexture(33984 + w), t.bindTexture(32879, G.__webglTexture);
    }
    function q(M, w) {
      let G = n.get(M);
      if (M.version > 0 && G.__version !== M.version) {
        xe(G, M, w);
        return;
      }
      t.activeTexture(33984 + w), t.bindTexture(34067, G.__webglTexture);
    }
    let $ = {
      [Li]: 10497,
      [mt]: 33071,
      [Qs]: 33648
    }, Z = {
      [ot]: 9728,
      [Na]: 9984,
      [Ba]: 9986,
      [xt]: 9729,
      [Qc]: 9985,
      [pa]: 9987
    };
    function se(M, w, G) {
      if (G ? (r.texParameteri(M, 10242, $[w.wrapS]), r.texParameteri(M, 10243, $[w.wrapT]), (M === 32879 || M === 35866) && r.texParameteri(M, 32882, $[w.wrapR]), r.texParameteri(M, 10240, Z[w.magFilter]), r.texParameteri(M, 10241, Z[w.minFilter])) : (r.texParameteri(M, 10242, 33071), r.texParameteri(M, 10243, 33071), (M === 32879 || M === 35866) && r.texParameteri(M, 32882, 33071), (w.wrapS !== mt || w.wrapT !== mt) && console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."), r.texParameteri(M, 10240, v(w.magFilter)), r.texParameteri(M, 10241, v(w.minFilter)), w.minFilter !== ot && w.minFilter !== xt && console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")), e.has("EXT_texture_filter_anisotropic") === true) {
        let k = e.get("EXT_texture_filter_anisotropic");
        if (w.type === en && e.has("OES_texture_float_linear") === false || a === false && w.type === Dr && e.has("OES_texture_half_float_linear") === false) return;
        (w.anisotropy > 1 || n.get(w).__currentAnisotropy) && (r.texParameterf(M, k.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(w.anisotropy, i.getMaxAnisotropy())), n.get(w).__currentAnisotropy = w.anisotropy);
      }
    }
    function re(M, w) {
      M.__webglInit === void 0 && (M.__webglInit = true, w.addEventListener("dispose", C), M.__webglTexture = r.createTexture(), o.memory.textures++);
    }
    function ue(M, w, G) {
      let k = 3553;
      w.isDataTexture2DArray && (k = 35866), w.isDataTexture3D && (k = 32879), re(M, w), t.activeTexture(33984 + G), t.bindTexture(k, M.__webglTexture), r.pixelStorei(37440, w.flipY), r.pixelStorei(37441, w.premultiplyAlpha), r.pixelStorei(3317, w.unpackAlignment), r.pixelStorei(37443, 0);
      let ie = p(w) && g(w.image) === false, ae = y(w.image, ie, false, h), Ae = g(ae) || a, pe = s.convert(w.format), A = s.convert(w.type), J = T(w.internalFormat, pe, A);
      se(k, w, Ae);
      let Q, ce = w.mipmaps;
      if (w.isDepthTexture)
        J = 6402, a ? w.type === en ? J = 36012 : w.type === Rr ? J = 33190 : w.type === Mi ? J = 35056 : J = 33189 : w.type === en && console.error("WebGLRenderer: Floating point depth texture requires WebGL2."), w.format === qn && J === 6402 && w.type !== Ir && w.type !== Rr && (console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."), w.type = Ir, A = s.convert(w.type)), w.format === Ri && J === 6402 && (J = 34041, w.type !== Mi && (console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."), w.type = Mi, A = s.convert(w.type))), t.texImage2D(3553, 0, J, ae.width, ae.height, 0, pe, A, null);
      else if (w.isDataTexture)
        if (ce.length > 0 && Ae) {
          for (let V = 0, fe = ce.length; V < fe; V++)
            Q = ce[V], t.texImage2D(3553, V, J, Q.width, Q.height, 0, pe, A, Q.data);
          w.generateMipmaps = false, M.__maxMipLevel = ce.length - 1;
        } else
          t.texImage2D(3553, 0, J, ae.width, ae.height, 0, pe, A, ae.data), M.__maxMipLevel = 0;
      else if (w.isCompressedTexture) {
        for (let V = 0, fe = ce.length; V < fe; V++)
          Q = ce[V], w.format !== Et && w.format !== xn ? pe !== null ? t.compressedTexImage2D(3553, V, J, Q.width, Q.height, 0, Q.data) : console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()") : t.texImage2D(3553, V, J, Q.width, Q.height, 0, pe, A, Q.data);
        M.__maxMipLevel = ce.length - 1;
      } else if (w.isDataTexture2DArray)
        t.texImage3D(35866, 0, J, ae.width, ae.height, ae.depth, 0, pe, A, ae.data), M.__maxMipLevel = 0;
      else if (w.isDataTexture3D)
        t.texImage3D(32879, 0, J, ae.width, ae.height, ae.depth, 0, pe, A, ae.data), M.__maxMipLevel = 0;
      else if (ce.length > 0 && Ae) {
        for (let V = 0, fe = ce.length; V < fe; V++)
          Q = ce[V], t.texImage2D(3553, V, J, pe, A, Q);
        w.generateMipmaps = false, M.__maxMipLevel = ce.length - 1;
      } else
        t.texImage2D(3553, 0, J, pe, A, ae), M.__maxMipLevel = 0;
      E(w, Ae) && S(k, w, ae.width, ae.height), M.__version = w.version, w.onUpdate && w.onUpdate(w);
    }
    function xe(M, w, G) {
      if (w.image.length !== 6) return;
      re(M, w), t.activeTexture(33984 + G), t.bindTexture(34067, M.__webglTexture), r.pixelStorei(37440, w.flipY), r.pixelStorei(37441, w.premultiplyAlpha), r.pixelStorei(3317, w.unpackAlignment), r.pixelStorei(37443, 0);
      let k = w && (w.isCompressedTexture || w.image[0].isCompressedTexture), ie = w.image[0] && w.image[0].isDataTexture, ae = [];
      for (let V = 0; V < 6; V++)
        !k && !ie ? ae[V] = y(w.image[V], false, true, c) : ae[V] = ie ? w.image[V].image : w.image[V];
      let Ae = ae[0], pe = g(Ae) || a, A = s.convert(w.format), J = s.convert(w.type), Q = T(w.internalFormat, A, J);
      se(34067, w, pe);
      let ce;
      if (k) {
        for (let V = 0; V < 6; V++) {
          ce = ae[V].mipmaps;
          for (let fe = 0; fe < ce.length; fe++) {
            let Ce = ce[fe];
            w.format !== Et && w.format !== xn ? A !== null ? t.compressedTexImage2D(34069 + V, fe, Q, Ce.width, Ce.height, 0, Ce.data) : console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()") : t.texImage2D(34069 + V, fe, Q, Ce.width, Ce.height, 0, A, J, Ce.data);
          }
        }
        M.__maxMipLevel = ce.length - 1;
      } else {
        ce = w.mipmaps;
        for (let V = 0; V < 6; V++)
          if (ie) {
            t.texImage2D(34069 + V, 0, Q, ae[V].width, ae[V].height, 0, A, J, ae[V].data);
            for (let fe = 0; fe < ce.length; fe++) {
              let qe = ce[fe].image[V].image;
              t.texImage2D(34069 + V, fe + 1, Q, qe.width, qe.height, 0, A, J, qe.data);
            }
          } else {
            t.texImage2D(34069 + V, 0, Q, A, J, ae[V]);
            for (let fe = 0; fe < ce.length; fe++) {
              let Ce = ce[fe];
              t.texImage2D(34069 + V, fe + 1, Q, A, J, Ce.image[V]);
            }
          }
        M.__maxMipLevel = ce.length;
      }
      E(w, pe) && S(34067, w, Ae.width, Ae.height), M.__version = w.version, w.onUpdate && w.onUpdate(w);
    }
    function H(M, w, G, k) {
      let ie = w.texture, ae = s.convert(ie.format), Ae = s.convert(ie.type), pe = T(ie.internalFormat, ae, Ae);
      k === 32879 || k === 35866 ? t.texImage3D(k, 0, pe, w.width, w.height, w.depth, 0, ae, Ae, null) : t.texImage2D(k, 0, pe, w.width, w.height, 0, ae, Ae, null), t.bindFramebuffer(36160, M), r.framebufferTexture2D(36160, G, k, n.get(ie).__webglTexture, 0), t.bindFramebuffer(36160, null);
    }
    function Ne(M, w, G) {
      if (r.bindRenderbuffer(36161, M), w.depthBuffer && !w.stencilBuffer) {
        let k = 33189;
        if (G) {
          let ie = w.depthTexture;
          ie && ie.isDepthTexture && (ie.type === en ? k = 36012 : ie.type === Rr && (k = 33190));
          let ae = Me(w);
          r.renderbufferStorageMultisample(36161, ae, k, w.width, w.height);
        } else
          r.renderbufferStorage(36161, k, w.width, w.height);
        r.framebufferRenderbuffer(36160, 36096, 36161, M);
      } else if (w.depthBuffer && w.stencilBuffer) {
        if (G) {
          let k = Me(w);
          r.renderbufferStorageMultisample(36161, k, 35056, w.width, w.height);
        } else
          r.renderbufferStorage(36161, 34041, w.width, w.height);
        r.framebufferRenderbuffer(36160, 33306, 36161, M);
      } else {
        let k = w.texture, ie = s.convert(k.format), ae = s.convert(k.type), Ae = T(k.internalFormat, ie, ae);
        if (G) {
          let pe = Me(w);
          r.renderbufferStorageMultisample(36161, pe, Ae, w.width, w.height);
        } else
          r.renderbufferStorage(36161, Ae, w.width, w.height);
      }
      r.bindRenderbuffer(36161, null);
    }
    function Se(M, w) {
      if (w && w.isWebGLCubeRenderTarget) throw new Error("Depth Texture with cube render targets is not supported");
      if (t.bindFramebuffer(36160, M), !(w.depthTexture && w.depthTexture.isDepthTexture))
        throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");
      (!n.get(w.depthTexture).__webglTexture || w.depthTexture.image.width !== w.width || w.depthTexture.image.height !== w.height) && (w.depthTexture.image.width = w.width, w.depthTexture.image.height = w.height, w.depthTexture.needsUpdate = true), P(w.depthTexture, 0);
      let k = n.get(w.depthTexture).__webglTexture;
      if (w.depthTexture.format === qn)
        r.framebufferTexture2D(36160, 36096, 3553, k, 0);
      else if (w.depthTexture.format === Ri)
        r.framebufferTexture2D(36160, 33306, 3553, k, 0);
      else
        throw new Error("Unknown depthTexture format");
    }
    function ye(M) {
      let w = n.get(M), G = M.isWebGLCubeRenderTarget === true;
      if (M.depthTexture) {
        if (G) throw new Error("target.depthTexture not supported in Cube render targets");
        Se(w.__webglFramebuffer, M);
      } else if (G) {
        w.__webglDepthbuffer = [];
        for (let k = 0; k < 6; k++)
          t.bindFramebuffer(36160, w.__webglFramebuffer[k]), w.__webglDepthbuffer[k] = r.createRenderbuffer(), Ne(w.__webglDepthbuffer[k], M, false);
      } else
        t.bindFramebuffer(36160, w.__webglFramebuffer), w.__webglDepthbuffer = r.createRenderbuffer(), Ne(w.__webglDepthbuffer, M, false);
      t.bindFramebuffer(36160, null);
    }
    function de(M) {
      let w = M.texture, G = n.get(M), k = n.get(w);
      M.addEventListener("dispose", F), k.__webglTexture = r.createTexture(), k.__version = w.version, o.memory.textures++;
      let ie = M.isWebGLCubeRenderTarget === true, ae = M.isWebGLMultisampleRenderTarget === true, Ae = w.isDataTexture3D || w.isDataTexture2DArray, pe = g(M) || a;
      if (a && w.format === xn && (w.type === en || w.type === Dr) && (w.format = Et, console.warn("THREE.WebGLRenderer: Rendering to textures with RGB format is not supported. Using RGBA format instead.")), ie) {
        G.__webglFramebuffer = [];
        for (let A = 0; A < 6; A++)
          G.__webglFramebuffer[A] = r.createFramebuffer();
      } else if (G.__webglFramebuffer = r.createFramebuffer(), ae)
        if (a) {
          G.__webglMultisampledFramebuffer = r.createFramebuffer(), G.__webglColorRenderbuffer = r.createRenderbuffer(), r.bindRenderbuffer(36161, G.__webglColorRenderbuffer);
          let A = s.convert(w.format), J = s.convert(w.type), Q = T(w.internalFormat, A, J), ce = Me(M);
          r.renderbufferStorageMultisample(36161, ce, Q, M.width, M.height), t.bindFramebuffer(36160, G.__webglMultisampledFramebuffer), r.framebufferRenderbuffer(36160, 36064, 36161, G.__webglColorRenderbuffer), r.bindRenderbuffer(36161, null), M.depthBuffer && (G.__webglDepthRenderbuffer = r.createRenderbuffer(), Ne(G.__webglDepthRenderbuffer, M, true)), t.bindFramebuffer(36160, null);
        } else
          console.warn("THREE.WebGLRenderer: WebGLMultisampleRenderTarget can only be used with WebGL2.");
      if (ie) {
        t.bindTexture(34067, k.__webglTexture), se(34067, w, pe);
        for (let A = 0; A < 6; A++)
          H(G.__webglFramebuffer[A], M, 36064, 34069 + A);
        E(w, pe) && S(34067, w, M.width, M.height), t.bindTexture(34067, null);
      } else {
        let A = 3553;
        Ae && (a ? A = w.isDataTexture3D ? 32879 : 35866 : console.warn("THREE.DataTexture3D and THREE.DataTexture2DArray only supported with WebGL2.")), t.bindTexture(A, k.__webglTexture), se(A, w, pe), H(G.__webglFramebuffer, M, 36064, A), E(w, pe) && S(3553, w, M.width, M.height), t.bindTexture(3553, null);
      }
      M.depthBuffer && ye(M);
    }
    function Te(M) {
      let w = M.texture, G = g(M) || a;
      if (E(w, G)) {
        let k = M.isWebGLCubeRenderTarget ? 34067 : 3553, ie = n.get(w).__webglTexture;
        t.bindTexture(k, ie), S(k, w, M.width, M.height), t.bindTexture(k, null);
      }
    }
    function we(M) {
      if (M.isWebGLMultisampleRenderTarget)
        if (a) {
          let w = M.width, G = M.height, k = 16384;
          M.depthBuffer && (k |= 256), M.stencilBuffer && (k |= 1024);
          let ie = n.get(M);
          t.bindFramebuffer(36008, ie.__webglMultisampledFramebuffer), t.bindFramebuffer(36009, ie.__webglFramebuffer), r.blitFramebuffer(0, 0, w, G, 0, 0, w, G, k, 9728), t.bindFramebuffer(36008, null), t.bindFramebuffer(36009, ie.__webglMultisampledFramebuffer);
        } else
          console.warn("THREE.WebGLRenderer: WebGLMultisampleRenderTarget can only be used with WebGL2.");
    }
    function Me(M) {
      return a && M.isWebGLMultisampleRenderTarget ? Math.min(u, M.samples) : 0;
    }
    function Y(M) {
      let w = o.render.frame;
      d.get(M) !== w && (d.set(M, w), M.update());
    }
    let j = false, ee = false;
    function le(M, w) {
      M && M.isWebGLRenderTarget && (j === false && (console.warn("THREE.WebGLTextures.safeSetTexture2D: don't use render targets as textures. Use their .texture property instead."), j = true), M = M.texture), P(M, w);
    }
    function ne(M, w) {
      M && M.isWebGLCubeRenderTarget && (ee === false && (console.warn("THREE.WebGLTextures.safeSetTextureCube: don't use cube render targets as textures. Use their .texture property instead."), ee = true), M = M.texture), q(M, w);
    }
    this.allocateTextureUnit = L, this.resetTextureUnits = U, this.setTexture2D = P, this.setTexture2DArray = I, this.setTexture3D = R, this.setTextureCube = q, this.setupRenderTarget = de, this.updateRenderTargetMipmap = Te, this.updateMultisampleRenderTarget = we, this.safeSetTexture2D = le, this.safeSetTextureCube = ne;
  }
  function _m(r, e, t) {
    let n = t.isWebGL2;
    function i(s) {
      let o;
      if (s === ma) return 5121;
      if (s === nh) return 32819;
      if (s === ih) return 32820;
      if (s === rh) return 33635;
      if (s === Kc) return 5120;
      if (s === eh) return 5122;
      if (s === Ir) return 5123;
      if (s === th) return 5124;
      if (s === Rr) return 5125;
      if (s === en) return 5126;
      if (s === Dr)
        return n ? 5131 : (o = e.get("OES_texture_half_float"), o !== null ? o.HALF_FLOAT_OES : null);
      if (s === sh) return 6406;
      if (s === xn) return 6407;
      if (s === Et) return 6408;
      if (s === oh) return 6409;
      if (s === ah) return 6410;
      if (s === qn) return 6402;
      if (s === Ri) return 34041;
      if (s === lh) return 6403;
      if (s === ch) return 36244;
      if (s === hh) return 33319;
      if (s === uh) return 33320;
      if (s === dh) return 36248;
      if (s === fh) return 36249;
      if (s === za || s === Oa || s === Ua || s === Ha)
        if (o = e.get("WEBGL_compressed_texture_s3tc"), o !== null) {
          if (s === za) return o.COMPRESSED_RGB_S3TC_DXT1_EXT;
          if (s === Oa) return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;
          if (s === Ua) return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;
          if (s === Ha) return o.COMPRESSED_RGBA_S3TC_DXT5_EXT;
        } else
          return null;
      if (s === Ga || s === ka || s === Va || s === Wa)
        if (o = e.get("WEBGL_compressed_texture_pvrtc"), o !== null) {
          if (s === Ga) return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;
          if (s === ka) return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;
          if (s === Va) return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;
          if (s === Wa) return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG;
        } else
          return null;
      if (s === ph)
        return o = e.get("WEBGL_compressed_texture_etc1"), o !== null ? o.COMPRESSED_RGB_ETC1_WEBGL : null;
      if ((s === qa || s === Xa) && (o = e.get("WEBGL_compressed_texture_etc"), o !== null)) {
        if (s === qa) return o.COMPRESSED_RGB8_ETC2;
        if (s === Xa) return o.COMPRESSED_RGBA8_ETC2_EAC;
      }
      if (s === mh || s === gh || s === xh || s === yh || s === vh || s === _h || s === wh || s === bh || s === Mh || s === Sh || s === Eh || s === Th || s === Ah || s === Lh || s === Ch || s === Ph || s === Ih || s === Dh || s === Fh || s === Nh || s === Bh || s === zh || s === Oh || s === Uh || s === Hh || s === Gh || s === kh || s === Vh)
        return o = e.get("WEBGL_compressed_texture_astc"), o !== null ? s : null;
      if (s === Rh)
        return o = e.get("EXT_texture_compression_bptc"), o !== null ? s : null;
      if (s === Mi)
        return n ? 34042 : (o = e.get("WEBGL_depth_texture"), o !== null ? o.UNSIGNED_INT_24_8_WEBGL : null);
    }
    return { convert: i };
  }
  var Xr = class extends et {
    constructor(e = []) {
      super(), this.cameras = e;
    }
  };
  Xr.prototype.isArrayCamera = true;
  var Ht = class extends Ie {
    constructor() {
      super(), this.type = "Group";
    }
  };
  Ht.prototype.isGroup = true;
  var wm = { type: "move" }, Si = class {
    constructor() {
      this._targetRay = null, this._grip = null, this._hand = null;
    }
    getHandSpace() {
      return this._hand === null && (this._hand = new Ht(), this._hand.matrixAutoUpdate = false, this._hand.visible = false, this._hand.joints = {}, this._hand.inputState = { pinching: false }), this._hand;
    }
    getTargetRaySpace() {
      return this._targetRay === null && (this._targetRay = new Ht(), this._targetRay.matrixAutoUpdate = false, this._targetRay.visible = false, this._targetRay.hasLinearVelocity = false, this._targetRay.linearVelocity = new b(), this._targetRay.hasAngularVelocity = false, this._targetRay.angularVelocity = new b()), this._targetRay;
    }
    getGripSpace() {
      return this._grip === null && (this._grip = new Ht(), this._grip.matrixAutoUpdate = false, this._grip.visible = false, this._grip.hasLinearVelocity = false, this._grip.linearVelocity = new b(), this._grip.hasAngularVelocity = false, this._grip.angularVelocity = new b()), this._grip;
    }
    dispatchEvent(e) {
      return this._targetRay !== null && this._targetRay.dispatchEvent(e), this._grip !== null && this._grip.dispatchEvent(e), this._hand !== null && this._hand.dispatchEvent(e), this;
    }
    disconnect(e) {
      return this.dispatchEvent({ type: "disconnected", data: e }), this._targetRay !== null && (this._targetRay.visible = false), this._grip !== null && (this._grip.visible = false), this._hand !== null && (this._hand.visible = false), this;
    }
    update(e, t, n) {
      let i = null, s = null, o = null, a = this._targetRay, l = this._grip, c = this._hand;
      if (e && t.session.visibilityState !== "visible-blurred")
        if (a !== null && (i = t.getPose(e.targetRaySpace, n), i !== null && (a.matrix.fromArray(i.transform.matrix), a.matrix.decompose(a.position, a.rotation, a.scale), i.linearVelocity ? (a.hasLinearVelocity = true, a.linearVelocity.copy(i.linearVelocity)) : a.hasLinearVelocity = false, i.angularVelocity ? (a.hasAngularVelocity = true, a.angularVelocity.copy(i.angularVelocity)) : a.hasAngularVelocity = false, this.dispatchEvent(wm))), c && e.hand) {
          o = true;
          for (let x of e.hand.values()) {
            let y = t.getJointPose(x, n);
            if (c.joints[x.jointName] === void 0) {
              let p = new Ht();
              p.matrixAutoUpdate = false, p.visible = false, c.joints[x.jointName] = p, c.add(p);
            }
            let g = c.joints[x.jointName];
            y !== null && (g.matrix.fromArray(y.transform.matrix), g.matrix.decompose(g.position, g.rotation, g.scale), g.jointRadius = y.radius), g.visible = y !== null;
          }
          let h = c.joints["index-finger-tip"], u = c.joints["thumb-tip"], d = h.position.distanceTo(u.position), f = 0.02, m = 5e-3;
          c.inputState.pinching && d > f + m ? (c.inputState.pinching = false, this.dispatchEvent({
            type: "pinchend",
            handedness: e.handedness,
            target: this
          })) : !c.inputState.pinching && d <= f - m && (c.inputState.pinching = true, this.dispatchEvent({
            type: "pinchstart",
            handedness: e.handedness,
            target: this
          }));
        } else
          l !== null && e.gripSpace && (s = t.getPose(e.gripSpace, n), s !== null && (l.matrix.fromArray(s.transform.matrix), l.matrix.decompose(l.position, l.rotation, l.scale), s.linearVelocity ? (l.hasLinearVelocity = true, l.linearVelocity.copy(s.linearVelocity)) : l.hasLinearVelocity = false, s.angularVelocity ? (l.hasAngularVelocity = true, l.angularVelocity.copy(s.angularVelocity)) : l.hasAngularVelocity = false));
      return a !== null && (a.visible = i !== null), l !== null && (l.visible = s !== null), c !== null && (c.visible = o !== null), this;
    }
  }, io = class extends Vt {
    constructor(e, t) {
      super();
      let n = this, i = e.state, s = null, o = 1, a = null, l = "local-floor", c = null, h = [], u = /* @__PURE__ */ new Map(), d = new et();
      d.layers.enable(1), d.viewport = new Re();
      let f = new et();
      f.layers.enable(2), f.viewport = new Re();
      let m = [d, f], x = new Xr();
      x.layers.enable(1), x.layers.enable(2);
      let y = null, g = null;
      this.enabled = false, this.isPresenting = false, this.getController = function(U) {
        let L = h[U];
        return L === void 0 && (L = new Si(), h[U] = L), L.getTargetRaySpace();
      }, this.getControllerGrip = function(U) {
        let L = h[U];
        return L === void 0 && (L = new Si(), h[U] = L), L.getGripSpace();
      }, this.getHand = function(U) {
        let L = h[U];
        return L === void 0 && (L = new Si(), h[U] = L), L.getHandSpace();
      };
      function p(U) {
        let L = u.get(U.inputSource);
        L && L.dispatchEvent({ type: U.type, data: U.inputSource });
      }
      function E() {
        u.forEach(function(U, L) {
          U.disconnect(L);
        }), u.clear(), y = null, g = null, i.bindXRFramebuffer(null), e.setRenderTarget(e.getRenderTarget()), W.stop(), n.isPresenting = false, n.dispatchEvent({ type: "sessionend" });
      }
      this.setFramebufferScaleFactor = function(U) {
        o = U, n.isPresenting === true && console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.");
      }, this.setReferenceSpaceType = function(U) {
        l = U, n.isPresenting === true && console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.");
      }, this.getReferenceSpace = function() {
        return a;
      }, this.getSession = function() {
        return s;
      }, this.setSession = async function(U) {
        if (s = U, s !== null) {
          s.addEventListener("select", p), s.addEventListener("selectstart", p), s.addEventListener("selectend", p), s.addEventListener("squeeze", p), s.addEventListener("squeezestart", p), s.addEventListener("squeezeend", p), s.addEventListener("end", E), s.addEventListener("inputsourceschange", S);
          let L = t.getContextAttributes();
          L.xrCompatible !== true && await t.makeXRCompatible();
          let P = {
            antialias: L.antialias,
            alpha: L.alpha,
            depth: L.depth,
            stencil: L.stencil,
            framebufferScaleFactor: o
          }, I = new XRWebGLLayer(s, t, P);
          s.updateRenderState({ baseLayer: I }), a = await s.requestReferenceSpace(l), W.setContext(s), W.start(), n.isPresenting = true, n.dispatchEvent({ type: "sessionstart" });
        }
      };
      function S(U) {
        let L = s.inputSources;
        for (let P = 0; P < h.length; P++)
          u.set(L[P], h[P]);
        for (let P = 0; P < U.removed.length; P++) {
          let I = U.removed[P], R = u.get(I);
          R && (R.dispatchEvent({ type: "disconnected", data: I }), u.delete(I));
        }
        for (let P = 0; P < U.added.length; P++) {
          let I = U.added[P], R = u.get(I);
          R && R.dispatchEvent({ type: "connected", data: I });
        }
      }
      let T = new b(), v = new b();
      function C(U, L, P) {
        T.setFromMatrixPosition(L.matrixWorld), v.setFromMatrixPosition(P.matrixWorld);
        let I = T.distanceTo(v), R = L.projectionMatrix.elements, q = P.projectionMatrix.elements, $ = R[14] / (R[10] - 1), Z = R[14] / (R[10] + 1), se = (R[9] + 1) / R[5], re = (R[9] - 1) / R[5], ue = (R[8] - 1) / R[0], xe = (q[8] + 1) / q[0], H = $ * ue, Ne = $ * xe, Se = I / (-ue + xe), ye = Se * -ue;
        L.matrixWorld.decompose(U.position, U.quaternion, U.scale), U.translateX(ye), U.translateZ(Se), U.matrixWorld.compose(U.position, U.quaternion, U.scale), U.matrixWorldInverse.copy(U.matrixWorld).invert();
        let de = $ + Se, Te = Z + Se, we = H - ye, Me = Ne + (I - ye), Y = se * Z / Te * de, j = re * Z / Te * de;
        U.projectionMatrix.makePerspective(we, Me, Y, j, de, Te);
      }
      function F(U, L) {
        L === null ? U.matrixWorld.copy(U.matrix) : U.matrixWorld.multiplyMatrices(L.matrixWorld, U.matrix), U.matrixWorldInverse.copy(U.matrixWorld).invert();
      }
      this.getCamera = function(U) {
        x.near = f.near = d.near = U.near, x.far = f.far = d.far = U.far, (y !== x.near || g !== x.far) && (s.updateRenderState({
          depthNear: x.near,
          depthFar: x.far
        }), y = x.near, g = x.far);
        let L = U.parent, P = x.cameras;
        F(x, L);
        for (let R = 0; R < P.length; R++)
          F(P[R], L);
        U.matrixWorld.copy(x.matrixWorld), U.matrix.copy(x.matrix), U.matrix.decompose(U.position, U.quaternion, U.scale);
        let I = U.children;
        for (let R = 0, q = I.length; R < q; R++)
          I[R].updateMatrixWorld(true);
        return P.length === 2 ? C(x, d, f) : x.projectionMatrix.copy(d.projectionMatrix), x;
      };
      let B = null;
      function z(U, L) {
        if (c = L.getViewerPose(a), c !== null) {
          let I = c.views, R = s.renderState.baseLayer;
          i.bindXRFramebuffer(R.framebuffer);
          let q = false;
          I.length !== x.cameras.length && (x.cameras.length = 0, q = true);
          for (let $ = 0; $ < I.length; $++) {
            let Z = I[$], se = R.getViewport(Z), re = m[$];
            re.matrix.fromArray(Z.transform.matrix), re.projectionMatrix.fromArray(Z.projectionMatrix), re.viewport.set(se.x, se.y, se.width, se.height), $ === 0 && x.matrix.copy(re.matrix), q === true && x.cameras.push(re);
          }
        }
        let P = s.inputSources;
        for (let I = 0; I < h.length; I++) {
          let R = h[I], q = P[I];
          R.update(q, L, a);
        }
        B && B(U, L);
      }
      let W = new sc();
      W.setAnimationLoop(z), this.setAnimationLoop = function(U) {
        B = U;
      }, this.dispose = function() {
      };
    }
  };
  function bm(r) {
    function e(g, p) {
      g.fogColor.value.copy(p.color), p.isFog ? (g.fogNear.value = p.near, g.fogFar.value = p.far) : p.isFogExp2 && (g.fogDensity.value = p.density);
    }
    function t(g, p, E, S) {
      p.isMeshBasicMaterial ? n(g, p) : p.isMeshLambertMaterial ? (n(g, p), l(g, p)) : p.isMeshToonMaterial ? (n(g, p), h(g, p)) : p.isMeshPhongMaterial ? (n(g, p), c(g, p)) : p.isMeshStandardMaterial ? (n(g, p), p.isMeshPhysicalMaterial ? d(g, p) : u(g, p)) : p.isMeshMatcapMaterial ? (n(g, p), f(g, p)) : p.isMeshDepthMaterial ? (n(g, p), m(g, p)) : p.isMeshDistanceMaterial ? (n(g, p), x(g, p)) : p.isMeshNormalMaterial ? (n(g, p), y(g, p)) : p.isLineBasicMaterial ? (i(g, p), p.isLineDashedMaterial && s(g, p)) : p.isPointsMaterial ? o(g, p, E, S) : p.isSpriteMaterial ? a(g, p) : p.isShadowMaterial ? (g.color.value.copy(p.color), g.opacity.value = p.opacity) : p.isShaderMaterial && (p.uniformsNeedUpdate = false);
    }
    function n(g, p) {
      g.opacity.value = p.opacity, p.color && g.diffuse.value.copy(p.color), p.emissive && g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity), p.map && (g.map.value = p.map), p.alphaMap && (g.alphaMap.value = p.alphaMap), p.specularMap && (g.specularMap.value = p.specularMap);
      let E = r.get(p).envMap;
      if (E) {
        g.envMap.value = E, g.flipEnvMap.value = E.isCubeTexture && E._needsFlipEnvMap ? -1 : 1, g.reflectivity.value = p.reflectivity, g.refractionRatio.value = p.refractionRatio;
        let v = r.get(E).__maxMipLevel;
        v !== void 0 && (g.maxMipLevel.value = v);
      }
      p.lightMap && (g.lightMap.value = p.lightMap, g.lightMapIntensity.value = p.lightMapIntensity), p.aoMap && (g.aoMap.value = p.aoMap, g.aoMapIntensity.value = p.aoMapIntensity);
      let S;
      p.map ? S = p.map : p.specularMap ? S = p.specularMap : p.displacementMap ? S = p.displacementMap : p.normalMap ? S = p.normalMap : p.bumpMap ? S = p.bumpMap : p.roughnessMap ? S = p.roughnessMap : p.metalnessMap ? S = p.metalnessMap : p.alphaMap ? S = p.alphaMap : p.emissiveMap ? S = p.emissiveMap : p.clearcoatMap ? S = p.clearcoatMap : p.clearcoatNormalMap ? S = p.clearcoatNormalMap : p.clearcoatRoughnessMap && (S = p.clearcoatRoughnessMap), S !== void 0 && (S.isWebGLRenderTarget && (S = S.texture), S.matrixAutoUpdate === true && S.updateMatrix(), g.uvTransform.value.copy(S.matrix));
      let T;
      p.aoMap ? T = p.aoMap : p.lightMap && (T = p.lightMap), T !== void 0 && (T.isWebGLRenderTarget && (T = T.texture), T.matrixAutoUpdate === true && T.updateMatrix(), g.uv2Transform.value.copy(T.matrix));
    }
    function i(g, p) {
      g.diffuse.value.copy(p.color), g.opacity.value = p.opacity;
    }
    function s(g, p) {
      g.dashSize.value = p.dashSize, g.totalSize.value = p.dashSize + p.gapSize, g.scale.value = p.scale;
    }
    function o(g, p, E, S) {
      g.diffuse.value.copy(p.color), g.opacity.value = p.opacity, g.size.value = p.size * E, g.scale.value = S * 0.5, p.map && (g.map.value = p.map), p.alphaMap && (g.alphaMap.value = p.alphaMap);
      let T;
      p.map ? T = p.map : p.alphaMap && (T = p.alphaMap), T !== void 0 && (T.matrixAutoUpdate === true && T.updateMatrix(), g.uvTransform.value.copy(T.matrix));
    }
    function a(g, p) {
      g.diffuse.value.copy(p.color), g.opacity.value = p.opacity, g.rotation.value = p.rotation, p.map && (g.map.value = p.map), p.alphaMap && (g.alphaMap.value = p.alphaMap);
      let E;
      p.map ? E = p.map : p.alphaMap && (E = p.alphaMap), E !== void 0 && (E.matrixAutoUpdate === true && E.updateMatrix(), g.uvTransform.value.copy(E.matrix));
    }
    function l(g, p) {
      p.emissiveMap && (g.emissiveMap.value = p.emissiveMap);
    }
    function c(g, p) {
      g.specular.value.copy(p.specular), g.shininess.value = Math.max(p.shininess, 1e-4), p.emissiveMap && (g.emissiveMap.value = p.emissiveMap), p.bumpMap && (g.bumpMap.value = p.bumpMap, g.bumpScale.value = p.bumpScale, p.side === $e && (g.bumpScale.value *= -1)), p.normalMap && (g.normalMap.value = p.normalMap, g.normalScale.value.copy(p.normalScale), p.side === $e && g.normalScale.value.negate()), p.displacementMap && (g.displacementMap.value = p.displacementMap, g.displacementScale.value = p.displacementScale, g.displacementBias.value = p.displacementBias);
    }
    function h(g, p) {
      p.gradientMap && (g.gradientMap.value = p.gradientMap), p.emissiveMap && (g.emissiveMap.value = p.emissiveMap), p.bumpMap && (g.bumpMap.value = p.bumpMap, g.bumpScale.value = p.bumpScale, p.side === $e && (g.bumpScale.value *= -1)), p.normalMap && (g.normalMap.value = p.normalMap, g.normalScale.value.copy(p.normalScale), p.side === $e && g.normalScale.value.negate()), p.displacementMap && (g.displacementMap.value = p.displacementMap, g.displacementScale.value = p.displacementScale, g.displacementBias.value = p.displacementBias);
    }
    function u(g, p) {
      g.roughness.value = p.roughness, g.metalness.value = p.metalness, p.roughnessMap && (g.roughnessMap.value = p.roughnessMap), p.metalnessMap && (g.metalnessMap.value = p.metalnessMap), p.emissiveMap && (g.emissiveMap.value = p.emissiveMap), p.bumpMap && (g.bumpMap.value = p.bumpMap, g.bumpScale.value = p.bumpScale, p.side === $e && (g.bumpScale.value *= -1)), p.normalMap && (g.normalMap.value = p.normalMap, g.normalScale.value.copy(p.normalScale), p.side === $e && g.normalScale.value.negate()), p.displacementMap && (g.displacementMap.value = p.displacementMap, g.displacementScale.value = p.displacementScale, g.displacementBias.value = p.displacementBias), r.get(p).envMap && (g.envMapIntensity.value = p.envMapIntensity);
    }
    function d(g, p) {
      u(g, p), g.reflectivity.value = p.reflectivity, g.clearcoat.value = p.clearcoat, g.clearcoatRoughness.value = p.clearcoatRoughness, p.sheen && g.sheen.value.copy(p.sheen), p.clearcoatMap && (g.clearcoatMap.value = p.clearcoatMap), p.clearcoatRoughnessMap && (g.clearcoatRoughnessMap.value = p.clearcoatRoughnessMap), p.clearcoatNormalMap && (g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale), g.clearcoatNormalMap.value = p.clearcoatNormalMap, p.side === $e && g.clearcoatNormalScale.value.negate()), g.transmission.value = p.transmission, p.transmissionMap && (g.transmissionMap.value = p.transmissionMap);
    }
    function f(g, p) {
      p.matcap && (g.matcap.value = p.matcap), p.bumpMap && (g.bumpMap.value = p.bumpMap, g.bumpScale.value = p.bumpScale, p.side === $e && (g.bumpScale.value *= -1)), p.normalMap && (g.normalMap.value = p.normalMap, g.normalScale.value.copy(p.normalScale), p.side === $e && g.normalScale.value.negate()), p.displacementMap && (g.displacementMap.value = p.displacementMap, g.displacementScale.value = p.displacementScale, g.displacementBias.value = p.displacementBias);
    }
    function m(g, p) {
      p.displacementMap && (g.displacementMap.value = p.displacementMap, g.displacementScale.value = p.displacementScale, g.displacementBias.value = p.displacementBias);
    }
    function x(g, p) {
      p.displacementMap && (g.displacementMap.value = p.displacementMap, g.displacementScale.value = p.displacementScale, g.displacementBias.value = p.displacementBias), g.referencePosition.value.copy(p.referencePosition), g.nearDistance.value = p.nearDistance, g.farDistance.value = p.farDistance;
    }
    function y(g, p) {
      p.bumpMap && (g.bumpMap.value = p.bumpMap, g.bumpScale.value = p.bumpScale, p.side === $e && (g.bumpScale.value *= -1)), p.normalMap && (g.normalMap.value = p.normalMap, g.normalScale.value.copy(p.normalScale), p.side === $e && g.normalScale.value.negate()), p.displacementMap && (g.displacementMap.value = p.displacementMap, g.displacementScale.value = p.displacementScale, g.displacementBias.value = p.displacementBias);
    }
    return {
      refreshFogUniforms: e,
      refreshMaterialUniforms: t
    };
  }
  function Mm() {
    let r = document.createElementNS("http://www.w3.org/1999/xhtml", "canvas");
    return r.style.display = "block", r;
  }
  function De(r) {
    r = r || {};
    let e = r.canvas !== void 0 ? r.canvas : Mm(), t = r.context !== void 0 ? r.context : null, n = r.alpha !== void 0 ? r.alpha : false, i = r.depth !== void 0 ? r.depth : true, s = r.stencil !== void 0 ? r.stencil : true, o = r.antialias !== void 0 ? r.antialias : false, a = r.premultipliedAlpha !== void 0 ? r.premultipliedAlpha : true, l = r.preserveDrawingBuffer !== void 0 ? r.preserveDrawingBuffer : false, c = r.powerPreference !== void 0 ? r.powerPreference : "default", h = r.failIfMajorPerformanceCaveat !== void 0 ? r.failIfMajorPerformanceCaveat : false, u = null, d = null, f = [], m = [];
    this.domElement = e, this.debug = {
      /**
       * Enables error checking and reporting when shader programs are being compiled
       * @type {boolean}
       */
      checkShaderErrors: true
    }, this.autoClear = true, this.autoClearColor = true, this.autoClearDepth = true, this.autoClearStencil = true, this.sortObjects = true, this.clippingPlanes = [], this.localClippingEnabled = false, this.gammaFactor = 2, this.outputEncoding = si, this.physicallyCorrectLights = false, this.toneMapping = bi, this.toneMappingExposure = 1;
    let x = this, y = false, g = 0, p = 0, E = null, S = -1, T = null, v = new Re(), C = new Re(), F = null, B = e.width, z = e.height, W = 1, U = null, L = null, P = new Re(0, 0, B, z), I = new Re(0, 0, B, z), R = false, q = new Jn(), $ = false, Z = false, se = new he(), re = new b(), ue = { background: null, fog: null, environment: null, overrideMaterial: null, isScene: true };
    function xe() {
      return E === null ? W : 1;
    }
    let H = t;
    function Ne(_, N) {
      for (let D = 0; D < _.length; D++) {
        let O = _[D], te = e.getContext(O, N);
        if (te !== null) return te;
      }
      return null;
    }
    try {
      let _ = {
        alpha: n,
        depth: i,
        stencil: s,
        antialias: o,
        premultipliedAlpha: a,
        preserveDrawingBuffer: l,
        powerPreference: c,
        failIfMajorPerformanceCaveat: h
      };
      if (e.addEventListener("webglcontextlost", fe, false), e.addEventListener("webglcontextrestored", Ce, false), H === null) {
        let N = ["webgl2", "webgl", "experimental-webgl"];
        if (x.isWebGL1Renderer === true && N.shift(), H = Ne(N, _), H === null)
          throw Ne(N) ? new Error("Error creating WebGL context with your selected attributes.") : new Error("Error creating WebGL context.");
      }
      H.getShaderPrecisionFormat === void 0 && (H.getShaderPrecisionFormat = function() {
        return { rangeMin: 1, rangeMax: 1, precision: 1 };
      });
    } catch (_) {
      throw console.error("THREE.WebGLRenderer: " + _.message), _;
    }
    let Se, ye, de, Te, we, Me, Y, j, ee, le, ne, M, w, G, k, ie, ae, Ae, pe, A, J, Q;
    function ce() {
      Se = new Xf(H), ye = new Vf(H, Se, r), Se.init(ye), J = new _m(H, Se, ye), de = new ym(H, Se, ye), Te = new Jf(H), we = new om(), Me = new vm(H, Se, de, we, ye, J, Te), Y = new qf(x), j = new xu(H, ye), Q = new Gf(H, Se, j, ye), ee = new Yf(H, j, Te, Q), le = new Kf(H, ee, j, Te), Ae = new Qf(H), k = new Wf(we), ne = new sm(x, Y, Se, ye, Q, k), M = new bm(we), w = new cm(we), G = new mm(Se, ye), ae = new Hf(x, Y, de, le, a), ie = new fc(x, le, ye), pe = new kf(H, Se, Te, ye), A = new Zf(H, Se, Te, ye), Te.programs = ne.programs, x.capabilities = ye, x.extensions = Se, x.properties = we, x.renderLists = w, x.shadowMap = ie, x.state = de, x.info = Te;
    }
    ce();
    let V = new io(x, H);
    this.xr = V, this.getContext = function() {
      return H;
    }, this.getContextAttributes = function() {
      return H.getContextAttributes();
    }, this.forceContextLoss = function() {
      let _ = Se.get("WEBGL_lose_context");
      _ && _.loseContext();
    }, this.forceContextRestore = function() {
      let _ = Se.get("WEBGL_lose_context");
      _ && _.restoreContext();
    }, this.getPixelRatio = function() {
      return W;
    }, this.setPixelRatio = function(_) {
      _ !== void 0 && (W = _, this.setSize(B, z, false));
    }, this.getSize = function(_) {
      return _ === void 0 && (console.warn("WebGLRenderer: .getsize() now requires a Vector2 as an argument"), _ = new X()), _.set(B, z);
    }, this.setSize = function(_, N, D) {
      if (V.isPresenting) {
        console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");
        return;
      }
      B = _, z = N, e.width = Math.floor(_ * W), e.height = Math.floor(N * W), D !== false && (e.style.width = _ + "px", e.style.height = N + "px"), this.setViewport(0, 0, _, N);
    }, this.getDrawingBufferSize = function(_) {
      return _ === void 0 && (console.warn("WebGLRenderer: .getdrawingBufferSize() now requires a Vector2 as an argument"), _ = new X()), _.set(B * W, z * W).floor();
    }, this.setDrawingBufferSize = function(_, N, D) {
      B = _, z = N, W = D, e.width = Math.floor(_ * D), e.height = Math.floor(N * D), this.setViewport(0, 0, _, N);
    }, this.getCurrentViewport = function(_) {
      return _ === void 0 && (console.warn("WebGLRenderer: .getCurrentViewport() now requires a Vector4 as an argument"), _ = new Re()), _.copy(v);
    }, this.getViewport = function(_) {
      return _.copy(P);
    }, this.setViewport = function(_, N, D, O) {
      _.isVector4 ? P.set(_.x, _.y, _.z, _.w) : P.set(_, N, D, O), de.viewport(v.copy(P).multiplyScalar(W).floor());
    }, this.getScissor = function(_) {
      return _.copy(I);
    }, this.setScissor = function(_, N, D, O) {
      _.isVector4 ? I.set(_.x, _.y, _.z, _.w) : I.set(_, N, D, O), de.scissor(C.copy(I).multiplyScalar(W).floor());
    }, this.getScissorTest = function() {
      return R;
    }, this.setScissorTest = function(_) {
      de.setScissorTest(R = _);
    }, this.setOpaqueSort = function(_) {
      U = _;
    }, this.setTransparentSort = function(_) {
      L = _;
    }, this.getClearColor = function(_) {
      return _ === void 0 && (console.warn("WebGLRenderer: .getClearColor() now requires a Color as an argument"), _ = new oe()), _.copy(ae.getClearColor());
    }, this.setClearColor = function() {
      ae.setClearColor.apply(ae, arguments);
    }, this.getClearAlpha = function() {
      return ae.getClearAlpha();
    }, this.setClearAlpha = function() {
      ae.setClearAlpha.apply(ae, arguments);
    }, this.clear = function(_, N, D) {
      let O = 0;
      (_ === void 0 || _) && (O |= 16384), (N === void 0 || N) && (O |= 256), (D === void 0 || D) && (O |= 1024), H.clear(O);
    }, this.clearColor = function() {
      this.clear(true, false, false);
    }, this.clearDepth = function() {
      this.clear(false, true, false);
    }, this.clearStencil = function() {
      this.clear(false, false, true);
    }, this.dispose = function() {
      e.removeEventListener("webglcontextlost", fe, false), e.removeEventListener("webglcontextrestored", Ce, false), w.dispose(), G.dispose(), we.dispose(), Y.dispose(), le.dispose(), Q.dispose(), V.dispose(), V.removeEventListener("sessionstart", wa), V.removeEventListener("sessionend", ba), un.stop();
    };
    function fe(_) {
      _.preventDefault(), console.log("THREE.WebGLRenderer: Context Lost."), y = true;
    }
    function Ce() {
      console.log("THREE.WebGLRenderer: Context Restored."), y = false;
      let _ = Te.autoReset, N = ie.enabled, D = ie.autoUpdate, O = ie.needsUpdate, te = ie.type;
      ce(), Te.autoReset = _, ie.enabled = N, ie.autoUpdate = D, ie.needsUpdate = O, ie.type = te;
    }
    function qe(_) {
      let N = _.target;
      N.removeEventListener("dispose", qe), hn(N);
    }
    function hn(_) {
      Ve(_), we.remove(_);
    }
    function Ve(_) {
      let N = we.get(_).programs;
      N !== void 0 && N.forEach(function(D) {
        ne.releaseProgram(D);
      });
    }
    function Dt(_, N) {
      _.render(function(D) {
        x.renderBufferImmediate(D, N);
      });
    }
    this.renderBufferImmediate = function(_, N) {
      Q.initAttributes();
      let D = we.get(_);
      _.hasPositions && !D.position && (D.position = H.createBuffer()), _.hasNormals && !D.normal && (D.normal = H.createBuffer()), _.hasUvs && !D.uv && (D.uv = H.createBuffer()), _.hasColors && !D.color && (D.color = H.createBuffer());
      let O = N.getAttributes();
      _.hasPositions && (H.bindBuffer(34962, D.position), H.bufferData(34962, _.positionArray, 35048), Q.enableAttribute(O.position), H.vertexAttribPointer(O.position, 3, 5126, false, 0, 0)), _.hasNormals && (H.bindBuffer(34962, D.normal), H.bufferData(34962, _.normalArray, 35048), Q.enableAttribute(O.normal), H.vertexAttribPointer(O.normal, 3, 5126, false, 0, 0)), _.hasUvs && (H.bindBuffer(34962, D.uv), H.bufferData(34962, _.uvArray, 35048), Q.enableAttribute(O.uv), H.vertexAttribPointer(O.uv, 2, 5126, false, 0, 0)), _.hasColors && (H.bindBuffer(34962, D.color), H.bufferData(34962, _.colorArray, 35048), Q.enableAttribute(O.color), H.vertexAttribPointer(O.color, 3, 5126, false, 0, 0)), Q.disableUnusedAttributes(), H.drawArrays(4, 0, _.count), _.count = 0;
    }, this.renderBufferDirect = function(_, N, D, O, te, Ee) {
      N === null && (N = ue);
      let me = te.isMesh && te.matrixWorld.determinant() < 0, _e = Aa(_, N, O, te);
      de.setMaterial(O, me);
      let Be = D.index, ve = D.attributes.position;
      if (Be === null) {
        if (ve === void 0 || ve.count === 0) return;
      } else if (Be.count === 0)
        return;
      let Le = 1;
      O.wireframe === true && (Be = ee.getWireframeAttribute(D), Le = 2), (O.morphTargets || O.morphNormals) && Ae.update(te, D, O, _e), Q.setup(te, O, _e, D, Be);
      let ge, Pe = pe;
      Be !== null && (ge = j.get(Be), Pe = A, Pe.setIndex(ge));
      let At = Be !== null ? Be.count : ve.count, st = D.drawRange.start * Le, dn = D.drawRange.count * Le, Ye = Ee !== null ? Ee.start * Le : 0, fn = Ee !== null ? Ee.count * Le : 1 / 0, Xe = Math.max(st, Ye), ms = Math.min(At, st + dn, Ye + fn) - 1, ct = Math.max(0, ms - Xe + 1);
      if (ct !== 0) {
        if (te.isMesh)
          O.wireframe === true ? (de.setLineWidth(O.wireframeLinewidth * xe()), Pe.setMode(1)) : Pe.setMode(4);
        else if (te.isLine) {
          let Ft = O.linewidth;
          Ft === void 0 && (Ft = 1), de.setLineWidth(Ft * xe()), te.isLineSegments ? Pe.setMode(1) : te.isLineLoop ? Pe.setMode(2) : Pe.setMode(3);
        } else te.isPoints ? Pe.setMode(0) : te.isSprite && Pe.setMode(4);
        if (te.isInstancedMesh)
          Pe.renderInstances(Xe, ct, te.count);
        else if (D.isInstancedBufferGeometry) {
          let Ft = Math.min(D.instanceCount, D._maxInstanceCount);
          Pe.renderInstances(Xe, ct, Ft);
        } else
          Pe.render(Xe, ct);
      }
    }, this.compile = function(_, N) {
      d = G.get(_), d.init(), _.traverseVisible(function(D) {
        D.isLight && D.layers.test(N.layers) && (d.pushLight(D), D.castShadow && d.pushShadow(D));
      }), d.setupLights(), _.traverse(function(D) {
        let O = D.material;
        if (O)
          if (Array.isArray(O))
            for (let te = 0; te < O.length; te++) {
              let Ee = O[te];
              ps(Ee, _, D);
            }
          else
            ps(O, _, D);
      });
    };
    let _t = null;
    function _c(_) {
      _t && _t(_);
    }
    function wa() {
      un.stop();
    }
    function ba() {
      un.start();
    }
    let un = new sc();
    un.setAnimationLoop(_c), typeof window < "u" && un.setContext(window), this.setAnimationLoop = function(_) {
      _t = _, V.setAnimationLoop(_), _ === null ? un.stop() : un.start();
    }, V.addEventListener("sessionstart", wa), V.addEventListener("sessionend", ba), this.render = function(_, N) {
      let D, O;
      if (arguments[2] !== void 0 && (console.warn("THREE.WebGLRenderer.render(): the renderTarget argument has been removed. Use .setRenderTarget() instead."), D = arguments[2]), arguments[3] !== void 0 && (console.warn("THREE.WebGLRenderer.render(): the forceClear argument has been removed. Use .clear() instead."), O = arguments[3]), N !== void 0 && N.isCamera !== true) {
        console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");
        return;
      }
      if (y === true) return;
      _.autoUpdate === true && _.updateMatrixWorld(), N.parent === null && N.updateMatrixWorld(), V.enabled === true && V.isPresenting === true && (N = V.getCamera(N)), _.isScene === true && _.onBeforeRender(x, _, N, D || E), d = G.get(_, m.length), d.init(), m.push(d), se.multiplyMatrices(N.projectionMatrix, N.matrixWorldInverse), q.setFromProjectionMatrix(se), Z = this.localClippingEnabled, $ = k.init(this.clippingPlanes, Z, N), u = w.get(_, f.length), u.init(), f.push(u), Ma(_, N, 0, x.sortObjects), u.finish(), x.sortObjects === true && u.sort(U, L), $ === true && k.beginShadows();
      let te = d.state.shadowsArray;
      ie.render(te, _, N), d.setupLights(), d.setupLightsView(N), $ === true && k.endShadows(), this.info.autoReset === true && this.info.reset(), D !== void 0 && this.setRenderTarget(D), ae.render(u, _, N, O);
      let Ee = u.opaque, me = u.transparent;
      Ee.length > 0 && Sa(Ee, _, N), me.length > 0 && Sa(me, _, N), E !== null && (Me.updateRenderTargetMipmap(E), Me.updateMultisampleRenderTarget(E)), _.isScene === true && _.onAfterRender(x, _, N), de.buffers.depth.setTest(true), de.buffers.depth.setMask(true), de.buffers.color.setMask(true), de.setPolygonOffset(false), Q.resetDefaultState(), S = -1, T = null, m.pop(), m.length > 0 ? d = m[m.length - 1] : d = null, f.pop(), f.length > 0 ? u = f[f.length - 1] : u = null;
    };
    function Ma(_, N, D, O) {
      if (_.visible === false) return;
      if (_.layers.test(N.layers)) {
        if (_.isGroup)
          D = _.renderOrder;
        else if (_.isLOD)
          _.autoUpdate === true && _.update(N);
        else if (_.isLight)
          d.pushLight(_), _.castShadow && d.pushShadow(_);
        else if (_.isSprite) {
          if (!_.frustumCulled || q.intersectsSprite(_)) {
            O && re.setFromMatrixPosition(_.matrixWorld).applyMatrix4(se);
            let me = le.update(_), _e = _.material;
            _e.visible && u.push(_, me, _e, D, re.z, null);
          }
        } else if (_.isImmediateRenderObject)
          O && re.setFromMatrixPosition(_.matrixWorld).applyMatrix4(se), u.push(_, null, _.material, D, re.z, null);
        else if ((_.isMesh || _.isLine || _.isPoints) && (_.isSkinnedMesh && _.skeleton.frame !== Te.render.frame && (_.skeleton.update(), _.skeleton.frame = Te.render.frame), !_.frustumCulled || q.intersectsObject(_))) {
          O && re.setFromMatrixPosition(_.matrixWorld).applyMatrix4(se);
          let me = le.update(_), _e = _.material;
          if (Array.isArray(_e)) {
            let Be = me.groups;
            for (let ve = 0, Le = Be.length; ve < Le; ve++) {
              let ge = Be[ve], Pe = _e[ge.materialIndex];
              Pe && Pe.visible && u.push(_, me, Pe, D, re.z, ge);
            }
          } else _e.visible && u.push(_, me, _e, D, re.z, null);
        }
      }
      let Ee = _.children;
      for (let me = 0, _e = Ee.length; me < _e; me++)
        Ma(Ee[me], N, D, O);
    }
    function Sa(_, N, D) {
      let O = N.isScene === true ? N.overrideMaterial : null;
      for (let te = 0, Ee = _.length; te < Ee; te++) {
        let me = _[te], _e = me.object, Be = me.geometry, ve = O === null ? me.material : O, Le = me.group;
        if (D.isArrayCamera) {
          let ge = D.cameras;
          for (let Pe = 0, At = ge.length; Pe < At; Pe++) {
            let st = ge[Pe];
            _e.layers.test(st.layers) && (de.viewport(v.copy(st.viewport)), d.setupLightsView(st), Ea(_e, N, st, Be, ve, Le));
          }
        } else
          Ea(_e, N, D, Be, ve, Le);
      }
    }
    function Ea(_, N, D, O, te, Ee) {
      if (_.onBeforeRender(x, N, D, O, te, Ee), _.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse, _.matrixWorld), _.normalMatrix.getNormalMatrix(_.modelViewMatrix), _.isImmediateRenderObject) {
        let me = Aa(D, N, te, _);
        de.setMaterial(te), Q.reset(), Dt(_, me);
      } else
        x.renderBufferDirect(D, N, O, te, _, Ee);
      _.onAfterRender(x, N, D, O, te, Ee);
    }
    function ps(_, N, D) {
      N.isScene !== true && (N = ue);
      let O = we.get(_), te = d.state.lights, Ee = d.state.shadowsArray, me = te.state.version, _e = ne.getParameters(_, te.state, Ee, N, D), Be = ne.getProgramCacheKey(_e), ve = O.programs;
      O.environment = _.isMeshStandardMaterial ? N.environment : null, O.fog = N.fog, O.envMap = Y.get(_.envMap || O.environment), ve === void 0 && (_.addEventListener("dispose", qe), ve = /* @__PURE__ */ new Map(), O.programs = ve);
      let Le = ve.get(Be);
      if (Le !== void 0) {
        if (O.currentProgram === Le && O.lightsStateVersion === me)
          return Ta(_, _e), Le;
      } else
        _e.uniforms = ne.getUniforms(_), _.onBuild(_e, x), _.onBeforeCompile(_e, x), Le = ne.acquireProgram(_e, Be), ve.set(Be, Le), O.uniforms = _e.uniforms;
      let ge = O.uniforms;
      (!_.isShaderMaterial && !_.isRawShaderMaterial || _.clipping === true) && (ge.clippingPlanes = k.uniform), Ta(_, _e), O.needsLights = bc(_), O.lightsStateVersion = me, O.needsLights && (ge.ambientLightColor.value = te.state.ambient, ge.lightProbe.value = te.state.probe, ge.directionalLights.value = te.state.directional, ge.directionalLightShadows.value = te.state.directionalShadow, ge.spotLights.value = te.state.spot, ge.spotLightShadows.value = te.state.spotShadow, ge.rectAreaLights.value = te.state.rectArea, ge.ltc_1.value = te.state.rectAreaLTC1, ge.ltc_2.value = te.state.rectAreaLTC2, ge.pointLights.value = te.state.point, ge.pointLightShadows.value = te.state.pointShadow, ge.hemisphereLights.value = te.state.hemi, ge.directionalShadowMap.value = te.state.directionalShadowMap, ge.directionalShadowMatrix.value = te.state.directionalShadowMatrix, ge.spotShadowMap.value = te.state.spotShadowMap, ge.spotShadowMatrix.value = te.state.spotShadowMatrix, ge.pointShadowMap.value = te.state.pointShadowMap, ge.pointShadowMatrix.value = te.state.pointShadowMatrix);
      let Pe = Le.getUniforms(), At = tn.seqWithValue(Pe.seq, ge);
      return O.currentProgram = Le, O.uniformsList = At, Le;
    }
    function Ta(_, N) {
      let D = we.get(_);
      D.outputEncoding = N.outputEncoding, D.instancing = N.instancing, D.numClippingPlanes = N.numClippingPlanes, D.numIntersection = N.numClipIntersection, D.vertexAlphas = N.vertexAlphas;
    }
    function Aa(_, N, D, O) {
      N.isScene !== true && (N = ue), Me.resetTextureUnits();
      let te = N.fog, Ee = D.isMeshStandardMaterial ? N.environment : null, me = E === null ? x.outputEncoding : E.texture.encoding, _e = Y.get(D.envMap || Ee), Be = D.vertexColors === true && O.geometry && O.geometry.attributes.color && O.geometry.attributes.color.itemSize === 4, ve = we.get(D), Le = d.state.lights;
      if ($ === true && (Z === true || _ !== T)) {
        let Xe = _ === T && D.id === S;
        k.setState(D, _, Xe);
      }
      let ge = false;
      D.version === ve.__version ? (ve.needsLights && ve.lightsStateVersion !== Le.state.version || ve.outputEncoding !== me || O.isInstancedMesh && ve.instancing === false || !O.isInstancedMesh && ve.instancing === true || ve.envMap !== _e || D.fog && ve.fog !== te || ve.numClippingPlanes !== void 0 && (ve.numClippingPlanes !== k.numPlanes || ve.numIntersection !== k.numIntersection) || ve.vertexAlphas !== Be) && (ge = true) : (ge = true, ve.__version = D.version);
      let Pe = ve.currentProgram;
      ge === true && (Pe = ps(D, N, O));
      let At = false, st = false, dn = false, Ye = Pe.getUniforms(), fn = ve.uniforms;
      if (de.useProgram(Pe.program) && (At = true, st = true, dn = true), D.id !== S && (S = D.id, st = true), At || T !== _) {
        if (Ye.setValue(H, "projectionMatrix", _.projectionMatrix), ye.logarithmicDepthBuffer && Ye.setValue(
          H,
          "logDepthBufFC",
          2 / (Math.log(_.far + 1) / Math.LN2)
        ), T !== _ && (T = _, st = true, dn = true), D.isShaderMaterial || D.isMeshPhongMaterial || D.isMeshToonMaterial || D.isMeshStandardMaterial || D.envMap) {
          let Xe = Ye.map.cameraPosition;
          Xe !== void 0 && Xe.setValue(
            H,
            re.setFromMatrixPosition(_.matrixWorld)
          );
        }
        (D.isMeshPhongMaterial || D.isMeshToonMaterial || D.isMeshLambertMaterial || D.isMeshBasicMaterial || D.isMeshStandardMaterial || D.isShaderMaterial) && Ye.setValue(H, "isOrthographic", _.isOrthographicCamera === true), (D.isMeshPhongMaterial || D.isMeshToonMaterial || D.isMeshLambertMaterial || D.isMeshBasicMaterial || D.isMeshStandardMaterial || D.isShaderMaterial || D.isShadowMaterial || D.skinning) && Ye.setValue(H, "viewMatrix", _.matrixWorldInverse);
      }
      if (D.skinning) {
        Ye.setOptional(H, O, "bindMatrix"), Ye.setOptional(H, O, "bindMatrixInverse");
        let Xe = O.skeleton;
        if (Xe) {
          let ms = Xe.bones;
          if (ye.floatVertexTextures) {
            if (Xe.boneTexture === null) {
              let ct = Math.sqrt(ms.length * 4);
              ct = Kh(ct), ct = Math.max(ct, 4);
              let Ft = new Float32Array(ct * ct * 4);
              Ft.set(Xe.boneMatrices);
              let Mc = new kr(Ft, ct, ct, Et, en);
              Xe.boneMatrices = Ft, Xe.boneTexture = Mc, Xe.boneTextureSize = ct;
            }
            Ye.setValue(H, "boneTexture", Xe.boneTexture, Me), Ye.setValue(H, "boneTextureSize", Xe.boneTextureSize);
          } else
            Ye.setOptional(H, Xe, "boneMatrices");
        }
      }
      return (st || ve.receiveShadow !== O.receiveShadow) && (ve.receiveShadow = O.receiveShadow, Ye.setValue(H, "receiveShadow", O.receiveShadow)), st && (Ye.setValue(H, "toneMappingExposure", x.toneMappingExposure), ve.needsLights && wc(fn, dn), te && D.fog && M.refreshFogUniforms(fn, te), M.refreshMaterialUniforms(fn, D, W, z), tn.upload(H, ve.uniformsList, fn, Me)), D.isShaderMaterial && D.uniformsNeedUpdate === true && (tn.upload(H, ve.uniformsList, fn, Me), D.uniformsNeedUpdate = false), D.isSpriteMaterial && Ye.setValue(H, "center", O.center), Ye.setValue(H, "modelViewMatrix", O.modelViewMatrix), Ye.setValue(H, "normalMatrix", O.normalMatrix), Ye.setValue(H, "modelMatrix", O.matrixWorld), Pe;
    }
    function wc(_, N) {
      _.ambientLightColor.needsUpdate = N, _.lightProbe.needsUpdate = N, _.directionalLights.needsUpdate = N, _.directionalLightShadows.needsUpdate = N, _.pointLights.needsUpdate = N, _.pointLightShadows.needsUpdate = N, _.spotLights.needsUpdate = N, _.spotLightShadows.needsUpdate = N, _.rectAreaLights.needsUpdate = N, _.hemisphereLights.needsUpdate = N;
    }
    function bc(_) {
      return _.isMeshLambertMaterial || _.isMeshToonMaterial || _.isMeshPhongMaterial || _.isMeshStandardMaterial || _.isShadowMaterial || _.isShaderMaterial && _.lights === true;
    }
    this.getActiveCubeFace = function() {
      return g;
    }, this.getActiveMipmapLevel = function() {
      return p;
    }, this.getRenderTarget = function() {
      return E;
    }, this.setRenderTarget = function(_, N = 0, D = 0) {
      E = _, g = N, p = D, _ && we.get(_).__webglFramebuffer === void 0 && Me.setupRenderTarget(_);
      let O = null, te = false, Ee = false;
      if (_) {
        let me = _.texture;
        (me.isDataTexture3D || me.isDataTexture2DArray) && (Ee = true);
        let _e = we.get(_).__webglFramebuffer;
        _.isWebGLCubeRenderTarget ? (O = _e[N], te = true) : _.isWebGLMultisampleRenderTarget ? O = we.get(_).__webglMultisampledFramebuffer : O = _e, v.copy(_.viewport), C.copy(_.scissor), F = _.scissorTest;
      } else
        v.copy(P).multiplyScalar(W).floor(), C.copy(I).multiplyScalar(W).floor(), F = R;
      if (de.bindFramebuffer(36160, O), de.viewport(v), de.scissor(C), de.setScissorTest(F), te) {
        let me = we.get(_.texture);
        H.framebufferTexture2D(36160, 36064, 34069 + N, me.__webglTexture, D);
      } else if (Ee) {
        let me = we.get(_.texture), _e = N || 0;
        H.framebufferTextureLayer(36160, 36064, me.__webglTexture, D || 0, _e);
      }
    }, this.readRenderTargetPixels = function(_, N, D, O, te, Ee, me) {
      if (!(_ && _.isWebGLRenderTarget)) {
        console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");
        return;
      }
      let _e = we.get(_).__webglFramebuffer;
      if (_.isWebGLCubeRenderTarget && me !== void 0 && (_e = _e[me]), _e) {
        de.bindFramebuffer(36160, _e);
        try {
          let Be = _.texture, ve = Be.format, Le = Be.type;
          if (ve !== Et && J.convert(ve) !== H.getParameter(35739)) {
            console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");
            return;
          }
          let ge = Le === Dr && (Se.has("EXT_color_buffer_half_float") || ye.isWebGL2 && Se.has("EXT_color_buffer_float"));
          if (Le !== ma && J.convert(Le) !== H.getParameter(35738) && // Edge and Chrome Mac < 52 (#9513)
          !(Le === en && (ye.isWebGL2 || Se.has("OES_texture_float") || Se.has("WEBGL_color_buffer_float"))) && // Chrome Mac >= 52 and Firefox
          !ge) {
            console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");
            return;
          }
          H.checkFramebufferStatus(36160) === 36053 ? N >= 0 && N <= _.width - O && D >= 0 && D <= _.height - te && H.readPixels(N, D, O, te, J.convert(ve), J.convert(Le), Ee) : console.error("THREE.WebGLRenderer.readRenderTargetPixels: readPixels from renderTarget failed. Framebuffer not complete.");
        } finally {
          let Be = E !== null ? we.get(E).__webglFramebuffer : null;
          de.bindFramebuffer(36160, Be);
        }
      }
    }, this.copyFramebufferToTexture = function(_, N, D = 0) {
      let O = Math.pow(2, -D), te = Math.floor(N.image.width * O), Ee = Math.floor(N.image.height * O), me = J.convert(N.format);
      Me.setTexture2D(N, 0), H.copyTexImage2D(3553, D, me, _.x, _.y, te, Ee, 0), de.unbindTexture();
    }, this.copyTextureToTexture = function(_, N, D, O = 0) {
      let te = N.image.width, Ee = N.image.height, me = J.convert(D.format), _e = J.convert(D.type);
      Me.setTexture2D(D, 0), H.pixelStorei(37440, D.flipY), H.pixelStorei(37441, D.premultiplyAlpha), H.pixelStorei(3317, D.unpackAlignment), N.isDataTexture ? H.texSubImage2D(3553, O, _.x, _.y, te, Ee, me, _e, N.image.data) : N.isCompressedTexture ? H.compressedTexSubImage2D(3553, O, _.x, _.y, N.mipmaps[0].width, N.mipmaps[0].height, me, N.mipmaps[0].data) : H.texSubImage2D(3553, O, _.x, _.y, me, _e, N.image), O === 0 && D.generateMipmaps && H.generateMipmap(3553), de.unbindTexture();
    }, this.copyTextureToTexture3D = function(_, N, D, O, te = 0) {
      if (x.isWebGL1Renderer) {
        console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");
        return;
      }
      let { width: Ee, height: me, data: _e } = D.image, Be = J.convert(O.format), ve = J.convert(O.type), Le;
      if (O.isDataTexture3D)
        Me.setTexture3D(O, 0), Le = 32879;
      else if (O.isDataTexture2DArray)
        Me.setTexture2DArray(O, 0), Le = 35866;
      else {
        console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");
        return;
      }
      H.pixelStorei(37440, O.flipY), H.pixelStorei(37441, O.premultiplyAlpha), H.pixelStorei(3317, O.unpackAlignment);
      let ge = H.getParameter(3314), Pe = H.getParameter(32878), At = H.getParameter(3316), st = H.getParameter(3315), dn = H.getParameter(32877);
      H.pixelStorei(3314, Ee), H.pixelStorei(32878, me), H.pixelStorei(3316, _.min.x), H.pixelStorei(3315, _.min.y), H.pixelStorei(32877, _.min.z), H.texSubImage3D(
        Le,
        te,
        N.x,
        N.y,
        N.z,
        _.max.x - _.min.x + 1,
        _.max.y - _.min.y + 1,
        _.max.z - _.min.z + 1,
        Be,
        ve,
        _e
      ), H.pixelStorei(3314, ge), H.pixelStorei(32878, Pe), H.pixelStorei(3316, At), H.pixelStorei(3315, st), H.pixelStorei(32877, dn), te === 0 && O.generateMipmaps && H.generateMipmap(Le), de.unbindTexture();
    }, this.initTexture = function(_) {
      Me.setTexture2D(_, 0), de.unbindTexture();
    }, this.resetState = function() {
      g = 0, p = 0, E = null, de.reset(), Q.reset();
    }, typeof __THREE_DEVTOOLS__ < "u" && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe", { detail: this }));
  }
  var ro = class extends De {
  };
  ro.prototype.isWebGL1Renderer = true;
  var so = class r {
    constructor(e, t = 25e-5) {
      this.name = "", this.color = new oe(e), this.density = t;
    }
    clone() {
      return new r(this.color, this.density);
    }
    toJSON() {
      return {
        type: "FogExp2",
        color: this.color.getHex(),
        density: this.density
      };
    }
  };
  so.prototype.isFogExp2 = true;
  var oo = class r {
    constructor(e, t = 1, n = 1e3) {
      this.name = "", this.color = new oe(e), this.near = t, this.far = n;
    }
    clone() {
      return new r(this.color, this.near, this.far);
    }
    toJSON() {
      return {
        type: "Fog",
        color: this.color.getHex(),
        near: this.near,
        far: this.far
      };
    }
  };
  oo.prototype.isFog = true;
  var $n = class extends Ie {
    constructor() {
      super(), this.type = "Scene", this.background = null, this.environment = null, this.fog = null, this.overrideMaterial = null, this.autoUpdate = true, typeof __THREE_DEVTOOLS__ < "u" && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe", { detail: this }));
    }
    copy(e, t) {
      return super.copy(e, t), e.background !== null && (this.background = e.background.clone()), e.environment !== null && (this.environment = e.environment.clone()), e.fog !== null && (this.fog = e.fog.clone()), e.overrideMaterial !== null && (this.overrideMaterial = e.overrideMaterial.clone()), this.autoUpdate = e.autoUpdate, this.matrixAutoUpdate = e.matrixAutoUpdate, this;
    }
    toJSON(e) {
      let t = super.toJSON(e);
      return this.background !== null && (t.object.background = this.background.toJSON(e)), this.environment !== null && (t.object.environment = this.environment.toJSON(e)), this.fog !== null && (t.object.fog = this.fog.toJSON()), t;
    }
  };
  $n.prototype.isScene = true;
  var vn = class r {
    constructor(e, t) {
      this.array = e, this.stride = t, this.count = e !== void 0 ? e.length / t : 0, this.usage = Ci, this.updateRange = { offset: 0, count: -1 }, this.version = 0, this.uuid = Tt(), this.onUploadCallback = function() {
      };
    }
    set needsUpdate(e) {
      e === true && this.version++;
    }
    setUsage(e) {
      return this.usage = e, this;
    }
    copy(e) {
      return this.array = new e.array.constructor(e.array), this.count = e.count, this.stride = e.stride, this.usage = e.usage, this;
    }
    copyAt(e, t, n) {
      e *= this.stride, n *= t.stride;
      for (let i = 0, s = this.stride; i < s; i++)
        this.array[e + i] = t.array[n + i];
      return this;
    }
    set(e, t = 0) {
      return this.array.set(e, t), this;
    }
    clone(e) {
      e.arrayBuffers === void 0 && (e.arrayBuffers = {}), this.array.buffer._uuid === void 0 && (this.array.buffer._uuid = Tt()), e.arrayBuffers[this.array.buffer._uuid] === void 0 && (e.arrayBuffers[this.array.buffer._uuid] = this.array.slice(0).buffer);
      let t = new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]), n = new r(t, this.stride);
      return n.setUsage(this.usage), n;
    }
    onUpload(e) {
      return this.onUploadCallback = e, this;
    }
    toJSON(e) {
      return e.arrayBuffers === void 0 && (e.arrayBuffers = {}), this.array.buffer._uuid === void 0 && (this.array.buffer._uuid = Tt()), e.arrayBuffers[this.array.buffer._uuid] === void 0 && (e.arrayBuffers[this.array.buffer._uuid] = Array.prototype.slice.call(new Uint32Array(this.array.buffer))), {
        uuid: this.uuid,
        buffer: this.array.buffer._uuid,
        type: this.array.constructor.name,
        stride: this.stride
      };
    }
  };
  vn.prototype.isInterleavedBuffer = true;
  var We = new b(), Ni = class r {
    constructor(e, t, n, i) {
      this.name = "", this.data = e, this.itemSize = t, this.offset = n, this.normalized = i === true;
    }
    get count() {
      return this.data.count;
    }
    get array() {
      return this.data.array;
    }
    set needsUpdate(e) {
      this.data.needsUpdate = e;
    }
    applyMatrix4(e) {
      for (let t = 0, n = this.data.count; t < n; t++)
        We.x = this.getX(t), We.y = this.getY(t), We.z = this.getZ(t), We.applyMatrix4(e), this.setXYZ(t, We.x, We.y, We.z);
      return this;
    }
    applyNormalMatrix(e) {
      for (let t = 0, n = this.count; t < n; t++)
        We.x = this.getX(t), We.y = this.getY(t), We.z = this.getZ(t), We.applyNormalMatrix(e), this.setXYZ(t, We.x, We.y, We.z);
      return this;
    }
    transformDirection(e) {
      for (let t = 0, n = this.count; t < n; t++)
        We.x = this.getX(t), We.y = this.getY(t), We.z = this.getZ(t), We.transformDirection(e), this.setXYZ(t, We.x, We.y, We.z);
      return this;
    }
    setX(e, t) {
      return this.data.array[e * this.data.stride + this.offset] = t, this;
    }
    setY(e, t) {
      return this.data.array[e * this.data.stride + this.offset + 1] = t, this;
    }
    setZ(e, t) {
      return this.data.array[e * this.data.stride + this.offset + 2] = t, this;
    }
    setW(e, t) {
      return this.data.array[e * this.data.stride + this.offset + 3] = t, this;
    }
    getX(e) {
      return this.data.array[e * this.data.stride + this.offset];
    }
    getY(e) {
      return this.data.array[e * this.data.stride + this.offset + 1];
    }
    getZ(e) {
      return this.data.array[e * this.data.stride + this.offset + 2];
    }
    getW(e) {
      return this.data.array[e * this.data.stride + this.offset + 3];
    }
    setXY(e, t, n) {
      return e = e * this.data.stride + this.offset, this.data.array[e + 0] = t, this.data.array[e + 1] = n, this;
    }
    setXYZ(e, t, n, i) {
      return e = e * this.data.stride + this.offset, this.data.array[e + 0] = t, this.data.array[e + 1] = n, this.data.array[e + 2] = i, this;
    }
    setXYZW(e, t, n, i, s) {
      return e = e * this.data.stride + this.offset, this.data.array[e + 0] = t, this.data.array[e + 1] = n, this.data.array[e + 2] = i, this.data.array[e + 3] = s, this;
    }
    clone(e) {
      if (e === void 0) {
        console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interlaved buffer attribute will deinterleave buffer data.");
        let t = [];
        for (let n = 0; n < this.count; n++) {
          let i = n * this.data.stride + this.offset;
          for (let s = 0; s < this.itemSize; s++)
            t.push(this.data.array[i + s]);
        }
        return new Ge(new this.array.constructor(t), this.itemSize, this.normalized);
      } else
        return e.interleavedBuffers === void 0 && (e.interleavedBuffers = {}), e.interleavedBuffers[this.data.uuid] === void 0 && (e.interleavedBuffers[this.data.uuid] = this.data.clone(e)), new r(e.interleavedBuffers[this.data.uuid], this.itemSize, this.offset, this.normalized);
    }
    toJSON(e) {
      if (e === void 0) {
        console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interlaved buffer attribute will deinterleave buffer data.");
        let t = [];
        for (let n = 0; n < this.count; n++) {
          let i = n * this.data.stride + this.offset;
          for (let s = 0; s < this.itemSize; s++)
            t.push(this.data.array[i + s]);
        }
        return {
          itemSize: this.itemSize,
          type: this.array.constructor.name,
          array: t,
          normalized: this.normalized
        };
      } else
        return e.interleavedBuffers === void 0 && (e.interleavedBuffers = {}), e.interleavedBuffers[this.data.uuid] === void 0 && (e.interleavedBuffers[this.data.uuid] = this.data.toJSON(e)), {
          isInterleavedBufferAttribute: true,
          itemSize: this.itemSize,
          data: this.data.uuid,
          offset: this.offset,
          normalized: this.normalized
        };
    }
  };
  Ni.prototype.isInterleavedBufferAttribute = true;
  var Yr = class extends Qe {
    constructor(e) {
      super(), this.type = "SpriteMaterial", this.color = new oe(16777215), this.map = null, this.alphaMap = null, this.rotation = 0, this.sizeAttenuation = true, this.transparent = true, this.setValues(e);
    }
    copy(e) {
      return super.copy(e), this.color.copy(e.color), this.map = e.map, this.alphaMap = e.alphaMap, this.rotation = e.rotation, this.sizeAttenuation = e.sizeAttenuation, this;
    }
  };
  Yr.prototype.isSpriteMaterial = true;
  var Bn, fi = /* @__PURE__ */ new b(), zn = /* @__PURE__ */ new b(), On = /* @__PURE__ */ new b(), Un = /* @__PURE__ */ new X(), pi = /* @__PURE__ */ new X(), pc = /* @__PURE__ */ new he(), gr = /* @__PURE__ */ new b(), mi = /* @__PURE__ */ new b(), xr = /* @__PURE__ */ new b(), _l = /* @__PURE__ */ new X(), Ws = /* @__PURE__ */ new X(), wl = /* @__PURE__ */ new X(), ao = class extends Ie {
    constructor(e) {
      if (super(), this.type = "Sprite", Bn === void 0) {
        Bn = new ze();
        let t = new Float32Array([
          -0.5,
          -0.5,
          0,
          0,
          0,
          0.5,
          -0.5,
          0,
          1,
          0,
          0.5,
          0.5,
          0,
          1,
          1,
          -0.5,
          0.5,
          0,
          0,
          1
        ]), n = new vn(t, 5);
        Bn.setIndex([0, 1, 2, 0, 2, 3]), Bn.setAttribute("position", new Ni(n, 3, 0, false)), Bn.setAttribute("uv", new Ni(n, 2, 3, false));
      }
      this.geometry = Bn, this.material = e !== void 0 ? e : new Yr(), this.center = new X(0.5, 0.5);
    }
    raycast(e, t) {
      e.camera === null && console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'), zn.setFromMatrixScale(this.matrixWorld), pc.copy(e.camera.matrixWorld), this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse, this.matrixWorld), On.setFromMatrixPosition(this.modelViewMatrix), e.camera.isPerspectiveCamera && this.material.sizeAttenuation === false && zn.multiplyScalar(-On.z);
      let n = this.material.rotation, i, s;
      n !== 0 && (s = Math.cos(n), i = Math.sin(n));
      let o = this.center;
      yr(gr.set(-0.5, -0.5, 0), On, o, zn, i, s), yr(mi.set(0.5, -0.5, 0), On, o, zn, i, s), yr(xr.set(0.5, 0.5, 0), On, o, zn, i, s), _l.set(0, 0), Ws.set(1, 0), wl.set(1, 1);
      let a = e.ray.intersectTriangle(gr, mi, xr, false, fi);
      if (a === null && (yr(mi.set(-0.5, 0.5, 0), On, o, zn, i, s), Ws.set(0, 1), a = e.ray.intersectTriangle(gr, xr, mi, false, fi), a === null))
        return;
      let l = e.ray.origin.distanceTo(fi);
      l < e.near || l > e.far || t.push({
        distance: l,
        point: fi.clone(),
        uv: nt.getUV(fi, gr, mi, xr, _l, Ws, wl, new X()),
        face: null,
        object: this
      });
    }
    copy(e) {
      return super.copy(e), e.center !== void 0 && this.center.copy(e.center), this.material = e.material, this;
    }
  };
  ao.prototype.isSprite = true;
  function yr(r, e, t, n, i, s) {
    Un.subVectors(r, t).addScalar(0.5).multiply(n), i !== void 0 ? (pi.x = s * Un.x - i * Un.y, pi.y = i * Un.x + s * Un.y) : pi.copy(Un), r.copy(e), r.x += pi.x, r.y += pi.y, r.applyMatrix4(pc);
  }
  var bl = /* @__PURE__ */ new b(), Ml = /* @__PURE__ */ new Re(), Sl = /* @__PURE__ */ new Re(), Sm = /* @__PURE__ */ new b(), El = /* @__PURE__ */ new he(), Zr = class extends at {
    constructor(e, t) {
      super(e, t), this.type = "SkinnedMesh", this.bindMode = "attached", this.bindMatrix = new he(), this.bindMatrixInverse = new he();
    }
    copy(e) {
      return super.copy(e), this.bindMode = e.bindMode, this.bindMatrix.copy(e.bindMatrix), this.bindMatrixInverse.copy(e.bindMatrixInverse), this.skeleton = e.skeleton, this;
    }
    bind(e, t) {
      this.skeleton = e, t === void 0 && (this.updateMatrixWorld(true), this.skeleton.calculateInverses(), t = this.matrixWorld), this.bindMatrix.copy(t), this.bindMatrixInverse.copy(t).invert();
    }
    pose() {
      this.skeleton.pose();
    }
    normalizeSkinWeights() {
      let e = new Re(), t = this.geometry.attributes.skinWeight;
      for (let n = 0, i = t.count; n < i; n++) {
        e.x = t.getX(n), e.y = t.getY(n), e.z = t.getZ(n), e.w = t.getW(n);
        let s = 1 / e.manhattanLength();
        s !== 1 / 0 ? e.multiplyScalar(s) : e.set(1, 0, 0, 0), t.setXYZW(n, e.x, e.y, e.z, e.w);
      }
    }
    updateMatrixWorld(e) {
      super.updateMatrixWorld(e), this.bindMode === "attached" ? this.bindMatrixInverse.copy(this.matrixWorld).invert() : this.bindMode === "detached" ? this.bindMatrixInverse.copy(this.bindMatrix).invert() : console.warn("THREE.SkinnedMesh: Unrecognized bindMode: " + this.bindMode);
    }
    boneTransform(e, t) {
      let n = this.skeleton, i = this.geometry;
      Ml.fromBufferAttribute(i.attributes.skinIndex, e), Sl.fromBufferAttribute(i.attributes.skinWeight, e), bl.fromBufferAttribute(i.attributes.position, e).applyMatrix4(this.bindMatrix), t.set(0, 0, 0);
      for (let s = 0; s < 4; s++) {
        let o = Sl.getComponent(s);
        if (o !== 0) {
          let a = Ml.getComponent(s);
          El.multiplyMatrices(n.bones[a].matrixWorld, n.boneInverses[a]), t.addScaledVector(Sm.copy(bl).applyMatrix4(El), o);
        }
      }
      return t.applyMatrix4(this.bindMatrixInverse);
    }
  };
  Zr.prototype.isSkinnedMesh = true;
  var lo = class extends Ie {
    constructor() {
      super(), this.type = "Bone";
    }
  };
  lo.prototype.isBone = true;
  var Tl = /* @__PURE__ */ new he(), Al = /* @__PURE__ */ new he(), vr = [], gi = /* @__PURE__ */ new at(), co = class extends at {
    constructor(e, t, n) {
      super(e, t), this.instanceMatrix = new Ge(new Float32Array(n * 16), 16), this.instanceColor = null, this.count = n, this.frustumCulled = false;
    }
    copy(e) {
      return super.copy(e), this.instanceMatrix.copy(e.instanceMatrix), e.instanceColor !== null && (this.instanceColor = e.instanceColor.clone()), this.count = e.count, this;
    }
    getColorAt(e, t) {
      t.fromArray(this.instanceColor.array, e * 3);
    }
    getMatrixAt(e, t) {
      t.fromArray(this.instanceMatrix.array, e * 16);
    }
    raycast(e, t) {
      let n = this.matrixWorld, i = this.count;
      if (gi.geometry = this.geometry, gi.material = this.material, gi.material !== void 0)
        for (let s = 0; s < i; s++) {
          this.getMatrixAt(s, Tl), Al.multiplyMatrices(n, Tl), gi.matrixWorld = Al, gi.raycast(e, vr);
          for (let o = 0, a = vr.length; o < a; o++) {
            let l = vr[o];
            l.instanceId = s, l.object = this, t.push(l);
          }
          vr.length = 0;
        }
    }
    setColorAt(e, t) {
      this.instanceColor === null && (this.instanceColor = new Ge(new Float32Array(this.count * 3), 3)), t.toArray(this.instanceColor.array, e * 3);
    }
    setMatrixAt(e, t) {
      t.toArray(this.instanceMatrix.array, e * 16);
    }
    updateMorphTargets() {
    }
    dispose() {
      this.dispatchEvent({ type: "dispose" });
    }
  };
  co.prototype.isInstancedMesh = true;
  var _n = class extends Qe {
    constructor(e) {
      super(), this.type = "LineBasicMaterial", this.color = new oe(16777215), this.linewidth = 1, this.linecap = "round", this.linejoin = "round", this.morphTargets = false, this.setValues(e);
    }
    copy(e) {
      return super.copy(e), this.color.copy(e.color), this.linewidth = e.linewidth, this.linecap = e.linecap, this.linejoin = e.linejoin, this.morphTargets = e.morphTargets, this;
    }
  };
  _n.prototype.isLineBasicMaterial = true;
  var Ll = /* @__PURE__ */ new b(), Rl = /* @__PURE__ */ new b(), Cl = /* @__PURE__ */ new he(), qs = /* @__PURE__ */ new Wt(), _r = /* @__PURE__ */ new rn(), Bi = class extends Ie {
    constructor(e = new ze(), t = new _n()) {
      super(), this.type = "Line", this.geometry = e, this.material = t, this.updateMorphTargets();
    }
    copy(e) {
      return super.copy(e), this.material = e.material, this.geometry = e.geometry, this;
    }
    computeLineDistances() {
      let e = this.geometry;
      if (e.isBufferGeometry)
        if (e.index === null) {
          let t = e.attributes.position, n = [0];
          for (let i = 1, s = t.count; i < s; i++)
            Ll.fromBufferAttribute(t, i - 1), Rl.fromBufferAttribute(t, i), n[i] = n[i - 1], n[i] += Ll.distanceTo(Rl);
          e.setAttribute("lineDistance", new ke(n, 1));
        } else
          console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");
      else e.isGeometry && console.error("THREE.Line.computeLineDistances() no longer supports THREE.Geometry. Use THREE.BufferGeometry instead.");
      return this;
    }
    raycast(e, t) {
      let n = this.geometry, i = this.matrixWorld, s = e.params.Line.threshold, o = n.drawRange;
      if (n.boundingSphere === null && n.computeBoundingSphere(), _r.copy(n.boundingSphere), _r.applyMatrix4(i), _r.radius += s, e.ray.intersectsSphere(_r) === false) return;
      Cl.copy(i).invert(), qs.copy(e.ray).applyMatrix4(Cl);
      let a = s / ((this.scale.x + this.scale.y + this.scale.z) / 3), l = a * a, c = new b(), h = new b(), u = new b(), d = new b(), f = this.isLineSegments ? 2 : 1;
      if (n.isBufferGeometry) {
        let m = n.index, y = n.attributes.position;
        if (m !== null) {
          let g = Math.max(0, o.start), p = Math.min(m.count, o.start + o.count);
          for (let E = g, S = p - 1; E < S; E += f) {
            let T = m.getX(E), v = m.getX(E + 1);
            if (c.fromBufferAttribute(y, T), h.fromBufferAttribute(y, v), qs.distanceSqToSegment(c, h, d, u) > l) continue;
            d.applyMatrix4(this.matrixWorld);
            let F = e.ray.origin.distanceTo(d);
            F < e.near || F > e.far || t.push({
              distance: F,
              // What do we want? intersection point on the ray or on the segment??
              // point: raycaster.ray.at( distance ),
              point: u.clone().applyMatrix4(this.matrixWorld),
              index: E,
              face: null,
              faceIndex: null,
              object: this
            });
          }
        } else {
          let g = Math.max(0, o.start), p = Math.min(y.count, o.start + o.count);
          for (let E = g, S = p - 1; E < S; E += f) {
            if (c.fromBufferAttribute(y, E), h.fromBufferAttribute(y, E + 1), qs.distanceSqToSegment(c, h, d, u) > l) continue;
            d.applyMatrix4(this.matrixWorld);
            let v = e.ray.origin.distanceTo(d);
            v < e.near || v > e.far || t.push({
              distance: v,
              // What do we want? intersection point on the ray or on the segment??
              // point: raycaster.ray.at( distance ),
              point: u.clone().applyMatrix4(this.matrixWorld),
              index: E,
              face: null,
              faceIndex: null,
              object: this
            });
          }
        }
      } else n.isGeometry && console.error("THREE.Line.raycast() no longer supports THREE.Geometry. Use THREE.BufferGeometry instead.");
    }
    updateMorphTargets() {
      let e = this.geometry;
      if (e.isBufferGeometry) {
        let t = e.morphAttributes, n = Object.keys(t);
        if (n.length > 0) {
          let i = t[n[0]];
          if (i !== void 0) {
            this.morphTargetInfluences = [], this.morphTargetDictionary = {};
            for (let s = 0, o = i.length; s < o; s++) {
              let a = i[s].name || String(s);
              this.morphTargetInfluences.push(0), this.morphTargetDictionary[a] = s;
            }
          }
        }
      } else {
        let t = e.morphTargets;
        t !== void 0 && t.length > 0 && console.error("THREE.Line.updateMorphTargets() does not support THREE.Geometry. Use THREE.BufferGeometry instead.");
      }
    }
  };
  Bi.prototype.isLine = true;
  var Pl = /* @__PURE__ */ new b(), Il = /* @__PURE__ */ new b(), zi = class extends Bi {
    constructor(e, t) {
      super(e, t), this.type = "LineSegments";
    }
    computeLineDistances() {
      let e = this.geometry;
      if (e.isBufferGeometry)
        if (e.index === null) {
          let t = e.attributes.position, n = [];
          for (let i = 0, s = t.count; i < s; i += 2)
            Pl.fromBufferAttribute(t, i), Il.fromBufferAttribute(t, i + 1), n[i] = i === 0 ? 0 : n[i - 1], n[i + 1] = n[i] + Pl.distanceTo(Il);
          e.setAttribute("lineDistance", new ke(n, 1));
        } else
          console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");
      else e.isGeometry && console.error("THREE.LineSegments.computeLineDistances() no longer supports THREE.Geometry. Use THREE.BufferGeometry instead.");
      return this;
    }
  };
  zi.prototype.isLineSegments = true;
  var ho = class extends Bi {
    constructor(e, t) {
      super(e, t), this.type = "LineLoop";
    }
  };
  ho.prototype.isLineLoop = true;
  var Jr = class extends Qe {
    constructor(e) {
      super(), this.type = "PointsMaterial", this.color = new oe(16777215), this.map = null, this.alphaMap = null, this.size = 1, this.sizeAttenuation = true, this.morphTargets = false, this.setValues(e);
    }
    copy(e) {
      return super.copy(e), this.color.copy(e.color), this.map = e.map, this.alphaMap = e.alphaMap, this.size = e.size, this.sizeAttenuation = e.sizeAttenuation, this.morphTargets = e.morphTargets, this;
    }
  };
  Jr.prototype.isPointsMaterial = true;
  var Dl = /* @__PURE__ */ new he(), uo = /* @__PURE__ */ new Wt(), wr = /* @__PURE__ */ new rn(), br = /* @__PURE__ */ new b(), fo = class extends Ie {
    constructor(e = new ze(), t = new Jr()) {
      super(), this.type = "Points", this.geometry = e, this.material = t, this.updateMorphTargets();
    }
    copy(e) {
      return super.copy(e), this.material = e.material, this.geometry = e.geometry, this;
    }
    raycast(e, t) {
      let n = this.geometry, i = this.matrixWorld, s = e.params.Points.threshold, o = n.drawRange;
      if (n.boundingSphere === null && n.computeBoundingSphere(), wr.copy(n.boundingSphere), wr.applyMatrix4(i), wr.radius += s, e.ray.intersectsSphere(wr) === false) return;
      Dl.copy(i).invert(), uo.copy(e.ray).applyMatrix4(Dl);
      let a = s / ((this.scale.x + this.scale.y + this.scale.z) / 3), l = a * a;
      if (n.isBufferGeometry) {
        let c = n.index, u = n.attributes.position;
        if (c !== null) {
          let d = Math.max(0, o.start), f = Math.min(c.count, o.start + o.count);
          for (let m = d, x = f; m < x; m++) {
            let y = c.getX(m);
            br.fromBufferAttribute(u, y), Fl(br, y, l, i, e, t, this);
          }
        } else {
          let d = Math.max(0, o.start), f = Math.min(u.count, o.start + o.count);
          for (let m = d, x = f; m < x; m++)
            br.fromBufferAttribute(u, m), Fl(br, m, l, i, e, t, this);
        }
      } else
        console.error("THREE.Points.raycast() no longer supports THREE.Geometry. Use THREE.BufferGeometry instead.");
    }
    updateMorphTargets() {
      let e = this.geometry;
      if (e.isBufferGeometry) {
        let t = e.morphAttributes, n = Object.keys(t);
        if (n.length > 0) {
          let i = t[n[0]];
          if (i !== void 0) {
            this.morphTargetInfluences = [], this.morphTargetDictionary = {};
            for (let s = 0, o = i.length; s < o; s++) {
              let a = i[s].name || String(s);
              this.morphTargetInfluences.push(0), this.morphTargetDictionary[a] = s;
            }
          }
        }
      } else {
        let t = e.morphTargets;
        t !== void 0 && t.length > 0 && console.error("THREE.Points.updateMorphTargets() does not support THREE.Geometry. Use THREE.BufferGeometry instead.");
      }
    }
  };
  fo.prototype.isPoints = true;
  function Fl(r, e, t, n, i, s, o) {
    let a = uo.distanceSqToPoint(r);
    if (a < t) {
      let l = new b();
      uo.closestPointToPoint(r, l), l.applyMatrix4(n);
      let c = i.ray.origin.distanceTo(l);
      if (c < i.near || c > i.far) return;
      s.push({
        distance: c,
        distanceToRay: Math.sqrt(a),
        point: l,
        index: e,
        face: null,
        object: o
      });
    }
  }
  var po = class extends it {
    constructor(e, t, n, i, s, o, a, l, c) {
      super(e, t, n, i, s, o, a, l, c), this.format = a !== void 0 ? a : xn, this.minFilter = o !== void 0 ? o : xt, this.magFilter = s !== void 0 ? s : xt, this.generateMipmaps = false;
      let h = this;
      function u() {
        h.needsUpdate = true, e.requestVideoFrameCallback(u);
      }
      "requestVideoFrameCallback" in e && e.requestVideoFrameCallback(u);
    }
    clone() {
      return new this.constructor(this.image).copy(this);
    }
    update() {
      let e = this.image;
      "requestVideoFrameCallback" in e === false && e.readyState >= e.HAVE_CURRENT_DATA && (this.needsUpdate = true);
    }
  };
  po.prototype.isVideoTexture = true;
  var mo = class extends it {
    constructor(e, t, n, i, s, o, a, l, c, h, u, d) {
      super(null, o, a, l, c, h, i, s, u, d), this.image = { width: t, height: n }, this.mipmaps = e, this.flipY = false, this.generateMipmaps = false;
    }
  };
  mo.prototype.isCompressedTexture = true;
  var Oi = class extends it {
    constructor(e, t, n, i, s, o, a, l, c) {
      super(e, t, n, i, s, o, a, l, c), this.needsUpdate = true;
    }
  };
  Oi.prototype.isCanvasTexture = true;
  var go = class extends it {
    constructor(e, t, n, i, s, o, a, l, c, h) {
      if (h = h !== void 0 ? h : qn, h !== qn && h !== Ri)
        throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");
      n === void 0 && h === qn && (n = Ir), n === void 0 && h === Ri && (n = Mi), super(null, i, s, o, a, l, h, n, c), this.image = { width: e, height: t }, this.magFilter = a !== void 0 ? a : ot, this.minFilter = l !== void 0 ? l : ot, this.flipY = false, this.generateMipmaps = false;
    }
  };
  go.prototype.isDepthTexture = true;
  var jr = class extends ze {
    constructor(e = 1, t = 8, n = 0, i = Math.PI * 2) {
      super(), this.type = "CircleGeometry", this.parameters = {
        radius: e,
        segments: t,
        thetaStart: n,
        thetaLength: i
      }, t = Math.max(3, t);
      let s = [], o = [], a = [], l = [], c = new b(), h = new X();
      o.push(0, 0, 0), a.push(0, 0, 1), l.push(0.5, 0.5);
      for (let u = 0, d = 3; u <= t; u++, d += 3) {
        let f = n + u / t * i;
        c.x = e * Math.cos(f), c.y = e * Math.sin(f), o.push(c.x, c.y, c.z), a.push(0, 0, 1), h.x = (o[d] / e + 1) / 2, h.y = (o[d + 1] / e + 1) / 2, l.push(h.x, h.y);
      }
      for (let u = 1; u <= t; u++)
        s.push(u, u + 1, 0);
      this.setIndex(s), this.setAttribute("position", new ke(o, 3)), this.setAttribute("normal", new ke(a, 3)), this.setAttribute("uv", new ke(l, 2));
    }
  };
  var xg = new b(), yg = new b(), vg = new b(), _g = new nt();
  var Em = {
    triangulate: function(r, e, t) {
      t = t || 2;
      let n = e && e.length, i = n ? e[0] * t : r.length, s = mc(r, 0, i, t, true), o = [];
      if (!s || s.next === s.prev) return o;
      let a, l, c, h, u, d, f;
      if (n && (s = Cm(r, e, s, t)), r.length > 80 * t) {
        a = c = r[0], l = h = r[1];
        for (let m = t; m < i; m += t)
          u = r[m], d = r[m + 1], u < a && (a = u), d < l && (l = d), u > c && (c = u), d > h && (h = d);
        f = Math.max(c - a, h - l), f = f !== 0 ? 1 / f : 0;
      }
      return Ui(s, o, t, a, l, f), o;
    }
  };
  function mc(r, e, t, n, i) {
    let s, o;
    if (i === Gm(r, e, t, n) > 0)
      for (s = e; s < t; s += n) o = Nl(s, r[s], r[s + 1], o);
    else
      for (s = t - n; s >= e; s -= n) o = Nl(s, r[s], r[s + 1], o);
    return o && fs(o, o.next) && (Gi(o), o = o.next), o;
  }
  function sn(r, e) {
    if (!r) return r;
    e || (e = r);
    let t = r, n;
    do
      if (n = false, !t.steiner && (fs(t, t.next) || He(t.prev, t, t.next) === 0)) {
        if (Gi(t), t = e = t.prev, t === t.next) break;
        n = true;
      } else
        t = t.next;
    while (n || t !== e);
    return e;
  }
  function Ui(r, e, t, n, i, s, o) {
    if (!r) return;
    !o && s && Nm(r, n, i, s);
    let a = r, l, c;
    for (; r.prev !== r.next; ) {
      if (l = r.prev, c = r.next, s ? Am(r, n, i, s) : Tm(r)) {
        e.push(l.i / t), e.push(r.i / t), e.push(c.i / t), Gi(r), r = c.next, a = c.next;
        continue;
      }
      if (r = c, r === a) {
        o ? o === 1 ? (r = Lm(sn(r), e, t), Ui(r, e, t, n, i, s, 2)) : o === 2 && Rm(r, e, t, n, i, s) : Ui(sn(r), e, t, n, i, s, 1);
        break;
      }
    }
  }
  function Tm(r) {
    let e = r.prev, t = r, n = r.next;
    if (He(e, t, n) >= 0) return false;
    let i = r.next.next;
    for (; i !== r.prev; ) {
      if (Wn(e.x, e.y, t.x, t.y, n.x, n.y, i.x, i.y) && He(i.prev, i, i.next) >= 0) return false;
      i = i.next;
    }
    return true;
  }
  function Am(r, e, t, n) {
    let i = r.prev, s = r, o = r.next;
    if (He(i, s, o) >= 0) return false;
    let a = i.x < s.x ? i.x < o.x ? i.x : o.x : s.x < o.x ? s.x : o.x, l = i.y < s.y ? i.y < o.y ? i.y : o.y : s.y < o.y ? s.y : o.y, c = i.x > s.x ? i.x > o.x ? i.x : o.x : s.x > o.x ? s.x : o.x, h = i.y > s.y ? i.y > o.y ? i.y : o.y : s.y > o.y ? s.y : o.y, u = xo(a, l, e, t, n), d = xo(c, h, e, t, n), f = r.prevZ, m = r.nextZ;
    for (; f && f.z >= u && m && m.z <= d; ) {
      if (f !== r.prev && f !== r.next && Wn(i.x, i.y, s.x, s.y, o.x, o.y, f.x, f.y) && He(f.prev, f, f.next) >= 0 || (f = f.prevZ, m !== r.prev && m !== r.next && Wn(i.x, i.y, s.x, s.y, o.x, o.y, m.x, m.y) && He(m.prev, m, m.next) >= 0)) return false;
      m = m.nextZ;
    }
    for (; f && f.z >= u; ) {
      if (f !== r.prev && f !== r.next && Wn(i.x, i.y, s.x, s.y, o.x, o.y, f.x, f.y) && He(f.prev, f, f.next) >= 0) return false;
      f = f.prevZ;
    }
    for (; m && m.z <= d; ) {
      if (m !== r.prev && m !== r.next && Wn(i.x, i.y, s.x, s.y, o.x, o.y, m.x, m.y) && He(m.prev, m, m.next) >= 0) return false;
      m = m.nextZ;
    }
    return true;
  }
  function Lm(r, e, t) {
    let n = r;
    do {
      let i = n.prev, s = n.next.next;
      !fs(i, s) && gc(i, n, n.next, s) && Hi(i, s) && Hi(s, i) && (e.push(i.i / t), e.push(n.i / t), e.push(s.i / t), Gi(n), Gi(n.next), n = r = s), n = n.next;
    } while (n !== r);
    return sn(n);
  }
  function Rm(r, e, t, n, i, s) {
    let o = r;
    do {
      let a = o.next.next;
      for (; a !== o.prev; ) {
        if (o.i !== a.i && Om(o, a)) {
          let l = xc(o, a);
          o = sn(o, o.next), l = sn(l, l.next), Ui(o, e, t, n, i, s), Ui(l, e, t, n, i, s);
          return;
        }
        a = a.next;
      }
      o = o.next;
    } while (o !== r);
  }
  function Cm(r, e, t, n) {
    let i = [], s, o, a, l, c;
    for (s = 0, o = e.length; s < o; s++)
      a = e[s] * n, l = s < o - 1 ? e[s + 1] * n : r.length, c = mc(r, a, l, n, false), c === c.next && (c.steiner = true), i.push(zm(c));
    for (i.sort(Pm), s = 0; s < i.length; s++)
      Im(i[s], t), t = sn(t, t.next);
    return t;
  }
  function Pm(r, e) {
    return r.x - e.x;
  }
  function Im(r, e) {
    if (e = Dm(r, e), e) {
      let t = xc(e, r);
      sn(e, e.next), sn(t, t.next);
    }
  }
  function Dm(r, e) {
    let t = e, n = r.x, i = r.y, s = -1 / 0, o;
    do {
      if (i <= t.y && i >= t.next.y && t.next.y !== t.y) {
        let d = t.x + (i - t.y) * (t.next.x - t.x) / (t.next.y - t.y);
        if (d <= n && d > s) {
          if (s = d, d === n) {
            if (i === t.y) return t;
            if (i === t.next.y) return t.next;
          }
          o = t.x < t.next.x ? t : t.next;
        }
      }
      t = t.next;
    } while (t !== e);
    if (!o) return null;
    if (n === s) return o;
    let a = o, l = o.x, c = o.y, h = 1 / 0, u;
    t = o;
    do
      n >= t.x && t.x >= l && n !== t.x && Wn(i < c ? n : s, i, l, c, i < c ? s : n, i, t.x, t.y) && (u = Math.abs(i - t.y) / (n - t.x), Hi(t, r) && (u < h || u === h && (t.x > o.x || t.x === o.x && Fm(o, t))) && (o = t, h = u)), t = t.next;
    while (t !== a);
    return o;
  }
  function Fm(r, e) {
    return He(r.prev, r, e.prev) < 0 && He(e.next, r, r.next) < 0;
  }
  function Nm(r, e, t, n) {
    let i = r;
    do
      i.z === null && (i.z = xo(i.x, i.y, e, t, n)), i.prevZ = i.prev, i.nextZ = i.next, i = i.next;
    while (i !== r);
    i.prevZ.nextZ = null, i.prevZ = null, Bm(i);
  }
  function Bm(r) {
    let e, t, n, i, s, o, a, l, c = 1;
    do {
      for (t = r, r = null, s = null, o = 0; t; ) {
        for (o++, n = t, a = 0, e = 0; e < c && (a++, n = n.nextZ, !!n); e++)
          ;
        for (l = c; a > 0 || l > 0 && n; )
          a !== 0 && (l === 0 || !n || t.z <= n.z) ? (i = t, t = t.nextZ, a--) : (i = n, n = n.nextZ, l--), s ? s.nextZ = i : r = i, i.prevZ = s, s = i;
        t = n;
      }
      s.nextZ = null, c *= 2;
    } while (o > 1);
    return r;
  }
  function xo(r, e, t, n, i) {
    return r = 32767 * (r - t) * i, e = 32767 * (e - n) * i, r = (r | r << 8) & 16711935, r = (r | r << 4) & 252645135, r = (r | r << 2) & 858993459, r = (r | r << 1) & 1431655765, e = (e | e << 8) & 16711935, e = (e | e << 4) & 252645135, e = (e | e << 2) & 858993459, e = (e | e << 1) & 1431655765, r | e << 1;
  }
  function zm(r) {
    let e = r, t = r;
    do
      (e.x < t.x || e.x === t.x && e.y < t.y) && (t = e), e = e.next;
    while (e !== r);
    return t;
  }
  function Wn(r, e, t, n, i, s, o, a) {
    return (i - o) * (e - a) - (r - o) * (s - a) >= 0 && (r - o) * (n - a) - (t - o) * (e - a) >= 0 && (t - o) * (s - a) - (i - o) * (n - a) >= 0;
  }
  function Om(r, e) {
    return r.next.i !== e.i && r.prev.i !== e.i && !Um(r, e) && // dones't intersect other edges
    (Hi(r, e) && Hi(e, r) && Hm(r, e) && // locally visible
    (He(r.prev, r, e.prev) || He(r, e.prev, e)) || // does not create opposite-facing sectors
    fs(r, e) && He(r.prev, r, r.next) > 0 && He(e.prev, e, e.next) > 0);
  }
  function He(r, e, t) {
    return (e.y - r.y) * (t.x - e.x) - (e.x - r.x) * (t.y - e.y);
  }
  function fs(r, e) {
    return r.x === e.x && r.y === e.y;
  }
  function gc(r, e, t, n) {
    let i = Sr(He(r, e, t)), s = Sr(He(r, e, n)), o = Sr(He(t, n, r)), a = Sr(He(t, n, e));
    return !!(i !== s && o !== a || i === 0 && Mr(r, t, e) || s === 0 && Mr(r, n, e) || o === 0 && Mr(t, r, n) || a === 0 && Mr(t, e, n));
  }
  function Mr(r, e, t) {
    return e.x <= Math.max(r.x, t.x) && e.x >= Math.min(r.x, t.x) && e.y <= Math.max(r.y, t.y) && e.y >= Math.min(r.y, t.y);
  }
  function Sr(r) {
    return r > 0 ? 1 : r < 0 ? -1 : 0;
  }
  function Um(r, e) {
    let t = r;
    do {
      if (t.i !== r.i && t.next.i !== r.i && t.i !== e.i && t.next.i !== e.i && gc(t, t.next, r, e)) return true;
      t = t.next;
    } while (t !== r);
    return false;
  }
  function Hi(r, e) {
    return He(r.prev, r, r.next) < 0 ? He(r, e, r.next) >= 0 && He(r, r.prev, e) >= 0 : He(r, e, r.prev) < 0 || He(r, r.next, e) < 0;
  }
  function Hm(r, e) {
    let t = r, n = false, i = (r.x + e.x) / 2, s = (r.y + e.y) / 2;
    do
      t.y > s != t.next.y > s && t.next.y !== t.y && i < (t.next.x - t.x) * (s - t.y) / (t.next.y - t.y) + t.x && (n = !n), t = t.next;
    while (t !== r);
    return n;
  }
  function xc(r, e) {
    let t = new yo(r.i, r.x, r.y), n = new yo(e.i, e.x, e.y), i = r.next, s = e.prev;
    return r.next = e, e.prev = r, t.next = i, i.prev = t, n.next = t, t.prev = n, s.next = n, n.prev = s, n;
  }
  function Nl(r, e, t, n) {
    let i = new yo(r, e, t);
    return n ? (i.next = n.next, i.prev = n, n.next.prev = i, n.next = i) : (i.prev = i, i.next = i), i;
  }
  function Gi(r) {
    r.next.prev = r.prev, r.prev.next = r.next, r.prevZ && (r.prevZ.nextZ = r.nextZ), r.nextZ && (r.nextZ.prevZ = r.prevZ);
  }
  function yo(r, e, t) {
    this.i = r, this.x = e, this.y = t, this.prev = null, this.next = null, this.z = null, this.prevZ = null, this.nextZ = null, this.steiner = false;
  }
  function Gm(r, e, t, n) {
    let i = 0;
    for (let s = e, o = t - n; s < t; s += n)
      i += (r[o] - r[s]) * (r[s + 1] + r[o + 1]), o = s;
    return i;
  }
  var kt = class r {
    // calculate area of the contour polygon
    static area(e) {
      let t = e.length, n = 0;
      for (let i = t - 1, s = 0; s < t; i = s++)
        n += e[i].x * e[s].y - e[s].x * e[i].y;
      return n * 0.5;
    }
    static isClockWise(e) {
      return r.area(e) < 0;
    }
    static triangulateShape(e, t) {
      let n = [], i = [], s = [];
      Bl(e), zl(n, e);
      let o = e.length;
      t.forEach(Bl);
      for (let l = 0; l < t.length; l++)
        i.push(o), o += t[l].length, zl(n, t[l]);
      let a = Em.triangulate(n, i);
      for (let l = 0; l < a.length; l += 3)
        s.push(a.slice(l, l + 3));
      return s;
    }
  };
  function Bl(r) {
    let e = r.length;
    e > 2 && r[e - 1].equals(r[0]) && r.pop();
  }
  function zl(r, e) {
    for (let t = 0; t < e.length; t++)
      r.push(e[t].x), r.push(e[t].y);
  }
  var on = class extends ze {
    constructor(e, t) {
      super(), this.type = "ExtrudeGeometry", this.parameters = {
        shapes: e,
        options: t
      }, e = Array.isArray(e) ? e : [e];
      let n = this, i = [], s = [];
      for (let a = 0, l = e.length; a < l; a++) {
        let c = e[a];
        o(c);
      }
      this.setAttribute("position", new ke(i, 3)), this.setAttribute("uv", new ke(s, 2)), this.computeVertexNormals();
      function o(a) {
        let l = [], c = t.curveSegments !== void 0 ? t.curveSegments : 12, h = t.steps !== void 0 ? t.steps : 1, u = t.depth !== void 0 ? t.depth : 100, d = t.bevelEnabled !== void 0 ? t.bevelEnabled : true, f = t.bevelThickness !== void 0 ? t.bevelThickness : 6, m = t.bevelSize !== void 0 ? t.bevelSize : f - 2, x = t.bevelOffset !== void 0 ? t.bevelOffset : 0, y = t.bevelSegments !== void 0 ? t.bevelSegments : 3, g = t.extrudePath, p = t.UVGenerator !== void 0 ? t.UVGenerator : km;
        t.amount !== void 0 && (console.warn("THREE.ExtrudeBufferGeometry: amount has been renamed to depth."), u = t.amount);
        let E, S = false, T, v, C, F;
        g && (E = g.getSpacedPoints(h), S = true, d = false, T = g.computeFrenetFrames(h, false), v = new b(), C = new b(), F = new b()), d || (y = 0, f = 0, m = 0, x = 0);
        let B = a.extractPoints(c), z = B.shape, W = B.holes;
        if (!kt.isClockWise(z)) {
          z = z.reverse();
          for (let Y = 0, j = W.length; Y < j; Y++) {
            let ee = W[Y];
            kt.isClockWise(ee) && (W[Y] = ee.reverse());
          }
        }
        let L = kt.triangulateShape(z, W), P = z;
        for (let Y = 0, j = W.length; Y < j; Y++) {
          let ee = W[Y];
          z = z.concat(ee);
        }
        function I(Y, j, ee) {
          return j || console.error("THREE.ExtrudeGeometry: vec does not exist"), j.clone().multiplyScalar(ee).add(Y);
        }
        let R = z.length, q = L.length;
        function $(Y, j, ee) {
          let le, ne, M, w = Y.x - j.x, G = Y.y - j.y, k = ee.x - Y.x, ie = ee.y - Y.y, ae = w * w + G * G, Ae = w * ie - G * k;
          if (Math.abs(Ae) > Number.EPSILON) {
            let pe = Math.sqrt(ae), A = Math.sqrt(k * k + ie * ie), J = j.x - G / pe, Q = j.y + w / pe, ce = ee.x - ie / A, V = ee.y + k / A, fe = ((ce - J) * ie - (V - Q) * k) / (w * ie - G * k);
            le = J + w * fe - Y.x, ne = Q + G * fe - Y.y;
            let Ce = le * le + ne * ne;
            if (Ce <= 2)
              return new X(le, ne);
            M = Math.sqrt(Ce / 2);
          } else {
            let pe = false;
            w > Number.EPSILON ? k > Number.EPSILON && (pe = true) : w < -Number.EPSILON ? k < -Number.EPSILON && (pe = true) : Math.sign(G) === Math.sign(ie) && (pe = true), pe ? (le = -G, ne = w, M = Math.sqrt(ae)) : (le = w, ne = G, M = Math.sqrt(ae / 2));
          }
          return new X(le / M, ne / M);
        }
        let Z = [];
        for (let Y = 0, j = P.length, ee = j - 1, le = Y + 1; Y < j; Y++, ee++, le++)
          ee === j && (ee = 0), le === j && (le = 0), Z[Y] = $(P[Y], P[ee], P[le]);
        let se = [], re, ue = Z.concat();
        for (let Y = 0, j = W.length; Y < j; Y++) {
          let ee = W[Y];
          re = [];
          for (let le = 0, ne = ee.length, M = ne - 1, w = le + 1; le < ne; le++, M++, w++)
            M === ne && (M = 0), w === ne && (w = 0), re[le] = $(ee[le], ee[M], ee[w]);
          se.push(re), ue = ue.concat(re);
        }
        for (let Y = 0; Y < y; Y++) {
          let j = Y / y, ee = f * Math.cos(j * Math.PI / 2), le = m * Math.sin(j * Math.PI / 2) + x;
          for (let ne = 0, M = P.length; ne < M; ne++) {
            let w = I(P[ne], Z[ne], le);
            ye(w.x, w.y, -ee);
          }
          for (let ne = 0, M = W.length; ne < M; ne++) {
            let w = W[ne];
            re = se[ne];
            for (let G = 0, k = w.length; G < k; G++) {
              let ie = I(w[G], re[G], le);
              ye(ie.x, ie.y, -ee);
            }
          }
        }
        let xe = m + x;
        for (let Y = 0; Y < R; Y++) {
          let j = d ? I(z[Y], ue[Y], xe) : z[Y];
          S ? (C.copy(T.normals[0]).multiplyScalar(j.x), v.copy(T.binormals[0]).multiplyScalar(j.y), F.copy(E[0]).add(C).add(v), ye(F.x, F.y, F.z)) : ye(j.x, j.y, 0);
        }
        for (let Y = 1; Y <= h; Y++)
          for (let j = 0; j < R; j++) {
            let ee = d ? I(z[j], ue[j], xe) : z[j];
            S ? (C.copy(T.normals[Y]).multiplyScalar(ee.x), v.copy(T.binormals[Y]).multiplyScalar(ee.y), F.copy(E[Y]).add(C).add(v), ye(F.x, F.y, F.z)) : ye(ee.x, ee.y, u / h * Y);
          }
        for (let Y = y - 1; Y >= 0; Y--) {
          let j = Y / y, ee = f * Math.cos(j * Math.PI / 2), le = m * Math.sin(j * Math.PI / 2) + x;
          for (let ne = 0, M = P.length; ne < M; ne++) {
            let w = I(P[ne], Z[ne], le);
            ye(w.x, w.y, u + ee);
          }
          for (let ne = 0, M = W.length; ne < M; ne++) {
            let w = W[ne];
            re = se[ne];
            for (let G = 0, k = w.length; G < k; G++) {
              let ie = I(w[G], re[G], le);
              S ? ye(ie.x, ie.y + E[h - 1].y, E[h - 1].x + ee) : ye(ie.x, ie.y, u + ee);
            }
          }
        }
        H(), Ne();
        function H() {
          let Y = i.length / 3;
          if (d) {
            let j = 0, ee = R * j;
            for (let le = 0; le < q; le++) {
              let ne = L[le];
              de(ne[2] + ee, ne[1] + ee, ne[0] + ee);
            }
            j = h + y * 2, ee = R * j;
            for (let le = 0; le < q; le++) {
              let ne = L[le];
              de(ne[0] + ee, ne[1] + ee, ne[2] + ee);
            }
          } else {
            for (let j = 0; j < q; j++) {
              let ee = L[j];
              de(ee[2], ee[1], ee[0]);
            }
            for (let j = 0; j < q; j++) {
              let ee = L[j];
              de(ee[0] + R * h, ee[1] + R * h, ee[2] + R * h);
            }
          }
          n.addGroup(Y, i.length / 3 - Y, 0);
        }
        function Ne() {
          let Y = i.length / 3, j = 0;
          Se(P, j), j += P.length;
          for (let ee = 0, le = W.length; ee < le; ee++) {
            let ne = W[ee];
            Se(ne, j), j += ne.length;
          }
          n.addGroup(Y, i.length / 3 - Y, 1);
        }
        function Se(Y, j) {
          let ee = Y.length;
          for (; --ee >= 0; ) {
            let le = ee, ne = ee - 1;
            ne < 0 && (ne = Y.length - 1);
            for (let M = 0, w = h + y * 2; M < w; M++) {
              let G = R * M, k = R * (M + 1), ie = j + le + G, ae = j + ne + G, Ae = j + ne + k, pe = j + le + k;
              Te(ie, ae, Ae, pe);
            }
          }
        }
        function ye(Y, j, ee) {
          l.push(Y), l.push(j), l.push(ee);
        }
        function de(Y, j, ee) {
          we(Y), we(j), we(ee);
          let le = i.length / 3, ne = p.generateTopUV(n, i, le - 3, le - 2, le - 1);
          Me(ne[0]), Me(ne[1]), Me(ne[2]);
        }
        function Te(Y, j, ee, le) {
          we(Y), we(j), we(le), we(j), we(ee), we(le);
          let ne = i.length / 3, M = p.generateSideWallUV(n, i, ne - 6, ne - 3, ne - 2, ne - 1);
          Me(M[0]), Me(M[1]), Me(M[3]), Me(M[1]), Me(M[2]), Me(M[3]);
        }
        function we(Y) {
          i.push(l[Y * 3 + 0]), i.push(l[Y * 3 + 1]), i.push(l[Y * 3 + 2]);
        }
        function Me(Y) {
          s.push(Y.x), s.push(Y.y);
        }
      }
    }
    toJSON() {
      let e = ze.prototype.toJSON.call(this), t = this.parameters.shapes, n = this.parameters.options;
      return Vm(t, n, e);
    }
  }, km = {
    generateTopUV: function(r, e, t, n, i) {
      let s = e[t * 3], o = e[t * 3 + 1], a = e[n * 3], l = e[n * 3 + 1], c = e[i * 3], h = e[i * 3 + 1];
      return [
        new X(s, o),
        new X(a, l),
        new X(c, h)
      ];
    },
    generateSideWallUV: function(r, e, t, n, i, s) {
      let o = e[t * 3], a = e[t * 3 + 1], l = e[t * 3 + 2], c = e[n * 3], h = e[n * 3 + 1], u = e[n * 3 + 2], d = e[i * 3], f = e[i * 3 + 1], m = e[i * 3 + 2], x = e[s * 3], y = e[s * 3 + 1], g = e[s * 3 + 2];
      return Math.abs(a - h) < 0.01 ? [
        new X(o, 1 - l),
        new X(c, 1 - u),
        new X(d, 1 - m),
        new X(x, 1 - g)
      ] : [
        new X(a, 1 - l),
        new X(h, 1 - u),
        new X(f, 1 - m),
        new X(y, 1 - g)
      ];
    }
  };
  function Vm(r, e, t) {
    if (t.shapes = [], Array.isArray(r))
      for (let n = 0, i = r.length; n < i; n++) {
        let s = r[n];
        t.shapes.push(s.uuid);
      }
    else
      t.shapes.push(r.uuid);
    return e.extrudePath !== void 0 && (t.options.extrudePath = e.extrudePath.toJSON()), t;
  }
  var ki = class extends ze {
    constructor(e, t = 12) {
      super(), this.type = "ShapeGeometry", this.parameters = {
        shapes: e,
        curveSegments: t
      };
      let n = [], i = [], s = [], o = [], a = 0, l = 0;
      if (Array.isArray(e) === false)
        c(e);
      else
        for (let h = 0; h < e.length; h++)
          c(e[h]), this.addGroup(a, l, h), a += l, l = 0;
      this.setIndex(n), this.setAttribute("position", new ke(i, 3)), this.setAttribute("normal", new ke(s, 3)), this.setAttribute("uv", new ke(o, 2));
      function c(h) {
        let u = i.length / 3, d = h.extractPoints(t), f = d.shape, m = d.holes;
        kt.isClockWise(f) === false && (f = f.reverse());
        for (let y = 0, g = m.length; y < g; y++) {
          let p = m[y];
          kt.isClockWise(p) === true && (m[y] = p.reverse());
        }
        let x = kt.triangulateShape(f, m);
        for (let y = 0, g = m.length; y < g; y++) {
          let p = m[y];
          f = f.concat(p);
        }
        for (let y = 0, g = f.length; y < g; y++) {
          let p = f[y];
          i.push(p.x, p.y, 0), s.push(0, 0, 1), o.push(p.x, p.y);
        }
        for (let y = 0, g = x.length; y < g; y++) {
          let p = x[y], E = p[0] + u, S = p[1] + u, T = p[2] + u;
          n.push(E, S, T), l += 3;
        }
      }
    }
    toJSON() {
      let e = ze.prototype.toJSON.call(this), t = this.parameters.shapes;
      return Wm(t, e);
    }
  };
  function Wm(r, e) {
    if (e.shapes = [], Array.isArray(r))
      for (let t = 0, n = r.length; t < n; t++) {
        let i = r[t];
        e.shapes.push(i.uuid);
      }
    else
      e.shapes.push(r.uuid);
    return e;
  }
  var vo = class extends Qe {
    constructor(e) {
      super(), this.type = "ShadowMaterial", this.color = new oe(0), this.transparent = true, this.setValues(e);
    }
    copy(e) {
      return super.copy(e), this.color.copy(e.color), this;
    }
  };
  vo.prototype.isShadowMaterial = true;
  var _o = class extends qt {
    constructor(e) {
      super(e), this.type = "RawShaderMaterial";
    }
  };
  _o.prototype.isRawShaderMaterial = true;
  var Qn = class extends Qe {
    constructor(e) {
      super(), this.defines = { STANDARD: "" }, this.type = "MeshStandardMaterial", this.color = new oe(16777215), this.roughness = 1, this.metalness = 0, this.map = null, this.lightMap = null, this.lightMapIntensity = 1, this.aoMap = null, this.aoMapIntensity = 1, this.emissive = new oe(0), this.emissiveIntensity = 1, this.emissiveMap = null, this.bumpMap = null, this.bumpScale = 1, this.normalMap = null, this.normalMapType = oi, this.normalScale = new X(1, 1), this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.roughnessMap = null, this.metalnessMap = null, this.alphaMap = null, this.envMap = null, this.envMapIntensity = 1, this.refractionRatio = 0.98, this.wireframe = false, this.wireframeLinewidth = 1, this.wireframeLinecap = "round", this.wireframeLinejoin = "round", this.skinning = false, this.morphTargets = false, this.morphNormals = false, this.flatShading = false, this.vertexTangents = false, this.setValues(e);
    }
    copy(e) {
      return super.copy(e), this.defines = { STANDARD: "" }, this.color.copy(e.color), this.roughness = e.roughness, this.metalness = e.metalness, this.map = e.map, this.lightMap = e.lightMap, this.lightMapIntensity = e.lightMapIntensity, this.aoMap = e.aoMap, this.aoMapIntensity = e.aoMapIntensity, this.emissive.copy(e.emissive), this.emissiveMap = e.emissiveMap, this.emissiveIntensity = e.emissiveIntensity, this.bumpMap = e.bumpMap, this.bumpScale = e.bumpScale, this.normalMap = e.normalMap, this.normalMapType = e.normalMapType, this.normalScale.copy(e.normalScale), this.displacementMap = e.displacementMap, this.displacementScale = e.displacementScale, this.displacementBias = e.displacementBias, this.roughnessMap = e.roughnessMap, this.metalnessMap = e.metalnessMap, this.alphaMap = e.alphaMap, this.envMap = e.envMap, this.envMapIntensity = e.envMapIntensity, this.refractionRatio = e.refractionRatio, this.wireframe = e.wireframe, this.wireframeLinewidth = e.wireframeLinewidth, this.wireframeLinecap = e.wireframeLinecap, this.wireframeLinejoin = e.wireframeLinejoin, this.skinning = e.skinning, this.morphTargets = e.morphTargets, this.morphNormals = e.morphNormals, this.flatShading = e.flatShading, this.vertexTangents = e.vertexTangents, this;
    }
  };
  Qn.prototype.isMeshStandardMaterial = true;
  var Vi = class extends Qn {
    constructor(e) {
      super(), this.defines = {
        STANDARD: "",
        PHYSICAL: ""
      }, this.type = "MeshPhysicalMaterial", this.clearcoat = 0, this.clearcoatMap = null, this.clearcoatRoughness = 0, this.clearcoatRoughnessMap = null, this.clearcoatNormalScale = new X(1, 1), this.clearcoatNormalMap = null, this.reflectivity = 0.5, Object.defineProperty(this, "ior", {
        get: function() {
          return (1 + 0.4 * this.reflectivity) / (1 - 0.4 * this.reflectivity);
        },
        set: function(t) {
          this.reflectivity = ht(2.5 * (t - 1) / (t + 1), 0, 1);
        }
      }), this.sheen = null, this.transmission = 0, this.transmissionMap = null, this.setValues(e);
    }
    copy(e) {
      return super.copy(e), this.defines = {
        STANDARD: "",
        PHYSICAL: ""
      }, this.clearcoat = e.clearcoat, this.clearcoatMap = e.clearcoatMap, this.clearcoatRoughness = e.clearcoatRoughness, this.clearcoatRoughnessMap = e.clearcoatRoughnessMap, this.clearcoatNormalMap = e.clearcoatNormalMap, this.clearcoatNormalScale.copy(e.clearcoatNormalScale), this.reflectivity = e.reflectivity, e.sheen ? this.sheen = (this.sheen || new oe()).copy(e.sheen) : this.sheen = null, this.transmission = e.transmission, this.transmissionMap = e.transmissionMap, this;
    }
  };
  Vi.prototype.isMeshPhysicalMaterial = true;
  var wo = class extends Qe {
    constructor(e) {
      super(), this.type = "MeshPhongMaterial", this.color = new oe(16777215), this.specular = new oe(1118481), this.shininess = 30, this.map = null, this.lightMap = null, this.lightMapIntensity = 1, this.aoMap = null, this.aoMapIntensity = 1, this.emissive = new oe(0), this.emissiveIntensity = 1, this.emissiveMap = null, this.bumpMap = null, this.bumpScale = 1, this.normalMap = null, this.normalMapType = oi, this.normalScale = new X(1, 1), this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.specularMap = null, this.alphaMap = null, this.envMap = null, this.combine = ds, this.reflectivity = 1, this.refractionRatio = 0.98, this.wireframe = false, this.wireframeLinewidth = 1, this.wireframeLinecap = "round", this.wireframeLinejoin = "round", this.skinning = false, this.morphTargets = false, this.morphNormals = false, this.flatShading = false, this.setValues(e);
    }
    copy(e) {
      return super.copy(e), this.color.copy(e.color), this.specular.copy(e.specular), this.shininess = e.shininess, this.map = e.map, this.lightMap = e.lightMap, this.lightMapIntensity = e.lightMapIntensity, this.aoMap = e.aoMap, this.aoMapIntensity = e.aoMapIntensity, this.emissive.copy(e.emissive), this.emissiveMap = e.emissiveMap, this.emissiveIntensity = e.emissiveIntensity, this.bumpMap = e.bumpMap, this.bumpScale = e.bumpScale, this.normalMap = e.normalMap, this.normalMapType = e.normalMapType, this.normalScale.copy(e.normalScale), this.displacementMap = e.displacementMap, this.displacementScale = e.displacementScale, this.displacementBias = e.displacementBias, this.specularMap = e.specularMap, this.alphaMap = e.alphaMap, this.envMap = e.envMap, this.combine = e.combine, this.reflectivity = e.reflectivity, this.refractionRatio = e.refractionRatio, this.wireframe = e.wireframe, this.wireframeLinewidth = e.wireframeLinewidth, this.wireframeLinecap = e.wireframeLinecap, this.wireframeLinejoin = e.wireframeLinejoin, this.skinning = e.skinning, this.morphTargets = e.morphTargets, this.morphNormals = e.morphNormals, this.flatShading = e.flatShading, this;
    }
  };
  wo.prototype.isMeshPhongMaterial = true;
  var bo = class extends Qe {
    constructor(e) {
      super(), this.defines = { TOON: "" }, this.type = "MeshToonMaterial", this.color = new oe(16777215), this.map = null, this.gradientMap = null, this.lightMap = null, this.lightMapIntensity = 1, this.aoMap = null, this.aoMapIntensity = 1, this.emissive = new oe(0), this.emissiveIntensity = 1, this.emissiveMap = null, this.bumpMap = null, this.bumpScale = 1, this.normalMap = null, this.normalMapType = oi, this.normalScale = new X(1, 1), this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.alphaMap = null, this.wireframe = false, this.wireframeLinewidth = 1, this.wireframeLinecap = "round", this.wireframeLinejoin = "round", this.skinning = false, this.morphTargets = false, this.morphNormals = false, this.setValues(e);
    }
    copy(e) {
      return super.copy(e), this.color.copy(e.color), this.map = e.map, this.gradientMap = e.gradientMap, this.lightMap = e.lightMap, this.lightMapIntensity = e.lightMapIntensity, this.aoMap = e.aoMap, this.aoMapIntensity = e.aoMapIntensity, this.emissive.copy(e.emissive), this.emissiveMap = e.emissiveMap, this.emissiveIntensity = e.emissiveIntensity, this.bumpMap = e.bumpMap, this.bumpScale = e.bumpScale, this.normalMap = e.normalMap, this.normalMapType = e.normalMapType, this.normalScale.copy(e.normalScale), this.displacementMap = e.displacementMap, this.displacementScale = e.displacementScale, this.displacementBias = e.displacementBias, this.alphaMap = e.alphaMap, this.wireframe = e.wireframe, this.wireframeLinewidth = e.wireframeLinewidth, this.wireframeLinecap = e.wireframeLinecap, this.wireframeLinejoin = e.wireframeLinejoin, this.skinning = e.skinning, this.morphTargets = e.morphTargets, this.morphNormals = e.morphNormals, this;
    }
  };
  bo.prototype.isMeshToonMaterial = true;
  var Mo = class extends Qe {
    constructor(e) {
      super(), this.type = "MeshNormalMaterial", this.bumpMap = null, this.bumpScale = 1, this.normalMap = null, this.normalMapType = oi, this.normalScale = new X(1, 1), this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.wireframe = false, this.wireframeLinewidth = 1, this.fog = false, this.skinning = false, this.morphTargets = false, this.morphNormals = false, this.flatShading = false, this.setValues(e);
    }
    copy(e) {
      return super.copy(e), this.bumpMap = e.bumpMap, this.bumpScale = e.bumpScale, this.normalMap = e.normalMap, this.normalMapType = e.normalMapType, this.normalScale.copy(e.normalScale), this.displacementMap = e.displacementMap, this.displacementScale = e.displacementScale, this.displacementBias = e.displacementBias, this.wireframe = e.wireframe, this.wireframeLinewidth = e.wireframeLinewidth, this.skinning = e.skinning, this.morphTargets = e.morphTargets, this.morphNormals = e.morphNormals, this.flatShading = e.flatShading, this;
    }
  };
  Mo.prototype.isMeshNormalMaterial = true;
  var So = class extends Qe {
    constructor(e) {
      super(), this.type = "MeshLambertMaterial", this.color = new oe(16777215), this.map = null, this.lightMap = null, this.lightMapIntensity = 1, this.aoMap = null, this.aoMapIntensity = 1, this.emissive = new oe(0), this.emissiveIntensity = 1, this.emissiveMap = null, this.specularMap = null, this.alphaMap = null, this.envMap = null, this.combine = ds, this.reflectivity = 1, this.refractionRatio = 0.98, this.wireframe = false, this.wireframeLinewidth = 1, this.wireframeLinecap = "round", this.wireframeLinejoin = "round", this.skinning = false, this.morphTargets = false, this.morphNormals = false, this.setValues(e);
    }
    copy(e) {
      return super.copy(e), this.color.copy(e.color), this.map = e.map, this.lightMap = e.lightMap, this.lightMapIntensity = e.lightMapIntensity, this.aoMap = e.aoMap, this.aoMapIntensity = e.aoMapIntensity, this.emissive.copy(e.emissive), this.emissiveMap = e.emissiveMap, this.emissiveIntensity = e.emissiveIntensity, this.specularMap = e.specularMap, this.alphaMap = e.alphaMap, this.envMap = e.envMap, this.combine = e.combine, this.reflectivity = e.reflectivity, this.refractionRatio = e.refractionRatio, this.wireframe = e.wireframe, this.wireframeLinewidth = e.wireframeLinewidth, this.wireframeLinecap = e.wireframeLinecap, this.wireframeLinejoin = e.wireframeLinejoin, this.skinning = e.skinning, this.morphTargets = e.morphTargets, this.morphNormals = e.morphNormals, this;
    }
  };
  So.prototype.isMeshLambertMaterial = true;
  var Eo = class extends Qe {
    constructor(e) {
      super(), this.defines = { MATCAP: "" }, this.type = "MeshMatcapMaterial", this.color = new oe(16777215), this.matcap = null, this.map = null, this.bumpMap = null, this.bumpScale = 1, this.normalMap = null, this.normalMapType = oi, this.normalScale = new X(1, 1), this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.alphaMap = null, this.skinning = false, this.morphTargets = false, this.morphNormals = false, this.flatShading = false, this.setValues(e);
    }
    copy(e) {
      return super.copy(e), this.defines = { MATCAP: "" }, this.color.copy(e.color), this.matcap = e.matcap, this.map = e.map, this.bumpMap = e.bumpMap, this.bumpScale = e.bumpScale, this.normalMap = e.normalMap, this.normalMapType = e.normalMapType, this.normalScale.copy(e.normalScale), this.displacementMap = e.displacementMap, this.displacementScale = e.displacementScale, this.displacementBias = e.displacementBias, this.alphaMap = e.alphaMap, this.skinning = e.skinning, this.morphTargets = e.morphTargets, this.morphNormals = e.morphNormals, this.flatShading = e.flatShading, this;
    }
  };
  Eo.prototype.isMeshMatcapMaterial = true;
  var To = class extends _n {
    constructor(e) {
      super(), this.type = "LineDashedMaterial", this.scale = 1, this.dashSize = 3, this.gapSize = 1, this.setValues(e);
    }
    copy(e) {
      return super.copy(e), this.scale = e.scale, this.dashSize = e.dashSize, this.gapSize = e.gapSize, this;
    }
  };
  To.prototype.isLineDashedMaterial = true;
  var Ue = {
    // same as Array.prototype.slice, but also works on typed arrays
    arraySlice: function(r, e, t) {
      return Ue.isTypedArray(r) ? new r.constructor(r.subarray(e, t !== void 0 ? t : r.length)) : r.slice(e, t);
    },
    // converts an array to a specific type
    convertArray: function(r, e, t) {
      return !r || // let 'undefined' and 'null' pass
      !t && r.constructor === e ? r : typeof e.BYTES_PER_ELEMENT == "number" ? new e(r) : Array.prototype.slice.call(r);
    },
    isTypedArray: function(r) {
      return ArrayBuffer.isView(r) && !(r instanceof DataView);
    },
    // returns an array by which times and values can be sorted
    getKeyframeOrder: function(r) {
      function e(i, s) {
        return r[i] - r[s];
      }
      let t = r.length, n = new Array(t);
      for (let i = 0; i !== t; ++i) n[i] = i;
      return n.sort(e), n;
    },
    // uses the array previously returned by 'getKeyframeOrder' to sort data
    sortedArray: function(r, e, t) {
      let n = r.length, i = new r.constructor(n);
      for (let s = 0, o = 0; o !== n; ++s) {
        let a = t[s] * e;
        for (let l = 0; l !== e; ++l)
          i[o++] = r[a + l];
      }
      return i;
    },
    // function for parsing AOS keyframe formats
    flattenJSON: function(r, e, t, n) {
      let i = 1, s = r[0];
      for (; s !== void 0 && s[n] === void 0; )
        s = r[i++];
      if (s === void 0) return;
      let o = s[n];
      if (o !== void 0)
        if (Array.isArray(o))
          do
            o = s[n], o !== void 0 && (e.push(s.time), t.push.apply(t, o)), s = r[i++];
          while (s !== void 0);
        else if (o.toArray !== void 0)
          do
            o = s[n], o !== void 0 && (e.push(s.time), o.toArray(t, t.length)), s = r[i++];
          while (s !== void 0);
        else
          do
            o = s[n], o !== void 0 && (e.push(s.time), t.push(o)), s = r[i++];
          while (s !== void 0);
    },
    subclip: function(r, e, t, n, i = 30) {
      let s = r.clone();
      s.name = e;
      let o = [];
      for (let l = 0; l < s.tracks.length; ++l) {
        let c = s.tracks[l], h = c.getValueSize(), u = [], d = [];
        for (let f = 0; f < c.times.length; ++f) {
          let m = c.times[f] * i;
          if (!(m < t || m >= n)) {
            u.push(c.times[f]);
            for (let x = 0; x < h; ++x)
              d.push(c.values[f * h + x]);
          }
        }
        u.length !== 0 && (c.times = Ue.convertArray(u, c.times.constructor), c.values = Ue.convertArray(d, c.values.constructor), o.push(c));
      }
      s.tracks = o;
      let a = 1 / 0;
      for (let l = 0; l < s.tracks.length; ++l)
        a > s.tracks[l].times[0] && (a = s.tracks[l].times[0]);
      for (let l = 0; l < s.tracks.length; ++l)
        s.tracks[l].shift(-1 * a);
      return s.resetDuration(), s;
    },
    makeClipAdditive: function(r, e = 0, t = r, n = 30) {
      n <= 0 && (n = 30);
      let i = t.tracks.length, s = e / n;
      for (let o = 0; o < i; ++o) {
        let a = t.tracks[o], l = a.ValueTypeName;
        if (l === "bool" || l === "string") continue;
        let c = r.tracks.find(function(g) {
          return g.name === a.name && g.ValueTypeName === l;
        });
        if (c === void 0) continue;
        let h = 0, u = a.getValueSize();
        a.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline && (h = u / 3);
        let d = 0, f = c.getValueSize();
        c.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline && (d = f / 3);
        let m = a.times.length - 1, x;
        if (s <= a.times[0]) {
          let g = h, p = u - h;
          x = Ue.arraySlice(a.values, g, p);
        } else if (s >= a.times[m]) {
          let g = m * u + h, p = g + u - h;
          x = Ue.arraySlice(a.values, g, p);
        } else {
          let g = a.createInterpolant(), p = h, E = u - h;
          g.evaluate(s), x = Ue.arraySlice(g.resultBuffer, p, E);
        }
        l === "quaternion" && new Je().fromArray(x).normalize().conjugate().toArray(x);
        let y = c.times.length;
        for (let g = 0; g < y; ++g) {
          let p = g * f + d;
          if (l === "quaternion")
            Je.multiplyQuaternionsFlat(
              c.values,
              p,
              x,
              0,
              c.values,
              p
            );
          else {
            let E = f - d * 2;
            for (let S = 0; S < E; ++S)
              c.values[p + S] -= x[S];
          }
        }
      }
      return r.blendMode = $l, r;
    }
  }, Pt = class {
    constructor(e, t, n, i) {
      this.parameterPositions = e, this._cachedIndex = 0, this.resultBuffer = i !== void 0 ? i : new t.constructor(n), this.sampleValues = t, this.valueSize = n, this.settings = null, this.DefaultSettings_ = {};
    }
    evaluate(e) {
      let t = this.parameterPositions, n = this._cachedIndex, i = t[n], s = t[n - 1];
      e: {
        t: {
          let o;
          n: {
            i: if (!(e < i)) {
              for (let a = n + 2; ; ) {
                if (i === void 0) {
                  if (e < s) break i;
                  return n = t.length, this._cachedIndex = n, this.afterEnd_(n - 1, e, s);
                }
                if (n === a) break;
                if (s = i, i = t[++n], e < i)
                  break t;
              }
              o = t.length;
              break n;
            }
            if (!(e >= s)) {
              let a = t[1];
              e < a && (n = 2, s = a);
              for (let l = n - 2; ; ) {
                if (s === void 0)
                  return this._cachedIndex = 0, this.beforeStart_(0, e, i);
                if (n === l) break;
                if (i = s, s = t[--n - 1], e >= s)
                  break t;
              }
              o = n, n = 0;
              break n;
            }
            break e;
          }
          for (; n < o; ) {
            let a = n + o >>> 1;
            e < t[a] ? o = a : n = a + 1;
          }
          if (i = t[n], s = t[n - 1], s === void 0)
            return this._cachedIndex = 0, this.beforeStart_(0, e, i);
          if (i === void 0)
            return n = t.length, this._cachedIndex = n, this.afterEnd_(n - 1, s, e);
        }
        this._cachedIndex = n, this.intervalChanged_(n, s, i);
      }
      return this.interpolate_(n, s, e, i);
    }
    getSettings_() {
      return this.settings || this.DefaultSettings_;
    }
    copySampleValue_(e) {
      let t = this.resultBuffer, n = this.sampleValues, i = this.valueSize, s = e * i;
      for (let o = 0; o !== i; ++o)
        t[o] = n[s + o];
      return t;
    }
    // Template methods for derived classes:
    interpolate_() {
      throw new Error("call to abstract method");
    }
    intervalChanged_() {
    }
  };
  Pt.prototype.beforeStart_ = Pt.prototype.copySampleValue_;
  Pt.prototype.afterEnd_ = Pt.prototype.copySampleValue_;
  var Ao = class extends Pt {
    constructor(e, t, n, i) {
      super(e, t, n, i), this._weightPrev = -0, this._offsetPrev = -0, this._weightNext = -0, this._offsetNext = -0, this.DefaultSettings_ = {
        endingStart: kn,
        endingEnd: kn
      };
    }
    intervalChanged_(e, t, n) {
      let i = this.parameterPositions, s = e - 2, o = e + 1, a = i[s], l = i[o];
      if (a === void 0)
        switch (this.getSettings_().endingStart) {
          case Vn:
            s = e, a = 2 * t - n;
            break;
          case Br:
            s = i.length - 2, a = t + i[s] - i[s + 1];
            break;
          default:
            s = e, a = n;
        }
      if (l === void 0)
        switch (this.getSettings_().endingEnd) {
          case Vn:
            o = e, l = 2 * n - t;
            break;
          case Br:
            o = 1, l = n + i[1] - i[0];
            break;
          default:
            o = e - 1, l = t;
        }
      let c = (n - t) * 0.5, h = this.valueSize;
      this._weightPrev = c / (t - a), this._weightNext = c / (l - n), this._offsetPrev = s * h, this._offsetNext = o * h;
    }
    interpolate_(e, t, n, i) {
      let s = this.resultBuffer, o = this.sampleValues, a = this.valueSize, l = e * a, c = l - a, h = this._offsetPrev, u = this._offsetNext, d = this._weightPrev, f = this._weightNext, m = (n - t) / (i - t), x = m * m, y = x * m, g = -d * y + 2 * d * x - d * m, p = (1 + d) * y + (-1.5 - 2 * d) * x + (-0.5 + d) * m + 1, E = (-1 - f) * y + (1.5 + f) * x + 0.5 * m, S = f * y - f * x;
      for (let T = 0; T !== a; ++T)
        s[T] = g * o[h + T] + p * o[c + T] + E * o[l + T] + S * o[u + T];
      return s;
    }
  }, $r = class extends Pt {
    constructor(e, t, n, i) {
      super(e, t, n, i);
    }
    interpolate_(e, t, n, i) {
      let s = this.resultBuffer, o = this.sampleValues, a = this.valueSize, l = e * a, c = l - a, h = (n - t) / (i - t), u = 1 - h;
      for (let d = 0; d !== a; ++d)
        s[d] = o[c + d] * u + o[l + d] * h;
      return s;
    }
  }, Lo = class extends Pt {
    constructor(e, t, n, i) {
      super(e, t, n, i);
    }
    interpolate_(e) {
      return this.copySampleValue_(e - 1);
    }
  }, yt = class {
    constructor(e, t, n, i) {
      if (e === void 0) throw new Error("THREE.KeyframeTrack: track name is undefined");
      if (t === void 0 || t.length === 0) throw new Error("THREE.KeyframeTrack: no keyframes in track named " + e);
      this.name = e, this.times = Ue.convertArray(t, this.TimeBufferType), this.values = Ue.convertArray(n, this.ValueBufferType), this.setInterpolation(i || this.DefaultInterpolation);
    }
    // Serialization (in static context, because of constructor invocation
    // and automatic invocation of .toJSON):
    static toJSON(e) {
      let t = e.constructor, n;
      if (t.toJSON !== this.toJSON)
        n = t.toJSON(e);
      else {
        n = {
          name: e.name,
          times: Ue.convertArray(e.times, Array),
          values: Ue.convertArray(e.values, Array)
        };
        let i = e.getInterpolation();
        i !== e.DefaultInterpolation && (n.interpolation = i);
      }
      return n.type = e.ValueTypeName, n;
    }
    InterpolantFactoryMethodDiscrete(e) {
      return new Lo(this.times, this.values, this.getValueSize(), e);
    }
    InterpolantFactoryMethodLinear(e) {
      return new $r(this.times, this.values, this.getValueSize(), e);
    }
    InterpolantFactoryMethodSmooth(e) {
      return new Ao(this.times, this.values, this.getValueSize(), e);
    }
    setInterpolation(e) {
      let t;
      switch (e) {
        case Fr:
          t = this.InterpolantFactoryMethodDiscrete;
          break;
        case Nr:
          t = this.InterpolantFactoryMethodLinear;
          break;
        case gs:
          t = this.InterpolantFactoryMethodSmooth;
          break;
      }
      if (t === void 0) {
        let n = "unsupported interpolation for " + this.ValueTypeName + " keyframe track named " + this.name;
        if (this.createInterpolant === void 0)
          if (e !== this.DefaultInterpolation)
            this.setInterpolation(this.DefaultInterpolation);
          else
            throw new Error(n);
        return console.warn("THREE.KeyframeTrack:", n), this;
      }
      return this.createInterpolant = t, this;
    }
    getInterpolation() {
      switch (this.createInterpolant) {
        case this.InterpolantFactoryMethodDiscrete:
          return Fr;
        case this.InterpolantFactoryMethodLinear:
          return Nr;
        case this.InterpolantFactoryMethodSmooth:
          return gs;
      }
    }
    getValueSize() {
      return this.values.length / this.times.length;
    }
    // move all keyframes either forwards or backwards in time
    shift(e) {
      if (e !== 0) {
        let t = this.times;
        for (let n = 0, i = t.length; n !== i; ++n)
          t[n] += e;
      }
      return this;
    }
    // scale all keyframe times by a factor (useful for frame <-> seconds conversions)
    scale(e) {
      if (e !== 1) {
        let t = this.times;
        for (let n = 0, i = t.length; n !== i; ++n)
          t[n] *= e;
      }
      return this;
    }
    // removes keyframes before and after animation without changing any values within the range [startTime, endTime].
    // IMPORTANT: We do not shift around keys to the start of the track time, because for interpolated keys this will change their values
    trim(e, t) {
      let n = this.times, i = n.length, s = 0, o = i - 1;
      for (; s !== i && n[s] < e; )
        ++s;
      for (; o !== -1 && n[o] > t; )
        --o;
      if (++o, s !== 0 || o !== i) {
        s >= o && (o = Math.max(o, 1), s = o - 1);
        let a = this.getValueSize();
        this.times = Ue.arraySlice(n, s, o), this.values = Ue.arraySlice(this.values, s * a, o * a);
      }
      return this;
    }
    // ensure we do not get a GarbageInGarbageOut situation, make sure tracks are at least minimally viable
    validate() {
      let e = true, t = this.getValueSize();
      t - Math.floor(t) !== 0 && (console.error("THREE.KeyframeTrack: Invalid value size in track.", this), e = false);
      let n = this.times, i = this.values, s = n.length;
      s === 0 && (console.error("THREE.KeyframeTrack: Track is empty.", this), e = false);
      let o = null;
      for (let a = 0; a !== s; a++) {
        let l = n[a];
        if (typeof l == "number" && isNaN(l)) {
          console.error("THREE.KeyframeTrack: Time is not a valid number.", this, a, l), e = false;
          break;
        }
        if (o !== null && o > l) {
          console.error("THREE.KeyframeTrack: Out of order keys.", this, a, l, o), e = false;
          break;
        }
        o = l;
      }
      if (i !== void 0 && Ue.isTypedArray(i))
        for (let a = 0, l = i.length; a !== l; ++a) {
          let c = i[a];
          if (isNaN(c)) {
            console.error("THREE.KeyframeTrack: Value is not a valid number.", this, a, c), e = false;
            break;
          }
        }
      return e;
    }
    // removes equivalent sequential keys as common in morph target sequences
    // (0,0,0,0,1,1,1,0,0,0,0,0,0,0) --> (0,0,1,1,0,0)
    optimize() {
      let e = Ue.arraySlice(this.times), t = Ue.arraySlice(this.values), n = this.getValueSize(), i = this.getInterpolation() === gs, s = e.length - 1, o = 1;
      for (let a = 1; a < s; ++a) {
        let l = false, c = e[a], h = e[a + 1];
        if (c !== h && (a !== 1 || c !== e[0]))
          if (i)
            l = true;
          else {
            let u = a * n, d = u - n, f = u + n;
            for (let m = 0; m !== n; ++m) {
              let x = t[u + m];
              if (x !== t[d + m] || x !== t[f + m]) {
                l = true;
                break;
              }
            }
          }
        if (l) {
          if (a !== o) {
            e[o] = e[a];
            let u = a * n, d = o * n;
            for (let f = 0; f !== n; ++f)
              t[d + f] = t[u + f];
          }
          ++o;
        }
      }
      if (s > 0) {
        e[o] = e[s];
        for (let a = s * n, l = o * n, c = 0; c !== n; ++c)
          t[l + c] = t[a + c];
        ++o;
      }
      return o !== e.length ? (this.times = Ue.arraySlice(e, 0, o), this.values = Ue.arraySlice(t, 0, o * n)) : (this.times = e, this.values = t), this;
    }
    clone() {
      let e = Ue.arraySlice(this.times, 0), t = Ue.arraySlice(this.values, 0), n = this.constructor, i = new n(this.name, e, t);
      return i.createInterpolant = this.createInterpolant, i;
    }
  };
  yt.prototype.TimeBufferType = Float32Array;
  yt.prototype.ValueBufferType = Float32Array;
  yt.prototype.DefaultInterpolation = Nr;
  var an = class extends yt {
  };
  an.prototype.ValueTypeName = "bool";
  an.prototype.ValueBufferType = Array;
  an.prototype.DefaultInterpolation = Fr;
  an.prototype.InterpolantFactoryMethodLinear = void 0;
  an.prototype.InterpolantFactoryMethodSmooth = void 0;
  var Qr = class extends yt {
  };
  Qr.prototype.ValueTypeName = "color";
  var Kn = class extends yt {
  };
  Kn.prototype.ValueTypeName = "number";
  var Ro = class extends Pt {
    constructor(e, t, n, i) {
      super(e, t, n, i);
    }
    interpolate_(e, t, n, i) {
      let s = this.resultBuffer, o = this.sampleValues, a = this.valueSize, l = (n - t) / (i - t), c = e * a;
      for (let h = c + a; c !== h; c += 4)
        Je.slerpFlat(s, 0, o, c - a, o, c, l);
      return s;
    }
  }, wn = class extends yt {
    InterpolantFactoryMethodLinear(e) {
      return new Ro(this.times, this.values, this.getValueSize(), e);
    }
  };
  wn.prototype.ValueTypeName = "quaternion";
  wn.prototype.DefaultInterpolation = Nr;
  wn.prototype.InterpolantFactoryMethodSmooth = void 0;
  var ln = class extends yt {
  };
  ln.prototype.ValueTypeName = "string";
  ln.prototype.ValueBufferType = Array;
  ln.prototype.DefaultInterpolation = Fr;
  ln.prototype.InterpolantFactoryMethodLinear = void 0;
  ln.prototype.InterpolantFactoryMethodSmooth = void 0;
  var ei = class extends yt {
  };
  ei.prototype.ValueTypeName = "vector";
  var Kr = class {
    constructor(e, t = -1, n, i = ga) {
      this.name = e, this.tracks = n, this.duration = t, this.blendMode = i, this.uuid = Tt(), this.duration < 0 && this.resetDuration();
    }
    static parse(e) {
      let t = [], n = e.tracks, i = 1 / (e.fps || 1);
      for (let o = 0, a = n.length; o !== a; ++o)
        t.push(Xm(n[o]).scale(i));
      let s = new this(e.name, e.duration, t, e.blendMode);
      return s.uuid = e.uuid, s;
    }
    static toJSON(e) {
      let t = [], n = e.tracks, i = {
        name: e.name,
        duration: e.duration,
        tracks: t,
        uuid: e.uuid,
        blendMode: e.blendMode
      };
      for (let s = 0, o = n.length; s !== o; ++s)
        t.push(yt.toJSON(n[s]));
      return i;
    }
    static CreateFromMorphTargetSequence(e, t, n, i) {
      let s = t.length, o = [];
      for (let a = 0; a < s; a++) {
        let l = [], c = [];
        l.push(
          (a + s - 1) % s,
          a,
          (a + 1) % s
        ), c.push(0, 1, 0);
        let h = Ue.getKeyframeOrder(l);
        l = Ue.sortedArray(l, 1, h), c = Ue.sortedArray(c, 1, h), !i && l[0] === 0 && (l.push(s), c.push(c[0])), o.push(
          new Kn(
            ".morphTargetInfluences[" + t[a].name + "]",
            l,
            c
          ).scale(1 / n)
        );
      }
      return new this(e, -1, o);
    }
    static findByName(e, t) {
      let n = e;
      if (!Array.isArray(e)) {
        let i = e;
        n = i.geometry && i.geometry.animations || i.animations;
      }
      for (let i = 0; i < n.length; i++)
        if (n[i].name === t)
          return n[i];
      return null;
    }
    static CreateClipsFromMorphTargetSequences(e, t, n) {
      let i = {}, s = /^([\w-]*?)([\d]+)$/;
      for (let a = 0, l = e.length; a < l; a++) {
        let c = e[a], h = c.name.match(s);
        if (h && h.length > 1) {
          let u = h[1], d = i[u];
          d || (i[u] = d = []), d.push(c);
        }
      }
      let o = [];
      for (let a in i)
        o.push(this.CreateFromMorphTargetSequence(a, i[a], t, n));
      return o;
    }
    // parse the animation.hierarchy format
    static parseAnimation(e, t) {
      if (!e)
        return console.error("THREE.AnimationClip: No animation in JSONLoader data."), null;
      let n = function(u, d, f, m, x) {
        if (f.length !== 0) {
          let y = [], g = [];
          Ue.flattenJSON(f, y, g, m), y.length !== 0 && x.push(new u(d, y, g));
        }
      }, i = [], s = e.name || "default", o = e.fps || 30, a = e.blendMode, l = e.length || -1, c = e.hierarchy || [];
      for (let u = 0; u < c.length; u++) {
        let d = c[u].keys;
        if (!(!d || d.length === 0))
          if (d[0].morphTargets) {
            let f = {}, m;
            for (m = 0; m < d.length; m++)
              if (d[m].morphTargets)
                for (let x = 0; x < d[m].morphTargets.length; x++)
                  f[d[m].morphTargets[x]] = -1;
            for (let x in f) {
              let y = [], g = [];
              for (let p = 0; p !== d[m].morphTargets.length; ++p) {
                let E = d[m];
                y.push(E.time), g.push(E.morphTarget === x ? 1 : 0);
              }
              i.push(new Kn(".morphTargetInfluence[" + x + "]", y, g));
            }
            l = f.length * (o || 1);
          } else {
            let f = ".bones[" + t[u].name + "]";
            n(
              ei,
              f + ".position",
              d,
              "pos",
              i
            ), n(
              wn,
              f + ".quaternion",
              d,
              "rot",
              i
            ), n(
              ei,
              f + ".scale",
              d,
              "scl",
              i
            );
          }
      }
      return i.length === 0 ? null : new this(s, l, i, a);
    }
    resetDuration() {
      let e = this.tracks, t = 0;
      for (let n = 0, i = e.length; n !== i; ++n) {
        let s = this.tracks[n];
        t = Math.max(t, s.times[s.times.length - 1]);
      }
      return this.duration = t, this;
    }
    trim() {
      for (let e = 0; e < this.tracks.length; e++)
        this.tracks[e].trim(0, this.duration);
      return this;
    }
    validate() {
      let e = true;
      for (let t = 0; t < this.tracks.length; t++)
        e = e && this.tracks[t].validate();
      return e;
    }
    optimize() {
      for (let e = 0; e < this.tracks.length; e++)
        this.tracks[e].optimize();
      return this;
    }
    clone() {
      let e = [];
      for (let t = 0; t < this.tracks.length; t++)
        e.push(this.tracks[t].clone());
      return new this.constructor(this.name, this.duration, e, this.blendMode);
    }
    toJSON() {
      return this.constructor.toJSON(this);
    }
  };
  function qm(r) {
    switch (r.toLowerCase()) {
      case "scalar":
      case "double":
      case "float":
      case "number":
      case "integer":
        return Kn;
      case "vector":
      case "vector2":
      case "vector3":
      case "vector4":
        return ei;
      case "color":
        return Qr;
      case "quaternion":
        return wn;
      case "bool":
      case "boolean":
        return an;
      case "string":
        return ln;
    }
    throw new Error("THREE.KeyframeTrack: Unsupported typeName: " + r);
  }
  function Xm(r) {
    if (r.type === void 0)
      throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");
    let e = qm(r.type);
    if (r.times === void 0) {
      let t = [], n = [];
      Ue.flattenJSON(r.keys, t, n, "value"), r.times = t, r.values = n;
    }
    return e.parse !== void 0 ? e.parse(r) : new e(r.name, r.times, r.values, r.interpolation);
  }
  var cn = {
    enabled: false,
    files: {},
    add: function(r, e) {
      this.enabled !== false && (this.files[r] = e);
    },
    get: function(r) {
      if (this.enabled !== false)
        return this.files[r];
    },
    remove: function(r) {
      delete this.files[r];
    },
    clear: function() {
      this.files = {};
    }
  }, Co = class {
    constructor(e, t, n) {
      let i = this, s = false, o = 0, a = 0, l, c = [];
      this.onStart = void 0, this.onLoad = e, this.onProgress = t, this.onError = n, this.itemStart = function(h) {
        a++, s === false && i.onStart !== void 0 && i.onStart(h, o, a), s = true;
      }, this.itemEnd = function(h) {
        o++, i.onProgress !== void 0 && i.onProgress(h, o, a), o === a && (s = false, i.onLoad !== void 0 && i.onLoad());
      }, this.itemError = function(h) {
        i.onError !== void 0 && i.onError(h);
      }, this.resolveURL = function(h) {
        return l ? l(h) : h;
      }, this.setURLModifier = function(h) {
        return l = h, this;
      }, this.addHandler = function(h, u) {
        return c.push(h, u), this;
      }, this.removeHandler = function(h) {
        let u = c.indexOf(h);
        return u !== -1 && c.splice(u, 2), this;
      }, this.getHandler = function(h) {
        for (let u = 0, d = c.length; u < d; u += 2) {
          let f = c[u], m = c[u + 1];
          if (f.global && (f.lastIndex = 0), f.test(h))
            return m;
        }
        return null;
      };
    }
  }, Ym = new Co(), It = class {
    constructor(e) {
      this.manager = e !== void 0 ? e : Ym, this.crossOrigin = "anonymous", this.withCredentials = false, this.path = "", this.resourcePath = "", this.requestHeader = {};
    }
    load() {
    }
    loadAsync(e, t) {
      let n = this;
      return new Promise(function(i, s) {
        n.load(e, i, t, s);
      });
    }
    parse() {
    }
    setCrossOrigin(e) {
      return this.crossOrigin = e, this;
    }
    setWithCredentials(e) {
      return this.withCredentials = e, this;
    }
    setPath(e) {
      return this.path = e, this;
    }
    setResourcePath(e) {
      return this.resourcePath = e, this;
    }
    setRequestHeader(e) {
      return this.requestHeader = e, this;
    }
  }, St = {}, Po = class extends It {
    constructor(e) {
      super(e);
    }
    load(e, t, n, i) {
      e === void 0 && (e = ""), this.path !== void 0 && (e = this.path + e), e = this.manager.resolveURL(e);
      let s = this, o = cn.get(e);
      if (o !== void 0)
        return s.manager.itemStart(e), setTimeout(function() {
          t && t(o), s.manager.itemEnd(e);
        }, 0), o;
      if (St[e] !== void 0) {
        St[e].push({
          onLoad: t,
          onProgress: n,
          onError: i
        });
        return;
      }
      let a = /^data:(.*?)(;base64)?,(.*)$/, l = e.match(a), c;
      if (l) {
        let h = l[1], u = !!l[2], d = l[3];
        d = decodeURIComponent(d), u && (d = atob(d));
        try {
          let f, m = (this.responseType || "").toLowerCase();
          switch (m) {
            case "arraybuffer":
            case "blob":
              let x = new Uint8Array(d.length);
              for (let g = 0; g < d.length; g++)
                x[g] = d.charCodeAt(g);
              m === "blob" ? f = new Blob([x.buffer], { type: h }) : f = x.buffer;
              break;
            case "document":
              f = new DOMParser().parseFromString(d, h);
              break;
            case "json":
              f = JSON.parse(d);
              break;
            default:
              f = d;
              break;
          }
          setTimeout(function() {
            t && t(f), s.manager.itemEnd(e);
          }, 0);
        } catch (f) {
          setTimeout(function() {
            i && i(f), s.manager.itemError(e), s.manager.itemEnd(e);
          }, 0);
        }
      } else {
        St[e] = [], St[e].push({
          onLoad: t,
          onProgress: n,
          onError: i
        }), c = new XMLHttpRequest(), c.open("GET", e, true), c.addEventListener("load", function(h) {
          let u = this.response, d = St[e];
          if (delete St[e], this.status === 200 || this.status === 0) {
            this.status === 0 && console.warn("THREE.FileLoader: HTTP Status 0 received."), cn.add(e, u);
            for (let f = 0, m = d.length; f < m; f++) {
              let x = d[f];
              x.onLoad && x.onLoad(u);
            }
            s.manager.itemEnd(e);
          } else {
            for (let f = 0, m = d.length; f < m; f++) {
              let x = d[f];
              x.onError && x.onError(h);
            }
            s.manager.itemError(e), s.manager.itemEnd(e);
          }
        }, false), c.addEventListener("progress", function(h) {
          let u = St[e];
          for (let d = 0, f = u.length; d < f; d++) {
            let m = u[d];
            m.onProgress && m.onProgress(h);
          }
        }, false), c.addEventListener("error", function(h) {
          let u = St[e];
          delete St[e];
          for (let d = 0, f = u.length; d < f; d++) {
            let m = u[d];
            m.onError && m.onError(h);
          }
          s.manager.itemError(e), s.manager.itemEnd(e);
        }, false), c.addEventListener("abort", function(h) {
          let u = St[e];
          delete St[e];
          for (let d = 0, f = u.length; d < f; d++) {
            let m = u[d];
            m.onError && m.onError(h);
          }
          s.manager.itemError(e), s.manager.itemEnd(e);
        }, false), this.responseType !== void 0 && (c.responseType = this.responseType), this.withCredentials !== void 0 && (c.withCredentials = this.withCredentials), c.overrideMimeType && c.overrideMimeType(this.mimeType !== void 0 ? this.mimeType : "text/plain");
        for (let h in this.requestHeader)
          c.setRequestHeader(h, this.requestHeader[h]);
        c.send(null);
      }
      return s.manager.itemStart(e), c;
    }
    setResponseType(e) {
      return this.responseType = e, this;
    }
    setMimeType(e) {
      return this.mimeType = e, this;
    }
  };
  var es = class extends It {
    constructor(e) {
      super(e);
    }
    load(e, t, n, i) {
      this.path !== void 0 && (e = this.path + e), e = this.manager.resolveURL(e);
      let s = this, o = cn.get(e);
      if (o !== void 0)
        return s.manager.itemStart(e), setTimeout(function() {
          t && t(o), s.manager.itemEnd(e);
        }, 0), o;
      let a = document.createElementNS("http://www.w3.org/1999/xhtml", "img");
      function l() {
        a.removeEventListener("load", l, false), a.removeEventListener("error", c, false), cn.add(e, this), t && t(this), s.manager.itemEnd(e);
      }
      function c(h) {
        a.removeEventListener("load", l, false), a.removeEventListener("error", c, false), i && i(h), s.manager.itemError(e), s.manager.itemEnd(e);
      }
      return a.addEventListener("load", l, false), a.addEventListener("error", c, false), e.substr(0, 5) !== "data:" && this.crossOrigin !== void 0 && (a.crossOrigin = this.crossOrigin), s.manager.itemStart(e), a.src = e, a;
    }
  }, Io = class extends It {
    constructor(e) {
      super(e);
    }
    load(e, t, n, i) {
      let s = new Zn(), o = new es(this.manager);
      o.setCrossOrigin(this.crossOrigin), o.setPath(this.path);
      let a = 0;
      function l(c) {
        o.load(e[c], function(h) {
          s.images[c] = h, a++, a === 6 && (s.needsUpdate = true, t && t(s));
        }, void 0, i);
      }
      for (let c = 0; c < e.length; ++c)
        l(c);
      return s;
    }
  };
  var Wi = class extends It {
    constructor(e) {
      super(e);
    }
    load(e, t, n, i) {
      let s = new it(), o = new es(this.manager);
      return o.setCrossOrigin(this.crossOrigin), o.setPath(this.path), o.load(e, function(a) {
        s.image = a;
        let l = e.search(/\.jpe?g($|\?)/i) > 0 || e.search(/^data\:image\/jpeg/) === 0;
        s.format = l ? xn : Et, s.needsUpdate = true, t !== void 0 && t(s);
      }, n, i), s;
    }
  }, dt = class {
    constructor() {
      this.type = "Curve", this.arcLengthDivisions = 200;
    }
    // Virtual base class method to overwrite and implement in subclasses
    //	- t [0 .. 1]
    getPoint() {
      return console.warn("THREE.Curve: .getPoint() not implemented."), null;
    }
    // Get point at relative position in curve according to arc length
    // - u [0 .. 1]
    getPointAt(e, t) {
      let n = this.getUtoTmapping(e);
      return this.getPoint(n, t);
    }
    // Get sequence of points using getPoint( t )
    getPoints(e = 5) {
      let t = [];
      for (let n = 0; n <= e; n++)
        t.push(this.getPoint(n / e));
      return t;
    }
    // Get sequence of points using getPointAt( u )
    getSpacedPoints(e = 5) {
      let t = [];
      for (let n = 0; n <= e; n++)
        t.push(this.getPointAt(n / e));
      return t;
    }
    // Get total curve arc length
    getLength() {
      let e = this.getLengths();
      return e[e.length - 1];
    }
    // Get list of cumulative segment lengths
    getLengths(e = this.arcLengthDivisions) {
      if (this.cacheArcLengths && this.cacheArcLengths.length === e + 1 && !this.needsUpdate)
        return this.cacheArcLengths;
      this.needsUpdate = false;
      let t = [], n, i = this.getPoint(0), s = 0;
      t.push(0);
      for (let o = 1; o <= e; o++)
        n = this.getPoint(o / e), s += n.distanceTo(i), t.push(s), i = n;
      return this.cacheArcLengths = t, t;
    }
    updateArcLengths() {
      this.needsUpdate = true, this.getLengths();
    }
    // Given u ( 0 .. 1 ), get a t to find p. This gives you points which are equidistant
    getUtoTmapping(e, t) {
      let n = this.getLengths(), i = 0, s = n.length, o;
      t ? o = t : o = e * n[s - 1];
      let a = 0, l = s - 1, c;
      for (; a <= l; )
        if (i = Math.floor(a + (l - a) / 2), c = n[i] - o, c < 0)
          a = i + 1;
        else if (c > 0)
          l = i - 1;
        else {
          l = i;
          break;
        }
      if (i = l, n[i] === o)
        return i / (s - 1);
      let h = n[i], d = n[i + 1] - h, f = (o - h) / d;
      return (i + f) / (s - 1);
    }
    // Returns a unit vector tangent at t
    // In case any sub curve does not implement its tangent derivation,
    // 2 points a small delta apart will be used to find its gradient
    // which seems to give a reasonable approximation
    getTangent(e, t) {
      let i = e - 1e-4, s = e + 1e-4;
      i < 0 && (i = 0), s > 1 && (s = 1);
      let o = this.getPoint(i), a = this.getPoint(s), l = t || (o.isVector2 ? new X() : new b());
      return l.copy(a).sub(o).normalize(), l;
    }
    getTangentAt(e, t) {
      let n = this.getUtoTmapping(e);
      return this.getTangent(n, t);
    }
    computeFrenetFrames(e, t) {
      let n = new b(), i = [], s = [], o = [], a = new b(), l = new he();
      for (let f = 0; f <= e; f++) {
        let m = f / e;
        i[f] = this.getTangentAt(m, new b()), i[f].normalize();
      }
      s[0] = new b(), o[0] = new b();
      let c = Number.MAX_VALUE, h = Math.abs(i[0].x), u = Math.abs(i[0].y), d = Math.abs(i[0].z);
      h <= c && (c = h, n.set(1, 0, 0)), u <= c && (c = u, n.set(0, 1, 0)), d <= c && n.set(0, 0, 1), a.crossVectors(i[0], n).normalize(), s[0].crossVectors(i[0], a), o[0].crossVectors(i[0], s[0]);
      for (let f = 1; f <= e; f++) {
        if (s[f] = s[f - 1].clone(), o[f] = o[f - 1].clone(), a.crossVectors(i[f - 1], i[f]), a.length() > Number.EPSILON) {
          a.normalize();
          let m = Math.acos(ht(i[f - 1].dot(i[f]), -1, 1));
          s[f].applyMatrix4(l.makeRotationAxis(a, m));
        }
        o[f].crossVectors(i[f], s[f]);
      }
      if (t === true) {
        let f = Math.acos(ht(s[0].dot(s[e]), -1, 1));
        f /= e, i[0].dot(a.crossVectors(s[0], s[e])) > 0 && (f = -f);
        for (let m = 1; m <= e; m++)
          s[m].applyMatrix4(l.makeRotationAxis(i[m], f * m)), o[m].crossVectors(i[m], s[m]);
      }
      return {
        tangents: i,
        normals: s,
        binormals: o
      };
    }
    clone() {
      return new this.constructor().copy(this);
    }
    copy(e) {
      return this.arcLengthDivisions = e.arcLengthDivisions, this;
    }
    toJSON() {
      let e = {
        metadata: {
          version: 4.5,
          type: "Curve",
          generator: "Curve.toJSON"
        }
      };
      return e.arcLengthDivisions = this.arcLengthDivisions, e.type = this.type, e;
    }
    fromJSON(e) {
      return this.arcLengthDivisions = e.arcLengthDivisions, this;
    }
  }, ti = class extends dt {
    constructor(e = 0, t = 0, n = 1, i = 1, s = 0, o = Math.PI * 2, a = false, l = 0) {
      super(), this.type = "EllipseCurve", this.aX = e, this.aY = t, this.xRadius = n, this.yRadius = i, this.aStartAngle = s, this.aEndAngle = o, this.aClockwise = a, this.aRotation = l;
    }
    getPoint(e, t) {
      let n = t || new X(), i = Math.PI * 2, s = this.aEndAngle - this.aStartAngle, o = Math.abs(s) < Number.EPSILON;
      for (; s < 0; ) s += i;
      for (; s > i; ) s -= i;
      s < Number.EPSILON && (o ? s = 0 : s = i), this.aClockwise === true && !o && (s === i ? s = -i : s = s - i);
      let a = this.aStartAngle + e * s, l = this.aX + this.xRadius * Math.cos(a), c = this.aY + this.yRadius * Math.sin(a);
      if (this.aRotation !== 0) {
        let h = Math.cos(this.aRotation), u = Math.sin(this.aRotation), d = l - this.aX, f = c - this.aY;
        l = d * h - f * u + this.aX, c = d * u + f * h + this.aY;
      }
      return n.set(l, c);
    }
    copy(e) {
      return super.copy(e), this.aX = e.aX, this.aY = e.aY, this.xRadius = e.xRadius, this.yRadius = e.yRadius, this.aStartAngle = e.aStartAngle, this.aEndAngle = e.aEndAngle, this.aClockwise = e.aClockwise, this.aRotation = e.aRotation, this;
    }
    toJSON() {
      let e = super.toJSON();
      return e.aX = this.aX, e.aY = this.aY, e.xRadius = this.xRadius, e.yRadius = this.yRadius, e.aStartAngle = this.aStartAngle, e.aEndAngle = this.aEndAngle, e.aClockwise = this.aClockwise, e.aRotation = this.aRotation, e;
    }
    fromJSON(e) {
      return super.fromJSON(e), this.aX = e.aX, this.aY = e.aY, this.xRadius = e.xRadius, this.yRadius = e.yRadius, this.aStartAngle = e.aStartAngle, this.aEndAngle = e.aEndAngle, this.aClockwise = e.aClockwise, this.aRotation = e.aRotation, this;
    }
  };
  ti.prototype.isEllipseCurve = true;
  var ts = class extends ti {
    constructor(e, t, n, i, s, o) {
      super(e, t, n, n, i, s, o), this.type = "ArcCurve";
    }
  };
  ts.prototype.isArcCurve = true;
  function ya() {
    let r = 0, e = 0, t = 0, n = 0;
    function i(s, o, a, l) {
      r = s, e = a, t = -3 * s + 3 * o - 2 * a - l, n = 2 * s - 2 * o + a + l;
    }
    return {
      initCatmullRom: function(s, o, a, l, c) {
        i(o, a, c * (a - s), c * (l - o));
      },
      initNonuniformCatmullRom: function(s, o, a, l, c, h, u) {
        let d = (o - s) / c - (a - s) / (c + h) + (a - o) / h, f = (a - o) / h - (l - o) / (h + u) + (l - a) / u;
        d *= h, f *= h, i(o, a, d, f);
      },
      calc: function(s) {
        let o = s * s, a = o * s;
        return r + e * s + t * o + n * a;
      }
    };
  }
  var Er = new b(), Xs = new ya(), Ys = new ya(), Zs = new ya(), ns = class extends dt {
    constructor(e = [], t = false, n = "centripetal", i = 0.5) {
      super(), this.type = "CatmullRomCurve3", this.points = e, this.closed = t, this.curveType = n, this.tension = i;
    }
    getPoint(e, t = new b()) {
      let n = t, i = this.points, s = i.length, o = (s - (this.closed ? 0 : 1)) * e, a = Math.floor(o), l = o - a;
      this.closed ? a += a > 0 ? 0 : (Math.floor(Math.abs(a) / s) + 1) * s : l === 0 && a === s - 1 && (a = s - 2, l = 1);
      let c, h;
      this.closed || a > 0 ? c = i[(a - 1) % s] : (Er.subVectors(i[0], i[1]).add(i[0]), c = Er);
      let u = i[a % s], d = i[(a + 1) % s];
      if (this.closed || a + 2 < s ? h = i[(a + 2) % s] : (Er.subVectors(i[s - 1], i[s - 2]).add(i[s - 1]), h = Er), this.curveType === "centripetal" || this.curveType === "chordal") {
        let f = this.curveType === "chordal" ? 0.5 : 0.25, m = Math.pow(c.distanceToSquared(u), f), x = Math.pow(u.distanceToSquared(d), f), y = Math.pow(d.distanceToSquared(h), f);
        x < 1e-4 && (x = 1), m < 1e-4 && (m = x), y < 1e-4 && (y = x), Xs.initNonuniformCatmullRom(c.x, u.x, d.x, h.x, m, x, y), Ys.initNonuniformCatmullRom(c.y, u.y, d.y, h.y, m, x, y), Zs.initNonuniformCatmullRom(c.z, u.z, d.z, h.z, m, x, y);
      } else this.curveType === "catmullrom" && (Xs.initCatmullRom(c.x, u.x, d.x, h.x, this.tension), Ys.initCatmullRom(c.y, u.y, d.y, h.y, this.tension), Zs.initCatmullRom(c.z, u.z, d.z, h.z, this.tension));
      return n.set(
        Xs.calc(l),
        Ys.calc(l),
        Zs.calc(l)
      ), n;
    }
    copy(e) {
      super.copy(e), this.points = [];
      for (let t = 0, n = e.points.length; t < n; t++) {
        let i = e.points[t];
        this.points.push(i.clone());
      }
      return this.closed = e.closed, this.curveType = e.curveType, this.tension = e.tension, this;
    }
    toJSON() {
      let e = super.toJSON();
      e.points = [];
      for (let t = 0, n = this.points.length; t < n; t++) {
        let i = this.points[t];
        e.points.push(i.toArray());
      }
      return e.closed = this.closed, e.curveType = this.curveType, e.tension = this.tension, e;
    }
    fromJSON(e) {
      super.fromJSON(e), this.points = [];
      for (let t = 0, n = e.points.length; t < n; t++) {
        let i = e.points[t];
        this.points.push(new b().fromArray(i));
      }
      return this.closed = e.closed, this.curveType = e.curveType, this.tension = e.tension, this;
    }
  };
  ns.prototype.isCatmullRomCurve3 = true;
  function Ol(r, e, t, n, i) {
    let s = (n - e) * 0.5, o = (i - t) * 0.5, a = r * r, l = r * a;
    return (2 * t - 2 * n + s + o) * l + (-3 * t + 3 * n - 2 * s - o) * a + s * r + t;
  }
  function Zm(r, e) {
    let t = 1 - r;
    return t * t * e;
  }
  function Jm(r, e) {
    return 2 * (1 - r) * r * e;
  }
  function jm(r, e) {
    return r * r * e;
  }
  function Ei(r, e, t, n) {
    return Zm(r, e) + Jm(r, t) + jm(r, n);
  }
  function $m(r, e) {
    let t = 1 - r;
    return t * t * t * e;
  }
  function Qm(r, e) {
    let t = 1 - r;
    return 3 * t * t * r * e;
  }
  function Km(r, e) {
    return 3 * (1 - r) * r * r * e;
  }
  function eg(r, e) {
    return r * r * r * e;
  }
  function Ti(r, e, t, n, i) {
    return $m(r, e) + Qm(r, t) + Km(r, n) + eg(r, i);
  }
  var qi = class extends dt {
    constructor(e = new X(), t = new X(), n = new X(), i = new X()) {
      super(), this.type = "CubicBezierCurve", this.v0 = e, this.v1 = t, this.v2 = n, this.v3 = i;
    }
    getPoint(e, t = new X()) {
      let n = t, i = this.v0, s = this.v1, o = this.v2, a = this.v3;
      return n.set(
        Ti(e, i.x, s.x, o.x, a.x),
        Ti(e, i.y, s.y, o.y, a.y)
      ), n;
    }
    copy(e) {
      return super.copy(e), this.v0.copy(e.v0), this.v1.copy(e.v1), this.v2.copy(e.v2), this.v3.copy(e.v3), this;
    }
    toJSON() {
      let e = super.toJSON();
      return e.v0 = this.v0.toArray(), e.v1 = this.v1.toArray(), e.v2 = this.v2.toArray(), e.v3 = this.v3.toArray(), e;
    }
    fromJSON(e) {
      return super.fromJSON(e), this.v0.fromArray(e.v0), this.v1.fromArray(e.v1), this.v2.fromArray(e.v2), this.v3.fromArray(e.v3), this;
    }
  };
  qi.prototype.isCubicBezierCurve = true;
  var is = class extends dt {
    constructor(e = new b(), t = new b(), n = new b(), i = new b()) {
      super(), this.type = "CubicBezierCurve3", this.v0 = e, this.v1 = t, this.v2 = n, this.v3 = i;
    }
    getPoint(e, t = new b()) {
      let n = t, i = this.v0, s = this.v1, o = this.v2, a = this.v3;
      return n.set(
        Ti(e, i.x, s.x, o.x, a.x),
        Ti(e, i.y, s.y, o.y, a.y),
        Ti(e, i.z, s.z, o.z, a.z)
      ), n;
    }
    copy(e) {
      return super.copy(e), this.v0.copy(e.v0), this.v1.copy(e.v1), this.v2.copy(e.v2), this.v3.copy(e.v3), this;
    }
    toJSON() {
      let e = super.toJSON();
      return e.v0 = this.v0.toArray(), e.v1 = this.v1.toArray(), e.v2 = this.v2.toArray(), e.v3 = this.v3.toArray(), e;
    }
    fromJSON(e) {
      return super.fromJSON(e), this.v0.fromArray(e.v0), this.v1.fromArray(e.v1), this.v2.fromArray(e.v2), this.v3.fromArray(e.v3), this;
    }
  };
  is.prototype.isCubicBezierCurve3 = true;
  var ni = class extends dt {
    constructor(e = new X(), t = new X()) {
      super(), this.type = "LineCurve", this.v1 = e, this.v2 = t;
    }
    getPoint(e, t = new X()) {
      let n = t;
      return e === 1 ? n.copy(this.v2) : (n.copy(this.v2).sub(this.v1), n.multiplyScalar(e).add(this.v1)), n;
    }
    // Line curve is linear, so we can overwrite default getPointAt
    getPointAt(e, t) {
      return this.getPoint(e, t);
    }
    getTangent(e, t) {
      let n = t || new X();
      return n.copy(this.v2).sub(this.v1).normalize(), n;
    }
    copy(e) {
      return super.copy(e), this.v1.copy(e.v1), this.v2.copy(e.v2), this;
    }
    toJSON() {
      let e = super.toJSON();
      return e.v1 = this.v1.toArray(), e.v2 = this.v2.toArray(), e;
    }
    fromJSON(e) {
      return super.fromJSON(e), this.v1.fromArray(e.v1), this.v2.fromArray(e.v2), this;
    }
  };
  ni.prototype.isLineCurve = true;
  var Do = class extends dt {
    constructor(e = new b(), t = new b()) {
      super(), this.type = "LineCurve3", this.isLineCurve3 = true, this.v1 = e, this.v2 = t;
    }
    getPoint(e, t = new b()) {
      let n = t;
      return e === 1 ? n.copy(this.v2) : (n.copy(this.v2).sub(this.v1), n.multiplyScalar(e).add(this.v1)), n;
    }
    // Line curve is linear, so we can overwrite default getPointAt
    getPointAt(e, t) {
      return this.getPoint(e, t);
    }
    copy(e) {
      return super.copy(e), this.v1.copy(e.v1), this.v2.copy(e.v2), this;
    }
    toJSON() {
      let e = super.toJSON();
      return e.v1 = this.v1.toArray(), e.v2 = this.v2.toArray(), e;
    }
    fromJSON(e) {
      return super.fromJSON(e), this.v1.fromArray(e.v1), this.v2.fromArray(e.v2), this;
    }
  }, Xi = class extends dt {
    constructor(e = new X(), t = new X(), n = new X()) {
      super(), this.type = "QuadraticBezierCurve", this.v0 = e, this.v1 = t, this.v2 = n;
    }
    getPoint(e, t = new X()) {
      let n = t, i = this.v0, s = this.v1, o = this.v2;
      return n.set(
        Ei(e, i.x, s.x, o.x),
        Ei(e, i.y, s.y, o.y)
      ), n;
    }
    copy(e) {
      return super.copy(e), this.v0.copy(e.v0), this.v1.copy(e.v1), this.v2.copy(e.v2), this;
    }
    toJSON() {
      let e = super.toJSON();
      return e.v0 = this.v0.toArray(), e.v1 = this.v1.toArray(), e.v2 = this.v2.toArray(), e;
    }
    fromJSON(e) {
      return super.fromJSON(e), this.v0.fromArray(e.v0), this.v1.fromArray(e.v1), this.v2.fromArray(e.v2), this;
    }
  };
  Xi.prototype.isQuadraticBezierCurve = true;
  var rs = class extends dt {
    constructor(e = new b(), t = new b(), n = new b()) {
      super(), this.type = "QuadraticBezierCurve3", this.v0 = e, this.v1 = t, this.v2 = n;
    }
    getPoint(e, t = new b()) {
      let n = t, i = this.v0, s = this.v1, o = this.v2;
      return n.set(
        Ei(e, i.x, s.x, o.x),
        Ei(e, i.y, s.y, o.y),
        Ei(e, i.z, s.z, o.z)
      ), n;
    }
    copy(e) {
      return super.copy(e), this.v0.copy(e.v0), this.v1.copy(e.v1), this.v2.copy(e.v2), this;
    }
    toJSON() {
      let e = super.toJSON();
      return e.v0 = this.v0.toArray(), e.v1 = this.v1.toArray(), e.v2 = this.v2.toArray(), e;
    }
    fromJSON(e) {
      return super.fromJSON(e), this.v0.fromArray(e.v0), this.v1.fromArray(e.v1), this.v2.fromArray(e.v2), this;
    }
  };
  rs.prototype.isQuadraticBezierCurve3 = true;
  var Yi = class extends dt {
    constructor(e = []) {
      super(), this.type = "SplineCurve", this.points = e;
    }
    getPoint(e, t = new X()) {
      let n = t, i = this.points, s = (i.length - 1) * e, o = Math.floor(s), a = s - o, l = i[o === 0 ? o : o - 1], c = i[o], h = i[o > i.length - 2 ? i.length - 1 : o + 1], u = i[o > i.length - 3 ? i.length - 1 : o + 2];
      return n.set(
        Ol(a, l.x, c.x, h.x, u.x),
        Ol(a, l.y, c.y, h.y, u.y)
      ), n;
    }
    copy(e) {
      super.copy(e), this.points = [];
      for (let t = 0, n = e.points.length; t < n; t++) {
        let i = e.points[t];
        this.points.push(i.clone());
      }
      return this;
    }
    toJSON() {
      let e = super.toJSON();
      e.points = [];
      for (let t = 0, n = this.points.length; t < n; t++) {
        let i = this.points[t];
        e.points.push(i.toArray());
      }
      return e;
    }
    fromJSON(e) {
      super.fromJSON(e), this.points = [];
      for (let t = 0, n = e.points.length; t < n; t++) {
        let i = e.points[t];
        this.points.push(new X().fromArray(i));
      }
      return this;
    }
  };
  Yi.prototype.isSplineCurve = true;
  var tg = /* @__PURE__ */ Object.freeze({
    __proto__: null,
    ArcCurve: ts,
    CatmullRomCurve3: ns,
    CubicBezierCurve: qi,
    CubicBezierCurve3: is,
    EllipseCurve: ti,
    LineCurve: ni,
    LineCurve3: Do,
    QuadraticBezierCurve: Xi,
    QuadraticBezierCurve3: rs,
    SplineCurve: Yi
  }), Fo = class extends dt {
    constructor() {
      super(), this.type = "CurvePath", this.curves = [], this.autoClose = false;
    }
    add(e) {
      this.curves.push(e);
    }
    closePath() {
      let e = this.curves[0].getPoint(0), t = this.curves[this.curves.length - 1].getPoint(1);
      e.equals(t) || this.curves.push(new ni(t, e));
    }
    // To get accurate point with reference to
    // entire path distance at time t,
    // following has to be done:
    // 1. Length of each sub path have to be known
    // 2. Locate and identify type of curve
    // 3. Get t for the curve
    // 4. Return curve.getPointAt(t')
    getPoint(e) {
      let t = e * this.getLength(), n = this.getCurveLengths(), i = 0;
      for (; i < n.length; ) {
        if (n[i] >= t) {
          let s = n[i] - t, o = this.curves[i], a = o.getLength(), l = a === 0 ? 0 : 1 - s / a;
          return o.getPointAt(l);
        }
        i++;
      }
      return null;
    }
    // We cannot use the default THREE.Curve getPoint() with getLength() because in
    // THREE.Curve, getLength() depends on getPoint() but in THREE.CurvePath
    // getPoint() depends on getLength
    getLength() {
      let e = this.getCurveLengths();
      return e[e.length - 1];
    }
    // cacheLengths must be recalculated.
    updateArcLengths() {
      this.needsUpdate = true, this.cacheLengths = null, this.getCurveLengths();
    }
    // Compute lengths and cache them
    // We cannot overwrite getLengths() because UtoT mapping uses it.
    getCurveLengths() {
      if (this.cacheLengths && this.cacheLengths.length === this.curves.length)
        return this.cacheLengths;
      let e = [], t = 0;
      for (let n = 0, i = this.curves.length; n < i; n++)
        t += this.curves[n].getLength(), e.push(t);
      return this.cacheLengths = e, e;
    }
    getSpacedPoints(e = 40) {
      let t = [];
      for (let n = 0; n <= e; n++)
        t.push(this.getPoint(n / e));
      return this.autoClose && t.push(t[0]), t;
    }
    getPoints(e = 12) {
      let t = [], n;
      for (let i = 0, s = this.curves; i < s.length; i++) {
        let o = s[i], a = o && o.isEllipseCurve ? e * 2 : o && (o.isLineCurve || o.isLineCurve3) ? 1 : o && o.isSplineCurve ? e * o.points.length : e, l = o.getPoints(a);
        for (let c = 0; c < l.length; c++) {
          let h = l[c];
          n && n.equals(h) || (t.push(h), n = h);
        }
      }
      return this.autoClose && t.length > 1 && !t[t.length - 1].equals(t[0]) && t.push(t[0]), t;
    }
    copy(e) {
      super.copy(e), this.curves = [];
      for (let t = 0, n = e.curves.length; t < n; t++) {
        let i = e.curves[t];
        this.curves.push(i.clone());
      }
      return this.autoClose = e.autoClose, this;
    }
    toJSON() {
      let e = super.toJSON();
      e.autoClose = this.autoClose, e.curves = [];
      for (let t = 0, n = this.curves.length; t < n; t++) {
        let i = this.curves[t];
        e.curves.push(i.toJSON());
      }
      return e;
    }
    fromJSON(e) {
      super.fromJSON(e), this.autoClose = e.autoClose, this.curves = [];
      for (let t = 0, n = e.curves.length; t < n; t++) {
        let i = e.curves[t];
        this.curves.push(new tg[i.type]().fromJSON(i));
      }
      return this;
    }
  }, ii = class extends Fo {
    constructor(e) {
      super(), this.type = "Path", this.currentPoint = new X(), e && this.setFromPoints(e);
    }
    setFromPoints(e) {
      this.moveTo(e[0].x, e[0].y);
      for (let t = 1, n = e.length; t < n; t++)
        this.lineTo(e[t].x, e[t].y);
      return this;
    }
    moveTo(e, t) {
      return this.currentPoint.set(e, t), this;
    }
    lineTo(e, t) {
      let n = new ni(this.currentPoint.clone(), new X(e, t));
      return this.curves.push(n), this.currentPoint.set(e, t), this;
    }
    quadraticCurveTo(e, t, n, i) {
      let s = new Xi(
        this.currentPoint.clone(),
        new X(e, t),
        new X(n, i)
      );
      return this.curves.push(s), this.currentPoint.set(n, i), this;
    }
    bezierCurveTo(e, t, n, i, s, o) {
      let a = new qi(
        this.currentPoint.clone(),
        new X(e, t),
        new X(n, i),
        new X(s, o)
      );
      return this.curves.push(a), this.currentPoint.set(s, o), this;
    }
    splineThru(e) {
      let t = [this.currentPoint.clone()].concat(e), n = new Yi(t);
      return this.curves.push(n), this.currentPoint.copy(e[e.length - 1]), this;
    }
    arc(e, t, n, i, s, o) {
      let a = this.currentPoint.x, l = this.currentPoint.y;
      return this.absarc(
        e + a,
        t + l,
        n,
        i,
        s,
        o
      ), this;
    }
    absarc(e, t, n, i, s, o) {
      return this.absellipse(e, t, n, n, i, s, o), this;
    }
    ellipse(e, t, n, i, s, o, a, l) {
      let c = this.currentPoint.x, h = this.currentPoint.y;
      return this.absellipse(e + c, t + h, n, i, s, o, a, l), this;
    }
    absellipse(e, t, n, i, s, o, a, l) {
      let c = new ti(e, t, n, i, s, o, a, l);
      if (this.curves.length > 0) {
        let u = c.getPoint(0);
        u.equals(this.currentPoint) || this.lineTo(u.x, u.y);
      }
      this.curves.push(c);
      let h = c.getPoint(1);
      return this.currentPoint.copy(h), this;
    }
    copy(e) {
      return super.copy(e), this.currentPoint.copy(e.currentPoint), this;
    }
    toJSON() {
      let e = super.toJSON();
      return e.currentPoint = this.currentPoint.toArray(), e;
    }
    fromJSON(e) {
      return super.fromJSON(e), this.currentPoint.fromArray(e.currentPoint), this;
    }
  }, Ct = class extends ii {
    constructor(e) {
      super(e), this.uuid = Tt(), this.type = "Shape", this.holes = [];
    }
    getPointsHoles(e) {
      let t = [];
      for (let n = 0, i = this.holes.length; n < i; n++)
        t[n] = this.holes[n].getPoints(e);
      return t;
    }
    // get points of shape and holes (keypoints based on segments parameter)
    extractPoints(e) {
      return {
        shape: this.getPoints(e),
        holes: this.getPointsHoles(e)
      };
    }
    copy(e) {
      super.copy(e), this.holes = [];
      for (let t = 0, n = e.holes.length; t < n; t++) {
        let i = e.holes[t];
        this.holes.push(i.clone());
      }
      return this;
    }
    toJSON() {
      let e = super.toJSON();
      e.uuid = this.uuid, e.holes = [];
      for (let t = 0, n = this.holes.length; t < n; t++) {
        let i = this.holes[t];
        e.holes.push(i.toJSON());
      }
      return e;
    }
    fromJSON(e) {
      super.fromJSON(e), this.uuid = e.uuid, this.holes = [];
      for (let t = 0, n = e.holes.length; t < n; t++) {
        let i = e.holes[t];
        this.holes.push(new ii().fromJSON(i));
      }
      return this;
    }
  }, vt = class extends Ie {
    constructor(e, t = 1) {
      super(), this.type = "Light", this.color = new oe(e), this.intensity = t;
    }
    dispose() {
    }
    copy(e) {
      return super.copy(e), this.color.copy(e.color), this.intensity = e.intensity, this;
    }
    toJSON(e) {
      let t = super.toJSON(e);
      return t.object.color = this.color.getHex(), t.object.intensity = this.intensity, this.groundColor !== void 0 && (t.object.groundColor = this.groundColor.getHex()), this.distance !== void 0 && (t.object.distance = this.distance), this.angle !== void 0 && (t.object.angle = this.angle), this.decay !== void 0 && (t.object.decay = this.decay), this.penumbra !== void 0 && (t.object.penumbra = this.penumbra), this.shadow !== void 0 && (t.object.shadow = this.shadow.toJSON()), t;
    }
  };
  vt.prototype.isLight = true;
  var Zi = class extends vt {
    constructor(e, t, n) {
      super(e, n), this.type = "HemisphereLight", this.position.copy(Ie.DefaultUp), this.updateMatrix(), this.groundColor = new oe(t);
    }
    copy(e) {
      return vt.prototype.copy.call(this, e), this.groundColor.copy(e.groundColor), this;
    }
  };
  Zi.prototype.isHemisphereLight = true;
  var Ul = /* @__PURE__ */ new he(), Hl = /* @__PURE__ */ new b(), Gl = /* @__PURE__ */ new b(), Ji = class {
    constructor(e) {
      this.camera = e, this.bias = 0, this.normalBias = 0, this.radius = 1, this.mapSize = new X(512, 512), this.map = null, this.mapPass = null, this.matrix = new he(), this.autoUpdate = true, this.needsUpdate = false, this._frustum = new Jn(), this._frameExtents = new X(1, 1), this._viewportCount = 1, this._viewports = [
        new Re(0, 0, 1, 1)
      ];
    }
    getViewportCount() {
      return this._viewportCount;
    }
    getFrustum() {
      return this._frustum;
    }
    updateMatrices(e) {
      let t = this.camera, n = this.matrix;
      Hl.setFromMatrixPosition(e.matrixWorld), t.position.copy(Hl), Gl.setFromMatrixPosition(e.target.matrixWorld), t.lookAt(Gl), t.updateMatrixWorld(), Ul.multiplyMatrices(t.projectionMatrix, t.matrixWorldInverse), this._frustum.setFromProjectionMatrix(Ul), n.set(
        0.5,
        0,
        0,
        0.5,
        0,
        0.5,
        0,
        0.5,
        0,
        0,
        0.5,
        0.5,
        0,
        0,
        0,
        1
      ), n.multiply(t.projectionMatrix), n.multiply(t.matrixWorldInverse);
    }
    getViewport(e) {
      return this._viewports[e];
    }
    getFrameExtents() {
      return this._frameExtents;
    }
    dispose() {
      this.map && this.map.dispose(), this.mapPass && this.mapPass.dispose();
    }
    copy(e) {
      return this.camera = e.camera.clone(), this.bias = e.bias, this.radius = e.radius, this.mapSize.copy(e.mapSize), this;
    }
    clone() {
      return new this.constructor().copy(this);
    }
    toJSON() {
      let e = {};
      return this.bias !== 0 && (e.bias = this.bias), this.normalBias !== 0 && (e.normalBias = this.normalBias), this.radius !== 1 && (e.radius = this.radius), (this.mapSize.x !== 512 || this.mapSize.y !== 512) && (e.mapSize = this.mapSize.toArray()), e.camera = this.camera.toJSON(false).object, delete e.camera.matrix, e;
    }
  }, ss = class extends Ji {
    constructor() {
      super(new et(50, 1, 0.5, 500)), this.focus = 1;
    }
    updateMatrices(e) {
      let t = this.camera, n = Ks * 2 * e.angle * this.focus, i = this.mapSize.width / this.mapSize.height, s = e.distance || t.far;
      (n !== t.fov || i !== t.aspect || s !== t.far) && (t.fov = n, t.aspect = i, t.far = s, t.updateProjectionMatrix()), super.updateMatrices(e);
    }
    copy(e) {
      return super.copy(e), this.focus = e.focus, this;
    }
  };
  ss.prototype.isSpotLightShadow = true;
  var No = class extends vt {
    constructor(e, t, n = 0, i = Math.PI / 3, s = 0, o = 1) {
      super(e, t), this.type = "SpotLight", this.position.copy(Ie.DefaultUp), this.updateMatrix(), this.target = new Ie(), this.distance = n, this.angle = i, this.penumbra = s, this.decay = o, this.shadow = new ss();
    }
    get power() {
      return this.intensity * Math.PI;
    }
    set power(e) {
      this.intensity = e / Math.PI;
    }
    dispose() {
      this.shadow.dispose();
    }
    copy(e) {
      return super.copy(e), this.distance = e.distance, this.angle = e.angle, this.penumbra = e.penumbra, this.decay = e.decay, this.target = e.target.clone(), this.shadow = e.shadow.clone(), this;
    }
  };
  No.prototype.isSpotLight = true;
  var kl = /* @__PURE__ */ new he(), xi = /* @__PURE__ */ new b(), Js = /* @__PURE__ */ new b(), os = class extends Ji {
    constructor() {
      super(new et(90, 1, 0.5, 500)), this._frameExtents = new X(4, 2), this._viewportCount = 6, this._viewports = [
        // These viewports map a cube-map onto a 2D texture with the
        // following orientation:
        //
        //  xzXZ
        //   y Y
        //
        // X - Positive x direction
        // x - Negative x direction
        // Y - Positive y direction
        // y - Negative y direction
        // Z - Positive z direction
        // z - Negative z direction
        // positive X
        new Re(2, 1, 1, 1),
        // negative X
        new Re(0, 1, 1, 1),
        // positive Z
        new Re(3, 1, 1, 1),
        // negative Z
        new Re(1, 1, 1, 1),
        // positive Y
        new Re(3, 0, 1, 1),
        // negative Y
        new Re(1, 0, 1, 1)
      ], this._cubeDirections = [
        new b(1, 0, 0),
        new b(-1, 0, 0),
        new b(0, 0, 1),
        new b(0, 0, -1),
        new b(0, 1, 0),
        new b(0, -1, 0)
      ], this._cubeUps = [
        new b(0, 1, 0),
        new b(0, 1, 0),
        new b(0, 1, 0),
        new b(0, 1, 0),
        new b(0, 0, 1),
        new b(0, 0, -1)
      ];
    }
    updateMatrices(e, t = 0) {
      let n = this.camera, i = this.matrix, s = e.distance || n.far;
      s !== n.far && (n.far = s, n.updateProjectionMatrix()), xi.setFromMatrixPosition(e.matrixWorld), n.position.copy(xi), Js.copy(n.position), Js.add(this._cubeDirections[t]), n.up.copy(this._cubeUps[t]), n.lookAt(Js), n.updateMatrixWorld(), i.makeTranslation(-xi.x, -xi.y, -xi.z), kl.multiplyMatrices(n.projectionMatrix, n.matrixWorldInverse), this._frustum.setFromProjectionMatrix(kl);
    }
  };
  os.prototype.isPointLightShadow = true;
  var Bo = class extends vt {
    constructor(e, t, n = 0, i = 1) {
      super(e, t), this.type = "PointLight", this.distance = n, this.decay = i, this.shadow = new os();
    }
    get power() {
      return this.intensity * 4 * Math.PI;
    }
    set power(e) {
      this.intensity = e / (4 * Math.PI);
    }
    dispose() {
      this.shadow.dispose();
    }
    copy(e) {
      return super.copy(e), this.distance = e.distance, this.decay = e.decay, this.shadow = e.shadow.clone(), this;
    }
  };
  Bo.prototype.isPointLight = true;
  var as = class extends Ii {
    constructor(e = -1, t = 1, n = 1, i = -1, s = 0.1, o = 2e3) {
      super(), this.type = "OrthographicCamera", this.zoom = 1, this.view = null, this.left = e, this.right = t, this.top = n, this.bottom = i, this.near = s, this.far = o, this.updateProjectionMatrix();
    }
    copy(e, t) {
      return super.copy(e, t), this.left = e.left, this.right = e.right, this.top = e.top, this.bottom = e.bottom, this.near = e.near, this.far = e.far, this.zoom = e.zoom, this.view = e.view === null ? null : Object.assign({}, e.view), this;
    }
    setViewOffset(e, t, n, i, s, o) {
      this.view === null && (this.view = {
        enabled: true,
        fullWidth: 1,
        fullHeight: 1,
        offsetX: 0,
        offsetY: 0,
        width: 1,
        height: 1
      }), this.view.enabled = true, this.view.fullWidth = e, this.view.fullHeight = t, this.view.offsetX = n, this.view.offsetY = i, this.view.width = s, this.view.height = o, this.updateProjectionMatrix();
    }
    clearViewOffset() {
      this.view !== null && (this.view.enabled = false), this.updateProjectionMatrix();
    }
    updateProjectionMatrix() {
      let e = (this.right - this.left) / (2 * this.zoom), t = (this.top - this.bottom) / (2 * this.zoom), n = (this.right + this.left) / 2, i = (this.top + this.bottom) / 2, s = n - e, o = n + e, a = i + t, l = i - t;
      if (this.view !== null && this.view.enabled) {
        let c = (this.right - this.left) / this.view.fullWidth / this.zoom, h = (this.top - this.bottom) / this.view.fullHeight / this.zoom;
        s += c * this.view.offsetX, o = s + c * this.view.width, a -= h * this.view.offsetY, l = a - h * this.view.height;
      }
      this.projectionMatrix.makeOrthographic(s, o, a, l, this.near, this.far), this.projectionMatrixInverse.copy(this.projectionMatrix).invert();
    }
    toJSON(e) {
      let t = super.toJSON(e);
      return t.object.zoom = this.zoom, t.object.left = this.left, t.object.right = this.right, t.object.top = this.top, t.object.bottom = this.bottom, t.object.near = this.near, t.object.far = this.far, this.view !== null && (t.object.view = Object.assign({}, this.view)), t;
    }
  };
  as.prototype.isOrthographicCamera = true;
  var ls = class extends Ji {
    constructor() {
      super(new as(-5, 5, 5, -5, 0.5, 500));
    }
  };
  ls.prototype.isDirectionalLightShadow = true;
  var ji = class extends vt {
    constructor(e, t) {
      super(e, t), this.type = "DirectionalLight", this.position.copy(Ie.DefaultUp), this.updateMatrix(), this.target = new Ie(), this.shadow = new ls();
    }
    dispose() {
      this.shadow.dispose();
    }
    copy(e) {
      return super.copy(e), this.target = e.target.clone(), this.shadow = e.shadow.clone(), this;
    }
  };
  ji.prototype.isDirectionalLight = true;
  var zo = class extends vt {
    constructor(e, t) {
      super(e, t), this.type = "AmbientLight";
    }
  };
  zo.prototype.isAmbientLight = true;
  var Oo = class extends vt {
    constructor(e, t, n = 10, i = 10) {
      super(e, t), this.type = "RectAreaLight", this.width = n, this.height = i;
    }
    copy(e) {
      return super.copy(e), this.width = e.width, this.height = e.height, this;
    }
    toJSON(e) {
      let t = super.toJSON(e);
      return t.object.width = this.width, t.object.height = this.height, t;
    }
  };
  Oo.prototype.isRectAreaLight = true;
  var cs = class {
    constructor() {
      this.coefficients = [];
      for (let e = 0; e < 9; e++)
        this.coefficients.push(new b());
    }
    set(e) {
      for (let t = 0; t < 9; t++)
        this.coefficients[t].copy(e[t]);
      return this;
    }
    zero() {
      for (let e = 0; e < 9; e++)
        this.coefficients[e].set(0, 0, 0);
      return this;
    }
    // get the radiance in the direction of the normal
    // target is a Vector3
    getAt(e, t) {
      let n = e.x, i = e.y, s = e.z, o = this.coefficients;
      return t.copy(o[0]).multiplyScalar(0.282095), t.addScaledVector(o[1], 0.488603 * i), t.addScaledVector(o[2], 0.488603 * s), t.addScaledVector(o[3], 0.488603 * n), t.addScaledVector(o[4], 1.092548 * (n * i)), t.addScaledVector(o[5], 1.092548 * (i * s)), t.addScaledVector(o[6], 0.315392 * (3 * s * s - 1)), t.addScaledVector(o[7], 1.092548 * (n * s)), t.addScaledVector(o[8], 0.546274 * (n * n - i * i)), t;
    }
    // get the irradiance (radiance convolved with cosine lobe) in the direction of the normal
    // target is a Vector3
    // https://graphics.stanford.edu/papers/envmap/envmap.pdf
    getIrradianceAt(e, t) {
      let n = e.x, i = e.y, s = e.z, o = this.coefficients;
      return t.copy(o[0]).multiplyScalar(0.886227), t.addScaledVector(o[1], 2 * 0.511664 * i), t.addScaledVector(o[2], 2 * 0.511664 * s), t.addScaledVector(o[3], 2 * 0.511664 * n), t.addScaledVector(o[4], 2 * 0.429043 * n * i), t.addScaledVector(o[5], 2 * 0.429043 * i * s), t.addScaledVector(o[6], 0.743125 * s * s - 0.247708), t.addScaledVector(o[7], 2 * 0.429043 * n * s), t.addScaledVector(o[8], 0.429043 * (n * n - i * i)), t;
    }
    add(e) {
      for (let t = 0; t < 9; t++)
        this.coefficients[t].add(e.coefficients[t]);
      return this;
    }
    addScaledSH(e, t) {
      for (let n = 0; n < 9; n++)
        this.coefficients[n].addScaledVector(e.coefficients[n], t);
      return this;
    }
    scale(e) {
      for (let t = 0; t < 9; t++)
        this.coefficients[t].multiplyScalar(e);
      return this;
    }
    lerp(e, t) {
      for (let n = 0; n < 9; n++)
        this.coefficients[n].lerp(e.coefficients[n], t);
      return this;
    }
    equals(e) {
      for (let t = 0; t < 9; t++)
        if (!this.coefficients[t].equals(e.coefficients[t]))
          return false;
      return true;
    }
    copy(e) {
      return this.set(e.coefficients);
    }
    clone() {
      return new this.constructor().copy(this);
    }
    fromArray(e, t = 0) {
      let n = this.coefficients;
      for (let i = 0; i < 9; i++)
        n[i].fromArray(e, t + i * 3);
      return this;
    }
    toArray(e = [], t = 0) {
      let n = this.coefficients;
      for (let i = 0; i < 9; i++)
        n[i].toArray(e, t + i * 3);
      return e;
    }
    // evaluate the basis functions
    // shBasis is an Array[ 9 ]
    static getBasisAt(e, t) {
      let n = e.x, i = e.y, s = e.z;
      t[0] = 0.282095, t[1] = 0.488603 * i, t[2] = 0.488603 * s, t[3] = 0.488603 * n, t[4] = 1.092548 * n * i, t[5] = 1.092548 * i * s, t[6] = 0.315392 * (3 * s * s - 1), t[7] = 1.092548 * n * s, t[8] = 0.546274 * (n * n - i * i);
    }
  };
  cs.prototype.isSphericalHarmonics3 = true;
  var $i = class extends vt {
    constructor(e = new cs(), t = 1) {
      super(void 0, t), this.sh = e;
    }
    copy(e) {
      return super.copy(e), this.sh.copy(e.sh), this;
    }
    fromJSON(e) {
      return this.intensity = e.intensity, this.sh.fromArray(e.sh), this;
    }
    toJSON(e) {
      let t = super.toJSON(e);
      return t.object.sh = this.sh.toArray(), t;
    }
  };
  $i.prototype.isLightProbe = true;
  var Uo = class {
    static decodeText(e) {
      if (typeof TextDecoder < "u")
        return new TextDecoder().decode(e);
      let t = "";
      for (let n = 0, i = e.length; n < i; n++)
        t += String.fromCharCode(e[n]);
      try {
        return decodeURIComponent(escape(t));
      } catch (e2) {
        return t;
      }
    }
    static extractUrlBase(e) {
      let t = e.lastIndexOf("/");
      return t === -1 ? "./" : e.substr(0, t + 1);
    }
  }, Ho = class extends ze {
    constructor() {
      super(), this.type = "InstancedBufferGeometry", this.instanceCount = 1 / 0;
    }
    copy(e) {
      return super.copy(e), this.instanceCount = e.instanceCount, this;
    }
    clone() {
      return new this.constructor().copy(this);
    }
    toJSON() {
      let e = super.toJSON(this);
      return e.instanceCount = this.instanceCount, e.isInstancedBufferGeometry = true, e;
    }
  };
  Ho.prototype.isInstancedBufferGeometry = true;
  var Go = class extends Ge {
    constructor(e, t, n, i) {
      typeof n == "number" && (i = n, n = false, console.error("THREE.InstancedBufferAttribute: The constructor now expects normalized as the third argument.")), super(e, t, n), this.meshPerAttribute = i || 1;
    }
    copy(e) {
      return super.copy(e), this.meshPerAttribute = e.meshPerAttribute, this;
    }
    toJSON() {
      let e = super.toJSON();
      return e.meshPerAttribute = this.meshPerAttribute, e.isInstancedBufferAttribute = true, e;
    }
  };
  Go.prototype.isInstancedBufferAttribute = true;
  var ko = class extends It {
    constructor(e) {
      super(e), typeof createImageBitmap > "u" && console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."), typeof fetch > "u" && console.warn("THREE.ImageBitmapLoader: fetch() not supported."), this.options = { premultiplyAlpha: "none" };
    }
    setOptions(e) {
      return this.options = e, this;
    }
    load(e, t, n, i) {
      e === void 0 && (e = ""), this.path !== void 0 && (e = this.path + e), e = this.manager.resolveURL(e);
      let s = this, o = cn.get(e);
      if (o !== void 0)
        return s.manager.itemStart(e), setTimeout(function() {
          t && t(o), s.manager.itemEnd(e);
        }, 0), o;
      let a = {};
      a.credentials = this.crossOrigin === "anonymous" ? "same-origin" : "include", a.headers = this.requestHeader, fetch(e, a).then(function(l) {
        return l.blob();
      }).then(function(l) {
        return createImageBitmap(l, Object.assign(s.options, { colorSpaceConversion: "none" }));
      }).then(function(l) {
        cn.add(e, l), t && t(l), s.manager.itemEnd(e);
      }).catch(function(l) {
        i && i(l), s.manager.itemError(e), s.manager.itemEnd(e);
      }), s.manager.itemStart(e);
    }
  };
  ko.prototype.isImageBitmapLoader = true;
  var Vo = class {
    constructor() {
      this.type = "ShapePath", this.color = new oe(), this.subPaths = [], this.currentPath = null;
    }
    moveTo(e, t) {
      return this.currentPath = new ii(), this.subPaths.push(this.currentPath), this.currentPath.moveTo(e, t), this;
    }
    lineTo(e, t) {
      return this.currentPath.lineTo(e, t), this;
    }
    quadraticCurveTo(e, t, n, i) {
      return this.currentPath.quadraticCurveTo(e, t, n, i), this;
    }
    bezierCurveTo(e, t, n, i, s, o) {
      return this.currentPath.bezierCurveTo(e, t, n, i, s, o), this;
    }
    splineThru(e) {
      return this.currentPath.splineThru(e), this;
    }
    toShapes(e, t) {
      function n(p) {
        let E = [];
        for (let S = 0, T = p.length; S < T; S++) {
          let v = p[S], C = new Ct();
          C.curves = v.curves, E.push(C);
        }
        return E;
      }
      function i(p, E) {
        let S = E.length, T = false;
        for (let v = S - 1, C = 0; C < S; v = C++) {
          let F = E[v], B = E[C], z = B.x - F.x, W = B.y - F.y;
          if (Math.abs(W) > Number.EPSILON) {
            if (W < 0 && (F = E[C], z = -z, B = E[v], W = -W), p.y < F.y || p.y > B.y) continue;
            if (p.y === F.y) {
              if (p.x === F.x) return true;
            } else {
              let U = W * (p.x - F.x) - z * (p.y - F.y);
              if (U === 0) return true;
              if (U < 0) continue;
              T = !T;
            }
          } else {
            if (p.y !== F.y) continue;
            if (B.x <= p.x && p.x <= F.x || F.x <= p.x && p.x <= B.x) return true;
          }
        }
        return T;
      }
      let s = kt.isClockWise, o = this.subPaths;
      if (o.length === 0) return [];
      if (t === true) return n(o);
      let a, l, c, h = [];
      if (o.length === 1)
        return l = o[0], c = new Ct(), c.curves = l.curves, h.push(c), h;
      let u = !s(o[0].getPoints());
      u = e ? !u : u;
      let d = [], f = [], m = [], x = 0, y;
      f[x] = void 0, m[x] = [];
      for (let p = 0, E = o.length; p < E; p++)
        l = o[p], y = l.getPoints(), a = s(y), a = e ? !a : a, a ? (!u && f[x] && x++, f[x] = { s: new Ct(), p: y }, f[x].s.curves = l.curves, u && x++, m[x] = []) : m[x].push({ h: l, p: y[0] });
      if (!f[0]) return n(o);
      if (f.length > 1) {
        let p = false, E = [];
        for (let S = 0, T = f.length; S < T; S++)
          d[S] = [];
        for (let S = 0, T = f.length; S < T; S++) {
          let v = m[S];
          for (let C = 0; C < v.length; C++) {
            let F = v[C], B = true;
            for (let z = 0; z < f.length; z++)
              i(F.p, f[z].p) && (S !== z && E.push({ froms: S, tos: z, hole: C }), B ? (B = false, d[z].push(F)) : p = true);
            B && d[S].push(F);
          }
        }
        E.length > 0 && (p || (m = d));
      }
      let g;
      for (let p = 0, E = f.length; p < E; p++) {
        c = f[p].s, h.push(c), g = m[p];
        for (let S = 0, T = g.length; S < T; S++)
          c.holes.push(g[S].h);
      }
      return h;
    }
  }, Wo = class {
    constructor(e) {
      this.type = "Font", this.data = e;
    }
    generateShapes(e, t = 100) {
      let n = [], i = ng(e, t, this.data);
      for (let s = 0, o = i.length; s < o; s++)
        Array.prototype.push.apply(n, i[s].toShapes());
      return n;
    }
  };
  function ng(r, e, t) {
    let n = Array.from(r), i = e / t.resolution, s = (t.boundingBox.yMax - t.boundingBox.yMin + t.underlineThickness) * i, o = [], a = 0, l = 0;
    for (let c = 0; c < n.length; c++) {
      let h = n[c];
      if (h === `
`)
        a = 0, l -= s;
      else {
        let u = ig(h, i, a, l, t);
        a += u.offsetX, o.push(u.path);
      }
    }
    return o;
  }
  function ig(r, e, t, n, i) {
    let s = i.glyphs[r] || i.glyphs["?"];
    if (!s) {
      console.error('THREE.Font: character "' + r + '" does not exists in font family ' + i.familyName + ".");
      return;
    }
    let o = new Vo(), a, l, c, h, u, d, f, m;
    if (s.o) {
      let x = s._cachedOutline || (s._cachedOutline = s.o.split(" "));
      for (let y = 0, g = x.length; y < g; )
        switch (x[y++]) {
          case "m":
            a = x[y++] * e + t, l = x[y++] * e + n, o.moveTo(a, l);
            break;
          case "l":
            a = x[y++] * e + t, l = x[y++] * e + n, o.lineTo(a, l);
            break;
          case "q":
            c = x[y++] * e + t, h = x[y++] * e + n, u = x[y++] * e + t, d = x[y++] * e + n, o.quadraticCurveTo(u, d, c, h);
            break;
          case "b":
            c = x[y++] * e + t, h = x[y++] * e + n, u = x[y++] * e + t, d = x[y++] * e + n, f = x[y++] * e + t, m = x[y++] * e + n, o.bezierCurveTo(u, d, f, m, c, h);
            break;
        }
    }
    return { offsetX: s.ha * e, path: o };
  }
  Wo.prototype.isFont = true;
  var Tr, rg = {
    getContext: function() {
      return Tr === void 0 && (Tr = new (window.AudioContext || window.webkitAudioContext)()), Tr;
    },
    setContext: function(r) {
      Tr = r;
    }
  }, qo = class extends It {
    constructor(e) {
      super(e);
    }
    load(e, t, n, i) {
      let s = this, o = new Po(this.manager);
      o.setResponseType("arraybuffer"), o.setPath(this.path), o.setRequestHeader(this.requestHeader), o.setWithCredentials(this.withCredentials), o.load(e, function(a) {
        try {
          let l = a.slice(0);
          rg.getContext().decodeAudioData(l, function(h) {
            t(h);
          });
        } catch (l) {
          i ? i(l) : console.error(l), s.manager.itemError(e);
        }
      }, n, i);
    }
  }, Xo = class extends $i {
    constructor(e, t, n = 1) {
      super(void 0, n);
      let i = new oe().set(e), s = new oe().set(t), o = new b(i.r, i.g, i.b), a = new b(s.r, s.g, s.b), l = Math.sqrt(Math.PI), c = l * Math.sqrt(0.75);
      this.sh.coefficients[0].copy(o).add(a).multiplyScalar(l), this.sh.coefficients[1].copy(o).sub(a).multiplyScalar(c);
    }
  };
  Xo.prototype.isHemisphereLightProbe = true;
  var Yo = class extends $i {
    constructor(e, t = 1) {
      super(void 0, t);
      let n = new oe().set(e);
      this.sh.coefficients[0].set(n.r, n.g, n.b).multiplyScalar(2 * Math.sqrt(Math.PI));
    }
  };
  Yo.prototype.isAmbientLightProbe = true;
  var Zo = class extends Ie {
    constructor(e) {
      super(), this.type = "Audio", this.listener = e, this.context = e.context, this.gain = this.context.createGain(), this.gain.connect(e.getInput()), this.autoplay = false, this.buffer = null, this.detune = 0, this.loop = false, this.loopStart = 0, this.loopEnd = 0, this.offset = 0, this.duration = void 0, this.playbackRate = 1, this.isPlaying = false, this.hasPlaybackControl = true, this.source = null, this.sourceType = "empty", this._startedAt = 0, this._progress = 0, this._connected = false, this.filters = [];
    }
    getOutput() {
      return this.gain;
    }
    setNodeSource(e) {
      return this.hasPlaybackControl = false, this.sourceType = "audioNode", this.source = e, this.connect(), this;
    }
    setMediaElementSource(e) {
      return this.hasPlaybackControl = false, this.sourceType = "mediaNode", this.source = this.context.createMediaElementSource(e), this.connect(), this;
    }
    setMediaStreamSource(e) {
      return this.hasPlaybackControl = false, this.sourceType = "mediaStreamNode", this.source = this.context.createMediaStreamSource(e), this.connect(), this;
    }
    setBuffer(e) {
      return this.buffer = e, this.sourceType = "buffer", this.autoplay && this.play(), this;
    }
    play(e = 0) {
      if (this.isPlaying === true) {
        console.warn("THREE.Audio: Audio is already playing.");
        return;
      }
      if (this.hasPlaybackControl === false) {
        console.warn("THREE.Audio: this Audio has no playback control.");
        return;
      }
      this._startedAt = this.context.currentTime + e;
      let t = this.context.createBufferSource();
      return t.buffer = this.buffer, t.loop = this.loop, t.loopStart = this.loopStart, t.loopEnd = this.loopEnd, t.onended = this.onEnded.bind(this), t.start(this._startedAt, this._progress + this.offset, this.duration), this.isPlaying = true, this.source = t, this.setDetune(this.detune), this.setPlaybackRate(this.playbackRate), this.connect();
    }
    pause() {
      if (this.hasPlaybackControl === false) {
        console.warn("THREE.Audio: this Audio has no playback control.");
        return;
      }
      return this.isPlaying === true && (this._progress += Math.max(this.context.currentTime - this._startedAt, 0) * this.playbackRate, this.loop === true && (this._progress = this._progress % (this.duration || this.buffer.duration)), this.source.stop(), this.source.onended = null, this.isPlaying = false), this;
    }
    stop() {
      if (this.hasPlaybackControl === false) {
        console.warn("THREE.Audio: this Audio has no playback control.");
        return;
      }
      return this._progress = 0, this.source.stop(), this.source.onended = null, this.isPlaying = false, this;
    }
    connect() {
      if (this.filters.length > 0) {
        this.source.connect(this.filters[0]);
        for (let e = 1, t = this.filters.length; e < t; e++)
          this.filters[e - 1].connect(this.filters[e]);
        this.filters[this.filters.length - 1].connect(this.getOutput());
      } else
        this.source.connect(this.getOutput());
      return this._connected = true, this;
    }
    disconnect() {
      if (this.filters.length > 0) {
        this.source.disconnect(this.filters[0]);
        for (let e = 1, t = this.filters.length; e < t; e++)
          this.filters[e - 1].disconnect(this.filters[e]);
        this.filters[this.filters.length - 1].disconnect(this.getOutput());
      } else
        this.source.disconnect(this.getOutput());
      return this._connected = false, this;
    }
    getFilters() {
      return this.filters;
    }
    setFilters(e) {
      return e || (e = []), this._connected === true ? (this.disconnect(), this.filters = e.slice(), this.connect()) : this.filters = e.slice(), this;
    }
    setDetune(e) {
      if (this.detune = e, this.source.detune !== void 0)
        return this.isPlaying === true && this.source.detune.setTargetAtTime(this.detune, this.context.currentTime, 0.01), this;
    }
    getDetune() {
      return this.detune;
    }
    getFilter() {
      return this.getFilters()[0];
    }
    setFilter(e) {
      return this.setFilters(e ? [e] : []);
    }
    setPlaybackRate(e) {
      if (this.hasPlaybackControl === false) {
        console.warn("THREE.Audio: this Audio has no playback control.");
        return;
      }
      return this.playbackRate = e, this.isPlaying === true && this.source.playbackRate.setTargetAtTime(this.playbackRate, this.context.currentTime, 0.01), this;
    }
    getPlaybackRate() {
      return this.playbackRate;
    }
    onEnded() {
      this.isPlaying = false;
    }
    getLoop() {
      return this.hasPlaybackControl === false ? (console.warn("THREE.Audio: this Audio has no playback control."), false) : this.loop;
    }
    setLoop(e) {
      if (this.hasPlaybackControl === false) {
        console.warn("THREE.Audio: this Audio has no playback control.");
        return;
      }
      return this.loop = e, this.isPlaying === true && (this.source.loop = this.loop), this;
    }
    setLoopStart(e) {
      return this.loopStart = e, this;
    }
    setLoopEnd(e) {
      return this.loopEnd = e, this;
    }
    getVolume() {
      return this.gain.gain.value;
    }
    setVolume(e) {
      return this.gain.gain.setTargetAtTime(e, this.context.currentTime, 0.01), this;
    }
  };
  var Jo = class {
    constructor(e, t = 2048) {
      this.analyser = e.context.createAnalyser(), this.analyser.fftSize = t, this.data = new Uint8Array(this.analyser.frequencyBinCount), e.getOutput().connect(this.analyser);
    }
    getFrequencyData() {
      return this.analyser.getByteFrequencyData(this.data), this.data;
    }
    getAverageFrequency() {
      let e = 0, t = this.getFrequencyData();
      for (let n = 0; n < t.length; n++)
        e += t[n];
      return e / t.length;
    }
  }, jo = class {
    constructor(e, t, n) {
      this.binding = e, this.valueSize = n;
      let i, s, o;
      switch (t) {
        case "quaternion":
          i = this._slerp, s = this._slerpAdditive, o = this._setAdditiveIdentityQuaternion, this.buffer = new Float64Array(n * 6), this._workIndex = 5;
          break;
        case "string":
        case "bool":
          i = this._select, s = this._select, o = this._setAdditiveIdentityOther, this.buffer = new Array(n * 5);
          break;
        default:
          i = this._lerp, s = this._lerpAdditive, o = this._setAdditiveIdentityNumeric, this.buffer = new Float64Array(n * 5);
      }
      this._mixBufferRegion = i, this._mixBufferRegionAdditive = s, this._setIdentity = o, this._origIndex = 3, this._addIndex = 4, this.cumulativeWeight = 0, this.cumulativeWeightAdditive = 0, this.useCount = 0, this.referenceCount = 0;
    }
    // accumulate data in the 'incoming' region into 'accu<i>'
    accumulate(e, t) {
      let n = this.buffer, i = this.valueSize, s = e * i + i, o = this.cumulativeWeight;
      if (o === 0) {
        for (let a = 0; a !== i; ++a)
          n[s + a] = n[a];
        o = t;
      } else {
        o += t;
        let a = t / o;
        this._mixBufferRegion(n, s, 0, a, i);
      }
      this.cumulativeWeight = o;
    }
    // accumulate data in the 'incoming' region into 'add'
    accumulateAdditive(e) {
      let t = this.buffer, n = this.valueSize, i = n * this._addIndex;
      this.cumulativeWeightAdditive === 0 && this._setIdentity(), this._mixBufferRegionAdditive(t, i, 0, e, n), this.cumulativeWeightAdditive += e;
    }
    // apply the state of 'accu<i>' to the binding when accus differ
    apply(e) {
      let t = this.valueSize, n = this.buffer, i = e * t + t, s = this.cumulativeWeight, o = this.cumulativeWeightAdditive, a = this.binding;
      if (this.cumulativeWeight = 0, this.cumulativeWeightAdditive = 0, s < 1) {
        let l = t * this._origIndex;
        this._mixBufferRegion(
          n,
          i,
          l,
          1 - s,
          t
        );
      }
      o > 0 && this._mixBufferRegionAdditive(n, i, this._addIndex * t, 1, t);
      for (let l = t, c = t + t; l !== c; ++l)
        if (n[l] !== n[l + t]) {
          a.setValue(n, i);
          break;
        }
    }
    // remember the state of the bound property and copy it to both accus
    saveOriginalState() {
      let e = this.binding, t = this.buffer, n = this.valueSize, i = n * this._origIndex;
      e.getValue(t, i);
      for (let s = n, o = i; s !== o; ++s)
        t[s] = t[i + s % n];
      this._setIdentity(), this.cumulativeWeight = 0, this.cumulativeWeightAdditive = 0;
    }
    // apply the state previously taken via 'saveOriginalState' to the binding
    restoreOriginalState() {
      let e = this.valueSize * 3;
      this.binding.setValue(this.buffer, e);
    }
    _setAdditiveIdentityNumeric() {
      let e = this._addIndex * this.valueSize, t = e + this.valueSize;
      for (let n = e; n < t; n++)
        this.buffer[n] = 0;
    }
    _setAdditiveIdentityQuaternion() {
      this._setAdditiveIdentityNumeric(), this.buffer[this._addIndex * this.valueSize + 3] = 1;
    }
    _setAdditiveIdentityOther() {
      let e = this._origIndex * this.valueSize, t = this._addIndex * this.valueSize;
      for (let n = 0; n < this.valueSize; n++)
        this.buffer[t + n] = this.buffer[e + n];
    }
    // mix functions
    _select(e, t, n, i, s) {
      if (i >= 0.5)
        for (let o = 0; o !== s; ++o)
          e[t + o] = e[n + o];
    }
    _slerp(e, t, n, i) {
      Je.slerpFlat(e, t, e, t, e, n, i);
    }
    _slerpAdditive(e, t, n, i, s) {
      let o = this._workIndex * s;
      Je.multiplyQuaternionsFlat(e, o, e, t, e, n), Je.slerpFlat(e, t, e, t, e, o, i);
    }
    _lerp(e, t, n, i, s) {
      let o = 1 - i;
      for (let a = 0; a !== s; ++a) {
        let l = t + a;
        e[l] = e[l] * o + e[n + a] * i;
      }
    }
    _lerpAdditive(e, t, n, i, s) {
      for (let o = 0; o !== s; ++o) {
        let a = t + o;
        e[a] = e[a] + e[n + o] * i;
      }
    }
  }, va = "\\[\\]\\.:\\/", sg = new RegExp("[" + va + "]", "g"), _a = "[^" + va + "]", og = "[^" + va.replace("\\.", "") + "]", ag = /((?:WC+[\/:])*)/.source.replace("WC", _a), lg = /(WCOD+)?/.source.replace("WCOD", og), cg = /(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC", _a), hg = /\.(WC+)(?:\[(.+)\])?/.source.replace("WC", _a), ug = new RegExp(
    "^" + ag + lg + cg + hg + "$"
  ), dg = ["material", "materials", "bones"], $o = class {
    constructor(e, t, n) {
      let i = n || Fe.parseTrackName(t);
      this._targetGroup = e, this._bindings = e.subscribe_(t, i);
    }
    getValue(e, t) {
      this.bind();
      let n = this._targetGroup.nCachedObjects_, i = this._bindings[n];
      i !== void 0 && i.getValue(e, t);
    }
    setValue(e, t) {
      let n = this._bindings;
      for (let i = this._targetGroup.nCachedObjects_, s = n.length; i !== s; ++i)
        n[i].setValue(e, t);
    }
    bind() {
      let e = this._bindings;
      for (let t = this._targetGroup.nCachedObjects_, n = e.length; t !== n; ++t)
        e[t].bind();
    }
    unbind() {
      let e = this._bindings;
      for (let t = this._targetGroup.nCachedObjects_, n = e.length; t !== n; ++t)
        e[t].unbind();
    }
  }, Fe = class r {
    constructor(e, t, n) {
      this.path = t, this.parsedPath = n || r.parseTrackName(t), this.node = r.findNode(e, this.parsedPath.nodeName) || e, this.rootNode = e, this.getValue = this._getValue_unbound, this.setValue = this._setValue_unbound;
    }
    static create(e, t, n) {
      return e && e.isAnimationObjectGroup ? new r.Composite(e, t, n) : new r(e, t, n);
    }
    /**
     * Replaces spaces with underscores and removes unsupported characters from
     * node names, to ensure compatibility with parseTrackName().
     *
     * @param {string} name Node name to be sanitized.
     * @return {string}
     */
    static sanitizeNodeName(e) {
      return e.replace(/\s/g, "_").replace(sg, "");
    }
    static parseTrackName(e) {
      let t = ug.exec(e);
      if (!t)
        throw new Error("PropertyBinding: Cannot parse trackName: " + e);
      let n = {
        // directoryName: matches[ 1 ], // (tschw) currently unused
        nodeName: t[2],
        objectName: t[3],
        objectIndex: t[4],
        propertyName: t[5],
        // required
        propertyIndex: t[6]
      }, i = n.nodeName && n.nodeName.lastIndexOf(".");
      if (i !== void 0 && i !== -1) {
        let s = n.nodeName.substring(i + 1);
        dg.indexOf(s) !== -1 && (n.nodeName = n.nodeName.substring(0, i), n.objectName = s);
      }
      if (n.propertyName === null || n.propertyName.length === 0)
        throw new Error("PropertyBinding: can not parse propertyName from trackName: " + e);
      return n;
    }
    static findNode(e, t) {
      if (!t || t === "" || t === "." || t === -1 || t === e.name || t === e.uuid)
        return e;
      if (e.skeleton) {
        let n = e.skeleton.getBoneByName(t);
        if (n !== void 0)
          return n;
      }
      if (e.children) {
        let n = function(s) {
          for (let o = 0; o < s.length; o++) {
            let a = s[o];
            if (a.name === t || a.uuid === t)
              return a;
            let l = n(a.children);
            if (l) return l;
          }
          return null;
        }, i = n(e.children);
        if (i)
          return i;
      }
      return null;
    }
    // these are used to "bind" a nonexistent property
    _getValue_unavailable() {
    }
    _setValue_unavailable() {
    }
    // Getters
    _getValue_direct(e, t) {
      e[t] = this.node[this.propertyName];
    }
    _getValue_array(e, t) {
      let n = this.resolvedProperty;
      for (let i = 0, s = n.length; i !== s; ++i)
        e[t++] = n[i];
    }
    _getValue_arrayElement(e, t) {
      e[t] = this.resolvedProperty[this.propertyIndex];
    }
    _getValue_toArray(e, t) {
      this.resolvedProperty.toArray(e, t);
    }
    // Direct
    _setValue_direct(e, t) {
      this.targetObject[this.propertyName] = e[t];
    }
    _setValue_direct_setNeedsUpdate(e, t) {
      this.targetObject[this.propertyName] = e[t], this.targetObject.needsUpdate = true;
    }
    _setValue_direct_setMatrixWorldNeedsUpdate(e, t) {
      this.targetObject[this.propertyName] = e[t], this.targetObject.matrixWorldNeedsUpdate = true;
    }
    // EntireArray
    _setValue_array(e, t) {
      let n = this.resolvedProperty;
      for (let i = 0, s = n.length; i !== s; ++i)
        n[i] = e[t++];
    }
    _setValue_array_setNeedsUpdate(e, t) {
      let n = this.resolvedProperty;
      for (let i = 0, s = n.length; i !== s; ++i)
        n[i] = e[t++];
      this.targetObject.needsUpdate = true;
    }
    _setValue_array_setMatrixWorldNeedsUpdate(e, t) {
      let n = this.resolvedProperty;
      for (let i = 0, s = n.length; i !== s; ++i)
        n[i] = e[t++];
      this.targetObject.matrixWorldNeedsUpdate = true;
    }
    // ArrayElement
    _setValue_arrayElement(e, t) {
      this.resolvedProperty[this.propertyIndex] = e[t];
    }
    _setValue_arrayElement_setNeedsUpdate(e, t) {
      this.resolvedProperty[this.propertyIndex] = e[t], this.targetObject.needsUpdate = true;
    }
    _setValue_arrayElement_setMatrixWorldNeedsUpdate(e, t) {
      this.resolvedProperty[this.propertyIndex] = e[t], this.targetObject.matrixWorldNeedsUpdate = true;
    }
    // HasToFromArray
    _setValue_fromArray(e, t) {
      this.resolvedProperty.fromArray(e, t);
    }
    _setValue_fromArray_setNeedsUpdate(e, t) {
      this.resolvedProperty.fromArray(e, t), this.targetObject.needsUpdate = true;
    }
    _setValue_fromArray_setMatrixWorldNeedsUpdate(e, t) {
      this.resolvedProperty.fromArray(e, t), this.targetObject.matrixWorldNeedsUpdate = true;
    }
    _getValue_unbound(e, t) {
      this.bind(), this.getValue(e, t);
    }
    _setValue_unbound(e, t) {
      this.bind(), this.setValue(e, t);
    }
    // create getter / setter pair for a property in the scene graph
    bind() {
      let e = this.node, t = this.parsedPath, n = t.objectName, i = t.propertyName, s = t.propertyIndex;
      if (e || (e = r.findNode(this.rootNode, t.nodeName) || this.rootNode, this.node = e), this.getValue = this._getValue_unavailable, this.setValue = this._setValue_unavailable, !e) {
        console.error("THREE.PropertyBinding: Trying to update node for track: " + this.path + " but it wasn't found.");
        return;
      }
      if (n) {
        let c = t.objectIndex;
        switch (n) {
          case "materials":
            if (!e.material) {
              console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.", this);
              return;
            }
            if (!e.material.materials) {
              console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.", this);
              return;
            }
            e = e.material.materials;
            break;
          case "bones":
            if (!e.skeleton) {
              console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.", this);
              return;
            }
            e = e.skeleton.bones;
            for (let h = 0; h < e.length; h++)
              if (e[h].name === c) {
                c = h;
                break;
              }
            break;
          default:
            if (e[n] === void 0) {
              console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.", this);
              return;
            }
            e = e[n];
        }
        if (c !== void 0) {
          if (e[c] === void 0) {
            console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.", this, e);
            return;
          }
          e = e[c];
        }
      }
      let o = e[i];
      if (o === void 0) {
        let c = t.nodeName;
        console.error("THREE.PropertyBinding: Trying to update property for track: " + c + "." + i + " but it wasn't found.", e);
        return;
      }
      let a = this.Versioning.None;
      this.targetObject = e, e.needsUpdate !== void 0 ? a = this.Versioning.NeedsUpdate : e.matrixWorldNeedsUpdate !== void 0 && (a = this.Versioning.MatrixWorldNeedsUpdate);
      let l = this.BindingType.Direct;
      if (s !== void 0) {
        if (i === "morphTargetInfluences") {
          if (!e.geometry) {
            console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.", this);
            return;
          }
          if (e.geometry.isBufferGeometry) {
            if (!e.geometry.morphAttributes) {
              console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.", this);
              return;
            }
            e.morphTargetDictionary[s] !== void 0 && (s = e.morphTargetDictionary[s]);
          } else {
            console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences on THREE.Geometry. Use THREE.BufferGeometry instead.", this);
            return;
          }
        }
        l = this.BindingType.ArrayElement, this.resolvedProperty = o, this.propertyIndex = s;
      } else o.fromArray !== void 0 && o.toArray !== void 0 ? (l = this.BindingType.HasFromToArray, this.resolvedProperty = o) : Array.isArray(o) ? (l = this.BindingType.EntireArray, this.resolvedProperty = o) : this.propertyName = i;
      this.getValue = this.GetterByBindingType[l], this.setValue = this.SetterByBindingTypeAndVersioning[l][a];
    }
    unbind() {
      this.node = null, this.getValue = this._getValue_unbound, this.setValue = this._setValue_unbound;
    }
  };
  Fe.Composite = $o;
  Fe.prototype.BindingType = {
    Direct: 0,
    EntireArray: 1,
    ArrayElement: 2,
    HasFromToArray: 3
  };
  Fe.prototype.Versioning = {
    None: 0,
    NeedsUpdate: 1,
    MatrixWorldNeedsUpdate: 2
  };
  Fe.prototype.GetterByBindingType = [
    Fe.prototype._getValue_direct,
    Fe.prototype._getValue_array,
    Fe.prototype._getValue_arrayElement,
    Fe.prototype._getValue_toArray
  ];
  Fe.prototype.SetterByBindingTypeAndVersioning = [
    [
      // Direct
      Fe.prototype._setValue_direct,
      Fe.prototype._setValue_direct_setNeedsUpdate,
      Fe.prototype._setValue_direct_setMatrixWorldNeedsUpdate
    ],
    [
      // EntireArray
      Fe.prototype._setValue_array,
      Fe.prototype._setValue_array_setNeedsUpdate,
      Fe.prototype._setValue_array_setMatrixWorldNeedsUpdate
    ],
    [
      // ArrayElement
      Fe.prototype._setValue_arrayElement,
      Fe.prototype._setValue_arrayElement_setNeedsUpdate,
      Fe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate
    ],
    [
      // HasToFromArray
      Fe.prototype._setValue_fromArray,
      Fe.prototype._setValue_fromArray_setNeedsUpdate,
      Fe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate
    ]
  ];
  var Qo = class {
    constructor() {
      this.uuid = Tt(), this._objects = Array.prototype.slice.call(arguments), this.nCachedObjects_ = 0;
      let e = {};
      this._indicesByUUID = e;
      for (let n = 0, i = arguments.length; n !== i; ++n)
        e[arguments[n].uuid] = n;
      this._paths = [], this._parsedPaths = [], this._bindings = [], this._bindingsIndicesByPath = {};
      let t = this;
      this.stats = {
        objects: {
          get total() {
            return t._objects.length;
          },
          get inUse() {
            return this.total - t.nCachedObjects_;
          }
        },
        get bindingsPerObject() {
          return t._bindings.length;
        }
      };
    }
    add() {
      let e = this._objects, t = this._indicesByUUID, n = this._paths, i = this._parsedPaths, s = this._bindings, o = s.length, a, l = e.length, c = this.nCachedObjects_;
      for (let h = 0, u = arguments.length; h !== u; ++h) {
        let d = arguments[h], f = d.uuid, m = t[f];
        if (m === void 0) {
          m = l++, t[f] = m, e.push(d);
          for (let x = 0, y = o; x !== y; ++x)
            s[x].push(new Fe(d, n[x], i[x]));
        } else if (m < c) {
          a = e[m];
          let x = --c, y = e[x];
          t[y.uuid] = m, e[m] = y, t[f] = x, e[x] = d;
          for (let g = 0, p = o; g !== p; ++g) {
            let E = s[g], S = E[x], T = E[m];
            E[m] = S, T === void 0 && (T = new Fe(d, n[g], i[g])), E[x] = T;
          }
        } else e[m] !== a && console.error("THREE.AnimationObjectGroup: Different objects with the same UUID detected. Clean the caches or recreate your infrastructure when reloading scenes.");
      }
      this.nCachedObjects_ = c;
    }
    remove() {
      let e = this._objects, t = this._indicesByUUID, n = this._bindings, i = n.length, s = this.nCachedObjects_;
      for (let o = 0, a = arguments.length; o !== a; ++o) {
        let l = arguments[o], c = l.uuid, h = t[c];
        if (h !== void 0 && h >= s) {
          let u = s++, d = e[u];
          t[d.uuid] = h, e[h] = d, t[c] = u, e[u] = l;
          for (let f = 0, m = i; f !== m; ++f) {
            let x = n[f], y = x[u], g = x[h];
            x[h] = y, x[u] = g;
          }
        }
      }
      this.nCachedObjects_ = s;
    }
    // remove & forget
    uncache() {
      let e = this._objects, t = this._indicesByUUID, n = this._bindings, i = n.length, s = this.nCachedObjects_, o = e.length;
      for (let a = 0, l = arguments.length; a !== l; ++a) {
        let c = arguments[a], h = c.uuid, u = t[h];
        if (u !== void 0)
          if (delete t[h], u < s) {
            let d = --s, f = e[d], m = --o, x = e[m];
            t[f.uuid] = u, e[u] = f, t[x.uuid] = d, e[d] = x, e.pop();
            for (let y = 0, g = i; y !== g; ++y) {
              let p = n[y], E = p[d], S = p[m];
              p[u] = E, p[d] = S, p.pop();
            }
          } else {
            let d = --o, f = e[d];
            d > 0 && (t[f.uuid] = u), e[u] = f, e.pop();
            for (let m = 0, x = i; m !== x; ++m) {
              let y = n[m];
              y[u] = y[d], y.pop();
            }
          }
      }
      this.nCachedObjects_ = s;
    }
    // Internal interface used by befriended PropertyBinding.Composite:
    subscribe_(e, t) {
      let n = this._bindingsIndicesByPath, i = n[e], s = this._bindings;
      if (i !== void 0) return s[i];
      let o = this._paths, a = this._parsedPaths, l = this._objects, c = l.length, h = this.nCachedObjects_, u = new Array(c);
      i = s.length, n[e] = i, o.push(e), a.push(t), s.push(u);
      for (let d = h, f = l.length; d !== f; ++d) {
        let m = l[d];
        u[d] = new Fe(m, e, t);
      }
      return u;
    }
    unsubscribe_(e) {
      let t = this._bindingsIndicesByPath, n = t[e];
      if (n !== void 0) {
        let i = this._paths, s = this._parsedPaths, o = this._bindings, a = o.length - 1, l = o[a], c = e[a];
        t[c] = n, o[n] = l, o.pop(), s[n] = s[a], s.pop(), i[n] = i[a], i.pop();
      }
    }
  };
  Qo.prototype.isAnimationObjectGroup = true;
  var Ko = class {
    constructor(e, t, n = null, i = t.blendMode) {
      this._mixer = e, this._clip = t, this._localRoot = n, this.blendMode = i;
      let s = t.tracks, o = s.length, a = new Array(o), l = {
        endingStart: kn,
        endingEnd: kn
      };
      for (let c = 0; c !== o; ++c) {
        let h = s[c].createInterpolant(null);
        a[c] = h, h.settings = l;
      }
      this._interpolantSettings = l, this._interpolants = a, this._propertyBindings = new Array(o), this._cacheIndex = null, this._byClipCacheIndex = null, this._timeScaleInterpolant = null, this._weightInterpolant = null, this.loop = qh, this._loopCount = -1, this._startTime = null, this.time = 0, this.timeScale = 1, this._effectiveTimeScale = 1, this.weight = 1, this._effectiveWeight = 1, this.repetitions = 1 / 0, this.paused = false, this.enabled = true, this.clampWhenFinished = false, this.zeroSlopeAtStart = true, this.zeroSlopeAtEnd = true;
    }
    // State & Scheduling
    play() {
      return this._mixer._activateAction(this), this;
    }
    stop() {
      return this._mixer._deactivateAction(this), this.reset();
    }
    reset() {
      return this.paused = false, this.enabled = true, this.time = 0, this._loopCount = -1, this._startTime = null, this.stopFading().stopWarping();
    }
    isRunning() {
      return this.enabled && !this.paused && this.timeScale !== 0 && this._startTime === null && this._mixer._isActiveAction(this);
    }
    // return true when play has been called
    isScheduled() {
      return this._mixer._isActiveAction(this);
    }
    startAt(e) {
      return this._startTime = e, this;
    }
    setLoop(e, t) {
      return this.loop = e, this.repetitions = t, this;
    }
    // Weight
    // set the weight stopping any scheduled fading
    // although .enabled = false yields an effective weight of zero, this
    // method does *not* change .enabled, because it would be confusing
    setEffectiveWeight(e) {
      return this.weight = e, this._effectiveWeight = this.enabled ? e : 0, this.stopFading();
    }
    // return the weight considering fading and .enabled
    getEffectiveWeight() {
      return this._effectiveWeight;
    }
    fadeIn(e) {
      return this._scheduleFading(e, 0, 1);
    }
    fadeOut(e) {
      return this._scheduleFading(e, 1, 0);
    }
    crossFadeFrom(e, t, n) {
      if (e.fadeOut(t), this.fadeIn(t), n) {
        let i = this._clip.duration, s = e._clip.duration, o = s / i, a = i / s;
        e.warp(1, o, t), this.warp(a, 1, t);
      }
      return this;
    }
    crossFadeTo(e, t, n) {
      return e.crossFadeFrom(this, t, n);
    }
    stopFading() {
      let e = this._weightInterpolant;
      return e !== null && (this._weightInterpolant = null, this._mixer._takeBackControlInterpolant(e)), this;
    }
    // Time Scale Control
    // set the time scale stopping any scheduled warping
    // although .paused = true yields an effective time scale of zero, this
    // method does *not* change .paused, because it would be confusing
    setEffectiveTimeScale(e) {
      return this.timeScale = e, this._effectiveTimeScale = this.paused ? 0 : e, this.stopWarping();
    }
    // return the time scale considering warping and .paused
    getEffectiveTimeScale() {
      return this._effectiveTimeScale;
    }
    setDuration(e) {
      return this.timeScale = this._clip.duration / e, this.stopWarping();
    }
    syncWith(e) {
      return this.time = e.time, this.timeScale = e.timeScale, this.stopWarping();
    }
    halt(e) {
      return this.warp(this._effectiveTimeScale, 0, e);
    }
    warp(e, t, n) {
      let i = this._mixer, s = i.time, o = this.timeScale, a = this._timeScaleInterpolant;
      a === null && (a = i._lendControlInterpolant(), this._timeScaleInterpolant = a);
      let l = a.parameterPositions, c = a.sampleValues;
      return l[0] = s, l[1] = s + n, c[0] = e / o, c[1] = t / o, this;
    }
    stopWarping() {
      let e = this._timeScaleInterpolant;
      return e !== null && (this._timeScaleInterpolant = null, this._mixer._takeBackControlInterpolant(e)), this;
    }
    // Object Accessors
    getMixer() {
      return this._mixer;
    }
    getClip() {
      return this._clip;
    }
    getRoot() {
      return this._localRoot || this._mixer._root;
    }
    // Interna
    _update(e, t, n, i) {
      if (!this.enabled) {
        this._updateWeight(e);
        return;
      }
      let s = this._startTime;
      if (s !== null) {
        let l = (e - s) * n;
        if (l < 0 || n === 0)
          return;
        this._startTime = null, t = n * l;
      }
      t *= this._updateTimeScale(e);
      let o = this._updateTime(t), a = this._updateWeight(e);
      if (a > 0) {
        let l = this._interpolants, c = this._propertyBindings;
        switch (this.blendMode) {
          case $l:
            for (let h = 0, u = l.length; h !== u; ++h)
              l[h].evaluate(o), c[h].accumulateAdditive(a);
            break;
          case ga:
          default:
            for (let h = 0, u = l.length; h !== u; ++h)
              l[h].evaluate(o), c[h].accumulate(i, a);
        }
      }
    }
    _updateWeight(e) {
      let t = 0;
      if (this.enabled) {
        t = this.weight;
        let n = this._weightInterpolant;
        if (n !== null) {
          let i = n.evaluate(e)[0];
          t *= i, e > n.parameterPositions[1] && (this.stopFading(), i === 0 && (this.enabled = false));
        }
      }
      return this._effectiveWeight = t, t;
    }
    _updateTimeScale(e) {
      let t = 0;
      if (!this.paused) {
        t = this.timeScale;
        let n = this._timeScaleInterpolant;
        if (n !== null) {
          let i = n.evaluate(e)[0];
          t *= i, e > n.parameterPositions[1] && (this.stopWarping(), t === 0 ? this.paused = true : this.timeScale = t);
        }
      }
      return this._effectiveTimeScale = t, t;
    }
    _updateTime(e) {
      let t = this._clip.duration, n = this.loop, i = this.time + e, s = this._loopCount, o = n === Xh;
      if (e === 0)
        return s === -1 ? i : o && (s & 1) === 1 ? t - i : i;
      if (n === Wh) {
        s === -1 && (this._loopCount = 0, this._setEndings(true, true, false));
        e: {
          if (i >= t)
            i = t;
          else if (i < 0)
            i = 0;
          else {
            this.time = i;
            break e;
          }
          this.clampWhenFinished ? this.paused = true : this.enabled = false, this.time = i, this._mixer.dispatchEvent({
            type: "finished",
            action: this,
            direction: e < 0 ? -1 : 1
          });
        }
      } else {
        if (s === -1 && (e >= 0 ? (s = 0, this._setEndings(true, this.repetitions === 0, o)) : this._setEndings(this.repetitions === 0, true, o)), i >= t || i < 0) {
          let a = Math.floor(i / t);
          i -= t * a, s += Math.abs(a);
          let l = this.repetitions - s;
          if (l <= 0)
            this.clampWhenFinished ? this.paused = true : this.enabled = false, i = e > 0 ? t : 0, this.time = i, this._mixer.dispatchEvent({
              type: "finished",
              action: this,
              direction: e > 0 ? 1 : -1
            });
          else {
            if (l === 1) {
              let c = e < 0;
              this._setEndings(c, !c, o);
            } else
              this._setEndings(false, false, o);
            this._loopCount = s, this.time = i, this._mixer.dispatchEvent({
              type: "loop",
              action: this,
              loopDelta: a
            });
          }
        } else
          this.time = i;
        if (o && (s & 1) === 1)
          return t - i;
      }
      return i;
    }
    _setEndings(e, t, n) {
      let i = this._interpolantSettings;
      n ? (i.endingStart = Vn, i.endingEnd = Vn) : (e ? i.endingStart = this.zeroSlopeAtStart ? Vn : kn : i.endingStart = Br, t ? i.endingEnd = this.zeroSlopeAtEnd ? Vn : kn : i.endingEnd = Br);
    }
    _scheduleFading(e, t, n) {
      let i = this._mixer, s = i.time, o = this._weightInterpolant;
      o === null && (o = i._lendControlInterpolant(), this._weightInterpolant = o);
      let a = o.parameterPositions, l = o.sampleValues;
      return a[0] = s, l[0] = t, a[1] = s + e, l[1] = n, this;
    }
  }, ea = class extends Vt {
    constructor(e) {
      super(), this._root = e, this._initMemoryManager(), this._accuIndex = 0, this.time = 0, this.timeScale = 1;
    }
    _bindAction(e, t) {
      let n = e._localRoot || this._root, i = e._clip.tracks, s = i.length, o = e._propertyBindings, a = e._interpolants, l = n.uuid, c = this._bindingsByRootAndName, h = c[l];
      h === void 0 && (h = {}, c[l] = h);
      for (let u = 0; u !== s; ++u) {
        let d = i[u], f = d.name, m = h[f];
        if (m !== void 0)
          o[u] = m;
        else {
          if (m = o[u], m !== void 0) {
            m._cacheIndex === null && (++m.referenceCount, this._addInactiveBinding(m, l, f));
            continue;
          }
          let x = t && t._propertyBindings[u].binding.parsedPath;
          m = new jo(
            Fe.create(n, f, x),
            d.ValueTypeName,
            d.getValueSize()
          ), ++m.referenceCount, this._addInactiveBinding(m, l, f), o[u] = m;
        }
        a[u].resultBuffer = m.buffer;
      }
    }
    _activateAction(e) {
      if (!this._isActiveAction(e)) {
        if (e._cacheIndex === null) {
          let n = (e._localRoot || this._root).uuid, i = e._clip.uuid, s = this._actionsByClip[i];
          this._bindAction(
            e,
            s && s.knownActions[0]
          ), this._addInactiveAction(e, i, n);
        }
        let t = e._propertyBindings;
        for (let n = 0, i = t.length; n !== i; ++n) {
          let s = t[n];
          s.useCount++ === 0 && (this._lendBinding(s), s.saveOriginalState());
        }
        this._lendAction(e);
      }
    }
    _deactivateAction(e) {
      if (this._isActiveAction(e)) {
        let t = e._propertyBindings;
        for (let n = 0, i = t.length; n !== i; ++n) {
          let s = t[n];
          --s.useCount === 0 && (s.restoreOriginalState(), this._takeBackBinding(s));
        }
        this._takeBackAction(e);
      }
    }
    // Memory manager
    _initMemoryManager() {
      this._actions = [], this._nActiveActions = 0, this._actionsByClip = {}, this._bindings = [], this._nActiveBindings = 0, this._bindingsByRootAndName = {}, this._controlInterpolants = [], this._nActiveControlInterpolants = 0;
      let e = this;
      this.stats = {
        actions: {
          get total() {
            return e._actions.length;
          },
          get inUse() {
            return e._nActiveActions;
          }
        },
        bindings: {
          get total() {
            return e._bindings.length;
          },
          get inUse() {
            return e._nActiveBindings;
          }
        },
        controlInterpolants: {
          get total() {
            return e._controlInterpolants.length;
          },
          get inUse() {
            return e._nActiveControlInterpolants;
          }
        }
      };
    }
    // Memory management for AnimationAction objects
    _isActiveAction(e) {
      let t = e._cacheIndex;
      return t !== null && t < this._nActiveActions;
    }
    _addInactiveAction(e, t, n) {
      let i = this._actions, s = this._actionsByClip, o = s[t];
      if (o === void 0)
        o = {
          knownActions: [e],
          actionByRoot: {}
        }, e._byClipCacheIndex = 0, s[t] = o;
      else {
        let a = o.knownActions;
        e._byClipCacheIndex = a.length, a.push(e);
      }
      e._cacheIndex = i.length, i.push(e), o.actionByRoot[n] = e;
    }
    _removeInactiveAction(e) {
      let t = this._actions, n = t[t.length - 1], i = e._cacheIndex;
      n._cacheIndex = i, t[i] = n, t.pop(), e._cacheIndex = null;
      let s = e._clip.uuid, o = this._actionsByClip, a = o[s], l = a.knownActions, c = l[l.length - 1], h = e._byClipCacheIndex;
      c._byClipCacheIndex = h, l[h] = c, l.pop(), e._byClipCacheIndex = null;
      let u = a.actionByRoot, d = (e._localRoot || this._root).uuid;
      delete u[d], l.length === 0 && delete o[s], this._removeInactiveBindingsForAction(e);
    }
    _removeInactiveBindingsForAction(e) {
      let t = e._propertyBindings;
      for (let n = 0, i = t.length; n !== i; ++n) {
        let s = t[n];
        --s.referenceCount === 0 && this._removeInactiveBinding(s);
      }
    }
    _lendAction(e) {
      let t = this._actions, n = e._cacheIndex, i = this._nActiveActions++, s = t[i];
      e._cacheIndex = i, t[i] = e, s._cacheIndex = n, t[n] = s;
    }
    _takeBackAction(e) {
      let t = this._actions, n = e._cacheIndex, i = --this._nActiveActions, s = t[i];
      e._cacheIndex = i, t[i] = e, s._cacheIndex = n, t[n] = s;
    }
    // Memory management for PropertyMixer objects
    _addInactiveBinding(e, t, n) {
      let i = this._bindingsByRootAndName, s = this._bindings, o = i[t];
      o === void 0 && (o = {}, i[t] = o), o[n] = e, e._cacheIndex = s.length, s.push(e);
    }
    _removeInactiveBinding(e) {
      let t = this._bindings, n = e.binding, i = n.rootNode.uuid, s = n.path, o = this._bindingsByRootAndName, a = o[i], l = t[t.length - 1], c = e._cacheIndex;
      l._cacheIndex = c, t[c] = l, t.pop(), delete a[s], Object.keys(a).length === 0 && delete o[i];
    }
    _lendBinding(e) {
      let t = this._bindings, n = e._cacheIndex, i = this._nActiveBindings++, s = t[i];
      e._cacheIndex = i, t[i] = e, s._cacheIndex = n, t[n] = s;
    }
    _takeBackBinding(e) {
      let t = this._bindings, n = e._cacheIndex, i = --this._nActiveBindings, s = t[i];
      e._cacheIndex = i, t[i] = e, s._cacheIndex = n, t[n] = s;
    }
    // Memory management of Interpolants for weight and time scale
    _lendControlInterpolant() {
      let e = this._controlInterpolants, t = this._nActiveControlInterpolants++, n = e[t];
      return n === void 0 && (n = new $r(
        new Float32Array(2),
        new Float32Array(2),
        1,
        this._controlInterpolantsResultBuffer
      ), n.__cacheIndex = t, e[t] = n), n;
    }
    _takeBackControlInterpolant(e) {
      let t = this._controlInterpolants, n = e.__cacheIndex, i = --this._nActiveControlInterpolants, s = t[i];
      e.__cacheIndex = i, t[i] = e, s.__cacheIndex = n, t[n] = s;
    }
    // return an action for a clip optionally using a custom root target
    // object (this method allocates a lot of dynamic memory in case a
    // previously unknown clip/root combination is specified)
    clipAction(e, t, n) {
      let i = t || this._root, s = i.uuid, o = typeof e == "string" ? Kr.findByName(i, e) : e, a = o !== null ? o.uuid : e, l = this._actionsByClip[a], c = null;
      if (n === void 0 && (o !== null ? n = o.blendMode : n = ga), l !== void 0) {
        let u = l.actionByRoot[s];
        if (u !== void 0 && u.blendMode === n)
          return u;
        c = l.knownActions[0], o === null && (o = c._clip);
      }
      if (o === null) return null;
      let h = new Ko(this, o, t, n);
      return this._bindAction(h, c), this._addInactiveAction(h, a, s), h;
    }
    // get an existing action
    existingAction(e, t) {
      let n = t || this._root, i = n.uuid, s = typeof e == "string" ? Kr.findByName(n, e) : e, o = s ? s.uuid : e, a = this._actionsByClip[o];
      return a !== void 0 && a.actionByRoot[i] || null;
    }
    // deactivates all previously scheduled actions
    stopAllAction() {
      let e = this._actions, t = this._nActiveActions;
      for (let n = t - 1; n >= 0; --n)
        e[n].stop();
      return this;
    }
    // advance the time and update apply the animation
    update(e) {
      e *= this.timeScale;
      let t = this._actions, n = this._nActiveActions, i = this.time += e, s = Math.sign(e), o = this._accuIndex ^= 1;
      for (let c = 0; c !== n; ++c)
        t[c]._update(i, e, s, o);
      let a = this._bindings, l = this._nActiveBindings;
      for (let c = 0; c !== l; ++c)
        a[c].apply(o);
      return this;
    }
    // Allows you to seek to a specific time in an animation.
    setTime(e) {
      this.time = 0;
      for (let t = 0; t < this._actions.length; t++)
        this._actions[t].time = 0;
      return this.update(e);
    }
    // return this mixer's root target object
    getRoot() {
      return this._root;
    }
    // free all resources specific to a particular clip
    uncacheClip(e) {
      let t = this._actions, n = e.uuid, i = this._actionsByClip, s = i[n];
      if (s !== void 0) {
        let o = s.knownActions;
        for (let a = 0, l = o.length; a !== l; ++a) {
          let c = o[a];
          this._deactivateAction(c);
          let h = c._cacheIndex, u = t[t.length - 1];
          c._cacheIndex = null, c._byClipCacheIndex = null, u._cacheIndex = h, t[h] = u, t.pop(), this._removeInactiveBindingsForAction(c);
        }
        delete i[n];
      }
    }
    // free all resources specific to a particular root target object
    uncacheRoot(e) {
      let t = e.uuid, n = this._actionsByClip;
      for (let o in n) {
        let a = n[o].actionByRoot, l = a[t];
        l !== void 0 && (this._deactivateAction(l), this._removeInactiveAction(l));
      }
      let i = this._bindingsByRootAndName, s = i[t];
      if (s !== void 0)
        for (let o in s) {
          let a = s[o];
          a.restoreOriginalState(), this._removeInactiveBinding(a);
        }
    }
    // remove a targeted clip from the cache
    uncacheAction(e, t) {
      let n = this.existingAction(e, t);
      n !== null && (this._deactivateAction(n), this._removeInactiveAction(n));
    }
  };
  ea.prototype._controlInterpolantsResultBuffer = new Float32Array(1);
  var ta = class r {
    constructor(e) {
      typeof e == "string" && (console.warn("THREE.Uniform: Type parameter is no longer needed."), e = arguments[1]), this.value = e;
    }
    clone() {
      return new r(this.value.clone === void 0 ? this.value : this.value.clone());
    }
  }, na = class extends vn {
    constructor(e, t, n = 1) {
      super(e, t), this.meshPerAttribute = n || 1;
    }
    copy(e) {
      return super.copy(e), this.meshPerAttribute = e.meshPerAttribute, this;
    }
    clone(e) {
      let t = super.clone(e);
      return t.meshPerAttribute = this.meshPerAttribute, t;
    }
    toJSON(e) {
      let t = super.toJSON(e);
      return t.isInstancedInterleavedBuffer = true, t.meshPerAttribute = this.meshPerAttribute, t;
    }
  };
  na.prototype.isInstancedInterleavedBuffer = true;
  var ia = class {
    constructor(e, t, n, i, s) {
      this.buffer = e, this.type = t, this.itemSize = n, this.elementSize = i, this.count = s, this.version = 0;
    }
    set needsUpdate(e) {
      e === true && this.version++;
    }
    setBuffer(e) {
      return this.buffer = e, this;
    }
    setType(e, t) {
      return this.type = e, this.elementSize = t, this;
    }
    setItemSize(e) {
      return this.itemSize = e, this;
    }
    setCount(e) {
      return this.count = e, this;
    }
  };
  ia.prototype.isGLBufferAttribute = true;
  var hs = class {
    constructor(e, t, n = 0, i = 1 / 0) {
      this.ray = new Wt(e, t), this.near = n, this.far = i, this.camera = null, this.layers = new Or(), this.params = {
        Mesh: {},
        Line: { threshold: 1 },
        LOD: {},
        Points: { threshold: 1 },
        Sprite: {}
      };
    }
    set(e, t) {
      this.ray.set(e, t);
    }
    setFromCamera(e, t) {
      t && t.isPerspectiveCamera ? (this.ray.origin.setFromMatrixPosition(t.matrixWorld), this.ray.direction.set(e.x, e.y, 0.5).unproject(t).sub(this.ray.origin).normalize(), this.camera = t) : t && t.isOrthographicCamera ? (this.ray.origin.set(e.x, e.y, (t.near + t.far) / (t.near - t.far)).unproject(t), this.ray.direction.set(0, 0, -1).transformDirection(t.matrixWorld), this.camera = t) : console.error("THREE.Raycaster: Unsupported camera type: " + t.type);
    }
    intersectObject(e, t = false, n = []) {
      return ra(e, this, n, t), n.sort(Vl), n;
    }
    intersectObjects(e, t = false, n = []) {
      for (let i = 0, s = e.length; i < s; i++)
        ra(e[i], this, n, t);
      return n.sort(Vl), n;
    }
  };
  function Vl(r, e) {
    return r.distance - e.distance;
  }
  function ra(r, e, t, n) {
    if (r.layers.test(e.layers) && r.raycast(e, t), n === true) {
      let i = r.children;
      for (let s = 0, o = i.length; s < o; s++)
        ra(i[s], e, t, true);
    }
  }
  var Wl = /* @__PURE__ */ new X(), bn = class {
    constructor(e = new X(1 / 0, 1 / 0), t = new X(-1 / 0, -1 / 0)) {
      this.min = e, this.max = t;
    }
    set(e, t) {
      return this.min.copy(e), this.max.copy(t), this;
    }
    setFromPoints(e) {
      this.makeEmpty();
      for (let t = 0, n = e.length; t < n; t++)
        this.expandByPoint(e[t]);
      return this;
    }
    setFromCenterAndSize(e, t) {
      let n = Wl.copy(t).multiplyScalar(0.5);
      return this.min.copy(e).sub(n), this.max.copy(e).add(n), this;
    }
    clone() {
      return new this.constructor().copy(this);
    }
    copy(e) {
      return this.min.copy(e.min), this.max.copy(e.max), this;
    }
    makeEmpty() {
      return this.min.x = this.min.y = 1 / 0, this.max.x = this.max.y = -1 / 0, this;
    }
    isEmpty() {
      return this.max.x < this.min.x || this.max.y < this.min.y;
    }
    getCenter(e) {
      return e === void 0 && (console.warn("THREE.Box2: .getCenter() target is now required"), e = new X()), this.isEmpty() ? e.set(0, 0) : e.addVectors(this.min, this.max).multiplyScalar(0.5);
    }
    getSize(e) {
      return e === void 0 && (console.warn("THREE.Box2: .getSize() target is now required"), e = new X()), this.isEmpty() ? e.set(0, 0) : e.subVectors(this.max, this.min);
    }
    expandByPoint(e) {
      return this.min.min(e), this.max.max(e), this;
    }
    expandByVector(e) {
      return this.min.sub(e), this.max.add(e), this;
    }
    expandByScalar(e) {
      return this.min.addScalar(-e), this.max.addScalar(e), this;
    }
    containsPoint(e) {
      return !(e.x < this.min.x || e.x > this.max.x || e.y < this.min.y || e.y > this.max.y);
    }
    containsBox(e) {
      return this.min.x <= e.min.x && e.max.x <= this.max.x && this.min.y <= e.min.y && e.max.y <= this.max.y;
    }
    getParameter(e, t) {
      return t === void 0 && (console.warn("THREE.Box2: .getParameter() target is now required"), t = new X()), t.set(
        (e.x - this.min.x) / (this.max.x - this.min.x),
        (e.y - this.min.y) / (this.max.y - this.min.y)
      );
    }
    intersectsBox(e) {
      return !(e.max.x < this.min.x || e.min.x > this.max.x || e.max.y < this.min.y || e.min.y > this.max.y);
    }
    clampPoint(e, t) {
      return t === void 0 && (console.warn("THREE.Box2: .clampPoint() target is now required"), t = new X()), t.copy(e).clamp(this.min, this.max);
    }
    distanceToPoint(e) {
      return Wl.copy(e).clamp(this.min, this.max).sub(e).length();
    }
    intersect(e) {
      return this.min.max(e.min), this.max.min(e.max), this;
    }
    union(e) {
      return this.min.min(e.min), this.max.max(e.max), this;
    }
    translate(e) {
      return this.min.add(e), this.max.add(e), this;
    }
    equals(e) {
      return e.min.equals(this.min) && e.max.equals(this.max);
    }
  };
  bn.prototype.isBox2 = true;
  var ql = /* @__PURE__ */ new b(), Ar = /* @__PURE__ */ new b(), sa = class {
    constructor(e = new b(), t = new b()) {
      this.start = e, this.end = t;
    }
    set(e, t) {
      return this.start.copy(e), this.end.copy(t), this;
    }
    copy(e) {
      return this.start.copy(e.start), this.end.copy(e.end), this;
    }
    getCenter(e) {
      return e === void 0 && (console.warn("THREE.Line3: .getCenter() target is now required"), e = new b()), e.addVectors(this.start, this.end).multiplyScalar(0.5);
    }
    delta(e) {
      return e === void 0 && (console.warn("THREE.Line3: .delta() target is now required"), e = new b()), e.subVectors(this.end, this.start);
    }
    distanceSq() {
      return this.start.distanceToSquared(this.end);
    }
    distance() {
      return this.start.distanceTo(this.end);
    }
    at(e, t) {
      return t === void 0 && (console.warn("THREE.Line3: .at() target is now required"), t = new b()), this.delta(t).multiplyScalar(e).add(this.start);
    }
    closestPointToPointParameter(e, t) {
      ql.subVectors(e, this.start), Ar.subVectors(this.end, this.start);
      let n = Ar.dot(Ar), s = Ar.dot(ql) / n;
      return t && (s = ht(s, 0, 1)), s;
    }
    closestPointToPoint(e, t, n) {
      let i = this.closestPointToPointParameter(e, t);
      return n === void 0 && (console.warn("THREE.Line3: .closestPointToPoint() target is now required"), n = new b()), this.delta(n).multiplyScalar(i).add(this.start);
    }
    applyMatrix4(e) {
      return this.start.applyMatrix4(e), this.end.applyMatrix4(e), this;
    }
    equals(e) {
      return e.start.equals(this.start) && e.end.equals(this.end);
    }
    clone() {
      return new this.constructor().copy(this);
    }
  }, oa = class extends Ie {
    constructor(e) {
      super(), this.material = e, this.render = function() {
      }, this.hasPositions = false, this.hasNormals = false, this.hasColors = false, this.hasUvs = false, this.positionArray = null, this.normalArray = null, this.colorArray = null, this.uvArray = null, this.count = 0;
    }
  };
  oa.prototype.isImmediateRenderObject = true;
  var Kt = /* @__PURE__ */ new b(), Lr = /* @__PURE__ */ new he(), js = /* @__PURE__ */ new he(), aa = class extends zi {
    constructor(e) {
      let t = yc(e), n = new ze(), i = [], s = [], o = new oe(0, 0, 1), a = new oe(0, 1, 0);
      for (let c = 0; c < t.length; c++) {
        let h = t[c];
        h.parent && h.parent.isBone && (i.push(0, 0, 0), i.push(0, 0, 0), s.push(o.r, o.g, o.b), s.push(a.r, a.g, a.b));
      }
      n.setAttribute("position", new ke(i, 3)), n.setAttribute("color", new ke(s, 3));
      let l = new _n({ vertexColors: true, depthTest: false, depthWrite: false, toneMapped: false, transparent: true });
      super(n, l), this.type = "SkeletonHelper", this.isSkeletonHelper = true, this.root = e, this.bones = t, this.matrix = e.matrixWorld, this.matrixAutoUpdate = false;
    }
    updateMatrixWorld(e) {
      let t = this.bones, n = this.geometry, i = n.getAttribute("position");
      js.copy(this.root.matrixWorld).invert();
      for (let s = 0, o = 0; s < t.length; s++) {
        let a = t[s];
        a.parent && a.parent.isBone && (Lr.multiplyMatrices(js, a.matrixWorld), Kt.setFromMatrixPosition(Lr), i.setXYZ(o, Kt.x, Kt.y, Kt.z), Lr.multiplyMatrices(js, a.parent.matrixWorld), Kt.setFromMatrixPosition(Lr), i.setXYZ(o + 1, Kt.x, Kt.y, Kt.z), o += 2);
      }
      n.getAttribute("position").needsUpdate = true, super.updateMatrixWorld(e);
    }
  };
  function yc(r) {
    let e = [];
    r && r.isBone && e.push(r);
    for (let t = 0; t < r.children.length; t++)
      e.push.apply(e, yc(r.children[t]));
    return e;
  }
  var la = class extends zi {
    constructor(e = 10, t = 10, n = 4473924, i = 8947848) {
      n = new oe(n), i = new oe(i);
      let s = t / 2, o = e / t, a = e / 2, l = [], c = [];
      for (let d = 0, f = 0, m = -a; d <= t; d++, m += o) {
        l.push(-a, 0, m, a, 0, m), l.push(m, 0, -a, m, 0, a);
        let x = d === s ? n : i;
        x.toArray(c, f), f += 3, x.toArray(c, f), f += 3, x.toArray(c, f), f += 3, x.toArray(c, f), f += 3;
      }
      let h = new ze();
      h.setAttribute("position", new ke(l, 3)), h.setAttribute("color", new ke(c, 3));
      let u = new _n({ vertexColors: true, toneMapped: false });
      super(h, u), this.type = "GridHelper";
    }
  };
  var fg = new Float32Array(1), wg = new Int32Array(fg.buffer);
  var Cr = 4, Ai = 8, bg = Math.pow(2, Ai), vc = [0.125, 0.215, 0.35, 0.446, 0.526, 0.582], pg = Ai - Cr + 1 + vc.length;
  var Mg = {
    [si]: 0,
    [Qi]: 1,
    [Kl]: 2,
    [ec]: 3,
    [tc]: 4,
    [nc]: 5,
    [Ql]: 6
  }, mg = new yn({
    side: $e,
    depthWrite: false,
    depthTest: false
  }), Sg = new at(new Pi(), mg);
  var { _lodPlanes: Eg, _sizeLods: Tg, _sigmas: Ag } = /* @__PURE__ */ gg();
  var gn = (1 + Math.sqrt(5)) / 2, Hn = 1 / gn, Lg = [
    /* @__PURE__ */ new b(1, 1, 1),
    /* @__PURE__ */ new b(-1, 1, 1),
    /* @__PURE__ */ new b(1, 1, -1),
    /* @__PURE__ */ new b(-1, 1, -1),
    /* @__PURE__ */ new b(0, gn, Hn),
    /* @__PURE__ */ new b(0, gn, -Hn),
    /* @__PURE__ */ new b(Hn, 0, gn),
    /* @__PURE__ */ new b(-Hn, 0, gn),
    /* @__PURE__ */ new b(gn, Hn, 0),
    /* @__PURE__ */ new b(-gn, Hn, 0)
  ];
  function gg() {
    let r = [], e = [], t = [], n = Ai;
    for (let i = 0; i < pg; i++) {
      let s = Math.pow(2, n);
      e.push(s);
      let o = 1 / s;
      i > Ai - Cr ? o = vc[i - Ai + Cr - 1] : i == 0 && (o = 0), t.push(o);
      let a = 1 / (s - 1), l = -a / 2, c = 1 + a / 2, h = [l, l, c, l, c, c, l, l, c, c, l, c], u = 6, d = 6, f = 3, m = 2, x = 1, y = new Float32Array(f * d * u), g = new Float32Array(m * d * u), p = new Float32Array(x * d * u);
      for (let S = 0; S < u; S++) {
        let T = S % 3 * 2 / 3 - 1, v = S > 2 ? 0 : -1, C = [
          T,
          v,
          0,
          T + 2 / 3,
          v,
          0,
          T + 2 / 3,
          v + 1,
          0,
          T,
          v,
          0,
          T + 2 / 3,
          v + 1,
          0,
          T,
          v + 1,
          0
        ];
        y.set(C, f * d * S), g.set(h, m * d * S);
        let F = [S, S, S, S, S, S];
        p.set(F, x * d * S);
      }
      let E = new ze();
      E.setAttribute("position", new Ge(y, f)), E.setAttribute("uv", new Ge(g, m)), E.setAttribute("faceIndex", new Ge(p, x)), r.push(E), n > Cr && n--;
    }
    return { _lodPlanes: r, _sizeLods: e, _sigmas: t };
  }
  dt.create = function(r, e) {
    return console.log("THREE.Curve.create() has been deprecated"), r.prototype = Object.create(dt.prototype), r.prototype.constructor = r, r.prototype.getPoint = e, r;
  };
  ii.prototype.fromPoints = function(r) {
    return console.warn("THREE.Path: .fromPoints() has been renamed to .setFromPoints()."), this.setFromPoints(r);
  };
  la.prototype.setColors = function() {
    console.error("THREE.GridHelper: setColors() has been deprecated, pass them in the constructor instead.");
  };
  aa.prototype.update = function() {
    console.error("THREE.SkeletonHelper: update() no longer needs to be called.");
  };
  It.prototype.extractUrlBase = function(r) {
    return console.warn("THREE.Loader: .extractUrlBase() has been deprecated. Use THREE.LoaderUtils.extractUrlBase() instead."), Uo.extractUrlBase(r);
  };
  It.Handlers = {
    add: function() {
      console.error("THREE.Loader: Handlers.add() has been removed. Use LoadingManager.addHandler() instead.");
    },
    get: function() {
      console.error("THREE.Loader: Handlers.get() has been removed. Use LoadingManager.getHandler() instead.");
    }
  };
  bn.prototype.center = function(r) {
    return console.warn("THREE.Box2: .center() has been renamed to .getCenter()."), this.getCenter(r);
  };
  bn.prototype.empty = function() {
    return console.warn("THREE.Box2: .empty() has been renamed to .isEmpty()."), this.isEmpty();
  };
  bn.prototype.isIntersectionBox = function(r) {
    return console.warn("THREE.Box2: .isIntersectionBox() has been renamed to .intersectsBox()."), this.intersectsBox(r);
  };
  bn.prototype.size = function(r) {
    return console.warn("THREE.Box2: .size() has been renamed to .getSize()."), this.getSize(r);
  };
  ut.prototype.center = function(r) {
    return console.warn("THREE.Box3: .center() has been renamed to .getCenter()."), this.getCenter(r);
  };
  ut.prototype.empty = function() {
    return console.warn("THREE.Box3: .empty() has been renamed to .isEmpty()."), this.isEmpty();
  };
  ut.prototype.isIntersectionBox = function(r) {
    return console.warn("THREE.Box3: .isIntersectionBox() has been renamed to .intersectsBox()."), this.intersectsBox(r);
  };
  ut.prototype.isIntersectionSphere = function(r) {
    return console.warn("THREE.Box3: .isIntersectionSphere() has been renamed to .intersectsSphere()."), this.intersectsSphere(r);
  };
  ut.prototype.size = function(r) {
    return console.warn("THREE.Box3: .size() has been renamed to .getSize()."), this.getSize(r);
  };
  rn.prototype.empty = function() {
    return console.warn("THREE.Sphere: .empty() has been renamed to .isEmpty()."), this.isEmpty();
  };
  Jn.prototype.setFromMatrix = function(r) {
    return console.warn("THREE.Frustum: .setFromMatrix() has been renamed to .setFromProjectionMatrix()."), this.setFromProjectionMatrix(r);
  };
  sa.prototype.center = function(r) {
    return console.warn("THREE.Line3: .center() has been renamed to .getCenter()."), this.getCenter(r);
  };
  Ze.prototype.flattenToArrayOffset = function(r, e) {
    return console.warn("THREE.Matrix3: .flattenToArrayOffset() has been deprecated. Use .toArray() instead."), this.toArray(r, e);
  };
  Ze.prototype.multiplyVector3 = function(r) {
    return console.warn("THREE.Matrix3: .multiplyVector3() has been removed. Use vector.applyMatrix3( matrix ) instead."), r.applyMatrix3(this);
  };
  Ze.prototype.multiplyVector3Array = function() {
    console.error("THREE.Matrix3: .multiplyVector3Array() has been removed.");
  };
  Ze.prototype.applyToBufferAttribute = function(r) {
    return console.warn("THREE.Matrix3: .applyToBufferAttribute() has been removed. Use attribute.applyMatrix3( matrix ) instead."), r.applyMatrix3(this);
  };
  Ze.prototype.applyToVector3Array = function() {
    console.error("THREE.Matrix3: .applyToVector3Array() has been removed.");
  };
  Ze.prototype.getInverse = function(r) {
    return console.warn("THREE.Matrix3: .getInverse() has been removed. Use matrixInv.copy( matrix ).invert(); instead."), this.copy(r).invert();
  };
  he.prototype.extractPosition = function(r) {
    return console.warn("THREE.Matrix4: .extractPosition() has been renamed to .copyPosition()."), this.copyPosition(r);
  };
  he.prototype.flattenToArrayOffset = function(r, e) {
    return console.warn("THREE.Matrix4: .flattenToArrayOffset() has been deprecated. Use .toArray() instead."), this.toArray(r, e);
  };
  he.prototype.getPosition = function() {
    return console.warn("THREE.Matrix4: .getPosition() has been removed. Use Vector3.setFromMatrixPosition( matrix ) instead."), new b().setFromMatrixColumn(this, 3);
  };
  he.prototype.setRotationFromQuaternion = function(r) {
    return console.warn("THREE.Matrix4: .setRotationFromQuaternion() has been renamed to .makeRotationFromQuaternion()."), this.makeRotationFromQuaternion(r);
  };
  he.prototype.multiplyToArray = function() {
    console.warn("THREE.Matrix4: .multiplyToArray() has been removed.");
  };
  he.prototype.multiplyVector3 = function(r) {
    return console.warn("THREE.Matrix4: .multiplyVector3() has been removed. Use vector.applyMatrix4( matrix ) instead."), r.applyMatrix4(this);
  };
  he.prototype.multiplyVector4 = function(r) {
    return console.warn("THREE.Matrix4: .multiplyVector4() has been removed. Use vector.applyMatrix4( matrix ) instead."), r.applyMatrix4(this);
  };
  he.prototype.multiplyVector3Array = function() {
    console.error("THREE.Matrix4: .multiplyVector3Array() has been removed.");
  };
  he.prototype.rotateAxis = function(r) {
    console.warn("THREE.Matrix4: .rotateAxis() has been removed. Use Vector3.transformDirection( matrix ) instead."), r.transformDirection(this);
  };
  he.prototype.crossVector = function(r) {
    return console.warn("THREE.Matrix4: .crossVector() has been removed. Use vector.applyMatrix4( matrix ) instead."), r.applyMatrix4(this);
  };
  he.prototype.translate = function() {
    console.error("THREE.Matrix4: .translate() has been removed.");
  };
  he.prototype.rotateX = function() {
    console.error("THREE.Matrix4: .rotateX() has been removed.");
  };
  he.prototype.rotateY = function() {
    console.error("THREE.Matrix4: .rotateY() has been removed.");
  };
  he.prototype.rotateZ = function() {
    console.error("THREE.Matrix4: .rotateZ() has been removed.");
  };
  he.prototype.rotateByAxis = function() {
    console.error("THREE.Matrix4: .rotateByAxis() has been removed.");
  };
  he.prototype.applyToBufferAttribute = function(r) {
    return console.warn("THREE.Matrix4: .applyToBufferAttribute() has been removed. Use attribute.applyMatrix4( matrix ) instead."), r.applyMatrix4(this);
  };
  he.prototype.applyToVector3Array = function() {
    console.error("THREE.Matrix4: .applyToVector3Array() has been removed.");
  };
  he.prototype.makeFrustum = function(r, e, t, n, i, s) {
    return console.warn("THREE.Matrix4: .makeFrustum() has been removed. Use .makePerspective( left, right, top, bottom, near, far ) instead."), this.makePerspective(r, e, n, t, i, s);
  };
  he.prototype.getInverse = function(r) {
    return console.warn("THREE.Matrix4: .getInverse() has been removed. Use matrixInv.copy( matrix ).invert(); instead."), this.copy(r).invert();
  };
  gt.prototype.isIntersectionLine = function(r) {
    return console.warn("THREE.Plane: .isIntersectionLine() has been renamed to .intersectsLine()."), this.intersectsLine(r);
  };
  Je.prototype.multiplyVector3 = function(r) {
    return console.warn("THREE.Quaternion: .multiplyVector3() has been removed. Use is now vector.applyQuaternion( quaternion ) instead."), r.applyQuaternion(this);
  };
  Je.prototype.inverse = function() {
    return console.warn("THREE.Quaternion: .inverse() has been renamed to invert()."), this.invert();
  };
  Wt.prototype.isIntersectionBox = function(r) {
    return console.warn("THREE.Ray: .isIntersectionBox() has been renamed to .intersectsBox()."), this.intersectsBox(r);
  };
  Wt.prototype.isIntersectionPlane = function(r) {
    return console.warn("THREE.Ray: .isIntersectionPlane() has been renamed to .intersectsPlane()."), this.intersectsPlane(r);
  };
  Wt.prototype.isIntersectionSphere = function(r) {
    return console.warn("THREE.Ray: .isIntersectionSphere() has been renamed to .intersectsSphere()."), this.intersectsSphere(r);
  };
  nt.prototype.area = function() {
    return console.warn("THREE.Triangle: .area() has been renamed to .getArea()."), this.getArea();
  };
  nt.prototype.barycoordFromPoint = function(r, e) {
    return console.warn("THREE.Triangle: .barycoordFromPoint() has been renamed to .getBarycoord()."), this.getBarycoord(r, e);
  };
  nt.prototype.midpoint = function(r) {
    return console.warn("THREE.Triangle: .midpoint() has been renamed to .getMidpoint()."), this.getMidpoint(r);
  };
  nt.prototypenormal = function(r) {
    return console.warn("THREE.Triangle: .normal() has been renamed to .getNormal()."), this.getNormal(r);
  };
  nt.prototype.plane = function(r) {
    return console.warn("THREE.Triangle: .plane() has been renamed to .getPlane()."), this.getPlane(r);
  };
  nt.barycoordFromPoint = function(r, e, t, n, i) {
    return console.warn("THREE.Triangle: .barycoordFromPoint() has been renamed to .getBarycoord()."), nt.getBarycoord(r, e, t, n, i);
  };
  nt.normal = function(r, e, t, n) {
    return console.warn("THREE.Triangle: .normal() has been renamed to .getNormal()."), nt.getNormal(r, e, t, n);
  };
  Ct.prototype.extractAllPoints = function(r) {
    return console.warn("THREE.Shape: .extractAllPoints() has been removed. Use .extractPoints() instead."), this.extractPoints(r);
  };
  Ct.prototype.extrude = function(r) {
    return console.warn("THREE.Shape: .extrude() has been removed. Use ExtrudeGeometry() instead."), new on(this, r);
  };
  Ct.prototype.makeGeometry = function(r) {
    return console.warn("THREE.Shape: .makeGeometry() has been removed. Use ShapeGeometry() instead."), new ki(this, r);
  };
  X.prototype.fromAttribute = function(r, e, t) {
    return console.warn("THREE.Vector2: .fromAttribute() has been renamed to .fromBufferAttribute()."), this.fromBufferAttribute(r, e, t);
  };
  X.prototype.distanceToManhattan = function(r) {
    return console.warn("THREE.Vector2: .distanceToManhattan() has been renamed to .manhattanDistanceTo()."), this.manhattanDistanceTo(r);
  };
  X.prototype.lengthManhattan = function() {
    return console.warn("THREE.Vector2: .lengthManhattan() has been renamed to .manhattanLength()."), this.manhattanLength();
  };
  b.prototype.setEulerFromRotationMatrix = function() {
    console.error("THREE.Vector3: .setEulerFromRotationMatrix() has been removed. Use Euler.setFromRotationMatrix() instead.");
  };
  b.prototype.setEulerFromQuaternion = function() {
    console.error("THREE.Vector3: .setEulerFromQuaternion() has been removed. Use Euler.setFromQuaternion() instead.");
  };
  b.prototype.getPositionFromMatrix = function(r) {
    return console.warn("THREE.Vector3: .getPositionFromMatrix() has been renamed to .setFromMatrixPosition()."), this.setFromMatrixPosition(r);
  };
  b.prototype.getScaleFromMatrix = function(r) {
    return console.warn("THREE.Vector3: .getScaleFromMatrix() has been renamed to .setFromMatrixScale()."), this.setFromMatrixScale(r);
  };
  b.prototype.getColumnFromMatrix = function(r, e) {
    return console.warn("THREE.Vector3: .getColumnFromMatrix() has been renamed to .setFromMatrixColumn()."), this.setFromMatrixColumn(e, r);
  };
  b.prototype.applyProjection = function(r) {
    return console.warn("THREE.Vector3: .applyProjection() has been removed. Use .applyMatrix4( m ) instead."), this.applyMatrix4(r);
  };
  b.prototype.fromAttribute = function(r, e, t) {
    return console.warn("THREE.Vector3: .fromAttribute() has been renamed to .fromBufferAttribute()."), this.fromBufferAttribute(r, e, t);
  };
  b.prototype.distanceToManhattan = function(r) {
    return console.warn("THREE.Vector3: .distanceToManhattan() has been renamed to .manhattanDistanceTo()."), this.manhattanDistanceTo(r);
  };
  b.prototype.lengthManhattan = function() {
    return console.warn("THREE.Vector3: .lengthManhattan() has been renamed to .manhattanLength()."), this.manhattanLength();
  };
  Re.prototype.fromAttribute = function(r, e, t) {
    return console.warn("THREE.Vector4: .fromAttribute() has been renamed to .fromBufferAttribute()."), this.fromBufferAttribute(r, e, t);
  };
  Re.prototype.lengthManhattan = function() {
    return console.warn("THREE.Vector4: .lengthManhattan() has been renamed to .manhattanLength()."), this.manhattanLength();
  };
  Ie.prototype.getChildByName = function(r) {
    return console.warn("THREE.Object3D: .getChildByName() has been renamed to .getObjectByName()."), this.getObjectByName(r);
  };
  Ie.prototype.renderDepth = function() {
    console.warn("THREE.Object3D: .renderDepth has been removed. Use .renderOrder, instead.");
  };
  Ie.prototype.translate = function(r, e) {
    return console.warn("THREE.Object3D: .translate() has been removed. Use .translateOnAxis( axis, distance ) instead."), this.translateOnAxis(e, r);
  };
  Ie.prototype.getWorldRotation = function() {
    console.error("THREE.Object3D: .getWorldRotation() has been removed. Use THREE.Object3D.getWorldQuaternion( target ) instead.");
  };
  Ie.prototype.applyMatrix = function(r) {
    return console.warn("THREE.Object3D: .applyMatrix() has been renamed to .applyMatrix4()."), this.applyMatrix4(r);
  };
  Object.defineProperties(Ie.prototype, {
    eulerOrder: {
      get: function() {
        return console.warn("THREE.Object3D: .eulerOrder is now .rotation.order."), this.rotation.order;
      },
      set: function(r) {
        console.warn("THREE.Object3D: .eulerOrder is now .rotation.order."), this.rotation.order = r;
      }
    },
    useQuaternion: {
      get: function() {
        console.warn("THREE.Object3D: .useQuaternion has been removed. The library now uses quaternions by default.");
      },
      set: function() {
        console.warn("THREE.Object3D: .useQuaternion has been removed. The library now uses quaternions by default.");
      }
    }
  });
  at.prototype.setDrawMode = function() {
    console.error("THREE.Mesh: .setDrawMode() has been removed. The renderer now always assumes THREE.TrianglesDrawMode. Transform your geometry via BufferGeometryUtils.toTrianglesDrawMode() if necessary.");
  };
  Object.defineProperties(at.prototype, {
    drawMode: {
      get: function() {
        return console.error("THREE.Mesh: .drawMode has been removed. The renderer now always assumes THREE.TrianglesDrawMode."), Yh;
      },
      set: function() {
        console.error("THREE.Mesh: .drawMode has been removed. The renderer now always assumes THREE.TrianglesDrawMode. Transform your geometry via BufferGeometryUtils.toTrianglesDrawMode() if necessary.");
      }
    }
  });
  Zr.prototype.initBones = function() {
    console.error("THREE.SkinnedMesh: initBones() has been removed.");
  };
  et.prototype.setLens = function(r, e) {
    console.warn("THREE.PerspectiveCamera.setLens is deprecated. Use .setFocalLength and .filmGauge for a photographic setup."), e !== void 0 && (this.filmGauge = e), this.setFocalLength(r);
  };
  Object.defineProperties(vt.prototype, {
    onlyShadow: {
      set: function() {
        console.warn("THREE.Light: .onlyShadow has been removed.");
      }
    },
    shadowCameraFov: {
      set: function(r) {
        console.warn("THREE.Light: .shadowCameraFov is now .shadow.camera.fov."), this.shadow.camera.fov = r;
      }
    },
    shadowCameraLeft: {
      set: function(r) {
        console.warn("THREE.Light: .shadowCameraLeft is now .shadow.camera.left."), this.shadow.camera.left = r;
      }
    },
    shadowCameraRight: {
      set: function(r) {
        console.warn("THREE.Light: .shadowCameraRight is now .shadow.camera.right."), this.shadow.camera.right = r;
      }
    },
    shadowCameraTop: {
      set: function(r) {
        console.warn("THREE.Light: .shadowCameraTop is now .shadow.camera.top."), this.shadow.camera.top = r;
      }
    },
    shadowCameraBottom: {
      set: function(r) {
        console.warn("THREE.Light: .shadowCameraBottom is now .shadow.camera.bottom."), this.shadow.camera.bottom = r;
      }
    },
    shadowCameraNear: {
      set: function(r) {
        console.warn("THREE.Light: .shadowCameraNear is now .shadow.camera.near."), this.shadow.camera.near = r;
      }
    },
    shadowCameraFar: {
      set: function(r) {
        console.warn("THREE.Light: .shadowCameraFar is now .shadow.camera.far."), this.shadow.camera.far = r;
      }
    },
    shadowCameraVisible: {
      set: function() {
        console.warn("THREE.Light: .shadowCameraVisible has been removed. Use new THREE.CameraHelper( light.shadow.camera ) instead.");
      }
    },
    shadowBias: {
      set: function(r) {
        console.warn("THREE.Light: .shadowBias is now .shadow.bias."), this.shadow.bias = r;
      }
    },
    shadowDarkness: {
      set: function() {
        console.warn("THREE.Light: .shadowDarkness has been removed.");
      }
    },
    shadowMapWidth: {
      set: function(r) {
        console.warn("THREE.Light: .shadowMapWidth is now .shadow.mapSize.width."), this.shadow.mapSize.width = r;
      }
    },
    shadowMapHeight: {
      set: function(r) {
        console.warn("THREE.Light: .shadowMapHeight is now .shadow.mapSize.height."), this.shadow.mapSize.height = r;
      }
    }
  });
  Object.defineProperties(Ge.prototype, {
    length: {
      get: function() {
        return console.warn("THREE.BufferAttribute: .length has been deprecated. Use .count instead."), this.array.length;
      }
    },
    dynamic: {
      get: function() {
        return console.warn("THREE.BufferAttribute: .dynamic has been deprecated. Use .usage instead."), this.usage === zr;
      },
      set: function() {
        console.warn("THREE.BufferAttribute: .dynamic has been deprecated. Use .usage instead."), this.setUsage(zr);
      }
    }
  });
  Ge.prototype.setDynamic = function(r) {
    return console.warn("THREE.BufferAttribute: .setDynamic() has been deprecated. Use .setUsage() instead."), this.setUsage(r === true ? zr : Ci), this;
  };
  Ge.prototype.copyIndicesArray = function() {
    console.error("THREE.BufferAttribute: .copyIndicesArray() has been removed.");
  }, Ge.prototype.setArray = function() {
    console.error("THREE.BufferAttribute: .setArray has been removed. Use BufferGeometry .setAttribute to replace/resize attribute buffers");
  };
  ze.prototype.addIndex = function(r) {
    console.warn("THREE.BufferGeometry: .addIndex() has been renamed to .setIndex()."), this.setIndex(r);
  };
  ze.prototype.addAttribute = function(r, e) {
    return console.warn("THREE.BufferGeometry: .addAttribute() has been renamed to .setAttribute()."), !(e && e.isBufferAttribute) && !(e && e.isInterleavedBufferAttribute) ? (console.warn("THREE.BufferGeometry: .addAttribute() now expects ( name, attribute )."), this.setAttribute(r, new Ge(arguments[1], arguments[2]))) : r === "index" ? (console.warn("THREE.BufferGeometry.addAttribute: Use .setIndex() for index attribute."), this.setIndex(e), this) : this.setAttribute(r, e);
  };
  ze.prototype.addDrawCall = function(r, e, t) {
    t !== void 0 && console.warn("THREE.BufferGeometry: .addDrawCall() no longer supports indexOffset."), console.warn("THREE.BufferGeometry: .addDrawCall() is now .addGroup()."), this.addGroup(r, e);
  };
  ze.prototype.clearDrawCalls = function() {
    console.warn("THREE.BufferGeometry: .clearDrawCalls() is now .clearGroups()."), this.clearGroups();
  };
  ze.prototype.computeOffsets = function() {
    console.warn("THREE.BufferGeometry: .computeOffsets() has been removed.");
  };
  ze.prototype.removeAttribute = function(r) {
    return console.warn("THREE.BufferGeometry: .removeAttribute() has been renamed to .deleteAttribute()."), this.deleteAttribute(r);
  };
  ze.prototype.applyMatrix = function(r) {
    return console.warn("THREE.BufferGeometry: .applyMatrix() has been renamed to .applyMatrix4()."), this.applyMatrix4(r);
  };
  Object.defineProperties(ze.prototype, {
    drawcalls: {
      get: function() {
        return console.error("THREE.BufferGeometry: .drawcalls has been renamed to .groups."), this.groups;
      }
    },
    offsets: {
      get: function() {
        return console.warn("THREE.BufferGeometry: .offsets has been renamed to .groups."), this.groups;
      }
    }
  });
  vn.prototype.setDynamic = function(r) {
    return console.warn("THREE.InterleavedBuffer: .setDynamic() has been deprecated. Use .setUsage() instead."), this.setUsage(r === true ? zr : Ci), this;
  };
  vn.prototype.setArray = function() {
    console.error("THREE.InterleavedBuffer: .setArray has been removed. Use BufferGeometry .setAttribute to replace/resize attribute buffers");
  };
  on.prototype.getArrays = function() {
    console.error("THREE.ExtrudeGeometry: .getArrays() has been removed.");
  };
  on.prototype.addShapeList = function() {
    console.error("THREE.ExtrudeGeometry: .addShapeList() has been removed.");
  };
  on.prototype.addShape = function() {
    console.error("THREE.ExtrudeGeometry: .addShape() has been removed.");
  };
  $n.prototype.dispose = function() {
    console.error("THREE.Scene: .dispose() has been removed.");
  };
  ta.prototype.onUpdate = function() {
    return console.warn("THREE.Uniform: .onUpdate() has been removed. Use object.onBeforeRender() instead."), this;
  };
  Object.defineProperties(Qe.prototype, {
    wrapAround: {
      get: function() {
        console.warn("THREE.Material: .wrapAround has been removed.");
      },
      set: function() {
        console.warn("THREE.Material: .wrapAround has been removed.");
      }
    },
    overdraw: {
      get: function() {
        console.warn("THREE.Material: .overdraw has been removed.");
      },
      set: function() {
        console.warn("THREE.Material: .overdraw has been removed.");
      }
    },
    wrapRGB: {
      get: function() {
        return console.warn("THREE.Material: .wrapRGB has been removed."), new oe();
      }
    },
    shading: {
      get: function() {
        console.error("THREE." + this.type + ": .shading has been removed. Use the boolean .flatShading instead.");
      },
      set: function(r) {
        console.warn("THREE." + this.type + ": .shading has been removed. Use the boolean .flatShading instead."), this.flatShading = r === Yl;
      }
    },
    stencilMask: {
      get: function() {
        return console.warn("THREE." + this.type + ": .stencilMask has been removed. Use .stencilFuncMask instead."), this.stencilFuncMask;
      },
      set: function(r) {
        console.warn("THREE." + this.type + ": .stencilMask has been removed. Use .stencilFuncMask instead."), this.stencilFuncMask = r;
      }
    }
  });
  Object.defineProperties(qt.prototype, {
    derivatives: {
      get: function() {
        return console.warn("THREE.ShaderMaterial: .derivatives has been moved to .extensions.derivatives."), this.extensions.derivatives;
      },
      set: function(r) {
        console.warn("THREE. ShaderMaterial: .derivatives has been moved to .extensions.derivatives."), this.extensions.derivatives = r;
      }
    }
  });
  De.prototype.clearTarget = function(r, e, t, n) {
    console.warn("THREE.WebGLRenderer: .clearTarget() has been deprecated. Use .setRenderTarget() and .clear() instead."), this.setRenderTarget(r), this.clear(e, t, n);
  };
  De.prototype.animate = function(r) {
    console.warn("THREE.WebGLRenderer: .animate() is now .setAnimationLoop()."), this.setAnimationLoop(r);
  };
  De.prototype.getCurrentRenderTarget = function() {
    return console.warn("THREE.WebGLRenderer: .getCurrentRenderTarget() is now .getRenderTarget()."), this.getRenderTarget();
  };
  De.prototype.getMaxAnisotropy = function() {
    return console.warn("THREE.WebGLRenderer: .getMaxAnisotropy() is now .capabilities.getMaxAnisotropy()."), this.capabilities.getMaxAnisotropy();
  };
  De.prototype.getPrecision = function() {
    return console.warn("THREE.WebGLRenderer: .getPrecision() is now .capabilities.precision."), this.capabilities.precision;
  };
  De.prototype.resetGLState = function() {
    return console.warn("THREE.WebGLRenderer: .resetGLState() is now .state.reset()."), this.state.reset();
  };
  De.prototype.supportsFloatTextures = function() {
    return console.warn("THREE.WebGLRenderer: .supportsFloatTextures() is now .extensions.get( 'OES_texture_float' )."), this.extensions.get("OES_texture_float");
  };
  De.prototype.supportsHalfFloatTextures = function() {
    return console.warn("THREE.WebGLRenderer: .supportsHalfFloatTextures() is now .extensions.get( 'OES_texture_half_float' )."), this.extensions.get("OES_texture_half_float");
  };
  De.prototype.supportsStandardDerivatives = function() {
    return console.warn("THREE.WebGLRenderer: .supportsStandardDerivatives() is now .extensions.get( 'OES_standard_derivatives' )."), this.extensions.get("OES_standard_derivatives");
  };
  De.prototype.supportsCompressedTextureS3TC = function() {
    return console.warn("THREE.WebGLRenderer: .supportsCompressedTextureS3TC() is now .extensions.get( 'WEBGL_compressed_texture_s3tc' )."), this.extensions.get("WEBGL_compressed_texture_s3tc");
  };
  De.prototype.supportsCompressedTexturePVRTC = function() {
    return console.warn("THREE.WebGLRenderer: .supportsCompressedTexturePVRTC() is now .extensions.get( 'WEBGL_compressed_texture_pvrtc' )."), this.extensions.get("WEBGL_compressed_texture_pvrtc");
  };
  De.prototype.supportsBlendMinMax = function() {
    return console.warn("THREE.WebGLRenderer: .supportsBlendMinMax() is now .extensions.get( 'EXT_blend_minmax' )."), this.extensions.get("EXT_blend_minmax");
  };
  De.prototype.supportsVertexTextures = function() {
    return console.warn("THREE.WebGLRenderer: .supportsVertexTextures() is now .capabilities.vertexTextures."), this.capabilities.vertexTextures;
  };
  De.prototype.supportsInstancedArrays = function() {
    return console.warn("THREE.WebGLRenderer: .supportsInstancedArrays() is now .extensions.get( 'ANGLE_instanced_arrays' )."), this.extensions.get("ANGLE_instanced_arrays");
  };
  De.prototype.enableScissorTest = function(r) {
    console.warn("THREE.WebGLRenderer: .enableScissorTest() is now .setScissorTest()."), this.setScissorTest(r);
  };
  De.prototype.initMaterial = function() {
    console.warn("THREE.WebGLRenderer: .initMaterial() has been removed.");
  };
  De.prototype.addPrePlugin = function() {
    console.warn("THREE.WebGLRenderer: .addPrePlugin() has been removed.");
  };
  De.prototype.addPostPlugin = function() {
    console.warn("THREE.WebGLRenderer: .addPostPlugin() has been removed.");
  };
  De.prototype.updateShadowMap = function() {
    console.warn("THREE.WebGLRenderer: .updateShadowMap() has been removed.");
  };
  De.prototype.setFaceCulling = function() {
    console.warn("THREE.WebGLRenderer: .setFaceCulling() has been removed.");
  };
  De.prototype.allocTextureUnit = function() {
    console.warn("THREE.WebGLRenderer: .allocTextureUnit() has been removed.");
  };
  De.prototype.setTexture = function() {
    console.warn("THREE.WebGLRenderer: .setTexture() has been removed.");
  };
  De.prototype.setTexture2D = function() {
    console.warn("THREE.WebGLRenderer: .setTexture2D() has been removed.");
  };
  De.prototype.setTextureCube = function() {
    console.warn("THREE.WebGLRenderer: .setTextureCube() has been removed.");
  };
  De.prototype.getActiveMipMapLevel = function() {
    return console.warn("THREE.WebGLRenderer: .getActiveMipMapLevel() is now .getActiveMipmapLevel()."), this.getActiveMipmapLevel();
  };
  Object.defineProperties(De.prototype, {
    shadowMapEnabled: {
      get: function() {
        return this.shadowMap.enabled;
      },
      set: function(r) {
        console.warn("THREE.WebGLRenderer: .shadowMapEnabled is now .shadowMap.enabled."), this.shadowMap.enabled = r;
      }
    },
    shadowMapType: {
      get: function() {
        return this.shadowMap.type;
      },
      set: function(r) {
        console.warn("THREE.WebGLRenderer: .shadowMapType is now .shadowMap.type."), this.shadowMap.type = r;
      }
    },
    shadowMapCullFace: {
      get: function() {
        console.warn("THREE.WebGLRenderer: .shadowMapCullFace has been removed. Set Material.shadowSide instead.");
      },
      set: function() {
        console.warn("THREE.WebGLRenderer: .shadowMapCullFace has been removed. Set Material.shadowSide instead.");
      }
    },
    context: {
      get: function() {
        return console.warn("THREE.WebGLRenderer: .context has been removed. Use .getContext() instead."), this.getContext();
      }
    },
    vr: {
      get: function() {
        return console.warn("THREE.WebGLRenderer: .vr has been renamed to .xr"), this.xr;
      }
    },
    gammaInput: {
      get: function() {
        return console.warn("THREE.WebGLRenderer: .gammaInput has been removed. Set the encoding for textures via Texture.encoding instead."), false;
      },
      set: function() {
        console.warn("THREE.WebGLRenderer: .gammaInput has been removed. Set the encoding for textures via Texture.encoding instead.");
      }
    },
    gammaOutput: {
      get: function() {
        return console.warn("THREE.WebGLRenderer: .gammaOutput has been removed. Set WebGLRenderer.outputEncoding instead."), false;
      },
      set: function(r) {
        console.warn("THREE.WebGLRenderer: .gammaOutput has been removed. Set WebGLRenderer.outputEncoding instead."), this.outputEncoding = r === true ? Qi : si;
      }
    },
    toneMappingWhitePoint: {
      get: function() {
        return console.warn("THREE.WebGLRenderer: .toneMappingWhitePoint has been removed."), 1;
      },
      set: function() {
        console.warn("THREE.WebGLRenderer: .toneMappingWhitePoint has been removed.");
      }
    }
  });
  Object.defineProperties(fc.prototype, {
    cullFace: {
      get: function() {
        console.warn("THREE.WebGLRenderer: .shadowMap.cullFace has been removed. Set Material.shadowSide instead.");
      },
      set: function() {
        console.warn("THREE.WebGLRenderer: .shadowMap.cullFace has been removed. Set Material.shadowSide instead.");
      }
    },
    renderReverseSided: {
      get: function() {
        console.warn("THREE.WebGLRenderer: .shadowMap.renderReverseSided has been removed. Set Material.shadowSide instead.");
      },
      set: function() {
        console.warn("THREE.WebGLRenderer: .shadowMap.renderReverseSided has been removed. Set Material.shadowSide instead.");
      }
    },
    renderSingleSided: {
      get: function() {
        console.warn("THREE.WebGLRenderer: .shadowMap.renderSingleSided has been removed. Set Material.shadowSide instead.");
      },
      set: function() {
        console.warn("THREE.WebGLRenderer: .shadowMap.renderSingleSided has been removed. Set Material.shadowSide instead.");
      }
    }
  });
  Object.defineProperties(Gt.prototype, {
    wrapS: {
      get: function() {
        return console.warn("THREE.WebGLRenderTarget: .wrapS is now .texture.wrapS."), this.texture.wrapS;
      },
      set: function(r) {
        console.warn("THREE.WebGLRenderTarget: .wrapS is now .texture.wrapS."), this.texture.wrapS = r;
      }
    },
    wrapT: {
      get: function() {
        return console.warn("THREE.WebGLRenderTarget: .wrapT is now .texture.wrapT."), this.texture.wrapT;
      },
      set: function(r) {
        console.warn("THREE.WebGLRenderTarget: .wrapT is now .texture.wrapT."), this.texture.wrapT = r;
      }
    },
    magFilter: {
      get: function() {
        return console.warn("THREE.WebGLRenderTarget: .magFilter is now .texture.magFilter."), this.texture.magFilter;
      },
      set: function(r) {
        console.warn("THREE.WebGLRenderTarget: .magFilter is now .texture.magFilter."), this.texture.magFilter = r;
      }
    },
    minFilter: {
      get: function() {
        return console.warn("THREE.WebGLRenderTarget: .minFilter is now .texture.minFilter."), this.texture.minFilter;
      },
      set: function(r) {
        console.warn("THREE.WebGLRenderTarget: .minFilter is now .texture.minFilter."), this.texture.minFilter = r;
      }
    },
    anisotropy: {
      get: function() {
        return console.warn("THREE.WebGLRenderTarget: .anisotropy is now .texture.anisotropy."), this.texture.anisotropy;
      },
      set: function(r) {
        console.warn("THREE.WebGLRenderTarget: .anisotropy is now .texture.anisotropy."), this.texture.anisotropy = r;
      }
    },
    offset: {
      get: function() {
        return console.warn("THREE.WebGLRenderTarget: .offset is now .texture.offset."), this.texture.offset;
      },
      set: function(r) {
        console.warn("THREE.WebGLRenderTarget: .offset is now .texture.offset."), this.texture.offset = r;
      }
    },
    repeat: {
      get: function() {
        return console.warn("THREE.WebGLRenderTarget: .repeat is now .texture.repeat."), this.texture.repeat;
      },
      set: function(r) {
        console.warn("THREE.WebGLRenderTarget: .repeat is now .texture.repeat."), this.texture.repeat = r;
      }
    },
    format: {
      get: function() {
        return console.warn("THREE.WebGLRenderTarget: .format is now .texture.format."), this.texture.format;
      },
      set: function(r) {
        console.warn("THREE.WebGLRenderTarget: .format is now .texture.format."), this.texture.format = r;
      }
    },
    type: {
      get: function() {
        return console.warn("THREE.WebGLRenderTarget: .type is now .texture.type."), this.texture.type;
      },
      set: function(r) {
        console.warn("THREE.WebGLRenderTarget: .type is now .texture.type."), this.texture.type = r;
      }
    },
    generateMipmaps: {
      get: function() {
        return console.warn("THREE.WebGLRenderTarget: .generateMipmaps is now .texture.generateMipmaps."), this.texture.generateMipmaps;
      },
      set: function(r) {
        console.warn("THREE.WebGLRenderTarget: .generateMipmaps is now .texture.generateMipmaps."), this.texture.generateMipmaps = r;
      }
    }
  });
  Zo.prototype.load = function(r) {
    console.warn("THREE.Audio: .load has been deprecated. Use THREE.AudioLoader instead.");
    let e = this;
    return new qo().load(r, function(n) {
      e.setBuffer(n);
    }), this;
  };
  Jo.prototype.getData = function() {
    return console.warn("THREE.AudioAnalyser: .getData() is now .getFrequencyData()."), this.getFrequencyData();
  };
  Di.prototype.updateCubeMap = function(r, e) {
    return console.warn("THREE.CubeCamera: .updateCubeMap() is now .update()."), this.update(r, e);
  };
  Di.prototype.clear = function(r, e, t, n) {
    return console.warn("THREE.CubeCamera: .clear() is now .renderTarget.clear()."), this.renderTarget.clear(r, e, t, n);
  };
  nn.crossOrigin = void 0;
  nn.loadTexture = function(r, e, t, n) {
    console.warn("THREE.ImageUtils.loadTexture has been deprecated. Use THREE.TextureLoader() instead.");
    let i = new Wi();
    i.setCrossOrigin(this.crossOrigin);
    let s = i.load(r, t, void 0, n);
    return e && (s.mapping = e), s;
  };
  nn.loadTextureCube = function(r, e, t, n) {
    console.warn("THREE.ImageUtils.loadTextureCube has been deprecated. Use THREE.CubeTextureLoader() instead.");
    let i = new Io();
    i.setCrossOrigin(this.crossOrigin);
    let s = i.load(r, t, void 0, n);
    return e && (s.mapping = e), s;
  };
  nn.loadCompressedTexture = function() {
    console.error("THREE.ImageUtils.loadCompressedTexture has been removed. Use THREE.DDSLoader instead.");
  };
  nn.loadCompressedTextureCube = function() {
    console.error("THREE.ImageUtils.loadCompressedTextureCube has been removed. Use THREE.DDSLoader instead.");
  };
  typeof __THREE_DEVTOOLS__ < "u" && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register", { detail: {
    revision: "128"
  } }));
  typeof window < "u" && (window.__THREE__ ? console.warn("WARNING: Multiple instances of Three.js being imported.") : window.__THREE__ = "128");
  window.THREE = { AdditiveBlending: Pr, CanvasTexture: Oi, CircleGeometry: jr, ClampToEdgeWrapping: mt, Color: oe, DirectionalLight: ji, DoubleSide: ri, ExtrudeGeometry: on, Group: Ht, HemisphereLight: Zi, Mesh: at, MeshBasicMaterial: yn, MeshDepthMaterial: jn, MeshPhysicalMaterial: Vi, MeshStandardMaterial: Qn, PCFSoftShadowMap: ca, PerspectiveCamera: et, PlaneGeometry: Fi, Quaternion: Je, RGBADepthPacking: xa, Raycaster: hs, RepeatWrapping: Li, Scene: $n, Shape: Ct, ShapeGeometry: ki, TextureLoader: Wi, Vector2: X, Vector3: b, WebGLRenderer: De, sRGBEncoding: Qi, Cache: cn };
})();
