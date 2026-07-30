class RecentlyViewedProducts extends HTMLElement {
  connectedCallback() {
    this.observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      this.observer.disconnect();
      this.load();
    }, { rootMargin: '400px 0px' });
    this.observer.observe(this);
  }

  disconnectedCallback() {
    this.observer?.disconnect();
  }

  async load() {
    let ids = [];
    try {
      ids = JSON.parse(localStorage.getItem('viewedProducts') || '[]');
    } catch {
      ids = [];
    }
    ids = ids.filter((id) => String(id) !== String(this.dataset.currentProductId)).slice(0, Number(this.dataset.limit) || 4);
    if (!ids.length) {
      this.remove();
      return;
    }

    const url = new URL(this.dataset.url, window.location.origin);
    url.searchParams.set('q', ids.map((id) => `id:${id}`).join(' OR '));
    url.searchParams.set('resources[type]', 'product');
    url.searchParams.set('resources[limit]', String(ids.length));
    url.searchParams.set('section_id', this.dataset.sectionId);

    try {
      const response = await fetch(url, { headers: { Accept: 'text/html' } });
      if (!response.ok) throw new Error();
      const html = new DOMParser().parseFromString(await response.text(), 'text/html');
      const replacement = html.querySelector(`recently-viewed-products[data-section-id="${this.dataset.sectionId}"]`);
      const content = replacement?.querySelector('[data-recently-viewed-content]');
      if (!content) {
        this.remove();
        return;
      }
      this.replaceChildren(content);
      this.setAttribute('aria-hidden', 'false');
    } catch {
      this.remove();
    }
  }
}

if (!customElements.get('recently-viewed-products')) {
  customElements.define('recently-viewed-products', RecentlyViewedProducts);
}
