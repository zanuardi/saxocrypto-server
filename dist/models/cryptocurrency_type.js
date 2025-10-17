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
exports.CryptocurrencyType = void 0;
const typeorm_1 = require("typeorm");
let CryptocurrencyType = class CryptocurrencyType {
};
exports.CryptocurrencyType = CryptocurrencyType;
__decorate([
    (0, typeorm_1.PrimaryColumn)({ name: 'coin_id' }),
    __metadata("design:type", String)
], CryptocurrencyType.prototype, "coinId", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'coin_code' }),
    __metadata("design:type", String)
], CryptocurrencyType.prototype, "coinCode", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'coin_name' }),
    __metadata("design:type", String)
], CryptocurrencyType.prototype, "coinName", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'current_usd_rate' }),
    __metadata("design:type", Number)
], CryptocurrencyType.prototype, "currentUsdRate", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'current_idr_rate' }),
    __metadata("design:type", Number)
], CryptocurrencyType.prototype, "currentIdrRate", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'coinmarketcap_rawdata' }),
    __metadata("design:type", String)
], CryptocurrencyType.prototype, "coinmarketcapRawdata", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'created_date' }),
    __metadata("design:type", Date)
], CryptocurrencyType.prototype, "createdDate", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'created_by' }),
    __metadata("design:type", String)
], CryptocurrencyType.prototype, "createdBy", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'modified_date' }),
    __metadata("design:type", Date)
], CryptocurrencyType.prototype, "modifiedDate", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'modified_by' }),
    __metadata("design:type", String)
], CryptocurrencyType.prototype, "modifiedBy", void 0);
exports.CryptocurrencyType = CryptocurrencyType = __decorate([
    (0, typeorm_1.Entity)('cryptocurrency_type')
], CryptocurrencyType);
//# sourceMappingURL=cryptocurrency_type.js.map