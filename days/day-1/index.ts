// Day 1 of AOC 2026
// Solution by Radek Titěra

import { readDataLines, type DayScript } from '../../lib/index.ts';

const part1: DayScript = async (isTest) => {
    const lines = await readDataLines(import.meta.dirname, isTest);

    if (lines === null) {
        return 1;
    }

    console.log('Part 1');

    const freq = lines.reduce((prev: Record<string, number>, curr) => {
        if (prev[curr] === undefined) {
            prev[curr] = 0;
        }
        prev[curr] += 1;
        return prev;
    }, {});

    const numbers = Object.keys(freq).map((number) => Number(number)).toSorted((a, b) => freq[b] - freq[a]);

    console.log('Most frequent:');
    console.log(numbers[0], '->', freq[numbers[0]]);
    console.log(numbers[1], '->', freq[numbers[1]]);
    console.log(numbers[2], '->', freq[numbers[2]]);
    console.log();
    console.log('Result:', numbers.slice(0, 3).reduce((total, number) => total * number, 1));

    return 0;
};

const part2: DayScript = async (isTest) => {
    const lines = await readDataLines(import.meta.dirname, isTest);

    if (lines === null) {
        return 1;
    }

    console.log('Part 2');

    const freq = lines.reduce((prev: Record<string, number>, curr) => {
        if (prev[curr] === undefined) {
            prev[curr] = 0;
        }
        prev[curr] += 1;
        return prev;
    }, {});

    const numbers = Object.keys(freq).map((number) => Number(number)).toSorted((a, b) => freq[a] - freq[b]);

    console.log('Least frequent:');
    console.log(numbers[0], '->', freq[numbers[0]]);
    console.log(numbers[1], '->', freq[numbers[1]]);
    console.log(numbers[2], '->', freq[numbers[2]]);
    console.log();
    console.log('Result:', numbers.slice(0, 3).reduce((total, number) => total * number, 1));

    return 0;
};

export default [part1, part2];