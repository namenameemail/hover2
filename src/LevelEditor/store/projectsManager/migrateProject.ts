import { Project } from "./types";
import { PROJECT_VERSION } from "./version";
import {
    DivById,
    DivStyleParameters,
    NumberUnit,
    SizeUnit,
    Tree,
    Vec2NumberUnit,
} from "../currentProject/tree/types";

const sizeUnits = new Set<string>(Object.values(SizeUnit));

function isNumberUnit(value: unknown): value is NumberUnit {
    if (!Array.isArray(value) || value.length !== 2) {
        return false;
    }

    const [amount, unit] = value;
    return typeof amount === "number" && typeof unit === "string" && sizeUnits.has(unit);
}

function isVec2NumberUnit(value: unknown): value is Vec2NumberUnit {
    return Array.isArray(value)
        && value.length === 2
        && isNumberUnit(value[0])
        && isNumberUnit(value[1]);
}

function isTimestamp(value: unknown): value is number {
    return typeof value === "number" && Number.isFinite(value);
}

type LegacyStyleParameters = Omit<DivStyleParameters, "backgroundSize"> & {
    backgroundSize?: NumberUnit | Vec2NumberUnit;
    backgroundSizeMono?: NumberUnit;
};

function migrateStyleParameters(style: LegacyStyleParameters): DivStyleParameters {
    const { backgroundSizeMono, backgroundSize, ...rest } = style;
    const next: DivStyleParameters = { ...rest };

    if (isVec2NumberUnit(backgroundSize)) {
        next.backgroundSizeStereo = next.backgroundSizeStereo ?? backgroundSize;
    } else if (isNumberUnit(backgroundSize)) {
        next.backgroundSize = backgroundSize;
    }

    if (next.backgroundSize === undefined && isNumberUnit(backgroundSizeMono)) {
        next.backgroundSize = backgroundSizeMono;
    }

    return next;
}

function migrateTree(tree: Tree): Tree {
    const div: DivById = {};

    for (const id of Object.keys(tree.div)) {
        const node = tree.div[id];
        if (!node) {
            div[id] = node;
            continue;
        }

        div[id] = {
            ...node,
            styleParameters: migrateStyleParameters(node.styleParameters),
        };
    }

    return {
        ...tree,
        div,
    };
}

export type StoredProject = Omit<Project, "version" | "createdAt" | "updatedAt"> & {
    version?: number;
    createdAt?: number;
    updatedAt?: number;
};

export function migrateProject(stored: StoredProject, now = Date.now()): Project {
    return {
        ...stored,
        version: PROJECT_VERSION,
        createdAt: isTimestamp(stored.createdAt) ? stored.createdAt : now,
        updatedAt: isTimestamp(stored.updatedAt) ? stored.updatedAt : now,
        tree: migrateTree(stored.tree),
    };
}
