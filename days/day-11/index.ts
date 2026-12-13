// Day 11 of AOC 2026
// Solution by Radek Titěra

import { readDataLines, type DayScript } from '../../lib/index.ts';

const part1: DayScript = async (isTest) => {
    // const lines = await readDataLines(import.meta.dirname, isTest);

    // if (lines === null) {
    //     return 1;
    // }

    // let value = 2026;

    // for (const line of lines) {
    //     const match = line.match(/^acc = (?:(?:acc \+ (\-?\d+))|(?:(\-?\d+) \- acc))(?: if acc (>|<) (\d+))?/);

    //     if (match === null) {
    //         console.log(`Failed to parse: ${line}`);
    //         return 1;
    //     }

    //     const [_, rawAdd, rawSubtract, condition, check] = match;

    //     if (condition === '>' && value <= Number(check)) {
    //         continue;
    //     }

    //     if (condition === '<' && value >= Number(check)) {
    //         continue;
    //     }

    //     const subtract = Number(rawSubtract);
    //     if (!Number.isNaN(subtract)) {
    //         value = subtract - value;
    //         continue;
    //     }

    //     const add = Number(rawAdd);
    //     if (!Number.isNaN(add)) {
    //         value = value + add;
    //         continue;
    //     }

    //     console.log('what', line);
    //     return 1;
    // }

    // console.log(value);

    if (isTest) {
        console.log('nah');
        return 1;
    }

    let acc = 2026;

    acc = acc + 337345335;
    if (acc > 41559337533373) {
        acc = acc + -74053063531236;
    }
    acc = 9000916074683 - acc;
    acc = acc + -337;
    if (acc > 30246271935962) {
        acc = acc + 1213379855559;
    }
    acc = 10214295930074 - acc;
    if (acc < 35317405752929) {
        acc = acc + -6388887826925;
    }
    if (acc > 1770105971811) {
        acc = 3825408103839 - acc;
    }
    acc = -37053427998559 - acc;
    if (acc < -12595338839019) {
        acc = acc + -1765987964342;
    }
    if (acc > -21229711340609) {
        acc = acc + 2932430739911;
    }
    if (acc < -17930929567181) {
        acc = -35886985222839 - acc;
    }
    acc = -13418830850560 - acc;
    if (acc < -6700083368960) {
        acc = -13418830850026 - acc;
    }
    if (acc < -1099033057180) {
        acc = acc + 5540566205012;
    }
    if (acc < 3085888407131) {
        acc = acc + -156161044803;
    }
    if (acc > 1592823167846) {
        acc = 3160633802763 - acc;
    }
    if (acc > 714170430937) {
        acc = acc + 102541623486;
    }
    if (acc > 205939873520) {
        acc = 419573114464 - acc;
    }
    if (acc < -1090018347819) {
        acc = acc + -4249716033;
    }
    if (acc > 165078689220) {
        acc = acc + 3026147933;
    }
    if (acc < -348560581925) {
        acc = acc + -48832424830;
    }
    if (acc > -1284326256573) {
        acc = acc + 80150706895;
    }
    if (acc < -482135181503) {
        acc = -965044517685 - acc;
    }
    acc = acc + -354;
    acc = -200269347526 - acc;
    if (acc > 144471372534) {
        acc = acc + 77266877093;
    }
    if (acc < -142764405624) {
        acc = acc + -32282217611;
    }
    if (acc > 102100602432) {
        acc = acc + 24101149109;
    }
    if (acc < -63659875194) {
        acc = -131183539022 - acc;
    }
    if (acc > 158869832916) {
        acc = 317505054912 - acc;
    }
    if (acc > 48496362619) {
        acc = 96430966975 - acc;
    }
    if (acc < 24077044936) {
        acc = acc + -9781364869;
    }
    if (acc > -20467827271) {
        acc = acc + 4834704685;
    }
    acc = acc + -833;
    if (acc > -8866449636) {
        acc = acc + -62044757789;
    }
    acc = -79674075012 - acc;
    if (acc > -23840734308) {
        acc = acc + 4478414792;
    }
    if (acc < -37567431728) {
        acc = -75195659617 - acc;
    }
    acc = acc + 670;
    if (acc > -32574305658) {
        acc = acc + 2832636074;
    }
    acc = -39418043332 - acc;
    acc = acc + -716;
    if (acc < -19697566735) {
        acc = -39418045370 - acc;
    }
    if (acc > -4183962248) {
        acc = acc + 1357186712;
    }
    acc = -20314665293 - acc;
    acc = acc + 984;
    if (acc < -10166805672) {
        acc = acc + 9507068407;
    }
    if (acc > -3914430367) {
        acc = acc + 928768650;
    }
    if (acc < -9468247480) {
        acc = acc + -213287657;
    }
    if (acc > -10357287932) {
        acc = acc + 1097621747;
    }
    if (acc < -4125201543) {
        acc = acc + 5540920726;
    }
    if (acc < -1366690337) {
        acc = -2728089626 - acc;
    }
    if (acc < 1362795803) {
        acc = acc + -219278275;
    }
    acc = acc + -330;
    if (acc < 701398597) {
        acc = acc + -2257164;
    }
    acc = acc + -746;
    if (acc < -132790142) {
        acc = -260780910 - acc;
    }
    if (acc > -82497949) {
        acc = acc + 30815593;
    }
    acc = 1228270095 - acc;
    acc = acc + 401;
    if (acc < 756862655) {
        acc = acc + -108058512;
    }
    acc = 1120213455 - acc;
    if (acc > 560106792) {
        acc = 1120213585 - acc;
    }
    if (acc > 164949508) {
        acc = acc + -391878302;
    }
    acc = acc + -747;
    if (acc < 141528378) {
        acc = acc + -33638584;
    }
    if (acc < -46534741) {
        acc = acc + 213742733;
    }
    acc = 121301126 - acc;
    if (acc < 161874730) {
        acc = acc + -18602570;
    }
    acc = 102697036 - acc;
    if (acc > 51348089) {
        acc = 102696179 - acc;
    }
    acc = acc + -458;
    if (acc < 5996438) {
        acc = acc + -933608;
    }
    acc = -15115546 - acc;
    if (acc < -7682953) {
        acc = acc + 58619056;
    }
    acc = acc + 850;
    acc = 43506962 - acc;
    if (acc > 49156412) {
        acc = acc + 3862010;
    }
    acc = 47369402 - acc;
    if (acc > 23684506) {
        acc = 47369013 - acc;
    }
    acc = acc + 256;
    if (acc < 19021145) {
        acc = acc + -1808774;
    }
    acc = 14033326 - acc;
    if (acc > -3960271) {
        acc = acc + 3682564;
    }
    acc = acc + -658;
    if (acc > 8860615) {
        acc = acc + -18444925;
    }
    if (acc < 8765555) {
        acc = acc + -1205813;
    }
    acc = -1936502 - acc;
    if (acc > -7935311) {
        acc = acc + 1523027;
    }
    acc = acc + 432;
    if (acc < -1077595) {
        acc = acc + -680798;
    }
    if (acc < -506103) {
        acc = acc + 10937545;
    }
    acc = acc + 634;
    if (acc < -600355) {
        acc = acc + -983106;
    }
    if (acc > -1024396) {
        acc = acc + 162755;
    }
    acc = 9053711 - acc;
    if (acc > 4526922) {
        acc = 9053845 - acc;
    }
    acc = acc + -451;
    if (acc < 683401) {
        acc = acc + -86242;
    }
    acc = 2885333 - acc;
    if (acc > 1452612) {
        acc = acc + -3071250;
    }
    if (acc < -93640) {
        acc = acc + 1535605;
    }
    acc = acc + -130;
    if (acc > 674762) {
        acc = 1349525 - acc;
    }
    if (acc > -79614) {
        acc = acc + 8978;
    }
    if (acc > 289038) {
        acc = 578077 - acc;
    }
    if (acc > 91687) {
        acc = 183375 - acc;
    }
    if (acc < 80030) {
        acc = acc + -10791;
    }
    acc = acc + 442;
    if (acc > 18510) {
        acc = acc + 21070;
    }
    if (acc < -66171) {
        acc = acc + -21904;
    }
    if (acc < -12358) {
        acc = -24717 - acc;
    }
    acc = 100443 - acc;
    if (acc < 15015) {
        acc = acc + -4383;
    }
    if (acc > 41782) {
        acc = acc + 111;
    }
    if (acc > 47874) {
        acc = acc + -64516;
    }
    if (acc > 15628) {
        acc = 31257 - acc;
    }
    acc = -2324 - acc;
    acc = acc + 375;
    acc = -2108 - acc;
    if (acc < -914) {
        acc = acc + 16384;
    }
    acc = acc + -669;
    acc = 13107 - acc;
    acc = acc + 895;
    acc = 13975 - acc;
    acc = acc + 416;
    if (acc > 6997) {
        acc = 13995 - acc;
    }
    acc = 5662 - acc;
    acc = acc + 480;
    acc = 5624 - acc;
    if (acc > 2383) {
        acc = acc + -4096;
    }
    acc = acc + -303;
    acc = -352 - acc;
    acc = acc + -937;
    acc = -3364 - acc;
    if (acc < -2042) {
        acc = acc + 2048;
    }
    acc = acc + 44;
    acc = -1020 - acc;
    acc = acc + 330;
    acc = 431 - acc;
    acc = acc + 389;
    if (acc < 536) {
        acc = acc + 1024;
    }
    acc = 2060 - acc;
    acc = acc + -304;
    if (acc > 708) {
        acc = 1417 - acc;
    }
    acc = 295 - acc;
    acc = acc + -567;
    acc = -1700 - acc;
    acc = acc + 661;
    if (acc < -314) {
        acc = -629 - acc;
    }
    acc = -699 - acc;
    acc = acc + 45;
    acc = -1612 - acc;
    acc = acc + -489;
    acc = -2412 - acc;
    if (acc > -779) {
        acc = -1557 - acc;
    }
    acc = acc + 950;
    if (acc > 107) {
        acc = acc + -64;
    }
    acc = -561 - acc;
    acc = acc + -769;
    acc = -3343 - acc;
    acc = acc + -950;
    if (acc > -2888) {
        acc = -5775 - acc;
    }
    acc = -5348 - acc;
    if (acc > -2445) {
        acc = acc + -16;
    }
    acc = acc + 583;
    if (acc < -1869) {
        acc = -3739 - acc;
    }
    acc = -3221 - acc;
    acc = acc + 625;
    acc = -1767 - acc;
    acc = acc + 315;
    acc = -748 - acc;
    if (acc > -27) {
        acc = -53 - acc;
    }
    if (acc < -28) {
        acc = acc + 2;
    }
    acc = acc + 767;
    acc = 1478 - acc;
    acc = acc + 923;
    if (acc < 1662) {
        acc = acc + 1;
    }
    acc = 3220 - acc;
    acc = acc + -825;
    acc = 1845 - acc;
    acc = acc + 914;

    console.log(acc);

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