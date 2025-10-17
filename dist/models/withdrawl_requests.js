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
exports.WithdrawalRequests = void 0;
const typeorm_1 = require("typeorm");
let WithdrawalRequests = class WithdrawalRequests {
};
exports.WithdrawalRequests = WithdrawalRequests;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)(),
    __metadata("design:type", Number)
], WithdrawalRequests.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", String)
], WithdrawalRequests.prototype, "coinType", void 0);
__decorate([
    (0, typeorm_1.Column)('decimal'),
    __metadata("design:type", Number)
], WithdrawalRequests.prototype, "requestedCoinAmount", void 0);
__decorate([
    (0, typeorm_1.Column)('decimal'),
    __metadata("design:type", Number)
], WithdrawalRequests.prototype, "fiatAmountAtRequest", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", String)
], WithdrawalRequests.prototype, "status", void 0);
__decorate([
    (0, typeorm_1.Column)('text', { nullable: true }),
    __metadata("design:type", String)
], WithdrawalRequests.prototype, "adminNotes", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'timestamp', nullable: true }),
    __metadata("design:type", Date)
], WithdrawalRequests.prototype, "adminTransferTimestamp", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)(),
    __metadata("design:type", Date)
], WithdrawalRequests.prototype, "createdDate", void 0);
__decorate([
    (0, typeorm_1.UpdateDateColumn)(),
    __metadata("design:type", Date)
], WithdrawalRequests.prototype, "modifiedDate", void 0);
exports.WithdrawalRequests = WithdrawalRequests = __decorate([
    (0, typeorm_1.Entity)()
], WithdrawalRequests);
//# sourceMappingURL=withdrawl_requests.js.map