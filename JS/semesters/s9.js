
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
    id: "S9",
    name: "Semestre 9",

    modules: [
        { code: "CCI 9.1", name: "Théorie de la Plasticité", coefficient: 2, credits: 4, assessments: CC_40_60 },
        { code: "CCI 9.2", name: "M.E.F", coefficient: 2, credits: 4, assessments: CC_40_60 },
        { code: "CCI 9.3", name: "Béton Précontraint", coefficient: 2, credits: 4, assessments: CC_40_60 },
        { code: "CCI 9.4", name: "Génie Parasismique", coefficient: 2, credits: 3, assessments: CC_40_60 },
        { code: "CCI 9.5", name: "Structure en CM 2", coefficient: 2, credits: 3, assessments: CC_40_60 },
        { code: "CCI 9.6", name: "Ouvrages Spéciaux", coefficient: 2, credits: 3, assessments: CC_40_60 },
        { code: "CCI 9.7", name: "Projet Structure", coefficient: 1, credits: 2, assessments: CC_100 },
        { code: "CCI 9.8", name: "Code des Marchés", coefficient: 1, credits: 2, assessments: EXAM_100 },
        { code: "CCI 9.9", name: "Modélisation des Structures", coefficient: 2, credits: 2, assessments: CC_100 },
        { code: "CCI 9.10", name: "Métré et estimation des prix", coefficient: 1, credits: 1, assessments: CC_100 },
        { code: "CCI 9.11", name: "Recherche documentaire et Conception de mémoire", coefficient: 1, credits: 1, assessments: EXAM_100 },
        { code: "CCI 9.12", name: "Pathologie et réhabilitation des Ouvrages", coefficient: 1, credits: 1, assessments: EXAM_100 }
    ]
};
