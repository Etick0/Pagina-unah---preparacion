
/* =====================================================
   ERICA'S CLOSET
   CATÁLOGO DE ROPA Y ACCESORIOS
===================================================== */

window.ClosetItems = (() => {

    "use strict";

    /* =================================================
       CATEGORÍAS
    ================================================= */

    const categories = [

        { id: "hair", name: "Cabello", icon: "hair" },
        { id: "face", name: "Rostro", icon: "face" },
        { id: "makeup", name: "Maquillaje", icon: "makeup" },
        { id: "top", name: "Tops", icon: "shirt" },
        { id: "bottom", name: "Inferiores", icon: "pants" },
        { id: "dress", name: "Vestidos", icon: "dress" },
        { id: "jacket", name: "Abrigos", icon: "jacket" },
        { id: "shoes", name: "Zapatos", icon: "shoes" },
        { id: "jewelry", name: "Joyas", icon: "jewelry" },
        { id: "accessories", name: "Accesorios", icon: "bag" }

    ];

    /* =================================================
       COLECCIONES
    ================================================= */

    const collections = [

        {
            id: "everyday",
            name: "Everyday",
            description: "Conjuntos para todos los días."
        },

        {
            id: "date",
            name: "Date Night",
            description: "Una cita con el amor de tu vida."
        },

        {
            id: "doctor",
            name: "Mi futura doctora",
            description: "Cada día más cerca de tu sueño."
        },

        {
            id: "graduation",
            name: "Graduation",
            description: "Todo tu esfuerzo valdrá la pena."
        },

        {
            id: "wedding",
            name: "Nuestro futuro",
            description: "Algún día, mi niña hermosa."
        },

        {
            id: "vacation",
            name: "Vacaciones",
            description: "Conociendo el mundo juntos."
        },

        {
            id: "unah",
            name: "UNAH Collection",
            description: "El comienzo de una nueva aventura."
        }

    ];

    /* =================================================
       COLORES
    ================================================= */

    const colors = {

        pink: "#E99BB9",
        rose: "#C75C88",
        white: "#FFF8F3",
        cream: "#EAD9C2",
        beige: "#C9B49A",
        black: "#29262D",
        blue: "#7897BD",
        navy: "#34435F",
        lavender: "#BCA4DC",
        red: "#AD344C",
        green: "#779A88",
        brown: "#79584A",
        gold: "#D8B36B",
        silver: "#C6C7D0"

    };

    /* =================================================
       FUNCIONES AUXILIARES
    ================================================= */

    const items = [];

    function add(
        id,
        name,
        category,
        character,
        style,
        color,
        price = 0,
        collection = "everyday"
    ) {

        items.push({

            id,
            name,
            category,
            character,
            style,
            color,
            price,
            collection,
            free: price === 0

        });

    }

    function shade(color, amount) {

        return window.ClosetCharacter.shade(
            color,
            amount
        );

    }

    function path(d, fill, stroke, width = 1.2) {

        return `
            <path
                d="${d}"
                fill="${fill}"
                stroke="${stroke || "none"}"
                stroke-width="${width}"
                stroke-linejoin="round"
                stroke-linecap="round"
            />
        `;

    }

    function line(d, color, width = 1.2) {

        return path(d, "none", color, width);

    }

    function circle(x, y, r, color) {

        return `
            <circle
                cx="${x}"
                cy="${y}"
                r="${r}"
                fill="${color}"
            />
        `;

    }

    /* =================================================
       CATÁLOGO DE ERICA
    ================================================= */

    // ROPA SUPERIOR

    add("e-top-01", "Top rosa",
        "top", "erica", "crop",
        colors.pink);

    add("e-top-02", "Blusa blanca",
        "top", "erica", "blouse",
        colors.white);

    add("e-top-03", "Corsé romántico",
        "top", "erica", "corset",
        colors.rose, 80, "date");

    add("e-top-04", "Corsé negro",
        "top", "erica", "corset",
        colors.black, 100, "date");

    add("e-top-05", "Suéter lavanda",
        "top", "erica", "sweater",
        colors.lavender, 60);

    add("e-top-06", "Suéter beige",
        "top", "erica", "sweater",
        colors.cream, 60);

    add("e-top-07", "Blusa romántica",
        "top", "erica", "offshoulder",
        colors.pink, 90, "date");

    add("e-top-08", "Camisa negra",
        "top", "erica", "tee",
        colors.black);

    add("e-top-09", "Blusa roja",
        "top", "erica", "offshoulder",
        colors.red, 120, "date");

    add("e-top-10", "Sudadera UNAH",
        "top", "erica", "unah",
        colors.cream, 150, "unah");

    add("e-top-11", "Uniforme médico rosa",
        "top", "erica", "scrubs",
        colors.pink, 100, "doctor");

    add("e-top-12", "Uniforme médico verde",
        "top", "erica", "scrubs",
        colors.green, 100, "doctor");


    // ROPA INFERIOR

    add("e-bottom-01", "Jeans clásicos",
        "bottom", "erica", "jeans",
        colors.blue);

    add("e-bottom-02", "Falda rosa",
        "bottom", "erica", "skirt",
        colors.pink);

    add("e-bottom-03", "Falda plisada blanca",
        "bottom", "erica", "pleated",
        colors.white, 50);

    add("e-bottom-04", "Pantalón beige",
        "bottom", "erica", "wide",
        colors.beige, 60);

    add("e-bottom-05", "Jeans negros",
        "bottom", "erica", "jeans",
        colors.black, 50);

    add("e-bottom-06", "Short de mezclilla",
        "bottom", "erica", "shorts",
        colors.blue);

    add("e-bottom-07", "Falda elegante",
        "bottom", "erica", "longskirt",
        colors.red, 100, "date");

    add("e-bottom-08", "Pantalón médico rosa",
        "bottom", "erica", "wide",
        colors.pink, 70, "doctor");

    add("e-bottom-09", "Pantalón médico verde",
        "bottom", "erica", "wide",
        colors.green, 70, "doctor");


    // VESTIDOS

    add("e-dress-01", "Vestido rosa",
        "dress", "erica", "casualdress",
        colors.pink);

    add("e-dress-02", "Vestido lavanda",
        "dress", "erica", "casualdress",
        colors.lavender, 80);

    add("e-dress-03", "Vestido de noche",
        "dress", "erica", "evening",
        colors.black, 150, "date");

    add("e-dress-04", "Vestido rojo elegante",
        "dress", "erica", "evening",
        colors.red, 180, "date");

    add("e-dress-05", "Vestido de princesa",
        "dress", "erica", "princess",
        colors.pink, 250, "date");

    add("e-dress-06", "Vestido de novia",
        "dress", "erica", "wedding",
        colors.white, 500, "wedding");

    add("e-dress-07", "Vestido de graduación",
        "dress", "erica", "evening",
        colors.navy, 200, "graduation");

    add("e-dress-08", "Vestido de verano",
        "dress", "erica", "summer",
        colors.green, 100, "vacation");

    add("e-dress-09", "Vestido dorado",
        "dress", "erica", "evening",
        colors.gold, 300, "date");


    // ABRIGOS

    add("e-jacket-01", "Chaqueta de mezclilla",
        "jacket", "erica", "denim",
        colors.blue, 80);

    add("e-jacket-02", "Chaqueta negra",
        "jacket", "erica", "leather",
        colors.black, 120);

    add("e-jacket-03", "Cárdigan rosa",
        "jacket", "erica", "cardigan",
        colors.pink);

    add("e-jacket-04", "Bata de doctora",
        "jacket", "erica", "doctorcoat",
        colors.white, 200, "doctor");

    add("e-jacket-05", "Toga de graduación",
        "jacket", "erica", "graduation",
        colors.black, 200, "graduation");


    // ZAPATOS

    add("e-shoes-01", "Tenis blancos",
        "shoes", "erica", "sneakers",
        colors.white);

    add("e-shoes-02", "Tenis rosas",
        "shoes", "erica", "sneakers",
        colors.pink, 50);

    add("e-shoes-03", "Tacones negros",
        "shoes", "erica", "heels",
        colors.black, 70, "date");

    add("e-shoes-04", "Tacones rosas",
        "shoes", "erica", "heels",
        colors.pink, 70, "date");

    add("e-shoes-05", "Botas blancas",
        "shoes", "erica", "boots",
        colors.white, 100);

    add("e-shoes-06", "Botas negras",
        "shoes", "erica", "boots",
        colors.black, 100);

    add("e-shoes-07", "Tacones de novia",
        "shoes", "erica", "heels",
        colors.white, 150, "wedding");


    // JOYAS

    add("e-jewel-01", "Collar de corazón",
        "jewelry", "erica", "heartnecklace",
        colors.gold);

    add("e-jewel-02", "Collar de perlas",
        "jewelry", "erica", "pearls",
        colors.white, 100, "date");

    add("e-jewel-03", "Aretes dorados",
        "jewelry", "erica", "earrings",
        colors.gold, 60);

    add("e-jewel-04", "Collar de diamante",
        "jewelry", "erica", "diamond",
        colors.silver, 250, "wedding");


    // ACCESORIOS

    add("e-accessory-01", "Bolso rosa",
        "accessories", "erica", "handbag",
        colors.pink);

    add("e-accessory-02", "Bolso beige",
        "accessories", "erica", "handbag",
        colors.cream, 70);

    add("e-accessory-03", "Lazo rosa",
        "accessories", "erica", "bow",
        colors.pink);

    add("e-accessory-04", "Audífonos blancos",
        "accessories", "erica", "headphones",
        colors.white, 100);

    add("e-accessory-05", "Estetoscopio rosa",
        "accessories", "erica", "stethoscope",
        colors.pink, 150, "doctor");

    add("e-accessory-06", "Birrete",
        "accessories", "erica", "cap",
        colors.black, 150, "graduation");

    add("e-accessory-07", "Corona de princesa",
        "accessories", "erica", "crown",
        colors.gold, 250);

    add("e-accessory-08", "Ramo de novia",
        "accessories", "erica", "bouquet",
        colors.pink, 200, "wedding");


    /* =================================================
       CATÁLOGO DE ERICK
    ================================================= */

    // ROPA SUPERIOR

    add("m-top-01", "Camisa negra",
        "top", "erick", "tee",
        colors.black);

    add("m-top-02", "Camisa blanca",
        "top", "erick", "tee",
        colors.white);

    add("m-top-03", "Camisa beige",
        "top", "erick", "tee",
        colors.cream);

    add("m-top-04", "Camisa formal",
        "top", "erick", "formal",
        colors.white, 80, "date");

    add("m-top-05", "Camisa formal negra",
        "top", "erick", "formal",
        colors.black, 80, "date");

    add("m-top-06", "Sudadera rosa",
        "top", "erick", "sweater",
        colors.pink, 60);

    add("m-top-07", "Sudadera UNAH",
        "top", "erick", "unah",
        colors.cream, 150, "unah");

    add("m-top-08", "Camisa azul",
        "top", "erick", "formal",
        colors.blue, 60);


    // PANTALONES

    add("m-bottom-01", "Jeans azules",
        "bottom", "erick", "jeans",
        colors.blue);

    add("m-bottom-02", "Cargo beige",
        "bottom", "erick", "cargo",
        colors.beige);

    add("m-bottom-03", "Cargo negro",
        "bottom", "erick", "cargo",
        colors.black, 60);

    add("m-bottom-04", "Pantalón formal",
        "bottom", "erick", "wide",
        colors.black, 80, "date");

    add("m-bottom-05", "Pantalón blanco",
        "bottom", "erick", "wide",
        colors.white, 80);

    add("m-bottom-06", "Short de verano",
        "bottom", "erick", "shorts",
        colors.beige, 50, "vacation");


    // ABRIGOS Y TRAJES

    add("m-jacket-01", "Chaqueta negra",
        "jacket", "erick", "leather",
        colors.black, 100);

    add("m-jacket-02", "Chaqueta de mezclilla",
        "jacket", "erick", "denim",
        colors.blue, 80);

    add("m-jacket-03", "Traje elegante",
        "jacket", "erick", "suit",
        colors.black, 200, "date");

    add("m-jacket-04", "Traje de novio",
        "jacket", "erick", "suit",
        colors.cream, 500, "wedding");

    add("m-jacket-05", "Toga de graduación",
        "jacket", "erick", "graduation",
        colors.black, 200, "graduation");


    // ZAPATOS

    add("m-shoes-01", "Tenis blancos",
        "shoes", "erick", "sneakers",
        colors.white);

    add("m-shoes-02", "Tenis negros",
        "shoes", "erick", "sneakers",
        colors.black);

    add("m-shoes-03", "Zapatos elegantes",
        "shoes", "erick", "formalshoes",
        colors.black, 100, "date");

    add("m-shoes-04", "Tenis beige",
        "shoes", "erick", "sneakers",
        colors.cream, 60);


    // ACCESORIOS

    add("m-accessory-01", "Reloj plateado",
        "accessories", "erick", "watch",
        colors.silver);

    add("m-accessory-02", "Reloj dorado",
        "accessories", "erick", "watch",
        colors.gold, 100);

    add("m-accessory-03", "Birrete",
        "accessories", "erick", "cap",
        colors.black, 150, "graduation");

    add("m-accessory-04", "Corbata negra",
        "accessories", "erick", "tie",
        colors.black, 60, "date");

    add("m-accessory-05", "Corbata rosa",
        "accessories", "erick", "tie",
        colors.pink, 60, "date");


    /* =================================================
       MOTOR GRÁFICO: BLUSAS Y CAMISAS
    ================================================= */

    function drawTop(item, male) {

        const c = item.color;
        const dark = shade(c, -35);
        const light = shade(c, 25);

        let result = "";

        if (male) {

            const longSleeve = [
                "sweater",
                "unah",
                "formal"
            ].includes(item.style);

            result += path(

                longSleeve

                    ? `M139 164 L101 180
                       Q80 184 77 214
                       L59 365 L80 371
                       L111 236 L119 316
                       Q160 331 201 316
                       L209 236 L240 371
                       L261 365 L243 214
                       Q240 184 219 180
                       L181 164 Q160 188 139 164 Z`

                    : `M139 164 L101 180
                       L79 203 L94 244
                       L112 234 L119 316
                       Q160 331 201 316
                       L208 234 L226 244
                       L241 203 L219 180
                       L181 164 Q160 188 139 164 Z`,

                c,
                dark

            );

        } else {

            switch (item.style) {

                case "crop":

                    result += path(
                        `M119 181 L134 176
                         L144 199 Q160 190 176 199
                         L186 176 L201 181
                         L201 236 L190 270
                         Q160 282 130 270
                         L119 236 Z`,
                        c, dark
                    );

                    break;

                case "corset":

                    result += path(
                        `M117 199
                         Q137 180 160 201
                         Q183 180 203 199
                         L196 250 L190 286
                         Q160 303 130 286
                         L124 250 Z`,
                        c, dark
                    );

                    for (let x = 140; x <= 180; x += 10) {

                        result += line(
                            `M${x} 207 L${x} 284`,
                            light, 2
                        );

                    }

                    for (let y = 218; y <= 275; y += 12) {

                        result += line(
                            `M151 ${y} L169 ${y + 10}
                             M169 ${y} L151 ${y + 10}`,
                            colors.white
                        );

                    }

                    break;

                case "offshoulder":

                    result += path(
                        `M116 194
                         Q160 208 204 194
                         L223 208 L218 246
                         L202 239 L190 284
                         Q160 297 130 284
                         L118 239 L102 246
                         L97 208 Z`,
                        c, dark
                    );

                    result += line(
                        "M112 207 Q160 222 208 207",
                        light, 4
                    );

                    break;

                case "sweater":
                case "unah":
                case "blouse":

                    result += path(
                        `M143 165 L116 177
                         Q95 179 91 210
                         L66 358 L83 364
                         L119 236 L130 286
                         Q160 303 190 286
                         L201 236 L237 364
                         L254 358 L229 210
                         Q225 179 204 177
                         L177 165 Q160 184 143 165 Z`,
                        c, dark
                    );

                    result += line(
                        "M130 280 Q160 292 190 280",
                        dark, 3
                    );

                    break;

                default:

                    result += path(
                        `M143 165 L116 177
                         L92 199 L102 238
                         L119 230 L130 286
                         Q160 302 190 286
                         L201 230 L218 238
                         L228 199 L204 177
                         L177 165 Q160 184 143 165 Z`,
                        c, dark
                    );

            }

        }

        // Cuello de camisa formal

        if (item.style === "formal" ||
            item.style === "blouse") {

            result += path(
                "M139 165 L126 185 L150 205 L160 184 Z",
                light, dark
            );

            result += path(
                "M181 165 L194 185 L170 205 L160 184 Z",
                light, dark
            );

            result += line(
                `M160 185 L160 ${male ? 316 : 286}`,
                dark
            );

            for (let y = 210; y <= 280; y += 16) {

                result += circle(160, y, 2, dark);

            }

        }

        // Uniforme médico

        if (item.style === "scrubs") {

            result += path(
                "M139 169 L160 207 L181 169",
                colors.white, dark
            );

            result += path(
                "M174 220 H191 V242 H174 Z",
                c, dark
            );

        }

        // Sudadera universitaria

        if (item.style === "unah") {

            result += `
                <text
                    x="160"
                    y="229"
                    text-anchor="middle"
                    font-family="Georgia, serif"
                    font-size="23"
                    font-weight="bold"
                    fill="#7D4660">
                    UNAH
                </text>
            `;

            result += line(
                "M150 180 L146 211 M170 180 L174 211",
                dark, 2
            );

        }

        return result;

    }

    /* =================================================
       MOTOR GRÁFICO: PANTALONES Y FALDAS
    ================================================= */

    function drawBottom(item, male) {

        const c = item.color;
        const dark = shade(c, -30);
        const light = shade(c, 25);

        const waist = male ? 310 : 306;

        let result = "";

        if ([
            "skirt",
            "pleated",
            "longskirt"
        ].includes(item.style)) {

            const end = item.style === "longskirt"
                ? 580
                : 433;

            result += path(
                `M130 292
                 Q160 305 190 292
                 L225 ${end}
                 Q160 ${end + 15} 95 ${end} Z`,
                c, dark
            );

            result += path(
                `M130 292 Q160 305 190 292
                 L193 310 Q160 323 127 310 Z`,
                dark, dark
            );

            if (item.style === "pleated") {

                for (let i = 0; i < 7; i++) {

                    result += line(
                        `M${132 + i * 9} 313
                         L${105 + i * 18} ${end}`,
                        dark, 1.5
                    );

                }

            }

            return result;

        }

        const short = item.style === "shorts";

        const end = short
            ? 425
            : 657;

        const wide = [
            "wide",
            "cargo"
        ].includes(item.style);

        const outerLeft = wide ? 101 : 119;
        const innerLeft = wide ? 151 : 146;

        result += path(
            `M${male ? 113 : 125} ${waist}
             Q160 ${waist + 13} ${male ? 207 : 195} ${waist}
             Q218 352 209 397
             L${320 - outerLeft} ${end}
             L${320 - innerLeft} ${end}
             L160 372
             L${innerLeft} ${end}
             L${outerLeft} ${end}
             L111 397
             Q102 352 ${male ? 113 : 125} ${waist} Z`,
            c, dark
        );

        // Cintura

        result += line(
            `M117 ${waist + 15}
             Q160 ${waist + 28} 203 ${waist + 15}`,
            dark, 2
        );

        result += circle(
            160,
            waist + 15,
            3,
            colors.gold
        );

        // Cremallera

        result += line(
            `M160 ${waist + 20}
             L160 358 Q160 365 154 367`,
            dark
        );

        // Bolsillos

        result += line(
            `M121 ${waist + 20}
             Q125 351 144 351
             M199 ${waist + 20}
             Q195 351 176 351`,
            dark, 2
        );

        // Costuras

        result += line(
            `M123 393 L${outerLeft + 7} ${end - 4}
             M197 393 L${313 - outerLeft} ${end - 4}`,
            light, 1.5
        );

        if (item.style === "cargo") {

            result += path(
                "M110 430 H139 V483 H110 Z",
                c, dark
            );

            result += path(
                "M181 430 H210 V483 H181 Z",
                c, dark
            );

            result += line(
                "M110 441 H139 M181 441 H210",
                dark, 2
            );

        }

        return result;

    }

    /* =================================================
       MOTOR GRÁFICO: VESTIDOS
    ================================================= */

    function drawDress(item) {

        const c = item.color;
        const dark = shade(c, -30);
        const light = shade(c, 30);

        let result = "";

        const bodice = `
            M118 196
            Q139 181 160 200
            Q181 181 202 196
            L194 249
            L190 289
            Q160 304 130 289
            L126 249 Z
        `;

        result += path(bodice, c, dark);

        switch (item.style) {

            case "princess":
            case "wedding":

                result += path(
                    `M130 287
                     Q101 330 83 410
                     Q60 530 23 660
                     Q160 707 297 660
                     Q260 530 237 410
                     Q219 330 190 287 Z`,
                    c, dark
                );

                for (let i = 0; i < 7; i++) {

                    result += line(
                        `M${132 + i * 9} 302
                         Q${85 + i * 25} 480
                         ${35 + i * 41} 660`,
                        light, 2
                    );

                }

                result += path(
                    `M50 585
                     Q160 640 270 585
                     L297 660
                     Q160 707 23 660 Z`,
                    light, dark
                );

                break;

            case "evening":

                result += path(
                    `M130 287
                     Q106 332 115 380
                     L105 510
                     L73 674
                     Q160 700 247 674
                     L215 510 L205 380
                     Q214 332 190 287 Z`,
                    c, dark
                );

                result += line(
                    "M145 305 Q130 480 99 674",
                    light, 3
                );

                result += line(
                    "M175 305 Q190 480 221 674",
                    light, 3
                );

                break;

            case "summer":

                result += path(
                    `M130 287 L190 287
                     Q215 360 233 492
                     Q160 518 87 492 Z`,
                    c, dark
                );

                for (let x = 115; x <= 205; x += 30) {

                    for (let y = 340; y <= 470; y += 30) {

                        result += circle(
                            x, y, 3, light
                        );

                    }

                }

                break;

            default:

                result += path(
                    `M130 287 L190 287
                     Q210 340 229 438
                     Q160 463 91 438 Z`,
                    c, dark
                );

                result += line(
                    "M144 307 L125 437",
                    light, 2
                );

                result += line(
                    "M176 307 L195 437",
                    light, 2
                );

        }

        // Cinturón

        result += path(
            `M130 283 Q160 294 190 283
             L193 300 Q160 312 127 300 Z`,
            dark, dark
        );

        // Decoración de novia

        if (item.style === "wedding") {

            for (let i = 0; i < 10; i++) {

                result += circle(
                    135 + i * 5.5,
                    294,
                    2.5,
                    "#FFFFFF"
                );

            }

        }

        return result;

    }

    /* =================================================
       MOTOR GRÁFICO: ABRIGOS
    ================================================= */

    function drawJacket(item, male) {

        const c = item.color;
        const dark = shade(c, -30);
        const light = shade(c, 20);

        const long = [
            "doctorcoat",
            "graduation"
        ].includes(item.style);

        const end = long
            ? 465
            : male ? 330 : 295;

        let result = "";

        result += path(
            `M140 164
             L${male ? 101 : 116} 177
             Q85 182 83 215
             L62 360 L84 367
             L118 236
             L${long ? 102 : 125} ${end}
             L150 ${end}
             L154 214 Z`,
            c, dark
        );

        result += path(
            `M180 164
             L${male ? 219 : 204} 177
             Q235 182 237 215
             L258 360 L236 367
             L202 236
             L${long ? 218 : 195} ${end}
             L170 ${end}
             L166 214 Z`,
            c, dark
        );

        // Solapas

        result += path(
            "M140 164 L122 184 L141 205 L132 218 L154 242 Z",
            light, dark
        );

        result += path(
            "M180 164 L198 184 L179 205 L188 218 L166 242 Z",
            light, dark
        );

        // Botones

        for (let y = 255; y < end - 15; y += 23) {

            result += circle(
                173, y, 2.6, dark
            );

        }

        if (item.style === "doctorcoat") {

            result += path(
                "M179 218 H199 V245 H179 Z",
                c, dark
            );

            result += path(
                "M112 362 H143 V398 H112 Z",
                c, dark
            );

            result += path(
                "M177 362 H208 V398 H177 Z",
                c, dark
            );

            result += `
                <text
                    x="188"
                    y="231"
                    font-size="5"
                    text-anchor="middle"
                    fill="#B9577E">
                    DRA.
                </text>
            `;

        }

        if (item.style === "graduation") {

            result += path(
                `M140 164 L160 208 L180 164
                 L192 182 L160 245 L128 182 Z`,
                colors.gold, dark
            );

        }

        return result;

    }

    /* =================================================
       MOTOR GRÁFICO: ZAPATOS
    ================================================= */

    function drawShoes(item, male) {

        const c = item.color;
        const dark = shade(c, -30);

        let result = "";

        if (item.style === "boots") {

            result += path(
                `M119 553 H150
                 L146 671
                 Q147 690 117 692
                 Q97 688 108 673 Z`,
                c, dark
            );

            result += path(
                `M170 553 H201
                 L212 673
                 Q223 688 203 692
                 Q173 690 174 671 Z`,
                c, dark
            );

            result += line(
                "M119 565 H150 M170 565 H201",
                dark, 3
            );

        } else if (item.style === "heels") {

            result += path(
                `M127 647 L145 647
                 L145 678
                 Q125 696 109 683
                 L114 671 Z`,
                c, dark
            );

            result += path(
                `M175 647 L193 647
                 L206 671
                 L211 683
                 Q195 696 175 678 Z`,
                c, dark
            );

            result += line(
                "M143 674 V693 M177 674 V693",
                dark, 4
            );

        } else {

            result += path(
                `M${male ? 117 : 127} 644
                 L146 644 L147 678
                 Q140 694 110 693
                 Q96 688 108 674 Z`,
                c, dark
            );

            result += path(
                `M174 644 L${male ? 203 : 193} 644
                 L212 674
                 Q224 688 210 693
                 Q180 694 173 678 Z`,
                c, dark
            );

            result += path(
                "M105 682 Q125 689 146 679 L146 689 Q121 700 105 690 Z",
                colors.white, dark
            );

            result += path(
                "M174 679 Q195 689 215 682 L215 690 Q199 700 174 689 Z",
                colors.white, dark
            );

            if (item.style === "sneakers") {

                for (let y = 654; y <= 675; y += 7) {

                    result += line(
                        `M122 ${y} H140
                         M180 ${y} H198`,
                        "#FDFDFD", 2.5
                    );

                }

            }

        }

        return result;

    }

    /* =================================================
       MOTOR GRÁFICO: JOYAS
    ================================================= */

    function drawJewelry(item) {

        const c = item.color;

        switch (item.style) {

            case "heartnecklace":

                return `

                    ${line(
                        "M140 164 Q144 192 160 207 Q176 192 180 164",
                        c, 2
                    )}

                    ${path(
                        `M160 208
                         C145 194 140 211 160 225
                         C180 211 175 194 160 208 Z`,
                        c,
                        shade(c, -35)
                    )}

                `;

            case "pearls":

                return Array.from(
                    { length: 17 },
                    (_, i) => {

                        const x = 139 + i * 2.6;

                        const y = 165 +
                            Math.sin(i / 16 * Math.PI) * 24;

                        return circle(x, y, 3, c);

                    }
                ).join("");

            case "earrings":

                return `

                    <ellipse
                        cx="109" cy="128"
                        rx="6" ry="12"
                        fill="none"
                        stroke="${c}"
                        stroke-width="3"
                    />

                    <ellipse
                        cx="211" cy="128"
                        rx="6" ry="12"
                        fill="none"
                        stroke="${c}"
                        stroke-width="3"
                    />

                `;

            case "diamond":

                return `

                    ${line(
                        "M140 164 Q145 198 160 207 Q175 198 180 164",
                        c, 2
                    )}

                    ${path(
                        "M160 204 L169 214 L160 228 L151 214 Z",
                        "#E2F4FF",
                        c
                    )}

                `;

            default:

                return "";

        }

    }

    /* =================================================
       MOTOR GRÁFICO: ACCESORIOS
    ================================================= */

    function drawAccessory(item) {

        const c = item.color;
        const dark = shade(c, -35);

        switch (item.style) {

            case "handbag":

                return `

                    ${line(
                        "M238 381 Q211 399 232 426",
                        dark, 5
                    )}

                    <rect
                        x="213" y="413"
                        width="58" height="47"
                        rx="10"
                        fill="${c}"
                        stroke="${dark}"
                        stroke-width="1.5"
                    />

                    ${path(
                        "M213 421 H271 L258 439 H226 Z",
                        shade(c, 15),
                        dark
                    )}

                    ${circle(242, 439, 4, colors.gold)}

                `;

            case "bow":

                return `

                    ${path(
                        "M121 48 Q85 17 87 57 Q90 80 121 55 Z",
                        c, dark
                    )}

                    ${path(
                        "M121 48 Q155 17 155 57 Q150 80 121 55 Z",
                        c, dark
                    )}

                    ${circle(121, 51, 7, dark)}

                    ${path(
                        "M118 56 L98 99 L113 91 L126 59 Z",
                        c, dark
                    )}

                `;

            case "headphones":

                return `

                    ${line(
                        "M101 102 Q83 12 160 15 Q237 12 219 102",
                        c, 11
                    )}

                    <rect
                        x="91" y="79"
                        width="27" height="47"
                        rx="12"
                        fill="${c}"
                        stroke="${dark}"
                    />

                    <rect
                        x="202" y="79"
                        width="27" height="47"
                        rx="12"
                        fill="${c}"
                        stroke="${dark}"
                    />

                `;

            case "stethoscope":

                return `

                    ${line(
                        `M138 167
                         Q120 184 130 222
                         Q160 260 190 222
                         Q200 184 182 167`,
                        c, 5
                    )}

                    ${line(
                        "M160 244 Q160 278 187 283",
                        c, 5
                    )}

                    ${circle(190, 283, 10, "#B9BBC4")}
                    ${circle(190, 283, 6, "#F0F0F5")}

                `;

            case "cap":

                return `

                    ${path(
                        "M113 40 H207 V65 Q160 83 113 65 Z",
                        c, dark
                    )}

                    ${path(
                        "M160 7 L239 36 L160 64 L81 36 Z",
                        c, dark
                    )}

                    ${line(
                        "M160 36 L224 42 L224 89",
                        colors.gold, 3
                    )}

                    ${path(
                        "M220 87 H228 L231 106 H217 Z",
                        colors.gold
                    )}

                `;

            case "crown":

                return `

                    ${path(
                        `M114 47 L107 12
                         L139 32 L160 0
                         L181 32 L213 12
                         L206 47 Z`,
                        c, dark
                    )}

                    ${circle(160, 27, 6, colors.pink)}
                    ${circle(130, 34, 4, colors.white)}
                    ${circle(190, 34, 4, colors.white)}

                `;

            case "bouquet":

                return `

                    ${line(
                        `M245 391 L220 342
                         M245 391 L249 330
                         M245 391 L270 347`,
                        "#648E68", 4
                    )}

                    ${circle(220, 342, 15, c)}
                    ${circle(249, 330, 16, "#FFF1F5")}
                    ${circle(270, 347, 15, c)}
                    ${circle(241, 352, 14, "#D9759C")}

                    ${path(
                        "M235 370 L254 370 L250 394 H240 Z",
                        colors.white
                    )}

                `;

            case "watch":

                return `

                    ${path(
                        "M244 347 L261 351 L258 367 L241 363 Z",
                        c, dark
                    )}

                    ${circle(250, 357, 8, c)}
                    ${circle(250, 357, 5, "#F9F9FC")}

                    ${line(
                        "M250 353 V357 L253 359",
                        dark
                    )}

                `;

            case "tie":

                return `

                    ${path(
                        "M151 181 H169 L166 196 H154 Z",
                        c, dark
                    )}

                    ${path(
                        "M154 196 H166 L172 268 L160 284 L148 268 Z",
                        c, dark
                    )}

                `;

            default:

                return "";

        }

    }

    /* =================================================
       DIBUJAR CUALQUIER PRENDA
    ================================================= */

    function draw(itemOrId, characterId) {

        const item = typeof itemOrId === "string"

            ? getItem(itemOrId)

            : itemOrId;

        if (!item) return "";

        const male = (
            characterId || item.character
        ) === "erick";

        switch (item.category) {

            case "top":
                return drawTop(item, male);

            case "bottom":
                return drawBottom(item, male);

            case "dress":
                return drawDress(item);

            case "jacket":
                return drawJacket(item, male);

            case "shoes":
                return drawShoes(item, male);

            case "jewelry":
                return drawJewelry(item);

            case "accessories":
                return drawAccessory(item);

            default:
                return "";

        }

    }

    /* =================================================
       MINIATURAS PARA EL GUARDARROPA
    ================================================= */

    function thumbnail(itemOrId) {

        const item = typeof itemOrId === "string"

            ? getItem(itemOrId)

            : itemOrId;

        if (!item) return "";

        const views = {

            top: "45 145 230 235",
            bottom: "75 280 170 400",
            dress: "10 170 300 540",
            jacket: "45 145 230 340",
            shoes: "90 540 140 170",
            jewelry: "95 110 130 130"

        };

        const accessoryViews = {

            handbag: "200 365 85 110",
            bow: "75 10 90 100",
            headphones: "75 0 170 145",
            stethoscope: "105 150 110 155",
            cap: "65 0 190 120",
            crown: "95 -10 130 75",
            bouquet: "195 305 100 110",
            watch: "225 330 50 50",
            tie: "135 170 50 125"

        };

        let viewBox = views[item.category];

        if (item.category === "accessories") {

            viewBox = accessoryViews[item.style];

        }

        return `

            <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="${viewBox || "0 0 320 720"}"
                class="closet-item-svg"
                aria-hidden="true"
                preserveAspectRatio="xMidYMid meet">

                ${draw(item)}

            </svg>

        `;

    }

    /* =================================================
       BUSCAR PRENDAS
    ================================================= */

    function getItem(id) {

        return items.find(
            item => item.id === id
        ) || null;

    }

    function getItems(
        characterId,
        category = null,
        collection = null
    ) {

        return items.filter(item => {

            const validCharacter =

                item.character === characterId ||
                item.character === "both";

            const validCategory =

                !category ||
                category === "all" ||
                item.category === category;

            const validCollection =

                !collection ||
                collection === "all" ||
                item.collection === collection;

            return validCharacter &&
                validCategory &&
                validCollection;

        });

    }

    function getFreeItems() {

        return items
            .filter(item => item.free)
            .map(item => item.id);

    }

    /* =================================================
       CONJUNTOS INICIALES
    ================================================= */

    const defaultOutfits = {

        erica: {

            top: "e-top-01",
            bottom: "e-bottom-01",
            dress: null,
            jacket: null,
            shoes: "e-shoes-01",
            jewelry: "e-jewel-01",
            accessories: "e-accessory-01"

        },

        erick: {

            top: "m-top-01",
            bottom: "m-bottom-02",
            dress: null,
            jacket: null,
            shoes: "m-shoes-01",
            jewelry: null,
            accessories: "m-accessory-01"

        }

    };

    /* =================================================
       CONJUNTOS ESPECIALES
    ================================================= */

    const specialOutfits = {

        date: {

            erica: {

                top: null,
                bottom: null,
                dress: "e-dress-04",
                jacket: null,
                shoes: "e-shoes-03",
                jewelry: "e-jewel-02",
                accessories: "e-accessory-02"

            },

            erick: {

                top: "m-top-04",
                bottom: "m-bottom-04",
                jacket: "m-jacket-03",
                shoes: "m-shoes-03",
                accessories: "m-accessory-04"

            }

        },

        doctor: {

            erica: {

                top: "e-top-11",
                bottom: "e-bottom-08",
                dress: null,
                jacket: "e-jacket-04",
                shoes: "e-shoes-01",
                jewelry: null,
                accessories: "e-accessory-05"

            }

        },

        graduation: {

            erica: {

                top: null,
                bottom: null,
                dress: "e-dress-07",
                jacket: "e-jacket-05",
                shoes: "e-shoes-03",
                jewelry: "e-jewel-01",
                accessories: "e-accessory-06"

            },

            erick: {

                top: "m-top-04",
                bottom: "m-bottom-04",
                jacket: "m-jacket-05",
                shoes: "m-shoes-03",
                accessories: "m-accessory-03"

            }

        },

        wedding: {

            erica: {

                top: null,
                bottom: null,
                dress: "e-dress-06",
                jacket: null,
                shoes: "e-shoes-07",
                jewelry: "e-jewel-04",
                accessories: "e-accessory-08"

            },

            erick: {

                top: "m-top-04",
                bottom: "m-bottom-05",
                jacket: "m-jacket-04",
                shoes: "m-shoes-03",
                accessories: "m-accessory-05"

            }

        },

        vacation: {

            erica: {

                top: null,
                bottom: null,
                dress: "e-dress-08",
                jacket: null,
                shoes: "e-shoes-02",
                jewelry: "e-jewel-03",
                accessories: "e-accessory-02"

            },

            erick: {

                top: "m-top-02",
                bottom: "m-bottom-06",
                jacket: null,
                shoes: "m-shoes-01",
                accessories: "m-accessory-01"

            }

        }

    };

    /* =================================================
       CONSTRUIR LAS CAPAS DEL CONJUNTO
    ================================================= */

    function buildLayers(characterId, outfit = {}) {

        const layers = {};

        const slots = [

            "bottom",
            "top",
            "dress",
            "jacket",
            "shoes",
            "jewelry",
            "accessories"

        ];

        slots.forEach(slot => {

            const item = getItem(outfit[slot]);

            const compatible = item && (

                item.character === characterId ||
                item.character === "both"

            );

            layers[slot] = compatible

                ? draw(item, characterId)

                : "";

        });

        // Los vestidos sustituyen blusas y pantalones.

        if (layers.dress) {

            layers.top = "";
            layers.bottom = "";

        }

        return layers;

    }

    /* =================================================
       API PÚBLICA
    ================================================= */

    return {

        categories,
        collections,
        colors,
        items,

        defaultOutfits,
        specialOutfits,

        getItem,
        getItems,
        getFreeItems,

        draw,
        thumbnail,
        buildLayers

    };

})();

/* =====================================================
   ERICA'S CLOSET
   ACTUALIZACIÓN DEL SISTEMA DE PRENDAS
===================================================== */

(() => {

    "use strict";

    const engine = window.ClosetItems;

    if (!engine) return;


    /* =================================================
       CATEGORÍAS COMPATIBLES
    ================================================= */

    const aliases = {

        tops: "top",
        bottoms: "bottom",
        dresses: "dress",
        jackets: "jacket"

    };

    const slots = [

        "bottom",
        "top",
        "dress",
        "jacket",
        "shoes",
        "jewelry",
        "accessories"

    ];


    /* =================================================
       NORMALIZAR CONJUNTOS
    ================================================= */

    function normalizeOutfit(characterId, outfit) {

        const result = {};

        Object.entries(outfit || {}).forEach(
            ([key, value]) => {

                result[aliases[key] || key] = value;

            }
        );

        const defaults =
            engine.defaultOutfits[characterId] || {};

        if (result.dress) {

            result.top = null;
            result.bottom = null;

        } else {

            result.top =
                result.top || defaults.top;

            result.bottom =
                result.bottom || defaults.bottom;

        }

        return result;

    }


    /* =================================================
       VALIDAR PRENDAS
    ================================================= */

    function compatible(item, characterId) {

        return Boolean(

            item && (

                item.character === characterId ||

                item.character === "both" ||

                item.character === "all"

            )

        );

    }


    /* =================================================
       OSCURECER COLORES
    ================================================= */

    function darken(color, amount = 30) {

        if (!/^#[0-9a-f]{6}$/i.test(color)) {

            return "#78616B";

        }

        const number = parseInt(
            color.slice(1),
            16
        );

        const r = Math.max(
            0,
            (number >> 16) - amount
        );

        const g = Math.max(
            0,
            ((number >> 8) & 255) - amount
        );

        const b = Math.max(
            0,
            (number & 255) - amount
        );

        return "#" + [r, g, b].map(value =>

            value.toString(16).padStart(2, "0")

        ).join("");

    }


    /* =================================================
       DIBUJAR PRENDAS POR DETRÁS
    ================================================= */

    function drawRear(item, characterId) {

        const male = characterId === "erick";

        const color = item.color || "#D9789B";

        const dark = darken(color);

        const front = engine.draw(
            item,
            characterId
        );

        const parser = new DOMParser();

        const doc = parser.parseFromString(

            `<svg xmlns="http://www.w3.org/2000/svg">
                ${front}
            </svg>`,

            "image/svg+xml"

        );

        const svg = doc.documentElement;

        if (svg.localName !== "svg") {

            return front;

        }

        const paths = Array.from(
            svg.querySelectorAll("path")
        );

        const serializer = new XMLSerializer();

        const serialize = element =>

            element
                ? serializer.serializeToString(element)
                : "";


        /* =============================================
           BLUSAS Y CAMISAS
        ============================================= */

        if (item.category === "top") {

            return `

                ${serialize(paths[0])}

                <path
                    d="M143 177 Q160 186 177 177"
                    stroke="${dark}"
                    stroke-width="1.5"
                    fill="none"
                    opacity=".6"/>

            `;

        }


        /* =============================================
           PANTALONES Y FALDAS
        ============================================= */

        if (item.category === "bottom") {

            let result = serialize(paths[0]);

            const trousers = [

                "jeans",
                "cargo",
                "wide",
                "shorts"

            ];

            if (trousers.includes(item.style)) {

                const waist = male ? 310 : 306;

                result += `

                    <path
                        d="M125 ${waist + 18}
                           L148 ${waist + 22}
                           L145 ${waist + 48}
                           L126 ${waist + 44} Z"
                        fill="${color}"
                        stroke="${dark}"
                        stroke-width="1.4"/>

                    <path
                        d="M195 ${waist + 18}
                           L172 ${waist + 22}
                           L175 ${waist + 48}
                           L194 ${waist + 44} Z"
                        fill="${color}"
                        stroke="${dark}"
                        stroke-width="1.4"/>

                    <path
                        d="M160 ${waist}
                           L160 ${waist + 55}"
                        stroke="${dark}"
                        stroke-width="1.2"
                        fill="none"/>

                `;

            }

            return result || front;

        }


        /* =============================================
           VESTIDOS
        ============================================= */

        if (item.category === "dress") {

            return `

                ${paths.slice(0, 2)
                    .map(serialize)
                    .join("")}

                <path
                    d="M160 205 L160 285"
                    stroke="${dark}"
                    stroke-width="1.2"
                    stroke-dasharray="2 2"
                    fill="none"
                    opacity=".65"/>

            `;

        }


        /* =============================================
           CHAQUETAS Y ABRIGOS
        ============================================= */

        if (item.category === "jacket") {

            const long = [

                "doctorcoat",
                "graduation"

            ].includes(item.style);

            const end = long

                ? 465

                : male ? 330 : 295;

            return `

                <path
                    d="M140 164
                       L${male ? 101 : 116} 177
                       Q85 182 83 215
                       L62 360
                       L84 367
                       L118 236
                       L${long ? 102 : 125} ${end}
                       L${long ? 218 : 195} ${end}
                       L202 236
                       L236 367
                       L258 360
                       L237 215
                       Q235 182 ${male ? 219 : 204} 177
                       L180 164
                       Q160 184 140 164 Z"
                    fill="${color}"
                    stroke="${dark}"
                    stroke-width="1.5"/>

                <path
                    d="M160 184 L160 ${end - 5}"
                    stroke="${dark}"
                    stroke-width="1.2"
                    opacity=".6"
                    fill="none"/>

                <path
                    d="M118 194 Q160 207 202 194"
                    stroke="${dark}"
                    stroke-width="1.2"
                    opacity=".5"
                    fill="none"/>

            `;

        }


        /* =============================================
           ZAPATOS
        ============================================= */

        if (item.category === "shoes") {

            return paths.length

                ? paths.slice(0, 2)
                    .map(serialize)
                    .join("")

                : front;

        }


        /* =============================================
           JOYAS Y ACCESORIOS
        ============================================= */

        if (item.category === "jewelry") {

            return "";

        }

        if (item.category === "accessories") {

            const frontOnly = [

                "tie",
                "stethoscope",
                "glasses",
                "sunglasses"

            ];

            if (frontOnly.includes(item.style)) {

                return "";

            }

        }

        return front;

    }


    /* =================================================
       CONSTRUIR CAPAS CORREGIDAS
    ================================================= */

    engine.buildLayers = function (

        characterId,

        outfit = {},

        rear = false

    ) {

        const normalized = normalizeOutfit(

            characterId,

            outfit

        );

        const layers = {};

        const isRear =

            rear === true ||

            rear === "back" ||

            rear === 180 ||

            rear?.rearView === true;


        slots.forEach(slot => {

            const item = engine.getItem(
                normalized[slot]
            );

            if (!compatible(item, characterId)) {

                layers[slot] = "";

                return;

            }

            layers[slot] = isRear

                ? drawRear(item, characterId)

                : engine.draw(item, characterId);

        });


        /* LOS VESTIDOS REEMPLAZAN EL CONJUNTO */

        if (layers.dress) {

            layers.top = "";

            layers.bottom = "";

        }


        /* OCULTAR LA ROPA ORIGINAL */

        layers.hideBase = Boolean(

            layers.dress ||

            (layers.top && layers.bottom)

        );

        return layers;

    };


    /* =================================================
       API ADICIONAL
    ================================================= */

    engine.drawRear = drawRear;

    engine.normalizeOutfit = normalizeOutfit;


    console.log(

        "Erica's Closet: sistema de prendas actualizado."

    );

})();

/* =====================================================
   FIN DE LA ACTUALIZACIÓN
===================================================== */
/* =====================================================
   ERICA'S CLOSET
   AJUSTE DE PRENDAS AL CUERPO
===================================================== */

(() => {

    "use strict";

    const Items = window.ClosetItems;

    if (!Items) return;

    const originalBuildLayers = Items.buildLayers;


    /* =================================================
       AJUSTAR TAMAÑO DE PRENDAS
    ================================================= */

    function fitClothing(
        content,
        scaleX = 1,
        scaleY = 1,
        originY = 0,
        offsetY = 0
    ) {

        if (!content) return "";

        return `

            <g transform="
                translate(160 ${originY + offsetY})
                scale(${scaleX} ${scaleY})
                translate(-160 ${-originY})
            ">

                ${content}

            </g>

        `;

    }


    /* =================================================
       AJUSTAR PRENDAS SEGÚN EL PERSONAJE
    ================================================= */

    Items.buildLayers = function (

        characterId,

        outfit = {},

        rear = false

    ) {

        const layers = originalBuildLayers(

            characterId,

            outfit,

            rear

        );

        const male = characterId === "erick";

        const normalized = Items.normalizeOutfit

            ? Items.normalizeOutfit(characterId, outfit)

            : outfit;


        /* =============================================
           CAMISAS Y BLUSAS
        ============================================= */

        if (layers.top) {

            layers.top = fitClothing(

                layers.top,

                male ? 1.13 : 1.10,

                1.035,

                165

            );

        }


        /* =============================================
           PANTALONES Y FALDAS
        ============================================= */

        if (layers.bottom) {

            const item = Items.getItem(

                normalized.bottom

            );

            const isSkirt = [

                "skirt",

                "pleated",

                "longskirt"

            ].includes(item?.style);

            layers.bottom = fitClothing(

                layers.bottom,

                isSkirt ? 1.20 : 1.09,

                1.02,

                male ? 310 : 306,

                -5

            );

        }


        /* =============================================
           VESTIDOS
        ============================================= */

        if (layers.dress) {

            layers.dress = fitClothing(

                layers.dress,

                1.14,

                1.025,

                196

            );

            layers.top = "";

            layers.bottom = "";

        }


        /* =============================================
           CHAQUETAS Y ABRIGOS
        ============================================= */

        if (layers.jacket) {

            layers.jacket = fitClothing(

                layers.jacket,

                male ? 1.10 : 1.12,

                1.025,

                164

            );

        }


        /* =============================================
           CALZADO
        ============================================= */

        if (layers.shoes) {

            layers.shoes = fitClothing(

                layers.shoes,

                1.04,

                1.02,

                647

            );

        }


        /* OCULTAR ROPA BASE */

        layers.hideBase = Boolean(

            layers.dress ||

            (layers.top && layers.bottom)

        );

        return layers;

    };

    console.log(

        "Erica's Closet: ajuste de prendas activado."

    );

})();

/* =====================================================
   FIN DEL AJUSTE DE PRENDAS
===================================================== */