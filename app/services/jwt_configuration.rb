module Authentication
  class JwtConfiguration
    def self.secret_key
      Rails.application.secret_key_base
    end

    def self.algoritm
      "HS256"
    end
  end
end
