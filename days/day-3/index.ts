// Day 3 of AOC 2026
// Solution by Radek Titěra

import { readDataLines, type DayScript } from '../../lib/index.ts';

const symbols = {
    ground: '.',
    tree: '#',
} as const;

type Ground = typeof symbols.ground;
type Tree = typeof symbols.tree;

type Symbol = Ground | Tree;

type Grid = Symbol[][];

type Vector = { x: number, y: number };

const vectorMath = {
    create: (x: number, y: number): Vector => ({ x, y }),
    minus: (a: Vector): Vector => ({
        x: -a.x,
        y: -a.y,
    }),
    add: (a: Vector, b: Vector): Vector => ({
        x: a.x + b.x,
        y: a.y + b.y,
    }),
    multiply: (a: Vector, scalar: number): Vector => ({
        x: a.x * scalar,
        y: a.y * scalar,
    }),
    rotate90: (a: Vector): Vector => ({
        x: -a.y,
        y: a.x,
    }),
    magnitudeSq: (a: Vector): number => a.x ** 2 + a.y ** 2
} as const;

const symbolAt = (position: Vector, grid: Grid): Symbol | null => {
    const row = grid[position.y];
    if (row === undefined) return null;
    return row[position.x] ?? null;
}

const getSquareVertices = (topLeft: Vector, topEdge: Vector): Vector[] | null => {
    if (vectorMath.magnitudeSq(topEdge) < 1) return null;

    const rightEdge = vectorMath.rotate90(topEdge);
    const bottomEdge = vectorMath.rotate90(rightEdge);

    const topRight = vectorMath.add(topLeft, topEdge);
    const bottomRight = vectorMath.add(topRight, rightEdge);
    const bottomLeft = vectorMath.add(bottomRight, bottomEdge);

    return [
        topLeft,
        topRight,
        bottomRight,
        bottomLeft
    ]
};

const isSquare = (topLeft: Vector, topEdge: Vector, grid: Grid): boolean => {
    const vertices = getSquareVertices(topLeft, topEdge);

    if (vertices === null) return false;
    return vertices.every((vertex) => symbolAt(vertex, grid) === symbols.tree);
};

const part1: DayScript = async (isTest) => {
    const lines = await readDataLines(import.meta.dirname, isTest);

    if (lines === null) {
        return 1;
    }

    const grid: Grid = [];

    for (const line of lines) {
        const row: Symbol[] = [];
        for (const char of line) {
            const symbol = char as Symbol;
            if (!Object.values(symbols).includes(symbol)) {
                console.error(`Unknown symbol found: '${char}'`);
                return 1;
            }

            row.push(symbol);
        }
        grid.push(row);
    }

    let alignedTreeCount = 0;

    for (let y = 0; y < grid.length; y++) {
        for (let x = 0; x < grid[y].length; x++) {
            const start = vectorMath.create(x, y);

            // try out each size of square at x, y
            for (let size = 1; size < grid[y].length - x; size++) {
                const topEdge = vectorMath.create(size, 0);

                if (isSquare(start, topEdge, grid)) {
                    alignedTreeCount++;
                }
            }
        }
    }

    console.log(alignedTreeCount);

    return 0;
};

const part2: DayScript = async (isTest) => {
    const lines = await readDataLines(import.meta.dirname, isTest);

    if (lines === null) {
        return 1;
    }

    const grid: Grid = [];

    for (const line of lines) {
        const row: Symbol[] = [];
        for (const char of line) {
            const symbol = char as Symbol;
            if (!Object.values(symbols).includes(symbol)) {
                console.error(`Unknown symbol found: '${char}'`);
                return 1;
            }

            row.push(symbol);
        }
        grid.push(row);
    }

    let alignedTreeCount = 0;

    const squares: { start: Vector, topEdge: Vector }[] = [];

    for (let startY = 0; startY < grid.length; startY++) {
        for (let startX = 0; startX < grid[startY].length; startX++) {
            const start = vectorMath.create(startX, startY);

            for (let endY = startY; endY < grid.length; endY++) {
                for (let endX = startX + 1; endX < grid[endY].length; endX++) {
                    const end = vectorMath.create(endX, endY);

                    const topEdge = vectorMath.add(end, vectorMath.minus(start));

                    if (isSquare(start, topEdge, grid)) {
                        squares.push({
                            start, topEdge
                        });
                        alignedTreeCount++;
                    }
                }
            }
        }
    }

    for (let i = 0; i < squares.length; i++) {
        const { start, topEdge } = squares[i];

        console.log('Square', i + 1, '|', 'start:', start, 'top edge:', topEdge)


        const squareVertices = getSquareVertices(start, topEdge);

        if (squareVertices === null) {
            console.log('Invalid square:', start, topEdge);
            continue;
        }

        for (let y = 0; y < grid.length; y++) {
            let row = '';
            for (let x = 0; x < grid[y].length; x++) {
                const isVertex = squareVertices.some(({ x: vx, y: vy }) => x === vx && y === vy);

                row += isVertex ? '#' : ' ';
            }
            console.log(row);
        }
    }
    console.log();

    console.log('Total squares found:', alignedTreeCount);

    return 0;
};

export default [part1, part2];