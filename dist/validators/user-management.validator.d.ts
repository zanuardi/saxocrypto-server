export declare class UserCredentials {
    username?: string;
    email: string;
    registeredCode: string;
    phoneNumber: string;
    password: string;
}
export declare class UserLogOut {
    userId?: number;
    phoneNumber: string;
    sessionId: string;
}
export declare class UserSession {
    username: string;
    phoneNumber: string;
    email: string;
    sessionId: string;
    roleId: number;
    fullName: string;
}
export declare class UserRegistrationDto {
    userFullName: string;
    phoneNumber: string;
    passwordRegister: string;
    invitationCode?: string;
    email: string;
    isActive?: number;
    isAdmin?: number;
}
export declare class UserRegistrationTempDto {
    phoneNumber: string;
    registrationCode: string;
    available: boolean;
}
export declare class UserRegistrationValidator {
    phoneNumber: string;
    adminNotes?: string;
}
export declare class UserDataEdit {
    userId: number;
    userFullName: string;
    phoneNumber: string;
    passwordRegister: string;
    invitationCode?: string;
    email: string;
    isActive?: number;
    handledBy: string;
}
export declare class UserDataEditSession {
    userId: number;
    fullName: string;
    phoneNumber: string;
    password: string;
    email: string;
}
export declare class UserResetPasswordDto {
    userId: number;
    phoneNumber?: string;
}
export declare class UserResetPasswordManualDto {
    userId: number;
    email?: string;
}
export declare class UserResetResultManualDto {
    status: string;
    userId: number;
    email: string;
    newPassword: string;
}
export declare class UserDetailValidator {
    userId?: number;
    isDetail?: boolean;
}
export declare class AdminEdit {
    userId: number;
    roleId: number;
    isActive: number;
}
