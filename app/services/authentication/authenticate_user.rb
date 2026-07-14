class Authentication::AuthenticateUser
  def initialize(email:, password:)
    @email = email
    @password = password
  end

  def call
    # user = User.find_by(email: email)

    return nil unless user

    return nil unless user.authenticate(password)

    Authentication::GenerateToken.new(user: user).call
  end

  private

  attr_reader :email, :password

  def user
    @user ||= User.find_by(email: email)
  end
end
