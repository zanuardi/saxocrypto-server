import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, CreateDateColumn, UpdateDateColumn, PrimaryColumn } from 'typeorm';
import { User } from './user';

@Entity('bank_account_user')
export class BankAccountUser {

  @PrimaryColumn({name : 'user_bank_account_id'})
  userBankAccountId: string;

  @Column({name : 'bank_name'})
  bankName: string;

  @Column({name : 'user_id'})
  userId: number;

  @Column({ name : 'account_number' })
  accountNumber: string;

  @Column({name : 'holder_name'})
  holderName: string;

  @Column({name : 'is_active'})
  isActive: number;

  @Column({name : 'created_date'})
  createdDate: Date;

  @Column({name : 'created_by'})
  createdBy: string;

  @Column({name : 'modified_date'})
  modifiedDate: Date;

  @Column({name : 'modified_by'})
  modifiedBy: string;   

  user: User;
  users: User[];

}
