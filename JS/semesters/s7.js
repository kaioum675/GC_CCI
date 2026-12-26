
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

const TO_CONFIRM = [
    { id: "final", label: "Note finale (mode à confirmer)", weight: 100 }
];

export default {
    id: "S7",
    name: "Semestre 7",

    modules: [
        {
            code: "CCI 7.1",
            name: "Dynamique des Structures",
            coefficient: 3,
            credits: 4,
            assessments: CC_40_60
        },
        {
            code: "CCI 7.2",
            name: "Mécanique des Milieux Continus",
            coefficient: 2,
            credits: 4,
            assessments: CC_40_60
        },
        {
            code: "CCI 7.3",
            name: "Charpente Métallique",
            coefficient: 2,
            credits: 4,
            assessments: CC_40_60
        },
        {
            code: "CCI 7.4",
            name: "Structure en Béton Armé 1",
            coefficient: 2,
            credits: 4,
            assessments: CC_40_60
        },
        {
            code: "CCI 7.5",
            name: "Fondation et Soutènement",
            coefficient: 2,
            credits: 4,
            assessments: CC_40_60
        },
        {
            code: "CCI 7.6",
            name: "Calcul Assisté par Ordinateur",
            coefficient: 2,
            credits: 2,
            assessments: EXAM_100
        },
        {
            code: "CCI 7.7",
            name: "Dessin Assisté par Ordinateur",
            coefficient: 2,
            credits: 2,
            assessments: CC_100
        },
        {
            code: "CCI 7.8",
            name: "Code des Marchés Publics",
            coefficient: 1,
            credits: 2,
            assessments: EXAM_100
        },
        {
            code: "CCI 7.9",
            name: "Projet Professional personnal",
            coefficient: 1,
            credits: 2,
            assessments: CC_100
        },
        {
            code: "CCI 7.10",
            name: "Programmation en Python",
            coefficient: 2,
            credits: 2,
            assessments: EXAM_100,
        }
    ]
};
