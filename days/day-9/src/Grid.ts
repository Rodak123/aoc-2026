import { cellValues, printTimeMap, type CellValue, type NullableCellValue } from './cellValues.ts';
import { ruleMap } from './rules.ts';
import { directions, directionVectors, getOpposite, type Vector } from './directions.ts';

export type Cell = {
    options: CellValue[];
};

export class Grid {
    private _grid: (Cell | null)[][] = [];
    private _size: number;

    public constructor(size: number) {
        this._size = size;
        for (let y = 0; y < size; y++) {
            this._grid.push([]);
            for (let x = 0; x < size; x++) {
                this._grid[y].push({ options: Object.values(cellValues) });
            }
        }
    }

    private cellAt(x: number, y: number) {
        if (x < 0 || x >= this._size || y < 0 || y >= this._size) return null;
        return this._grid[y][x];
    }

    private updateOptionsOf(x: number, y: number): boolean {
        const cell = this._grid[y][x];
        if (cell === null || cell.options.length === 1) {
            return false;
        }

        const newOptions: CellValue[] = [];

        for (const option of cell.options) {
            let fits = true;
            for (const direction of directions) {
                const { isConnected } = ruleMap[option][direction];

                const offset = directionVectors[direction];
                const neighbor = this.cellAt(x + offset.x, y + offset.y);
                const neighborDirection = getOpposite(direction);

                // if (x === 2 && y === this._size - 1) {
                //     console.log(cell, neighbor);
                //     console.log(this._grid[this._size - 1]);
                //     console.log(direction, neighborDirection, '\n');
                // }

                // if (x === 1 && y === 0) {
                //     console.log(this._grid[0][0]);
                //     console.log(option, newOptions, direction, neighbor);
                // }

                // if (option === '╭' && x === 1 && y === 0) {
                //     console.log(option, isConnected, direction, cell, offset, neighbor, neighborDirection);
                // }

                if (neighbor === null) {
                    if (isConnected) {
                        // can never connect to outside grid 
                        fits = false;
                        break;
                    }
                    continue;
                }

                const isPossible = neighbor.options.some((neighborValue) => ruleMap[neighborValue][neighborDirection].isConnected === isConnected);
                if (!isPossible) {
                    fits = false;
                    break;
                }
            }
            if (fits) {
                // as long as at least 1 option is possible for the neighbor its ok
                newOptions.push(option);
            }
        }

        const hasChanged = cell.options.length !== newOptions.length;

        // console.log(x, y, cell, newOptions, hasChanged);

        cell.options = newOptions;

        return hasChanged;
    };

    public setCell(x: number, y: number, target: NullableCellValue) {
        if (target === null) {
            this._grid[y][x] = null;
            return;
        }

        const cell = this._grid[y][x];
        if (cell === null) {
            return;
        }

        cell.options = [target];
    }

    public collapseAndRipple(x: number, y: number) {
        const startCell = this.cellAt(x, y);

        if (startCell !== null) {
            // TODO: pick smarter
            const pick = startCell.options[0];
            startCell.options = [pick];
        }

        const toUpdate: Vector[] = [{ x, y }];
        let isFirst = true;
        let updates = 0;

        // propagate update until nothing changes
        while (toUpdate.length > 0) {
            updates++;
            const { x, y } = toUpdate.splice(0, 1)[0];
            const optionsChanged = this.updateOptionsOf(x, y);

            if (!isFirst && !optionsChanged) {
                // no change, no info to propagate
                // first always ripples to update others
                continue;
            }
            isFirst = false;

            if (x > 0) toUpdate.push({ x: x - 1, y: y });
            if (x < this._size - 1) toUpdate.push({ x: x + 1, y: y });
            if (y > 0) toUpdate.push({ x: x, y: y - 1 });
            if (y < this._size - 1) toUpdate.push({ x: x, y: y + 1 });
        }
    }

    public print() {
        let out = '';
        for (let y = 0; y < this._size; y++) {
            for (let x = 0; x < this._size; x++) {
                const cell = this._grid[y][x];

                if (cell === null) {
                    out += '#';
                    continue;
                }

                if (cell.options.length === 1) {
                    out += cell.options[0];
                    continue;
                }

                if (cell.options.length === 0) {
                    out += '?';
                    continue;
                }

                out += cell.options.length;
                // out += '.';
            }

            if (y < this._size - 1) {
                out += '\n';
            }
        }
        console.log(out);
    }

    public countTime() {
        let time = 0;
        for (let y = 0; y < this._size; y++) {
            for (let x = 0; x < this._size; x++) {
                const cell = this._grid[y][x];

                if (cell === null || cell.options.length > 1) {
                    continue;
                }

                if (cell.options.length === 0) {
                    throw new Error(`Cell [${x}, ${y}] has no options`);
                }

                const baseTime = printTimeMap[cell.options[0]];
                const factor = 1 + y + 1000 * x;

                time += baseTime * factor;
            }
        }
        return time;
    }

    public getLeastEntropyCells() {
        const cells: { x: number, y: number, cell: Cell }[] = [];
        for (let y = 0; y < this._size; y++) {
            for (let x = 0; x < this._size; x++) {
                const cell = this._grid[y][x];

                if (cell === null || cell.options.length <= 1) {
                    continue;
                }

                cells.push({ x, y, cell });
            }
        }
        return cells.toSorted((a, b) => a.cell.options.length - b.cell.options.length);
    }
}