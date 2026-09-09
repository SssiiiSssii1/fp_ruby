import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Job } from './entities/jobs.entity.js';
import { GrpcModule } from '../gprc/gprc.module.js';
import { JobsResolver } from './jobs.resolver.js';
import { JobsService } from './jobs.service.js';

@Module({
    imports: [
        TypeOrmModule.forFeature([Job]),
        GrpcModule,
    ],
    providers: [JobsResolver, JobsService],
    exports: [JobsService],
})
export class JobsModule { }