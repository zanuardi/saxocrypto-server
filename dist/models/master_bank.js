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
exports.MasterBank = void 0;
const typeorm_1 = require("typeorm");
let MasterBank = class MasterBank {
};
exports.MasterBank = MasterBank;
__decorate([
    (0, typeorm_1.PrimaryColumn)({ name: 'bank_id' }),
    __metadata("design:type", String)
], MasterBank.prototype, "bankId", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'bank_code' }),
    __metadata("design:type", String)
], MasterBank.prototype, "bankCode", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'name' }),
    __metadata("design:type", String)
], MasterBank.prototype, "name", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'type' }),
    __metadata("design:type", String)
], MasterBank.prototype, "type", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'created_date' }),
    __metadata("design:type", Date)
], MasterBank.prototype, "createdDate", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'created_by' }),
    __metadata("design:type", String)
], MasterBank.prototype, "createdBy", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'modified_date' }),
    __metadata("design:type", Date)
], MasterBank.prototype, "modifiedDate", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'modified_by' }),
    __metadata("design:type", String)
], MasterBank.prototype, "modifiedBy", void 0);
exports.MasterBank = MasterBank = __decorate([
    (0, typeorm_1.Entity)('master_bank')
], MasterBank);
//# sourceMappingURL=master_bank.js.map