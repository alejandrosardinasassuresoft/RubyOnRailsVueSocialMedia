class Post < ApplicationRecord
  belongs_to :user

  validates :title, presence: true
  validates :body, presence: true

  scope :recent, -> { order(created_at: :desc) }
  scope :with_author, -> { includes(:user) }
  scope :by_user, ->(user) { where(user: user) }
  scope :feed, -> { includes(:user).order(created_at: :desc) }
  scope :search, ->(term) {
    where(
      "title LIKE :term OR body LIKE :term",
      term: "%#{sanitize_sql_like(term)}%"
    )
  }
end
