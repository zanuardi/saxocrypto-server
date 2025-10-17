import { createHmac } from 'crypto';


export const createSHA256 = async (str: string, kunci?: string) => {
    const hash = createHmac('sha256', (kunci ? kunci : '')).update(str).digest('hex');
    return hash;
};

export const randomInt = async (max: number) => {
    return Math.floor(Math.random() * max) + 1;
};

export const randomIntRange = async (min: number, max: number) => {
    return Math.floor(Math.random() * (max-min) + min);
}

export const alphabet = ['a','b','c','d','e','f','g','h','i','j','k','l','m','n','o','p','q','r','s','t','u','v','w','x','y','z'];

export const getRandomAlphabet = async (totalChar: number, perCharCombination: number, includeNumber?: boolean) => {
    let str = '';
    perCharCombination = perCharCombination > 26 ? 26 : perCharCombination;
    for (let z = 0; z < totalChar; z++) {
        if (includeNumber) {
            if (await randomInt(2) === 1) {
                str = str + await randomInt(9);
            } else {
                str = str + alphabet[await randomInt(perCharCombination)];
            }
        } else {
            str = str + alphabet[await randomInt(perCharCombination)];
        }
        
    }
    return str;
};

export const generateOTPCode = async () => {
    
}