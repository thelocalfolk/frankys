/*
 * FRANKY'S (TLF) PDP: <complete-the-look> on the product page (snippets/complete-the-look.liquid).
 *
 * Each row is a category. Ticking it picks a piece that matches the product's colour (same range first, then the
 * cheapest range in that exact colour, then the closest colour by swatch) and opens quantity, range and colour
 * choices. Ticked rows add to the set picker's Total and go into the cart with the product in one items[] add,
 * through the theme's own product form so the cart drawer and events behave as usual.
 */
(function () {
  if (customElements.get('complete-the-look')) return;

  // Row choices survive the re-render a colour change triggers, keyed by form id then row number.
  const saved = {};

  const rangeOf = (product) => String(product.title || '').split(' ')[0].toLowerCase();
  const titleCase = (text) => text.charAt(0).toUpperCase() + text.slice(1);

  function hexToRgb(css) {
    const match = /#([0-9a-f]{6}|[0-9a-f]{3})\b/i.exec(css || '');
    if (!match) return null;
    let hex = match[1];
    if (hex.length === 3) hex = hex.split('').map((c) => c + c).join('');
    return [0, 2, 4].map((i) => parseInt(hex.substr(i, 2), 16));
  }

  function distance(a, b) {
    const x = hexToRgb(a), y = hexToRgb(b);
    if (!x || !y) return 1000;
    return Math.hypot(x[0] - y[0], x[1] - y[1], x[2] - y[2]);
  }

  function coversOf(product, rowCovers) {
    if (product.covers != null) return Number(product.covers);
    const match = /set of (\d+)/i.exec(product.title || '');
    return match ? parseInt(match[1], 10) : rowCovers;
  }

  class CompleteTheLook extends HTMLElement {
    connectedCallback() {
      if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => this.init(), { once: true });
      } else {
        this.init();
      }
    }

    disconnectedCallback() {
      if (this.abort) this.abort.abort();
    }

    init() {
      if (this.ready) return;
      this.ready = true;

      try {
        this.config = JSON.parse(this.querySelector('[data-look-config]').textContent);
      } catch (error) {
        console.error('[complete-the-look] config failed to parse', error);
        return;
      }

      this.formId = this.getAttribute('form');
      this.form = document.getElementById(this.formId);
      this.heroRange = this.dataset.heroRange;
      this.heroColour = this.dataset.heroColour;
      this.heroSwatch = this.dataset.heroSwatch;
      saved[this.formId] = saved[this.formId] || {};
      this.restoreQuantity();
      this.setSize = this.readSetSize();

      this.rows = Array.from(this.querySelectorAll('[data-row]')).map((el) => this.setUpRow(el)).filter(Boolean);

      this.abort = new AbortController();
      const signal = this.abort.signal;

      this.addEventListener('change', (event) => {
        // FRANKY'S (TLF) PDP: Custom amount typed or stepped in the theme's quantity selector (Matthew, 11 Dec 2026)
        if (event.target.matches('[data-custom-units]')) {
          const row = this.rows.find((r) => r.el.contains(event.target));
          if (!row) return;
          const stock = this.current(row).stock;
          let units = Math.max(1, parseInt(event.target.value, 10) || 1);
          if (stock != null && stock > 0) units = Math.min(units, stock);
          row.units = units;
          row.manualUnits = true;
          this.renderRow(row);
          this.refreshTotal();
          return;
        }
        if (!event.target.matches('[data-row-toggle]')) return;
        const row = this.rows.find((r) => r.el.contains(event.target));
        if (row) this.toggle(row, event.target.checked);
      }, { signal });

      this.addEventListener('click', (event) => this.onClick(event), { signal });

      document.addEventListener('set:change', (event) => {
        if (!this.form || !this.form.contains(event.target)) return;
        this.onSetSize(event.detail.quantity);
      }, { signal });

      // Products without the set picker: follow the theme's quantity box and the chosen variant
      ['change', 'input'].forEach((type) => document.addEventListener(type, (event) => {
        if (event.target.name !== 'quantity' || !this.form || event.target.form !== this.form) return;
        if (!this.restoring) saved[this.formId].quantity = event.target.value;
        this.onSetSize(this.readSetSize());
      }, { signal }));
      if (this.form) this.form.addEventListener('variant:change', () => setTimeout(() => { this.restoreQuantity(); this.onSetSize(this.readSetSize()); this.refreshTotal(); }, 50), { signal });
      // The theme swaps in a fresh quantity box when it re-renders the variant picker; put the shopper's number back
      const picker = document.querySelector(`variant-picker[form-id="${this.formId}"]`);
      if (picker && !this.querySelector('[data-set-quantity]') && 'MutationObserver' in window) {
        const observer = new MutationObserver(() => { this.restoreQuantity(); this.refreshTotal(); });
        observer.observe(picker, { childList: true, subtree: true });
        signal.addEventListener('abort', () => observer.disconnect());
      }

      // Before the theme's own submit handler (capture on an ancestor), so one items[] add carries everything.
      if (this.form) {
        this.form.parentElement.addEventListener('submit', (event) => this.beforeSubmit(event), { capture: true, signal });
      }

      this.rows.forEach((row) => this.renderRow(row));
      this.refreshTotal();
    }

    // Place settings the product covers. With the set picker that's its count. Otherwise (Bondi, Madrid, napkins...)
    // it's the quantity box times the "Set of N" in the chosen variant or product name, so two sets of 4 placemats
    // suggest 8 coasters (18 Nov 2026).
    readSetSize() {
      if (!this.form) return 1;
      const input = this.form.querySelector('[data-set-quantity]');
      if (input) return parseInt(input.value, 10) || 1;
      const quantity = this.form.elements.namedItem('quantity');
      const qty = Math.max(1, parseInt(quantity && quantity.value, 10) || 1);
      let title = this.dataset.productTitle || '';
      const variantJson = document.querySelector(`variant-picker[form-id="${this.formId}"] [data-variant]`);
      try { if (variantJson) title = JSON.parse(variantJson.textContent).title + ' ' + title; } catch (e) { /* keep product title */ }
      const match = /set of (\d+)/i.exec(title);
      return qty * (match ? parseInt(match[1], 10) : 1);
    }

    onSetSize(size) {
      if (size === this.setSize) return;
      this.setSize = size;
      this.rows.forEach((row) => { if (!row.manualUnits && row.selected) row.units = this.defaultUnits(row); this.renderRow(row); });
      this.refreshTotal();
    }

    setUpRow(el) {
      let data;
      try { data = JSON.parse(el.querySelector('[data-row-products]').textContent); } catch (e) { return null; }

      // Group products into ranges; each range lists its colours with the cheapest available variant per colour.
      const ranges = {};
      data.products.forEach((product) => {
        const key = rangeOf(product);
        const covers = coversOf(product, data.covers);
        const range = ranges[key] || (ranges[key] = { key, name: titleCase(key), colours: {} });
        if (product.shape && !range.shape) range.shape = product.shape;
        product.variants.forEach((variant) => {
          if (!variant.available) return;
          const colour = variant.colour;
          const current = range.colours[colour];
          const perSetting = variant.price / Math.max(covers, 1);
          if (!current || perSetting < current.price / Math.max(current.covers, 1)) {
            range.colours[colour] = {
              id: variant.id, price: variant.price, colour, covers, title: product.title, stock: variant.stock ?? null,
              swatch: (product.swatches || {})[colour] || '',
              // FRANKY'S (TLF) PDP: small photo of the piece, so cross-category add-ons aren't picked by name alone
              // (Homie-style, meeting with Matthew 10 Dec 2026): the colour's own photo, else the product's
              // FRANKY'S (TLF) PDP: the colour's cream packshot (variant metafield custom.card_cover) when there is one,
              // else its own product photo, so the card always shows the colour picked (Eliza, 10 Dec 2026)
              thumb: variant.cover || variant.thumb || product.thumb || variant.image || product.image || ''
            };
          }
        });
      });
      Object.keys(ranges).forEach((key) => { if (!Object.keys(ranges[key].colours).length) delete ranges[key]; });
      if (!Object.keys(ranges).length) return null;

      const row = {
        el, index: el.dataset.row, ranges,
        toggle: el.querySelector('[data-row-toggle]'),
        price: el.querySelector('[data-row-price]'),
        options: el.querySelector('[data-row-options]'),
        fromHtml: el.querySelector('[data-row-price]').innerHTML,
        selected: false, units: 1, manualUnits: false, range: null, colour: null
      };

      // FRANKY'S (TLF) PDP "Own range only" mode (alternate template): keep just the product's partner range(s) in this
      // row, so there's no Range picker. Partners: the product's Matching product metafield, else the same range by name.
      if (this.dataset.rangeMode === 'own') {
        const partners = (this.dataset.partners || '').split(',').filter(Boolean);
        let keys = [...new Set(data.products.filter((p) => partners.includes(p.handle)).map(rangeOf))].filter((k) => ranges[k]);
        if (!keys.length && ranges[this.heroRange]) keys = [this.heroRange];
        if (keys.length) Object.keys(ranges).forEach((key) => { if (!keys.includes(key)) delete ranges[key]; });
        row.ownRange = keys.length > 0;
        // Name the piece in the row title, since there's no Range picker to show it ("Lorient Coasters")
        const nameEl = el.querySelector('.complete-the-look__name');
        if (keys.length === 1 && nameEl && this.config.strings.ownRange) {
          nameEl.textContent = this.config.strings.ownRange.replace('__range__', ranges[keys[0]].name).replace('__item__', nameEl.textContent.trim());
        }
      }

      this.applyDefaults(row);

      const previous = saved[this.formId][row.index];
      if (previous) {
        row.selected = previous.selected;
        if (previous.manualUnits) { row.units = previous.units; row.manualUnits = true; row.custom = previous.custom; }
        // A range or colour picked by hand survives the re-render a product colour change triggers
        if (previous.manualPick && row.ranges[previous.range] && row.ranges[previous.range].colours[previous.colour]) {
          row.range = previous.range; row.colour = previous.colour; row.manualPick = true;
          if (previous.want) row.want = previous.want;
        }
      }
      if (row.selected) row.units = row.manualUnits ? row.units : this.defaultUnits(row);
      row.toggle.checked = row.selected;
      return row;
    }

    // Range and colour that follow the product: same range in the same colour, the cheapest range made in that
    // colour, or the range whose colour is closest to it.
    applyDefaults(row) {
      const ranges = Object.values(row.ranges);
      const heroColour = this.heroColour;
      let pick = null;

      const own = row.ranges[this.heroRange] || (row.ownRange ? ranges[0] : null);
      if (own && own.colours[heroColour]) pick = { range: own, colour: heroColour };

      if (!pick) {
        const exact = ranges.filter((r) => r.colours[heroColour])
          .sort((a, b) => a.colours[heroColour].price / Math.max(a.colours[heroColour].covers, 1) - b.colours[heroColour].price / Math.max(b.colours[heroColour].covers, 1));
        if (exact.length) pick = { range: exact[0], colour: heroColour };
      }

      if (!pick) {
        let best = null;
        ranges.forEach((range) => {
          Object.values(range.colours).forEach((option) => {
            const d = distance(option.swatch, this.heroSwatch);
            if (!best || d < best.d) best = { d, range, colour: option.colour };
          });
        });
        pick = best;
      }

      row.range = pick.range.key;
      row.colour = pick.colour;
      // The colour the shopper is after: the product's own. Switching range keeps it where that range is made in it.
      row.want = { colour: heroColour, swatch: this.heroSwatch };
    }

    current(row) {
      return row.ranges[row.range].colours[row.colour];
    }

    // Quantity choices: one per table (tablecloth), sets (napkins sold in fours), or single pieces (coasters)
    quantityOptions(row) {
      const s = this.config.strings;
      const covers = this.current(row).covers;
      if (covers === 0) return [{ units: 1, label: s.one }, { units: 2, label: s.two }];
      if (covers > 1) {
        const isSetOf = /set of \d+/i.test(this.current(row).title);
        return [1, 2, 3].map((units) => ({
          units,
          label: isSetOf ? s.setOf.replace('__count__', covers * units) : (units === 1 ? s.oneSet : s.sets.replace('__count__', units))
        }));
      }
      // FRANKY'S (TLF) PDP: single pieces mirror the placemat set picker, 4 / 6 / 8 and Custom (Custom is added in
      // renderRow); any other amount, and low stock, goes through Custom (Matthew, 11 Dec 2026)
      return this.singleSizes().map((units) => ({ units, label: String(units) }));
    }

    singleSizes() {
      return [4, 6, 8];
    }

    isSingle(option) {
      return !(option.covers === 0 || option.covers > 1);
    }

    defaultUnits(row) {
      const covers = this.current(row).covers;
      let units = covers === 0 ? 1 : covers > 1 ? Math.max(1, Math.ceil(this.setSize / covers)) : Math.max(1, this.setSize);
      // FRANKY'S (TLF) PDP: never suggest more than is in stock (Matthew, 11 Dec 2026)
      const stock = this.current(row).stock;
      if (stock != null && stock > 0) units = Math.min(units, stock);
      return units;
    }

    toggle(row, on) {
      row.selected = on;
      if (on && !row.manualUnits) row.units = this.defaultUnits(row);
      this.renderRow(row);
      this.refreshTotal();
    }

    onClick(event) {
      const button = event.target.closest('[data-pick]');
      if (!button) return;
      const row = this.rows.find((r) => r.el.contains(button));
      if (!row) return;
      const [kind, value] = [button.dataset.pick, button.dataset.value];

      if (kind === 'units' && value === 'custom') {
        row.custom = true;
        row.manualUnits = true;
      } else if (kind === 'units') {
        row.units = parseInt(value, 10);
        row.custom = false;
        row.manualUnits = true;
      } else if (kind === 'range') {
        row.range = value;
        row.manualPick = true;
        // FRANKY'S (TLF) PDP: keep the colour the shopper chose (or the product's) when this range is made in it,
        // else its nearest; going back to a range that has it brings it back (Eliza, 10 Dec 2026)
        const colours = row.ranges[value].colours;
        const want = row.want || { colour: row.colour, swatch: this.heroSwatch };
        row.colour = colours[want.colour] ? want.colour
          : Object.values(colours).sort((a, b) => distance(a.swatch, want.swatch) - distance(b.swatch, want.swatch))[0].colour;
        if (!row.manualUnits) row.units = this.defaultUnits(row);
      } else if (kind === 'colour') {
        row.colour = value;
        row.manualPick = true;
        row.want = { colour: value, swatch: this.current(row).swatch };
      }

      this.renderRow(row);
      this.refreshTotal();
    }

    renderRow(row) {
      const s = this.config.strings;
      const option = this.current(row);
      saved[this.formId][row.index] = { selected: row.selected, units: row.units, custom: row.custom, manualUnits: row.manualUnits, manualPick: row.manualPick, range: row.range, colour: row.colour, want: row.want };

      row.el.classList.toggle('is-selected', row.selected);
      row.options.hidden = !row.selected;
      // FRANKY'S (TLF) PDP: the price shown is what ticking adds right now (the matching piece at the suggested
      // quantity), not the cheapest single piece in the collection, which often isn't an option (Eliza, 18 Nov 2026)
      const shownUnits = row.selected || row.manualUnits ? row.units : this.defaultUnits(row);
      row.price.innerHTML = this.formatMoney(option.price * shownUnits);
      if (!row.selected) { row.options.innerHTML = ''; return; }

      const range = row.ranges[row.range];

      const pills = (kind, items) => items.map((item) =>
        `<button type="button" class="complete-the-look__pill" data-pick="${kind}" data-value="${this.escape(item.value)}" aria-pressed="${item.on}"${item.off ? ' disabled' : ''}>${item.html}</button>`
      ).join('');

      // FRANKY'S (TLF) PDP: amounts over the stock left are shown greyed out (Matthew, 11 Dec 2026)
      const stockLeft = option.stock;
      if (stockLeft != null && stockLeft > 0 && row.units > stockLeft) row.units = stockLeft;
      const single = this.isSingle(option);
      // Following the set size: Custom only when that number isn't a preset. Picked by hand: stays as picked.
      if (single) {
        const preset = this.singleSizes().includes(row.units);
        if (!row.manualUnits) row.custom = !preset;
        else if (!preset) row.custom = true;
      }
      const quantityItems = this.quantityOptions(row).map((q) => ({ value: q.units, on: q.units === row.units && !(single && row.custom), off: stockLeft != null && q.units > stockLeft, html: this.escape(q.label) }));
      if (single) quantityItems.push({ value: 'custom', on: !!row.custom, html: this.escape(s.custom) });
      let quantity = pills('units', quantityItems);
      // Custom: the theme's own quantity selector (its JS steps the input and fires change, handled above)
      if (single && row.custom) {
        const max = stockLeft != null && stockLeft > 0 ? stockLeft : null;
        quantity += `<quantity-selector class="quantity-selector complete-the-look__qty">
            <button type="button" tabindex="-1" class="quantity-selector__button"${row.units <= 1 ? ' disabled' : ''}><span class="sr-only">${this.escape(s.decrease)}</span>${this.config.minus || '−'}</button>
            <input class="quantity-selector__input subheading" type="number" inputmode="numeric" min="1" step="1"${max ? ` max="${max}"` : ''} value="${row.units}" aria-label="${this.escape(s.howMany || s.quantity)}" data-custom-units>
            <button type="button" tabindex="-1" class="quantity-selector__button"${max && row.units >= max ? ' disabled' : ''}><span class="sr-only">${this.escape(s.increase)}</span>${this.config.plus || '+'}</button>
          </quantity-selector>`;
      }

      const ranges = Object.values(row.ranges).sort((a, b) => a.name.localeCompare(b.name));
      const want = row.want || { colour: row.colour, swatch: option.swatch || this.heroSwatch };

      // FRANKY'S (TLF) PDP: picks shown as product photo cards, like Hommey's add-ons (Eliza, 10 Dec 2026), so a
      // napkin or tablecloth isn't chosen from a name alone. Card = photo, name, price at the row's quantity.
      const unitsFor = (c) => {
        if (row.manualUnits) return row.units;
        if (c.covers === 0) return 1;
        if (c.covers > 1) return Math.max(1, Math.ceil(this.setSize / c.covers));
        return Math.max(1, this.setSize);
      };
      const card = (kind, value, on, c, name, image = c.thumb) => `
        <button type="button" class="complete-the-look__card" data-pick="${kind}" data-value="${this.escape(value)}" aria-pressed="${on}">
          <span class="complete-the-look__card-media">${image ? `<img src="${this.escape(image)}" alt="" width="240" height="240" loading="lazy">` : `<span class="complete-the-look__card-swatch" style="background: ${this.escape(c.swatch || c.colour)}"></span>`}</span>
          <span class="complete-the-look__card-name">${this.escape(name)}</span>
          <span class="complete-the-look__card-price">${this.formatMoney(c.price * unitsFor(c))}</span>
        </button>`;
      // FRANKY'S (TLF) PDP: arrows under a card row for mouse users (desktop only, like the builder's shape row)
      const nav = `<div class="complete-the-look__scroll-nav" data-scroll-nav hidden>
          <button type="button" class="circle-button complete-the-look__scroll-btn complete-the-look__scroll-btn--prev" data-scroll-dir="-1" aria-label="${this.escape(s.previous || '')}">${this.config.chevron || ''}</button>
          <button type="button" class="circle-button complete-the-look__scroll-btn" data-scroll-dir="1" aria-label="${this.escape(s.next || '')}">${this.config.chevron || ''}</button>
        </div>`;
      const cards = (html, label) => `<div class="complete-the-look__cards" role="group" aria-label="${this.escape(label)}">${html}</div>${nav}`;

      // Several ranges (napkins, tablecloths, coasters): one card per range, showing it in the chosen colour or its
      // nearest. One range (cutlery): one card per colour instead, and no swatches.
      let rangeHtml = '';
      let colourHtml = '';
      if (ranges.length > 1) {
        rangeHtml = cards(ranges.map((r) => {
          const c = r.key === row.range ? option : (r.colours[want.colour] || Object.values(r.colours).sort((a, b) => distance(a.swatch, want.swatch) - distance(b.swatch, want.swatch))[0]);
          return card('range', r.key, r.key === row.range, c, r.name);
        }).join(''), s.range);
        const swatches = Object.values(range.colours).map((c) =>
          `<button type="button" class="complete-the-look__swatch" data-pick="colour" data-value="${this.escape(c.colour)}" aria-pressed="${c.colour === row.colour}" aria-label="${this.escape(c.colour)}" title="${this.escape(c.colour)}" style="background: ${this.escape(c.swatch || c.colour)}"></button>`
        ).join('');
        colourHtml = `<p class="complete-the-look__sub">${this.escape(s.colour)}: ${this.escape(option.colour)}</p>
          <div class="complete-the-look__group" role="group" aria-label="${this.escape(s.colour)}">${swatches}</div>`;
      } else {
        colourHtml = `<p class="complete-the-look__sub">${this.escape(s.colour)}: ${this.escape(option.colour)}</p>` +
          cards(Object.values(range.colours).map((c) => card('colour', c.colour, c.colour === row.colour, c, c.colour)).join(''), s.colour);
      }

      // FRANKY'S (TLF) PDP: no "closest colour" / "Mix" explanation shown (Eliza, 9 Nov 2026); the matching is unchanged
      row.options.innerHTML = `
        ${option.covers === 0 ? '' : `<p class="complete-the-look__sub">${this.escape(s.howMany || s.quantity)}</p><div class="complete-the-look__group" role="group" aria-label="${this.escape(s.howMany || s.quantity)}">${quantity}</div>`}
        ${rangeHtml ? `<p class="complete-the-look__sub">${this.escape(s.range)}</p>${rangeHtml}` : ''}
        ${colourHtml}`;

      // Keep the chosen card in view in its scroll row
      row.options.querySelectorAll('.complete-the-look__cards').forEach((list) => {
        const on = list.querySelector('[aria-pressed="true"]');
        if (!on) return;
        const box = list.getBoundingClientRect(), card = on.getBoundingClientRect();
        if (card.right > box.right) list.scrollLeft += card.right - box.right + 8;
      });
      row.options.querySelectorAll('[data-scroll-nav]').forEach((navEl) => this.bindScrollNav(navEl));
    }

    // Arrows show only when the row overflows; each tap moves about a row's width; an arrow fades at its end
    bindScrollNav(nav) {
      const list = nav.previousElementSibling;
      const update = () => {
        const max = list.scrollWidth - list.clientWidth;
        nav.hidden = max <= 8;
        nav.querySelector('[data-scroll-dir="-1"]').disabled = list.scrollLeft <= 8;
        nav.querySelector('[data-scroll-dir="1"]').disabled = list.scrollLeft >= max - 8;
      };
      nav.addEventListener('click', (event) => {
        const button = event.target.closest('[data-scroll-dir]');
        if (button) list.scrollBy({ left: Number(button.dataset.scrollDir) * list.clientWidth * 0.8, behavior: 'smooth' });
      });
      list.addEventListener('scroll', update, { passive: true });
      requestAnimationFrame(update);
    }

    selectedLines() {
      return (this.rows || []).filter((row) => row.selected).map((row) => ({ id: this.current(row).id, quantity: row.units, price: this.current(row).price }));
    }

    // Added to the set picker's Total
    extraCents() {
      return this.selectedLines().reduce((sum, line) => sum + line.price * line.quantity, 0);
    }

    refreshTotal() {
      const setQuantity = this.form && this.form.querySelector('set-quantity');
      if (setQuantity && typeof setQuantity.update === 'function') setQuantity.update(true);

      // Products without the set picker: our own Total = chosen variant x quantity box + ticked rows
      const totalEl = this.querySelector('[data-look-total]');
      if (!totalEl || !this.form) return;
      const quantity = this.form.elements.namedItem('quantity');
      const qty = Math.max(1, parseInt(quantity && quantity.value, 10) || 1);
      const price = this.variantPrice();
      if (price == null) return;
      totalEl.textContent = this.formatMoney(price * qty + this.extraCents());
    }

    variantPrice() {
      const variantJson = document.querySelector(`variant-picker[form-id="${this.formId}"] [data-variant]`);
      try { if (variantJson) return Number(JSON.parse(variantJson.textContent).price); } catch (e) { /* fall through */ }
      return null;
    }

    // Products without the set picker: a quantity typed in the box survives the re-render a colour change
    // triggers (Bondi, 18 Nov 2026). Set picker products keep their own count.
    restoreQuantity() {
      if (!this.form || this.form.querySelector('[data-set-quantity]')) return;
      const quantity = this.form.elements.namedItem('quantity');
      const wanted = saved[this.formId].quantity;
      if (!quantity || wanted == null || String(quantity.value) === String(wanted)) return;
      this.restoring = true;
      quantity.value = wanted;
      quantity.dispatchEvent(new Event('change', { bubbles: true }));
      this.restoring = false;
      // Products with a "Custom" button (Bondi): show the stepper again rather than the closed button
      const stepper = quantity.closest('.option-stepper');
      if (stepper && stepper.hidden && Number(wanted) > 1) {
        stepper.hidden = false;
        const custom = stepper.parentElement.querySelector('[data-option-custom]');
        if (custom) custom.hidden = true;
      }
    }

    beforeSubmit(event) {
      if (event.target !== this.form) return;
      const extras = this.selectedLines();
      if (!extras.length) return;

      const idInput = this.form.elements.namedItem('id');
      const quantityInput = this.form.elements.namedItem('quantity');
      // The cart lists the last line of an items[] add first, so the product goes last to sit at the top of the cart
      const lines = extras.slice().reverse().concat([{ id: idInput.value, quantity: quantityInput ? quantityInput.value : 1 }]);

      const added = [];
      lines.forEach((line, index) => {
        ['id', 'quantity'].forEach((key) => {
          const hidden = document.createElement('input');
          hidden.type = 'hidden';
          hidden.name = `items[${index}][${key}]`;
          hidden.value = line[key];
          this.form.appendChild(hidden);
          added.push(hidden);
        });
      });

      // The theme builds its FormData synchronously in its submit handler; put the form back straight after.
      [idInput, quantityInput].forEach((input) => { if (input) input.disabled = true; });
      setTimeout(() => {
        added.forEach((input) => input.remove());
        [idInput, quantityInput].forEach((input) => { if (input) input.disabled = false; });
      });
    }

    escape(value) {
      return String(value).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
    }

    formatMoney(cents) {
      const fmt = (decimals, thousands, decimal) => {
        const parts = (cents / 100).toFixed(decimals).split('.');
        parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, thousands);
        return parts.join(decimal);
      };
      return String(this.config.moneyFormat || '${{amount}}').replace(/<[^>]*>/g, '').replace(/\{\{\s*(\w+)\s*\}\}/, (_, key) => {
        switch (key) {
          case 'amount_no_decimals': return fmt(0, ',', '.');
          case 'amount_with_comma_separator': return fmt(2, '.', ',');
          case 'amount_no_decimals_with_comma_separator': return fmt(0, '.', ',');
          default: return fmt(2, ',', '.');
        }
      });
    }
  }

  customElements.define('complete-the-look', CompleteTheLook);
})();
