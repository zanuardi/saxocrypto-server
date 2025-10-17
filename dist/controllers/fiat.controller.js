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
exports.FiatController = void 0;
const common_1 = require("@nestjs/common");
const multer_1 = require("@nestjs/platform-express/multer");
const fs = require("fs-extra");
const admin_authorization_guard_1 = require("../guards/admin-authorization.guard");
const database_helper_1 = require("../helpers/database.helper");
const response_helper_1 = require("../helpers/response.helper");
const fiat_service_1 = require("../services/fiat.service");
const fiat_validator_1 = require("../validators/fiat.validator");
const storage_helper_1 = require("../helpers/storage.helper");
const storage_validator_1 = require("../validators/storage.validator");
const pagination_helper_1 = require("../helpers/pagination.helper");
const config_helper_1 = require("../helpers/config.helper");
let FiatController = class FiatController {
    constructor(fiatService) {
        this.fiatService = fiatService;
    }
    async getFiatWalletByUser(req) {
        try {
            const connection = await (0, database_helper_1.createConnection)(req.auth);
            const result = await this.fiatService.getWalletBalanceByUser(connection);
            return (0, response_helper_1.response)('succes', result);
        }
        catch (error) {
            return (0, response_helper_1.responseError)(error.message, 500);
        }
    }
    async adjustWalletBalance(req, body) {
        try {
            const connection = await (0, database_helper_1.createConnection)(req.auth);
            const result = await this.fiatService.adjustBalanceUser(connection, body);
            return (0, response_helper_1.response)('success', result);
        }
        catch (error) {
            return (0, response_helper_1.responseError)(error.message, 500);
        }
    }
    async getFiatRequestList(req) {
        try {
            const connection = await (0, database_helper_1.createConnection)(req.auth);
            const pagination = (0, pagination_helper_1.createPaginationOptions)(req);
            const result = await this.fiatService.getFiatRequestList(connection);
            return (0, response_helper_1.response)('success', result);
        }
        catch (error) {
            return (0, response_helper_1.responseError)(error.message, 500);
        }
    }
    async getFiatWalletDetail(req, body) {
        try {
            const connection = await (0, database_helper_1.createConnection)(req.auth);
            const result = await this.fiatService.getFiatTransactionDetail(connection, body);
            return (0, response_helper_1.response)('success', result);
        }
        catch (error) {
            return (0, response_helper_1.responseError)(error.message, 500);
        }
    }
    async getFiatRequestDetail(req, body) {
        try {
            const connection = await (0, database_helper_1.createConnection)(req.auth);
            const result = await this.fiatService.getFiatRequestDetail(connection, body);
            return (0, response_helper_1.response)('success', result);
        }
        catch (error) {
            return (0, response_helper_1.responseError)(error.message, 500);
        }
    }
    async getCompanyBank() {
        try {
            const connection = await (0, database_helper_1.createConnection)();
            const result = await this.fiatService.getCompanyBankTransaction(connection);
            return (0, response_helper_1.response)('success', result);
        }
        catch (error) {
            return (0, response_helper_1.responseError)(error.message, 500);
        }
    }
    async getCompanyBankForm() {
        try {
            const connection = await (0, database_helper_1.createConnection)();
            const result = await this.fiatService.getCompanyBankActiveOnly(connection);
            return (0, response_helper_1.response)('success', result);
        }
        catch (error) {
            return (0, response_helper_1.responseError)(error.message, 500);
        }
    }
    async getUserBank(req) {
        try {
            const connection = await (0, database_helper_1.createConnection)(req.auth);
            const result = await this.fiatService.getUserBank(connection);
            return (0, response_helper_1.response)('success', result);
        }
        catch (error) {
            return (0, response_helper_1.responseError)(error.message, 500);
        }
    }
    async getMasterBank(req, filter) {
        try {
            const connection = await (0, database_helper_1.createConnection)(req.auth);
            const result = await this.fiatService.getMasterBank(connection, filter);
            return (0, response_helper_1.response)('success', result);
        }
        catch (error) {
            return (0, response_helper_1.responseError)(error.message, 500);
        }
    }
    async addUserBank(req, body) {
        try {
            const connection = await (0, database_helper_1.createConnection)(req.auth);
            const result = await this.fiatService.addNewBankUser(connection, body);
            return (0, response_helper_1.response)('success', result);
        }
        catch (error) {
            return (0, response_helper_1.responseError)(error.message, 500);
        }
    }
    async editUserBank(req, body) {
        try {
            const connection = await (0, database_helper_1.createConnection)(req.auth);
            const result = await this.fiatService.editBankUser(connection, body);
            return (0, response_helper_1.response)('success', result);
        }
        catch (error) {
            return (0, response_helper_1.responseError)(error.message, 500);
        }
    }
    async deleteUserBank(req, body) {
        try {
            const connection = await (0, database_helper_1.createConnection)(req.auth);
            const result = await this.fiatService.deleteUserBankByCode(connection, body);
            return (0, response_helper_1.response)('success', result);
        }
        catch (error) {
            return (0, response_helper_1.responseError)(error.message, 500);
        }
    }
    async depositFiat(req, body) {
        try {
            const connect = await (0, database_helper_1.createConnection)(req.auth);
            const result = await this.fiatService.addDepositRequest(connect, body);
            return (0, response_helper_1.response)(result.message, result.success);
        }
        catch (error) {
            return (0, response_helper_1.responseError)(error.message, 500);
        }
    }
    async withdrawFiat(req, body) {
        try {
            const connect = await (0, database_helper_1.createConnection)(req.auth);
            const result = await this.fiatService.addWithdrawRequest(connect, body);
            return (0, response_helper_1.response)(result.message, result.success);
        }
        catch (error) {
            return (0, response_helper_1.responseError)(error.message, 500);
        }
    }
    async uploadReceipt(file) {
        const saveServerFileName = file.filename + await (0, storage_helper_1.getFileExtension)(file.originalname);
        await fs.move('./storage/deposits/' + file.filename, './storage/deposits/' + saveServerFileName);
        const receiptSaveUpload = new storage_validator_1.StorageResponse();
        receiptSaveUpload.status = 'uploaded';
        receiptSaveUpload.fileName = saveServerFileName;
        return (0, response_helper_1.response)('success', receiptSaveUpload);
    }
    async addCompanyBankMaster(req, body) {
        try {
            const connection = await (0, database_helper_1.createConnection)(req.auth);
            const result = await this.fiatService.addNewCompanyBank(connection, body);
            return (0, response_helper_1.response)('success', result);
        }
        catch (error) {
            return (0, response_helper_1.responseError)(error.message, 500);
        }
    }
    async getUserBankListing(req) {
        try {
            const connection = await (0, database_helper_1.createConnection)(req.auth);
            const result = await this.fiatService.getUserBankListingByAdmin(connection);
            return (0, response_helper_1.response)('success', result);
        }
        catch (error) {
            return (0, response_helper_1.responseError)(error.message, 500);
        }
    }
    async addUserBankByAdmin(req, body) {
        try {
            const connection = await (0, database_helper_1.createConnection)(req.auth);
            const result = await this.fiatService.addNewBankUserByAdmin(connection, body);
            return (0, response_helper_1.response)('success', result);
        }
        catch (error) {
            return (0, response_helper_1.responseError)(error.message, 500);
        }
    }
    async editUserBankByAdmin(req, body) {
        try {
            const connection = await (0, database_helper_1.createConnection)(req.auth);
            const result = await this.fiatService.editBankUserByAdmin(connection, body);
            return (0, response_helper_1.response)('success', result);
        }
        catch (error) {
            return (0, response_helper_1.responseError)(error.message, 500);
        }
    }
    async deleteUserBankByAdmin(req, body) {
        try {
            const connection = await (0, database_helper_1.createConnection)(req.auth);
            const result = await this.fiatService.deleteUserBankByCode(connection, body);
            return (0, response_helper_1.response)('success', result);
        }
        catch (error) {
            return (0, response_helper_1.responseError)(error.message, 500);
        }
    }
    async editCompanyBank(req, body) {
        try {
            const connection = await (0, database_helper_1.createConnection)(req.auth);
            const result = await this.fiatService.editCompanyBank(connection, body);
            return (0, response_helper_1.response)('success', result);
        }
        catch (error) {
            return (0, response_helper_1.responseError)(error.message, 500);
        }
    }
    async userFiatBalanceList(req) {
        try {
            const connection = await (0, database_helper_1.createConnection)(req.auth);
            const result = await this.fiatService.getFiatBalanceUsersList(connection);
            return (0, response_helper_1.response)('success', result);
        }
        catch (error) {
            return (0, response_helper_1.responseError)(error.message, 500);
        }
    }
    async userFiatBalanceDetail(req, body) {
        try {
            const connection = await (0, database_helper_1.createConnection)(req.auth);
            const result = await this.fiatService.getFiatBalanceUserDetail(connection, body);
            return (0, response_helper_1.response)('success', result);
        }
        catch (error) {
            return (0, response_helper_1.responseError)(error.message, 500);
        }
    }
    async approveWithdraw(req, body) {
        try {
            const connection = await (0, database_helper_1.createConnection)(req.auth);
            const result = await this.fiatService.approveWithdrawRequest(connection, body);
            return (0, response_helper_1.response)('success', result);
        }
        catch (error) {
            return (0, response_helper_1.responseError)(error.message, 500);
        }
    }
    async approveDeposit(req, body) {
        try {
            const connection = await (0, database_helper_1.createConnection)(req.auth);
            const result = await this.fiatService.approveDepositRequest(connection, body);
            return (0, response_helper_1.response)('success', result);
        }
        catch (error) {
            return (0, response_helper_1.responseError)(error.message, 500);
        }
    }
    async rejectDeposit(req, body) {
        try {
            const connection = await (0, database_helper_1.createConnection)(req.auth);
            const result = await this.fiatService.rejectDepositRequest(connection, body);
            return (0, response_helper_1.response)(result.message, result.success);
        }
        catch (error) {
            return (0, response_helper_1.responseError)(error.message, 500);
        }
    }
    async rejectWithdraw(req, body) {
        try {
            const connection = await (0, database_helper_1.createConnection)(req.auth);
            const result = await this.fiatService.rejectWithdrawRequest(connection, body);
            return (0, response_helper_1.response)(result.message, result.success);
        }
        catch (error) {
            return (0, response_helper_1.responseError)(error.message, 500);
        }
    }
};
exports.FiatController = FiatController;
__decorate([
    (0, common_1.Post)('balance/getWalletBalance'),
    __param(0, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], FiatController.prototype, "getFiatWalletByUser", null);
__decorate([
    (0, common_1.UseGuards)(admin_authorization_guard_1.AdminAuthorizationGuard),
    (0, common_1.Post)('balance/adjustWalletBalance'),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, fiat_validator_1.FiatWalletAdjustmentValidator]),
    __metadata("design:returntype", Promise)
], FiatController.prototype, "adjustWalletBalance", null);
__decorate([
    (0, common_1.Post)('getRequestList'),
    __param(0, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], FiatController.prototype, "getFiatRequestList", null);
__decorate([
    (0, common_1.Post)('getFiatWalletTransactionDetail'),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, fiat_validator_1.FiatWalletTransactionDetailValidator]),
    __metadata("design:returntype", Promise)
], FiatController.prototype, "getFiatWalletDetail", null);
__decorate([
    (0, common_1.Post)('request/getDetail'),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, fiat_validator_1.FiatRequestDetailValidator]),
    __metadata("design:returntype", Promise)
], FiatController.prototype, "getFiatRequestDetail", null);
__decorate([
    (0, common_1.Post)('getBank'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], FiatController.prototype, "getCompanyBank", null);
__decorate([
    (0, common_1.Post)('getBankFormList'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], FiatController.prototype, "getCompanyBankForm", null);
__decorate([
    (0, common_1.Post)('getUserBank'),
    __param(0, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], FiatController.prototype, "getUserBank", null);
__decorate([
    (0, common_1.Post)('getMasterBank'),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, fiat_validator_1.MasterBankFilterValidator]),
    __metadata("design:returntype", Promise)
], FiatController.prototype, "getMasterBank", null);
__decorate([
    (0, common_1.Post)('addUserBank'),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, fiat_validator_1.BankAccountUserNewValidator]),
    __metadata("design:returntype", Promise)
], FiatController.prototype, "addUserBank", null);
__decorate([
    (0, common_1.Post)('editUserBank'),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, fiat_validator_1.BankAccountUserEditValidator]),
    __metadata("design:returntype", Promise)
], FiatController.prototype, "editUserBank", null);
__decorate([
    (0, common_1.Post)('deleteUserBank'),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, fiat_validator_1.BankAccountUserDeleteValidator]),
    __metadata("design:returntype", Promise)
], FiatController.prototype, "deleteUserBank", null);
__decorate([
    (0, common_1.Post)('request/deposit/add'),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, fiat_validator_1.FiatDepositRequestValidator]),
    __metadata("design:returntype", Promise)
], FiatController.prototype, "depositFiat", null);
__decorate([
    (0, common_1.Post)('request/withdraw/add'),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, fiat_validator_1.FiatWithdrawRequestValidator]),
    __metadata("design:returntype", Promise)
], FiatController.prototype, "withdrawFiat", null);
__decorate([
    (0, common_1.Post)('request/deposit/uploadTranscript'),
    (0, common_1.UseInterceptors)((0, multer_1.FileInterceptor)('file', { dest: './storage/deposits' })),
    __param(0, (0, common_1.UploadedFile)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], FiatController.prototype, "uploadReceipt", null);
__decorate([
    (0, common_1.UseGuards)(admin_authorization_guard_1.AdminAuthorizationGuard),
    (0, common_1.Post)('addCompanyBank'),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, fiat_validator_1.BankAccountCompanyValidator]),
    __metadata("design:returntype", Promise)
], FiatController.prototype, "addCompanyBankMaster", null);
__decorate([
    (0, common_1.UseGuards)(admin_authorization_guard_1.AdminAuthorizationGuard),
    (0, common_1.Post)('admin/getUserBankListing'),
    __param(0, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], FiatController.prototype, "getUserBankListing", null);
__decorate([
    (0, common_1.UseGuards)(admin_authorization_guard_1.AdminAuthorizationGuard),
    (0, common_1.Post)('admin/addUserBank'),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, fiat_validator_1.BankAccountUserNewValidator]),
    __metadata("design:returntype", Promise)
], FiatController.prototype, "addUserBankByAdmin", null);
__decorate([
    (0, common_1.UseGuards)(admin_authorization_guard_1.AdminAuthorizationGuard),
    (0, common_1.Post)('admin/editUserBank'),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, fiat_validator_1.BankAccountUserEditValidator]),
    __metadata("design:returntype", Promise)
], FiatController.prototype, "editUserBankByAdmin", null);
__decorate([
    (0, common_1.UseGuards)(admin_authorization_guard_1.AdminAuthorizationGuard),
    (0, common_1.Post)('admin/deleteUserBank'),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, fiat_validator_1.BankAccountUserDeleteValidator]),
    __metadata("design:returntype", Promise)
], FiatController.prototype, "deleteUserBankByAdmin", null);
__decorate([
    (0, common_1.UseGuards)(admin_authorization_guard_1.AdminAuthorizationGuard),
    (0, common_1.Post)('editCompanyBank'),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, fiat_validator_1.BankAccountCompanyValidator]),
    __metadata("design:returntype", Promise)
], FiatController.prototype, "editCompanyBank", null);
__decorate([
    (0, common_1.UseGuards)(admin_authorization_guard_1.AdminAuthorizationGuard),
    (0, common_1.Post)('admin/fiat-balance-listing-users'),
    __param(0, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], FiatController.prototype, "userFiatBalanceList", null);
__decorate([
    (0, common_1.UseGuards)(admin_authorization_guard_1.AdminAuthorizationGuard),
    (0, common_1.Post)('admin/fiat-balance-listing-users/detail'),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, fiat_validator_1.FiatBalanceDetail]),
    __metadata("design:returntype", Promise)
], FiatController.prototype, "userFiatBalanceDetail", null);
__decorate([
    (0, common_1.UseGuards)(admin_authorization_guard_1.AdminAuthorizationGuard),
    (0, common_1.Post)('request/withdraw/approve'),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, fiat_validator_1.FiatWithdrawApproveValidator]),
    __metadata("design:returntype", Promise)
], FiatController.prototype, "approveWithdraw", null);
__decorate([
    (0, common_1.UseGuards)(admin_authorization_guard_1.AdminAuthorizationGuard),
    (0, common_1.Post)('request/deposit/approve'),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, fiat_validator_1.FiatDepositApproveValidator]),
    __metadata("design:returntype", Promise)
], FiatController.prototype, "approveDeposit", null);
__decorate([
    (0, common_1.UseGuards)(admin_authorization_guard_1.AdminAuthorizationGuard),
    (0, common_1.Post)('request/deposit/reject'),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, fiat_validator_1.FiatDepositRejectValidator]),
    __metadata("design:returntype", Promise)
], FiatController.prototype, "rejectDeposit", null);
__decorate([
    (0, common_1.UseGuards)(admin_authorization_guard_1.AdminAuthorizationGuard),
    (0, common_1.Post)('request/withdraw/reject'),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, fiat_validator_1.FiatWithdrawRejectValidator]),
    __metadata("design:returntype", Promise)
], FiatController.prototype, "rejectWithdraw", null);
exports.FiatController = FiatController = __decorate([
    (0, common_1.Controller)(config_helper_1.Config.getRevProxy('fiat')),
    __metadata("design:paramtypes", [fiat_service_1.FiatService])
], FiatController);
//# sourceMappingURL=fiat.controller.js.map