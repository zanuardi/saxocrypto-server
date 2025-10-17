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
exports.WithdrawRequest = void 0;
const typeorm_1 = require("typeorm");
let WithdrawRequest = class WithdrawRequest {
};
exports.WithdrawRequest = WithdrawRequest;
__decorate([
    (0, typeorm_1.PrimaryColumn)({ name: 'withdraw_id' }),
    __metadata("design:type", String)
], WithdrawRequest.prototype, "withdrawId", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'user_id' }),
    __metadata("design:type", Number)
], WithdrawRequest.prototype, "userId", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'fiat_amount_at_request' }),
    __metadata("design:type", Number)
], WithdrawRequest.prototype, "fiatAmountAtRequest", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'status' }),
    __metadata("design:type", Number)
], WithdrawRequest.prototype, "status", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'admin_notes' }),
    __metadata("design:type", String)
], WithdrawRequest.prototype, "adminNotes", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'admin_transfer_timestamp' }),
    __metadata("design:type", Date)
], WithdrawRequest.prototype, "adminTransferTimestamp", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'user_bank_account_id' }),
    __metadata("design:type", String)
], WithdrawRequest.prototype, "userBankAccountId", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'created_date' }),
    __metadata("design:type", Date)
], WithdrawRequest.prototype, "createdDate", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'created_by' }),
    __metadata("design:type", String)
], WithdrawRequest.prototype, "createdBy", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'modified_date' }),
    __metadata("design:type", Date)
], WithdrawRequest.prototype, "modifiedDate", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'modified_by' }),
    __metadata("design:type", String)
], WithdrawRequest.prototype, "modifiedBy", void 0);
exports.WithdrawRequest = WithdrawRequest = __decorate([
    (0, typeorm_1.Entity)('withdraw_request')
], WithdrawRequest);
//# sourceMappingURL=withdraw_request.js.map