import { CoreService } from '../services/_core.service';
import { Frzdto } from 'src/validators/_core.validator';
export declare class CoreController {
    private readonly coreService;
    constructor(coreService: CoreService);
    main(): Promise<{
        message: string;
        version: any;
        uptime_seconds: number;
        uptime_mins: number;
        uptime_hour: number;
    }>;
    getAPIStatus(): Promise<import("../helpers/response.helper").Response>;
    frzsys(body: Frzdto): Promise<import("../helpers/response.helper").Response>;
}
