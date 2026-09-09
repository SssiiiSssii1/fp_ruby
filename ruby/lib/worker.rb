require "thread"

class Worker
  def initialize(processor)
    @processor = processor
    @queue = Queue.new
    @running = true

    @thread = Thread.new do
      while @running
        job = @queue.pop
        break unless job

        puts "Worker processing job #{job[:job_id]}"

        @processor.process(
          job[:job_id],
          job[:file_name]
        )
      end
    end
  end

  def push(job_id, file_name)
    puts "Worker received job #{job_id}"

    @queue << {
      job_id: job_id,
      file_name: file_name
    }
  end

  def shutdown
    @running = false
    @queue << nil
    @thread.join
  end
end