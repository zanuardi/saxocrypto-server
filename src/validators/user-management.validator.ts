import { IsNotEmpty } from "class-validator";

export class UserCredentials {
    username?: string;
    email: string;
    registeredCode: string;
    phoneNumber: string;
    password: string;
}

export class UserLogOut {
    userId?: number;
    phoneNumber: string;
    sessionId: string;
}

export class UserSession {
    username: string; // dipake apa nggak nih
    phoneNumber: string;
    email: string;
    sessionId: string;
    roleId: number;
    fullName: string;
}

export class UserRegistrationDto {

    @IsNotEmpty()
    userFullName: string;

    @IsNotEmpty()
    phoneNumber: string;

    @IsNotEmpty()
    passwordRegister: string;

    @IsNotEmpty()
    invitationCode?: string; // special code

    @IsNotEmpty()
    email: string;

    isActive?: number; // dari admin panel

    isAdmin?: number;
}

export class UserRegistrationTempDto {
    phoneNumber: string;
    registrationCode: string;
    available: boolean;
}

export class UserRegistrationValidator {
    
    @IsNotEmpty()
    phoneNumber: string;

    adminNotes?: string; // ini nanti mo gimana?
}

export class UserDataEdit {
    userId: number;
    userFullName: string;
    phoneNumber: string;
    passwordRegister: string;
    invitationCode?: string; // special code
    email: string;
    isActive?: number; // dari admin panel
    handledBy: string;
}

export class UserDataEditSession {
    userId: number;
    fullName: string;
    phoneNumber: string;
    password: string;
    email: string;
}

export class UserResetPasswordDto {
    userId: number;
    phoneNumber?: string;
}

export class UserResetPasswordManualDto {
    userId: number;
    email?: string;
}

export class UserResetResultManualDto {
    status: string;
    userId: number;
    email: string;
    newPassword: string;
}

export class UserDetailValidator {
    userId?: number;
    isDetail?: boolean;
}

export class AdminEdit {
    userId: number;
    roleId: number;
    isActive: number;
}