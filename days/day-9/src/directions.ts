
export type Vector = { x: number; y: number };

const directionsList = [
    'top',
    'right',
    'bottom',
    'left',
] as const;
export type Direction = typeof directionsList[number];

export const directions: Direction[] = [...directionsList];

export const getOpposite = (direction: Direction) => directions[(directions.indexOf(direction) + 2) % directions.length];

export const directionVectors: Record<Direction, Vector> = {
    top: { x: 0, y: -1 },
    right: { x: 1, y: 0 },
    bottom: { x: 0, y: 1 },
    left: { x: -1, y: 0 },
};