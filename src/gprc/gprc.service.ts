import { Inject, Injectable, OnModuleInit } from '@nestjs/common';
import type { ClientGrpc } from '@nestjs/microservices';

interface FileProcessorClient {
    createJob(data: {
        jobId: string;
        fileName: string;
    }): any;

    getJobStatus(data: {
        jobId: string;
    }): any;
}

@Injectable()
export class GrpcService implements OnModuleInit {
    private client: FileProcessorClient;

    constructor(
        @Inject('FILE_PROCESSOR')
        private readonly grpc: ClientGrpc,
    ) { }

    onModuleInit() {
        this.client = this.grpc.getService<FileProcessorClient>('FileProcessor');
    }

    createJob(data: { jobId: string; fileName: string }) {
        return this.client.createJob(data);
    }

    getJobStatus(jobId: string) {
        return this.client.getJobStatus({ jobId });
    }
}