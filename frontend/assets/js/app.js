        // MASTER CATALOG DATA STORE
        let catalogData = [
            {
                id: 1,
                title: "MacBook Pro 16 M3 Max",
                brand: "Apple",
                category: "laptop",
                categoryName: "Laptop & Workstation",
                price: 34999000,
                rating: 4.9,
                reviews: 128,
                stock: 45,
                sku: "APL-MBP-16M3",
                warranty: "2 Tahun Apple Official",
                image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500&auto=format&fit=crop&q=80",
                specs: {
                    processor: "Apple M3 Max 16-Core",
                    memory: "36GB Unified Memory",
                    storage: "1TB SuperFast SSD",
                    display: "16.2\" Liquid Retina XDR 120Hz"
                }
            },
            {
                id: 2,
                title: "iPhone 15 Pro Max 256GB",
                brand: "Apple",
                category: "phone",
                categoryName: "Smartphone & Tablet",
                price: 23999000,
                rating: 4.8,
                reviews: 210,
                stock: 80,
                sku: "APL-IP15-PM",
                warranty: "1 Tahun iBox Official",
                image: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=500&auto=format&fit=crop&q=80",
                specs: {
                    processor: "A17 Pro Bionic Chip",
                    memory: "8GB RAM",
                    storage: "256GB NVMe",
                    display: "6.7\" Super Retina XDR OLED"
                }
            },
            {
                id: 3,
                title: "Sony WH-1000XM5 Noise Cancelling",
                brand: "Sony",
                category: "audio",
                categoryName: "Audio & Wearables",
                price: 5499000,
                rating: 4.9,
                reviews: 95,
                stock: 120,
                sku: "SNY-WH1000-XM5",
                warranty: "1 Tahun Sony Indonesia",
                image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&auto=format&fit=crop&q=80",
                specs: {
                    processor: "Sony V1 Integrated Processor",
                    battery: "30 Jam Playtime",
                    feature: "Auto NC Optimizer",
                    driver: "30mm Precision Driver"
                }
            },
            {
                id: 4,
                title: "ASUS ROG Zephyrus G16 OLED",
                brand: "ASUS",
                category: "laptop",
                categoryName: "Laptop & Workstation",
                price: 38500000,
                rating: 4.7,
                reviews: 54,
                stock: 18,
                sku: "ASU-ROG-G16",
                warranty: "2 Tahun ASUS VIP",
                image: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=500&auto=format&fit=crop&q=80",
                specs: {
                    processor: "Intel Core Ultra 9 185H",
                    memory: "32GB LPDDR5X",
                    storage: "2TB PCIe 4.0 SSD",
                    display: "16\" ROG Nebula OLED 240Hz"
                }
            },
            {
                id: 5,
                title: "Samsung Galaxy S24 Ultra 5G",
                brand: "Samsung",
                category: "phone",
                categoryName: "Smartphone & Tablet",
                price: 21999000,
                rating: 4.8,
                reviews: 140,
                stock: 65,
                sku: "SAM-S24U-512",
                warranty: "1 Tahun SEIN Indonesia",
                image: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=500&auto=format&fit=crop&q=80",
                specs: {
                    processor: "Snapdragon 8 Gen 3 Galaxy",
                    memory: "12GB RAM",
                    storage: "512GB Storage",
                    display: "6.8\" Dynamic AMOLED 2X 120Hz"
                }
            },
            {
                id: 6,
                title: "Dell XPS 13 Plus Touch OLED",
                brand: "Dell",
                category: "laptop",
                categoryName: "Laptop & Workstation",
                price: 29800000,
                rating: 4.6,
                reviews: 42,
                stock: 22,
                sku: "DEL-XPS13-PLUS",
                warranty: "1 Tahun Dell Onsite",
                image: "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=500&auto=format&fit=crop&q=80",
                specs: {
                    processor: "Intel Core i7-1360P",
                    memory: "16GB LPDDR5",
                    storage: "1TB NVMe SSD",
                    display: "13.4\" 3.5K OLED Touch"
                }
            }
        ];

        // MONTHLY TREN CHART DATA (Reference Cash Flow Chart)
        const chartMonthlyData = {
            income: [
                { month: 'Jan', value: 18500, label: 'Rp 18.5 Jt' },
                { month: 'Feb', value: 22400, label: 'Rp 22.4 Jt' },
                { month: 'Mar', value: 19800, label: 'Rp 19.8 Jt' },
                { month: 'Apr', value: 25100, label: 'Rp 25.1 Jt' },
                { month: 'May', value: 21000, label: 'Rp 21.0 Jt' },
                { month: 'Jun', value: 28400, label: 'Rp 28.4 Jt' },
                { month: 'Jul', value: 31200, label: 'Rp 31.2 Jt' },
                { month: 'Aug', value: 38689, label: 'Rp 38.689 Jt', active: true },
                { month: 'Sep', value: 27500, label: 'Rp 27.5 Jt' },
                { month: 'Oct', value: 29000, label: 'Rp 29.0 Jt' },
                { month: 'Nov', value: 34100, label: 'Rp 34.1 Jt' },
                { month: 'Dec', value: 42500, label: 'Rp 42.5 Jt' }
            ],
            expense: [
                { month: 'Jan', value: 12500, label: 'Rp 12.5 Jt' },
                { month: 'Feb', value: 14400, label: 'Rp 14.4 Jt' },
                { month: 'Mar', value: 13800, label: 'Rp 13.8 Jt' },
                { month: 'Apr', value: 16100, label: 'Rp 16.1 Jt' },
                { month: 'May', value: 15000, label: 'Rp 15.0 Jt' },
                { month: 'Jun', value: 18400, label: 'Rp 18.4 Jt' },
                { month: 'Jul', value: 19200, label: 'Rp 19.2 Jt' },
                { month: 'Aug', value: 21450, label: 'Rp 21.45 Jt', active: true },
                { month: 'Sep', value: 17500, label: 'Rp 17.5 Jt' },
                { month: 'Oct', value: 19000, label: 'Rp 19.0 Jt' },
                { month: 'Nov', value: 22100, label: 'Rp 22.1 Jt' },
                { month: 'Dec', value: 26500, label: 'Rp 26.5 Jt' }
            ],
            savings: [
                { month: 'Jan', value: 850, label: '85 Unit' },
                { month: 'Feb', value: 920, label: '92 Unit' },
                { month: 'Mar', value: 890, label: '89 Unit' },
                { month: 'Apr', value: 1100, label: '110 Unit' },
                { month: 'May', value: 1050, label: '105 Unit' },
                { month: 'Jun', value: 1240, label: '124 Unit' },
                { month: 'Jul', value: 1310, label: '131 Unit' },
                { month: 'Aug', value: 1420, label: '142 Unit', active: true },
                { month: 'Sep', value: 1250, label: '125 Unit' },
                { month: 'Oct', value: 1300, label: '130 Unit' },
                { month: 'Nov', value: 1510, label: '151 Unit' },
                { month: 'Dec', value: 1850, label: '185 Unit' }
            ]
        };

        // STATE APP
        let currentTab = 'dashboard';
        let currentCategory = 'all';
        let comparisonList = [1, 2]; // Default 2 items for comparison
        let inquiryBag = [];

        // INITIALIZATION
        window.addEventListener('DOMContentLoaded', () => {
            renderDashboard();
            renderCatalogCategoriesBar();
            renderCatalogGrid();
            renderCompareTable();
            renderSpecsTable();
            renderInteractiveBarChart('income');
            updatePillNavPosition('dashboard');
            updateCompareBadge();
            updateInquiryUI();
            initializeAccessibility();
        });

        // 1. TOP NAV SLIDING PILL ANIMATION & TAB SWITCHING
        function switchMainTab(tabName) {
            if (!['dashboard', 'catalog', 'analytics', 'compare', 'specs'].includes(tabName)) return;
            currentTab = tabName;
            document.querySelectorAll('[data-tab]').forEach(button => {
                if (button.dataset.tab === tabName) button.setAttribute('aria-current', 'page');
                else button.removeAttribute('aria-current');
            });
            
            // Hide all tab views
            const views = ['dashboard', 'catalog', 'analytics', 'compare', 'specs'];
            views.forEach(v => {
                const el = document.getElementById(`view-${escapeHTML(v)}`);
                if (el) el.classList.add('hidden');

                // Top nav button styling
                const btn = document.getElementById(`btn-tab-${escapeHTML(v)}`);
                if (btn) {
                    btn.classList.remove('text-white');
                    btn.classList.add('text-slate-500');
                }

                // Sidebar icon styling
                const sideBtn = document.getElementById(`side-${escapeHTML(v)}`);
                if (sideBtn) {
                    sideBtn.classList.remove('bg-obsidian', 'text-lime-accent');
                    sideBtn.classList.add('text-slate-400');
                }
            });

            // Show selected view
            const activeView = document.getElementById(`view-${tabName}`);
            if (activeView) activeView.classList.remove('hidden');

            // Highlight active top nav button
            const activeNavBtn = document.getElementById(`btn-tab-${tabName}`);
            if (activeNavBtn) {
                activeNavBtn.classList.remove('text-slate-500');
                activeNavBtn.classList.add('text-white');
            }

            // Highlight active sidebar button
            const activeSideBtn = document.getElementById(`side-${tabName}`);
            if (activeSideBtn) {
                activeSideBtn.classList.remove('text-slate-400');
                activeSideBtn.classList.add('bg-obsidian', 'text-lime-accent');
            }

            // Move the background sliding pill
            updatePillNavPosition(tabName);

            // Scroll container top
            document.getElementById('mainScrollContainer').scrollTop = 0;
        }

        function updatePillNavPosition(tabName) {
            const pillBg = document.getElementById('navPillBg');
            const targetBtn = document.getElementById(`btn-tab-${tabName}`);
            if (pillBg && targetBtn) {
                const leftPos = targetBtn.offsetLeft;
                const width = targetBtn.offsetWidth;
                pillBg.style.left = `${leftPos}px`;
                pillBg.style.width = `${width}px`;
            }
        }

        // 2. DASHBOARD CONTENT RENDERER
        function renderDashboard() {
            // Render 3 top featured catalog cards in dashboard
            const featuredContainer = document.getElementById('dashboardFeaturedGrid');
            if (!featuredContainer) return;

            const items = catalogData.slice(0, 3);
            featuredContainer.innerHTML = items.map(item => `
                <div role="button" tabindex="0" onclick="openProductDetailModal(${item.id})" class="bg-slate-50 border border-slate-100 rounded-2xl p-4 flex items-center justify-between hover:bg-lime-light/30 transition cursor-pointer group">
                    <div class="flex items-center gap-3">
                        <img src="${escapeHTML(item.image)}" alt="${escapeHTML(item.title)}" class="w-12 h-12 rounded-xl object-contain bg-white p-1 shadow-sm">
                        <div>
                            <h4 class="font-bold text-xs text-slate-900 group-hover:text-obsidian transition">${escapeHTML(item.title)}</h4>
                            <span class="text-[10px] font-semibold text-slate-400">${escapeHTML(item.categoryName)}</span>
                        </div>
                    </div>
                    <div class="text-right">
                        <span class="text-xs font-extrabold text-slate-900 block">${formatIDR(item.price)}</span>
                        <span class="text-[10px] font-bold text-emerald-600">★ ${item.rating}</span>
                    </div>
                </div>
            `).join('');
        }

        // 3. INTERACTIVE BAR CHART (Reference Cash Flow Chart)
        function renderInteractiveBarChart(metric = 'income') {
            const container = document.getElementById('barChartContainer');
            if (!container) return;

            const data = chartMonthlyData[metric];
            const maxVal = Math.max(...data.map(d => d.value));

            container.innerHTML = data.map(d => {
                const heightPercent = Math.round((d.value / maxVal) * 100);
                const isActive = d.active;
                
                return `
                    <div role="button" tabindex="0" aria-label="${d.month}: ${d.label}" class="flex-1 flex flex-col items-center h-full justify-end group relative cursor-pointer" onclick="setActiveChartBar('${metric}', '${d.month}')">
                        <!-- Floating Black Tooltip Pill (Monetra Reference Tooltip) -->
                        <div class="absolute -top-10 opacity-0 group-hover:opacity-100 transition-opacity bg-obsidian text-white text-[11px] font-bold px-2.5 py-1 rounded-full shadow-lg z-20 pointer-events-none whitespace-nowrap">
                            ${d.label}
                        </div>

                        <!-- Bar Pillar -->
                        <div class="w-full max-w-[28px] sm:max-w-[36px] rounded-t-xl transition-all duration-500 ${isActive ? 'bg-lime-accent shadow-glow-lime' : 'bg-slate-100 hover:bg-slate-200'}" style="height: ${heightPercent}%;">
                        </div>

                        <!-- Month Label -->
                        <span class="text-[10px] sm:text-xs font-bold mt-2 ${isActive ? 'text-slate-900 font-extrabold' : 'text-slate-400'}">${d.month}</span>
                    </div>
                `;
            }).join('');
        }

        function switchChartMetric(metric) {
            ['income', 'expense', 'savings'].forEach(m => {
                const btn = document.getElementById(`chartMetric-${m}`);
                if (btn) {
                    if (m === metric) {
                        btn.className = 'text-xs font-extrabold text-slate-900 border-b-2 border-slate-900 pb-1';
                    } else {
                        btn.className = 'text-xs font-semibold text-slate-400 hover:text-slate-700 pb-1';
                    }
                }
            });

            const displays = {
                income: 'Rp 342.323.440',
                expense: 'Rp 214.500.000',
                savings: '1.420 Unit Inventaris'
            };
            document.getElementById('chartTotalDisplay').innerText = displays[metric];
            renderInteractiveBarChart(metric);
        }

        function setActiveChartBar(metric, month) {
            chartMonthlyData[metric].forEach(d => {
                d.active = (d.month === month);
            });
            renderInteractiveBarChart(metric);
        }

        // 4. CATALOG GRID & CATEGORY SUB-MENU TABS
        function renderCatalogCategoriesBar() {
            const bar = document.getElementById('categoryTabsBar');
            if (!bar) return;

            const categories = [
                { key: 'all', label: 'Semua Perangkat', icon: 'fa-shapes' },
                { key: 'laptop', label: 'Laptop & Workstation', icon: 'fa-laptop' },
                { key: 'phone', label: 'Smartphone & Tablet', icon: 'fa-mobile-screen-button' },
                { key: 'audio', label: 'Audio & Wearables', icon: 'fa-headphones' },
                { key: 'smarthome', label: 'Smart Home', icon: 'fa-house' }
            ];

            bar.innerHTML = categories.map(cat => `
                <button onclick="filterCatalogCategory('${cat.key}')" class="px-4 py-2 rounded-full text-xs font-bold transition flex items-center gap-2 shrink-0 ${currentCategory === cat.key ? 'bg-obsidian text-lime-accent shadow-sm' : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200/60'}">
                    <i class="fa-solid ${cat.icon}"></i>
                    <span>${cat.label}</span>
                </button>
            `).join('');
        }

        function filterCatalogCategory(catKey) {
            currentCategory = catKey;
            renderCatalogCategoriesBar();
            renderCatalogGrid();
            if (currentTab !== 'catalog') {
                switchMainTab('catalog');
            }
        }

        function filterBrand(brandName) {
            filterCatalogCategory('all');
            document.getElementById('catalogSearchInput').value = brandName;
            renderCatalogGrid();
            showToast(`Menampilkan produk brand: ${brandName}`, 'info');
        }

        function renderCatalogGrid() {
            const grid = document.getElementById('catalogGrid');
            if (!grid) return;

            const searchQuery = document.getElementById('catalogSearchInput')?.value.toLowerCase() || '';
            const sortVal = document.getElementById('catalogSortSelect')?.value || 'default';

            let filtered = catalogData.filter(item => {
                const matchesCat = (currentCategory === 'all' || item.category === currentCategory);
                const matchesSearch = item.title.toLowerCase().includes(searchQuery) || item.brand.toLowerCase().includes(searchQuery) || item.categoryName.toLowerCase().includes(searchQuery);
                return matchesCat && matchesSearch;
            });

            // Sorting
            if (sortVal === 'price-low') filtered.sort((a,b) => a.price - b.price);
            if (sortVal === 'price-high') filtered.sort((a,b) => b.price - a.price);
            if (sortVal === 'rating') filtered.sort((a,b) => b.rating - a.rating);

            if (filtered.length === 0) {
                grid.innerHTML = `
                    <div class="col-span-full py-12 text-center bg-white rounded-[24px] border border-slate-100">
                        <i class="fa-solid fa-box-open text-4xl text-slate-300 mb-2"></i>
                        <h4 class="font-bold text-slate-700 text-sm">Tidak ada produk ditemukan</h4>
                        <p class="text-xs text-slate-400">Coba ubah kata kunci pencarian atau filter kategori.</p>
                    </div>
                `;
                return;
            }

            grid.innerHTML = filtered.map(item => `
                <div class="bg-white rounded-[24px] p-5 border border-card-border shadow-bento hover:shadow-bento-hover transition-all duration-300 flex flex-col justify-between group">
                    <div>
                        <!-- Image & Stock Badge -->
                        <div class="relative w-full h-44 bg-slate-50 rounded-2xl p-4 flex items-center justify-center mb-4 overflow-hidden border border-slate-100">
                            <img src="${escapeHTML(item.image)}" alt="${escapeHTML(item.title)}" class="max-h-36 object-contain group-hover:scale-105 transition-transform duration-300">
                            <span class="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[10px] font-extrabold bg-white/90 backdrop-blur-md text-slate-800 shadow-sm">
                                ${escapeHTML(item.brand)}
                            </span>
                            <span class="absolute top-3 right-3 px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-600">
                                Stok ${item.stock}
                            </span>
                        </div>

                        <span class="text-[10px] font-bold text-slate-400 uppercase tracking-widest">${escapeHTML(item.categoryName)}</span>
                        <h3 class="font-extrabold text-slate-900 text-sm mt-0.5 line-clamp-1 group-hover:text-lime-dark transition">${escapeHTML(item.title)}</h3>

                        <!-- Specs preview pills -->
                        <div class="flex flex-wrap gap-1.5 mt-3">
                            <span class="bg-slate-100 text-slate-600 text-[10px] font-medium px-2 py-0.5 rounded-md">${escapeHTML(Object.values(item.specs)[0])}</span>
                            <span class="bg-slate-100 text-slate-600 text-[10px] font-medium px-2 py-0.5 rounded-md">${escapeHTML(Object.values(item.specs)[1])}</span>
                        </div>
                    </div>

                    <!-- Card Footer Price & Action Buttons -->
                    <div class="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between">
                        <div>
                            <span class="text-[10px] font-bold text-slate-400 block">Harga Reseller</span>
                            <span class="text-base font-extrabold text-slate-900 tracking-tight">${formatIDR(item.price)}</span>
                        </div>

                        <div class="flex items-center gap-1.5">
                            <button onclick="toggleCompareItem(${item.id})" class="w-8 h-8 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 flex items-center justify-center transition" title="Tambah ke Bandingkan">
                                <i class="fa-solid fa-code-compare text-xs"></i>
                            </button>
                            <button onclick="openProductDetailModal(${item.id})" class="w-8 h-8 rounded-xl bg-obsidian hover:bg-slate-800 text-lime-accent flex items-center justify-center transition shadow-sm" title="Lihat Detail">
                                <i class="fa-solid fa-arrow-up-right-from-square text-xs"></i>
                            </button>
                        </div>
                    </div>
                </div>
            `).join('');
        }

        function filterCatalog() {
            renderCatalogGrid();
        }

        function handleQuickSearch(e) {
            const val = e.target.value;
            if (val.trim().length > 0 && currentTab !== 'catalog') {
                switchMainTab('catalog');
            }
            document.getElementById('catalogSearchInput').value = val;
            filterCatalog();
        }

        // 5. COMPARE MATRIX RENDERER
        function toggleCompareItem(id) {
            if (comparisonList.includes(id)) {
                comparisonList = comparisonList.filter(i => i !== id);
                showToast('Produk dihapus dari komparasi', 'info');
            } else {
                if (comparisonList.length >= 3) {
                    showToast('Maksimal 3 produk untuk dibandingkan sekaligus', 'error');
                    return;
                }
                comparisonList.push(id);
                showToast('Produk ditambahkan ke komparasi head-to-head', 'success');
            }
            updateCompareBadge();
            renderCompareTable();
        }

        function updateCompareBadge() {
            const badge = document.getElementById('compareBadgeCount');
            if (badge) {
                badge.innerText = comparisonList.length;
                if (comparisonList.length > 0) badge.classList.remove('hidden');
                else badge.classList.add('hidden');
            }
        }

        function clearComparison() {
            comparisonList = [];
            updateCompareBadge();
            renderCompareTable();
            showToast('Daftar komparasi di-reset', 'info');
        }

        function renderCompareTable() {
            const wrapper = document.getElementById('compareTableWrapper');
            if (!wrapper) return;

            if (comparisonList.length === 0) {
                wrapper.innerHTML = `
                    <div class="py-12 text-center">
                        <i class="fa-solid fa-sliders text-4xl text-slate-300 mb-2"></i>
                        <h4 class="font-bold text-slate-700 text-sm">Belum Ada Perangkat Dipilih</h4>
                        <p class="text-xs text-slate-400 mt-1">Pilih produk dari Katalog Produk dengan mengklik ikon komparasi.</p>
                        <button onclick="switchMainTab('catalog')" class="mt-4 bg-lime-accent text-obsidian font-bold text-xs px-4 py-2 rounded-full">Buka Katalog</button>
                    </div>
                `;
                return;
            }

            const items = catalogData.filter(i => comparisonList.includes(i.id));

            wrapper.innerHTML = `
                <table class="w-full text-left border-collapse">
                    <thead>
                        <tr>
                            <th class="p-4 w-48 text-xs font-bold text-slate-400 uppercase tracking-wider bg-slate-50 rounded-l-2xl">Fitur & Spec</th>
                            ${items.map(item => `
                                <th class="p-4 bg-slate-50 text-center ${items.indexOf(item) === items.length - 1 ? 'rounded-r-2xl' : ''}">
                                    <div class="flex flex-col items-center">
                                        <img src="${escapeHTML(item.image)}" alt="${escapeHTML(item.title)}" class="h-24 object-contain mb-2">
                                        <span class="text-xs font-extrabold text-slate-900">${escapeHTML(item.title)}</span>
                                        <span class="text-xs font-bold text-lime-dark mt-1">${formatIDR(item.price)}</span>
                                        <button onclick="toggleCompareItem(${item.id})" class="text-[10px] text-red-500 font-bold hover:underline mt-2">Hapus</button>
                                    </div>
                                </th>
                            `).join('')}
                        </tr>
                    </thead>
                    <tbody class="divide-y divide-slate-100 text-xs">
                        <tr>
                            <td class="p-4 font-bold text-slate-700">Brand / Garansi</td>
                            ${items.map(item => `<td class="p-4 text-center font-semibold text-slate-800">${escapeHTML(item.brand)} (${escapeHTML(item.warranty)})</td>`).join('')}
                        </tr>
                        <tr>
                            <td class="p-4 font-bold text-slate-700">Prosesor / Chipset</td>
                            ${items.map(item => `<td class="p-4 text-center font-semibold text-slate-800">${escapeHTML(item.specs.processor || '-')}</td>`).join('')}
                        </tr>
                        <tr>
                            <td class="p-4 font-bold text-slate-700">Memori RAM / Storage</td>
                            ${items.map(item => `<td class="p-4 text-center font-semibold text-slate-800">${escapeHTML(item.specs.memory || '-')} / ${escapeHTML(item.specs.storage || '-')}</td>`).join('')}
                        </tr>
                        <tr>
                            <td class="p-4 font-bold text-slate-700">Layar / Display</td>
                            ${items.map(item => `<td class="p-4 text-center font-semibold text-slate-800">${escapeHTML(item.specs.display || item.specs.driver || '-')}</td>`).join('')}
                        </tr>
                        <tr>
                            <td class="p-4 font-bold text-slate-700">Skor Performa (Benchmark)</td>
                            ${items.map(item => `
                                <td class="p-4">
                                    <div class="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
                                        <div class="bg-lime-accent h-full rounded-full" style="width: ${Math.min(100, (item.price / 40000000) * 100)}%;"></div>
                                    </div>
                                </td>
                            `).join('')}
                        </tr>
                    </tbody>
                </table>
            `;
        }

        // 6. SPECS TABLE RENDERER
        function renderSpecsTable() {
            const body = document.getElementById('specsTableBody');
            if (!body) return;

            body.innerHTML = catalogData.map(item => `
                <tr class="hover:bg-slate-50/80 transition">
                    <td class="py-3 px-4 font-bold text-slate-900">${escapeHTML(item.title)}</td>
                    <td class="py-3 px-4 font-semibold text-slate-600">${escapeHTML(item.categoryName)}</td>
                    <td class="py-3 px-4 font-mono text-slate-500 text-[11px]">${escapeHTML(item.sku)}</td>
                    <td class="py-3 px-4 text-emerald-600 font-bold">${escapeHTML(item.warranty)}</td>
                    <td class="py-3 px-4">
                        <span class="inline-flex items-center gap-1.5 bg-slate-100 text-slate-700 px-2.5 py-1 rounded-full text-[10px] font-bold">
                            <i class="fa-regular fa-file-pdf text-red-500"></i> ${escapeHTML(item.sku)}_Datasheet.pdf
                        </span>
                    </td>
                    <td class="py-3 px-4 text-right">
                        <button onclick="downloadSingleDatasheetById(${item.id})" class="text-xs font-bold text-lime-dark hover:underline">Unduh</button>
                    </td>
                </tr>
            `).join('');
        }

        // 7. PRODUCT DETAIL MODAL DRAWER LOGIC
        function openProductDetailModal(id) {
            const item = catalogData.find(i => i.id === id);
            if (!item) return;

            document.getElementById('modalProductImg').src = item.image;
            document.getElementById('modalProductImg').alt = item.title;
            document.getElementById('modalProductBrand').innerText = item.brand;
            document.getElementById('modalProductTitle').innerText = item.title;
            document.getElementById('modalProductPrice').innerText = formatIDR(item.price);
            document.getElementById('modalProductBadge').innerText = item.categoryName;
            document.getElementById('modalProductStock').innerText = `Stok Gudang: ${item.stock} Unit`;
            document.getElementById('modalProductRating').innerText = `${item.rating} (${item.reviews} Ulasan)`;

            // Specs grid
            const specsList = document.getElementById('modalProductSpecsList');
            specsList.innerHTML = Object.entries(item.specs).map(([k, v]) => `
                <div class="bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                    <span class="text-[10px] font-bold text-slate-400 uppercase block">${escapeHTML(k)}</span>
                    <span class="font-bold text-slate-800 text-xs">${escapeHTML(v)}</span>
                </div>
            `).join('');

            // Buttons inside modal
            document.getElementById('modalBtnAddToCart').onclick = () => {
                addToInquiryBag(item.id);
                closeProductDetailModal();
            };
            document.getElementById('modalBtnCompare').onclick = () => {
                toggleCompareItem(item.id);
            };

            const modal = document.getElementById('productDetailModal');
            const content = document.getElementById('productDetailModalContent');
            modal.classList.remove('pointer-events-none', 'opacity-0');
            modal.classList.add('opacity-100');
            content.classList.remove('scale-95');
            content.classList.add('scale-100');
            activateDialog(modal);
        }

        function closeProductDetailModal() {
            const modal = document.getElementById('productDetailModal');
            const content = document.getElementById('productDetailModalContent');
            modal.classList.add('pointer-events-none', 'opacity-0');
            modal.classList.remove('opacity-100');
            content.classList.add('scale-95');
            content.classList.remove('scale-100');
            deactivateDialog(modal);
        }

        // 8. ADD NEW PRODUCT MODAL LOGIC
        function openAddProductModal() {
            const modal = document.getElementById('addProductModal');
            modal.classList.remove('pointer-events-none', 'opacity-0');
            modal.classList.add('opacity-100');
            activateDialog(modal);
        }

        function closeAddProductModal() {
            const modal = document.getElementById('addProductModal');
            modal.classList.add('pointer-events-none', 'opacity-0');
            modal.classList.remove('opacity-100');
            deactivateDialog(modal);
        }

        function handleFormAddProduct(e) {
            e.preventDefault();
            const title = document.getElementById('newTitle').value.trim();
            const brand = document.getElementById('newBrand').value.trim();
            const category = document.getElementById('newCategory').value;
            const price = parseInt(document.getElementById('newPrice').value);
            const stock = parseInt(document.getElementById('newStock').value);
            const image = document.getElementById('newImage').value.trim() || fallbackImage;
            if (!title || !brand || !Number.isSafeInteger(price) || price < 0 || !Number.isSafeInteger(stock) || stock < 0 || !['laptop', 'phone', 'audio', 'smarthome'].includes(category) || (image !== fallbackImage && !/^https?:\/\//i.test(image))) {
                showToast('Lengkapi data produk dengan harga/stok nonnegatif dan URL gambar HTTP(S).', 'error');
                return;
            }

            const newItem = {
                id: Date.now(),
                title,
                brand,
                category,
                categoryName: category.toUpperCase(),
                price,
                rating: 5.0,
                reviews: 1,
                stock,
                sku: `${brand.substring(0,3).toUpperCase()}-NEW-${Math.floor(100+Math.random()*900)}`,
                warranty: "1 Tahun Resmi",
                image,
                specs: {
                    spec1: "Custom Configuration",
                    spec2: "Garansi Resmi Monetra"
                }
            };

            catalogData.unshift(newItem);
            renderDashboard();
            renderCatalogGrid();
            renderSpecsTable();
            closeAddProductModal();
            showToast('Produk baru berhasil ditambahkan ke katalog!', 'success');
            document.getElementById('addProductForm').reset();
        }

        // 9. INQUIRY BAG & DRAWER LOGIC
        function addToInquiryBag(id) {
            const item = catalogData.find(i => i.id === id);
            if (!item) return;

            const existing = inquiryBag.find(i => i.id === id);
            if (existing) {
                existing.qty += 1;
            } else {
                inquiryBag.push({ ...item, qty: 1 });
            }

            updateInquiryUI();
            showToast(`${escapeHTML(item.title)} masuk ke keranjang inkuiri`, 'success');
        }

        function updateInquiryUI() {
            const badge = document.getElementById('inquiryBadge');
            const totalQty = inquiryBag.reduce((sum, i) => sum + i.qty, 0);
            if (badge) {
                badge.innerText = totalQty;
                if (totalQty > 0) badge.classList.remove('hidden');
                else badge.classList.add('hidden');
            }

            const list = document.getElementById('inquiryList');
            const totalValEl = document.getElementById('inquiryTotalPrice');

            if (list) {
                if (inquiryBag.length === 0) {
                    list.innerHTML = `<p class="text-xs text-slate-400 text-center py-8">Keranjang inkuiri masih kosong.</p>`;
                    totalValEl.innerText = formatIDR(0);
                    return;
                }

                let totalVal = 0;
                list.innerHTML = inquiryBag.map(item => {
                    const subtotal = item.price * item.qty;
                    totalVal += subtotal;
                    return `
                        <div class="flex items-center justify-between p-3 bg-slate-50 rounded-2xl border border-slate-100">
                            <div class="flex items-center gap-3">
                                <img src="${escapeHTML(item.image)}" alt="${escapeHTML(item.title)}" class="w-10 h-10 object-contain rounded-lg bg-white p-1">
                                <div>
                                    <h4 class="font-bold text-xs text-slate-900">${escapeHTML(item.title)}</h4>
                                    <span class="text-[10px] text-slate-400">${item.qty} x ${formatIDR(item.price)}</span>
                                </div>
                            </div>
                            <span class="font-extrabold text-xs text-slate-900">${formatIDR(subtotal)}</span>
                        </div>
                    `;
                }).join('');

                totalValEl.innerText = formatIDR(totalVal);
            }
        }

        function toggleInquiryDrawer() {
            const drawer = document.getElementById('inquiryDrawer');
            const content = document.getElementById('inquiryDrawerContent');

            if (drawer.classList.contains('pointer-events-none')) {
                drawer.classList.remove('pointer-events-none', 'opacity-0');
                drawer.classList.add('opacity-100');
                content.classList.remove('translate-x-full');
                activateDialog(drawer);
            } else {
                drawer.classList.add('pointer-events-none', 'opacity-0');
                drawer.classList.remove('opacity-100');
                content.classList.add('translate-x-full');
                deactivateDialog(drawer);
            }
        }

        function submitInquiryWhatsApp() {
            if (inquiryBag.length === 0) {
                showToast('Keranjang inkuiri Anda kosong!', 'error');
                return;
            }
            let text = "Halo Admin Monetra E-Catalog, saya ingin bertanya seputar produk berikut:\n\n";
            inquiryBag.forEach(i => {
                text += `- ${i.title} (Qty: ${i.qty}) - ${formatIDR(i.price * i.qty)}\n`;
            });
            window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
        }

        // UTILITY FUNCTIONS & TOASTS
        function formatIDR(num) {
            return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(num);
        }

        function showToast(message, type = 'info') {
            const container = document.getElementById('toastContainer');
            const toast = document.createElement('div');
            
            const icons = {
                success: 'fa-circle-check text-emerald-500',
                error: 'fa-circle-exclamation text-rose-500',
                info: 'fa-circle-info text-blue-500'
            };

            toast.className = `bg-obsidian text-white px-4 py-3 rounded-2xl shadow-2xl border border-white/10 text-xs font-bold flex items-center gap-3 transition-all duration-300 pointer-events-auto transform translate-y-4 opacity-0`;
            toast.innerHTML = `
                <i class="fa-solid ${icons[type]} text-sm"></i>
                <span>${escapeHTML(message)}</span>
            `;

            container.appendChild(toast);

            // Animate in
            setTimeout(() => {
                toast.classList.remove('translate-y-4', 'opacity-0');
            }, 10);

            // Animate out
            setTimeout(() => {
                toast.classList.add('opacity-0', 'translate-y-2');
                setTimeout(() => toast.remove(), 300);
            }, 3000);
        }

        function openSearchFocus() {
            switchMainTab('catalog');
            const input = document.getElementById('catalogSearchInput');
            if (input) input.focus();
        }

        async function copyCatalogLink() {
            try {
                await navigator.clipboard.writeText(window.location.href);
                showToast('Link katalog disalin ke clipboard!', 'success');
            } catch {
                showToast('Tidak dapat menyalin otomatis. Salin URL dari bilah alamat.', 'error');
            }
        }

        function downloadReportPDF() {
            showToast('Demo template: berkas PDF/ZIP belum tersedia.', 'info');
        }

        function downloadSingleDatasheetById(id) {
            const item = catalogData.find(item => item.id === id);
            if (item) downloadSingleDatasheet(item.title);
        }

        function downloadSingleDatasheet(title) {
            showToast(`Demo template: datasheet ${title} belum tersedia.`, 'info');
        }

// Keep the existing static demo dependency-free; all changes stay in this browser session.
const fallbackImage = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300"><rect width="400" height="300" fill="#EBFDCD"/><text x="200" y="150" text-anchor="middle" font-family="sans-serif" font-size="28" fill="#162119">Monetra</text></svg>');
function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, character => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[character]));
}
let activeDialog = null;
let dialogTrigger = null;
function activateDialog(dialog) {
    dialogTrigger = document.activeElement;
    activeDialog = dialog;
    dialog.inert = false;
    document.getElementById('appShell').inert = true;
    dialog.querySelector('button, input, select').focus();
}
function deactivateDialog(dialog) {
    dialog.inert = true;
    activeDialog = null;
    document.getElementById('appShell').inert = false;
    if (dialogTrigger) dialogTrigger.focus();
}
function closeActiveDialog() {
    if (!activeDialog) return;
    if (activeDialog.id === 'productDetailModal') closeProductDetailModal();
    else if (activeDialog.id === 'addProductModal') closeAddProductModal();
    else toggleInquiryDrawer();
}
function initializeAccessibility() {
    window.addEventListener('resize', () => updatePillNavPosition(currentTab));
    document.addEventListener('error', event => {
        if (event.target instanceof HTMLImageElement && event.target.src !== fallbackImage) event.target.src = fallbackImage;
    }, true);
    document.querySelectorAll('img').forEach(image => {
        if (image.complete && !image.naturalWidth && image.getAttribute('src')) image.src = fallbackImage;
    });
    document.addEventListener('click', event => {
        if (event.target === activeDialog) closeActiveDialog();
    });
    document.addEventListener('keydown', event => {
        if (activeDialog) {
            if (event.key === 'Escape') { event.preventDefault(); closeActiveDialog(); }
            if (event.key === 'Tab') {
                const controls = [...activeDialog.querySelectorAll('button, input, select, [tabindex="0"]')].filter(element => !element.disabled && element.getClientRects().length);
                const first = controls[0], last = controls[controls.length - 1];
                if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
                else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
            }
        } else if ((event.key === 'Enter' || event.key === ' ') && event.target.matches('[role="button"][onclick]')) {
            event.preventDefault(); event.target.click();
        }
    });
}
