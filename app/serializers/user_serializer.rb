class UserSerializer
  def initialize(user)
    @user = user
  end

  def self.render(resource)
    if resource.is_a?(Enumerable)
      resource.map { |user| new(user).to_json }
    else
      new(resource).to_json
    end
  end

  def to_json
    {
      id: @user.id,
      name: @user.name,
      email: @user.email,
      bio: @user.bio,
      avatar_url: @user.avatar_url
    }
  end
end
