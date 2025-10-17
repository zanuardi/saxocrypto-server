import { User } from './user';
export declare class BankAccountUser {
    userBankAccountId: string;
    bankName: string;
    userId: number;
    accountNumber: string;
    holderName: string;
    isActive: number;
    createdDate: Date;
    createdBy: string;
    modifiedDate: Date;
    modifiedBy: string;
    user: User;
    users: User[];
}
