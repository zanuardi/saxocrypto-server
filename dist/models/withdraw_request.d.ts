import { User } from "./user";
import { BankAccountUser } from "./bank_account_user";
export declare class WithdrawRequest {
    withdrawId: string;
    userId: number;
    fiatAmountAtRequest: number;
    status: number;
    adminNotes: string;
    adminTransferTimestamp: Date;
    userBankAccountId: string;
    createdDate: Date;
    createdBy: string;
    modifiedDate: Date;
    modifiedBy: string;
    user: User;
    bankaccountuser: BankAccountUser;
}
