// Day 9 of AOC 2026
// Solution by Radek Titěra

import { readDataLines, type DayScript } from '../../lib/index.ts';
import { rawCellMap } from './src/cellValues.ts';
import type { Vector } from './src/directions.ts';
import { Grid, type Cell } from './src/Grid.ts';

const part1: DayScript = async (isTest) => {
    const lines = await readDataLines(import.meta.dirname, isTest);

    if (lines === null) {
        return 1;
    }

    const size = lines.length;
    const grid = new Grid(size);

    const toCollapse: Vector[] = [];

    for (let y = 0; y < size; y++) {
        const values = lines[y].split('');
        for (let x = 0; x < size; x++) {
            const rawCell = values[x];

            if (!Object.hasOwn(rawCellMap, rawCell)) {
                // don't collapse empty cells
                continue;
            }

            const value = rawCellMap[rawCell];
            grid.setCell(x, y, value);
            toCollapse.push({ x, y });
        }
    }
    console.log('\nraw grid');
    grid.print();

    console.log('\napply rules');
    console.time('initial wfc');
    for (let n = 0; n < toCollapse.length; n++) {
        const { x, y } = toCollapse[n];
        grid.collapseAndRipple(x, y);
    }
    console.timeEnd('initial wfc');
    grid.print();

    console.log('time', grid.countTime());

    return 0;
};

const part2: DayScript = async (isTest) => {
    const lines = await readDataLines(import.meta.dirname, isTest);

    if (lines === null) {
        return 1;
    }

    const size = lines.length;
    const grid = new Grid(size);

    const toCollapse: Vector[] = [];

    for (let y = 0; y < size; y++) {
        const values = lines[y].split('');
        for (let x = 0; x < size; x++) {
            const rawCell = values[x];

            if (!Object.hasOwn(rawCellMap, rawCell)) {
                // don't collapse empty cells
                continue;
            }

            const value = rawCellMap[rawCell];
            grid.setCell(x, y, value);
            toCollapse.push({ x, y });
        }
    }
    console.log('\nraw grid');
    grid.print();

    console.log('\napply rules');
    console.time('initial wfc');
    for (let n = 0; n < toCollapse.length; n++) {
        const { x, y } = toCollapse[n];
        grid.collapseAndRipple(x, y);
    }
    console.timeEnd('initial wfc');
    grid.print();

    console.log('\niterations');
    console.time('wfc');
    while (true) {
        const leastEntropyCells = grid.getLeastEntropyCells();
        if (leastEntropyCells.length === 0) {
            break;
        }

        const { x, y } = leastEntropyCells[0];
        grid.collapseAndRipple(x, y);
    }
    console.timeEnd('wfc');
    grid.print();

    console.log();
    console.log('time', grid.countTime());

    return 0;
};

export default [part1, part2];