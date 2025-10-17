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
exports.AdminEdit = exports.UserDetailValidator = exports.UserResetResultManualDto = exports.UserResetPasswordManualDto = exports.UserResetPasswordDto = exports.UserDataEditSession = exports.UserDataEdit = exports.UserRegistrationValidator = exports.UserRegistrationTempDto = exports.UserRegistrationDto = exports.UserSession = exports.UserLogOut = exports.UserCredentials = void 0;
const class_validator_1 = require("class-validator");
class UserCredentials {
}
exports.UserCredentials = UserCredentials;
class UserLogOut {
}
exports.UserLogOut = UserLogOut;
class UserSession {
}
exports.UserSession = UserSession;
class UserRegistrationDto {
}
exports.UserRegistrationDto = UserRegistrationDto;
__decorate([
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], UserRegistrationDto.prototype, "userFullName", void 0);
__decorate([
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], UserRegistrationDto.prototype, "phoneNumber", void 0);
__decorate([
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], UserRegistrationDto.prototype, "passwordRegister", void 0);
__decorate([
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], UserRegistrationDto.prototype, "invitationCode", void 0);
__decorate([
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], UserRegistrationDto.prototype, "email", void 0);
class UserRegistrationTempDto {
}
exports.UserRegistrationTempDto = UserRegistrationTempDto;
class UserRegistrationValidator {
}
exports.UserRegistrationValidator = UserRegistrationValidator;
__decorate([
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], UserRegistrationValidator.prototype, "phoneNumber", void 0);
class UserDataEdit {
}
exports.UserDataEdit = UserDataEdit;
class UserDataEditSession {
}
exports.UserDataEditSession = UserDataEditSession;
class UserResetPasswordDto {
}
exports.UserResetPasswordDto = UserResetPasswordDto;
class UserResetPasswordManualDto {
}
exports.UserResetPasswordManualDto = UserResetPasswordManualDto;
class UserResetResultManualDto {
}
exports.UserResetResultManualDto = UserResetResultManualDto;
class UserDetailValidator {
}
exports.UserDetailValidator = UserDetailValidator;
class AdminEdit {
}
exports.AdminEdit = AdminEdit;
//# sourceMappingURL=user-management.validator.js.map