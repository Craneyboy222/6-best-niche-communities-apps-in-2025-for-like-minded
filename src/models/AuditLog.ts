import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from 'typeorm';

@Entity('audit_logs')
export class AuditLog {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 255 })
  entity: string;

  @Column('jsonb')
  changes: object;

  @Column({ length: 50 })
  action: string;

  @CreateDateColumn()
  createdAt: Date;
}