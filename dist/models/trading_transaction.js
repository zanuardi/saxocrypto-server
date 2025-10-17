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
exports.TradingTransaction = void 0;
const typeorm_1 = require("typeorm");
let TradingTransaction = class TradingTransaction {
};
exports.TradingTransaction = TradingTransaction;
__decorate([
    (0, typeorm_1.PrimaryColumn)({ name: 'trading_id' }),
    __metadata("design:type", String)
], TradingTransaction.prototype, "tradingId", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'user_id' }),
    __metadata("design:type", Number)
], TradingTransaction.prototype, "userId", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'coin_id' }),
    __metadata("design:type", String)
], TradingTransaction.prototype, "coinId", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'coin_amount' }),
    __metadata("design:type", Number)
], TradingTransaction.prototype, "coinAmount", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'fiat_amount_converted' }),
    __metadata("design:type", Number)
], TradingTransaction.prototype, "fiatAmountConverted", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'type' }),
    __metadata("design:type", String)
], TradingTransaction.prototype, "type", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'created_date' }),
    __metadata("design:type", Date)
], TradingTransaction.prototype, "createdDate", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'created_by' }),
    __metadata("design:type", String)
], TradingTransaction.prototype, "createdBy", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'modified_date' }),
    __metadata("design:type", Date)
], TradingTransaction.prototype, "modifiedDate", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'modified_by' }),
    __metadata("design:type", String)
], TradingTransaction.prototype, "modifiedBy", void 0);
exports.TradingTransaction = TradingTransaction = __decorate([
    (0, typeorm_1.Entity)('trading_transaction')
], TradingTransaction);
//# sourceMappingURL=trading_transaction.js.map