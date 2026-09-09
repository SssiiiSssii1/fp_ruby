import { Field, Int, ObjectType } from '@nestjs/graphql';
import { JobStatus } from '../entities/jobs.entity.js';

@ObjectType()
export class JobType {
    @Field(() => Int)
    id: number;

    @Field()
    fileName: string;

    @Field()
    status: JobStatus;

    @Field(() => Int)
    progress: number;

    @Field({ nullable: true })
    result?: string;

    @Field({ nullable: true })
    error?: string;

    @Field()
    createdAt: Date;

    @Field({ nullable: true })
    completedAt?: Date;
}