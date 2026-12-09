// Day 9 of AOC 2026
// Solution by Radek Titěra

import { json } from 'node:stream/consumers';
import { readDataLines, type DayScript } from '../../lib/index.ts';

const cellType = {
    obstruction: '#',
    damagedTrace: '.',
    verticalTrace: '|',
    horizontalTrace: '-',
    bottomRightTrace: 'F',
    bottomLeftTrace: '7',
    topRightTrace: 'L',
    topLeftTrace: 'J',
} as const;

type Cell = typeof cellType[keyof typeof cellType];

const printTimeMap: Record<Cell, number> = {
    '#': 0,
    '.': 0,
    '|': 2,
    '-': 3,
    'F': 5,
    '7': 7,
    'L': 11,
    'J': 13,
};

const traces = [
    cellType.verticalTrace,
    cellType.horizontalTrace,
    cellType.bottomRightTrace,
    cellType.bottomLeftTrace,
    cellType.topRightTrace,
    cellType.topLeftTrace,
] as const;

type Vector = { x: number; y: number };

type Grid<T> = T[][];

const loadGrid = (lines: string[]): Grid<Cell> | null => {
    const height = lines.length;
    const width = lines[0].length;

    const grid: Grid<Cell> = [];
    for (let y = 0; y < height; y++) {
        grid.push([]);
        const values = lines[y].split('');
        for (let x = 0; x < width; x++) {
            const value = values[x];

            if (!Object.values(cellType).includes(value as Cell)) {
                console.log(`invalid value at ${x}, ${y}`);
                return null;
            }

            const cell = value as Cell;
            grid[y].push(cell);
        }
    }

    return grid;
};

const generateOptionsGrid = (grid: Grid<Cell>) => {
    const optionsGrid: Grid<Cell[]> = [];

    for (let y = 0; y < grid.length; y++) {
        optionsGrid.push([]);
        for (let x = 0; x < grid[y].length; x++) {
            const cell = grid[y][x];

            //console.log(x, y, cell);

            if (cell === cellType.damagedTrace) {
                optionsGrid[y].push([...traces]);
            } else {
                optionsGrid[y].push([cell]);
            }
        }
    }

    return optionsGrid;
};

const filterOptionsGrid = (optionsGrid: Grid<Cell[]>): Grid<Cell[]> => {
    const at = (x: number, y: number) => {
        if (y < 0 || y >= optionsGrid.length) return null;
        if (x < 0 || x >= optionsGrid[y].length) return null;
        return optionsGrid[y][x];
    };

    const checkConnections = (targets: Cell[], options: Cell[] | null) => {
        if (options === null || options.includes(cellType.obstruction)) {
            return { can: false, must: false };
        }
        const can = options.some((option) => targets.includes(option));
        return {
            can,
            must: can && options.length === 1
        };
    }

    const newOptionsGrid: Grid<Cell[]> = [];

    for (let y = 0; y < optionsGrid.length; y++) {
        newOptionsGrid.push([]);
        for (let x = 0; x < optionsGrid[y].length; x++) {
            const options = optionsGrid[y][x];

            const top = at(x, y - 1);
            const right = at(x + 1, y);
            const bottom = at(x, y + 1);
            const left = at(x - 1, y);

            const topCheck = checkConnections(['|', 'F', '7'], top);
            const rightCheck = checkConnections(['-', 'J', '7'], right);
            const bottomCheck = checkConnections(['|', 'J', 'L'], bottom);
            const leftCheck = checkConnections(['-', 'F', 'L'], left);

            const newOptions = options.filter((option) => {
                switch (option) {
                    case '|':
                        return topCheck.can && !rightCheck.must && bottomCheck.can && !leftCheck.must;
                    case '-':
                        return !topCheck.must && rightCheck.can && !bottomCheck.must && leftCheck.can;
                    case 'F':
                        return !topCheck.must && rightCheck.can && bottomCheck.can && !leftCheck.must;
                    case '7':
                        return !topCheck.must && !rightCheck.must && bottomCheck.can && leftCheck.can;
                    case 'L':
                        return topCheck.can && rightCheck.can && !bottomCheck.must && !leftCheck.must;
                    case 'J':
                        return topCheck.can && !rightCheck.must && !bottomCheck.must && leftCheck.can;
                }
                return true;
            });


            // if (x == 4 && y == 3) {
            //     console.log(options);
            //     console.log(top, right, bottom, left);
            //     console.log(topCheck, rightCheck, bottomCheck, leftCheck);
            //     console.log(newOptions);
            // }


            newOptionsGrid[y].push(newOptions);
        }
    }

    return newOptionsGrid;
};

const iterate = (grid: Grid<Cell>): { grid: Grid<Cell>, changed: Vector | null } => {
    let optionsGrid = generateOptionsGrid(grid);

    optionsGrid = filterOptionsGrid(optionsGrid);

    const leastEntropy: Vector[] = [];
    for (let y = 0; y < grid.length; y++) {
        for (let x = 0; x < grid[y].length; x++) {
            const options = optionsGrid[y][x];
            if (options.length !== 1) {
                continue;
            }

            if (options[0] === grid[y][x]) {
                // wouldnt be a change
                continue;
            }

            leastEntropy.push({ x, y });
        }
    }

    //console.log(leastEntropy);

    if (leastEntropy.length === 0) {
        return { grid, changed: null };
    }

    console.log('left', leastEntropy.length);

    const changed = leastEntropy[0];

    const newGrid: Grid<Cell> = [];
    for (let y = 0; y < grid.length; y++) {
        newGrid.push([]);
        for (let x = 0; x < grid[y].length; x++) {

            if (x !== changed.x || y !== changed.y) {
                newGrid[y].push(grid[y][x]);
                continue;
            }

            const options = optionsGrid[y][x];

            const cell = options[0];
            newGrid[y].push(cell);
        }
    }

    console.log(changed, grid[changed.y][changed.x], newGrid[changed.y][changed.x]);

    return {
        grid: newGrid,
        changed
    };
};

const getTime = (grid: Grid<Cell>): number => {
    let time = 0;

    for (let y = 0; y < grid.length; y++) {
        for (let x = 0; x < grid[y].length; x++) {
            const cell = grid[y][x];

            const baseTime = printTimeMap[cell];
            const factor = 1 + y + 1000 * x;

            time += baseTime * factor;
        }
    }
    return time;
}

const printGrid = (grid: Grid<Cell>): void => {
    for (let y = 0; y < grid.length; y++) {
        let row = '';
        for (let x = 0; x < grid[y].length; x++) {
            const cell = grid[y][x];
            row += cell;
        }
        console.log(row);
    }
}

const part1: DayScript = async (isTest) => {
    const lines = await readDataLines(import.meta.dirname, isTest);

    if (lines === null) {
        return 1;
    }

    let grid = loadGrid(lines);

    if (grid === null) {
        return 1;
    }

    const height = grid.length;
    const width = grid[0].length;

    printGrid(grid);
    console.log(width, height);

    let gridChanged = true;
    let n = 0;

    const collapsed = new Set<string>();

    while (gridChanged) {
        n++;

        const result = iterate(grid);

        grid = result.grid;
        const changed = result.changed;

        if (changed === null) {
            gridChanged = false;
        } else {
            const key = JSON.stringify(changed);

            if (collapsed.has(key)) {
                console.log('repeating');
                break;
            }

            collapsed.add(key);
        }

        console.log('iteration', n, 'grid', width, 'x', height);

        if (Math.max(width, height) < 20) {
            printGrid(grid);
            console.log();
        }

    }

    console.log();
    printGrid(grid);

    console.log();
    const time = getTime(grid);
    console.log('time:', time)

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