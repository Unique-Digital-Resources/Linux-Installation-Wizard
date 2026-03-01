const themes = [
    {
        id: "midnight",
        name: "Midnight Blue",
        font: "'Segoe UI', Roboto, sans-serif",
        radius: "12px",
        padding: "15px",
        colors: ["#7aa2f7", "#bb9af7", "#24283b", "#c0caf5"],
        logo: "https://picsum.photos/seed/midnight/800/800"
    },
    {
        id: "cyberpunk",
        name: "Cyberpunk Neon",
        font: "'Courier New', monospace",
        radius: "0px",
        padding: "8px",
        colors: ["#ff0055", "#00e5ff", "#1a0b1a", "#ffffff"],
        logo: "https://picsum.photos/seed/cyber/800/800"
    },
    {
        id: "deep",
        name: "Deep Forest",
        font: "'Georgia', serif",
        radius: "20px",
        padding: "20px",
        colors: ["#73c2a6", "#2d6a4f", "#1b4332", "#d8f3dc"],
        logo: "https://picsum.photos/seed/forest/800/800"
    },
    {
        id: "sunny",
        name: "Sunny Lemon",
        font: "'Verdana', sans-serif",
        radius: "25px",
        padding: "18px",
        colors: ["#ffb703", "#fb8500", "#fdfcdc", "#333333"],
        logo: "https://picsum.photos/seed/lemon/800/800"
    },
    {
        id: "berry",
        name: "Berry Smoothie",
        font: "'Trebuchet MS', sans-serif",
        radius: "8px",
        padding: "12px",
        colors: ["#ff006e", "#8338ec", "#3a0ca3", "#e0aaff"],
        logo: "https://picsum.photos/seed/berry/800/800"
    },
    {
        id: "minimal",
        name: "Minimal Gray",
        font: "Helvetica, Arial, sans-serif",
        radius: "4px",
        padding: "10px",
        colors: ["#ced4da", "#adb5bd", "#495057", "#212529"],
        logo: "https://picsum.photos/seed/gray/800/800"
    }
];

const themeInput = document.getElementById('theme-input');
const themeList = document.getElementById('theme-list');
const bentoGallery = document.getElementById('bento-gallery');
const themeLargeLogo = document.getElementById('theme-large-logo');
const wizardContainer = document.getElementById('wizard-container');

function getContrastColor(hexcolor) {
    hexcolor = hexcolor.replace("#", "");
    var r = parseInt(hexcolor.substr(0, 2), 16);
    var g = parseInt(hexcolor.substr(2, 2), 16);
    var b = parseInt(hexcolor.substr(4, 2), 16);
    var yiq = ((r * 299) + (g * 587) + (b * 114)) / 1000;
    return (yiq >= 128) ? '#1a1b26' : '#ffffff';
}

function renderThemes(filter = "") {
    themeList.innerHTML = "";
    const filtered = themes.filter(t => t.name.toLowerCase().includes(filter.toLowerCase()));

    filtered.forEach((theme, index) => {
        const li = document.createElement('li');
        li.className = 'lang-item';
        if(index === 0) li.classList.add('selected');

        const preview = document.createElement('div');
        preview.className = 'color-plate-preview';
        preview.style.backgroundColor = theme.colors[2];

        const dotsGrid = document.createElement('div');
        dotsGrid.className = 'dots-grid';
        const dotColorIndices = [0, 1, 3, 0];

        dotColorIndices.forEach(colorIdx => {
            const dot = document.createElement('div');
            dot.className = 'color-dot';
            dot.style.backgroundColor = theme.colors[colorIdx];
            dotsGrid.appendChild(dot);
        });
        preview.appendChild(dotsGrid);

        let cleanFont = theme.font.replace(/'/g, "");
        let fontParts = cleanFont.split(',');
        let primaryFontName = fontParts[0].trim();
        let fontShort = primaryFontName.substring(0, 2).toUpperCase();

        const fontInfo = document.createElement('div');
        fontInfo.className = 'font-info-text';
        fontInfo.textContent = `${fontShort} 14`;

        li.appendChild(preview);
        li.appendChild(fontInfo);
        li.appendChild(document.createTextNode(" | "));

        const nameParts = theme.name.split(' ');
        const shortName = document.createElement('div');
        shortName.className = 'theme-short-name';
        shortName.textContent = nameParts[0];

        li.appendChild(shortName);

        li.addEventListener('click', () => {
            document.querySelectorAll('#theme-list .lang-item').forEach(i => i.classList.remove('selected'));
            li.classList.add('selected');
            applyTheme(theme);
        });

        themeList.appendChild(li);
    });
}

function applyTheme(theme) {
    const [primary, secondary, bg, fg] = theme.colors;
    const contrastText = getContrastColor(bg);
    const isLightBackground = (getContrastColor(bg) === '#1a1b26');
    const trackColor = isLightBackground ? 'rgba(0,0,0,0.15)' : 'rgba(255,255,255,0.15)';
    const borderColor = isLightBackground ? 'rgba(0,0,0,0.1)' : 'rgba(255,255,255,0.1)';

    const rawPadding = parseInt(theme.padding);
    const safePadding = rawPadding > 15 ? "15px" : theme.padding;

    bentoGallery.style.setProperty('--bento-primary', primary);
    bentoGallery.style.setProperty('--bento-bg', bg);
    bentoGallery.style.setProperty('--bento-fg', contrastText);
    bentoGallery.style.setProperty('--bento-radius', theme.radius);
    bentoGallery.style.setProperty('--bento-font', theme.font);
    bentoGallery.style.setProperty('--bento-padding', safePadding);
    bentoGallery.style.setProperty('--bento-track-bg', trackColor);
    bentoGallery.style.setProperty('--bento-border-color', borderColor);

    wizardContainer.style.backgroundColor = bg;
    wizardContainer.style.borderColor = borderColor;
    document.documentElement.style.setProperty('--accent-color', primary);

    if (isLightBackground) {
        document.documentElement.style.setProperty('--text-main', '#1a1b26');
        document.documentElement.style.setProperty('--text-muted', '#4a5261');
    } else {
        document.documentElement.style.setProperty('--text-main', '#c0caf5');
        document.documentElement.style.setProperty('--text-muted', '#565f89');
    }

    if (themeLargeLogo) {
        themeLargeLogo.src = theme.logo;
    }

    const themeLink = document.getElementById('theme-link');
    if (themeLink) {
        themeLink.href = `themes/${theme.id}.css`;
        themeLink.setAttribute('data-theme', theme.id);
    }
}

themeInput.addEventListener('input', (e) => renderThemes(e.target.value));
renderThemes();
applyTheme(themes[0]);
