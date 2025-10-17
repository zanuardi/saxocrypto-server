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
exports.RegistrationTemp = void 0;
const typeorm_1 = require("typeorm");
let RegistrationTemp = class RegistrationTemp {
};
exports.RegistrationTemp = RegistrationTemp;
__decorate([
    (0, typeorm_1.PrimaryColumn)({ name: 'phone_no_reg' }),
    __metadata("design:type", String)
], RegistrationTemp.prototype, "phoneNoReg", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'registration_code_temp' }),
    __metadata("design:type", String)
], RegistrationTemp.prototype, "registrationCodeTemp", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'created_date' }),
    __metadata("design:type", Date)
], RegistrationTemp.prototype, "createdDate", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'created_by' }),
    __metadata("design:type", String)
], RegistrationTemp.prototype, "createdBy", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'modified_date' }),
    __metadata("design:type", Date)
], RegistrationTemp.prototype, "modifiedDate", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'modified_by' }),
    __metadata("design:type", String)
], RegistrationTemp.prototype, "modifiedBy", void 0);
exports.RegistrationTemp = RegistrationTemp = __decorate([
    (0, typeorm_1.Entity)('registration_temp')
], RegistrationTemp);
//# sourceMappingURL=registration_temp.js.map