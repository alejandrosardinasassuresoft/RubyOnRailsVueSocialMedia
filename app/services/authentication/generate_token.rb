class Authentication::GenerateToken
  def inistialize(user:)
    @user = user
  end

  def call
    JWT.encode(payload, secret_key, "HS256")
  end

  private
  attr_reader :user

  def payload
    {
      user_id: @user.id,
      exp: 24.hours.from_now.to_i
    }
  end

  def secret_key
    Rails.application.secret_key_base
  end
end
