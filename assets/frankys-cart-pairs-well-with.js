/*
 * FRANKY'S cart: <cart-pairs-item>, one suggestion in the cart drawer (snippets/cart-pairs-well-with.liquid).
 *
 * The add to cart, colour swatches, quantity selector and cart refresh are the theme's own. This opens the options and keeps
 * the variant, quantity, price and photo of the row in step with them.
 */
(function () {
  if (customElements.get('cart-pairs-item')) return;

  class CartPairsItem extends HTMLElement {
    connectedCallback() {
      this.abortController = new AbortController();
      const { signal } = this.abortController;

      this.item = JSON.parse(this.querySelector('[data-item-json]').textContent);
      this.selected = this.item.selected;
      this.inputs = [...this.querySelectorAll('[data-option-position]')];
      this.quantityInput = this.querySelector('[name="quantity"]');
      this.quantityInput.value = this.item.units;

      this.querySelector('[data-item-toggle]').addEventListener('click', () => this.toggle(), { signal });

      this.addEventListener('change', (event) => {
        const { optionPosition } = event.target.dataset;
        if (optionPosition) {
          this.selected[optionPosition - 1] = this.item.options[optionPosition - 1][event.target.value];
        }
        this.update();
      }, { signal });

      // No size to match: Add asks for it first. On the way down, so the theme's product form doesn't see this submit.
      this.addEventListener('submit', (event) => {
        if (this.variant) return;
        event.preventDefault();
        event.stopPropagation();
        this.toggle(true);
        this.inputs.find((input) => this.selected[input.dataset.optionPosition - 1] === null && !input.labels[0].classList.contains('is-disabled'))?.focus();
      }, { signal, capture: true });

      this.update();
    }

    disconnectedCallback() {
      this.abortController.abort();
    }

    get variant() {
      return this.item.variants.find((variant) => variant.options.every((value, index) => value === this.selected[index]));
    }

    // The variants left with the given options, "null" being any
    matching(options) {
      return this.item.variants.filter((variant) => variant.options.every((value, index) => options[index] === null || options[index] === value));
    }

    // One row open at a time
    toggle(open = this.querySelector('[data-item-options]').hidden) {
      if (open) this.closest('.cart-pairs').querySelectorAll('cart-pairs-item').forEach((item) => item !== this && item.toggle(false));
      this.querySelector('[data-item-options]').hidden = !open;
      this.querySelector('[data-item-toggle]').setAttribute('aria-expanded', open);
      if (open) this.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    }

    update() {
      const { options, covers, hasVariants, hideSingleQuantity, strings, title } = this.item;
      const { variant, selected } = this;

      this.inputs.forEach((input) => {
        const index = input.dataset.optionPosition - 1;
        const value = options[index][input.value];
        const available = this.matching(Object.assign([...selected], { [index]: value })).some((match) => match.available);
        input.checked = value === selected[index];
        input.labels[0].classList.toggle('is-disabled', !available);
      });
      this.querySelectorAll('[data-option-label]').forEach((label) => {
        label.textContent = selected[label.dataset.optionLabel - 1] ?? '';
      });

      // Quantity, up to the units left
      const max = variant?.stock > 0 ? variant.stock : Infinity;
      const quantity = Math.min(Math.max(1, parseInt(this.quantityInput.value, 10) || 1), max);
      if (Number.isFinite(max)) this.quantityInput.max = max;
      else this.quantityInput.removeAttribute('max');
      this.quantityInput.value = quantity;
      this.quantityInput.dispatchEvent(new Event('input')); // refreshes the theme's - and + buttons

      // "Clay / King" like the cart items, then the quantity. A product without variants always has its quantity to click on.
      const details = hasVariants ? [selected.filter((value) => value !== null).join(' / ')] : [];
      if (quantity > 1 || !hideSingleQuantity || !hasVariants) {
        details.push(`${strings.quantity} ${quantity}` + (covers > 1 ? ` (${strings.serves} ${quantity * covers})` : ''));
      }
      this.querySelector('[data-item-details]').textContent = details.join(', ');

      // Until a size is picked: the lowest price, as "From $73.50" when they differ
      const matching = this.matching(selected);
      const inStock = matching.filter((match) => match.available);
      const matches = variant || !inStock.length ? matching : inStock;
      const prices = matches.map((match) => match.price);
      const price = this.formatMoney(Math.min(...prices) * quantity);
      this.querySelector('[data-item-price]').textContent = new Set(prices).size > 1 ? strings.fromPrice.replace('[price]', price) : price;

      const image = this.querySelector('[data-item-image]');
      if (matches[0]?.image && image.getAttribute('src') !== matches[0].image) image.src = matches[0].image;

      const soldOut = Boolean(variant) && !variant.available;
      const label = soldOut ? strings.soldOut : strings.add;
      const button = this.querySelector('[type="submit"]');
      const content = button.querySelector('button-content');
      button.disabled = soldOut;
      button.setAttribute('aria-label', `${label}: ${title}`);
      if (content.textContent !== label) {
        content.textContent = label;
        if (content.hasAttribute('up-text')) content.setAttribute('up-text', label);
      }
      this.querySelector('[name="id"]').value = variant?.id ?? '';
    }

    formatMoney(cents) {
      const amount = (cents / 100).toLocaleString('en-AU', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
      return this.item.moneyFormat.replace(/<[^>]*>/g, '').replace(/\{\{.*?\}\}/, amount);
    }
  }

  customElements.define('cart-pairs-item', CartPairsItem);
})();
