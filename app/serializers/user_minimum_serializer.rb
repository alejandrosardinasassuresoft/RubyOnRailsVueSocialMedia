class UserMinimumSerializer
  def initialize(user)
    @user = user
  end

  def self.render(resource)
    if resource.is_a?(Enumerable)
      resource.map { |user| new(user).as_json }
    else
      new(resource).as_json
    end
  end

  def as_json
    {
      id: @user.id,
      name: @user.name
    }
  end
end
