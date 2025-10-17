import { UserConnection } from 'src/helpers/database.helper';
import { PaginationOptions } from 'src/helpers/pagination.helper';
import { PhonePrefix } from 'src/models/phone_prefixes';
import { RegistrationTemp } from 'src/models/registration_temp';
import { User } from 'src/models/user';
import { AdminEdit, UserCredentials, UserDataEdit, UserDataEditSession, UserLogOut, UserRegistrationDto, UserRegistrationTempDto, UserRegistrationValidator, UserResetPasswordDto, UserResetPasswordManualDto, UserResetResultManualDto, UserSession } from 'src/validators/user-management.validator';
import { QueryRunner } from 'typeorm';
import { FiatService } from './fiat.service';
export declare class UserManagementService {
    private fiatService;
    constructor(fiatService: FiatService);
    logIn(conn: UserConnection, userLoginData: UserCredentials): Promise<UserSession>;
    logInAdmin(conn: UserConnection, userLoginData: UserCredentials): Promise<UserSession>;
    logOut(conn: UserConnection, userSessionSave: UserLogOut): Promise<string>;
    createAdminRegistrationCode(): Promise<string>;
    registerUser(conn: UserConnection, data: UserRegistrationDto): Promise<void>;
    sendWhatsAppNewRegistrationUserCode(conn: UserConnection, data: UserRegistrationValidator): Promise<boolean>;
    confirmRegUser(conn: UserConnection, codeAdminReg: string): Promise<boolean>;
    registerAdmin(conn: UserConnection): Promise<void>;
    registerSuperAdmin(conn: UserConnection): Promise<void>;
    createInvitationNumber(): Promise<string>;
    createUseression(conn: UserConnection, userNo: string): Promise<string>;
    generateUserId(conn: UserConnection): Promise<number>;
    generateUserNo(conn: UserConnection, fullName: string): Promise<string>;
    createOtpUser(queryRunner: QueryRunner): Promise<void>;
    getUserList(conn: UserConnection, pagination?: PaginationOptions): Promise<{
        data: User[];
        total: number;
    }>;
    getUserById(conn: UserConnection, userId: number, isDetail?: boolean): Promise<User>;
    addUserByAdmin(conn: UserConnection, data: UserRegistrationDto): Promise<{
        status: string;
        email: string;
        passwordRegister: string;
        isAdmin: string;
    }>;
    editUserBySession(conn: UserConnection, data: UserDataEditSession): Promise<string>;
    getAdminList(conn: UserConnection, pagination?: PaginationOptions): Promise<User[]>;
    editAdminInternal(conn: UserConnection, data: AdminEdit): Promise<string>;
    editUserByAdmin(conn: UserConnection, data: UserDataEdit): Promise<string>;
    getRegistrationTempProcess(conn: UserConnection, pagination?: any): Promise<RegistrationTemp[]>;
    registrationTempPhoneProcess(conn: UserConnection, phoneNumber: string): Promise<UserRegistrationTempDto>;
    resetPasswordBySelfUser(conn: UserConnection, data: UserResetPasswordDto): Promise<string>;
    resetPassword(conn: UserConnection, data: UserResetPasswordDto): Promise<string>;
    resetPasswordManual(conn: UserConnection, data: UserResetPasswordManualDto): Promise<UserResetResultManualDto>;
    getPhonePrefixes(conn: UserConnection): Promise<PhonePrefix[]>;
    getAccessLevelBySession(conn: UserConnection): Promise<{
        roleId: string;
        name: string;
    }>;
    sessionExpiredCheck(conn: UserConnection): Promise<boolean>;
}
