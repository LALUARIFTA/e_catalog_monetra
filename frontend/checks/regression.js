// Run in the browser console after loading frontend/index.html.
// Removing dialog focus handling or active mobile navigation must fail this check.
(() => {
    const assert = (condition, message) => { if (!condition) throw new Error(message); };
    const mobile = document.querySelector('#mobileNavigation');
    assert(mobile, 'Mobile navigation exists');
    for (const tab of ['dashboard', 'catalog', 'analytics', 'compare', 'specs']) {
        switchMainTab(tab);
        assert(!document.getElementById(`view-${tab}`).classList.contains('hidden'), `${tab} is visible`);
        assert(mobile.querySelector(`[data-tab="${tab}"]`).getAttribute('aria-current') === 'page', `${tab} is active`);
    }
    openAddProductModal();
    assert(document.getElementById('appShell').inert, 'Background is inert while dialog is open');
    assert(document.getElementById('addProductModal').contains(document.activeElement), 'Focus enters dialog');
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    assert(document.getElementById('addProductModal').inert, 'Escape closes dialog');
    assert(!document.getElementById('appShell').inert, 'Background is restored');
    assert(escapeHTML('<img src=x onerror="alert(1)">').includes('&lt;'), 'User content is escaped');
    switchMainTab('dashboard');
    console.info('Monetra regression checks passed.');
})();
