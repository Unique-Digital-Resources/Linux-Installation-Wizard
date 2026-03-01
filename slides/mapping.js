const partitionsData = [
    { name: "Windows 11", sizeGB: 150, usedGB: 110, type: 'win', icon: 'mdi-microsoft-windows' },
    { name: "Free Space", sizeGB: 234, usedGB: 0, type: 'free', icon: 'mdi-plus-circle-outline' },
    { name: "Linux (Root)", sizeGB: 80, usedGB: 35, type: 'linux', icon: 'mdi-ubuntu' },
    { name: "Swap Area", sizeGB: 8, usedGB: 4, type: 'swap', icon: 'mdi-swap-horizontal' },
    { name: "Data Storage", sizeGB: 40, usedGB: 20, type: 'data', icon: 'mdi-folder-multiple' }
];

let modifyModeActive = false;

function renderPartitionMap() {
    const container = document.getElementById('treemap-root');
    container.innerHTML = '';

    const totalSizeGB = partitionsData.reduce((sum, part) => sum + part.sizeGB, 0);
    document.getElementById('total-disk-size').textContent = `Total: ${totalSizeGB} GB NVMe`;

    const layoutSpecs = {
        'win': { colStart: 1, colEnd: 4, rowStart: 1, rowEnd: 8 },
        'free': { colStart: 4, colEnd: 9, rowStart: 1, rowEnd: 8 },
        'linux': { colStart: 9, colEnd: 12, rowStart: 1, rowEnd: 4 },
        'data': { colStart: 9, colEnd: 12, rowStart: 4, rowEnd: 6 },
        'swap': { colStart: 9, colEnd: 12, rowStart: 6, rowEnd: 8 }
    };

    partitionsData.forEach(part => {
        const el = document.createElement('div');
        el.className = `partition-item p-${part.type}`;

        const spec = layoutSpecs[part.type];
        if (spec) {
            el.style.gridColumn = `${spec.colStart} / ${spec.colEnd}`;
            el.style.gridRow = `${spec.rowStart} / ${spec.rowEnd}`;

            const spanCols = spec.colEnd - spec.colStart;
            const spanRows = spec.rowEnd - spec.rowStart;
            const isVertical = (spanCols < spanRows);

            if (isVertical) { el.classList.add('is-vertical'); }
            else { el.classList.add('is-horizontal'); }
        }

        const usagePercent = (part.usedGB / part.sizeGB) * 100;

        if (modifyModeActive) {
            el.classList.add('modify-mode');
            const isVertical = el.classList.contains('is-vertical');
            if (isVertical) { el.style.flexDirection = 'column'; }
            else { el.style.flexDirection = 'row'; }

            if (part.usedGB > 0) {
                const zoneUsed = document.createElement('div');
                zoneUsed.className = 'zone-used';

                if (isVertical) {
                    zoneUsed.style.height = `${usagePercent}%`;
                    zoneUsed.style.width = '100%';
                } else {
                    zoneUsed.style.width = `${usagePercent}%`;
                    zoneUsed.style.height = '100%';
                }

                zoneUsed.addEventListener('click', (e) => {
                    e.stopPropagation();
                    handleSubSelection('used', zoneUsed);
                });

                const content = document.createElement('div');
                content.className = 'content-wrapper-modify';
                content.innerHTML = `
                    <i class="mdi ${part.icon} partition-icon"></i>
                    <div class="partition-name">${part.name}</div>
                    <div class="partition-size">${part.usedGB} / ${part.sizeGB} GB</div>
                `;
                zoneUsed.appendChild(content);
                el.appendChild(zoneUsed);
            }

            const zoneFree = document.createElement('div');
            zoneFree.className = 'zone-free';
            zoneFree.addEventListener('click', (e) => {
                e.stopPropagation();
                handleSubSelection('free', zoneFree);
            });
            el.appendChild(zoneFree);
        } else {
            const usageBar = document.createElement('div');
            usageBar.className = 'usage-bar-normal';

            if (el.classList.contains('is-vertical')) {
                usageBar.style.height = `${usagePercent}%`;
            } else {
                usageBar.style.width = `${usagePercent}%`;
            }

            const content = document.createElement('div');
            content.className = 'content-wrapper';
            content.innerHTML = `
                <i class="mdi ${part.icon} partition-icon"></i>
                <div class="partition-name">${part.name}</div>
                <div class="partition-size">${part.usedGB} / ${part.sizeGB} GB</div>
            `;

            el.appendChild(usageBar);
            el.appendChild(content);

            el.addEventListener('click', () => {
                handleSubSelection('whole', el);
            });
        }

        container.appendChild(el);
    });
}

function handleSubSelection(type, element) {
    document.querySelectorAll('.selected-sub').forEach(el => el.classList.remove('selected-sub'));

    if (type === 'used') {
        element.classList.add('selected-sub');
        console.log(`Modify Mode: Selected USED space`);
    } else if (type === 'free') {
        element.classList.add('selected-sub');
        console.log(`Modify Mode: Selected FREE space`);
    }
}

const btnModifyParts = document.getElementById('btn-modify-parts');
btnModifyParts.addEventListener('click', () => {
    modifyModeActive = !modifyModeActive;

    if (modifyModeActive) {
        btnModifyParts.classList.add('active-modify');
        btnModifyParts.innerHTML = '<i class="mdi mdi-check"></i>';
        btnModifyParts.title = "Exit Modify Mode";
    } else {
        btnModifyParts.classList.remove('active-modify');
        btnModifyParts.innerHTML = '<i class="mdi mdi-pencil"></i>';
        btnModifyParts.title = "Toggle Modify Mode";
    }

    renderPartitionMap();
});

renderPartitionMap();
