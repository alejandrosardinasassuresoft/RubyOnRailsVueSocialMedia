class Api::V1::AuthController < Api::BaseController
  def login
    token = Authentication::AuthenticateUser.new(
      email: params[:email],
      password: params[:password]
    ).call

    if token
      render json: { token: token }
    else
      render json: { error: "Invalid credentials" }, status: :unauthorized
    end
  end
end
