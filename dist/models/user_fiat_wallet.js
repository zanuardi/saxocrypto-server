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
exports.UserFiatWallet = void 0;
const typeorm_1 = require("typeorm");
let UserFiatWallet = class UserFiatWallet {
};
exports.UserFiatWallet = UserFiatWallet;
__decorate([
    (0, typeorm_1.PrimaryColumn)({ name: 'fiat_wallet_id' }),
    __metadata("design:type", String)
], UserFiatWallet.prototype, "fiatWalletId", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'user_id' }),
    __metadata("design:type", Number)
], UserFiatWallet.prototype, "userId", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'balance' }),
    __metadata("design:type", Number)
], UserFiatWallet.prototype, "balance", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'created_date' }),
    __metadata("design:type", Date)
], UserFiatWallet.prototype, "createdDate", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'created_by' }),
    __metadata("design:type", String)
], UserFiatWallet.prototype, "createdBy", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'modified_date' }),
    __metadata("design:type", Date)
], UserFiatWallet.prototype, "modifiedDate", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'modified_by' }),
    __metadata("design:type", String)
], UserFiatWallet.prototype, "modifiedBy", void 0);
exports.UserFiatWallet = UserFiatWallet = __decorate([
    (0, typeorm_1.Entity)('user_fiat_wallet')
], UserFiatWallet);
//# sourceMappingURL=user_fiat_wallet.js.map