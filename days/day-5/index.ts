// Day 5 of AOC 2026
// Solution by Radek Titěra

import { readDataLines, type DayScript } from '../../lib/index.ts';

type Button = (value: number) => number;
type ButtonFactory = (match: string[]) => Button;

type ButtonFactories = { factory: ButtonFactory, template: RegExp }[];

const buttonFactories: ButtonFactories = [
    {
        template: /^(\d+)$/,
        factory: (match) => {
            return (value): number => Number(value.toString() + match[1]);
        },
    },
    {
        template: /^\*(\d+)$/,
        factory: (match) => {
            const n = Number(match[1]);
            return (value) => value * n;
        },
    },
    {
        template: /^\/(\d+)$/,
        factory: (match) => {
            const n = Number(match[1]);
            return (value) => Math.floor(value / n);
        },
    },
    {
        template: /^(\d+)\-\>(\d+)$/,
        factory: (match) => {
            const a = match[1];
            const b = match[2];
            return (value) => Number(value.toString().replaceAll(a, b));
        },
    },
    {
        template: /^oct$/,
        factory: (_match) => {
            return (value) => Number(value.toString(8));
        },
    },
    {
        template: /^bksp$/,
        factory: (_match) => {
            return (value) => {
                const text = value.toString();
                if (text.length === 1) {
                    return 0;
                }
                return Number(text.slice(0, -1));
            };
        },
    },
];

const createButtonFrom = (text: string): Button | null => {
    const config = text.slice(1, -1);

    for (const { template, factory } of buttonFactories) {
        const match = config.match(template);

        if (match === null) {
            continue;
        }

        return factory(match);
    }

    return null;
};

const part1: DayScript = async (isTest) => {
    const lines = await readDataLines(import.meta.dirname, isTest);

    if (lines === null) {
        return 1;
    }

    const buttons: Button[] = [];

    for (const buttonText of lines[0].split(' ')) {
        const button = createButtonFrom(buttonText);

        if (button === null) {
            console.warn(`Invalid button text: ${buttonText}`);
            continue;
        }

        buttons.push(button);
    }

    const combinationResults = new Set<number>([0]);

    for (let count = 1; count <= 3; count++) {
        const combinations = buttons.length ** count;
        for (let i = 0; i < combinations; i++) {
            let value = 0;
            for (let n = 0; n < count; n++) {
                const buttonIndex = Math.floor(i / (buttons.length ** n) % buttons.length);
                const button = buttons[buttonIndex];
                value = button(value);
            }
            combinationResults.add(value);
        }
    }

    console.log(combinationResults);

    const sum = [...combinationResults].reduce((sum, value) => sum + value, 0);
    console.log('Sum of possible numbers', sum);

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