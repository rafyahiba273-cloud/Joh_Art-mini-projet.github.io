const RING_ORIG = "assets/img-15.jpg";
const RING_BASE = "assets/img-16.jpg";
const GEM_TEX = "assets/img-17.jpg";

const STONE_IMG = {
"perle-akoya": "assets/img-18.jpg",
"perle-doree": "assets/img-19.jpg",
"perle-rose": "assets/img-20.jpg",
"perle-tahiti": "assets/img-21.jpg",
"perle-mers-du-sud": "assets/img-22.jpg",
"diamant": "assets/img-23.jpg",
"rubis": "assets/img-24.jpg",
"saphir": "assets/img-25.jpg",
"emeraude": "assets/img-26.jpg",
"amethyste": "assets/img-27.jpg",
"citrine": "assets/img-28.jpg",
"aigue-marine": "assets/img-29.jpg",
"peridot": "assets/img-30.jpg",
"tourmaline": "assets/img-31.jpg",
"grenat": "assets/img-32.jpg",
"opale": "assets/img-33.jpg",
"pierre-de-lune": "assets/img-34.jpg",
"turquoise": "assets/img-35.jpg",
"topaze": "assets/img-36.jpg",
"tanzanite": "assets/img-37.jpg",
"onyx": "assets/img-38.jpg",
"quartz-rose": "assets/img-39.jpg",
"lapis": "assets/img-40.jpg",
"oeil-de-tigre": "assets/img-41.jpg",
"agate": "assets/img-42.jpg",
"dia-bleu": "assets/img-43.jpg",
"dia-noir": "assets/img-44.jpg",
"dia-champagne": "assets/img-45.jpg",
"dia-jaune": "assets/img-46.jpg",
"dia-vert": "assets/img-47.jpg",
"dia-rose": "assets/img-48.jpg",
"dia-rouge": "assets/img-49.jpg",
"sap-bleu": "assets/img-50.jpg",
"sap-pourpre": "assets/img-51.jpg",
"sap-vert": "assets/img-52.jpg",
"sap-noir-etoile": "assets/img-53.jpg",
"sap-blanc": "assets/img-54.jpg",
"sap-jaune": "assets/img-55.jpg",
"sap-orange": "assets/img-56.jpg",
"sap-padparadscha": "assets/img-57.jpg",
"qz-fleur-de-lys": "assets/img-58.jpg",
"qz-bleu-clair": "assets/img-59.jpg",
"qz-myrtille": "assets/img-60.jpg",
"qz-blanc": "assets/img-61.jpg",
"qz-ouro-verde": "assets/img-62.jpg",
"qz-fume": "assets/img-63.jpg",
"qz-cheveux-de-venus": "assets/img-64.jpg",
"indicolite": "assets/img-65.jpg",
"topaze-londres": "assets/img-66.jpg",
"spinelle-bleu": "assets/img-67.jpg",
"topaze-suisse": "assets/img-68.jpg",
"apatite": "assets/img-69.jpg",
"axinite": "assets/img-70.jpg",
"tourmaline-verte": "assets/img-71.jpg",
"moldavite": "assets/img-72.jpg",
"diopside": "assets/img-73.jpg"
};
const STONES = [
 {
  "id": "perle-akoya",
  "name": "Perle d’Akoya",
  "group": "Perles",
  "color": "#a99f89",
  "price": 1800
 },
 {
  "id": "perle-doree",
  "name": "Perle dorée",
  "group": "Perles",
  "color": "#9d7239",
  "price": 2200
 },
 {
  "id": "perle-rose",
  "name": "Perle rose",
  "group": "Perles",
  "color": "#a27977",
  "price": 2000
 },
 {
  "id": "perle-tahiti",
  "name": "Perle de Tahiti",
  "group": "Perles",
  "color": "#2c302b",
  "price": 3200
 },
 {
  "id": "perle-mers-du-sud",
  "name": "Perle des mers du Sud",
  "group": "Perles",
  "color": "#a8a094",
  "price": 3500
 },
 {
  "id": "diamant",
  "name": "Diamant",
  "group": "Gemmes",
  "color": "#99958e",
  "price": 15000
 },
 {
  "id": "rubis",
  "name": "Rubis",
  "group": "Gemmes",
  "color": "#2f0108",
  "price": 9000
 },
 {
  "id": "saphir",
  "name": "Saphir",
  "group": "Gemmes",
  "color": "#041446",
  "price": 8000
 },
 {
  "id": "emeraude",
  "name": "Émeraude",
  "group": "Gemmes",
  "color": "#03451c",
  "price": 9500
 },
 {
  "id": "amethyste",
  "name": "Améthyste",
  "group": "Gemmes",
  "color": "#381147",
  "price": 900
 },
 {
  "id": "citrine",
  "name": "Citrine",
  "group": "Gemmes",
  "color": "#7a4e0b",
  "price": 700
 },
 {
  "id": "aigue-marine",
  "name": "Aigue-marine",
  "group": "Gemmes",
  "color": "#607c86",
  "price": 1800
 },
 {
  "id": "peridot",
  "name": "Péridot",
  "group": "Gemmes",
  "color": "#33460c",
  "price": 900
 },
 {
  "id": "tourmaline",
  "name": "Tourmaline",
  "group": "Gemmes",
  "color": "#5a0d2d",
  "price": 1500
 },
 {
  "id": "grenat",
  "name": "Grenat",
  "group": "Gemmes",
  "color": "#210001",
  "price": 800
 },
 {
  "id": "opale",
  "name": "Opale",
  "group": "Gemmes",
  "color": "#899da5",
  "price": 1600
 },
 {
  "id": "pierre-de-lune",
  "name": "Pierre de lune",
  "group": "Gemmes",
  "color": "#4d80da",
  "price": 700
 },
 {
  "id": "turquoise",
  "name": "Turquoise",
  "group": "Gemmes",
  "color": "#087378",
  "price": 600
 },
 {
  "id": "topaze",
  "name": "Topaze",
  "group": "Gemmes",
  "color": "#123139",
  "price": 1000
 },
 {
  "id": "tanzanite",
  "name": "Tanzanite",
  "group": "Gemmes",
  "color": "#060221",
  "price": 4500
 },
 {
  "id": "onyx",
  "name": "Onyx noir",
  "group": "Gemmes",
  "color": "#070706",
  "price": 450
 },
 {
  "id": "quartz-rose",
  "name": "Quartz rose",
  "group": "Gemmes",
  "color": "#b58a84",
  "price": 350
 },
 {
  "id": "lapis",
  "name": "Lapis-lazuli",
  "group": "Gemmes",
  "color": "#101a55",
  "price": 500
 },
 {
  "id": "oeil-de-tigre",
  "name": "Œil-de-tigre",
  "group": "Gemmes",
  "color": "#673804",
  "price": 300
 },
 {
  "id": "agate",
  "name": "Agate",
  "group": "Gemmes",
  "color": "#7f6f5d",
  "price": 300
 },
 {
  "id": "dia-bleu",
  "name": "Diamant bleu",
  "group": "Diamants colorés",
  "color": "#2f668e",
  "price": 20000
 },
 {
  "id": "dia-noir",
  "name": "Diamant noir",
  "group": "Diamants colorés",
  "color": "#1e1715",
  "price": 6000
 },
 {
  "id": "dia-champagne",
  "name": "Diamant champagne",
  "group": "Diamants colorés",
  "color": "#cfa948",
  "price": 9000
 },
 {
  "id": "dia-jaune",
  "name": "Diamant jaune",
  "group": "Diamants colorés",
  "color": "#d4c705",
  "price": 14000
 },
 {
  "id": "dia-vert",
  "name": "Diamant vert",
  "group": "Diamants colorés",
  "color": "#455017",
  "price": 18000
 },
 {
  "id": "dia-rose",
  "name": "Diamant rose",
  "group": "Diamants colorés",
  "color": "#d21959",
  "price": 22000
 },
 {
  "id": "dia-rouge",
  "name": "Diamant rouge",
  "group": "Diamants colorés",
  "color": "#7b1419",
  "price": 30000
 },
 {
  "id": "sap-bleu",
  "name": "Saphir bleu",
  "group": "Saphirs colorés",
  "color": "#6385b6",
  "price": 6000
 },
 {
  "id": "sap-pourpre",
  "name": "Saphir pourpre",
  "group": "Saphirs colorés",
  "color": "#96729d",
  "price": 4500
 },
 {
  "id": "sap-vert",
  "name": "Saphir vert",
  "group": "Saphirs colorés",
  "color": "#667420",
  "price": 4000
 },
 {
  "id": "sap-noir-etoile",
  "name": "Saphir noir étoilé",
  "group": "Saphirs colorés",
  "color": "#474434",
  "price": 3000
 },
 {
  "id": "sap-blanc",
  "name": "Saphir blanc",
  "group": "Saphirs colorés",
  "color": "#dbdbdd",
  "price": 3500
 },
 {
  "id": "sap-jaune",
  "name": "Saphir jaune",
  "group": "Saphirs colorés",
  "color": "#cf7d08",
  "price": 4200
 },
 {
  "id": "sap-orange",
  "name": "Saphir orange",
  "group": "Saphirs colorés",
  "color": "#c11e06",
  "price": 4500
 },
 {
  "id": "sap-padparadscha",
  "name": "Saphir Padparadscha",
  "group": "Saphirs colorés",
  "color": "#da515a",
  "price": 9000
 },
 {
  "id": "qz-fleur-de-lys",
  "name": "Quartz Fleur de Lys",
  "group": "Quartz",
  "color": "#e2dfe9",
  "price": 400
 },
 {
  "id": "qz-bleu-clair",
  "name": "Quartz bleu clair",
  "group": "Quartz",
  "color": "#dbe3e2",
  "price": 400
 },
 {
  "id": "qz-myrtille",
  "name": "Quartz myrtille",
  "group": "Quartz",
  "color": "#4e5774",
  "price": 450
 },
 {
  "id": "qz-blanc",
  "name": "Quartz blanc",
  "group": "Quartz",
  "color": "#d5d5d5",
  "price": 300
 },
 {
  "id": "qz-ouro-verde",
  "name": "Quartz Ouro Verde",
  "group": "Quartz",
  "color": "#cdc314",
  "price": 500
 },
 {
  "id": "qz-fume",
  "name": "Quartz fumé",
  "group": "Quartz",
  "color": "#5d4942",
  "price": 300
 },
 {
  "id": "qz-cheveux-de-venus",
  "name": "Quartz Cheveux de Vénus",
  "group": "Quartz",
  "color": "#e1d076",
  "price": 600
 },
 {
  "id": "indicolite",
  "name": "Indicolite",
  "group": "Autres pierres",
  "color": "#0d3245",
  "price": 1800
 },
 {
  "id": "topaze-londres",
  "name": "Topaze bleu Londres",
  "group": "Autres pierres",
  "color": "#4f8ead",
  "price": 1100
 },
 {
  "id": "spinelle-bleu",
  "name": "Spinelle bleu",
  "group": "Autres pierres",
  "color": "#2f5c49",
  "price": 3500
 },
 {
  "id": "topaze-suisse",
  "name": "Topaze bleu suisse",
  "group": "Autres pierres",
  "color": "#1d8cc6",
  "price": 900
 },
 {
  "id": "apatite",
  "name": "Apatite",
  "group": "Autres pierres",
  "color": "#46a9bb",
  "price": 1200
 },
 {
  "id": "axinite",
  "name": "Axinite",
  "group": "Autres pierres",
  "color": "#d1e5e4",
  "price": 1500
 },
 {
  "id": "tourmaline-verte",
  "name": "Tourmaline verte",
  "group": "Autres pierres",
  "color": "#328321",
  "price": 1700
 },
 {
  "id": "moldavite",
  "name": "Moldavite",
  "group": "Autres pierres",
  "color": "#5a7924",
  "price": 1200
 },
 {
  "id": "diopside",
  "name": "Diopside de Russie",
  "group": "Autres pierres",
  "color": "#0b5a08",
  "price": 900
 }
];
const STONE_GROUPS = ["Perles", "Gemmes", "Diamants colorés", "Saphirs colorés", "Quartz", "Autres pierres"];
// couleurs claire / foncée dérivées de la couleur de la pierre (utilisées par le dessin)
const mixHex = (hex, to, t) => '#' + [1, 3, 5].map(i => Math.round(parseInt(hex.substr(i, 2), 16) * (1 - t) + to * t).toString(16).padStart(2, '0')).join('');
STONES.forEach(st => { st.base = st.color; st.light = mixHex(st.color, 255, .55); st.dark = mixHex(st.color, 0, .6); st.img = STONE_IMG[st.id] || ''; });
const stoneSwatch = (st, size = 'w-7 h-7') => `<span class="${size} rounded-full flex-none border border-black/20 inline-block" style="background-color:${st.color};background-image:url(${st.img});background-size:160%;background-position:center"></span>`;


const SHAPES = [
  {
    id: 'oval',
    name: 'Ovale',
    f: 1.05,
    rx: 38,
    ry: 56,
    icon: '<ellipse cx="50" cy="30" rx="11" ry="15"/>',
    prongs: [[124, 106], [176, 106], [124, 186], [176, 186]]
  },
  {
    id: 'round',
    name: 'Ronde',
    f: 1,
    rx: 46,
    ry: 46,
    icon: '<circle cx="50" cy="30" r="14"/>',
    prongs: [[118, 114], [182, 114], [118, 178], [182, 178]]
  },
  {
    id: 'pear',
    name: 'Poire',
    f: 1.1,
    rx: 38,
    ry: 56,
    icon: '<path d="M50 14C58 24 64 30 64 36A14 14 0 0 1 36 36C36 30 42 24 50 14Z"/>',
    prongs: [[150, 90], [118, 184], [182, 184]]
  },
  {
    id: 'cushion',
    name: 'Coussin',
    f: 1.05,
    rx: 44,
    ry: 44,
    icon: '<rect x="37" y="17" width="26" height="26" rx="8"/>',
    prongs: [[116, 112], [184, 112], [116, 180], [184, 180]]
  },
  {
    id: 'princess',
    name: 'Princesse',
    f: 1.05,
    rx: 43,
    ry: 43,
    icon: '<rect x="37" y="17" width="26" height="26"/>',
    prongs: [[110, 106], [190, 106], [110, 186], [190, 186]]
  },
  {
    id: 'emerald',
    name: 'Émeraude',
    f: 1.12,
    rx: 37,
    ry: 52,
    icon: '<polygon points="42,14 58,14 63,19 63,41 58,46 42,46 37,41 37,19"/>',
    prongs: [[118, 104], [182, 104], [118, 188], [182, 188]]
  },
  {
    id: 'heart',
    name: 'Cœur',
    f: 1.2,
    rx: 46,
    ry: 46,
    icon: '<path d="M50 44C32 32 36 15 45 16C48 16.5 50 20 50 20C50 20 52 16.5 55 16C64 15 68 32 50 44Z"/>',
    prongs: [[114, 108], [186, 108], [150, 192]]
  },
  {
    id: 'marquise',
    name: 'Marquise',
    f: 1.15,
    rx: 34,
    ry: 58,
    icon: '<path d="M50 12C63 22 63 38 50 48C37 38 37 22 50 12Z"/>',
    prongs: [[150, 88], [150, 204], [120, 146], [180, 146]]
  }
];

const METALS = [
  { id: 'or-jaune', name: 'Or jaune', finish: 'Or jaune 18k', m1: '#fff7c2', m2: '#e4b847', m3: '#8f6510', price: 4200 },
  { id: 'or-blanc', name: 'Or blanc', finish: 'Or blanc 18k', m1: '#ffffff', m2: '#d5dbe3', m3: '#7c8591', price: 4500 },
  { id: 'or-rose', name: 'Or rose', finish: 'Or rose 18k', m1: '#ffe4d6', m2: '#e09b7d', m3: '#8f4b32', price: 4300 },
  { id: 'platine', name: 'Platine', finish: 'Platine 950', m1: '#f8fafc', m2: '#c7cfd9', m3: '#6c7582', price: 7000 }
];

const COLLECTIONS = [
  {
    id: 'modern-collier-fleur',
    name: 'Parure Perles de Culture',
    category: 'solitaire',
    stone: 'diamant',
    shape: 'oval',
    metal: 'or-jaune',
    typeLabel: 'Perles de culture',
    cluster: true,
    image: 'assets/img-74.jpg',
    desc: 'Un long sautoir de perles de culture à perles d\'or et pampille, avec boucles d\'oreilles assorties.'
  },
  {
    id: 'modern-bracelet-rosee',
    name: 'Collier Double Rang Diamants',
    category: 'solitaire',
    stone: 'diamant',
    shape: 'pear',
    metal: 'or-blanc',
    typeLabel: 'Diamants & or blanc',
    cluster: false,
    price: 6300,
    image: 'assets/img-75.jpg',
    desc: 'Un collier à deux rangs de fine chaîne, orné d\'un pendentif émeraude et d\'une poire sertis de diamants.'
  },
  {
    id: 'modern-boucles-noeud',
    name: 'Collier Rivière Marquise',
    category: 'solitaire',
    stone: 'diamant',
    shape: 'marquise',
    metal: 'or-blanc',
    typeLabel: 'Diamants marquise',
    cluster: true,
    price: 23450,
    image: 'assets/img-76.jpg',
    desc: 'Un collier ras-du-cou en diamants taille marquise, qui se resserre en V avec deux marquises en pendentif.'
  },
  {
    id: 'modern-parure-coeur',
    name: 'Collier Lariat Perlé',
    category: 'couleur',
    stone: 'diamant',
    shape: 'round',
    metal: 'or-jaune',
    cluster: false,
    image: 'assets/img-77.jpg',
    desc: 'Un collier lariat doré en double rang de chaîne fine, rythmé de petites perles d\'or.'
  },
  {
    id: 'modern-montre-champagne', name: 'Montre Double Tour Cristaux', category: 'accessoires',
    stone: 'diamant', shape: 'round', metal: 'or-blanc', cluster: false, price: 1850,
    kind: 'accessoire', typeLabel: 'Montre double tour', image: 'assets/img-78.jpg',
    desc: 'Une montre carrée au cadran nacré, lunette sertie de cristaux et bracelet double tour assorti.'
  },
  {
    id: 'modern-montre-rosee', name: 'Montre Nacre Éclat', category: 'accessoires',
    stone: 'diamant', shape: 'round', metal: 'or-blanc', cluster: false, price: 1950,
    kind: 'accessoire', typeLabel: 'Montre acier & nacre', image: 'assets/img-79.jpg',
    desc: 'Une montre au cadran nacré, lunette sertie de pierres et bracelet en acier poli.'
  },
  {
    id: 'modern-khalkhal-perles', name: 'Khalkhal Double Rang Perlé', category: 'accessoires',
    stone: 'diamant', shape: 'round', metal: 'or-jaune', cluster: false, price: 890,
    kind: 'accessoire', typeLabel: 'Khalkhal raffiné', image: 'assets/img-80.jpg',
    desc: 'Une double chaîne de cheville dorée, rythmée de petites perles d\'or, avec fermoir mousqueton.'
  },
  {
    id: 'modern-khalkhal-fleur', name: 'Khalkhal Cristaux Pendants', category: 'accessoires',
    stone: 'diamant', shape: 'round', metal: 'or-jaune', cluster: false, price: 990,
    kind: 'accessoire', typeLabel: 'Khalkhal bijou', image: 'assets/img-81.jpg',
    desc: 'Un khalkhal doré à double chaîne finement ciselée, orné de petits cristaux pendants.'
  }
];

const state = {
  stone: 'diamant',
  shape: 'marquise',
  metal: 'or-jaune',
  size: '54',
  engraving: '',
  cluster: true,
  lighting: 'satin',
  filter: 'all',
  bag: []
};

const findById = (list, id) => list.find(item => item.id === id);
const formatPrice = amount => Math.round(amount).toLocaleString('fr-FR') + ' MAD';

function computePrice(stone, shape, metal, cluster) {
  const clusterSupplement = cluster ? 2750 : 0;
  return metal.price + stone.price * shape.f + clusterSupplement;
}

/* =====================================================================
   MOTEUR CANVAS HAUTE PRÉCISION (SATIN, MÉTAL, GRAPPE, FACETTES & FEU)
   ===================================================================== */
function traceShapePath(ctx, shapeId, cx, cy, rx, ry) {
  ctx.beginPath();
  if (shapeId === 'round') {
    ctx.arc(cx, cy, rx, 0, Math.PI * 2);
  } else if (shapeId === 'oval') {
    ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
  } else if (shapeId === 'pear') {
    ctx.moveTo(cx, cy - ry);
    ctx.bezierCurveTo(cx + rx * 1.18, cy - ry * 0.25, cx + rx * 1.15, cy + ry * 0.95, cx, cy + ry);
    ctx.bezierCurveTo(cx - rx * 1.15, cy + ry * 0.95, cx - rx * 1.18, cy - ry * 0.25, cx, cy - ry);
  } else if (shapeId === 'cushion') {
    const r = Math.min(rx, ry) * 0.42;
    ctx.roundRect(cx - rx, cy - ry, rx * 2, ry * 2, r);
  } else if (shapeId === 'princess') {
    ctx.rect(cx - rx, cy - ry, rx * 2, ry * 2);
  } else if (shapeId === 'emerald') {
    const c = Math.min(rx, ry) * 0.28;
    ctx.moveTo(cx - rx + c, cy - ry);
    ctx.lineTo(cx + rx - c, cy - ry);
    ctx.lineTo(cx + rx, cy - ry + c);
    ctx.lineTo(cx + rx, cy + ry - c);
    ctx.lineTo(cx + rx - c, cy + ry);
    ctx.lineTo(cx - rx + c, cy + ry);
    ctx.lineTo(cx - rx, cy + ry - c);
    ctx.lineTo(cx - rx, cy - ry + c);
  } else if (shapeId === 'heart') {
    ctx.moveTo(cx, cy + ry);
    ctx.bezierCurveTo(cx - rx * 1.45, cy + ry * 0.25, cx - rx * 1.2, cy - ry * 0.95, cx, cy - ry * 0.35);
    ctx.bezierCurveTo(cx + rx * 1.2, cy - ry * 0.95, cx + rx * 1.45, cy + ry * 0.25, cx, cy + ry);
  } else if (shapeId === 'marquise') {
    ctx.moveTo(cx, cy - ry);
    ctx.quadraticCurveTo(cx + rx * 1.25, cy, cx, cy + ry);
    ctx.quadraticCurveTo(cx - rx * 1.25, cy, cx, cy - ry);
  }
  ctx.closePath();
}

function drawBackdrop(ctx, w, h, lighting) {
  if (lighting === 'satin') {
    // Satin champagne-ivoire inspiré de la photo de référence
    const bgGrad = ctx.createLinearGradient(0, 0, w, h);
    bgGrad.addColorStop(0, '#f7efe1');
    bgGrad.addColorStop(0.45, '#eadbc3');
    bgGrad.addColorStop(1, '#d7c3a3');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, w, h);

    // Drapé satiné fluide avec plis doux et reflets soyeux
    ctx.save();
    for (let i = -2; i <= 4; i++) {
      const waveGrad = ctx.createLinearGradient(0, 0, w, h);
      waveGrad.addColorStop(0, 'rgba(255, 252, 246, 0.34)');
      waveGrad.addColorStop(0.5, 'rgba(255, 248, 236, 0.04)');
      waveGrad.addColorStop(1, 'rgba(130, 102, 68, 0.14)');

      ctx.beginPath();
      const offset = i * 58;
      ctx.moveTo(0, h * 0.2 + offset * 0.5);
      ctx.bezierCurveTo(
        w * 0.3, h * 0.08 + offset,
        w * 0.68, h * 0.65 + offset * 0.7,
        w, h * 0.45 + offset
      );
      ctx.lineTo(w, h);
      ctx.lineTo(0, h);
      ctx.closePath();
      ctx.fillStyle = waveGrad;
      ctx.fill();
    }

    // Creux d'ombre douce sous la bague sur le satin
    const cavity = ctx.createRadialGradient(w * 0.5, h * 0.56, 20, w * 0.5, h * 0.56, w * 0.42);
    cavity.addColorStop(0, 'rgba(72, 52, 28, 0.24)');
    cavity.addColorStop(0.6, 'rgba(92, 68, 38, 0.08)');
    cavity.addColorStop(1, 'rgba(92, 68, 38, 0)');
    ctx.fillStyle = cavity;
    ctx.fillRect(0, 0, w, h);
    ctx.restore();
  } else {
    // Vue atelier clair neutre
    const studioGrad = ctx.createRadialGradient(w * 0.5, h * 0.35, 10, w * 0.5, h * 0.5, w * 0.75);
    studioGrad.addColorStop(0, '#ffffff');
    studioGrad.addColorStop(0.65, '#f3f0ea');
    studioGrad.addColorStop(1, '#e5e0d7');
    ctx.fillStyle = studioGrad;
    ctx.fillRect(0, 0, w, h);
  }
}

function drawGoldBand(ctx, cx, cy, metal) {
  ctx.save();

  // Ombre portée de l'anneau sur le satin
  ctx.beginPath();
  ctx.ellipse(cx + 4, cy + 54, 78, 42, 0.06, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(42, 30, 16, 0.22)';
  ctx.filter = 'blur(8px)';
  ctx.fill();
  ctx.filter = 'none';

  // Arrière intérieur de l'anneau
  ctx.beginPath();
  ctx.ellipse(cx, cy + 36, 68, 42, 0, 0, Math.PI * 2);
  ctx.lineWidth = 12;
  const innerGrad = ctx.createLinearGradient(cx - 70, cy, cx + 70, cy + 75);
  innerGrad.addColorStop(0, metal.m3);
  innerGrad.addColorStop(0.5, metal.m2);
  innerGrad.addColorStop(1, metal.m3);
  ctx.strokeStyle = innerGrad;
  ctx.stroke();

  // Avant sculpté de l'anneau
  ctx.beginPath();
  ctx.ellipse(cx, cy + 40, 72, 46, 0, 0.08 * Math.PI, 0.92 * Math.PI);
  ctx.lineWidth = 17;
  ctx.lineCap = 'round';
  const bandGrad = ctx.createLinearGradient(cx - 75, cy + 10, cx + 75, cy + 85);
  bandGrad.addColorStop(0, metal.m3);
  bandGrad.addColorStop(0.22, metal.m2);
  bandGrad.addColorStop(0.45, metal.m1);
  bandGrad.addColorStop(0.68, metal.m2);
  bandGrad.addColorStop(1, metal.m3);
  ctx.strokeStyle = bandGrad;
  ctx.stroke();

  // Reflet spéculaire net sur la tranche métallique
  ctx.beginPath();
  ctx.ellipse(cx, cy + 38, 72, 46, 0, 0.18 * Math.PI, 0.68 * Math.PI);
  ctx.lineWidth = 2.2;
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.72)';
  ctx.stroke();

  ctx.restore();
}

function drawMiniDiamond(ctx, x, y, r, stone, metal) {
  ctx.save();
  ctx.translate(x, y);

  // Micro-chaton métallique
  ctx.beginPath();
  ctx.arc(0, 1, r + 2.2, 0, Math.PI * 2);
  ctx.fillStyle = metal.m2;
  ctx.fill();
  ctx.strokeStyle = metal.m3;
  ctx.lineWidth = 0.8;
  ctx.stroke();

  // Pierre facettée
  const grad = ctx.createRadialGradient(-r * 0.35, -r * 0.35, r * 0.1, 0, 0, r * 1.1);
  grad.addColorStop(0, '#ffffff');
  grad.addColorStop(0.35, stone.light);
  grad.addColorStop(0.75, stone.base);
  grad.addColorStop(1, stone.dark);

  ctx.beginPath();
  ctx.arc(0, 0, r, 0, Math.PI * 2);
  ctx.fillStyle = grad;
  ctx.fill();

  // Facettes étoilées
  ctx.strokeStyle = 'rgba(255,255,255,0.75)';
  ctx.lineWidth = 0.7;
  for (let i = 0; i < 6; i++) {
    const a = (i * Math.PI) / 3;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(Math.cos(a) * r * 0.92, Math.sin(a) * r * 0.92);
    ctx.stroke();
  }

  // Éclat vif
  ctx.beginPath();
  ctx.arc(-r * 0.28, -r * 0.28, r * 0.26, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(255,255,255,0.92)';
  ctx.fill();

  ctx.restore();
}

function drawSideClusters(ctx, cx, cy, stone, metal) {
  // Grappe latérale gauche et droite inspirée de la photo
  const leftGems = [
    { dx: -48, dy: 4, r: 9.2 },
    { dx: -39, dy: -8, r: 7.4 },
    { dx: -40, dy: 15, r: 6.8 },
    { dx: -56, dy: 12, r: 5.2 }
  ];
  const rightGems = [
    { dx: 48, dy: 4, r: 9.2 },
    { dx: 39, dy: -8, r: 7.4 },
    { dx: 40, dy: 15, r: 6.8 },
    { dx: 56, dy: 12, r: 5.2 }
  ];

  [...leftGems, ...rightGems].forEach(g => {
    drawMiniDiamond(ctx, cx + g.dx, cy + g.dy, g.r, stone, metal);
  });
}

function drawFacetedGem(ctx, cx, cy, shape, stone, metal) {
  const { id, rx, ry } = shape;

  ctx.save();

  // Ombre sous la pierre principale
  ctx.save();
  traceShapePath(ctx, id, cx + 2, cy + 10, rx * 1.03, ry * 1.03);
  ctx.fillStyle = 'rgba(24, 18, 10, 0.34)';
  ctx.filter = 'blur(7px)';
  ctx.fill();
  ctx.restore();

  // Panier métallique sous la gemme
  ctx.save();
  traceShapePath(ctx, id, cx, cy + 4, rx * 0.97, ry * 0.97);
  const basketGrad = ctx.createLinearGradient(cx - rx, cy - ry, cx + rx, cy + ry);
  basketGrad.addColorStop(0, metal.m3);
  basketGrad.addColorStop(0.5, metal.m1);
  basketGrad.addColorStop(1, metal.m3);
  ctx.fillStyle = basketGrad;
  ctx.fill();
  ctx.restore();

  // Découpage interne de la pierre pour facettes réalistes
  ctx.save();
  traceShapePath(ctx, id, cx, cy, rx, ry);
  ctx.clip();

  // Corps optique profond
  const bodyGrad = ctx.createRadialGradient(
    cx - rx * 0.25,
    cy - ry * 0.32,
    Math.min(rx, ry) * 0.08,
    cx,
    cy,
    Math.max(rx, ry) * 1.15
  );
  bodyGrad.addColorStop(0, '#ffffff');
  bodyGrad.addColorStop(0.24, stone.light);
  bodyGrad.addColorStop(0.62, stone.base);
  bodyGrad.addColorStop(1, stone.dark);
  ctx.fillStyle = bodyGrad;
  ctx.fillRect(cx - rx - 10, cy - ry - 10, (rx + 10) * 2, (ry + 10) * 2);

  // Facettes de couronne et de pavillon (effet brillant & bowtie réaliste)
  const facetCount = 16;
  for (let i = 0; i < facetCount; i++) {
    const a1 = (i / facetCount) * Math.PI * 2;
    const a2 = ((i + 1) / facetCount) * Math.PI * 2;
    const midA = (a1 + a2) / 2;

    const x1 = cx + Math.cos(a1) * rx * 1.05;
    const y1 = cy + Math.sin(a1) * ry * 1.05;
    const x2 = cx + Math.cos(a2) * rx * 1.05;
    const y2 = cy + Math.sin(a2) * ry * 1.05;

    const ix1 = cx + Math.cos(a1) * rx * 0.54;
    const iy1 = cy + Math.sin(a1) * ry * 0.54;
    const ix2 = cx + Math.cos(a2) * rx * 0.54;
    const iy2 = cy + Math.sin(a2) * ry * 0.54;

    // Facette périphérique lumineuse ou ombrée
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.lineTo(ix2, iy2);
    ctx.lineTo(ix1, iy1);
    ctx.closePath();

    const wave = Math.cos(midA * 2 - 0.6);
    if (wave > 0.35) {
      ctx.fillStyle = 'rgba(255, 255, 255, 0.36)';
    } else if (wave < -0.35) {
      ctx.fillStyle = 'rgba(10, 12, 18, 0.24)';
    } else {
      ctx.fillStyle = 'rgba(255, 255, 255, 0.11)';
    }
    ctx.fill();

    // Facette étoilée centrale
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(ix1, iy1);
    ctx.lineTo(ix2, iy2);
    ctx.closePath();
    ctx.fillStyle = i % 2 === 0
      ? 'rgba(255, 255, 255, 0.22)'
      : 'rgba(15, 20, 30, 0.14)';
    ctx.fill();

    // Arête nette de facette
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(ix1, iy1);
    ctx.lineTo(cx, cy);
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.45)';
    ctx.lineWidth = 0.85;
    ctx.stroke();
  }

  // Table supérieure centrale facettée
  ctx.beginPath();
  ctx.ellipse(cx, cy, rx * 0.46, ry * 0.46, 0, 0, Math.PI * 2);
  const tableGrad = ctx.createLinearGradient(cx - rx * 0.4, cy - ry * 0.4, cx + rx * 0.4, cy + ry * 0.4);
  tableGrad.addColorStop(0, 'rgba(255, 255, 255, 0.52)');
  tableGrad.addColorStop(0.5, 'rgba(255, 255, 255, 0.08)');
  tableGrad.addColorStop(1, 'rgba(0, 0, 0, 0.16)');
  ctx.fillStyle = tableGrad;
  ctx.fill();
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.72)';
  ctx.lineWidth = 1.1;
  ctx.stroke();

  // Dispersion prismatique subtile (feu de diamant)
  const fireGrad = ctx.createLinearGradient(cx - rx * 0.6, cy - ry * 0.5, cx + rx * 0.6, cy + ry * 0.5);
  fireGrad.addColorStop(0, 'rgba(255, 120, 150, 0.16)');
  fireGrad.addColorStop(0.5, 'rgba(255, 255, 255, 0.04)');
  fireGrad.addColorStop(1, 'rgba(110, 210, 255, 0.16)');
  ctx.fillStyle = fireGrad;
  ctx.fillRect(cx - rx, cy - ry, rx * 2, ry * 2);

  ctx.restore();

  // Contour net du rondiste
  traceShapePath(ctx, id, cx, cy, rx, ry);
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.85)';
  ctx.lineWidth = 1.2;
  ctx.stroke();

  // Griffes métalliques en 3D
  shape.prongs.forEach(([px, py]) => {
    ctx.save();
    ctx.beginPath();
    ctx.ellipse(px, py + 2.2, 5.2, 7.5, (px - cx) * 0.01, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(0, 0, 0, 0.35)';
    ctx.fill();

    ctx.beginPath();
    ctx.ellipse(px, py, 4.8, 7.2, (px - cx) * 0.01, 0, Math.PI * 2);
    const prongGrad = ctx.createLinearGradient(px - 5, py - 7, px + 5, py + 7);
    prongGrad.addColorStop(0, metal.m1);
    prongGrad.addColorStop(0.5, metal.m2);
    prongGrad.addColorStop(1, metal.m3);
    ctx.fillStyle = prongGrad;
    ctx.fill();
    ctx.strokeStyle = metal.m3;
    ctx.lineWidth = 0.7;
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(px - 1.3, py - 2.4, 1.5, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.92)';
    ctx.fill();
    ctx.restore();
  });

  // Étoile de brillance sur la pierre
  const sx = cx - rx * 0.28;
  const sy = cy - ry * 0.28;
  ctx.save();
  ctx.translate(sx, sy);
  ctx.fillStyle = 'rgba(255, 255, 255, 0.95)';
  ctx.beginPath();
  ctx.moveTo(0, -11);
  ctx.quadraticCurveTo(0, 0, 11, 0);
  ctx.quadraticCurveTo(0, 0, 0, 11);
  ctx.quadraticCurveTo(0, 0, -11, 0);
  ctx.quadraticCurveTo(0, 0, 0, -11);
  ctx.fill();
  ctx.restore();

  ctx.restore();
}

function renderJewelryCanvas() {
  const canvas = document.getElementById('jewelry-canvas');
  if (!canvas) return;
  const dpr = window.devicePixelRatio || 1;
  const size = 360;
  canvas.width = size * dpr;
  canvas.height = size * dpr;

  const ctx = canvas.getContext('2d');
  ctx.scale(dpr, dpr);

  const stone = findById(STONES, state.stone);
  const shape = findById(SHAPES, state.shape);
  const metal = findById(METALS, state.metal);

  drawBackdrop(ctx, size, size, state.lighting);
  drawGoldBand(ctx, 150, 146, metal);
  if (state.cluster) {
    drawSideClusters(ctx, 150, 146, stone, metal);
  }
  drawFacetedGem(ctx, 150, 146, shape, stone, metal);
}

const stoneUI = { group: 'all' };
function renderStoneGrid() {
  document.getElementById('stone-pills').innerHTML = ['all', ...STONE_GROUPS].map(g => `
    <button type="button" data-stone-group="${g}" class="px-3 py-1.5 rounded-full text-[11px] uppercase tracking-[0.12em] font-medium border transition-colors ${stoneUI.group === g ? 'bg-obsidian text-white border-obsidian' : 'bg-white text-neutral-600 border-line hover:bg-tealsoft'}">${g === 'all' ? 'Toutes' : g}</button>`).join('');
  document.getElementById('stones-grid').innerHTML = STONES.filter(st => stoneUI.group === 'all' || st.group === stoneUI.group).map(stone => `
    <button type="button" data-type="stone" data-id="${stone.id}" aria-pressed="false"
      class="custom-opt flex items-center gap-3 px-3.5 py-2.5 rounded-xl border border-line bg-ivory text-obsidian hover:border-tealmark hover:bg-tealsoft transition-all text-left">
      ${stoneSwatch(stone)}
      <span class="text-sm truncate">${stone.name}</span>
    </button>`).join('');
}

/* Bague photo : la pierre et la forme choisies remplacent la pierre de la photo */
const RING_GEM = { cx: 375, cy: 437, ang: 15.6, w: 140, h: 260 };   // pierre d’origine (marquise) dans la photo
const shapeProbe = {};
function probeShape(shape) {
  if (shapeProbe[shape.id]) return shapeProbe[shape.id];
  const sv = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  sv.setAttribute('width', 100); sv.setAttribute('height', 100);
  sv.setAttribute('style', 'position:absolute;visibility:hidden;left:-999px');
  sv.innerHTML = `<g>${shape.icon}</g>`;
  document.body.appendChild(sv);
  const g = sv.firstChild, b = g.getBBox(), el = g.firstElementChild;
  const edge = (y, side) => {                       // abscisse du bord de la forme à la hauteur y
    for (let i = 0; i <= 60; i++) {
      const x = side < 0 ? b.x + (b.width / 2) * i / 60 : b.x + b.width - (b.width / 2) * i / 60;
      if (el.isPointInFill(new DOMPoint(x, y))) return x;
    }
    return b.x + b.width / 2;
  };
  return (shapeProbe[shape.id] = { bb: { x: b.x, y: b.y, w: b.width, h: b.height }, edge });
}
function renderRingPhotoNow(RING_ORIG, RING_BASE, metal) {
  const { stone, shape } = { stone: findById(STONES, state.stone), shape: findById(SHAPES, state.shape) };
  const view = document.getElementById('ring-view');
  const W = 736, H = 760;
  if (stone.id === 'diamant' && shape.id === 'marquise') {
    view.innerHTML = `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice" class="w-full h-full block" role="img" aria-label="Bague solitaire marquise en ${metal.name.toLowerCase()}"><image href="${RING_ORIG}" width="${W}" height="${H}"/></svg>`;
    return;
  }
  const { bb, edge } = probeShape(shape), G = RING_GEM;
  const cx = bb.x + bb.w / 2, cy = bb.y + bb.h / 2;
  const sx = shape.id === 'marquise' ? G.w / bb.w : 6.1, sy = shape.id === 'marquise' ? G.h / bb.h : 6.1;
  const th = G.ang * Math.PI / 180, cos = Math.cos(th), sin = Math.sin(th);
  const tp = (x, y) => { const X = (x - cx) * sx, Y = (y - cy) * sy; return [G.cx + X * cos - Y * sin, G.cy + X * sin + Y * cos]; };
  const white = stone.id === 'diamant';
  const hw = bb.w / 2, hh = bb.h / 2;
  const pts = [[cx, bb.y + .3], [cx, bb.y + bb.h - .3],
    [edge(cy - .3 * bb.h, -1) + .3, cy - .3 * bb.h], [edge(cy - .3 * bb.h, 1) - .3, cy - .3 * bb.h],
    [edge(cy + .3 * bb.h, -1) + .3, cy + .3 * bb.h], [edge(cy + .3 * bb.h, 1) - .3, cy + .3 * bb.h]];
  const prongs = pts.map(([x, y]) => { const [X, Y] = tp(x, y);
    return `<ellipse cx="${X.toFixed(1)}" cy="${Y.toFixed(1)}" rx="9" ry="14" transform="rotate(${G.ang} ${X.toFixed(1)} ${Y.toFixed(1)})" fill="url(#rg-gold)" stroke="rgba(90,55,5,.55)" stroke-width="1"/>`; }).join('');
  view.innerHTML = `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice" class="w-full h-full block" role="img" aria-label="Bague ${shape.name} en ${stone.name}, ${metal.name.toLowerCase()}">
    <defs>
      <radialGradient id="rg-gold" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="${metal.m1}"/><stop offset=".5" stop-color="${metal.m2}"/><stop offset="1" stop-color="${metal.m3}"/></radialGradient>
      <radialGradient id="rg-sh" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#fff" stop-opacity=".45"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".35"/></radialGradient>
      <filter id="rg-ds" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="3" dy="8" stdDeviation="7" flood-color="#5a2a10" flood-opacity=".35"/></filter>
      <clipPath id="rg-clip">${shape.icon}</clipPath>
      <pattern id="rg-tex" patternUnits="userSpaceOnUse" x="${bb.x}" y="${bb.y}" width="${bb.w}" height="${bb.h}"><image href="${stone.img}" x="${-bb.w * .2}" y="${-bb.h * .38}" width="${bb.w * 1.4}" height="${bb.h * 1.75}" preserveAspectRatio="xMidYMid slice"/></pattern>
    </defs>
    <image href="${RING_BASE}" width="${W}" height="${H}"/>
    <g filter="url(#rg-ds)">
      <g transform="translate(${G.cx} ${G.cy}) rotate(${G.ang}) scale(${sx} ${sy}) translate(${-cx} ${-cy})">
        <g clip-path="url(#rg-clip)" style="isolation:isolate">
          <rect x="${bb.x}" y="${bb.y}" width="${bb.w}" height="${bb.h}" fill="${white ? '#f4f4f8' : stone.color}"/>
          ${white ? '' : `<rect x="${bb.x}" y="${bb.y}" width="${bb.w}" height="${bb.h}" fill="url(#rg-tex)"/>`}
          ${stone.cab ? '' : `<svg x="${bb.x}" y="${bb.y}" width="${bb.w}" height="${bb.h}" viewBox="0 0 140 260" preserveAspectRatio="none" overflow="hidden" style="mix-blend-mode:${white ? 'normal' : 'multiply'}"><image href="${GEM_TEX}" width="140" height="260"/></svg>`}
          <rect x="${bb.x}" y="${bb.y}" width="${bb.w}" height="${bb.h}" fill="url(#rg-sh)" opacity="${stone.cab ? 1 : .55}"/>
        </g>
        <g fill="none" stroke="rgba(255,255,255,.6)" stroke-width=".1">${shape.icon}</g>
      </g>
      ${prongs}
    </g>
  </svg>`;
}

/* Métal : on recolore uniquement l'anneau doré de la photo (zone de la bague, pixels dorés) */
const metalPhotoCache = {};
function loadImg(src) { return new Promise(res => { const i = new Image(); i.onload = () => res(i); i.src = src; }); }
function recolorMetal(src, metalId) {
  if (metalId === 'or-jaune') return Promise.resolve(src);
  const key = metalId + '|' + src.length;
  if (metalPhotoCache[key]) return Promise.resolve(metalPhotoCache[key]);
  return loadImg(src).then(img => {
    const w = img.naturalWidth, h = img.naturalHeight;
    const c = document.createElement('canvas'); c.width = w; c.height = h;
    const x = c.getContext('2d', { willReadFrequently: true });
    x.drawImage(img, 0, 0);
    const im = x.getImageData(0, 0, w, h), d = im.data;
    const sm = (v, a, b) => { const t = Math.min(1, Math.max(0, (v - a) / (b - a))); return t * t * (3 - 2 * t); };
    for (let py = 0; py < h; py++) {
      const wy = sm(py / h, 0.37, 0.41) * (1 - sm(py / h, 0.69, 0.73));
      if (wy === 0) continue;
      for (let px = 0; px < w; px++) {
        const wx = sm(px / w, 0.15, 0.19) * (1 - sm(px / w, 0.87, 0.91));
        if (wx === 0) continue;
        const i = (py * w + px) * 4;
        const r = d[i] / 255, g = d[i + 1] / 255, b = d[i + 2] / 255;
        const mx = Math.max(r, g, b), mn = Math.min(r, g, b), dl = mx - mn + 1e-6, sat = dl / (mx + 1e-6);
        let hue = mx === r ? ((g - b) / dl) % 6 : mx === g ? (b - r) / dl + 2 : (r - g) / dl + 4;
        hue = ((hue * 60) + 360) % 360;
        const wt = sm(sat, 0.42, 0.62) * sm(hue, 28, 36) * (1 - sm(hue, 62, 72)) * wx * wy;   // « est-ce de l'or ? »
        if (wt <= 0) continue;
        const lum = 0.299 * r + 0.587 * g + 0.114 * b;
        let R, G, B;
        if (metalId === 'or-rose') {
          const hh = ((hue - 27) + 360) % 360, ss = sat * 0.8, cc = mx * ss, xx = cc * (1 - Math.abs((hh / 60) % 2 - 1)), m = mx - cc;
          const k = Math.floor(hh / 60) % 6;
          [R, G, B] = [[cc, xx, 0], [xx, cc, 0], [0, cc, xx], [0, xx, cc], [xx, 0, cc], [cc, 0, xx]][k].map(v => v + m);
        } else {                                  // or blanc / platine : argenté, légèrement froid
          const k = metalId === 'platine' ? [0.94, 0.98, 1.04, 1.1, 0.52] : [0.97, 0.99, 1.03, 1.05, 0.55];
          [R, G, B] = [lum * k[0], lum * k[1], lum * k[2]].map(v => Math.min(1, Math.max(0, (v - 0.5) * k[3] + k[4])));
        }
        d[i]     = Math.round((r * (1 - wt) + R * wt) * 255);
        d[i + 1] = Math.round((g * (1 - wt) + G * wt) * 255);
        d[i + 2] = Math.round((b * (1 - wt) + B * wt) * 255);
      }
    }
    x.putImageData(im, 0, 0);
    return (metalPhotoCache[key] = c.toDataURL('image/jpeg', 0.92));
  });
}
let ringPhotoToken = 0;
function renderRingPhoto() {
  const metal = findById(METALS, state.metal), token = ++ringPhotoToken;
  Promise.all([recolorMetal(RING_ORIG, metal.id), recolorMetal(RING_BASE, metal.id)]).then(([o, b]) => {
    if (token === ringPhotoToken) renderRingPhotoNow(o, b, metal);
  });
}

function renderCustomizerControls() {
  document.getElementById('shapes-grid').innerHTML = SHAPES.map(shape => `
    <button
      type="button"
      data-type="shape"
      data-id="${shape.id}"
      aria-pressed="false"
      class="custom-opt flex flex-col items-center justify-center gap-1.5 p-3 rounded-xl border border-line bg-ivory text-obsidian hover:border-tealmark hover:bg-tealsoft transition-all"
    >
      <svg viewBox="28 8 44 44" class="w-8 h-8 stroke-neutral-600 fill-none" stroke-width="1.6" aria-hidden="true">${shape.icon}</svg>
      <span class="text-xs font-medium">${shape.name}</span>
    </button>
  `).join('');

  renderStoneGrid();

  document.getElementById('metals-grid').innerHTML = METALS.map(metal => `
    <button
      type="button"
      data-type="metal"
      data-id="${metal.id}"
      aria-pressed="false"
      class="custom-opt flex items-center gap-3 px-4 py-2.5 rounded-full border border-line bg-ivory text-obsidian hover:border-tealmark hover:bg-tealsoft transition-all"
    >
      <span class="metal-swatch w-5 h-5 rounded-full flex-none border border-black/20" style="--m1:${metal.m1};--m2:${metal.m2};--m3:${metal.m3}"></span>
      <span class="text-sm font-medium">${metal.name}</span>
    </button>
  `).join('');
}

function updateCustomizerView() {
  const stone = findById(STONES, state.stone);
  const shape = findById(SHAPES, state.shape);
  const metal = findById(METALS, state.metal);
  const total = computePrice(stone, shape, metal, state.cluster);

  document.querySelectorAll('.custom-opt').forEach(btn => {
    const selected = state[btn.dataset.type] === btn.dataset.id;
    btn.setAttribute('aria-pressed', String(selected));
    if (selected) {
      btn.classList.remove('bg-ivory', 'border-line', 'text-obsidian');
      btn.classList.add('bg-tealsoft', 'border-tealmark', 'text-obsidian', 'font-semibold', 'ring-1', 'ring-tealmark');
    } else {
      btn.classList.add('bg-ivory', 'border-line', 'text-obsidian');
      btn.classList.remove('bg-tealsoft', 'border-tealmark', 'font-semibold', 'ring-1', 'ring-tealmark');
    }
  });

  const satinBtn = document.getElementById('mode-satin-btn');
  const atelierBtn = document.getElementById('mode-atelier-btn');
  if (state.lighting === 'satin') {
    satinBtn.className = 'px-3 py-1 rounded-full bg-obsidian text-white transition-colors';
    atelierBtn.className = 'px-3 py-1 rounded-full text-neutral-600 hover:text-obsidian transition-colors';
  } else {
    atelierBtn.className = 'px-3 py-1 rounded-full bg-obsidian text-white transition-colors';
    satinBtn.className = 'px-3 py-1 rounded-full text-neutral-600 hover:text-obsidian transition-colors';
  }

  const clusterBtn = document.getElementById('cluster-toggle-btn');
  clusterBtn.setAttribute('aria-pressed', String(state.cluster));
  clusterBtn.textContent = state.cluster ? 'Grappe : Activée' : 'Grappe : Désactivée';

  renderJewelryCanvas();
  document.getElementById('sum-title').textContent = `${stone.name} · ${shape.name}`;
  document.getElementById('sum-sub').textContent = `${metal.finish} · Taille ${state.size}${state.cluster ? ' · Grappe latérale' : ' · Solitaire pur'}`;
  document.getElementById('sum-price').textContent = formatPrice(total);
  document.getElementById('active-shape-label').textContent = shape.name;
  document.getElementById('active-stone-label').textContent = stone.name;
  document.getElementById('sum-stone').src = stone.img;
  renderRingPhoto();
  document.getElementById('active-metal-label').textContent = metal.name;
}

function renderCollections() {
  const filtered = state.filter === 'all'
    ? COLLECTIONS
    : COLLECTIONS.filter(item => item.category === state.filter);

  document.getElementById('collections-grid').innerHTML = filtered.map(item => {
    const stone = findById(STONES, item.stone);
    const shape = findById(SHAPES, item.shape);
    const metal = findById(METALS, item.metal);
    const price = item.price ?? computePrice(stone, shape, metal, item.cluster);
    const detailLabel = item.typeLabel || `${stone.name} · ${shape.name}`;

    return `
      <article class="rounded-2xl bg-white border border-line overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col">
        <div class="aspect-[4/3] overflow-hidden bg-champagne">
          <img
            src="${item.image}"
            onerror="this.onerror=null;this.src='https://placehold.co/800x600/efe5d4/181a1f?text=${encodeURIComponent(item.name)}';"
            alt="${item.name}"
            class="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
          >
        </div>
        <div class="p-6 flex-1 flex flex-col justify-between gap-4">
          <div>
            <div class="flex items-center justify-between gap-2 text-xs text-neutral-500 mb-1.5">
              <span class="inline-flex items-center gap-2">${item.kind === 'accessoire' ? '✧' : stoneSwatch(stone, 'w-5 h-5')}${detailLabel}</span>
              <span>${item.kind === 'accessoire' ? 'Joh_Art' : metal.name}</span>
            </div>
            <h3 class="font-display text-2xl font-semibold text-obsidian">${item.name}</h3>
            <p class="text-sm text-neutral-600 mt-1.5 leading-relaxed">${item.desc}</p>
          </div>

          <div class="pt-4 border-t border-line flex items-center justify-between gap-3">
            <span class="text-base font-semibold text-obsidian">${formatPrice(price)}</span>
            <div class="flex items-center gap-2">
              ${item.kind === 'accessoire' ? '' : `<button
                type="button"
                data-load-preset="${item.id}"
                class="px-3.5 py-2 rounded-full border border-line text-xs uppercase tracking-[0.14em] font-medium text-obsidian hover:bg-sand transition-colors"
              >
                Voir en 3D
              </button>`}
              <button
                type="button"
                data-add-preset="${item.id}"
                class="px-4 py-2 rounded-full bg-obsidian text-white text-xs uppercase tracking-[0.14em] font-medium hover:bg-tealmark transition-colors"
              >
                Ajouter
              </button>
            </div>
          </div>
        </div>
      </article>
    `;
  }).join('');
}

function showToast(message) {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.classList.remove('hidden');
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => {
    toast.classList.add('hidden');
  }, 2600);
}

function addToBag(entry) {
  state.bag.push({
    uid: Date.now() + '-' + Math.random().toString(36).slice(2, 7),
    ...entry
  });
  renderBag();
  showToast(`« ${entry.title} » ajouté à votre écrin.`);
}

function renderBag() {
  const countEl = document.getElementById('bag-count');
  const subtitleEl = document.getElementById('bag-subtitle');
  const itemsEl = document.getElementById('bag-items');
  const totalEl = document.getElementById('bag-total');

  countEl.textContent = String(state.bag.length);
  subtitleEl.textContent = state.bag.length === 0
    ? '0 création sélectionnée'
    : `${state.bag.length} création${state.bag.length > 1 ? 's' : ''} dans l'écrin`;

  if (state.bag.length === 0) {
    itemsEl.innerHTML = `
      <div class="text-center py-10 text-neutral-500">
        <p class="font-display text-2xl text-obsidian mb-1">Votre écrin est vide</p>
        <p class="text-sm">Composez votre bague dans le configurateur ou ajoutez une pièce signature.</p>
      </div>
    `;
    totalEl.textContent = '0 MAD';
    return;
  }

  let total = 0;
  itemsEl.innerHTML = state.bag.map(item => {
    total += item.price;
    return `
      <div class="p-4 rounded-2xl bg-white border border-line flex items-start justify-between gap-4">
        <div>
          <p class="font-display text-xl font-semibold text-obsidian">${item.title}</p>
          <p class="text-xs text-neutral-500 mt-0.5">${item.meta}</p>
          ${item.engraving ? `<p class="text-xs text-tealmark mt-1">Gravure : « ${item.engraving} »</p>` : ''}
          <p class="text-sm font-semibold text-obsidian mt-2">${formatPrice(item.price)}</p>
        </div>
        <button
          type="button"
          data-remove-bag="${item.uid}"
          class="text-xs uppercase tracking-[0.12em] text-neutral-400 hover:text-red-600 transition-colors"
        >
          Retirer
        </button>
      </div>
    `;
  }).join('');

  totalEl.textContent = formatPrice(total);
}

function openBagModal() {
  document.getElementById('bag-feedback').classList.add('hidden');
  const modal = document.getElementById('bag-modal');
  modal.classList.remove('hidden');
  modal.classList.add('flex');
}

function closeBagModal() {
  const modal = document.getElementById('bag-modal');
  modal.classList.add('hidden');
  modal.classList.remove('flex');
}

document.addEventListener('click', event => {
  const groupBtn = event.target.closest('[data-stone-group]');
  if (groupBtn) {
    stoneUI.group = groupBtn.dataset.stoneGroup;
    renderStoneGrid();
    updateCustomizerView();
    return;
  }

  const customBtn = event.target.closest('.custom-opt');
  if (customBtn) {
    state[customBtn.dataset.type] = customBtn.dataset.id;
    updateCustomizerView();
    return;
  }

  const filterBtn = event.target.closest('.filter-btn');
  if (filterBtn) {
    state.filter = filterBtn.dataset.filter;
    document.querySelectorAll('.filter-btn').forEach(btn => {
      const active = btn.dataset.filter === state.filter;
      btn.className = active
        ? 'filter-btn px-4 py-2 rounded-full text-xs uppercase tracking-[0.15em] font-medium bg-obsidian text-white transition-colors'
        : 'filter-btn px-4 py-2 rounded-full text-xs uppercase tracking-[0.15em] font-medium bg-white border border-line text-obsidian hover:bg-tealsoft transition-colors';
    });
    renderCollections();
    return;
  }

  const presetViewBtn = event.target.closest('[data-load-preset]');
  if (presetViewBtn) {
    const preset = findById(COLLECTIONS, presetViewBtn.dataset.loadPreset);
    if (preset) {
      state.stone = preset.stone;
      state.shape = preset.shape;
      state.metal = preset.metal;
      state.cluster = preset.cluster;
      updateCustomizerView();
      document.getElementById('atelier').scrollIntoView({ behavior: 'smooth' });
      showToast(`Aperçu chargé : ${preset.name}`);
    }
    return;
  }

  const presetAddBtn = event.target.closest('[data-add-preset]');
  if (presetAddBtn) {
    const preset = findById(COLLECTIONS, presetAddBtn.dataset.addPreset);
    if (preset) {
      const stone = findById(STONES, preset.stone);
      const shape = findById(SHAPES, preset.shape);
      const metal = findById(METALS, preset.metal);
      addToBag({
        title: preset.name,
        engraving: '',
        price: preset.price ?? computePrice(stone, shape, metal, preset.cluster),
        meta: preset.kind === 'accessoire' ? `${preset.typeLabel} · prix indicatif` : `${stone.name} · ${shape.name} · ${metal.finish} · Taille ${state.size}`
      });
    }
    return;
  }

  const removeBagBtn = event.target.closest('[data-remove-bag]');
  if (removeBagBtn) {
    state.bag = state.bag.filter(item => item.uid !== removeBagBtn.dataset.removeBag);
    renderBag();
  }
});

document.getElementById('mode-satin-btn').addEventListener('click', () => {
  state.lighting = 'satin';
  updateCustomizerView();
});

document.getElementById('mode-atelier-btn').addEventListener('click', () => {
  state.lighting = 'atelier';
  updateCustomizerView();
});

document.getElementById('cluster-toggle-btn').addEventListener('click', () => {
  state.cluster = !state.cluster;
  updateCustomizerView();
});

document.getElementById('ring-size-select').addEventListener('change', event => {
  state.size = event.target.value;
  updateCustomizerView();
});

document.getElementById('engraving-input').addEventListener('input', event => {
  state.engraving = event.target.value.trim();
});

document.getElementById('add-custom-btn').addEventListener('click', () => {
  const stone = findById(STONES, state.stone);
  const shape = findById(SHAPES, state.shape);
  const metal = findById(METALS, state.metal);

  addToBag({
    title: `Bague ${shape.name} — ${stone.name}`,
    meta: `${metal.finish} · Taille ${state.size}${state.cluster ? ' · Grappe latérale' : ''}`,
    engraving: state.engraving,
    price: computePrice(stone, shape, metal, state.cluster)
  });
});

document.getElementById('open-bag-btn').addEventListener('click', openBagModal);
document.getElementById('open-bag-secondary').addEventListener('click', openBagModal);
document.getElementById('close-bag-btn').addEventListener('click', closeBagModal);

document.getElementById('bag-modal').addEventListener('click', event => {
  if (event.target === event.currentTarget) {
    closeBagModal();
  }
});

document.getElementById('checkout-btn').addEventListener('click', () => {
  const feedback = document.getElementById('bag-feedback');
  if (!state.bag.length) {
    feedback.textContent = 'Ajoutez au moins une création à votre écrin avant de confirmer.';
    feedback.classList.remove('hidden'); return;
  }
  const customer = JSON.parse(localStorage.getItem('ja-profile') || 'null');
  if (!customer) {
    feedback.textContent = 'Pour envoyer votre demande, créez d’abord votre profil dans la section « Mon compte ».';
    feedback.classList.remove('hidden');
    closeBagModal();
    document.getElementById('espace-client').scrollIntoView({behavior:'smooth'});
    return;
  }
  const orders = JSON.parse(localStorage.getItem('ja-orders') || '[]');
  const code = 'JA-' + new Date().getFullYear() + '-' + String(Date.now()).slice(-6);
  const total = state.bag.reduce((s,x)=>s+(Number(x.price)||0),0);
  orders.push({code,items:state.bag.map(x=>({...x})),total,status:'En attente de confirmation',date:new Date().toISOString(),customer:customer.name});
  localStorage.setItem('ja-orders',JSON.stringify(orders));
  state.bag=[]; renderBag(); updateAdminPanel();
  feedback.textContent = `Demande enregistrée en mode démonstration. Votre référence : ${code}. Retrouvez-la dans « Suivi de commande ». Aucun paiement n’a été effectué.`;
  feedback.classList.remove('hidden');
  document.getElementById('tracking-code').value=code;
  document.getElementById('tracking-result').textContent='Référence créée : '+code+' — En attente de confirmation.';
});

document.getElementById('mobile-menu-btn').addEventListener('click', () => {
  document.getElementById('mobile-menu').classList.toggle('hidden');
});

document.querySelectorAll('#mobile-menu a').forEach(link => {
  link.addEventListener('click', () => {
    document.getElementById('mobile-menu').classList.add('hidden');
  });
});

renderCustomizerControls();
updateCustomizerView();
renderCollections();
renderBag();

// ---- Pack Traditionnel
const PACK_OFFERS = {
  mdema: { title: 'La Mdema', price: 4500, meta: 'Ceinture mdema seule' },
  pack: { title: 'Pack Traditionnel', price: 12900, meta: 'Mdema + bracelet royal · écrin velours' },
  prestige: { title: 'Coffret Prestige', price: 16900, meta: 'Mdema + bracelet + boucles d\'oreilles · écrin & certificat' }
};
const packVal = name => (document.querySelector(`input[name="${name}"]:checked`) || {}).value;
function updatePackTotal() {
  document.getElementById('pack-total').textContent = formatPrice(PACK_OFFERS[packVal('pack-offer')].price);
}
document.querySelectorAll('#pack-traditionnel input[type=radio]').forEach(i => i.addEventListener('change', updatePackTotal));
document.querySelectorAll('[data-pack-thumb]').forEach(btn => btn.addEventListener('click', () => {
  document.getElementById('pack-main').src = btn.querySelector('img').src;
  document.querySelectorAll('.pack-thumb').forEach(t => { t.classList.remove('border-[#D9B66F]'); t.classList.add('border-transparent', 'opacity-70'); });
  btn.classList.add('border-[#D9B66F]'); btn.classList.remove('border-transparent', 'opacity-70');
}));
document.getElementById('pack-add-btn').addEventListener('click', () => {
  const o = PACK_OFFERS[packVal('pack-offer')];
  addToBag({
    title: o.title + ' — Mdema',
    meta: `${o.meta} · Pierres ${packVal('pack-gem')} · Taille ${packVal('pack-size')}`,
    engraving: document.getElementById('pack-engraving').value.trim(),
    price: o.price
  });
});

// ===== Joh_Art : modules complémentaires (prototype local, sans serveur) =====
const jaStore = {
  get(key, fallback=[]){ try{return JSON.parse(localStorage.getItem(key)) ?? fallback}catch(e){return fallback} },
  set(key,value){ try{localStorage.setItem(key,JSON.stringify(value))}catch(e){} }
};
function jaNotice(message){
  const notices=jaStore.get('ja-notices',[]);
  notices.unshift({message,date:new Date().toLocaleString('fr-FR')});
  jaStore.set('ja-notices',notices.slice(0,12));
  renderNotices();
}
function renderNotices(){
  const el=document.getElementById('notice-list'); if(!el)return;
  const n=jaStore.get('ja-notices',[]);
  el.innerHTML=n.length?n.map(x=>`<div class="border-b border-line py-2"><b>${escapeJa(x.message)}</b><div class="text-xs text-neutral-500">${escapeJa(x.date)}</div></div>`).join(''):'Aucune notification pour le moment.';
}
function escapeJa(s){return String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function updateAdminPanel(){
  const orders=jaStore.get('ja-orders',[]), rentals=jaStore.get('ja-rentals',[]), reviews=jaStore.get('ja-reviews',[]);
  const put=(id,v)=>{const e=document.getElementById(id);if(e)e.textContent=v};
  put('admin-orders-count',orders.length);put('admin-rentals-count',rentals.length);put('admin-reviews-count',reviews.length);
}
function renderReviews(){
  const el=document.getElementById('review-list');if(!el)return;
  const reviews=jaStore.get('ja-reviews',[]);
  el.innerHTML=reviews.length?reviews.slice().reverse().map(r=>`<article class="rounded-xl bg-sand p-4"><div class="text-amber-600">${'★'.repeat(r.rating)}${'☆'.repeat(5-r.rating)}</div><b>${escapeJa(r.name)}</b><p class="ja-muted mt-1">${escapeJa(r.text)}</p></article>`).join(''):'<p class="ja-muted">Aucun avis publié pour le moment.</p>';
}
document.querySelectorAll('[data-service]').forEach(btn=>btn.addEventListener('click',()=>{
  const service=btn.dataset.service;
  document.getElementById('advice-question').value='Je souhaite une demande : '+service;
  document.getElementById('advice-form').scrollIntoView({behavior:'smooth',block:'center'});
}));
document.getElementById('gift-find')?.addEventListener('click',()=>{
  const budget=Math.max(0,Number(document.getElementById('gift-budget').value)||0);
  const occasion=document.getElementById('gift-occasion').value;
  const ideas=[{name:'Bracelet délicat',price:650},{name:'Pendentif personnalisé',price:950},{name:'Bague pierre de couleur',price:1450},{name:'Coffret cadeau sur mesure',price:1800}].filter(x=>x.price<=budget);
  document.getElementById('gift-result').textContent=ideas.length?`Pour ${occasion} : ${ideas.map(x=>x.name+' ('+formatPrice(x.price)+')').join(' · ')}. Prix indicatifs de démonstration.`:'Aucune suggestion dans ce budget. Essayez un budget différent ou contactez notre atelier.';
});
document.getElementById('sketch-send')?.addEventListener('click',()=>{
  const file=document.getElementById('sketch-file').files[0],name=document.getElementById('sketch-name').value.trim();
  const out=document.getElementById('sketch-feedback');
  if(!file||!name){out.textContent='Ajoutez un fichier et indiquez votre nom.';return;}
  if(file.size>8*1024*1024){out.textContent='Le fichier dépasse 8 Mo. Choisissez un fichier plus léger.';return;}
  jaNotice('Croquis prêt à être transmis : '+file.name+' (envoi réel à connecter au serveur).');
  out.textContent=`Fichier « ${file.name} » sélectionné. La demande est préparée localement ; le transfert à l’atelier nécessite le serveur Joh_Art.`;
});
document.getElementById('box-save')?.addEventListener('click',()=>{
  jaStore.set('ja-packaging',{style:document.getElementById('box-style').value,message:document.getElementById('box-message').value});
  jaNotice('Préférence de packaging enregistrée.');showToast('Votre préférence d’écrin est enregistrée.');
});
document.getElementById('rental-form')?.addEventListener('submit',e=>{
  e.preventDefault();
  const start=document.getElementById('rental-start').value,end=document.getElementById('rental-end').value;
  if(end<start){document.getElementById('rental-feedback').textContent='La date de retour doit être postérieure ou égale à la date de début.';return;}
  const rentals=jaStore.get('ja-rentals',[]);
  const request={id:'LOC-'+Date.now().toString().slice(-6),item:document.getElementById('rental-item').value,start,end,name:document.getElementById('rental-name').value,email:document.getElementById('rental-email').value,purpose:document.getElementById('rental-purpose').value,status:'À confirmer'};
  rentals.push(request);jaStore.set('ja-rentals',rentals);updateAdminPanel();jaNotice('Demande de location '+request.id+' enregistrée localement.');
  document.getElementById('rental-feedback').textContent=`Demande ${request.id} enregistrée dans cette démonstration. L’atelier doit confirmer la disponibilité, le prix, la caution et le contrat.`;
  e.target.reset();
});
document.getElementById('account-form')?.addEventListener('submit',e=>{
  e.preventDefault();
  const profile={name:document.getElementById('account-name').value.trim(),email:document.getElementById('account-email').value.trim(),phone:document.getElementById('account-phone').value.trim()};
  jaStore.set('ja-profile',profile);document.getElementById('account-feedback').textContent='Profil enregistré dans ce navigateur. La création d’un compte sécurisé nécessite un serveur.';
  jaNotice('Profil local enregistré.'); 
});
document.getElementById('tracking-form')?.addEventListener('submit',e=>{
  e.preventDefault();const code=document.getElementById('tracking-code').value.trim().toUpperCase();
  const order=jaStore.get('ja-orders',[]).find(o=>o.code.toUpperCase()===code);
  document.getElementById('tracking-result').textContent=order?`Commande ${order.code} · ${order.status} · Total estimé ${formatPrice(order.total)} · ${new Date(order.date).toLocaleDateString('fr-FR')}`:'Référence introuvable sur cet appareil. Vérifiez le code ou utilisez le navigateur où la demande a été créée.';
});
document.getElementById('review-form')?.addEventListener('submit',e=>{
  e.preventDefault();const reviews=jaStore.get('ja-reviews',[]);
  reviews.push({name:document.getElementById('review-name').value.trim(),rating:Number(document.getElementById('review-rating').value),text:document.getElementById('review-text').value.trim(),date:new Date().toISOString()});
  jaStore.set('ja-reviews',reviews);renderReviews();updateAdminPanel();jaNotice('Votre avis a été ajouté à la démonstration.');e.target.reset();
});
document.getElementById('advice-form')?.addEventListener('submit',e=>{
  e.preventDefault();const q=document.getElementById('advice-question').value.trim();
  jaNotice('Demande de conseil préparée : '+q.slice(0,80));
  document.getElementById('advice-feedback').textContent='Votre demande est préparée localement. Connectez un service e-mail ou un serveur pour la transmettre réellement.';
  e.target.reset();
});
document.getElementById('admin-status-form')?.addEventListener('submit',e=>{
  e.preventDefault();const code=document.getElementById('admin-code').value.trim().toUpperCase(),status=document.getElementById('admin-status').value;
  const orders=jaStore.get('ja-orders',[]),order=orders.find(o=>o.code.toUpperCase()===code);
  if(!order){document.getElementById('admin-feedback').textContent='Commande introuvable sur cet appareil.';return;}
  order.status=status;jaStore.set('ja-orders',orders);jaNotice(`Commande ${code} : ${status}.`);
  document.getElementById('admin-feedback').textContent=`Statut de ${code} mis à jour : ${status}.`; 
});
document.getElementById('admin-refresh')?.addEventListener('click',updateAdminPanel);
function setMapSearch(query){
  const q=encodeURIComponent(query);
  document.getElementById('ja-map').src=`https://www.openstreetmap.org/export/embed.html?search=${q}`;
  document.getElementById('map-directions').href=`https://www.openstreetmap.org/search?query=${q}`;
}
document.getElementById('show-address')?.addEventListener('click',()=>{
  const q=document.getElementById('atelier-address').value.trim();
  if(!q){document.getElementById('location-feedback').textContent='Saisissez une adresse pour afficher la carte.';return;}
  setMapSearch(q);document.getElementById('location-feedback').textContent='Carte mise à jour pour : '+q+'. Vérifiez que le repère correspond à l’adresse réelle de l’atelier.';
});
document.getElementById('locate-me')?.addEventListener('click',()=>{
  const feedback=document.getElementById('location-feedback');
  if(!navigator.geolocation){feedback.textContent='La géolocalisation n’est pas disponible dans ce navigateur.';return;}
  feedback.textContent='Demande d’autorisation de localisation…';
  navigator.geolocation.getCurrentPosition(pos=>{
    const lat=pos.coords.latitude,lon=pos.coords.longitude;
    document.getElementById('ja-map').src=`https://www.openstreetmap.org/export/embed.html?bbox=${lon-.015}%2C${lat-.01}%2C${lon+.015}%2C${lat+.01}&layer=mapnik&marker=${lat}%2C${lon}`;
    document.getElementById('map-directions').href=`https://www.openstreetmap.org/directions?from=${lat}%2C${lon}`;
    feedback.textContent='Votre position a été affichée dans la carte. Elle n’est pas enregistrée par ce prototype.';
  },err=>{feedback.textContent=err.code===1?'Autorisation refusée. Vous pouvez saisir l’adresse manuellement.':'Position indisponible. Réessayez ou saisissez une adresse.';},{enableHighAccuracy:true,timeout:10000});
});
renderNotices();renderReviews();updateAdminPanel();


// Catalogue des articles recommandés selon l'occasion sélectionnée.
const occasionCatalog={
 mariage:{title:'Sélection spéciale mariage',desc:'Des bagues pour dire oui : solitaires, halos et alliances assorties.',items:[
  ['Bague solitaire ovale & alliance diamantée','Un diamant ovale serti sur or, accompagné de sa fine alliance en pavé de diamants','À partir de 3 400 MAD','bague','assets/img-82.jpg'],
  ['Bague trilogie poire en or jaune','Un diamant poire encadré de deux poires, serti sur un anneau fin en or jaune','À partir de 3 900 MAD','bague','assets/img-83.jpg'],
  ['Bague solitaire coussin sertie clos','Un diamant coussin serti clos sur un anneau fin en or, pour un mariage tout en douceur','À partir de 2 900 MAD','bague','assets/img-84.jpg']]},
 anniversaire:{title:'Sélection anniversaire',desc:'Des cadeaux précieux pour célébrer une personne spéciale.',items:[
  ['Collier prénom','Un pendentif personnalisé avec prénom ou initiales','790 MAD','collier','assets/img-85.jpg'],
  ['Bague pierre de naissance','Une pierre colorée pour un cadeau personnel','1 250 MAD','bague','assets/img-86.jpg'],
  ['Bracelet délicat','Un bijou facile à porter chaque jour','590 MAD','bracelet','assets/img-87.jpg']]},
 fiancailles:{title:'Sélection fiançailles',desc:'Des pièces symboliques pour célébrer votre engagement.',items:[
  ['Bague de fiançailles','Une bague personnalisable selon la pierre et le métal','À partir de 2 900 MAD','bague','assets/img-88.jpg'],
  ['Duo de bracelets','Deux bracelets assortis à personnaliser','1 100 MAD','duo','assets/img-89.jpg'],
  ['Coffret souvenir','Un écrin avec gravure personnalisée','350 MAD','coffret','assets/img-90.jpg']]},
 diplome:{title:'Sélection remise de diplôme',desc:'Des bijoux et pendentifs pour marquer une réussite importante.',items:[
  ['Pendentif toque de diplômé(e)','Un charm toque et diplôme en or, à porter en pendentif','320 MAD','broche','assets/img-91.jpg'],
  ['Bracelet à breloques','Un bracelet à personnaliser avec des breloques pour célébrer la réussite','550 MAD','bracelet','assets/img-92.jpg'],
  ['Collier minimaliste','Un cadeau élégant à porter au quotidien','690 MAD','collier','assets/img-93.jpg']]},
 saintvalentin:{title:'Sélection Saint-Valentin',desc:'Des créations délicates pour dire je t’aime.',items:[
  ['Pendentif cœur','Un pendentif personnalisable','720 MAD','coeur','assets/img-94.jpg'],
  ['Bracelet duo','Deux bracelets à offrir ensemble','990 MAD','duo','assets/img-95.jpg'],
  ['Bague romantique','Une bague avec pierre rose ou rouge','1 390 MAD','bague','assets/img-96.jpg']]},
 fete:{title:'Sélection fête & cadeau',desc:'Des idées raffinées pour remercier, surprendre ou faire plaisir.',items:[
  ['Boucles d’oreilles','Une paire élégante pour toutes les occasions','490 MAD','boucles','assets/img-97.jpg'],
  ['Coffret cadeau','Un bijou présenté dans un écrin personnalisé','À partir de 850 MAD','coffret','assets/img-98.jpg'],
  ['Broche personnalisée','Une création avec message ou symbole','390 MAD','broche','assets/img-99.jpg']]}
};
const occasionPhotos={"mariage":"assets/img-09.jpg", "anniversaire":"assets/img-10.jpg", "fiancailles":"assets/img-11.jpg", "diplome":"assets/img-12.jpg", "saintvalentin":"assets/img-13.jpg", "fete":"assets/img-14.jpg"};
function renderOccasion(key){
 const data=occasionCatalog[key];if(!data)return;
 document.getElementById('occasion-title').textContent=data.title;
 document.getElementById('occasion-description').textContent=data.desc;
 document.querySelectorAll('.occasion-tab').forEach(b=>{
  const active=b.dataset.occasion===key;b.setAttribute('aria-pressed',String(active));
  b.style.background=active?'#1f0202':'#fff';b.style.color=active?'#fff':'#302b28';
 });
 document.getElementById('occasion-products').innerHTML=data.items.map((item,i)=>{
  const amount=Number((item[2].match(/[0-9][0-9 ]*/) || ['0'])[0].replace(/\s/g,''));
  return `<article class="rounded-xl border border-line p-3 bg-white overflow-hidden">
   <img src="${item[4]||occasionPhotos[key]}" alt="${item[4]?item[0]:'Inspiration '+data.title+' pour bijoux Joh_Art'}" loading="lazy" class="w-full ${item[4]?'aspect-square':'h-36 sm:h-44'} object-cover rounded-lg mb-3">
   <h4 class="font-display text-xl">${item[0]}</h4><p class="ja-muted my-2">${item[1]}</p>
   <div class="flex flex-wrap items-center justify-between gap-2"><b class="text-sm">${item[2]}</b><button class="ja-pill occasion-request" data-item="${item[0]}">Demander</button></div>
   <button class="ja-btn w-full mt-3" data-bag-item="${item[0]}" data-price="${amount}" data-meta="${data.title} · prix indicatif">Ajouter au panier</button>
  </article>`;
 }).join('');
 document.querySelectorAll('.occasion-request').forEach(b=>b.addEventListener('click',()=>{
  document.getElementById('advice-question').value='Je souhaite des informations sur : '+b.dataset.item+' ('+data.title+')';
  document.getElementById('advice-form').scrollIntoView({behavior:'smooth',block:'center'});
 }));
}
document.querySelectorAll('.occasion-tab').forEach(b=>b.addEventListener('click',()=>renderOccasion(b.dataset.occasion)));
renderOccasion('mariage');


// Demandes de broches : préremplir le formulaire de conseil.
document.querySelectorAll('.brooch-request').forEach(button => button.addEventListener('click', () => {
  const question = document.getElementById('advice-question');
  if (question) question.value = 'Je souhaite des informations et une personnalisation pour : ' + button.dataset.brooch;
  document.getElementById('advice-form')?.scrollIntoView({behavior:'smooth', block:'center'});
}));
// Génération locale d'une attestation PDF téléchargeable.
const certificateForm = document.getElementById('certificate-form');
if (certificateForm) certificateForm.addEventListener('submit', event => {
  event.preventDefault();
  const feedback = document.getElementById('certificate-feedback');
  const value = id => (document.getElementById(id)?.value || '').trim();
  const client=value('cert-client'), ref=value('cert-reference'), product=value('cert-product'), material=value('cert-material'), stones=value('cert-stones') || 'Non précisés', date=value('cert-date');
  if (!client || !ref || !product || !material || !date) {
    feedback.textContent = 'Veuillez remplir les champs obligatoires avant de télécharger votre certificat.';
    return;
  }
  const safeRef = ref.replace(/[^a-z0-9_-]/gi,'_') || 'creation';
  if (window.jspdf && window.jspdf.jsPDF) {
    const doc = new window.jspdf.jsPDF({unit:'mm', format:'a4'});
    doc.setFillColor(31,2,2); doc.rect(0,0,210,297,'F');
    doc.setDrawColor(215,180,115); doc.setLineWidth(1.1); doc.rect(12,12,186,273);
    doc.setLineWidth(.35); doc.rect(16,16,178,265);
    doc.setTextColor(231,203,151); doc.setFont('helvetica','bold'); doc.setFontSize(25); doc.text('Joh_Art',105,43,{align:'center'});
    doc.setFont('helvetica','normal'); doc.setFontSize(10); doc.text('ATELIER DE CREATION DE BIJOUX',105,51,{align:'center'});
    doc.setFontSize(20); doc.text('ATTESTATION DE CREATION',105,77,{align:'center'});
    doc.setTextColor(255,248,237); doc.setFontSize(12); doc.text('La maison Joh_Art atteste que la creation suivante est enregistree au nom de :',105,99,{align:'center',maxWidth:150});
    doc.setTextColor(231,203,151); doc.setFont('helvetica','bold'); doc.setFontSize(16); doc.text(client,105,119,{align:'center',maxWidth:160});
    doc.setDrawColor(215,180,115); doc.line(35,129,175,129);
    const rows=[['Bijou',product],['Reference',ref],['Materiaux',material],['Pierres / ornements',stones],['Date',date]];
    let y=151; rows.forEach(([label,val])=>{doc.setTextColor(231,203,151);doc.setFont('helvetica','bold');doc.setFontSize(11);doc.text(label+' :',38,y);doc.setTextColor(255,248,237);doc.setFont('helvetica','normal');doc.text(String(val),83,y,{maxWidth:88});y+=17;});
    doc.setTextColor(231,203,151); doc.setFontSize(10); doc.text('Merci d’avoir choisi Joh_Art.',105,239,{align:'center'});
    doc.setTextColor(255,248,237); doc.setFontSize(8); doc.text('Attestation editee par Joh_Art sur la base des informations fournies. Ne constitue pas un certificat gemmologique independant.',105,257,{align:'center',maxWidth:150});
    doc.setTextColor(231,203,151); doc.setFontSize(10); doc.text('Joh_Art  -  Marrakech, Maroc',105,271,{align:'center'});
    doc.save('Certificat_Joh_Art_'+safeRef+'.pdf');
    feedback.textContent = 'Votre certificat PDF a été généré. Le téléchargement devrait commencer automatiquement.';
  } else {
    const printable = `<!doctype html><html lang="fr"><meta charset="utf-8"><title>Certificat Joh_Art</title><style>body{font-family:Georgia,serif;background:#1f0202;color:#fff8ed;padding:36px}.frame{border:3px double #d7b473;padding:48px;text-align:center;min-height:80vh}h1{color:#e7cb97;letter-spacing:5px}h2{color:#e7cb97;margin:45px 0}table{margin:35px auto;text-align:left;border-collapse:collapse}td{padding:12px 22px;border-bottom:1px solid #8b6b45}.label{color:#e7cb97}@media print{body{margin:0}}</style><div class="frame"><h1>Joh_Art</h1><p>ATELIER DE CRÉATION DE BIJOUX</p><h2>ATTESTATION DE CRÉATION</h2><p>La maison Joh_Art atteste que la création suivante est enregistrée au nom de :</p><h2>${client.replace(/[&<>]/g,'')}</h2><table>${[['Bijou',product],['Référence',ref],['Matériaux',material],['Pierres / ornements',stones],['Date',date]].map(([a,b])=>`<tr><td class="label">${a}</td><td>${String(b).replace(/[&<>]/g,'')}</td></tr>`).join('')}</table><p>Merci d’avoir choisi Joh_Art.</p><small>Attestation éditée par Joh_Art sur la base des informations fournies. Ne constitue pas un certificat gemmologique indépendant.</small></div><script>window.onload=()=>window.print()<\/script></html>`;
    const w=window.open('', '_blank');
    if (w) { w.document.write(printable); w.document.close(); feedback.textContent='La fenêtre d’impression est ouverte : choisissez « Enregistrer au format PDF ». '; }
    else feedback.textContent='Autorisez les fenêtres contextuelles pour enregistrer votre certificat en PDF.';
  }
});

// Ajout au panier des broches et des articles affichés selon l'occasion.
document.addEventListener('click', event => {
  const button = event.target.closest('[data-bag-item]');
  if (!button) return;
  const price = Number(button.dataset.price || 0);
  addToBag({
    title: button.dataset.bagItem,
    meta: button.dataset.meta || 'Article Joh_Art · détails à confirmer',
    price
  });
  openBagModal();
});