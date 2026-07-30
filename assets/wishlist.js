const STORAGE_KEY = 'theme-wishlist-v1';
const MAX_ITEMS = 30;

const readItems = () => {
  try {
    const value = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    return Array.isArray(value) ? value : [];
  } catch {
    return [];
  }
};

const writeItems = (items) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items.slice(0, MAX_ITEMS)));
  document.dispatchEvent(new CustomEvent('theme:wishlist-changed', { detail: { items } }));
};

const createItem = (button) => ({
  handle: button.dataset.wishlistHandle || '',
  url: button.dataset.wishlistUrl || '',
  title: button.dataset.wishlistTitle || '',
  image: button.dataset.wishlistImage || '',
  price: button.dataset.wishlistPrice || '',
});

const updateButtons = (items) => {
  const handles = new Set(items.map((item) => item.handle));
  document.querySelectorAll('[data-wishlist-button]').forEach((button) => {
    const active = handles.has(button.dataset.wishlistHandle);
    button.setAttribute('aria-pressed', String(active));
    const label = button.querySelector('[data-wishlist-label]');
    if (label) {
      label.textContent = active ? window.themeWishlistStrings.remove : window.themeWishlistStrings.add;
    }
    button.setAttribute(
      'aria-label',
      `${active ? window.themeWishlistStrings.remove : window.themeWishlistStrings.add}: ${button.dataset.wishlistTitle || ''}`
    );
  });
};

const createListItem = (item) => {
  const listItem = document.createElement('li');
  listItem.className = 'wishlist-dialog__item';

  const image = document.createElement('img');
  image.className = 'wishlist-dialog__image';
  image.loading = 'lazy';
  image.width = 160;
  image.height = 160;
  image.alt = '';
  if (item.image) image.src = item.image;

  const details = document.createElement('div');
  const link = document.createElement('a');
  link.className = 'wishlist-dialog__title';
  link.href = item.url;
  link.textContent = item.title;
  const price = document.createElement('p');
  price.className = 'wishlist-dialog__price';
  price.textContent = item.price;
  details.append(link, price);

  const remove = document.createElement('button');
  remove.type = 'button';
  remove.className = 'wishlist-dialog__remove';
  remove.dataset.wishlistRemove = item.handle;
  remove.setAttribute('aria-label', `${window.themeWishlistStrings.remove}: ${item.title}`);
  remove.innerHTML =
    '<svg class="icon" aria-hidden="true" viewBox="0 0 24 24" fill="none"><path d="M18 6 6 18M6 6l12 12" stroke="currentColor" stroke-width="1.6"/></svg>';

  listItem.append(image, details, remove);
  return listItem;
};

const renderDrawer = (items) => {
  const list = document.querySelector('[data-wishlist-items]');
  const empty = document.querySelector('[data-wishlist-empty]');
  if (list) {
    list.replaceChildren(...items.map(createListItem));
  }
  if (empty) empty.hidden = items.length > 0;
  document.querySelectorAll('[data-wishlist-count]').forEach((count) => {
    count.textContent = String(items.length);
    count.hidden = items.length === 0;
  });
  updateButtons(items);
};

const toggleItem = (button) => {
  const item = createItem(button);
  if (!item.handle) return;
  const items = readItems();
  const existing = items.findIndex((saved) => saved.handle === item.handle);
  if (existing >= 0) items.splice(existing, 1);
  else items.unshift(item);
  writeItems(items);
};

document.addEventListener('click', (event) => {
  const target = event.target instanceof Element ? event.target : null;
  const toggle = target?.closest('[data-wishlist-button]');
  if (toggle) {
    event.preventDefault();
    event.stopPropagation();
    toggleItem(toggle);
    return;
  }

  const open = target?.closest('[data-wishlist-open]');
  if (open) {
    const dialog = document.getElementById('wishlist-dialog');
    if (dialog instanceof HTMLDialogElement) dialog.showModal();
    return;
  }

  const close = target?.closest('[data-wishlist-close]');
  if (close) {
    const dialog = close.closest('dialog');
    if (dialog instanceof HTMLDialogElement) dialog.close();
    return;
  }

  const remove = target?.closest('[data-wishlist-remove]');
  if (remove) {
    writeItems(readItems().filter((item) => item.handle !== remove.dataset.wishlistRemove));
    return;
  }

  if (target?.closest('[data-wishlist-clear]')) writeItems([]);
});

document.addEventListener('theme:wishlist-changed', (event) => {
  renderDrawer(event.detail?.items || readItems());
});

window.themeWishlistStrings ||= {
  add: 'Add to wishlist',
  remove: 'Remove from wishlist',
};

renderDrawer(readItems());
