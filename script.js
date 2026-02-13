// ============================
// CONFIGURAÇÕES
// ============================

// Data alvo: 14 de fevereiro de 2026 às 00:00 (America/Fortaleza - UTC-3)
const TARGET_DATE = new Date('2026-02-14T00:00:00-03:00');

// ============================
// ELEMENTOS DOM
// ============================

const daysEl = document.getElementById('days');
const hoursEl = document.getElementById('hours');
const minutesEl = document.getElementById('minutes');
const secondsEl = document.getElementById('seconds');
const countdownContainer = document.getElementById('countdown');
const celebrationContainer = document.getElementById('celebration');
const lateArrivalContainer = document.getElementById('lateArrival');
const muteBtn = document.getElementById('muteBtn');
const oceanAudio = document.getElementById('oceanAudio');
const dynamicPhrase = document.getElementById('dynamicPhrase');
const progressFill = document.getElementById('progressFill');
const mapBtn = document.getElementById('mapBtn');
const mapModal = document.getElementById('mapModal');
const closeMapBtn = document.getElementById('closeMapBtn');
const mapBuyButton = document.getElementById('mapBuyButton');
const mainShip = document.getElementById('mainShip');
const captainSpeech = document.getElementById('captainSpeech');
const achievementsPanel = document.getElementById('achievementsPanel');
const achievementsList = document.getElementById('achievementsList');

// ============================
// CANVAS DE PARTÍCULAS
// ============================

const canvas = document.getElementById('particles');
const ctx = canvas.getContext('2d');

// Ajustar canvas ao tamanho da janela
function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

resizeCanvas();
window.addEventListener('resize', resizeCanvas);

// Classe de partícula (névoa marítima)
class Particle {
    constructor() {
        this.reset();
        this.y = Math.random() * canvas.height;
        this.opacity = Math.random() * 0.3;
    }
    
    reset() {
        this.x = Math.random() * canvas.width;
        this.y = -10;
        this.size = Math.random() * 3 + 1;
        this.speedY = Math.random() * 0.5 + 0.2;
        this.speedX = Math.random() * 0.5 - 0.25;
        this.opacity = Math.random() * 0.3;
    }
    
    update() {
        this.y += this.speedY;
        this.x += this.speedX;
        
        // Voltar ao topo quando sair da tela
        if (this.y > canvas.height) {
            this.reset();
        }
        
        // Voltar à esquerda/direita quando sair
        if (this.x > canvas.width) this.x = 0;
        if (this.x < 0) this.x = canvas.width;
    }
    
    draw() {
        ctx.fillStyle = `rgba(200, 220, 240, ${this.opacity})`;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
    }
}

// Criar partículas
const particles = [];
const particleCount = 80;

for (let i = 0; i < particleCount; i++) {
    particles.push(new Particle());
}

// Animar partículas
function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    particles.forEach(particle => {
        particle.update();
        particle.draw();
    });
    
    requestAnimationFrame(animateParticles);
}

animateParticles();

// ============================
// SISTEMA DE CONQUISTAS (MOVER PARA CIMA)
// ============================

const achievements = {
    early: { name: 'Tripulação Antecipada', desc: 'Entrou antes de 24h', icon: '⚓', unlocked: false },
    lastHour: { name: 'Última Hora', desc: 'Testemunhou a última hora', icon: '⏰', unlocked: false },
    witness: { name: 'Testemunhou a Virada', desc: 'Estava presente no momento exato', icon: '🏴‍☠️', unlocked: false },
    explorer: { name: 'Cartógrafo', desc: 'Abriu o mapa do tesouro', icon: '🗺️', unlocked: false },
    captain: { name: 'Conversa com Capitão', desc: 'Clicou no navio', icon: '⛵', unlocked: false }
};

// Carregar conquistas salvas
function loadAchievements() {
    const saved = localStorage.getItem('seaOfThievesAchievements');
    if (saved) {
        const savedData = JSON.parse(saved);
        Object.keys(savedData).forEach(key => {
            if (achievements[key]) {
                achievements[key].unlocked = savedData[key];
                if (savedData[key]) {
                    displayAchievement(key);
                }
            }
        });
    }
}

// Salvar conquistas
function saveAchievements() {
    const data = {};
    Object.keys(achievements).forEach(key => {
        data[key] = achievements[key].unlocked;
    });
    localStorage.setItem('seaOfThievesAchievements', JSON.stringify(data));
}

// Desbloquear conquista
function unlockAchievement(key, name, desc) {
    if (!achievements[key] || achievements[key].unlocked) return;
    
    achievements[key].unlocked = true;
    achievements[key].name = name || achievements[key].name;
    achievements[key].desc = desc || achievements[key].desc;
    
    saveAchievements();
    displayAchievement(key);
    showAchievementNotification(achievements[key]);
}

// Mostrar conquista no painel
function displayAchievement(key) {
    if (!achievementsList) return;
    
    const achievement = achievements[key];
    
    // Verificar se já existe
    if (document.querySelector(`[data-achievement="${key}"]`)) return;
    
    const item = document.createElement('div');
    item.className = 'achievement-item';
    item.setAttribute('data-achievement', key);
    item.innerHTML = `
        <div class="achievement-icon">${achievement.icon}</div>
        <div class="achievement-info">
            <div class="achievement-name">${achievement.name}</div>
            <div class="achievement-desc">${achievement.desc}</div>
        </div>
    `;
    
    achievementsList.appendChild(item);
    
    // Mostrar painel
    if (achievementsPanel) {
        achievementsPanel.classList.remove('hidden');
    }
}

// Notificação de conquista
function showAchievementNotification(achievement) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%) scale(0);
        background: rgba(255, 215, 0, 0.95);
        padding: 30px 40px;
        border-radius: 15px;
        border: 3px solid #fff;
        z-index: 10000;
        text-align: center;
        box-shadow: 0 20px 60px rgba(0, 0, 0, 0.8);
        animation: achievementNotif 3s ease-out forwards;
    `;
    
    notification.innerHTML = `
        <div style="font-size: 3rem; margin-bottom: 10px;">${achievement.icon}</div>
        <div style="font-size: 1.5rem; font-weight: bold; color: #000; margin-bottom: 5px;">🏆 CONQUISTA DESBLOQUEADA!</div>
        <div style="font-size: 1.2rem; color: #2c1810; font-weight: bold;">${achievement.name}</div>
        <div style="font-size: 1rem; color: #555; margin-top: 5px;">${achievement.desc}</div>
    `;
    
    // Animação
    const style = document.createElement('style');
    style.textContent = `
        @keyframes achievementNotif {
            0%, 100% { transform: translate(-50%, -50%) scale(0); opacity: 0; }
            10%, 90% { transform: translate(-50%, -50%) scale(1); opacity: 1; }
        }
    `;
    document.head.appendChild(style);
    
    document.body.appendChild(notification);
    
    // Som
    playAchievementSound();
    
    setTimeout(() => {
        notification.remove();
        style.remove();
    }, 3000);
}

function playAchievementSound() {
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    
    // Toque de sucesso
    [523.25, 659.25, 783.99].forEach((freq, i) => {
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        oscillator.frequency.setValueAtTime(freq, audioContext.currentTime + i * 0.1);
        gainNode.gain.setValueAtTime(0.1, audioContext.currentTime + i * 0.1);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + i * 0.1 + 0.3);
        
        oscillator.start(audioContext.currentTime + i * 0.1);
        oscillator.stop(audioContext.currentTime + i * 0.1 + 0.3);
    });
}

// Verificar conquistas baseadas no tempo
function checkAchievements(hoursLeft) {
    if (hoursLeft < 24 && !achievements.early.unlocked) {
        unlockAchievement('early', 'Tripulação Antecipada', 'Entrou antes de 24h');
    }
    
    if (hoursLeft < 1 && !achievements.lastHour.unlocked) {
        unlockAchievement('lastHour', 'Última Hora', 'Testemunhou a última hora');
    }
}

// Carregar conquistas ao iniciar
loadAchievements();

// ============================
// FRASES DINÂMICAS
// ============================

const phrases = {
    veryFar: "Aguardando o cartão virar...",
    far: "Falta pouco para o limite aumentar...",
    medium: "O banco está processando...",
    close: "A Samara autorizou a compra!",
    veryClose: "Cartão prestes a virar!",
    final: "VIROU! COMPRA LIBERADA!"
};

function updateDynamicPhrase(hoursLeft) {
    if (!dynamicPhrase) return;
    
    let newPhrase;
    
    if (hoursLeft > 24) {
        newPhrase = phrases.veryFar;
    } else if (hoursLeft > 6) {
        newPhrase = phrases.far;
    } else if (hoursLeft > 1) {
        newPhrase = phrases.close;
    } else if (hoursLeft > 0.166) { // 10 minutos
        newPhrase = phrases.veryClose;
    } else {
        newPhrase = phrases.final;
    }
    
    if (dynamicPhrase.textContent !== newPhrase) {
        dynamicPhrase.style.animation = 'none';
        setTimeout(() => {
            dynamicPhrase.textContent = newPhrase;
            dynamicPhrase.style.animation = 'phraseGlow 2s ease-in-out infinite';
        }, 10);
    }
}

// ============================
// COFRE DO TESOURO (PROGRESSO)
// ============================

function updateProgress(percentage) {
    if (!progressFill) return;
    
    progressFill.style.width = percentage + '%';
    const progressText = progressFill.querySelector('.progress-text');
    if (progressText) {
        progressText.textContent = Math.round(percentage) + '%';
    }
    
    // Se completo, explodir cofre
    if (percentage >= 100) {
        const chest = document.querySelector('.treasure-chest');
        if (chest && !chest.classList.contains('explode')) {
            chest.classList.add('explode');
            createCoinExplosion();
        }
    }
}

function createCoinExplosion() {
    const chest = document.querySelector('.treasure-chest');
    if (!chest) return;
    
    const rect = chest.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    for (let i = 0; i < 30; i++) {
        setTimeout(() => {
            const coin = document.createElement('div');
            coin.textContent = '💰';
            coin.style.position = 'fixed';
            coin.style.left = centerX + 'px';
            coin.style.top = centerY + 'px';
            coin.style.fontSize = '2rem';
            coin.style.zIndex = '999';
            coin.style.pointerEvents = 'none';
            
            const angle = (Math.PI * 2 * i) / 30;
            const velocity = 100 + Math.random() * 100;
            const vx = Math.cos(angle) * velocity;
            const vy = Math.sin(angle) * velocity - 50;
            
            document.body.appendChild(coin);
            
            let posX = centerX;
            let posY = centerY;
            let velocityY = vy;
            let opacity = 1;
            
            const animate = () => {
                posX += vx * 0.016;
                posY += velocityY * 0.016;
                velocityY += 500 * 0.016; // gravidade
                opacity -= 0.01;
                
                coin.style.left = posX + 'px';
                coin.style.top = posY + 'px';
                coin.style.opacity = opacity;
                
                if (opacity > 0 && posY < window.innerHeight + 100) {
                    requestAnimationFrame(animate);
                } else {
                    coin.remove();
                }
            };
            
            animate();
        }, i * 20);
    }
}

// ============================
// CLIMA DINÂMICO
// ============================

function updateWeather(hoursLeft) {
    const body = document.body;
    const oceanScene = document.querySelector('.ocean-scene');
    
    if (hoursLeft < 1) {
        // Tempo tempestuoso
        if (!oceanScene.classList.contains('stormy')) {
            oceanScene.classList.add('stormy');
        }
        
        // Relâmpagos ocasionais
        if (Math.random() < 0.02) { // 2% chance por atualização
            createLightning();
        }
    }
}

function createLightning() {
    const flash = document.createElement('div');
    flash.className = 'lightning-flash';
    document.body.appendChild(flash);
    
    // Som de trovão
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    oscillator.frequency.setValueAtTime(50, audioContext.currentTime);
    gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 1);
    
    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 1);
    
    setTimeout(() => flash.remove(), 300);
}

// ============================
// CONTAGEM REGRESSIVA
// ============================

let debugCounter = 0; // Para controlar frequência do log

function updateCountdown() {
    const now = new Date();
    const difference = TARGET_DATE - now;
    
    // Verificar se chegou atrasado (mais de 1 hora depois)
    if (difference < -3600000) { // -1 hora em ms
        showLateArrival();
        return;
    }
    
    if (difference <= 0) {
        // LIBEROU!
        showCelebration();
        return;
    }
    
    // Calcular tempo restante
    const days = Math.floor(difference / (1000 * 60 * 60 * 24));
    const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((difference % (1000 * 60)) / 1000);
    
    // Atualizar display (com zero à esquerda)
    daysEl.textContent = String(days).padStart(2, '0');
    hoursEl.textContent = String(hours).padStart(2, '0');
    minutesEl.textContent = String(minutes).padStart(2, '0');
    secondsEl.textContent = String(seconds).padStart(2, '0');
    
    // Calcular horas totais restantes
    const totalHoursLeft = difference / (1000 * 60 * 60);
    
    // Atualizar frase dinâmica
    updateDynamicPhrase(totalHoursLeft);
    
    // Atualizar progresso do cofre (0-100%)
    // Progresso baseado no tempo decorrido (100% quando chegar na hora)
    // Começa do dia 13/02 às 00:00 até 14/02 às 00:00 (24 horas)
    const startDate = new Date('2026-02-13T00:00:00-03:00'); // 13 de fevereiro à meia-noite
    const totalTime = TARGET_DATE.getTime() - startDate.getTime(); // 24 horas em ms
    const elapsed = now.getTime() - startDate.getTime();
    const progress = Math.min(100, Math.max(0, (elapsed / totalTime) * 100));
    
    // Debug do progresso (a cada 10 segundos)
    debugCounter++;
    if (debugCounter >= 10) {
        console.log('📊 Progresso do Cofre:');
        console.log('  Início: 13/02/2026 00:00');
        console.log('  Fim: 14/02/2026 00:00');
        console.log('  Tempo total (horas):', (totalTime / (1000 * 60 * 60)).toFixed(2));
        console.log('  Tempo decorrido (horas):', (elapsed / (1000 * 60 * 60)).toFixed(2));
        console.log('  Progresso: ' + progress.toFixed(2) + '%');
        debugCounter = 0;
    }
    
    updateProgress(progress);
    
    // Atualizar clima
    updateWeather(totalHoursLeft);
    
    // Verificar conquistas
    checkAchievements(totalHoursLeft);
}

// Atualizar a cada segundo
setInterval(updateCountdown, 1000);
updateCountdown(); // Executar imediatamente

// ============================
// CELEBRAÇÃO
// ============================

let celebrationShown = false;

function showCelebration() {
    if (celebrationShown) return;
    celebrationShown = true;
    
    // Marcar conquista final
    unlockAchievement('witness', 'Testemunhou a Virada', 'Estava presente no momento exato');
    
    // Amanhecer
    document.body.classList.add('dawn');
    
    // Adicionar efeito de flash + tremor
    document.body.style.animation = 'flash 0.5s ease-out';
    createEarthquake();
    
    setTimeout(() => {
        // Esconder contador
        countdownContainer.style.transition = 'all 1s ease-out';
        countdownContainer.style.opacity = '0';
        countdownContainer.style.transform = 'scale(0.8)';
        
        setTimeout(() => {
            countdownContainer.classList.add('hidden');
            
            // Mostrar celebração
            celebrationContainer.classList.remove('hidden');
            setTimeout(() => {
                celebrationContainer.classList.add('show');
            }, 50);
            
            // Criar confetes
            createConfetti();
            
            // Tocar som de canhão
            if (!oceanAudio.muted) {
                playCannonSound();
            }
            
            // Música épica (aumentar volume)
            oceanAudio.volume = 0.5;
        }, 1000);
    }, 500);
}

function createEarthquake() {
    let intensity = 10;
    let duration = 0;
    const maxDuration = 1000; // 1 segundo
    
    const shake = () => {
        if (duration >= maxDuration) {
            document.body.style.transform = '';
            return;
        }
        
        const x = (Math.random() - 0.5) * intensity;
        const y = (Math.random() - 0.5) * intensity;
        document.body.style.transform = `translate(${x}px, ${y}px)`;
        
        duration += 16;
        intensity *= 0.95; // Diminuir intensidade
        
        requestAnimationFrame(shake);
    };
    
    shake();
}

// ============================
// CHEGOU ATRASADO
// ============================

let lateArrivalShown = false;

function showLateArrival() {
    if (lateArrivalShown) return;
    lateArrivalShown = true;
    
    // Amanhecer
    document.body.classList.add('dawn');
    
    // Esconder contador
    countdownContainer.classList.add('hidden');
    
    // Mostrar mensagem de atrasado
    lateArrivalContainer.classList.remove('hidden');
    setTimeout(() => {
        lateArrivalContainer.classList.add('show');
    }, 100);
}

// ============================
// SISTEMA DE CONQUISTAS (JÁ MOVIDO PARA CIMA)
// ============================

// Animação de flash
const flashStyle = document.createElement('style');
flashStyle.textContent = `
    @keyframes flash {
        0% { filter: brightness(1); }
        50% { filter: brightness(3); }
        100% { filter: brightness(1); }
    }
`;
document.head.appendChild(flashStyle);

// Criar confetes
function createConfetti() {
    const colors = ['#ffd700', '#ff6b6b', '#4ecdc4', '#45b7d1', '#f9ca24', '#ff6348'];
    const confettiCount = 100;
    
    for (let i = 0; i < confettiCount; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.className = 'confetti';
            confetti.style.left = Math.random() * 100 + '%';
            confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.animationDelay = Math.random() * 0.5 + 's';
            confetti.style.animationDuration = (Math.random() * 2 + 2) + 's';
            
            document.body.appendChild(confetti);
            
            // Remover após animação
            setTimeout(() => {
                confetti.remove();
            }, 4000);
        }, i * 30);
    }
}

// Som de canhão (usando Web Audio API para criar um som sintético)
function playCannonSound() {
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    
    // Criar um som de explosão
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    // Configurar som grave (canhão)
    oscillator.frequency.setValueAtTime(100, audioContext.currentTime);
    oscillator.frequency.exponentialRampToValueAtTime(50, audioContext.currentTime + 0.5);
    
    // Envelope de volume
    gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);
    
    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.5);
}

// ============================
// CONTROLES DE ÁUDIO
// ============================

let isMuted = true;

if (muteBtn) {
    muteBtn.addEventListener('click', () => {
    isMuted = !isMuted;
    
    if (isMuted) {
        oceanAudio.pause();
        oceanAudio.muted = true;
        muteBtn.textContent = '🔇';
        muteBtn.classList.add('muted');
    } else {
        oceanAudio.muted = false;
        oceanAudio.play().catch(err => {
            console.log('Não foi possível reproduzir o áudio:', err);
        });
        muteBtn.textContent = '🔊';
        muteBtn.classList.remove('muted');
    }
    });
}

// Tentar reproduzir áudio ao carregar (alguns navegadores bloqueiam autoplay)
window.addEventListener('load', () => {
    // Não inicia automaticamente para respeitar políticas de autoplay dos navegadores
    oceanAudio.volume = 0.3;
});

// ============================
// INTERAÇÕES - MAPA DO TESOURO
// ============================

if (mapBtn) {
    mapBtn.addEventListener('click', () => {
        mapModal.classList.remove('hidden');
        
        // Desbloquear conquista
        unlockAchievement('explorer', 'Cartógrafo', 'Abriu o mapa do tesouro');
        
        // Se já liberou, mostrar botão de compra
        if (celebrationShown || lateArrivalShown) {
            mapBuyButton.classList.remove('hidden');
        }
    });
}

if (closeMapBtn) {
    closeMapBtn.addEventListener('click', () => {
        mapModal.classList.add('hidden');
    });
}

// Fechar mapa clicando fora
if (mapModal) {
    mapModal.addEventListener('click', (e) => {
        if (e.target === mapModal) {
            mapModal.classList.add('hidden');
        }
    });
}

// ============================
// INTERAÇÕES - NAVIO CLICÁVEL
// ============================

const captainPhrases = [
    "Aguardando o cartão da Samara virar...",
    "O banco ainda não liberou.",
    "Esperando a Imediata Samara autorizar.",
    "Paciência, marinheiro. O cartão vira amanhã.",
    "O tesouro está trancado até o cartão virar.",
    "Sem saldo, sem grogue.",
    "A fatura fecha à meia-noite!",
    "Preparem-se... o limite vai aumentar!"
];

if (mainShip) {
    mainShip.addEventListener('click', () => {
        // Desbloquear conquista
        if (!achievements.captain.unlocked) {
            unlockAchievement('captain', 'Conversa com Capitão', 'Clicou no navio');
        }
        
        // Mostrar fala aleatória
        const phrase = captainPhrases[Math.floor(Math.random() * captainPhrases.length)];
        showCaptainSpeech(phrase);
    });
}

function showCaptainSpeech(text) {
    if (!captainSpeech) return;
    
    const bubble = captainSpeech.querySelector('.speech-bubble');
    bubble.textContent = text;
    
    captainSpeech.classList.remove('hidden');
    
    // Esconder depois de 3 segundos
    setTimeout(() => {
        captainSpeech.classList.add('hidden');
    }, 3000);
}

// ============================
// INTERAÇÃO COM MOUSE (PARALLAX)
// ============================

let mouseX = 0.5;
let mouseY = 0.5;

document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX / window.innerWidth;
    mouseY = e.clientY / window.innerHeight;
    
    updateParallax();
});

function updateParallax() {
    // Mover lua levemente
    const moon = document.querySelector('.moon');
    const moonReflection = document.querySelector('.moon-reflection');
    
    if (moon) {
        moon.style.transform = `translate(${mouseX * 20}px, ${mouseY * 20}px)`;
    }
    
    if (moonReflection) {
        moonReflection.style.transform = `translate(${mouseX * 15}px, ${mouseY * 10}px)`;
    }
    
    // Mover navios com parallax (balançando com mouse)
    const ships = document.querySelectorAll('.ship');
    ships.forEach((ship, index) => {
        const speed = (index + 1) * 5;
        const tilt = (mouseX - 0.5) * 10; // Inclinar baseado no mouse
        ship.style.transform = `translate(${mouseX * speed}px, ${mouseY * speed * 0.5}px) rotate(${tilt}deg)`;
    });
}

// ============================
// GIROSCÓPIO MOBILE + MELHORIAS
// ============================

// Detectar se é mobile
const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);

// Pedir permissão para giroscópio no iOS 13+
if (isMobile && typeof DeviceOrientationEvent !== 'undefined' && typeof DeviceOrientationEvent.requestPermission === 'function') {
    // iOS 13+ requer permissão
    document.addEventListener('click', () => {
        DeviceOrientationEvent.requestPermission()
            .then(permissionState => {
                if (permissionState === 'granted') {
                    enableGyroscope();
                    console.log('🎮 Giroscópio ativado!');
                }
            })
            .catch(console.error);
    }, { once: true });
} else if (isMobile && window.DeviceOrientationEvent) {
    // Android e iOS antigo
    enableGyroscope();
}

function enableGyroscope() {
    window.addEventListener('deviceorientation', (e) => {
        // Beta: inclinação frente/trás (-180 a 180)
        // Gamma: inclinação esquerda/direita (-90 a 90)
        
        const beta = e.beta || 0;
        const gamma = e.gamma || 0;
        
        // Normalizar para 0-1
        mouseX = (gamma + 90) / 180;
        mouseY = (beta + 90) / 180;
        
        // Limitar valores
        mouseX = Math.max(0, Math.min(1, mouseX));
        mouseY = Math.max(0, Math.min(1, mouseY));
        
        updateParallax();
    });
}

// Melhorar scroll em mobile
if (isMobile) {
    // Prevenir zoom ao dar double tap em botões
    document.querySelectorAll('button, a').forEach(el => {
        el.addEventListener('touchend', (e) => {
            e.preventDefault();
            el.click();
        });
    });
    
    // Mostrar dica de giroscópio
    setTimeout(() => {
        const hint = document.createElement('div');
        hint.style.cssText = `
            position: fixed;
            bottom: 90px;
            left: 50%;
            transform: translateX(-50%);
            background: rgba(255, 215, 0, 0.95);
            padding: 12px 20px;
            border-radius: 20px;
            color: #000;
            font-weight: bold;
            font-size: 0.9rem;
            z-index: 9999;
            animation: fadeInOut 4s ease-in-out forwards;
            text-align: center;
            border: 2px solid #fff;
            box-shadow: 0 5px 15px rgba(0, 0, 0, 0.5);
        `;
        hint.textContent = '📱 Incline seu celular!';
        
        const fadeAnim = document.createElement('style');
        fadeAnim.textContent = `
            @keyframes fadeInOut {
                0% { opacity: 0; transform: translateX(-50%) translateY(20px); }
                20%, 80% { opacity: 1; transform: translateX(-50%) translateY(0); }
                100% { opacity: 0; transform: translateX(-50%) translateY(-20px); }
            }
        `;
        document.head.appendChild(fadeAnim);
        document.body.appendChild(hint);
        
        setTimeout(() => {
            hint.remove();
            fadeAnim.remove();
        }, 4000);
    }, 2000);
}

// ============================
// EASTER EGG: CLICK NO TÍTULO
// ============================

const title = document.querySelector('.title');
if (title) {
    title.addEventListener('click', () => {
        title.style.animation = 'none';
        setTimeout(() => {
            title.style.animation = 'titleGlow 2s ease-in-out infinite, spin 1s ease-out';
        }, 10);
        
        // Som de sino
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        oscillator.frequency.setValueAtTime(800, audioContext.currentTime);
        gainNode.gain.setValueAtTime(0.2, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);
        
        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + 0.5);
    });
}

// Animação de rotação para o easter egg
const spinStyle = document.createElement('style');
spinStyle.textContent = `
    @keyframes spin {
        0% { transform: rotate(0deg) scale(1); }
        25% { transform: rotate(90deg) scale(1.1); }
        50% { transform: rotate(180deg) scale(1); }
        75% { transform: rotate(270deg) scale(1.1); }
        100% { transform: rotate(360deg) scale(1); }
    }
`;
document.head.appendChild(spinStyle);

// ============================
// LOG DE DEBUG
// ============================

console.log(`%c🏴‍☠️ Sea of Thieves - A VIRADA DA MARÉ`, 'font-size: 24px; color: #ffd700; font-weight: bold; text-shadow: 2px 2px 4px #000;');
console.log(`%c⚓ Data alvo: ${TARGET_DATE.toLocaleString('pt-BR', { timeZone: 'America/Fortaleza' })}`, 'font-size: 14px; color: #b8d4e8;');
console.log(`%c🌊 Timezone: America/Fortaleza (UTC-3)`, 'font-size: 14px; color: #b8d4e8;');
console.log(`%c🏆 Conquistas carregadas`, 'font-size: 14px; color: #ffd700;');

// Detectar dispositivo
if (isMobile) {
    console.log(`%c📱 Modo Mobile Ativado`, 'font-size: 14px; color: #4ecdc4; font-weight: bold;');
    console.log(`%c🎮 Incline seu celular para ver o parallax!`, 'font-size: 12px; color: #4ecdc4;');
} else {
    console.log(`%c🖥️ Modo Desktop`, 'font-size: 14px; color: #4ecdc4;');
    console.log(`%c🖱️ Mova o mouse para ver o parallax!`, 'font-size: 12px; color: #4ecdc4;');
}

console.log(`%c💳 Aguardando o cartão da Samara virar...`, 'font-size: 14px; color: #ff6b6b; font-style: italic;');

// Deixar a data alvo acessível globalmente para debug
window.TARGET_DATE = TARGET_DATE;
window.achievements = achievements;
window.isMobile = isMobile;

console.log('%cDica: Use window.achievements para ver suas conquistas!', 'font-size: 12px; color: #888; font-style: italic;');
