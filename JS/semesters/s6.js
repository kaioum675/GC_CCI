
const CC_40_60 = [
    { id: "continuous", label: "Contrôle continu", weight: 40 },
    { id: "exam", label: "Examen final", weight: 60 }
];

const SOIL_ASSESSMENTS = [
    { id: "td", label: "TD", weight: 20 },
    { id: "tp", label: "TP", weight: 20 },
    { id: "exam", label: "Examen final", weight: 60 }
];

const CC_100 = [
    { id: "continuous", label: "Évaluation continue", weight: 100 }
];

const EXAM_100 = [
    { id: "exam", label: "Examen final", weight: 100 }
];

export default {
    id: "S6",
    name: "Semestre 6",

    modules: [
        {
            code: "CCI 6.1",
            name: "Résistance des Matériaux 3",
            coefficient: 2,
            credits: 4,
            assessments: CC_40_60
        },
        {
            code: "CCI 6.2",
            name: "Béton Armé 2",
            coefficient: 2,
            credits: 4,
            assessments: CC_40_60
        },
        {
            code: "CCI 6.3",
            name: "Mécanique des Sols 2",
            coefficient: 3,
            credits: 5,
            assessments: SOIL_ASSESSMENTS
        },
        {
            code: "CCI 6.4",
            name: "Charpentes Métalliques 3",
            coefficient: 2,
            credits: 4,
            assessments: CC_40_60
        },
        {
            code: "CCI 6.5",
            name: "Matériaux de Construction 2",
            coefficient: 2,
            credits: 3,
            assessments: CC_40_60
        },
        {
            code: "CCI 6.6",
            name: "Dessin de bâtiment 2",
            coefficient: 2,
            credits: 2,
            assessments: CC_40_60
        },
        {
            code: "CCI 6.7",
            name: "Topographie 2",
            coefficient: 2,
            credits: 2,
            assessments: CC_40_60
        },
        {
            code: "CCI 6.8",
            name: "Stage en entreprise 1",
            coefficient: 1,
            credits: 1,
            assessments: CC_100
        },
        {
            code: "CCI 6.9",
            name: "Transfert Thermique",
            coefficient: 1,
            credits: 2,
            assessments: CC_100
        },
        {
            code: "CCI 6.10",
            name: "Normes et règlements",
            coefficient: 1,
            credits: 2,
            assessments: CC_100
        },
        {
            code: "CCI 6.11",
            name: "Entrepreneuriat et Lean start-up",
            coefficient: 1,
            credits: 1,
            assessments: EXAM_100
        }
    ]
};
