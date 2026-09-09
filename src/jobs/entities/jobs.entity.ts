import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn } from 'typeorm';

export enum JobStatus {
    PENDING = 'PENDING',
    PROCESSING = 'PROCESSING',
    COMPLETED = 'COMPLETED',
    FAILED = 'FAILED',
}

@Entity('jobs')
export class Job {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    fileName: string;

    @Column({
        type: 'enum',
        enum: JobStatus,
        default: JobStatus.PENDING,
    })
    status: JobStatus;

    @Column({ default: 0 })
    progress: number;

    @Column({ nullable: true })
    result: string;

    @Column({ nullable: true })
    error: string;

    @CreateDateColumn()
    createdAt: Date;

    @Column({ nullable: true })
    completedAt: Date;
}