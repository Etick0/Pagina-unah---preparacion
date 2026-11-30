/* =====================================================
   ERICA'S CLOSET ♡
   MOTOR PRINCIPAL DEL JUEGO
===================================================== */

(() => {

    "use strict";

    const STORAGE_KEY = "ericas_closet_v1";

    const Character = window.ClosetCharacter;
    const Items = window.ClosetItems;
    const Scenes = window.ClosetScenes;
    const Dialogues = window.ClosetDialogues;

    let root;

    const clone = value =>
        JSON.parse(JSON.stringify(value));

    const escapeHTML = value =>
        String(value ?? "")
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#39;");

    const list = value =>
        Array.isArray(value)
            ? value
            : Object.values(value || {});


    /* =================================================
       CONFIGURACIÓN
    ================================================= */

    const CONFIG = {

        initialCoins: 250,

        correctReward: 20,

        streakReward: 50,

        streakGoal: 5,

        maxHistory: 50,

        maxAlbum: 50,

        idleTime: 45000

    };

    const categoryIcons = {

        hair: "scissors",
        face: "smile",
        makeup: "sparkles",
        skin: "palette",
        eyes: "eye",
        tops: "shirt",
        top: "shirt",
        bottoms: "pants",
        bottom: "pants",
        dresses: "dress",
        dress: "dress",
        jackets: "shirt",
        jacket: "shirt",
        shoes: "shoe",
        jewelry: "gem",
        glasses: "glasses",
        accessories: "bag"

    };

    const categoryNames = {

        hair: "Cabello",
        face: "Rostro",
        makeup: "Maquillaje",
        skin: "Piel",
        eyes: "Ojos",
        tops: "Blusas",
        top: "Blusas",
        bottoms: "Pantalones",
        bottom: "Pantalones",
        dresses: "Vestidos",
        dress: "Vestidos",
        jackets: "Chaquetas",
        jacket: "Chaquetas",
        shoes: "Zapatos",
        jewelry: "Joyas",
        glasses: "Lentes",
        accessories: "Accesorios"

    };


    /* =================================================
       ICONOS SVG
    ================================================= */

    const icons = {

        heart: `
            <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8Z"/>
        `,

        shirt: `
            <path d="m8 3-5 3-2 5 5 2 1-3v11h10V10l1 3 5-2-2-5-5-3a4 4 0 0 1-8 0Z"/>
        `,

        dress: `
            <path d="m8 2 2 5h4l2-5 2 2-3 7 6 10H3l6-10-3-7Z"/>
            <path d="M9 11h6"/>
        `,

        pants: `
            <path d="M5 3h14l2 18h-7l-2-12-2 12H3Z"/>
            <path d="M5 7h14"/>
        `,

        shoe: `
            <path d="M3 4h5l4 9 8 3 2 4H2v-5Z"/>
        `,

        bag: `
            <rect x="3" y="7" width="18" height="14" rx="3"/>
            <path d="M8 7V5a4 4 0 0 1 8 0v2"/>
        `,

        gem: `
            <path d="m3 8 4-5h10l4 5-9 13Z"/>
            <path d="M3 8h18M7 3l5 18 5-18"/>
        `,

        scissors: `
            <circle cx="6" cy="6" r="3"/>
            <circle cx="6" cy="18" r="3"/>
            <path d="m8 8 13 13M8 16 21 3"/>
        `,

        smile: `
            <circle cx="12" cy="12" r="9"/>
            <path d="M8 14q4 5 8 0M9 9h.01M15 9h.01"/>
        `,

        eye: `
            <path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7-10-7-10-7Z"/>
            <circle cx="12" cy="12" r="3"/>
        `,

        glasses: `
            <circle cx="6" cy="13" r="4"/>
            <circle cx="18" cy="13" r="4"/>
            <path d="M10 13h4M2 12l2-7M22 12l-2-7"/>
        `,

        sparkles: `
            <path d="m12 2 2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5Z"/>
        `,

        palette: `
            <path d="M12 3a9 9 0 1 0 0 18h2a2 2 0 0 0 0-4h-1a2 2 0 0 1 0-4h5a3 3 0 0 0 3-3c0-4-4-7-9-7Z"/>
            <path d="M7 10h.01M10 6h.01M16 7h.01M6 15h.01"/>
        `,

        camera: `
            <path d="M3 7h4l2-3h6l2 3h4v14H3Z"/>
            <circle cx="12" cy="13" r="4"/>
        `,

        save: `
            <path d="M3 3h15l3 3v15H3Z"/>
            <path d="M7 3v6h10V3M7 21v-8h10v8"/>
        `,

        undo: `
            <path d="M9 14 3 8l6-6M3 8h11a7 7 0 0 1 0 14"/>
        `,

        redo: `
            <path d="m15 14 6-6-6-6M21 8H10a7 7 0 0 0 0 14"/>
        `,

        shuffle: `
            <path d="M3 5h3c5 0 7 14 12 14h3M17 15l4 4-4 4M3 19h3c5 0 7-14 12-14h3M17 1l4 4-4 4"/>
        `,

        search: `
            <circle cx="10" cy="10" r="6"/>
            <path d="m15 15 6 6"/>
        `,

        lock: `
            <rect x="5" y="10" width="14" height="11" rx="2"/>
            <path d="M8 10V6a4 4 0 0 1 8 0v4"/>
        `,

        check: `
            <path d="m4 12 5 5L20 6"/>
        `,

        close: `
            <path d="m6 6 12 12M18 6 6 18"/>
        `,

        arrow: `
            <path d="m9 5 7 7-7 7"/>
        `,

        user: `
            <circle cx="12" cy="7" r="4"/>
            <path d="M4 22v-3a8 8 0 0 1 16 0v3"/>
        `,

        users: `
            <circle cx="9" cy="7" r="4"/>
            <path d="M2 22v-3a7 7 0 0 1 14 0v3M17 3a4 4 0 0 1 0 8M18 15q5 1 4 7"/>
        `,

        book: `
            <path d="M12 5Q6 1 2 4v16q5-3 10 0 5-3 10 0V4q-4-3-10 1ZM12 5v15"/>
        `,

        image: `
            <rect x="3" y="3" width="18" height="18" rx="3"/>
            <circle cx="8" cy="8" r="2"/>
            <path d="m3 18 6-6 4 4 4-5 4 5"/>
        `,

        trophy: `
            <path d="M7 3h10v7a5 5 0 0 1-10 0ZM7 5H3v3a4 4 0 0 0 4 4M17 5h4v3a4 4 0 0 1-4 4M12 15v6M7 21h10"/>
        `,

        trash: `
            <path d="M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7M14 10v7"/>
        `,

        download: `
            <path d="M12 3v12m-5-5 5 5 5-5M3 16v5h18v-5"/>
        `

    };

    function icon(name) {

        return `
            <svg viewBox="0 0 24 24"
                 fill="none"
                 stroke="currentColor"
                 stroke-width="1.7"
                 stroke-linecap="round"
                 stroke-linejoin="round"
                 aria-hidden="true">
                ${icons[name] || icons.heart}
            </svg>
        `;

    }


    /* =================================================
       ESTADO INICIAL
    ================================================= */

    function initialState() {

        const freeItems = list(Items.getFreeItems());

        const freeScenes = list(Scenes.getFreeScenes());

        return {

            coins: CONFIG.initialCoins,

            correctAnswers: 0,

            totalAnswers: 0,

            streak: 0,

            bestStreak: 0,

            ownedItems: freeItems.map(
                item => typeof item === "string"
                    ? item
                    : item.id
            ),

            ownedScenes: freeScenes.map(
                scene => typeof scene === "string"
                    ? scene
                    : scene.id
            ),

            outfits: {

                erica: clone(
                    Items.defaultOutfits?.erica || {}
                ),

                erick: clone(
                    Items.defaultOutfits?.erick || {}
                )

            },

            scene: "closet",

            mode: "erica",

            editing: "erica",

            favorites: [],

            album: [],

            completedEvents: []

        };

    }


    /* =================================================
       GUARDADO AUTOMÁTICO
    ================================================= */

    function loadState() {

        const defaults = initialState();

        try {

            const raw = localStorage.getItem(
                STORAGE_KEY
            );

            if (!raw) return defaults;

            const saved = JSON.parse(raw);

            return {

                ...defaults,

                ...saved,

                outfits: {

                    erica: {

                        ...defaults.outfits.erica,

                        ...saved.outfits?.erica

                    },

                    erick: {

                        ...defaults.outfits.erick,

                        ...saved.outfits?.erick

                    }

                }

            };

        } catch (error) {

            console.warn(
                "No se pudo recuperar el vestidor.",
                error
            );

            return defaults;

        }

    }

    let state;

    function saveState() {

        try {

            localStorage.setItem(
                STORAGE_KEY,
                JSON.stringify(state)
            );

        } catch (error) {

            console.warn(
                "No se pudo guardar el progreso.",
                error
            );

        }

    }


    /* =================================================
       ESTADO TEMPORAL DE LA INTERFAZ
    ================================================= */

    let currentView = "wardrobe";

    let currentCategory = "tops";

    let currentFilter = "all";

    let currentSearch = "";

    let currentCollection = "all";

    let shopCharacter = "erica";

    let history = [];

    let future = [];

    let currentQuestion = null;

    let answeredQuestion = false;

    let previousQuestion = null;

    let idleTimer = null;

    let activeEvent = null;

    let dialogueText = {

        character: "erick",

        name: "Erick",

        text: "¡Hola, mi niña hermosa!",

        expression: "happy",

        index: 0,

        total: 1

    };

    const expressions = {

        erica: "happy",

        erick: "happy"

    };


    /* =================================================
       HISTORIAL: DESHACER Y REHACER
    ================================================= */

    function snapshot() {

        return clone({

            outfits: state.outfits,

            scene: state.scene,

            mode: state.mode,

            editing: state.editing

        });

    }

    function recordHistory() {

        history.push(snapshot());

        if (history.length > CONFIG.maxHistory) {

            history.shift();

        }

        future = [];

    }

    function restoreSnapshot(data) {

        state.outfits = clone(data.outfits);

        state.scene = data.scene;

        state.mode = data.mode;

        state.editing = data.editing;

        saveState();

        render();

    }

    function undo() {

        if (!history.length) return;

        future.push(snapshot());

        restoreSnapshot(history.pop());

        toast("Cambio deshecho.");

    }

    function redo() {

        if (!future.length) return;

        history.push(snapshot());

        restoreSnapshot(future.pop());

        toast("Cambio recuperado.");

    }


    /* =================================================
       MONEDAS
    ================================================= */

    function addCoins(amount) {

        state.coins += Math.max(0, amount);

        saveState();

        updateWallet();

    }

    function spendCoins(amount) {

        amount = Math.max(0, Number(amount) || 0);

        if (state.coins < amount) {

            playDialogue(
                Dialogues.get("insufficientCoins")
            );

            toast(
                "Necesitas más monedas.",
                "error"
            );

            return false;

        }

        state.coins -= amount;

        saveState();

        updateWallet();

        return true;

    }

    function updateWallet() {

        root.querySelectorAll(
            "[data-closet-coins]"
        ).forEach(element => {

            element.textContent = state.coins;

        });

    }

    function coin() {

        return `
            <span class="closet-coin">♡</span>
        `;

    }


    /* =================================================
       NOTIFICACIONES
    ================================================= */

    function toast(message, type = "success") {

        let container = root.querySelector(
            ".closet-toast-container"
        );

        if (!container) {

            container = document.createElement("div");

            container.className =
                "closet-toast-container";

            container.setAttribute(
                "aria-live",
                "polite"
            );

            root.appendChild(container);

        }

        const notification =
            document.createElement("div");

        notification.className =
            `closet-toast ${type}`;

        notification.innerHTML = `

            <span class="closet-toast-icon">

                ${type === "error" ? "!" : "♡"}

            </span>

            <span>${escapeHTML(message)}</span>

        `;

        container.appendChild(notification);

        setTimeout(() => {

            notification.remove();

        }, 3500);

    }


    /* =================================================
       SISTEMA DE DIÁLOGOS
    ================================================= */

    function playDialogue(conversation) {

        if (!Dialogues) return;

        Dialogues.play(

            conversation,

            dialogue => {

                dialogueText = dialogue;

                expressions[dialogue.character] =
                    dialogue.expression || "happy";

                updateDialogue();

                updateStage();

            },

            () => {

                expressions.erica = "happy";

                expressions.erick = "happy";

                updateStage();

            }

        );

    }

    function dialogueMarkup() {

        return `

            <div class="closet-dialogue"
                 data-character="${escapeHTML(dialogueText.character)}">

                <div class="closet-dialogue-avatar">

                    ${icon("heart")}

                </div>

                <div class="closet-dialogue-content">

                    <span class="closet-dialogue-name">

                        ${escapeHTML(dialogueText.name)} ♡

                    </span>

                    <p class="closet-dialogue-text">

                        ${escapeHTML(dialogueText.text)}

                    </p>

                </div>

                <button
                    class="closet-dialogue-next"
                    data-action="next-dialogue"
                    aria-label="Siguiente diálogo">

                    ${icon("arrow")}

                </button>

            </div>

        `;

    }

    function updateDialogue() {

        const container = root.querySelector(
            "#closetDialogue"
        );

        if (container) {

            container.innerHTML =
                dialogueMarkup();

        }

    }


    /* =================================================
       EFECTOS VISUALES
    ================================================= */

    function hearts() {

        const effects = root.querySelector(
            ".closet-effects"
        );

        if (!effects) return;

        for (let i = 0; i < 12; i++) {

            const particle =
                document.createElement("span");

            particle.className =
                "closet-heart-particle";

            particle.textContent = "♥";

            particle.style.setProperty(
                "--x",
                `${15 + Math.random() * 70}%`
            );

            particle.style.setProperty(
                "--y",
                `${10 + Math.random() * 40}%`
            );

            particle.style.setProperty(
                "--delay",
                `${Math.random() * .5}s`
            );

            particle.style.setProperty(
                "--particle-size",
                `${15 + Math.random() * 20}px`
            );

            effects.appendChild(particle);

            setTimeout(
                () => particle.remove(),
                2500
            );

        }

    }

    function sparkles() {

        const effects = root.querySelector(
            ".closet-effects"
        );

        if (!effects) return;

        for (let i = 0; i < 10; i++) {

            const particle =
                document.createElement("span");

            particle.className =
                "closet-sparkle";

            particle.textContent = "✦";

            particle.style.setProperty(
                "--x",
                `${10 + Math.random() * 80}%`
            );

            particle.style.setProperty(
                "--y",
                `${10 + Math.random() * 80}%`
            );

            particle.style.setProperty(
                "--delay",
                `${Math.random() * .4}s`
            );

            effects.appendChild(particle);

            setTimeout(
                () => particle.remove(),
                1500
            );

        }

    }


    /* =================================================
       PRENDAS Y CATEGORÍAS
    ================================================= */

    function normalizeCategory(category) {

        const aliases = {

            tops: "top",

            bottoms: "bottom",

            dresses: "dress",

            jackets: "jacket"

        };

        return aliases[category] || category;

    }

    function getCharacterItems(characterId) {

        return list(
            Items.getItems(characterId)
        );

    }

    function getCategoryItems(
        characterId,
        category
    ) {

        const normalized =
            normalizeCategory(category);

        return getCharacterItems(characterId)
            .filter(item =>

                normalizeCategory(item.category)
                    === normalized

            );

    }

    function getCategories(characterId) {

        const items =
            getCharacterItems(characterId);

        const categories = [

            ...new Set(
                items.map(item => item.category)
            )

        ];

        const order = [

            "hair",
            "skin",
            "face",
            "eyes",
            "makeup",
            "tops",
            "top",
            "bottoms",
            "bottom",
            "dresses",
            "dress",
            "jackets",
            "jacket",
            "shoes",
            "jewelry",
            "glasses",
            "accessories"

        ];

        return categories.sort((a, b) => {

            const indexA = order.indexOf(a);

            const indexB = order.indexOf(b);

            return (
                (indexA < 0 ? 99 : indexA) -
                (indexB < 0 ? 99 : indexB)
            );

        });

    }

    function ownsItem(itemId) {

        const item = Items.getItem(itemId);

        return (

            Number(item?.price || 0) === 0 ||

            state.ownedItems.includes(itemId)

        );

    }

    function itemEquipped(itemId) {

        return Object.values(
            state.outfits[state.editing] || {}
        ).some(value => {

            if (Array.isArray(value)) {

                return value.includes(itemId);

            }

            return value === itemId;

        });

    }

    function buyItem(itemId) {

        const item = Items.getItem(itemId);

        if (!item) return false;

        if (ownsItem(itemId)) return true;

        if (!spendCoins(item.price)) {

            return false;

        }

        state.ownedItems.push(itemId);

        saveState();

        toast(
            `¡Compraste ${item.name}!`
        );

        playDialogue(
            Dialogues.get("purchase")
        );

        return true;

    }


    /* =================================================
       EQUIPAR PRENDAS
    ================================================= */

    function equipItem(itemId) {

        const item = Items.getItem(itemId);

        if (!item) return;

        if (!ownsItem(itemId)) {

            openPurchaseModal(item);

            return;

        }

        recordHistory();

        const outfit =
            state.outfits[state.editing];

        const category =
            normalizeCategory(item.category);

        outfit[category] = itemId;

        if (item.category !== category) {

            delete outfit[item.category];

        }

        if (category === "dress") {

            delete outfit.top;

            delete outfit.tops;

            delete outfit.bottom;

            delete outfit.bottoms;

        }

        if (
            category === "top" ||
            category === "bottom"
        ) {

            delete outfit.dress;

            delete outfit.dresses;

        }

        saveState();

        render();

        sparkles();

        playDialogue(

            Dialogues.getItemReaction(
                item,
                state.editing
            )

        );

    }

    function removeItem() {

        const category =
            normalizeCategory(currentCategory);

        const protectedCategories = [

            "skin",
            "face",
            "eyes",
            "hair",
            "top",
            "bottom",
            "dress"

        ];

        if (protectedCategories.includes(category)) {

            toast(
                "Selecciona otra prenda para reemplazarla."
            );

            return;

        }

        recordHistory();

        delete state.outfits[state.editing][category];

        delete state.outfits[state.editing][currentCategory];

        saveState();

        render();

        toast("Prenda retirada.");

    }


    /* =================================================
       CONJUNTO ALEATORIO
    ================================================= */

    function randomOutfit() {

        recordHistory();

        const outfit =
            state.outfits[state.editing];

        const categories = [

            "top",
            "bottom",
            "shoes",
            "hair",
            "accessories",
            "jewelry"

        ];

        delete outfit.dress;

        delete outfit.dresses;

        categories.forEach(category => {

            const available = getCategoryItems(
                state.editing,
                category
            ).filter(item => ownsItem(item.id));

            if (!available.length) return;

            const item = available[
                Math.floor(
                    Math.random() * available.length
                )
            ];

            outfit[category] = item.id;

        });

        saveState();

        render();

        sparkles();

        playDialogue(

            Dialogues.get(
                state.editing === "erica"
                    ? "ericaOutfit"
                    : "erickOutfit"
            )

        );

    }


    /* =================================================
       RENDERIZADO DE PERSONAJES
    ================================================= */

    function drawCharacter(
        characterId,
        outfits = state.outfits
    ) {

        const outfit =
            outfits[characterId] || {};

        const layers = Items.buildLayers(
            characterId,
            outfit
        );

        const options = {

            ...outfit,

            outfit,

            layers,

            expression: expressions[characterId],

            mood: expressions[characterId]

        };

        return Character.render(
            characterId,
            options
        );

    }

    function characterMarkup() {

        const characters =

            state.mode === "couple"

                ? ["erica", "erick"]

                : [state.mode];

        return characters.map(characterId => `

            <div class="closet-doll"
                 data-character="${characterId}"
                 data-action="edit-character"
                 data-id="${characterId}">

                ${drawCharacter(characterId)}

                <span class="closet-doll-name">

                    ${characterId === "erica"
                        ? "Erica"
                        : "Erick"} ♡

                </span>

            </div>

        `).join("");

    }


    /* =================================================
       ESCENARIOS
    ================================================= */

    function drawScene(sceneId) {

        const scene = Scenes.getScene(sceneId);

        if (typeof Scenes.render === "function") {

            return Scenes.render(sceneId);

        }

        if (typeof Scenes.draw === "function") {

            return Scenes.draw(sceneId);

        }

        if (typeof scene?.render === "function") {

            return scene.render();

        }

        if (typeof scene?.svg === "function") {

            return scene.svg();

        }

        if (typeof scene?.svg === "string") {

            return scene.svg;

        }

        return `

            <svg viewBox="0 0 800 720"
                 class="closet-scene-svg">

                <rect width="800"
                      height="720"
                      fill="#F7DCE8"/>

                <rect y="560"
                      width="800"
                      height="160"
                      fill="#EAD9C2"/>

                <ellipse cx="400"
                         cy="650"
                         rx="260"
                         ry="45"
                         fill="#FFF0F6"/>

            </svg>

        `;

    }

    function ownsScene(sceneId) {

        const scene = Scenes.getScene(sceneId);

        return (

            Number(scene?.price || 0) === 0 ||

            state.ownedScenes.includes(sceneId)

        );

    }

    function changeScene(sceneId) {

        const scene = Scenes.getScene(sceneId);

        if (!scene) return;

        if (!ownsScene(sceneId)) {

            openModal(`

                <h2>Desbloquear escenario</h2>

                <div class="closet-modal-preview">

                    ${drawScene(sceneId)}

                </div>

                <p>

                    ${escapeHTML(scene.name)}

                    cuesta ${Number(scene.price || 0)}
                    monedas.

                </p>

                <div class="closet-modal-actions">

                    <button class="closet-btn"
                            data-action="close-modal">

                        Cancelar

                    </button>

                    <button
                        class="closet-btn closet-btn-primary"
                        data-action="buy-scene"
                        data-id="${escapeHTML(sceneId)}">

                        Comprar

                    </button>

                </div>

            `);

            return;

        }

        recordHistory();

        state.scene = sceneId;

        currentView = "wardrobe";

        saveState();

        render();

        playDialogue(
            Dialogues.getScene(sceneId)
        );

    }


    /* =================================================
       ACTUALIZAR ESCENARIO
    ================================================= */

    function updateStage() {

        const container = root.querySelector(
            ".closet-stage-characters"
        );

        if (container) {

            container.innerHTML =
                characterMarkup();

        }

    }

    function stageMarkup() {

        const scene = Scenes.getScene(
            state.scene
        );

        return `

            <div class="closet-stage"
                 id="closetStage"
                 data-mode="${escapeHTML(state.mode)}">

                <div class="closet-stage-background">

                    ${drawScene(state.scene)}

                </div>

                <div class="closet-stage-characters">

                    ${characterMarkup()}

                </div>

                <span class="closet-stage-label">

                    ${escapeHTML(
                        scene?.name || "Mi vestidor"
                    )}

                </span>

                <div class="closet-stage-tools">

                    <button class="closet-icon-btn"
                            data-action="undo"
                            title="Deshacer"
                            ${history.length ? "" : "disabled"}>

                        ${icon("undo")}

                    </button>

                    <button class="closet-icon-btn"
                            data-action="redo"
                            title="Rehacer"
                            ${future.length ? "" : "disabled"}>

                        ${icon("redo")}

                    </button>

                    <button class="closet-icon-btn"
                            data-action="photo"
                            title="Tomar fotografía">

                        ${icon("camera")}

                    </button>

                </div>

                <div class="closet-effects"></div>

            </div>

        `;

    }


    /* =================================================
       SELECTOR DE PERSONAJES
    ================================================= */

    function characterSelector() {

        return `

            <div class="closet-character-selector">

                ${[

                    ["erica", "Erica", "heart"],

                    ["erick", "Erick", "user"],

                    ["couple", "Ambos", "users"]

                ].map(([id, name, symbol]) => `

                    <button
                        class="closet-character-btn
                            ${state.mode === id
                                ? "active"
                                : ""}"

                        data-action="character"
                        data-id="${id}">

                        ${icon(symbol)}

                        ${name}

                    </button>

                `).join("")}

            </div>

            ${state.mode === "couple" ? `

                <div class="closet-character-selector">

                    <button
                        class="closet-character-btn
                            ${state.editing === "erica"
                                ? "active"
                                : ""}"

                        data-action="edit-character"
                        data-id="erica">

                        Vestir a Erica

                    </button>

                    <button
                        class="closet-character-btn
                            ${state.editing === "erick"
                                ? "active"
                                : ""}"

                        data-action="edit-character"
                        data-id="erick">

                        Vestir a Erick

                    </button>

                </div>

            ` : ""}

        `;

    }


    /* =================================================
       BARRA DE CATEGORÍAS
    ================================================= */

    function sidebarMarkup() {

        const categories = getCategories(
            state.editing
        );

        if (!categories.includes(currentCategory)) {

            currentCategory =
                categories.find(category =>

                    normalizeCategory(category)
                        === "top"

                ) || categories[0] || "tops";

        }

        return `

            <aside class="closet-sidebar">

                ${categories.map(category => `

                    <button
                        class="closet-category
                            ${currentCategory === category
                                ? "active"
                                : ""}"

                        data-action="category"
                        data-id="${escapeHTML(category)}">

                        ${icon(
                            categoryIcons[category]
                                || "heart"
                        )}

                        <span>

                            ${escapeHTML(
                                categoryNames[category]
                                    || category
                            )}

                        </span>

                    </button>

                `).join("")}

            </aside>

        `;

    }


    /* =================================================
       MINIATURAS DE PRENDAS
    ================================================= */

    function thumbnail(item) {

        if (typeof Items.thumbnail === "function") {

            return Items.thumbnail(item.id);

        }

        return Items.draw(item.id);

    }

    function itemCard(item, shop = false) {

        const owned = ownsItem(item.id);

        const equipped = itemEquipped(item.id);

        const favorite = state.favorites.includes(
            item.id
        );

        return `

            <div class="closet-item
                ${owned ? "" : "locked"}
                ${equipped ? "equipped" : ""}">

                <button
                    class="closet-item-preview"
                    style="border:0"
                    data-action="${shop
                        ? "shop-item"
                        : "equip-item"}"

                    data-id="${escapeHTML(item.id)}"

                    aria-label="${escapeHTML(item.name)}">

                    ${thumbnail(item)}

                </button>

                ${!owned ? `

                    <span class="closet-item-lock">

                        ${icon("lock")}

                    </span>

                ` : ""}

                ${equipped && !shop ? `

                    <span class="closet-equipped-badge">

                        Equipado

                    </span>

                ` : ""}

                <span class="closet-item-name">

                    ${escapeHTML(item.name)}

                </span>

                <span class="closet-item-price">

                    ${owned

                        ? `<span class="closet-item-owned">
                                Disponible
                           </span>`

                        : `${coin()}
                           ${Number(item.price || 0)}`

                    }

                </span>

                ${shop ? `

                    <button
                        class="closet-buy-btn
                            ${owned ? "owned" : ""}"

                        data-action="shop-item"

                        data-id="${escapeHTML(item.id)}"

                        ${owned ? "disabled" : ""}>

                        ${owned ? "Comprado" : "Comprar"}

                    </button>

                ` : ""}

                <button
                    class="closet-icon-btn"
                    style="
                        width:28px;
                        height:28px;
                        margin:5px auto 0;
                        color:${favorite
                            ? "#B9577E"
                            : "#99838D"};
                    "

                    data-action="favorite-item"
                    data-id="${escapeHTML(item.id)}"

                    aria-label="Marcar como favorito">

                    ${favorite ? "♥" : "♡"}

                </button>

            </div>

        `;

    }


    /* =================================================
       FILTRAR GUARDARROPA
    ================================================= */

    function filteredItems() {

        let items = getCategoryItems(

            state.editing,

            currentCategory

        );

        if (currentFilter === "owned") {

            items = items.filter(
                item => ownsItem(item.id)
            );

        }

        if (currentFilter === "locked") {

            items = items.filter(
                item => !ownsItem(item.id)
            );

        }

        if (currentFilter === "favorites") {

            items = items.filter(item =>

                state.favorites.includes(item.id)

            );

        }

        if (currentSearch.trim()) {

            const search =
                currentSearch.toLowerCase().trim();

            items = items.filter(item =>

                String(item.name)
                    .toLowerCase()
                    .includes(search)

            );

        }

        return items;

    }

    function updateItems() {

        const grid = root.querySelector(
            "#closetItemGrid"
        );

        const count = root.querySelector(
            "#closetItemCount"
        );

        if (!grid) return;

        const items = filteredItems();

        grid.innerHTML = items.length

            ? items.map(
                item => itemCard(item)
            ).join("")

            : emptyMarkup(
                "No hay prendas",
                "Prueba con otra categoría o filtro."
            );

        if (count) {

            count.textContent =
                `${items.length} prendas`;

        }

    }


    /* =================================================
       PANEL DEL GUARDARROPA
    ================================================= */

    function wardrobePanel() {

        return `

            <aside class="closet-wardrobe">

                <div class="closet-panel-header">

                    <div>

                        <h3 class="closet-panel-title">

                            Guardarropa

                        </h3>

                        <p class="closet-panel-subtitle">

                            Vestidor de

                            ${state.editing === "erica"
                                ? "Erica"
                                : "Erick"}

                        </p>

                    </div>

                    <span class="closet-item-count"
                          id="closetItemCount">

                        ${filteredItems().length} prendas

                    </span>

                </div>

                <label class="closet-search">

                    ${icon("search")}

                    <input
                        type="search"
                        id="closetSearch"
                        placeholder="Buscar ropa..."
                        value="${escapeHTML(currentSearch)}">

                </label>

                <div class="closet-filters">

                    ${[

                        ["all", "Todo"],

                        ["owned", "Mi ropa"],

                        ["locked", "Tienda"],

                        ["favorites", "Favoritos"]

                    ].map(([id, name]) => `

                        <button
                            class="closet-filter
                                ${currentFilter === id
                                    ? "active"
                                    : ""}"

                            data-action="filter"
                            data-id="${id}">

                            ${name}

                        </button>

                    `).join("")}

                </div>

                <div class="closet-item-grid"
                     id="closetItemGrid">

                    ${filteredItems().length

                        ? filteredItems().map(
                            item => itemCard(item)
                          ).join("")

                        : emptyMarkup(
                            "No hay prendas",
                            "Selecciona otra categoría."
                          )

                    }

                </div>

                <button
                    class="closet-remove-item"
                    data-action="remove-item">

                    Quitar accesorio seleccionado

                </button>

            </aside>

        `;

    }


    /* =================================================
       PANTALLA PRINCIPAL DEL VESTIDOR
    ================================================= */

    function wardrobeView() {

        return `

            <div class="closet-layout">

                ${sidebarMarkup()}

                <main class="closet-center">

                    ${characterSelector()}

                    ${stageMarkup()}

                    <div id="closetDialogue">

                        ${dialogueMarkup()}

                    </div>

                    <div class="closet-actions">

                        <button
                            class="closet-btn"
                            data-action="random-outfit">

                            ${icon("shuffle")}

                            Aleatorio

                        </button>

                        <button
                            class="closet-btn"
                            data-action="compliment">

                            ${icon("heart")}

                            Cumplido

                        </button>

                        <button
                            class="closet-btn closet-btn-primary"
                            data-action="save-outfit">

                            ${icon("save")}

                            Guardar

                        </button>

                    </div>

                    ${activeEvent ? `

                        <button
                            class="closet-btn closet-btn-gold"
                            data-action="complete-event">

                            ${icon("trophy")}

                            Finalizar evento

                        </button>

                    ` : ""}

                </main>

                ${wardrobePanel()}

            </div>

        `;

    }


    /* =================================================
       TIENDA DE ROPA
    ================================================= */

    function shopView() {

        let items = getCharacterItems(
            shopCharacter
        );

        if (currentCollection !== "all") {

            items = items.filter(item =>

                item.collection === currentCollection

            );

        }

        const collections = [

            ...new Set(
                getCharacterItems(shopCharacter)
                    .map(item => item.collection)
                    .filter(Boolean)
            )

        ];

        return `

            <section class="closet-shop">

                <div class="closet-shop-banner">

                    <div>

                        <h2>La boutique de Erica ♡</h2>

                        <p>

                            Descubre nuevas prendas y
                            crea tus conjuntos favoritos.

                        </p>

                    </div>

                    <div class="closet-wallet">

                        ${coin()}

                        <span data-closet-coins>

                            ${state.coins}

                        </span>

                    </div>

                </div>

                <div class="closet-character-selector">

                    <button
                        class="closet-character-btn
                            ${shopCharacter === "erica"
                                ? "active"
                                : ""}"

                        data-action="shop-character"
                        data-id="erica">

                        Erica

                    </button>

                    <button
                        class="closet-character-btn
                            ${shopCharacter === "erick"
                                ? "active"
                                : ""}"

                        data-action="shop-character"
                        data-id="erick">

                        Erick

                    </button>

                </div>

                <br>

                <select class="closet-select"
                        id="closetCollection">

                    <option value="all">

                        Todas las colecciones

                    </option>

                    ${collections.map(collection => `

                        <option
                            value="${escapeHTML(collection)}"

                            ${currentCollection === collection
                                ? "selected"
                                : ""}>

                            ${escapeHTML(
                                Items.collections?.[collection]?.name
                                    || collection
                            )}

                        </option>

                    `).join("")}

                </select>

                <div class="closet-shop-grid">

                    ${items.map(
                        item => itemCard(item, true)
                    ).join("")}

                </div>

            </section>

        `;

    }


    /* =================================================
       PANTALLA DE ESCENARIOS
    ================================================= */

    function scenesView() {

        return `

            <section class="closet-scenes">

                <div class="closet-panel-header">

                    <div>

                        <h2 class="closet-panel-title">

                            Nuestros lugares ♡

                        </h2>

                        <p class="closet-panel-subtitle">

                            Cada lugar guarda una historia.

                        </p>

                    </div>

                </div>

                <div class="closet-scene-grid">

                    ${list(Scenes.scenes).map(scene => `

                        <article class="closet-scene-card
                            ${state.scene === scene.id
                                ? "active"
                                : ""}">

                            <div class="closet-scene-preview">

                                ${drawScene(scene.id)}

                            </div>

                            ${!ownsScene(scene.id) ? `

                                <span class="closet-scene-lock">

                                    ${Number(scene.price || 0)}
                                    monedas

                                </span>

                            ` : ""}

                            <div class="closet-scene-info">

                                <h3>

                                    ${escapeHTML(scene.name)}

                                </h3>

                                <p>

                                    ${escapeHTML(
                                        scene.description || ""
                                    )}

                                </p>

                                <button
                                    class="closet-btn closet-btn-primary"

                                    data-action="scene"
                                    data-id="${escapeHTML(scene.id)}">

                                    ${ownsScene(scene.id)

                                        ? "Visitar"

                                        : "Desbloquear"

                                    }

                                </button>

                            </div>

                        </article>

                    `).join("")}

                </div>

            </section>

        `;

    }


    /* =================================================
       EVENTOS: NUESTRO FUTURO
    ================================================= */

    function eventsView() {

        return `

            <section class="closet-events">

                <div class="closet-panel-header">

                    <div>

                        <h2 class="closet-panel-title">

                            Nuestro futuro ♡

                        </h2>

                        <p class="closet-panel-subtitle">

                            Pequeños momentos de nuestros
                            grandes sueños.

                        </p>

                    </div>

                </div>

                <div class="closet-event-grid">

                    ${list(Scenes.events).map(event => {

                        const completed =
                            state.completedEvents.includes(
                                event.id
                            );

                        return `

                            <article
                                class="closet-event-card
                                    ${completed
                                        ? "completed"
                                        : ""}">

                                <div class="closet-event-icon">

                                    ${icon("heart")}

                                </div>

                                <h3>

                                    ${escapeHTML(event.name)}

                                </h3>

                                <p>

                                    ${escapeHTML(
                                        event.description || ""
                                    )}

                                </p>

                                <div class="closet-event-reward">

                                    ${coin()}

                                    ${completed

                                        ? "Evento completado"

                                        : `${Number(
                                            event.reward || 50
                                          )} monedas`

                                    }

                                </div>

                                <button
                                    class="closet-btn closet-btn-primary"

                                    data-action="start-event"

                                    data-id="${escapeHTML(event.id)}">

                                    ${completed

                                        ? "Volver a vivirlo"

                                        : "Comenzar evento"

                                    }

                                </button>

                            </article>

                        `;

                    }).join("")}

                </div>

            </section>

        `;

    }

    function startEvent(eventId) {

        const event = Scenes.getEvent(eventId);

        if (!event) return;

        const sceneId =

            event.scene ||

            event.sceneId ||

            "closet";

        if (!ownsScene(sceneId)) {

            changeScene(sceneId);

            return;

        }

        recordHistory();

        activeEvent = eventId;

        state.scene = sceneId;

        state.mode = "couple";

        state.editing = "erica";

        currentView = "wardrobe";

        saveState();

        render();

        playDialogue(
            Dialogues.getScene(sceneId)
        );

        toast(
            "Prepara sus conjuntos para este momento."
        );

    }

    function completeEvent() {

        if (!activeEvent) return;

        const event = Scenes.getEvent(
            activeEvent
        );

        if (!event) return;

        if (!state.completedEvents.includes(activeEvent)) {

            state.completedEvents.push(
                activeEvent
            );

            addCoins(
                Number(event.reward || 50)
            );

        }

        playDialogue(
            Dialogues.getEvent(activeEvent)
        );

        activeEvent = null;

        saveState();

        render();

        hearts();

        toast("¡Momento especial completado!");

    }


    /* =================================================
       GUARDAR CONJUNTOS
    ================================================= */

    function saveOutfit() {

        if (state.album.length >= CONFIG.maxAlbum) {

            toast(
                "Tu álbum está lleno.",
                "error"
            );

            return;

        }

        openModal(`

            <h2>Un recuerdo bonito ♡</h2>

            <p>

                Ponle un nombre a este conjunto.

            </p>

            <input
                class="closet-modal-input"
                id="closetOutfitName"
                maxlength="60"
                placeholder="Nuestra cita perfecta...">

            <div class="closet-modal-actions">

                <button
                    class="closet-btn"
                    data-action="close-modal">

                    Cancelar

                </button>

                <button
                    class="closet-btn closet-btn-primary"
                    data-action="confirm-save">

                    Guardar recuerdo

                </button>

            </div>

        `);

        root.querySelector(
            "#closetOutfitName"
        )?.focus();

    }

    function confirmSave() {

        const input = root.querySelector(
            "#closetOutfitName"
        );

        const name = input?.value.trim()

            || `Conjunto ${state.album.length + 1}`;

        state.album.unshift({

            id: Date.now().toString(),

            name,

            date: new Date().toISOString(),

            ...snapshot()

        });

        saveState();

        closeModal();

        toast("¡Conjunto guardado!");

        hearts();

        playDialogue(
            Dialogues.get("saveOutfit")
        );

    }


    /* =================================================
       CREAR COMPOSICIÓN SVG
    ================================================= */

    function svgContent(markup) {

        const doc = new DOMParser()
            .parseFromString(
                markup,
                "image/svg+xml"
            );

        const svg = doc.documentElement;

        if (svg.localName !== "svg") {

            return {

                content: "",

                viewBox: "0 0 800 720"

            };

        }

        return {

            content: svg.innerHTML,

            viewBox: svg.getAttribute("viewBox")

                || "0 0 800 720"

        };

    }

    function composeImage(data = state) {

        const background = svgContent(
            drawScene(data.scene)
        );

        const characters = data.mode === "couple"

            ? ["erica", "erick"]

            : [data.mode];

        const dolls = characters.map(

            (characterId, index) => {

                const doll = svgContent(

                    drawCharacter(
                        characterId,
                        data.outfits
                    )

                );

                const couple =
                    data.mode === "couple";

                const x = couple

                    ? index === 0 ? 65 : 385

                    : 190;

                const width = couple ? 350 : 420;

                const height =
                    characterId === "erica"
                        ? 610
                        : 650;

                return `

                    <svg x="${x}"
                         y="${690 - height}"
                         width="${width}"
                         height="${height}"
                         viewBox="${doll.viewBox}"
                         preserveAspectRatio="xMidYMax meet">

                        ${doll.content}

                    </svg>

                `;

            }

        ).join("");

        return `

            <svg xmlns="http://www.w3.org/2000/svg"
                 width="800"
                 height="720"
                 viewBox="0 0 800 720">

                <svg width="800"
                     height="720"
                     viewBox="${background.viewBox}"
                     preserveAspectRatio="xMidYMid slice">

                    ${background.content}

                </svg>

                ${dolls}

                <text x="400"
                      y="708"
                      text-anchor="middle"
                      font-family="Georgia, serif"
                      font-size="14"
                      fill="#B9577E">

                    Erica's Closet ♡

                </text>

            </svg>

        `;

    }


    /* =================================================
       ÁLBUM DE RECUERDOS
    ================================================= */

    function albumView() {

        return `

            <section class="closet-album">

                <div class="closet-panel-header">

                    <div>

                        <h2 class="closet-panel-title">

                            Nuestro álbum ♡

                        </h2>

                        <p class="closet-panel-subtitle">

                            ${state.album.length}
                            recuerdos guardados.

                        </p>

                    </div>

                </div>

                <div class="closet-album-grid">

                    ${state.album.length

                        ? state.album.map(outfit => `

                            <article class="closet-album-card">

                                <div class="closet-album-preview">

                                    ${composeImage(outfit)}

                                </div>

                                <h3 class="closet-album-name">

                                    ${escapeHTML(outfit.name)}

                                </h3>

                                <span class="closet-album-date">

                                    ${new Date(outfit.date)
                                        .toLocaleDateString("es-HN")}

                                </span>

                                <div class="closet-album-actions">

                                    <button
                                        class="closet-icon-btn"
                                        data-action="load-outfit"
                                        data-id="${escapeHTML(outfit.id)}"
                                        title="Usar conjunto">

                                        ${icon("shirt")}

                                    </button>

                                    <button
                                        class="closet-icon-btn"
                                        data-action="download-outfit"
                                        data-id="${escapeHTML(outfit.id)}"
                                        title="Descargar foto">

                                        ${icon("download")}

                                    </button>

                                    <button
                                        class="closet-icon-btn"
                                        data-action="delete-outfit"
                                        data-id="${escapeHTML(outfit.id)}"
                                        title="Eliminar recuerdo">

                                        ${icon("trash")}

                                    </button>

                                </div>

                            </article>

                        `).join("")

                        : emptyMarkup(

                            "Todavía no hay recuerdos",

                            "Guarda tu primer conjunto desde el vestidor."

                        )

                    }

                </div>

            </section>

        `;

    }

    function loadOutfit(id) {

        const outfit = state.album.find(
            entry => entry.id === id
        );

        if (!outfit) return;

        recordHistory();

        currentView = "wardrobe";

        restoreSnapshot(outfit);

        toast("¡Recuerdo recuperado!");

        hearts();

    }

    function deleteOutfit(id) {

        openModal(`

            <h2>Eliminar recuerdo</h2>

            <p>

                ¿Quieres eliminar este conjunto
                de tu álbum?

            </p>

            <div class="closet-modal-actions">

                <button
                    class="closet-btn"
                    data-action="close-modal">

                    Cancelar

                </button>

                <button
                    class="closet-btn closet-btn-danger"
                    data-action="confirm-delete"
                    data-id="${escapeHTML(id)}">

                    Eliminar

                </button>

            </div>

        `);

    }


    /* =================================================
       DESCARGAR FOTOGRAFÍAS PNG
    ================================================= */

    function downloadImage(data = state) {

        const svg = composeImage(data);

        const blob = new Blob(

            [svg],

            {

                type: "image/svg+xml;charset=utf-8"

            }

        );

        const url = URL.createObjectURL(blob);

        const image = new Image();

        image.onload = () => {

            try {

                const canvas =
                    document.createElement("canvas");

                canvas.width = 1600;

                canvas.height = 1440;

                const context =
                    canvas.getContext("2d");

                context.drawImage(

                    image,

                    0,

                    0,

                    canvas.width,

                    canvas.height

                );

                const link =
                    document.createElement("a");

                link.download =
                    `Erica-Closet-${Date.now()}.png`;

                link.href =
                    canvas.toDataURL("image/png");

                link.click();

                toast("¡Fotografía creada!");

            } catch (error) {

                toast(
                    "No se pudo exportar la fotografía.",
                    "error"
                );

            } finally {

                URL.revokeObjectURL(url);

            }

        };

        image.onerror = () => {

            URL.revokeObjectURL(url);

            toast(
                "No se pudo generar la imagen.",
                "error"
            );

        };

        image.src = url;

    }

    function takePhoto() {

        const stage = root.querySelector(
            "#closetStage"
        );

        if (stage) {

            const flash =
                document.createElement("div");

            flash.className =
                "closet-camera-flash";

            stage.appendChild(flash);

            setTimeout(
                () => flash.remove(),
                500
            );

        }

        downloadImage();

        playDialogue(
            Dialogues.get("photo")
        );

    }


    /* =================================================
       BANCO DE PREGUNTAS PHUMA
    ================================================= */

    function getQuestionPool() {

        let pool = [];

        if (

            typeof quizPool !== "undefined" &&

            Array.isArray(quizPool)

        ) {

            pool = quizPool;

        } else if (

            Array.isArray(window.quizPool)

        ) {

            pool = window.quizPool;

        }

        return pool.filter(question =>

            question &&

            question.q &&

            Array.isArray(question.a) &&

            question.a.length >= 2

        );

    }

    function shuffle(array) {

        const result = [...array];

        for (
            let i = result.length - 1;
            i > 0;
            i--
        ) {

            const j = Math.floor(
                Math.random() * (i + 1)
            );

            [result[i], result[j]] =
                [result[j], result[i]];

        }

        return result;

    }

    function nextQuestion() {

        const pool = getQuestionPool();

        if (!pool.length) {

            currentQuestion = null;

            return;

        }

        const available = pool.filter(

            question => question.q !== previousQuestion

        );

        const source = available.length

            ? available

            : pool;

        const question = source[
            Math.floor(Math.random() * source.length)
        ];

        let correctIndex;

        if (Number.isInteger(question.correct)) {

            correctIndex = question.correct;

        } else {

            correctIndex = question.a.findIndex(

                answer => answer === question.correct

            );

        }

        if (
            correctIndex < 0 ||
            correctIndex >= question.a.length
        ) {

            currentQuestion = null;

            return;

        }

        currentQuestion = {

            materia: question.materia || "PHUMA",

            q: question.q,

            why: question.why || "",

            options: shuffle(

                question.a.map((answer, index) => ({

                    text: answer,

                    correct: index === correctIndex

                }))

            )

        };

        previousQuestion = question.q;

        answeredQuestion = false;

    }


    /* =================================================
       PANTALLA DE PREGUNTAS
    ================================================= */

    function quizView() {

        if (!currentQuestion) {

            nextQuestion();

        }

        if (!currentQuestion) {

            return `

                <section class="closet-quiz">

                    ${emptyMarkup(

                        "Banco de preguntas no disponible",

                        "Comprueba que script.js esté cargado antes de closet.js."

                    )}

                </section>

            `;

        }

        const question = currentQuestion;

        return `

            <section class="closet-quiz">

                <div class="closet-panel-header">

                    <div>

                        <h2 class="closet-panel-title">

                            Estudia y gana monedas ♡

                        </h2>

                        <p class="closet-panel-subtitle">

                            Cada respuesta correcta vale

                            ${CONFIG.correctReward} monedas.

                        </p>

                    </div>

                </div>

                <div class="closet-quiz-header">

                    <span class="closet-quiz-subject">

                        ${escapeHTML(question.materia)}

                    </span>

                    <span class="closet-quiz-streak">

                        Racha: ${state.streak}

                    </span>

                </div>

                <div class="closet-stats">

                    <div class="closet-stat">

                        <strong>

                            ${state.correctAnswers}

                        </strong>

                        <span>Correctas</span>

                    </div>

                    <div class="closet-stat">

                        <strong>

                            ${state.bestStreak}

                        </strong>

                        <span>Mejor racha</span>

                    </div>

                    <div class="closet-stat">

                        <strong data-closet-coins>

                            ${state.coins}

                        </strong>

                        <span>Monedas</span>

                    </div>

                </div>

                <h3 class="closet-quiz-question">

                    ${escapeHTML(question.q)}

                </h3>

                <div class="closet-quiz-options">

                    ${question.options.map((option, index) => `

                        <button
                            class="closet-quiz-option"

                            data-action="answer"

                            data-index="${index}"

                            ${answeredQuestion ? "disabled" : ""}>

                            <span class="closet-quiz-letter">

                                ${String.fromCharCode(65 + index)}

                            </span>

                            ${escapeHTML(option.text)}

                        </button>

                    `).join("")}

                </div>

                <div id="closetQuizFeedback"></div>

                <div class="closet-quiz-footer">

                    <button
                        class="closet-btn closet-btn-primary"
                        data-action="next-question"
                        id="closetNextQuestion"
                        ${answeredQuestion ? "" : "hidden"}>

                        Siguiente pregunta

                        ${icon("arrow")}

                    </button>

                </div>

                <div id="closetDialogue">

                    ${dialogueMarkup()}

                </div>

            </section>

        `;

    }


    /* =================================================
       VALIDAR RESPUESTAS
    ================================================= */

    function answerQuestion(index) {

        if (

            answeredQuestion ||

            !currentQuestion ||

            !currentQuestion.options[index]

        ) return;

        answeredQuestion = true;

        const selected =
            currentQuestion.options[index];

        const correct = selected.correct;

        state.totalAnswers++;

        let reward = 0;

        if (correct) {

            state.correctAnswers++;

            state.streak++;

            state.bestStreak = Math.max(

                state.bestStreak,

                state.streak

            );

            reward = CONFIG.correctReward;

            if (
                state.streak % CONFIG.streakGoal === 0
            ) {

                reward += CONFIG.streakReward;

            }

            addCoins(reward);

        } else {

            state.streak = 0;

        }

        saveState();

        const buttons = root.querySelectorAll(
            ".closet-quiz-option"
        );

        buttons.forEach((button, i) => {

            button.disabled = true;

            if (currentQuestion.options[i].correct) {

                button.classList.add("correct");

            } else if (i === index) {

                button.classList.add("incorrect");

            }

        });

        const feedback = root.querySelector(
            "#closetQuizFeedback"
        );

        const correctAnswer =
            currentQuestion.options.find(
                option => option.correct
            );

        feedback.innerHTML = `

            <div class="closet-quiz-feedback
                ${correct ? "correct" : "incorrect"}">

                <strong>

                    ${correct

                        ? `¡Correcto! +${reward} monedas ♡`

                        : "Respuesta incorrecta"

                    }

                </strong>

                <p>

                    Respuesta correcta:

                    ${escapeHTML(correctAnswer?.text)}

                </p>

                ${escapeHTML(currentQuestion.why)}

            </div>

        `;

        root.querySelector(
            "#closetNextQuestion"
        ).hidden = false;

        root.querySelector(
            ".closet-quiz-streak"
        ).textContent = `Racha: ${state.streak}`;

        playDialogue(

            Dialogues.getQuizReaction(

                correct,

                state.streak

            )

        );

        if (correct) {

            toast(`+${reward} monedas`);

        }

    }


    /* =================================================
       VENTANAS EMERGENTES
    ================================================= */

    function openModal(content) {

        closeModal();

        const modal =
            document.createElement("div");

        modal.className =
            "closet-modal-backdrop";

        modal.innerHTML = `

            <div class="closet-modal"
                 role="dialog"
                 aria-modal="true">

                <button
                    class="closet-modal-close"
                    data-action="close-modal"
                    aria-label="Cerrar">

                    ${icon("close")}

                </button>

                ${content}

            </div>

        `;

        root.appendChild(modal);

    }

    function closeModal() {

        root.querySelector(
            ".closet-modal-backdrop"
        )?.remove();

    }

    function openPurchaseModal(item) {

        openModal(`

            <h2>Nueva prenda ♡</h2>

            <div class="closet-modal-preview">

                ${thumbnail(item)}

            </div>

            <h2>${escapeHTML(item.name)}</h2>

            <p>

                Precio: ${Number(item.price || 0)}
                monedas.

            </p>

            <p>

                Tus monedas: ${state.coins}

            </p>

            <div class="closet-modal-actions">

                <button
                    class="closet-btn"
                    data-action="close-modal">

                    Cancelar

                </button>

                <button
                    class="closet-btn closet-btn-primary"

                    data-action="confirm-buy"

                    data-id="${escapeHTML(item.id)}">

                    Comprar prenda

                </button>

            </div>

        `);

    }


    /* =================================================
       ESTADOS VACÍOS
    ================================================= */

    function emptyMarkup(title, description) {

        return `

            <div class="closet-empty">

                <div class="closet-empty-icon">

                    ♡

                </div>

                <h3>${escapeHTML(title)}</h3>

                <p>${escapeHTML(description)}</p>

            </div>

        `;

    }


    /* =================================================
       ENCABEZADO PRINCIPAL
    ================================================= */

    function headerMarkup() {

        return `

            <header class="closet-header">

                <div class="closet-brand">

                    <div class="closet-logo">

                        ♡

                    </div>

                    <div>

                        <h1 class="closet-title">

                            Erica's Closet ♡

                        </h1>

                        <p class="closet-subtitle">

                            TU PEQUEÑO MUNDO DE MODA

                        </p>

                    </div>

                </div>

                <div class="closet-header-actions">

                    <div class="closet-wallet">

                        ${coin()}

                        <span
                            class="closet-wallet-value"
                            data-closet-coins>

                            ${state.coins}

                        </span>

                    </div>

                    <button
                        class="closet-btn closet-btn-gold"
                        data-action="view"
                        data-id="quiz">

                        ${icon("book")}

                        Ganar monedas

                    </button>

                </div>

            </header>

        `;

    }


    /* =================================================
       NAVEGACIÓN
    ================================================= */

    function navigationMarkup() {

        const tabs = [

            ["wardrobe", "Vestidor", "shirt"],

            ["shop", "Tienda", "bag"],

            ["scenes", "Escenarios", "image"],

            ["events", "Nuestro futuro", "heart"],

            ["album", "Álbum", "camera"],

            ["quiz", "PHUMA", "book"]

        ];

        return `

            <nav class="closet-navigation">

                ${tabs.map(([id, name, symbol]) => `

                    <button
                        class="closet-nav-btn
                            ${currentView === id
                                ? "active"
                                : ""}"

                        data-action="view"
                        data-id="${id}">

                        ${icon(symbol)}

                        ${name}

                    </button>

                `).join("")}

            </nav>

        `;

    }


    /* =================================================
       RENDERIZADO PRINCIPAL
    ================================================= */

    function render() {

        const views = {

            wardrobe: wardrobeView,

            shop: shopView,

            scenes: scenesView,

            events: eventsView,

            album: albumView,

            quiz: quizView

        };

        const view =

            views[currentView] ||

            wardrobeView;

        root.innerHTML = `

            <div class="closet-app">

                ${headerMarkup()}

                ${navigationMarkup()}

                <div class="closet-view active">

                    ${view()}

                </div>

                <div class="closet-love-note">

                    <p>

                        Nunca dejes de perseguir tus
                        sueños, mi niña hermosa.

                        Estoy muy orgulloso de ti. ♡

                    </p>

                    <span>

                        Con mucho amor, Erick.

                    </span>

                </div>

            </div>

            <div class="closet-toast-container"
                 aria-live="polite"></div>

        `;

    }


    /* =================================================
       CONTROL DE EVENTOS
    ================================================= */

    function handleClick(event) {

        const button = event.target.closest(
            "[data-action]"
        );

        if (!button || !root.contains(button)) {

            return;

        }

        const action = button.dataset.action;

        const id = button.dataset.id;

        switch (action) {

            case "view":

                currentView = id;

                if (
                    id === "quiz" &&
                    answeredQuestion
                ) {

                    nextQuestion();

                }

                render();

                break;


            case "character":

                recordHistory();

                state.mode = id;

                if (id !== "couple") {

                    state.editing = id;

                }

                currentSearch = "";

                currentFilter = "all";

                saveState();

                render();

                break;


            case "edit-character":

                if (
                    id !== "erica" &&
                    id !== "erick"
                ) break;

                state.editing = id;

                currentSearch = "";

                saveState();

                render();

                break;


            case "category":

                currentCategory = id;

                currentSearch = "";

                render();

                break;


            case "filter":

                currentFilter = id;

                render();

                break;


            case "equip-item":

                equipItem(id);

                break;


            case "remove-item":

                removeItem();

                break;


            case "favorite-item":

                if (state.favorites.includes(id)) {

                    state.favorites =
                        state.favorites.filter(
                            itemId => itemId !== id
                        );

                } else {

                    state.favorites.push(id);

                }

                saveState();

                render();

                break;


            case "shop-character":

                shopCharacter = id;

                currentCollection = "all";

                render();

                break;


            case "shop-item":

                if (!ownsItem(id)) {

                    const item = Items.getItem(id);

                    if (item) {

                        openPurchaseModal(item);

                    }

                }

                break;


            case "confirm-buy":

                if (buyItem(id)) {

                    closeModal();

                    if (currentView === "wardrobe") {

                        equipItem(id);

                    } else {

                        render();

                        toast("¡Nueva prenda disponible!");

                    }

                }

                break;


            case "scene":

                changeScene(id);

                break;


            case "buy-scene": {

                const scene = Scenes.getScene(id);

                if (!scene) break;

                if (ownsScene(id)) {

                    closeModal();

                    changeScene(id);

                    break;

                }

                if (spendCoins(scene.price)) {

                    state.ownedScenes.push(id);

                    saveState();

                    closeModal();

                    changeScene(id);

                    toast("¡Nuevo escenario!");

                }

                break;

            }


            case "random-outfit":

                randomOutfit();

                break;


            case "undo":

                undo();

                break;


            case "redo":

                redo();

                break;


            case "compliment":

                playDialogue([

                    Dialogues.say(

                        "erick",

                        Dialogues.getCompliment(),

                        "happy"

                    )

                ]);

                hearts();

                break;


            case "next-dialogue":

                if (Dialogues.isPlaying()) {

                    Dialogues.next();

                } else {

                    playDialogue(
                        Dialogues.get("idle")
                    );

                }

                break;


            case "save-outfit":

                saveOutfit();

                break;


            case "confirm-save":

                confirmSave();

                break;


            case "load-outfit":

                loadOutfit(id);

                break;


            case "delete-outfit":

                deleteOutfit(id);

                break;


            case "confirm-delete":

                state.album = state.album.filter(

                    outfit => outfit.id !== id

                );

                saveState();

                closeModal();

                render();

                toast("Recuerdo eliminado.");

                break;


            case "photo":

                takePhoto();

                break;


            case "download-outfit": {

                const outfit = state.album.find(

                    entry => entry.id === id

                );

                if (outfit) {

                    downloadImage(outfit);

                }

                break;

            }


            case "start-event":

                startEvent(id);

                break;


            case "complete-event":

                completeEvent();

                break;


            case "answer":

                answerQuestion(
                    Number(button.dataset.index)
                );

                break;


            case "next-question":

                if (answeredQuestion) {

                    nextQuestion();

                    render();

                }

                break;


            case "close-modal":

                closeModal();

                break;

        }

    }


    /* =================================================
       BUSCADOR Y SELECTORES
    ================================================= */

    function handleInput(event) {

        if (event.target.id === "closetSearch") {

            currentSearch = event.target.value;

            updateItems();

        }

    }

    function handleChange(event) {

        if (
            event.target.id === "closetCollection"
        ) {

            currentCollection =
                event.target.value;

            render();

        }

    }


    /* =================================================
       CONVERSACIONES AUTOMÁTICAS
    ================================================= */

    function startIdleTimer() {

        clearInterval(idleTimer);

        idleTimer = setInterval(() => {

            if (!root) return;

            if (!root.getClientRects().length) {

                return;

            }

            if (document.hidden) return;

            if (currentView !== "wardrobe") return;

            if (Dialogues.isPlaying()) return;

            if (
                root.querySelector(
                    ".closet-modal-backdrop"
                )
            ) return;

            playDialogue(
                Dialogues.get("idle")
            );

        }, CONFIG.idleTime);

    }


    /* =================================================
       INICIALIZACIÓN DEL JUEGO
    ================================================= */

    function init() {

        root = document.getElementById("closet");

        if (!root) {

            console.warn(
                "No se encontró el contenedor #closet."
            );

            return;

        }

        if (root.dataset.initialized === "true") {

            return;

        }

        if (

            !Character ||

            !Items ||

            !Scenes ||

            !Dialogues

        ) {

            root.innerHTML = `

                <p>

                    No se pudieron cargar los archivos
                    de Erica's Closet.

                    Revisa el orden de los scripts
                    en index.html.

                </p>

            `;

            console.error(
                "Faltan módulos de Erica's Closet."
            );

            return;

        }

        root.dataset.initialized = "true";

        state = loadState();

        root.addEventListener(
            "click",
            handleClick
        );

        root.addEventListener(
            "input",
            handleInput
        );

        root.addEventListener(
            "change",
            handleChange
        );

        document.addEventListener(
            "keydown",
            event => {

                if (event.key === "Escape") {

                    closeModal();

                }

            }
        );

        render();

        saveState();

        startIdleTimer();

        playDialogue(
            Dialogues.greeting()
        );

        console.log(
            "Erica's Closet ♡ iniciado correctamente."
        );

    }


    /* =================================================
       API PÚBLICA
    ================================================= */

    window.ClosetGame = {

        init,

        render,

        addCoins,

        getState() {

            return state ? clone(state) : null;

        },

        refresh() {

            if (root && state) {

                render();

            }

        }

    };


    /* =================================================
       INICIO AUTOMÁTICO
    ================================================= */

    if (document.readyState === "loading") {

        document.addEventListener(
            "DOMContentLoaded",
            init
        );

    } else {

        init();

    }

})();

/* =====================================================
   FIN DEL MOTOR PRINCIPAL
   ERICA'S CLOSET ♡
===================================================== */

/* =====================================================
   ERICA'S CLOSET
   ACTUALIZACIÓN DEL MOTOR PRINCIPAL
===================================================== */

(() => {

    "use strict";

    const Game = window.ClosetGame;
    const Character = window.ClosetCharacter;
    const Items = window.ClosetItems;

    if (!Game || !Character || !Items) {

        console.error(
            "No se encontraron los módulos del vestidor."
        );

        return;

    }

    let rearView = false;
    let rotating = false;
    let observer = null;

    const originalRender = Character.render;


    /* =================================================
       CONECTAR PERSONAJES Y PRENDAS
    ================================================= */

    Character.render = function (

        characterId = "erica",

        options = {},

        layers = {}

    ) {

        const outfit = options.outfit;

        let clothing = {

            ...(options.layers || {}),

            ...layers

        };

        if (outfit && typeof outfit === "object") {

            clothing = {

                ...clothing,

                ...Items.buildLayers(

                    characterId,

                    outfit,

                    rearView

                )

            };

        }

        if (clothing.dress) {

            clothing.top = "";
            clothing.bottom = "";

        }

        clothing.hideBase = Boolean(

            clothing.dress ||

            (clothing.top && clothing.bottom)

        );

        return originalRender(

            characterId,

            {

                ...options,

                rearView: rearView,

                rotation: rearView ? 180 : 0,

                direction: rearView
                    ? "back"
                    : "front"

            },

            clothing

        );

    };


    /* =================================================
       OBTENER CONTENEDOR
    ================================================= */

    function getRoot() {

        return document.getElementById("closet");

    }


    /* =================================================
       BOTÓN DE ROTACIÓN
    ================================================= */

    function updateRotateButton() {

        const root = getRoot();

        if (!root) return;

        const tools = root.querySelector(
            ".closet-stage-tools"
        );

        if (!tools) return;

        let button = tools.querySelector(

            '[data-action="rotate"], ' +
            '[data-action="rotate-character"], ' +
            '[data-action="closet-turn"]'

        );

        if (!button) {

            button = document.createElement(
                "button"
            );

            button.className =
                "closet-icon-btn";

            button.type = "button";

            tools.prepend(button);

        }

        button.dataset.action = "closet-turn";

        button.classList.add(
            "closet-rotate-btn"
        );

        button.title = rearView

            ? "Ver de frente"

            : "Ver de espaldas";

        button.setAttribute(

            "aria-label",

            button.title

        );

        button.setAttribute(

            "aria-pressed",

            String(rearView)

        );

        if (!button.querySelector("svg")) {

            button.innerHTML = `

                <svg
                    viewBox="0 0 24 24"
                    width="22"
                    height="22"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="1.8"
                    stroke-linecap="round"
                    stroke-linejoin="round">

                    <path d="M20 7 V3"/>

                    <path d="M20 7 H16"/>

                    <path
                        d="M20 7
                           A9 9 0 1 0 21 15"/>

                    <path d="M9 10 L12 7 L15 10"/>

                    <path d="M12 7 V17"/>

                </svg>

            `;

        }

        button.classList.toggle(

            "active",

            rearView

        );

    }


    /* =================================================
       ACTUALIZAR PERSONAJES
    ================================================= */

    function refreshCharacters() {

        const root = getRoot();

        const state = Game.getState();

        if (!root || !state) return;

        const dolls = root.querySelectorAll(
            ".closet-doll"
        );

        dolls.forEach(doll => {

            const characterId =
                doll.dataset.character;

            if (!characterId) return;

            const outfit =

                state.outfits?.[characterId] ||

                Items.defaultOutfits[characterId] ||

                {};

            const layers = Items.buildLayers(

                characterId,

                outfit,

                rearView

            );

            const markup = Character.render(

                characterId,

                {

                    ...outfit,

                    outfit,

                    rearView,

                    rotation: rearView ? 180 : 0,

                    direction: rearView
                        ? "back"
                        : "front"

                },

                layers

            );

            const template =
                document.createElement("template");

            template.innerHTML = markup.trim();

            const newSVG =
                template.content.querySelector("svg");

            if (!newSVG) return;

            const oldSVG = doll.querySelector("svg");

            if (oldSVG) {

                oldSVG.replaceWith(newSVG);

            } else {

                doll.prepend(newSVG);

            }

            doll.dataset.direction = rearView

                ? "back"

                : "front";

        });

        updateRotateButton();

    }


    /* =================================================
       ANIMACIÓN DE GIRO
    ================================================= */

    function animateRotation() {

        if (rotating) return;

        const root = getRoot();

        if (!root) return;

        const dolls = Array.from(

            root.querySelectorAll(".closet-doll")

        );

        if (!dolls.length) return;

        rotating = true;

        const reducedMotion = window.matchMedia(

            "(prefers-reduced-motion: reduce)"

        ).matches;

        if (

            reducedMotion ||

            typeof dolls[0].animate !== "function"

        ) {

            rearView = !rearView;

            refreshCharacters();

            rotating = false;

            return;

        }

        const firstHalf = dolls.map(doll => {

            return doll.animate(

                [

                    {

                        transform:
                            "translateX(-50%) scaleX(1)"

                    },

                    {

                        transform:
                            "translateX(-50%) scaleX(0.03)"

                    }

                ],

                {

                    duration: 220,

                    easing: "ease-in",

                    fill: "forwards"

                }

            );

        });

        Promise.all(

            firstHalf.map(animation =>

                animation.finished.catch(() => {})

            )

        ).then(() => {

            rearView = !rearView;

            refreshCharacters();

            firstHalf.forEach(animation => {

                animation.cancel();

            });

            const currentDolls = root.querySelectorAll(

                ".closet-doll"

            );

            const secondHalf = Array.from(

                currentDolls

            ).map(doll => {

                return doll.animate(

                    [

                        {

                            transform:
                                "translateX(-50%) scaleX(0.03)"

                        },

                        {

                            transform:
                                "translateX(-50%) scaleX(1)"

                        }

                    ],

                    {

                        duration: 220,

                        easing: "ease-out"

                    }

                );

            });

            return Promise.all(

                secondHalf.map(animation =>

                    animation.finished.catch(() => {})

                )

            );

        }).finally(() => {

            rotating = false;

            updateRotateButton();

        });

    }


    /* =================================================
       DETECTAR BOTONES
    ================================================= */

    function handleRotation(event) {

        const button = event.target.closest(

            'button[data-action="closet-turn"], ' +

            'button[data-action="rotate"], ' +

            'button[data-action="rotate-character"]'

        );

        if (!button) return;

        if (!button.closest("#closet")) return;

        event.preventDefault();

        event.stopPropagation();

        event.stopImmediatePropagation();

        animateRotation();

    }


    /* =================================================
       OBSERVAR ACTUALIZACIONES DEL JUEGO
    ================================================= */

    function observeGame() {

        const root = getRoot();

        if (!root) return;

        if (observer) {

            observer.disconnect();

        }

        observer = new MutationObserver(() => {

            updateRotateButton();

        });

        observer.observe(root, {

            childList: true,

            subtree: true

        });

    }


    /* =================================================
       INICIALIZAR ACTUALIZACIÓN
    ================================================= */

    function initUpdate() {

        const root = getRoot();

        if (!root) return;

        if (root.dataset.rotationUpdated === "true") {

            return;

        }

        root.dataset.rotationUpdated = "true";

        root.addEventListener(

            "click",

            handleRotation,

            true

        );

        observeGame();

        updateRotateButton();

        refreshCharacters();

        console.log(

            "Erica's Closet: rotación y prendas conectadas."

        );

    }


    /* =================================================
       FUNCIONES ADICIONALES
    ================================================= */

    Game.rotateCharacter = animateRotation;

    Game.refreshCharacters = refreshCharacters;

    Game.getDirection = function () {

        return rearView ? "back" : "front";

    };


    /* =================================================
       INICIO AUTOMÁTICO
    ================================================= */

    if (document.readyState === "loading") {

        document.addEventListener(

            "DOMContentLoaded",

            initUpdate

        );

    } else {

        initUpdate();

    }

})();

/* =====================================================
   FIN DE LA ACTUALIZACIÓN
===================================================== */
