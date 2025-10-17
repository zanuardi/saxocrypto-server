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
exports.BankAccountUser = void 0;
const typeorm_1 = require("typeorm");
let BankAccountUser = class BankAccountUser {
};
exports.BankAccountUser = BankAccountUser;
__decorate([
    (0, typeorm_1.PrimaryColumn)({ name: 'user_bank_account_id' }),
    __metadata("design:type", String)
], BankAccountUser.prototype, "userBankAccountId", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'bank_name' }),
    __metadata("design:type", String)
], BankAccountUser.prototype, "bankName", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'user_id' }),
    __metadata("design:type", Number)
], BankAccountUser.prototype, "userId", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'account_number' }),
    __metadata("design:type", String)
], BankAccountUser.prototype, "accountNumber", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'holder_name' }),
    __metadata("design:type", String)
], BankAccountUser.prototype, "holderName", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'is_active' }),
    __metadata("design:type", Number)
], BankAccountUser.prototype, "isActive", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'created_date' }),
    __metadata("design:type", Date)
], BankAccountUser.prototype, "createdDate", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'created_by' }),
    __metadata("design:type", String)
], BankAccountUser.prototype, "createdBy", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'modified_date' }),
    __metadata("design:type", Date)
], BankAccountUser.prototype, "modifiedDate", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'modified_by' }),
    __metadata("design:type", String)
], BankAccountUser.prototype, "modifiedBy", void 0);
exports.BankAccountUser = BankAccountUser = __decorate([
    (0, typeorm_1.Entity)('bank_account_user')
], BankAccountUser);
//# sourceMappingURL=bank_account_user.js.map