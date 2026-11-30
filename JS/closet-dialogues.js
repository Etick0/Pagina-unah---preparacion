
/* =====================================================
   ERICA'S CLOSET
   SISTEMA DE DIÁLOGOS Y PERSONALIDADES
===================================================== */

window.ClosetDialogues = (() => {

    "use strict";

    /* =================================================
       PERSONALIDADES
    ================================================= */

    const personalities = {

        erica: {

            name: "Erica",
            color: "#D9789B",
            mood: "happy",

            traits: [
                "Cariñosa",
                "Divertida",
                "Coqueta",
                "Inteligente",
                "Romántica"
            ]

        },

        erick: {

            name: "Erick",
            color: "#8875A5",
            mood: "happy",

            traits: [
                "Romántico",
                "Bromista",
                "Cariñoso",
                "Enamorado",
                "Molestón"
            ]

        }

    };

    /* =================================================
       CREAR DIÁLOGOS
    ================================================= */

    function say(character, text, expression = "happy") {

        return {
            character,
            text,
            expression
        };

    }

    const E = (text, expression = "happy") =>
        say("erica", text, expression);

    const M = (text, expression = "happy") =>
        say("erick", text, expression);

    /* =================================================
       BIENVENIDA
    ================================================= */

    const welcome = [

        [
            M("¡Hola, mi niña hermosa!"),
            E("¡Holaaaa, amor!"),
            M("¿Qué conjunto vamos a elegir hoy?")
        ],

        [
            E("¡Bienvenida a mi vestidor!"),
            M("El vestidor de la niña más bonita del mundo."),
            E("Ay, amor JAJAJA.")
        ],

        [
            M("¿Lista para verte todavía más hermosa?"),
            E("Siempre, amor."),
            M("Esa es mi niña.")
        ],

        [
            E("Hoy quiero probarme mucha ropa."),
            M("Está bien, amor. Tenemos todo el día."),
            E("Más te vale, wey.")
        ],

        [
            M("Mi Barbie favorita."),
            E("JAJAJA, cállate, wey."),
            M("Pero si es verdad.")
        ]

    ];

    /* =================================================
       CAMBIO DE ROPA DE ERICA
    ================================================= */

    const ericaOutfit = [

        [
            E("¿Cómo me queda, amor?"),
            M("Hermosa, como siempre.")
        ],

        [
            M("WOW, ¿y esa niña tan hermosa?", "surprised"),
            E("JAJAJA, soy yo, wey.")
        ],

        [
            E("Creo que este conjunto me gusta mucho."),
            M("A mí me gusta la niña que lo lleva.")
        ],

        [
            M("¿Cómo haces para verte bonita con todo?"),
            E("Porque soy yo, obviamente.")
        ],

        [
            E("¿Me veo bonita?"),
            M("¿Bonita? ¡PRECIOSA!", "surprised")
        ],

        [
            M("Definitivamente eres mi modelo favorita."),
            E("Ay, qué lindo, amor.")
        ],

        [
            E("Este conjunto está demasiado bonito."),
            M("Igual que su dueña.")
        ],

        [
            M("Amor, creo que me volví a enamorar."),
            E("¿Otra vez, wey?"),
            M("Todos los días.")
        ],

        [
            E("¿Este o el anterior?"),
            M("Los dos."),
            E("¡Pero ayúdame a elegir, wey!")
        ],

        [
            M("Pareces una princesa."),
            E("¿Y tú eres mi príncipe?"),
            M("Obviamente, mi niña.")
        ]

    ];

    /* =================================================
       CAMBIO DE ROPA DE ERICK
    ================================================= */

    const erickOutfit = [

        [
            M("¿Cómo me veo, amor?"),
            E("Bien guapo, mi niño.")
        ],

        [
            E("Mira qué bonito quedó mi novio."),
            M("Todo gracias a mi estilista favorita.")
        ],

        [
            M("Creo que tengo futuro como modelo."),
            E("Cállate, wey. JAJAJA.")
        ],

        [
            E("Este conjunto te queda demasiado bien."),
            M("Entonces me lo quedo.")
        ],

        [
            M("¿Ya estoy listo para nuestra cita?"),
            E("Todavía no, te falta combinar conmigo.")
        ],

        [
            E("Qué guapo mi novio."),
            M("Qué hermosa mi novia.")
        ],

        [
            M("¿Me estás vistiendo como a un muñeco?"),
            E("Sí, eres mi muñeco."),
            M("Bueno, no me quejo.")
        ]

    ];

    /* =================================================
       CAMBIO DE PEINADO
    ================================================= */

    const hair = [

        [
            E("¿Te gusta mi nuevo peinado?"),
            M("Me encanta, amor.")
        ],

        [
            M("¿Qué hiciste con tu cabello?", "surprised"),
            E("Me lo cambié, wey."),
            M("Te queda precioso.")
        ],

        [
            E("Hoy quería probar algo diferente."),
            M("Todo te queda bien.")
        ],

        [
            M("Mi niña parece una modelo."),
            E("JAJAJA, gracias, amor.")
        ],

        [
            E("Creo que este será mi peinado favorito."),
            M("Entonces tenemos que guardarlo.")
        ]

    ];

    /* =================================================
       MAQUILLAJE
    ================================================= */

    const makeup = [

        [
            E("¿Qué tal mi maquillaje?"),
            M("Te ves preciosa, mi niña.")
        ],

        [
            M("Esos ojitos tan bonitos."),
            E("Ay, amor.")
        ],

        [
            E("Hoy quiero un maquillaje elegante."),
            M("Perfecto para nuestra cita.")
        ],

        [
            M("Con maquillaje o sin maquillaje, me encantas."),
            E("Te amo, amor.", "kiss")
        ],

        [
            E("No te muevas, estoy maquillándome."),
            M("Pero quiero darte un beso."),
            E("¡Espérate, wey!")
        ]

    ];

    /* =================================================
       ZAPATOS
    ================================================= */

    const shoes = [

        [
            E("¿Estos zapatos combinan?"),
            M("Sí, amor, te quedan muy bonitos.")
        ],

        [
            M("¿Otros zapatos?", "surprised"),
            E("Nunca son suficientes, wey.")
        ],

        [
            E("Necesitaba unos zapatos así."),
            M("Entonces son perfectos.")
        ],

        [
            M("Ya casi estás lista."),
            E("Todavía me faltan los accesorios.")
        ]

    ];

    /* =================================================
       ACCESORIOS Y JOYAS
    ================================================= */

    const accessories = [

        [
            M("Ese collar te queda precioso."),
            E("Gracias, mi amor.")
        ],

        [
            E("Mira qué bonito este accesorio."),
            M("Combina perfectamente contigo.")
        ],

        [
            M("¿Ya terminaste de arreglarte?"),
            E("Me faltan unas cositas."),
            M("Esteee, amor...")
        ],

        [
            E("Los accesorios hacen la diferencia."),
            M("La experta en moda ha hablado.")
        ],

        [
            M("Mi niña merece todas las cosas bonitas."),
            E("Te amo más, wey.", "kiss")
        ]

    ];

    /* =================================================
       COMPRAR PRENDAS
    ================================================= */

    const purchase = [

        [
            E("¡NUEVA ROPAAAA!", "surprised"),
            M("JAJAJA, qué feliz se pone mi niña.")
        ],

        [
            E("¡Me encanta!"),
            M("Te lo mereces, amor.")
        ],

        [
            M("Una prenda más para tu colección."),
            E("Y todavía me faltan muchas.")
        ],

        [
            E("Esta tenía que ser mía."),
            M("Excelente elección, mi niña.")
        ],

        [
            M("¿Otra compra?"),
            E("Sí, wey."),
            M("Bueno, mientras seas feliz.")
        ],

        [
            E("¡Mi vestidor está creciendo!"),
            M("Pronto necesitaremos otro armario.")
        ]

    ];

    /* =================================================
       MONEDAS INSUFICIENTES
    ================================================= */

    const insufficientCoins = [

        [
            E("No me alcanzan las monedas.", "neutral"),
            M("Podemos ganar más respondiendo preguntas.")
        ],

        [
            E("¡Pero yo quería esa ropa!"),
            M("Unas preguntitas de la PHUMA y será tuya.")
        ],

        [
            M("Nos falta ahorrar un poquito."),
            E("Bueno, vamos a estudiar.")
        ],

        [
            E("Necesito más monedas, amor."),
            M("Vamos a conseguirlas juntos.")
        ]

    ];

    /* =================================================
       RESPUESTAS CORRECTAS PHUMA
    ================================================= */

    const correctAnswer = [

        [
            M("¡ESA ES MI NIÑA INTELIGENTE!"),
            E("Obviamente, amor.")
        ],

        [
            M("¡Muy bien, mi futura doctora!"),
            E("Una pregunta menos.")
        ],

        [
            E("¡Correctaaaa!"),
            M("Estoy muy orgulloso de ti.")
        ],

        [
            M("Cada día estás más cerca de tu sueño."),
            E("Vamos por la siguiente.")
        ],

        [
            M("¡Respuesta correcta y más monedas!"),
            E("Ahora sí puedo comprar ropa.")
        ],

        [
            M("Hermosa e inteligente. Qué suerte tengo."),
            E("JAJAJA, te amo.")
        ],

        [
            E("¡Me sabía esa!"),
            M("Sabía que podías hacerlo.")
        ],

        [
            M("La UNAH te espera, mi niña."),
            E("¡Vamos con todo!")
        ]

    ];

    /* =================================================
       RESPUESTAS INCORRECTAS PHUMA
    ================================================= */

    const wrongAnswer = [

        [
            E("Ay, esa no me la sabía.", "neutral"),
            M("Ahora ya sabes algo nuevo, amor.")
        ],

        [
            M("Revisemos la respuesta correcta."),
            E("La próxima sí me la sabré.")
        ],

        [
            E("Me confundí.", "neutral"),
            M("Vamos a practicar un poquito más.")
        ],

        [
            M("Una pregunta no define todo lo que sabes."),
            E("Vamos por la siguiente.")
        ],

        [
            E("Esa estaba difícil, wey."),
            M("Por eso estamos practicando.")
        ],

        [
            M("Sigue adelante, mi niña."),
            E("¡Yo puedo!")
        ]

    ];

    /* =================================================
       RACHAS DE RESPUESTAS CORRECTAS
    ================================================= */

    const streak = [

        [
            M("¡ESTÁS IMPARABLE, AMOR!"),
            E("JAJAJA, ya sé.")
        ],

        [
            M("Mi futura doctora está arrasando."),
            E("¡Que venga la siguiente pregunta!")
        ],

        [
            E("¡Otra respuesta correcta!"),
            M("Estoy demasiado orgulloso de ti.")
        ],

        [
            M("Inteligencia nivel princesa."),
            E("Cállate, wey. JAJAJA.")
        ]

    ];

    /* =================================================
       CONVERSACIONES ALEATORIAS
    ================================================= */

    const idle = [

        [
            M("Amor..."),
            E("¿Qué?"),
            M("Te amo."),
            E("Te amo más, wey.", "kiss")
        ],

        [
            M("Esteee, amor, ¿te estás tardando un poco, no?"),
            E("¡Cállate, wey!"),
            M("JAJAJA, tranquila, yo te espero.")
        ],

        [
            E("Amor, ¿qué estás haciendo?"),
            M("Admirando a mi novia."),
            E("JAJAJA.")
        ],

        [
            M("¿Cuántos conjuntos llevamos?"),
            E("No sé, pero todavía faltan."),
            M("Bueno, aquí seguimos.")
        ],

        [
            M("¿Sabías que eres mi niña favorita?"),
            E("Más te vale, wey.")
        ],

        [
            E("Tengo hambre."),
            M("¿Vamos al juego de cocina?"),
            E("JAJAJA, buena idea.")
        ],

        [
            M("¿Me das un besito?"),
            E("Ven acá.", "kiss")
        ],

        [
            E("¿Por qué me miras tanto?"),
            M("Porque me encantas.")
        ],

        [
            M("Te quiero mucho, mucho, mucho."),
            E("Yo más, amor.")
        ],

        [
            E("No me molestes, estoy eligiendo ropa."),
            M("Bueno, princesa."),
            E("JAJAJA, te amo.")
        ],

        [
            M("Creo que me voy a graduar antes de que termines."),
            E("¡NO MOLESTES, WEY!"),
            M("JAJAJA.")
        ],

        [
            M("Mi novia tiene el mejor vestidor."),
            E("Y el novio más molestón.")
        ]

    ];

    /* =================================================
       ESCENARIO: VESTIDOR
    ================================================= */

    const closetScene = [

        [
            E("¡Mi vestidor!"),
            M("Todo este lugar es para ti, amor.")
        ],

        [
            M("¿Qué vamos a probar hoy?"),
            E("¡Todo lo que pueda!")
        ],

        [
            E("Aquí puedo pasar horas."),
            M("Eso ya lo sé, mi niña.")
        ]

    ];

    /* =================================================
       ESCENARIO: HABITACIÓN
    ================================================= */

    const bedroomScene = [

        [
            M("Qué bonita está nuestra habitación."),
            E("Me encanta, amor.")
        ],

        [
            E("Quiero descansar un ratito."),
            M("Ven, mi niña. Te abrazo.")
        ],

        [
            M("Después de estudiar tanto, mereces descansar."),
            E("Sí, amor. Un ratito nada más.")
        ],

        [
            E("¿Vemos una película?"),
            M("Claro, pero tú eliges.")
        ]

    ];

    /* =================================================
       ESCENARIO: CITA ROMÁNTICA
    ================================================= */

    const restaurantScene = [

        [
            M("Buenas noches, mi princesa."),
            E("Buenas noches, mi amor."),
            M("Estás absolutamente hermosa.")
        ],

        [
            E("¿Qué vamos a pedir?"),
            M("Lo que quiera mi niña.")
        ],

        [
            M("Me encanta salir contigo."),
            E("A mí también, amor.")
        ],

        [
            M("¿Me concede esta cita, señorita?"),
            E("JAJAJA, sí, señor.")
        ],

        [
            E("Qué bonito está este lugar."),
            M("Pero tú estás más bonita.")
        ]

    ];

    /* =================================================
       ESCENARIO: HOSPITAL
    ================================================= */

    const hospitalScene = [

        [
            M("¡Buenos días, doctora Erica!"),
            E("Buenos días, ¿qué síntomas tiene?"),
            M("Estoy demasiado enamorado de usted."),
            E("Cállate, wey. JAJAJA.")
        ],

        [
            M("Mira nada más a mi futura doctora."),
            E("Algún día, amor."),
            M("Y estaré ahí para celebrarlo contigo.")
        ],

        [
            E("Doctora Erica, a su servicio."),
            M("Mi doctora favorita.")
        ],

        [
            M("Estoy muy orgulloso de todo tu esfuerzo."),
            E("Gracias por apoyarme, amor.")
        ],

        [
            M("Doctora, me duele el corazón."),
            E("¿Desde cuándo?"),
            M("Desde que me enamoré de ti."),
            E("Ay, este wey.")
        ]

    ];

    /* =================================================
       ESCENARIO: GRADUACIÓN
    ================================================= */

    const graduationScene = [

        [
            M("¡LO CONSEGUISTE, MI NIÑA!"),
            E("¡Lo conseguimos, amor!"),
            M("Estoy demasiado orgulloso de ti.")
        ],

        [
            M("¿Recuerdas cuando estudiabas para la PHUMA?"),
            E("Sí, amor."),
            M("Mira hasta dónde has llegado.")
        ],

        [
            E("Todo el esfuerzo valió la pena."),
            M("Siempre supe que podías lograrlo.")
        ],

        [
            M("Este es solamente el comienzo."),
            E("Todavía nos quedan muchos sueños.")
        ]

    ];

    /* =================================================
       ESCENARIO: BODA
    ================================================= */

    const weddingScene = [

        [
            M("WOW...", "surprised"),
            E("¿Qué pasó, amor?"),
            M("Nunca había visto a una novia tan hermosa.")
        ],

        [
            E("¿Te gusta mi vestido?"),
            M("Me encanta. Pero más me encanta mi futura esposa.")
        ],

        [
            M("¿Aceptas pasar toda tu vida conmigo?"),
            E("Sí, wey. JAJAJA."),
            M("Esa es mi niña.")
        ],

        [
            M("Algún día, amor."),
            E("Algún día estaremos aquí de verdad."),
            M("Y será uno de los días más bonitos de mi vida.")
        ],

        [
            M("Te elegiría una y mil veces."),
            E("Yo también te elegiría a ti.", "kiss")
        ],

        [
            M("¿Me permite un beso, señora?"),
            E("Ven acá, mi amor.", "kiss")
        ]

    ];

    /* =================================================
       ESCENARIO: PLAYA
    ================================================= */

    const beachScene = [

        [
            E("¡VAMOOOS A LA PLAYA!"),
            M("Vacaciones con mi niña hermosa.")
        ],

        [
            M("¿Nos metemos al mar?"),
            E("Sí, amor.")
        ],

        [
            E("Quiero tomar muchas fotos."),
            M("Entonces tenemos que guardar nuestros conjuntos.")
        ],

        [
            M("Qué bonito está el mar."),
            E("Sí, amor."),
            M("Aunque conozco algo más bonito."),
            E("JAJAJA, ya vas a empezar.")
        ]

    ];

    /* =================================================
       ESCENARIO: UNIVERSIDAD
    ================================================= */

    const universityScene = [

        [
            M("¡Bienvenida a la UNAH, mi niña!"),
            E("¡Una nueva aventura!")
        ],

        [
            M("Imagínate tu primer día de clases."),
            E("Estoy emocionada."),
            M("Todo tu esfuerzo te acercará a ese momento.")
        ],

        [
            E("Tenemos que seguir estudiando."),
            M("Claro, amor. Vamos juntos.")
        ],

        [
            M("Mi futura universitaria."),
            E("Y futura doctora."),
            M("¡Exactamente!")
        ]

    ];

    /* =================================================
       EVENTOS COMPLETADOS
    ================================================= */

    const eventComplete = {

        date: [

            [
                M("La cita perfecta con la niña perfecta."),
                E("Te amo, amor."),
                M("Yo te amo más.")
            ]

        ],

        doctor: [

            [
                M("¡La doctora más bonita del hospital!"),
                E("Gracias, mi amor."),
                M("Nunca dejes de perseguir tus sueños.")
            ]

        ],

        graduation: [

            [
                M("¡FELICIDADES, MI NIÑA!"),
                E("¡Lo logramos!"),
                M("Este momento merece ser recordado.")
            ]

        ],

        wedding: [

            [
                M("Te amo, mi niña hermosa."),
                E("Te amo más, wey.", "kiss"),
                M("Por siempre, amor.")
            ]

        ],

        vacation: [

            [
                E("¡Las mejores vacaciones!"),
                M("Porque las pasamos juntos.")
            ]

        ],

        unah: [

            [
                M("¡Bienvenida a esta nueva etapa!"),
                E("Vamos a cumplir nuestros sueños."),
                M("Siempre apoyándonos.")
            ]

        ]

    };

    /* =================================================
       GUARDAR CONJUNTOS
    ================================================= */

    const saveOutfit = [

        [
            E("¡Conjunto guardado!"),
            M("Uno de mis favoritos.")
        ],

        [
            M("Tenemos que recordar este conjunto."),
            E("Ya está guardado, amor.")
        ],

        [
            E("Lo voy a usar otra vez."),
            M("Excelente decisión.")
        ]

    ];

    /* =================================================
       FOTOGRAFÍAS
    ================================================= */

    const photo = [

        [
            M("¡Sonríe, mi niña!"),
            E("¡Cheeeese!")
        ],

        [
            E("¡Otra foto, amor!"),
            M("Todas las que quieras.")
        ],

        [
            M("Un recuerdo más de nosotros."),
            E("Qué bonito, amor.")
        ]

    ];

    /* =================================================
       CUMPLIDOS INDIVIDUALES
    ================================================= */

    const compliments = [

        "Eres mi niña hermosa.",
        "Mi Barbie favorita.",
        "Mi futura doctora.",
        "Me encanta tu sonrisa.",
        "Estoy muy orgulloso de ti.",
        "Qué suerte tengo de tenerte.",
        "Te elegiría todos los días.",
        "Eres hermosa con cualquier conjunto.",
        "Nunca dejes de perseguir tus sueños.",
        "Me encanta compartir momentos contigo.",
        "Mi princesa preciosa.",
        "Te amo muchísimo, mi niña.",
        "Cada día me enamoro más de ti.",
        "Siempre voy a celebrar tus logros.",
        "Confío mucho en ti.",
        "Tú puedes lograrlo, amor."

    ];

    /* =================================================
       REACCIONES A PRENDAS ESPECIALES
    ================================================= */

    const specialItems = {

        "e-dress-06": [

            [
                M("AMOR...", "surprised"),
                E("¿Qué pasó?"),
                M("Te ves hermosa con ese vestido de novia."),
                E("Algún día, mi amor.")
            ]

        ],

        "e-jacket-04": [

            [
                M("¡MI FUTURA DOCTORA!"),
                E("JAJAJA, amor."),
                M("Estoy muy orgulloso de ti.")
            ]

        ],

        "e-accessory-05": [

            [
                E("Vamos a revisar tu corazón."),
                M("Solo late por ti."),
                E("Cállate, wey.")
            ]

        ],

        "e-accessory-06": [

            [
                M("¡Mi graduada hermosa!"),
                E("Cada vez más cerca, amor.")
            ]

        ],

        "e-accessory-07": [

            [
                M("Ahora sí, oficialmente una princesa."),
                E("Siempre lo he sido.")
            ]

        ],

        "m-jacket-04": [

            [
                E("¡Mira qué guapo mi futuro esposo!"),
                M("Listo para casarme contigo.")
            ]

        ],

        "e-top-10": [

            [
                M("¡Mi futura estudiante de la UNAH!"),
                E("Vamos a conseguirlo, amor.")
            ]

        ],

        "e-dress-05": [

            [
                M("¡Una princesa de verdad!"),
                E("Mi vestido favorito.")
            ]

        ]

    };

    /* =================================================
       BANCO GENERAL DE DIÁLOGOS
    ================================================= */

    const banks = {

        welcome,
        ericaOutfit,
        erickOutfit,
        hair,
        makeup,
        shoes,
        accessories,
        purchase,
        insufficientCoins,
        correctAnswer,
        wrongAnswer,
        streak,
        idle,
        saveOutfit,
        photo

    };

    const sceneBanks = {

        closet: closetScene,
        bedroom: bedroomScene,
        restaurant: restaurantScene,
        hospital: hospitalScene,
        graduation: graduationScene,
        wedding: weddingScene,
        beach: beachScene,
        university: universityScene

    };

    /* =================================================
       SISTEMA ALEATORIO SIN REPETICIONES INMEDIATAS
    ================================================= */

    const lastSelections = new Map();

    function choose(list, key = "general") {

        if (!Array.isArray(list) || !list.length) {

            return [];

        }

        let index = Math.floor(
            Math.random() * list.length
        );

        const previous = lastSelections.get(key);

        if (list.length > 1 && index === previous) {

            index = (
                index + 1 +
                Math.floor(Math.random() * (list.length - 1))
            ) % list.length;

        }

        lastSelections.set(key, index);

        const result = list[index];

        if (Array.isArray(result)) {

            return result.map(line => ({ ...line }));

        }

        return result;

    }

    /* =================================================
       OBTENER CONVERSACIONES
    ================================================= */

    function get(type = "idle") {

        return choose(
            banks[type] || idle,
            type
        );

    }

    function getScene(sceneId) {

        return choose(
            sceneBanks[sceneId] || closetScene,
            "scene-" + sceneId
        );

    }

    function getEvent(eventId) {

        return choose(
            eventComplete[eventId] || idle,
            "event-" + eventId
        );

    }

    function getCompliment() {

        return choose(
            compliments,
            "compliments"
        );

    }

    /* =================================================
       REACCIONAR A UNA PRENDA
    ================================================= */

    function getItemReaction(item, characterId = "erica") {

        if (!item) {

            return get("idle");

        }

        if (specialItems[item.id]) {

            return choose(
                specialItems[item.id],
                "special-" + item.id
            );

        }

        if (item.category === "hair") {

            return get("hair");

        }

        if (item.category === "makeup") {

            return get("makeup");

        }

        if (item.category === "shoes") {

            return get("shoes");

        }

        if (
            item.category === "accessories" ||
            item.category === "jewelry"
        ) {

            return get("accessories");

        }

        return get(

            characterId === "erick"

                ? "erickOutfit"

                : "ericaOutfit"

        );

    }

    /* =================================================
       REACCIONAR A UNA RESPUESTA PHUMA
    ================================================= */

    function getQuizReaction(correct, currentStreak = 0) {

        if (!correct) {

            return get("wrongAnswer");

        }

        if (
            currentStreak > 0 &&
            currentStreak % 5 === 0
        ) {

            return [

                M(
                    `¡${currentStreak} respuestas correctas seguidas!`
                ),

                ...get("streak")

            ];

        }

        return get("correctAnswer");

    }

    /* =================================================
       MOTOR DE REPRODUCCIÓN DE CONVERSACIONES
    ================================================= */

    let activeConversation = [];
    let currentIndex = 0;
    let timer = null;
    let listener = null;
    let finishListener = null;
    let playing = false;

    function stop() {

        if (timer !== null) {

            clearTimeout(timer);

        }

        timer = null;
        playing = false;
        activeConversation = [];
        currentIndex = 0;
        listener = null;
        finishListener = null;

    }

    function getDuration(text) {

        return Math.max(

            2200,

            Math.min(
                6500,
                text.length * 55 + 1000
            )

        );

    }

    function showCurrent() {

        if (!playing) return;

        if (currentIndex >= activeConversation.length) {

            const callback = finishListener;

            stop();

            if (typeof callback === "function") {

                callback();

            }

            return;

        }

        const dialogue = activeConversation[currentIndex];

        const personality =
            personalities[dialogue.character];

        if (typeof listener === "function") {

            listener({

                ...dialogue,

                name: personality?.name || "Erica",

                color: personality?.color || "#D9789B",

                index: currentIndex,

                total: activeConversation.length

            });

        }

        if (!playing) return;

        timer = setTimeout(() => {

            currentIndex++;

            showCurrent();

        }, getDuration(dialogue.text));

    }

    function play(conversation, onDialogue, onFinish) {

        stop();

        if (
            !Array.isArray(conversation) ||
            !conversation.length
        ) {

            return false;

        }

        activeConversation = conversation.map(
            line => ({ ...line })
        );

        listener = onDialogue;
        finishListener = onFinish;
        currentIndex = 0;
        playing = true;

        showCurrent();

        return true;

    }

    /* =================================================
       ADELANTAR DIÁLOGO
    ================================================= */

    function next() {

        if (!playing) return;

        if (timer !== null) {

            clearTimeout(timer);

        }

        timer = null;

        currentIndex++;

        showCurrent();

    }

    function isPlaying() {

        return playing;

    }

    function getCurrent() {

        if (!playing) return null;

        return activeConversation[currentIndex] || null;

    }

    /* =================================================
       MENSAJES SEGÚN LA HORA
    ================================================= */

    function greeting() {

        const hour = new Date().getHours();

        if (hour >= 5 && hour < 12) {

            return [

                M("¡Buenos días, mi niña hermosa!"),
                E("Buenos días, amor."),
                M("Hoy será un día bonito.")

            ];

        }

        if (hour >= 12 && hour < 19) {

            return [

                M("¡Buenas tardes, princesa!"),
                E("¡Holaaaa, amor!"),
                M("¿Estudiamos o elegimos ropa primero?")

            ];

        }

        return [

            M("Buenas noches, mi niña."),
            E("Buenas noches, amor."),
            M("Espero que hayas tenido un día bonito.")

        ];

    }

    /* =================================================
       API PÚBLICA
    ================================================= */

    return {

        personalities,

        banks,
        sceneBanks,
        compliments,

        say,
        get,
        getScene,
        getEvent,
        getCompliment,
        getItemReaction,
        getQuizReaction,

        greeting,

        play,
        stop,
        next,
        isPlaying,
        getCurrent

    };

})();
