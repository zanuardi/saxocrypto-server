"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.GlobalService = exports.CoreService = void 0;
const common_1 = require("@nestjs/common");
const config_helper_1 = require("../helpers/config.helper");
let CoreService = class CoreService {
    async getStatus() {
        return {
            message: 'S_Crypto_server',
            version: await config_helper_1.Config.getVersion(),
            uptime_seconds: process.uptime(),
            uptime_mins: process.uptime() / 60,
            uptime_hour: process.uptime() / 3600
        };
    }
    async frzSysSet(dt) {
        GlobalService.frz = dt.fr;
        return 'frz updated';
    }
    async frzSys() {
        console.log('masuk frz');
        if (GlobalService.frz === 1) {
            console.log('true');
            throw new common_1.HttpException({ message: "SYSTEM BLOCKED!!!!!!" }, 502);
        }
    }
};
exports.CoreService = CoreService;
exports.CoreService = CoreService = __decorate([
    (0, common_1.Injectable)()
], CoreService);
class GlobalService {
}
exports.GlobalService = GlobalService;
GlobalService.frz = 0;
//# sourceMappingURL=_core.service.js.map