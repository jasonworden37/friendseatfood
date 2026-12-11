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
            <ellipse class="face" cx="50" cy="52" rx="24" ry="28" fill="#f3cdb0"/>
            <!-- hoop earrings -->
            <circle cx="26.5" cy="64" r="3.2" fill="none" stroke="#d9a93b" stroke-width="1.6"/>
            <circle cx="73.5" cy="64" r="3.2" fill="none" stroke="#d9a93b" stroke-width="1.6"/>
            <!-- brows -->
            <path class="brow brow-l" d="M35 43 C38 39.5, 44 39.5, 46 41.5" stroke="#2a1a12" stroke-width="2.8" fill="none" stroke-linecap="round"/>
            <path class="brow brow-r" d="M54 41.5 C56 39.5, 62 39.5, 65 43" stroke="#2a1a12" stroke-width="2.8" fill="none" stroke-linecap="round"/>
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
            <ellipse class="cheek" cx="35" cy="61" rx="4.5" ry="2.8" fill="#ef9a8a" opacity="0.5"/>
            <ellipse class="cheek" cx="65" cy="61" rx="4.5" ry="2.8" fill="#ef9a8a" opacity="0.5"/>
            <!-- big smile -->
            <path class="smile" d="M38.5 64 C43 67.5, 57 67.5, 61.5 64 C60 75, 40 75, 38.5 64 Z" fill="#a8473f"/>
            <path class="smile" d="M40 64.8 C44.5 67.6, 55.5 67.6, 60 64.8 L59 68.4 C54 70, 46 70, 41 68.4 Z" fill="#fff"/>
            <path class="frown" d="M42 70 C46 65.5, 54 65.5, 58 70" stroke="#a8473f" stroke-width="2.4" fill="none" stroke-linecap="round"/>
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

    // She gets grumpier with every tap. After the last line she picks from the final few.
    const tapLines = [
        'dont TOUCH me!',
        'I said dont touch me!',
        'Seriously??',
        'STOP IT',
        "I'm telling Mom!",
        "That's it. No rolls for you.",
        "I'm calling Santa.",
        "You're on the naughty list.",
        'I will bite.',
        'LEAVE ME ALONE',
    ];
    const finalLines = 4;

    // RSVP heist (invite page only)
    const stealLines = ['Mine now!', 'Finders keepers!', 'No RSVP for YOU', 'Catch me if you can!', 'You want this? Come get it!'];
    const returnLines = ['Fine. Here.', 'Ugh, take it.', 'I was just borrowing it.', 'Okay okay, RSVP already.'];
    const dropLines = ['FINE. Take it.', 'Ow! Okay, okay!', 'Snitch.'];
    const firstHeistSec = [12, 20];
    const heistEverySec = [30, 50];
    const carrySec = 6;

    const layer = document.createElement('div');
    layer.className = 'runner-layer';
    layer.setAttribute('aria-hidden', 'true');

    const rsvpButton = document.querySelector('button.rsvp-button[onclick]');

    let taps = 0;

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
        if (state.mode === 'carrying') {
            state.speed *= 1.4;
        }
    }

    // Where she stands to grab or return the button: just in front of it
    function buttonSpot(state) {
        const rect = rsvpButton.getBoundingClientRect();
        return {
            x: rect.left + rect.width / 2 - state.el.offsetWidth / 2,
            y: rect.top + rect.height / 2 - state.el.offsetHeight * 0.65,
        };
    }

    function buttonOnScreen() {
        const rect = rsvpButton.getBoundingClientRect();
        return rect.bottom > 0 && rect.top < window.innerHeight;
    }

    function say(state, text) {
        state.bubble.textContent = text;
    }

    function giveBack(state, line) {
        rsvpButton.style.visibility = '';
        state.loot.hidden = true;
        state.mode = 'wander';
        say(state, line);
        newTarget(state);
        scheduleHeist();
    }

    function tap(state) {
        taps++;
        const line = taps <= tapLines.length
            ? tapLines[taps - 1]
            : pick(tapLines.slice(-finalLines));
        layer.dataset.mood = Math.min(3, Math.floor(taps / 2));

        if (state.mode === 'carrying' || state.mode === 'returning') {
            giveBack(state, pick(dropLines));
        } else {
            say(state, line);
        }

        state.el.classList.remove('hopping');
        void state.el.offsetWidth;
        state.el.classList.add('hopping');
        clearTimeout(state.hopTimer);
        state.hopTimer = setTimeout(() => state.el.classList.remove('hopping'), 700);
    }

    let heistTimer;

    function scheduleHeist(range = heistEverySec) {
        if (!rsvpButton) {
            return;
        }
        clearTimeout(heistTimer);
        heistTimer = setTimeout(startHeist, random(range[0], range[1]) * 1000);
    }

    function startHeist() {
        const thief = pick(states);
        if (!buttonOnScreen() || document.hidden || thief.mode !== 'wander') {
            scheduleHeist([8, 14]);
            return;
        }
        thief.mode = 'toButton';
        thief.speed = thief.maxSpeed * 1.2;
        say(thief, '');
    }

    document.body.prepend(layer);

    const states = runners.map(([cls, minSpeed, maxSpeed]) => {
        const runner = document.createElement('div');
        runner.className = 'runner ' + cls;
        runner.innerHTML = '<div class="runner-body">' + runnerSvg + '</div>'
            + '<span class="runner-loot" hidden>RSVP</span>'
            + '<span class="runner-bubble"></span>';

        layer.appendChild(runner);

        // Start just off one side of the screen and run in
        const fromLeft = Math.random() < 0.5;
        const state = {
            el: runner,
            bubble: runner.querySelector('.runner-bubble'),
            loot: runner.querySelector('.runner-loot'),
            mode: 'wander',
            x: fromLeft ? -runner.offsetWidth : window.innerWidth,
            y: random(30, window.innerHeight * 0.7),
            minSpeed,
            maxSpeed,
        };
        newTarget(state);

        runner.addEventListener('pointerdown', (event) => {
            event.preventDefault();
            tap(state);
        });

        return state;
    });

    scheduleHeist(firstHeistSec);

    // What to do when she reaches where she was running to
    function arrived(state) {
        if (state.mode === 'toButton') {
            if (!buttonOnScreen()) {
                state.mode = 'wander';
                scheduleHeist([8, 14]);
            } else {
                rsvpButton.style.visibility = 'hidden';
                state.loot.hidden = false;
                state.mode = 'carrying';
                state.carryUntil = performance.now() + carrySec * 1000;
                say(state, pick(stealLines));
            }
        } else if (state.mode === 'returning') {
            giveBack(state, pick(returnLines));
            return;
        } else if (state.mode === 'carrying' && performance.now() > state.carryUntil) {
            state.mode = 'returning';
            return;
        } else if (state.mode === 'wander' && Math.random() < 0.4) {
            // Sometimes say something new on the next run, sometimes go quiet
            say(state, Math.random() < 0.6 ? pick(sayings) : '');
        }
        newTarget(state);
    }

    let last = performance.now();

    function frame(now) {
        // Cap the step so she doesn't teleport after the tab was in the background
        const dt = Math.min((now - last) / 1000, 0.1);
        last = now;

        states.forEach((state) => {
            // The button moves when the page scrolls, so aim at where it is now
            if (state.mode === 'toButton' || state.mode === 'returning') {
                const spot = buttonSpot(state);
                state.tx = spot.x;
                state.ty = spot.y;
                state.speed = state.maxSpeed * 1.2;
            }

            const dx = state.tx - state.x;
            const dy = state.ty - state.y;
            const dist = Math.hypot(dx, dy);
            const step = state.speed * dt;

            if (dist <= step) {
                state.x = state.tx;
                state.y = state.ty;
                arrived(state);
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
