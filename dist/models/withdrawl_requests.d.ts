import { User } from './user';
import { BankAccountUser } from './bank_account_user';
export declare class WithdrawalRequests {
    id: number;
    coinType: string;
    requestedCoinAmount: number;
    fiatAmountAtRequest: number;
    status: string;
    adminNotes: string;
    adminTransferTimestamp: Date;
    createdDate: Date;
    modifiedDate: Date;
    user: User;
    userBankAccount: BankAccountUser;
}
