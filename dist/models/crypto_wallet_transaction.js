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
exports.CryptoWalletTransaction = void 0;
const typeorm_1 = require("typeorm");
let CryptoWalletTransaction = class CryptoWalletTransaction {
};
exports.CryptoWalletTransaction = CryptoWalletTransaction;
__decorate([
    (0, typeorm_1.PrimaryColumn)({ name: 'crypto_wallet_id' }),
    __metadata("design:type", String)
], CryptoWalletTransaction.prototype, "cryptoWalletId", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'trading_id' }),
    __metadata("design:type", String)
], CryptoWalletTransaction.prototype, "tradingId", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'user_id' }),
    __metadata("design:type", Number)
], CryptoWalletTransaction.prototype, "userId", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'coin_amount' }),
    __metadata("design:type", Number)
], CryptoWalletTransaction.prototype, "coinAmount", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'fiat_amount_received' }),
    __metadata("design:type", Number)
], CryptoWalletTransaction.prototype, "fiatAmountReceived", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'transaction_order' }),
    __metadata("design:type", Number)
], CryptoWalletTransaction.prototype, "transactionOrder", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'wallet_cashflow' }),
    __metadata("design:type", String)
], CryptoWalletTransaction.prototype, "walletCashflow", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'admin_notes' }),
    __metadata("design:type", String)
], CryptoWalletTransaction.prototype, "adminNotes", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'created_date' }),
    __metadata("design:type", Date)
], CryptoWalletTransaction.prototype, "createdDate", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'created_by' }),
    __metadata("design:type", String)
], CryptoWalletTransaction.prototype, "createdBy", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'modified_date' }),
    __metadata("design:type", Date)
], CryptoWalletTransaction.prototype, "modifiedDate", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'modified_by' }),
    __metadata("design:type", String)
], CryptoWalletTransaction.prototype, "modifiedBy", void 0);
exports.CryptoWalletTransaction = CryptoWalletTransaction = __decorate([
    (0, typeorm_1.Entity)('crypto_wallet_transaction')
], CryptoWalletTransaction);
//# sourceMappingURL=crypto_wallet_transaction.js.map