# Atmos Weather

Ứng dụng web theo dõi thời tiết thuần Frontend, giao diện tiếng Việt theo phong cách dark glassmorphism. Dữ liệu lấy từ [Open-Meteo](https://open-meteo.com/) (không cần API key).

## Tính năng chính

- Tự động định vị khi mở web; mặc định **TP. Hồ Chí Minh** nếu bị từ chối hoặc lỗi.
- Tìm kiếm thành phố có gợi ý, lưu danh sách yêu thích vào `localStorage`.
- Chuyển nhanh đơn vị °C / °F (được ghi nhớ).
- Thời tiết hiện tại kèm video theo thời tiết và buổi trong ngày (buổi tối đến 22h, sau đó là đêm).
- Video chủ đề ngày lễ theo giờ Việt Nam: Tết Âm lịch (giao thừa đến 9h sáng mùng 1), Trung thu (15/8 âm lịch), Noel (25/12).
- Dự báo 24 giờ (biểu đồ nhiệt độ) và 7 ngày tới.
- Tự cập nhật thời tiết ngầm mỗi 15 phút và khi mở lại tab, không cần tải lại trang.
- Hiển thị tên phường/xã, tỉnh thành của vị trí hiện tại.
- Chế độ sáng / tối (mặc định theo hệ thống, được ghi nhớ).
- Thông số chi tiết: độ ẩm, gió, UV, tầm nhìn, áp suất, mây, lượng mưa, mặt trời mọc/lặn (trên mobile bấm "Xem thêm" để mở).
- Nền đổi theo thời tiết và ngày/đêm; có trạng thái tải và thông báo lỗi.
- Responsive trên Mobile, Tablet và Desktop.

## Công nghệ sử dụng

- React 19 + Vite
- Axios
- lucide-react (icon giao diện), icon thời tiết phong cách pixel
- CSS thuần với CSS Variables

## Cài đặt và chạy local

Yêu cầu: Node.js `20.19+` hoặc `22.12+`.

```bash
npm install
cp .env.example .env
npm run dev
```

## Cấu trúc thư mục

Mỗi chức năng là một folder riêng trong `src/features/`.

```
src/
├── features/
│   ├── dashboard/          # Bố cục trang, ghép các chức năng, đổi nền theo thời tiết
│   ├── weather-data/       # Gọi API và tải dữ liệu dự báo
│   ├── location/           # Định vị, địa điểm mặc định
│   ├── search/             # Tìm kiếm thành phố
│   ├── favorites/          # Thành phố yêu thích
│   ├── temperature-unit/   # Chuyển °C / °F
│   ├── theme-mode/         # Nút chế độ sáng / tối
│   ├── weather-video/      # Video theo thời tiết (file ở src/assets/video)
│   ├── current-weather/    # Thời tiết hiện tại
│   ├── hourly-forecast/    # Dự báo 24 giờ
│   ├── daily-forecast/     # Dự báo 7 ngày
│   └── weather-details/    # Thông số chi tiết
├── shared/                 # Phần được từ hai chức năng trở lên dùng chung
│   ├── components/  hooks/  services/  styles/  utils/
└── main.jsx, App.jsx
```