export declare const createSHA256: (str: string, kunci?: string) => Promise<string>;
export declare const randomInt: (max: number) => Promise<number>;
export declare const randomIntRange: (min: number, max: number) => Promise<number>;
export declare const alphabet: string[];
export declare const getRandomAlphabet: (totalChar: number, perCharCombination: number, includeNumber?: boolean) => Promise<string>;
export declare const generateOTPCode: () => Promise<void>;
