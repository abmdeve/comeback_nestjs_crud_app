import {
  Column,
  CreateDateColumn,
  Entity,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { UserRole } from '../../enum/user_role.enum.js';

@Entity('user')
export class User {
  @Column('int', { primary: true, name: 'idUser' })
  @PrimaryGeneratedColumn()
  idUser: number;

  @Column('varchar', { name: 'LastName', length: 45 })
  lastName: string;

  @Column('varchar', { name: 'FirstName', length: 45 })
  firstName: string;

  @Column('varchar', { name: 'Email', length: 45 })
  email: string;

  @Column({ type: 'enum', enum: UserRole, default: UserRole.User })
  role: UserRole;

  @Column({ default: false })
  isVerified: boolean;

  @Column('varchar', { name: 'Address1', length: 45 })
  address1: string;

  @Column('varchar', { name: 'Address2', length: 45, nullable: true })
  address2: string | null;

  @Column('varchar', { name: 'Tel1', length: 45 })
  tel1: string;

  @Column('varchar', { name: 'Tel2', length: 45, nullable: true })
  tel2: string | null;

  @CreateDateColumn()
  createAt: Date;

  @CreateDateColumn()
  updateAt: Date;

  @CreateDateColumn()
  deleteAt: Date;

  @Column({ nullable: true })
  userImage: string;
}
