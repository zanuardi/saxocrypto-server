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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserManagementController = void 0;
const common_1 = require("@nestjs/common");
const admin_authorization_guard_1 = require("../guards/admin-authorization.guard");
const response_helper_1 = require("../helpers/response.helper");
const user_management_service_1 = require("../services/user-management.service");
const database_helper_1 = require("../helpers/database.helper");
const user_management_validator_1 = require("../validators/user-management.validator");
const superadmin_authorization_guard_1 = require("../guards/superadmin-authorization.guard");
const pagination_helper_1 = require("../helpers/pagination.helper");
const config_helper_1 = require("../helpers/config.helper");
let UserManagementController = class UserManagementController {
    constructor(userManagementService) {
        this.userManagementService = userManagementService;
    }
    async logIn(req, body) {
        try {
            const connection = await (0, database_helper_1.createConnection)();
            const result = await this.userManagementService.logIn(connection, body);
            return (0, response_helper_1.response)('success login process', result);
        }
        catch (error) {
            return (0, response_helper_1.responseError)(error.message, 500);
        }
    }
    async logInAdmin(req, body) {
        try {
            const connection = await (0, database_helper_1.createConnection)();
            const result = await this.userManagementService.logIn(connection, body);
            return (0, response_helper_1.response)('success login process', result);
        }
        catch (error) {
            return (0, response_helper_1.responseError)(error.message, 500);
        }
    }
    async logOut(req, body) {
        try {
            const connection = await (0, database_helper_1.createConnection)();
            const result = this.userManagementService.logOut(connection, body);
            return (0, response_helper_1.response)('success', result);
        }
        catch (error) {
            return (0, response_helper_1.responseError)(error.message, 500);
        }
    }
    async normalUserRegistration(req, body) {
        try {
            const connection = await (0, database_helper_1.createConnection)();
            const result = await this.userManagementService.registerUser(connection, body);
            return (0, response_helper_1.response)('user registration process', result);
        }
        catch (error) {
            return (0, response_helper_1.responseError)(error.message, 500);
        }
    }
    async registrationTemp(req, body) {
        try {
            console.log('masuk reg check');
            const connection = await (0, database_helper_1.createConnection)();
            const result = await this.userManagementService.registrationTempPhoneProcess(connection, body.phoneNumber);
            return (0, response_helper_1.response)('success', result);
        }
        catch (error) {
            return (0, response_helper_1.responseError)(error.message, 500);
        }
    }
    async getUserPhoneCountryCode(req) {
        try {
            const connection = await (0, database_helper_1.createConnection)();
            const result = await this.userManagementService.getPhonePrefixes(connection);
            return (0, response_helper_1.response)('success', result);
        }
        catch (error) {
            return (0, response_helper_1.responseError)(error.message, 500);
        }
    }
    async getLoggedUserInfoBySession(req, body) {
        try {
            const connection = await (0, database_helper_1.createConnection)(req.auth);
            const result = await this.userManagementService.getUserById(connection, connection.userId, body.isDetail);
            return result;
        }
        catch (error) {
            return (0, response_helper_1.responseError)(error.message, 500);
        }
    }
    async editUserBySession(req, body) {
        try {
            const connection = await (0, database_helper_1.createConnection)(req.auth);
            const result = await this.userManagementService.editUserBySession(connection, body);
            return (0, response_helper_1.response)('success', result);
        }
        catch (error) {
            return (0, response_helper_1.responseError)(error.message, 500);
        }
    }
    async getUserDetailByIdParam(req, body) {
        try {
            const connection = await (0, database_helper_1.createConnection)(req.auth);
            const result = await this.userManagementService.getUserById(connection, body.userId, body.isDetail);
            return result;
        }
        catch (error) {
            return (0, response_helper_1.responseError)(error.message, 500);
        }
    }
    async getAllUserList(req) {
        try {
            const connection = await (0, database_helper_1.createConnection)(req.auth);
            const pagination = (0, pagination_helper_1.createPaginationOptions)(req);
            const result = await this.userManagementService.getUserList(connection, pagination);
            return (0, response_helper_1.response)('listing user for admin', result.data);
        }
        catch (error) {
            return (0, response_helper_1.responseError)(error.message, 500);
        }
    }
    async getAllUserListTemp(req) {
        try {
            const connection = await (0, database_helper_1.createConnection)(req.auth);
            const pagination = (0, pagination_helper_1.createPaginationOptions)(req);
            const result = await this.userManagementService.getRegistrationTempProcess(connection, pagination);
            return (0, response_helper_1.response)('registration temp list success', result);
        }
        catch (error) {
            return (0, response_helper_1.responseError)(error.message, 500);
        }
    }
    async editUserByAdmin(req, body) {
        try {
            const connection = await (0, database_helper_1.createConnection)(req.auth);
            const result = await this.userManagementService.editUserByAdmin(connection, body);
            return (0, response_helper_1.response)('success', result);
        }
        catch (error) {
            return (0, response_helper_1.responseError)(error.message, 500);
        }
    }
    async resetPasswordUser(req, body) {
        try {
            const connection = await (0, database_helper_1.createConnection)(req.auth);
            const result = await this.userManagementService.resetPassword(connection, body);
            return (0, response_helper_1.response)('success', result);
        }
        catch (error) {
            return (0, response_helper_1.responseError)(error.message, 500);
        }
    }
    async resetPasswordUserManual(req, body) {
        try {
            const connection = await (0, database_helper_1.createConnection)(req.auth);
            const result = await this.userManagementService.resetPasswordManual(connection, body);
            return (0, response_helper_1.response)('success', result);
        }
        catch (error) {
            return (0, response_helper_1.responseError)(error.message, 500);
        }
    }
    async addUserByAdmin(req, body) {
        try {
            const connection = await (0, database_helper_1.createConnection)(req.auth);
            const result = await this.userManagementService.addUserByAdmin(connection, body);
            return (0, response_helper_1.response)('success', result);
        }
        catch (error) {
            return (0, response_helper_1.responseError)(error.message, 500);
        }
    }
    async userRegistrationConfirm(adminRegCode, req) {
        try {
            const connection = await (0, database_helper_1.createConnection)();
            const result = await this.userManagementService.confirmRegUser(connection, adminRegCode);
            return (0, response_helper_1.response)('success', result);
        }
        catch (error) {
            return (0, response_helper_1.responseError)(error.message, 500);
        }
    }
    async resetPasswordUserByNo(req, body) {
        try {
            const connection = await (0, database_helper_1.createConnection)(req.auth);
            const result = await this.userManagementService.resetPasswordBySelfUser(connection, body);
            return (0, response_helper_1.response)('success', result);
        }
        catch (error) {
            return (0, response_helper_1.responseError)(error.message, 500);
        }
    }
    async sendWhatsappNewMemberRegCode(req, body) {
        try {
            const connection = await (0, database_helper_1.createConnection)(req.auth);
            const result = await this.userManagementService.sendWhatsAppNewRegistrationUserCode(connection, body);
            if (result) {
                return (0, response_helper_1.response)('Berhasil mengirim kode invitasi registrasi ke pengguna baru!', null);
            }
            else {
                return (0, response_helper_1.response)('Gagal mengirim kode invitasi registrasi ke pengguna baru', null);
            }
        }
        catch (error) {
            return (0, response_helper_1.responseError)(error.message, 500);
        }
    }
    async getAccessRoleLevel(req) {
        try {
            const connection = await (0, database_helper_1.createConnection)(req.auth);
            const result = await this.userManagementService.getAccessLevelBySession(connection);
            return (0, response_helper_1.response)('success', result);
        }
        catch (error) {
            return (0, response_helper_1.responseError)(error.message, 500);
        }
    }
    async getAdminListing(req) {
        try {
            const connection = await (0, database_helper_1.createConnection)(req.auth);
            const pagination = (0, pagination_helper_1.createPaginationOptions)(req);
            const result = await this.userManagementService.getAdminList(connection, pagination);
            return (0, response_helper_1.response)('success get superadmin and admin list', result);
        }
        catch (error) {
            return (0, response_helper_1.responseError)(error.messsage, 500);
        }
    }
    async editAdmin(req, body) {
        try {
            const connection = await (0, database_helper_1.createConnection)(req.auth);
            const result = await this.userManagementService.editAdminInternal(connection, body);
            return (0, response_helper_1.response)('success', result);
        }
        catch (error) {
            return (0, response_helper_1.responseError)(error.message, 500);
        }
    }
    async getAPIStatus() {
        return (0, response_helper_1.response)('success', { 'responseteststatus': 'good' });
    }
};
exports.UserManagementController = UserManagementController;
__decorate([
    (0, common_1.Post)('login'),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, user_management_validator_1.UserCredentials]),
    __metadata("design:returntype", Promise)
], UserManagementController.prototype, "logIn", null);
__decorate([
    (0, common_1.Post)('/admin/login'),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, user_management_validator_1.UserCredentials]),
    __metadata("design:returntype", Promise)
], UserManagementController.prototype, "logInAdmin", null);
__decorate([
    (0, common_1.Post)('logout'),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, user_management_validator_1.UserLogOut]),
    __metadata("design:returntype", Promise)
], UserManagementController.prototype, "logOut", null);
__decorate([
    (0, common_1.Post)('registration/user-reg'),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, user_management_validator_1.UserRegistrationDto]),
    __metadata("design:returntype", Promise)
], UserManagementController.prototype, "normalUserRegistration", null);
__decorate([
    (0, common_1.Post)('registration/number-check'),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, user_management_validator_1.UserRegistrationDto]),
    __metadata("design:returntype", Promise)
], UserManagementController.prototype, "registrationTemp", null);
__decorate([
    (0, common_1.Get)('phone-prefix'),
    __param(0, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], UserManagementController.prototype, "getUserPhoneCountryCode", null);
__decorate([
    (0, common_1.Post)('loggeduser-info'),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, user_management_validator_1.UserDetailValidator]),
    __metadata("design:returntype", Promise)
], UserManagementController.prototype, "getLoggedUserInfoBySession", null);
__decorate([
    (0, common_1.Patch)('edit-profile'),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, user_management_validator_1.UserDataEditSession]),
    __metadata("design:returntype", Promise)
], UserManagementController.prototype, "editUserBySession", null);
__decorate([
    (0, common_1.Post)('getDetails'),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, user_management_validator_1.UserDetailValidator]),
    __metadata("design:returntype", Promise)
], UserManagementController.prototype, "getUserDetailByIdParam", null);
__decorate([
    (0, common_1.UseGuards)(admin_authorization_guard_1.AdminAuthorizationGuard),
    (0, common_1.Post)('admin/users/getList'),
    __param(0, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], UserManagementController.prototype, "getAllUserList", null);
__decorate([
    (0, common_1.UseGuards)(admin_authorization_guard_1.AdminAuthorizationGuard),
    (0, common_1.Post)('admin/users/temp/getList'),
    __param(0, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], UserManagementController.prototype, "getAllUserListTemp", null);
__decorate([
    (0, common_1.UseGuards)(admin_authorization_guard_1.AdminAuthorizationGuard),
    (0, common_1.Patch)('admin/users/edit'),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, user_management_validator_1.UserDataEdit]),
    __metadata("design:returntype", Promise)
], UserManagementController.prototype, "editUserByAdmin", null);
__decorate([
    (0, common_1.UseGuards)(admin_authorization_guard_1.AdminAuthorizationGuard),
    (0, common_1.Post)('admin/users/reset-password/'),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, user_management_validator_1.UserResetPasswordDto]),
    __metadata("design:returntype", Promise)
], UserManagementController.prototype, "resetPasswordUser", null);
__decorate([
    (0, common_1.UseGuards)(admin_authorization_guard_1.AdminAuthorizationGuard),
    (0, common_1.Post)('admin/users/reset-password-manual/'),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, user_management_validator_1.UserResetPasswordManualDto]),
    __metadata("design:returntype", Promise)
], UserManagementController.prototype, "resetPasswordUserManual", null);
__decorate([
    (0, common_1.UseGuards)(admin_authorization_guard_1.AdminAuthorizationGuard),
    (0, common_1.Post)('admin/users/add'),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, user_management_validator_1.UserRegistrationDto]),
    __metadata("design:returntype", Promise)
], UserManagementController.prototype, "addUserByAdmin", null);
__decorate([
    (0, common_1.Get)('registration/confirm/:adminregiscodeuser'),
    __param(0, (0, common_1.Param)('adminregiscodeuser')),
    __param(1, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], UserManagementController.prototype, "userRegistrationConfirm", null);
__decorate([
    (0, common_1.Post)('forgot-password'),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, user_management_validator_1.UserResetPasswordDto]),
    __metadata("design:returntype", Promise)
], UserManagementController.prototype, "resetPasswordUserByNo", null);
__decorate([
    (0, common_1.UseGuards)(admin_authorization_guard_1.AdminAuthorizationGuard),
    (0, common_1.Post)('admin/users/send-wa-code'),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, user_management_validator_1.UserRegistrationValidator]),
    __metadata("design:returntype", Promise)
], UserManagementController.prototype, "sendWhatsappNewMemberRegCode", null);
__decorate([
    (0, common_1.Post)('getAccessLevel'),
    __param(0, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], UserManagementController.prototype, "getAccessRoleLevel", null);
__decorate([
    (0, common_1.UseGuards)(superadmin_authorization_guard_1.SuperAdminAuthorizationGuard),
    (0, common_1.Post)('superadmin/admin-list'),
    __param(0, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], UserManagementController.prototype, "getAdminListing", null);
__decorate([
    (0, common_1.UseGuards)(superadmin_authorization_guard_1.SuperAdminAuthorizationGuard),
    (0, common_1.Post)('superadmin/edit-admin'),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, user_management_validator_1.AdminEdit]),
    __metadata("design:returntype", Promise)
], UserManagementController.prototype, "editAdmin", null);
__decorate([
    (0, common_1.UseGuards)(superadmin_authorization_guard_1.SuperAdminAuthorizationGuard),
    (0, common_1.Get)('/apistatus'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], UserManagementController.prototype, "getAPIStatus", null);
exports.UserManagementController = UserManagementController = __decorate([
    (0, common_1.Controller)(config_helper_1.Config.getRevProxy('user')),
    __metadata("design:paramtypes", [user_management_service_1.UserManagementService])
], UserManagementController);
//# sourceMappingURL=user-management.controller.js.map