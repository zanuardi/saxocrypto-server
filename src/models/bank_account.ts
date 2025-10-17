import { Column, Entity, PrimaryColumn } from 'typeorm';

@Entity('bank_account')
export class BankAccount {
  @PrimaryColumn({ name: 'bank_id' })
  bankId: string;

  @Column({ name: 'bank_name' })
  bankName: string;

  @Column({ name: 'account_number' })
  accountNumber: string;

  @Column({ name: 'is_active' })
  isActive: number;

  // itu di contoh ada user id keknya gak perlu deh atau tanya buat apa
  @Column({name : 'created_date'})
  createdDate: Date;

  @Column({name : 'created_by'})
  createdBy: string;

  @Column({name : 'modified_date'})
  modifiedDate: Date;

  @Column({name : 'modified_by'})
  modifiedBy: string;    
}