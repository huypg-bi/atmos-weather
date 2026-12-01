/**
 * Lấy tên chi tiết nhất (phường/xã) làm tên chính,
 * các cấp lớn hơn (thành phố, tỉnh) làm dòng phụ.
 */
export function toPlaceName({ locality, city, principalSubdivision, countryName } = {}) {
  const names = [locality, city, principalSubdivision].filter(Boolean)
  const [name, ...parents] = [...new Set(names)]
  if (!name) return null

  return { name, admin1: parents.join(', '), country: countryName ?? '' }
}
