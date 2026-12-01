import { ApiConfigError } from './apiClient'

/** Chuyển lỗi kỹ thuật thành thông báo thân thiện bằng tiếng Việt. */
export function getErrorMessage(error) {
  if (error instanceof ApiConfigError) {
    return `Ứng dụng chưa được cấu hình đúng. ${error.message}.`
  }

  if (typeof navigator !== 'undefined' && navigator.onLine === false) {
    return 'Bạn đang ngoại tuyến. Hãy kiểm tra kết nối mạng rồi thử lại.'
  }

  if (error?.code === 'ECONNABORTED' || error?.code === 'ETIMEDOUT') {
    return 'Máy chủ phản hồi quá lâu. Vui lòng thử lại.'
  }

  if (error?.response?.status === 429) {
    return 'Có quá nhiều yêu cầu. Vui lòng đợi một lát rồi thử lại.'
  }

  if (error?.request && !error.response) {
    return 'Không thể kết nối tới máy chủ. Hãy kiểm tra kết nối mạng.'
  }

  return 'Dịch vụ thời tiết đang gặp sự cố. Vui lòng thử lại sau.'
}
