require "json"

class Processor
  def initialize(repository)
    @repository = repository
  end

  def process(job_id, file_name)
    @repository.update(
      job_id,
      status: "PROCESSING",
      progress: 10
    )

    unless File.file?(file_name)
      raise "File not found: #{file_name}"
    end

    @repository.update(
      job_id,
      status: "PROCESSING",
      progress: 50
    )

    result = {
      file_name: file_name,
      size: File.size(file_name),
      extension: File.extname(file_name)
    }.to_json

    @repository.update(
      job_id,
      status: "COMPLETED",
      progress: 100,
      result: result
    )
  rescue => e
    @repository.update(
      job_id,
      status: "FAILED",
      progress: 0,
      error: e.message
    )
  end
end