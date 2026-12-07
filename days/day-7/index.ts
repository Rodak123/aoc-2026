// Day # of AOC 2026
// Solution by Radek Titěra

import { readDataLines, type DayScript } from '../../lib/index.ts';

type Vector = { x: number, y: number };

const vectorMath = {
    create: (x: number, y: number): Vector => ({ x, y }),
    minus: (a: Vector): Vector => ({
        x: -a.x,
        y: -a.y,
    }),
    add: (a: Vector, b: Vector): Vector => ({
        x: a.x + b.x,
        y: a.y + b.y,
    }),
} as const;

type Map = Record<string, Vector>;

type PointFunction = (map: Map) => boolean;
type PointFunctionFactory = (instruction: string) => PointFunction | null;

const idRegex = /\w+/;
const coordRegex = /[\-\+]?\d+/;

const factories: Record<string, PointFunctionFactory> = {
    isAtN: (instruction) => {
        const regex = new RegExp(`(${idRegex.source}) is at (${coordRegex.source}),(${coordRegex.source})`);
        const match = instruction.match(regex);
        if (match === null) {
            return null;
        }

        const [_, id, x, y] = match;
        const a = vectorMath.create(Number(x), Number(y));

        return (map) => {
            map[id] = a;
            return true;
        }
    },
    isNFromX: (instruction) => {
        const regex = new RegExp(`(${idRegex.source}) is (${coordRegex.source}),(${coordRegex.source}) from (${idRegex.source})`);
        const match = instruction.match(regex);
        if (match === null) {
            return null;
        }

        const [_, idA, x, y, idB] = match;

        const offset = vectorMath.create(Number(x), Number(y));

        return (map) => {
            const b = map[idB];
            if (b === undefined) {
                return false;
            }

            map[idA] = vectorMath.add(b, offset);
            return true;
        }
    },
    isBetweenXAndY: (instruction) => {
        const regex = new RegExp(`(${idRegex.source}) is between (${idRegex.source}) and (${idRegex.source})`);
        const match = instruction.match(regex);
        if (match === null) {
            return null;
        }

        const [_, idA, idB, idC] = match;
        return (map) => {
            const b = map[idB];
            const c = map[idC];

            if (b === undefined || c === undefined) {
                return false;
            }

            map[idA] = vectorMath.create(
                (b.x + c.x) / 2,
                (b.y + c.y) / 2,
            );
            return true;
        }
    },
} as const;

const part1: DayScript = async (isTest) => {
    const lines = await readDataLines(import.meta.dirname, isTest);

    if (lines === null) {
        return 1;
    }

    const map: Map = {};

    const pointFunctions: PointFunction[] = [];
    for (const instruction of lines) {
        let functionPicked = false;
        for (const factory of Object.values(factories)) {
            const func = factory(instruction);
            if (func === null) {
                continue;
            }

            functionPicked = true;
            pointFunctions.push(func);
            break;
        }

        if (!functionPicked) {
            console.log('no function found for', instruction);
        }
    }

    for (let n = 0; n < 100; n++) {
        for (let i = pointFunctions.length - 1; i >= 0; i--) {
            const func = pointFunctions[i];

            if (func(map)) {
                pointFunctions.splice(i, 1);
            }
        }

        if (pointFunctions.length === 0) {
            break;
        }
    }

    console.log(map);

    console.log();
    console.log('SHOVEL is at', `${map['SHOVEL'].x},${map['SHOVEL'].y}`);

    return 0;
};

const part2: DayScript = async (isTest) => {
    const lines = await readDataLines(import.meta.dirname, isTest);

    if (lines === null) {
        return 1;
    }

    console.log('Part 2');
    console.log(lines);

    return 0;
};

export default [part1, part2];