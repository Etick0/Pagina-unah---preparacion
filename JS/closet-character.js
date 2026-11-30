
/* =====================================================
   ERICA'S CLOSET
   MOTOR DE PERSONAJES
===================================================== */

window.ClosetCharacter = (() => {

    "use strict";

    const VIEWBOX = "0 0 320 720";

    /* =================================================
       CONFIGURACIÓN DE PERSONAJES
    ================================================= */

    const characters = {

        erica: {
            name: "Erica",
            skin: "#DCA481",
            hair: "#39251F",
            eyes: "#493128",
            lips: "#C36D79",
            blush: "#E69B9E",
            hairstyle: "waves",
            expression: "happy",
            glasses: false
        },

        erick: {
            name: "Erick",
            skin: "#D9A784",
            hair: "#242124",
            eyes: "#493128",
            lips: "#B87870",
            blush: "#D99A87",
            hairstyle: "side",
            expression: "happy",
            glasses: true
        }

    };

    /* =================================================
       COLORES DISPONIBLES
    ================================================= */

    const palettes = {

        skin: [
            "#F7D9C5",
            "#EBC0A2",
            "#DCA481",
            "#C48A62",
            "#A96D49",
            "#805036"
        ],

        hair: [
            "#242124",
            "#39251F",
            "#654231",
            "#9C6845",
            "#D4AC69",
            "#ECD6A3",
            "#8E3545",
            "#D98DAD"
        ],

        eyes: [
            "#493128",
            "#78543A",
            "#68876B",
            "#739CB8",
            "#88858C"
        ],

        lips: [
            "#C36D79",
            "#E9A0AD",
            "#B34C60",
            "#A12F49",
            "#BB816D",
            "#8D4C56"
        ]

    };

    /* =================================================
       FUNCIONES AUXILIARES
    ================================================= */

    let renderCount = 0;

    function getCharacter(id) {

        return {
            ...(characters[id] || characters.erica)
        };

    }

    function safeColor(value, fallback) {

        return /^#[0-9a-f]{6}$/i.test(value || "")
            ? value
            : fallback;

    }

    function shade(hex, amount) {

        const number = parseInt(hex.slice(1), 16);

        const clamp = n =>
            Math.max(0, Math.min(255, n));

        const r = clamp((number >> 16) + amount);
        const g = clamp(((number >> 8) & 255) + amount);
        const b = clamp((number & 255) + amount);

        return "#" + [r, g, b]
            .map(n => n.toString(16).padStart(2, "0"))
            .join("");

    }

    /* =================================================
       DEGRADADOS Y SOMBRAS
    ================================================= */

    function definitions(c, id) {

        return `

        <defs>

            <linearGradient id="${id}-skin"
                x1="0" y1="0" x2="1" y2="0">

                <stop offset="0%"
                    stop-color="${shade(c.skin, -23)}"/>

                <stop offset="42%"
                    stop-color="${shade(c.skin, 15)}"/>

                <stop offset="72%"
                    stop-color="${c.skin}"/>

                <stop offset="100%"
                    stop-color="${shade(c.skin, -18)}"/>

            </linearGradient>

            <linearGradient id="${id}-hair"
                x1="0" y1="0" x2="1" y2="1">

                <stop offset="0%"
                    stop-color="${shade(c.hair, 30)}"/>

                <stop offset="45%"
                    stop-color="${c.hair}"/>

                <stop offset="100%"
                    stop-color="${shade(c.hair, -18)}"/>

            </linearGradient>

            <radialGradient id="${id}-blush">

                <stop offset="0%"
                    stop-color="${c.blush}"
                    stop-opacity=".65"/>

                <stop offset="100%"
                    stop-color="${c.blush}"
                    stop-opacity="0"/>

            </radialGradient>

            <linearGradient id="${id}-basewear"
                x1="0" y1="0" x2="1" y2="1">

                <stop offset="0%" stop-color="#fff5f7"/>
                <stop offset="100%" stop-color="#e4b6c9"/>

            </linearGradient>

            <filter id="${id}-shadow">

                <feGaussianBlur stdDeviation="5"/>

            </filter>

        </defs>

        `;

    }

    /* =================================================
       CABELLO TRASERO
    ================================================= */

    function backHair(c, id, male) {

        const fill = `url(#${id}-hair)`;

        if (male) {

            return `

                <path
                    d="M108 91
                       Q92 28 155 22
                       Q220 15 218 87
                       L208 126
                       L113 126 Z"
                    fill="${fill}"/>

            `;

        }

        if (c.hairstyle === "bun") {

            return `

                <ellipse cx="160" cy="35"
                    rx="34" ry="29"
                    fill="${fill}"/>

                <path d="M105 100
                         Q91 40 160 37
                         Q230 38 215 112
                         L204 155
                         L116 155 Z"
                    fill="${fill}"/>

            `;

        }

        if (c.hairstyle === "short") {

            return `

                <path d="M106 77
                         Q104 30 160 29
                         Q221 32 220 92
                         L228 177
                         Q160 201 92 177 Z"
                    fill="${fill}"/>

            `;

        }

        if (c.hairstyle === "ponytail") {

            return `

                <path d="M186 51
                         Q263 30 252 118
                         Q230 176 257 243
                         Q215 237 210 166
                         L183 100 Z"
                    fill="${fill}"/>

                <ellipse cx="160" cy="94"
                    rx="61" ry="67"
                    fill="${fill}"/>

            `;

        }

        return `

            <path d="M106 68
                     Q104 25 160 25
                     Q220 25 222 81
                     C248 129 213 165 242 204
                     C260 237 225 267 242 305
                     Q211 328 183 295
                     L133 294
                     Q98 324 74 294
                     C96 255 65 233 83 196
                     C109 160 75 125 106 68 Z"
                fill="${fill}"/>

            <g fill="none"
                stroke="${shade(c.hair, 32)}"
                stroke-width="2.5"
                opacity=".45">

                <path d="M113 67
                         C88 136 126 151 97 204
                         S110 270 91 293"/>

                <path d="M207 66
                         C235 135 196 161 225 205
                         S212 268 231 296"/>

                <path d="M124 64
                         C105 130 143 164 112 217
                         S121 272 111 295"/>

            </g>

        `;

    }

    /* =================================================
       CUERPO DE ERICA
    ================================================= */

    function femaleBody(c, id) {

        return `

            <g fill="url(#${id}-skin)"
                stroke="${shade(c.skin, -30)}"
                stroke-width="1.1"
                stroke-linejoin="round">

                <!-- Cuello -->

                <path d="M145 130
                         L143 163
                         Q135 174 121 180
                         L199 180
                         Q184 174 177 163
                         L175 130 Z"/>

                <!-- Pierna izquierda -->

                <path d="M116 344
                         Q108 399 121 462
                         Q126 490 124 525
                         L127 647
                         Q116 661 109 675
                         Q107 687 126 688
                         L145 679
                         L146 529
                         Q153 494 150 461
                         L160 356 Z"/>

                <!-- Pierna derecha -->

                <path d="M204 344
                         Q212 399 199 462
                         Q194 490 196 525
                         L193 647
                         Q204 661 211 675
                         Q213 687 194 688
                         L175 679
                         L174 529
                         Q167 494 170 461
                         L160 356 Z"/>

                <!-- Brazo izquierdo -->

                <path d="M116 177
                         Q94 179 91 210
                         L82 282
                         L66 358
                         L58 379
                         Q53 389 58 392
                         L66 383
                         L63 399
                         Q66 404 70 396
                         L78 378
                         L101 295
                         L119 229 Z"/>

                <!-- Brazo derecho -->

                <path d="M204 177
                         Q226 179 229 210
                         L238 282
                         L254 358
                         L262 379
                         Q267 389 262 392
                         L254 383
                         L257 399
                         Q254 404 250 396
                         L242 378
                         L219 295
                         L201 229 Z"/>

                <!-- Torso -->

                <path d="M143 165
                         Q130 173 116 177
                         Q108 202 116 237
                         Q133 265 130 286
                         Q128 306 113 333
                         Q105 354 119 381
                         Q160 399 201 381
                         Q215 354 207 333
                         Q192 306 190 286
                         Q187 265 204 237
                         Q212 202 204 177
                         Q190 173 177 165
                         Q160 177 143 165 Z"/>

            </g>

            <g fill="none"
                stroke="${shade(c.skin, -35)}"
                stroke-width="1.2"
                opacity=".35">

                <path d="M125 184 Q143 181 151 189"/>
                <path d="M195 184 Q177 181 169 189"/>

                <path d="M157 295 Q164 298 160 303"/>

                <path d="M129 480 Q136 485 143 480"/>
                <path d="M177 480 Q184 485 191 480"/>

            </g>

        `;

    }

    /* =================================================
       CUERPO DE ERICK
    ================================================= */

    function maleBody(c, id) {

        return `

            <g fill="url(#${id}-skin)"
                stroke="${shade(c.skin, -30)}"
                stroke-width="1.2"
                stroke-linejoin="round">

                <!-- Cuello -->

                <path d="M141 130
                         L139 164
                         L116 180
                         L204 180
                         L181 164
                         L179 130 Z"/>

                <!-- Piernas -->

                <path d="M111 348
                         L108 474
                         L117 645
                         Q104 661 101 678
                         Q119 691 145 679
                         L151 475
                         L160 369 Z"/>

                <path d="M209 348
                         L212 474
                         L203 645
                         Q216 661 219 678
                         Q201 691 175 679
                         L169 475
                         L160 369 Z"/>

                <!-- Brazos -->

                <path d="M101 180
                         Q76 188 78 224
                         L70 294
                         L60 365
                         L53 386
                         Q51 402 64 405
                         L77 379
                         L93 302
                         L116 226 Z"/>

                <path d="M219 180
                         Q244 188 242 224
                         L250 294
                         L260 365
                         L267 386
                         Q269 402 256 405
                         L243 379
                         L227 302
                         L204 226 Z"/>

                <!-- Torso -->

                <path d="M139 163
                         L101 180
                         Q91 210 108 251
                         L120 304
                         L109 348
                         Q160 380 211 348
                         L200 304
                         L212 251
                         Q229 210 219 180
                         L181 163
                         Q160 177 139 163 Z"/>

            </g>

            <g fill="none"
                stroke="${shade(c.skin, -35)}"
                stroke-width="1.5"
                opacity=".3">

                <path d="M113 197 Q138 185 156 205"/>
                <path d="M207 197 Q182 185 164 205"/>

                <path d="M160 207 L160 283"/>

                <path d="M135 258 Q148 265 155 258"/>
                <path d="M185 258 Q172 265 165 258"/>

            </g>

        `;

    }

    /* =================================================
       ROPA BASE
    ================================================= */

    function baseClothes(id, male) {

        if (male) {

            return `

                <path d="M105 180
                         L137 166
                         Q160 189 183 166
                         L215 180
                         L239 202
                         L224 242
                         L208 234
                         L201 316
                         Q160 330 119 316
                         L112 234
                         L96 242
                         L81 202 Z"
                    fill="#29272b"
                    stroke="#1c1a1d"/>

                <path d="M112 315
                         Q160 325 208 315
                         L211 407
                         L169 407
                         L160 361
                         L151 407
                         L109 407 Z"
                    fill="#b9a48c"
                    stroke="#8d7965"/>

            `;

        }

        return `

            <path d="M119 183
                     L133 177
                     L141 202
                     Q160 189 179 202
                     L187 177
                     L201 183
                     L197 249
                     Q160 263 123 249 Z"
                fill="url(#${id}-basewear)"
                stroke="#c38ca4"
                stroke-width="1.2"/>

            <path d="M123 309
                     Q160 322 197 309
                     Q213 338 205 383
                     L170 383
                     L160 353
                     L150 383
                     L115 383
                     Q107 338 123 309 Z"
                fill="url(#${id}-basewear)"
                stroke="#c38ca4"
                stroke-width="1.2"/>

            <path d="M123 321 Q160 333 197 321"
                fill="none"
                stroke="#fff"
                stroke-width="2"
                opacity=".65"/>

        `;

    }

    /* =================================================
       OJOS
    ================================================= */

    function eye(x, c, male) {

        const width = male ? 13 : 16;

        return `

            <g transform="translate(${x}, 94)">

                <path d="M-${width} 0
                         Q0 -11 ${width} 0
                         Q0 9 -${width} 0 Z"
                    fill="#fffaf7"/>

                <ellipse cx="0" cy="-1"
                    rx="${male ? 6 : 7}"
                    ry="7"
                    fill="${c.eyes}"/>

                <ellipse cx="0" cy="-1"
                    rx="3" ry="5"
                    fill="#211b20"/>

                <circle cx="-2" cy="-4"
                    r="2.3"
                    fill="white"/>

                <circle cx="3" cy="2"
                    r="1"
                    fill="white"/>

                <path d="M-${width} 0
                         Q0 -11 ${width} 0"
                    fill="none"
                    stroke="#39272a"
                    stroke-width="${male ? 2 : 3}"
                    stroke-linecap="round"/>

                ${male ? "" : `

                    <path d="M-${width} 0
                             l-5 -5
                             M${width} 0
                             l5 -5"
                        stroke="#39272a"
                        stroke-width="2"
                        stroke-linecap="round"/>

                `}

            </g>

        `;

    }

    /* =================================================
       ROSTRO
    ================================================= */

    function face(c, id, male) {

        const shape = male

            ? "M112 65 Q160 35 208 65 " +
              "L205 115 Q197 145 160 157 " +
              "Q123 145 115 115 Z"

            : "M110 65 Q160 35 210 65 " +
              "L207 113 Q201 143 160 155 " +
              "Q119 143 113 113 Z";

        return `

            <g>

                <!-- Orejas -->

                <ellipse cx="111" cy="109"
                    rx="8" ry="13"
                    fill="${c.skin}"/>

                <ellipse cx="209" cy="109"
                    rx="8" ry="13"
                    fill="${c.skin}"/>

                <!-- Cara -->

                <path d="${shape}"
                    fill="url(#${id}-skin)"
                    stroke="${shade(c.skin, -25)}"
                    stroke-width="1"/>

                <!-- Rubor -->

                <ellipse cx="128" cy="116"
                    rx="18" ry="11"
                    fill="url(#${id}-blush)"
                    opacity="${male ? .3 : 1}"/>

                <ellipse cx="192" cy="116"
                    rx="18" ry="11"
                    fill="url(#${id}-blush)"
                    opacity="${male ? .3 : 1}"/>

                <!-- Cejas -->

                <g fill="none"
                    stroke="${shade(c.hair, -5)}"
                    stroke-width="${male ? 4 : 2.8}"
                    stroke-linecap="round">

                    <path d="M119 80 Q135 73 149 80"/>
                    <path d="M171 80 Q185 73 201 80"/>

                </g>

                <!-- Ojos -->

                ${eye(135, c, male)}
                ${eye(185, c, male)}

                <!-- Nariz -->

                <path d="M159 98
                         Q155 109 154 114
                         Q160 118 166 114"
                    fill="none"
                    stroke="${shade(c.skin, -34)}"
                    stroke-width="1.3"
                    stroke-linecap="round"/>

                <!-- Labios -->

                ${mouth(c)}

                <!-- Brillo facial -->

                <ellipse cx="159" cy="109"
                    rx="3" ry="5"
                    fill="#fff"
                    opacity=".15"/>

            </g>

        `;

    }

    /* =================================================
       EXPRESIONES
    ================================================= */

    function mouth(c) {

        if (c.expression === "surprised") {

            return `

                <ellipse cx="160" cy="132"
                    rx="7" ry="9"
                    fill="${c.lips}"/>

                <ellipse cx="160" cy="132"
                    rx="4" ry="5"
                    fill="#753c42"/>

            `;

        }

        if (c.expression === "kiss") {

            return `

                <path d="M151 130
                         Q156 123 160 128
                         Q164 123 169 130
                         Q160 142 151 130 Z"
                    fill="${c.lips}"/>

            `;

        }

        if (c.expression === "neutral") {

            return `

                <path d="M149 131
                         Q160 125 171 131
                         Q160 137 149 131 Z"
                    fill="${c.lips}"/>

            `;

        }

        return `

            <path d="M146 129
                     Q153 124 160 128
                     Q167 124 174 129
                     Q160 145 146 129 Z"
                fill="${c.lips}"/>

            <path d="M149 130
                     Q160 133 171 130
                     Q160 138 149 130 Z"
                fill="#fff8f3"/>

            <path d="M155 137 Q160 139 165 137"
                fill="none"
                stroke="#fff"
                opacity=".4"/>

        `;

    }

    /* =================================================
       CABELLO DELANTERO
    ================================================= */

    function frontHair(c, id, male) {

        const fill = `url(#${id}-hair)`;

        if (male) {

            return `

                <path d="M109 85
                         Q91 54 117 35
                         Q143 13 179 27
                         Q220 20 222 61
                         L210 89
                         L201 59
                         Q171 77 145 48
                         Q128 73 109 85 Z"
                    fill="${fill}"/>

                <g fill="none"
                    stroke="${shade(c.hair, 35)}"
                    stroke-width="2"
                    opacity=".6">

                    <path d="M112 55 Q142 18 177 42"/>
                    <path d="M119 62 Q150 27 185 48"/>
                    <path d="M139 35 Q175 26 203 50"/>

                </g>

            `;

        }

        return `

            <path d="M109 99
                     Q89 48 126 30
                     Q160 10 194 30
                     Q229 46 211 100
                     L201 76
                     Q175 62 158 42
                     Q143 66 119 77 Z"
                fill="${fill}"/>

            <g fill="none"
                stroke="${shade(c.hair, 32)}"
                stroke-width="2"
                opacity=".5">

                <path d="M110 75 Q117 37 155 33"/>
                <path d="M116 81 Q135 51 158 42"/>
                <path d="M166 35 Q200 47 209 77"/>
                <path d="M175 33 Q213 45 214 65"/>

            </g>

            ${c.hairstyle === "waves" ? `

                <path d="M111 76
                         C90 114 118 149 96 186
                         C76 222 107 250 87 279"
                    fill="none"
                    stroke="${c.hair}"
                    stroke-width="15"
                    stroke-linecap="round"/>

                <path d="M209 76
                         C230 114 202 149 224 186
                         C244 222 213 250 233 279"
                    fill="none"
                    stroke="${c.hair}"
                    stroke-width="15"
                    stroke-linecap="round"/>

            ` : ""}

        `;

    }

    /* =================================================
       LENTES DE ERICK
    ================================================= */

    function glasses() {

        return `

            <g fill="#e5f4ff"
                fill-opacity=".1"
                stroke="#262327"
                stroke-width="3.6"
                stroke-linejoin="round">

                <rect x="114" y="84"
                    width="42" height="26"
                    rx="6"/>

                <rect x="164" y="84"
                    width="42" height="26"
                    rx="6"/>

                <path d="M156 93 Q160 89 164 93"
                    fill="none"/>

                <path d="M114 90 L106 87
                         M206 90 L214 87"
                    fill="none"/>

            </g>

            <path d="M120 89 L131 89
                     M170 89 L181 89"
                stroke="#fff"
                stroke-width="1.8"
                opacity=".65"/>

        `;

    }

    /* =================================================
       COLLAR CON CRUZ
    ================================================= */

    function necklace() {

        return `

            <g stroke="#d6d6dc"
                fill="none"
                stroke-width="1.8">

                <path d="M140 166
                         Q144 200 160 218
                         Q176 200 180 166"/>

            </g>

            <path d="M157 216
                     H163 V224
                     H170 V229
                     H163 V242
                     H157 V229
                     H150 V224
                     H157 Z"
                fill="#e7e7ed"
                stroke="#9999a2"
                stroke-width=".8"/>

        `;

    }

    /* =================================================
       MAQUILLAJE
    ================================================= */

    function makeup(c) {

        if (!c.makeup) return "";

        const color = safeColor(
            c.makeupColor,
            "#D88AAE"
        );

        return `

            <g fill="none"
                stroke="${color}"
                stroke-width="5"
                stroke-linecap="round"
                opacity=".65">

                <path d="M122 86 Q135 79 148 86"/>
                <path d="M172 86 Q185 79 198 86"/>

            </g>

            <g fill="#fff"
                opacity=".8">

                <circle cx="127" cy="84" r="1"/>
                <circle cx="134" cy="82" r="1"/>
                <circle cx="141" cy="84" r="1"/>

                <circle cx="179" cy="84" r="1"/>
                <circle cx="186" cy="82" r="1"/>
                <circle cx="193" cy="84" r="1"/>

            </g>

        `;

    }

    /* =================================================
       MOTOR DE CAPAS
    ================================================= */

    function render(characterId = "erica",
                    options = {},
                    layers = {}) {

        const male = characterId === "erick";

        const original = getCharacter(characterId);

        const c = {
            ...original,
            ...options
        };

        c.skin = safeColor(c.skin, original.skin);
        c.hair = safeColor(c.hair, original.hair);
        c.eyes = safeColor(c.eyes, original.eyes);
        c.lips = safeColor(c.lips, original.lips);
        c.blush = safeColor(c.blush, original.blush);

        const id = "closet-" + (++renderCount);

        return `

            <svg
                class="closet-character"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="${VIEWBOX}"
                role="img"
                aria-label="${original.name}">

                ${definitions(c, id)}

                <!-- Sombra -->

                <ellipse cx="160" cy="693"
                    rx="79" ry="11"
                    fill="#92677d"
                    opacity=".18"
                    filter="url(#${id}-shadow)"/>

                <!-- Cabello trasero -->

                <g class="closet-layer-back-hair">

                    ${layers.backHair ??
                      backHair(c, id, male)}

                </g>

                <!-- Cuerpo -->

                <g class="closet-layer-body">

                    ${male
                        ? maleBody(c, id)
                        : femaleBody(c, id)}

                </g>

                <!-- Rostro -->

                <g class="closet-layer-face">

                    ${face(c, id, male)}

                </g>

                <!-- Maquillaje -->

                <g class="closet-layer-makeup">

                    ${makeup(c)}
                    ${layers.makeup || ""}

                </g>

                <!-- Ropa base -->

                <g class="closet-layer-base">

                    ${layers.hideBase
                        ? ""
                        : baseClothes(id, male)}

                </g>

                <!-- Ropa inferior -->

                <g class="closet-layer-bottom">

                    ${layers.bottom || ""}

                </g>

                <!-- Ropa superior -->

                <g class="closet-layer-top">

                    ${layers.top || ""}

                </g>

                <!-- Vestidos -->

                <g class="closet-layer-dress">

                    ${layers.dress || ""}

                </g>

                <!-- Abrigos -->

                <g class="closet-layer-jacket">

                    ${layers.jacket || ""}

                </g>

                <!-- Zapatos -->

                <g class="closet-layer-shoes">

                    ${layers.shoes || ""}

                </g>

                <!-- Cabello delantero -->

                <g class="closet-layer-front-hair">

                    ${layers.frontHair ??
                      frontHair(c, id, male)}

                </g>

                <!-- Joyas -->

                <g class="closet-layer-jewelry">

                    ${male && c.necklace !== false
                        ? necklace()
                        : ""}

                    ${layers.jewelry || ""}

                </g>

                <!-- Lentes -->

                <g class="closet-layer-glasses">

                    ${c.glasses ? glasses() : ""}

                </g>

                <!-- Accesorios -->

                <g class="closet-layer-accessories">

                    ${layers.accessories || ""}

                </g>

            </svg>

        `;

    }

    /* =================================================
       PEINADOS
    ================================================= */

    const hairstyles = [

        {
            id: "waves",
            name: "Ondas largas",
            character: "erica"
        },

        {
            id: "ponytail",
            name: "Cola de caballo",
            character: "erica"
        },

        {
            id: "bun",
            name: "Moño elegante",
            character: "erica"
        },

        {
            id: "short",
            name: "Cabello corto",
            character: "erica"
        },

        {
            id: "side",
            name: "Peinado clásico",
            character: "erick"
        }

    ];

    /* =================================================
       API PÚBLICA
    ================================================= */

    return {

        characters,
        palettes,
        hairstyles,

        getCharacter,
        render,
        shade,

        viewBox: VIEWBOX

    };

})();
/* =====================================================
   ERICA'S CLOSET
   ACTUALIZACIÓN DEL MOTOR DE PERSONAJES
===================================================== */

(() => {

    "use strict";

    const engine = window.ClosetCharacter;

    if (!engine) return;

    const originalRender = engine.render;

    engine.render = function (
        characterId = "erica",
        options = {},
        layers = {}
    ) {

        const clothing = {
            ...(options.layers || {}),
            ...layers
        };

        if (clothing.dress) {

            clothing.top = "";
            clothing.bottom = "";

        }

        clothing.hideBase = Boolean(
            clothing.dress ||
            (clothing.top && clothing.bottom)
        );

        const markup = originalRender(
            characterId,
            options,
            clothing
        );

        const parser = new DOMParser();

        const documentSVG = parser.parseFromString(
            markup,
            "image/svg+xml"
        );

        const svg = documentSVG.documentElement;

        if (svg.localName !== "svg") {
            return markup;
        }

        const rear = Boolean(
            options.rearView ||
            options.rotation === 180 ||
            options.direction === "back"
        );

        svg.setAttribute(
            "data-direction",
            rear ? "back" : "front"
        );

        if (!rear) {
            return new XMLSerializer()
                .serializeToString(svg);
        }

        /* OCULTAR ELEMENTOS DELANTEROS */

        const hiddenLayers = [

            ".closet-layer-face",
            ".closet-layer-makeup",
            ".closet-layer-glasses",
            ".closet-layer-jewelry",
            ".closet-layer-front-hair",
            ".closet-layer-back-hair"

        ];

        hiddenLayers.forEach(selector => {

            svg.querySelectorAll(selector)
                .forEach(element => {

                    element.setAttribute(
                        "display",
                        "none"
                    );

                });

        });

        const character = {
            ...engine.getCharacter(characterId),
            ...options
        };

        const hair = /^#[0-9a-f]{6}$/i.test(
            character.hair || ""
        )
            ? character.hair
            : "#39251F";

        const dark = engine.shade(hair, -18);
        const light = engine.shade(hair, 28);

        const namespace =
            "http://www.w3.org/2000/svg";

        const back = documentSVG.createElementNS(
            namespace,
            "g"
        );

        back.setAttribute(
            "class",
            "closet-rear-hair"
        );

        /* CABELLO POSTERIOR DE ERICK */

        if (characterId === "erick") {

            back.innerHTML = `

                <path
                    d="M108 94
                       Q92 40 125 25
                       Q160 8 196 27
                       Q229 45 213 99
                       L204 133
                       Q160 156 116 133 Z"
                    fill="${hair}"
                    stroke="${dark}"
                    stroke-width="2"/>

                <g fill="none"
                   stroke="${light}"
                   stroke-width="2"
                   opacity=".55">

                    <path d="M120 43 Q110 88 132 130"/>
                    <path d="M139 30 Q130 80 145 137"/>
                    <path d="M159 25 Q150 82 160 141"/>
                    <path d="M179 30 Q190 80 177 137"/>
                    <path d="M198 43 Q213 85 193 130"/>

                </g>

            `;

        }

        /* CABELLO POSTERIOR DE ERICA */

        else {

            switch (character.hairstyle) {

                case "bun":

                    back.innerHTML = `

                        <ellipse
                            cx="160"
                            cy="36"
                            rx="35"
                            ry="30"
                            fill="${dark}"/>

                        <path
                            d="M105 95
                               Q92 30 160 30
                               Q228 30 215 95
                               L202 139
                               Q160 166 118 139 Z"
                            fill="${hair}"/>

                        <path
                            d="M135 30
                               Q160 7 184 30
                               M125 67
                               Q160 110 195 67"
                            stroke="${light}"
                            stroke-width="3"
                            fill="none"
                            opacity=".6"/>

                    `;

                    break;

                case "ponytail":

                    back.innerHTML = `

                        <ellipse
                            cx="160"
                            cy="91"
                            rx="57"
                            ry="65"
                            fill="${hair}"/>

                        <rect
                            x="144"
                            y="108"
                            width="32"
                            height="14"
                            rx="7"
                            fill="#D9789B"/>

                        <path
                            d="M146 117
                               Q111 164 135 215
                               Q161 261 133 302
                               Q199 277 185 220
                               Q170 166 175 117 Z"
                            fill="${hair}"
                            stroke="${dark}"
                            stroke-width="2"/>

                        <path
                            d="M157 130
                               Q140 177 159 219
                               Q177 260 151 281"
                            fill="none"
                            stroke="${light}"
                            stroke-width="3"
                            opacity=".6"/>

                    `;

                    break;

                case "short":

                    back.innerHTML = `

                        <path
                            d="M104 85
                               Q90 25 160 25
                               Q230 25 216 85
                               L229 177
                               Q160 200 91 177 Z"
                            fill="${hair}"
                            stroke="${dark}"
                            stroke-width="2"/>

                        <g
                            stroke="${light}"
                            fill="none"
                            stroke-width="3"
                            opacity=".5">

                            <path d="M125 45 Q105 110 120 178"/>
                            <path d="M150 35 Q140 110 145 184"/>
                            <path d="M175 35 Q190 110 175 184"/>
                            <path d="M195 45 Q215 110 205 178"/>

                        </g>

                    `;

                    break;

                default:

                    back.innerHTML = `

                        <path
                            d="M105 78
                               Q90 25 160 25
                               Q230 25 215 78
                               C246 127 216 166 240 210
                               C262 251 229 280 241 318
                               Q220 340 195 318
                               Q175 339 155 318
                               Q130 340 109 318
                               Q89 338 75 315
                               C95 274 62 245 85 207
                               C110 165 76 125 105 78 Z"
                            fill="${hair}"
                            stroke="${dark}"
                            stroke-width="2"/>

                        <g
                            fill="none"
                            stroke="${light}"
                            stroke-width="3"
                            stroke-linecap="round"
                            opacity=".5">

                            <path
                                d="M115 52
                                   C90 125 132 150 105 210
                                   S115 277 96 310"/>

                            <path
                                d="M135 39
                                   C110 118 155 155 132 218
                                   S145 279 128 320"/>

                            <path
                                d="M160 35
                                   C145 120 181 160 157 220
                                   S176 280 158 320"/>

                            <path
                                d="M185 39
                                   C210 118 165 155 190 218
                                   S178 279 193 320"/>

                            <path
                                d="M205 52
                                   C230 125 188 150 215 210
                                   S205 277 224 310"/>

                        </g>

                    `;

                    break;

            }

        }

        svg.appendChild(back);

        return new XMLSerializer()
            .serializeToString(svg);

    };

})();