class Api::V1::FeedController < Api::BaseController
  before_action :authenticate!

  def index
    # posts = FeedQuery.new(current_user).call
    relation = FeedQuery.new(search: params[:search]).call
    paginator = Paginator.new(
      relation: relation,
      page: params[:page],
      per_page: params[:per_page]
    )

    render json: {
      data: PostSerializer.render(paginator.records),
      pagination: paginator.metadata
    }, status: :ok
  end
end
