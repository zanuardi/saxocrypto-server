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
exports.CryptoWallet = void 0;
const typeorm_1 = require("typeorm");
let CryptoWallet = class CryptoWallet {
};
exports.CryptoWallet = CryptoWallet;
__decorate([
    (0, typeorm_1.PrimaryColumn)({ name: 'crypto_wallet_id' }),
    __metadata("design:type", String)
], CryptoWallet.prototype, "cryptoWalletId", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'user_id' }),
    __metadata("design:type", Number)
], CryptoWallet.prototype, "userId", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'coin_id' }),
    __metadata("design:type", String)
], CryptoWallet.prototype, "coinId", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'coin_code' }),
    __metadata("design:type", String)
], CryptoWallet.prototype, "coinCode", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'balance' }),
    __metadata("design:type", Number)
], CryptoWallet.prototype, "balance", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'created_date' }),
    __metadata("design:type", Date)
], CryptoWallet.prototype, "createdDate", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'created_by' }),
    __metadata("design:type", String)
], CryptoWallet.prototype, "createdBy", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'modified_date' }),
    __metadata("design:type", Date)
], CryptoWallet.prototype, "modifiedDate", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'modified_by' }),
    __metadata("design:type", String)
], CryptoWallet.prototype, "modifiedBy", void 0);
exports.CryptoWallet = CryptoWallet = __decorate([
    (0, typeorm_1.Entity)('crypto_wallet')
], CryptoWallet);
//# sourceMappingURL=crypto_wallet.js.map