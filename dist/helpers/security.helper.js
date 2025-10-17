"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.generateOTPCode = exports.getRandomAlphabet = exports.alphabet = exports.randomIntRange = exports.randomInt = exports.createSHA256 = void 0;
const crypto_1 = require("crypto");
const createSHA256 = async (str, kunci) => {
    const hash = (0, crypto_1.createHmac)('sha256', (kunci ? kunci : '')).update(str).digest('hex');
    return hash;
};
exports.createSHA256 = createSHA256;
const randomInt = async (max) => {
    return Math.floor(Math.random() * max) + 1;
};
exports.randomInt = randomInt;
const randomIntRange = async (min, max) => {
    return Math.floor(Math.random() * (max - min) + min);
};
exports.randomIntRange = randomIntRange;
exports.alphabet = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', 'k', 'l', 'm', 'n', 'o', 'p', 'q', 'r', 's', 't', 'u', 'v', 'w', 'x', 'y', 'z'];
const getRandomAlphabet = async (totalChar, perCharCombination, includeNumber) => {
    let str = '';
    perCharCombination = perCharCombination > 26 ? 26 : perCharCombination;
    for (let z = 0; z < totalChar; z++) {
        if (includeNumber) {
            if (await (0, exports.randomInt)(2) === 1) {
                str = str + await (0, exports.randomInt)(9);
            }
            else {
                str = str + exports.alphabet[await (0, exports.randomInt)(perCharCombination)];
            }
        }
        else {
            str = str + exports.alphabet[await (0, exports.randomInt)(perCharCombination)];
        }
    }
    return str;
};
exports.getRandomAlphabet = getRandomAlphabet;
const generateOTPCode = async () => {
};
exports.generateOTPCode = generateOTPCode;
//# sourceMappingURL=security.helper.js.map