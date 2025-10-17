import { Collection, Column, Entity, PrimaryColumn } from "typeorm";
import { User } from "./user";
import { BankAccountUser } from "./bank_account_user";


@Entity('withdraw_request')
export class WithdrawRequest {

    @PrimaryColumn({name : 'withdraw_id'})
    withdrawId: string;

    @Column({name : 'user_id'})
    userId: number;

    @Column({name : 'fiat_amount_at_request'})
    fiatAmountAtRequest: number;

    @Column({name : 'status'})
    status: number;

    @Column({name : 'admin_notes'})
    adminNotes: string;

    @Column({name : 'admin_transfer_timestamp'})
    adminTransferTimestamp: Date;

    @Column({name : 'user_bank_account_id'})
    userBankAccountId: string;

    @Column({name : 'created_date'})
    createdDate: Date;
  
    @Column({name : 'created_by'})
    createdBy: string;
  
    @Column({name : 'modified_date'})
    modifiedDate: Date;
  
    @Column({name : 'modified_by'})
    modifiedBy: string;

    user: User;
    bankaccountuser: BankAccountUser;
}