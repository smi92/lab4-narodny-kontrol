// Все иконки в одном месте
const ICONS = {
    logo: `<svg viewBox="0 0 24 24"><rect width="24" height="24" rx="4" fill="#1c5d99"/><text x="12" y="16" font-size="10" fill="#fff" text-anchor="middle" font-family="Arial">НК</text></svg>`,
    home: `<svg viewBox="0 0 24 24"><path d="M3 11L12 3l9 8v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z" fill="none" stroke="currentColor" stroke-width="2"/></svg>`,
    list: `<svg viewBox="0 0 24 24"><path d="M4 6h16M4 12h16M4 18h16" stroke="currentColor" stroke-width="2"/></svg>`,
    map: `<svg viewBox="0 0 24 24"><path d="M12 22s7-6 7-12a7 7 0 1 0-14 0c0 6 7 12 7 12z" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="10" r="2.5" fill="none" stroke="currentColor" stroke-width="2"/></svg>`,
    bus: `<svg viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="13" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="8" cy="19" r="1.5" fill="currentColor"/><circle cx="16" cy="19" r="1.5" fill="currentColor"/></svg>`,
    search: `<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="6" fill="none" stroke="currentColor" stroke-width="2"/><path d="M20 20l-4-4" stroke="currentColor" stroke-width="2"/></svg>`,
    photo: `<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="8" cy="10" r="1.5" fill="currentColor"/><path d="M4 18l5-5 3 3 4-4 4 4" fill="none" stroke="currentColor" stroke-width="2"/></svg>`,
    // Категории
    scales: `<svg viewBox="0 0 24 24"><path d="M12 3v18M5 7h14M7 7l-3 6h6L7 7zM17 7l-3 6h6l-3-6z" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>`,
    tree: `<svg viewBox="0 0 24 24"><circle cx="12" cy="9" r="6" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M12 15v6M9 21h6" stroke="currentColor" stroke-width="1.6"/></svg>`,
    pipe: `<svg viewBox="0 0 24 24"><path d="M4 8h10a4 4 0 0 1 4 4v8M18 4v8" fill="none" stroke="currentColor" stroke-width="1.8"/></svg>`,
    cart: `<svg viewBox="0 0 24 24"><path d="M3 4h2l2 12h11l2-8H6" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="9" cy="20" r="1.5" fill="currentColor"/><circle cx="17" cy="20" r="1.5" fill="currentColor"/></svg>`,
    warn: `<svg viewBox="0 0 24 24"><path d="M12 3l10 18H2L12 3z" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M12 9v5M12 17v1" stroke="currentColor" stroke-width="1.8"/></svg>`,
    eco: `<svg viewBox="0 0 24 24"><path d="M4 20c0-8 6-14 16-14 0 10-6 14-14 14M4 20c4-4 8-6 12-8" fill="none" stroke="currentColor" stroke-width="1.8"/></svg>`,
    no: `<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M6 6l12 12" stroke="currentColor" stroke-width="1.8"/></svg>`,
    drop: `<svg viewBox="0 0 24 24"><path d="M12 3c4 5 6 8 6 11a6 6 0 0 1-12 0c0-3 2-6 6-11z" fill="none" stroke="currentColor" stroke-width="1.8"/></svg>`,
    trash: `<svg viewBox="0 0 24 24"><path d="M5 7h14M9 7V4h6v3M7 7l1 13h8l1-13" fill="none" stroke="currentColor" stroke-width="1.8"/></svg>`,
    car: `<svg viewBox="0 0 24 24"><path d="M4 14l2-5h12l2 5v4H4v-4z" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="8" cy="18" r="1.5" fill="currentColor"/><circle cx="16" cy="18" r="1.5" fill="currentColor"/></svg>`,
    question: `<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M9.5 9a2.5 2.5 0 1 1 3.5 2.3c-1 .5-1 1-1 2M12 17v1" fill="none" stroke="currentColor" stroke-width="1.8"/></svg>`,
    // Камера/загрузка
    camera: `<svg viewBox="0 0 24 24"><path d="M4 8h3l1-2h8l1 2h3v12H4V8z" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="12" cy="14" r="3.5" fill="none" stroke="currentColor" stroke-width="1.8"/></svg>`
};

// Автоподстановка: ищем все [data-icon] и вставляем SVG
document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('[data-icon]').forEach(el => {
        const name = el.getAttribute('data-icon');
        if (ICONS[name]) {
            el.innerHTML = ICONS[name];
        }
    });
});