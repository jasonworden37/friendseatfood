// Gentle falling snow behind the card. Styles live in style.css (.snow-layer).
(function () {
    const flakeCount = window.innerWidth < 768 ? 35 : 70;

    const layer = document.createElement('div');
    layer.className = 'snow-layer';
    layer.setAttribute('aria-hidden', 'true');

    function random(min, max) {
        return min + Math.random() * (max - min);
    }

    for (let i = 0; i < flakeCount; i++) {
        const flake = document.createElement('span');
        flake.className = 'snowflake';
        const size = random(3, 9);
        const fallSec = random(8, 18);
        flake.style.width = size + 'px';
        flake.style.height = size + 'px';
        flake.style.left = random(0, 100) + 'vw';
        flake.style.opacity = random(0.5, 1).toFixed(2);
        flake.style.setProperty('--drift', random(-60, 60) + 'px');
        flake.style.animationDuration = fallSec.toFixed(1) + 's';
        // Negative delay so the screen starts already full of snow
        flake.style.animationDelay = -random(0, fallSec).toFixed(1) + 's';
        layer.appendChild(flake);
    }

    document.body.prepend(layer);
})();
