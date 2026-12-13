// Day 10 of AOC 2026
// Solution by Radek Titěra

import { readDataLines, type DayScript } from '../../lib/index.ts';

type Vector = { x: number, y: number };

type Cell = {
    isWall: boolean;
};

type Grid = {
    cells: Cell[][];
    starts: Vector[];
    goals: Vector[];
};

const readGrids = (lines: string[]) => {
    const grids: Grid[] = [];

    lines = ['', ...lines];

    for (let y = 0; y < lines.length; y++) {
        const row = lines[y].split('');

        if (row.length === 0) {
            grids.push({
                cells: [],
                starts: [],
                goals: [],
            });
            continue;
        }

        const grid = grids[grids.length - 1];
        const gridRow: Cell[] = [];
        for (let x = 0; x < row.length; x++) {
            const cell = row[x];

            gridRow.push({
                isWall: cell === '#',
            })

            if (cell === '@') {
                grid.starts.push({ x, y });
            } else if (cell === 'S') {
                grid.goals.push({ x, y });
            }
        }
        grid.cells.push(gridRow);
    }

    return grids;
};

const part1: DayScript = async (isTest) => {
    const lines = await readDataLines(import.meta.dirname, isTest);

    if (lines === null) {
        return 1;
    }

    const grids = readGrids(lines);
    console.log(grids[0]);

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