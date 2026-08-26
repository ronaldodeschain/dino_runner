const defaultConfig = {
    game_title: 'Work Runner Educacional'
};

let config = { ...defaultConfig };

const quizBanks = {
    classic: [
        {
            q: "O que é CLT?",
            o: ["Consolidação das Leis do Trabalho", "Código Local de Trabalho", "Cadastro Livre Técnico", "Comissão Legal de Treinamento"],
            a: 0,
            exp: "CLT significa Consolidação das Leis do Trabalho."
        },
        {
            q: "Para que serve o currículo?",
            o: ["Apresentar formação e experiências", "Substituir contrato", "Registrar ponto", "Pagar salário"],
            a: 0,
            exp: "O currículo resume sua trajetória educacional e profissional."
        },
        {
            q: "O que é networking?",
            o: ["Rede de contatos profissionais", "Rede de internet", "Tipo de currículo", "Folha salarial"],
            a: 0,
            exp: "Networking é a construção de contatos profissionais."
        },
        {
            q: "O que significa FGTS?",
            o: ["Fundo Geral Técnico Social", "Fundo de Garantia do Tempo de Serviço", "Ficha Geral do Trabalhador", "Fundo de Gestão Salarial"],
            a: 1,
            exp: "FGTS é o Fundo de Garantia do Tempo de Serviço."
        },
        {
            q: "Qual atitude é adequada em entrevista?",
            o: ["Chegar atrasado", "Demonstrar preparo", "Ignorar perguntas", "Falar mal de empregos anteriores"],
            a: 1,
            exp: "Preparação e respeito são atitudes importantes."
        }
    ],

    student: [
        {
            q: "Qual atitude ajuda no primeiro emprego?",
            o: ["Pontualidade e vontade de aprender", "Faltar sem avisar", "Ignorar orientações", "Evitar perguntas"],
            a: 0,
            exp: "Pontualidade e interesse são essenciais no início da carreira."
        },
        {
            q: "O jovem aprendiz deve conciliar trabalho com:",
            o: ["Estudo e formação", "Apenas lazer", "Duplo emprego obrigatório", "Atividades sem orientação"],
            a: 0,
            exp: "O jovem aprendiz combina formação teórica e prática."
        },
        {
            q: "Em caso de dúvida no trabalho, o melhor é:",
            o: ["Perguntar com respeito", "Fingir que entendeu", "Abandonar a tarefa", "Culpar colegas"],
            a: 0,
            exp: "Pedir orientação demonstra responsabilidade."
        },
        {
            q: "Qual comportamento mostra responsabilidade?",
            o: ["Cumprir horários", "Usar celular sempre", "Não avisar faltas", "Ignorar regras"],
            a: 0,
            exp: "Cumprir horários e avisar imprevistos mostra responsabilidade."
        },
        {
            q: "O estágio serve principalmente para:",
            o: ["Aprendizagem prática", "Substituir funcionário", "Evitar estudos", "Garantir cargo vitalício"],
            a: 0,
            exp: "O estágio aproxima o estudante da prática profissional."
        }
    ],

    tech: [
        {
            q: "Qual é uma boa prática de segurança digital?",
            o: ["Usar senhas fortes", "Compartilhar senha", "Clicar em links suspeitos", "Ignorar atualizações"],
            a: 0,
            exp: "Senhas fortes ajudam a proteger informações."
        },
        {
            q: "No trabalho remoto, é importante:",
            o: ["Comunicação clara e organização", "Sumir durante o expediente", "Evitar reuniões", "Não registrar entregas"],
            a: 0,
            exp: "Comunicação e organização são essenciais no ambiente digital."
        },
        {
            q: "O uso ético da tecnologia significa:",
            o: ["Respeitar dados e pessoas", "Copiar tudo sem citar", "Espalhar boatos", "Usar sistemas sem autorização"],
            a: 0,
            exp: "Ética digital envolve responsabilidade e respeito."
        },
        {
            q: "Uma ferramenta digital de produtividade serve para:",
            o: ["Organizar tarefas", "Aumentar distrações", "Substituir todo diálogo", "Ocultar erros"],
            a: 0,
            exp: "Ferramentas digitais ajudam na organização e colaboração."
        },
        {
            q: "Ao receber um e-mail suspeito, o correto é:",
            o: ["Verificar antes de clicar", "Baixar anexos", "Enviar para todos", "Informar senhas"],
            a: 0,
            exp: "Verificar links e remetentes evita golpes."
        }
    ],

    leader: [
        {
            q: "O que é liderança colaborativa?",
            o: ["Orientar e ouvir a equipe", "Mandar sem dialogar", "Ignorar conflitos", "Centralizar tudo"],
            a: 0,
            exp: "Liderança colaborativa envolve escuta, orientação e confiança."
        },
        {
            q: "Feedback deve ser:",
            o: ["Claro, respeitoso e construtivo", "Humilhante", "Sempre público", "Sem exemplos"],
            a: 0,
            exp: "Feedback construtivo ajuda no desenvolvimento."
        },
        {
            q: "Um bom líder diante de conflito deve:",
            o: ["Escutar e mediar", "Escolher culpados rapidamente", "Ignorar", "Aumentar a tensão"],
            a: 0,
            exp: "Mediar conflitos exige escuta e equilíbrio."
        },
        {
            q: "Tomada de decisão responsável considera:",
            o: ["Dados, pessoas e consequências", "Impulso", "Preferências pessoais apenas", "Pressa sempre"],
            a: 0,
            exp: "Decisões responsáveis avaliam contexto e impactos."
        },
        {
            q: "Delegar significa:",
            o: ["Distribuir responsabilidades com orientação", "Abandonar a equipe", "Transferir culpa", "Evitar acompanhar"],
            a: 0,
            exp: "Delegar envolve confiar, orientar e acompanhar."
        }
    ]
};

const characterLabels = {
    classic: 'Clássico - Mundo do trabalho',
    student: 'Estudante - Primeiro emprego',
    tech: 'Tech - Tecnologia e carreira',
    leader: 'Líder - Liderança e equipe'
};

const rankDescriptions = {
    '🎓 Jovem Aprendiz': {
        hours: '4 a 6 horas/dia',
        education: 'Estar estudando ou já ter concluído o Ensino Médio',
        salary: 'Remuneração proporcional',
        mission: 'Aprender, observar, cumprir horários e desenvolver postura profissional.'
    },
    '👨‍💼 Estagiário': {
        hours: '4 a 6 horas/dia',
        education: 'Estar cursando formação compatível',
        salary: 'Bolsa-auxílio variável',
        mission: 'Aplicar conhecimentos e ganhar experiência prática.'
    },
    '💼 Analista Júnior': {
        hours: '8 horas/dia',
        education: 'Formação técnica ou superior desejável',
        salary: 'R$ 2.500,00 aproximado',
        mission: 'Executar tarefas com autonomia inicial e aprender processos.'
    },
    '📈 Analista Pleno': {
        hours: '8 horas/dia',
        education: 'Formação e experiência',
        salary: 'R$ 4.000,00 aproximado',
        mission: 'Resolver problemas, propor melhorias e apoiar decisões.'
    },
    '🎯 Gerente': {
        hours: 'Jornada com maior flexibilidade',
        education: 'Formação, liderança e cursos específicos',
        salary: 'R$ 6.500,00 aproximado',
        mission: 'Liderar pessoas, acompanhar resultados e tomar decisões.'
    },
    '👔 Diretor': {
        hours: 'Alta disponibilidade',
        education: 'Especialização, MBA ou experiência robusta',
        salary: 'R$ 10.000,00+ aproximado',
        mission: 'Definir diretrizes, conectar áreas e orientar crescimento.'
    },
    '🏆 CEO': {
        hours: 'Indefinida',
        education: 'Experiência comprovada, visão estratégica e liderança',
        salary: 'Variável',
        mission: 'Conduzir a organização com visão, estratégia e responsabilidade.'
    }
};

const ranks = [
    {
        dist: 0,
        title: '🎓 Jovem Aprendiz',
        emoji: '🎓',
        phase: 'Aprendizagem',
        glow: 'radial-gradient(circle at 20% 30%, rgba(34,197,94,.22), transparent 35%)',
        mission: { type: 'collectCertificate', target: 2, label: 'Colete 2 certificados', bonus: 180 }
    },
    {
        dist: 900,
        title: '👨‍💼 Estagiário',
        emoji: '👨‍💼',
        phase: 'Experiência Prática',
        glow: 'radial-gradient(circle at 70% 30%, rgba(59,130,246,.22), transparent 35%)',
        mission: { type: 'correctQuiz', target: 2, label: 'Acerte 2 quizzes', bonus: 220 }
    },
    {
        dist: 1800,
        title: '💼 Analista Júnior',
        emoji: '💼',
        phase: 'Primeiras Entregas',
        glow: 'radial-gradient(circle at 40% 20%, rgba(168,85,247,.20), transparent 35%)',
        mission: { type: 'distanceRank', target: 700, label: 'Percorra 700m nesta fase', bonus: 260 }
    },
    {
        dist: 2900,
        title: '📈 Analista Pleno',
        emoji: '📈',
        phase: 'Alta Performance',
        glow: 'radial-gradient(circle at 80% 40%, rgba(14,165,233,.22), transparent 35%)',
        mission: { type: 'collectAny', target: 4, label: 'Colete 4 itens profissionais', bonus: 320 }
    },
    {
        dist: 4200,
        title: '🎯 Gerente',
        emoji: '🎯',
        phase: 'Liderança',
        glow: 'radial-gradient(circle at 35% 35%, rgba(245,158,11,.22), transparent 35%)',
        mission: { type: 'scoreRank', target: 900, label: 'Faça 900 pontos nesta fase', bonus: 380 }
    },
    {
        dist: 5600,
        title: '👔 Diretor',
        emoji: '👔',
        phase: 'Estratégia',
        glow: 'radial-gradient(circle at 65% 45%, rgba(244,63,94,.20), transparent 35%)',
        mission: { type: 'noHitDistance', target: 900, label: 'Percorra 900m sem perder vida', bonus: 480 }
    },
    {
        dist: 7200,
        title: '🏆 CEO',
        emoji: '🏆',
        phase: 'Desafio Final',
        glow: 'radial-gradient(circle at 50% 25%, rgba(250,204,21,.22), transparent 35%)',
        mission: { type: 'finalDistance', target: 1300, label: 'Complete a jornada final', bonus: 700 }
    }
];

const obstacleTypes = [
    { name: 'Relatório atrasado', emoji: '📄', h: 34, w: 34, bottom: 18, kind: 'low', color: 'bg-neutral-700', tip: 'pule' },
    { name: 'Café derramado', emoji: '☕', h: 30, w: 32, bottom: 18, kind: 'low', color: 'bg-amber-900/80', tip: 'pule' },
    { name: 'Reunião surpresa', emoji: '📊', h: 42, w: 36, bottom: 18, kind: 'low', color: 'bg-blue-900/80', tip: 'pule' },
    { name: 'Pilha de tarefas', emoji: '📚', h: 46, w: 38, bottom: 18, kind: 'low', color: 'bg-purple-900/80', tip: 'pule' },
    { name: 'E-mail urgente', emoji: '📧', h: 30, w: 44, bottom: 88, kind: 'high', color: 'bg-indigo-900/80', tip: 'abaixe' },
    { name: 'Prazo voando', emoji: '⏰', h: 32, w: 44, bottom: 94, kind: 'high', color: 'bg-red-900/80', tip: 'abaixe' }
];

const finalObstacleTypes = [
    { name: 'Crise estratégica', emoji: '🔥', h: 48, w: 42, bottom: 18, kind: 'low', color: 'bg-red-950/90', tip: 'pule' },
    { name: 'Conselho exigente', emoji: '🏢', h: 34, w: 48, bottom: 100, kind: 'high', color: 'bg-yellow-900/80', tip: 'abaixe' }
];

const collectibleTypes = [
    { name: 'Certificado', emoji: '📜', category: 'certificate', points: 95, color: 'bg-emerald-900/80' },
    { name: 'Networking', emoji: '🤝', category: 'network', points: 75, color: 'bg-sky-900/80' },
    { name: 'Café de energia', emoji: '☕', category: 'coffee', points: 50, color: 'bg-amber-900/80' },
    { name: 'Ideia inovadora', emoji: '💡', category: 'idea', points: 110, color: 'bg-yellow-900/80' }
];

const characters = {
    classic: { head: '#e5e5e5', body: '#a3a3a3', detail: '#525252', legs: '#737373' },
    student: { head: '#fde68a', body: '#2563eb', detail: '#111827', legs: '#1e3a8a' },
    tech: { head: '#d9f99d', body: '#16a34a', detail: '#052e16', legs: '#166534' },
    leader: { head: '#fbcfe8', body: '#a855f7', detail: '#3b0764', legs: '#6b21a8' }
};

const shopCatalog = [
    {
        id: 'life',
        title: '❤️ Vida extra',
        cost: 400,
        desc: 'Recupera +1 vida. Máximo de 5 vidas.',
        competitive: false
    },
    {
        id: 'shield',
        title: '🛡️ Certificado de Segurança',
        cost: 650,
        desc: 'Cria um escudo que bloqueia uma colisão.',
        competitive: false
    },
    {
        id: 'multiplier',
        title: '⚡ Certificado de Produtividade',
        cost: 700,
        desc: 'Dobra os pontos por 30 segundos.',
        competitive: false
    },
    {
        id: 'missionBoost',
        title: '📜 Certificado de Qualificação',
        cost: 500,
        desc: 'Acelera a missão atual, adicionando progresso relevante.',
        competitive: false
    },
    {
        id: 'badge',
        title: '🥇 Badge Competitivo',
        cost: 800,
        desc: 'Marca o jogador como destaque no ranking e no relatório.',
        competitive: true
    },
    {
        id: 'headstart',
        title: '🚀 Impulso de Carreira',
        cost: 900,
        desc: 'Adiciona +150m ao tempo de trabalho da fase atual.',
        competitive: true
    }
];

let gameState = 'start';

let score = 0;
let distance = 0;
let speed = 3.5;
let lastFrame = 0;
let animId = null;

let playerY = 0;
let playerVY = 0;
let isJumping = false;
let isDucking = false;

let obstacles = [];
let collectibles = [];

let playerRank = '🎓 Jovem Aprendiz';
let currentRankIndex = 0;
let playerName = '';
let lives = 3;
let maxLives = 5;
let invulnerableFrames = 0;

let obstacleTimer = 0;
let collectibleTimer = 180;
let nextQuizAt = 650;
let lastQuizIndex = -1;

let selectedCharacter = 'classic';
let audioEnabled = true;
let audioContext = null;

let missionCompleted = false;
let rankStartDistance = 0;
let rankStartScore = 0;
let rankCertificates = 0;
let rankCollectibles = 0;
let rankCorrectQuizzes = 0;
let rankJumps = 0;

let totalQuizzesAnswered = 0;
let totalCorrectQuizzes = 0;
let totalCertificatesCollected = 0;
let totalMissionsCompleted = 0;
let totalItemsCollected = 0;
let finalWasVictory = false;

let promotionCount = 0;
let promotionsSinceShop = 0;
let shieldCount = 0;
let multiplierFrames = 0;
let hasCompetitiveBadge = false;
let competitiveBenefits = [];
let shopHistory = [];

const victoryDistance = 8500;

const PLAYER_X = 48;
const PLAYER_W = 34;
const PLAYER_H = 46;
const PLAYER_DUCK_H = 24;
const PLAYER_BOTTOM = 18;

const player = document.getElementById('player');
const obstaclesEl = document.getElementById('obstacles');
const collectiblesEl = document.getElementById('collectibles');
const particlesEl = document.getElementById('particles');
const canvasEl = document.getElementById('canvas');

function byId(id) {
    return document.getElementById(id);
}

function clamp(value, min, max) {
    return Math.max(min, Math.min(max, value));
}

function escapeHTML(value) {
    return String(value)
        .replaceAll('&', '&amp;')
        .replaceAll('<', '&lt;')
        .replaceAll('>', '&gt;')
        .replaceAll('"', '&quot;')
        .replaceAll("'", '&#039;');
}

function setScrollMode(enabled) {
    document.body.style.overflowY = enabled ? 'auto' : 'hidden';
    document.body.style.overflowX = 'hidden';
}

function showScreen(screenId) {
    [
        'startScreen',
        'careerStartScreen',
        'gameArea',
        'gameOver',
        'educationReportScreen'
    ].forEach(id => byId(id).classList.add('hidden'));

    byId(screenId).classList.remove('hidden');

    const scrollScreens = [
        'startScreen',
        'careerStartScreen',
        'gameOver',
        'educationReportScreen'
    ];

    setScrollMode(scrollScreens.includes(screenId));
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function initAudio() {
    if (!audioContext) {
        audioContext = new (window.AudioContext || window.webkitAudioContext)();
    }
}

function playSound(type) {
    if (!audioEnabled) return;

    try {
        initAudio();

        const oscillator = audioContext.createOscillator();
        const gain = audioContext.createGain();

        const soundMap = {
            jump: { freq: 420, duration: .08, wave: 'square', volume: .045 },
            collect: { freq: 760, duration: .09, wave: 'sine', volume: .055 },
            hit: { freq: 120, duration: .16, wave: 'sawtooth', volume: .06 },
            quizRight: { freq: 880, duration: .18, wave: 'triangle', volume: .06 },
            quizWrong: { freq: 170, duration: .22, wave: 'sawtooth', volume: .055 },
            promotion: { freq: 980, duration: .24, wave: 'triangle', volume: .06 },
            mission: { freq: 1120, duration: .18, wave: 'sine', volume: .065 },
            shop: { freq: 660, duration: .2, wave: 'triangle', volume: .06 },
            buy: { freq: 1000, duration: .14, wave: 'sine', volume: .055 },
            victory: { freq: 1320, duration: .36, wave: 'triangle', volume: .07 }
        };

        const sound = soundMap[type] || soundMap.collect;

        oscillator.type = sound.wave;
        oscillator.frequency.value = sound.freq;

        gain.gain.setValueAtTime(sound.volume, audioContext.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + sound.duration);

        oscillator.connect(gain);
        gain.connect(audioContext.destination);

        oscillator.start();
        oscillator.stop(audioContext.currentTime + sound.duration);
    } catch (error) {
        console.warn('Som indisponível:', error);
    }
}

function renderPlayer() {
    const c = characters[selectedCharacter];

    player.innerHTML = `
        <svg viewBox="0 0 40 48" class="w-full h-full drop-shadow">
          <rect x="12" y="1" width="16" height="15" fill="${c.head}" rx="4"/>
          <rect x="10" y="17" width="20" height="21" fill="${c.body}" rx="3"/>
          <rect x="5" y="19" width="6" height="14" fill="${c.head}" rx="2"/>
          <rect x="29" y="19" width="6" height="14" fill="${c.head}" rx="2"/>
          <rect x="12" y="39" width="7" height="9" fill="${c.legs}"/>
          <rect x="22" y="39" width="7" height="9" fill="${c.legs}"/>
          <rect x="11" y="19" width="18" height="4" fill="${c.detail}"/>
          <rect x="15" y="6" width="2" height="2" fill="#111827"/>
          <rect x="23" y="6" width="2" height="2" fill="#111827"/>
        </svg>
      `;
}

function formatDate(iso) {
    try {
        return new Date(iso).toLocaleDateString('pt-BR');
    } catch {
        return '-';
    }
}

function getLeaderboard() {
    const raw = localStorage.getItem('workRunnerEducationV2Leaderboard');
    if (!raw) return [];

    try {
        const data = JSON.parse(raw);
        return Array.isArray(data) ? data : [];
    } catch {
        return [];
    }
}

function saveLeaderboard(entry) {
    const data = getLeaderboard();

    data.push(entry);

    data.sort((a, b) => {
        if ((b.score || 0) !== (a.score || 0)) return (b.score || 0) - (a.score || 0);
        return (b.distance || 0) - (a.distance || 0);
    });

    localStorage.setItem('workRunnerEducationV2Leaderboard', JSON.stringify(data.slice(0, 10)));
}

function renderLeaderboard() {
    const lb = byId('leaderboard');
    const data = getLeaderboard().slice(0, 5);

    if (!data.length) {
        lb.innerHTML = '<p class="text-neutral-500">Ainda não há pontuações salvas.</p>';
        return;
    }

    lb.innerHTML = data.map((item, index) => `
        <div class="flex justify-between gap-3 bg-neutral-950 border border-neutral-700 rounded-lg p-3">
          <div>
            <strong>${index + 1}. ${escapeHTML(item.player_name || 'Anônimo')}</strong>
            <p class="text-neutral-500 mt-1">${escapeHTML(item.rank || '-')} • ${formatDate(item.date)}</p>
            ${item.badge ? '<p class="text-yellow-300 mt-1">🥇 Badge competitivo</p>' : ''}
          </div>
          <div class="text-right">
            <strong>${Number(item.score || 0)} pts</strong>
            <p class="text-neutral-500 mt-1">${Number(item.distance || 0)}m</p>
          </div>
        </div>
      `).join('');
}

function createFloatingText(text, x, y, colorClass = 'text-emerald-300') {
    const el = document.createElement('div');
    el.className = `absolute z-30 text-xs font-extrabold pointer-events-none fade-pop ${colorClass}`;
    el.style.left = x + 'px';
    el.style.bottom = y + 'px';
    el.textContent = text;
    particlesEl.appendChild(el);

    setTimeout(() => el.remove(), 850);
}

function resetRankMission() {
    missionCompleted = false;
    rankStartDistance = distance;
    rankStartScore = score;
    rankCertificates = 0;
    rankCollectibles = 0;
    rankCorrectQuizzes = 0;
    rankJumps = 0;
}

function currentRank() {
    return ranks[currentRankIndex];
}

function currentMission() {
    return currentRank().mission;
}

function getMissionProgress() {
    const mission = currentMission();

    if (mission.type === 'collectCertificate') return rankCertificates;
    if (mission.type === 'correctQuiz') return rankCorrectQuizzes;
    if (mission.type === 'distanceRank') return Math.floor(distance - rankStartDistance);
    if (mission.type === 'collectAny') return rankCollectibles;
    if (mission.type === 'scoreRank') return Math.floor(score - rankStartScore);
    if (mission.type === 'noHitDistance') return Math.floor(distance - rankStartDistance);
    if (mission.type === 'finalDistance') return Math.floor(distance - rankStartDistance);

    return 0;
}

function addMissionProgressFromShop() {
    const mission = currentMission();

    if (mission.type === 'collectCertificate') {
        rankCertificates += 1;
    } else if (mission.type === 'correctQuiz') {
        rankCorrectQuizzes += 1;
    } else if (mission.type === 'collectAny') {
        rankCollectibles += 2;
    } else if (mission.type === 'scoreRank') {
        score += 250;
    } else {
        distance += 180;
    }
}

function checkMissionCompletion() {
    if (missionCompleted) return;

    const mission = currentMission();
    const progress = getMissionProgress();

    if (progress >= mission.target) {
        missionCompleted = true;
        totalMissionsCompleted += 1;
        score += mission.bonus;

        playSound('mission');
        createFloatingText(`Missão concluída! +${mission.bonus}`, PLAYER_X + 30, PLAYER_BOTTOM + 85, 'text-yellow-300');
    }
}

function updateMissionHUD() {
    const mission = currentMission();
    const progress = Math.min(getMissionProgress(), mission.target);
    const percent = Math.floor((progress / mission.target) * 100);

    byId('missionEl').textContent = missionCompleted ? `✅ ${mission.label}` : mission.label;
    byId('missionProgressText').textContent = `${progress}/${mission.target}`;
    byId('missionBar').style.width = percent + '%';
    byId('missionBar').className = missionCompleted
        ? 'h-full bg-yellow-300 rounded-full'
        : 'h-full bg-emerald-400 rounded-full';
}

function updatePromotionRequirementsHUD() {
    const nextIndex = currentRankIndex + 1;

    if (nextIndex >= ranks.length) {
        byId('promotionRequirementEl').textContent = 'Cargo máximo alcançado';
        byId('promotionReadyEl').textContent = 'Final';
        byId('promotionBar').style.width = '100%';
        byId('promotionBar').className = 'h-full bg-yellow-300 rounded-full';
        return;
    }

    const nextRank = ranks[nextIndex];
    const distanceNeeded = nextRank.dist;
    const distanceProgress = clamp(distance / distanceNeeded, 0, 1);
    const missionProgress = missionCompleted ? 1 : 0;
    const totalProgress = Math.floor(((distanceProgress + missionProgress) / 2) * 100);

    const distanceOk = distance >= distanceNeeded;
    const missionOk = missionCompleted;

    byId('promotionRequirementEl').textContent =
        `${distanceOk ? '✅' : '⏳'} ${Math.floor(distance)}/${distanceNeeded}m + ${missionOk ? '✅' : '⏳'} missão`;

    byId('promotionReadyEl').textContent =
        distanceOk && missionOk ? 'Pronto!' : 'Em progresso';

    byId('promotionBar').style.width = totalProgress + '%';
    byId('promotionBar').className =
        distanceOk && missionOk
            ? 'h-full bg-yellow-300 rounded-full'
            : 'h-full bg-sky-400 rounded-full';
}

function updatePowersHUD() {
    const powers = [];

    if (shieldCount > 0) powers.push(`🛡️${shieldCount}`);
    if (multiplierFrames > 0) powers.push('⚡2x');
    if (hasCompetitiveBadge) powers.push('🥇');

    byId('powersEl').textContent = powers.length ? powers.join(' ') : 'Nenhum';
}

function updatePhaseVisuals() {
    const rank = currentRank();

    byId('phaseEl').textContent = rank.phase;
    byId('phaseGlow').style.background = rank.glow;

    if (rank.title === '🏆 CEO') {
        byId('bossWarning').classList.remove('hidden');
    } else {
        byId('bossWarning').classList.add('hidden');
    }
}

function startGame() {
    initAudio();

    playerName = byId('playerNameInput').value.trim() || 'Anônimo';

    showScreen('careerStartScreen');

    byId('playerWelcome').textContent = `Bem-vindo(a), ${playerName}!`;

    const desc = rankDescriptions['🎓 Jovem Aprendiz'];

    byId('careerDetails').innerHTML = `
        <div><strong>Personagem escolhido:</strong> ${characterLabels[selectedCharacter]}</div>
        <div><strong>Você começa como Jovem Aprendiz, desenvolvendo postura, responsabilidade e conhecimentos básicos.</strong></div>
        <div><strong>⏰ Jornada:</strong> ${desc.hours}</div>
        <div><strong>📚 Educação:</strong> ${desc.education}</div>
        <div><strong>💰 Remuneração:</strong> ${desc.salary}</div>
        <div><strong>🎯 Missão profissional:</strong> ${desc.mission}</div>
        <div class="text-yellow-300"><strong>Regra de promoção:</strong> alcançar tempo de trabalho + concluir missão da fase.</div>
      `;
}

function startActualGame() {
    showScreen('gameArea');

    score = 0;
    distance = 0;
    speed = 3.5;
    lastFrame = performance.now();

    playerY = 0;
    playerVY = 0;
    isJumping = false;
    isDucking = false;

    obstacles = [];
    collectibles = [];

    obstaclesEl.innerHTML = '';
    collectiblesEl.innerHTML = '';
    particlesEl.innerHTML = '';

    currentRankIndex = 0;
    playerRank = ranks[0].title;
    lives = 3;
    invulnerableFrames = 0;

    obstacleTimer = 20;
    collectibleTimer = 160;
    nextQuizAt = 650;
    lastQuizIndex = -1;

    totalQuizzesAnswered = 0;
    totalCorrectQuizzes = 0;
    totalCertificatesCollected = 0;
    totalMissionsCompleted = 0;
    totalItemsCollected = 0;
    finalWasVictory = false;

    promotionCount = 0;
    promotionsSinceShop = 0;
    shieldCount = 0;
    multiplierFrames = 0;
    hasCompetitiveBadge = false;
    competitiveBenefits = [];
    shopHistory = [];

    resetRankMission();

    byId('promotionModal').classList.add('hidden');
    byId('quizModal').classList.add('hidden');
    byId('shopModal').classList.add('hidden');
    byId('pauseOverlay').classList.add('hidden');

    renderPlayer();
    updatePhaseVisuals();
    updateHUD();

    gameState = 'playing';
    cancelAnimationFrame(animId);
    animId = requestAnimationFrame(loop);
}

function loop(ts) {
    if (gameState !== 'playing') return;

    const dt = Math.min((ts - lastFrame) / 16.667, 3);
    lastFrame = ts;

    distance += speed * dt * 0.12;

    const pointMultiplier = multiplierFrames > 0 ? 2 : 1;
    score += Math.floor(0.8 * dt * pointMultiplier);

    if (multiplierFrames > 0) {
        multiplierFrames -= dt;
    }

    speed = 3.5 + distance * 0.00092 + currentRankIndex * 0.18;
    speed = clamp(speed, 3.5, 9.4);

    if (invulnerableFrames > 0) {
        invulnerableFrames -= dt;
        player.style.opacity = Math.floor(invulnerableFrames / 6) % 2 === 0 ? '0.45' : '1';
    } else {
        player.style.opacity = '1';
    }

    updatePlayer(dt);
    updateSpawns(dt);
    updateObstacles(dt);
    updateCollectibles(dt);

    if (gameState !== 'playing') return;

    checkQuiz();
    checkMissionCompletion();
    checkPromotion();

    if (gameState !== 'playing') return;

    if (currentRankIndex === ranks.length - 1 && distance >= victoryDistance && missionCompleted) {
        victory();
        return;
    }

    updateHUD();

    animId = requestAnimationFrame(loop);
}

function updatePlayer(dt) {
    if (isJumping) {
        playerY += playerVY * dt;
        playerVY -= 0.58 * dt;

        if (playerY <= 0) {
            playerY = 0;
            playerVY = 0;
            isJumping = false;
        }
    }

    player.style.bottom = (PLAYER_BOTTOM + playerY) + 'px';
    player.style.height = isDucking ? PLAYER_DUCK_H + 'px' : PLAYER_H + 'px';
    player.style.transform = isDucking ? 'scaleX(1.15)' : 'scaleX(1)';
}

function updateSpawns(dt) {
    obstacleTimer -= dt;
    collectibleTimer -= dt;

    if (obstacleTimer <= 0) {
        spawnObstacle();
        const base = 84 - speed * 4.7 - currentRankIndex * 3;
        obstacleTimer = Math.random() * 34 + clamp(base, 35, 88);
    }

    if (collectibleTimer <= 0) {
        spawnCollectible();
        collectibleTimer = Math.random() * 210 + clamp(180 - currentRankIndex * 8, 120, 180);
    }
}

function spawnObstacle() {
    let pool = obstacleTypes;

    if (currentRankIndex === ranks.length - 1) {
        pool = obstacleTypes.concat(finalObstacleTypes);
    }

    const type = pool[Math.floor(Math.random() * pool.length)];

    const el = document.createElement('div');
    el.className = `absolute z-10 flex flex-col items-center justify-center ${type.color} border border-neutral-500 rounded-md text-[12px] text-neutral-100 shadow`;
    el.style.width = type.w + 'px';
    el.style.height = type.h + 'px';
    el.style.left = canvasEl.offsetWidth + 'px';
    el.style.bottom = type.bottom + 'px';
    el.title = `${type.name} - ${type.tip}`;
    el.innerHTML = `<span class="leading-none">${type.emoji}</span>`;

    obstaclesEl.appendChild(el);

    obstacles.push({
        x: canvasEl.offsetWidth,
        y: type.bottom,
        w: type.w,
        h: type.h,
        kind: type.kind,
        name: type.name,
        el
    });
}

function spawnCollectible() {
    const type = collectibleTypes[Math.floor(Math.random() * collectibleTypes.length)];
    const bottom = Math.random() > 0.5 ? 64 : 120;

    const el = document.createElement('div');
    el.className = `absolute z-10 flex items-center justify-center ${type.color} border border-neutral-500 rounded-full text-sm shadow`;
    el.style.width = '32px';
    el.style.height = '32px';
    el.style.left = canvasEl.offsetWidth + 'px';
    el.style.bottom = bottom + 'px';
    el.title = `${type.name}: +${type.points}`;
    el.textContent = type.emoji;

    collectiblesEl.appendChild(el);

    collectibles.push({
        x: canvasEl.offsetWidth,
        bottom,
        w: 32,
        h: 32,
        points: type.points,
        category: type.category,
        el
    });
}

function updateObstacles(dt) {
    for (let i = obstacles.length - 1; i >= 0; i--) {
        const ob = obstacles[i];

        ob.x -= speed * dt;
        ob.el.style.left = ob.x + 'px';

        if (ob.x < -90) {
            ob.el.remove();
            obstacles.splice(i, 1);
            continue;
        }

        if (invulnerableFrames <= 0 && checkCollision(ob)) {
            handleHit(ob, i);

            if (gameState !== 'playing') return;
        }
    }
}

function updateCollectibles(dt) {
    for (let i = collectibles.length - 1; i >= 0; i--) {
        const item = collectibles[i];

        item.x -= speed * dt;
        item.el.style.left = item.x + 'px';

        if (item.x < -80) {
            item.el.remove();
            collectibles.splice(i, 1);
            continue;
        }

        if (checkCollect(item)) {
            score += item.points * (multiplierFrames > 0 ? 2 : 1);
            rankCollectibles += 1;
            totalItemsCollected += 1;

            if (item.category === 'certificate') {
                rankCertificates += 1;
                totalCertificatesCollected += 1;
            }

            playSound('collect');
            createFloatingText(`+${item.points}`, item.x, item.bottom + 20, 'text-emerald-300');

            item.el.remove();
            collectibles.splice(i, 1);
        }
    }
}

function playerBox() {
    const h = isDucking ? PLAYER_DUCK_H : PLAYER_H;

    return {
        x: PLAYER_X,
        y: PLAYER_BOTTOM + playerY,
        w: PLAYER_W,
        h
    };
}

function boxesOverlap(a, b) {
    return (
        a.x < b.x + b.w &&
        a.x + a.w > b.x &&
        a.y < b.y + b.h &&
        a.y + a.h > b.y
    );
}

function checkCollision(ob) {
    const p = playerBox();

    const obstacleBox = {
        x: ob.x,
        y: ob.y,
        w: ob.w,
        h: ob.h
    };

    return boxesOverlap(p, obstacleBox);
}

function checkCollect(item) {
    const p = playerBox();

    const itemBox = {
        x: item.x,
        y: item.bottom,
        w: item.w,
        h: item.h
    };

    return boxesOverlap(p, itemBox);
}

function handleHit(ob, index) {
    ob.el.remove();
    obstacles.splice(index, 1);

    if (shieldCount > 0) {
        shieldCount -= 1;
        playSound('collect');
        createFloatingText('Escudo usado!', PLAYER_X + 10, PLAYER_BOTTOM + 70, 'text-sky-300');
        updateHUD();
        return;
    }

    lives -= 1;
    invulnerableFrames = 85;

    if (currentMission().type === 'noHitDistance') {
        rankStartDistance = distance;
    }

    playSound('hit');
    createFloatingText('-1 vida', PLAYER_X + 10, PLAYER_BOTTOM + 60, 'text-red-300');

    canvasEl.classList.add('shake');
    setTimeout(() => canvasEl.classList.remove('shake'), 450);

    if (lives <= 0) {
        gameOver(false);
    } else {
        updateHUD();
    }
}

function checkQuiz() {
    if (distance >= nextQuizAt) {
        nextQuizAt += 850;
        showQuiz();
    }
}

function getActiveQuizBank() {
    return quizBanks[selectedCharacter] || quizBanks.classic;
}

function showQuiz() {
    gameState = 'quiz';

    const bank = getActiveQuizBank();

    let index = Math.floor(Math.random() * bank.length);

    if (bank.length > 1 && index === lastQuizIndex) {
        index = (index + 1) % bank.length;
    }

    lastQuizIndex = index;

    const q = bank[index];

    byId('quizTitle').textContent = `📋 Quiz - ${characterLabels[selectedCharacter]}`;
    byId('quizQuestion').textContent = q.q;

    const optEl = byId('quizOptions');
    optEl.innerHTML = '';

    const fb = byId('quizFeedback');
    fb.classList.add('hidden');
    fb.textContent = '';

    q.o.forEach((option, i) => {
        const btn = document.createElement('button');
        btn.className = 'btn block w-full text-left p-3 bg-neutral-900 border border-neutral-700 hover:bg-neutral-800 rounded-xl text-sm text-neutral-100';
        btn.textContent = option;
        btn.onclick = () => answerQuiz(i === q.a, btn, optEl, q.exp);
        optEl.appendChild(btn);
    });

    byId('quizModal').classList.remove('hidden');
}

function answerQuiz(correct, btn, optEl, explanation) {
    totalQuizzesAnswered += 1;

    const fb = byId('quizFeedback');

    [...optEl.children].forEach(button => {
        button.disabled = true;
        button.classList.remove('hover:bg-neutral-800');
    });

    fb.classList.remove('hidden');

    if (correct) {
        totalCorrectQuizzes += 1;
        score += 90 * (multiplierFrames > 0 ? 2 : 1);
        rankCorrectQuizzes += 1;
        btn.classList.add('bg-emerald-950', 'border-emerald-500');
        fb.style.color = '#86efac';
        fb.textContent = `✅ Correto! +90 pontos. ${explanation}`;
        playSound('quizRight');
    } else {
        score = Math.max(0, score - 35);
        btn.classList.add('bg-red-950', 'border-red-500');
        fb.style.color = '#fca5a5';
        fb.textContent = `❌ Resposta incorreta. -35 pontos. ${explanation}`;
        playSound('quizWrong');
    }

    setTimeout(() => {
        byId('quizModal').classList.add('hidden');

        updateHUD();

        gameState = 'playing';
        lastFrame = performance.now();
        animId = requestAnimationFrame(loop);
    }, 2300);
}

function checkPromotion() {
    const nextIndex = currentRankIndex + 1;

    if (nextIndex >= ranks.length) return;

    const nextRank = ranks[nextIndex];

    const hasDistance = distance >= nextRank.dist;
    const hasMission = missionCompleted;

    if (hasDistance && hasMission) {
        currentRankIndex = nextIndex;
        playerRank = ranks[currentRankIndex].title;

        score += 170;
        promotionCount += 1;
        promotionsSinceShop += 1;

        resetRankMission();
        updatePhaseVisuals();

        showRankUp(ranks[currentRankIndex]);
    }
}

function showRankUp(newRank) {
    gameState = 'promotion';

    const desc = rankDescriptions[newRank.title];

    byId('promotionTitle').textContent = `${newRank.emoji} PROMOÇÃO! ${newRank.title}`;

    byId('promotionDetails').innerHTML = `
        <div><strong>🌟 Fase:</strong> ${newRank.phase}</div>
        <div><strong>⏰ Jornada:</strong> ${desc.hours}</div>
        <div><strong>📚 Educação:</strong> ${desc.education}</div>
        <div><strong>💰 Remuneração:</strong> ${desc.salary}</div>
        <div><strong>🎯 Missão profissional:</strong> ${desc.mission}</div>
        <div class="pt-2 text-emerald-300 font-bold">Bônus de promoção: +170 pontos</div>
        <div class="pt-1 text-yellow-300 font-bold">Nova missão: ${newRank.mission.label}</div>
        <div class="pt-1 text-sky-300 font-bold">Promoções acumuladas: ${promotionCount}</div>
      `;

    byId('promotionModal').classList.remove('hidden');
    playSound('promotion');
}

function continueAfterPromotion() {
    byId('promotionModal').classList.add('hidden');

    if (promotionsSinceShop >= 2) {
        promotionsSinceShop = 0;
        openShop();
        return;
    }

    resumePlaying();
}

function openShop() {
    gameState = 'shop';
    playSound('shop');

    byId('shopScoreEl').textContent = Math.floor(score);

    const container = byId('shopItems');

    container.innerHTML = shopCatalog.map(item => `
        <div class="bg-neutral-900 border border-neutral-700 rounded-xl p-4">
          <div class="flex items-start justify-between gap-3">
            <div>
              <h3 class="font-extrabold">${item.title}</h3>
              <p class="text-xs text-neutral-400 mt-2">${item.desc}</p>
              ${item.competitive ? '<p class="text-[10px] text-yellow-300 mt-2">Benefício competitivo futuro</p>' : ''}
            </div>
            <div class="text-right">
              <p class="text-yellow-300 font-bold">${item.cost} pts</p>
            </div>
          </div>
          <button
            class="shopBuyBtn btn mt-4 w-full bg-neutral-100 text-neutral-950 px-4 py-2 rounded-xl font-bold hover:bg-white"
            data-item="${item.id}"
          >
            COMPRAR
          </button>
        </div>
      `).join('');

    document.querySelectorAll('.shopBuyBtn').forEach(btn => {
        btn.onclick = () => buyShopItem(btn.dataset.item);
    });

    byId('shopModal').classList.remove('hidden');
}

function buyShopItem(itemId) {
    const item = shopCatalog.find(i => i.id === itemId);

    if (!item) return;

    if (score < item.cost) {
        alert('Você ainda não tem pontos suficientes.');
        return;
    }

    score -= item.cost;

    if (item.id === 'life') {
        if (lives >= maxLives) {
            score += item.cost;
            alert('Você já está com o máximo de vidas.');
            return;
        }
        lives += 1;
    }

    if (item.id === 'shield') {
        shieldCount += 1;
        totalCertificatesCollected += 1;
    }

    if (item.id === 'multiplier') {
        multiplierFrames += 1800;
        totalCertificatesCollected += 1;
    }

    if (item.id === 'missionBoost') {
        addMissionProgressFromShop();
        totalCertificatesCollected += 1;
    }

    if (item.id === 'badge') {
        hasCompetitiveBadge = true;
        if (!competitiveBenefits.includes('Badge Competitivo')) {
            competitiveBenefits.push('Badge Competitivo');
        }
    }

    if (item.id === 'headstart') {
        distance += 150;
        competitiveBenefits.push('Impulso de Carreira +150m');
    }

    shopHistory.push(`${item.title} (${item.cost} pts)`);
    playSound('buy');

    byId('shopScoreEl').textContent = Math.floor(score);
    updateHUD();
}

function closeShop() {
    byId('shopModal').classList.add('hidden');
    resumePlaying();
}

function resumePlaying() {
    gameState = 'playing';
    lastFrame = performance.now();
    animId = requestAnimationFrame(loop);
}

function updateHUD() {
    byId('scoreEl').textContent = Math.floor(score);
    byId('distEl').textContent = Math.floor(distance);
    byId('rankEl').textContent = playerRank;
    byId('livesEl').textContent = '❤️'.repeat(lives) + '🖤'.repeat(Math.max(0, maxLives - lives));
    updateMissionHUD();
    updatePromotionRequirementsHUD();
    updatePowersHUD();
}

function togglePause() {
    if (gameState === 'playing') {
        gameState = 'paused';
        byId('pauseOverlay').classList.remove('hidden');
        cancelAnimationFrame(animId);
        return;
    }

    if (gameState === 'paused') {
        byId('pauseOverlay').classList.add('hidden');
        resumePlaying();
    }
}

function gameOver(won) {
    gameState = won ? 'victory' : 'over';
    finalWasVictory = won;

    cancelAnimationFrame(animId);

    showScreen('gameOver');

    byId('achievementBox').classList.toggle('hidden', !won);
    byId('finalEmoji').textContent = won ? '🏆' : '🏁';
    byId('finalTitle').textContent = won ? 'VITÓRIA!' : 'FIM DE JOGO';
    byId('finalSubtitle').textContent = won
        ? 'Você completou a Jornada Profissional com tempo de trabalho e missões concluídas!'
        : 'Confira seu desempenho profissional.';

    byId('playerNameDisplay').textContent = playerName;
    byId('finalScore').textContent = Math.floor(score);
    byId('finalDist').textContent = Math.floor(distance);
    byId('finalRank').textContent = playerRank;

    saveLeaderboard({
        player_name: playerName,
        score: Math.floor(score),
        distance: Math.floor(distance),
        rank: playerRank,
        victory: won,
        badge: hasCompetitiveBadge,
        date: new Date().toISOString()
    });

    renderLeaderboard();
}

function victory() {
    score += 1000;
    playSound('victory');
    gameOver(true);
}

function restartGame() {
    startActualGame();
}

function backHome() {
    gameState = 'start';
    cancelAnimationFrame(animId);

    byId('playerNameInput').value = '';
    showScreen('startScreen');
}

function getCompetencies() {
    const competencies = [];

    competencies.push('Compreensão das etapas de uma trajetória profissional.');
    competencies.push('Gestão de objetivos: promoção por tempo de trabalho e missão concluída.');
    competencies.push('Tomada de decisão sob pressão.');
    competencies.push('Atenção, foco e coordenação motora.');

    if (selectedCharacter === 'classic') {
        competencies.push('Conhecimentos gerais sobre mundo do trabalho, CLT, currículo e empregabilidade.');
    }

    if (selectedCharacter === 'student') {
        competencies.push('Preparação para primeiro emprego, jovem aprendiz, estágio e postura inicial.');
    }

    if (selectedCharacter === 'tech') {
        competencies.push('Noções de segurança digital, ética tecnológica e produtividade online.');
    }

    if (selectedCharacter === 'leader') {
        competencies.push('Liderança, feedback, mediação de conflitos e tomada de decisão.');
    }

    if (totalCorrectQuizzes > 0) {
        competencies.push('Aprendizagem por meio de resolução de problemas e quizzes formativos.');
    }

    if (totalCertificatesCollected > 0) {
        competencies.push('Valorização da formação continuada e certificações profissionais.');
    }

    if (shopHistory.length > 0) {
        competencies.push('Planejamento estratégico de recursos e tomada de decisão econômica.');
    }

    if (finalWasVictory) {
        competencies.push('Persistência e conclusão de uma jornada de desenvolvimento profissional.');
    }

    return competencies;
}

function openEducationReport() {
    const accuracy = totalQuizzesAnswered > 0
        ? Math.round((totalCorrectQuizzes / totalQuizzesAnswered) * 100)
        : 0;

    byId('reportStudentName').textContent = playerName;
    byId('reportCharacter').textContent = characterLabels[selectedCharacter];
    byId('reportFinalRank').textContent = playerRank;
    byId('reportFinalScore').textContent = Math.floor(score);
    byId('reportFinalDistance').textContent = Math.floor(distance);

    byId('reportQuizzesAnswered').textContent = totalQuizzesAnswered;
    byId('reportCorrectQuizzes').textContent = totalCorrectQuizzes;
    byId('reportQuizAccuracy').textContent = `${accuracy}%`;

    byId('reportMissions').textContent = totalMissionsCompleted;
    byId('reportCertificates').textContent = totalCertificatesCollected;
    byId('reportItems').textContent = totalItemsCollected;

    byId('reportCompetitiveBenefits').textContent =
        competitiveBenefits.length ? competitiveBenefits.join(', ') : 'Nenhum';

    const competencies = getCompetencies();

    byId('competencyList').innerHTML = competencies
        .map(item => `<li>${escapeHTML(item)}</li>`)
        .join('');

    byId('shopHistoryList').innerHTML = shopHistory.length
        ? shopHistory.map(item => `<li>${escapeHTML(item)}</li>`).join('')
        : '<li>Nenhuma compra realizada na lojinha.</li>';

    byId('certificateStudentName').textContent = playerName;
    byId('certificateDate').textContent =
        `Emitido em ${new Date().toLocaleDateString('pt-BR')}`;

    showScreen('educationReportScreen');
}

function printEducationReport() {
    window.print();
}

function jump() {
    if (gameState !== 'playing') return;

    if (!isJumping) {
        isJumping = true;
        playerVY = 10.5;
        rankJumps += 1;
        playSound('jump');
    }
}

function duck(active) {
    if (gameState !== 'playing') {
        isDucking = false;
        return;
    }

    isDucking = active;
}

document.addEventListener('keydown', (e) => {
    if (e.code === 'KeyP') {
        togglePause();
        return;
    }

    if (gameState === 'playing') {
        if ((e.code === 'Space' || e.code === 'ArrowUp') && !isJumping) {
            e.preventDefault();
            jump();
        }

        if (e.code === 'ArrowDown') {
            e.preventDefault();
            duck(true);
        }
    }
});

document.addEventListener('keyup', (e) => {
    if (e.code === 'ArrowDown') {
        duck(false);
    }
});

canvasEl.addEventListener('touchstart', (e) => {
    if (gameState !== 'playing') return;

    const touch = e.touches[0];
    const rect = canvasEl.getBoundingClientRect();

    if (touch.clientY < rect.top + rect.height / 2) {
        jump();
    } else {
        duck(true);
    }
}, { passive: true });

canvasEl.addEventListener('touchend', () => {
    duck(false);
});

byId('startBtn').onclick = startGame;
byId('careerStartBtn').onclick = startActualGame;
byId('promotionContinueBtn').onclick = continueAfterPromotion;
byId('restartBtn').onclick = restartGame;
byId('backHomeBtn').onclick = backHome;
byId('resumeBtn').onclick = togglePause;
byId('viewReportBtn').onclick = openEducationReport;

byId('printReportBtn').onclick = printEducationReport;
byId('reportRestartBtn').onclick = restartGame;
byId('reportHomeBtn').onclick = backHome;

byId('closeShopBtn').onclick = closeShop;

byId('mobileJumpBtn').onclick = jump;
byId('mobileDuckBtn').onpointerdown = () => duck(true);
byId('mobileDuckBtn').onpointerup = () => duck(false);
byId('mobileDuckBtn').onpointerleave = () => duck(false);
byId('mobilePauseBtn').onclick = togglePause;

byId('soundBtn').onclick = () => {
    audioEnabled = !audioEnabled;
    byId('soundBtn').textContent = audioEnabled ? '🔊 SOM: ON' : '🔇 SOM: OFF';
};

byId('clearRankingBtn').onclick = () => {
    localStorage.removeItem('workRunnerEducationV2Leaderboard');
    alert('Ranking local apagado.');
};

document.querySelectorAll('.characterBtn').forEach(btn => {
    btn.onclick = () => {
        document.querySelectorAll('.characterBtn').forEach(b => b.classList.remove('selected-character'));
        btn.classList.add('selected-character');
        selectedCharacter = btn.dataset.character;
        renderPlayer();
    };
});

byId('titleEl').textContent = config.game_title || defaultConfig.game_title;

renderPlayer();
showScreen('startScreen');