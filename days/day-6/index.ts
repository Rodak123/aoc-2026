// Day 6 of AOC 2026
// Solution by Radek Titěra

import { readDataLines, type DayScript } from '../../lib/index.ts';

class Node {
    private _value: string;
    private _neighbors: Record<string, Node>;

    public constructor(value: string) {
        this._value = value;
        this._neighbors = {};
    }

    public get value() {
        return this._value;
    }

    public get neighbors() {
        return this._neighbors;
    }

    public addNeighbor(node: Node) {
        this._neighbors[node.value] = node;
    }
}

const part1: DayScript = async (isTest) => {
    const lines = await readDataLines(import.meta.dirname, isTest);

    if (lines === null) {
        return 1;
    }

    const nodes: Record<string, Node> = {};

    const getNode = (value: string) => {
        if (nodes[value] === undefined) {
            nodes[value] = new Node(value);
        }
        return nodes[value];
    };

    for (const line of lines) {
        const sides = line.split('-');

        const originNode = sides[0];
        const connections = sides[1].split(',');

        const a = getNode(originNode);
        for (const connectingNode of connections) {
            const b = getNode(connectingNode);

            a.addNeighbor(b);
            b.addNeighbor(a);
        }
    }

    const nodeCount = Object.values(nodes).length;
    const gridWidth = Math.sqrt(nodeCount);

    // const grid: (Node | null)[][] = [];
    // for (let y = 0; y < gridWidth; y++) {
    //     const row: (Node | null)[] = [];
    //     for (let x = 0; x < gridWidth; x++) {
    //         row.push(null);
    //     }
    //     grid.push(row);
    // }

    // const isPlaced = (node: Node) =>
    //     grid.some((row) => row.some((rowCell) => rowCell !== null && rowCell.value === node.value));

    // const getUnplacedNeighbors = (node: Node) =>
    //     Object.values(node.neighbors).filter((neighbor) => !isPlaced(neighbor));

    // const rings = Math.ceil(gridWidth / 2);

    // // fill each ring of the grid from the outer rings
    // for (let ring = 0; ring < rings; ring++) {
    //     // find corners (2 unplaced neighbors)
    //     const corners: Node[] = [];
    //     for (const node of Object.values(nodes)) {
    //         const unplacedNeighbors = getUnplacedNeighbors(node);

    //         if (unplacedNeighbors.length === 2) {
    //             corners.push(node);
    //         }
    //     }

    //     console.log(corners);

    //     let node = corners[0];
    //     for (let x = 0; x < gridWidth; x++) {
    //         grid[0][x] = node;

    //         const unplacedNeighbors = getUnplacedNeighbors(node);
    //         let leastBombo = Number.MAX_VALUE;
    //         for (const neighbor of unplacedNeighbors) {
    //             const un = getUnplacedNeighbors(neighbor);
    //             if (leastBombo > un.length) {
    //                 leastBombo = un.length;
    //                 node = neighbor;
    //             }
    //         }
    //     }

    //     node = corners[0];
    //     for (let y = 0; y < gridWidth; y++) {
    //         grid[y][0] = node;

    //         const unplacedNeighbors = getUnplacedNeighbors(node);
    //         let leastBombo = Number.MAX_VALUE;
    //         for (const neighbor of unplacedNeighbors) {
    //             const fazbear = getUnplacedNeighbors(neighbor);
    //             if (leastBombo > fazbear.length) {
    //                 leastBombo = fazbear.length;
    //                 node = neighbor;
    //             }
    //         }
    //     }

    //     // now that 3 corners are placed, place last one
    //     const lastCorner = corners.filter((corner) => !isPlaced(corner))[0];

    //     node = lastCorner;
    //     for (let x = gridWidth - 1; x >= 1; x--) {
    //         grid[gridWidth - 1][x] = node;

    //         const unplacedNeighbors = getUnplacedNeighbors(node);
    //         let leastBombo = Number.MAX_VALUE;
    //         for (const neighbor of unplacedNeighbors) {
    //             const un = getUnplacedNeighbors(neighbor);
    //             if (leastBombo > un.length) {
    //                 leastBombo = un.length;
    //                 node = neighbor;
    //             }
    //         }
    //     }

    //     node = lastCorner;
    //     for (let y = gridWidth - 1; y >= 1; y--) {
    //         grid[y][gridWidth - 1] = node;

    //         const unplacedNeighbors = getUnplacedNeighbors(node);
    //         let leastBombo = Number.MAX_VALUE;
    //         for (const neighbor of unplacedNeighbors) {
    //             const un = getUnplacedNeighbors(neighbor);
    //             if (leastBombo > un.length) {
    //                 leastBombo = un.length;
    //                 node = neighbor;
    //             }
    //         }
    //     }
    // }

    // for (const row of grid) {
    //     let rowString = '';
    //     for (const node of row) {
    //         rowString += (node === null ? '?' : node.value) + ' ';
    //     }
    //     console.log(rowString.trim());
    // }

    // find other ring corners (2 neighbors) and edges (3 neighbors)
    const outerRing: Node[] = [];
    for (const node of Object.values(nodes)) {
        const neighborCount = Object.values(node.neighbors).length;
        if (neighborCount === 2 || neighborCount === 3) {
            outerRing.push(node);
        }
    }

    const outerRingValues = new Set<string>(outerRing.map((node) => node.value));

    const innerNodes = Object.values(nodes).filter((node) => !outerRing.some((n) => n.value === node.value));
    const outerRingDistances: Record<string, number> = {};

    for (const innerNode of innerNodes) {
        const checkedNodes = new Set<string>(innerNode.value);

        let nextNeighbors: Node[] = Object.values(innerNode.neighbors);
        let distance = 0;
        while (distance < gridWidth) {
            distance++;
            const neighbors = nextNeighbors;
            nextNeighbors = [];

            let foundOuterRing = false;
            for (const neighbor of neighbors) {
                if (checkedNodes.has(neighbor.value)) {
                    // skip
                    continue;
                }

                checkedNodes.add(neighbor.value);

                if (outerRingValues.has(neighbor.value)) {
                    foundOuterRing = true;
                    break;
                }

                nextNeighbors.push(...Object.values(neighbor.neighbors));
            }

            if (foundOuterRing) {
                break;
            }
        }

        outerRingDistances[innerNode.value] = distance;
    }

    console.log(outerRingDistances);

    // center is the one with distance equal to ((width - 1) / 2)
    const sortedNodes = Object.entries(outerRingDistances).toSorted((a, b) => b[1] - a[1]);
    console.log(sortedNodes[0]);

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