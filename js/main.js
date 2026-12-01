const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
        document.documentElement.classList.add('js'); setTimeout(() => $$('.rv').forEach(e => e.classList.add('in')), 3000);
        const rm = matchMedia('(prefers-reduced-motion:reduce)').matches;


        $('#sg').innerHTML = SK.map(s => `<div class="sk" style="--c:${s[1]}"><i>${s[2]}</i>${s[0]}</div>`).join('');

        $('#tk').innerHTML = PROJECTS.map(project => `
            <article class="pc">
                <div class="th" style="background-image:url('${project.image}')"><span>${project.category}</span></div>
                <div class="pb">
                    <div class="pbh">
                        <h3>${project.title}</h3>
                        <a href="${project.link}" aria-label="Open ${project.title}">↗</a>
                    </div>
                    <p>${project.description}</p>
                    <div class="tg">${project.technologies.map(technology => `<i>${technology}</i>`).join('')}</div>
                </div>
            </article>
        `).join('');
        $('#dt').innerHTML = PROJECTS.map(() => '<i></i>').join('');

        const certificateTrack = $('#ctk'), certificateControls = $('#certificateControls');
        if (CERTIFICATES.length) {
            certificateTrack.innerHTML = CERTIFICATES.map(certificate => `
                <article class="pc">
                    <div class="th" style="background-image:url('${certificate.image}')"><span>Certificate</span></div>
                    <div class="pb">
                        <div class="pbh">
                            <h3>${certificate.title}</h3>
                            <a href="${certificate.link}" target="_blank" rel="noopener noreferrer"
                                aria-label="View ${certificate.title}">↗</a>
                        </div>
                        <p>${certificate.issuer} · ${certificate.date}</p>
                    </div>
                </article>
            `).join('');
            $('#cdt').innerHTML = CERTIFICATES.map(() => '<i></i>').join('');
            certificateControls.hidden = CERTIFICATES.length < 2;
        } else {
            certificateTrack.innerHTML = '<p class="cert-empty">Add certificate details to <code>js/certificates.js</code> to show them here.</p>';
            certificateControls.hidden = true;
        }

        $('#tl').innerHTML = EX.map(e => `<li><b>${e[0]}</b><span>${e[1]}</span><small>${e[2]}</small></li>`).join('');
        /* menu */
        const bg = $('#bg'), mn = $('#mn');
        bg.onclick = () => { const o = mn.classList.toggle('o'); bg.setAttribute('aria-expanded', o) };
        $$('#mn a').forEach(a => a.onclick = () => { mn.classList.remove('o'); bg.setAttribute('aria-expanded', false) });
        /* typing */
        const txt = "Full Stack Developer  |  Dreamer  |  Gamer", ty = $('#ty'); let ti = 0;
        if (rm) ty.textContent = txt; else setTimeout(function k() { ty.textContent = txt.slice(0, ++ti); if (ti < txt.length) setTimeout(k, 55) }, 1400);
        /* reveal + active nav + counters */
        const rg = $('#rg');
        new IntersectionObserver((es, o) => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); if (e.target.id === 'skills') { rg.classList.add('in'); let n = 0; const t = setInterval(() => { n += 2; $('#pc').textContent = Math.min(n, 90) + '%'; if (n >= 90) clearInterval(t) }, rm ? 1 : 24) } o.unobserve(e.target) } }), { threshold: .15 }).observe && 0;
        const ro = new IntersectionObserver((es, o) => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); if (e.target.id === 'skills') { rg.classList.add('in'); let n = 0; const t = setInterval(() => { n += 2; $('#pc').textContent = Math.min(n, 90) + '%'; if (n >= 90) clearInterval(t) }, rm ? 1 : 24) } o.unobserve(e.target) } }), { threshold: .15 });
        $$('.rv').forEach(el => ro.observe(el));
        const lk = $$('[data-s]');
        const so = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) lk.forEach(a => a.classList.toggle('act', a.dataset.s === e.target.id)) }), { rootMargin: '-45% 0px -50% 0px' });
        $$('#home,.pn').forEach(s => so.observe(s));
        /* panel spotlight + hero parallax */
        addEventListener('pointermove', e => {
            const h = $('#home'); h.style.setProperty('--px', (e.clientX / innerWidth - .5) * 2); h.style.setProperty('--py', (e.clientY / innerHeight - .5) * 2);
            const p = e.target.closest && e.target.closest('.pn'); if (p) { const r = p.getBoundingClientRect(); p.style.setProperty('--mx', e.clientX - r.left + 'px'); p.style.setProperty('--my', e.clientY - r.top + 'px') }
        }, { passive: true });
        /* carousel */
        const initCarousel = (trackSelector, dotsSelector, previousSelector, nextSelector, autoAdvance = false, loop = true, pageByVisibleCount = false) => {
            const track = $(trackSelector);
            let dots = $$(dotsSelector);
            if (!track || !track.firstElementChild || !dots.length) return;

            const gap = () => parseFloat(getComputedStyle(track).columnGap) || 0;
            const width = () => track.firstElementChild.offsetWidth + gap();
            const visibleCount = () => pageByVisibleCount
                ? Math.max(1, Math.round(track.clientWidth / width()))
                : 1;
            const pageCount = () => Math.ceil(track.querySelectorAll('.pc').length / visibleCount());
            const trailingSpace = pageByVisibleCount ? document.createElement('div') : null;
            if (trailingSpace) trailingSpace.setAttribute('aria-hidden', 'true');
            const syncTrailingSpace = () => {
                if (!trailingSpace) return;
                const visible = visibleCount();
                const remainder = track.querySelectorAll('.pc').length % visible;
                const emptySlots = remainder ? visible - remainder : 0;
                if (!emptySlots) {
                    if (trailingSpace.parentElement === track) trailingSpace.remove();
                    return;
                }
                trailingSpace.style.flex = `0 0 ${emptySlots * track.firstElementChild.offsetWidth + (emptySlots - 1) * gap()}px`;
                if (trailingSpace.parentElement !== track) track.appendChild(trailingSpace);
            };
            const syncDots = () => {
                if (!pageByVisibleCount || dots.length === pageCount()) return;
                const container = dots[0] ? dots[0].parentElement : null;
                if (!container) return;
                container.innerHTML = Array.from({ length: pageCount() }, () => '<i></i>').join('');
                dots = $$(dotsSelector);
            };
            const index = () => {
                if (!pageByVisibleCount) return Math.min(dots.length - 1, Math.round(track.scrollLeft / width()));
                const max = track.scrollWidth - track.clientWidth;
                return track.scrollLeft >= max - 4
                    ? pageCount() - 1
                    : Math.min(pageCount() - 1, Math.round(track.scrollLeft / (width() * visibleCount())));
            };
            const previous = $(previousSelector), next = $(nextSelector);
            const update = () => {
                syncTrailingSpace();
                syncDots();
                const active = index();
                dots.forEach((dot, i) => dot.classList.toggle('on', i === active));
                if (!loop) {
                    const max = track.scrollWidth - track.clientWidth;
                    previous.disabled = track.scrollLeft <= 4;
                    next.disabled = track.scrollLeft >= max - 4;
                }
            };
            const move = direction => {
                const max = track.scrollWidth - track.clientWidth;
                if (pageByVisibleCount) {
                    const count = pageCount();
                    const requestedPage = index() + direction;
                    const targetPage = loop
                        ? (requestedPage + count) % count
                        : Math.max(0, Math.min(count - 1, requestedPage));
                    track.scrollTo({
                        left: targetPage === count - 1 ? max : targetPage * width() * visibleCount(),
                        behavior: 'smooth'
                    });
                    return;
                }
                const nextLeft = track.scrollLeft + direction * width();
                track.scrollTo({
                    left: loop
                        ? direction > 0 && track.scrollLeft >= max - 4 ? 0
                            : direction < 0 && track.scrollLeft <= 4 ? max
                                : nextLeft
                        : Math.max(0, Math.min(max, nextLeft)),
                    behavior: 'smooth'
                });
            };

            track.addEventListener('scroll', update, { passive: true });
            if (pageByVisibleCount) addEventListener('resize', update, { passive: true });
            update();
            next.onclick = () => move(1);
            previous.onclick = () => move(-1);

            let hovered = false;
            ['pointerenter', 'focusin', 'touchstart'].forEach(event =>
                track.addEventListener(event, () => hovered = true, { passive: true }));
            ['pointerleave', 'focusout'].forEach(event =>
                track.addEventListener(event, () => hovered = false));

            if (autoAdvance && !rm) {
                setInterval(() => {
                    if (!hovered && !document.hidden) move(1);
                }, 4200);
            }
        };
        initCarousel('#tk', '#dt i', '#pv', '#nx', true, true, true);
        initCarousel('#ctk', '#cdt i', '#cpv', '#cnx', false, false, true);
        /* back to top */
        const fab = $('#fab'), goTop = () => scrollTo({ top: 0, behavior: 'smooth' });
        fab.onclick = goTop; $('#bk').onclick = goTop;
        addEventListener('scroll', () => fab.classList.toggle('s', scrollY > 500), { passive: true });
        /* sakura embers */
        const cv = $('#fx'), c = cv.getContext('2d'); let W, H, P = [];
        const mk = () => ({ x: Math.random() * W, y: Math.random() * H, r: 1.2 + Math.random() * 2.6, vy: .25 + Math.random() * .6, vx: -.15 - Math.random() * .4, a: Math.random() * 6.28, h: 255 + Math.random() * 70 });
        const rs = () => { const d = Math.min(devicePixelRatio || 1, 2); W = innerWidth; H = innerHeight; cv.width = W * d; cv.height = H * d; c.setTransform(d, 0, 0, d, 0, 0); P = Array.from({ length: Math.min(60, W / 20 | 0) }, mk) };
        rs(); addEventListener('resize', rs);
        (function f() {
            if (!rm && !document.hidden) {
                c.clearRect(0, 0, W, H); for (const p of P) {
                    p.y += p.vy; p.x += p.vx + Math.sin(p.a += .012) * .35; if (p.y > H + 10 || p.x < -10) { p.y = -10; p.x = Math.random() * W + 40 }
                    c.beginPath(); c.ellipse(p.x, p.y, p.r * 1.5, p.r * .8, p.a, 0, 6.28); c.fillStyle = `hsla(${p.h},90%,72%,.55)`; c.shadowColor = `hsl(${p.h},90%,65%)`; c.shadowBlur = 8; c.fill()
                }
            } requestAnimationFrame(f)
        })();
