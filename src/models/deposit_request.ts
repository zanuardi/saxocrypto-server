import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, CreateDateColumn, UpdateDateColumn, PrimaryColumn } from 'typeorm';
import { BankAccountUser } from './bank_account_user';
import { User } from './user';
import { BankAccount } from './bank_account';

@Entity('deposit_request')
export class DepositRequest {

  @PrimaryColumn({name : 'deposit_id'})
  depositId: string;

  @Column({name : 'user_id'})
  userId: number;

  @Column({name : 'requested_amount'})
  requestedAmount: number;

  @Column({name : 'status'})
  status: number; // 0 pending // 1 approved // -1 reject

  @Column({name : 'admin_notes'})
  adminNotes: string;

  @Column({name : 'bank_id'})
  bankId: string;

  @Column({name : 'user_transfer_transcript'})
  userTransferTranscript: string;
  
  @Column({name : 'admin_approval_timestamp'})
  adminApprovalTimestamp: Date;

  @Column({name : 'created_date'})
  createdDate: Date;

  @Column({name : 'created_by'})
  createdBy: string;

  @Column({name : 'modified_date'})
  modifiedDate: Date;

  @Column({name : 'modified_by'})
  modifiedBy: string;   

  bankAccount: BankAccount;
  bankAccounts: BankAccount[];
  user: User;

}

