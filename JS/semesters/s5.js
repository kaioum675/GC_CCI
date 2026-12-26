
const CC_40_60 = [
    { id: "continuous", label: "Contrôle continu", weight: 40 },
    { id: "exam", label: "Examen final", weight: 60 }
];

const SOIL_ASSESSMENTS = [
    { id: "td", label: "TD", weight: 20 },
    { id: "tp", label: "TP", weight: 20 },
    { id: "exam", label: "Examen final", weight: 60 }
];

const EXAM_100 = [
    { id: "exam", label: "Examen final", weight: 100 }
];

export default {
    id: "S5",
    name: "Semestre 5",

    modules: [
        {
            code: "CCI 5.1",
            name: "Résistance des Matériaux 2",
            coefficient: 2,
            credits: 4,
            assessments: CC_40_60
        },
        {
            code: "CCI 5.2",
            name: "Béton Armé 1",
            coefficient: 2,
            credits: 4,
            assessments: CC_40_60
        },
        {
            code: "CCI 5.3",
            name: "Mécanique des Sols 1",
            coefficient: 3,
            credits: 5,
            assessments: SOIL_ASSESSMENTS
        },
        {
            code: "CCI 5.4",
            name: "Charpentes Métalliques 2",
            coefficient: 2,
            credits: 4,
            assessments: CC_40_60
        },
        {
            code: "CCI 5.5",
            name: "Matériaux de Construction 1",
            coefficient: 2,
            credits: 3,
            assessments: CC_40_60
        },
        {
            code: "CCI 5.6",
            name: "Géologie",
            coefficient: 1,
            credits: 2,
            assessments: EXAM_100
        },
        {
            code: "CCI 5.7",
            name: "Dessin bâtiment 1",
            coefficient: 3,
            credits: 3,
            assessments: CC_40_60
        },
        {
            code: "CCI 5.8",
            name: "Topographie 1",
            coefficient: 2,
            credits: 2,
            assessments: CC_40_60
        },
        {
            code: "CCI 5.9",
            name: "Procédés Généraux de Construction",
            coefficient: 1,
            credits: 2,
            assessments: EXAM_100
        },
        {
            code: "CCI 5.10",
            name: "Notions sur les ouvrages d'art",
            coefficient: 1,
            credits: 1,
            assessments: CC_40_60
        }
    ]
};
