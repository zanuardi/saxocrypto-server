import { Column, Entity, PrimaryColumn } from 'typeorm';

@Entity('roles')
export class Roles {
  @PrimaryColumn({ name: 'role_id' })
  roleId: string;

  @Column({ name: 'role_name' })
  roleName: string;

}