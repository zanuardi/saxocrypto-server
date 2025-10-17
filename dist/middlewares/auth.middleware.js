"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthMiddleware = void 0;
const common_1 = require("@nestjs/common");
const database_helper_1 = require("../helpers/database.helper");
const session_1 = require("../models/session");
const config_helper_1 = require("../helpers/config.helper");
const user_management_service_1 = require("../services/user-management.service");
const _core_service_1 = require("../services/_core.service");
let AuthMiddleware = class AuthMiddleware {
    constructor(userManagementService, coreService) {
        this.userManagementService = userManagementService;
        this.coreService = coreService;
    }
    async use(req, res, next) {
        await this.coreService.frzSys();
        console.log('masuk auth middle ware');
        const isDevelopment = config_helper_1.Config.get('SYSTEM_DEPLOYMENT') === 'DEVELOPMENT' ? true : false;
        const authorization = req.header('Authorization');
        if (!authorization && !isDevelopment) {
            throw new common_1.HttpException({ message: "The session has ended. Please relogin or contact the administrator" }, 401);
        }
        try {
            const conn = await (0, database_helper_1.createConnection)();
            const userSession = await conn.db.getRepository(session_1.Session).createQueryBuilder('s')
                .where('s.sessionId =:accessToken', { accessToken: authorization }).getOne();
            if (!userSession)
                throw new common_1.HttpException({ message: "Sorry you don't have authorization to access the resource" }, 401);
            req.auth = authorization;
            next();
        }
        catch (e) {
            console.log(e);
            throw new common_1.HttpException({ message: "We failed to do the session check. Please try again. If the issue still persits, you can try to contact the administrator" }, 401);
        }
    }
};
exports.AuthMiddleware = AuthMiddleware;
exports.AuthMiddleware = AuthMiddleware = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [user_management_service_1.UserManagementService, _core_service_1.CoreService])
], AuthMiddleware);
//# sourceMappingURL=auth.middleware.js.map