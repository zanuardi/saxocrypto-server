import { Column, Entity, PrimaryColumn } from "typeorm";

@Entity('phone_prefixes')
export class PhonePrefix {

    @PrimaryColumn({name : 'id'})
    id: string;

    @Column({name : 'country'})
    country: string;

    @Column({name : 'country_code'})
    countryCode: string;

    @Column({name : 'prefix'})
    prefix: string;

}