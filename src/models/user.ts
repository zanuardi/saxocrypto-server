import { Column, Entity, PrimaryColumn } from "typeorm"
import { Roles } from "./roles";
import { Session } from "./session";
import { UserFiatWallet } from "./user_fiat_wallet";
import { CryptoWallet } from "./crypto_wallet";
import { BankAccountUser } from "./bank_account_user";

@Entity('user')
export class User {
    @PrimaryColumn({name : 'user_id'})
    userId: number;

    @Column({name : 'user_number'})
    userNumber: string;

    @Column({name : 'full_name'})
    fullName: string;

    @Column({name : 'phone_number'})
    phoneNumber: string;
    
    @Column({name : 'email'})
    email: string;

    @Column({name : 'role_id'})
    roleId: number;

    @Column({name : 'password'})
    password: string;

    @Column({name : 'key_code'})
    keyCode: string;

    @Column({name : 'registered_code'})
    registeredCode: string;

    @Column({name : 'is_active'})
    isActive: number;

    @Column({name : 'handled_by'})
    handledBy: string;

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

    roles: Roles;
    userSession: Session;
    userFiatWallet: UserFiatWallet;
    userFiatWallets: UserFiatWallet[];
    cryptoWallet: CryptoWallet;
    cryptoWallets: CryptoWallet[];
    bankAccountUser: BankAccountUser;
    bankAccountUsers: BankAccountUser[];
}