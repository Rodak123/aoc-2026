// Day 4 of AOC 2026
// Solution by Radek Titěra

import { readDataLines, type DayScript } from '../../lib/index.ts';

const colors = [
    'r', // red
    'o', // orange?rv
    'y', // yellow
    'g', // green
    'b', // blue
    'v' // violet
] as const;

type Color = typeof colors[number];
type NullableColor = typeof colors[number] | '?';

type DamagedBarcode = NullableColor[];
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

const restoreBarcodeWithLength = (damagedBarcode: DamagedBarcode, length: number): Barcode | null => {
    const optionSets: Set<Color>[] = [];

    // create the option pools, each has every color
    for (let i = 0; i < length; i++) {
        optionSets.push(new Set<Color>(colors));
    }

    // apply the rules that each index needs to meet
    for (let i = 0; i < optionSets.length; i++) {
        const symbols = optionSets[i];

        // ensure expected symbols
        for (let n = i; n < damagedBarcode.length; n += length) {
            const expectedSymbol = damagedBarcode[n];

            if (expectedSymbol === '?') {
                // any symbol is fine
                continue;
            }

            if (symbols.has(expectedSymbol)) {
                // collapse only into this one
                symbols.clear();
                symbols.add(expectedSymbol);
            } else {
                // none is possible
                symbols.clear();
            }
        }
    }

    if (optionSets.some((set) => set.size === 0)) {
        // it's impossible
        console.log('length', length, 'is impossible');
        return null;
    }

    // try out all options left

    // [(a, b), c, (e, d)]

    // ace [0 0]
    // bce [1 0]
    // acd [0 1]
    // bcd [1 1]

    const optionArrays: Color[][] = optionSets.map((set) => [...set]);

    console.log(optionArrays);

    const optionIndexes: number[] = new Array(optionArrays.length).fill(0);

    while (true) {
        const barcode = optionArrays.map((options, i) => options[optionIndexes[i]]);

        // console.log('Match', damagedBarcode.join(''), 'with', barcode.join(''), '=>', matches(damagedBarcode, barcode));

        if (matches(damagedBarcode, barcode)) {
            console.log('found solution', length);
            return barcode;
        }

        optionIndexes[0]++;
        // cascade incrementing indexes
        for (let n = 0; n < optionIndexes.length - 1; n++) {
            if (optionIndexes[n] >= optionArrays[n].length) {
                optionIndexes[n] = 0;
                optionIndexes[n + 1]++;
            }
        }

        const last = optionIndexes.length - 1;
        if (optionIndexes[last] >= optionArrays[last].length) {
            // ran out of options
            break;
        }
    }

    console.log('ran out of options');
    return null;
};

const restoreBarcode = (damagedBarcode: DamagedBarcode): Barcode => {
    // try solving with some shorter barcode
    for (let n = 1; n <= damagedBarcode.length - 1; n++) {
        console.log(n, '/', damagedBarcode.length - 1);
        const barcode = restoreBarcodeWithLength(damagedBarcode, n);
        if (barcode === null) {
            continue;
        }

        return barcode;
    }

    return damagedBarcode.map((symbol) => symbol === '?' ? 'r' : symbol);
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