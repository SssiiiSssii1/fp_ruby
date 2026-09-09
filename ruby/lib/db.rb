require "pg"
require "dotenv/load"

module DB
  def self.connection
    PG.connect(
      host: ENV.fetch("DB_HOST"),
      port: ENV.fetch("DB_PORT"),
      user: ENV.fetch("DB_USER"),
      password: ENV.fetch("DB_PASSWORD"),
      dbname: ENV.fetch("DB_NAME")
    )
  end
end