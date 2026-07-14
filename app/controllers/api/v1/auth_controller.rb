class Api::V1::AuthController < Api::BaseController
  before_action :authenticate!, only: [ :me ]

  def register
    user = User.new(register_params)

    if user.save
      render json: UserSerializer.render(user), status: :created
    end
  end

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

  def me
    render json: UserSerializer.render(current_user)
  end

  private
  def register_params
    params.require(:user).permit(:name, :email, :password, :password_confirmation)
  end
end
