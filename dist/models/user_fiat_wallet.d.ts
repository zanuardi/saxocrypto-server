import { User } from "./user";
import { UserFiatWalletDetail } from "./user_fiat_wallet_detail";
export declare class UserFiatWallet {
    fiatWalletId: string;
    userId: number;
    balance: number;
    createdDate: Date;
    createdBy: string;
    modifiedDate: Date;
    modifiedBy: string;
    userFiatWalletDetails: UserFiatWalletDetail[];
    userFiatWalletDetail: UserFiatWalletDetail;
    user: User;
}
