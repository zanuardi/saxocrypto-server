import { UserFiatWallet } from "./user_fiat_wallet";
export declare class UserFiatWalletDetail {
    fiatWalletId: string;
    nominalAmount: number;
    transactionNumber: string;
    transactionOrder: number;
    remark: string;
    nominalFlow: string;
    createdDate: Date;
    createdBy: string;
    modifiedDate: Date;
    modifiedBy: string;
    userFiatWallet: UserFiatWallet;
}
