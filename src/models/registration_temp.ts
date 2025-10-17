import { Column, Entity, PrimaryColumn } from "typeorm"
import { User } from "./user";

@Entity('registration_temp')
export class RegistrationTemp {
    @PrimaryColumn({name : 'phone_no_reg'})
    phoneNoReg: string;

    @Column({name : 'registration_code_temp'})
    registrationCodeTemp: string;

    @Column({name : 'created_date'})
    createdDate: Date;

    @Column({name : 'created_by'})
    createdBy: string;

    @Column({name : 'modified_date'})
    modifiedDate: Date;

    @Column({name : 'modified_by'})
    modifiedBy: string;    

    user: User;
}