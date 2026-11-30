/* =========================================
   ERICA'S KITCHEN - CHECKPOINT DEL AMOR
========================================= */

window.KitchenCheckpoint = (() => {

    const character = {
        name: 'Erick',
        skin: '#e8bb98',
        hair: '#222328',
        shirt: '#292929',
        eyes: '#382923',
        style: 'short',
        glasses: true,
        personality: 'Novio de la chef',
        patience: Infinity,
        checkpoint: true,
        special: false
    };

    const dialogues = {

        arrival: {
            customer: '¡Hola, mi niña hermosa! ¿Cómo está la chef más bonita del mundo?',
            chef: '¡AMOOOOR! ¿Qué vas a querer comer?',
            mood: 'celebrate'
        },

        late: {
            customer: 'Esteee, amor, ¿te estás tardando un poco, no?',
            chef: '¡Cállate, wey!',
            mood: 'angry'
        },

        later: {
            customer: 'JAJAJA, tranquila, amor. Yo te espero.',
            chef: '¡Ya casi está!',
            mood: 'focused'
        },

        veryLate: {
            customer: 'Creo que me voy a graduar antes de comer.',
            chef: '¡NO MOLESTES, WEY!',
            mood: 'angry'
        },

        wrong: {
            customer: 'Amor, yo no pedí esto, pero igual me lo como JAJAJA.',
            chef: 'Ay, bueno, tampoco te quejes.',
            mood: 'impatient'
        },

        served: {
            customer: 'Gracias, mi niña. Te amo.',
            chef: 'Te amo más wey',
            mood: 'celebrate'
        }

    };

    function draw() {

        return `
            <svg class="k-character"
                viewBox="0 -25 200 240"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true">

                <ellipse cx="100" cy="203"
                    rx="61" ry="8"
                    fill="#ad8c7d" opacity=".22"/>

                <g class="k-character-body">

                    <!-- CAMISETA -->

                    <path
                        d="M40 198Q35 151 76 139
                           L124 139Q165 151 160 198Z"
                        fill="#292929"/>

                    <path
                        d="M76 139Q100 157 124 139"
                        fill="none"
                        stroke="#151515"
                        stroke-width="5"/>

                    <!-- CUELLO -->

                    <rect x="86" y="120"
                        width="28" height="28"
                        rx="9" fill="#ddb18e"/>

                    <!-- BRAZOS NORMALES -->

                    <g class="k-arms-normal"
                        display="none">

                        <path
                            d="M49 161L36 193
                               M151 161L164 193"
                            stroke="#ddb18e"
                            stroke-width="19"
                            stroke-linecap="round"/>

                    </g>

                    <!-- BRAZOS CRUZADOS -->

                    <g class="k-arms-crossed"
                        display="none">

                        <path
                            d="M48 160L126 185
                               M152 160L74 185"
                            stroke="#ddb18e"
                            stroke-width="19"
                            stroke-linecap="round"/>

                    </g>

                    <!-- BRAZOS LEVANTADOS -->

                    <g class="k-arms-celebrate"
                        display="none">

                        <path
                            d="M49 161L24 120
                               M151 161L176 120"
                            stroke="#ddb18e"
                            stroke-width="19"
                            stroke-linecap="round"/>

                    </g>

                    <!-- OREJAS -->

                    <ellipse cx="51" cy="87"
                        rx="10" ry="15"
                        fill="#ddb18e"/>

                    <ellipse cx="149" cy="87"
                        rx="10" ry="15"
                        fill="#ddb18e"/>

                    <!-- ROSTRO -->

                    <ellipse cx="100" cy="82"
                        rx="49" ry="57"
                        fill="#e8bb98"/>

                    <!-- CABELLO -->

                    <path
                        d="M51 78Q36 64 43 40
                           Q47 12 91 8
                           Q134 1 151 26
                           Q167 46 148 77
                           L142 47
                           Q119 20 91 41
                           Q70 60 55 56Z"
                        fill="#222328"/>

                    <path
                        d="M49 40Q85 4 132 22
                           M54 47Q90 12 139 29
                           M62 49Q100 21 143 35"
                        stroke="#45464b"
                        stroke-width="2.5"
                        fill="none"
                        stroke-linecap="round"/>

                    <!-- OJOS -->

                    <g class="k-eyes">

                        <ellipse cx="79" cy="83"
                            rx="5" ry="7"
                            fill="#382923"/>

                        <ellipse cx="121" cy="83"
                            rx="5" ry="7"
                            fill="#382923"/>

                        <circle cx="81" cy="80"
                            r="1.8" fill="white"/>

                        <circle cx="123" cy="80"
                            r="1.8" fill="white"/>

                    </g>

                    <!-- LENTES -->

                    <g fill="#fff"
                        fill-opacity=".08"
                        stroke="#252529"
                        stroke-width="3">

                        <rect x="60" y="72"
                            width="36" height="25"
                            rx="7"/>

                        <rect x="104" y="72"
                            width="36" height="25"
                            rx="7"/>

                        <path
                            d="M96 81H104
                               M60 77L51 73
                               M140 77L149 73"/>

                    </g>

                    <!-- NARIZ -->

                    <path
                        d="M100 88Q94 99 103 99"
                        fill="none"
                        stroke="#a67b60"
                        stroke-width="2"
                        stroke-linecap="round"/>

                    <!-- FELIZ -->

                    <g class="k-face k-face-happy"
                        display="none">

                        <path
                            d="M67 67Q79 62 90 67
                               M110 67Q121 62 133 67"
                            stroke="#292529"
                            stroke-width="4"
                            fill="none"
                            stroke-linecap="round"/>

                        <path
                            d="M84 108Q100 132 116 108Z"
                            fill="#955c56"/>

                        <path d="M89 110H111"
                            stroke="white"
                            stroke-width="3"/>

                    </g>

                    <!-- TRANQUILO -->

                    <g class="k-face k-face-calm"
                        display="none">

                        <path
                            d="M68 67H90M110 67H132"
                            stroke="#292529"
                            stroke-width="4"
                            stroke-linecap="round"/>

                        <path
                            d="M88 110Q100 119 112 110"
                            stroke="#955c56"
                            stroke-width="3"
                            fill="none"
                            stroke-linecap="round"/>

                    </g>

                    <!-- IMPACIENTE DE BROMA -->

                    <g class="k-face k-face-impatient"
                        display="none">

                        <path
                            d="M67 67L90 63
                               M110 65L133 70"
                            stroke="#292529"
                            stroke-width="4"
                            stroke-linecap="round"/>

                        <path
                            d="M88 113Q101 108 112 113"
                            stroke="#a1665e"
                            stroke-width="3"
                            fill="none"/>

                    </g>

                    <!-- CELEBRANDO -->

                    <g class="k-face k-face-celebrate"
                        display="none">

                        <path
                            d="M67 66Q79 57 90 66
                               M110 66Q121 57 133 66"
                            stroke="#292529"
                            stroke-width="4"
                            fill="none"/>

                        <path
                            d="M81 106Q100 139 119 106Z"
                            fill="#955c56"/>

                        <path d="M86 108H114"
                            stroke="white"
                            stroke-width="4"/>

                        <g fill="#e7b34f">

                            <path
                                d="M25 24L29 34L39 38
                                   L29 42L25 52L21 42
                                   L11 38L21 34Z"/>

                            <path
                                d="M175 24L179 34L189 38
                                   L179 42L175 52L171 42
                                   L161 38L171 34Z"/>

                        </g>

                    </g>

                    <!-- SORPRENDIDO -->

                    <g class="k-face k-face-surprised"
                        display="none">

                        <path
                            d="M67 60Q79 51 90 60
                               M110 60Q121 51 133 60"
                            stroke="#292529"
                            stroke-width="4"
                            fill="none"/>

                        <ellipse cx="100" cy="114"
                            rx="10" ry="13"
                            fill="#955c56"/>

                    </g>

                    <!-- CADENA -->

                    <path
                        d="M76 142Q81 166 100 181
                           Q119 166 124 142"
                        stroke="#c7c7c7"
                        stroke-width="3.5"
                        fill="none"/>

                    <!-- CRUZ -->

                    <path
                        d="M100 177V197M92 184H108"
                        stroke="#b9a69a"
                        stroke-width="5"
                        stroke-linecap="round"/>

                </g>

            </svg>
        `;

    }

    function shouldAppear(combo, lastCheckpoint) {

        return combo > 0 &&
            combo % 7 === 0 &&
            combo !== lastCheckpoint;

    }

    function progress(combo) {

        const amount = Math.max(0, combo % 7);

        return `
            <div class="k-love-progress">

                <div class="k-love-progress-title">

                    <strong>Visita de tu novio</strong>

                    <span>${amount}/7</span>

                </div>

                <div class="k-love-hearts">

                    ${Array.from({ length: 7 }, (_, i) => `
                        <span class="${i < amount
                            ? 'filled' : ''}">
                            ♥
                        </span>
                    `).join('')}

                </div>

                <small>
                    Completa 7 pedidos consecutivos
                    para recibir una visita especial.
                </small>

            </div>
        `;

    }

    return {
        character,
        dialogues,
        draw,
        shouldAppear,
        progress
    };

})();