// Day 6 of AOC 2026
// Solution by Radek Titěra

import { readDataLines, type DayScript } from '../../lib/index.ts';

class Graph {
    private _nodes: Record<string, Node>;

    public constructor() {
        this._nodes = {};
    }

    public ensureNode(value: string) {
        if (this._nodes[value] !== undefined) {
            return;
        }
        this._nodes[value] = new Node(value);
    }

    public addConnection(a: string, b: string) {
        if (this._nodes[a] === undefined || this._nodes[b] === undefined) {
            throw new Error('both nodes must exist');
        }
        this._nodes[a].connect(b);
        this._nodes[b].connect(a);
    }

    public get nodes() {
        return this._nodes;
    }
}

class Node {
    private _value: string;
    private _connections: string[];

    public constructor(value: string) {
        this._value = value;
        this._connections = [];
    }

    public connect(value: string) {
        this._connections.push(value);
    }

    public get value() {
        return this._value;
    }

    public get connections() {
        return this._connections;
    }
}

class Grid {
    private _size: number;
    private _cells: Record<string, GridCell>;

    public constructor(graph: Graph) {
        this._size = Math.sqrt(Object.keys(graph.nodes).length);
        this._cells = {};
        for (const node of Object.values(graph.nodes)) {
            this._cells[node.value] = new GridCell(node);
        }
    }

    public getCell(value: string) {
        return this._cells[value];
    }

    public print() {
        console.log('grid (', this._size, 'x', this._size, '):');
        // for (const row of this._rows) {
        //     let rowString = '';
        //     for (const cell of row) {
        //         rowString += cell?.node.value ?? '?';
        //     }
        //     console.log(rowString);
        // }
        // TODO: construct the grid from the placed cell positions
    }

    public placeCells() {
        while (true) {
            // find out which cell has least entropy -> should be placed next
            let leastEntropy = Number.MAX_SAFE_INTEGER;
            let pickedCell: GridCell | null = null;
            for (const cell of Object.values(this._cells)) {
                if (cell.isPlaced) continue;

                const entropy = cell.countEntropy(this);

                if (entropy < leastEntropy) {
                    pickedCell = cell;
                    leastEntropy = entropy;
                }
            }

            if (pickedCell === null) {
                console.log('no more cells to place');
                break;
            }

            // find out where cell can be placed
            const placedCells = Object.values(this._cells).filter((cell) => cell.isPlaced);

            if (placedCells.length === 0) {
                // no cells placed yet
                pickedCell.place(0, 0);
                continue;
            }

            const neighbors = placedCells.filter((cell) => pickedCell.node.connections.includes(cell.node.value));

            if (neighbors.length === 0 || neighbors.length > 4) {
                console.log('failed to place cell: ', pickedCell, 'possible found neighbors:', neighbors);
                break;
            }

            if (neighbors.length === 1) {
                // pick on direction to this neighbor
                const [a] = neighbors;
                pickedCell.place(a.position.x + 1, a.position.y);
                continue;
            }

            if (neighbors.length === 2) {
                // two options here:
                // 1. on a line
                // 2. on an L-shape
                const [a, b] = neighbors;

                if (a.position.x === b.position.x) {
                    // vertical line - in the Y middle
                    pickedCell.place(a.position.x, (a.position.y + b.position.y) / 2);
                    continue;
                }

                if (a.position.y === b.position.y) {
                    // horizontal line - in the X middle
                    pickedCell.place((a.position.x + b.position.x) / 2, a.position.y);
                    continue;
                }

                // L-shape
                continue;
            }

            console.log(pickedCell);
            break;
        }
    }
}

type Position = { x: number, y: number };

class GridCell {
    private _node: Node;
    private _position: Position | null;

    public constructor(node: Node) {
        this._node = node;
        this._position = null;
    }

    public get position(): Position {
        if (this._position === null) {
            throw new Error('cell is not placed');
        }
        return this._position;
    }

    public get isPlaced() {
        return this._position !== null;
    }

    public get node() {
        return this._node;
    }

    // smaller entropy means that we know more
    // entropy = count of unplaced connections - count of placed connections
    public countEntropy(grid: Grid): number {
        if (this.isPlaced) return 0;
        let entropy = 0;
        for (const connection of this._node.connections) {
            entropy += grid.getCell(connection).isPlaced
                ? -1
                : 1;
        }
        return entropy;
    }

    public place(x: number, y: number) {
        this._position = { x, y };
    }
}

const part1: DayScript = async (isTest) => {
    const lines = await readDataLines(import.meta.dirname, isTest);

    if (lines === null) {
        return 1;
    }

    const graph = new Graph();

    for (const line of lines) {
        const sides = line.split('-');

        const originNode = sides[0];
        const connections = sides[1].split(',');

        for (const connectingNode of connections) {
            graph.ensureNode(originNode);
            graph.ensureNode(connectingNode);
            graph.addConnection(originNode, connectingNode);
        }
    }

    const grid = new Grid(graph);
    grid.print();
    grid.placeCells();
    grid.print();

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