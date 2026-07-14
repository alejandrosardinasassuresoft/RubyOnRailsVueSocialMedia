module Api
  class BaseController < ActionController::API
    rescue_from ActiveRecord::RecordNotFound, with: :record_not_found
    rescue_from ActiveRecord::RecordInvalid, with: :unprocessable_entity

    private
    def record_not_found(exception)
      render json: { errors: "#{exception.model} not found" }, status: :not_found
    end

    def unprocessable_entity(exception)
      render json: { errors: exception.record.errors.full_messages }, status: :unprocessable_entity
    end

    def current_user
      @current_user ||= Authentication::AuthenticateRequest.new(request: request).call
    end

    def authenticate!
      return if current_user

      render json: {
        error: "Unauthorized"
      }, status: :unauthorized
    end
  end
end
