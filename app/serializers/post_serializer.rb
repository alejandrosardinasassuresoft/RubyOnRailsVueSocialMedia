class PostSerializer
  def initialize(post)
    @post = post
  end

  def self.render(resource)
    if resource.is_a?(Enumerable)
      resource.map { |post| new(post).as_json }
    else
      new(resource).as_json
    end
  end

  def as_json
    {
      id: @post.id,
      title: @post.title,
      body: @post.body,
      user: UserMinimumSerializer.render(@post.user)
    }
  end
end
