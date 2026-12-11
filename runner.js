// A cartoon of a family member running around the page. Tap her to make her hop.
// Styles live in style.css (.runner).
(function () {
    const runnerSvg = `
        <svg viewBox="0 0 100 150" aria-hidden="true">
            <!-- legs -->
            <g class="runner-leg">
                <rect x="40" y="112" width="6" height="22" rx="3" fill="#2b2b3a"/>
                <ellipse cx="45" cy="135" rx="7" ry="4" fill="#7a2a1f"/>
            </g>
            <g class="runner-leg runner-leg-b">
                <rect x="54" y="112" width="6" height="22" rx="3" fill="#2b2b3a"/>
                <ellipse cx="59" cy="135" rx="7" ry="4" fill="#7a2a1f"/>
            </g>
            <!-- hair (back) -->
            <path d="M22 44 C18 70, 16 92, 22 108 L78 108 C84 92, 82 70, 78 44 Z" fill="#3a271c"/>
            <!-- body: navy jacket -->
            <path d="M30 88 C30 84, 70 84, 70 88 L74 114 C74 117, 26 117, 26 114 Z" fill="#26304f"/>
            <!-- sherpa collar -->
            <path d="M34 86 C38 98, 44 102, 50 103 C56 102, 62 98, 66 86 C60 90, 40 90, 34 86 Z" fill="#f4ede0"/>
            <path d="M44 92 L50 103 L56 92 Z" fill="#1f2333"/>
            <!-- arms -->
            <g class="runner-arm">
                <rect x="22" y="90" width="9" height="20" rx="4.5" fill="#26304f" transform="rotate(20 26 90)"/>
            </g>
            <g class="runner-arm runner-arm-b">
                <rect x="69" y="90" width="9" height="20" rx="4.5" fill="#26304f" transform="rotate(-20 74 90)"/>
            </g>
            <!-- hair cap behind the face -->
            <ellipse cx="50" cy="46" rx="28" ry="27" fill="#3a271c"/>
            <!-- neck -->
            <rect x="45" y="76" width="10" height="10" fill="#e8b994"/>
            <!-- face -->
            <ellipse cx="50" cy="52" rx="24" ry="28" fill="#f3cdb0"/>
            <!-- hoop earrings -->
            <circle cx="26.5" cy="64" r="3.2" fill="none" stroke="#d9a93b" stroke-width="1.6"/>
            <circle cx="73.5" cy="64" r="3.2" fill="none" stroke="#d9a93b" stroke-width="1.6"/>
            <!-- brows -->
            <path d="M35 43 C38 39.5, 44 39.5, 46 41.5" stroke="#2a1a12" stroke-width="2.8" fill="none" stroke-linecap="round"/>
            <path d="M54 41.5 C56 39.5, 62 39.5, 65 43" stroke="#2a1a12" stroke-width="2.8" fill="none" stroke-linecap="round"/>
            <!-- eyes -->
            <ellipse cx="41" cy="50" rx="4.6" ry="3.6" fill="#fff"/>
            <ellipse cx="59" cy="50" rx="4.6" ry="3.6" fill="#fff"/>
            <circle cx="41.5" cy="49.5" r="2.6" fill="#4a2e1e"/>
            <circle cx="59.5" cy="49.5" r="2.6" fill="#4a2e1e"/>
            <circle cx="42.3" cy="48.6" r="0.9" fill="#fff"/>
            <circle cx="60.3" cy="48.6" r="0.9" fill="#fff"/>
            <path d="M36 48.5 C38.5 45.5, 43.5 45.5, 46 48" stroke="#2a1a12" stroke-width="1.4" fill="none" stroke-linecap="round"/>
            <path d="M54 48 C56.5 45.5, 61.5 45.5, 64 48.5" stroke="#2a1a12" stroke-width="1.4" fill="none" stroke-linecap="round"/>
            <!-- nose -->
            <path d="M50 52 C49 57, 47.5 59, 49 60.5 C50 61, 51.5 61, 52.5 60" stroke="#c98f6d" stroke-width="1.3" fill="none" stroke-linecap="round"/>
            <!-- cheeks -->
            <ellipse cx="35" cy="61" rx="4.5" ry="2.8" fill="#ef9a8a" opacity="0.5"/>
            <ellipse cx="65" cy="61" rx="4.5" ry="2.8" fill="#ef9a8a" opacity="0.5"/>
            <!-- big smile -->
            <path d="M38.5 64 C43 67.5, 57 67.5, 61.5 64 C60 75, 40 75, 38.5 64 Z" fill="#a8473f"/>
            <path d="M40 64.8 C44.5 67.6, 55.5 67.6, 60 64.8 L59 68.4 C54 70, 46 70, 41 68.4 Z" fill="#fff"/>
            <!-- santa hat -->
            <g transform="translate(0 -6)">
            <path d="M24 34 C26 16, 44 6, 62 8 C74 9, 84 16, 90 28 L82 30 C78 22, 72 18, 66 18 C70 24, 74 30, 76 34 Z" fill="#c62f2f"/>
            <rect x="21" y="30" width="58" height="9" rx="4.5" fill="#fbf7ef"/>
            <circle cx="88" cy="30" r="5" fill="#fbf7ef"/>
            </g>
        </svg>`;

    // [css class, running speed in pixels per second (min, max)]
    const runners = [
        ['r1', 140, 300],
        ['r2', 110, 240],
    ];

    const sayings = ['Where are the cookies?', "Where's the wine?", 'I WANT ROLLLLLSSS'];

    const layer = document.createElement('div');
    layer.className = 'runner-layer';
    layer.setAttribute('aria-hidden', 'true');

    function random(min, max) {
        return min + Math.random() * (max - min);
    }

    function pick(list) {
        return list[Math.floor(Math.random() * list.length)];
    }

    // Somewhere on screen to run to next, keeping her fully visible
    function newTarget(state) {
        const width = state.el.offsetWidth;
        const height = state.el.offsetHeight;
        state.tx = random(0, Math.max(0, window.innerWidth - width));
        state.ty = random(30, Math.max(30, window.innerHeight - height));
        state.speed = random(state.minSpeed, state.maxSpeed);
    }

    function hop(runner) {
        if (runner.classList.contains('hopping')) {
            return;
        }
        runner.querySelector('.runner-bubble').textContent = 'dont TOUCH me!';
        runner.classList.add('hopping');
        setTimeout(() => runner.classList.remove('hopping'), 700);
    }

    document.body.prepend(layer);

    const states = runners.map(([cls, minSpeed, maxSpeed]) => {
        const runner = document.createElement('div');
        runner.className = 'runner ' + cls;
        runner.innerHTML = '<div class="runner-body">' + runnerSvg + '</div><span class="runner-bubble"></span>';

        runner.addEventListener('pointerdown', (event) => {
            event.preventDefault();
            hop(runner);
        });

        layer.appendChild(runner);

        // Start just off one side of the screen and run in
        const fromLeft = Math.random() < 0.5;
        const state = {
            el: runner,
            bubble: runner.querySelector('.runner-bubble'),
            x: fromLeft ? -runner.offsetWidth : window.innerWidth,
            y: random(30, window.innerHeight * 0.7),
            minSpeed,
            maxSpeed,
        };
        newTarget(state);
        return state;
    });

    let last = performance.now();

    function frame(now) {
        // Cap the step so she doesn't teleport after the tab was in the background
        const dt = Math.min((now - last) / 1000, 0.1);
        last = now;

        states.forEach((state) => {
            const dx = state.tx - state.x;
            const dy = state.ty - state.y;
            const dist = Math.hypot(dx, dy);
            const step = state.speed * dt;

            if (dist <= step) {
                state.x = state.tx;
                state.y = state.ty;
                newTarget(state);
                // Sometimes say something new on the next run, sometimes go quiet
                if (Math.random() < 0.4) {
                    state.bubble.textContent = Math.random() < 0.6 ? pick(sayings) : '';
                }
            } else {
                state.x += (dx / dist) * step;
                state.y += (dy / dist) * step;
                if (Math.abs(dx) > 1) {
                    state.el.classList.toggle('facing-left', dx < 0);
                }
            }

            state.el.style.transform = `translate(${state.x}px, ${state.y}px)`;
        });

        requestAnimationFrame(frame);
    }

    requestAnimationFrame(frame);
})();
