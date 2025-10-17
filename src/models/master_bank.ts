import { Column, Entity, PrimaryColumn } from "typeorm";


@Entity('master_bank')
export class MasterBank {

    @PrimaryColumn({name : 'bank_id'})
    bankId: string;

    @Column({name : 'bank_code'})
    bankCode: string;

    @Column({name : 'name' })
    name: string;

    @Column({name : 'type' })
    type: string;

    @Column({name : 'created_date'})
    createdDate: Date;
  
    @Column({name : 'created_by'})
    createdBy: string;
  
    @Column({name : 'modified_date'})
    modifiedDate: Date;
  
    @Column({name : 'modified_by'})
    modifiedBy: string;    

}