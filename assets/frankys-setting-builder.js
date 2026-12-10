/* ==========================================================================
   FRANKY'S (TLF) P1 — Build Your Setting
   <setting-builder> reads the JSON in [data-builder-data] (built by
   sections/build-your-setting.liquid) and runs the flow:
   0 look (optional, loads every piece) → 1 shape → 2 colour → 3 how many settings
   → 4 complete the table → 5 add to cart.
   The same element will power the product-page block (P2).
   Cart: follows the theme's own add-to-cart (theme.js ProductForm) so the
   cart drawer opens and refreshes as normal.
   ========================================================================== */
(() => {
  if (window.customElements.get('setting-builder')) return;

  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const tpl = (s, vars) => s.replace(/\{(\w+)\}/g, (_, k) => (vars[k] ?? ''));
  const imgUrl = (src, width) => {
    try {
      const url = new URL(src, window.location.href);
      url.searchParams.set('width', width);
      return url.toString();
    } catch (e) { return src; }
  };
  const root = () => (window.Shopify && window.Shopify.routes && window.Shopify.routes.root) || '/';

  function formatMoney(cents, format) {
    const plain = String(format || '${{amount}}').replace(/<[^>]*>/g, '');
    const fmt = (value, decimals, thousands, decimal) => {
      const parts = (value / 100).toFixed(decimals).split('.');
      parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, thousands);
      return parts.join(decimal);
    };
    return plain.replace(/\{\{\s*(\w+)\s*\}\}/, (_, key) => {
      switch (key) {
        case 'amount_no_decimals': return fmt(cents, 0, ',', '.');
        case 'amount_with_comma_separator': return fmt(cents, 2, '.', ',');
        case 'amount_no_decimals_with_comma_separator': return fmt(cents, 0, '.', ',');
        default: return fmt(cents, 2, ',', '.');
      }
    });
  }

  class SettingBuilder extends HTMLElement {
    // Unit table square → stage (÷ stage width), fitted to the four table corners of the hero photo (7 Dec 2026)
    static TABLE_H = [[1.58017, 0.37924, 0.08649], [0.0876, 0.69195, 0.04325], [0.66667, 0, 1]];
    // FRANKY'S (TLF) P1 (9 Dec 2026, Eliza): the Be inspired table with the products taken out (Higgsfield Seedream edit
    // of the Long Lunch photo, Files: frankys-builder-table-empty-a.png). Unit square → stage (÷ stage width): u along
    // the back edge away from the table's end, v from the back edge to the front edge where the diner sits.
    static PHOTO_H = [[0.85221, -0.06603, 0.06901], [0, 0.51714, 0.28255], [0, -0.14723, 1]]; // oak table photo (square, table top corners fitted 9 Dec 2026)

    connectedCallback() {
      const dataEl = this.querySelector('[data-builder-data]');
      try {
        this.data = JSON.parse(dataEl.textContent);
      } catch (error) {
        console.error('[setting-builder] Could not read builder data', error);
        return;
      }

      this.uid = this.dataset.sectionId || Math.random().toString(36).slice(2, 8);
      this.strings = this.data.strings;
      this.ranges = new Map(this.data.ranges.map((r) => [r.key, r]));
      this.looks = new Map((this.data.looks || []).map((l) => [l.key, l]));
      // Every coaster the builder knows about — a look can pair one range's placemats with another's coasters.
      this.coasters = [];
      [...this.data.ranges.map((r) => r.coaster), ...(this.data.looks || []).map((l) => l.coaster && l.coaster.product)]
        .forEach((p) => { if (p && !this.coasters.some((c) => c.id === p.id)) this.coasters.push(p); });
      this.activeLook = null;
      this.cartSubtotal = 0;
      // Which folding step (shape / colour / settings) is open; null = all folded (Sheet Society style, 18 Nov 2026).
      this.openExtra = null; // which piece has its options open: 'placemat', 'coaster' or an add-on key; null = just the row (Eliza, 18 Nov 2026)
      this.state = {
        range: null,
        colour: null,
        settings: this.data.defaultSettings || 4,
        customSettings: false,
        // FRANKY'S (TLF) P1 (10 Dec 2026, Eliza): each piece can have its own count (8 placemats, 6 coasters).
        // Key = 'coaster' or an add-on key; missing = follows "How many settings".
        counts: {},
        coaster: { on: false, colour: null, touched: false, product: null }, // ticked by default once a shape is picked (setRange)
        addons: {}
      };
      this.data.addons.forEach((a) => {
        this.state.addons[a.key] = { on: !!a.on, product: 0, colour: null, touched: false };
      });

      this.$ = (sel) => this.querySelector(sel);
      this.$$ = (sel) => Array.from(this.querySelectorAll(sel));

      this.bindEvents();
      this.readUrl();
      this.renderAll();
      this.fetchCart();
      this.setupStickyBar();
    }

    /* ---------- data helpers ---------- */
    get range() { return this.ranges.get(this.state.range) || null; }

    variantFor(product, key) {
      return product ? product.variants.find((v) => v.key === key) || null : null;
    }

    pickColour(product, preferredKey) {
      const preferred = this.variantFor(product, preferredKey);
      if (preferred && preferred.available) return preferred.key;
      const available = product.variants.filter((v) => v.available);
      // FRANKY'S (TLF) P1 (10 Dec 2026, Eliza): when the wanted colour is sold out or not made in this piece,
      // take the nearest available swatch colour (a sold-out Dark Green look used to jump to Light Blue).
      const want = preferredKey && this.rgb(this.swatchFor(preferredKey));
      if (want && available.length) {
        let best = null; let bestD = Infinity;
        // Same colour family first (Dark Green → Sage Green, not Black), then nearest by swatch.
        const words = preferredKey.split('-');
        const family = available.filter((v) => v.key.split('-').some((w) => words.includes(w)));
        (family.length ? family : available).forEach((v) => {
          const c = this.rgb((product.swatches && product.swatches[v.colour]) || this.swatchFor(v.key));
          if (!c) return;
          const d = (c[0] - want[0]) ** 2 + (c[1] - want[1]) ** 2 + (c[2] - want[2]) ** 2;
          if (d < bestD) { bestD = d; best = v; }
        });
        if (best) return best.key;
      }
      return (available[0] || product.variants[0]).key;
    }

    // Swatch colour for a colour key, from any product the builder knows.
    swatchFor(key) {
      if (!this.swatchByKey) {
        this.swatchByKey = {};
        const all = [...this.data.ranges.map((r) => r.placemat), ...this.coasters, ...this.data.addons.flatMap((a) => a.products)];
        all.forEach((p) => p && p.variants.forEach((v) => {
          const sw = p.swatches && p.swatches[v.colour];
          if (sw && !this.swatchByKey[v.key]) this.swatchByKey[v.key] = sw;
        }));
      }
      return this.swatchByKey[key] || (key ? key.replace(/-/g, '') : '');
    }

    // Any CSS colour → [r, g, b]; null for gradients/images/unknown names.
    rgb(css) {
      if (!css || /gradient|url\(/.test(css)) return null;
      this.colourCtx = this.colourCtx || document.createElement('canvas').getContext('2d');
      const ctx = this.colourCtx;
      ctx.fillStyle = '#010203';
      ctx.fillStyle = css;
      const out = ctx.fillStyle;
      if (out === '#010203' && css.trim().toLowerCase() !== '#010203') return null;
      const m = /^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})/i.exec(out);
      if (m) return [parseInt(m[1], 16), parseInt(m[2], 16), parseInt(m[3], 16)];
      const r = /rgba?\((\d+),\s*(\d+),\s*(\d+)/.exec(out);
      return r ? [Number(r[1]), Number(r[2]), Number(r[3])] : null;
    }

    covers(product) {
      return product.covers === null || product.covers === undefined ? 1 : Number(product.covers);
    }

    qtyFor(product, count = this.state.settings) {
      const covers = this.covers(product);
      if (covers <= 0) return 1;
      return Math.ceil(count / covers);
    }

    // How many settings a piece covers: its own count if the shopper changed it, else the number of settings.
    countFor(key) {
      const c = this.state.counts[key];
      return c == null ? this.state.settings : c;
    }

    setCount(key, n) {
      const max = this.data.maxSettings || 16;
      const value = Math.min(Math.max(parseInt(n, 10) || 1, 1), max);
      if (value === this.state.settings) delete this.state.counts[key];
      else this.state.counts[key] = value;
    }

    // The coaster in use: a look's override, else the range's own coaster.
    // Any coaster the builder knows can go with any placemat (Eliza, 18 Nov 2026): the range's own first,
    // then every other range's. A range with no coaster of its own still gets the row, unticked.
    coasterProduct() {
      return this.state.coaster.product || (this.range && this.range.coaster) || this.coasters[0] || null;
    }

    coasterOptions() {
      const own = this.range && this.range.coaster;
      return [...(own ? [own] : []), ...this.coasters.filter((p) => !own || p.id !== own.id)];
    }

    setCoasterProduct(product) {
      const own = this.range && this.range.coaster;
      this.state.coaster.product = own && product && own.id === product.id ? null : product;
    }

    addonProduct(addon) {
      const s = this.state.addons[addon.key];
      return addon.products[s.product] || addon.products[0] || null;
    }

    lines() {
      // Any piece can be the starting point (Eliza, 18 Nov 2026): placemats are a line only once shape + colour
      // are picked; coasters and add-ons count on their own.
      const range = this.range;
      const out = [];
      const placematVariant = range && this.state.colour ? this.variantFor(range.placemat, this.state.colour) : null;
      if (placematVariant) out.push({ product: range.placemat, variant: placematVariant, qty: this.qtyFor(range.placemat), count: this.state.settings, role: 'placemat' }); // sets of 4 round up (Madrid, Messina…)

      const coaster = this.coasterProduct();
      if (coaster && this.state.coaster.on) {
        const v = this.variantFor(coaster, this.state.coaster.colour);
        const count = this.countFor('coaster');
        if (v) out.push({ product: coaster, variant: v, qty: count, count, role: 'coaster' });
      }

      this.data.addons.forEach((addon) => {
        const s = this.state.addons[addon.key];
        const product = this.addonProduct(addon);
        if (!s.on || !product) return;
        const v = this.variantFor(product, s.colour);
        const count = this.covers(product) > 0 ? this.countFor(addon.key) : 0; // 0 = one per table (tablecloth)
        if (v) out.push({ product, variant: v, qty: this.qtyFor(product, count || this.state.settings), count, role: addon.key });
      });
      return out;
    }

    settingName() {
      const range = this.range;
      const placematVariant = range && this.variantFor(range.placemat, this.state.colour);
      if (!range || !placematVariant) return '';
      return tpl(this.strings.settingName, { range: range.name, colour: placematVariant.colour, count: this.state.settings });
    }

    money(cents) { return formatMoney(cents, this.data.moneyFormat); }

    /* ---------- state changes ---------- */
    setRange(key, { silent = false } = {}) {
      if (!this.ranges.has(key)) return;
      const firstPick = this.state.range === null;
      const keepCoaster = this.state.coaster.on ? this.coasterProduct() : null;
      this.state.range = key;
      const range = this.range;
      const current = this.variantFor(range.placemat, this.state.colour);
      // Not made (or sold out) in the new shape: keep the nearest colour rather than dropping the placemat (10 Dec 2026).
      if (!current || !current.available) this.state.colour = this.state.colour ? this.pickColour(range.placemat, this.state.colour) : null;
      // FRANKY'S (TLF) P1 (10 Dec 2026, Eliza): a coaster the shopper has ticked stays exactly as chosen
      // (same coaster, same colour) when the placemat shape changes; it used to switch to the new range's own.
      if (this.state.coaster.on) {
        this.state.coaster.product = keepCoaster;
      } else {
        this.state.coaster.product = null;
        this.state.coaster.touched = false;
        if (firstPick && range.coaster) this.state.coaster.on = !!this.data.coastersOnByDefault;
      }
      if (this.state.colour) this.syncExtraColours();
      // Sets-of-4 placemats: the number of settings goes up to a whole number of sets
      if (this.state.settings % this.setSize()) this.setSettings(this.state.settings);
      if (!silent) this.track(firstPick ? 'builder_start' : 'builder_step', { step: 'shape', range: key });
    }

    setColour(key, { silent = false } = {}) {
      const range = this.range;
      const v = range && this.variantFor(range.placemat, key);
      if (!v || !v.available) return;
      this.state.colour = key;
      this.syncExtraColours();
      if (!silent) { this.track('builder_step', { step: 'colour', range: this.state.range, colour: key }); }
    }

    setSettings(n, { custom } = {}) {
      const max = this.data.maxSettings || 16;
      const set = this.setSize();
      // FRANKY'S (TLF) P1 (10 Dec 2026, Eliza): placemats sold in sets of 4 only come in whole sets (4, 8, 12...)
      const value = Math.min(Math.ceil(Math.max(parseInt(n, 10) || 1, 1) / set) * set, Math.max(set, Math.floor(max / set) * set));
      this.state.settings = value;
      this.state.counts = {}; // a new number of settings resets every piece to it
      // Custom mode sticks until a preset count is picked; links/presets use custom only for counts not on offer.
      this.state.customSettings = custom ?? !this.settingsOptions().includes(value);
    }

    // How many settings one pack of the chosen placemat covers (4 for sets of 4; 1 when sold singly).
    setSize() {
      const range = this.range;
      const c = range ? this.covers(range.placemat) : 1;
      return c > 1 ? c : 1;
    }

    // The count pills: the section's own counts (4, 6, 8), or 1, 2, 3 sets when the placemat comes in sets.
    settingsOptions() {
      const inputs = this.$$('[data-settings-input]').filter((i) => i.value !== 'custom');
      inputs.forEach((i) => { if (!i.dataset.base) i.dataset.base = i.value; });
      const set = this.setSize();
      return inputs.map((i, k) => (set > 1 ? set * (k + 1) : Number(i.dataset.base)));
    }

    // Coasters and add-ons follow the placemat colour until the shopper changes them by hand.
    syncExtraColours(resetTouched = false) {
      const range = this.range;
      const coaster = this.coasterProduct();
      // FRANKY'S (TLF) P1 (10 Dec 2026, Eliza): only pieces not yet ticked follow the placemat colour, so that
      // they start in a matching colour when ticked; anything already on the table keeps its colour.
      if (coaster && (resetTouched || !(this.state.coaster.on && this.state.coaster.colour))) {
        this.state.coaster.colour = this.pickColour(coaster, this.state.colour);
        this.state.coaster.touched = false;
      }
      this.data.addons.forEach((addon) => {
        const s = this.state.addons[addon.key];
        const product = this.addonProduct(addon);
        if (!product) return;
        if (resetTouched || !s.on || !s.colour) {
          s.colour = this.pickColour(product, this.state.colour);
          s.touched = false;
        }
      });
    }

    /* ---------- URL (shareable + prefill from PDPs / Klaviyo) ---------- */
    readUrl() {
      const params = new URLSearchParams(window.location.search);
      this.source = params.get('source') || (document.referrer ? 'referral' : 'direct');
      const range = params.get('range');
      const colour = params.get('colour') || params.get('color');
      const settings = params.get('settings');
      if (settings) this.setSettings(settings);
      if (range && this.ranges.has(range)) {
        this.setRange(range, { silent: true });
        if (colour) this.setColour(colour, { silent: true });
        this.openExtra = 'placemat';
      }
      if (params.get('coaster') || params.get('add')) this.applyPieces({ coaster: params.get('coaster'), add: params.get('add') });
      // qty=coaster.6,napkins.8 : pieces whose count differs from the number of settings
      (params.get('qty') || '').split(',').forEach((token) => {
        const [key, n] = token.split('.');
        if (key && n && (key === 'coaster' || this.state.addons[key])) this.setCount(key, n);
      });
      if (this.range || params.get('add') || params.get('coaster')) this.track('builder_prefill_source', { source: this.source, range, colour: this.state.colour });
    }

    // coaster = "<handle>.<colour>" or "none"; add = "<handle>.<colour>,<handle>.<colour>"
    applyPieces({ coaster, add }) {
      const split = (token) => { const [handle, colour] = token.split('.'); return { handle, colour }; };
      if (coaster === 'none') {
        this.state.coaster.on = false;
      } else if (coaster) {
        const { handle, colour } = split(coaster);
        const product = this.coasters.find((p) => p.handle === handle);
        if (product) {
          this.setCoasterProduct(product);
          this.state.coaster.on = true;
          this.state.coaster.colour = this.pickColour(product, colour);
          this.state.coaster.touched = true;
        }
      }
      if (add === null || add === undefined) return;
      this.resetAddons();
      add.split(',').filter(Boolean).forEach((token) => {
        const { handle, colour } = split(token);
        this.turnOnPiece((p) => p.handle === handle, colour);
      });
    }

    resetAddons() {
      this.data.addons.forEach((addon) => {
        const s = this.state.addons[addon.key];
        s.on = false; s.product = 0; s.touched = false;
        s.colour = this.pickColour(this.addonProduct(addon), this.state.colour);
      });
    }

    turnOnPiece(match, colour) {
      const addon = this.data.addons.find((a) => a.products.some(match));
      if (!addon) { console.warn('[setting-builder] Look piece is not in any "Complete the table" block'); return; }
      const s = this.state.addons[addon.key];
      s.on = true;
      s.product = addon.products.findIndex(match);
      s.colour = this.pickColour(addon.products[s.product], colour);
      s.touched = true;
    }

    /* ---------- looks ("Be inspired") ---------- */
    loadLook(key) {
      const look = this.looks.get(key);
      const range = look && this.data.ranges.find((r) => r.placemat.id === look.placemat);
      if (!range) return;

      this.setSettings(look.settings || this.data.defaultSettings);
      this.setRange(range.key, { silent: true });
      this.state.colour = null;
      this.setColour(look.colour, { silent: true });
      if (!this.state.colour) this.setColour(this.pickColour(range.placemat, look.colour), { silent: true });

      if (look.coaster) {
        this.setCoasterProduct(look.coaster.product);
        this.state.coaster.on = true;
        this.state.coaster.colour = this.pickColour(look.coaster.product, look.coaster.colour);
        this.state.coaster.touched = true;
      } else {
        this.state.coaster.on = false;
      }

      this.resetAddons();
      look.pieces.forEach((piece) => this.turnOnPiece((p) => p.id === piece.product, piece.colour));

      this.activeLook = key;
      this.openExtra = 'placemat';
      this.track('builder_start', { source: 'look', look: look.title });
      this.renderAll({ colours: true, extras: true });
      const status = this.$('[data-look-status]');
      if (status) status.textContent = tpl(this.strings.lookLoaded, { look: look.title });
    }

    // Back to a blank builder: no shape, colour or pieces.
    resetBuilder() {
      this.activeLook = null;
      this.state.range = null;
      this.state.colour = null;
      this.state.settings = this.data.defaultSettings || 4;
      this.state.customSettings = false;
      this.state.counts = {};
      this.state.coaster = { on: false, colour: null, touched: false, product: null };
      this.data.addons.forEach((a) => {
        this.state.addons[a.key] = { on: !!a.on, product: 0, colour: null, touched: false };
      });
      this.openExtra = null;
      this.track('builder_step', { step: 'reset' });
      this.renderAll({ colours: true, extras: true });
      const status = this.$('[data-look-status]');
      if (status) status.textContent = this.strings.cleared;
      this.$('.sb__presets, [data-step="shape"]')?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }

    clearLook() {
      if (!this.activeLook) return;
      this.activeLook = null;
      const status = this.$('[data-look-status]');
      if (status) status.textContent = '';
    }

    writeUrl() {
      const url = new URL(window.location.href);
      const set = (k, v) => (v ? url.searchParams.set(k, v) : url.searchParams.delete(k));
      set('range', this.state.range);
      set('colour', this.state.colour);
      set('settings', this.state.range ? String(this.state.settings) : null);
      const ready = this.state.range && this.state.colour;
      const coaster = this.coasterProduct();
      if (this.state.coaster.on && coaster) set('coaster', `${coaster.handle}.${this.state.coaster.colour}`);
      else set('coaster', ready && coaster ? 'none' : null);
      const add = this.data.addons
        .filter((a) => this.state.addons[a.key].on && this.addonProduct(a))
        .map((a) => `${this.addonProduct(a).handle}.${this.state.addons[a.key].colour}`);
      if (ready || add.length) url.searchParams.set('add', add.join(',')); else url.searchParams.delete('add');
      set('qty', Object.entries(this.state.counts).map(([k, n]) => `${k}.${n}`).join(','));
      window.history.replaceState(window.history.state, '', url.toString());
    }

    /* ---------- events ---------- */
    bindEvents() {
      this.addEventListener('change', (event) => {
        const t = event.target;
        this.clearLook();
        if (t.matches('[data-range-input]')) {
          this.setRange(t.value);
          this.renderAll({ colours: true, extras: true });
          this.$('[data-step="colour"]')?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        } else if (t.matches('[data-colour-input]')) {
          this.setColour(t.value);
          this.renderAll({ extras: true });
        } else if (t.matches('[data-settings-input]')) {
          const custom = this.$('[data-settings-custom]');
          if (t.value === 'custom') {
            if (custom) { custom.hidden = false; this.setSettings(custom.value, { custom: true }); custom.focus(); custom.select(); }
          } else {
            if (custom) custom.hidden = true;
            this.setSettings(t.value, { custom: false });
          }
          this.track('builder_step', { step: 'settings', settings: this.state.settings });
          this.renderAll({ extras: true });
        } else if (t.matches('[data-extra-product]') && t.dataset.extraProduct === 'coaster') {
          const product = this.coasterOptions()[Number(t.value)];
          this.setCoasterProduct(product);
          this.state.coaster.colour = this.pickColour(product, this.state.coaster.colour || this.state.colour);
          this.renderAll({ extras: true });
        } else if (t.matches('[data-extra-product]')) {
          const addon = this.data.addons.find((a) => a.key === t.dataset.extraProduct);
          const s = this.state.addons[addon.key];
          s.product = Number(t.value);
          s.colour = this.pickColour(this.addonProduct(addon), s.colour || this.state.colour);
          this.renderAll({ extras: true });
        } else if (t.matches('[data-extra-colour]')) {
          const key = t.dataset.extraColour;
          const s = key === 'coaster' ? this.state.coaster : this.state.addons[key];
          s.colour = t.value;
          s.touched = true;
          this.renderAll({ extras: true });
        }
      });

      this.addEventListener('input', (event) => {
        if (event.target.matches('[data-settings-custom]')) {
          if (event.target.value === '') return; // let the shopper clear the box while typing
          this.clearLook();
          this.setSettings(event.target.value, { custom: true });
          this.renderAll({ extras: true });
        }
      });

      this.bindPan();
      this.bindScrollNav();

      this.addEventListener('click', (event) => {
        const atc = event.target.closest('[data-add-to-cart]');
        const look = event.target.closest('[data-look]');
        if (atc) this.addSetting();
        if (look) {
          // Tapping the selected look again clears the whole look.
          if (look.dataset.look === this.activeLook) this.resetBuilder();
          else this.loadLook(look.dataset.look);
        }
        if (event.target.closest('[data-reset]')) this.resetBuilder();
        const step = event.target.closest('[data-count-step]');
        if (step) {
          const key = step.dataset.countStep;
          this.clearLook();
          this.setCount(key, this.countFor(key) + Number(step.dataset.dir));
          this.track('builder_step', { step: 'quantity', item: key, count: this.countFor(key) });
          this.renderAll({ extras: true });
          this.$(`[data-count-step="${key}"][data-dir="${step.dataset.dir}"]`)?.focus();
          return;
        }
        const zoom = event.target.closest('[data-zoom]');
        if (zoom) {
          // FRANKY'S (TLF) P1 (9 Dec 2026, Eliza): zoom in on the front setting, and back out to the whole table
          const on = zoom.getAttribute('aria-pressed') !== 'true';
          zoom.setAttribute('aria-pressed', String(on));
          zoom.textContent = on ? zoom.dataset.zoomOut : zoom.dataset.zoomIn;
          const stage = this.$('.sb__stage');
          stage.classList.toggle('sb__stage--zoom', on);
          stage.style.removeProperty('--pan-x'); stage.style.removeProperty('--pan-y');
        }
        const tile = event.target.closest('[data-type]');
        const remove = event.target.closest('[data-type-remove]');
        if (tile || remove) {
          const key = tile ? tile.dataset.type : remove.dataset.typeRemove;
          if (key === 'placemat') {
            const opening = this.openExtra !== 'placemat';
            this.openExtra = opening ? 'placemat' : null;
            // Tapping Placemats with nothing chosen picks the first shape in its first colour straight away, so the
            // flat lay replaces the lifestyle photo and the colour/count steps are live (Eliza, 7 Dec 2026).
            if (opening && !this.state.range) {
              const first = this.ranges.keys().next().value;
              this.setRange(first);
              if (!this.state.colour) this.setColour(this.pickColour(this.range.placemat, null), { silent: true });
              this.renderAll({ colours: true, extras: true });
              return;
            }
            this.renderExtras();
            return;
          }
          const s = key === 'coaster' ? this.state.coaster : this.state.addons[key];
          this.clearLook();
          if (remove || (s.on && this.openExtra === key)) { s.on = false; this.openExtra = null; }
          else { s.on = true; this.openExtra = key; }
          this.track('builder_step', { step: 'extras', item: key, on: s.on });
          this.renderAll({ extras: true });
        }
      });
    }

    // FRANKY'S (TLF) P1 (10 Dec 2026, Eliza): arrows under the shape row for desktop (no swipe). They show only when
    // the row overflows; each tap moves about a row's width, and an arrow fades at its end.
    bindScrollNav() {
      this.$$('[data-scroll-nav]').forEach((nav) => {
        const row = nav.previousElementSibling;
        if (!row) return;
        const update = () => {
          const max = row.scrollWidth - row.clientWidth;
          nav.hidden = max <= 2;
          nav.querySelector('[data-scroll-dir="-1"]').disabled = row.scrollLeft <= 2;
          nav.querySelector('[data-scroll-dir="1"]').disabled = row.scrollLeft >= max - 2;
        };
        nav.addEventListener('click', (e) => {
          const btn = e.target.closest('[data-scroll-dir]');
          if (btn) row.scrollBy({ left: Number(btn.dataset.scrollDir) * row.clientWidth * 0.8, behavior: 'smooth' });
        });
        row.addEventListener('scroll', update, { passive: true });
        if ('ResizeObserver' in window) new ResizeObserver(update).observe(row);
        update();
      });
    }

    // Drag the zoomed photo around (Eliza, 10 Dec 2026). Mouse, finger or pen; clamped so the photo always fills the
    // stage. The scene is scaled 2.2x about 50% / 58%, so it can move 60% of the width either way, 70% down, 50% up.
    bindPan() {
      const stage = this.$('.sb__stage');
      if (!stage) return;
      let start = null;
      stage.addEventListener('pointerdown', (e) => {
        if (!stage.classList.contains('sb__stage--zoom') || e.target.closest('button')) return;
        const cs = getComputedStyle(stage);
        start = { x: e.clientX, y: e.clientY, px: parseFloat(cs.getPropertyValue('--pan-x')) || 0, py: parseFloat(cs.getPropertyValue('--pan-y')) || 0 };
        e.preventDefault();
        stage.setPointerCapture(e.pointerId);
        stage.classList.add('sb__stage--dragging');
      });
      stage.addEventListener('pointermove', (e) => {
        if (!start) return;
        const { width: w, height: h } = stage.getBoundingClientRect();
        const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
        stage.style.setProperty('--pan-x', `${clamp(start.px + e.clientX - start.x, -0.6 * w, 0.6 * w).toFixed(1)}px`);
        stage.style.setProperty('--pan-y', `${clamp(start.py + e.clientY - start.y, -0.504 * h, 0.696 * h).toFixed(1)}px`);
      });
      const end = () => { start = null; stage.classList.remove('sb__stage--dragging'); };
      stage.addEventListener('pointerup', end);
      stage.addEventListener('pointercancel', end);
    }

    /* ---------- rendering ---------- */
    renderAll({ colours = true, extras = true } = {}) {
      const range = this.range;
      const hasColour = !!(range && this.state.colour);

      this.$$('[data-range-input]').forEach((input) => { input.checked = input.value === this.state.range; });
      this.$$('[data-look]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.look === this.activeLook)));
      this.$$('[data-reset]').forEach((b) => { b.hidden = !range; });
      this.$('[data-step="colour"]').disabled = !range;
      this.$('[data-step="settings"]').disabled = !hasColour;

      if (colours) this.renderColours();
      this.renderSettings();
      this.renderSteps();
      if (extras) this.withFocus(() => this.renderExtras());
      this.renderSummary();
      this.renderPreview();
      this.writeUrl();
    }

    // Re-rendering replaces inputs; put focus back on the same control.
    withFocus(fn) {
      const id = document.activeElement && this.contains(document.activeElement) ? document.activeElement.id : null;
      fn();
      if (id) document.getElementById(id)?.focus({ preventScroll: true });
    }

    swatchList(product, selectedKey, name, dataAttr, size = '') {
      return product.variants.map((v) => {
        const id = `${name}-${v.key}`;
        const bg = product.swatches[v.colour] || v.colour.toLowerCase();
        const label = v.available ? v.colour : `${v.colour}, ${this.strings.soldOut.toLowerCase()}`;
        return `<div class="sb__swatch ${size}">
          <input class="sr-only" type="radio" name="${esc(name)}" id="${esc(id)}" value="${esc(v.key)}" ${dataAttr}
            ${v.key === selectedKey ? 'checked' : ''} ${v.available ? '' : 'disabled'}>
          <label for="${esc(id)}" title="${esc(label)}" style="--swatch: ${esc(bg)}">
            <span class="sr-only">${esc(label)}</span>
          </label>
        </div>`;
      }).join('');
    }

    soldOutNote(product) {
      const soldOut = product.variants.filter((v) => !v.available);
      if (!soldOut.length) return '';
      const links = soldOut.map((v) => `<a class="link" href="${esc(product.url)}?variant=${v.id}">${esc(v.colour)}</a>`).join(', ');
      return `<p class="sb__hint text-xs text-subdued">${esc(this.strings.soldOut)}: ${links} — ${esc(this.strings.notify.toLowerCase())} on the product page.</p>`;
    }

    renderColours() {
      const list = this.$('[data-colour-list]');
      const range = this.range;
      if (!range) { list.innerHTML = ''; return; }
      list.innerHTML = `<div class="sb__swatch-row">${this.swatchList(range.placemat, this.state.colour, `sb-colour-${this.uid}`, 'data-colour-input')}</div>${this.soldOutNote(range.placemat)}`;
    }

    // Step headings: a tick and the pick once made (steps stay open, Eliza 18 Nov 2026).
    renderSteps() {
      const range = this.range;
      const variant = range && this.variantFor(range.placemat, this.state.colour);
      const steps = {
        shape: { done: !!range, value: range ? range.name : '' },
        colour: { done: !!variant, value: variant ? variant.colour : '' },
        settings: { done: !!variant, value: variant ? tpl(this.strings.settingsCount, { count: this.state.settings }) + (this.setSize() > 1 ? ` · ${tpl(this.state.settings / this.setSize() > 1 ? this.strings.sets : this.strings.oneSet, { count: this.state.settings / this.setSize() })}` : '') : '' }
      };
      Object.entries(steps).forEach(([key, step]) => {
        const el = this.$(`[data-step="${key}"]`);
        if (!el) return;
        el.classList.toggle('is-done', step.done);
        const value = el.querySelector('[data-step-value]');
        if (value) value.textContent = step.value ? `· ${step.value}` : '';
      });
    }

    renderSettings() {
      const inputs = this.$$('[data-settings-input]');
      const custom = this.$('[data-settings-custom]');
      // FRANKY'S (TLF) P1 (10 Dec 2026, Eliza): make sets of 4 obvious, pills read "8 / 2 sets"
      const set = this.setSize();
      const options = this.settingsOptions();
      inputs.filter((i) => i.value !== 'custom').forEach((input, k) => {
        input.value = String(options[k]);
        const label = this.querySelector(`label[for="${input.id}"]`);
        if (label) label.innerHTML = set > 1 ? `${options[k]}<span class="sb__count-sets">${esc(tpl(k ? this.strings.sets : this.strings.oneSet, { count: k + 1 }))}</span>` : String(options[k]);
      });
      if (custom) { custom.step = String(set); custom.min = String(set); }
      const note = this.$('[data-sets-note]');
      if (note) { note.hidden = set <= 1; note.textContent = set > 1 ? tpl(this.strings.setNote, { covers: set }) : ''; }
      const match = this.state.customSettings && custom ? null : inputs.find((i) => i.value === String(this.state.settings));
      if (match) {
        match.checked = true;
        if (custom) custom.hidden = true;
      } else {
        const customRadio = inputs.find((i) => i.value === 'custom');
        if (customRadio) customRadio.checked = true;
        if (custom) { custom.hidden = false; if (document.activeElement !== custom) custom.value = this.state.settings; }
      }
    }

    /* "Complete the table" as an icon row (Sheet Society "Choose products", Eliza 18 Nov 2026): one tile per
       item with its icon and a tick badge once it's in the setting; tapping a tile adds it and opens its options
       (shape pills + colours) underneath. Tapping an open, ticked tile removes it. */
    extraIcon(key, product) {
      // url() inside a custom property resolves against the stylesheet, so the mask URL must be absolute
      const abs = (u) => new URL(u, location.href).href;
      if ((key === 'coaster' || key === 'placemat') && product.shape) return `<span class="sb__type-icon" style="--icon:url('${esc(abs(product.shape))}')"></span>`;
      const addon = this.data.addons.find((a) => a.key === key);
      if (product.preview && addon && addon.role !== 'tablecloth') return `<span class="sb__type-icon" style="--icon:url('${esc(abs(product.preview))}')"></span>`;
      if (addon && addon.role === 'tablecloth') return '<span class="sb__type-icon sb__type-icon--cloth"></span>';
      // No product photos anywhere in the builder (Eliza, 7 Dec 2026): a plain tile stands in when there's no cut-out.
      return '<span class="sb__type-icon sb__type-icon--cloth"></span>';
    }

    typeTile({ key, label, product, state, disabled }) {
      const on = state.on;
      const open = this.openExtra === key;
      return `<button type="button" class="sb__type ${on ? 'is-on' : ''} ${open ? 'is-open' : ''}" data-type="${esc(key)}" aria-pressed="${on}" aria-expanded="${open}" ${disabled ? 'disabled' : ''}>
        ${this.extraIcon(key, product)}
        <span class="sb__type-name">${esc(label)}</span>
        <span class="sb__type-tick" aria-hidden="true"></span>
      </button>`;
    }

    typePanel({ key, label, product, state, products, productIndex }) {
      const perTable = this.covers(product) <= 0;
      const count = perTable ? 0 : this.countFor(key);
      const qty = this.qtyFor(product, count || this.state.settings);
      const variant = this.variantFor(product, state.colour);
      const max = this.data.maxSettings || 16;
      // FRANKY'S (TLF) P1 (10 Dec 2026, Eliza): its own count, starting at the number of settings
      const stepper = perTable ? '' : `<div class="sb__qty">
          <span class="sb__step-title" id="sb-qty-${this.uid}-${esc(key)}">${esc(this.strings.quantity)}</span>
          <div class="sb__qty-ctrl" role="group" aria-labelledby="sb-qty-${this.uid}-${esc(key)}">
            <button type="button" class="sb__qty-btn" data-count-step="${esc(key)}" data-dir="-1" aria-label="${esc(tpl(this.strings.fewer, { piece: label }))}" ${count <= 1 ? 'disabled' : ''}>−</button>
            <output class="sb__qty-value" aria-live="polite">${count}</output>
            <button type="button" class="sb__qty-btn" data-count-step="${esc(key)}" data-dir="1" aria-label="${esc(tpl(this.strings.more, { piece: label }))}" ${count >= max ? 'disabled' : ''}>+</button>
          </div>
        </div>`;
      // FRANKY'S (TLF) P1 (10 Dec 2026, Eliza): no helper notes (sets-of / per-table / colour-swap) under the pieces.
      const note = '';
      // FRANKY'S (TLF) P1 (10 Dec 2026, Eliza): coasters pick by shape icon, like the placemat shapes
      const abs = (u) => new URL(u, location.href).href;
      const iconPicker = products && products.length > 1 && products.every((p) => p.shape);
      const productPicker = iconPicker
        ? `<div class="sb__shapes" role="radiogroup" aria-label="${esc(label)}">${products.map((p, i) => {
            const id = `sb-xp-${this.uid}-${key}-${i}`;
            return `<div class="sb__shape"><input class="sr-only" type="radio" name="sb-xp-${this.uid}-${key}" id="${id}" value="${i}" data-extra-product="${esc(key)}" ${i === productIndex ? 'checked' : ''}><label for="${id}"><span class="sb__shape-icon" aria-hidden="true"><span class="sb__type-icon" style="--icon:url('${esc(abs(p.shape))}')"></span></span><span class="sb__shape-name">${esc(p.title.replace(/\s+coasters?$/i, ''))}</span><span class="sb__shape-tick" aria-hidden="true"></span></label></div>`;
          }).join('')}</div>`
        : products && products.length > 1
        ? `<div class="sb__pills" role="radiogroup" aria-label="${esc(label)}">${products.map((p, i) => {
            const id = `sb-xp-${this.uid}-${key}-${i}`;
            return `<span class="sb__pill"><input class="sr-only" type="radio" name="sb-xp-${this.uid}-${key}" id="${id}" value="${i}" data-extra-product="${esc(key)}" ${i === productIndex ? 'checked' : ''}><label for="${id}">${esc(p.title)}</label></span>`;
          }).join('')}</div>`
        : '';
      const pick = variant ? `${qty} × ${product.title} · ${this.money(variant.price * qty)}` : '';
      return `<div class="sb__type-panel">
        <div class="sb__type-panel-inner">
          <div class="sb__type-panel-head">
            <span class="sb__step-title">${esc(label)} <span class="sb__step-value text-subdued">${pick ? `· ${esc(pick)}` : ''}</span></span>
            <button type="button" class="link text-xs" data-type-remove="${esc(key)}">${esc(this.strings.remove)}</button>
          </div>
          ${productPicker}
          ${stepper}
        </div>
        <div class="sb__type-panel-inner">
          <span class="sb__step-title">${esc(this.strings.colour)}${variant ? ` <span class="sb__step-value text-subdued">· ${esc(variant.colour)}</span>` : ''}</span>
          <div class="sb__swatch-row">${this.swatchList(product, state.colour, `sb-xc-${this.uid}-${key}`, `data-extra-colour="${esc(key)}"`, 'sb__swatch--sm')}</div>
          ${note ? `<p class="sb__hint text-xs text-subdued">${esc(note)}</p>` : ''}
        </div>
      </div>`;
    }

    extraItems() {
      const range = this.range;
      const items = [];
      const coaster = this.coasterProduct();
      if (coaster) {
        if (!this.state.coaster.colour) this.state.coaster.colour = this.pickColour(coaster, this.state.colour);
        const options = this.coasterOptions();
        items.push({ key: 'coaster', label: this.strings.coasters, product: coaster, state: this.state.coaster, products: options, productIndex: options.findIndex((p) => p.id === coaster.id) });
      }
      this.data.addons.forEach((addon) => {
        const product = this.addonProduct(addon);
        if (!product) return;
        const s = this.state.addons[addon.key];
        if (!s.colour) s.colour = this.pickColour(product, this.state.colour);
        items.push({ key: addon.key, label: addon.label, product, state: s, products: addon.products, productIndex: s.product });
      });
      return items;
    }

    renderExtras() {
      const row = this.$('[data-types-row]');
      const list = this.$('[data-extras-list]');
      const placematPanel = this.$('[data-type-panel="placemat"]');
      const placemat = this.range ? this.range.placemat : (this.data.ranges[0] && this.data.ranges[0].placemat);
      const tiles = [{ key: 'placemat', label: this.strings.placemats, product: placemat || {}, state: { on: !!(this.range && this.state.colour) } }];
      const items = this.extraItems();
      items.forEach((i) => tiles.push(i));
      const open = items.find((i) => i.key === this.openExtra && i.state.on);
      if (!open && this.openExtra !== 'placemat') this.openExtra = null;
      if (row) row.innerHTML = tiles.map((t) => this.typeTile(t)).join('');
      if (placematPanel) placematPanel.hidden = this.openExtra !== 'placemat';
      list.innerHTML = open ? this.typePanel(open) : '';
    }

    renderSummary() {
      const lines = this.lines();
      const total = lines.reduce((sum, l) => sum + l.variant.price * l.qty, 0);
      const ready = lines.length > 0 && lines.every((l) => l.variant.available);
      const list = this.$('[data-summary-lines]');

      if (!lines.length) {
        list.innerHTML = `<li class="text-subdued">${esc(this.range ? this.strings.chooseColour : this.strings.chooseShape)}</li>`;
      } else {
        list.innerHTML = lines.map((l) => `<li class="sb__line ${l.variant.available ? '' : 'is-sold-out'}">
          <span>${l.qty} × ${esc(l.product.title)} <span class="text-subdued">· ${esc(l.variant.colour)}</span>${l.variant.available ? '' : ` <span class="text-subdued">(${esc(this.strings.soldOut)})</span>`}</span>
          <span>${this.money(l.variant.price * l.qty)}</span>
        </li>`).join('');
      }

      const totalText = this.money(total);
      const summaryTotal = this.$('[data-summary-total]');
      if (summaryTotal) summaryTotal.textContent = totalText;
      this.renderSetSaving(total);
      this.$$('[data-add-to-cart]').forEach((b) => { b.disabled = !ready; });
      const atcLabel = this.$('[data-atc-label]');
      if (atcLabel) atcLabel.textContent = ready ? `${this.strings.atc} - ${totalText}` : this.strings.atc;
      const barLabel = this.$('[data-bar-label]');
      if (barLabel) barLabel.textContent = this.settingName() || (lines.length ? lines.map((l) => l.product.title).join(' · ') : '');
      const barTotal = this.$('[data-bar-total]');
      if (barTotal) barTotal.textContent = totalText;

      this.renderShipping(total);
      this.updateStickyBar();
    }

    // FRANKY'S (TLF) P1: while a look is untouched and its Setting product is cheaper than the pieces,
    // say so and link to it. Any change by hand clears the look, which hides this again.
    renderSetSaving(total) {
      const el = this.$('[data-set-saving]');
      if (!el) return;
      const look = this.activeLook && this.looks.get(this.activeLook);
      const set = look && look.set;
      const saving = set ? total - set.price : 0;
      if (!set || saving <= 0 || !this.strings.setSaving) { el.hidden = true; el.innerHTML = ''; return; }
      el.innerHTML = `<a href="${esc(set.url)}" class="link">${esc(tpl(this.strings.setSaving, { amount: this.money(saving) }))}</a>`;
      el.hidden = false;
    }

    renderShipping(total) {
      const box = this.$('[data-shipping]');
      const threshold = Number(this.data.freeShippingThreshold) || 0;
      if (!box || !threshold || !this.data.showShipping || !total) { if (box) box.hidden = true; return; }
      const reached = this.cartSubtotal + total;
      const remaining = threshold - reached;
      box.hidden = false;
      this.$('[data-shipping-text]').textContent = remaining > 0
        ? tpl(this.strings.toFreeShipping, { amount: this.money(remaining) })
        : this.strings.freeShipping;
      this.$('[data-shipping-bar]').style.width = `${Math.min(100, (reached / threshold) * 100)}%`;
    }

    /* ---------- preview ----------
       FRANKY'S (TLF) P1 live scene (18 Nov 2026): the table from above, built from the pieces' neutral
       cut-outs (product.preview) tinted with the chosen colour in CSS (mask + multiply), like a bed builder.
       A variant's own cut-out (variant.preview) is shown as photographed. Falls back to the placemat photo
       when the range has no cut-out. */
    solidColour(product, variant) {
      if (!variant || variant.neutral) return '#d8d1c7'; // no colour picked yet: the bare shape in a neutral tone
      const css = (product.swatches && product.swatches[variant.colour]) || '';
      const m = String(css).match(/#[0-9a-f]{3,8}|rgba?\([^)]*\)|hsla?\([^)]*\)/i);
      if (m) return m[0];
      return /^url\(/i.test(css) ? '#c9c2b8' : (css || variant.colour.toLowerCase());
    }

    piece(cls, product, variant, scale = 1) {
      // Absolute URL: a url() inside a custom property resolves against the stylesheet, not the page.
      const abs = (src) => { try { return new URL(src, window.location.href).href; } catch (e) { return src; } };
      const style = scale !== 1 ? ` style="--scale:${scale}"` : '';
      if (variant.preview) return `<span class="sb__piece ${cls}"${style}><img src="${esc(abs(variant.preview))}" alt="" loading="lazy" decoding="async" crossorigin="anonymous"></span>`;
      if (!product.preview) return '';
      const src = abs(product.preview);
      const colour = this.solidColour(product, variant);
      return `<span class="sb__piece sb__piece--tint ${cls}" style="--c:${esc(colour)};--m:url('${esc(src)}')${scale !== 1 ? `;--scale:${scale}` : ''}"><i></i><img src="${esc(src)}" alt="" loading="lazy" decoding="async" crossorigin="anonymous"></span>`;
    }

    renderScene(range, placemat, lines) {
      const scene = this.$('[data-preview-scene]');
      const stage = this.$('.sb__stage');
      this.renderFlatCloth(stage, null); // only the flat lay draws it; added back below
      // One setting, drawn large, whatever the count (Eliza, 18 Nov 2026); the count is in the caption and summary.
      const byRole = (role) => lines.find((l) => l.role === role) || null;
      const addonRole = (role) => {
        const addon = this.data.addons.find((a) => a.role === role);
        return addon ? byRole(addon.key) : null;
      };
      const coaster = byRole('coaster');
      const napkin = addonRole('napkin');
      const cutlery = addonRole('cutlery');
      const cloth = addonRole('tablecloth');

      const matEl = range ? this.piece('sb__piece--mat', range.placemat, placemat, range.previewScale || 1) : '';
      const coasterEl = coaster ? this.piece('sb__piece--coaster', coaster.product, coaster.variant) : '';
      const napkinEl = napkin ? this.piece('sb__piece--napkin', napkin.product, napkin.variant) : '';
      const cutleryEl = cutlery ? (this.piece('sb__piece--cutlery', cutlery.product, cutlery.variant) || `<span class="sb__piece sb__piece--cutlery sb__piece--bars" style="--c:${esc(this.solidColour(cutlery.product, cutlery.variant))}"><i></i><i></i></span>`) : '';
      // One place, with only the pieces that reach it (each piece can have its own count).
      const placeWith = (has = () => true) => {
        const c = coaster && has(coaster), k = cutlery && has(cutlery);
        return `<div class="sb__place${c ? ' sb__place--coaster' : ''}${c && k ? ' sb__place--coaster-cutlery' : ''}">${matEl}${c ? coasterEl : ''}${napkin && has(napkin) ? napkinEl : ''}${k ? cutleryEl : ''}</div>`;
      };
      const place = placeWith();
      const photo = this.data.previewStyle === 'photo';
      stage.classList.toggle('sb__stage--photo', photo);
      this.renderMore(stage, null);
      if (photo) {
        this.renderPhotoScene(stage, scene, placeWith, cloth, lines);
        return;
      }
      const angled = this.data.previewStyle === 'table';
      stage.classList.toggle('sb__stage--angled', angled);
      const woodTop = this.data.previewStyle === 'wood';
      stage.classList.toggle('sb__stage--wood', woodTop);
      if (woodTop) {
        // The whole table from above: up to 3 settings a side, the far row turned to face its diners.
        if (this.data.tableImage) stage.style.setProperty('--table-image', `url('${this.data.tableImage}')`);
        const n = Math.max(1, Math.min(6, Number(this.state.settings) || 1));
        const far = Math.min(3, Math.floor(n / 2));
        const near = Math.min(3, n - far);
        const per = Math.max(far, near);
        const row = (count, cls) => `<div class="sb__row ${cls}" style="--per:${per}">${Array.from({ length: count }, () => place).join('')}</div>`;
        // FRANKY'S (TLF) P1 (9 Dec 2026, Eliza chose the full table): the cloth covers the top in its real fabric and
        // hangs over the front edge, where its edging shows.
        const look = cloth ? this.clothLook(cloth) : null;
        const clothEl = look ? `<div class="sb__table-cloth sb__flatcloth sb__flatcloth--${look.edge}" style="${esc(look.style)}" aria-hidden="true"></div>` : '';
        scene.innerHTML = `${clothEl}${row(far, 'sb__row--far')}${row(near, 'sb__row--near')}`;
        stage.classList.remove('sb__stage--cloth'); stage.style.removeProperty('--table');
        scene.hidden = false;
        return;
      }
      if (angled) {
        // Prototype (7 Dec 2026): the setting on the corner of a wooden table, at the hero photo's angle.
        const clothEl = cloth ? `<div class="sb__cloth" style="--c:${esc(this.solidColour(cloth.product, cloth.variant))}"></div>` : '';
        scene.innerHTML = `<i class="sb__leg sb__leg--l"></i><i class="sb__leg sb__leg--r"></i><div class="sb__table-edge" data-table-edge></div><div class="sb__table" data-table>${clothEl}${place}</div>`;
        stage.classList.remove('sb__stage--cloth'); stage.style.removeProperty('--table');
        this.fitTable();
      } else {
        scene.innerHTML = place;
        this.fitCoaster();
        // FRANKY'S (TLF) P1 (9 Dec 2026, Eliza): the cloth shows its real fabric, tiled at true scale (the variant's
        // custom.builder_preview is a seamless crop of its weave), and its edging along the bottom of the photo, in the
        // swatch colour, styled by the product's custom.builder_cloth_edge (band | piping | ricrac | none).
        this.renderFlatCloth(stage, cloth);
      }
      scene.hidden = false;
    }

    // FRANKY'S (TLF) P1 (9 Dec 2026, Eliza): the setting on the oak table photo, at true size, one per setting chosen
    // (4 = two a side, 6 = three, 8 = four; the far side turned to face its diners). A tablecloth with its own render
    // (variant custom.builder_scene: the same table photo with that cloth draped over it) swaps the photo; without
    // one, the cloth is drawn flat over the top.
    renderPhotoScene(stage, scene, placeWith, cloth, lines = []) {
      const look = cloth ? this.clothLook(cloth) : null;
      const render = cloth && cloth.variant && cloth.variant.scene;
      const bg = render || this.data.sceneImage;
      if (bg) stage.style.setProperty('--scene-image', `url('${bg}')`);
      const top = look && !render ? `<div class="sb__photo-cloth sb__flatcloth" style="${esc(look.style)}" aria-hidden="true"></div>` : '';
      const n = Math.max(1, Math.min(8, Number(this.state.settings) || 1));
      const near = Math.ceil(n / 2), far = n - near, per = Math.max(near, far);
      // FRANKY'S (TLF) P1 (10 Dec 2026, Eliza): a piece with a smaller count fills places front and back from the left
      // (6 coasters on 8 places = the first three each side); any it can't show are counted in a "+N" badge.
      const row = (count, cls, rank) => Array.from({ length: count }, (_, i) => {
        const place = placeWith((line) => rank(i) < Math.min(line.count || n, n));
        return `<div class="sb__seat ${cls}" style="--x:${((i + 0.5) / count * 100).toFixed(2)}%;--per:${per}">${place}</div>`;
      }).join('');
      const seats = placeWith().includes('sb__piece') ? row(far, 'sb__seat--far', (i) => 2 * i + 1) + row(near, 'sb__seat--near', (i) => 2 * i) : '';
      this.renderMore(stage, seats ? lines : null, n);
      scene.innerHTML = `<div class="sb__table sb__table--photo${render ? ' sb__table--draped' : ''}" data-table>${top}${seats}</div>`;
      stage.classList.remove('sb__stage--cloth', 'sb__stage--angled', 'sb__stage--wood'); stage.style.removeProperty('--table');
      this.fitTable(SettingBuilder.PHOTO_H, 0);
      scene.hidden = false;
    }

    // "+2 coasters": pieces beyond the places drawn (Hommey-style, Eliza 10 Dec 2026).
    renderMore(stage, lines, shown = 0) {
      let el = stage.querySelector(':scope > .sb__more');
      const labels = { placemat: this.strings.placemats, coaster: this.strings.coasters };
      this.data.addons.forEach((a) => { labels[a.key] = a.label; });
      const more = (lines || []).filter((l) => l.count > shown).map((l) => tpl(this.strings.morePieces, { count: l.count - shown, piece: labels[l.role] || l.product.title }));
      if (!more.length) { if (el) el.remove(); return; }
      if (!el) { el = document.createElement('ul'); el.className = 'sb__more'; stage.append(el); }
      el.innerHTML = more.map((t) => `<li class="text-xs">${esc(t)}</li>`).join('');
    }

    renderFlatCloth(stage, cloth) {
      let el = stage.querySelector(':scope > .sb__flatcloth');
      stage.classList.remove('sb__stage--cloth'); stage.style.removeProperty('--table');
      if (!cloth) { if (el) el.remove(); return; }
      if (!el) { el = document.createElement('div'); el.setAttribute('aria-hidden', 'true'); stage.prepend(el); }
      const look = this.clothLook(cloth);
      el.className = `sb__flatcloth sb__flatcloth--${look.edge}`;
      el.setAttribute('style', look.style);
    }

    // The cloth's fabric and edging, shared by the flat lay and the table. The fabric tile carries the body colour; the
    // edging is the variant's custom.builder_trim, else the swatch (Messina's band and Valencia's piping are named by
    // their trim colour; Portsea's ric-rac contrasts with it). Edge style: product custom.builder_cloth_edge.
    clothLook(cloth) {
      const edge = ['band', 'piping', 'ricrac'].includes(cloth.product.edge) ? cloth.product.edge : 'none';
      const colour = this.solidColour(cloth.product, cloth.variant);
      const tex = cloth.variant && cloth.variant.preview ? new URL(cloth.variant.preview, window.location.href).href : '';
      const vars = [`--cloth:${edge === 'none' ? colour : '#efe9df'}`, `--trim:${(cloth.variant && cloth.variant.trim) || colour}`];
      if (tex) vars.push(`--tex:url('${tex}')`);
      return { edge, style: vars.join(';') };
    }

    // Push the flat table top into the hero photo's perspective. TABLE_H maps the table's unit square
    // (0..1 along each side) to the stage, in units of the stage width, fitted to the photo's four corners.
    // Flat lay: sit the coaster a fixed gap from the placemat's real edge, whatever the shape (Eliza, 7 Dec 2026:
    // "some of the coasters are a bit close to the placemats"). The placemat cut-out is read from a small canvas:
    // the right-most opaque pixel in the coaster's band is the edge; the coaster's own left edge is read the same way.
    // Everything is in % of the setting box, so it holds on resize. If an image can't be read (not loaded, or a
    // cross-origin file without CORS headers), the coaster keeps its CSS position.
    fitCoaster() {
      const place = this.$('[data-preview-scene] .sb__place');
      const coaster = place && place.querySelector('.sb__piece--coaster');
      const matImg = place && place.querySelector('.sb__piece--mat img');
      const coasterImg = coaster && coaster.querySelector('img');
      if (!coaster || !matImg || !coasterImg) return;
      const run = () => {
        if (!place.isConnected) return;
        const box = place.getBoundingClientRect();
        if (!box.width) return;
        // Where the image pixels actually sit inside an object-fit: contain element (plus any CSS scale).
        const content = (img) => {
          const r = img.getBoundingClientRect();
          const s = Math.min(r.width / img.naturalWidth, r.height / img.naturalHeight);
          const w = img.naturalWidth * s, h = img.naturalHeight * s;
          return { x: r.left + (r.width - w) / 2, y: r.top + (r.height - h) / 2, w, h };
        };
        const mat = content(matImg);
        const matTop = SettingBuilder.alphaEdge(matImg, 0, 1, 'top');
        const coasterLeft = SettingBuilder.alphaEdge(coasterImg, 0, 1, 'left');
        if (matTop == null || coasterLeft == null) return;
        // Coaster top just above the placemat's real top edge.
        const cRect = coaster.getBoundingClientRect();
        const top = mat.y + matTop * mat.h - box.height * 0.03;
        coaster.style.insetBlockStart = `${((top - box.top) / box.height * 100).toFixed(2)}%`;
        const co = content(coasterImg);
        const dy = top - cRect.top; // the coaster has moved; its image content with it
        const band0 = (co.y + dy - mat.y) / mat.h, band1 = (co.y + dy + co.h - mat.y) / mat.h;
        const matRight = SettingBuilder.alphaEdge(matImg, band0, band1, 'right');
        if (matRight == null) return;
        const gap = box.width * 0.03;
        const edge = mat.x + matRight * mat.w;              // placemat's edge in the coaster's band
        let left = edge + gap - (co.x - cRect.left) - coasterLeft * co.w;
        const stage = this.$('.sb__stage').getBoundingClientRect();
        const max = stage.right - box.width * 0.04 - cRect.width; // keep it on the stage
        if (left > max) {
          // A wide shape: nudge the placemat left by the overflow instead of closing the gap.
          matImg.parentElement.style.setProperty('--mat-shift', `${(-6 - (left - max) / box.width * 100).toFixed(2)}%`);
          left = max;
        }
        coaster.style.insetInlineStart = `${((left - box.left) / box.width * 100).toFixed(2)}%`;
        coaster.style.insetInlineEnd = 'auto';
      };
      const ready = (img) => img.complete && img.naturalWidth ? Promise.resolve() : new Promise((res) => { img.addEventListener('load', res, { once: true }); img.addEventListener('error', res, { once: true }); });
      Promise.all([ready(matImg), ready(coasterImg)]).then(run);
    }

    // Fraction (0–1) of an image's width to its outermost opaque pixel within a band of rows (fractions of the
    // height), scanning from the left or right; or, for 'top', the fraction of its height to the first opaque row.
    // null if nothing is opaque there or the pixels can't be read.
    static alphaEdge(img, y0, y1, side) {
      try {
        const w = Math.min(200, img.naturalWidth);
        const h = Math.max(1, Math.round(w * img.naturalHeight / img.naturalWidth));
        const c = document.createElement('canvas');
        c.width = w; c.height = h;
        const ctx = c.getContext('2d', { willReadFrequently: true });
        ctx.drawImage(img, 0, 0, w, h);
        const a = ctx.getImageData(0, 0, w, h).data;
        const opaque = (x, y) => a[(y * w + x) * 4 + 3] > 40;
        if (side === 'top') {
          for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (opaque(x, y)) return y / h;
          return null;
        }
        const r0 = Math.max(0, Math.floor(y0 * h)), r1 = Math.min(h - 1, Math.ceil(y1 * h));
        let edge = null;
        for (let y = r0; y <= r1; y++) {
          for (let x = 0; x < w; x++) {
            const px = side === 'right' ? w - 1 - x : x;
            if (opaque(px, y)) {
              if (edge == null || (side === 'right' ? px > edge : px < edge)) edge = px;
              break;
            }
          }
        }
        return edge == null ? null : (side === 'right' ? edge + 1 : edge) / w;
      } catch (e) { return null; }
    }

    fitTable(H = SettingBuilder.TABLE_H, drop = 0.028) {
      const stage = this.$('.sb__stage');
      const table = this.$('[data-table]');
      if (!table) return;
      const S = stage.clientWidth;
      if (!S) return;
      const LU = 1210, LV = 1000; // local size of the table element (px); the table is about 1.2× wider than deep
      // H_px = diag(S, S, 1) · H · diag(1/LU, 1/LV, 1), written as a CSS matrix3d (column-major, z row/column identity)
      const a = H[0][0] * S / LU, b = H[1][0] * S / LU, c = H[2][0] / LU;
      const d = H[0][1] * S / LV, e = H[1][1] * S / LV, f = H[2][1] / LV;
      const g = H[0][2] * S, h = H[1][2] * S, i = H[2][2];
      const m = `matrix3d(${a}, ${b}, 0, ${c}, ${d}, ${e}, 0, ${f}, 0, 0, 1, 0, ${g}, ${h}, 0, ${i})`;
      table.style.transform = m;
      const edge = this.$('[data-table-edge]');
      if (edge) edge.style.transform = `translateY(${(S * drop).toFixed(1)}px) ${m}`;
      this.tableFit = [H, drop];
      if (!this.tableResize && 'ResizeObserver' in window) {
        this.tableResize = new ResizeObserver(() => this.tableFit && this.fitTable(...this.tableFit));
        this.tableResize.observe(stage);
      }
    }

    renderPreview() {
      const range = this.range;
      const img = this.$('[data-preview-main]');
      const empty = this.$('[data-preview-empty]');
      const scene = this.$('[data-preview-scene]');
      const extras = this.$('[data-preview-extras]');
      const caption = this.$('[data-preview-caption]');
      const stage = this.$('.sb__stage');
      const clearScene = () => { scene.hidden = true; scene.innerHTML = ''; stage.classList.remove('sb__stage--cloth'); stage.style.removeProperty('--table'); this.renderFlatCloth(stage, null); this.renderMore(stage, null); };
      if (!range) {
        img.hidden = true; extras.innerHTML = ''; caption.textContent = '';
        if (this.data.previewStyle === 'photo') {
          // The empty table to start (Eliza, 9 Dec 2026), with any pieces already picked on it
          empty.hidden = true;
          this.renderScene(null, null, this.lines());
          return;
        }
        empty.hidden = false;
        clearScene();
        return;
      }
      const placemat = this.variantFor(range.placemat, this.state.colour);
      const lines = this.lines();
      // Only clean cut-outs in the preview, never styled product photos (Eliza, 7 Dec 2026). Without a colour
      // the bare shape is drawn in a neutral tone; without a cut-out at all the empty state stays up.
      if ((placemat && placemat.preview) || range.placemat.preview) {
        this.renderScene(range, placemat || { neutral: true, colour: '', preview: null, available: true }, lines);
        img.hidden = true; empty.hidden = true; extras.innerHTML = '';
      } else {
        clearScene();
        img.hidden = true; empty.hidden = false; extras.innerHTML = '';
      }
      caption.textContent = placemat ? this.settingName() : range.name;
    }

    /* ---------- sticky mobile bar ---------- */
    setupStickyBar() {
      this.bar = this.$('[data-sticky-bar]');
      const summary = this.$('.sb__summary');
      if (!this.bar || !summary || !('IntersectionObserver' in window)) return;
      this.summaryVisible = false;
      new IntersectionObserver(([entry]) => {
        this.summaryVisible = entry.isIntersecting;
        this.updateStickyBar();
      }).observe(summary);
    }

    updateStickyBar() {
      if (!this.bar) return;
      this.bar.hidden = !(this.state.range && this.state.colour) || this.summaryVisible;
    }

    /* ---------- cart ---------- */
    async fetchCart() {
      try {
        const cart = await (await fetch(`${root()}cart.js`)).json();
        this.cartSubtotal = cart.items_subtotal_price || 0;
        this.renderSummary();
      } catch (e) { /* free-shipping message just ignores the existing cart */ }
    }

    addSetting() {
      const lines = this.lines();
      if (!lines.length) return;
      const name = this.settingName();
      const items = lines.map((l) => ({ id: l.variant.id, quantity: l.qty, properties: { _setting: name } }));
      const total = lines.reduce((sum, l) => sum + l.variant.price * l.qty, 0);
      this.track('builder_add_to_cart', {
        range: this.state.range, colour: this.state.colour, settings: this.state.settings,
        items: items.length, value: total / 100, source: this.source
      });
      this.addToCart(items, this.$$('[data-add-to-cart]'));
    }

    async addToCart(items, buttons = []) {
      const status = this.$('[data-status]');
      const sections = new Set();
      document.documentElement.dispatchEvent(new CustomEvent('cart:prepare-bundled-sections', { bubbles: true, detail: { sections } }));
      buttons.forEach((b) => b.setAttribute('aria-busy', 'true'));
      if (status) status.textContent = this.strings.adding;

      try {
        const response = await fetch(`${root()}cart/add.js`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'X-Requested-With': 'XMLHttpRequest' },
          body: JSON.stringify({ items, sections: [...sections].join(',') })
        });
        const json = await response.json();

        if (!response.ok) {
          const message = json.description || json.message || 'Something went wrong.';
          if (status) status.textContent = message;
          document.dispatchEvent(new CustomEvent('toast:show', { detail: { message, tone: 'error' } }));
          return;
        }

        const settings = (window.themeVariables && window.themeVariables.settings) || {};
        if (settings.cartType === 'page') {
          window.location.href = `${root()}cart`;
          return;
        }

        const cart = await (await fetch(`${root()}cart.js`)).json();
        cart.sections = json.sections;
        this.cartSubtotal = cart.items_subtotal_price || 0;
        const added = json.items || [json];
        this.dispatchEvent(new CustomEvent('variant:add', { bubbles: true, detail: { items: added, cart } }));
        document.documentElement.dispatchEvent(new CustomEvent('cart:change', { bubbles: true, detail: { baseEvent: 'variant:add', cart } }));
        if (settings.cartType === 'message') {
          document.dispatchEvent(new CustomEvent('toast:show', { detail: { message: this.strings.added } }));
        }
        if (status) status.textContent = this.strings.added;
        this.renderSummary();
      } catch (error) {
        console.error('[setting-builder]', error);
        if (status) status.textContent = 'Something went wrong. Please try again.';
      } finally {
        buttons.forEach((b) => b.removeAttribute('aria-busy'));
      }
    }

    /* ---------- tracking (plan f2) ---------- */
    track(name, payload = {}) {
      const detail = { name, ...payload };
      this.dispatchEvent(new CustomEvent('setting-builder:track', { bubbles: true, detail }));
      try { window.Shopify?.analytics?.publish?.(name, payload); } catch (e) { /* analytics is optional */ }
    }
  }

  window.customElements.define('setting-builder', SettingBuilder);
})();
