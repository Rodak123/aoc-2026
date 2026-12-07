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
    multiply: (a: Vector, scalar: number): Vector => ({
        x: a.x * scalar,
        y: a.y * scalar,
    }),
} as const;

type Map = Record<string, Vector>;

type PointFunction = (map: Map) => boolean;
type PointFunctionInfo = { find: string, args: string[], instruction: string, func: PointFunction };

type PointFunctionFactory = (instruction: string) => PointFunctionInfo | null;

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

        return {
            instruction,
            find: id,
            args: [],
            func: (map) => {
                map[id] = a;
                return true;
            },
        };
    },
    isNFromX: (instruction) => {
        const regex = new RegExp(`(${idRegex.source}) is (${coordRegex.source}),(${coordRegex.source}) from (${idRegex.source})`);
        const match = instruction.match(regex);
        if (match === null) {
            return null;
        }

        const [_, idA, x, y, idB] = match;

        const offset = vectorMath.create(Number(x), Number(y));

        return {
            instruction,
            find: idA,
            args: [idB],
            func: (map) => {
                const b = map[idB];
                if (b === undefined) {
                    return false;
                }

                map[idA] = vectorMath.add(b, offset);
                return true;
            },
        };
    },
    isNFromX_FindX: (instruction) => {
        const regex = new RegExp(`(${idRegex.source}) is (${coordRegex.source}),(${coordRegex.source}) from (${idRegex.source})`);
        const match = instruction.match(regex);
        if (match === null) {
            return null;
        }

        const [_, idA, x, y, idB] = match;

        const offsetReversed = vectorMath.minus(vectorMath.create(Number(x), Number(y)));

        return {
            instruction,
            find: idB,
            args: [idA],
            func: (map) => {
                const a = map[idA];
                if (a === undefined) {
                    return false;
                }

                map[idB] = vectorMath.add(a, offsetReversed);
                return true;
            },
        };
    },
    isBetweenXAndY: (instruction) => {
        const regex = new RegExp(`(${idRegex.source}) is between (${idRegex.source}) and (${idRegex.source})`);
        const match = instruction.match(regex);
        if (match === null) {
            return null;
        }

        const [_, idA, idB, idC] = match;
        return {
            instruction,
            find: idA,
            args: [idB, idC],
            func: (map) => {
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
            },
        };
    },
    isBetweenXAndY_FindX: (instruction) => {
        const regex = new RegExp(`(${idRegex.source}) is between (${idRegex.source}) and (${idRegex.source})`);
        const match = instruction.match(regex);
        if (match === null) {
            return null;
        }

        const [_, idA, idB, idC] = match;
        return {
            instruction,
            find: idB,
            args: [idA, idC],
            func: (map) => {
                const a = map[idA];
                const c = map[idC];

                if (a === undefined || c === undefined) {
                    return false;
                }

                const cToA = vectorMath.add(
                    a,
                    vectorMath.minus(c),
                );

                map[idB] = vectorMath.add(a, cToA);
                return true;
            },
        };
    },
    isBetweenXAndY_FindY: (instruction) => {
        const regex = new RegExp(`(${idRegex.source}) is between (${idRegex.source}) and (${idRegex.source})`);
        const match = instruction.match(regex);
        if (match === null) {
            return null;
        }

        const [_, idA, idB, idC] = match;
        return {
            instruction,
            find: idC,
            args: [idA, idB],
            func: (map) => {
                const a = map[idA];
                const b = map[idB];

                if (a === undefined || b === undefined) {
                    return false;
                }

                const bToA = vectorMath.add(
                    a,
                    vectorMath.minus(b),
                );

                map[idC] = vectorMath.add(a, bToA);
                return true;
            },
        };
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
            pointFunctions.push(func.func);
            break;
        }

        if (!functionPicked) {
            console.log('no function found for', `'${instruction}'`);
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

    const map: Map = {};

    const pointFunctionInfos: PointFunctionInfo[] = [];
    for (const instruction of lines) {
        let someFunctionPicked = false;
        for (const factory of Object.values(factories)) {
            const func = factory(instruction);
            if (func === null) {
                continue;
            }

            someFunctionPicked = true;
            pointFunctionInfos.push(func);
        }

        if (!someFunctionPicked) {
            console.log('no function found for', `'${instruction}'`);
        }
    }

    let countChanged = true;
    let iterations = 0;
    while (countChanged) {
        iterations++;
        let startCount = pointFunctionInfos.length;
        for (let i = pointFunctionInfos.length - 1; i >= 0; i--) {
            const { func } = pointFunctionInfos[i];

            if (func(map)) {
                pointFunctionInfos.splice(i, 1);
            }
        }

        if (pointFunctionInfos.length === 0) {
            break;
        }

        // console.log(startCount, pointFunctionInfos.length);
        countChanged = startCount !== pointFunctionInfos.length;
    }

    // console.log(map);

    console.log('functions left', pointFunctionInfos.length);
    for (const { find, args, instruction } of pointFunctionInfos) {
        console.log(find, '=>', args, '|', instruction);
    }
    console.log('iterations', iterations);
    console.log();
    if (map['X'] === undefined) {
        console.log('X was not found yet');
    } else {
        console.log('X is at', `${map['X'].x},${map['X'].y}`);
        return 0;
    }

    console.log();

    // backtrack from X and find every possible path

    type Option = {
        steps: PointFunctionInfo[][];
        lockedVariables: Set<string>;
        isSolved: boolean;
    };

    let options: Option[] = pointFunctionInfos
        .filter(({ find }) => find === 'X')
        .map((info): Option => ({
            isSolved: false,
            steps: [[info]],
            lockedVariables: new Set<string>(['X']),
        }));


    for (let n = 0; n < 10; n++) {
        console.log();
        console.log(options);
        console.log('iteration', n);
        const nextOptions: Option[] = [];
        for (const option of options) {
            if (option.isSolved) continue;
            const steps = [...option.steps];
            const lockedVariables = new Set(option.lockedVariables);

            const lastStep = steps[steps.length - 1];

            console.log(lastStep);
            // lock all variables that im trying to find
            for (const stepFunction of lastStep) {
                lockedVariables.add(stepFunction.find);
            }

            // find all variables that are needed
            const argSolutions: Record<string, PointFunctionInfo[]> = {};
            for (const stepFunction of lastStep) {
                for (const arg of stepFunction.args) {
                    argSolutions[arg] = pointFunctionInfos
                        .filter(({ find, args }) =>
                            find === arg // this function find the arg
                            && args.every((id) => !lockedVariables.has(id)) // no sub arg is locked
                        );
                }
            }

            let argHasNoSolution = false;
            for (const arg in argSolutions) {
                const solutions = argSolutions[arg];
                if (solutions.length === 0) {
                    // this arg cant be solved, skip it
                    console.log(arg, 'has no solutions at this stage');
                    argHasNoSolution = true;
                    continue;
                }
            }

            if (argHasNoSolution) {
                // end of branch
                continue;
            }

            // branch the options
            // make combinations of each arg and solution

            const args = Object.keys(argSolutions);
            const argIndexes = args.map(() => 0);

            // while the last index fits
            while (argIndexes[args.length - 1] < argSolutions[args[args.length - 1]].length) {
                const picks: PointFunctionInfo[] = argIndexes
                    .map((solutionIndex, i) => argSolutions[args[i]][solutionIndex]);

                const option: Option = {
                    isSolved: false,
                    steps: [...steps, picks],
                    lockedVariables: new Set<string>(lockedVariables),
                };
                nextOptions.push(option);

                argIndexes[0]++;
                // propagate the increment
                for (let i = 0; i < args.length - 1; i++) {
                    if (argIndexes[i] >= argSolutions[args[i]].length) {
                        argIndexes[i] = 0;
                        argIndexes[i + 1]++;
                    }
                }
            }
        }
        options = nextOptions;
    }

    return 0;
};

export default [part1, part2];