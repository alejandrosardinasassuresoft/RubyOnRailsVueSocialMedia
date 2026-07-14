module Api
  module V1
    class UsersController < Api::BaseController
      before_action :set_user, only: [ :show, :update, :destroy ]
      before_action :authenticate!, only: [
        :create,
        :update,
        :destroy
      ]

      def index
        users = User.all
        serialized = UserSerializer.render(users)
        render json: { data: serialized }, status: :ok
      end

      def show
        serialized = UserSerializer.render(@user)
        render json: { data: serialized }, status: :ok
      end

      def create
        user = User.new(user_params)

        if user.save
          render json: { data: user }, status: :created
        else
          render json: { errors: user.errors.full_messages }, status: :unprocessable_entity
        end
      end

      def update
        if @user.update(user_params)
          render json: { data: @user }, status: :ok
        else
          render json: { errors: @user.errors.full_messages }, status: :unprocessable_entity
        end
      end

      def destroy
        @user.destroy

        head :no_content
      end

      private

      def set_user
        @user = User.find(params[:id])
      end

      def user_params
        params.require(:user).permit(:name, :email, :bio, :avatar_url)
      end
    end
  end
end
