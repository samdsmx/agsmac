// Genera includes/data/historia.json combinando:
//  - Hitos manuales (fundación, WOSM, jamborees, in memoriam).
//  - Hitos automáticos "Memorabilia anual" por cada año con agenda y/o cinta.
const fs = require('fs');
const path = require('path');

const IMG_DIR = path.join(__dirname, '..', 'images', 'historia');
const OUT     = path.join(__dirname, '..', 'includes', 'data', 'historia.json');

// 1) Detectar archivos disponibles por año
const files = fs.readdirSync(IMG_DIR);
const byYear = {}; // { 2009: { agenda: 'images/historia/...', cinta: '...' } }
files.forEach(f => {
    let m = f.match(/^(\d{4})-(agenda|cinta)\.(jpg|png)$/);
    if (!m) return;
    const [, y, kind, ext] = m;
    byYear[y] = byYear[y] || {};
    byYear[y][kind] = `images/historia/${f}`;
});

// 2) Hitos manuales (eventos institucionales / importantes)
const manualHitos = [
    {
        id: 'fundacion-2006',
        fecha: '2006',
        anio: 2006,
        destacado: true,
        categoria: 'institucional',
        titulo: 'Constitución como Asociación Civil',
        resumen: 'AGSMAC se constituye formalmente como la Asociación de Grupos de Scouts de México, A.C.',
        descripcion: '<p>El <strong>10 de noviembre del 2006</strong> se firma el acta constitutiva que da vida a la <strong>Asociación de Grupos de Scouts de México, A.C.</strong>, con el objeto de coadyuvar en la formación del carácter de niñ@s y jóvenes conforme a los lineamientos del movimiento scout fundado por <strong>Lord Robert Stephenson Smyth Baden-Powell</strong>.</p><p>Varios Grupos Scout empezaron los trabajos para la formacion de la asociacion desde principios del mismo año.</p>',
        imagenes: [
            { src: 'images/historia/1994-origenes.jpg', alt: 'Jefes de Grupo' },
            { src: 'images/historia/1986-origenes.jpg', alt: 'Notaria 96' }
        ],
        enlaces: [
            { tipo: 'pdf',     label: 'Acta Constitutiva (PDF)',                  url: 'documentos/historia/ActaConstitutiva.pdf' },
            { tipo: 'externo', label: 'El Universal — Cobertura de la fundación', url: 'https://archivo.eluniversal.com.mx/ciudad/80554.html' }
        ]
    },
    {
        id: 'wosm-2013',
        fecha: '2013-08-08',
        anio: 2013,
        destacado: true,
        categoria: 'institucional',
        titulo: 'Reconocimiento por WOSM (WOIS)',
        resumen: 'AGSMAC es reconocida como miembro de la Organizacion Mundial de Scouts Independientes (WOIS).',
        descripcion: '<p>El <strong>8 de agosto de 2013</strong> AGSMAC obtiene su reconocimiento dentro de la <em>WOIS</em> como miembro pleno, marcando un paso clave en la proyección internacional de la Asociación.</p>',
        imagenes: [
            { src: 'images/historia/2013-escudo-ttt.jpg', alt: 'Escudo del Treinta y Tres (TTT), 2013' }
        ],
        enlaces: [
            { tipo: 'pdf', label: 'Certificado WOIS (PDF)',      url: 'documentos/historia/Certificado_WOIS_2013.pdf' },
        ]
    },
    {
        id: 'TTT-2013',
        fecha: '2013-11-15',
        anio: 2013,
        destacado: true,
        categoria: 'institucional',
        titulo: '3er TTT Mundial (WOIS)',
        resumen: 'AGSMAC es sede del 3er TTT de la WOIS.',
        descripcion: '<p>Del <strong>15 al 18 de noviembre de 2013</strong> AGSMAC es sede del 3er TTT (Training to The Team).</p>',
        imagenes: [
            { src: 'images/historia/2013-escudo-ttt.jpg', alt: 'Escudo del curso' }
        ],
        enlaces: []
    },
    {
        id: 'jamboree-2015',
        anio: 2015,
        categoria: 'evento',
        titulo: 'I Jamboree NNacional',
        resumen: 'La AGSMAC realiza su primer Jamboree Nacional',
        descripcion: '<p>[Completar: número de jóvenes y adultos que conformaron la delegación, anécdotas, logros.]</p>',
        imagenes: [
            { src: 'images/historia/2015-jamboree.jpg', alt: 'Escudo del Jamboree Nacional 2015' }
        ],
        enlaces: [
            { tipo: 'pdf', label: 'Formulario de registro de delegación (PDF)', url: 'documentos/historia/Registro-delegacion.pdf' }
        ]
    },
    {
        id: 'campamento-2016',
        anio: 2016,
        categoria: 'evento',
        titulo: 'Campamento Nacional de Tropas Scouts',
        resumen: 'Encuentro nacional de tropas AGSMAC.',
        descripcion: '<p>[Completar: sede, fecha exacta, número de participantes y temática del campamento.]</p>',
        imagenes: [
            { src: 'images/historia/2016-campamento.jpg', alt: 'Campamento Scout AGSMAC 2016' }
        ],
        enlaces: []
    },
    {
        id: 'jamboree-2019',
        anio: 2019,
        categoria: 'evento',
        titulo: 'II Jamboree Nacional ',
        resumen: 'Realización del II Jamboree Nacional',
        descripcion: '<p>[Completar: integrantes, experiencias, contingente mexicano.]</p>',
        imagenes: [
            { src: 'images/historia/2019-jamboree.jpg', alt: 'Jamboree Nacional 2019' }
        ],
        enlaces: []
    },
    {
        id: 'pandemia-2020',
        anio: 2020,
        categoria: 'institucional',
        titulo: 'Pandemia COVID-19',
        resumen: 'Impacto de la pandemia en las actividades de AGSMAC.',
        descripcion: '<p>[Completar: medidas adoptadas, actividades virtuales, apoyo a la comunidad.]</p>',
        imagenes: [],
        enlaces: [
            { tipo: 'pdf', label: 'Carta AGSMAC al mundo (PDF)', url: 'documentos/historia/CartaAGSMAC-mundo.pdf' }

        ]
    },
    {
        id: 'memoriam-lucas-negro-salon-136',
        anio: 2014,
        fecha: '2014-08',
        categoria: 'memoriam',
        titulo: 'En memoria de Lucas Negro Salon',
        resumen: 'Recordamos al presbítero Lucas Negro Salon, capellán del Grupo 136 «Santa Rosa de Lima».',
        descripcion: '<p>Impulsó el escultismo en la comunidad y acompañó la formación y el crecimiento del grupo. Conservamos con gratitud el recuerdo de su apoyo y la frase que nos dejó:</p><p>Cada vez mejor.</p>',
        persona: {
            nombre: 'Lucas Negro Salon',
            rol: 'Presbítero y capellán',
            grupo: 'Grupo 136 «Santa Rosa de Lima»'
        },
        imagenes: [
            { src: 'images/Obituario/Lucas_136_082014.png', alt: 'Homenaje en memoria del presbítero Lucas Negro Salon, 1925–2014' }
        ],
        enlaces: []
    },
    {
        id: 'memoriam-jose-antonio-sagredo',
        anio: 2015,
        fecha: '2015-04',
        categoria: 'memoriam',
        titulo: 'En memoria de José Antonio Sagredo López del Castillo',
        resumen: 'Promotor del gacelismo en México y Comisionado de Manuales y Publicaciones de AGSMAC.',
        descripcion: '<p>Promovió el gacelismo en México y, a través de Foresta Andi, contribuyó a dar continuidad a la ambientación de las gacelas en la Asociación. Compartió también ese conocimiento a través del curso «Tabita».</p><p>¡Por siempre, gracias!</p>',
        persona: {
            nombre: 'José Antonio Sagredo López del Castillo',
            anios: '1961–2015',
            rol: 'Comisionado de Manuales y Publicaciones de AGSMAC'
        },
        imagenes: [
            { src: 'images/Obituario/Sagredo_Nac_042015.png', alt: 'Homenaje en memoria de José Antonio Sagredo López del Castillo, 1961–2015' }
        ],
        enlaces: []
    },
    {
        id: 'memoriam-arturo-rivas-minero-3',
        anio: 2018,
        fecha: '2018-08',
        categoria: 'memoriam',
        titulo: 'En memoria de Arturo Rivas Minero',
        resumen: 'Recordamos a Arturo Rivas Minero, Jefe de Manada de Lobatos del Grupo 3 de Veracruz.',
        descripcion: '<p>Acompañamos con cariño a su familia y a su manada, y conservamos su recuerdo como parte de nuestra historia scout.</p><p>Que nuestro gran clamor se eleve en uno solo: ¡Buena caza!</p>',
        persona: {
            nombre: 'Arturo Rivas Minero',
            anios: '1951–2018',
            rol: 'Jefe de Manada de Lobatos',
            grupo: 'Grupo 3 · Veracruz'
        },
        imagenes: [
            { src: 'images/Obituario/Arturo_3_082018.png', alt: 'Homenaje en memoria de Arturo Rivas Minero, 1951–2018' }
        ],
        enlaces: []
    },
    {
        id: 'memoriam-pascual-luciano-labastida-136',
        anio: 2022,
        fecha: '2022-08',
        categoria: 'memoriam',
        titulo: 'En memoria de Pascual Luciano Labastida Pimentel',
        resumen: 'Rover, scouter y dirigente del Grupo 136; fundador y Comisionado de Programa de AGSMAC.',
        descripcion: '<p>Impulsó la formación de la Asociación y contribuyó a establecer sus bases. Trabajó en el grupo y en AGSMAC para que las actividades se desarrollaran con una correcta aplicación del programa scout.</p><p>Con cariño y respeto, siempre te recordaremos. ¡Siempre listos para servir!</p>',
        persona: {
            nombre: 'Pascual Luciano Labastida Pimentel',
            rol: 'Fundador, Comisionado de Programa y Jefe de Clan de Rovers',
            grupo: 'Gpo 136 «Santa Rosa de Lima»'
        },
        imagenes: [
            { src: 'images/Obituario/Luciano_136_082022.JPG', alt: 'Homenaje en memoria de Pascual Luciano Labastida Pimentel, 1953–2022' }
        ],
        enlaces: []
    },
    {
        id: 'memoriam-federico-hipolito-labastida-136',
        anio: 2024,
        fecha: '2024-09',
        categoria: 'memoriam',
        titulo: 'En memoria de Federico Hipólito Labastida Pimentel',
        resumen: 'Jefe del Grupo 136; fundador y Comisionado de Adiestramiento de AGSMAC.',
        descripcion: '<p>Dirigió cursos de inducción, adiestramiento integral y formación continua, impulsando la preparación de scouters y dirigentes de toda la Asociación.</p><p>Gracias, Polo, por el conocimiento compartido y por el legado que permanece en generaciones de scouts.</p>',
        persona: {
            nombre: 'Federico Hipólito Labastida Pimentel',
            rol: 'Fundador, Comisionado de Adiestramiento y Jefe de Grupo',
            grupo: 'Gpo 136 «Santa Rosa de Lima»'
        },
        imagenes: [
            { src: 'images/Obituario/Polo_136_092024.JPG', alt: 'Homenaje en memoria de Federico Hipólito Labastida Pimentel, «Polo», 1955–2024' }
        ],
        enlaces: []
    },
    {
        id: 'memoriam-lidia-pena-cruz-133',
        anio: 2026,
        fecha: '2026-03',
        categoria: 'memoriam',
        titulo: 'En memoria de Lidia Peña Cruz',
        resumen: 'Jefa de la Colonia de Castores del Grupo 133 y fundadora de AGSMAC.',
        descripcion: '<p>Honramos su memoria y acompañamos con cariño a su familia y a quienes compartieron con ella el camino scout.</p><p>Gracias por sembrar sonrisas, valores y recuerdos inolvidables en múltiples generaciones de niñas y niños.</p>',
        persona: {
            nombre: 'Lidia Peña Cruz',
            rol: 'Miembro fundador y Jefa de Colonia de Castores',
            grupo: 'Gpo 133 «Mario Rivera Infante»'
        },
        imagenes: [
            { src: 'images/Obituario/Lidia_133_0326.JPG', alt: 'Homenaje en memoria de Lidia Peña Cruz, 1953–2026' }
        ],
        enlaces: []
    },
    {
        id: 'memoriam-lizbeth-133',
        anio: 2026,
        fecha: '2026-11',
        categoria: 'memoriam',
        titulo: 'En memoria de Lizbeth Ortega Aldana',
        resumen: 'Nos unimos en oración con la familia Ortega Aldana y el Grupo 133.',
        descripcion: '<p>Acompañamos en oración a la familia Ortega Aldana y al Grupo 133 ante la partida de la jefa Liz al campo del reposo y de la dicha.</p><p>Vivió el escultismo como gacela, muchacha de tropa y precursora. Gracias, Lizbeth: dejaste este mundo mejor de como lo encontraste.</p>',
        persona: {
            nombre: 'Lizbeth Ortega Aldana',
            rol: 'Jefa de Tropa de Muchachas Scouts',
            grupo: 'Gpo 133 «Mario Rivera Infante»'
        },
        portada: {
            desde: '2026-12-02',
            hasta: '2027-01-01'
        },
        imagenes: [
            { src: 'images/Obituario/Liz_133_1126.jpeg', alt: 'Homenaje en memoria de Lizbeth Ortega Aldana, del Grupo 133 «Mario Rivera Infante»' }
        ],
        enlaces: []
    },
    {
        id: 'jamboree-2025',
        anio: 2025,
        categoria: 'evento',
        titulo: 'Jamboree Nacional 2025',
        resumen: 'Se realiza el III Jamboree Nacional.',
        descripcion: '<p>[Completar: sede confirmada, delegación, cronología y resultados.]</p>',
        imagenes: [
            { src: 'images/historia/2025-jamboree.jpg', alt: 'Jamboree Nacional 2025' }
        ],
        enlaces: []
    }
];

// 3) Hitos automáticos de memorabilia (todos los años con archivos disponibles)
const memorabiliaHitos = Object.keys(byYear).sort().map(y => {
    const piezas = byYear[y];
    const imagenes = [];
    if (piezas.agenda) imagenes.push({ src: piezas.agenda, alt: `Portada de la agenda AGSMAC ${y}` });
    if (piezas.cinta)  imagenes.push({ src: piezas.cinta,  alt: `Cinta de registro ${y}` });

    let titulo, resumen;
    if (piezas.agenda && piezas.cinta) {
        titulo = `Agenda y cinta de registro ${y}`;
        resumen = `Identidad gráfica anual: portada de la agenda y cinta de registro entregadas a los miembros en ${y}.`;
    } else if (piezas.agenda) {
        titulo = `Agenda anual ${y}`;
        resumen = `Portada de la agenda anual entregada a los miembros en ${y}.`;
    } else {
        titulo = `Cinta de registro ${y}`;
        resumen = `Cinta de registro distintiva del ciclo ${y}.`;
    }

    return {
        id: `memorabilia-${y}`,
        anio: Number(y),
        categoria: 'memorabilia',
        titulo,
        resumen,
        imagenes,
        enlaces: []
    };
});

// 4) Combinar y ordenar cronológicamente ASC (el JS hará el sort visual)
const hitos = [...manualHitos, ...memorabiliaHitos].sort((a, b) => {
    if (a.anio !== b.anio) return a.anio - b.anio;
    // Dentro del mismo año: eventos antes de memorabilia
    const orderCat = { institucional: 0, evento: 1, publicacion: 2, memoriam: 3, memorabilia: 4 };
    return (orderCat[a.categoria] || 9) - (orderCat[b.categoria] || 9);
});

const output = {
    _comment_1: 'Línea del tiempo de AGSMAC — historia, hitos y memoria.',
    _comment_2: 'Fuente: appsScriptUrl (opcional, futuro) → fallback inline "hitos".',
    _comment_3: 'Patrón cascada igual que cumpleanos.json / cuadro-de-adelanto.json.',
    _comment_4: "Categorías: 'institucional' | 'evento' | 'memorabilia' | 'publicacion' | 'memoriam'.",
    _comment_5: 'Los hitos de memorabilia se generan con scripts/generar-historia-json.js a partir de images/historia/<año>-{agenda,cinta}.{jpg,png}.',
    appsScriptUrl: '',
    hitos
};

fs.writeFileSync(OUT, JSON.stringify(output, null, 2) + '\n', 'utf8');
console.log(`Generados ${hitos.length} hitos (${manualHitos.length} manuales + ${memorabiliaHitos.length} memorabilia)`);
