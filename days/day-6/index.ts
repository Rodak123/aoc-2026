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

type NullableNode = Node | null;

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
} as const;

const directions: Vector[] = [
    { x: 1, y: 0 },
    { x: 0, y: 1 },
    { x: -1, y: 0 },
    { x: 0, y: -1 },
] as const;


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

    const nodes: Record<string, Node> = {};

    const getNode = (value: string) => {
        if (nodes[value] === undefined) {
            nodes[value] = new Node(value);
        }
        return nodes[value];
    };

    for (const line of lines) {
        const sides = line.split('-');

        const originNode = sides[0].trim();
        const connections = sides[1].split(',');

        const a = getNode(originNode);
        for (const connectingNode of connections) {
            const b = getNode(connectingNode.trim());

            a.addNeighbor(b);
            b.addNeighbor(a);
        }
    }

    const nodeCount = Object.values(nodes).length;
    const gridWidth = Math.sqrt(nodeCount);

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
    const nodeRings: Record<number, Node[]> = {};

    const maxDistance = (gridWidth - 1) / 2;

    const nodeDistanceMap: Record<string, number> = {};

    for (const innerNode of innerNodes) {
        const checkedNodes = new Set<string>();
        checkedNodes.add(innerNode.value);

        let uncheckedNodes: Node[] = Object.values(innerNode.neighbors);
        let distance = 0;
        while (distance < maxDistance) {
            distance++;
            const checkingNow = uncheckedNodes;
            uncheckedNodes = [];

            let foundOuterRing = false;
            for (const node of checkingNow) {
                if (checkedNodes.has(node.value)) {
                    // skip
                    continue;
                }
                checkedNodes.add(node.value);

                if (outerRingValues.has(node.value)) {
                    // this node is in the outer ring
                    foundOuterRing = true;
                    break;
                }

                uncheckedNodes.push(...Object.values(node.neighbors));
            }

            if (foundOuterRing) {
                break;
            }
        }

        if (nodeRings[distance] === undefined) {
            nodeRings[distance] = [];
        }

        nodeRings[distance].push(innerNode);
        nodeDistanceMap[innerNode.value] = distance;
    }
    nodeRings[0] = outerRing;

    // const neighborCounts: Record<number, number> = { 2: 0, 3: 0, 4: 0 }
    // for (const node of Object.values(nodes)) {
    //     neighborCounts[Object.keys(node.neighbors).length]++;
    // }
    // console.log('neighbor counts:', neighborCounts, 'inner nodes:', innerNodes.length);

    // let ringNodeCount = 0;
    // for (const ringKey in nodeRings) {
    //     const ringNumber = Number(ringKey);
    //     const side = gridWidth - (ringNumber * 2);
    //     const nodesInRing = side === 1 ? 1 : side * 4 - 4;
    //     console.log('ring #', ringNumber, 'of size', side, 'has count', nodeRings[ringKey].length, 'correct is', nodesInRing, 'diff', nodesInRing - nodeRings[ringKey].length);
    //     ringNodeCount += nodeRings[ringKey].length;
    // }
    // console.log(Object.keys(nodes).length, '==', ringNodeCount);

    // now its time to construct the grid he he

    let grid: NullableNode[][] = [];
    for (let y = 0; y < gridWidth; y++) {
        const row: NullableNode[] = [];
        for (let x = 0; x < gridWidth; x++) {
            row.push(null);
        }
        grid.push(row);
    }

    const isPlaced = (node: Node) =>
        grid.some((row) => row.some((rowCell) => rowCell !== null && rowCell.value === node.value));

    // const getUnplacedNeighbors = (node: Node) =>
    //     Object.values(node.neighbors).filter((neighbor) => !isPlaced(neighbor));

    const getUnplacedRingNeighbors = (node: Node, ring: Node[]) => {
        const nodes: Node[] = [];
        for (const neighbor of Object.values(node.neighbors)) {
            if (!ring.some((ringNode) => ringNode.value === neighbor.value)) {
                // not on the same ring
                continue;
            }

            if (isPlaced(neighbor)) {
                // is placed
                continue;
            }

            nodes.push(neighbor);
        }
        return nodes;
    }

    try {
        for (const ringKey in nodeRings) {
            const ringNumber = Number(ringKey);
            const ringNodes = nodeRings[ringKey];

            // console.log(ringKey);

            let direction = 0;
            let position = { x: ringNumber, y: ringNumber };

            const getNextPosition = () => ({
                x: position.x + directions[direction].x,
                y: position.y + directions[direction].y,
            });

            // start at the top left corner
            let node: Node;
            if (ringNumber === 0) {
                // outer ring just needs to pick any corner node -> grid will be rotated base on this
                node = ringNodes.filter((node) =>
                    Object.keys(node.neighbors).length === 2
                )[0];
            } else {
                // inner rings need to check the ring above
                // so that the top left corner is connected to the ring above
                const above = grid[position.y - 1][position.x]!;
                const left = grid[position.y][position.x - 1]!;
                node = ringNodes.filter((node) => {
                    if (node.neighbors[above.value] === undefined) return false;
                    if (node.neighbors[left.value] === undefined) return false;
                    return true;
                })[0];
            }

            for (let i = 0; i < ringNodes.length; i++) {
                // console.log(ringNumber, i, node?.value, Object.keys(node?.neighbors ?? {}), position);
                if (node !== undefined)
                    grid[position.y][position.x] = node;

                const nextPosition = getNextPosition();
                if (nextPosition.x < ringNumber
                    || nextPosition.x >= gridWidth - ringNumber
                    || nextPosition.y < ringNumber
                    || nextPosition.y >= gridWidth - ringNumber
                ) {
                    // make a turn
                    direction++;
                }
                position = getNextPosition();

                const unplacedRingNeighbors = getUnplacedRingNeighbors(node, ringNodes);
                // console.log('options:', unplacedRingNeighbors.map((node) => node.value));
                // like with the first node, inner rings need to ensure that they are connected
                // this time only the first matters tho, since that is the only time we make a choice
                if (ringNumber !== 0 && i === 0) {
                    const above = grid[position.y - 1][position.x]!;
                    // needs to be connected to the one above
                    node = ringNodes.filter((ringNode) => ringNode.neighbors[above.value] !== undefined)[0];
                } else {
                    node = unplacedRingNeighbors[0];
                }
            }
        }
    } catch (e) {
        console.error(e);
    }

    // rotate grid by 90 deg, cuz it fits the example lol
    const rotatedGrid: NullableNode[][] = [];
    for (let y = 0; y < gridWidth; y++) {
        const row: NullableNode[] = [];
        for (let x = 0; x < gridWidth; x++) {
            const position = vectorMath.create(x, y);
            const centralized = vectorMath.add(position, vectorMath.create(-maxDistance, -maxDistance));
            const rotated = vectorMath.create(centralized.y, -centralized.x);
            const final = vectorMath.add(rotated, vectorMath.create(maxDistance, maxDistance));

            const gridX = (gridWidth + (final.x % gridWidth)) % gridWidth;
            const gridY = (gridWidth + (final.y % gridWidth)) % gridWidth;

            row.push(grid[gridY][gridX]);
        }
        rotatedGrid.push(row);
    }
    grid = rotatedGrid;

    console.log('grid:', gridWidth, 'x', gridWidth);
    for (const row of grid) {
        let rowString = '';
        for (const node of row) {
            rowString += (node === null ? '' : node!.value).padStart(4, '_') + ' ';
        }
        console.log(rowString.trim());
    }

    const findNodePosition = (id: string): Vector => {
        for (let y = 0; y < grid.length; y++) {
            for (let x = 0; x < grid[y].length; x++) {
                const node = grid[y][x];
                if (node?.value === id) return vectorMath.create(x, y);
            }
        }
        throw new Error('node is not in grid');
    };

    const aGrid = findNodePosition('1');
    const bGrid = findNodePosition('2');
    const cGrid = findNodePosition('3');

    const target = isTest ? '7' : '2026';
    const dGrid = findNodePosition(target);

    const aReal = isTest ? vectorMath.create(11, 20) : vectorMath.create(47, 30);
    const bReal = isTest ? vectorMath.create(10, 22) : vectorMath.create(29, 59);
    const cReal = isTest ? vectorMath.create(12, 20) : vectorMath.create(56, 35);

    const gridPoints = [aGrid, bGrid, cGrid];
    const realPoints = [aReal, bReal, cReal];

    let offset: Vector = vectorMath.create(0, 0);

    for (let i = 0; i < gridPoints.length; i++) {
        const grid = gridPoints[i];
        const real = realPoints[i];

        offset = vectorMath.create(
            real.x - grid.x,
            real.y - grid.y,
        );

        console.log(i + 1, 'is at', grid, 'real is', real, 'offset is', offset);
    }

    console.log('2026 is at', dGrid, 'real is', vectorMath.add(dGrid, offset));

    return 0;
};

export default [part1, part2];