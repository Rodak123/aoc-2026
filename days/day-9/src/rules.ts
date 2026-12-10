import { cellValues, type CellValue } from './cellValues.ts';
import type { Direction } from './directions.ts';

type Rule = { isConnected: boolean };
type Rules = Record<Direction, Rule>;

export const ruleMap: Record<CellValue, Rules> = {
    // [cellValues.obstruction]: {
    //     top: { isConnected: false },
    //     right: { isConnected: false },
    //     bottom: { isConnected: false },
    //     left: { isConnected: false },
    // },
    [cellValues.verticalTrace]: {
        top: { isConnected: true },
        right: { isConnected: false },
        bottom: { isConnected: true },
        left: { isConnected: false },
    },
    [cellValues.horizontalTrace]: {
        top: { isConnected: false },
        right: { isConnected: true },
        bottom: { isConnected: false },
        left: { isConnected: true },
    },
    [cellValues.bottomRightTrace]: {
        top: { isConnected: false },
        right: { isConnected: true },
        bottom: { isConnected: true },
        left: { isConnected: false },
    },
    [cellValues.bottomLeftTrace]: {
        top: { isConnected: false },
        right: { isConnected: false },
        bottom: { isConnected: true },
        left: { isConnected: true },
    },
    [cellValues.topRightTrace]: {
        top: { isConnected: true },
        right: { isConnected: true },
        bottom: { isConnected: false },
        left: { isConnected: false },
    },
    [cellValues.topLeftTrace]: {
        top: { isConnected: true },
        right: { isConnected: false },
        bottom: { isConnected: false },
        left: { isConnected: true },
    },
};