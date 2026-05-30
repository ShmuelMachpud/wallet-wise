import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';

export enum WalletType {
  CASH = 'cash',      // מזומן
  BANK = 'bank',      // חשבון בנק
}

@Entity('wallets')
export class Wallet {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column()
  userId!: string;

  @Column()
  name!: string;

  @Column({
    type: 'enum',
    enum: WalletType,
  })
  type!: WalletType;

  @Column({ type: 'decimal', precision: 10, scale: 2, default: 0 })
  currentBalance!: number;

  @Column({ length: 3, default: 'ILS' })
  currency!: string;

  @Column({ nullable: true })
  color?: string;

  @Column({ nullable: true })
  icon?: string;

  @CreateDateColumn()
  createdAt!: Date;

  @UpdateDateColumn()
  updatedAt!: Date;
}