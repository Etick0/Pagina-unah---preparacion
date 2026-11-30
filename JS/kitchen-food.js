/* =========================================
   ERICA'S KITCHEN - ALIMENTOS SVG
========================================= */

window.KitchenFood = (() => {

    const foods = {

        pancakes: ['Panqueques', 3],
        coffee: ['Café', 3],
        strawberry: ['Fresas', 0],
        croissant: ['Croissant', 3],
        waffle: ['Waffles', 3],

        burger: ['Hamburguesa', 3],
        fries: ['Papas fritas', 3],
        soda: ['Refresco', 0],
        nuggets: ['Nuggets', 3],
        rings: ['Aros de cebolla', 3],

        hawaiian: ['Pizza hawaiana', 3],
        pepperoni: ['Pizza pepperoni', 3],
        margarita: ['Pizza margarita', 3],
        garlic: ['Pan de ajo', 3],

        cupcake: ['Cupcake', 3],
        donut: ['Dona', 3],
        cake: ['Pastel', 3],
        milk: ['Leche', 0],
        cookie: ['Galletas', 3],

        sushi: ['Sushi', 3],
        pasta: ['Pasta', 3],
        salad: ['Ensalada', 0],
        soup: ['Sopa', 3],
        salmon: ['Salmón', 3],
        juice: ['Jugo', 0]

    };

    const worlds = [

        ['Cafetería', 'coffee', 0,
            ['pancakes', 'coffee', 'strawberry',
             'croissant', 'waffle']],

        ['Hamburguesería', 'burger', 10,
            ['burger', 'fries', 'soda',
             'nuggets', 'rings']],

        ['Pizzería', 'hawaiian', 25,
            ['hawaiian', 'pepperoni', 'margarita',
             'garlic', 'soda']],

        ['Pastelería', 'cupcake', 50,
            ['cupcake', 'donut', 'cake',
             'milk', 'cookie']],

        ['Gourmet', 'sushi', 100,
            ['sushi', 'pasta', 'salad',
             'soup', 'salmon', 'juice']]

    ];

    const repeat = (n, fn) =>
        Array.from({ length: n }, (_, i) => fn(i)).join('');

    const ellipse = (x, y, rx, ry, color) =>
        `<ellipse cx="${x}" cy="${y}"
            rx="${rx}" ry="${ry}" fill="${color}"/>`;

    const rect = (x, y, w, h, r, color) =>
        `<rect x="${x}" y="${y}" width="${w}"
            height="${h}" rx="${r}" fill="${color}"/>`;

    const circle = (x, y, r, color) =>
        `<circle cx="${x}" cy="${y}" r="${r}"
            fill="${color}"/>`;

    const path = (d, color) =>
        `<path d="${d}" fill="${color}"/>`;

    const plate = `
        ${ellipse(70, 103, 60, 16, '#d8c8ba')}
        ${ellipse(70, 98, 60, 17, '#fffaf4')}
        ${ellipse(70, 98, 48, 12, '#eee5dc')}
    `;

    function pizza(type) {

        const toppings = repeat(9, i => {

            const a = i * 2.399;
            const r = 12 + (i % 3) * 12;
            const x = 70 + Math.cos(a) * r;
            const y = 59 + Math.sin(a) * r * .8;

            if (type === 'hawaiian') {

                return `
                    ${rect(x - 7, y - 5, 14, 10, 2, '#d98b85')}
                    ${path(
                        `M${x + 3} ${y - 9} l10 -2 3 9 -10 4Z`,
                        '#ffe66d'
                    )}
                `;

            }

            if (type === 'pepperoni') {

                return `
                    ${circle(x, y, 8, '#b94435')}
                    ${circle(x - 2, y - 2, 2, '#e69a78')}
                    ${circle(x + 3, y + 2, 1.5, '#e69a78')}
                `;

            }

            return `
                ${ellipse(x, y, 8, 6, '#fff5df')}
                ${ellipse(x + 7, y - 5, 7, 3, '#558b45')}
            `;

        });

        return `
            ${ellipse(70, 69, 64, 50, '#dfd4ca')}
            ${ellipse(70, 65, 57, 47, '#a76b35')}
            ${ellipse(70, 59, 57, 47, '#dda05a')}
            ${ellipse(70, 59, 48, 38, '#bc4930')}
            ${ellipse(70, 59, 44, 35, '#f5d47d')}
            ${toppings}
        `;

    }

    function draw(id) {

        let art = '';

        switch (id) {

            case 'burger':

                art = `
                    ${ellipse(70, 106, 52, 8, '#d8c5b4')}
                    ${ellipse(70, 94, 49, 16, '#b87530')}
                    ${ellipse(70, 87, 49, 14, '#eab86b')}

                    ${path(
                        'M22 79Q30 65 45 77T75 76T105 75L120 82L112 91L91 84L71 93L51 84L27 90Z',
                        '#76a044'
                    )}

                    ${rect(22, 65, 96, 18, 9, '#704027')}

                    ${path(
                        'M25 64H115L91 84L64 73L41 80Z',
                        '#f6c54a'
                    )}

                    ${rect(27, 54, 86, 12, 6, '#c74732')}

                    ${path(
                        'M20 53Q20 13 70 13Q120 13 120 53Q70 66 20 53Z',
                        '#d99443'
                    )}

                    <path d="M28 43Q42 17 76 21Q102 23 110 39"
                        fill="none" stroke="#f1bd75"
                        stroke-width="7" stroke-linecap="round"/>

                    ${repeat(12, i =>
                        ellipse(
                            36 + (i % 6) * 13,
                            29 + Math.floor(i / 6) * 15,
                            3, 1.5, '#fff0c5'
                        )
                    )}
                `;

                break;

            case 'hawaiian':
            case 'pepperoni':
            case 'margarita':

                art = pizza(id);
                break;

            case 'sushi':

                art = `
                    ${rect(5, 20, 130, 92, 15, '#c5b4a5')}
                    ${rect(5, 15, 130, 92, 15, '#eee6df')}

                    ${repeat(4, i => {

                        const x = 40 + (i % 2) * 53;
                        const y = 40 + Math.floor(i / 2) * 43;

                        return `
                            ${rect(x - 21, y - 3, 42, 20, 8, '#263e36')}
                            ${ellipse(x, y - 3, 21, 16, '#344b40')}
                            ${ellipse(x, y - 3, 17, 13, '#fff8e8')}
                            ${ellipse(x - 3, y - 3, 8, 7, '#ef906d')}
                            ${rect(x + 4, y - 9, 7, 12, 2, '#89ae56')}

                            <path d="M${x - 9} ${y - 5}l10 4
                                     M${x - 7} ${y - 9}l10 4"
                                stroke="#ffd0b3" stroke-width="2"/>

                            ${repeat(7, j =>
                                ellipse(
                                    x + Math.cos(j) * 13,
                                    y - 3 + Math.sin(j) * 9,
                                    2, 1, '#ded8c8'
                                )
                            )}
                        `;

                    })}
                `;

                break;

            case 'pancakes':

                art = `
                    ${plate}

                    ${repeat(3, i => `
                        ${ellipse(70, 88 - i * 12, 45, 16, '#b87b3e')}
                        ${ellipse(70, 83 - i * 12, 45, 15, '#e9bb72')}
                    `)}

                    ${path(
                        'M40 51Q70 32 98 51L103 66Q92 74 88 60L77 61L74 78Q67 82 65 65L52 61L49 72Q42 74 43 59Z',
                        '#a56328'
                    )}

                    ${rect(59, 42, 25, 14, 4, '#ffe48d')}
                `;

                break;

            case 'coffee':

                art = `
                    ${plate}

                    <path d="M98 42Q133 35 128 65Q125 87 99 83"
                        fill="none" stroke="#d6b9a7"
                        stroke-width="10"/>

                    ${path(
                        'M26 39L34 91Q66 114 98 91L106 39Z',
                        '#e6d1bf'
                    )}

                    ${ellipse(66, 39, 40, 19, '#f4e5d7')}
                    ${ellipse(66, 39, 34, 15, '#88522f')}
                    ${ellipse(66, 39, 29, 12, '#c48a55')}

                    ${path(
                        'M66 48Q36 32 53 31Q63 30 66 37Q79 23 86 34Q92 41 66 48Z',
                        '#fff0d7'
                    )}
                `;

                break;

            case 'cupcake':

                art = `
                    ${ellipse(70, 106, 48, 11, '#ded0c4')}

                    ${path(
                        'M34 54L43 101Q70 114 97 101L106 54Z',
                        '#d992a7'
                    )}

                    ${repeat(5, i => `
                        <path d="M${46 + i * 12} 64
                            L${53 + i * 8} 100"
                            stroke="#b46e89" stroke-width="3"/>
                    `)}

                    ${path(
                        'M29 57Q18 44 43 37Q30 25 57 22Q46 10 72 6Q93 13 86 23Q110 26 99 38Q125 48 108 60Q70 78 29 57Z',
                        '#e99db6'
                    )}

                    <path d="M36 49Q70 62 103 48
                             M47 33Q70 43 94 33"
                        fill="none" stroke="#f8c7d6"
                        stroke-width="5" stroke-linecap="round"/>

                    ${circle(72, 9, 9, '#b94050')}
                `;

                break;

            case 'fries':

                art = `
                    ${repeat(9, i => `
                        <rect x="${28 + i * 9}"
                            y="${14 + (i % 3) * 9}"
                            width="10" height="70" rx="3"
                            fill="${i % 2 ? '#edb84d' : '#f9d776'}"
                            transform="rotate(${i * 4 - 16} 70 80)"/>
                    `)}

                    ${path(
                        'M25 59Q70 76 115 59L101 110H39Z',
                        '#c9514c'
                    )}

                    ${circle(70, 86, 13, '#f6d28b')}
                `;

                break;

            case 'strawberry':

                art = plate + repeat(3, i => {

                    const x = 38 + i * 32;
                    const y = i === 1 ? 35 : 50;

                    return `
                        <g transform="translate(${x},${y})">

                            ${path(
                                'M-20 0Q0 -18 20 0Q27 18 0 43Q-27 18 -20 0Z',
                                '#d84d55'
                            )}

                            ${path(
                                'M-19 -3L-6 -13L0 -5L10 -15L20 -3L0 4Z',
                                '#56894b'
                            )}

                            ${repeat(8, j =>
                                ellipse(
                                    -12 + (j % 3) * 10,
                                    7 + Math.floor(j / 3) * 10,
                                    1.5, 2.5, '#ffe4a3'
                                )
                            )}

                        </g>
                    `;

                });

                break;

            case 'croissant':
            case 'garlic':

                art = `
                    ${plate}

                    ${path(
                        'M14 89Q9 30 70 22Q131 30 126 89L100 72Q70 43 40 72Z',
                        '#bd7938'
                    )}

                    ${path(
                        'M23 76Q28 29 70 27Q112 29 117 76L94 61Q70 43 46 61Z',
                        '#e8b568'
                    )}

                    ${repeat(5, i => `
                        <path d="M${36 + i * 17} ${37 + Math.abs(2 - i) * 7}
                            l-3 24"
                            stroke="#bd7938" stroke-width="5"
                            stroke-linecap="round"/>
                    `)}

                    ${id === 'garlic' ? repeat(8, i =>
                        ellipse(
                            35 + i * 10, 45 + (i % 3) * 7,
                            3, 2, '#688d46'
                        )
                    ) : ''}
                `;

                break;

            case 'waffle':

                art = `
                    ${plate}
                    ${rect(24, 22, 92, 78, 15, '#b77a39')}
                    ${rect(24, 17, 92, 78, 15, '#e6b36b')}

                    ${repeat(20, i =>
                        rect(
                            32 + (i % 5) * 16,
                            25 + Math.floor(i / 5) * 16,
                            11, 11, 2, '#b77a39'
                        )
                    )}

                    ${rect(58, 43, 25, 15, 3, '#ffe69b')}
                `;

                break;

            case 'soda':
            case 'milk':
            case 'juice':

                const drinkColor = {
                    soda: '#784b35',
                    milk: '#fff8e9',
                    juice: '#efa846'
                }[id];

                art = `
                    ${ellipse(70, 109, 35, 7, '#ded0c4')}

                    ${path(
                        'M35 27L43 106Q70 116 97 106L105 27Z',
                        '#dce8e7'
                    )}

                    ${path(
                        'M40 38L48 102Q70 109 92 102L100 38Z',
                        drinkColor
                    )}

                    ${ellipse(70, 38, 30, 9, drinkColor)}
                    ${ellipse(70, 27, 35, 10, '#e7f0ef')}

                    <path d="M79 48L88 10L107 5"
                        fill="none" stroke="#d17c94"
                        stroke-width="6" stroke-linecap="round"/>

                    <path d="M44 43L51 91"
                        stroke="white" opacity=".5"
                        stroke-width="5" stroke-linecap="round"/>
                `;

                break;

            case 'nuggets':

                art = plate + repeat(5, i => {

                    const x = 32 + (i % 3) * 35;
                    const y = 42 + Math.floor(i / 3) * 36;

                    return `
                        ${ellipse(x, y + 5, 18, 15, '#b77934')}
                        ${ellipse(x, y, 18, 15, '#e0a74e')}

                        ${repeat(7, j =>
                            circle(
                                x + Math.cos(j * 2) * 11,
                                y + Math.sin(j * 2) * 9,
                                1.5, '#b77934'
                            )
                        )}
                    `;

                });

                break;

            case 'rings':

                art = plate + repeat(4, i => `
                    <ellipse
                        cx="${40 + (i % 2) * 58}"
                        cy="${43 + Math.floor(i / 2) * 35}"
                        rx="20" ry="15"
                        fill="none"
                        stroke="#b97d37" stroke-width="12"/>

                    <ellipse
                        cx="${40 + (i % 2) * 58}"
                        cy="${40 + Math.floor(i / 2) * 35}"
                        rx="20" ry="15"
                        fill="none"
                        stroke="#e5b35e" stroke-width="9"/>
                `);

                break;

            case 'donut':

                art = `
                    ${ellipse(70, 100, 52, 9, '#ded0c4')}

                    <ellipse cx="70" cy="65" rx="43" ry="35"
                        fill="none" stroke="#b8793b"
                        stroke-width="24"/>

                    <ellipse cx="70" cy="57" rx="43" ry="35"
                        fill="none" stroke="#e6a0ba"
                        stroke-width="23"/>

                    ${repeat(18, i => {

                        const a = i * Math.PI / 9;

                        return rect(
                            70 + Math.cos(a) * 43,
                            57 + Math.sin(a) * 35,
                            6, 3, 1,
                            ['#fff3b4', '#a3d0b1', '#fff'][i % 3]
                        );

                    })}
                `;

                break;

            case 'cake':

                art = `
                    ${plate}
                    ${path('M28 50L106 33L115 95L35 108Z', '#c68c65')}
                    ${path('M30 66L109 50L111 61L32 78Z', '#f9dfce')}
                    ${path('M33 88L112 72L114 83L34 99Z', '#f9dfce')}
                    ${path('M28 50L75 15L106 33L109 48L31 65Z', '#eda5b9')}
                    ${circle(76, 28, 10, '#d94e58')}
                `;

                break;

            case 'cookie':

                art = `
                    ${ellipse(70, 103, 53, 8, '#ded0c4')}
                    ${circle(70, 61, 48, '#b98043')}
                    ${circle(70, 56, 48, '#e0b276')}

                    ${repeat(13, i => {

                        const a = i * 2.399;
                        const r = 12 + (i % 4) * 8;

                        return circle(
                            70 + Math.cos(a) * r,
                            56 + Math.sin(a) * r,
                            4 + i % 3, '#70452f'
                        );

                    })}
                `;

                break;

            case 'pasta':

                art = `
                    ${plate}
                    ${ellipse(70, 65, 48, 32, '#f1cc7d')}

                    ${repeat(15, i => `
                        <path d="M${29 + i * 5} 53
                            Q${95 - i * 2} 28 105 ${55 + i * 2}
                            Q60 105 ${32 + i * 4} 73"
                            fill="none" stroke="#d6a64e"
                            stroke-width="4" stroke-linecap="round"/>
                    `)}

                    ${ellipse(70, 55, 25, 17, '#b95138')}
                    ${ellipse(65, 50, 9, 4, '#6a9b4b')}
                    ${ellipse(79, 57, 8, 4, '#6a9b4b')}
                `;

                break;

            case 'salad':

                art = `
                    ${ellipse(70, 101, 55, 10, '#d9c9ba')}
                    ${path('M12 55Q70 82 128 55L111 96Q70 120 29 96Z', '#e2c5b2')}
                    ${ellipse(70, 55, 58, 30, '#f4e9d9')}

                    ${repeat(15, i =>
                        ellipse(
                            70 + Math.cos(i * 2.4) * (20 + i % 3 * 10),
                            53 + Math.sin(i * 2.4) * 19,
                            15, 9,
                            ['#6e9e48', '#9bc66b', '#4e803e'][i % 3]
                        )
                    )}

                    ${repeat(6, i =>
                        circle(
                            70 + Math.cos(i) * 32,
                            53 + Math.sin(i) * 17,
                            8, '#d95746'
                        )
                    )}
                `;

                break;

            case 'soup':

                art = `
                    ${ellipse(70, 107, 56, 9, '#d9c9ba')}
                    ${path('M12 48Q70 70 128 48L109 98Q70 120 31 98Z', '#d5b9a7')}
                    ${ellipse(70, 48, 58, 29, '#fff3e7')}
                    ${ellipse(70, 48, 51, 23, '#d89448')}

                    ${repeat(12, i =>
                        rect(
                            70 + Math.cos(i * 2) * 35,
                            45 + Math.sin(i * 2) * 15,
                            7, 6, 2,
                            ['#e9b66e', '#6f9b4b', '#f3d9a3'][i % 3]
                        )
                    )}
                `;

                break;

            case 'salmon':

                art = `
                    ${plate}

                    ${path(
                        'M20 62Q55 16 113 38L121 76Q65 111 20 80Z',
                        '#b86d48'
                    )}

                    ${path(
                        'M20 55Q55 10 113 32L121 69Q65 104 20 73Z',
                        '#ed9a7b'
                    )}

                    ${repeat(6, i => `
                        <path d="M${35 + i * 13} ${35 + i * 2}
                            q-10 18 4 40"
                            fill="none" stroke="#ffd1b5"
                            stroke-width="4"/>
                    `)}

                    ${ellipse(105, 88, 20, 12, '#f2cf55')}
                    ${ellipse(105, 86, 16, 9, '#ffe98c')}
                    ${ellipse(30, 92, 16, 5, '#649449')}
                `;

                break;

        }

        return `
            <svg class="k-food-art"
                viewBox="0 0 140 125"
                xmlns="http://www.w3.org/2000/svg"
                role="img"
                aria-label="${foods[id]?.[0] || 'Alimento'}">

                ${art}

            </svg>
        `;

    }

    return { foods, worlds, draw };

})();