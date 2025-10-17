import { DataSource } from 'typeorm';
export declare function initDB(): Promise<DataSource>;
export declare const getDB: () => Promise<DataSource>;
export declare const createConnection: (sessionId?: string) => Promise<UserConnection>;
export declare class UserConnection {
    db: DataSource;
    email: string;
    roleId: number;
    userId: number;
    sessionId: string;
    constructor(ds: DataSource, email?: string, roleId?: number, userId?: number, sessionId?: string);
}
