import { UserManagementService } from 'src/services/user-management.service';
import { AdminEdit, UserCredentials, UserDataEdit, UserDataEditSession, UserDetailValidator, UserLogOut, UserRegistrationDto, UserRegistrationValidator, UserResetPasswordDto, UserResetPasswordManualDto } from 'src/validators/user-management.validator';
export declare class UserManagementController {
    private readonly userManagementService;
    constructor(userManagementService: UserManagementService);
    logIn(req: any, body: UserCredentials): Promise<import("../helpers/response.helper").Response>;
    logInAdmin(req: any, body: UserCredentials): Promise<import("../helpers/response.helper").Response>;
    logOut(req: any, body: UserLogOut): Promise<import("../helpers/response.helper").Response>;
    normalUserRegistration(req: any, body: UserRegistrationDto): Promise<import("../helpers/response.helper").Response>;
    registrationTemp(req: any, body: UserRegistrationDto): Promise<import("../helpers/response.helper").Response>;
    getUserPhoneCountryCode(req: any): Promise<import("../helpers/response.helper").Response>;
    getLoggedUserInfoBySession(req: any, body: UserDetailValidator): Promise<import("../models/user").User>;
    editUserBySession(req: any, body: UserDataEditSession): Promise<import("../helpers/response.helper").Response>;
    getUserDetailByIdParam(req: any, body: UserDetailValidator): Promise<import("../models/user").User>;
    getAllUserList(req: any): Promise<import("../helpers/response.helper").Response>;
    getAllUserListTemp(req: any): Promise<import("../helpers/response.helper").Response>;
    editUserByAdmin(req: any, body: UserDataEdit): Promise<import("../helpers/response.helper").Response>;
    resetPasswordUser(req: any, body: UserResetPasswordDto): Promise<import("../helpers/response.helper").Response>;
    resetPasswordUserManual(req: any, body: UserResetPasswordManualDto): Promise<import("../helpers/response.helper").Response>;
    addUserByAdmin(req: any, body: UserRegistrationDto): Promise<import("../helpers/response.helper").Response>;
    userRegistrationConfirm(adminRegCode: string, req: any): Promise<import("../helpers/response.helper").Response>;
    resetPasswordUserByNo(req: any, body: UserResetPasswordDto): Promise<import("../helpers/response.helper").Response>;
    sendWhatsappNewMemberRegCode(req: any, body: UserRegistrationValidator): Promise<import("../helpers/response.helper").Response>;
    getAccessRoleLevel(req: any): Promise<import("../helpers/response.helper").Response>;
    getAdminListing(req: any): Promise<import("../helpers/response.helper").Response>;
    editAdmin(req: any, body: AdminEdit): Promise<import("../helpers/response.helper").Response>;
    getAPIStatus(): Promise<import("../helpers/response.helper").Response>;
}
