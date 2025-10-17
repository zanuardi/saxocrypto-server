import { Column, Entity, PrimaryColumn } from "typeorm";
import { CryptoWallet } from "./crypto_wallet";
import { CryptoWalletTransaction } from "./crypto_wallet_transaction";


@Entity('cryptocurrency_type')
export class CryptocurrencyType {


    @PrimaryColumn({name : 'coin_id'})
    coinId: string; // market cap pake coin id dia

    @Column({name : 'coin_code'})
    coinCode: string;

    @Column({name : 'coin_name'})
    coinName:string

    @Column({name : 'current_usd_rate'})
    currentUsdRate: number;

    @Column({name : 'current_idr_rate'})
    currentIdrRate: number;

    @Column({name : 'coinmarketcap_rawdata'})
    coinmarketcapRawdata: string;

    @Column({name : 'created_date'})
    createdDate: Date;
  
    @Column({name : 'created_by'})
    createdBy: string;
  
    @Column({name : 'modified_date'})
    modifiedDate: Date;
  
    @Column({name : 'modified_by'})
    modifiedBy: string;  

    cryptowallet: CryptoWallet;
    cryptowalletdetail: CryptoWalletTransaction;
}