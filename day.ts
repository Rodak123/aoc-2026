#!/usr/bin/env node
import { days } from './days/index.ts';

const main = async () => {
    const dayNumber = Number(process.argv[2]);
    const dayPartNumber = Number(process.argv[3]);
    const isTest = ['test', 't'].includes(process.argv[4]?.trim().toLowerCase());

    if (isNaN(dayNumber)) {
        console.log('First argument must be the day number');
        return 1;
    }

    const day = days[dayNumber - 1];

    if (day === undefined) {
        console.log(`Day script '${dayNumber}' does not exist. Use [1-${days.length}]`);
        return 1;
    }

    const dayPart = day[dayPartNumber - 1];

    if (dayPart === undefined) {
        console.log(`Day script with part '${dayPartNumber}' does not exist. Use [1-${day.length}]`);
        return 1;
    }

    return await dayPart(isTest);
};

const code = await main();
process.exit(code);