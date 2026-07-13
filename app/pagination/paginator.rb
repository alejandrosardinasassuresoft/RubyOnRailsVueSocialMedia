class Paginator
  DEFAULT_PER_PAGE = 5
  MAX_PER_PAGE = 20

  def initialize (relation:, page: 1, per_page: DEFAULT_PER_PAGE)
    @relation = relation
    @page = page.to_i
    @per_page = per_page.to_i
  end

  def records
    @relation
      .offset(offset)
      .limit(per_page)
  end

  def metadata
    {
      page: current_page,
      per_page: per_page,
      total_records: total_records,
      total_pages: total_pages,
      has_next_page: has_next_page?,
      has_previous_page: has_previous_page?
    }
  end

  private
  def current_page
    @page < 1 ? 1 : @page
  end

  def per_page
    return DEFAULT_PER_PAGE if @per_page <= 0

    [ @per_page, MAX_PER_PAGE ].min
  end

  def offset
    (current_page - 1) * per_page
  end

  def total_records
    @total_records ||= @relation.count
  end

  def total_pages
    (total_records.to_f / per_page).ceil
  end

  def has_previous_page?
    current_page > 1
  end

  def has_next_page?
    current_page < total_pages
  end
end
