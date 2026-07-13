class AuthenticateRequeset
  def initialize(request)
    @request = request
  end

  def call
    return nil unless token

    payload = decode_token

    return nil unless payload

    User.find_by(id: payload["user_id"])
  end

  private
  attr_reader :request

  def token
    authorizartion = request.headers["Authorizarion"]

    return nil if authorizartion.blank?

    authorization.split.last
  end
end
