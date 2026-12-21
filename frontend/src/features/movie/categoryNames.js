// API trả thứ tự ngẫu nhiên
export function categoryNames(movie, limit) {
  return movie.categories
    .map((category) => category.name)
    .sort((a, b) => a.localeCompare(b, 'vi'))
    .slice(0, limit)
    .join(', ')
}
