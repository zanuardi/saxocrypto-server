import { NestMiddleware } from '@nestjs/common';
import { UserManagementService } from 'src/services/user-management.service';
import { CoreService } from 'src/services/_core.service';
export declare class AuthMiddleware implements NestMiddleware {
    private userManagementService;
    private coreService;
    constructor(userManagementService: UserManagementService, coreService: CoreService);
    use(req: any, res: any, next: any): Promise<void>;
}
