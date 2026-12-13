// Day 11 of AOC 2026
// Solution by Radek Titěra

import { maxHeaderSize } from 'http';
import { readDataLines, type DayScript } from '../../lib/index.ts';

const part1: DayScript = async (isTest) => {
    const lines = await readDataLines(import.meta.dirname, isTest);

    if (lines === null) {
        return 1;
    }

    let acc = 2026;

    for (const line of lines) {
        const match = line.match(/^acc = (?:(?:acc \+ (\-?\d+))|(?:(\-?\d+) \- acc))(?: if acc (>|<) (\d+))?/);

        if (match === null) {
            console.log(`Failed to parse: ${line}`);
            return 1;
        }

        const [_, rawAdd, rawSubtract, condition, check] = match;

        if (condition === '>' && acc <= Number(check)) {
            continue;
        }

        if (condition === '<' && acc >= Number(check)) {
            continue;
        }

        const subtract = Number(rawSubtract);
        if (!Number.isNaN(subtract)) {
            acc = subtract - acc;
            continue;
        }

        const add = Number(rawAdd);
        if (!Number.isNaN(add)) {
            acc = acc + add;
            continue;
        }

        console.log('what', line);
        return 1;
    }

    console.log(acc);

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