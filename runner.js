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
            <!-- hair (front): middle part framing the face -->
            <path d="M50 26 C36 26, 26 34, 25 50 C24 64, 24 80, 22 96 C18 80, 17 60, 21 44 C25 28, 38 21, 50 21 Z" fill="#3a271c"/>
            <path d="M50 26 C64 26, 74 34, 75 50 C76 64, 76 80, 78 96 C82 80, 83 60, 79 44 C75 28, 62 21, 50 21 Z" fill="#3a271c"/>
            <path d="M50 24 C42 26, 32 32, 28 46 C34 36, 42 30, 50 28 C58 30, 66 36, 72 46 C68 32, 58 26, 50 24 Z" fill="#3a271c"/>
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

    // [css class, seconds per lap (min, max)]
    const runners = [
        ['r1', 9, 16],
        ['r2', 12, 20],
    ];

    const sayings = ['Merry Christmas!', 'Ho ho ho!', 'Where are the cookies?', 'See you on the 18th!', 'Happy holidays!'];

    const layer = document.createElement('div');
    layer.className = 'runner-layer';
    layer.setAttribute('aria-hidden', 'true');

    function random(min, max) {
        return min + Math.random() * (max - min);
    }

    function pick(list) {
        return list[Math.floor(Math.random() * list.length)];
    }

    // New speed, height and direction for each lap
    function randomizeRun(runner, minSec, maxSec) {
        runner.style.top = random(4, 80) + 'vh';
        runner.style.animationDuration = random(minSec, maxSec).toFixed(1) + 's';
        const runLeft = Math.random() < 0.5;
        runner.style.animationName = runLeft ? 'run-left' : 'run-right';
        runner.classList.toggle('running-left', runLeft);
        runner.querySelector('.runner-bubble').textContent = Math.random() < 0.6 ? pick(sayings) : '';
    }

    function hop(runner) {
        if (runner.classList.contains('hopping')) {
            return;
        }
        runner.querySelector('.runner-bubble').textContent = pick(sayings);
        runner.classList.add('hopping');
        setTimeout(() => runner.classList.remove('hopping'), 700);
    }

    document.body.prepend(layer);

    runners.forEach(([cls, minSec, maxSec]) => {
        const runner = document.createElement('div');
        runner.className = 'runner ' + cls;
        runner.innerHTML = '<div class="runner-body">' + runnerSvg + '</div><span class="runner-bubble"></span>';

        runner.addEventListener('pointerdown', (event) => {
            event.preventDefault();
            hop(runner);
        });
        // Leg and arm animations bubble up here too, so only react to the run itself
        runner.addEventListener('animationiteration', (event) => {
            if (event.target === runner) {
                randomizeRun(runner, minSec, maxSec);
            }
        });

        layer.appendChild(runner);
        randomizeRun(runner, minSec, maxSec);
    });
})();
