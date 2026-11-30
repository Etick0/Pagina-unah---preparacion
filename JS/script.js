const preguntas = [
    {
        materia: "Historia de Honduras",
        n: 1,
        p: "¿A qué le podemos denominar Historia de Honduras?",
        r: "A los diferentes hechos a lo largo del tiempo desde su conquista o descubrimiento hasta la actualidad."
    },
    {
        materia: "Historia de Honduras",
        n: 2,
        p: "¿Cuándo y cómo se dio la independencia de Honduras?",
        r: "El 15 de septiembre de 1821, cuando las provincias de Centroamérica declararon su independencia de España de forma pacífica."
    },
    {
        materia: "Historia de Honduras",
        n: 3,
        p: "¿A qué se refiere la federación centroamericana?",
        r: "Fue la unión política de Guatemala, El Salvador, Honduras, Nicaragua y Costa Rica entre 1824 y 1839."
    },
    {
        materia: "Historia de Honduras",
        n: 4,
        p: "¿Qué se denomina enclave bananero?",
        r: "Modelo de dominación económica y territorial en el que empresas extranjeras, principalmente estadounidenses, controlaban la producción y exportación de banano en países de América Latina."
    },
    {
        materia: "Historia de Honduras",
        n: 5,
        p: "¿Qué situación política estuvo relacionada al enclave bananero?",
        r: "Las compañías bananeras tuvieron gran influencia en las decisiones políticas y económicas del país. En este tiempo se dio la Huelga Bananera de 1954."
    },
    {
        materia: "Historia de Honduras",
        n: 6,
        p: "¿Cómo era Honduras en la mitad del siglo XX?",
        r: "Era un país principalmente agrícola, con crecimiento de la industria bananera, gobiernos militares, dependencia de productos primarios e inestabilidad política."
    },
    {
        materia: "Historia Universal",
        n: 9,
        p: "¿Qué y cuáles son las civilizaciones antiguas?",
        r: "Fueron las primeras grandes sociedades organizadas. Entre ellas están Mesopotamia, Egipto, India, China, Grecia y Roma."
    },
    {
        materia: "Geografía",
        n: 14,
        p: "¿Qué son los husos horarios?",
        r: "Son las 24 zonas horarias imaginarias de 15° en que se divide la Tierra para calcular la hora tomando como base el Meridiano de Greenwich. UTC significa Tiempo Universal Coordinado."
    },
    {
        materia: "Educación Cívica",
        n: 15,
        p: "¿Qué es la Constitución de la República?",
        r: "Es el documento jurídico fundamental de un país. En ella se establecen los derechos y deberes de los ciudadanos. Define a Honduras como un Estado de derecho, libre, soberano e independiente."
    },
    {
        materia: "Educación Cívica",
        n: 16,
        p: "¿Qué son los derechos humanos?",
        r: "Son derechos y libertades que pertenecen a todas las personas por el hecho de ser humanas."
    },
    {
        materia: "Sociología",
        n: 17,
        p: "¿Qué es la sociología?",
        r: "Es la ciencia que estudia la sociedad y las relaciones entre las personas."
    },
    {
        materia: "Filosofía",
        n: 21,
        p: "¿Qué es la filosofía?",
        r: "Es el estudio que busca entender la realidad, el conocimiento, la existencia y el comportamiento humano por medio de la razón y la reflexión."
    },
    {
        materia: "Antropología",
        n: 25,
        p: "¿Qué es la antropología?",
        r: "Es una ciencia que estudia a la humanidad, sus culturas y sociedades."
    }
];


/* =========================================
   DÍAS RELEVANTES DE HONDURAS
========================================= */

const diasHonduras = [

    [
        "¿En qué fecha se celebra el Día del Árbol en Honduras?",
        [
            "22 de abril",
            "30 de mayo",
            "5 de junio",
            "15 de septiembre"
        ],
        1
    ],

    [
        "¿Cuándo se celebra la Independencia de Honduras?",
        [
            "15 de septiembre",
            "1 de septiembre",
            "3 de octubre",
            "12 de octubre"
        ],
        0
    ],

    [
        "¿Qué se celebra el 1 de septiembre?",
        [
            "Día del Maestro",
            "Día del Árbol",
            "Día de la Bandera Nacional",
            "Día del Niño"
        ],
        2
    ],

    [
        "¿Qué se conmemora el 10 de septiembre?",
        [
            "Día del Estudiante",
            "Día del Niño",
            "Día del Profesor",
            "Día del Padre"
        ],
        1
    ],

    [
        "¿Qué se conmemora el 14 de septiembre en Honduras?",
        [
            "Día del Maestro",
            "Día de la Bandera",
            "Día cívico en honor a Francisco Morazán",
            "Día de la Independencia"
        ],
        2
    ],

    [
        "¿Qué se celebra el 20 de julio?",
        [
            "Día del Indio Lempira",
            "Día del Árbol",
            "Día del Trabajador",
            "Día del Padre"
        ],
        0
    ],

    [
        "¿En qué fecha se celebra el Día del Maestro Hondureño?",
        [
            "17 de septiembre",
            "14 de abril",
            "30 de mayo",
            "3 de octubre"
        ],
        0
    ],

    [
        "¿Qué se celebra el 17 de septiembre?",
        [
            "Día del agua",
            "Día del Maestro",
            "Día del Estudiante",
            "Día del Árbol"
        ],
        1
    ],

    [
        "¿Qué se celebra el 1 de mayo?",
        [
            "Día del Padre",
            "Día del Trabajador",
            "Día de la Madre",
            "Día del Estudiante"
        ],
        1
    ],

    [
        "¿En qué fecha se celebra el Día de la Madre en Honduras?",
        [
            "10 de mayo",
            "Segundo domingo de mayo",
            "Último domingo de mayo",
            "30 de mayo"
        ],
        1
    ],

    [
        "¿Cuándo se celebra el Día del Padre en Honduras?",
        [
            "19 de marzo",
            "Tercer domingo de junio",
            "15 de junio",
            "20 de junio"
        ],
        0
    ],

    [
        "¿Qué se celebra el 3 de febrero?",
        [
            "Día del Árbol",
            "Día de la Virgen de Suyapa",
            "Día del Niño",
            "Día del Maestro"
        ],
        1
    ],

    [
        "¿Qué se conmemora el 3 de octubre en Honduras?",
        [
            "Nacimiento de Francisco Morazán",
            "Día del Árbol",
            "Día de la Bandera",
            "Día del Profesor"
        ],
        0
    ],

    [
        "¿Qué se celebra el 12 de octubre?",
        [
            "Día de la Raza",
            "Día del Árbol",
            "Día del Maestro",
            "Día del Padre"
        ],
        0
    ],

    [
        "¿Qué se celebra el 25 de diciembre?",
        [
            "Año Nuevo",
            "Navidad",
            "Día del Árbol",
            "Día del Niño"
        ],
        1
    ],

    [
        "¿Qué se celebra el 1 de enero?",
        [
            "Navidad",
            "Año Nuevo",
            "Día del Padre",
            "Día del Maestro"
        ],
        1
    ],

    [
        "¿Qué se celebra el 22 de abril?",
        [
            "Día Mundial de la Tierra",
            "Día del Árbol",
            "Día del Medio Ambiente",
            "Día del Agua"
        ],
        0
    ],

    [
        "¿Qué se celebra el 5 de junio?",
        [
            "Día Mundial del Medio Ambiente",
            "Día del Árbol",
            "Día de la Bandera",
            "Día del Niño"
        ],
        0
    ],

    [
        "¿En qué mes se celebra el Día del Árbol en Honduras?",
        [
            "Abril",
            "Mayo",
            "Julio",
            "Septiembre"
        ],
        1
    ],

    [
        "¿Cuál de estas fechas corresponde a una celebración cívica nacional de Honduras?",
        [
            "15 de septiembre",
            "30 de mayo",
            "14 de abril",
            "2 de febrero"
        ],
        0
    ],

    [
        "¿Qué símbolo patrio se celebra el 1 de septiembre?",
        [
            "El Escudo Nacional",
            "La Bandera Nacional",
            "La Flor Nacional",
            "El Ave Nacional"
        ],
        1
    ],

    [
        "¿Cuál es el mes cívico de Honduras?",
        [
            "Mayo",
            "Julio",
            "Septiembre",
            "Octubre"
        ],
        2
    ],

    [
        "¿Qué fecha recuerda la firma del Acta de Independencia de Centroamérica?",
        [
            "15 de septiembre de 1821",
            "14 de septiembre de 1821",
            "3 de octubre de 1822",
            "12 de octubre de 1821"
        ],
        0
    ],

    [
        "¿Qué se celebra el 22 de marzo?",
        [
            "Día de la Mujer",
            "Día Mundial del Agua",
            "Día del Bosque",
            "Día del Niño"
        ],
        1
    ],

    [
        "¿Cuál de las siguientes fechas corresponde a una celebración ambiental en Honduras?",
        [
            "30 de mayo",
            "19 de marzo",
            "3 de octubre",
            "10 de septiembre"
        ],
        0
    ],

    [
        "¿Qué fecha celebra la niñez hondureña?",
        [
            "30 de mayo",
            "10 de septiembre",
            "15 de septiembre",
            "17 de septiembre"
        ],
        1
    ],

    [
        "¿Qué fecha se dedica a los trabajadores?",
        [
            "14 de abril",
            "1 de mayo",
            "19 de marzo",
            "30 de mayo"
        ],
        1
    ],

    [
        "¿Qué se conmemora el 21 de octubre en Honduras?",
        [
            "Día de las Fuerzas Armadas",
            "Día del Soldado Hondureño",
            "Día de la Bandera Nacional",
            "Día de la Paz"
        ],
        1
    ],

    [
        "¿Qué fecha honra a Francisco Morazán?",
        [
            "3 de octubre",
            "15 de septiembre",
            "14 de julio",
            "22 de abril"
        ],
        0
    ],

    [
        "¿Cuál de las siguientes fechas corresponde a una festividad religiosa muy importante en Honduras?",
        [
            "3 de febrero",
            "10 de septiembre",
            "30 de mayo",
            "1 de mayo"
        ],
        0
    ]

];


/* =========================================
   INTEGRAR PREGUNTAS DE FECHAS CÍVICAS
========================================= */

diasHonduras[27][2] = 0;

const diasHondurasPreguntas = diasHonduras.map(
    (item, i) => ({
        materia: "Días relevantes de Honduras",
        n: i + 1,
        p: item[0],
        r: `Respuesta correcta: ${item[1][item[2]]}.`
    })
);

preguntas.push(...diasHondurasPreguntas);
/* =========================================
   BANCO ADICIONAL DE CIENCIAS SOCIALES
========================================= */

preguntas.push(...[
    {
        materia: "Historia de Honduras",
        n: 1,
        p: "¿En qué año declaró Honduras su independencia de España?",
        r: "Respuesta: 1821"
    },
    {
        materia: "Historia de Honduras",
        n: 2,
        p: "¿Quién fue uno de los principales defensores de la Federación Centroamericana?",
        r: "Respuesta: Francisco Morazán"
    },
    {
        materia: "Historia de Honduras",
        n: 3,
        p: "El término enclave bananero se refiere a:",
        r: "Respuesta: El control de la economía bananera por empresas extranjeras."
    },
    {
        materia: "Historia de Honduras",
        n: 4,
        p: "Durante la segunda mitad del siglo XX, Honduras se caracterizó por:",
        r: "Respuesta: Alternancia entre gobiernos militares y civiles."
    },
    {
        materia: "Historia de Honduras",
        n: 5,
        p: "Una característica del neoliberalismo en Honduras es:",
        r: "Respuesta: Privatización de empresas públicas."
    },
    {
        materia: "Historia Universal",
        n: 6,
        p: "¿Cuál fue una de las primeras civilizaciones de la humanidad?",
        r: "Respuesta: Egipcia"
    },
    {
        materia: "Historia Universal",
        n: 7,
        p: "La Revolución Francesa comenzó en:",
        r: "Respuesta: 1789"
    },
    {
        materia: "Historia Universal",
        n: 8,
        p: "La Revolución Industrial inició en:",
        r: "Respuesta: Inglaterra"
    },
    {
        materia: "Historia Universal",
        n: 9,
        p: "Uno de los conflictos internacionales actuales es:",
        r: "Respuesta: El conflicto entre Rusia y Ucrania."
    },
    {
        materia: "Geografía",
        n: 10,
        p: "Un índice sociodemográfico mide:",
        r: "Respuesta: Características de la población."
    },
    {
        materia: "Geografía",
        n: 11,
        p: "Los husos horarios sirven para:",
        r: "Respuesta: Dividir el planeta según la hora oficial."
    },
    {
        materia: "Educación Cívica",
        n: 12,
        p: "La Constitución de la República es:",
        r: "Respuesta: La ley suprema del país."
    },
    {
        materia: "Educación Cívica",
        n: 13,
        p: "Los derechos humanos son:",
        r: "Respuesta: Derechos inherentes a todas las personas."
    },
    {
        materia: "Sociología",
        n: 14,
        p: "La sociología estudia principalmente:",
        r: "Respuesta: La sociedad y las relaciones humanas."
    },
    {
        materia: "Sociología",
        n: 15,
        p: "La estratificación social se refiere a:",
        r: "Respuesta: La división de la sociedad en diferentes niveles."
    }
]);
/* =========================================
   CIENCIAS SOCIALES - CONTINUACIÓN
========================================= */

preguntas.push(...[
    {
        materia: "Sociología",
        n: 16,
        p: "¿Cuál de las siguientes es una institución social?",
        r: "Respuesta: La familia."
    },
    {
        materia: "Filosofía",
        n: 17,
        p: "La filosofía busca principalmente:",
        r: "Respuesta: Reflexionar sobre la realidad y el conocimiento."
    },
    {
        materia: "Filosofía",
        n: 18,
        p: "¿Por qué es importante la filosofía?",
        r: "Respuesta: Porque desarrolla el pensamiento crítico."
    },
    {
        materia: "Antropología",
        n: 19,
        p: "La teoría de la evolución del ser humano fue desarrollada principalmente por:",
        r: "Respuesta: Charles Darwin."
    },
    {
        materia: "Antropología",
        n: 20,
        p: "La cultura de los pueblos hondureños incluye:",
        r: "Respuesta: Tradiciones, costumbres, lenguas y patrimonio cultural."
    }
]);


/* =========================================
   ELEMENTOS QUÍMICOS Y FÓRMULAS
========================================= */

preguntas.push(...[
    {
        materia: "Elementos químicos y fórmulas",
        n: 1,
        p: "¿Cuál es el símbolo químico del hidrógeno?",
        r: "Respuesta: H"
    },
    {
        materia: "Elementos químicos y fórmulas",
        n: 2,
        p: "¿Cuál es el símbolo del oxígeno?",
        r: "Respuesta: O"
    },
    {
        materia: "Elementos químicos y fórmulas",
        n: 3,
        p: "¿Cuál es el símbolo químico del sodio?",
        r: "Respuesta: Na"
    },
    {
        materia: "Elementos químicos y fórmulas",
        n: 4,
        p: "¿Cuál es el símbolo del potasio?",
        r: "Respuesta: K"
    },
    {
        materia: "Elementos químicos y fórmulas",
        n: 5,
        p: "¿Cuál es el símbolo del hierro?",
        r: "Respuesta: Fe"
    },
    {
        materia: "Elementos químicos y fórmulas",
        n: 6,
        p: "¿Cuál es el símbolo del cobre?",
        r: "Respuesta: Cu"
    },
    {
        materia: "Elementos químicos y fórmulas",
        n: 7,
        p: "¿Cuál es el símbolo químico del oro?",
        r: "Respuesta: Au"
    },
    {
        materia: "Elementos químicos y fórmulas",
        n: 8,
        p: "¿Cuál es el símbolo de la plata?",
        r: "Respuesta: Ag"
    },
    {
        materia: "Elementos químicos y fórmulas",
        n: 9,
        p: "¿Cuál es el símbolo del calcio?",
        r: "Respuesta: Ca"
    },
    {
        materia: "Elementos químicos y fórmulas",
        n: 10,
        p: "¿Cuál es el símbolo químico del magnesio?",
        r: "Respuesta: Mg"
    },
    {
        materia: "Elementos químicos y fórmulas",
        n: 11,
        p: "¿Cuál es el símbolo del cloro?",
        r: "Respuesta: Cl"
    },
    {
        materia: "Elementos químicos y fórmulas",
        n: 12,
        p: "¿Cuál es el símbolo del carbono?",
        r: "Respuesta: C"
    },
    {
        materia: "Elementos químicos y fórmulas",
        n: 13,
        p: "¿Cuál es el símbolo del nitrógeno?",
        r: "Respuesta: N"
    },
    {
        materia: "Elementos químicos y fórmulas",
        n: 14,
        p: "¿Cuál es el símbolo del fósforo?",
        r: "Respuesta: P"
    },
    {
        materia: "Elementos químicos y fórmulas",
        n: 15,
        p: "¿Cuál es el símbolo del azufre?",
        r: "Respuesta: S"
    }
]);
/* =========================================
   ELEMENTOS QUÍMICOS Y FÓRMULAS
   CONTINUACIÓN
========================================= */

preguntas.push(...[
    {
        materia: "Elementos químicos y fórmulas",
        n: 16,
        p: "¿Cuál es la fórmula química del agua?",
        r: "Respuesta: H₂O"
    },
    {
        materia: "Elementos químicos y fórmulas",
        n: 17,
        p: "¿Cuál es la fórmula del dióxido de carbono?",
        r: "Respuesta: CO₂"
    },
    {
        materia: "Elementos químicos y fórmulas",
        n: 18,
        p: "¿Cuál es la fórmula del cloruro de sodio (sal de mesa)?",
        r: "Respuesta: NaCl"
    },
    {
        materia: "Elementos químicos y fórmulas",
        n: 19,
        p: "¿Cuál es la fórmula del amoníaco?",
        r: "Respuesta: NH₃"
    },
    {
        materia: "Elementos químicos y fórmulas",
        n: 20,
        p: "¿Cuál es la fórmula del metano?",
        r: "Respuesta: CH₄"
    },
    {
        materia: "Elementos químicos y fórmulas",
        n: 21,
        p: "¿Cuál es la fórmula del ácido clorhídrico?",
        r: "Respuesta: HCl"
    },
    {
        materia: "Elementos químicos y fórmulas",
        n: 22,
        p: "¿Cuál es la fórmula del ácido sulfúrico?",
        r: "Respuesta: H₂SO₄"
    },
    {
        materia: "Elementos químicos y fórmulas",
        n: 23,
        p: "¿Cuál es la fórmula del ácido nítrico?",
        r: "Respuesta: HNO₃"
    },
    {
        materia: "Elementos químicos y fórmulas",
        n: 24,
        p: "¿Cuál es la fórmula del hidróxido de sodio?",
        r: "Respuesta: NaOH"
    },
    {
        materia: "Elementos químicos y fórmulas",
        n: 25,
        p: "¿Cuál es la fórmula del carbonato de calcio?",
        r: "Respuesta: CaCO₃"
    },
    {
        materia: "Elementos químicos y fórmulas",
        n: 26,
        p: "¿Qué elemento tiene el símbolo Al?",
        r: "Respuesta: Aluminio"
    },
    {
        materia: "Elementos químicos y fórmulas",
        n: 27,
        p: "¿Qué elemento tiene el símbolo Zn?",
        r: "Respuesta: Zinc"
    },
    {
        materia: "Elementos químicos y fórmulas",
        n: 28,
        p: "¿Qué elemento tiene el símbolo Hg?",
        r: "Respuesta: Mercurio"
    },
    {
        materia: "Elementos químicos y fórmulas",
        n: 29,
        p: "¿Cuál es la fórmula del oxígeno molecular que respiramos?",
        r: "Respuesta: O₂"
    },
    {
        materia: "Elementos químicos y fórmulas",
        n: 30,
        p: "¿Cuál es la fórmula química del ozono?",
        r: "Respuesta: O₃"
    },
    {
        materia: "Elementos químicos y fórmulas",
        n: 31,
        p: "¿Cuál es el símbolo químico del helio?",
        r: "Respuesta: He"
    },
    {
        materia: "Elementos químicos y fórmulas",
        n: 32,
        p: "¿Cuál es el símbolo químico del plomo?",
        r: "Respuesta: Pb"
    },
    {
        materia: "Elementos químicos y fórmulas",
        n: 33,
        p: "¿Cuál es el símbolo químico del estaño?",
        r: "Respuesta: Sn"
    },
    {
        materia: "Elementos químicos y fórmulas",
        n: 34,
        p: "¿Cuál es el símbolo químico del yodo?",
        r: "Respuesta: I"
    },
    {
        materia: "Elementos químicos y fórmulas",
        n: 35,
        p: "¿Cuál es la fórmula química del peróxido de hidrógeno (agua oxigenada)?",
        r: "Respuesta: H₂O₂"
    },
    {
        materia: "Elementos químicos y fórmulas",
        n: 36,
        p: "¿Cuál es la fórmula química del bicarbonato de sodio?",
        r: "Respuesta: NaHCO₃"
    },
    {
        materia: "Elementos químicos y fórmulas",
        n: 37,
        p: "¿Cuál es la fórmula química del óxido de calcio?",
        r: "Respuesta: CaO"
    },
    {
        materia: "Elementos químicos y fórmulas",
        n: 38,
        p: "¿Cuál es el símbolo químico del cromo?",
        r: "Respuesta: Cr"
    },
    {
        materia: "Elementos químicos y fórmulas",
        n: 39,
        p: "¿Cuál es la fórmula química del nitrato de potasio?",
        r: "Respuesta: KNO₃"
    },
    {
        materia: "Elementos químicos y fórmulas",
        n: 40,
        p: "¿Cuál es la fórmula química del dióxido de silicio?",
        r: "Respuesta: SiO₂"
    }
]);
/* =========================================
   BANCO DE PREGUNTAS DE ESPAÑOL
========================================= */

const preguntasEspanol = [

    [
        "¿Qué es la morfología?",
        "Rama de la gramática que estudia la estructura interna de las palabras. Estructura interna de las palabras Lexema: raíz de las palabras Morfema: completación de los lexemas Ejemplo: Libro Libr-o Libr-ería Libr-ero Libr-eto"
    ],

    [
        "¿Qué son las categorías gramaticales y cuales son algunas de ellas?",
        "Son esas categorías que agrupan todas las palabras de un idioma. Sustantivo: palabras que se usan para nombrar objetos, animales, personas, etc. Verbo: sirven para expresar acciones Pronombres: sustitutos de los sustantivos Artículos: acompañan al sustantivo dentro de una oración. Adjetivos: describe o califica al sustantivo."
    ],

    [
        "¿Qué es la morfosintaxis?",
        "Estudio de cómo se forman las palabras y se combinan para crear oraciones con sentido. Parte de la lingüística que estudia las reglas y elementos que componen una oración. Sujeto y predicado El perro está triste."
    ],

    [
        "¿Qué es la adecuación?",
        "Es la propiedad de un texto o mensaje que garantiza que se adapte perfectamente a la situación comunicativa. Propiedad del texto para adaptarse al mensaje."
    ],

    [
        "¿Qué es la cohesión?",
        "Es la propiedad textual que permite que las palabras, oraciones y párrafos de un texto se conecten entre sí de forma lógica y ordenada. Mecanismos para unir y crear sentido en los textos."
    ],

    [
        "¿Qué es la coherencia?",
        "Garantiza sentido lógico, unificado, y un propósito claro. Es la relación lógica y armónica entre distintas partes de un todo, lo que evita contradicciones."
    ],

    [
        "¿Que es la corrección?",
        "Cumplimiento de las normas gramaticales, ortográficas y lingüísticas de un idioma. Relaciones Semánticas cómo estrategias de comprensión de lecturas en lo cotidiano y profesional"
    ],

    [
        "¿Qué son las relaciones semánticas?",
        "Conexión de palabras según su significado."
    ],

    [
        "¿Qué es la sinonimia?",
        "Palabras que tienen el mismo significado Feliz Alegre Contento"
    ],

    [
        "¿Qué es la antonimia?",
        "Palabras que tienen significados opuestos Feliz Triste Enojado Amargado"
    ],

    [
        "Qué es la hiperonimia?",
        "Relación entre palabras con significado general y otro especifico. Fruta (general), manzana (especifico)"
    ],

    [
        "¿Qué es la polisemia?",
        "Son palabras con varios significados. Banco: de sentarse Banco: institución financiera"
    ],

    [
        "¿Qué es la homonimia?",
        "Coincidencia en la escritura o pronunciación pero que tienen significados diferentes. Hola: saludo Ola: de mar"
    ],

    [
        "¿Qué significa ser explícito?",
        "Decir algo de manera clara y directa. Ser especicifico. Ejemplo: creo que vamos muy rápido."
    ],

    [
        "¿Qué significa ser implícito?",
        "Información indirecta o no especificada. Ejemplo: el lic cree que somos rayos."
    ],

    [
        "¿Qué es la lexicología?",
        "Rama de la lingüística que se encarga de estudiar el vocabulario de un idioma, significado, uso, origen y evolución."
    ],

    [
        "¿Qué es el vocabulario?",
        "Conjunto de palabras escuchadas y habladas de un idioma. Vocabulario oral: hablar y escuchar Vocabulario de lectura: leídas y escritas"
    ],

    [
        "¿Qué es la comprensión de palabras?",
        "Capacidad de entender el significado de las palabras y usarlas correctamente."
    ],

    [
        "¿Qué es la coherencia pragmática?",
        "Es la propiedad que asegura que un mensaje se adapte perfectamente al contexto en el que se emite. Ejemplo: de la prueba PHUMA /del mundial, Gokú,"
    ],

    [
        "¿Qué es la coherencia de contenido?",
        "Que las ideas se relacionen dentro de un texto. Es la conexión lógica entre las ideas en un texto. Ejemplo: prueba PHUMA (hay que estudiar para ella, puede ser difícil, prepararnos mentalmente)"
    ],

    [
        "¿Qué es el mantenimiento del referente?",
        "Continuidad en el uso de elementos claves a lo largo del texto. Preguntas de Razonamiento Verbal/Comprensión Lectora Fases y aspectos del proceso integral de la comprensión lectora"
    ],

    [
        "¿Qué es la comprensión literal?",
        "Es la capacidad de entender la información que aparece de forma explícita en un texto, es decir, lo que el autor dice directamente, sin hacer interpretaciones."
    ],

    [
        "¿Qué es la comprensión inferencial?",
        "Es la habilidad cognitiva y lectora que nos permite \"leer entre líneas\". Consiste en extraer información implícita (oculta) de un texto o mensaje, combinando las ideas explícitas del autor con nuestros conocimientos previos y experiencias."
    ],

    [
        "¿Qué es compression criterial?",
        "Es la capacidad de analizar, valorar y dar una opinión sobre un texto, basándose en su contenido y en los propios conocimientos del lector. Guía de Estudio para la PHUMA: es amplia en sus temas, se ve difícil, es lógica. Textos literarios y no literarios y sus propiedades textuales (coherencia pragmática, de contenido y mantenimiento de contenido)"
    ],

    [
        "¿Qué son los textos literarios?",
        "Buscan expresión artística y transmitir emociones. Ejemplos: novelas, cuentos, poemas."
    ],

    [
        "¿Qué son los textos no literarios?",
        "Al contrario de los textos literarios no buscan lo artístico sino tiene una finalidad práctica, informativa, expositiva o instructiva. Ejemplo: noticias, documentales, informes, manuales."
    ],

    [
        "¿Qué es el lenguaje literal?",
        "Es cuando las palabras se usan con su significado exacto y directo. Ejemplo: El cielo está nublado."
    ],

    [
        "¿Qué es el lenguaje figurado?",
        "Es aquel en el cual las palabras tienen un significado distinto al original. Ejemplo: Tengo mil cosas que hacer. Mi corazón está en llamas por ella."
    ],

    [
        "¿Qué es la intencionalidad del autor?",
        "Es el propósito o la intención que tiene el autor al escribir un texto. Es decir, lo que quiere lograr o transmitir al lector."
    ],

    [
        "¿Son otros aspectos semánticos de las palabras?",
        "Léxico: conjunto de palabras y expresiones de un idioma. La gramática: estudia las reglas que rigen la construcción de frases, oraciones y párrafos de un idioma. El contexto: circunstancias que rodean aun mensaje y permiten entenderlo correctamente. La estructura de las palabras: organización de palabras y frases. Figuras retóricas en lo cotidiano, ámbito profesional, en literatura nacional y universal"
    ],

    [
        "¿Qué son las figuras retóricas y concepto de algunas de ellas?",
        "Son recursos del lenguaje usados para darle belleza a las palabras en un texto. Algunas figuras retóricas Símil: comparación de un elemento con otro. Ejemplo: Los ojos brillan como estrellas. Hipérbole: exageración de una idea o concepto. Ejemplo: Te lo dije un millón de veces. Metáfora: compara algo literal con algo no literal. Ejemplo: Rizos de oro. Prosopopeya o personificación: Atribuirles rasgos u acciones humanas a objetos inanimados. Ejemplo: El sol me saluda esta mañana. Onomatopeya: representar con palabras los sonidos. Ejemplo: Miau, boom. Hipérbaton: alterar el orden de palabras o frases. Ejemplo desordenado: Miedo me da lo que pueda pasar. Ejemplo ordenado: Me da miedo lo que pueda pasar. Ironía: Cuando se dice lo contrario a lo que realmente se piensa o se describe una situación contradictoria o absurda. Ejemplo: Qué bueno haber reprobado el examen PHUMA Antítesis: dos ideas que se oponen entre sí. Ejemplo: Es tan corto el amor, y tan largo el olvido."
    ]

];


/* =========================================
   INTEGRAR ESPAÑOL AL BANCO GENERAL
========================================= */

preguntas.push(
    ...preguntasEspanol.map((item, i) => ({
        materia: "Español",
        n: i + 1,
        p: item[0],
        r: item[1]
    }))
);
/* =========================================
   CIENCIAS NATURALES - BIOLOGÍA
========================================= */

const preguntasBiologia = [

    [
        "¿Qué es la biología y cuál es su aplicación?",
        "La biología es la ciencia que estudia los seres vivos, su origen, estructura, funcionamiento y evolución. Aplicación: medicina, agricultura, veterinaria, conservación del ambiente y biotecnología."
    ],

    [
        "¿Cuál es la historia de la biología?",
        "Se originó con las observaciones de los antiguos griegos. Avanzó con el uso del microscopio, la teoría celular, la evolución de Darwin y la genética moderna."
    ],

    [
        "¿Cuáles son las ramas de la biología?",
        "• Zoología: estudia los animales. • Botánica: estudia las plantas. • Microbiología: estudia los microorganismos. • Genética: estudia la herencia. • Ecología: estudia las relaciones entre seres vivos y ambiente. • Anatomía y Fisiología: estudian la estructura y funciones del cuerpo."
    ],

    [
        "¿Qué importancia tiene la biología?",
        "Permite comprender la vida, prevenir enfermedades, proteger el ambiente y mejorar la producción de alimentos."
    ],

    [
        "¿Cuáles son los constituyentes de los seres vivos?",
        "Están formados por células, agua, biomoléculas (proteínas, lípidos, carbohidratos y ácidos nucleicos) y elementos químicos."
    ],

    [
        "¿Cómo se clasifican los seres vivos?",
        "Depende del sistema de clasificación que se use: Clasificación de 5 reinos (tradicional): • Monera: organismos procariotas (sin núcleo definido), como bacterias. • Protista: organismos principalmente unicelulares con núcleo definido, como protozoos y algas. • Fungi: seres vivos como los hongos, que absorben nutrientes del ambiente. • Plantae: organismos vegetales que realizan fotosíntesis. • Animalia: organismos animales, generalmente multicelulares y con capacidad de movimiento. Clasificación de 6 reinos (actualizada): • Archaea: microorganismos procariotas que viven en ambientes extremos. • Bacteria: microorganismos procariotas comunes, como muchas bacterias. • Protista: seres eucariotas simples, como algas y protozoos. • Fungi: hongos que obtienen alimento por absorción. • Plantae: plantas que producen su alimento mediante fotosíntesis. • Animalia: animales multicelulares que se alimentan de otros organismos."
    ],

    [
        "¿Cuáles son algunas características de los seres vivos?",
        "• Nacen. • Crecen. • Se alimentan. • Respiran. • Se reproducen. • Responden a estímulos. • Mueren."
    ],

    [
        "¿Qué son los elementos biogenéticos?",
        "Son los elementos químicos que forman los seres vivos: carbono, hidrógeno, oxígeno, nitrógeno, fósforo y azufre."
    ],

    [
        "¿Qué son las biomoléculas?",
        "Son moléculas presentes en los seres vivos: • Carbohidratos: biomoléculas que proporcionan energía rápida al organismo (ejemplo: azúcares y almidones). • Lípidos: biomoléculas que sirven como reserva de energía, forman membranas celulares y ayudan a proteger órganos. • Proteínas: moléculas formadas por aminoácidos que cumplen funciones como formar tejidos, transportar sustancias y actuar como enzimas. • Ácidos nucleicos: moléculas que guardan y transmiten la información genética (ADN y ARN)."
    ],

    [
        "¿Qué es la célula?",
        "Es la unidad básica de estructura y función de todos los seres vivos. Tipos de células • Procariota: sin núcleo definido (bacterias). • Eucariota: con núcleo definido. • Vegetal: tiene pared celular, cloroplastos y gran vacuola. • Animal: no posee pared celular ni cloroplastos. División celular • Mitosis: forma dos células iguales para crecimiento y reparación. • Meiosis: forma cuatro células sexuales con la mitad de cromosomas. Fotosíntesis Proceso por el cual las plantas producen su alimento usando luz solar, agua y dióxido de carbono, liberando oxígeno."
    ],

    [
        "¿Qué es la reproducción humana?",
        "Es el proceso mediante el cual se origina un nuevo ser humano. Fertilidad: capacidad de tener hijos. Fecundación: unión del óvulo y el espermatozoide."
    ],

    [
        "¿Qué es la teoría de la herencia?",
        "Explica cómo los caracteres se transmiten de padres a hijos mediante los genes."
    ],

    [
        "¿Qué es la teoría cromosómica?",
        "Afirma que los genes se encuentran en los cromosomas y se heredan durante la reproducción."
    ],

    [
        "¿Qué es la genética?",
        "Es la ciencia que estudia la herencia y la variación de los seres vivos. • ADN (Ácido desoxirribonucleico): molécula que contiene y guarda la información genética que determina las características de los seres vivos. • ARN (Ácido ribonucleico): molécula que ayuda a copiar y utilizar la información del ADN para fabricar proteínas."
    ],

    [
        "¿Qué es la genética humana?",
        "Estudia la herencia y las enfermedades genéticas en los seres humanos. Genoma humano: conjunto completo del ADN humano. Anomalías hereditarias: enfermedades transmitidas por los genes, como el daltonismo o la hemofilia."
    ],

    [
        "¿Qué es la anatomía y fisiología humana?",
        "• Anatomía: estudia la estructura del cuerpo. • Fisiología: estudia cómo funcionan sus órganos. Sistema esquelético: sostiene y protege el cuerpo. Sistema digestivo: transforma los alimentos en nutrientes. Sistema respiratorio: realiza el intercambio de oxígeno y dióxido de carbono. Sistema circulatorio: transporta sangre, oxígeno y nutrientes."
    ],

    [
        "¿Qué es el método científico?",
        "Es un procedimiento para obtener conocimientos mediante la investigación. o Investigación científica: búsqueda organizada de información. o Etapas del método científico: • Observación: identificar y estudiar un fenómeno o situación. • Planteamiento del problema: formular la pregunta o problema que se quiere investigar. • Hipótesis: propuesta o explicación posible que se puede comprobar. • Experimentación: realizar pruebas o procedimientos para comprobar la hipótesis. • Análisis de resultados: estudiar e interpretar los datos obtenidos. • Conclusión: determinar si la hipótesis fue aceptada o rechazada según los resultados. o Hipótesis: posible respuesta al problema. o Variables: factores que cambian durante un experimento. o Planteamiento del problema: pregunta que se desea resolver. o Bases teóricas: información previa sobre el tema. o Métodos y diseños de proyectos científicos: planificación de la investigación y forma de obtener datos."
    ]

];


/* =========================================
   CIENCIAS NATURALES - QUÍMICA
========================================= */

const preguntasQuimica = [

    [
        "¿Qué es la química como ciencia, ramas y su aplicación?",
        "La química estudia la composición, propiedades y transformaciones de la materia. Ramas: • Química orgánica: estudia los compuestos que contienen carbono, especialmente los de los seres vivos. • Química inorgánica: estudia los compuestos que no pertenecen principalmente a los orgánicos, como minerales y metales. • Química analítica: estudia la composición de las sustancias y cómo identificarlas o medirlas. • Química física: estudia los principios físicos que explican los cambios y propiedades de la materia. • Bioquímica: estudia las reacciones químicas de los seres vivos. Aplicaciones: medicina, alimentos, industria, agricultura y medio ambiente."
    ],

    [
        "¿Qué y cuáles son los tipos de compuestos químicos inorgánicos?",
        "• Óxidos: oxígeno + otro elemento. • Hidruros: hidrógeno + metal. • Ácidos: producen hidrógeno en solución. • Peróxidos: contienen oxígeno en forma especial (O₂²⁻). • Hidróxidos: bases con el grupo OH. • Sales: resultado de la reacción entre un ácido y una base."
    ],

    [
        "¿Cómo se da la contaminación por sustancias químicas de uso diario?",
        "Por el uso y desecho inadecuado de detergentes, pinturas, pilas, medicamentos, aerosoles y productos de limpieza."
    ],

    [
        "¿Cómo se da la contaminación del suelo y del agua?",
        "Por basura, aguas residuales, derrames de petróleo, fertilizantes, pesticidas y desechos industriales."
    ],

    [
        "¿Cuáles son las sustancias químicas de uso en el hogar?",
        "• Detergentes. • Cloro. • Jabones. • Desinfectantes. • Insecticidas. • Pinturas. • Limpiadores."
    ],

    [
        "¿Qué son los agroquímicos?",
        "Son productos químicos utilizados para proteger cultivos y mejorar la producción. • Herbicidas: eliminan malezas. • Insecticidas: eliminan insectos. • Fungicidas: combaten hongos. • Nematicidas: eliminan nematodos. • Acaricidas: eliminan ácaros. • Fertilizantes: aportan nutrientes al suelo. • Otros: reguladores de crecimiento y bioestimulantes."
    ],

    [
        "¿Cómo impactan los agroquímicos en los productos alimenticios?",
        "Si se usan en exceso pueden dejar residuos en hortalizas, frutas y vegetales, afectar la salud y contaminar el ambiente."
    ]

];


/* =========================================
   CIENCIAS NATURALES - FÍSICA
========================================= */

const preguntasFisica = [

    [
        "¿Qué es la física?",
        "Es la ciencia que estudia la materia, la energía, el movimiento y las fuerzas."
    ],

    [
        "¿Cuáles son las ramas de la física?",
        "• Mecánica. • Termodinámica. • Óptica. • Acústica. • Electricidad y magnetismo. • Física moderna."
    ],

    [
        "Tipos de movimiento",
        "Movimiento Rectilíneo Uniforme (MRU): movimiento en línea recta con velocidad constante. Otros movimientos: • Movimiento Rectilíneo Uniformemente Variado (MRUV): movimiento en línea recta donde la velocidad cambia de manera constante (tiene aceleración constante). • Movimiento Circular: movimiento en una trayectoria circular alrededor de un punto o eje. • Movimiento Parabólico: movimiento que sigue una trayectoria en forma de parábola, como un objeto lanzado al aire. • Movimiento Armónico Simple (MAS): movimiento de ida y vuelta alrededor de una posición de equilibrio (ejemplo: un péndulo o resorte). • Movimiento Uniforme: movimiento donde un cuerpo recorre distancias iguales en tiempos iguales con velocidad constante. • Movimiento Acelerado: movimiento donde la velocidad aumenta con el tiempo. • Movimiento Desacelerado: movimiento donde la velocidad disminuye con el tiempo. • Movimiento Oscilatorio: movimiento repetitivo de un lado a otro alrededor de un punto de equilibrio."
    ],

    [
        "¿Qué es el trabajo mecánico?",
        "Es la energía transferida cuando una fuerza mueve un objeto. Fuerza: acción que cambia el movimiento o forma de un cuerpo. Trabajo mecánico: fuerza aplicada × distancia recorrida. Energía mecánica: suma de la energía cinética y potencial. Energía cinética: energía del movimiento. Energía potencial: energía almacenada por la posición o altura."
    ],

    [
        "¿Qué y cuáles son los tipos de energía en la naturaleza?",
        "La energía es la capacidad para realizar trabajo o producir cambios. • Eólica: proviene del viento. • Eléctrica: producida por el movimiento de cargas eléctricas. • Química: almacenada en sustancias y alimentos. • Nuclear: proviene del núcleo de los átomos. • Mareomotriz: obtenida del movimiento de las mareas. • Biomasa: producida a partir de materia orgánica. • Hídrica: obtenida del movimiento del agua."
    ]

];


/* =========================================
   INTEGRAR BIOLOGÍA AL BANCO GENERAL
========================================= */

preguntas.push(
    ...preguntasBiologia.map((item, i) => ({
        materia: "Biología",
        n: i + 1,
        p: item[0],
        r: item[1]
    }))
);


/* =========================================
   INTEGRAR QUÍMICA AL BANCO GENERAL
========================================= */

preguntas.push(
    ...preguntasQuimica.map((item, i) => ({
        materia: "Química",
        n: i + 18,
        p: item[0],
        r: item[1]
    }))
);


/* =========================================
   INTEGRAR FÍSICA AL BANCO GENERAL
========================================= */

preguntas.push(
    ...preguntasFisica.map((item, i) => ({
        materia: "Física",
        n: i + 25,
        p: item[0],
        r: item[1]
    }))
);
/* =========================================
   MATEMÁTICAS - EJERCICIOS DEL 1 AL 30
========================================= */

const preguntasMatematicas = [

    [
        1,
        "Un cuaderno y un lápiz cuestan 25 lempiras. Dos cuadernos y un lápiz cuestan 40 lempiras. ¿Cuánto cuesta cada uno?",
        "Respuesta: Cuaderno L 15, Lápiz L 10"
    ],
    [
        2,
        "Una botella de agua y una bolsa de papas cuestan 30 lempiras. Tres bolsas de papas y una botella de agua cuestan 50 lempiras. ¿Cuánto cuesta cada producto?",
        "Respuesta: Papas L 10, Agua L 20"
    ],
    [
        3,
        "Una camisa y una gorra cuestan 180 lempiras. Dos camisas y una gorra cuestan 280 lempiras. ¿Cuánto cuesta cada artículo?",
        "Respuesta: Camisa L 100, Gorra L 80"
    ],
    [
        4,
        "Un refresco y una hamburguesa cuestan 90 lempiras. Dos hamburguesas y un refresco cuestan 150 lempiras. ¿Cuánto cuesta cada producto?",
        "Respuesta: Hamburguesa L 60, Refresco L 30"
    ],
    [
        5,
        "Un pastel y un café cuestan 70 lempiras. Dos pasteles y un café cuestan 110 lempiras. ¿Cuánto cuesta cada uno?",
        "Respuesta: Pastel L 40, Café L 30"
    ],
    [
        6,
        "Un maestro desea repartir 18 lápices, 36 borradores y 54 reglas en partes iguales. ¿Cuál es la mayor cantidad de estudiantes?",
        "Respuesta: 18"
    ],
    [
        7,
        "Se quieren repartir 20 manzanas, 40 peras y 60 naranjas en partes iguales. ¿Cuál es la mayor cantidad de personas?",
        "Respuesta: 20"
    ],
    [
        8,
        "Una profesora tiene 16 cuadernos, 32 libros y 48 lápices para repartir. ¿Cuál es la mayor cantidad de estudiantes?",
        "Respuesta: 16"
    ],
    [
        9,
        "Se deben distribuir 15 chocolates, 45 caramelos y 75 galletas en partes iguales. ¿Cuál es la mayor cantidad de niños?",
        "Respuesta: 15"
    ],
    [
        10,
        "Una tienda reparte 24 jugos, 36 panes y 60 dulces en partes iguales. ¿Cuál es la mayor cantidad de personas?",
        "Respuesta: 12"
    ],
    [
        11,
        "Se desea cercar un terreno triangular cuyos lados miden 5, 7 y 9 metros. El metro de malla cuesta L 60 y la mano de obra cuesta L 900. ¿Cuánto se gastará?",
        "Respuesta: L 2,160"
    ],
    [
        12,
        "Un terreno triangular tiene lados de 8, 9 y 10 metros. El metro de malla cuesta L 40 y la mano de obra L 800. ¿Cuál es el costo total?",
        "Respuesta: L 1,880"
    ],
    [
        13,
        "Se cercará un terreno con lados de 12, 13 y 15 metros. La malla cuesta L 30 por metro y la mano de obra L 1,200. ¿Cuánto costará?",
        "Respuesta: L 2,400"
    ],
    [
        14,
        "Los lados de un terreno triangular miden 9, 11 y 14 metros. El metro de malla vale L 45 y la mano de obra L 900. ¿Cuánto dinero se gastará?",
        "Respuesta: L 2,430"
    ],
    [
        15,
        "Un terreno triangular tiene lados de 10, 10 y 12 metros. El metro de malla cuesta L 55 y la mano de obra L 1,000. ¿Cuál será el costo total?",
        "Respuesta: L 2,760"
    ],
    [
        16,
        "Observa la siguiente secuencia: 2, 3, 5, 8, 13, 21, 34, __, 89 ¿Cuál es el número faltante?",
        "Respuesta: 55"
    ],
    [
        17,
        "Completa la sucesión: 3, 6, 9, 12, 15, __, 21",
        "Respuesta: 18"
    ],
    [
        18,
        "Encuentra el número que falta. 5, 10, 20, 40, __, 160",
        "Respuesta: 80"
    ],
    [
        19,
        "Completa la secuencia. 100, 90, 80, 70, __, 50",
        "Respuesta: 60"
    ],
    [
        20,
        "Observa la sucesión. 1, 4, 9, 16, 25, __, 49",
        "Respuesta: 36"
    ],
    [
        21,
        "En un equipo deportivo, por cada 4 niñas hay 5 niños. Si hay 20 niños, ¿cuántas niñas hay?",
        "Respuesta: 16"
    ],
    [
        22,
        "En una biblioteca, por cada 2 libros de ciencia hay 5 de historia. Si hay 10 libros de ciencia, ¿cuántos libros de historia hay?",
        "Respuesta: 25"
    ],
    [
        23,
        "En una granja, por cada 3 vacas hay 7 ovejas. Si hay 21 ovejas, ¿cuántas vacas hay?",
        "Respuesta: 9"
    ],
    [
        24,
        "En una caja, por cada 5 lápices hay 2 borradores. Si hay 25 lápices, ¿cuántos borradores hay?",
        "Respuesta: 10"
    ],
    [
        25,
        "Por cada 6 bicicletas hay 4 motocicletas. Si hay 18 bicicletas, ¿cuántas motocicletas hay?",
        "Respuesta: 12"
    ],
    [
        26,
        "La suma de dos números es 18. El doble del primero más el triple del segundo es 44. ¿Cuáles son los números?",
        "Respuesta: x = 10, y = 8"
    ],
    [
        27,
        "La suma de dos números es 15. El triple del primero más el doble del segundo es 40. ¿Cuáles son los números?",
        "Respuesta: x = 10, y = 5"
    ],
    [
        28,
        "La suma de dos números es 20. El doble del primero más el segundo es 32. ¿Cuáles son los números?",
        "Respuesta: x = 12, y = 8"
    ],
    [
        29,
        "La suma de dos números es 16. El primer número más el doble del segundo es 22. ¿Cuáles son los números?",
        "Respuesta: x = 10, y = 6"
    ],
    [
        30,
        "La suma de dos números es 14. El triple del primero más el segundo es 30. ¿Cuáles son los números?",
        "Respuesta: x = 8, y = 6"
    ]

];
/* =========================================
   MATEMÁTICAS - EJERCICIOS DEL 31 AL 90
========================================= */

preguntasMatematicas.push(

    [
        31,
        "Un montacargas puede levantar como máximo 3,000 libras. Cada caja pesa 25 libras y el operador pesa 150 libras. ¿Cuál es el número máximo de cajas que puede transportar en un solo viaje?",
        "Respuesta: 114"
    ],
    [
        32,
        "Un ascensor soporta un peso máximo de 2,500 libras. Cada saco pesa 30 libras y el trabajador pesa 100 libras. ¿Cuál es la mayor cantidad de sacos que puede subir?",
        "Respuesta: 80"
    ],
    [
        33,
        "Una plataforma puede cargar hasta 1,800 libras. Cada barril pesa 40 libras y el empleado pesa 160 libras. ¿Cuántos barriles puede transportar como máximo?",
        "Respuesta: 41"
    ],
    [
        34,
        "Un elevador industrial soporta un peso máximo de 2,200 libras. Cada caja pesa 18 libras y el trabajador pesa 130 libras. ¿Cuál es el mayor número de cajas que puede transportar?",
        "Respuesta: 115"
    ],
    [
        35,
        "Un ascensor tiene una capacidad máxima de 1,500 libras. Cada paquete pesa 35 libras y el empleado pesa 100 libras. ¿Cuál es el número máximo de paquetes que puede subir?",
        "Respuesta: 40"
    ],
    [
        36,
        "En una empresa, los salarios de los empleados están entre L 14,000.00 y L 22,000.00. ¿Cuál es el promedio de los salarios y cuál es la desviación estándar?",
        "El enunciado no permite determinar una respuesta válida con los datos dados."
    ],
    [
        37,
        "Los ingresos mensuales de un grupo de trabajadores están entre L 20,000.00 y L 30,000.00. ¿Cuál es el promedio de los ingresos y cuál es la desviación estándar?",
        "El enunciado no permite determinar una respuesta válida con los datos dados."
    ],
    [
        38,
        "Los precios de unos equipos están entre L 8,000.00 y L 16,000.00. ¿Cuál es el promedio de los precios y cuál es la desviación estándar?",
        "El enunciado no permite determinar una respuesta válida con los datos dados."
    ],
    [
        39,
        "El precio de unas motocicletas está entre L 60,000.00 y L 80,000.00. ¿Cuál es el promedio de los precios y cuál es la desviación estándar?",
        "El enunciado no permite determinar una respuesta válida con los datos dados."
    ],
    [
        40,
        "Los costos de unas computadoras están entre L 25,000.00 y L 35,000.00. ¿Cuál es el promedio de los costos y cuál es la desviación estándar?",
        "El enunciado no permite determinar una respuesta válida con los datos dados."
    ],

    /* IMPUESTOS Y PORCENTAJES */

    [
        41,
        "El ISV en Honduras es del 15%. Si una refrigeradora cuesta L 8,000.00, ¿cuánto se paga de impuesto?",
        "Respuesta: L 1,200"
    ],
    [
        42,
        "Una computadora tiene un precio de L 12,000.00. Si el ISV es del 15%, ¿cuál es el impuesto?",
        "Respuesta: L 1,800"
    ],
    [
        43,
        "Un celular cuesta L 5,000.00. ¿Cuánto se paga de ISV si el impuesto es del 15%?",
        "Respuesta: L 750"
    ],
    [
        44,
        "Una estufa cuesta L 9,000.00. ¿Cuál es el impuesto sobre venta (15%)?",
        "Respuesta: L 1,350"
    ],
    [
        45,
        "Un juego de sala cuesta L 20,000.00. ¿Cuánto corresponde pagar de ISV (15%)?",
        "Respuesta: L 3,000"
    ],

    /* VOLUMEN Y CAPACIDAD */

    [
        46,
        "Una cisterna mide 6 m de largo, 4 m de ancho y 3 m de profundidad. ¿Cuál es su capacidad máxima?",
        "Respuesta: 72 m³"
    ],
    [
        47,
        "Una caja de agua mide 5 m de largo, 2 m de ancho y 4 m de alto. ¿Cuál es su volumen?",
        "Respuesta: 40 m³"
    ],
    [
        48,
        "Un depósito tiene 8 m de largo, 3 m de ancho y 2 m de alto. ¿Cuántos metros cúbicos puede contener?",
        "Respuesta: 48 m³"
    ],
    [
        49,
        "Una piscina mide 10 m de largo, 5 m de ancho y 2 m de profundidad. ¿Cuál es su capacidad máxima?",
        "Respuesta: 100 m³"
    ],
    [
        50,
        "Una caja tiene 7 m de largo, 2 m de ancho y 3 m de alto. ¿Cuál es su volumen?",
        "Respuesta: 42 m³"
    ],

    /* ECUACIONES */

    [
        51,
        "Dos números suman 14. El doble del primero más el segundo es 20. ¿Cuál es el mayor número?",
        "Respuesta: 8"
    ],
    [
        52,
        "Dos números suman 18. El triple del primero más el segundo es 30. ¿Cuál es el mayor número?",
        "Respuesta: 12"
    ],
    [
        53,
        "Dos números suman 16. El doble del primero más el segundo es 22. ¿Cuál es el mayor número?",
        "Respuesta: 10"
    ],
    [
        54,
        "Dos números suman 22. El doble del primero más el segundo es 34. ¿Cuál es el mayor número?",
        "Respuesta: 12"
    ],
    [
        55,
        "Dos números suman 30. El doble del primero más el segundo es 40. ¿Cuál es el mayor número?",
        "Respuesta: 20"
    ],

    /* ÁREAS Y DIMENSIONES */

    [
        56,
        "Un jardín rectangular tiene un área de 32 m². Su largo es 4 m mayor que el ancho. ¿Cuáles son sus dimensiones?",
        "Respuesta: 8 m de largo y 4 m de ancho"
    ],
    [
        57,
        "Una cancha infantil tiene un área de 45 m². Su largo mide 4 m más que su ancho. ¿Cuáles son sus dimensiones?",
        "Respuesta: 9 m de largo y 5 m de ancho"
    ],
    [
        58,
        "Un terreno rectangular tiene un área de 60 m². Su largo es 5 m mayor que el ancho. ¿Cuáles son sus dimensiones?",
        "El enunciado no permite determinar una respuesta válida con los datos dados."
    ],
    [
        59,
        "Un cartel publicitario tiene un área de 72 m². Su largo es 2 m mayor que su ancho. ¿Cuáles son sus dimensiones?",
        "El enunciado no permite determinar una respuesta válida con los datos dados."
    ],
    [
        60,
        "Un huerto rectangular tiene un área de 84 m². Su largo es 5 m mayor que su ancho. ¿Cuáles son sus dimensiones?",
        "Respuesta: 12 m de largo y 7 m de ancho"
    ],

    /* ESTADÍSTICA */

    [
        61,
        "En una fábrica, el promedio de la estatura de los trabajadores es de 170 cm, con una desviación estándar de 5 cm. ¿En qué intervalo de estaturas es más probable que se encuentre un trabajador?",
        "Respuesta: Entre 165 cm y 175 cm"
    ],
    [
        62,
        "En una universidad, el promedio de las calificaciones de los estudiantes es de 80 puntos, con una desviación estándar de 4 puntos. ¿En qué intervalo de calificaciones es más probable que se encuentre un estudiante?",
        "Respuesta: Entre 76 y 84 puntos"
    ],
    [
        63,
        "En una empresa, el promedio del peso de los empleados es de 70 kg, con una desviación estándar de 3 kg. ¿En qué intervalo de peso es más probable que se encuentre un empleado?",
        "Respuesta: Entre 67 kg y 73 kg"
    ],
    [
        64,
        "En una escuela, el promedio del tiempo que tardan los estudiantes en completar un examen es de 60 minutos, con una desviación estándar de 8 minutos. ¿En qué intervalo de tiempo es más probable que se encuentre un estudiante?",
        "Respuesta: Entre 52 y 68 minutos"
    ],
    [
        65,
        "En un hospital, el promedio de la presión arterial sistólica de un grupo de pacientes es de 120 mmHg, con una desviación estándar de 10 mmHg. ¿En qué intervalo de presión arterial es más probable que se encuentre un paciente?",
        "Respuesta: Entre 110 y 130 mmHg"
    ],

    /* MÁXIMO COMÚN DIVISOR */

    [
        66,
        "Dados los números 12 y 18, ¿Cuál es el máximo común divisor?",
        "Respuesta: 6"
    ],
    [
        67,
        "Dados los números 15 y 25, ¿Cuál es el máximo común divisor?",
        "Respuesta: 5"
    ],
    [
        68,
        "Dados los números 24 y 36, ¿Cuál es el máximo común divisor?",
        "Respuesta: 12"
    ],
    [
        69,
        "Dados los números 14 y 35, ¿Cuál es el máximo común divisor?",
        "Respuesta: 7"
    ],
    [
        70,
        "Dados los números 16 y 20, ¿Cuál es el máximo común divisor?",
        "Respuesta: 4"
    ],

    /* TEOREMA DE PITÁGORAS */

    [
        71,
        "Un agricultor coloca una escalera apoyada contra una pared. La base de la escalera está a 5 metros de la pared y la altura que alcanza es de 12 metros. ¿Cuánto mide la escalera?",
        "Respuesta: 13 metros"
    ],
    [
        72,
        "Un cable sostiene un poste desde la parte superior hasta un punto en el suelo. La distancia desde la base del poste hasta el punto donde está sujeto el cable es de 7 metros, y el poste mide 24 metros de altura. ¿Cuánto mide el cable?",
        "Respuesta: 25 metros"
    ],
    [
        73,
        "Un niño eleva una cometa con una cuerda. La cometa se encuentra a 15 metros de altura y la distancia horizontal desde el niño hasta el punto debajo de la cometa es de 8 metros. ¿Cuánto mide la cuerda de la cometa?",
        "Respuesta: 17 metros"
    ],
    [
        74,
        "Una rampa para personas con discapacidad tiene una altura de 9 metros y ocupa una distancia horizontal de 12 metros. ¿Cuánto mide la rampa?",
        "Respuesta: 15 metros"
    ],
    [
        75,
        "Un bombero coloca una escalera desde el suelo hasta una ventana ubicada a 40 metros de altura. La base de la escalera se encuentra a 9 metros de distancia de la pared. ¿Cuánto mide la escalera?",
        "Respuesta: 41 metros"
    ],
    [
        76,
        "Un agricultor quiere colocar una tubería desde una esquina de un terreno rectangular hasta la esquina opuesta. El terreno mide 7 metros de ancho y 10 metros de largo. ¿Cuánto mide la tubería?",
        "Respuesta: √149 m"
    ],
    [
        77,
        "Una escalera está apoyada contra una pared. La base de la escalera está a 4 metros de la pared y alcanza una altura de 9 metros. ¿Cuánto mide la escalera?",
        "Respuesta: √97 m"
    ],
    [
        78,
        "Un parque rectangular tiene 14 metros de largo y 8 metros de ancho. Se desea conocer la distancia diagonal entre dos esquinas opuestas. ¿Cuánto mide aproximadamente la diagonal en forma exacta?",
        "Respuesta: √260 m"
    ],
    [
        79,
        "Un dron se desplaza desde un punto del suelo hasta una altura de 13 metros, recorriendo horizontalmente 6 metros. ¿Cuál es la distancia recorrida por el dron?",
        "Respuesta: √205 m"
    ],
    [
        80,
        "Una cancha rectangular mide 18 metros de largo y 11 metros de ancho. Un jugador corre desde una esquina hasta la esquina contraria. ¿Cuál es la distancia diagonal que recorre?",
        "Respuesta: √445 m"
    ],

    /* VOLUMEN DE FIGURAS GEOMÉTRICAS */

    [
        81,
        "Una fábrica produce latas cilíndricas de pintura. Una lata tiene un radio de 5 cm y una altura de 12 cm. ¿Cuál es el volumen de pintura que puede contener?",
        "Respuesta: 942 cm³"
    ],
    [
        82,
        "Una pecera tiene forma de prisma rectangular con 80 cm de largo, 40 cm de ancho y 50 cm de alto. ¿Cuál es la capacidad máxima de agua que puede contener?",
        "Respuesta: 160,000 cm³"
    ],
    [
        83,
        "Una empresa fabrica pelotas decorativas con forma esférica. Cada pelota tiene un radio de 6 cm. ¿Cuál es el volumen de una pelota?",
        "Respuesta: 904.32 cm³"
    ],
    [
        84,
        "Una caja de almacenamiento tiene forma de cubo y cada lado mide 15 cm. ¿Cuál es su volumen?",
        "Respuesta: 3,375 cm³"
    ],
    [
        85,
        "Un recipiente para helado tiene forma de cono con un radio de 3 cm y una altura de 10 cm. ¿Cuál es su volumen?",
        "Respuesta: 94.2 cm³"
    ],
    [
        86,
        "Un tanque de agua tiene forma cilíndrica. Su radio es de 4 metros y su altura es de 10 metros. ¿Cuántos metros cúbicos de agua puede almacenar?",
        "Respuesta: 502.4 m³"
    ],
    [
        87,
        "Un almacén tiene una habitación rectangular de 6 m de largo, 5 m de ancho y 3 m de alto. ¿Cuál es el volumen del espacio?",
        "Respuesta: 90 m³"
    ],
    [
        88,
        "Un tanque de gas decorativo tiene forma esférica y un radio de 4 metros. ¿Cuál es su volumen?",
        "Respuesta: 267.94 m³"
    ],
    [
        89,
        "Un dado gigante utilizado en una actividad escolar tiene lados de 20 cm. ¿Cuál es su volumen?",
        "Respuesta: 8,000 cm³"
    ],
    [
        90,
        "Un depósito con forma de cono tiene un radio de 7 m y una altura de 9 m. ¿Cuál es su volumen?",
        "Respuesta: 461.58 m³"
    ]

);


/* =========================================
   INTEGRAR MATEMÁTICAS AL BANCO GENERAL
========================================= */

preguntas.push(
    ...preguntasMatematicas.map(item => ({
        materia: "Matemáticas",
        n: item[0],
        p: item[1],
        r: item[2]
    }))
);
/* =========================================
   TABLA PERIÓDICA
========================================= */

const elementos = [
    ["H", "Hidrógeno"],
    ["He", "Helio"],
    ["Li", "Litio"],
    ["Be", "Berilio"],
    ["B", "Boro"],
    ["C", "Carbono"],
    ["N", "Nitrógeno"],
    ["O", "Oxígeno"],
    ["F", "Flúor"],
    ["Ne", "Neón"],
    ["Na", "Sodio"],
    ["Mg", "Magnesio"],
    ["Al", "Aluminio"],
    ["Si", "Silicio"],
    ["P", "Fósforo"],
    ["S", "Azufre"],
    ["Cl", "Cloro"],
    ["Ar", "Argón"],
    ["K", "Potasio"],
    ["Ca", "Calcio"],
    ["Sc", "Escandio"],
    ["Ti", "Titanio"],
    ["V", "Vanadio"],
    ["Cr", "Cromo"],
    ["Mn", "Manganeso"],
    ["Fe", "Hierro"],
    ["Co", "Cobalto"],
    ["Ni", "Níquel"],
    ["Cu", "Cobre"],
    ["Zn", "Zinc"],
    ["Ga", "Galio"],
    ["Ge", "Germanio"],
    ["As", "Arsénico"],
    ["Se", "Selenio"],
    ["Br", "Bromo"],
    ["Kr", "Kriptón"],
    ["Rb", "Rubidio"],
    ["Sr", "Estroncio"],
    ["Y", "Itrio"],
    ["Zr", "Circonio"],
    ["Nb", "Niobio"],
    ["Mo", "Molibdeno"],
    ["Tc", "Tecnecio"],
    ["Ru", "Rutenio"],
    ["Rh", "Rodio"],
    ["Pd", "Paladio"],
    ["Ag", "Plata"],
    ["Cd", "Cadmio"],
    ["In", "Indio"],
    ["Sn", "Estaño"],
    ["Sb", "Antimonio"],
    ["Te", "Telurio"],
    ["I", "Yodo"],
    ["Xe", "Xenón"],
    ["Cs", "Cesio"],
    ["Ba", "Bario"],
    ["La", "Lantano"],
    ["Ce", "Cerio"],
    ["Pr", "Praseodimio"],
    ["Nd", "Neodimio"],
    ["Pm", "Prometio"],
    ["Sm", "Samario"],
    ["Eu", "Europio"],
    ["Gd", "Gadolinio"],
    ["Tb", "Terbio"],
    ["Dy", "Disprosio"],
    ["Ho", "Holmio"],
    ["Er", "Erbio"],
    ["Tm", "Tulio"],
    ["Yb", "Iterbio"],
    ["Lu", "Lutecio"],
    ["Hf", "Hafnio"],
    ["Ta", "Tantalio"],
    ["W", "Wolframio"],
    ["Re", "Renio"],
    ["Os", "Osmio"],
    ["Ir", "Iridio"],
    ["Pt", "Platino"],
    ["Au", "Oro"],
    ["Hg", "Mercurio"],
    ["Tl", "Talio"],
    ["Pb", "Plomo"],
    ["Bi", "Bismuto"],
    ["Po", "Polonio"],
    ["At", "Astato"],
    ["Rn", "Radón"],
    ["Fr", "Francio"],
    ["Ra", "Radio"],
    ["Ac", "Actinio"],
    ["Th", "Torio"],
    ["Pa", "Protactinio"],
    ["U", "Uranio"],
    ["Np", "Neptunio"],
    ["Pu", "Plutonio"],
    ["Am", "Americio"],
    ["Cm", "Curio"],
    ["Bk", "Berkelio"],
    ["Cf", "Californio"],
    ["Es", "Einstenio"],
    ["Fm", "Fermio"],
    ["Md", "Mendelevio"],
    ["No", "Nobelio"],
    ["Lr", "Lawrencio"],
    ["Rf", "Rutherfordio"],
    ["Db", "Dubnio"],
    ["Sg", "Seaborgio"],
    ["Bh", "Bohrio"],
    ["Hs", "Hasio"],
    ["Mt", "Meitnerio"],
    ["Ds", "Darmstatio"],
    ["Rg", "Roentgenio"],
    ["Cn", "Copernicio"],
    ["Nh", "Nihonio"],
    ["Fl", "Flerovio"],
    ["Mc", "Moscovio"],
    ["Lv", "Livermorio"],
    ["Ts", "Teneso"],
    ["Og", "Oganesón"]
].map(([simbolo, nombre], i) => ({
    numero: i + 1,
    simbolo,
    nombre
}));


/* =========================================
   NORMALIZAR TEXTO PARA LAS BÚSQUEDAS
========================================= */

function normalizarTexto(texto) {
    return String(texto)
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .trim();
}


/* =========================================
   MOSTRAR ELEMENTOS QUÍMICOS
========================================= */

function renderElements(term = "") {

    const grid = document.getElementById("elementGrid");
    const count = document.getElementById("elementCount");

    const busqueda = normalizarTexto(term);

    const resultados = elementos.filter(elemento =>
        normalizarTexto(elemento.nombre).includes(busqueda) ||
        normalizarTexto(elemento.simbolo).includes(busqueda) ||
        String(elemento.numero) === busqueda
    );

    count.textContent = `${resultados.length} elementos`;

    grid.innerHTML = "";

    if (resultados.length === 0) {
        grid.innerHTML = `
            <p>No se encontraron elementos químicos.</p>
        `;
        return;
    }

    resultados.forEach(elemento => {

        const card = document.createElement("div");

        card.className = "element-card";

        card.innerHTML = `
            <span class="element-number">
                ${elemento.numero}
            </span>

            <strong class="element-symbol">
                ${elemento.simbolo}
            </strong>

            <span class="element-name">
                ${elemento.nombre}
            </span>
        `;

        grid.appendChild(card);

    });

}


/* =========================================
   BUSCADOR DE ELEMENTOS
========================================= */

document.getElementById("elementSearch")
    .addEventListener("input", event => {
        renderElements(event.target.value);
    });

renderElements();


/* =========================================
   NAVEGACIÓN ENTRE SECCIONES
========================================= */

const views = [
    ...document.querySelectorAll(".view")
];

function showView(id) {

    if (!document.getElementById(id)) return;

    views.forEach(view => {
        view.classList.toggle("active", view.id === id);
    });

    document.querySelectorAll(".nav-link").forEach(button => {
        button.classList.toggle(
            "active",
            button.dataset.view === id
        );
    });

    document.getElementById("mainNav")
        ?.classList.remove("open");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}


/* =========================================
   BOTONES DE NAVEGACIÓN
========================================= */

document.querySelectorAll("[data-view]").forEach(button => {

    button.addEventListener("click", event => {

        event.preventDefault();

        showView(button.dataset.view);

    });

});

document.querySelectorAll("[data-go]").forEach(button => {

    button.addEventListener("click", event => {

        event.preventDefault();

        showView(button.dataset.go);

    });

});


/* =========================================
   MENÚ PARA CELULARES
========================================= */

document.getElementById("menuToggle")
    ?.addEventListener("click", () => {

        document.getElementById("mainNav")
            ?.classList.toggle("open");

    });
    /* =========================================
   SISTEMA DE ESTUDIO
========================================= */

const materias = [
    ...new Set(preguntas.map(p => p.materia))
];

let materiaActual = materias[0];

const subjectList = document.querySelector(".subject-list");
const questionArea = document.getElementById("questionArea");


/* =========================================
   MOSTRAR MATERIAS DISPONIBLES
========================================= */

function renderSubjects() {

    if (!subjectList) return;

    subjectList.innerHTML = "";

    materias.forEach(materia => {

        const cantidad = preguntas.filter(
            p => p.materia === materia
        ).length;

        const button = document.createElement("button");

        button.className = "subject-btn";

        if (materia === materiaActual) {
            button.classList.add("active");
        }

        button.innerHTML = `
            <span>${materia}</span>
            <small>${cantidad} preguntas</small>
        `;

        button.addEventListener("click", () => {

            materiaActual = materia;

            renderSubjects();
            renderQuestions(materia);

        });

        subjectList.appendChild(button);

    });

}


/* =========================================
   MOSTRAR PREGUNTAS POR MATERIA
========================================= */

function renderQuestions(materia) {

    if (!questionArea) return;

    const resultados = preguntas.filter(
        pregunta => pregunta.materia === materia
    );

    questionArea.innerHTML = `
        <div class="section-heading">
            <h2>${materia}</h2>
            <p>${resultados.length} preguntas disponibles</p>
        </div>

        <input
            type="search"
            id="studySearch"
            class="search-input"
            placeholder="Buscar una pregunta..."
        >

        <div id="studyQuestions"></div>
    `;

    renderStudyCards(resultados);

    document.getElementById("studySearch")
        .addEventListener("input", event => {

            const term = normalizarTexto(event.target.value);

            const filtradas = resultados.filter(pregunta =>
                normalizarTexto(pregunta.p).includes(term) ||
                normalizarTexto(pregunta.r).includes(term)
            );

            renderStudyCards(filtradas);

        });

}


/* =========================================
   TARJETAS DE ESTUDIO
========================================= */

function renderStudyCards(lista) {

    const container = document.getElementById("studyQuestions");

    if (!container) return;

    container.innerHTML = "";

    if (lista.length === 0) {

        container.innerHTML = `
            <p>No se encontraron preguntas.</p>
        `;

        return;

    }

    lista.forEach((pregunta, index) => {

        const card = document.createElement("article");

        card.className = "question-card";

        card.innerHTML = `
            <div class="question-header">
                <span class="question-number">
                    Pregunta ${pregunta.n || index + 1}
                </span>

                <span class="question-subject">
                    ${pregunta.materia}
                </span>
            </div>

            <h3>${pregunta.p}</h3>

            <button class="answer-toggle">
                Mostrar respuesta
            </button>

            <div class="answer-content" hidden>
                ${pregunta.r}
            </div>
        `;

        const button = card.querySelector(".answer-toggle");
        const answer = card.querySelector(".answer-content");

        button.addEventListener("click", () => {

            answer.hidden = !answer.hidden;

            button.textContent = answer.hidden
                ? "Mostrar respuesta"
                : "Ocultar respuesta";

        });

        container.appendChild(card);

    });

}


/* =========================================
   INICIAR SISTEMA DE ESTUDIO
========================================= */

renderSubjects();

if (materiaActual) {
    renderQuestions(materiaActual);
}


/* =========================================
   CORRECCIONES DE MATEMÁTICAS
========================================= */

const correccionesMatematicas = {

    58: "Respuesta: Ancho ≈ 5.64 m y largo ≈ 10.64 m.",

    59: "Respuesta: Ancho ≈ 7.54 m y largo ≈ 9.54 m."

};

preguntas.forEach(pregunta => {

    if (
        pregunta.materia === "Matemáticas" &&
        correccionesMatematicas[pregunta.n]
    ) {

        pregunta.r = correccionesMatematicas[pregunta.n];

    }

});

renderQuestions(materiaActual);


/* =========================================
   MEZCLAR ELEMENTOS ALEATORIAMENTE
   ALGORITMO FISHER-YATES
========================================= */

function shuffle(array) {

    const copia = [...array];

    for (let i = copia.length - 1; i > 0; i--) {

        const j = Math.floor(Math.random() * (i + 1));

        [copia[i], copia[j]] = [copia[j], copia[i]];

    }

    return copia;

}


/* =========================================
   BANCO GENERAL PARA SIMULACROS
========================================= */

const quizPool = [];


/* =========================================
   AGREGAR PREGUNTAS AL SIMULACRO
========================================= */

function addQuiz(materia, pregunta, opciones, correcta, explicacion) {

    quizPool.push({

        materia: materia,
        q: pregunta,
        a: opciones,
        correct: correcta,
        why: explicacion

    });

}


/* =========================================
   SIMULACRO - ELEMENTOS QUÍMICOS
========================================= */

elementos.forEach(elemento => {

    const incorrectas = shuffle(
        elementos.filter(e => e.numero !== elemento.numero)
    ).slice(0, 3);

    const opciones = shuffle([
        elemento.simbolo,
        ...incorrectas.map(e => e.simbolo)
    ]);

    addQuiz(
        "Elementos químicos",
        `¿Cuál es el símbolo químico del ${elemento.nombre}?`,
        opciones,
        opciones.indexOf(elemento.simbolo),
        `El símbolo del ${elemento.nombre} es ${elemento.simbolo} y su número atómico es ${elemento.numero}.`
    );

});


/* =========================================
   SIMULACRO - IDENTIFICAR ELEMENTOS
========================================= */

elementos.forEach(elemento => {

    const incorrectas = shuffle(
        elementos.filter(e => e.numero !== elemento.numero)
    ).slice(0, 3);

    const opciones = shuffle([
        elemento.nombre,
        ...incorrectas.map(e => e.nombre)
    ]);

    addQuiz(
        "Elementos químicos",
        `¿A qué elemento pertenece el símbolo ${elemento.simbolo}?`,
        opciones,
        opciones.indexOf(elemento.nombre),
        `${elemento.simbolo} es el símbolo del elemento ${elemento.nombre}.`
    );

});


/* =========================================
   SIMULACRO - FÓRMULAS QUÍMICAS
========================================= */

const formulasQuiz = [

    ["Agua", "H₂O"],
    ["Dióxido de carbono", "CO₂"],
    ["Cloruro de sodio", "NaCl"],
    ["Amoníaco", "NH₃"],
    ["Metano", "CH₄"],
    ["Ácido clorhídrico", "HCl"],
    ["Ácido sulfúrico", "H₂SO₄"],
    ["Ácido nítrico", "HNO₃"],
    ["Hidróxido de sodio", "NaOH"],
    ["Carbonato de calcio", "CaCO₃"],
    ["Oxígeno molecular", "O₂"],
    ["Ozono", "O₃"],
    ["Peróxido de hidrógeno", "H₂O₂"],
    ["Bicarbonato de sodio", "NaHCO₃"],
    ["Óxido de calcio", "CaO"],
    ["Nitrato de potasio", "KNO₃"],
    ["Dióxido de silicio", "SiO₂"]

];

formulasQuiz.forEach(([nombre, formula]) => {

    const incorrectas = shuffle(
        formulasQuiz.filter(item => item[1] !== formula)
    ).slice(0, 3);

    const opciones = shuffle([
        formula,
        ...incorrectas.map(item => item[1])
    ]);

    addQuiz(
        "Química",
        `¿Cuál es la fórmula química de: ${nombre}?`,
        opciones,
        opciones.indexOf(formula),
        `La fórmula química correspondiente es ${formula}.`
    );

});


/* =========================================
   VARIABLES DEL SIMULACRO
========================================= */

let quizQuestions = [];

let quizIndex = 0;

let quizScore = 0;

let quizAnswered = false;

let quizMistakes = [];

const quizCard = document.getElementById("quizCard");

const quizCount = document.getElementById("quizCount");


/* =========================================
   INICIAR SIMULACRO
========================================= */

function startQuiz() {

    const cantidad = quizCount.value === "all"
        ? quizPool.length
        : Number(quizCount.value);

    quizQuestions = shuffle(quizPool).slice(
        0,
        Math.min(cantidad, quizPool.length)
    );

    quizIndex = 0;

    quizScore = 0;

    quizAnswered = false;

    quizMistakes = [];

    renderQuizQuestion();

}


/* =========================================
   MOSTRAR PREGUNTA DEL SIMULACRO
========================================= */

function renderQuizQuestion() {

    if (quizIndex >= quizQuestions.length) {

        renderQuizResults();

        return;

    }

    quizAnswered = false;

    const pregunta = quizQuestions[quizIndex];

    const progreso =
        (quizIndex / quizQuestions.length) * 100;

    quizCard.innerHTML = `

        <div class="quiz-header">

            <span>${pregunta.materia}</span>

            <span>
                ${quizIndex + 1} / ${quizQuestions.length}
            </span>

        </div>

        <div class="progress-bar">

            <div
                class="progress-fill"
                style="width: ${progreso}%"
            ></div>

        </div>

        <h2>${pregunta.q}</h2>

        <div class="quiz-options">

            ${pregunta.a.map((opcion, i) => `

                <button
                    class="quiz-option"
                    data-option="${i}"
                >

                    <strong>
                        ${String.fromCharCode(65 + i)}.
                    </strong>

                    ${opcion}

                </button>

            `).join("")}

        </div>

        <div id="quizFeedback"></div>

        <button
            id="nextQuizQuestion"
            class="btn primary"
            hidden
        >
            Siguiente pregunta
        </button>

    `;

    quizCard.querySelectorAll(".quiz-option")
        .forEach(button => {

            button.addEventListener("click", () => {

                checkQuizAnswer(
                    Number(button.dataset.option)
                );

            });

        });

    document.getElementById("nextQuizQuestion")
        .addEventListener("click", () => {

            quizIndex++;

            renderQuizQuestion();

        });

}


/* =========================================
   COMPROBAR RESPUESTA
========================================= */

function checkQuizAnswer(selected) {

    if (quizAnswered) return;

    quizAnswered = true;

    const pregunta = quizQuestions[quizIndex];

    const correcta = selected === pregunta.correct;

    const feedback = document.getElementById("quizFeedback");

    if (correcta) {

        quizScore++;

        feedback.innerHTML = `

            <div class="feedback correct">

                <strong>¡Muy bien, amor! </strong>

                <p>${pregunta.why}</p>

            </div>

        `;

    } else {

        quizMistakes.push({

            pregunta: pregunta.q,

            seleccionada: pregunta.a[selected],

            correcta: pregunta.a[pregunta.correct],

            explicacion: pregunta.why

        });

        feedback.innerHTML = `

            <div class="feedback incorrect">

                <strong>No pasa nada, sigue intentando.</strong>

                <p>
                    Respuesta correcta:
                    ${pregunta.a[pregunta.correct]}
                </p>

                <p>${pregunta.why}</p>

            </div>

        `;

    }

    quizCard.querySelectorAll(".quiz-option")
        .forEach((button, i) => {

            button.disabled = true;

            if (i === pregunta.correct) {

                button.classList.add("correct");

            } else if (i === selected) {

                button.classList.add("incorrect");

            }

        });

    document.getElementById("nextQuizQuestion")
        .hidden = false;

}


/* =========================================
   RESULTADOS DEL SIMULACRO
========================================= */

function renderQuizResults() {

    const total = quizQuestions.length;

    const porcentaje = total
        ? Math.round((quizScore / total) * 100)
        : 0;

    let mensaje = "";

    if (porcentaje >= 90) {

        mensaje = "¡Estoy muy orgulloso de ti, mi futura doctora!";

    } else if (porcentaje >= 70) {

        mensaje = "¡Vas excelente, amor! Sigue así.";

    } else if (porcentaje >= 50) {

        mensaje = "Cada día estás más cerca de tu meta.";

    } else {

        mensaje = "Con calma, amor. Un pasito a la vez.";

    }

    quizCard.innerHTML = `

        <div class="quiz-results">

            <h2>¡Simulacro completado! </h2>

            <div class="result-score">
                ${porcentaje}%
            </div>

            <h3>${mensaje}</h3>

            <div class="result-details">

                <p>Preguntas: ${total}</p>

                <p>Correctas: ${quizScore}</p>

                <p>Incorrectas: ${total - quizScore}</p>

            </div>

            <button
                id="repeatQuiz"
                class="btn primary"
            >
                Realizar otro simulacro
            </button>

            <button
                id="reviewMistakes"
                class="btn secondary"
                ${quizMistakes.length === 0 ? "disabled" : ""}
            >
                Revisar errores
            </button>

            <div id="mistakesArea"></div>

        </div>

    `;

    document.getElementById("repeatQuiz")
        .addEventListener("click", startQuiz);

    document.getElementById("reviewMistakes")
        .addEventListener("click", renderMistakes);

}


/* =========================================
   REVISAR RESPUESTAS INCORRECTAS
========================================= */

function renderMistakes() {

    const area = document.getElementById("mistakesArea");

    area.innerHTML = quizMistakes.map((error, i) => `

        <article class="question-card">

            <h3>${i + 1}. ${error.pregunta}</h3>

            <p>Tu respuesta: ${error.seleccionada}</p>

            <p>Respuesta correcta: ${error.correcta}</p>

            <p>${error.explicacion}</p>

        </article>

    `).join("");

}


/* =========================================
   BOTÓN INICIAR SIMULACRO
========================================= */

document.getElementById("startQuiz")
    ?.addEventListener("click", startQuiz);
/* =========================================
   CORRECCIONES ADICIONALES DE MATEMÁTICAS
========================================= */

const ajustesMatematicas = {

    58: "Respuesta: Ancho ≈ 5.64 m y largo ≈ 10.64 m.",

    59: "Respuesta: Ancho ≈ 7.54 m y largo ≈ 9.54 m.",

    61: "Respuesta: Entre 165 y 175 cm, suponiendo una distribución normal.",

    62: "Respuesta: Entre 76 y 84 puntos, suponiendo una distribución normal.",

    63: "Respuesta: Entre 67 y 73 kg, suponiendo una distribución normal.",

    64: "Respuesta: Entre 52 y 68 minutos, suponiendo una distribución normal.",

    65: "Respuesta: Entre 110 y 130 mmHg, suponiendo una distribución normal."

};

preguntas.forEach(item => {

    if (
        item.materia === "Matemáticas" &&
        ajustesMatematicas[item.n]
    ) {
        item.r = ajustesMatematicas[item.n];
    }

});


/* =========================================
   LIMPIAR RESPUESTAS
========================================= */

function limpiarRespuesta(respuesta) {

    return String(respuesta)
        .replace(/^Respuesta\s*:\s*/i, "")
        .trim();

}


/* =========================================
   VALIDAR PREGUNTAS
========================================= */

function preguntaValida(pregunta) {

    if (!pregunta.p || !pregunta.r) {
        return false;
    }

    const respuesta = normalizarTexto(pregunta.r);

    const frasesInvalidas = [

        "no permite determinar",

        "datos insuficientes",

        "informacion insuficiente",

        "sin respuesta",

        "no se puede determinar"

    ];

    return !frasesInvalidas.some(
        frase => respuesta.includes(frase)
    );

}


/* =========================================
   GENERAR OPCIONES DE MATEMÁTICAS
========================================= */

function generarOpcionesMatematicas(respuesta) {

    const texto = limpiarRespuesta(respuesta);

    const coincidencia = texto.match(
        /^([+-]?\d+(?:,\d{3})*(?:\.\d+)?)$/
    );

    if (!coincidencia) {
        return [];
    }

    const numero = Number(
        coincidencia[1].replace(/,/g, "")
    );

    if (!Number.isFinite(numero)) {
        return [];
    }

    const diferencia = Math.max(
        1,
        Math.round(Math.abs(numero) * 0.15)
    );

    const candidatos = [

        numero + diferencia,

        numero - diferencia,

        numero + diferencia * 2,

        numero - diferencia * 2,

        numero + 1,

        numero - 1,

        numero * 2

    ];

    return shuffle(
        [...new Set(candidatos)]
            .filter(valor =>
                valor !== numero &&
                valor >= 0
            )
            .map(String)
    ).slice(0, 3);

}


/* =========================================
   GENERAR OPCIONES POR MATERIA
========================================= */

function generarOpcionesMateria(pregunta) {

    const correcta = limpiarRespuesta(pregunta.r);

    const candidatas = preguntas.filter(item =>

        item.materia === pregunta.materia &&

        item.p !== pregunta.p &&

        preguntaValida(item)

    );

    const respuestas = candidatas.map(
        item => limpiarRespuesta(item.r)
    );

    const unicas = [...new Set(respuestas)];

    return shuffle(

        unicas.filter(respuesta =>

            normalizarTexto(respuesta) !==
            normalizarTexto(correcta)

        )

    ).slice(0, 3);

}


/* =========================================
   EVITAR PREGUNTAS DUPLICADAS
========================================= */

const preguntasRegistradas = new Set(

    quizPool.map(item =>

        normalizarTexto(item.q)

    )

);


/* =========================================
   INCORPORAR TODAS LAS MATERIAS
========================================= */

preguntas.forEach(pregunta => {

    if (!preguntaValida(pregunta)) {
        return;
    }

    const identificador = normalizarTexto(
        pregunta.p
    );

    if (preguntasRegistradas.has(identificador)) {
        return;
    }

    const correcta = limpiarRespuesta(
        pregunta.r
    );

    let incorrectas = [];

    if (pregunta.materia === "Matemáticas") {

        incorrectas = generarOpcionesMatematicas(
            correcta
        );

    }

    if (incorrectas.length < 3) {

        incorrectas = generarOpcionesMateria(
            pregunta
        );

    }

    if (incorrectas.length < 3) {
        return;
    }

    const opciones = shuffle([

        correcta,

        ...incorrectas

    ]);

    addQuiz(

        pregunta.materia,

        pregunta.p,

        opciones,

        opciones.indexOf(correcta),

        pregunta.r

    );

    preguntasRegistradas.add(identificador);

});


/* =========================================
   AGRUPAR PREGUNTAS DEL SIMULACRO
========================================= */

function agruparMateria(materia) {

    const nombre = normalizarTexto(materia);

    if (

        nombre.includes("quimic") ||

        nombre.includes("formula") ||

        nombre.includes("elemento")

    ) {

        return "Química";

    }

    if (

        nombre.includes("biologia") ||

        nombre.includes("fisica") ||

        nombre.includes("naturales")

    ) {

        return "Ciencias Naturales";

    }

    if (

        nombre.includes("social") ||

        nombre.includes("historia") ||

        nombre.includes("honduras") ||

        nombre.includes("civic") ||

        nombre.includes("fecha")

    ) {

        return "Ciencias Sociales";

    }

    if (

        nombre.includes("espanol") ||

        nombre.includes("verbal") ||

        nombre.includes("lectura")

    ) {

        return "Español";

    }

    if (nombre.includes("matemat")) {

        return "Matemáticas";

    }

    return materia;

}


/* =========================================
   SIMULACRO EQUILIBRADO
========================================= */

function seleccionarPreguntasEquilibradas(cantidad) {

    const grupos = {};

    quizPool.forEach(pregunta => {

        const materia = agruparMateria(
            pregunta.materia
        );

        if (!grupos[materia]) {

            grupos[materia] = [];

        }

        grupos[materia].push(pregunta);

    });

    Object.keys(grupos).forEach(materia => {

        grupos[materia] = shuffle(
            grupos[materia]
        );

    });

    const seleccionadas = [];

    const limite = Math.min(
        cantidad,
        quizPool.length
    );

    while (seleccionadas.length < limite) {

        const disponibles = shuffle(

            Object.keys(grupos).filter(
                materia => grupos[materia].length > 0
            )

        );

        if (disponibles.length === 0) {
            break;
        }

        for (const materia of disponibles) {

            if (seleccionadas.length >= limite) {
                break;
            }

            seleccionadas.push(

                grupos[materia].shift()

            );

        }

    }

    return shuffle(seleccionadas);

}


/* =========================================
   MEZCLAR OPCIONES EN CADA SIMULACRO
========================================= */

function prepararPreguntaQuiz(pregunta) {

    const respuestaCorrecta =
        pregunta.a[pregunta.correct];

    const opciones = shuffle(pregunta.a);

    return {

        ...pregunta,

        a: opciones,

        correct: opciones.indexOf(
            respuestaCorrecta
        )

    };

}


/* =========================================
   ACTUALIZAR INICIO DEL SIMULACRO
========================================= */

startQuiz = function () {

    const valor = quizCount?.value || "10";

    const cantidad = valor === "all"

        ? quizPool.length

        : Number(valor);

    if (

        !Number.isFinite(cantidad) ||

        cantidad <= 0

    ) {

        return;

    }

    quizQuestions = seleccionarPreguntasEquilibradas(
        cantidad
    ).map(prepararPreguntaQuiz);

    quizIndex = 0;

    quizScore = 0;

    quizAnswered = false;

    quizMistakes = [];

    renderQuizQuestion();

};


/* =========================================
   ACTUALIZAR BOTÓN DEL SIMULACRO
========================================= */

const botonAnteriorQuiz =
    document.getElementById("startQuiz");

if (botonAnteriorQuiz) {

    const botonNuevoQuiz =
        botonAnteriorQuiz.cloneNode(true);

    botonAnteriorQuiz.replaceWith(
        botonNuevoQuiz
    );

    botonNuevoQuiz.addEventListener(
        "click",
        startQuiz
    );

}


/* =========================================
   ACTUALIZAR CANTIDAD DE PREGUNTAS
========================================= */

if (quizCount) {

    const opcionTodas = Array.from(
        quizCount.options
    ).find(opcion => opcion.value === "all");

    if (opcionTodas) {

        opcionTodas.textContent =
            `Todas (${quizPool.length} preguntas)`;

    }

}


/* =========================================
   ACTUALIZAR ESTADÍSTICAS GENERALES
========================================= */

function actualizarEstadisticas() {

    const estadisticas = {

        totalQuestions: preguntas.length,

        totalSubjects: materias.length,

        totalElements: elementos.length,

        totalQuizQuestions: quizPool.length

    };

    Object.entries(estadisticas).forEach(

        ([id, valor]) => {

            const elemento =
                document.getElementById(id);

            if (elemento) {

                elemento.textContent = valor;

            }

        }

    );

}


/* =========================================
   BANCO COMPARTIDO CON ERICA'S KITCHEN
========================================= */

window.quizPool = quizPool;

window.shuffle = shuffle;


/* =========================================
   INICIALIZACIÓN FINAL
========================================= */

actualizarEstadisticas();

renderSubjects();

if (materiaActual) {

    renderQuestions(materiaActual);

}

renderElements();


/* =========================================
   INFORMACIÓN DE DEPURACIÓN
========================================= */

console.log("PHUMA UNAH - Sistema cargado");

console.log(
    "Preguntas de estudio:",
    preguntas.length
);

console.log(
    "Preguntas de simulacro:",
    quizPool.length
);

console.log(
    "Materias disponibles:",
    materias
);

console.log(
    "Elementos químicos:",
    elementos.length
);
