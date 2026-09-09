import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateJobInput } from './dtos/create.dto.js';
import { Job, JobStatus } from './entities/jobs.entity.js'

@Injectable()
export class JobsService {
    constructor(
        @InjectRepository(Job)
        private readonly repo: Repository<Job>,
    ) { }

    create(input: CreateJobInput) {
        const job = this.repo.create({
            fileName: input.fileName,
            status: JobStatus.PENDING,
        });

        return this.repo.save(job);
    }

    findOne(id: number) {
        return this.repo.findOneBy({ id });
    }

    findAll() {
        return this.repo.find({
            order: { createdAt: 'DESC' },
        });
    }

    async updateStatus(id: number, status: JobStatus) {
        await this.repo.update(id, { status });
    }
}