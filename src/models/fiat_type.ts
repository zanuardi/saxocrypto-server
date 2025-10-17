import { Column, Entity, PrimaryColumn } from "typeorm";
import { UserFiatWallet } from "./user_fiat_wallet";

@Entity('fiat_type')
export class FiatType {
    
    @PrimaryColumn({name : 'fiat_code'})
    fiatCode: string;

    @Column({ name : 'currency_code'})
    currencyCode: string;

    @Column({name : 'fiat_name'})
    fiat_name: string;

    @Column({name : 'created_date'})
    createdDate: Date;

    @Column({name : 'created_by'})
    createdBy: string;

    @Column({name : 'modified_date'})
    modifiedDate: Date;

    @Column({name : 'modified_by'})
    modifiedBy: string;

    userFiatWallet: UserFiatWallet;
    userFiatWallets: UserFiatWallet[];
}