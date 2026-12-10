
export const cellValues = {
    // obstruction: '■', // █
    verticalTrace: '│',
    horizontalTrace: '─',
    bottomRightTrace: '╭',
    bottomLeftTrace: '╮',
    topRightTrace: '╰',
    topLeftTrace: '╯',
} as const;
export type CellValue = typeof cellValues[keyof typeof cellValues];
export type NullableCellValue = CellValue | null;

export const printTimeMap: Record<CellValue, number> = {
    // [cellValues.obstruction]: 0,
    [cellValues.verticalTrace]: 2,
    [cellValues.horizontalTrace]: 3,
    [cellValues.bottomRightTrace]: 5,
    [cellValues.bottomLeftTrace]: 7,
    [cellValues.topRightTrace]: 11,
    [cellValues.topLeftTrace]: 13,
};

export const rawCellMap: Record<string, NullableCellValue> = {
    '#': null,
    '|': cellValues.verticalTrace,
    '-': cellValues.horizontalTrace,
    'F': cellValues.bottomRightTrace,
    '7': cellValues.bottomLeftTrace,
    'L': cellValues.topRightTrace,
    'J': cellValues.topLeftTrace,
};