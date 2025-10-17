import { User } from './user';
import { BankAccount } from './bank_account';
export declare class DepositRequest {
    depositId: string;
    userId: number;
    requestedAmount: number;
    status: number;
    adminNotes: string;
    bankId: string;
    userTransferTranscript: string;
    adminApprovalTimestamp: Date;
    createdDate: Date;
    createdBy: string;
    modifiedDate: Date;
    modifiedBy: string;
    bankAccount: BankAccount;
    bankAccounts: BankAccount[];
    user: User;
}
