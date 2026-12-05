/**
 * 旅圖集 Travel Atlas — 路由與頁面渲染
 * 路由：
 *   #/                 首頁（全部地區）
 *   #/region/<id>      首頁（篩選地區）
 *   #/trip/<id>        行程頁
 */
(function () {
    'use strict';

    const A = window.TravelAtlas;
    const view = document.getElementById('app-view');
    const navInner = document.getElementById('nav-inner');

    /* ============================================================
       Utils
       ============================================================ */
    const esc = (s) =>
        String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

    const maps = {
        embed(stops) {
            const cleanStops = (stops || []).map((s) => (typeof s === 'object' ? s.name : s));
            const [start, ...rest] = cleanStops.map(encodeURIComponent);
            const daddr = rest.length ? `&daddr=${rest.join('+to:')}` : '';
            return `https://maps.google.com/maps?saddr=${start}${daddr}&output=embed`;
        },
        nav(stops) {
            const cleanStops = (stops || []).map((s) => (typeof s === 'object' ? s.name : s));
            return 'https://www.google.com/maps/dir/' + cleanStops.map(encodeURIComponent).join('/');
        },
    };

    const extLink = (url, text, cls) =>
        `<a href="${esc(url)}" target="_blank" rel="noopener noreferrer" class="${cls}">${esc(text)}</a>`;

    function loadScript(src) {
        return new Promise((resolve) => {
            const s = document.createElement('script');
            // 加入時間戳記避免瀏覽器快取舊的行程資料
            s.src = `${src}${src.includes('?') ? '&' : '?'}v=${Date.now()}`;
            s.onload = resolve;
            s.onerror = () => {
                console.warn('[TravelAtlas] 無法載入行程檔：', src);
                resolve();
            };
            document.head.appendChild(s);
        });
    }

    /* ============================================================
       Router
       ============================================================ */
    let lastPageKey = null;

    function parseRoute() {
        const [page, id] = location.hash.replace(/^#\/?/, '').split('/');
        if (page === 'trip' && id) return { page: 'trip', id: decodeURIComponent(id) };
        if (page === 'region' && id) return { page: 'home', region: decodeURIComponent(id) };
        return { page: 'home', region: 'all' };
    }

    function route() {
        const r = parseRoute();
        const pageKey = r.page === 'trip' ? `trip:${r.id}` : 'home';

        if (r.page === 'trip') {
            const trip = A.trips[r.id];
            trip ? renderTrip(trip) : renderNotFound();
        } else {
            renderHome(r.region);
        }

        if (pageKey !== lastPageKey) {
            window.scrollTo({ top: 0, behavior: 'instant' });
            view.classList.remove('view-enter');
            void view.offsetWidth;
            view.classList.add('view-enter');
        }
        lastPageKey = pageKey;
    }

    /* ============================================================
       Nav
       ============================================================ */
    const navLinkCls = 'hover:text-nordic-text transition-colors';

    function renderNav(trip) {
        if (!trip) {
            navInner.innerHTML = `
                <a href="#/" class="flex items-center space-x-2" id="nav-home">
                    <i class="fa-solid fa-leaf text-nordic-accent1"></i>
                    <span class="font-serif font-medium text-lg tracking-[0.2em]">${esc(A.site.name)}</span>
                </a>
                <div class="flex items-center space-x-4 sm:space-x-6 text-xs sm:text-sm font-medium text-nordic-muted overflow-x-auto no-scrollbar whitespace-nowrap">
                    ${A.regions.map((r) => `<a href="#/region/${r.id}" id="nav-region-${r.id}" class="${navLinkCls}">${esc(r.name)}</a>`).join('')}
                </div>`;
            return;
        }

        const sections = [
            ['route', '路線總覽', trip.route],
            ['overview-matrix', '行程總表', trip.days?.length],
            ['itinerary', '每日行程', trip.days?.length],
            ['map-route', '導航地圖', trip.mapOverview || trip.days?.some((d) => d.map)],
            ['recommendations', '旅誌推薦', trip.recommendations?.articles?.length || trip.recommendations?.length],
        ].filter((s) => s[2]);

        navInner.innerHTML = `
            <div class="flex items-center gap-3 min-w-0">
                <a href="#/" id="nav-back" class="w-8 h-8 rounded-full border border-nordic-border flex items-center justify-center text-nordic-muted hover:text-nordic-text hover:border-nordic-accent1 transition-colors flex-shrink-0" title="回到所有旅程">
                    <i class="fa-solid fa-arrow-left text-xs"></i>
                </a>
                <span class="font-serif font-medium text-lg tracking-[0.2em] truncate">${esc(trip.brand || trip.title)}</span>
            </div>
            <div class="flex items-center space-x-4 sm:space-x-6 text-xs sm:text-sm font-medium text-nordic-muted overflow-x-auto no-scrollbar whitespace-nowrap pl-4">
                ${sections.map(([id, label]) => `<button data-scroll="${id}" id="nav-${id}" class="${navLinkCls}">${label}</button>`).join('')}
            </div>`;
    }

    /* ============================================================
       Home
       ============================================================ */
    function renderHome(regionId) {
        document.title = `${A.site.name}｜${A.site.tagline}`;
        renderNav(null);

        const trips = A.listTrips();
        const regions = regionId === 'all' ? A.regions : A.regions.filter((r) => r.id === regionId);
        const areaCount = new Set(trips.map((t) => t.area)).size;

        const chip = (id, label, count) => `
            <a href="${id === 'all' ? '#/' : `#/region/${id}`}" id="chip-${id}"
               class="region-chip ${regionId === id ? 'is-active' : ''} px-4 py-2 rounded-full border border-nordic-border bg-white/70 text-sm text-nordic-text hover:border-nordic-accent1 flex items-center gap-2">
                ${esc(label)}<span class="text-[10px] opacity-60">${count}</span>
            </a>`;

        view.innerHTML = `
            <header class="atlas-hero pt-36 pb-20 px-4 text-center">
                <span class="blob blob-1"></span><span class="blob blob-2"></span><span class="blob blob-3"></span>
                <span class="text-nordic-accent1 font-medium tracking-[0.4em] text-xs uppercase">${esc(A.site.en)}</span>
                <h1 class="font-serif text-5xl md:text-6xl font-medium mt-5 mb-6 tracking-[0.15em]">${esc(A.site.name)}</h1>
                <p class="text-nordic-muted font-light max-w-xl mx-auto text-sm md:text-base leading-relaxed">${esc(A.site.description)}</p>
                <div class="flex justify-center gap-10 mt-12 text-center">
                    ${[
                        [trips.length, '段旅程'],
                        [areaCount, '個目的地'],
                        [A.regions.length, '個國家／地區'],
                    ].map(([n, l]) => `
                        <div>
                            <div class="font-serif text-3xl text-nordic-text">${n}</div>
                            <div class="text-[11px] text-nordic-muted tracking-widest mt-1">${l}</div>
                        </div>`).join('<div class="w-px bg-nordic-border"></div>')}
                </div>
            </header>

            <section id="trips" class="max-w-6xl mx-auto px-4 pb-24">
                <div class="flex flex-wrap justify-center gap-3 mb-14">
                    ${chip('all', '全部', trips.length)}
                    ${A.regions.map((r) => chip(r.id, r.name, trips.filter((t) => t.region === r.id).length)).join('')}
                </div>
                ${regions.length ? regions.map((r) => regionBlock(r, trips.filter((t) => t.region === r.id))).join('') : emptyRegion()}
            </section>`;

        if (window.TravelAtlasChat) window.TravelAtlasChat.setContext(homeChatContext(trips));
    }

    function regionBlock(region, trips) {
        return `
            <div class="mb-16" id="region-${region.id}">
                <div class="flex items-end justify-between border-b border-nordic-border pb-4 mb-8">
                    <div class="flex items-center gap-4">
                        <div class="w-11 h-11 rounded-full bg-white border border-nordic-border flex items-center justify-center text-nordic-accent1">
                            <i class="fa-solid ${esc(region.icon || 'fa-location-dot')}"></i>
                        </div>
                        <div>
                            <h2 class="font-serif text-2xl font-medium">${esc(region.name)}
                                <span class="text-xs text-nordic-muted tracking-[0.3em] uppercase ml-2 font-sans">${esc(region.en)}</span>
                            </h2>
                            <p class="text-xs text-nordic-muted mt-1">${esc(region.blurb || '')}</p>
                        </div>
                    </div>
                    <span class="text-xs text-nordic-muted">${trips.length} 段旅程</span>
                </div>
                <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    ${trips.map(tripCard).join('')}
                    ${trips.length ? placeholderCard(region) : emptyRegionCard(region)}
                </div>
            </div>`;
    }

    function tripCard(t) {
        const region = A.getRegion(t.region);
        const planning = t.status === 'planning';
        return `
            <a href="#/trip/${encodeURIComponent(t.id)}" id="card-${esc(t.id)}" class="trip-card group block bg-white rounded-2xl overflow-hidden border border-nordic-border">
                <div class="relative aspect-[4/3] overflow-hidden bg-nordic-bg">
                    <img src="${esc(t.cover || region?.cover || '')}" alt="${esc(t.title)}" loading="lazy" class="cover w-full h-full object-cover">
                    <div class="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent"></div>
                    <span class="absolute top-3 left-3 text-[11px] px-2.5 py-1 rounded-full bg-white/85 backdrop-blur text-nordic-text">
                        <i class="fa-regular fa-calendar mr-1 text-nordic-accent1"></i>${esc(t.duration || '')}
                    </span>
                    ${planning ? `<span class="absolute top-3 right-3 text-[11px] px-2.5 py-1 rounded-full bg-nordic-text/80 text-white">規劃中</span>` : ''}
                </div>
                <div class="p-5">
                    <div class="text-[11px] tracking-[0.25em] text-nordic-accent1 uppercase mb-1">${esc(t.area || '')}</div>
                    <h3 class="font-serif text-lg font-medium mb-2 group-hover:text-nordic-accent1 transition-colors">${esc(t.title)}</h3>
                    <p class="text-xs text-nordic-muted leading-relaxed line-clamp-2 mb-4">${esc(t.summary || '')}</p>
                    <div class="flex flex-wrap gap-1.5 mb-4">
                        ${(t.tags || []).map((tag) => `<span class="text-[10px] px-2 py-0.5 rounded-full bg-nordic-bg border border-nordic-border text-nordic-muted">${esc(tag)}</span>`).join('')}
                    </div>
                    <div class="flex items-center justify-between text-xs pt-3 border-t border-nordic-border">
                        <span class="text-nordic-muted"><i class="fa-solid fa-train-subway mr-1"></i>${esc(t.transport || '')}</span>
                        <span class="text-nordic-text font-medium group-hover:translate-x-1 transition-transform">查看行程 <i class="fa-solid fa-arrow-right-long ml-1"></i></span>
                    </div>
                </div>
            </a>`;
    }

    function placeholderCard(region) {
        return `
            <div class="placeholder-card rounded-2xl border-2 border-dashed border-nordic-border min-h-[280px] flex flex-col items-center justify-center text-center p-8">
                <div class="w-12 h-12 rounded-full border border-dashed border-nordic-accent1 text-nordic-accent1 flex items-center justify-center mb-4">
                    <i class="fa-solid fa-plus"></i>
                </div>
                <h3 class="font-serif text-base mb-1">${esc(region.name)}的下一段旅程</h3>
                <p class="text-xs text-nordic-muted">預留中・等待新的足跡</p>
            </div>`;
    }

    function emptyRegionCard(region) {
        return `
            <div class="relative rounded-2xl overflow-hidden min-h-[280px] sm:col-span-2 lg:col-span-3 border border-nordic-border group">
                <img src="${esc(region.cover || '')}" alt="${esc(region.name)}" loading="lazy" class="absolute inset-0 w-full h-full object-cover saturate-[0.7] group-hover:scale-105 transition-transform duration-[1.5s]">
                <div class="absolute inset-0 bg-gradient-to-r from-nordic-bg via-nordic-bg/85 to-transparent"></div>
                <div class="relative h-full flex flex-col justify-center p-8 md:p-12 max-w-md">
                    <span class="text-[11px] tracking-[0.4em] text-nordic-accent1 uppercase mb-3">Coming Soon</span>
                    <h3 class="font-serif text-2xl md:text-3xl font-medium mb-3">${esc(region.name)}旅程規劃中</h3>
                    <p class="text-sm text-nordic-muted leading-relaxed">${esc(region.blurb || '')}，<br>新的行程即將收錄於此。</p>
                </div>
            </div>`;
    }

    function emptyRegion() {
        return `<p class="text-center text-nordic-muted py-20">找不到這個地區 · <a href="#/" class="text-nordic-accent1 hover:underline">回到全部</a></p>`;
    }

    function homeChatContext(trips) {
        const list = trips
            .map((t) => `- ${t.title}（${A.getRegion(t.region)?.name || t.region}・${t.area}・${t.duration}）：${t.summary}`)
            .join('\n');
        return {
            name: `${A.site.name} 旅遊顧問 AI`,
            greeting: `哈囉！我是您的旅遊規劃顧問 ✨<br>目前旅圖集收錄了 ${trips.length} 段旅程，也可以和我討論下一趟要去哪裡！例如：`,
            suggestions: ['幫我規劃日本五天四夜的行程', '韓國首爾適合幾月去？', '台灣還有哪些適合搭火車的地方？'],
            prompt: `你是一個溫暖、專業的旅遊 AI 顧問。
使用者正在瀏覽個人旅行規劃網站「${A.site.name}」，目前收錄的行程：
${list}
使用者也可能想規劃台灣其他地區、日本、韓國等新旅程，請提供具體可行的建議。
請用繁體中文回答，語氣專業且具雅緻北歐風格。`,
        };
    }

    /* ============================================================
       Trip Page
       ============================================================ */
    function renderTrip(t) {
        currentTrip = t;
        document.title = t.pageTitle || `${t.title}｜${A.site.name}`;
        renderNav(t);

        view.innerHTML = [heroTpl(t), snapshotTpl(t), routeTpl(t), overviewMatrixTpl(t), itineraryTpl(t), mapTpl(t), recommendationsTpl(t)].join('');

        allDaysExpanded = false;
        if (t.days?.length) showDay(t.days[0].id, { syncMap: false });

        const isEmbedMode = (t.mapMode === 'google-embed') || (t.region === 'taiwan' && t.mapMode !== 'interactive');
        const firstMapKey = t.mapOverview?.stops?.length ? 'overview' : (t.days?.find((d) => d.map?.stops?.length)?.id || null);
        if (!isEmbedMode && firstMapKey) {
            initTripMap(firstMapKey);
        }

        if (window.TravelAtlasChat) {
            window.TravelAtlasChat.setContext({
                name: t.ai?.name || `${t.title} 嚮導 AI`,
                greeting: t.ai?.greeting || `哈囉！有任何關於「${esc(t.title)}」的問題都可以問我喔！`,
                suggestions: t.ai?.suggestions || [],
                prompt: `你是一個溫暖、專業的戶外旅遊 AI 顧問。\n${t.ai?.context || `目前使用者正在瀏覽「${t.title}」（${t.area}・${t.duration}）。請用繁體中文回答。`}`,
            });
        }
    }

    function heroTpl(t) {
        const h = t.hero || {};
        const region = A.getRegion(t.region);
        const cover = t.cover || region?.cover || '';
        const firstSection = t.days?.length ? 'itinerary' : 'route';
        return `
            <header class="hero-bg h-[80vh] flex flex-col items-center justify-end pb-24 text-center px-4 relative" style="--hero-img:url('${esc(cover)}')">
                <div class="flex items-center gap-2 mb-5 text-[11px] text-nordic-text">
                    ${region ? `<span class="px-3 py-1 rounded-full bg-white/70 backdrop-blur border border-nordic-border"><i class="fa-solid ${esc(region.icon)} mr-1 text-nordic-accent1"></i>${esc(region.name)}</span>` : ''}
                    ${t.duration ? `<span class="px-3 py-1 rounded-full bg-white/70 backdrop-blur border border-nordic-border">${esc(t.duration)}</span>` : ''}
                    ${t.status === 'planning' ? `<span class="px-3 py-1 rounded-full bg-nordic-text/80 text-white">規劃中</span>` : ''}
                </div>
                <span class="text-nordic-accent1 font-medium tracking-[0.3em] text-sm mb-4 uppercase">${esc(h.tagline || '')}</span>
                <h1 class="text-4xl md:text-5xl font-serif font-medium mb-6 text-nordic-text leading-tight">${h.title || esc(t.title)}</h1>
                ${h.description ? `<p class="text-nordic-muted font-light mb-10 max-w-xl mx-auto text-sm md:text-base leading-relaxed">${h.description}</p>` : ''}
                <button data-scroll="${firstSection}" id="hero-start" class="text-nordic-text hover:text-nordic-accent1 transition duration-300 flex flex-col items-center gap-2">
                    <span class="text-xs tracking-widest font-medium">啟程</span>
                    <i class="fa-solid fa-angle-down animate-bounce text-lg"></i>
                </button>
            </header>`;
    }

    function routeTpl(t) {
        const r = t.route;
        if (!r?.stops?.length) return '';
        return `
            <section id="route" class="max-w-5xl mx-auto px-4 py-20 border-b border-nordic-border">
                <div class="text-center mb-12">
                    <h2 class="font-serif text-2xl md:text-3xl font-medium mb-3">${esc(r.title || '移動軌跡')}</h2>
                    ${r.subtitle ? `<p class="text-nordic-muted text-sm font-light">${esc(r.subtitle)}</p>` : ''}
                </div>
                <div class="relative w-full max-w-3xl mx-auto pb-8">
                    <div class="flex flex-col md:flex-row justify-between items-start relative pt-8 px-8 md:px-4 gap-8 md:gap-0">
                        <div class="hidden md:block absolute top-10 left-8 right-8 h-[1px] bg-nordic-border -z-10"></div>
                        <div class="md:hidden absolute top-8 bottom-8 left-[39px] w-[1px] bg-nordic-border -z-10"></div>
                        ${r.stops.map((s) => `
                            <div class="flex flex-row md:flex-col items-center md:relative z-10 group w-full md:w-auto">
                                <div class="w-4 h-4 rounded-full bg-nordic-bg border-[3px] border-nordic-${esc(s.color || 'accent1')} mr-4 md:mr-0 md:mb-4 group-hover:scale-125 transition-transform duration-300 flex-shrink-0"></div>
                                <div class="flex flex-col md:items-center">
                                    <span class="font-serif font-medium mb-1">${esc(s.name)}</span>
                                    <span class="text-[10px] text-nordic-muted tracking-wider">${esc(s.label || '')}</span>
                                    ${s.note ? `<div class="mt-2 text-xs text-nordic-${esc(s.color || 'accent1')}">${s.icon ? `<i class="fa-solid ${esc(s.icon)}"></i> ` : ''}${esc(s.note)}</div>` : ''}
                                </div>
                            </div>`).join('')}
                    </div>
                </div>
            </section>`;
    }

    function snapshotTpl(t) {
        const items = t.snapshot?.length
            ? t.snapshot
            : [
                { icon: 'fa-location-dot', label: '旅遊區域', value: t.area || '精選路線', note: t.duration || '' },
                { icon: 'fa-train-subway', label: '主要交通', value: t.transport || '大眾運輸', note: '依行程動線規劃' },
                { icon: 'fa-calendar-days', label: '行程天數', value: t.duration || `${t.days?.length || 0} 天`, note: `${t.days?.length || 0} 日分區展開` },
                { icon: 'fa-compass', label: '導航方式', value: (t.region === 'korea' || t.mapProvider === 'naver') ? 'Naver Map + 實境圖' : 'Google Maps 實境路線', note: '支援單日與總覽切換' },
            ];
        return `
            <section id="snapshot" class="max-w-5xl mx-auto px-4 -mt-10 relative z-20 mb-6">
                <div class="snapshot-grid">
                    ${items.map((item, idx) => {
                        const accent = item.color || ['accent1', 'accent2', 'accent3', 'accent4'][idx % 4];
                        return `
                        <div class="bg-white/95 backdrop-blur border border-nordic-border rounded-2xl p-4 shadow-[0_8px_24px_-12px_rgba(60,54,51,0.16)] flex items-start gap-3">
                            <div class="w-9 h-9 rounded-xl bg-nordic-bg border border-nordic-border flex items-center justify-center text-nordic-${esc(accent)} flex-shrink-0 mt-0.5">
                                <i class="fa-solid ${esc(item.icon || 'fa-circle-info')} text-sm"></i>
                            </div>
                            <div class="min-w-0">
                                <div class="text-[10px] tracking-[0.18em] text-nordic-muted uppercase">${esc(item.label || '')}</div>
                                <div class="font-serif font-medium text-sm text-nordic-text mt-0.5 leading-snug">${esc(item.value || '')}</div>
                                ${item.note ? `<div class="text-[11px] text-nordic-muted mt-1 leading-relaxed">${esc(item.note)}</div>` : ''}
                            </div>
                        </div>`;
                    }).join('')}
                </div>
            </section>`;
    }

    function overviewMatrixTpl(t) {
        if (!t.days?.length) return '';
        const rows = t.days.map((d, i) => {
            const ov = d.overview || {};
            const color = d.color || 'accent1';
            const fallbackSlots = (d.items || []).slice(0, 3).map((it) => it.title.split('・')[0].trim());
            const slots = ov.slots?.length ? ov.slots : fallbackSlots;
            return {
                id: d.id,
                dayNo: i + 1,
                tab: d.tab || `第 ${i + 1} 天`,
                title: d.title || '',
                color,
                slots,
                transport: ov.transport || t.transport || '依當日動線移動',
                pace: ov.pace || '',
                alert: ov.alert || '',
            };
        });

        return `
            <section id="overview-matrix" class="max-w-5xl mx-auto px-4 py-16 border-b border-nordic-border">
                <div class="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
                    <div>
                        <span class="text-nordic-accent1 font-medium tracking-[0.3em] text-xs uppercase block mb-2">At-a-Glance Schedule</span>
                        <h2 class="font-serif text-2xl md:text-3xl font-medium">全程行程總覽表</h2>
                    </div>
                    <p class="text-xs text-nordic-muted">點擊任一天數列，即可直接跳轉該日細節並同步下方導航地圖</p>
                </div>

                <!-- Desktop Table -->
                <div class="hidden md:block bg-white rounded-2xl border border-nordic-border overflow-hidden shadow-sm">
                    <table class="w-full text-left border-collapse">
                        <thead>
                            <tr class="bg-nordic-bg/80 border-b border-nordic-border text-[11px] text-nordic-muted tracking-wider uppercase">
                                <th class="py-3.5 px-4 font-medium w-[170px]">天數 / 主題</th>
                                <th class="py-3.5 px-4 font-medium">當日核心動線（早 ➔ 午 ➔ 晚）</th>
                                <th class="py-3.5 px-4 font-medium w-[210px]">交通與節奏</th>
                                <th class="py-3.5 px-4 font-medium w-[210px]">行前提醒</th>
                            </tr>
                        </thead>
                        <tbody class="divide-y divide-nordic-border text-sm">
                            ${rows.map((r) => `
                                <tr role="button" tabindex="0" data-jump-day="${esc(r.id)}" class="matrix-row cursor-pointer align-top">
                                    <td class="py-4 px-4">
                                        <div class="inline-flex items-center gap-1.5 text-xs font-medium text-nordic-${esc(r.color)} mb-1">
                                            <span class="w-2 h-2 rounded-full bg-nordic-${esc(r.color)}"></span>
                                            Day ${r.dayNo}
                                        </div>
                                        <div class="font-serif font-medium text-nordic-text">${esc(r.tab)}</div>
                                    </td>
                                    <td class="py-4 px-4">
                                        <div class="flex flex-wrap items-center gap-1.5 text-xs text-nordic-text">
                                            ${r.slots.map((s, idx) => `
                                                <span class="px-2.5 py-1 rounded-lg bg-nordic-bg border border-nordic-border/80">${esc(s)}</span>
                                                ${idx < r.slots.length - 1 ? '<i class="fa-solid fa-angle-right text-[10px] text-nordic-muted"></i>' : ''}
                                            `).join('')}
                                        </div>
                                    </td>
                                    <td class="py-4 px-4 text-xs text-nordic-muted leading-relaxed">
                                        <div class="text-nordic-text font-medium mb-1"><i class="fa-solid fa-route mr-1 text-nordic-${esc(r.color)}"></i>${esc(r.transport)}</div>
                                        ${r.pace ? `<div>${esc(r.pace)}</div>` : ''}
                                    </td>
                                    <td class="py-4 px-4 text-xs leading-relaxed">
                                        ${r.alert ? `<div class="text-nordic-accent1 font-medium"><i class="fa-regular fa-bell mr-1"></i>${esc(r.alert)}</div>` : '<span class="text-nordic-muted">—</span>'}
                                    </td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                </div>

                <!-- Mobile Cards -->
                <div class="md:hidden space-y-3">
                    ${rows.map((r) => `
                        <button type="button" data-jump-day="${esc(r.id)}" class="w-full text-left bg-white rounded-2xl border border-nordic-border p-4 shadow-sm hover:border-nordic-accent1 transition-colors">
                            <div class="flex items-center justify-between mb-2">
                                <span class="text-xs font-medium text-nordic-${esc(r.color)}">Day ${r.dayNo}・${esc(r.tab)}</span>
                                <span class="text-[11px] text-nordic-muted">查看細節 <i class="fa-solid fa-arrow-right text-[10px]"></i></span>
                            </div>
                            <div class="text-xs text-nordic-text leading-relaxed mb-2">${r.slots.map(esc).join(' ➔ ')}</div>
                            <div class="flex flex-wrap gap-2 text-[11px] text-nordic-muted">
                                <span><i class="fa-solid fa-route mr-1"></i>${esc(r.transport)}</span>
                            </div>
                            ${r.alert ? `<div class="text-[11px] text-nordic-accent1 mt-1.5 font-medium"><i class="fa-regular fa-bell mr-1"></i>${esc(r.alert)}</div>` : ''}
                        </button>
                    `).join('')}
                </div>
            </section>`;
    }

    function itineraryTpl(t) {
        if (!t.days?.length) return '';
        return `
            <section id="itinerary" class="max-w-4xl mx-auto px-4 py-20">
                <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10 border-b border-nordic-border pb-4">
                    <div class="overflow-x-auto no-scrollbar">
                        <div class="flex w-max space-x-6">
                            ${t.days.map((d, i) => `
                                <button id="tab-${esc(d.id)}" data-day="${esc(d.id)}" style="--tab-color:var(--c-${esc(d.color || 'accent1')})"
                                    class="day-tab pb-2 px-1 font-serif text-base sm:text-lg transition-all focus:outline-none whitespace-nowrap">Day ${i + 1}. ${esc(d.tab || '')}</button>`).join('')}
                        </div>
                    </div>
                    <button type="button" id="btn-toggle-all-days"
                        class="day-pill-btn self-start sm:self-auto px-3.5 py-1.5 rounded-full border border-nordic-border bg-white text-xs text-nordic-text hover:border-nordic-accent1 whitespace-nowrap flex items-center gap-1.5">
                        <i class="fa-solid fa-layer-group text-[11px]"></i>
                        <span>展開全部天數</span>
                    </button>
                </div>
                ${t.days.map((d, i) => dayTpl(d, i)).join('')}
            </section>`;
    }

    function dayTpl(d, idx) {
        const color = d.color || 'accent1';
        const items = d.items || [];
        const ov = d.overview || {};
        const hasMap = !!d.map?.stops?.length;
        return `
            <div id="${esc(d.id)}" class="day-content hidden mb-14 last:mb-0">
                <div class="bg-white rounded-2xl border border-nordic-border p-6 mb-10 shadow-sm">
                    <div class="flex flex-col md:flex-row md:items-start justify-between gap-4">
                        <div>
                            <div class="text-xs font-medium tracking-[0.2em] text-nordic-${esc(color)} uppercase mb-1.5">Day ${idx + 1} · ${esc(d.tab || '')}</div>
                            <h3 class="text-xl font-serif font-medium text-nordic-text mb-2">${esc(d.title || '')}</h3>
                            ${d.path ? `<p class="text-xs sm:text-sm text-nordic-muted leading-relaxed">${esc(d.path)}</p>` : ''}
                        </div>
                        ${hasMap ? `
                            <button type="button" data-sync-map="${esc(d.id)}"
                                class="self-start px-3.5 py-2 rounded-xl bg-nordic-bg border border-nordic-border text-xs font-medium text-nordic-text hover:border-nordic-${esc(color)} hover:text-nordic-${esc(color)} transition-colors whitespace-nowrap flex items-center gap-1.5 flex-shrink-0">
                                <i class="fa-solid fa-map-location-dot"></i>
                                <span>查看 Day ${idx + 1} 地圖</span>
                            </button>` : ''}
                    </div>
                    ${(ov.transport || ov.pace || ov.alert) ? `
                        <div class="flex flex-wrap gap-2 mt-4 pt-4 border-t border-nordic-border/70 text-[11px]">
                            ${ov.transport ? `<span class="px-2.5 py-1 rounded-full bg-nordic-bg border border-nordic-border text-nordic-text"><i class="fa-solid fa-route mr-1 text-nordic-${esc(color)}"></i>${esc(ov.transport)}</span>` : ''}
                            ${ov.pace ? `<span class="px-2.5 py-1 rounded-full bg-nordic-bg border border-nordic-border text-nordic-muted"><i class="fa-regular fa-clock mr-1"></i>${esc(ov.pace)}</span>` : ''}
                            ${ov.alert ? `<span class="px-2.5 py-1 rounded-full bg-nordic-accent1/10 border border-nordic-accent1/30 text-nordic-accent1 font-medium"><i class="fa-regular fa-bell mr-1"></i>${esc(ov.alert)}</span>` : ''}
                        </div>` : ''}
                </div>
                <div class="timeline-container">
                    ${items.map((it, i) => itemTpl(it, color, i === items.length - 1)).join('')}
                </div>
            </div>`;
    }

    function itemTpl(it, color, last) {
        const hasExtra = it.list?.length || it.rainPlan;
        const list = it.list?.length
            ? `<ul class="text-sm text-nordic-text space-y-2 ${it.rainPlan ? 'mb-3' : ''}">${it.list.map((li) => listItemTpl(li, color)).join('')}</ul>`
            : '';
        const firstMapUrl = it.mapUrl || (it.list || []).find((li) => typeof li === 'object' && li.url)?.url || '';
        const categoryIcons = {
            '景點': 'fa-camera-retro',
            '美食': 'fa-utensils',
            '交通': 'fa-train-subway',
            '購物': 'fa-bag-shopping',
            '體驗': 'fa-sparkles',
            '咖啡': 'fa-mug-hot',
        };
        const catIcon = categoryIcons[it.category] || 'fa-location-dot';
        const hasBadges = it.category || it.transport || it.booking;
        return `
            <div class="timeline-item ${last ? '' : 'pb-10'}" style="--dot:var(--c-${esc(color)})">
                <div class="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                    <div class="text-xs text-nordic-${esc(color)} font-medium tracking-widest">${esc(it.time || '')}</div>
                    ${firstMapUrl ? `
                        <a href="${esc(firstMapUrl)}" target="_blank" rel="noopener noreferrer"
                            class="text-[11px] px-2.5 py-0.5 rounded-full bg-white border border-nordic-border text-nordic-muted hover:text-nordic-${esc(color)} hover:border-nordic-${esc(color)} transition-colors inline-flex items-center gap-1">
                            <i class="fa-solid fa-location-arrow text-[9px]"></i> 地圖導航
                        </a>` : ''}
                </div>
                <h4 class="text-lg font-serif mb-2">${esc(it.title || '')}</h4>
                <div class="bg-white p-5 rounded-xl border border-nordic-border shadow-sm">
                    ${hasBadges ? `
                        <div class="flex flex-wrap gap-1.5 mb-3 pb-3 border-b border-nordic-border/60 text-[11px]">
                            ${it.category ? `<span class="px-2.5 py-0.5 rounded-full bg-nordic-bg border border-nordic-border text-nordic-text font-medium"><i class="fa-solid ${catIcon} mr-1 text-nordic-${esc(color)}"></i>${esc(it.category)}</span>` : ''}
                            ${it.transport ? `<span class="px-2.5 py-0.5 rounded-full bg-nordic-bg text-nordic-muted border border-nordic-border/70"><i class="fa-solid fa-person-walking-arrow-right mr-1"></i>${esc(it.transport)}</span>` : ''}
                            ${it.booking ? `<span class="px-2.5 py-0.5 rounded-full bg-nordic-accent1/10 text-nordic-accent1 border border-nordic-accent1/25 font-medium"><i class="fa-solid fa-ticket mr-1"></i>${esc(it.booking)}</span>` : ''}
                        </div>` : ''}
                    ${it.desc ? `<p class="text-sm text-nordic-muted leading-relaxed ${hasExtra ? 'mb-3' : ''}">${it.desc}</p>` : ''}
                    ${list}
                    ${it.rainPlan ? `<div class="text-xs bg-nordic-bg px-3 py-2 rounded-lg inline-flex text-nordic-text"><i class="fa-solid fa-cloud-rain mr-2 text-nordic-muted mt-0.5"></i> 雨天備案：${esc(it.rainPlan)}</div>` : ''}
                </div>
            </div>`;
    }

    function listItemTpl(li, color) {
        if (typeof li === 'string') return `<li>• ${li}</li>`;
        const label = li.label ? `<span class="font-medium">${esc(li.label)}：</span> ` : '';
        const name = li.name
            ? li.url
                ? extLink(li.url, li.name, `text-nordic-${esc(color)} hover:underline`)
                : `<span class="font-medium">${esc(li.name)}</span>`
            : '';
        return `<li>• ${label}${name}${esc(li.note || '')}</li>`;
    }

    /* ---------- Interactive Map (Google Maps Tiles + Route Polyline) ---------- */
    const AtlasGeoTable = {
        // 台灣 宜花
        '台北火車站': [25.0478, 121.5170],
        '台北': [25.0478, 121.5170],
        '礁溪火車站': [24.8290, 121.7744],
        '礁溪': [24.8290, 121.7744],
        '林美石磐步道': [24.8329, 121.7335],
        '弎蒔手作料理': [24.8277, 121.7712],
        '張美阿嬤農場': [24.6644, 121.6963],
        '羅東林業文化園區': [24.6853, 121.7709],
        '羅東火車站': [24.6766, 121.7718],
        '羅東': [24.6766, 121.7718],
        '羅東夜市': [24.6761, 121.7681],
        '花蓮火車站': [23.9932, 121.6015],
        '花蓮': [23.9932, 121.6015],
        '七星柴魚博物館': [24.0152, 121.6315],
        '七星潭風景區': [24.0289, 121.6306],
        '七星潭': [24.0289, 121.6306],
        '花蓮美崙海鮮': [23.9928, 121.6241],
        '松園別館': [23.9822, 121.6143],
        '將軍府1936園區': [23.9786, 121.6125],
        '東大門夜市': [23.9744, 121.6111],
        '吉安慶修院': [23.9733, 121.5645],
        '蓮城蓮花園': [23.9576, 121.5518],
        '蓮花城': [23.9576, 121.5518],
        '蓮城蓮花池': [23.9576, 121.5518],
        'City Lotus Garden': [23.9576, 121.5518],
        'City Lotus Garden, No. 66號, Nanhua 5th St, Nanhua Village, Ji’an Township, Hualien County, 973': [23.9576, 121.5518],
        '慶豐麵店': [23.9780, 121.5720],

        // 韓國 釜山
        '金海國際機場': [35.1795, 128.9382],
        '金海機場': [35.1795, 128.9382],
        '海雲台海水浴場': [35.1587, 129.1604],
        '海雲台': [35.1587, 129.1604],
        '新世界百貨 Centum City': [35.1689, 129.1296],
        'Spa Land': [35.1689, 129.1296],
        '海雲台藍線公園尾浦站': [35.1594, 129.1706],
        '尾浦站': [35.1594, 129.1706],
        '青沙浦站': [35.1614, 129.1915],
        '青沙浦': [35.1614, 129.1915],
        '青沙浦天空步道': [35.1652, 129.1963],
        '橋石展望台': [35.1652, 129.1963],
        '松亭站': [35.1786, 129.2005],
        '松亭海水浴場': [35.1786, 129.2005],
        '海東龍宮寺': [35.1883, 129.2234],
        '釜山 X the SKY': [35.1598, 129.1685],
        '海雲台傳統市場': [35.1610, 129.1612],
        '太宗台': [35.0532, 129.0825],
        '白淺灘文化村': [35.0788, 129.0470],
        '松島海上纜車': [35.0760, 129.0195],
        '岩南公園': [35.0617, 129.0202],
        '南浦洞商圈': [35.0990, 129.0305],
        '南浦洞': [35.0990, 129.0305],
        '南浦地下街': [35.0980, 129.0345],
        '光復路時尚街': [35.0993, 129.0315],
        'BIFF廣場': [35.0986, 129.0270],
        '富平罐頭市場': [35.1017, 129.0264],
        '甘川文化村': [35.0975, 129.0106],
        '樂天百貨光復店': [35.0984, 129.0360],
        '冬柏島 APEC世峰樓': [35.1527, 129.1517],
        '冬柏島': [35.1527, 129.1517],
        '錦繡河豚湯': [35.1615, 129.1633],
        '廣安里海水浴場': [35.1532, 129.1186],
        '廣安里': [35.1532, 129.1186],
        '廣安里海灘': [35.1532, 129.1186],
        '釜山水營灣遊艇競技場': [35.1601, 129.1418],
        '水營灣遊艇競技場': [35.1601, 129.1418],
        '西面市場': [35.1560, 129.0577],
        '西面地下街': [35.1578, 129.0592],
        '西面辣炒年糕一條街': [35.1558, 129.0583],
        '西面商圈': [35.1578, 129.0592],
        '西面': [35.1578, 129.0592],
        '札嘎其水產市場': [35.0967, 129.0306],
        '札嘎其市場': [35.0967, 129.0306],
        '田浦咖啡街': [35.1568, 129.0645],
        'Skyline Luge 釜山斜坡滑車': [35.1918, 129.2175],
        '釜山樂天世界': [35.1964, 129.2150],
        '樂天東釜山奧特萊斯': [35.1922, 129.2125],
        '龍頭山公園釜山塔': [35.1012, 129.0323],
        '松島龍宮雲橋': [35.0610, 129.0226],
        '松島天空步道': [35.0751, 129.0210],
    };

    // 韓國景點韓文官方名稱表（供 Naver Map 精準導航與地標對照）
    const AtlasKoreaNames = {
        '金海國際機場': '김해국제공항',
        '金海機場': '김해국제공항',
        '海雲台海水浴場': '해운대해수욕장',
        '海雲台': '해운대해수욕장',
        '新世界百貨 Centum City': '신세계백화점 센텀시티점',
        'Spa Land': '스파랜드 센텀시티',
        '東萊蔘雞湯': '동래삼계탕',
        '海雲台藍線公園尾浦站': '해운대블루라인파크 미포정거장',
        '尾浦站': '해운대블루라인파크 미포정거장',
        '青沙浦站': '해운대블루라인파크 청사포정거장',
        '青沙浦': '청사포',
        '青沙浦天空步道': '청사포다릿돌전망대',
        '橋石展望台': '청사포다릿돌전망대',
        '松亭站': '송정역',
        '松亭海水浴場': '송정해수욕장',
        '海東龍宮寺': '해동용궁사',
        '秀敏家烤貝': '수민이네',
        '釜山 X the SKY': '부산엑스더스카이',
        '海雲台傳統市場': '해운대 전통시장',
        '極東豬肉湯飯': '극동돼지국밥',
        '太宗台': '태종대',
        '白淺灘文化村': '흰여울문화마을',
        '甘川文化村': '감천문화마을',
        '松島海上纜車': '송도해상케이블카',
        '岩南公園': '암남공원',
        '南浦洞商圈': '남포동',
        '南浦洞': '남포동',
        '南浦地下街': '남포지하상가',
        '光復路時尚街': '광복로 패션거리',
        '樂天百貨光復店': '롯데백화점 광복점',
        'BIFF廣場': 'BIFF 광장',
        '富平罐頭市場': '부평깡통시장',
        '首爾蘿蔔塊雪濃湯': '서울깍두기 남포',
        '冬柏島 APEC世峰樓': '누리마루 APEC하우스',
        '冬柏島': '동백섬',
        '錦繡河豚湯': '금수복국 해운대본점',
        '廣安里海水浴場': '광안리해수욕장',
        '廣安里': '광안리해수욕장',
        '廣安里海灘': '광안리해수욕장',
        '釜山水營灣遊艇競技場': '부산요트경기장',
        '水營灣遊艇競技場': '부산요트경기장',
        '西面市場': '서면시장',
        '西面地下街': '서면지하상가',
        '西面辣炒年糕一條街': '서면 떡볶이 골목',
        '西面商圈': '서면',
        '西面': '서면',
        '札嘎其水產市場': '자갈치시장',
        '札嘎其市場': '자갈치시장',
        '田浦咖啡街': '전포카페거리',
        'Skyline Luge 釜山斜坡滑車': '스카이라인루지 부산',
        '釜山樂天世界': '롯데월드 어드벤처 부산',
        '樂天東釜山奧特萊斯': '롯데프리미엄아울렛 동부산점',
        '龍頭山公園釜山塔': '부산타워',
        '松島龍宮雲橋': '송도용궁구름다리',
        '松島天空步道': '송도구름산책로',
    };

    function resolveCoords(stop) {
        if (!stop) return null;
        if (typeof stop === 'object') {
            if (Array.isArray(stop.coords)) return stop.coords;
            if (stop.lat && stop.lng) return [stop.lat, stop.lng];
            stop = stop.name || '';
        }
        if (AtlasGeoTable[stop]) return AtlasGeoTable[stop];
        // 忽略空白差異（例如「BIFF 廣場」與「BIFF廣場」）
        const norm = (s) => String(s).replace(/\s+/g, '');
        const key = norm(stop);
        if (!key) return null;
        for (const [name, coords] of Object.entries(AtlasGeoTable)) {
            if (norm(name) === key) return coords;
        }
        for (const [name, coords] of Object.entries(AtlasGeoTable)) {
            const n = norm(name);
            if (key.includes(n) || n.includes(key)) return coords;
        }
        return null;
    }

    function stopName(stop) {
        return typeof stop === 'object' ? (stop.name || '') : String(stop || '');
    }

    function naverKoreanName(stop) {
        const name = stopName(stop);
        return AtlasKoreaNames[name] || name;
    }

    // 轉換 WGS84 (lat, lng) 至 Naver 網頁版使用的 EPSG:3857 (Web Mercator) 座標
    function toWebMercator(lat, lng) {
        const R = 6378137;
        const x = (lng * Math.PI / 180) * R;
        const clampedLat = Math.max(-85.05112878, Math.min(85.05112878, lat));
        const sin = Math.sin(clampedLat * Math.PI / 180);
        const y = (R / 2) * Math.log((1 + sin) / (1 - sin));
        return [x.toFixed(2), y.toFixed(2)];
    }

    // 永久有效的 Naver Map 網頁版地點搜尋連結
    function naverSearchUrl(stop) {
        const kr = naverKoreanName(stop);
        if (!kr) return 'https://map.naver.com/';
        return `https://map.naver.com/p/search/${encodeURIComponent(kr)}`;
    }

    // Naver Map 手機 App 深層連結 (nmap://) — 支援 WGS84 精確座標兩點導航或單點目的地導航
    function naverAppRouteUrl(fromStop, toStop, mode = 'car') {
        const appname = encodeURIComponent((location.origin && location.origin !== 'null') ? location.origin : 'travel-atlas');
        const toCoords = resolveCoords(toStop);
        const toKr = naverKoreanName(toStop);
        const params = [];

        if (fromStop) {
            const fromCoords = resolveCoords(fromStop);
            const fromKr = naverKoreanName(fromStop);
            if (fromCoords) {
                params.push(`slat=${fromCoords[0]}`, `slng=${fromCoords[1]}`);
            }
            if (fromKr) params.push(`sname=${encodeURIComponent(fromKr)}`);
        }

        if (toCoords) {
            params.push(`dlat=${toCoords[0]}`, `dlng=${toCoords[1]}`);
        }
        if (toKr) params.push(`dname=${encodeURIComponent(toKr)}`);
        params.push(`appname=${appname}`);

        return `nmap://route/${mode}?${params.join('&')}`;
    }

    function naverWebSegmentUrl(fromStop, toStop, mode = 'car') {
        const fromCoords = fromStop ? resolveCoords(fromStop) : null;
        const toCoords = toStop ? resolveCoords(toStop) : null;
        if (fromCoords && toCoords) {
            const [fx, fy] = toWebMercator(fromCoords[0], fromCoords[1]);
            const [tx, ty] = toWebMercator(toCoords[0], toCoords[1]);
            const fromSeg = `${fx},${fy},${encodeURIComponent(naverKoreanName(fromStop))}`;
            const toSeg = `${tx},${ty},${encodeURIComponent(naverKoreanName(toStop))}`;
            return `https://map.naver.com/p/directions/${fromSeg}/${toSeg}/-/${mode}`;
        }
        return naverSearchUrl(toStop || fromStop);
    }

    function naverDirections(stops, mode = 'car', isOverview = false) {
        const list = (Array.isArray(stops) ? stops : [stops]).filter(Boolean);
        if (list.length === 0) return 'https://map.naver.com/';
        if (isOverview || list.length === 1) {
            return naverSearchUrl(list[0]);
        }
        // 多站路線預設使用「當日起點 ➔ 終點」的 Web Mercator 網頁路線，並於地圖下方提供完整逐段導航
        return naverWebSegmentUrl(list[0], list[list.length - 1], mode);
    }

    let currentTrip = null;
    let leafletMap = null;
    let mapLayers = {
        routeLayer: null,
        markersLayer: null,
    };
    let currentMapEntries = {};
    let currentMapKey = null;
    let currentSeries = [];

    const colorHex = {
        accent1: '#C68B7C',
        accent2: '#8FA0A8',
        accent3: '#D8C2AD',
        accent4: '#9AA89B',
    };

    // 地圖專用的每日路線色：總覽與單日地圖共用，同一天永遠同一個顏色
    // 可在行程檔的 days[].map.mapColor 個別覆寫
    const DAY_PALETTE = ['#C9705B', '#4F86B5', '#D9A23E', '#6E9E6A', '#9572B0', '#4FA3A0', '#B5657F'];
    // 螢幕上距離小於此像素的站點會合併成一個圖標（避免重疊），縮放後會自動重新計算
    const PIN_MERGE_PX = 30;

    function mapTpl(t) {
        const entries = [];
        const dayEntries = [];
        (t.days || []).forEach((d, i) => {
            if (!d.map?.stops?.length) return;
            dayEntries.push({
                key: d.id,
                color: d.color || 'accent1',
                dayNo: i + 1,
                dayTab: d.tab || '',
                hex: d.map.mapColor || DAY_PALETTE[i % DAY_PALETTE.length],
                ...d.map,
            });
        });
        const ov = t.mapOverview;
        if (ov && (ov.byDay ? dayEntries.length : ov.stops?.length)) {
            entries.push({
                key: 'overview',
                color: 'accent1',
                ...ov,
                stops: ov.byDay ? dayEntries.flatMap((e) => e.stops) : ov.stops,
            });
        }
        entries.push(...dayEntries);
        if (!entries.length) return '';

        currentMapEntries = Object.fromEntries(entries.map((e) => [e.key, e]));

        const isEmbedMode = (t.mapMode === 'google-embed') || (t.region === 'taiwan' && t.mapMode !== 'interactive');
        const isKorea = t.region === 'korea' || t.mapProvider === 'naver';
        const firstEntry = entries[0];
        const firstEmbedUrl = firstEntry.embedUrl || maps.embed(firstEntry.stops);
        const firstNavUrl = isKorea
            ? (firstEntry.naverUrl || naverDirections(firstEntry.stops, 'car', !!firstEntry.byDay))
            : (firstEntry.navUrl || maps.nav(firstEntry.stops));

        const mainTitle = isEmbedMode ? 'Google Maps 實境路線預覽' : (isKorea ? 'Naver Map 實境導航路線' : 'Google Maps 實境導航');
        const mainSubtitle = isKorea
            ? '繁體中文地圖預覽標記，支援永久地點搜尋與逐段 Naver 導航（含手機 App nmap://）'
            : '點擊左側路線卡片切換實境路線，或點擊地圖右上角開啟完整導航';
        const openBtnLabel = isKorea
            ? (firstEntry.byDay ? '在 Naver Map 搜尋首站' : '在 Naver Map 開啟路線')
            : '在 Google Maps 開啟完整導航';
        const openBtnIcon = isKorea ? 'fa-solid fa-location-arrow text-emerald-600' : 'fa-brands fa-google text-nordic-accent1';
        const badgeText = isKorea
            ? 'Naver Map 導航 ＆ 繁體中文實境地圖'
            : (isEmbedMode ? 'Google Maps 原生實境路線' : 'Google Maps 圖資 ＆ 實境路線圖');

        return `
            <section id="map-route" class="max-w-5xl mx-auto px-4 py-20 border-t border-nordic-border">
                <div class="text-center mb-12">
                    <h2 class="font-serif text-2xl md:text-3xl font-medium mb-3">${mainTitle}</h2>
                    <p class="text-nordic-muted text-sm font-light">${mainSubtitle}</p>
                </div>
                <div class="flex flex-col lg:flex-row gap-8">
                    <div class="w-full lg:w-1/3 flex flex-col space-y-4">
                        ${entries.map((e, i) => {
                            const navUrl = isKorea
                                ? (e.naverUrl || naverDirections(e.stops, 'car', !!e.byDay))
                                : (e.navUrl || maps.nav(e.stops));
                            const navLabel = isKorea ? (e.byDay ? 'Naver 定位' : 'Naver 路線') : 'Google 導航';
                            return `
                            <div role="button" tabindex="0" data-map="${esc(e.key)}" id="btn-map-${esc(e.key)}"
                                class="map-card ${i === 0 ? 'is-active' : ''} p-5 bg-white border rounded-xl transition-all text-left group focus:outline-none cursor-pointer">
                                <h4 class="font-serif text-lg text-nordic-${esc(e.color)} mb-2 group-hover:text-nordic-text transition-colors flex items-center">
                                    ${e.hex ? `<span class="inline-block w-2.5 h-2.5 rounded-full mr-2 shrink-0" style="background:${esc(e.hex)}"></span>` : ''}
                                    <i class="fa-solid ${esc(e.icon || 'fa-map-location-dot')} mr-2"></i>${esc(e.title)}
                                </h4>
                                ${e.desc ? `<p class="text-xs text-nordic-muted leading-relaxed">${esc(e.desc)}</p>` : ''}
                                <div class="flex items-center justify-between mt-3 pt-2 border-t border-nordic-border/60">
                                    <span class="text-[11px] text-nordic-muted">${(e.stops || []).length} 個站點</span>
                                    <a href="${esc(navUrl)}" target="_blank" rel="noopener noreferrer" onclick="event.stopPropagation()"
                                        class="text-xs text-nordic-${esc(e.color)} font-medium hover:underline inline-flex items-center">
                                        ${navLabel} <i class="fa-solid fa-arrow-up-right-from-square ml-1 text-[10px]"></i>
                                    </a>
                                </div>
                            </div>`;
                        }).join('')}
                    </div>
                    <div class="w-full lg:w-2/3 flex flex-col gap-4">
                        <div class="w-full h-[450px] md:h-[600px] rounded-2xl overflow-hidden border border-nordic-border shadow-[0_4px_20px_rgba(0,0,0,0.06)] relative bg-nordic-bg">
                            ${isEmbedMode ? `
                                <iframe id="gmaps-preview-frame"
                                    class="w-full h-full border-0 rounded-2xl"
                                    src="${esc(firstEmbedUrl)}"
                                    loading="lazy"
                                    allowfullscreen
                                    referrerpolicy="no-referrer-when-downgrade">
                                </iframe>
                            ` : `
                                <div id="interactive-map" class="w-full h-full z-0"></div>
                                <div id="map-legend" class="map-legend hidden absolute top-4 left-4 z-[400]"></div>
                            `}
                            <div class="absolute top-4 right-4 z-[400]">
                                <a id="btn-open-gmaps" href="${esc(firstNavUrl)}" target="_blank" rel="noopener noreferrer"
                                   class="px-4 py-2 rounded-full bg-white/95 backdrop-blur text-nordic-text border border-nordic-border shadow-md text-xs font-medium hover:text-nordic-accent1 hover:border-nordic-accent1 transition-all flex items-center gap-2">
                                    <i class="${openBtnIcon}"></i>
                                    <span id="btn-open-gmaps-label">${openBtnLabel}</span>
                                    <i class="fa-solid fa-arrow-up-right-from-square text-[10px] opacity-70"></i>
                                </a>
                            </div>
                            <div class="absolute bottom-4 left-4 z-[400] px-3 py-1.5 rounded-lg bg-white/90 backdrop-blur border border-nordic-border text-[11px] text-nordic-muted shadow-sm flex items-center gap-2">
                                <span class="w-2 h-2 rounded-full bg-nordic-accent1 animate-pulse"></span>
                                <span>${badgeText}</span>
                            </div>
                        </div>
                        ${isKorea ? `<div id="map-segments" class="bg-white rounded-2xl border border-nordic-border p-5 shadow-sm"></div>` : ''}
                    </div>
                </div>
            </section>`;
    }

    function recommendationsTpl(t) {
        const rec = t.recommendations;
        const articles = rec?.articles || (Array.isArray(rec) ? rec : []);
        if (!articles.length) return '';

        return `
            <section id="recommendations" class="max-w-6xl mx-auto px-4 py-20 border-t border-nordic-border">
                <div class="text-center mb-14">
                    <span class="text-nordic-accent1 font-medium tracking-[0.3em] text-xs uppercase mb-2 block">Curated Travel Blogs & Guides</span>
                    <h2 class="font-serif text-2xl md:text-3xl font-medium mb-3">${esc(rec.title || '沿路精選旅誌與玩樂指南')}</h2>
                    <p class="text-nordic-muted text-sm font-light max-w-2xl mx-auto leading-relaxed">${esc(rec.subtitle || '精選知名旅遊部落客實測攻略，帶您深入了解行程沿線好玩景點、拍照打卡與私房美味')}</p>
                </div>
                <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    ${articles.map((a, i) => `
                        <a href="${esc(a.url || '#')}" target="_blank" rel="noopener noreferrer"
                           class="recommendation-card group block bg-white rounded-2xl p-6 border border-nordic-border hover:border-nordic-accent1/70 transition-all duration-300 flex flex-col justify-between">
                            <div>
                                <div class="flex items-center justify-between gap-2 mb-3">
                                    <span class="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-nordic-bg text-nordic-accent1 border border-nordic-border/70">
                                        ${esc(a.category || `精選 ${i + 1}`)}
                                    </span>
                                    <span class="text-xs text-nordic-muted flex items-center">
                                        <i class="fa-solid fa-feather-pointed mr-1 text-nordic-accent1/80 text-[11px]"></i>
                                        ${esc(a.blogger || '旅遊部落客')}
                                    </span>
                                </div>
                                <h3 class="font-serif text-lg font-medium text-nordic-text group-hover:text-nordic-accent1 transition-colors leading-snug mb-3">
                                    ${esc(a.title)}
                                </h3>
                                <p class="text-xs text-nordic-muted leading-relaxed font-light mb-5">
                                    ${esc(a.desc)}
                                </p>
                            </div>
                            <div>
                                ${a.tags?.length ? `
                                    <div class="flex flex-wrap gap-1.5 mb-4">
                                        ${a.tags.map((tag) => `<span class="text-[10px] px-2 py-0.5 rounded bg-nordic-bg text-nordic-muted">#${esc(tag)}</span>`).join('')}
                                    </div>
                                ` : ''}
                                <div class="pt-3 border-t border-nordic-border/60 flex items-center justify-between text-xs text-nordic-accent1 font-medium group-hover:underline">
                                    <span>閱讀完整部落格攻略</span>
                                    <i class="fa-solid fa-arrow-up-right-from-square text-[10px] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"></i>
                                </div>
                            </div>
                        </a>
                    `).join('')}
                </div>
            </section>`;
    }

    function initTripMap(activeKey) {
        const container = document.getElementById('interactive-map');
        if (!container || typeof L === 'undefined') return;

        if (leafletMap) {
            try {
                leafletMap.remove();
            } catch (e) {
                console.warn('Map cleanup:', e);
            }
            leafletMap = null;
        }

        leafletMap = L.map(container, {
            zoomControl: false,
            attributionControl: true,
        });

        L.control.zoom({ position: 'bottomright' }).addTo(leafletMap);

        // Google Maps Standard Road Tiles with Traditional Chinese language (繁體中文圖資)
        const googleRoads = L.tileLayer('https://mt1.google.com/vt/lyrs=m&hl=zh-TW&x={x}&y={y}&z={z}', {
            maxZoom: 20,
            attribution: '© Google Maps (繁體中文)',
        });
        googleRoads.addTo(leafletMap);

        mapLayers.routeLayer = L.featureGroup().addTo(leafletMap);
        mapLayers.markersLayer = L.featureGroup().addTo(leafletMap);

        // 縮放後重新判斷哪些站點會重疊，重疊的合併、拉近後自動拆開
        leafletMap.on('zoomend', drawMarkers);

        if (activeKey && currentMapEntries[activeKey]) {
            renderRouteOnMap(activeKey);
        }
    }

    /**
     * 將地圖項目轉成「路線系列」：
     * - 總覽（mapOverview.byDay = true）：每一天一條路線、各自顏色
     * - 單日 / 一般總覽：一條路線
     */
    function getMapSeries(entry) {
        const toPoints = (stops) => (stops || []).map((stop, i) => {
            const name = typeof stop === 'object' ? stop.name : stop;
            const latlng = resolveCoords(stop);
            if (!latlng) console.warn('[map] 找不到座標：', name);
            return latlng ? { name, latlng, order: i + 1 } : null;
        }).filter(Boolean);

        if (entry.byDay) {
            return Object.values(currentMapEntries)
                .filter((e) => e.key !== 'overview')
                .map((e) => ({ key: e.key, dayNo: e.dayNo, tab: e.dayTab, hex: e.hex, points: toPoints(e.stops) }));
        }
        return [{
            key: entry.key,
            dayNo: entry.dayNo,
            tab: entry.dayTab,
            hex: entry.hex || colorHex[entry.color] || '#C68B7C',
            points: toPoints(entry.stops),
        }];
    }

    function renderRouteOnMap(key) {
        if (!leafletMap || !currentMapEntries[key]) return;
        const entry = currentMapEntries[key];
        const isOverview = !!entry.byDay;
        const isKorea = currentTrip?.region === 'korea' || currentTrip?.mapProvider === 'naver';
        currentMapKey = key;

        mapLayers.routeLayer.clearLayers();
        currentSeries = getMapSeries(entry);

        const allLatLngs = [];
        currentSeries.forEach((s) => {
            const latlngs = s.points.map((p) => p.latlng);
            allLatLngs.push(...latlngs);
            s.layers = [];
            if (latlngs.length < 2) return;
            const casing = L.polyline(latlngs, {
                color: '#ffffff', weight: isOverview ? 7 : 8, opacity: 0.85, baseOpacity: 0.85,
                lineCap: 'round', lineJoin: 'round',
            }).addTo(mapLayers.routeLayer);
            const line = L.polyline(latlngs, {
                color: s.hex, weight: isOverview ? 3.5 : 4.5, opacity: 0.95, baseOpacity: 0.95,
                lineCap: 'round', lineJoin: 'round',
            }).addTo(mapLayers.routeLayer);
            s.layers.push(casing, line);
        });

        renderLegend(entry);

        if (allLatLngs.length > 0) {
            leafletMap.fitBounds(L.latLngBounds(allLatLngs), {
                padding: isOverview ? [40, 40] : [60, 60],
                maxZoom: 15,
                animate: true,
                duration: 0.8,
            });
        }
        drawMarkers();

        const btnOpenGmaps = document.getElementById('btn-open-gmaps');
        const btnOpenGmapsLabel = document.getElementById('btn-open-gmaps-label');
        if (btnOpenGmaps) {
            const navUrl = isKorea
                ? (entry.naverUrl || naverDirections(entry.stops, 'car', isOverview))
                : (entry.navUrl || maps.nav(entry.stops.map((s) => (typeof s === 'object' ? s.name : s))));
            btnOpenGmaps.href = navUrl;
        }
        if (btnOpenGmapsLabel && isKorea) {
            btnOpenGmapsLabel.textContent = isOverview ? '在 Naver Map 搜尋首站' : '在 Naver Map 開啟路線';
        }
        if (isKorea) renderNaverSegments(entry);

        setTimeout(() => leafletMap?.invalidateSize(), 150);
    }

    /**
     * 繪製站點圖標：
     * - 單日：圖標顯示「第幾站」，旁邊常駐站名標籤
     * - 總覽：圖標顯示「Day 幾」，顏色對應當天路線
     * 螢幕上太接近的站點合併為一個圖標（例如「1·6」）
     */
    function drawMarkers() {
        if (!leafletMap || !mapLayers.markersLayer) return;
        mapLayers.markersLayer.clearLayers();
        const entry = currentMapEntries[currentMapKey];
        if (!entry) return;
        const isOverview = !!entry.byDay;
        const isKorea = currentTrip?.region === 'korea' || currentTrip?.mapProvider === 'naver';
        const providerName = isKorea ? 'Naver Map' : 'Google Maps';

        const items = [];
        currentSeries.forEach((s) => s.points.forEach((p) => items.push({ ...p, hex: s.hex, dayNo: s.dayNo, seriesKey: s.key })));

        const groups = [];
        items.forEach((it) => {
            const pt = leafletMap.latLngToLayerPoint(it.latlng);
            const g = groups.find((grp) => grp.pt.distanceTo(pt) < PIN_MERGE_PX);
            if (g) g.items.push(it);
            else groups.push({ pt, latlng: it.latlng, items: [it] });
        });

        groups.forEach((g) => {
            const labels = isOverview
                ? [...new Set(g.items.map((i) => i.dayNo))]
                : g.items.map((i) => i.order);
            const text = labels.join('·');
            const colors = [...new Set(g.items.map((i) => i.hex))];
            const bg = colors.length > 1
                ? `linear-gradient(90deg, ${colors.map((c, i) => `${c} ${(i / colors.length) * 100}%, ${c} ${((i + 1) / colors.length) * 100}%`).join(', ')})`
                : colors[0];
            const h = isOverview ? 24 : 28;
            const w = Math.max(h, 14 + text.length * 7);

            const icon = L.divIcon({
                className: 'custom-div-icon',
                html: `<div class="route-pin${isOverview ? ' route-pin--day' : ''}" style="background:${bg};width:${w}px;height:${h}px;">${esc(text)}</div>`,
                iconSize: [w, h],
                iconAnchor: [w / 2, h / 2],
                popupAnchor: [0, -h / 2],
            });
            const marker = L.marker(g.latlng, { icon, riseOnHover: true });
            marker.seriesKeys = new Set(g.items.map((i) => i.seriesKey));

            const popupHtml = `
                <div class="p-2 min-w-[180px] space-y-2">
                    ${g.items.map((i) => {
                        const krName = AtlasKoreaNames[i.name] || '';
                        const searchUrl = isKorea
                            ? naverSearchUrl(i.name)
                            : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(i.name)}`;
                        const appRouteUrl = isKorea ? naverAppRouteUrl(null, i.name, 'car') : '';
                        return `
                        <div>
                            <div class="text-[10px] tracking-wider text-nordic-muted uppercase">
                                <span class="inline-block w-2 h-2 rounded-full mr-1 align-middle" style="background:${i.hex}"></span>${isOverview ? `Day ${i.dayNo}・` : ''}第 ${i.order} 站
                            </div>
                            <div class="font-serif font-medium text-sm text-nordic-text mt-0.5">${esc(i.name)}</div>
                            ${krName ? `<div class="text-[11px] text-nordic-muted mt-0.5 font-sans">${esc(krName)}</div>` : ''}
                            <div class="mt-1.5 flex flex-wrap items-center gap-2">
                                <a href="${esc(searchUrl)}" target="_blank" rel="noopener noreferrer"
                                   class="text-xs text-nordic-accent1 font-medium hover:underline inline-flex items-center gap-1">
                                    ${isKorea ? 'Naver 地點搜尋' : `在 ${providerName} 開啟導航`} <i class="fa-solid fa-arrow-up-right-from-square text-[9px]"></i>
                                </a>
                                ${appRouteUrl ? `
                                    <a href="${esc(appRouteUrl)}"
                                       class="text-[11px] px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 font-medium hover:bg-emerald-100 inline-flex items-center gap-1">
                                        <i class="fa-solid fa-mobile-screen-button text-[9px]"></i> App 導航
                                    </a>` : ''}
                            </div>
                        </div>`;
                    }).join('')}
                </div>`;
            marker.bindPopup(popupHtml);

            if (!isOverview) {
                const labelHtml = g.items
                    .map((i) => `<span class="route-label__no" style="color:${i.hex}">${i.order}</span>${esc(i.name)}`)
                    .join('<br>');
                marker.bindTooltip(labelHtml, {
                    permanent: true,
                    direction: 'right',
                    offset: [w / 2 + 2, 0],
                    className: 'route-label',
                });
            }
            mapLayers.markersLayer.addLayer(marker);
        });
    }

    // 韓國行程專用：於地圖下方渲染「永久地點搜尋 ＋ 逐段 Naver 導航（含手機 App nmap://）」
    function renderNaverSegments(entry) {
        const container = document.getElementById('map-segments');
        if (!container || !entry) return;

        if (entry.byDay) {
            const dayCards = Object.values(currentMapEntries).filter((e) => e.key !== 'overview');
            container.innerHTML = `
                <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                    <div>
                        <div class="text-xs font-medium text-nordic-text flex items-center gap-1.5">
                            <i class="fa-solid fa-location-arrow text-emerald-600"></i>
                            <span>Naver Map 逐段導航（穩定免短網址版）</span>
                        </div>
                        <p class="text-[11px] text-nordic-muted mt-0.5">點選左側或下方任一天數，即可展開當天「站對站」網頁路線與手機 Naver Map App (nmap://) 一鍵導航。</p>
                    </div>
                </div>
                <div class="flex flex-wrap gap-2">
                    ${dayCards.map((d) => `
                        <button type="button" data-map="${esc(d.key)}"
                            class="px-3 py-1.5 rounded-xl bg-nordic-bg border border-nordic-border text-xs text-nordic-text hover:border-nordic-accent1 transition-colors inline-flex items-center gap-1.5">
                            <span class="w-2 h-2 rounded-full" style="background:${esc(d.hex || '#C68B7C')}"></span>
                            <span>Day ${d.dayNo}・${esc(d.dayTab || d.title)}</span>
                        </button>`).join('')}
                </div>`;
            return;
        }

        const stops = (entry.stops || []).map(stopName).filter(Boolean);
        const pairs = [];
        for (let i = 0; i < stops.length - 1; i++) {
            pairs.push({ idx: i + 1, from: stops[i], to: stops[i + 1] });
        }

        container.innerHTML = `
            <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4 pb-3 border-b border-nordic-border/70">
                <div>
                    <div class="text-xs font-medium text-nordic-text flex items-center gap-1.5">
                        <span class="w-2.5 h-2.5 rounded-full inline-block" style="background:${esc(entry.hex || '#C68B7C')}"></span>
                        <span>${esc(entry.title)} — 逐段導航與單點定位</span>
                    </div>
                    <p class="text-[11px] text-nordic-muted mt-0.5">手機可點「App 導航」直接喚起 Naver Map（含精確經緯度）；桌機可使用「網頁路線」或「地點搜尋」。</p>
                </div>
            </div>
            ${pairs.length ? `
                <div class="grid grid-cols-1 md:grid-cols-2 gap-2.5 mb-4">
                    ${pairs.map((p) => {
                        const webUrl = naverWebSegmentUrl(p.from, p.to, 'car');
                        const appCarUrl = naverAppRouteUrl(p.from, p.to, 'car');
                        const appTransitUrl = naverAppRouteUrl(p.from, p.to, 'public');
                        return `
                        <div class="p-3 rounded-xl bg-nordic-bg/70 border border-nordic-border flex flex-col justify-between gap-2">
                            <div class="text-xs font-medium text-nordic-text">
                                <span class="text-[10px] text-nordic-muted mr-1">#${p.idx}</span>${esc(p.from)} <i class="fa-solid fa-arrow-right text-[10px] text-nordic-muted mx-1"></i> ${esc(p.to)}
                            </div>
                            <div class="flex flex-wrap items-center gap-1.5">
                                <a href="${esc(appCarUrl)}"
                                   class="px-2.5 py-1 rounded-lg bg-emerald-600 text-white text-[11px] font-medium hover:bg-emerald-700 transition-colors inline-flex items-center gap-1">
                                    <i class="fa-solid fa-car text-[10px]"></i> App 開車/搭車
                                </a>
                                <a href="${esc(appTransitUrl)}"
                                   class="px-2.5 py-1 rounded-lg bg-white border border-emerald-200 text-emerald-700 text-[11px] font-medium hover:bg-emerald-50 transition-colors inline-flex items-center gap-1">
                                    <i class="fa-solid fa-train-subway text-[10px]"></i> App 大眾運輸
                                </a>
                                <a href="${esc(webUrl)}" target="_blank" rel="noopener noreferrer"
                                   class="px-2.5 py-1 rounded-lg bg-white border border-nordic-border text-nordic-text text-[11px] hover:border-nordic-accent1 hover:text-nordic-accent1 transition-colors inline-flex items-center gap-1">
                                    網頁路線 <i class="fa-solid fa-arrow-up-right-from-square text-[9px]"></i>
                                </a>
                            </div>
                        </div>`;
                    }).join('')}
                </div>` : ''}
            <div class="flex flex-wrap items-center gap-1.5">
                <span class="text-[11px] text-nordic-muted mr-1">單站永久搜尋：</span>
                ${stops.map((s, idx) => `
                    <a href="${esc(naverSearchUrl(s))}" target="_blank" rel="noopener noreferrer"
                       class="text-[11px] px-2.5 py-1 rounded-full bg-white border border-nordic-border text-nordic-text hover:border-nordic-accent1 hover:text-nordic-accent1 transition-colors inline-flex items-center gap-1">
                        <span class="font-bold text-nordic-accent1">${idx + 1}</span>${esc(s)}
                    </a>`).join('')}
            </div>`;
    }

    // 總覽圖例：每天一列（顏色＋Day 編號），滑過高亮該日路線、點擊切換到單日地圖
    function renderLegend(entry) {
        const el = document.getElementById('map-legend');
        if (!el) return;
        if (!entry.byDay) {
            el.classList.add('hidden');
            el.innerHTML = '';
            return;
        }
        el.innerHTML = `
            <div class="map-legend__title">每日路線・點擊查看單日</div>
            ${currentSeries.map((s) => `
                <button type="button" class="map-legend__item" data-legend-day="${esc(s.key)}">
                    <span class="map-legend__swatch" style="background:${s.hex}">${s.dayNo}</span>
                    <span class="map-legend__text">Day ${s.dayNo}・${esc(s.tab)}</span>
                </button>`).join('')}`;
        el.classList.remove('hidden');
    }

    function highlightSeries(key) {
        currentSeries.forEach((s) => (s.layers || []).forEach((l) => {
            l.setStyle({ opacity: !key || s.key === key ? l.options.baseOpacity : 0.12 });
        }));
        mapLayers.markersLayer?.eachLayer((m) => {
            if (m.setOpacity) m.setOpacity(!key || m.seriesKeys?.has(key) ? 1 : 0.25);
        });
    }

    function changeMap(key) {
        const entry = currentMapEntries[key];
        if (!entry) return;
        document.querySelectorAll('.map-card').forEach((el) => el.classList.toggle('is-active', el.dataset.map === key));

        const isEmbedMode = (currentTrip?.mapMode === 'google-embed') || (currentTrip?.region === 'taiwan' && currentTrip?.mapMode !== 'interactive');
        const isKorea = currentTrip?.region === 'korea' || currentTrip?.mapProvider === 'naver';
        const navUrl = isKorea
            ? (entry.naverUrl || naverDirections(entry.stops, 'car', !!entry.byDay))
            : (entry.navUrl || maps.nav(entry.stops));
        const embedUrl = entry.embedUrl || maps.embed(entry.stops);

        const btnOpenGmaps = document.getElementById('btn-open-gmaps');
        const btnOpenGmapsLabel = document.getElementById('btn-open-gmaps-label');
        if (btnOpenGmaps) {
            btnOpenGmaps.href = navUrl;
        }
        if (btnOpenGmapsLabel && isKorea) {
            btnOpenGmapsLabel.textContent = entry.byDay ? '在 Naver Map 搜尋首站' : '在 Naver Map 開啟路線';
        }
        if (isKorea) renderNaverSegments(entry);

        if (isEmbedMode) {
            const frame = document.getElementById('gmaps-preview-frame');
            if (frame && frame.src !== embedUrl) {
                frame.src = embedUrl;
            }
        } else {
            renderRouteOnMap(key);
        }
    }

    let allDaysExpanded = false;

    function updateToggleAllBtn() {
        const btn = document.getElementById('btn-toggle-all-days');
        if (!btn) return;
        btn.classList.toggle('is-active', allDaysExpanded);
        btn.innerHTML = allDaysExpanded
            ? '<i class="fa-solid fa-compress text-[11px]"></i><span>切回單日分頁</span>'
            : '<i class="fa-solid fa-layer-group text-[11px]"></i><span>展開全部天數</span>';
    }

    function toggleAllDays(forceState) {
        allDaysExpanded = typeof forceState === 'boolean' ? forceState : !allDaysExpanded;
        updateToggleAllBtn();
        if (allDaysExpanded) {
            document.querySelectorAll('.day-content').forEach((el) => {
                el.classList.remove('hidden');
                el.classList.add('fade-in');
            });
            document.querySelectorAll('.day-tab').forEach((el) => el.classList.remove('tab-active'));
        } else if (currentTrip?.days?.length) {
            showDay(currentTrip.days[0].id, { syncMap: false });
        }
    }

    function showDay(dayId, { syncMap = true } = {}) {
        allDaysExpanded = false;
        updateToggleAllBtn();
        document.querySelectorAll('.day-content').forEach((el) => {
            el.classList.add('hidden');
            el.classList.remove('fade-in');
        });
        document.querySelectorAll('.day-tab').forEach((el) => el.classList.toggle('tab-active', el.dataset.day === dayId));

        const content = document.getElementById(dayId);
        if (!content) return;
        content.classList.remove('hidden');
        setTimeout(() => content.classList.add('fade-in'), 10);

        if (syncMap && currentMapEntries[dayId]) {
            changeMap(dayId);
        }
    }

    function renderNotFound() {
        document.title = `找不到行程｜${A.site.name}`;
        renderNav(null);
        view.innerHTML = `
            <section class="min-h-[70vh] flex flex-col items-center justify-center text-center px-4 pt-16">
                <i class="fa-regular fa-compass text-4xl text-nordic-accent1 mb-6"></i>
                <h1 class="font-serif text-2xl mb-3">找不到這段旅程</h1>
                <p class="text-sm text-nordic-muted mb-8">可能是網址有誤，或行程尚未加入 catalog.js 的 tripFiles。</p>
                <a href="#/" class="px-5 py-2.5 rounded-full bg-nordic-text text-white text-sm hover:bg-nordic-accent1 transition-colors">回到所有旅程</a>
            </section>`;
    }

    /* ============================================================
       Events (delegated)
       ============================================================ */
    document.addEventListener('click', (e) => {
        const scrollBtn = e.target.closest('[data-scroll]');
        if (scrollBtn) {
            document.getElementById(scrollBtn.dataset.scroll)?.scrollIntoView({ behavior: 'smooth' });
            return;
        }
        const toggleAllBtn = e.target.closest('#btn-toggle-all-days');
        if (toggleAllBtn) {
            toggleAllDays();
            return;
        }
        const jumpDayBtn = e.target.closest('[data-jump-day]');
        if (jumpDayBtn) {
            const targetDay = jumpDayBtn.dataset.jumpDay;
            showDay(targetDay, { syncMap: true });
            document.getElementById('itinerary')?.scrollIntoView({ behavior: 'smooth' });
            return;
        }
        const syncMapBtn = e.target.closest('[data-sync-map]');
        if (syncMapBtn) {
            const targetDay = syncMapBtn.dataset.syncMap;
            changeMap(targetDay);
            document.getElementById('map-route')?.scrollIntoView({ behavior: 'smooth' });
            return;
        }
        const dayBtn = e.target.closest('[data-day]');
        if (dayBtn) {
            showDay(dayBtn.dataset.day, { syncMap: true });
            return;
        }
        const legendBtn = e.target.closest('[data-legend-day]');
        if (legendBtn) {
            changeMap(legendBtn.dataset.legendDay);
            return;
        }
        const mapBtn = e.target.closest('[data-map]');
        if (mapBtn && !e.target.closest('a')) changeMap(mapBtn.dataset.map);
    });

    document.addEventListener('mouseover', (e) => {
        const legendBtn = e.target.closest?.('[data-legend-day]');
        if (legendBtn) highlightSeries(legendBtn.dataset.legendDay);
    });

    document.addEventListener('mouseout', (e) => {
        const legendBtn = e.target.closest?.('[data-legend-day]');
        if (legendBtn && !legendBtn.contains(e.relatedTarget)) highlightSeries(null);
    });

    document.addEventListener('keydown', (e) => {
        const jumpBtn = e.target.closest?.('[data-jump-day]');
        if (jumpBtn && (e.key === 'Enter' || e.key === ' ') && e.target === jumpBtn) {
            e.preventDefault();
            showDay(jumpBtn.dataset.jumpDay, { syncMap: true });
            document.getElementById('itinerary')?.scrollIntoView({ behavior: 'smooth' });
            return;
        }
        const mapBtn = e.target.closest?.('[data-map]');
        if (mapBtn && (e.key === 'Enter' || e.key === ' ') && e.target === mapBtn) {
            e.preventDefault();
            changeMap(mapBtn.dataset.map);
        }
    });

    /* ============================================================
       Boot
       ============================================================ */
    async function boot() {
        for (const file of A.tripFiles) await loadScript(file);
        route();
        window.addEventListener('hashchange', route);
    }

    boot();
})();
