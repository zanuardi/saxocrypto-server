import { Column, Entity, PrimaryColumn } from "typeorm";
import { User } from "./user";

@Entity('session')
export class Session {

    @PrimaryColumn({name : 'session_id'})  // primary
    sessionId: string;

    @Column({name : 'user_id'})
    userId: number;

    @Column({name : 'ip_address'})
    ipAddress: string;

    @Column({name : 'start_active_time'})
    startActiveTime: Date;

    @Column({name : 'created_date'})
    createdDate: String;

    @Column({name : 'created_by'})
    createdBy: String;

    @Column({name : 'modified_date'})
    modifiedDate: String;

    @Column({name : 'modified_by'})
    modifiedBy: string;   

    user: User;
}