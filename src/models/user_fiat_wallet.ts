import { Column, Entity, PrimaryColumn } from "typeorm";
import { User } from "./user";
import { UserFiatWalletDetail } from "./user_fiat_wallet_detail";

@Entity('user_fiat_wallet')
export class UserFiatWallet {

    @PrimaryColumn({name : 'fiat_wallet_id'})
    fiatWalletId: string;

    @Column({name : 'user_id'})
    userId: number;

    @Column({ name : 'balance' })
    balance: number;

    @Column({name : 'created_date'})
    createdDate: Date;

    @Column({name : 'created_by'})
    createdBy: string;

    @Column({name : 'modified_date'})
    modifiedDate: Date;

    @Column({name : 'modified_by'})
    modifiedBy: string;

    // perlu currency IDR atau USD gak nih?

    userFiatWalletDetails: UserFiatWalletDetail[];
    userFiatWalletDetail: UserFiatWalletDetail;
    user: User;
}