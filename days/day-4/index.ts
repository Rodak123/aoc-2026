// Day 4 of AOC 2026
// Solution by Radek Titěra

import { readDataLines, type DayScript } from '../../lib/index.ts';

const colors = [
    'r', // red
    'o', // orange
    'y', // yellow
    'g', // green
    'b', // blue
    'v' // violet
] as const;

type Color = typeof colors[number];

type DamagedBarcode = (Color | '?')[];
type Barcode = Color[];

const matches = (damagedBarcode: DamagedBarcode, barcode: Barcode): boolean => {
    for (let i = 0; i < damagedBarcode.length; i++) {
        const expectedSymbol = damagedBarcode[i];
        const symbol = barcode[i % barcode.length];

        if (expectedSymbol === '?') {
            continue;
        }

        if (expectedSymbol !== symbol) {
            return false;
        }
    }
    return true;
};

const tryWildcardCombinations = (damagedBarcode: DamagedBarcode, wildcards: number[], barcode: Barcode): boolean => {
    const combinationCount = colors.length ** wildcards.length;
    for (let n = 0; n < combinationCount; n++) {
        for (let w = 0; w < wildcards.length; w++) {
            const index = wildcards[w];
            const symbolIndex = Math.floor(n / (colors.length ** w) % colors.length);
            const symbol = colors[symbolIndex];

            barcode[index] = symbol;

            if (matches(damagedBarcode, barcode)) {
                return true;
            }
        }
        // console.log(n, barcode.join(''));
    }
    return false;
}

const restoreBarcode = (damagedBarcode: DamagedBarcode): Barcode => {
    const barcode: Barcode = [];
    const wildcards: number[] = [];
    for (let i = 0; i < damagedBarcode.length; i++) {
        const expectedSymbol = damagedBarcode[i];

        if (expectedSymbol === '?') {
            barcode.push('r');
            wildcards.push(i);
        } else {
            barcode.push(expectedSymbol);
        }

        if (matches(damagedBarcode, barcode)) {
            // stop adding anything
            break;
        }

        // console.log(damagedBarcode.join(''), 'step', i, expectedSymbol, '>', barcode.join(''));

        // try out all combinations of wildcards so far
        if (tryWildcardCombinations(damagedBarcode, wildcards, barcode)) {
            // found a combination that solves it
            break;
        }
    }
    return barcode;
};

const part1: DayScript = async (isTest) => {
    const lines = await readDataLines(import.meta.dirname, isTest);

    if (lines === null) {
        return 1;
    }

    let totalInstructionLength = 0;

    for (const line of lines) {
        const damagedBarcode = line.split('') as DamagedBarcode;
        if (!damagedBarcode.every((symbol) => ['?', ...colors].includes(symbol))) {
            console.log(`Barcode '${damagedBarcode.join('')}' has an invalid symbol.`);
            continue;
        }

        const barcode = restoreBarcode(damagedBarcode);

        console.log(damagedBarcode.join('').padStart(12, ' '), '>', barcode.length, barcode.join(''))

        totalInstructionLength += barcode.length;
    }

    console.log();
    console.log('Total:', totalInstructionLength);

    return 0;
};

const part2: DayScript = async (isTest) => {
    const lines = await readDataLines(import.meta.dirname, isTest);

    if (lines === null) {
        return 1;
    }

    const damagedBarcode: DamagedBarcode = [];

    for (const line of lines) {
        const damagedBarcodeSegment = line.split('') as DamagedBarcode;
        if (!damagedBarcodeSegment.every((symbol) => ['?', ...colors].includes(symbol))) {
            console.log(`Segment '${damagedBarcodeSegment.join('')}' has an invalid symbol.`);
            return 1;
        }
        damagedBarcode.push(...damagedBarcodeSegment);
    }

    console.log('restoring damaged barcode:', damagedBarcode.length);
    const wildcards = damagedBarcode.reduce((sum, symbol) => sum + (symbol === '?' ? 1 : 0), 0);
    console.log('total wildcards:', wildcards, 'combinations:', colors.length ** wildcards);

    const barcode = restoreBarcode(damagedBarcode);
    console.log('>', barcode.length, barcode.join(''))

    return 0;
};

export default [part1, part2];