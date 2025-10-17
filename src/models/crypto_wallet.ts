import { Column, Entity, PrimaryColumn } from "typeorm";
import { User } from "./user";
import { CryptoWalletTransaction } from "./crypto_wallet_transaction";
import { CryptocurrencyType } from "./cryptocurrency_type";


@Entity('crypto_wallet')
export class CryptoWallet {

    @PrimaryColumn({name :'crypto_wallet_id'})
    cryptoWalletId: string;

    @Column({name : 'user_id'})
    userId : number;

    @Column({name :'coin_id'}) // dari market capnya pake coin id
    coinId: string;

    @Column({name : 'coin_code'})
    coinCode: string;

    @Column({name : 'balance'})
    balance: number;

    @Column({name : 'created_date'})
    createdDate: Date;

    @Column({name : 'created_by'})
    createdBy: string;

    @Column({name : 'modified_date'})
    modifiedDate: Date;

    @Column({name : 'modified_by'})
    modifiedBy: string; 

    user: User;

    walletTransaction: CryptoWalletTransaction;
    walletTransactions: CryptoWalletTransaction[];
    cryptocurrencyType: CryptocurrencyType;
}