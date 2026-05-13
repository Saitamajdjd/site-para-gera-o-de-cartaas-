const playerNameInput = document.getElementById('playerName');
const playerPositionSelect = document.getElementById('playerPosition');
const ovrDisplay = document.getElementById('ovrDisplay');
const photoInput = document.getElementById('photoInput');
const photoPreview = document.getElementById('photoPreview');
const downloadBtn = document.getElementById('downloadBtn');
const fifaCard = document.getElementById('fifaCard');
const cardModels = document.querySelectorAll('.card-model');

const cardName = document.getElementById('cardName');
const cardPosition = document.getElementById('cardPosition');
const cardOvr = document.getElementById('cardOvr');
const cardPhoto = document.getElementById('cardPhoto');
const cardPac = document.getElementById('cardPac');
const cardSho = document.getElementById('cardSho');
const cardPas = document.getElementById('cardPas');
const cardDri = document.getElementById('cardDri');
const cardDef = document.getElementById('cardDef');
const cardPhy = document.getElementById('cardPhy');

const stats = {
    pac: document.getElementById('pac'),
    sho: document.getElementById('sho'),
    pas: document.getElementById('pas'),
    dri: document.getElementById('dri'),
    def: document.getElementById('def'),
    phy: document.getElementById('phy')
};

const statValues = {
    pac: document.getElementById('pacValue'),
    sho: document.getElementById('shoValue'),
    pas: document.getElementById('pasValue'),
    dri: document.getElementById('driValue'),
    def: document.getElementById('defValue'),
    phy: document.getElementById('phyValue')
};

const modelColors = {
    gold: { border: ['#f7b731', '#d4a017'], bg: ['#2a2a2a', '#1a1a1a'], glow: '#f7b731' },
    silver: { border: ['#a4b0be', '#7c818a'], bg: ['#3a3a3a', '#2a2a2a'], glow: '#a4b0be' },
    bronze: { border: ['#cd6133', '#a04d26'], bg: ['#3d2a1a', '#2a1a0f'], glow: '#cd6133' },
    premier: { border: ['#38003c', '#ff0055'], bg: ['#2a0030', '#1a001f'], glow: '#ff0055' },
    laliga: { border: ['#002d72', '#ff4b00'], bg: ['#001d50', '#001030'], glow: '#ff4b00' },
    bundesliga: { border: ['#d20515', '#00f700'], bg: ['#a80410', '#70080a'], glow: '#00f700' },
    seriea: { border: ['#024494', '#00e600'], bg: ['#013266', '#001a40'], glow: '#00e600' },
    ligue1: { border: ['#091c3e', '#c8a600'], bg: ['#061428', '#030a18'], glow: '#c8a600' },
    champions: { border: ['#0033cc', '#ffd700'], bg: ['#002299', '#001466'], glow: '#ffd700' },
    toty: { border: ['#1a1a2e', '#c9a227'], bg: ['#0f0f1a', '#050508'], glow: '#c9a227' },
    tots: { border: ['#e6b422', '#ffffff'], bg: ['#c9941c', '#a67a10'], glow: '#e6b422' },
    fantasy: { border: ['#00cc99', '#00ffcc'], bg: ['#009975', '#006650'], glow: '#00ffcc' }
};

let currentModel = 'gold';
let uploadedImage = null;
let playerImage = null;

function calculateOVR() {
    const total = Object.values(stats).reduce((sum, slider) => sum + parseInt(slider.value), 0);
    return Math.round(total / 6);
}

function updateOVR() {
    const ovr = calculateOVR();
    ovrDisplay.textContent = ovr;
    cardOvr.textContent = ovr;
}

function updateCardStats() {
    cardPac.textContent = stats.pac.value;
    cardSho.textContent = stats.sho.value;
    cardPas.textContent = stats.pas.value;
    cardDri.textContent = stats.dri.value;
    cardDef.textContent = stats.def.value;
    cardPhy.textContent = stats.phy.value;
}

playerNameInput.addEventListener('input', (e) => {
    cardName.textContent = e.target.value || 'JOGADOR';
});

playerPositionSelect.addEventListener('change', (e) => {
    cardPosition.textContent = e.target.value;
});

Object.keys(stats).forEach(stat => {
    stats[stat].addEventListener('input', (e) => {
        statValues[stat].textContent = e.target.value;
        updateCardStats();
        updateOVR();
    });
});

cardModels.forEach(model => {
    model.addEventListener('click', () => {
        cardModels.forEach(m => m.classList.remove('active'));
        model.classList.add('active');
        currentModel = model.dataset.model;
        fifaCard.className = `fifa-card ${currentModel}`;
    });
});

photoInput.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = (event) => {
            uploadedImage = event.target.result;
            photoPreview.innerHTML = `<img src="${uploadedImage}" alt="Preview">`;
            playerImage = new Image();
            playerImage.crossOrigin = 'anonymous';
            playerImage.src = uploadedImage;
            cardPhoto.innerHTML = `<img src="${uploadedImage}" alt="Player">`;
        };
        reader.readAsDataURL(file);
    }
});

updateOVR();

async function drawCard() {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    const scale = 2.5;
    const cardW = 320 * scale;
    const cardH = 420 * scale;
    const pad = 20 * scale;
    const borderW = 3 * scale;

    canvas.width = cardW + pad * 2;
    canvas.height = cardH + pad * 2;

    const colors = modelColors[currentModel];

    const gradient = ctx.createLinearGradient(pad, pad, pad, pad + cardH);

    ctx.beginPath();
    ctx.roundRect(pad, pad, cardW, cardH, 12 * scale);

    const borderGradient = ctx.createLinearGradient(pad, pad, pad + cardW, pad + cardH);
    borderGradient.addColorStop(0, colors.border[0]);
    borderGradient.addColorStop(1, colors.border[1]);
    ctx.strokeStyle = borderGradient;
    ctx.lineWidth = borderW;
    ctx.stroke();

    ctx.shadowColor = colors.glow;
    ctx.shadowBlur = 25 * scale;
    ctx.stroke();
    ctx.shadowBlur = 0;

    gradient.addColorStop(0, colors.bg[0]);
    gradient.addColorStop(1, colors.bg[1]);
    ctx.fillStyle = gradient;
    ctx.fill();

    ctx.fillStyle = '#ffffff';
    ctx.font = `bold ${34 * scale}px Teko, sans-serif`;
    ctx.textAlign = 'center';
    ctx.shadowColor = 'rgba(0,0,0,0.5)';
    ctx.shadowBlur = 4 * scale;
    ctx.fillText(cardName.textContent, pad + cardW / 2, pad + 38 * scale);
    ctx.shadowBlur = 0;

    ctx.fillStyle = '#8892a7';
    ctx.font = `bold ${14 * scale}px Oswald, sans-serif`;
    ctx.fillText(cardPosition.textContent, pad + cardW / 2, pad + 56 * scale);

    const photoW = 150 * scale;
    const photoH = 165 * scale;
    const photoX = pad + (cardW - photoW) / 2;
    const photoY = pad + 70 * scale;

    const photoGradient = ctx.createLinearGradient(photoX, photoY, photoX, photoY + photoH);
    photoGradient.addColorStop(0, 'rgba(255,255,255,0.15)');
    photoGradient.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = photoGradient;
    ctx.beginPath();
    ctx.roundRect(photoX, photoY, photoW, photoH, 8 * scale);
    ctx.fill();

    ctx.strokeStyle = 'rgba(255,255,255,0.35)';
    ctx.lineWidth = 2 * scale;
    ctx.stroke();

    if (playerImage && playerImage.complete) {
        ctx.save();
        ctx.beginPath();
        ctx.roundRect(photoX, photoY, photoW, photoH, 8 * scale);
        ctx.clip();
        ctx.drawImage(playerImage, photoX, photoY, photoW, photoH);
        ctx.restore();
    }

    const ovrR = 38 * scale;
    const ovrX = pad + cardW / 2;
    const ovrY = photoY + photoH + 25 * scale;

    const ovrGradient = ctx.createLinearGradient(ovrX - ovrR, ovrY - ovrR, ovrX + ovrR, ovrY + ovrR);
    ovrGradient.addColorStop(0, '#ff6b35');
    ovrGradient.addColorStop(1, '#f7b731');

    ctx.beginPath();
    ctx.arc(ovrX, ovrY, ovrR, 0, Math.PI * 2);
    ctx.fillStyle = ovrGradient;
    ctx.shadowColor = 'rgba(255,107,53,0.6)';
    ctx.shadowBlur = 12 * scale;
    ctx.fill();
    ctx.shadowBlur = 0;

    ctx.fillStyle = '#ffffff';
    ctx.font = `bold ${42 * scale}px Oswald, sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.shadowColor = 'rgba(0,0,0,0.3)';
    ctx.shadowBlur = 4 * scale;
    ctx.fillText(cardOvr.textContent, ovrX, ovrY);
    ctx.shadowBlur = 0;
    ctx.textBaseline = 'alphabetic';

    const gridY = ovrY + ovrR + 15 * scale;
    const cellW = cardW / 3;
    const cellH = 38 * scale;
    const labels = ['PAC', 'SHO', 'PAS', 'DRI', 'DEF', 'PHY'];
    const values = [stats.pac.value, stats.sho.value, stats.pas.value, stats.dri.value, stats.def.value, stats.phy.value];

    for (let i = 0; i < 6; i++) {
        const col = i % 3;
        const row = Math.floor(i / 3);
        const cellX = pad + col * cellW;
        const cellY = gridY + row * cellH;

        ctx.fillStyle = 'rgba(255,255,255,0.08)';
        ctx.beginPath();
        ctx.roundRect(cellX + 5 * scale, cellY, cellW - 10 * scale, cellH - 4 * scale, 6 * scale);
        ctx.fill();

        ctx.fillStyle = '#8892a7';
        ctx.font = `bold ${11 * scale}px Oswald, sans-serif`;
        ctx.textAlign = 'center';
        ctx.fillText(labels[i], cellX + cellW / 2, cellY + 14 * scale);

        ctx.fillStyle = '#ffffff';
        ctx.font = `bold ${22 * scale}px Oswald, sans-serif`;
        ctx.fillText(values[i], cellX + cellW / 2, cellY + 30 * scale);
    }

    const badgeY = gridY + cellH * 2 + 18 * scale;
    ctx.fillStyle = 'rgba(255,255,255,0.1)';
    ctx.beginPath();
    ctx.roundRect(pad + 75 * scale, badgeY, cardW - 150 * scale, 22 * scale, 11 * scale);
    ctx.fill();

    ctx.fillStyle = '#8892a7';
    ctx.font = `bold ${13 * scale}px Rajdhani, sans-serif`;
    ctx.fillText('O Conselho', pad + cardW / 2, badgeY + 15 * scale);

    return canvas;
}

downloadBtn.addEventListener('click', async () => {
    try {
        downloadBtn.textContent = 'Gerando...';

        if (!playerImage && uploadedImage) {
            playerImage = new Image();
            playerImage.crossOrigin = 'anonymous';
            playerImage.src = uploadedImage;
            await new Promise(resolve => {
                playerImage.onload = resolve;
                setTimeout(resolve, 2000);
            });
        }

        const canvas = await drawCard();

        const blob = await new Promise(resolve => {
            canvas.toBlob(resolve, 'image/png', 1.0);
        });

        const link = document.createElement('a');
        link.download = `cartinha-${playerNameInput.value || 'jogador'}.png`;
        link.href = URL.createObjectURL(blob);
        link.click();

        URL.revokeObjectURL(link.href);
        downloadBtn.textContent = 'Baixar Cartinha';

    } catch (error) {
        console.error('Erro ao gerar imagem:', error);
        downloadBtn.textContent = 'Baixar Cartinha';
        alert('Erro ao gerar imagem. Por favor, tire um print da tela (Ctrl+PrintScreen)');
    }
});