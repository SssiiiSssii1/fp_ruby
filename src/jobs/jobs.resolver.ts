import { Args, Mutation, Query, Resolver } from '@nestjs/graphql';
import { CreateJobInput } from './dtos/create.dto.js';
import { JobType } from './dtos/job.type.js';
import { JobsService } from './jobs.service.js';
import { GrpcService } from '../gprc/gprc.service.js';

@Resolver(() => JobType)
export class JobsResolver {
    constructor(
        private readonly jobs: JobsService,
        private readonly grpc: GrpcService,
    ) { }

    @Mutation(() => JobType)
    async createJob(@Args('input') input: CreateJobInput) {
        const job = await this.jobs.create(input);

        await this.grpc.createJob({
            jobId: String(job.id),
            fileName: job.fileName,
        });

        return job;
    }

    @Query(() => JobType)
    getJob(@Args('id') id: string) {
        return this.jobs.findOne(Number(id));
    }

    @Query(() => [JobType])
    getJobs() {
        return this.jobs.findAll();
    }
}