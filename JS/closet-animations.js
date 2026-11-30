
/* =====================================================
   ERICA'S CLOSET ♡
   MOTOR DE ANIMACIONES DE PERSONAJES
===================================================== */

(() => {

    "use strict";


    /* =================================================
       CONFIGURACIÓN
    ================================================= */

    const CONFIG = {

        blinkMin: 2500,

        blinkMax: 6500,

        idleMin: 9000,

        idleMax: 18000,

        heartCount: 6,

        sparkleCount: 7

    };

    let root = null;

    let enabled = true;

    let blinkTimer = null;

    let idleTimer = null;

    let observer = null;

    let initialized = false;

    const reactionTimers = new WeakMap();

    const reactions = [

        "anim-happy",

        "anim-model",

        "anim-greeting",

        "anim-love"

    ];

    const reducedMotion = window.matchMedia(

        "(prefers-reduced-motion: reduce)"

    );


    /* =================================================
       FUNCIONES AUXILIARES
    ================================================= */

    function random(min, max) {

        return Math.floor(

            Math.random() * (max - min + 1)

        ) + min;

    }

    function choose(array) {

        return array[

            random(0, array.length - 1)

        ];

    }

    function getDolls() {

        if (!root) return [];

        return Array.from(

            root.querySelectorAll(".closet-doll")

        );

    }

    function isVisible() {

        return Boolean(

            root &&

            root.getClientRects().length &&

            root.querySelector(".closet-doll") &&

            !document.hidden

        );

    }

    function canAnimate() {

        return (

            enabled &&

            isVisible() &&

            !reducedMotion.matches

        );

    }

    function getDoll(characterId) {

        return getDolls().find(doll =>

            doll.dataset.character === characterId

        );

    }

    function getEditingCharacter() {

        const state = window.ClosetGame?.getState?.();

        return state?.editing || "erica";

    }


    /* =================================================
       IDENTIFICAR LOS OJOS DEL SVG
    ================================================= */

    function prepareEyes(doll) {

        const svg = doll.querySelector(

            "svg.closet-character"

        );

        if (!svg) return;

        const face = svg.querySelector(

            ".closet-layer-face"

        );

        if (!face) return;

        const groups = face.querySelectorAll(

            "g[transform]"

        );

        groups.forEach(group => {

            const transform = group.getAttribute(

                "transform"

            ) || "";

            const isEye =

                /^translate\(\s*(135|185)[,\s]+94\s*\)$/

                .test(transform.trim());

            if (isEye) {

                group.classList.add(

                    "closet-animated-eye"

                );

            }

        });

    }


    /* =================================================
       PREPARAR PERSONAJES
    ================================================= */

    function prepareCharacters() {

        getDolls().forEach(doll => {

            prepareEyes(doll);

        });

        createAnimationButton();

    }


    /* =================================================
       PARPADEO NATURAL
    ================================================= */

    function blink(characterId) {

        if (!canAnimate()) return;

        const doll = getDoll(characterId);

        if (!doll) return;

        const svg = doll.querySelector(

            "svg.closet-character"

        );

        if (!svg) return;

        if (

            svg.dataset.direction === "back" ||

            doll.dataset.direction === "back"

        ) {

            return;

        }

        prepareEyes(doll);

        const eyes = doll.querySelectorAll(

            ".closet-animated-eye"

        );

        eyes.forEach(eye => {

            eye.classList.remove("is-blinking");

            eye.getBoundingClientRect();

            eye.classList.add("is-blinking");

            setTimeout(() => {

                eye.classList.remove("is-blinking");

            }, 210);

        });

    }

    function scheduleBlink() {

        clearTimeout(blinkTimer);

        if (!enabled) return;

        blinkTimer = setTimeout(() => {

            if (canAnimate()) {

                const dolls = getDolls();

                if (dolls.length) {

                    const doll = choose(dolls);

                    blink(doll.dataset.character);

                    // Ocasionalmente parpadea dos veces.

                    if (Math.random() < .18) {

                        setTimeout(() => {

                            blink(doll.dataset.character);

                        }, 350);

                    }

                }

            }

            scheduleBlink();

        }, random(

            CONFIG.blinkMin,

            CONFIG.blinkMax

        ));

    }


    /* =================================================
       REPRODUCIR ANIMACIÓN
    ================================================= */

    function play(characterId, type = "happy") {

        if (!canAnimate()) return;

        const doll = getDoll(characterId);

        if (!doll) return;

        const durations = {

            happy: 850,

            model: 1800,

            greeting: 1200,

            love: 1300

        };

        if (!(type in durations)) return;

        const className = "anim-" + type;

        clearTimeout(reactionTimers.get(doll));

        doll.classList.remove(...reactions);

        doll.getBoundingClientRect();

        doll.classList.add(className);

        const timer = setTimeout(() => {

            doll.classList.remove(className);

        }, durations[type] + 40);

        reactionTimers.set(doll, timer);

        if (type === "love") {

            hearts(characterId);

        }

        if (type === "happy") {

            sparkles(characterId);

        }

    }


    /* =================================================
       CORAZONES
    ================================================= */

    function hearts(characterId) {

        if (!canAnimate()) return;

        const doll = getDoll(characterId);

        if (!doll) return;

        const colors = [

            "#D9789B",

            "#B9577E",

            "#F2A9C5",

            "#E88CA9",

            "#F7C6D9"

        ];

        for (

            let i = 0;

            i < CONFIG.heartCount;

            i++

        ) {

            const heart = document.createElement(

                "span"

            );

            heart.className =

                "closet-animation-heart";

            heart.textContent = choose([

                "♥",

                "♡"

            ]);

            heart.setAttribute(

                "aria-hidden",

                "true"

            );

            heart.style.setProperty(

                "--heart-x",

                random(20, 80) + "%"

            );

            heart.style.setProperty(

                "--heart-size",

                random(15, 28) + "px"

            );

            heart.style.setProperty(

                "--heart-color",

                choose(colors)

            );

            heart.style.setProperty(

                "--heart-delay",

                (i * .09) + "s"

            );

            heart.style.setProperty(

                "--heart-drift",

                random(-35, 35) + "px"

            );

            doll.appendChild(heart);

            setTimeout(() => {

                heart.remove();

            }, 2600);

        }

    }


    /* =================================================
       DESTELLOS
    ================================================= */

    function sparkles(characterId) {

        if (!canAnimate()) return;

        const doll = getDoll(characterId);

        if (!doll) return;

        for (

            let i = 0;

            i < CONFIG.sparkleCount;

            i++

        ) {

            const star = document.createElement(

                "span"

            );

            star.className =

                "closet-animation-star";

            star.textContent = choose([

                "✦",

                "✧",

                "⋆"

            ]);

            star.setAttribute(

                "aria-hidden",

                "true"

            );

            star.style.setProperty(

                "--star-x",

                random(10, 90) + "%"

            );

            star.style.setProperty(

                "--star-y",

                random(20, 75) + "%"

            );

            doll.appendChild(star);

            setTimeout(() => {

                star.remove();

            }, 1100);

        }

    }


    /* =================================================
       ANIMACIONES AUTOMÁTICAS
    ================================================= */

    function scheduleIdle() {

        clearTimeout(idleTimer);

        if (!enabled) return;

        idleTimer = setTimeout(() => {

            if (canAnimate()) {

                const dolls = getDolls();

                if (dolls.length) {

                    const doll = choose(dolls);

                    const characterId =

                        doll.dataset.character;

                    const animation = choose([

                        "model",

                        "greeting",

                        "love"

                    ]);

                    play(characterId, animation);

                }

            }

            scheduleIdle();

        }, random(

            CONFIG.idleMin,

            CONFIG.idleMax

        ));

    }


    /* =================================================
       REACCIONES AL CAMBIAR LA ROPA
    ================================================= */

    function getOutfit(characterId) {

        const state = window.ClosetGame?.getState?.();

        return JSON.stringify(

            state?.outfits?.[characterId] || {}

        );

    }

    function reactToClothing(characterId, previous) {

        setTimeout(() => {

            if (!canAnimate()) return;

            const current = getOutfit(characterId);

            if (current !== previous) {

                play(characterId, "happy");

            }

        }, 100);

    }


    /* =================================================
       INTERACCIONES CON EL USUARIO
    ================================================= */

    function handleClick(event) {

        const target = event.target;

        if (!(target instanceof Element)) return;

        const action = target.closest("[data-action]");

        if (!action) return;

        const actionName = action.dataset.action;

        const characterId = getEditingCharacter();


        /* BOTÓN DE ANIMACIONES */

        if (actionName === "toggle-animations") {

            event.preventDefault();

            event.stopPropagation();

            toggle();

            return;

        }

        if (!enabled) return;


        /* CAMBIO DE ROPA */

        if (

            actionName === "equip-item" ||

            actionName === "random-outfit" ||

            actionName === "remove-item"

        ) {

            const previous = getOutfit(characterId);

            reactToClothing(

                characterId,

                previous

            );

            return;

        }


        /* CUMPLIDOS */

        if (actionName === "compliment") {

            setTimeout(() => {

                getDolls().forEach(doll => {

                    play(

                        doll.dataset.character,

                        "love"

                    );

                });

            }, 100);

            return;

        }


        /* TOCAR PERSONAJE */

        if (actionName === "edit-character") {

            const doll = action.closest(

                ".closet-doll"

            );

            if (!doll) return;

            const id = doll.dataset.character;

            setTimeout(() => {

                play(id, "greeting");

                blink(id);

            }, 100);

        }

    }


    /* =================================================
       BOTÓN PARA ACTIVAR Y DESACTIVAR
    ================================================= */

    function createAnimationButton() {

        if (!root) return;

        const tools = root.querySelector(

            ".closet-stage-tools"

        );

        if (!tools) return;

        let button = tools.querySelector(

            '[data-action="toggle-animations"]'

        );

        if (!button) {

            button = document.createElement(

                "button"

            );

            button.type = "button";

            button.className =

                "closet-icon-btn closet-animation-btn";

            button.dataset.action =

                "toggle-animations";

            button.innerHTML = `

                <svg
                    viewBox="0 0 24 24"
                    width="21"
                    height="21"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="1.7"
                    stroke-linecap="round"
                    stroke-linejoin="round">

                    <path d="
                        M12 2
                        L14.5 9.5
                        L22 12
                        L14.5 14.5
                        L12 22
                        L9.5 14.5
                        L2 12
                        L9.5 9.5
                        Z
                    "/>

                </svg>

            `;

            tools.appendChild(button);

        }

        button.classList.toggle(

            "active",

            enabled

        );

        button.title = enabled

            ? "Desactivar animaciones"

            : "Activar animaciones";

        button.setAttribute(

            "aria-label",

            button.title

        );

        button.setAttribute(

            "aria-pressed",

            String(enabled)

        );

    }


    /* =================================================
       ACTIVAR Y DESACTIVAR
    ================================================= */

    function toggle(value = !enabled) {

        enabled = Boolean(value);

        root?.classList.toggle(

            "animations-paused",

            !enabled

        );

        try {

            localStorage.setItem(

                "closet_animations_enabled",

                String(enabled)

            );

        } catch (error) {

            // El juego puede continuar sin almacenamiento.

        }

        if (enabled) {

            scheduleBlink();

            scheduleIdle();

        } else {

            clearTimeout(blinkTimer);

            clearTimeout(idleTimer);

            getDolls().forEach(doll => {

                clearTimeout(reactionTimers.get(doll));

                doll.classList.remove(...reactions);

            });

        }

        createAnimationButton();

        return enabled;

    }


    /* =================================================
       OBSERVAR CAMBIOS DEL VESTIDOR
    ================================================= */

    function observeGame() {

        if (!root) return;

        observer?.disconnect();

        observer = new MutationObserver(records => {

            const needsUpdate = records.some(record =>

                Array.from(record.addedNodes).some(node =>

                    node instanceof Element && (

                        node.matches(

                            ".closet-doll, svg.closet-character, .closet-stage-tools"

                        ) ||

                        node.querySelector(

                            ".closet-doll, svg.closet-character, .closet-stage-tools"

                        )

                    )

                )

            );

            if (needsUpdate) {

                prepareCharacters();

            }

        });

        observer.observe(root, {

            childList: true,

            subtree: true

        });

    }


    /* =================================================
       INICIALIZACIÓN
    ================================================= */

    function init() {

        if (initialized) return;

        root = document.getElementById("closet");

        if (!root) return;

        initialized = true;

        try {

            enabled = localStorage.getItem(

                "closet_animations_enabled"

            ) !== "false";

        } catch (error) {

            enabled = true;

        }

        root.addEventListener(

            "click",

            handleClick,

            true

        );

        prepareCharacters();

        observeGame();

        toggle(enabled);

        console.log(

            "Erica's Closet ♡: animaciones activadas."

        );

    }


    /* =================================================
       API PÚBLICA
    ================================================= */

    window.ClosetAnimations = {

        init,

        play,

        blink,

        hearts,

        sparkles,

        toggle,

        isEnabled: () => enabled,

        celebrate() {

            getDolls().forEach(doll => {

                play(

                    doll.dataset.character,

                    "happy"

                );

            });

        },

        romantic() {

            getDolls().forEach(doll => {

                play(

                    doll.dataset.character,

                    "love"

                );

            });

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
   FIN DEL MOTOR DE ANIMACIONES
===================================================== */
/* =====================================================
   ERICA'S CLOSET
   PARPADEO NATURAL CORREGIDO
===================================================== */

(() => {

    "use strict";

    const NS = "http://www.w3.org/2000/svg";

    const pending = new WeakSet();


    /* =================================================
       CERRAR LOS OJOS
    ================================================= */

    function closeEye(eye) {

        if (pending.has(eye)) return;

        pending.add(eye);

        const doll = eye.closest(".closet-doll");

        const male =

            doll?.dataset.character === "erick";

        const width = male ? 13 : 16;

        const children = Array.from(eye.children);

        const originalVisibility = children.map(

            child => child.style.visibility

        );


        /* OCULTAR EL OJO ABIERTO */

        children.forEach(child => {

            child.style.visibility = "hidden";

        });


        /* CREAR PÁRPADO CERRADO */

        const eyelid = document.createElementNS(

            NS,

            "path"

        );

        eyelid.setAttribute(

            "d",

            `M${-width} 0 Q0 6 ${width} 0`

        );

        eyelid.setAttribute(

            "fill",

            "none"

        );

        eyelid.setAttribute(

            "stroke",

            "#39272a"

        );

        eyelid.setAttribute(

            "stroke-width",

            male ? "2" : "3"

        );

        eyelid.setAttribute(

            "stroke-linecap",

            "round"

        );

        eyelid.setAttribute(

            "class",

            "closet-closed-eyelid"

        );

        eye.appendChild(eyelid);


        /* ABRIR LOS OJOS NUEVAMENTE */

        setTimeout(() => {

            eyelid.remove();

            children.forEach((child, index) => {

                child.style.visibility =

                    originalVisibility[index];

            });

            pending.delete(eye);

        }, 130);

    }


    /* =================================================
       DETECTAR EL PARPADEO ORIGINAL
    ================================================= */

    function init() {

        const root = document.getElementById(

            "closet"

        );

        if (!root) return;

        const observer = new MutationObserver(

            records => {

                records.forEach(record => {

                    const eye = record.target;

                    if (!(eye instanceof Element)) {

                        return;

                    }

                    if (!eye.matches(

                        ".closet-animated-eye.is-blinking"

                    )) {

                        return;

                    }

                    if (root.classList.contains(

                        "animations-paused"

                    )) {

                        return;

                    }

                    closeEye(eye);

                });

            }

        );

        observer.observe(root, {

            subtree: true,

            attributes: true,

            attributeFilter: ["class"]

        });

        console.log(

            "Erica's Closet: parpadeo corregido."

        );

    }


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