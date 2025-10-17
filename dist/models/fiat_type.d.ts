import { UserFiatWallet } from "./user_fiat_wallet";
export declare class FiatType {
    fiatCode: string;
    currencyCode: string;
    fiat_name: string;
    createdDate: Date;
    createdBy: string;
    modifiedDate: Date;
    modifiedBy: string;
    userFiatWallet: UserFiatWallet;
    userFiatWallets: UserFiatWallet[];
}
