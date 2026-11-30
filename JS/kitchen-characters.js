/* =========================================
   ERICA'S KITCHEN - PERSONAJES
========================================= */

window.KitchenCharacters = (() => {

    const customers = [

        {
            name: 'Sofía',
            skin: '#f5c8a5',
            hair: '#694333',
            shirt: '#db8eaa',
            eyes: '#594137',
            style: 'long',
            personality: 'Amable',
            patience: 5,
            unlock: 0
        },

        {
            name: 'Daniel',
            skin: '#c78e65',
            hair: '#302723',
            shirt: '#82a9bc',
            eyes: '#392a25',
            style: 'short',
            personality: 'Tranquilo',
            patience: 3,
            unlock: 0
        },

        {
            name: 'Valentina',
            skin: '#a96f4d',
            hair: '#382923',
            shirt: '#c2a2d8',
            eyes: '#382923',
            style: 'curly',
            personality: 'Normal',
            patience: 0,
            unlock: 0
        },

        {
            name: 'Elena',
            skin: '#f0c5ad',
            hair: '#c4bdbb',
            shirt: '#8ab6a1',
            eyes: '#66554e',
            style: 'bun',
            glasses: true,
            personality: 'Paciente',
            patience: 8,
            unlock: 0
        },

        {
            name: 'Mateo',
            skin: '#e8b38e',
            hair: '#aa7547',
            shirt: '#e3b76e',
            eyes: '#665039',
            style: 'short',
            glasses: true,
            personality: 'Apresurado',
            patience: -3,
            unlock: 1
        },

        {
            name: 'Camila',
            skin: '#eec3a2',
            hair: '#392a27',
            shirt: '#d68b91',
            eyes: '#49332c',
            style: 'long',
            personality: 'Exigente',
            patience: -5,
            unlock: 2
        }

    ];

    /* ERICA CLIENTA */

    const special = {
        name: 'Erica',
        skin: '#e8b38e',
        hair: '#392a27',
        shirt: '#91bb79',
        eyes: '#49332c',
        style: 'wavy',
        personality: 'Gemela misteriosa',
        patience: 10,
        unlock: 0,
        pearls: true,
        special: true
    };

    /* ERICA CHEF */

    const chef = {
        ...special,
        name: 'Erica chef',
        shirt: '#e995b4',
        personality: 'Alegre y divertida',
        chef: true,
        special: false
    };

    /* ESTADOS DE ÁNIMO */

    const moods = {

        happy: {
            label: 'Feliz',
            text: '¡Hola! Qué bonito restaurante.',
            color: '#75b98a'
        },

        calm: {
            label: 'Tranquilo',
            text: 'Esperaré mi pedido, gracias.',
            color: '#b2bb70'
        },

        impatient: {
            label: 'Impaciente',
            text: '¿Falta mucho para mi pedido?',
            color: '#e7b34f'
        },

        angry: {
            label: 'Enojado',
            text: '¡Estoy esperando demasiado!',
            color: '#df6262'
        },

        celebrate: {
            label: 'Encantado',
            text: '¡Delicioso! Muchas gracias.',
            color: '#75b98a'
        },

        leave: {
            label: 'Se retira',
            text: 'Ya no puedo esperar.',
            color: '#df6262'
        },

        surprised: {
            label: 'Sorprendida',
            text: '¡OMG!',
            color: '#d990bc'
        },

        sad: {
            label: 'Triste',
            text: 'Ay, no...',
            color: '#8ea9d4'
        },

        focused: {
            label: 'Concentrada',
            text: 'Vamos a cocinar.',
            color: '#d9ad69'
        }

    };

    /* PERSONALIDAD DE ERICA */

    const dialogues = {

        intro: [
            '¡Holiiii, Erica! ¿Lista para cocinar?',
            '¡Bienvenida, Erica! Hoy será un gran día.',
            '¡Hola, Erica! ¿Cómo estás?',
            '¡Ericaaa! ¿Lista para una nueva aventura?',
            '¡Vamos, Erica! Futura doctora y chef.'
        ],

        welcome: [
            '¡Holiiii! Bienvenido a mi restaurante.',
            '¡Holaaa! Qué alegría verte por aquí.',
            '¡Bienvenido a Erica’s Kitchen!',
            '¡Hola! ¿Cómo estás?',
            '¡Holaaa! Soy Erica, tu chef de hoy.'
        ],

        order: [
            '¿Qué se te antoja comer hoy?',
            'Cuéntame, ¿qué vas a ordenar?',
            '¿Qué te preparo hoy?',
            '¡Pide lo que quieras, yo puedo!'
        ],

        cooking: [
            '¡Ya casi está!',
            'Lo estoy preparando con mucho amor.',
            'Una chef profesional trabajando.',
            '¡Que no se me queme nada, por favor!',
            'Cocinando, cocinando...',
            '¡Esto va a quedar deliciosooo!'
        ],

        impatient: [
            '¡Ay, Dios mío! Ya voy, ya voy.',
            '¡Un momentito, porfiii!',
            '¡No te desesperes, ya casi!',
            '¡Estoy haciendo lo mejor que puedo!'
        ],

        angry: [
            '¡AY NOOOO! Se está enojando.',
            '¡Rápido, rápido, rápido!',
            '¡Erica, concéntrate!'
        ],

        burned: [
            '¡NOOOO, MI COMIDAAA!',
            'Ay, se me quemó. JAJAJA.',
            '¡Aquí no ha pasado absolutamente nada!'
        ],

        served: [
            '¡Provechitooo! Espero que te guste.',
            '¡Listooo! Hecho con mucho amor.',
            '¡Una obra maestra de Erica!',
            '¡Espero que esté delicioso!'
        ],

        goodbye: [
            '¡Byeee! Vuelve prontito.',
            '¡Gracias por venir!',
            '¡Adiooos! Que tengas un lindo día.',
            '¡Te espero nuevamente!'
        ],

        wrong: [
            '¡Ay, no! Me equivoqué.',
            'Bueno, de los errores se aprende.',
            '¡La próxima me saldrá mejor!'
        ],

        combo3: [
            '¡Mírame, estoy cocinando súper bien!'
        ],

        combo5: [
            '¡SOY UNA CHEF PROFESIONAL!'
        ],

        combo10: [
            '¡GORDON RAMSAY, TEN MIEDO!'
        ],

        special: [
            'OMG, TE PARECES MUCHO A MI?!?!?!'
        ],

        specialServed: [
            '¡JAJAJA, espero que te guste, gemela!'
        ],

        sushi: [
            '¡SUSHIIII! ¡Mi comida favorita!',
            '¿Sushi? ¡Excelente elección!',
            '¡Quiero comer sushi yo también!'
        ],

        hawaiian: [
            '¡Pizza hawaiana! Qué ricooo.',
            '¡La pizza con piña es deliciosa!'
        ],

        correct: [
            '¡Futura doctora y chef, obvio!',
            '¡SÍÍÍÍ! Me sabía esa.',
            '¡Cada día más cerca de ser doctora!'
        ],

        incorrect: [
            'Ay, bueno, de los errores se aprende.',
            '¡La próxima sí me la sé!',
            'Un pasito a la vez, Erica.'
        ],

        study: [
            '¡Hora de estudiar un poquito!',
            'Pausa de chef, momento de futura doctora.'
        ],

        end: [
            '¡Lo hicimos muy bien, Erica!',
            '¡Vamos otra vez, futura doctora!',
            '¡Cada día lo hacemos mejor!'
        ]

    };

    function say(type) {

        const options = dialogues[type] || dialogues.welcome;

        return options[
            Math.floor(Math.random() * options.length)
        ];

    }

    /* DIBUJAR PERSONAJES */

    function draw(c) {

        let backHair = '';
        let frontHair = '';

        if (['long', 'wavy'].includes(c.style)) {

            backHair = `
                <path
                    d="M48 80Q30 10 100 12
                       Q168 12 153 80
                       L165 178Q140 195 120 170
                       L80 175Q50 195 37 172Z"
                    fill="${c.hair}"/>
            `;

            frontHair = `
                <path
                    d="M51 70Q35 17 100 17
                       Q161 17 150 70
                       Q118 58 104 35
                       Q85 61 51 70Z"
                    fill="${c.hair}"/>
            `;

        } else if (c.style === 'curly') {

            backHair = `
                <g fill="${c.hair}">
                    <circle cx="54" cy="48" r="25"/>
                    <circle cx="75" cy="28" r="27"/>
                    <circle cx="105" cy="24" r="27"/>
                    <circle cx="135" cy="36" r="27"/>
                    <circle cx="150" cy="64" r="23"/>
                    <circle cx="48" cy="83" r="24"/>
                    <circle cx="151" cy="98" r="24"/>
                    <circle cx="48" cy="118" r="22"/>
                    <circle cx="149" cy="130" r="22"/>
                </g>
            `;

            frontHair = `
                <g fill="${c.hair}">
                    <circle cx="65" cy="43" r="18"/>
                    <circle cx="86" cy="33" r="20"/>
                    <circle cx="110" cy="32" r="20"/>
                    <circle cx="133" cy="44" r="19"/>
                </g>
            `;

        } else if (c.style === 'bun') {

            backHair = `
                <circle cx="100" cy="20" r="26"
                    fill="${c.hair}"/>

                <ellipse cx="100" cy="68"
                    rx="54" ry="53"
                    fill="${c.hair}"/>
            `;

            frontHair = `
                <path
                    d="M49 65Q40 20 100 20
                       Q155 20 151 65
                       Q125 45 100 37
                       Q75 49 49 65Z"
                    fill="${c.hair}"/>
            `;

        } else {

            frontHair = `
                <path
                    d="M50 65L45 38
                       Q58 10 102 16
                       Q145 5 153 43
                       L150 69Q135 55 128 38
                       Q90 62 50 65Z"
                    fill="${c.hair}"/>
            `;

        }

        const waves = c.style === 'wavy' ? `
            <path
                d="M53 67Q35 111 55 143
                   Q68 161 47 192
                   Q79 181 70 151
                   Q49 124 66 75Z

                   M145 67Q164 112 145 143
                   Q131 163 151 184
                   Q124 178 130 148
                   Q150 116 136 75Z"
                fill="#49332c"/>
        ` : '';

        const pearls = c.pearls ? `
            ${Array.from({ length: 11 }, (_, i) => `
                <circle
                    cx="${79 + i * 4.2}"
                    cy="${139 + 10 * Math.sin(i * Math.PI / 10)}"
                    r="3"
                    fill="#fff9ed"
                    stroke="#e3d6ca"
                    stroke-width=".6"/>
            `).join('')}
        ` : '';

        const glasses = c.glasses ? `
            <g fill="none" stroke="#725e59" stroke-width="3">
                <rect x="62" y="72"
                    width="32" height="23" rx="9"/>
                <rect x="106" y="72"
                    width="32" height="23" rx="9"/>
                <path d="M94 82L106 82"/>
            </g>
        ` : '';

        const uniform = c.chef ? `
            <path d="M70 169H130L140 198H60Z"
                fill="#bd648b"/>

            <rect x="87" y="175"
                width="26" height="15" rx="4"
                fill="#f6c1d5"/>

            <circle cx="110" cy="157"
                r="3" fill="#b9577e"/>

            <g fill="#fff8fa"
                stroke="#e3b4c6" stroke-width="1.5">

                <circle cx="65" cy="23" r="25"/>
                <circle cx="99" cy="10" r="30"/>
                <circle cx="136" cy="23" r="25"/>

                <rect x="51" y="29"
                    width="98" height="26" rx="8"
                    fill="#e995b4"/>
            </g>
        ` : '';

        const dress = c.special ? `
            <path d="M76 143L100 169L124 143"
                fill="none" stroke="#c4dfa9"
                stroke-width="9"/>

            <path d="M123 143l20 -13l-3 23
                     l-17 -5l-10 13l-5 -18Z"
                fill="#a9cd8c"/>
        ` : '';

        return `

            <svg class="k-character"
                viewBox="0 -25 200 240"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true">

                <ellipse cx="100" cy="203"
                    rx="61" ry="8"
                    fill="#ad8c7d" opacity=".22"/>

                <g class="k-character-body">

                    ${backHair}

                    <path
                        d="M40 198Q35 151 76 139
                           L124 139Q165 151 160 198Z"
                        fill="${c.shirt}"/>

                    <rect x="87" y="120"
                        width="26" height="28"
                        rx="10" fill="${c.skin}"/>

                    <g class="k-arms-normal"
                        display="none">

                        <path d="M49 161L36 193
                                 M151 161L164 193"
                            stroke="${c.skin}"
                            stroke-width="19"
                            stroke-linecap="round"/>
                    </g>

                    <g class="k-arms-crossed"
                        display="none">

                        <path d="M48 160L131 185
                                 M152 160L69 185"
                            stroke="${c.skin}"
                            stroke-width="19"
                            stroke-linecap="round"/>
                    </g>

                    <g class="k-arms-celebrate"
                        display="none">

                        <path d="M49 161L24 120
                                 M151 161L176 120"
                            stroke="${c.skin}"
                            stroke-width="19"
                            stroke-linecap="round"/>
                    </g>

                    <ellipse cx="51" cy="87"
                        rx="10" ry="15" fill="${c.skin}"/>

                    <ellipse cx="149" cy="87"
                        rx="10" ry="15" fill="${c.skin}"/>

                    <ellipse cx="100" cy="82"
                        rx="49" ry="57" fill="${c.skin}"/>

                    ${frontHair}
                    ${waves}

                    <ellipse cx="69" cy="103"
                        rx="10" ry="5"
                        fill="#e98c8e" opacity=".45"/>

                    <ellipse cx="131" cy="103"
                        rx="10" ry="5"
                        fill="#e98c8e" opacity=".45"/>

                    <path d="M100 87Q94 98 103 98"
                        fill="none" stroke="#986c55"
                        stroke-width="2"
                        stroke-linecap="round"/>

                    <g class="k-eyes" fill="${c.eyes}">

                        <ellipse cx="79" cy="83"
                            rx="${c.pearls ? 6 : 5}" ry="8"/>

                        <ellipse cx="121" cy="83"
                            rx="${c.pearls ? 6 : 5}" ry="8"/>

                        <circle cx="81" cy="80"
                            r="2" fill="white"/>

                        <circle cx="123" cy="80"
                            r="2" fill="white"/>

                        ${c.pearls ? `
                            <path
                                d="M74 79l-4 -4
                                   M84 79l3 -4
                                   M116 79l-4 -4
                                   M126 79l3 -4"
                                stroke="${c.hair}"
                                stroke-width="2"
                                stroke-linecap="round"/>
                        ` : ''}

                    </g>

                    ${glasses}

                    <!-- FELIZ -->

                    <g class="k-face k-face-happy"
                        display="none">

                        <path
                            d="M69 68Q79 62 89 68
                               M111 68Q121 62 131 68"
                            fill="none" stroke="${c.hair}"
                            stroke-width="3.5"
                            stroke-linecap="round"/>

                        <path d="M84 108Q100 132 116 108Z"
                            fill="#a54f59"/>

                        <path d="M88 109L112 109"
                            stroke="white" stroke-width="4"
                            stroke-linecap="round"/>
                    </g>

                    <!-- TRANQUILO -->

                    <g class="k-face k-face-calm"
                        display="none">

                        <path
                            d="M69 68H89M111 68H131"
                            stroke="${c.hair}"
                            stroke-width="3.5"
                            stroke-linecap="round"/>

                        <path d="M88 109Q100 119 112 109"
                            fill="none" stroke="#a54f59"
                            stroke-width="3"
                            stroke-linecap="round"/>
                    </g>

                    <!-- IMPACIENTE -->

                    <g class="k-face k-face-impatient"
                        display="none">

                        <path
                            d="M69 71L89 63M111 63L131 71"
                            stroke="${c.hair}"
                            stroke-width="3.5"
                            stroke-linecap="round"/>

                        <path d="M90 113Q100 106 110 113"
                            fill="none" stroke="#a54f59"
                            stroke-width="3"/>

                        <path d="M143 73Q155 86 143 91
                                 Q133 86 143 73Z"
                            fill="#8dc7e5"/>
                    </g>

                    <!-- ENOJADO -->

                    <g class="k-face k-face-angry"
                        display="none">

                        <path
                            d="M68 62L90 74M110 74L132 62"
                            stroke="${c.hair}"
                            stroke-width="5"
                            stroke-linecap="round"/>

                        <path d="M85 118Q100 99 115 118"
                            fill="none" stroke="#a54f59"
                            stroke-width="4"/>

                        <path d="M163 20L154 32
                                 L165 36L156 49"
                            stroke="#db5050"
                            stroke-width="4" fill="none"/>
                    </g>

                    <!-- CELEBRACIÓN -->

                    <g class="k-face k-face-celebrate"
                        display="none">

                        <path
                            d="M68 68Q79 59 90 68
                               M110 68Q121 59 132 68"
                            fill="none" stroke="${c.hair}"
                            stroke-width="4"/>

                        <path d="M81 105Q100 137 119 105Z"
                            fill="#a54f59"/>

                        <path d="M86 107H114"
                            stroke="white" stroke-width="5"/>

                        <g fill="#e7b34f">

                            <path d="M28 24L32 34L42 38
                                     L32 42L28 52L24 42
                                     L14 38L24 34Z"/>

                            <path d="M172 25L176 35L186 39
                                     L176 43L172 53L168 43
                                     L158 39L168 35Z"/>
                        </g>
                    </g>

                    <!-- SORPRENDIDA -->

                    <g class="k-face k-face-surprised"
                        display="none">

                        <path
                            d="M68 60Q79 50 90 60
                               M110 60Q121 50 132 60"
                            fill="none" stroke="${c.hair}"
                            stroke-width="4"/>

                        <ellipse cx="100" cy="114"
                            rx="12" ry="15" fill="#984b59"/>
                    </g>

                    <!-- TRISTE -->

                    <g class="k-face k-face-sad"
                        display="none">

                        <path
                            d="M68 73L90 63M110 63L132 73"
                            stroke="${c.hair}"
                            stroke-width="4"/>

                        <path d="M87 118Q100 104 113 118"
                            fill="none" stroke="#a54f59"
                            stroke-width="4"/>

                        <path d="M78 94Q90 109 78 113
                                 Q66 109 78 94Z"
                            fill="#8dc7e5"/>
                    </g>

                    <!-- CONCENTRADA -->

                    <g class="k-face k-face-focused"
                        display="none">

                        <path
                            d="M69 66L89 71M111 71L131 66"
                            stroke="${c.hair}"
                            stroke-width="4"/>

                        <path d="M91 112H109"
                            stroke="#a54f59"
                            stroke-width="3"
                            stroke-linecap="round"/>
                    </g>

                    ${dress}
                    ${pearls}
                    ${uniform}

                </g>

            </svg>
        `;

    }

    return {
        customers,
        special,
        chef,
        moods,
        say,
        draw
    };

})();