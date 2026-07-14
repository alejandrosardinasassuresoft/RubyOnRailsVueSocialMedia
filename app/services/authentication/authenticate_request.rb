module Authentication
  class AuthenticateRequest
    def initialize(request:)
      @request = request
    end

    def call
      return nil unless token

      payload = Authentication::DecodeToken.new(token: token).call

      return nil unless payload

      User.find_by(id: payload["user_id"])
    end

    private
    attr_reader :request

    def token
      authorization = request.headers["Authorization"]

      return nil if authorization.blank?

      authorization.split(" ").last
    end
  end
end
