import { Column, Entity, PrimaryColumn } from "typeorm";
import { User } from "./user";
import { UserFiatWallet } from "./user_fiat_wallet";

@Entity('user_fiat_wallet_detail')
export class UserFiatWalletDetail { // untuk menampung transaksi balance fiat wallet

    @PrimaryColumn({name : 'fiat_wallet_id'})
    fiatWalletId: string;

    @Column({ name : 'nominal_amount' })
    nominalAmount: number;

    @Column({name : 'transaction_number'}) // reference dia dari deposit, withdraw sama trading
    transactionNumber: string;
    
    @Column({name : 'transaction_order'})
    transactionOrder: number;

    @Column({name : 'remark'})
    remark: string;

    @Column({name : 'nominal_flow'})
    nominalFlow: string; // IN / OUT

    @Column({name : 'created_date'})
    createdDate: Date;

    @Column({name : 'created_by'})
    createdBy: string;

    @Column({name : 'modified_date'})
    modifiedDate: Date;

    @Column({name : 'modified_by'})
    modifiedBy: string;

    userFiatWallet: UserFiatWallet;
}