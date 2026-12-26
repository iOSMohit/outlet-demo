{
const $ = q => document.querySelector(q), $$ = q => [...document.querySelectorAll(q)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const rec = (keys, rows) => rows.map(r => Object.fromEntries(keys.split(' ').map((k, i) => [k, r[i]])));

/* ---------- sample data ---------- */
const COACH = 'Marlo Quist', TABS = ['Classes', 'Tutorials', 'Daily Dose', 'Pro Stories'], LEVELS = ['Beginner', 'Intermediate', 'Advanced'];
const C = rec('id title by tab series level date stars n seed crew', [
  ['neon', 'Neon Hours', 'Vela Moss', 'Classes', 'Pop', 'Intermediate', '01/10/20', 4, 7, 0, 3],
  ['hold', 'Hold That Thought', 'Tin Parade', 'Classes', 'Hip Hop', 'Advanced', '12/19/19', 5, 1, 9, 2],
  ['slow', 'Slow Burner', 'Juno Slate', 'Classes', 'Soul', 'Intermediate', '04/12/20', 3.7, 3, 2, 2],
  ['tidal', 'Tidal', 'Cass Ember', 'Classes', 'Pop', 'Beginner', '11/06/19', 4.5, 2, 7, 3],
  ['brick', 'Red Brick', 'North Arcade', 'Tutorials', 'Hip Hop', 'Beginner', '02/12/20', 3.7, 6, 4, 3],
  ['feet', 'Quick Feet', 'Tin Parade', 'Tutorials', 'Hip Hop', 'Intermediate', '02/03/20', 4.2, 5, 5, 1],
  ['iso', 'Isolations 101', 'Vela Moss', 'Tutorials', 'Pop', 'Beginner', '10/21/19', 4.8, 9, 3, 1],
  ['floor', 'Down to the Floor', 'Juno Slate', 'Tutorials', 'Soul', 'Advanced', '03/08/20', 4.1, 4, 6, 1],
  ['ten', 'Ten Minute Groove', 'Cass Ember', 'Daily Dose', 'Pop', 'Beginner', '05/02/20', 4.6, 8, 8, 1],
  ['wake', 'Wake Up Eight', 'North Arcade', 'Daily Dose', 'Hip Hop', 'Beginner', '05/03/20', 4, 3, 1, 2],
  ['road', 'First Tour Bus', 'Marlo Quist', 'Pro Stories', 'Soul', 'Beginner', '01/28/20', 4.9, 11, 10, 1],
  ['call', 'The Audition Call', 'Marlo Quist', 'Pro Stories', 'Pop', 'Beginner', '03/30/20', 4.4, 7, 11, 2]
]);
const cls = id => C.find(c => c.id === id);
const PARTS = [['Demo', 51], ['Counts 1 to 8', 184], ['Counts 9 to 16', 212], ['Full routine', 96]];
const P = rec('id name kind mark price tones cat', [
  ['tee', 'Unisex Outlet Original Tee', 'tee', 'word', 30, ['Stone', 'White', 'Black'], 'Tees'],
  ['hood', 'Unisex Step Hoodie', 'hoodie', 'step', 60, ['White', 'Grey'], 'Pullovers'],
  ['bean', 'Purple Collegiate Beanie', 'beanie', '', 30, ['Black'], 'Hats'],
  ['step', 'Unisex Step Tee', 'tee', 'step', 35, ['White', 'Grey', 'Black'], 'Tees'],
  ['zip', 'Unisex Crown Zip Hoodie', 'zip', '', 60, ['Black', 'Charcoal'], 'Pullovers'],
  ['crop', 'Studio Crop Top', 'crop', 'word', 28, ['Purple', 'Black', 'White'], "Women's"],
  ['legs', 'Rehearsal Leggings', 'legs', '', 48, ['Black', 'Purple'], "Women's"],
  ['cap', 'Crown Dad Cap', 'cap', '', 26, ['Charcoal', 'Stone', 'Purple'], 'Hats']
]);
const item = id => P.find(p => p.id === id), CATS = ['All', 'Tees', 'Pullovers', "Women's", 'Hats'], one = p => p.cat === 'Hats', SIZES = ['S', 'M', 'L', 'XL', 'XXL'];
const about = c => c.tab === 'Pro Stories' ? [`${COACH} sits down in the studio and talks through ${c.title.toLowerCase()}: how it happened, what went wrong and what it taught them.`, 'Short, honest stories from working dancers. Watch them between classes.']
  : [`${COACH} breaks down a ${c.series.toLowerCase()} routine to "${c.title}" by ${c.by}. Start with the demo, learn it in counts of eight, then put it together at full speed.`, `This one is set at ${c.level.toLowerCase()} level. Wear shoes that slide a little and leave yourself two big steps of space on each side.`];
const REVIEWS = [['Ines', 5, 'The counts are really clear. I had it by the third try.'], ['Kofi', 4, 'Great energy. I would love a slower run of the last eight.'], ['Hana', 5, 'My favourite class so far.']];
const fresh = () => ({ stack: [['home']], fav: ['slow', 'tidal', 'brick'], down: ['iso'], seen: { neon: .6, hold: .3, brick: .85 }, likes: ['hood'], cart: [], orders: 0, tab: 'Classes', cat: 'All', chip: 'Tutorials', lv: [], sr: [], sort: 0, max: 0, q: '', dt: 'Description', pick: { size: 'S', tone: 0, n: 1 }, notes: {}, revs: {}, stars: 0 });
let S = fresh();
const PLAY = { t: 0, on: false, last: 0, wide: false, idle: 0, sound: false };
const cur = () => S.stack[S.stack.length - 1], count = () => S.cart.reduce((a, x) => a + x.n, 0), money = n => '$ ' + n.toFixed(2), mmss = s => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

/* ---------- pieces ---------- */
const I = { home: 'M4 10.500L12 4l8 6.500V20h-5.500v-6h-5v6H4z', list: 'M4 4h16v16H4zM7.500 8.500h1M11 8.500h6M7.500 12h1M11 12h6M7.500 15.500h1M11 15.500h6', bag: 'M4.500 8h15v10a2.500 2.500 0 0 1-2.500 2.500H7A2.500 2.500 0 0 1 4.500 18zM8.500 10.500V7a3.500 3.500 0 0 1 7 0v3.500', heart: 'M12 20C5 15 3 11.500 3 8.500A4.500 4.500 0 0 1 12 7a4.500 4.500 0 0 1 9 1.500c0 3-2 6.500-9 11.500z', down: 'M12 3v13M7 11.500l5 5 5-5M3.500 17v3.500h17V17', srch: 'M10.500 17a6.500 6.500 0 1 1 0-13 6.500 6.500 0 0 1 0 13zM15.500 15.500L21 21', back: 'M15 4l-8 8 8 8', x: 'M5 5l14 14M19 5L5 19', filt: 'M3 6h4M11 6h10M3 12h10M17 12h4M3 18h4M11 18h10M9 4v4M15 10v4M9 16v4', sort: 'M8 20V4M4 8l4-4 4 4M16 4v16M12 16l4 4 4-4', cart: 'M2.500 4H6l2.500 11.500h10L21 7H7M10 20h.01M17 20h.01', play: 'M7 4.500v15l12-7.500z', plus: 'M12 4v16M4 12h16', full: 'M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5', tick: 'M5 12.500l5 5L19.500 7', snd: 'M4 9.500v5h3.500L12 19V5L7.500 9.500zM15.500 9a4.500 4.500 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11', mute: 'M4 9.500v5h3.500L12 19V5L7.500 9.500zM16 9.500l5 5M21 9.500l-5 5', tri: 'M4 3v18l16-9z' };
const ic = (n, c = '') => `<svg class="i i-${n} ${c}" viewBox="0 0 24 24" aria-hidden="true"><path d="${I[n]}"/></svg>`;
const b = (act, arg, c, html, label = '', more = '') => `<button type="button" data-a="${act}" data-v="${esc(arg)}" class="${c}"${label ? ` aria-label="${esc(label)}"` : ''} ${more}>${html}</button>`;
const pressed = on => `aria-pressed="${!!on}"`;
const pic = (c, w, h, crew = c.crew, size = .84, txt = '') => `<span class="pic"><img alt="" src="${Studio.still(c.seed, w, h, crew, size)}">${txt}</span>`;
const stars = (s, n) => `<span class="rt"><span class="st" aria-hidden="true">${'★'.repeat(Math.max(1, Math.floor(s)))}</span> ${s.toFixed(1)} • ${n} Review(s)</span>`;
const total = c => { const r = S.revs[c.id] || []; return [r.reduce((a, x) => a + x[1], c.stars * c.n) / (c.n + r.length), c.n + r.length]; };
const card = (c, big, txt) => b('go', 'detail:' + c.id, 'cd' + (big ? ' l' : ''), `${pic(c, 352, 198, c.crew, .84, `${ic('play')}<b>${esc(txt || c.title)}</b>`)}<strong>${big ? (c.tab === 'Classes' ? 'Masterclass' : c.tab === 'Pro Stories' ? 'Pro Story' : c.tab.replace(/s$/, '')) : c.level}</strong><small>${COACH} | ${c.date}</small>${stars(...total(c))}`, `${c.title}, ${c.level}`);
const heart = (c, x = '') => { const on = S.fav.includes(c.id); return b('fav', c.id, 'ib' + (on ? ' on' : ''), ic('heart') + x, 'Favourite ' + c.title, pressed(on)); };
const save = c => { const on = S.down.includes(c.id); return b('dl', c.id, 'ib' + (on ? ' on' : ''), ic(on ? 'tick' : 'down'), (on ? 'Remove download of ' : 'Download ') + c.title, pressed(on)); };
const big = c => `<article class="big">${b('go', 'detail:' + c.id, 'hit', `${pic(c, 780, 352, c.crew, .86, `<b>${esc(c.title)}<span>By ${esc(c.by)}</span></b>`)}<span class="tx" style="display:block"><strong>${c.series} series • ${c.level}</strong><b>${esc(c.title)}</b><span class="meta">${COACH} | ${c.date}</span>${stars(...total(c))}</span>`)}<div class="act">${heart(c)}${save(c)}</div></article>`;
const back = (l = 'Back') => b('back', '', 'ib', ic('back'), l), cartB = () => b('go', 'cart', 'ib', ic('cart') + (count() ? `<em>${count()}</em>` : ''), `Cart, ${count()} items`);
const seg = (act, list, v, l) => `<div class="seg" role="tablist" aria-label="${l}">${list.map(t => b(act, t, '', t, '', `role="tab" aria-selected="${t === v}"`)).join('')}</div>`;
const pass = c => (!S.lv.length || S.lv.includes(c.level)) && (!S.sr.length || S.sr.includes(c.series)), nf = () => S.lv.length + S.sr.length;
const tools = (more = '', n = nf()) => `<div class="tools">${b('sheet', more ? 'shopf' : 'filter', '', `${ic('filt')} Filter ${n ? `<i>(${n})</i>` : ''}`)}${more}</div>`;
const listing = (l, none) => l.length ? l.map(big).join('') : `<p class="empty">${none}</p>`;
const NONE = 'No videos match those filters. Clear the filter to see them all.';
const tile = p => { const on = S.likes.includes(p.id); return `<article class="pd">${b('go', 'item:' + p.id, 'hit', `<span class="art">${goods(p.kind, p.tones[0], p.mark)}</span><b>${p.name}</b><span class="pr">${money(p.price)}</span><span class="sws">${p.tones.map(t => `<i style="background:${TONE[t]}"></i>`).join('')}</span>`)}${b('like', p.id, 'ib h' + (on ? ' on' : ''), ic('heart'), 'Like ' + p.name, pressed(on))}</article>`; };
const hits = () => { const q = S.q.trim().toLowerCase(); return q ? C.filter(c => [c.title, c.by, c.series, c.level, c.tab].join(' ').toLowerCase().includes(q)) : C.slice(4, 8); };
const nav = h => `<header class="nav">${h}</header>`;

/* ---------- screens ---------- */
const V = {
  home: () => { const seen = Object.keys(S.seen).map(cls), fav = S.fav.map(cls), rows = l => `<div class="row">${l}</div>`;
    return nav(`<span class="word">outlet.</span><span class="sp"></span>${b('go', 'me', 'me', '<span></span>', 'Your account')}`) + `<div class="body home"><h3>Trending Content</h3>${rows(['brick', 'neon', 'ten', 'road'].map(i => card(cls(i), 1)).join(''))}<h3>Recently Played</h3>${rows(seen.map(c => card(c)).join(''))}<h3>Favorites</h3>${fav.length ? rows(fav.map(c => card(c)).join('')) : '<p class="empty" style="padding:14px 15px;text-align:left">Tap the heart on a video to keep it here.</p>'}<h3>Explore Categories</h3><div class="chips">${TABS.map(t => b('chip', t, 'chip' + (S.chip === t ? ' on' : ''), t === 'Classes' ? 'Masterclasses' : t, '', pressed(S.chip === t))).join('')}</div>${rows(C.filter(c => c.tab === S.chip).map(c => card(c)).join(''))}<div style="height:20px"></div></div>`; },
  content: () => nav(`<span class="sp"></span>${b('go', 'favs', 'ib', ic('heart', 'full'), 'Favorites')}${b('go', 'downs', 'ib', ic('down'), 'Downloads')}${b('go', 'search', 'ib', ic('srch'), 'Search')}`) + `<div class="body">${seg('tab', TABS, S.tab, 'Content type')}${tools()}${listing(C.filter(c => c.tab === S.tab && pass(c)), NONE)}</div>`,
  favs: () => nav(`${back()}<h2>Favorites</h2>`) + `<div class="body full">${tools()}${listing(S.fav.map(cls).filter(pass), S.fav.length ? NONE : 'Nothing here yet. Tap the heart on any video to add it.')}</div>`,
  downs: () => nav(`${back()}<h2>Downloads</h2>`) + `<div class="body full">${listing(S.down.map(cls), 'Nothing here yet. Tap the download arrow on a video to keep it offline.')}</div>`,
  search: () => nav(`${back()}<label class="srch">${ic('srch')}<input id="q" type="search" value="${esc(S.q)}" placeholder="Track, artist or level" aria-label="Search videos" autocomplete="off"></label>`) + `<div class="body full" id="found">${found()}</div>`,
  detail: id => { const c = cls(id), on = S.fav.includes(id), r = [...(S.revs[id] || []), ...REVIEWS.slice(0, Math.min(3, c.n))];
    const T = { Description: () => about(c).map(p => `<p>${esc(p)}</p>`).join(''),
      Lessons: () => PARTS.map(([n, s], i) => b('play', `${id}:${i}`, 'li', `${pic(c, 208, 124, 1, .86)}<div><b class="n">${i + 1}. ${n}</b><span class="meta">${mmss(s)}</span>${i === 0 && S.seen[id] ? `<div class="bar"><i style="width:${S.seen[id] * 100}%"></i></div>` : ''}</div>${ic('play')}`)).join(''),
      Reviews: () => `<form id="rvf"><b>Rate this class</b><div class="rate" role="group" aria-label="Your rating">${[1, 2, 3, 4, 5].map(n => b('star', n, S.stars >= n ? 'on' : '', '★', n + ' stars', pressed(S.stars === n))).join('')}</div><div style="display:flex;gap:9px"><input id="rvi" class="fi" maxlength="200" placeholder="What did you think?" aria-label="Your review"><button class="btn lt" style="padding:0 18px;min-height:46px">Post</button></div></form>${r.map(([n, s, t]) => `<div class="rv"><b>${esc(n)}</b> <span class="st" role="img" aria-label="${s} stars">${'★'.repeat(s)}</span><p>${esc(t)}</p></div>`).join('')}` };
    return `${b('back', '', 'ib shut', ic('x'), 'Close')}<div class="body det"><div class="hero"><img alt="Dancer in the studio" src="${Studio.still(c.seed, 780, 772, 1, .74)}"><div><h2>${esc(c.title)}</h2><p>${c.series} series</p></div></div><div class="dt">${b('play', id + ':0', 'btn lt w', 'PLAY LESSON ONE')}<div class="pair">${b('play', id + ':3', '', ic('play', 'full') + 'Watch trailer')}${b('fav', id, '', ic(on ? 'tick' : 'plus') + (on ? 'In favorites' : 'Add to favorites'), '', pressed(on))}</div><div class="tabs" role="tablist">${Object.keys(T).map(t => b('dt', t, '', t, '', `role="tab" aria-selected="${t === S.dt}"`)).join('')}</div>${T[S.dt]()}</div></div>`; },
  play: (id, i) => { const c = cls(id), n = S.notes[id] || [];
    return `<div class="vid" id="vid"><canvas id="cv" width="780" height="440"></canvas><div class="ui"><div class="tl">${back()}</div><div class="tr">${b('sound', '', 'ib', ic(PLAY.sound ? 'snd' : 'mute'), 'Sound', pressed(PLAY.sound))}${heart(c)}${save(c)}</div><div class="mid">${b('skip', -15, 'ib', '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4a8.500 8.500 0 1 1-7.500 4.500M12 1.500L9 4l3 2.500"/><text x="12" y="15" text-anchor="middle">15</text></svg>', 'Back 15 seconds')}${b('pp', '', 'ib', '', 'Pause', 'id="pp"')}${b('skip', 15, 'ib', '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4a8.500 8.500 0 1 0 7.500 4.500M12 1.500L15 4l-3 2.500"/><text x="12" y="15" text-anchor="middle">15</text></svg>', 'Forward 15 seconds')}</div><div class="bt"><div class="tm"><span id="t1"></span><span style="display:flex;align-items:center;gap:4px"><span>${mmss(PARTS[i][1])}</span>${b('wide', '', 'ib', ic('full'), 'Full screen')}</span></div><input id="seek" class="seek" type="range" min="0" max="${PARTS[i][1]}" step="0.1" value="0" aria-label="Position"></div></div></div>
    <div class="pt"><h3>${PARTS[i][0]}</h3><p>${esc(about(c)[0])}</p><span class="cc">Comment(s) ( ${n.length} )</span>${n.map(x => `<div class="cm"><b>You</b><small>just now</small><div>${esc(x)}</div></div>`).join('')}</div><form class="say" id="cmf"><input id="cmi" maxlength="200" placeholder="Type your comment here" aria-label="Your comment" autocomplete="off"><button class="btn lt pill">Post</button></form>`; },
  shop: () => { let l = P.filter(p => (S.cat === 'All' || p.cat === S.cat) && (!S.max || p.price <= S.max)); if (S.sort) l = [...l].sort((a, z) => S.sort === 1 ? a.price - z.price : z.price - a.price);
    return nav(`<span class="sp"></span>${b('go', 'likes', 'ib', ic('heart', 'full'), 'Liked items')}${cartB()}`) + `<div class="body">${seg('cat', CATS, S.cat, 'Category')}${tools(b('sheet', 'sort', '', `${ic('sort')} Sort`), S.max ? 1 : 0)}${l.length ? `<div class="grid">${l.map(tile).join('')}</div>` : '<p class="empty">Nothing under that price here. Try another category or clear the filter.</p>'}</div>`; },
  likes: () => nav(`${back()}<h2>Liked items</h2><span class="sp"></span>${cartB()}`) + `<div class="body full">${S.likes.length ? `<div class="grid">${S.likes.map(i => tile(item(i))).join('')}</div>` : '<p class="empty">Tap the heart on anything in the shop to keep it here.</p>'}</div>`,
  item: id => { const p = item(id), k = S.pick, on = S.likes.includes(id);
    return nav(`${back()}<span class="sp"></span>${b('go', 'likes', 'ib', ic('heart', 'full'), 'Liked items')}${cartB()}`) + `<div class="body full"><div class="fx"><div class="art">${goods(p.kind, p.tones[k.tone], p.mark)}</div>${b('like', id, 'ib h' + (on ? ' on' : ''), ic('heart'), 'Like ' + p.name, pressed(on))}</div><div class="px"><h2>${p.name}</h2><div class="pr">${money(p.price)}</div>${one(p) ? '<h3>One size</h3>' : `<h3>Select a size</h3><div class="sz">${SIZES.map(s => b('size', s, k.size === s ? 'on' : '', s, 'Size ' + s, pressed(k.size === s))).join('')}</div>${b('sheet', 'sizes', 'lk', 'View size chart')}`}<hr><h3>Select a color</h3><div class="cl">${p.tones.map((t, i) => b('tone', i, k.tone === i ? 'on' : '', `<i style="background:${TONE[t]}"></i>`, t, pressed(k.tone === i))).join('')}</div><hr><h3>Select quantity</h3><div class="qt">${b('qty', -1, '', '−', 'One fewer')}<b>${k.n}</b>${b('qty', 1, '', '+', 'One more')}</div><hr><div style="text-align:center;margin-top:18px">${b('add', id, 'btn pill', 'Add To Cart', '', 'style="width:270px"')}</div></div></div>`; },
  cart: () => { const sub = S.cart.reduce((a, x) => a + x.n * item(x.id).price, 0), ship = sub >= 75 ? 0 : 8;
    return nav(`${back()}<h2>Cart</h2>`) + `<div class="body full">${S.cart.length ? S.cart.map((x, i) => { const p = item(x.id); return `<div class="ci"><div class="art">${goods(p.kind, p.tones[x.tone], p.mark)}</div><div><b>${p.name}</b><span class="meta">${p.tones[x.tone]}${one(p) ? '' : ', size ' + x.size}</span><div class="f"><div class="qt">${b('cq', i + ':-1', '', '−', 'One fewer ' + p.name)}<b>${x.n}</b>${b('cq', i + ':1', '', '+', 'One more ' + p.name)}</div><b>${money(p.price * x.n)}</b></div></div></div>`; }).join('') + `<div class="sum"><div><span>Subtotal</span><span>${money(sub)}</span></div><div><span>Shipping</span><span>${ship ? money(ship) : 'Free'}</span></div><div class="t"><span>Total</span><span>${money(sub + ship)}</span></div>${b('order', '', 'btn pill w', 'Place demo order')}<p>This is a demo, so nothing is charged or shipped.</p></div>` : `<p class="empty">Your cart is empty.</p><div style="text-align:center">${b('root', 'shop', 'btn pill', 'Browse the shop')}</div>`}</div>`; },
  done: () => nav('<h2>Order placed</h2>') + `<div class="body full"><div class="done"><div class="tk">${ic('tick')}</div><h2>Thanks, that's in</h2><p>Demo order OUT-${1040 + S.orders}. Nothing was charged.</p>${b('root', 'shop', 'btn pill', 'Back to the shop')}</div></div>`,
  me: () => nav(`${back()}<h2>Account</h2>`) + `<div class="body full"><div class="pf"><span class="me"><span></span></span><div><h3>Sample member</h3><span class="meta">Dancing since 2019</span></div></div>${[['favs', 'Favorites', S.fav.length], ['downs', 'Downloads', S.down.length], ['likes', 'Liked items', S.likes.length], ['cart', 'Cart', count()]].map(([v, t, n]) => b('go', v, 'mn', `${t}<span>${n}</span>`)).join('')}<div class="mn">Orders placed<span>${S.orders}</span></div></div>`
};
const found = () => { const l = hits(); return (S.q.trim() ? '' : '<h3 style="padding:18px 15px 12px">Popular searches</h3>') + listing(l, 'No videos match that. Try "pop", "beginner" or "Vela Moss".'); };

/* ---------- moving around ---------- */
const ROOT = ['home', 'content', 'shop']; let was = '';
function show(dir = '') {
  const [n, ...a] = cur(), key = cur().join(), old = $('#view .body, #view .pt'), y = key === was && old ? old.scrollTop : 0, sx = key === was ? $$('.row,.chips,.seg').map(e => e.scrollLeft) : [], f = document.activeElement, fk = f && f.dataset && f.dataset.a && f.closest('#view') ? [f.dataset.a, f.dataset.v] : null;
  $('#view').innerHTML = `<section class="scr ${dir} ${n === 'play' ? 'pl' + (PLAY.wide ? ' wide' : '') : ''}">${V[n](...a)}</section>`; $('#app').classList.toggle('wide', n === 'play' && PLAY.wide);
  const now = $('#view .body, #view .pt'); if (now) now.scrollTop = y; $$('.row,.chips,.seg').forEach((e, i) => { e.scrollLeft = sx[i] || 0; });
  if (fk && key === was) { const e = $$('#view [data-a]').find(e => e.dataset.a === fk[0] && e.dataset.v === fk[1]); if (e) e.focus({ preventScroll: true }); }
  was = key; $('#dock').classList.toggle('off', !ROOT.includes(n)); $$('#dock button').forEach(e => e.setAttribute('aria-current', e.dataset.v === n));
  $('#sheet').hidden = true; if (n === 'play') start(); else halt();
}
let tid; const toast = t => { const e = $('#toast'); e.textContent = t; e.classList.add('on'); clearTimeout(tid); tid = setTimeout(() => e.classList.remove('on'), 1900); };
const go = v => { const s = v.split(':'); $('#toast').classList.remove('on'); if (cur().join(':') === v) return; if (s[0] === 'detail') { S.dt = 'Description'; S.stars = 0; } if (s[0] === 'item') S.pick = { size: 'S', tone: 0, n: 1 }; if (ROOT.includes(v)) S.stack = [[v]]; else S.stack.push(s); show(ROOT.includes(v) ? '' : 'fwd'); };
const flip = (a, v) => a.includes(v) ? a.filter(x => x !== v) : [...a, v];

/* ---------- player ---------- */
let raf = 0, ac, nextBeat = 0;
const len = () => PARTS[cur()[2]][1];
function start() { cancelAnimationFrame(raf); PLAY.last = performance.now(); ppIcon(); frame(PLAY.last); }
function halt() { cancelAnimationFrame(raf); raf = 0; PLAY.on = false; PLAY.wide = false; if (ac && ac.state === 'running') ac.suspend(); }
function ppIcon() { const e = $('#pp'); if (!e) return; e.setAttribute('aria-label', PLAY.on ? 'Pause' : 'Play'); e.innerHTML = `<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10.500"/><path d="${PLAY.on ? 'M9.500 8v8M14.500 8v8' : 'M10 8v8l6.500-4z'}" ${PLAY.on ? 'stroke-width="2.200"' : 'fill="currentColor"'}/></svg>`; }
function frame(now) {
  const cv = $('#cv'); if (!cv) return; const c = cls(cur()[1]), d = Math.min(.25, (now - PLAY.last) / 1000); PLAY.last = now;
  if (PLAY.on) { PLAY.t += d; if (PLAY.t >= len()) { PLAY.t = len(); PLAY.on = false; PLAY.idle = 0; ppIcon(); } if (+cur()[2] === 0) S.seen[c.id] = Math.max(.02, PLAY.t / len()); PLAY.idle += d; beat(); }
  $('#vid').classList.toggle('quiet', PLAY.on && PLAY.idle > 3.2); Studio.draw(cv.getContext('2d'), 780, 440, PLAY.t, c.seed, +cur()[2] === 3 ? Math.max(2, c.crew) : 1, .84);
  const s = $('#seek'); if (document.activeElement !== s || !s.matches(':active')) s.value = PLAY.t; s.style.setProperty('--p', PLAY.t / len() * 100 + '%'); s.setAttribute('aria-valuetext', mmss(PLAY.t)); $('#t1').textContent = mmss(PLAY.t);
  raf = requestAnimationFrame(frame);
}
function beat() { // a small drum loop in time with the dancing; off until the speaker is tapped
  if (!PLAY.sound || !ac) return; const n = Math.floor(PLAY.t / (Studio.BEAT / 2)); if (n === nextBeat) return; nextBeat = n; const t = ac.currentTime + .01, o = ac.createOscillator(), g = ac.createGain(), k = n % 8, low = k === 0 || k === 3 || k === 4;
  o.connect(g).connect(ac.destination); o.type = low ? 'sine' : 'triangle'; o.frequency.setValueAtTime(low ? 130 : k === 2 || k === 6 ? 320 : 5200, t); if (low) o.frequency.exponentialRampToValueAtTime(45, t + .12); g.gain.setValueAtTime(low ? .5 : k === 2 || k === 6 ? .16 : .025, t); g.gain.exponentialRampToValueAtTime(.001, t + (low ? .22 : .07)); o.start(t); o.stop(t + .25);
}

/* ---------- sheets ---------- */
const opt = (act, list, on) => `<div class="chips">${list.map(([v, t]) => b(act, v, 'chip' + (on(v) ? ' on' : ''), t, '', pressed(on(v)))).join('')}</div>`, two = l => l.map(x => [x, x]);
const SH = {
  filter: () => `<h3>Filter videos</h3><h4>Level</h4>${opt('lv', two(LEVELS), v => S.lv.includes(v))}<h4>Series</h4>${opt('sr', two(['Pop', 'Hip Hop', 'Soul']), v => S.sr.includes(v))}${b('close', '', 'btn w', 'Show videos')}${nf() ? b('clear', '', 'btn ln w', 'Clear filter') : ''}`,
  shopf: () => `<h3>Filter items</h3><h4>Price</h4>${opt('max', [[0, 'Any price'], [30, 'Up to $30'], [50, 'Up to $50']], v => S.max === v)}${b('close', '', 'btn w', 'Show items')}`,
  sort: () => `<h3>Sort items</h3>${opt('sort', [[0, 'Featured'], [1, 'Price, low to high'], [2, 'Price, high to low']], v => S.sort === v)}`,
  sizes: () => `<h3>Size chart</h3><table><tr><th>Size</th><th>Chest, in</th><th>Length, in</th></tr>${SIZES.map((s, i) => `<tr><td>${s}</td><td>${34 + i * 4} to ${37 + i * 4}</td><td>${27 + i}</td></tr>`).join('')}</table>${b('close', '', 'btn w', 'Close')}`
};
let opened; const sheet = k => { const e = $('#sheet'); if (e.hidden) opened = document.activeElement; e.hidden = false; e.innerHTML = `<div role="dialog" aria-modal="true" aria-label="${k}">${SH[k]()}</div>`; e.querySelector('button').focus({ preventScroll: true }); };
const again = (k, act, v) => { sheet(k); const e = $$('#sheet [data-a]').find(e => e.dataset.a === act && e.dataset.v === String(v)); if (e) e.focus(); };
const close = () => { const o = opened && opened.dataset ? [opened.dataset.a, opened.dataset.v] : 0; $('#sheet').hidden = true; show(); const e = o && $$('#view [data-a]').find(e => e.dataset.a === o[0] && e.dataset.v === o[1]); if (e) e.focus({ preventScroll: true }); };

const A = {
  go, root: v => { S.stack = [[v]]; show(); }, back: () => { if (PLAY.wide) { PLAY.wide = false; return show(); } if (S.stack.length > 1) S.stack.pop(); show('back'); }, sheet, close,
  tab: v => { S.tab = v; was = ''; show(); }, cat: v => { S.cat = v; show(); }, chip: v => { S.chip = v; show(); }, dt: v => { S.dt = v; show(); }, star: v => { S.stars = +v; const t = $('#rvi').value; show(); $('#rvi').value = t; },
  fav: v => { const on = !S.fav.includes(v); S.fav = flip(S.fav, v); show(); toast(on ? 'Added to favorites' : 'Removed from favorites'); }, dl: v => { const on = !S.down.includes(v); S.down = flip(S.down, v); show(); toast(on ? 'Downloaded' : 'Download removed'); }, like: v => { S.likes = flip(S.likes, v); show(); },
  play: v => { Object.assign(PLAY, { t: 0, on: true, idle: 0 }); go('play:' + v); }, pp: () => { if (PLAY.t >= len()) PLAY.t = 0; PLAY.on = !PLAY.on; PLAY.idle = 0; ppIcon(); }, skip: v => { PLAY.t = Math.max(0, Math.min(len(), PLAY.t + +v)); PLAY.idle = 0; }, wide: () => { PLAY.wide = !PLAY.wide; show(); },
  sound: () => { PLAY.sound = !PLAY.sound; if (PLAY.sound) { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); ac.resume(); } show(); },
  size: v => { S.pick.size = v; show(); }, tone: v => { S.pick.tone = +v; show(); }, qty: v => { S.pick.n = Math.max(1, Math.min(9, S.pick.n + +v)); show(); },
  add: v => { const k = S.pick, x = S.cart.find(x => x.id === v && x.tone === k.tone && x.size === k.size); if (x) x.n = Math.min(9, x.n + k.n); else S.cart.push({ id: v, ...k }); show(); toast('Added to cart'); },
  cq: v => { const [i, d] = v.split(':').map(Number); S.cart[i].n = Math.min(9, S.cart[i].n + d); if (S.cart[i].n < 1) S.cart.splice(i, 1); show(); }, order: () => { $('#toast').classList.remove('on'); S.orders++; S.cart = []; S.stack = [['shop'], ['done']]; show('fwd'); },
  lv: v => { S.lv = flip(S.lv, v); again('filter', 'lv', v); }, sr: v => { S.sr = flip(S.sr, v); again('filter', 'sr', v); }, clear: () => { S.lv = []; S.sr = []; close(); }, max: v => { S.max = +v; again('shopf', 'max', v); }, sort: v => { S.sort = +v; close(); }
};
document.addEventListener('click', e => { if (e.target.id === 'sheet') return close(); const t = e.target.closest('[data-a]');
  if (!t) { if (e.target.closest('#vid') && e.target.id !== 'seek') PLAY.idle = PLAY.idle > 3.2 ? 0 : 9; return; }
  if ($('#vid') && $('#vid').classList.contains('quiet') && t.closest('#vid')) { PLAY.idle = 0; if (e.detail) return; }
  if (t.closest('#intro')) { $('#intro').classList.remove('open'); $('#about').textContent = 'About'; if (t.dataset.v !== cur().join(':')) S.stack = [['home']]; }
  A[t.dataset.a](t.dataset.v); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') { if (!$('#sheet').hidden) close(); else if (PLAY.wide) A.wide(); } PLAY.idle = Math.min(PLAY.idle, 1); });
document.addEventListener('input', e => { if (e.target.id === 'q') { S.q = e.target.value; $('#found').innerHTML = found(); } if (e.target.id === 'seek') { PLAY.t = +e.target.value; PLAY.idle = 0; } });
document.addEventListener('submit', e => { e.preventDefault(); const id = cur()[1];
  if (e.target.id === 'cmf') { const t = $('#cmi').value.trim(); if (t) { (S.notes[id] = S.notes[id] || []).unshift(t); show(); $('#cmi').focus({ preventScroll: true }); } }
  if (e.target.id === 'rvf') { const t = $('#rvi').value.trim(); if (!S.stars) return toast('Pick a star rating first'); (S.revs[id] = S.revs[id] || []).unshift(['You', S.stars, t || 'No comment left.']); S.stars = 0; show(); toast('Review posted'); } });
$('#about').onclick = () => { $('#about').textContent = $('#intro').classList.toggle('open') ? 'Close' : 'About'; };
$('#tour').innerHTML = [['play', 'neon:0', 'Play a lesson'], ['go', 'content', 'Browse classes'], ['go', 'detail:hold', 'Open a class'], ['go', 'favs', 'See favorites'], ['go', 'shop', 'Visit the shop'], ['go', 'item:zip', 'Buy a hoodie']].map(([a, v, t]) => b(a, v, '', t)).join('');
$('#dock').innerHTML = [['home', 'home', 'Home'], ['content', 'list', 'Content'], ['shop', 'bag', 'Shop']].map(([v, i, t]) => b('go', v, '', ic(i) + t)).join('');
const fit = () => { const wide = innerWidth > 640; $('#stage').style.setProperty('--s', wide ? Math.max(.55, Math.min(1, (innerHeight - 40) / 868, innerWidth * .52 / 414)) : 1); const a = $('#app'); a.style.setProperty('--aw', a.offsetWidth + 'px'); a.style.setProperty('--ah', a.offsetHeight + 'px');
  const w = $('#wall'); w.width = 1200; w.height = Math.min(1200, Math.round(1200 * innerHeight / innerWidth)) || 800; const c = w.getContext('2d'); c.filter = 'blur(5px)'; c.drawImage(Studio.room(1200, w.height, 4), -10, -10, 1220, w.height + 20); c.filter = 'none'; c.fillStyle = '#170d14bd'; c.fillRect(0, 0, w.width, w.height); };
const tick = () => { $('#clock').textContent = new Date().toLocaleTimeString('en-GB', { hour: 'numeric', minute: '2-digit' }); };
const hot = window.claude && window.claude.hot, boot = d => { if (d && d.stack) S = { ...fresh(), ...d }; const run = () => { fit(); show(); }; const f = document.fonts; Promise.race([f && f.load ? f.load('900 40px Figtree') : 0, new Promise(r => setTimeout(r, 1200))]).then(run, run); };
addEventListener('resize', fit); tick(); setInterval(tick, 10000);
if (hot && hot.snapshot) hot.snapshot(() => S);
if (hot && hot.ready) hot.ready(boot); else boot(hot && hot.data);
}
