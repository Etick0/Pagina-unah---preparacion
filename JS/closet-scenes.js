
/* =====================================================
   ERICA'S CLOSET
   MOTOR DE ESCENARIOS
===================================================== */

window.ClosetScenes = (() => {

    "use strict";

    /* =================================================
       CATÁLOGO DE ESCENARIOS
    ================================================= */

    const scenes = [

        {
            id: "closet",
            name: "Mi vestidor",
            description: "Tu pequeño mundo de moda.",
            price: 0,
            collection: "everyday",
            message: "Hoy es un buen día para verte hermosa.",
            palette: ["#FCE4EF", "#E7B3CC", "#FFF8F5"]
        },

        {
            id: "bedroom",
            name: "Habitación de ensueño",
            description: "Un lugar para relajarte.",
            price: 0,
            collection: "everyday",
            message: "Hasta en pijama eres la niña más bonita.",
            palette: ["#F6E5F3", "#CDB5DB", "#FFF5FA"]
        },

        {
            id: "restaurant",
            name: "Nuestra cita",
            description: "Una noche romántica juntos.",
            price: 100,
            collection: "date",
            message: "¿Lista para nuestra cita, amor?",
            palette: ["#654354", "#C78A91", "#F8D5B4"]
        },

        {
            id: "hospital",
            name: "Mi futura doctora",
            description: "El comienzo de tu sueño.",
            price: 150,
            collection: "doctor",
            message: "Estoy muy orgulloso de ti, mi futura doctora.",
            palette: ["#EAF5F5", "#B6D8D9", "#FFFFFF"]
        },

        {
            id: "graduation",
            name: "Lo conseguimos",
            description: "Un día para recordar siempre.",
            price: 200,
            collection: "graduation",
            message: "Sabía que lo lograrías, mi niña.",
            palette: ["#EADDC7", "#9D7957", "#F8EACB"]
        },

        {
            id: "wedding",
            name: "Nuestro para siempre",
            description: "Un sueño que compartimos.",
            price: 400,
            collection: "wedding",
            message: "Algún día estaremos aquí de verdad, amor.",
            palette: ["#FFF5F3", "#E7B9C8", "#E4D6B4"]
        },

        {
            id: "beach",
            name: "Vacaciones juntos",
            description: "El mar, el sol y nosotros.",
            price: 120,
            collection: "vacation",
            message: "Contigo cualquier lugar es bonito.",
            palette: ["#BDE6F2", "#72BCC5", "#F5D8AD"]
        },

        {
            id: "university",
            name: "Nuestra aventura UNAH",
            description: "El comienzo de una nueva etapa.",
            price: 80,
            collection: "unah",
            message: "Cada pregunta te acerca más a tu sueño.",
            palette: ["#BFD8EA", "#E8D7B7", "#8BA78A"]
        }

    ];

    /* =================================================
       FUNCIONES GRÁFICAS
    ================================================= */

    let renderCount = 0;

    function rect(x, y, w, h, fill, radius = 0,
                  stroke = "none", sw = 1) {

        return `
            <rect
                x="${x}" y="${y}"
                width="${w}" height="${h}"
                rx="${radius}"
                fill="${fill}"
                stroke="${stroke}"
                stroke-width="${sw}"
            />
        `;

    }

    function ellipse(x, y, rx, ry, fill, opacity = 1) {

        return `
            <ellipse
                cx="${x}" cy="${y}"
                rx="${rx}" ry="${ry}"
                fill="${fill}"
                opacity="${opacity}"
            />
        `;

    }

    function circle(x, y, r, fill, opacity = 1) {

        return `
            <circle
                cx="${x}" cy="${y}"
                r="${r}"
                fill="${fill}"
                opacity="${opacity}"
            />
        `;

    }

    function path(d, fill, stroke = "none", sw = 1) {

        return `
            <path
                d="${d}"
                fill="${fill}"
                stroke="${stroke}"
                stroke-width="${sw}"
                stroke-linecap="round"
                stroke-linejoin="round"
            />
        `;

    }

    function line(x1, y1, x2, y2, color, width = 1) {

        return `
            <line
                x1="${x1}" y1="${y1}"
                x2="${x2}" y2="${y2}"
                stroke="${color}"
                stroke-width="${width}"
                stroke-linecap="round"
            />
        `;

    }

    function label(x, y, content, size, color) {

        return `
            <text
                x="${x}" y="${y}"
                text-anchor="middle"
                font-family="Georgia, serif"
                font-size="${size}"
                fill="${color}">
                ${content}
            </text>
        `;

    }

    /* =================================================
       DEGRADADOS
    ================================================= */

    function definitions(scene, id) {

        const [a, b, c] = scene.palette;

        return `

            <defs>

                <linearGradient id="${id}-wall"
                    x1="0%" y1="0%"
                    x2="0%" y2="100%">

                    <stop offset="0%" stop-color="${a}"/>
                    <stop offset="100%" stop-color="${b}"/>

                </linearGradient>

                <linearGradient id="${id}-floor"
                    x1="0%" y1="0%"
                    x2="0%" y2="100%">

                    <stop offset="0%" stop-color="${c}"/>
                    <stop offset="100%" stop-color="${b}"/>

                </linearGradient>

                <linearGradient id="${id}-mirror"
                    x1="0%" y1="0%"
                    x2="100%" y2="100%">

                    <stop offset="0%" stop-color="#FFFFFF"/>
                    <stop offset="45%" stop-color="#DDE7ED"/>
                    <stop offset="100%" stop-color="#F5E5EF"/>

                </linearGradient>

                <radialGradient id="${id}-glow">

                    <stop offset="0%"
                        stop-color="#FFF8DE"
                        stop-opacity=".65"/>

                    <stop offset="100%"
                        stop-color="#FFF8DE"
                        stop-opacity="0"/>

                </radialGradient>

            </defs>

        `;

    }

    /* =================================================
       DECORACIONES REUTILIZABLES
    ================================================= */

    function sparkle(x, y, size, color = "#FFFFFF") {

        return path(
            `M${x} ${y - size}
             Q${x + 2} ${y - 2} ${x + size} ${y}
             Q${x + 2} ${y + 2} ${x} ${y + size}
             Q${x - 2} ${y + 2} ${x - size} ${y}
             Q${x - 2} ${y - 2} ${x} ${y - size} Z`,
            color
        );

    }

    function heart(x, y, size, color) {

        return path(
            `M${x} ${y + size}
             C${x - size * 2} ${y - size}
              ${x - size} ${y - size * 2}
              ${x} ${y - size}
             C${x + size} ${y - size * 2}
              ${x + size * 2} ${y - size}
              ${x} ${y + size} Z`,
            color
        );

    }

    function flower(x, y, size, color) {

        let result = "";

        for (let i = 0; i < 5; i++) {

            const angle = i * Math.PI * 2 / 5;

            result += circle(
                x + Math.cos(angle) * size * .65,
                y + Math.sin(angle) * size * .65,
                size * .55,
                color
            );

        }

        result += circle(x, y, size * .35, "#E9C77F");

        return result;

    }

    function plant(x, y, scale = 1) {

        return `

            <g transform="translate(${x} ${y})
                          scale(${scale})">

                ${path(
                    "M-26 0 H26 L19 54 H-19 Z",
                    "#E3B5A5",
                    "#C18F82"
                )}

                ${line(0, 0, 0, -90, "#66846A", 3)}

                ${path(
                    "M0 -20 Q-70 -75 -35 -85 Q5 -65 0 -20",
                    "#7DA28A"
                )}

                ${path(
                    "M0 -35 Q65 -90 42 -105 Q5 -90 0 -35",
                    "#91B69A"
                )}

                ${path(
                    "M0 -60 Q-35 -120 -12 -132 Q15 -100 0 -60",
                    "#648F75"
                )}

                ${path(
                    "M0 -10 Q55 -50 48 -68 Q8 -64 0 -10",
                    "#A2C3A4"
                )}

            </g>

        `;

    }

    function room(id) {

        let result = "";

        result += rect(
            0, 0, 800, 570,
            `url(#${id}-wall)`
        );

        result += rect(
            0, 570, 800, 150,
            `url(#${id}-floor)`
        );

        result += rect(
            0, 558, 800, 12,
            "#FFFFFF", 0
        );

        for (let i = -400; i <= 1200; i += 120) {

            result += line(
                400 + (i - 400) * .35,
                570,
                i,
                720,
                "#FFFFFF",
                1.2
            );

        }

        for (let y = 600; y <= 720; y += 40) {

            result += line(
                0, y, 800, y,
                "#FFFFFF", 1
            );

        }

        return result;

    }

    /* =================================================
       ESCENARIO 1: VESTIDOR
    ================================================= */

    function closet(id) {

        let result = room(id);

        // Paneles decorativos de pared

        for (let x = 20; x < 800; x += 190) {

            result += rect(
                x, 25, 170, 510,
                "none", 8,
                "#FFFFFF", 2
            );

        }

        // Armario

        result += rect(
            22, 100, 185, 460,
            "#FFF8F7", 12,
            "#D5A6BC", 2
        );

        result += rect(
            34, 114, 161, 310,
            "#F2DDE7", 7
        );

        result += line(
            45, 146, 184, 146,
            "#C3A078", 5
        );

        // Prendas colgadas

        const clothes = [
            "#E99BB9",
            "#C6B1DD",
            "#FFF7EC",
            "#B1C6D8"
        ];

        clothes.forEach((color, i) => {

            const x = 57 + i * 35;

            result += path(
                `M${x} 150
                 q-7 -15 0 -18
                 q8 -2 5 8`,
                "none", "#9E8078", 2
            );

            result += path(
                `M${x - 16} 170
                 L${x} 157
                 L${x + 16} 170
                 L${x + 25} 290
                 Q${x} 310 ${x - 25} 290 Z`,
                color,
                "#D0B4BE"
            );

        });

        // Cajones

        for (let y = 435; y < 550; y += 40) {

            result += rect(
                35, y, 159, 34,
                "#FFFDFB", 4,
                "#E1C0D0"
            );

            result += rect(
                96, y + 12, 35, 5,
                "#D5B77F", 3
            );

        }

        // Espejo de cuerpo completo

        result += rect(
            604, 68, 160, 465,
            "#D4AE78", 80
        );

        result += rect(
            612, 77, 144, 447,
            `url(#${id}-mirror)`, 72
        );

        result += path(
            "M628 145 L735 250 L735 280 L628 175 Z",
            "#FFFFFF"
        );

        // Alfombra

        result += ellipse(
            400, 650, 250, 54,
            "#FCEAF1"
        );

        result += ellipse(
            400, 650, 230, 44,
            "#E8B6CD", .4
        );

        // Letrero

        result += label(
            400, 66,
            "Erica's Closet",
            34, "#A95C80"
        );

        result += heart(
            400, 95, 9, "#C77A9D"
        );

        result += sparkle(565, 140, 12);
        result += sparkle(235, 180, 9);

        return result;

    }

    /* =================================================
       ESCENARIO 2: HABITACIÓN
    ================================================= */

    function bedroom(id) {

        let result = room(id);

        // Ventana

        result += rect(
            265, 45, 270, 280,
            "#FFF9F5", 135
        );

        result += rect(
            277, 57, 246, 255,
            "#C8DDEA", 123
        );

        result += circle(
            454, 111, 32,
            "#FFF4C8"
        );

        result += ellipse(
            350, 180, 65, 20,
            "#FFFFFF", .8
        );

        result += line(
            400, 57, 400, 312,
            "#FFFFFF", 8
        );

        result += line(
            278, 188, 522, 188,
            "#FFFFFF", 8
        );

        // Cortinas

        result += path(
            "M245 40 H320 Q280 220 330 350 H235 Z",
            "#E4B5D0"
        );

        result += path(
            "M555 40 H480 Q520 220 470 350 H565 Z",
            "#E4B5D0"
        );

        // Cama

        result += rect(
            25, 340, 250, 220,
            "#D6B4C8", 35
        );

        result += rect(
            35, 370, 230, 160,
            "#FFF8FA", 24
        );

        result += rect(
            45, 420, 210, 155,
            "#E6AFCB", 15
        );

        result += rect(
            55, 380, 90, 55,
            "#FFFFFF", 15
        );

        result += rect(
            155, 380, 90, 55,
            "#FFFFFF", 15
        );

        result += heart(
            150, 485, 20,
            "#F9E5EF"
        );

        // Mesa de noche

        result += rect(
            635, 405, 120, 155,
            "#FFF8F5", 10,
            "#D6B6C7"
        );

        result += rect(
            645, 420, 100, 50,
            "#F5E5ED", 5
        );

        result += rect(
            680, 440, 30, 5,
            "#C7A16D", 3
        );

        // Lámpara

        result += ellipse(
            695, 405, 28, 6,
            "#C9A675"
        );

        result += line(
            695, 405, 695, 335,
            "#C9A675", 5
        );

        result += path(
            "M666 310 H724 L740 350 H650 Z",
            "#FFF2D9"
        );

        result += circle(
            695, 340, 90,
            `url(#${id}-glow)`
        );

        result += ellipse(
            400, 650, 235, 45,
            "#FFF5FA"
        );

        return result;

    }

    /* =================================================
       ESCENARIO 3: RESTAURANTE ROMÁNTICO
    ================================================= */

    function restaurant(id) {

        let result = room(id);

        // Ventanales nocturnos

        [35, 280, 525].forEach(x => {

            result += rect(
                x, 45, 240, 360,
                "#A47C80", 100
            );

            result += rect(
                x + 10, 55, 220, 340,
                "#34364E", 95
            );

            for (let i = 0; i < 12; i++) {

                result += circle(
                    x + 25 + (i * 37) % 190,
                    95 + (i * 53) % 240,
                    1.8,
                    "#FFF3D5", .8
                );

            }

            result += line(
                x + 120, 55,
                x + 120, 395,
                "#A47C80", 5
            );

        });

        result += circle(
            455, 120, 28,
            "#FFF0CC"
        );

        // Luces colgantes

        [125, 400, 675].forEach(x => {

            result += line(
                x, 0, x, 70,
                "#BFA178", 2
            );

            result += circle(
                x, 85, 90,
                `url(#${id}-glow)`
            );

            result += ellipse(
                x, 85, 28, 18,
                "#F5D9A4"
            );

        });

        // Mesas

        [110, 690].forEach(x => {

            result += line(
                x, 480, x, 580,
                "#593B42", 13
            );

            result += ellipse(
                x, 580, 48, 10,
                "#593B42"
            );

            result += ellipse(
                x, 475, 95, 25,
                "#FFF3EB"
            );

            result += path(
                `M${x - 90} 475
                 Q${x} 510 ${x + 90} 475
                 L${x + 70} 540
                 Q${x} 555 ${x - 70} 540 Z`,
                "#F4DCE2"
            );

            // Vela

            result += rect(
                x - 5, 440, 10, 35,
                "#FFF6D9", 3
            );

            result += ellipse(
                x, 433, 5, 9,
                "#FFD483"
            );

            result += circle(
                x, 433, 48,
                `url(#${id}-glow)`
            );

            // Rosa

            result += line(
                x + 35, 440,
                x + 35, 475,
                "#7E9B76", 3
            );

            result += flower(
                x + 35, 436, 9,
                "#D87C91"
            );

        });

        result += ellipse(
            400, 655, 250, 50,
            "#C58C9D", .5
        );

        return result;

    }

    /* =================================================
       ESCENARIO 4: HOSPITAL
    ================================================= */

    function hospital(id) {

        let result = room(id);

        // Ventana

        result += rect(
            260, 65, 280, 230,
            "#FFFFFF", 10
        );

        result += rect(
            272, 77, 256, 206,
            "#B9DFEC", 5
        );

        result += line(
            400, 77, 400, 283,
            "#FFFFFF", 6
        );

        result += ellipse(
            340, 140, 45, 15,
            "#FFFFFF"
        );

        // Mueble médico

        result += rect(
            25, 120, 180, 435,
            "#FFFFFF", 8,
            "#A6C8CA"
        );

        for (let y = 145; y < 400; y += 85) {

            result += rect(
                38, y, 154, 72,
                "#E4F2F2", 5
            );

            for (let i = 0; i < 4; i++) {

                result += rect(
                    48 + i * 34,
                    y + 22,
                    23, 44,
                    i % 2 ? "#FFFFFF" : "#B9D9DB",
                    4
                );

            }

        }

        // Camilla

        result += rect(
            580, 370, 200, 65,
            "#FFFFFF", 18,
            "#A8C9CB"
        );

        result += rect(
            590, 385, 180, 40,
            "#B8DDE0", 10
        );

        result += line(
            610, 435, 610, 550,
            "#A4B5BA", 8
        );

        result += line(
            750, 435, 750, 550,
            "#A4B5BA", 8
        );

        result += circle(
            610, 553, 10,
            "#657C82"
        );

        result += circle(
            750, 553, 10,
            "#657C82"
        );

        // Monitor cardíaco

        result += rect(
            605, 220, 140, 100,
            "#FFFFFF", 10
        );

        result += rect(
            615, 230, 120, 75,
            "#344D51", 5
        );

        result += path(
            `M620 270 H640
             L650 250 L660 285
             L670 240 L680 270 H730`,
            "none", "#8AE2B3", 2.5
        );

        result += rect(
            290, 18, 220, 35,
            "#FFFFFF", 8
        );

        result += label(
            400, 42,
            "CENTRO MÉDICO",
            18, "#648F94"
        );

        result += plant(230, 510, .65);

        return result;

    }

    /* =================================================
       ESCENARIO 5: GRADUACIÓN
    ================================================= */

    function graduation(id) {

        let result = room(id);

        // Cortinas del auditorio

        result += path(
            "M0 0 H190 Q110 210 160 530 H0 Z",
            "#82596A"
        );

        result += path(
            "M800 0 H610 Q690 210 640 530 H800 Z",
            "#82596A"
        );

        result += path(
            "M0 0 H800 V45 Q400 125 0 45 Z",
            "#9F7280"
        );

        // Panel central

        result += rect(
            210, 85, 380, 300,
            "#FFF5DD", 10,
            "#C4A16C", 4
        );

        result += label(
            400, 145,
            "FELICIDADES",
            32, "#8D6847"
        );

        result += label(
            400, 185,
            "Graduación",
            26, "#A67B54"
        );

        result += label(
            400, 225,
            "Un sueño cumplido",
            20, "#A67B54"
        );

        // Birrete decorativo

        result += path(
            "M400 250 L470 280 L400 310 L330 280 Z",
            "#39313A"
        );

        result += path(
            "M365 290 H435 V325 Q400 345 365 325 Z",
            "#39313A"
        );

        result += line(
            400, 280, 465, 305,
            "#D8B36B", 3
        );

        result += line(
            465, 305, 465, 345,
            "#D8B36B", 3
        );

        // Globos

        [70, 120, 680, 730].forEach((x, i) => {

            const y = 270 + (i % 2) * 45;

            result += ellipse(
                x, y, 30, 40,
                i % 2 ? "#E7C784" : "#E6B9CD"
            );

            result += path(
                `M${x} ${y + 40}
                 Q${x - 15} ${y + 90}
                  ${x} ${y + 140}`,
                "none", "#BFA17D", 1.5
            );

        });

        // Escenario elevado

        result += rect(
            100, 570, 600, 65,
            "#A88665", 6
        );

        result += rect(
            75, 635, 650, 25,
            "#C2A17D", 5
        );

        // Confeti

        for (let i = 0; i < 45; i++) {

            const x = (i * 73 + 19) % 800;
            const y = (i * 47 + 23) % 510;

            result += `
                <rect
                    x="${x}" y="${y}"
                    width="5" height="10"
                    rx="1"
                    fill="${i % 2 ? "#D9B36E" : "#D991B1"}"
                    transform="rotate(${i * 29} ${x} ${y})"
                    opacity=".75"
                />
            `;

        }

        return result;

    }

    /* =================================================
       ESCENARIO 6: BODA
    ================================================= */

    function wedding(id) {

        let result = room(id);

        // Fondo luminoso

        result += circle(
            400, 220, 260,
            `url(#${id}-glow)`
        );

        // Arco floral

        result += path(
            `M195 560 V260
             C195 -10 605 -10 605 260
             V560`,
            "none", "#D4B47E", 13
        );

        result += path(
            `M215 560 V260
             C215 20 585 20 585 260
             V560`,
            "none", "#E8D5B2", 5
        );

        // Flores alrededor del arco

        for (let i = 0; i <= 24; i++) {

            const angle = Math.PI + i * Math.PI / 24;

            const x = 400 + Math.cos(angle) * 205;
            const y = 260 + Math.sin(angle) * 205;

            result += ellipse(
                x + 10, y + 5,
                17, 8,
                "#8EA88A"
            );

            result += flower(
                x, y, 13,
                i % 2 ? "#F3C6D6" : "#FFFDF5"
            );

        }

        // Cortinas blancas

        result += path(
            "M195 235 Q255 320 190 560 H255 Q300 360 240 190 Z",
            "#FFFDF8"
        );

        result += path(
            "M605 235 Q545 320 610 560 H545 Q500 360 560 190 Z",
            "#FFFDF8"
        );

        // Camino hacia el altar

        result += path(
            "M320 560 H480 L620 720 H180 Z",
            "#FFFDF7"
        );

        // Pétalos

        for (let i = 0; i < 35; i++) {

            result += ellipse(
                230 + (i * 53) % 340,
                590 + (i * 19) % 125,
                5, 3,
                "#E4A5BD", .8
            );

        }

        // Arreglos florales laterales

        [95, 705].forEach(x => {

            result += path(
                `M${x - 30} 490
                 H${x + 30}
                 L${x + 20} 570
                 H${x - 20} Z`,
                "#E4D0AA"
            );

            for (let i = 0; i < 9; i++) {

                result += flower(
                    x - 30 + (i % 3) * 30,
                    470 - Math.floor(i / 3) * 24,
                    14,
                    i % 2 ? "#FFFDF7" : "#E9B3C8"
                );

            }

        });

        result += heart(
            400, 120, 14,
            "#D8A0B7"
        );

        result += label(
            400, 165,
            "Por siempre",
            30, "#B18492"
        );

        return result;

    }

    /* =================================================
       ESCENARIO 7: PLAYA
    ================================================= */

    function beach(id) {

        let result = "";

        // Cielo

        result += rect(
            0, 0, 800, 350,
            `url(#${id}-wall)`
        );

        // Sol

        result += circle(
            635, 110, 110,
            `url(#${id}-glow)`
        );

        result += circle(
            635, 110, 48,
            "#FFF2B7"
        );

        // Nubes

        [100, 310, 730].forEach((x, i) => {

            const y = 70 + i * 30;

            result += ellipse(
                x, y, 65, 20,
                "#FFFFFF", .85
            );

            result += ellipse(
                x - 15, y - 15, 32, 25,
                "#FFFFFF", .85
            );

        });

        // Mar

        result += rect(
            0, 350, 800, 180,
            "#76BBCB"
        );

        for (let y = 365; y < 530; y += 25) {

            result += path(
                `M0 ${y}
                 Q100 ${y - 10} 200 ${y}
                 T400 ${y}
                 T600 ${y}
                 T800 ${y}`,
                "none", "#C6EDF0", 2
            );

        }

        // Arena

        result += path(
            `M0 490
             Q200 530 400 500
             T800 490
             V720 H0 Z`,
            "#F4D9B1"
        );

        result += path(
            `M0 490
             Q200 530 400 500
             T800 490`,
            "none", "#FFFFFF", 7
        );

        // Palmeras

        [80, 735].forEach((x, index) => {

            const direction = index ? -1 : 1;

            result += path(
                `M${x} 590
                 Q${x + direction * 50} 350
                  ${x + direction * 15} 170`,
                "none", "#A37D5D", 23
            );

            const tx = x + direction * 15;

            for (let i = 0; i < 7; i++) {

                const angle = Math.PI +
                    i * Math.PI / 6;

                const ex = tx + Math.cos(angle) * 135;
                const ey = 190 + Math.sin(angle) * 85;

                result += path(
                    `M${tx} 170
                     Q${(tx + ex) / 2} ${ey - 30}
                      ${ex} ${ey}
                     Q${(tx + ex) / 2} ${ey + 40}
                      ${tx} 170 Z`,
                    i % 2 ? "#78A487" : "#5F9274"
                );

            }

        });

        // Sombrilla

        result += line(
            650, 380, 650, 600,
            "#B08D72", 6
        );

        result += path(
            `M545 390
             Q650 220 755 390
             Q650 365 545 390 Z`,
            "#E9A6BD",
            "#CB829D", 2
        );

        result += path(
            "M610 380 Q650 240 690 380 Z",
            "#FFF4E8"
        );

        // Corazón dibujado en la arena

        result += path(
            `M400 680
             C300 615 360 590 400 630
             C440 590 500 615 400 680 Z`,
            "none", "#C5A27B", 3
        );

        return result;

    }

    /* =================================================
       ESCENARIO 8: UNIVERSIDAD
    ================================================= */

    function university(id) {

        let result = "";

        result += rect(
            0, 0, 800, 720,
            `url(#${id}-wall)`
        );

        // Nubes

        result += ellipse(
            120, 85, 90, 25,
            "#FFFFFF", .85
        );

        result += ellipse(
            650, 110, 100, 28,
            "#FFFFFF", .85
        );

        // Edificio universitario

        result += rect(
            65, 180, 670, 365,
            "#E8D9BE", 4
        );

        result += rect(
            45, 160, 710, 30,
            "#B9A17D", 4
        );

        result += rect(
            300, 135, 200, 410,
            "#F4E8D2", 4
        );

        result += rect(
            280, 120, 240, 28,
            "#C1A47C", 4
        );

        // Ventanas

        [95, 195, 505, 605].forEach(x => {

            [220, 330, 440].forEach(y => {

                result += rect(
                    x, y, 85, 75,
                    "#F8F4E9", 4
                );

                result += rect(
                    x + 6, y + 6, 73, 63,
                    "#A9C4D3", 2
                );

                result += line(
                    x + 42, y + 6,
                    x + 42, y + 69,
                    "#FFFFFF", 3
                );

            });

        });

        // Entrada principal

        result += rect(
            350, 340, 100, 205,
            "#9EADB4", 50
        );

        result += line(
            400, 350, 400, 545,
            "#E9F0F2", 4
        );

        result += label(
            400, 205,
            "UNAH",
            38, "#716047"
        );

        result += label(
            400, 240,
            "Nuestra nueva aventura",
            13, "#927E61"
        );

        // Jardines

        result += rect(
            0, 545, 800, 175,
            "#A6B99A"
        );

        result += path(
            "M350 545 H450 L650 720 H150 Z",
            "#E8DDCA"
        );

        result += plant(100, 570, 1);
        result += plant(700, 570, 1);

        for (let i = 0; i < 8; i++) {

            result += flower(
                30 + i * 24,
                630 + (i % 2) * 15,
                7, "#E7B6CB"
            );

            result += flower(
                600 + i * 24,
                630 + (i % 2) * 15,
                7, "#FFF2D6"
            );

        }

        return result;

    }

    /* =================================================
       BUSCAR ESCENARIOS
    ================================================= */

    function getScene(id) {

        return scenes.find(
            scene => scene.id === id
        ) || scenes[0];

    }

    function getFreeScenes() {

        return scenes
            .filter(scene => scene.price === 0)
            .map(scene => scene.id);

    }

    function getScenesByCollection(collection) {

        return scenes.filter(
            scene => scene.collection === collection
        );

    }

    /* =================================================
       MOTOR DE RENDERIZADO
    ================================================= */

    const renderers = {

        closet,
        bedroom,
        restaurant,
        hospital,
        graduation,
        wedding,
        beach,
        university

    };

    function render(sceneId = "closet") {

        const scene = getScene(sceneId);

        const id = "closet-scene-" + (++renderCount);

        const renderer =
            renderers[scene.id] || closet;

        return `

            <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 800 720"
                class="closet-scene-svg"
                preserveAspectRatio="xMidYMid slice"
                role="img"
                aria-label="${scene.name}">

                ${definitions(scene, id)}

                ${renderer(id)}

            </svg>

        `;

    }

    /* =================================================
       MINIATURAS
    ================================================= */

    function thumbnail(sceneId) {

        return render(sceneId).replace(
            'class="closet-scene-svg"',
            'class="closet-scene-thumbnail"'
        );

    }

    /* =================================================
       EVENTOS ESPECIALES
    ================================================= */

    const events = [

        {
            id: "date",
            name: "Nuestra cita romántica",
            scene: "restaurant",
            collection: "date",
            characters: ["erica", "erick"],
            description: "Prepara un conjunto elegante para los dos.",
            reward: 50
        },

        {
            id: "doctor",
            name: "Mi primer día como doctora",
            scene: "hospital",
            collection: "doctor",
            characters: ["erica"],
            description: "Prepara tu uniforme médico.",
            reward: 75
        },

        {
            id: "graduation",
            name: "Nuestra graduación",
            scene: "graduation",
            collection: "graduation",
            characters: ["erica", "erick"],
            description: "Celebremos todo nuestro esfuerzo.",
            reward: 100
        },

        {
            id: "wedding",
            name: "Nuestra boda",
            scene: "wedding",
            collection: "wedding",
            characters: ["erica", "erick"],
            description: "Prepara los conjuntos de nuestro día especial.",
            reward: 150
        },

        {
            id: "vacation",
            name: "Vacaciones juntos",
            scene: "beach",
            collection: "vacation",
            characters: ["erica", "erick"],
            description: "Elige ropa cómoda para disfrutar del verano.",
            reward: 60
        },

        {
            id: "unah",
            name: "Mi primer día en la UNAH",
            scene: "university",
            collection: "unah",
            characters: ["erica"],
            description: "El comienzo de una nueva aventura.",
            reward: 80
        }

    ];

    function getEvent(id) {

        return events.find(
            event => event.id === id
        ) || null;

    }

    /* =================================================
       POSICIONES DE LOS PERSONAJES
    ================================================= */

    function getPositions(mode = "single") {

        if (mode === "couple") {

            return {

                erica: {
                    x: 250,
                    y: 365,
                    scale: .83
                },

                erick: {
                    x: 550,
                    y: 365,
                    scale: .90
                }

            };

        }

        return {

            erica: {
                x: 400,
                y: 365,
                scale: .90
            },

            erick: {
                x: 400,
                y: 365,
                scale: .95
            }

        };

    }

    /* =================================================
       API PÚBLICA
    ================================================= */

    return {

        scenes,
        events,

        getScene,
        getEvent,
        getFreeScenes,
        getScenesByCollection,
        getPositions,

        render,
        thumbnail

    };

})();
