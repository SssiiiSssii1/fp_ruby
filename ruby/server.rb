require "grpc"
require "dotenv/load"

require_relative "lib/file_processor_server"
require_relative "lib/job_repository"
require_relative "lib/processor"
require_relative "lib/worker"

repository = JobRepository.new
processor = Processor.new(repository)
worker = Worker.new(processor)

server = GRPC::RpcServer.new

server.add_http2_port(
  "0.0.0.0:#{ENV.fetch("GRPC_PORT")}",
  :this_port_is_insecure
)

server.handle(
  FileProcessorServer.new(worker, repository)
)

trap("INT") do
  worker.shutdown
  server.stop
end

trap("TERM") do
  worker.shutdown
  server.stop
end

puts "Ruby gRPC server running on :#{ENV.fetch("GRPC_PORT")}"

server.run_till_terminated