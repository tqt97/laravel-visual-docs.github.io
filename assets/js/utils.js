window.LVD = window.LVD || {};
LVD.slug = (s) => String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
LVD.esc = (s) => String(s ?? '').replace(/[&<>\"]/g, m => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m]));
LVD.routeParts = () => location.hash.replace(/^#\//, '').split('/').filter(Boolean);
LVD.getPage = (id) => (window.LVD_PAGES || {})[id] || (window.LVD_PAGES || {}).overview;
