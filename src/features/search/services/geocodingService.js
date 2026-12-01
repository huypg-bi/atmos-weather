import { geocodingClient } from '@/shared/services/apiClient'
import { createLocation } from '@/shared/utils/location'

/** Tìm thành phố theo tên. Trả về mảng rỗng nếu không có kết quả. */
export async function searchCities(name, { signal } = {}) {
  const { data } = await geocodingClient.get('/search', {
    params: { name, count: 5, language: 'vi' },
    signal,
  })

  // API bỏ hẳn trường `results` khi không tìm thấy địa điểm.
  return (data?.results ?? []).map(createLocation)
}
