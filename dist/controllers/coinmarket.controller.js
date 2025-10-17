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
exports.CoinMarketController = void 0;
const common_1 = require("@nestjs/common");
const admin_authorization_guard_1 = require("../guards/admin-authorization.guard");
const config_helper_1 = require("../helpers/config.helper");
const database_helper_1 = require("../helpers/database.helper");
const response_helper_1 = require("../helpers/response.helper");
const coinmarket_service_1 = require("../services/coinmarket.service");
let CoinMarketController = class CoinMarketController {
    constructor(coinMarketService) {
        this.coinMarketService = coinMarketService;
    }
    async updateCoinData(req) {
        try {
            const connection = await (0, database_helper_1.createConnection)(req.auth);
            const result = await this.coinMarketService.getLatestCryptoCurrencyData(connection);
            return (0, response_helper_1.response)('success', result);
        }
        catch (error) {
            return (0, response_helper_1.responseError)(error.message, 500);
        }
    }
};
exports.CoinMarketController = CoinMarketController;
__decorate([
    (0, common_1.UseGuards)(admin_authorization_guard_1.AdminAuthorizationGuard),
    (0, common_1.Post)('updateCoinData'),
    __param(0, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], CoinMarketController.prototype, "updateCoinData", null);
exports.CoinMarketController = CoinMarketController = __decorate([
    (0, common_1.Controller)(config_helper_1.Config.getRevProxy('coinmarket')),
    __metadata("design:paramtypes", [coinmarket_service_1.CoinMarketService])
], CoinMarketController);
//# sourceMappingURL=coinmarket.controller.js.map