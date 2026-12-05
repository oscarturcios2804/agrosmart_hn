document.addEventListener('DOMContentLoaded', () => {
  // ==================== DATOS DE LOS 3 NIVELES (1 POR DÍA) ====================
  const LEVELS_DATA = [
    {
      id: 1,
      day: 'DÍA 1',
      title: 'Fundamentos y Sistemas Ligeros',
      badgeName: 'Insignia Cimiento Técnico',
      skill: 'Identificación de placas Tablaroca® y modulación estándar a 40.6 cm / 61 cm.',
      svgIcon: `<svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="#009FE3" stroke-width="2.2"><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/></svg>`,
      videoTitle: 'Selección de Placas y Bastidor Metálico',
      videoDesc: 'Duración: 04:15 min • Normativa ASTM C1396 y calibres estructurales',
      slides: [
        {
          heading: '1. Tipos de Placa USG Tablaroca®',
          body: 'Estándar (núcleo regular), RH (resistente a la humedad en zonas húmedas) y Firecode® Tipo X (mayor resistencia al fuego).'
        },
        {
          heading: '2. Modulación del Bastidor Metálico',
          body: 'La separación máxima recomendada entre postes metálicos es de 61 cm (24") o 40.6 cm (16") para muros de alto desempeño.'
        },
        {
          heading: '3. Fijación Correcta',
          body: 'Utiliza tornillos punta fina para calibre 26/25 y punta broca para calibre 20, dejando la cabeza ligeramente avellanada sin romper el papel.'
        }
      ],
      questions: [
        {
          q: '¿Qué placa está diseñada específicamente para zonas con alta exposición a la humedad?',
          options: ['Placa Estándar', 'Placa RH (Resistente a la Humedad)', 'Placa Flexible 1/4"'],
          answer: 1
        },
        {
          q: '¿Cuál es la separación modular más común entre postes metálicos en sistemas ligeros?',
          options: ['40.6 cm o 61 cm', '90 cm', '120 cm'],
          answer: 0
        },
        {
          q: 'Al atornillar la placa al poste, la cabeza del tornillo debe quedar:',
          options: ['Sobresaliendo 2 mm', 'Ligeramente avellanada sin rasgar el cartón', 'Perforando hasta la mitad de la placa'],
          answer: 1
        },
        {
          q: '¿Qué tipo de tornillo se emplea para bastidores estructurales calibre 20?',
          options: ['Punta fina', 'Punta broca', 'Clavo de impacto'],
          answer: 1
        }
      ]
    },
    {
      id: 2,
      day: 'DÍA 2',
      title: 'Acústica, Fuego y Tratamiento de Juntas',
      badgeName: 'Insignia Precisión de Acabado',
      skill: 'Aplicación de compuestos Redimix® en 3 capas y control de transmisión acústica (STC).',
      svgIcon: `<svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="#575756" stroke-width="2.2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`,
      videoTitle: 'Sistema de Tratamiento de Juntas y Sellado Acústico',
      videoDesc: 'Duración: 05:10 min • Niveles de acabado Q1 a Q4 y selladores perimetrales',
      slides: [
        {
          heading: '1. Control Acústico Perimetral',
          body: 'El sellador acústico en canales superior e inferior evita puentes sonoros y conserva el índice STC certificado del muro.'
        },
        {
          heading: '2. Encintado y Compuestos',
          body: 'Aplica una cama uniforme de compuesto, incrusta cinta de papel o malla y retira el exceso antes de aplicar las capas de relleno y afinado.'
        },
        {
          heading: '3. Niveles de Acabado',
          body: 'Nivel 4 es ideal para pinturas mate estándar; Nivel 5 incorpora una capa fina total (skim coat) para iluminación rasante o pinturas satinadas.'
        }
      ],
      questions: [
        {
          q: '¿Para qué se aplica sellador acústico en el perímetro del bastidor?',
          options: ['Para pegar las placas sin tornillos', 'Para evitar fugas de sonido y mantener el STC', 'Para acelerar el secado'],
          answer: 1
        },
        {
          q: '¿Qué nivel de acabado se recomienda cuando existe iluminación rasante crítica?',
          options: ['Nivel 1', 'Nivel 2', 'Nivel 5'],
          answer: 2
        },
        {
          q: 'En el tratamiento de juntas, ¿qué paso va primero?',
          options: ['Lijado fino', 'Cama de compuesto e incrustación de cinta', 'Pintura primaria'],
          answer: 1
        },
        {
          q: '¿Qué material dentro de la cavidad mejora notablemente la absorción acústica?',
          options: ['Colchoneta de fibra mineral / lana de vidrio', 'Arena seca', 'Poliestireno rígido'],
          answer: 0
        }
      ]
    },
    {
      id: 3,
      day: 'DÍA 3',
      title: 'Soluciones Exteriores y Alta Especificación',
      badgeName: 'Insignia Maestro Especialista USG KNAUF',
      skill: 'Instalación de sistemas exteriores Securock®, juntas de control y cálculo óptimo de obra.',
      svgIcon: `<svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="#009FE3" stroke-width="2.2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><polyline points="9 12 11 14 15 10"/></svg>`,
      videoTitle: 'Envolventes Exteriores y Juntas de Control',
      videoDesc: 'Duración: 04:50 min • Sistemas Securock® Glass-Mat y prevención de fisuras',
      slides: [
        {
          heading: '1. Placas para Exterior Securock®',
          body: 'Núcleo de yeso tratado con recubrimiento de fibra de vidrio resistente a intemperie, moho y humedad antes del acabado final.'
        },
        {
          heading: '2. Juntas de Control Estructural',
          body: 'Deben instalarse cada 9 metros lineales en muros largos o al coincidir con juntas estructurales del edificio para absorber movimientos.'
        },
        {
          heading: '3. Optimización de Materiales',
          body: 'Planificar cortes escalonados (cuatrapeo) reduce la merma en obra por debajo del 5% y aumenta la rigidez del sistema.'
        }
      ],
      questions: [
        {
          q: '¿A qué distancia máxima lineal se recomienda colocar una junta de control en muros continuos?',
          options: ['Cada 3 metros', 'Cada 9 metros', 'Cada 25 metros'],
          answer: 1
        },
        {
          q: '¿Qué característica distingue a la placa Securock® Glass-Mat?',
          options: ['Resistencia a la intemperie y humedad con cara de fibra de vidrio', 'Es exclusivamente para plafones interiores', 'No requiere fijación mecánica'],
          answer: 0
        },
        {
          q: '¿Qué beneficio aporta instalar las placas de forma cuatrapeada (escalonada)?',
          options: ['Evita juntas continuas débiles y optimiza el aprovechamiento', 'Reduce el espesor del muro', 'Elimina el uso de cinta'],
          answer: 0
        },
        {
          q: '¿Cuál es el porcentaje de merma objetivo al aplicar una modulación planificada?',
          options: ['Mayor al 20%', 'Menor al 5%', 'Exactamente 15%'],
          answer: 1
        }
      ]
    }
  ];

  // ==================== ESTADO DE LA APLICACIÓN ====================
  const state = {
    user: '',
    completedLevels: [],
    activeLevelId: null,
    videoWatched: false,
    currentSlide: 0,
    visitedSlides: new Set(),
    evidences: [
      {
        title: 'División Acústica Salas de Junta - Corporativo Norte',
        system: 'Muro Divisorio Tablaroca®',
        notes: 'Se instaló doble placa Firecode® con sellador perimetral acústico logrando aislamiento óptimo.',
        author: 'Arq. Sofía Martínez'
      },
      {
        title: 'Plafón Registrable y Foseado Clínico',
        system: 'Plafón Acústico Cleaneo®',
        notes: 'Modulación exacta sin desperdicio de perfilería y acabado Nivel 4 listo para pintura.',
        author: 'Carlos Mendoza'
      }
    ]
  };

  // ==================== ELEMENTOS DEL DOM ====================
  const loginScreen = document.getElementById('login-screen');
  const appShell = document.getElementById('app-shell');
  const loginForm = document.getElementById('login-form');
  const usernameInput = document.getElementById('username');
  const passwordInput = document.getElementById('password');
  const togglePasswordBtn = document.getElementById('toggle-password');
  const forgotModal = document.getElementById('forgot-modal');

  // ==================== LOGIN Y AUTOCOMPLETAR ====================
  function enterPlatform(username) {
    state.user = username;
    document.getElementById('user-display').textContent = `👤 ${state.user}`;
    document.getElementById('table-current-user').textContent = state.user;

    loginScreen.classList.add('hidden');
    appShell.classList.remove('hidden');
    renderAll();
  }

  togglePasswordBtn.addEventListener('click', (e) => {
    e.preventDefault();
    const isPwd = passwordInput.type === 'password';
    passwordInput.type = isPwd ? 'text' : 'password';
    togglePasswordBtn.textContent = isPwd ? '🙈' : '👁️';
  });

  document.getElementById('btn-demo-fill').addEventListener('click', (e) => {
    e.preventDefault();
    usernameInput.value = 'Ing. Oscar Turcios';
    passwordInput.value = 'Knauf2026';
    enterPlatform(usernameInput.value);
  });

  document.getElementById('btn-forgot-open').addEventListener('click', (e) => {
    e.preventDefault();
    forgotModal.classList.remove('hidden');
  });

  document.getElementById('btn-forgot-close').addEventListener('click', () => {
    forgotModal.classList.add('hidden');
    document.getElementById('recovery-feedback').classList.add('hidden');
  });

  document.getElementById('forgot-form').addEventListener('submit', (e) => {
    e.preventDefault();
    document.getElementById('recovery-feedback').classList.remove('hidden');
  });

  loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const username = usernameInput.value.trim();
    if (!username) {
      usernameInput.focus();
      return;
    }
    enterPlatform(username);
  });

  document.getElementById('btn-logout').addEventListener('click', () => {
    appShell.classList.add('hidden');
    loginScreen.classList.remove('hidden');
  });

  // ==================== NAVEGACIÓN ENTRE PESTAÑAS ====================
  document.querySelectorAll('.nav-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.nav-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      const target = tab.dataset.view;
      document.querySelectorAll('.view-section').forEach(sec => sec.classList.add('hidden'));
      document.getElementById(`view-${target}`).classList.remove('hidden');
    });
  });

  // ==================== RENDERIZADO DE NIVELES Y WORKSPACE ====================
  function renderLevels() {
    const container = document.getElementById('levels-container');
    container.innerHTML = '';

    LEVELS_DATA.forEach((level) => {
      const isCompleted = state.completedLevels.includes(level.id);
      const isUnlocked = level.id === 1 || state.completedLevels.includes(level.id - 1);

      let statusClass = 'locked';
      let statusText = '🔒 Bloqueado';
      let btnLabel = 'Completa el día anterior';

      if (isCompleted) {
        statusClass = 'completed';
        statusText = '✅ Completado';
        btnLabel = 'Repasar Módulo';
      } else if (isUnlocked) {
        statusClass = 'unlocked';
        statusText = '🟢 Disponible';
        btnLabel = 'Iniciar Nivel';
      }

      const card = document.createElement('div');
      card.className = `level-card ${statusClass}`;
      card.innerHTML = `
        <div class="level-top">
          <span class="badge-knauf">${level.day}</span>
          <span class="status-pill ${isCompleted ? 'done' : 'pending'}">${statusText}</span>
        </div>
        <div style="display:flex; align-items:center; gap:14px;">
          <div class="level-logo-badge">${level.svgIcon}</div>
          <div>
            <h3>${level.title}</h3>
            <p class="muted-text">${level.badgeName}</p>
          </div>
        </div>
        <button type="button" class="btn-primary full-width" ${!isUnlocked ? 'disabled' : ''} data-open-level="${level.id}">
          ${btnLabel}
        </button>
      `;
      container.appendChild(card);
    });

    document.querySelectorAll('[data-open-level]').forEach((btn) => {
      btn.addEventListener('click', () => {
        openLevelWorkspace(Number(btn.dataset.openLevel));
      });
    });

    const count = state.completedLevels.length;
    const pct = Math.round((count / LEVELS_DATA.length) * 100);
    document.getElementById('overall-progress-text').textContent = `${count} / 3 Niveles`;
    document.getElementById('overall-progress-bar').style.width = `${pct}%`;
    document.getElementById('kpi-completed').textContent = 142 + count;
    document.getElementById('table-current-progress').textContent = `${count} / 3`;

    if (count === 3) {
      const st = document.getElementById('table-current-status');
      st.textContent = 'Certificado';
      st.className = 'status-pill done';
    }
  }

  function openLevelWorkspace(levelId) {
    const level = LEVELS_DATA.find(l => l.id === levelId);
    state.activeLevelId = levelId;
    state.videoWatched = false;
    state.currentSlide = 0;
    state.visitedSlides = new Set([0]);

    document.getElementById('ws-day-badge').textContent = level.day;
    document.getElementById('ws-title').textContent = level.title;
    document.getElementById('ws-video-title').textContent = level.videoTitle;
    document.getElementById('ws-video-desc').textContent = level.videoDesc;

    const videoStatus = document.getElementById('video-status');
    videoStatus.textContent = 'Pendiente';
    videoStatus.className = 'status-pill pending';

    document.getElementById('quiz-box').classList.add('hidden');
    document.getElementById('quiz-result').classList.add('hidden');

    updateSlideUI();
    updateTestButtonState();

    const ws = document.getElementById('module-workspace');
    ws.classList.remove('hidden');
    ws.scrollIntoView({ behavior: 'smooth' });
  }

  document.getElementById('btn-close-workspace').addEventListener('click', () => {
    document.getElementById('module-workspace').classList.add('hidden');
  });

  document.getElementById('btn-watch-video').addEventListener('click', () => {
    state.videoWatched = true;
    const videoStatus = document.getElementById('video-status');
    videoStatus.textContent = '✅ Video Visto';
    videoStatus.className = 'status-pill done';
    updateTestButtonState();
  });

  function updateSlideUI() {
    const level = LEVELS_DATA.find(l => l.id === state.activeLevelId);
    const slide = level.slides[state.currentSlide];
    const total = level.slides.length;

    document.getElementById('slide-counter').textContent = `Diapositiva ${state.currentSlide + 1} de ${total}`;
    document.getElementById('slide-heading').textContent = slide.heading;
    document.getElementById('slide-body').textContent = slide.body;

    document.getElementById('btn-prev-slide').disabled = state.currentSlide === 0;
    document.getElementById('btn-next-slide').disabled = state.currentSlide === total - 1;

    const slidesStatus = document.getElementById('slides-status');
    if (state.visitedSlides.size === total) {
      slidesStatus.textContent = '✅ Diapositivas Completadas';
      slidesStatus.className = 'status-pill done';
    } else {
      slidesStatus.textContent = `Vistas ${state.visitedSlides.size} de ${total}`;
      slidesStatus.className = 'status-pill pending';
    }
    updateTestButtonState();
  }

  document.getElementById('btn-prev-slide').addEventListener('click', () => {
    if (state.currentSlide > 0) {
      state.currentSlide--;
      state.visitedSlides.add(state.currentSlide);
      updateSlideUI();
    }
  });

  document.getElementById('btn-next-slide').addEventListener('click', () => {
    const level = LEVELS_DATA.find(l => l.id === state.activeLevelId);
    if (state.currentSlide < level.slides.length - 1) {
      state.currentSlide++;
      state.visitedSlides.add(state.currentSlide);
      updateSlideUI();
    }
  });

  function updateTestButtonState() {
    const level = LEVELS_DATA.find(l => l.id === state.activeLevelId);
    const ready = state.videoWatched && state.visitedSlides.size === level.slides.length;
    const btn = document.getElementById('btn-start-test');
    btn.disabled = !ready;
    btn.textContent = ready ? '📝 Realizar Test del Nivel' : '🔒 Completa Video y Diapositivas';
    btn.className = ready ? 'btn-primary' : 'btn-accent';
  }

  // ==================== EVALUACIÓN (TEST RÁPIDO) ====================
  document.getElementById('btn-start-test').addEventListener('click', () => {
    const level = LEVELS_DATA.find(l => l.id === state.activeLevelId);
    const form = document.getElementById('quiz-form');
    form.innerHTML = '';

    level.questions.forEach((item, idx) => {
      const qDiv = document.createElement('div');
      qDiv.className = 'quiz-question';
      qDiv.innerHTML = `<p><strong>${idx + 1}. ${item.q}</strong></p>` +
        item.options.map((opt, optIdx) => `
          <label class="quiz-option">
            <input type="radio" name="q_${idx}" value="${optIdx}" required /> ${opt}
          </label>
        `).join('');
      form.appendChild(qDiv);
    });

    const submitBtn = document.createElement('button');
    submitBtn.type = 'submit';
    submitBtn.className = 'btn-primary';
    submitBtn.textContent = 'Enviar Respuestas';
    form.appendChild(submitBtn);

    document.getElementById('quiz-box').classList.remove('hidden');
    document.getElementById('quiz-result').classList.add('hidden');
  });

  document.getElementById('quiz-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const level = LEVELS_DATA.find(l => l.id === state.activeLevelId);
    let correct = 0;

    level.questions.forEach((item, idx) => {
      const selected = document.querySelector(`input[name="q_${idx}"]:checked`);
      if (selected && Number(selected.value) === item.answer) {
        correct++;
      }
    });

    const scorePct = Math.round((correct / level.questions.length) * 100);
    const passed = scorePct >= 75;
    const resultBox = document.getElementById('quiz-result');
    resultBox.classList.remove('hidden');

    if (passed) {
      if (!state.completedLevels.includes(level.id)) {
        state.completedLevels.push(level.id);
      }
      resultBox.style.background = '#DCFCE7';
      resultBox.style.color = '#15803D';
      resultBox.innerHTML = `🎉 ¡Aprobado con ${scorePct}% (${correct}/${level.questions.length})! Has desbloqueado: <strong>${level.badgeName}</strong>.`;
      renderAll();
    } else {
      resultBox.style.background = '#FEE2E2';
      resultBox.style.color = '#B91C1C';
      resultBox.innerHTML = `⚠️ Obtuviste ${scorePct}% (${correct}/${level.questions.length}). Necesitas al menos 75% para avanzar. Revisa el material e inténtalo de nuevo.`;
    }
  });

  // ==================== PASAPORTE DIGITAL Y CERTIFICADO ====================
  function renderPassport() {
    const badgesContainer = document.getElementById('passport-badges');
    const skillsList = document.getElementById('skills-list');
    badgesContainer.innerHTML = '';
    skillsList.innerHTML = '';

    LEVELS_DATA.forEach((level) => {
      const unlocked = state.completedLevels.includes(level.id);

      const card = document.createElement('div');
      card.className = `passport-badge-card ${unlocked ? '' : 'locked'}`;
      card.innerHTML = `
        <div class="level-logo-badge" style="margin: 0 auto 12px;">${level.svgIcon}</div>
        <span class="badge-knauf">${level.day}</span>
        <h4>${level.badgeName}</h4>
        <p class="muted-text" style="margin-top:6px;">${unlocked ? '✅ Insignia Obtenida' : '🔒 Pendiente de evaluación'}</p>
      `;
      badgesContainer.appendChild(card);

      const li = document.createElement('li');
      li.innerHTML = unlocked
        ? `✅ <strong>${level.title}:</strong> ${level.skill}`
        : `⬜ <span class="muted-text">${level.title} (Completa el ${level.day} para validar esta competencia)</span>`;
      skillsList.appendChild(li);
    });

    const allDone = state.completedLevels.length === 3;
    const certBtn = document.getElementById('btn-print-cert');
    certBtn.disabled = !allDone;
    document.getElementById('cert-status-msg').textContent = allDone
      ? `¡Felicidades ${state.user}! Tu diploma oficial USG KNAUF está listo.`
      : 'Completa los 3 días de evaluación para habilitar tu diploma descargable.';
  }

  document.getElementById('btn-print-cert').addEventListener('click', () => {
    window.print();
  });

  // ==================== COMUNIDAD Y EVIDENCIA DE PROYECTOS ====================
  function renderEvidences() {
    const feed = document.getElementById('evidence-feed');
    feed.innerHTML = state.evidences.map(ev => `
      <div class="evidence-item">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px; gap:8px;">
          <strong>${ev.title}</strong>
          <span class="badge-program">${ev.system}</span>
        </div>
        <p style="font-size:0.9rem; margin-bottom:6px;">${ev.notes}</p>
        <span class="muted-text">Publicado por: ${ev.author}</span>
      </div>
    `).join('');

    document.getElementById('kpi-evidences').textContent = 25 + state.evidences.length;
  }

  document.getElementById('evidence-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const title = document.getElementById('project-title').value.trim();
    const system = document.getElementById('project-system').value;
    const notes = document.getElementById('project-notes').value.trim();

    state.evidences.unshift({
      title,
      system,
      notes,
      author: state.user
    });

    e.target.reset();
    renderEvidences();
  });

  document.getElementById('chat-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const input = document.getElementById('chat-input');
    const text = input.value.trim();
    if (!text) return;

    const box = document.getElementById('chat-messages');
    box.innerHTML += `<div class="chat-msg user"><p>${text}</p></div>`;
    input.value = '';

    setTimeout(() => {
      box.innerHTML += `
        <div class="chat-msg support">
          <strong>Ingeniería USG KNAUF:</strong>
          <p>Consulta recibida. Recuerda verificar la ficha técnica del sistema y respetar la modulación a 40.6 cm para cargas críticas.</p>
        </div>
      `;
      box.scrollTop = box.scrollHeight;
    }, 450);
  });

  // ==================== SEGUIMIENTO INTELIGENTE ====================
  document.getElementById('followup-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const freq = document.getElementById('fu-freq').value;
    const waste = document.getElementById('fu-waste').value;
    const topic = document.getElementById('fu-topic').value.trim();

    let recommendation = 'Excelente adopción técnica en campo. Sigue documentando tus obras en la pestaña Comunidad & Evidencia.';
    if (freq !== 'siempre' || waste === 'bajo') {
      recommendation = 'Recomendación: Repasa las diapositivas del Día 1 y Día 3 sobre modulación y cuatrapeo para optimizar rendimientos en tu próxima obra.';
    }

    const resBox = document.getElementById('followup-result');
    resBox.classList.remove('hidden');
    resBox.innerHTML = `
      <strong>Diagnóstico Técnico Generado:</strong>
      <p style="margin-top:6px;">${recommendation}</p>
      <p style="margin-top:6px;">📌 <em>Tema registrado para próxima cápsula:</em> <strong>${topic}</strong></p>
    `;
  });

  // ==================== INICIALIZACIÓN ====================
  function renderAll() {
    renderLevels();
    renderPassport();
    renderEvidences();
  }
});