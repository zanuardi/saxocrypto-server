import { User } from "./user";
export declare class Session {
    sessionId: string;
    userId: number;
    ipAddress: string;
    startActiveTime: Date;
    createdDate: String;
    createdBy: String;
    modifiedDate: String;
    modifiedBy: string;
    user: User;
}
