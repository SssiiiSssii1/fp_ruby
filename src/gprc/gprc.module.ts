import { Module } from '@nestjs/common';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { join } from 'path';
import { GrpcService } from './gprc.service.js';

@Module({
    imports: [
        ClientsModule.register([
            {
                name: 'FILE_PROCESSOR',
                transport: Transport.GRPC,
                options: {
                    package: 'fileprocessor',
                    protoPath: join(process.cwd(), 'proto/file_processor.proto'),
                    url: process.env.RUBY_GRPC_URL,
                },
            },
        ]),
    ],
    providers: [GrpcService],
    exports: [GrpcService],
})
export class GrpcModule { }