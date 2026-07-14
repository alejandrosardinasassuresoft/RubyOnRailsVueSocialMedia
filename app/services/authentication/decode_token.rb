class Authentication::DecodeToken
  def initialize(token:)
    @token = token
  end

  def call
    decoded_payload.first
  rescue JWT::DecodeError, JWT::ExpiredSignature
      nil
  end

  private
  def decoded_payload
    JWT.decode(@token, secret_key, true, algorithm: "HS256")
  end

  def secret_key
    Rails.application.secret_key_base
  end
end
