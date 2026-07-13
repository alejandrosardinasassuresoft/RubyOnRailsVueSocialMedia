class Api::V1::PostsController < Api::BaseController
  before_action :set_post, only: [ :show, :update, :destroy ]

  def index
    posts = Post.includes(:user).recent
    serialized = PostSerializer.render(posts)

    render json: serialized, status: :ok
  end

  def show
    serialized = PostSerializer.render(posts)
    render json: serialized.as_json, status: :ok
  end

  def create
    post = Post.create!(post_params)

    render json: post, status: :created
  end

  def update
    @post.update!(post_params)

    render json: @post, status: :ok
  end

  def destroy
    @post.destroy

    head :no_content
  end

  private

  def set_post
    @post = Post.find(params[:id])
  end

  def post_params
    params.require(:post).permit(
      :title,
      :body,
      :user_id
    )
  end
end
