/* =========================================
   ERICA'S KITCHEN - MOTOR DEL JUEGO
========================================= */

(() => {

    const root = document.getElementById('kitchen');

    if (!root) return;

    const F = window.KitchenFood;
    const C = window.KitchenCharacters;

    if (!F || !C) {
        root.textContent = 'No se cargaron los archivos del juego.';
        return;
    }

    const worlds = F.worlds;
    const key = 'phumaKitchenV1';

    /* PROGRESO */

    let saved = {
        coins: 0,
        correct: 0,
        best: 0,
        missed: [],
        upgrade: 0,
        twins: 0
    };

    try {
        Object.assign(
            saved,
            JSON.parse(localStorage.getItem(key) || '{}')
        );
    } catch (e) {}

    for (const k of ['coins', 'correct', 'best', 'twins']) {
        saved[k] = Math.max(
            0, Math.floor(Number(saved[k]) || 0)
        );
    }

    saved.upgrade = Math.min(
        3, Math.max(0, Math.floor(Number(saved.upgrade) || 0))
    );

    if (!Array.isArray(saved.missed)) {
        saved.missed = [];
    }

    function save() {
        try {
            localStorage.setItem(key, JSON.stringify(saved));
        } catch (e) {}
    }

    /* BANCO DE PREGUNTAS */

    function getPool() {

        const source = typeof quizPool !== 'undefined'
            ? quizPool
            : window.quizPool || [];

        return source.filter(q =>
            Array.isArray(q.a) &&
            q.a.length >= 2 &&
            Number.isInteger(q.correct) &&
            q.correct >= 0 &&
            q.correct < q.a.length
        );

    }

    /* DIFICULTAD PROGRESIVA */

    const levels = [

        {
            name: 'Fácil',
            min: 1,
            max: 3,
            time: 30,
            cooking: 3,
            freeReward: 15,
            studyReward: 30
        },

        {
            name: 'Normal',
            min: 2,
            max: 4,
            time: 35,
            cooking: 2.5,
            freeReward: 20,
            studyReward: 40
        },

        {
            name: 'Difícil',
            min: 3,
            max: 5,
            time: 40,
            cooking: 2,
            freeReward: 25,
            studyReward: 50
        },

        {
            name: 'Experto',
            min: 4,
            max: 6,
            time: 45,
            cooking: 1.5,
            freeReward: 30,
            studyReward: 60
        }

    ];

    /* VARIABLES */

    let mode = 'study';
    let world = 0;
    let phase = 'menu';

    let served = 0;
    let attempts = 0;
    let lives = 3;
    let combo = 0;
    let bestCombo = 0;
    let earnedCoins = 0;

    let time = 0;
    let max = 30;

    let order = [];
    let tray = [];
    let stations = [];

    let customer = C.customers[0];
    let customerMood = 'happy';
    let customerText = '';

    let chefMood = 'happy';
    let chefText = C.say('intro');

    let msg = '';
    let question = null;
    let answered = false;
    let lastQuestion = null;

    let resultTimer = null;
    let dialogueTimer = null;

    const pick = a =>
        a[Math.floor(Math.random() * a.length)];

    const esc = s => String(s).replace(
        /[&<>"']/g,
        c => ({
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            '"': '&quot;',
            "'": '&#39;'
        }[c])
    );

    const difficulty = () => levels[saved.upgrade];

    function academicLevel() {
        if (saved.correct >= 100) return 4;
        if (saved.correct >= 50) return 3;
        if (saved.correct >= 25) return 2;
        if (saved.correct >= 10) return 1;
        return 0;
    }

    function comboReward() {
        if (combo && combo % 10 === 0) return 60;
        if (combo && combo % 5 === 0) return 25;
        if (combo && combo % 3 === 0) return 10;
        return 0;
    }

    function clearTimers() {
        clearTimeout(resultTimer);
        clearTimeout(dialogueTimer);
    }

    /* DIÁLOGOS */

    function chefSay(type, mood = 'happy') {

        chefText = C.say(type);
        chefMood = mood;

        const bubble = root.querySelector('#k-chef-dialogue');
        const avatar = root.querySelector('#k-chef-avatar');

        if (bubble) {
            bubble.textContent = chefText;
        }

        if (avatar) {
            avatar.dataset.mood = chefMood;
        }

    }

    function chefPanel() {

        return `
            <div class="k-person-panel k-chef-panel">

                <div class="k-role-label">
                    Erica chef
                </div>

                <div class="k-dialogue"
                    id="k-chef-dialogue">
                    ${esc(chefText)}
                </div>

                <div class="k-customer"
                    id="k-chef-avatar"
                    data-mood="${chefMood}">
                    ${C.draw(C.chef)}
                </div>

                <div class="k-customer-name">
                    Dueña del restaurante
                </div>

            </div>
        `;

    }

    /* ENCABEZADO */

    function head() {

        return `
            <div class="k-head">

                <h2>Erica's Kitchen ♡</h2>

                <div class="k-wallet">
                    🪙 ${saved.coins}
                </div>

            </div>

            <div class="k-stats">
                <span>📚 ${saved.correct} aciertos</span>
                <span>🏆 Récord: ${saved.best}</span>
                <span>⚡ Mejora ${saved.upgrade}/3</span>
            </div>

            <div class="k-levels">

                <div class="k-level-card">
                    <small>Dificultad</small>
                    <strong>${difficulty().name}</strong>
                </div>

                <div class="k-level-card">
                    <small>Nivel académico</small>
                    <strong>${academicLevel() + 1}/5</strong>
                </div>

                <div class="k-level-card">
                    <small>Combo actual</small>

                    <strong class="${combo >= 3
                        ? 'k-hot-combo' : ''}">
                        🔥 x${combo}
                    </strong>
                </div>

                <div class="k-level-card">
                    <small>Mejor combo</small>
                    <strong>x${bestCombo}</strong>
                </div>

            </div>
        `;

    }

    /* MENÚ PRINCIPAL */

    function menu() {

        clearTimers();

        phase = 'menu';
        combo = 0;
        bestCombo = 0;

        /* SALUDO PERSONALIZADO */

        chefSay('intro', 'happy');

        const nextWorld = worlds.find(
            w => saved.correct < w[2]
        );

        root.innerHTML = head() + `

            <div class="k-chef-intro">

                ${chefPanel()}

                <div>

                    <h3>
                        ¡Bienvenida a tu restaurante, Erica!
                    </h3>

                    <p>
                        Cocina, estudia, gana monedas
                        y desbloquea nuevos restaurantes.
                    </p>

                    <p>
                        Encuentros con tu gemela:
                        <b>${saved.twins}</b>
                    </p>

                </div>

            </div>

            <label>

                Modalidad

                <select id="k-mode" class="k-mode">
                    <option value="study">Educativo</option>
                    <option value="free">Libre</option>
                </select>

            </label>

            <div class="k-progress">

                <strong>
                    ${nextWorld
                        ? 'Próximo restaurante: ' + nextWorld[0]
                        : '¡Todos los restaurantes desbloqueados!'}
                </strong>

                <div class="k-meter">

                    <i style="width:${nextWorld
                        ? Math.min(
                            100,
                            saved.correct / nextWorld[2] * 100
                        )
                        : 100}%">
                    </i>

                </div>

                <small>
                    ${nextWorld
                        ? saved.correct + ' / ' +
                          nextWorld[2] + ' aciertos'
                        : '¡Excelente trabajo, amor!'}
                </small>

            </div>

            <div class="k-world">

                ${worlds.map((w, i) => `

                    <button data-start="${i}"
                        ${saved.correct < w[2]
                            ? 'disabled' : ''}>

                        ${F.draw(w[1])}

                        <b>${w[0]}</b>

                        <small>Nivel ${i + 1}</small>

                        <small>
                            ${saved.correct < w[2]
                                ? '🔒 ' + w[2] + ' aciertos'
                                : 'Jugar →'}
                        </small>

                    </button>

                `).join('')}

            </div>

            <div class="k-upgrade-panel">

                <h3>Mejoras de cocina</h3>

                <div class="k-upgrade-steps">

                    ${[1, 2, 3].map(n => `

                        <div class="k-upgrade-step
                            ${saved.upgrade >= n
                                ? 'unlocked' : ''}">

                            <strong>Nivel ${n}</strong>

                            <small>
                                ${saved.upgrade >= n
                                    ? '✓ Comprado'
                                    : 'Pendiente'}
                            </small>

                        </div>

                    `).join('')}

                </div>

                <button class="btn btn-primary"
                    data-upgrade
                    ${saved.coins < 100 || saved.upgrade >= 3
                        ? 'disabled' : ''}>

                    ${saved.upgrade >= 3
                        ? 'Cocina al máximo nivel'
                        : 'Mejorar al nivel ' +
                          (saved.upgrade + 1) + ' · 100 🪙'}

                </button>

                <p class="k-msg">
                    Mejora tu cocina para preparar más alimentos,
                    ganar más monedas y afrontar pedidos más difíciles.
                </p>

            </div>
        `;

        const select = root.querySelector('#k-mode');

        select.value = mode;

        select.onchange = e => {
            mode = e.target.value;
        };

    }

    /* INICIAR PARTIDA */

    function start(i) {

        clearTimers();

        if (mode === 'study' && !getPool().length) {

            alert(
                'El banco de preguntas PHUMA no está disponible. ' +
                'Revisa script.js o selecciona el modo libre.'
            );

            return;

        }

        world = i;
        served = 0;
        attempts = 0;
        lives = 3;
        combo = 0;
        bestCombo = 0;
        earnedCoins = 0;

        next();

    }

    /* NUEVO PEDIDO */

    function next(message = '') {

        clearTimers();

        phase = 'cook';

        const d = difficulty();
        const academic = academicLevel();

        const available = C.customers.filter(c =>
            c.unlock <= Math.max(
                saved.upgrade, academic, world
            ) && c !== customer
        );

        /* CLIENTA ESPECIAL */

        customer = Math.random() < .05 && !customer.special
            ? C.special
            : pick(available);

        customerMood = 'happy';

        const restaurantBonus = Math.floor(world / 2);
        const academicBonus = Math.floor(academic / 2);
        const roundBonus = Math.floor(served / 3);

        const size = Math.min(
            8,
            d.max + restaurantBonus + academicBonus,
            d.min + restaurantBonus +
            academicBonus + roundBonus
        );

        max = Math.max(
            20,
            d.time +
            customer.patience +
            (restaurantBonus + academicBonus) * 3 -
            Math.min(6, Math.floor(served / 5)) -
            world
        );

        time = max;
        tray = [];

        stations = worlds[world][3].map(() => ({
            state: 'idle',
            t: 0
        }));

        order = Array.from(
            { length: size },
            () => pick(worlds[world][3])
        );

        customerText = '¡Hola! Me gustaría ordenar esto.';

        if (customer.special) {

            saved.twins++;
            save();

            chefSay('special', 'surprised');

            customerText = 'JAJAJA, ¿seremos gemelas?';

            if (world === 4) {
                order[0] = 'sushi';
            }

            if (world === 2) {
                order[0] = 'hawaiian';
            }

        } else {

            chefSay('welcome', 'happy');

        }

        msg = message ||
            'Prepara el pedido antes de que se agote la paciencia.';

        render();

        dialogueTimer = setTimeout(() => {

            if (phase !== 'cook') return;

            if (order.includes('sushi')) {

                chefSay('sushi', 'celebrate');

            } else if (order.includes('hawaiian')) {

                chefSay('hawaiian', 'happy');

            } else {

                chefSay('order', 'happy');

            }

        }, customer.special ? 4200 : 2000);

    }

    /* ESCENARIO */

    function render() {

        const mood = C.moods[customerMood];

        const patience = Math.max(0, time / max * 100);

        const locked = phase !== 'cook'
            ? 'disabled' : '';

        root.innerHTML = head() + `

            <div class="k-actions">

                <b>
                    ${worlds[world][0]}
                    · Pedido ${attempts +
                        (phase === 'result' ? 0 : 1)}
                </b>

                <span class="k-lives">
                    ${'❤️'.repeat(Math.max(0, lives))}
                    ${'🤍'.repeat(3 - Math.max(0, lives))}
                    · ${served} entregados
                </span>

                <button class="btn" data-menu>
                    Salir
                </button>

            </div>

            <div class="k-scene">

                ${customer.special ? `
                    <div class="k-special-banner">
                        ✨ ¡ENCUENTRO ESPECIAL! ✨
                    </div>
                ` : ''}

                <div class="k-duo">

                    ${chefPanel()}

                    <div class="k-person-panel">

                        <div class="k-role-label">
                            ${customer.special
                                ? 'Clienta especial'
                                : 'Cliente'}
                        </div>

                        <div class="k-dialogue"
                            id="k-customer-dialogue">
                            ${esc(customerText)}
                        </div>

                        <div class="k-customer"
                            id="k-client-avatar"
                            data-mood="${customerMood}">
                            ${C.draw(customer)}
                        </div>

                        <div class="k-customer-name">

                            ${customer.name}

                            <span class="k-personality">
                                ${customer.personality}
                            </span>

                        </div>

                        <span class="k-mood"
                            id="k-client-mood"
                            data-mood="${customerMood}">
                            ${mood.label}
                        </span>

                    </div>

                </div>

                <div class="k-restaurant-counter"></div>

                <div class="k-order">

                    <b>Pedido del cliente</b>

                    <div class="k-order-count">
                        ${order.length} alimentos
                    </div>

                    <div class="k-order-foods">

                        ${order.map(f => `

                            <div class="k-order-item">

                                ${F.draw(f)}

                                <small>${F.foods[f][0]}</small>

                            </div>

                        `).join('')}

                    </div>

                </div>

                <div class="k-patience-label">

                    <span>
                        Paciencia:
                        <b id="k-percentage">
                            ${Math.ceil(patience)}%
                        </b>
                    </span>

                    <span id="k-time">
                        ${Math.ceil(time)} s
                    </span>

                </div>

                <div class="k-meter">

                    <i id="k-bar"
                        style="width:${patience}%;
                               background:${mood.color}">
                    </i>

                </div>

            </div>

            <div class="k-counter">

                <h3>Estaciones de cocina</h3>

                <div class="k-foods">

                    ${worlds[world][3].map((f, i) => `

                        <button class="k-food"
                            data-food="${i}"
                            data-state="${stations[i].state}"
                            ${locked}>

                            ${F.draw(f)}

                            <small>${F.foods[f][0]}</small>

                            <small class="k-food-status">

                                ${{
                                    idle: F.foods[f][1] === 0
                                        ? 'Servir' : 'Preparar',
                                    cook: 'Cocinando…',
                                    ready: '¡Recoger!',
                                    burn: 'Quemado: limpiar'
                                }[stations[i].state]}

                            </small>

                            ${['cook', 'ready'].includes(
                                stations[i].state
                            ) ? `
                                <div class="k-food-progress">
                                    <i></i>
                                </div>
                            ` : ''}

                        </button>

                    `).join('')}

                </div>

                <div class="k-tray-label">
                    Tu bandeja · ${tray.length}/${order.length}
                </div>

                <div class="k-tray">

                    ${tray.length
                        ? tray.map((f, i) => `

                            <button class="k-tray-item"
                                data-remove="${i}"
                                title="Retirar ${F.foods[f][0]}"
                                ${locked}>

                                ${F.draw(f)}

                            </button>

                        `).join('')

                        : '<span class="k-empty-tray">Bandeja vacía</span>'}

                </div>

                <div class="k-actions">

                    <button class="btn"
                        data-clear ${locked}>
                        Vaciar bandeja
                    </button>

                    <button class="btn btn-primary"
                        data-serve ${locked}>
                        Entregar pedido →
                    </button>

                </div>

            </div>

            <p class="k-msg" aria-live="polite">
                ${esc(msg)}
            </p>
        `;

        updateStations();

    }

    /* EMOCIONES */

    function updateCustomer() {

        const patience = Math.max(0, time / max * 100);

        let newMood = 'angry';

        if (patience >= 80) {
            newMood = 'happy';
        } else if (patience >= 60) {
            newMood = 'calm';
        } else if (patience >= 30) {
            newMood = 'impatient';
        }

        if (newMood !== customerMood) {

            customerMood = newMood;
            customerText = C.moods[newMood].text;

            const avatar = root.querySelector('#k-client-avatar');
            const bubble = root.querySelector('#k-customer-dialogue');
            const badge = root.querySelector('#k-client-mood');

            if (avatar) {
                avatar.dataset.mood = newMood;
            }

            if (bubble) {
                bubble.textContent = customerText;
            }

            if (badge) {
                badge.dataset.mood = newMood;
                badge.textContent = C.moods[newMood].label;
            }

            if (newMood === 'impatient') {

                clearTimeout(dialogueTimer);
                chefSay('impatient', 'impatient');

            }

            if (newMood === 'angry') {

                clearTimeout(dialogueTimer);
                chefSay('angry', 'surprised');

            }

        }

        const bar = root.querySelector('#k-bar');
        const timer = root.querySelector('#k-time');
        const percentage = root.querySelector('#k-percentage');

        if (bar) {
            bar.style.width = patience + '%';
            bar.style.background = C.moods[newMood].color;
        }

        if (timer) {
            timer.textContent = Math.ceil(time) + ' s';
        }

        if (percentage) {
            percentage.textContent = Math.ceil(patience) + '%';
        }

    }

    /* ESTACIONES */

    function updateStations() {

        root.querySelectorAll('[data-food]').forEach((b, i) => {

            const s = stations[i];

            if (!s) return;

            const progress = b.querySelector('.k-food-progress i');
            const status = b.querySelector('.k-food-status');

            if (s.state === 'cook') {

                if (progress) {
                    progress.style.width = Math.max(
                        0, 100 - s.t / difficulty().cooking * 100
                    ) + '%';
                }

                if (status) {
                    status.textContent =
                        'Cocinando ' + s.t.toFixed(1) + ' s';
                }

            }

            if (s.state === 'ready') {

                if (progress) {
                    progress.style.width =
                        Math.max(0, s.t / 5 * 100) + '%';
                }

                if (status) {
                    status.textContent =
                        '¡Recoger! ' + s.t.toFixed(1) + ' s';
                }

            }

        });

    }

    /* ENTREGAR PEDIDOS */

    function finish(ok, expired = false) {

        if (phase !== 'cook') return;

        clearTimers();

        phase = 'result';
        attempts++;

        if (ok) {

            served++;
            combo++;

            bestCombo = Math.max(bestCombo, combo);

            const d = difficulty();

            const reward = mode === 'study'
                ? d.studyReward
                : d.freeReward;

            const tip = time / max >= .7 ? 5 : 0;
            const restaurantReward = world * 5;
            const bonus = comboReward();
            const specialBonus = customer.special ? 50 : 0;

            const total = reward + tip +
                restaurantReward + bonus + specialBonus;

            saved.coins += total;
            earnedCoins += total;

            saved.best = Math.max(saved.best, served);

            customerMood = 'celebrate';

            customerText = customer.special
                ? '¡Delicioso, gemela! Volveré pronto.'
                : '¡Delicioso! Muchas gracias.';

            chefSay(
                customer.special ? 'specialServed' : 'served',
                'celebrate'
            );

            if (!customer.special) {

                if (combo % 10 === 0) {
                    chefSay('combo10', 'celebrate');
                } else if (combo % 5 === 0) {
                    chefSay('combo5', 'celebrate');
                } else if (combo % 3 === 0) {
                    chefSay('combo3', 'celebrate');
                }

            }

            msg = `¡Pedido correcto! +${total} monedas.`;

            if (tip) {
                msg += ` Propina: +${tip}.`;
            }

            if (bonus) {
                msg += ` ¡COMBO x${combo}! +${bonus}.`;
            }

            if (specialBonus) {
                msg += ' ¡BONO GEMELAS! +50 monedas.';
            }

            save();

        } else {

            lives--;
            combo = 0;

            customerMood = expired ? 'leave' : 'angry';

            customerText = expired
                ? 'Ya no puedo esperar.'
                : '¡Esto no es lo que pedí!';

            chefSay('wrong', 'sad');

            msg = expired
                ? 'El cliente perdió la paciencia.'
                : 'El pedido era incorrecto.';

            msg += ' ¡Tú puedes, Erica!';

        }

        render();

        if (ok) {

            dialogueTimer = setTimeout(() => {

                if (phase === 'result') {
                    chefSay('goodbye', 'happy');
                }

            }, 1800);

        }

        resultTimer = setTimeout(() => {

            if (phase !== 'result') return;

            if (lives <= 0) {
                endGame();
                return;
            }

            if (
                mode === 'study' &&
                ok &&
                served % 3 === 0 &&
                getPool().length
            ) {
                challenge();
                return;
            }

            next(msg);

        }, ok ? 3400 : 2200);

    }

    /* DESAFÍOS EDUCATIVOS */

    function challenge() {

        clearTimers();

        phase = 'quiz';
        answered = false;

        const pool = getPool();

        if (!pool.length) {
            next('Banco de preguntas no disponible.');
            return;
        }

        const missed = pool.filter(
            q => saved.missed.includes(q.q)
        );

        let candidates = (
            missed.length && Math.random() < .6
                ? missed : pool
        ).filter(q => q.q !== lastQuestion);

        question = pick(
            candidates.length ? candidates : pool
        );

        lastQuestion = question.q;

        chefSay('study', 'happy');

        root.innerHTML = head() + `

            <div class="k-challenge">

                ${chefPanel()}

                <p class="eyebrow">
                    DESCANSO EDUCATIVO · SIN TEMPORIZADOR
                </p>

                <small>
                    ${esc(question.materia || 'PHUMA')}
                </small>

                <h2>${esc(question.q)}</h2>

                ${question.a.map((a, i) => `

                    <button class="k-choice"
                        data-answer="${i}">
                        ${esc(a)}
                    </button>

                `).join('')}

                <p id="k-feedback"
                    aria-live="polite"></p>

                <div class="k-actions">

                    <button class="btn" data-menu>
                        Volver al mapa
                    </button>

                    <button class="btn btn-primary"
                        data-next disabled>
                        Continuar cocinando
                    </button>

                </div>

            </div>
        `;

    }

    /* RESPONDER PREGUNTA */

    function answerQuestion(i) {

        if (phase !== 'quiz' || answered) return;

        answered = true;

        const previousLevel = academicLevel();
        const ok = i === question.correct;

        if (ok) {

            saved.correct++;
            saved.coins += 20;
            earnedCoins += 20;

            saved.missed = saved.missed.filter(
                q => q !== question.q
            );

            chefSay('correct', 'celebrate');

        } else {

            if (!saved.missed.includes(question.q)) {
                saved.missed.push(question.q);
            }

            chefSay('incorrect', 'sad');

        }

        save();

        root.querySelectorAll('[data-answer]')
            .forEach((b, index) => {

                b.disabled = true;

                if (index === question.correct) {
                    b.classList.add('k-answer-correct');
                } else if (index === i) {
                    b.classList.add('k-answer-wrong');
                }

            });

        let feedback = ok
            ? '¡Correcto! +20 monedas. '
            : 'Respuesta correcta: ' +
              question.a[question.correct] + '. ';

        feedback += question.why || '';

        if (academicLevel() > previousLevel) {
            feedback += ' ¡Nuevo restaurante desbloqueado!';
        }

        const el = root.querySelector('#k-feedback');

        el.textContent = feedback;

        el.className = ok
            ? 'k-feedback-correct'
            : 'k-feedback-wrong';

        root.querySelector('.k-wallet').textContent =
            '🪙 ' + saved.coins;

        root.querySelector('.k-stats span').textContent =
            '📚 ' + saved.correct + ' aciertos';

        root.querySelector(
            '.k-level-card:nth-child(2) strong'
        ).textContent = (academicLevel() + 1) + '/5';

        root.querySelector('[data-next]').disabled = false;

    }

    /* RESULTADOS */

    function endGame() {

        clearTimers();

        phase = 'end';

        chefSay('end', 'celebrate');

        const accuracy = attempts
            ? Math.round(served / attempts * 100)
            : 0;

        root.innerHTML = head() + `

            <div class="k-results">

                ${chefPanel()}

                <h2>¡Buen trabajo, Erica!</h2>

                <div class="k-result-grid">

                    <div>
                        <strong>${served}</strong>
                        <small>Pedidos correctos</small>
                    </div>

                    <div>
                        <strong>${attempts - served}</strong>
                        <small>Pedidos perdidos</small>
                    </div>

                    <div>
                        <strong>${accuracy}%</strong>
                        <small>Precisión</small>
                    </div>

                    <div>
                        <strong>🔥 x${bestCombo}</strong>
                        <small>Mejor combo</small>
                    </div>

                    <div class="k-result-coins">
                        <strong>🪙 ${earnedCoins}</strong>
                        <small>Monedas ganadas</small>
                    </div>

                </div>

                <p class="k-love-message">
                    Vamos amor, tú puedes,
                    tú serás mi doctora,
                    así que con calma y un pasito a la vez. ♡
                </p>

                <div class="k-actions">

                    <button class="btn btn-primary"
                        data-start="${world}">
                        Volver a jugar
                    </button>

                    <button class="btn" data-menu>
                        Volver al mapa
                    </button>

                </div>

            </div>
        `;

    }

    /* EVENTOS */

    root.addEventListener('click', e => {

        const b = e.target.closest('button');

        if (!b || b.disabled) return;

        const d = b.dataset;

        if ('menu' in d) {
            menu();
            return;
        }

        if ('start' in d) {

            const i = Number(d.start);

            if (worlds[i] && saved.correct >= worlds[i][2]) {
                start(i);
            }

            return;

        }

        if ('upgrade' in d) {

            if (saved.coins >= 100 && saved.upgrade < 3) {

                saved.coins -= 100;
                saved.upgrade++;

                save();
                menu();

            }

            return;

        }

        if ('answer' in d) {
            answerQuestion(Number(d.answer));
            return;
        }

        if ('next' in d && phase === 'quiz' && answered) {
            next();
            return;
        }

        if (phase !== 'cook') return;

        /* PREPARAR ALIMENTOS */

        if ('food' in d) {

            const i = Number(d.food);
            const s = stations[i];
            const f = worlds[world][3][i];

            if (!s) return;

            if (s.state === 'idle') {

                if (F.foods[f][1] === 0) {

                    tray.push(f);

                } else {

                    s.state = 'cook';
                    s.t = difficulty().cooking;

                    if (
                        (customerMood === 'happy' ||
                         customerMood === 'calm') &&
                        !(customer.special && chefMood === 'surprised')
                    ) {

                        clearTimeout(dialogueTimer);
                        chefSay('cooking', 'focused');

                    }

                }

            } else if (s.state === 'ready') {

                tray.push(f);
                s.state = 'idle';

            } else if (s.state === 'burn') {

                s.state = 'idle';

            }

            render();
            return;

        }

        /* RETIRAR ALIMENTOS */

        if ('remove' in d) {

            tray.splice(Number(d.remove), 1);

            render();
            return;

        }

        if ('clear' in d) {

            tray = [];

            render();
            return;

        }

        /* ENTREGAR */

        if ('serve' in d) {

            if (!tray.length) {

                msg = 'Primero debes preparar el pedido.';

                render();
                return;

            }

            const ok =
                [...tray].sort().join('|') ===
                [...order].sort().join('|');

            finish(ok);

        }

    });

    /* TEMPORIZADOR */

    setInterval(() => {

        if (
            phase !== 'cook' ||
            !document.getElementById('juegos')
                ?.classList.contains('active') ||
            document.hidden
        ) return;

        time = Math.max(0, time - .25);

        if (time <= 0) {

            finish(false, true);
            return;

        }

        let changed = false;
        let burned = false;

        stations.forEach(s => {

            if (s.state === 'cook' || s.state === 'ready') {

                s.t -= .25;

                if (s.t <= 0) {

                    if (s.state === 'cook') {

                        s.state = 'ready';
                        s.t = 5;

                    } else {

                        s.state = 'burn';
                        s.t = 0;
                        burned = true;

                    }

                    changed = true;

                }

            }

        });

        updateCustomer();

        if (burned) {

            clearTimeout(dialogueTimer);
            chefSay('burned', 'surprised');

        }

        if (changed) {
            render();
        }

        updateStations();

    }, 250);

    /* INICIALIZAR */

    menu();

})();