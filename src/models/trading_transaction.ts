import { Column, Entity, PrimaryColumn } from "typeorm";
import { CryptoWalletTransaction } from "./crypto_wallet_transaction";
import { CryptocurrencyType } from "./cryptocurrency_type";


@Entity('trading_transaction')
export class TradingTransaction {

    @PrimaryColumn({name : 'trading_id'})
    tradingId: string;

    @Column({name : 'user_id'})
    userId: number;

    @Column({name : 'coin_id'})
    coinId: string; // dari coinmarketcap

    @Column({name : 'coin_amount'})
    coinAmount: number;

    @Column({name : 'fiat_amount_converted'})
    fiatAmountConverted: number;

    @Column({name : 'type'})
    type: string; // BUY or SELL

    @Column({name : 'created_date'})
    createdDate: Date;

    @Column({name : 'created_by'})
    createdBy: string;

    @Column({name : 'modified_date'})
    modifiedDate: Date;

    @Column({name : 'modified_by'})
    modifiedBy: string;

    cryptoWalletTransaction: CryptoWalletTransaction;
    cryptoWalletTransactions: CryptoWalletTransaction[];
    cryptocurrencyType: CryptocurrencyType;
}