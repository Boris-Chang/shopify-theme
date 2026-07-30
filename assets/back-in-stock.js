import { StandardEvents } from '@shopify/events';

class BackInStock extends HTMLElement {
  connectedCallback() {
    this.section = this.closest('.shopify-section, dialog');
    this.section?.addEventListener(StandardEvents.productSelect, this.handleProductSelect);
  }

  disconnectedCallback() {
    this.section?.removeEventListener(StandardEvents.productSelect, this.handleProductSelect);
  }

  handleProductSelect = (event) => {
    if (!(event.target instanceof Element) || event.target.closest('product-card')) return;
    event.promise
      .then(({ detail }) => {
        if (!detail?.resource) return;
        if (detail.productId && detail.productId !== this.dataset.productId) return;
        const variant = detail.resource;
        this.hidden = Boolean(variant.available);
        const variantInput = this.querySelector('[data-restock-variant]');
        if (variantInput) variantInput.value = variant.title || '';
        const messageInput = this.querySelector('[data-restock-message]');
        if (messageInput) {
          messageInput.value = `${this.dataset.productTitle || ''} — ${variant.title || ''} — ${window.location.href}`;
        }
      })
      .catch(() => {});
  };
}

if (!customElements.get('back-in-stock')) {
  customElements.define('back-in-stock', BackInStock);
}
