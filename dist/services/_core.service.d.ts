import { Frzdto } from 'src/validators/_core.validator';
export declare class CoreService {
    getStatus(): Promise<{
        message: string;
        version: any;
        uptime_seconds: number;
        uptime_mins: number;
        uptime_hour: number;
    }>;
    frzSysSet(dt: Frzdto): Promise<string>;
    frzSys(): Promise<void>;
}
export declare class GlobalService {
    static frz: number;
}
