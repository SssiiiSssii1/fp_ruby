require "grpc"
require "json"
require_relative "file_processor_services_pb"

class FileProcessorServer < Fileprocessor::FileProcessor::Service
  def initialize(worker, repository)
    @worker = worker
    @repository = repository
  end

  def create_job(request, _call)
    puts({
      service: "ruby-processor",
      level: "info",
      message: "job_received",
      job_id: request.job_id
    }.to_json)

    @worker.push(
      request.job_id,
      request.file_name
    )

    Fileprocessor::CreateJobResponse.new(
      job_id: request.job_id,
      status: "PENDING"
    )
  end

  def get_job_status(request, _call)
    job = @repository.find(request.job_id)

    raise GRPC::NotFound unless job

    Fileprocessor::JobStatusResponse.new(
      job_id: job["id"],
      status: job["status"],
      progress: job["progress"].to_i,
      result: job["result"].to_s,
      error: job["error"].to_s
    )
  end
end