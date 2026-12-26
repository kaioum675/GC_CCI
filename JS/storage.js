
/**
 * CCI Grade - Local Storage
 */

const STORAGE_KEY = "cci-grade-data-v1";

export function loadStorage() {
    try {
        const savedData = localStorage.getItem(STORAGE_KEY);

        if (!savedData) {
            return {
                version: 1,
                marks: {},
                theme: "dark"
            };
        }

        const parsed = JSON.parse(savedData);

        return {
            version: 1,
            marks: parsed.marks || {},
            theme: parsed.theme === "light" ? "light" : "dark"
        };
    } catch (error) {
        console.error("Could not load saved data:", error);

        return {
            version: 1,
            marks: {},
            theme: "dark"
        };
    }
}

export function saveStorage(data) {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
        return true;
    } catch (error) {
        console.error("Could not save data:", error);
        return false;
    }
}

export function getSavedMark(data, semester, moduleCode, assessmentId) {
    return data.marks?.[semester]?.[moduleCode]?.[assessmentId] ?? "";
}

export function setSavedMark(data, semester, moduleCode, assessmentId, value) {
    return {
        ...data,
        marks: {
            ...data.marks,
            [semester]: {
                ...data.marks?.[semester],
                [moduleCode]: {
                    ...data.marks?.[semester]?.[moduleCode],
                    [assessmentId]: value
                }
            }
        }
    };
}

export function setSavedTheme(data, theme) {
    return {
        ...data,
        theme
    };
}
