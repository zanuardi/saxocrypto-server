import { Entity, PrimaryColumn } from "typeorm";

@Entity('transaction')
export class Transaction {


    @PrimaryColumn({name : 'transaction_id'})
    transactionId: string;
// transaction_id varchar(255) not null,
// userId INT,
// transactionType VARCHAR(255) NOT NULL,
// fiatAmount DECIMAL(10, 2) NOT NULL,
// coinType VARCHAR(255),
// coinAmountConverted DECIMAL(10, 2),
// status VARCHAR(255) NOT NULL,
// adminNotes TEXT,
// handledBy VARCHAR(255),
// `created_date` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
// `created_by` varchar(255) DEFAULT NULL,
// `modified_date` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
// `modified_by` varchar(255) DEFAULT NULL
    
}