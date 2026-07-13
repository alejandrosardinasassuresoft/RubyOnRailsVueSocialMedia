class FeedQuery
  def initialize(user: nil, search: nil)
    @user = user
    @search = search
  end

  def call
    scope
  end

  private

  def scope
    relation = Post
      # .where(user: @user.following)
      .with_author
      .recent

    relation = relation.by_user(@user.id) if @user.present?
    relation = relation.search(@search) if @search.present?

    relation
  end
end
