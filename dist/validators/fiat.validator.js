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
exports.FiatBalanceDetail = exports.MasterBankTypeDTO = exports.MasterBankDataDto = exports.MasterBankFilterValidator = exports.BankAccountUserEditValidator = exports.BankAccountUserDeleteValidator = exports.BankAccountUserNewValidator = exports.BankAccountCompanyValidator = exports.WithdrawDtlDto = exports.DepositDtlDto = exports.FiatWalletAdjustmentValidator = exports.FiatWalletTransactionDetailValidator = exports.FiatRequestDetailDto = exports.FiatRequestDetailValidator = exports.FiatRequestListDto = exports.FiatWithdrawRejectValidator = exports.FiatWithdrawApproveValidator = exports.FiatWithdrawRequestValidator = exports.FiatDepositRejectValidator = exports.FiatDepositApproveValidator = exports.FiatDepositRequestValidator = void 0;
const class_validator_1 = require("class-validator");
class FiatDepositRequestValidator {
}
exports.FiatDepositRequestValidator = FiatDepositRequestValidator;
class FiatDepositApproveValidator {
}
exports.FiatDepositApproveValidator = FiatDepositApproveValidator;
class FiatDepositRejectValidator {
}
exports.FiatDepositRejectValidator = FiatDepositRejectValidator;
__decorate([
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], FiatDepositRejectValidator.prototype, "depositId", void 0);
__decorate([
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], FiatDepositRejectValidator.prototype, "adminNotes", void 0);
class FiatWithdrawRequestValidator {
}
exports.FiatWithdrawRequestValidator = FiatWithdrawRequestValidator;
class FiatWithdrawApproveValidator {
}
exports.FiatWithdrawApproveValidator = FiatWithdrawApproveValidator;
class FiatWithdrawRejectValidator {
}
exports.FiatWithdrawRejectValidator = FiatWithdrawRejectValidator;
__decorate([
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], FiatWithdrawRejectValidator.prototype, "withdrawId", void 0);
__decorate([
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], FiatWithdrawRejectValidator.prototype, "adminNotes", void 0);
class FiatRequestListDto {
}
exports.FiatRequestListDto = FiatRequestListDto;
class FiatRequestDetailValidator {
}
exports.FiatRequestDetailValidator = FiatRequestDetailValidator;
class FiatRequestDetailDto {
}
exports.FiatRequestDetailDto = FiatRequestDetailDto;
class FiatWalletTransactionDetailValidator {
}
exports.FiatWalletTransactionDetailValidator = FiatWalletTransactionDetailValidator;
class FiatWalletAdjustmentValidator {
}
exports.FiatWalletAdjustmentValidator = FiatWalletAdjustmentValidator;
class DepositDtlDto {
}
exports.DepositDtlDto = DepositDtlDto;
class WithdrawDtlDto {
}
exports.WithdrawDtlDto = WithdrawDtlDto;
class BankAccountCompanyValidator {
}
exports.BankAccountCompanyValidator = BankAccountCompanyValidator;
class BankAccountUserNewValidator {
}
exports.BankAccountUserNewValidator = BankAccountUserNewValidator;
class BankAccountUserDeleteValidator {
}
exports.BankAccountUserDeleteValidator = BankAccountUserDeleteValidator;
class BankAccountUserEditValidator {
}
exports.BankAccountUserEditValidator = BankAccountUserEditValidator;
__decorate([
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], BankAccountUserEditValidator.prototype, "userBankAccountId", void 0);
class MasterBankFilterValidator {
}
exports.MasterBankFilterValidator = MasterBankFilterValidator;
class MasterBankDataDto {
}
exports.MasterBankDataDto = MasterBankDataDto;
class MasterBankTypeDTO {
}
exports.MasterBankTypeDTO = MasterBankTypeDTO;
class FiatBalanceDetail {
}
exports.FiatBalanceDetail = FiatBalanceDetail;
//# sourceMappingURL=fiat.validator.js.map