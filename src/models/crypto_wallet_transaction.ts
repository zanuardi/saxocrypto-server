import { Column, Entity, PrimaryColumn } from "typeorm";
import { CryptoWallet } from "./crypto_wallet";


// crypto wallet
@Entity('crypto_wallet_transaction')
export class CryptoWalletTransaction {
    @PrimaryColumn({name : 'crypto_wallet_id'})
    cryptoWalletId: string;

    @Column({name : 'trading_id'})
    tradingId: string;

    @Column({name : 'user_id'})
    userId: number;

    @Column({name :'coin_amount'})
    coinAmount: number;
    
    @Column({name : 'fiat_amount_received'})
    fiatAmountReceived: number;

    @Column({name : 'transaction_order'})
    transactionOrder: number;

    @Column({name : 'wallet_cashflow'})
    walletCashflow: string; // IN / 
    
    @Column({name : 'admin_notes'})
    adminNotes: string;

    @Column({name : 'created_date'})
    createdDate: Date;

    @Column({name : 'created_by'})
    createdBy: string;

    @Column({name : 'modified_date'})
    modifiedDate: Date;

    @Column({name : 'modified_by'})
    modifiedBy: string;

    cryptoWallet: CryptoWallet;

}