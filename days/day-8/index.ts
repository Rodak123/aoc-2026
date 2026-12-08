// Day 8 of AOC 2026
// Solution by Radek Titěra

import { readDataLines, type DayScript } from '../../lib/index.ts';

type Config = {
    seed: string;
    passwordStart: number;
    passwordLength: number;
};

const parseConfig = (lines: string[]): Config | null => {
    const values: Record<string, string> = {};
    for (const line of lines) {
        const [name, value] = line.split(': ');

        const key = name.trim().toLowerCase()
            .split(' ').reduce((value, part, index) => {
                if (index === 0) return value + part;
                return value + part.charAt(0).toUpperCase() + part.slice(1);
            }, "");

        values[key] = value;
    }

    const seed = values['seed'];
    const passwordStart = Number(values['passwordStart']);
    const passwordLength = Number(values['passwordLength']);

    if (
        seed === undefined
        || passwordStart === undefined || Number.isNaN(passwordStart)
        || passwordLength === undefined || Number.isNaN(passwordLength)
    ) {
        return null;
    }

    return { seed, passwordStart, passwordLength };
};

const step = (value: string, n: number) => {
    const start = n - 1;
    const addition = value.substring(start, start + n);
    const reversed = addition.split('').reverse().join('');
    return value + reversed;
};

const part1: DayScript = async (isTest) => {
    const lines = await readDataLines(import.meta.dirname, isTest);

    if (lines === null) {
        return 1;
    }

    const config = parseConfig(lines);

    if (config === null) {
        console.log('Invalid config');
        return 1;
    }

    console.log(config);

    let n = 1;
    let value = config.seed;
    while (value.length < config.passwordStart + config.passwordLength) {
        const nextValue = step(value, n);
        console.log(n, value, '=', nextValue);
        value = nextValue;
        n++;
    }

    const start = config.passwordStart - 1;
    console.log('password:', value.substring(start, start + config.passwordLength));

    return 0;
};

const part2: DayScript = async (isTest) => {
    const lines = await readDataLines(import.meta.dirname, isTest);

    if (lines === null) {
        return 1;
    }

    const config = parseConfig(lines);

    if (config === null) {
        console.log('Invalid config');
        return 1;
    }

    console.log('Part 2');
    console.log(lines);

    return 0;
};

export default [part1, part2];