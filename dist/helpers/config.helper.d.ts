export declare class Config {
    static get(key: string): string;
    static getRevProxy(urlPath: string): string;
    static getNumber(key: string): number;
    static getBoolean(key: string): boolean;
    static getObject<T>(key: string): T;
    static getVersion(): Promise<any>;
}
