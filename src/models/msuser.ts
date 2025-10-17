import { Column, Entity, PrimaryColumn } from 'typeorm';

@Entity('msuser')
export class Msuser {
  @PrimaryColumn({ name: 'user_id' })
  userId: string;

  @Column({ name: 'user_id_line_profile' })
  userIdLineProfile: string;

  @Column({ name: 'nama_user' })
  namaUser: string;
}