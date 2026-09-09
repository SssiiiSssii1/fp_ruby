import { Args, Mutation, Query, Resolver } from '@nestjs/graphql';
import { CreateJobInput } from './dtos/create.dto.js';
import { JobType } from './dtos/job.type.js';
import { JobsService } from './jobs.service.js';
import { GrpcService } from '../gprc/gprc.service.js';
import { JobStatus } from './entities/jobs.entity.js';

@Resolver(() => JobType)
export class JobsResolver {
    constructor(
        private readonly jobs: JobsService,
        private readonly grpc: GrpcService,
    ) { }

    @Mutation(() => JobType)
    async createJob(@Args('input') input: CreateJobInput) {
        const job = await this.jobs.create(input);

        try {
            await this.grpc.createJob({
                jobId: String(job.id),
                fileName: job.fileName,
            });
        } catch {
            await this.jobs.updateStatus(job.id, JobStatus.FAILED);
        }

        return this.jobs.findOne(job.id);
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