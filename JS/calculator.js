
/**
 * CCI Grade - Calculation Engine
 * One calculation engine for semesters S5 to S9.
 */

export function calculateModuleGrade(module, marks = {}) {
    const assessments = module.assessments;

    if (!Array.isArray(assessments) || assessments.length === 0) {
        return { complete: false, error: "Missing evaluation setup" };
    }

    const totalWeight = assessments.reduce(
        (sum, item) => sum + item.weight,
        0
    );

    if (Math.abs(totalWeight - 100) > 0.001) {
        return { complete: false, error: "Evaluation weights must equal 100%" };
    }

    let weightedTotal = 0;

    for (const assessment of assessments) {
        const rawMark = marks[assessment.id];

        if (rawMark === "" || rawMark === undefined || rawMark === null) {
            return {
                complete: false,
                missing: assessment.label
            };
        }

        const mark = Number(rawMark);

        if (!Number.isFinite(mark) || mark < 0 || mark > 20) {
            return {
                complete: false,
                error: "Marks must be between 0 and 20"
            };
        }

        weightedTotal += mark * (assessment.weight / 100);
    }

    return {
        complete: true,
        grade: Number(weightedTotal.toFixed(2))
    };
}

export function calculateSemesterAverage(modules, allMarks = {}) {
    let weightedTotal = 0;
    let completedCoefficient = 0;
    let completedModules = 0;

    for (const module of modules) {
        const moduleMarks = allMarks[module.code] || {};
        const result = calculateModuleGrade(module, moduleMarks);

        if (result.complete) {
            weightedTotal += result.grade * module.coefficient;
            completedCoefficient += module.coefficient;
            completedModules++;
        }
    }

    const average = completedCoefficient > 0
        ? weightedTotal / completedCoefficient
        : null;

    const totalCoefficient = modules.reduce(
        (sum, module) => sum + module.coefficient,
        0
    );

    return {
        average: average === null ? null : Number(average.toFixed(2)),
        completedModules,
        totalModules: modules.length,
        completedCoefficient,
        totalCoefficient,
        progress: modules.length > 0
            ? Math.round((completedModules / modules.length) * 100)
            : 0
    };
}
