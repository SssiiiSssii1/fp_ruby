require_relative "db"

class JobRepository
  def find(id)
    db = DB.connection
    result = db.exec_params("SELECT * FROM jobs WHERE id = $1", [id])
    db.close
    result.first
  end

  def update(id, status:, progress:, result: nil, error: nil)
    db = DB.connection

    completed_at = %w[COMPLETED FAILED].include?(status)

    db.exec_params(
      <<~SQL,
        UPDATE jobs
        SET status = $1,
            progress = $2,
            result = $3,
            error = $4,
            completed_at = CASE WHEN $6 THEN NOW() ELSE NULL END
        WHERE id = $5
      SQL
      [status, progress, result, error, id, completed_at]
    )

    db.close
  end
end