// Day # of AOC 2026
// Solution by Radek Titěra

import { readDataLines, type DayScript } from '../../lib/index.ts';

const waypoints = [
    'r', // red
    'o', // orange
    'y', // yellow
    'g', // green
    'b', // blue
    'v' // violet
] as const;

type Waypoint = typeof waypoints[number];

const distanceBetween = (a: Waypoint, b: Waypoint): number => {
    const indexDistance = (waypoints.indexOf(b) - waypoints.indexOf(a) + waypoints.length) % waypoints.length;
    if (indexDistance === 0) {
        return waypoints.length;
    }
    return indexDistance;
}

const part1: DayScript = async (isTest) => {
    const lines = await readDataLines(import.meta.dirname, isTest);

    if (lines === null) {
        return 1;
    }

    for (const instructions of lines) {
        let totalDistance = 0;
        let position: Waypoint = 'r';

        for (let i = 0; i < instructions.length; i++) {
            const instruction = instructions[i] as Waypoint;
            if (!waypoints.includes(instruction)) {
                console.error(`Invalid instruction: '${instruction}'`);
                return 1;
            }

            const distance = distanceBetween(position, instruction);

            console.log(position, '=>', instruction, 'distance:', distance)

            totalDistance += distance;
            position = instruction;
        }
        console.log(totalDistance);
    }

    return 0;
};

const part2: DayScript = async (isTest) => {
    const lines = await readDataLines(import.meta.dirname, isTest);

    if (lines === null) {
        return 1;
    }


    const emptyInstructionCounts: Record<Waypoint, number> = {
        'r': 0,
        'o': 0,
        'y': 0,
        'g': 0,
        'b': 0,
        'v': 0
    };


    for (const instructions of lines) {
        const instructionCounts = { ...emptyInstructionCounts };

        for (let i = 0; i < instructions.length; i++) {
            const instruction = instructions[i] as Waypoint;
            if (!waypoints.includes(instruction)) {
                console.error(`Invalid instruction: '${instruction}'`);
                return 1;
            }
            instructionCounts[instruction] += 1;
        }

        let totalDistance = 0;
        let position: Waypoint = 'r';

        while (true) {
            let chosenWaypoint: Waypoint | null = null;
            for (let i = 0; i < waypoints.length; i++) {
                const index = (waypoints.indexOf(position) - i + waypoints.length) % waypoints.length;
                const currentBestWaypoint = waypoints[index] as Waypoint;
                if (instructionCounts[currentBestWaypoint] === 0) {
                    continue;
                }
                chosenWaypoint = currentBestWaypoint;
                break;
            }

            console.log(chosenWaypoint);

            if (chosenWaypoint === null) {
                break;
            }

            instructionCounts[chosenWaypoint]--;
            totalDistance += distanceBetween(position, chosenWaypoint);
            position = chosenWaypoint;
        }

        console.log(totalDistance);
    }


    return 0;
};

export default [part1, part2];