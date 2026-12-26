
const CC_40_60 = [
    { id: "continuous", label: "Contrôle continu", weight: 40 },
    { id: "exam", label: "Examen final", weight: 60 }
];

const EXAM_100 = [
    { id: "exam", label: "Examen final", weight: 100 }
];

const CC_100 = [
    { id: "continuous", label: "Évaluation continue", weight: 100 }
];

export default {
    id: "S8",
    name: "Semestre 8",

    modules: [
        { code: "CCI 8.1", name: "Dynamique des Structures 2", coefficient: 2, credits: 4, assessments: CC_40_60 },
        { code: "CCI 8.2", name: "M.M.C. 2", coefficient: 2, credits: 4, assessments: CC_40_60 },
        { code: "CCI 8.3", name: "Charpentes Métalliques 2", coefficient: 2, credits: 4, assessments: CC_40_60 },
        { code: "CCI 8.4", name: "Structure en BA 2", coefficient: 2, credits: 3, assessments: CC_40_60 },
        { code: "CCI 8.5", name: "Structure en CM 1", coefficient: 2, credits: 3, assessments: CC_40_60 },
        { code: "CCI 8.6", name: "Équipement de Bâtiment", coefficient: 2, credits: 3, assessments: CC_40_60 },
        { code: "CCI 8.7", name: "Voiries et Réseaux Divers", coefficient: 2, credits: 3, assessments: EXAM_100 },
        { code: "CCI 8.8", name: "Management des Projets et Planification", coefficient: 2, credits: 3, assessments: EXAM_100 },
        { code: "CCI 8.9", name: "Stage en entreprise 2", coefficient: 1, credits: 1, assessments: CC_100 },
        { code: "CCI 8.10", name: "Respect des normes et règles d'éthique et d'intégrité", coefficient: 1, credits: 1, assessments: EXAM_100 },
        { code: "CCI 8.11", name: "Développement durable des constructions", coefficient: 1, credits: 1, assessments: EXAM_100 }
    ]
};
