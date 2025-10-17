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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CoreController = void 0;
const common_1 = require("@nestjs/common");
const _core_service_1 = require("../services/_core.service");
const response_helper_1 = require("../helpers/response.helper");
const config_helper_1 = require("../helpers/config.helper");
const _core_validator_1 = require("../validators/_core.validator");
let CoreController = class CoreController {
    constructor(coreService) {
        this.coreService = coreService;
    }
    async main() {
        console.log('masuk');
        return this.coreService.getStatus();
    }
    async getAPIStatus() {
        try {
            return (0, response_helper_1.response)('HEALTH_OK', this.coreService.getStatus());
        }
        catch (error) {
            return (0, response_helper_1.responseError)('ERROR!', 500);
        }
    }
    async frzsys(body) {
        try {
            return (0, response_helper_1.response)(await this.coreService.frzSysSet(body), null);
        }
        catch (error) {
            return (0, response_helper_1.responseError)('Frz not execute successfully' + error, 500);
        }
    }
};
exports.CoreController = CoreController;
__decorate([
    (0, common_1.Get)(config_helper_1.Config.getRevProxy('')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], CoreController.prototype, "main", null);
__decorate([
    (0, common_1.Get)(config_helper_1.Config.getRevProxy('apistatus')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], CoreController.prototype, "getAPIStatus", null);
__decorate([
    (0, common_1.Patch)(config_helper_1.Config.getRevProxy('frz-sys-blck')),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [_core_validator_1.Frzdto]),
    __metadata("design:returntype", Promise)
], CoreController.prototype, "frzsys", null);
exports.CoreController = CoreController = __decorate([
    (0, common_1.Controller)(),
    __metadata("design:paramtypes", [_core_service_1.CoreService])
], CoreController);
//# sourceMappingURL=_core.controller.js.map