(() => {
    // The UK uses UTC during this year's Christmas season.
    const startsAt = Date.UTC(2026, 10, 30);
    const endsAt = Date.UTC(2027, 0, 1);
    const now = Date.now();
    if (now < startsAt || now >= endsAt) return;

    const preferenceKey = 'lockout_christmas_theme';
    const header = document.querySelector('.header');
    const controls = document.createElement('div');
    controls.className = 'christmas-controls';
    const toggle = document.createElement('button');
    toggle.id = 'christmasTheme';
    toggle.type = 'button';
    toggle.textContent = 'Christmas theme';
    controls.append(toggle);
    header.append(controls);

    let sky;
    let garland;
    let expiryTimer;
    function addDecorations() {
        const flakes = Array.from({ length: 42 }, (_, index) => {
            const left = index * 23.46 % 100;
            const size = 1.5 + (index % 5) * 0.45;
            const opacity = 0.24 + (index % 7) * 0.055;
            const time = 15 + (index * 7 % 21);
            const offset = (index * 0.381966 % 1) * time;
            const still = offset / time * 103;
            const drift = (index * 13 % 67) - 33;
            return `<span class="christmas-flake" style="--left:${left}%;--size:${size}px;--opacity:${opacity};--time:${time}s;--delay:-${offset}s;--drift:${drift}px;--still:${still}vh"></span>`;
        }).join('');
        const grove = `<div class="christmas-grove">
            <span class="christmas-tree christmas-tree--back"></span>
            <span class="christmas-tree christmas-tree--small"></span>
            <span class="christmas-tree christmas-tree--front"></span>
        </div>`;
        sky = document.createElement('div');
        sky.className = 'christmas-decor christmas-sky';
        sky.setAttribute('aria-hidden', 'true');
        sky.innerHTML = `${flakes}${grove}${grove}
            <div class="christmas-decor christmas-flight">
                <span class="christmas-flight-line"></span>
                <span class="christmas-sleigh"></span>
                <span class="christmas-deer"></span>
                <span class="christmas-deer christmas-deer--lead"></span>
            </div>
            <div class="christmas-snowbank"></div>`;
        document.body.prepend(sky);

        const colours = ['#ffe3a4', '#ff858f', '#f9e6e5', '#ff7989', '#acd9c1'];
        const lights = Array.from({ length: 22 }, (_, index) => {
            const left = 3 + index * 94 / 21;
            const drop = 3 + 31 * Math.sqrt(1 - ((left - 50) / 52) ** 2);
            const time = 3.3 + index % 5 * 0.6;
            const delay = index % 7 * 0.4;
            return `<span class="christmas-led" style="--left:${left}%;--drop:${drop}px;--bulb:${colours[index % colours.length]};--time:${time}s;--delay:-${delay}s"></span>`;
        }).join('');
        garland = document.createElement('div');
        garland.className = 'christmas-decor christmas-header-decor';
        garland.setAttribute('aria-hidden', 'true');
        garland.innerHTML = `<div class="christmas-garland"></div>${lights}
            <span class="christmas-bauble"><span></span></span>
            <span class="christmas-bauble christmas-bauble--gold"><span></span></span>`;
        header.prepend(garland);
    }

    function setTheme(enabled) {
        if (enabled && !sky) addDecorations();
        document.body.classList.toggle('christmas-theme', enabled);
        toggle.setAttribute('aria-pressed', String(enabled));
    }

    function updateExpiryTimer() {
        clearTimeout(expiryTimer);
        const remaining = endsAt - Date.now();
        if (remaining <= 0) {
            setTheme(false);
            controls.remove();
            sky?.remove();
            garland?.remove();
            document.removeEventListener('visibilitychange', updateExpiryTimer);
            window.removeEventListener('pageshow', updateExpiryTimer);
            return false;
        }
        // Long timeouts can overflow the browser's signed 32-bit timer.
        expiryTimer = setTimeout(updateExpiryTimer, Math.min(remaining, 24 * 60 * 60 * 1000));
        return true;
    }

    let enabled = true;
    try {
        enabled = localStorage.getItem(preferenceKey) !== 'off';
    } catch {
        // The switch still works when browser storage is disabled.
    }
    setTheme(enabled);
    toggle.addEventListener('click', () => {
        if (!updateExpiryTimer()) return;
        const active = toggle.getAttribute('aria-pressed') !== 'true';
        setTheme(active);
        try {
            localStorage.setItem(preferenceKey, active ? 'on' : 'off');
        } catch {
            // Keep the choice for the current visit.
        }
    });
    document.addEventListener('visibilitychange', updateExpiryTimer);
    window.addEventListener('pageshow', updateExpiryTimer);
    updateExpiryTimer();
})();
