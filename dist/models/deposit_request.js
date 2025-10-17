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
exports.DepositRequest = void 0;
const typeorm_1 = require("typeorm");
let DepositRequest = class DepositRequest {
};
exports.DepositRequest = DepositRequest;
__decorate([
    (0, typeorm_1.PrimaryColumn)({ name: 'deposit_id' }),
    __metadata("design:type", String)
], DepositRequest.prototype, "depositId", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'user_id' }),
    __metadata("design:type", Number)
], DepositRequest.prototype, "userId", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'requested_amount' }),
    __metadata("design:type", Number)
], DepositRequest.prototype, "requestedAmount", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'status' }),
    __metadata("design:type", Number)
], DepositRequest.prototype, "status", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'admin_notes' }),
    __metadata("design:type", String)
], DepositRequest.prototype, "adminNotes", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'bank_id' }),
    __metadata("design:type", String)
], DepositRequest.prototype, "bankId", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'user_transfer_transcript' }),
    __metadata("design:type", String)
], DepositRequest.prototype, "userTransferTranscript", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'admin_approval_timestamp' }),
    __metadata("design:type", Date)
], DepositRequest.prototype, "adminApprovalTimestamp", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'created_date' }),
    __metadata("design:type", Date)
], DepositRequest.prototype, "createdDate", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'created_by' }),
    __metadata("design:type", String)
], DepositRequest.prototype, "createdBy", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'modified_date' }),
    __metadata("design:type", Date)
], DepositRequest.prototype, "modifiedDate", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'modified_by' }),
    __metadata("design:type", String)
], DepositRequest.prototype, "modifiedBy", void 0);
exports.DepositRequest = DepositRequest = __decorate([
    (0, typeorm_1.Entity)('deposit_request')
], DepositRequest);
//# sourceMappingURL=deposit_request.js.map