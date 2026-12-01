import * as fs from "node:fs";
import * as readline from "node:readline";

export const readDataLines = async (dir: string, isTest: boolean): Promise<string[] | null> => {
    const dataFile = readline.createInterface({
        input: fs.createReadStream(`${dir}/data${isTest ? '.test' : ''}.txt`),
        crlfDelay: Infinity,
    });

    const lines = [];
    try {
        for await (const line of dataFile) {
            lines.push(line);
        }
    } catch (e) {
        console.error(`Failed to read data: ${e}`);
        return null;
    }
    return lines;
};

export * from './types.ts';
