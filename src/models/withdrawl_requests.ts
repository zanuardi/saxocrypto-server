import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, CreateDateColumn, UpdateDateColumn } from 'typeorm';
import { User } from './user';
import { BankAccountUser } from './bank_account_user';

@Entity()
export class WithdrawalRequests {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  coinType: string;

  @Column('decimal')
  requestedCoinAmount: number;

  @Column('decimal')
  fiatAmountAtRequest: number;

  @Column()
  status: string;

  @Column('text', { nullable: true })
  adminNotes: string;

  @Column({ type: 'timestamp', nullable: true })
  adminTransferTimestamp: Date;

  @CreateDateColumn()
  createdDate: Date;

  @UpdateDateColumn()
  modifiedDate: Date;

  user: User;
  userBankAccount: BankAccountUser;
}
