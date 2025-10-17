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
exports.TradingController = void 0;
const common_1 = require("@nestjs/common");
const admin_authorization_guard_1 = require("../guards/admin-authorization.guard");
const config_helper_1 = require("../helpers/config.helper");
const database_helper_1 = require("../helpers/database.helper");
const response_helper_1 = require("../helpers/response.helper");
const trading_service_1 = require("../services/trading.service");
const trading_validator_1 = require("../validators/trading.validator");
let TradingController = class TradingController {
    constructor(tradingService) {
        this.tradingService = tradingService;
    }
    async conversion() {
    }
    async getUserCryptoBalance(req) {
        try {
            const connection = await (0, database_helper_1.createConnection)(req.auth);
            const result = await this.tradingService.getUserCryptoBalance(connection);
            return (0, response_helper_1.response)('success', result);
        }
        catch (error) {
            return (0, response_helper_1.responseError)(error.message, 500);
        }
    }
    async getBalanceDetail(req, body) {
        try {
            const connection = await (0, database_helper_1.createConnection)(req.auth);
            const result = await this.tradingService.getUserCryptoBalanceDetail(connection, body);
            return (0, response_helper_1.response)('success', result);
        }
        catch (error) {
            return (0, response_helper_1.responseError)(error.message, 500);
        }
    }
    async exchangeDetail(req) {
        try {
            const connection = await (0, database_helper_1.createConnection)(req.auth);
        }
        catch (error) {
            return (0, response_helper_1.responseError)(error.message, 500);
        }
    }
    async exchangeList(req) {
        try {
            const connection = await (0, database_helper_1.createConnection)(req.auth);
            const result = await this.tradingService.getExchangeTransaction(connection);
            return (0, response_helper_1.response)('success', result);
        }
        catch (error) {
            return (0, response_helper_1.responseError)(error.message, 500);
        }
    }
    async checkoutTransaction(req, body) {
        try {
            const connection = await (0, database_helper_1.createConnection)(req.auth);
            const result = await this.tradingService.checkoutTrading(connection, body);
            return (0, response_helper_1.response)('success', result);
        }
        catch (error) {
            return (0, response_helper_1.responseError)(error.message, 500);
        }
    }
    async commitTrading(req, body) {
        try {
        }
        catch (error) {
            return (0, response_helper_1.responseError)(error.message, 500);
        }
    }
    async getInvoice(req, body) {
        try {
            const connection = await (0, database_helper_1.createConnection)();
            const result = await this.tradingService.showInvoice(connection, body);
            return (0, response_helper_1.response)('success', result);
        }
        catch (error) {
            return (0, response_helper_1.responseError)(error.message, 500);
        }
    }
    async getTradingListAdmin(req) {
        try {
            const connection = await (0, database_helper_1.createConnection)(req.auth);
            const result = await this.tradingService.getExchangeTransactionByAdmin(connection);
            return (0, response_helper_1.response)('succes', result);
        }
        catch (error) {
            return (0, response_helper_1.responseError)(error.message, 500);
        }
    }
    async commisionCoin(req, body) {
        try {
            const connection = await (0, database_helper_1.createConnection)(req.auth);
            const result = await this.tradingService.commisionTransaction(connection, body);
            return (0, response_helper_1.response)('success', result);
        }
        catch (error) {
            return (0, response_helper_1.responseError)(error.message, 500);
        }
    }
    async updateCoinWalletBalance(req, body) {
        try {
            const connection = await (0, database_helper_1.createConnection)(req.auth);
            const result = await this.tradingService.updateWalletBalanceByAdmin(connection, body);
            return (0, response_helper_1.response)('success', result);
        }
        catch (error) {
            return (0, response_helper_1.responseError)(error.message, 500);
        }
    }
    async walletUserList(req) {
        try {
            const connection = await (0, database_helper_1.createConnection)(req.auth);
            const result = await this.tradingService.getWalletListingByUser(connection);
            return (0, response_helper_1.response)('success', result);
        }
        catch (error) {
            return (0, response_helper_1.responseError)(error.message, 500);
        }
    }
};
exports.TradingController = TradingController;
__decorate([
    (0, common_1.Post)('coinwallet/getBalances'),
    __param(0, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], TradingController.prototype, "getUserCryptoBalance", null);
__decorate([
    (0, common_1.Post)('coinwallet/getBalanceDetail'),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, trading_validator_1.CoinWalletDetailValidator]),
    __metadata("design:returntype", Promise)
], TradingController.prototype, "getBalanceDetail", null);
__decorate([
    (0, common_1.Post)('exchange-detail'),
    __param(0, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], TradingController.prototype, "exchangeDetail", null);
__decorate([
    (0, common_1.Post)('exchange-list'),
    __param(0, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], TradingController.prototype, "exchangeList", null);
__decorate([
    (0, common_1.Post)('commit-exchange'),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, trading_validator_1.TradingCheckoutValidator]),
    __metadata("design:returntype", Promise)
], TradingController.prototype, "checkoutTransaction", null);
__decorate([
    (0, common_1.Post)('commitTrading'),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, trading_validator_1.TradingCheckoutValidator]),
    __metadata("design:returntype", Promise)
], TradingController.prototype, "commitTrading", null);
__decorate([
    (0, common_1.Post)('show-invoice'),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, trading_validator_1.TradingInvoiceValidator]),
    __metadata("design:returntype", Promise)
], TradingController.prototype, "getInvoice", null);
__decorate([
    (0, common_1.UseGuards)(admin_authorization_guard_1.AdminAuthorizationGuard),
    (0, common_1.Post)('exchange-list-admin'),
    __param(0, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], TradingController.prototype, "getTradingListAdmin", null);
__decorate([
    (0, common_1.UseGuards)(admin_authorization_guard_1.AdminAuthorizationGuard),
    (0, common_1.Post)('commision-commit'),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], TradingController.prototype, "commisionCoin", null);
__decorate([
    (0, common_1.UseGuards)(admin_authorization_guard_1.AdminAuthorizationGuard),
    (0, common_1.Post)('update-wallet-balance'),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, trading_validator_1.UpdateWalletBalanceValidator]),
    __metadata("design:returntype", Promise)
], TradingController.prototype, "updateCoinWalletBalance", null);
__decorate([
    (0, common_1.UseGuards)(admin_authorization_guard_1.AdminAuthorizationGuard),
    (0, common_1.Post)('wallet-user-list'),
    __param(0, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], TradingController.prototype, "walletUserList", null);
exports.TradingController = TradingController = __decorate([
    (0, common_1.Controller)(config_helper_1.Config.getRevProxy('trade')),
    __metadata("design:paramtypes", [trading_service_1.TradingService])
], TradingController);
//# sourceMappingURL=trading.controller.js.map