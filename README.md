# Atmos Weather

Ứng dụng web theo dõi thời tiết thuần Frontend, giao diện tiếng Việt theo phong cách dark glassmorphism. Dữ liệu lấy từ [Open-Meteo](https://open-meteo.com/) (không cần API key).

## Tính năng chính

- Tự động định vị khi mở web; mặc định **TP. Hồ Chí Minh** nếu bị từ chối hoặc lỗi.
- Tìm kiếm thành phố có gợi ý, lưu danh sách yêu thích vào `localStorage`.
- Chuyển nhanh đơn vị °C / °F (được ghi nhớ).
- Thời tiết hiện tại kèm video theo thời tiết và buổi trong ngày.
- Dự báo 24 giờ (biểu đồ nhiệt độ) và 7 ngày tới.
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
cp .env.example .env    # Windows PowerShell: Copy-Item .env.example .env
npm run dev
```

Mở địa chỉ Vite in ra (mặc định `http://localhost:5173`).

### Cấu hình `.env`

| Biến | Giá trị mặc định |
| --- | --- |
| `VITE_WEATHER_API_URL` | `https://api.open-meteo.com/v1` |
| `VITE_GEOCODING_API_URL` | `https://geocoding-api.open-meteo.com/v1` |
| `VITE_REVERSE_GEOCODING_API_URL` | `https://api.bigdatacloud.net/data` |

Để hiển thị tên địa điểm, tọa độ của người dùng được gửi tới [BigDataCloud](https://www.bigdatacloud.com/) (API miễn phí, chỉ dùng cho vị trí hiện tại của thiết bị lấy từ trình duyệt).

- Khởi động lại `npm run dev` sau khi sửa `.env`.
- `.env` đã nằm trong `.gitignore`. Biến `VITE_*` vẫn hiển thị trong mã phía trình duyệt, vì vậy không đặt khóa bí mật ở đây.

### Lệnh khác

```bash
npm run build     # Build production vào thư mục dist/
npm run preview   # Xem thử bản build
npm run lint      # Kiểm tra mã nguồn
```

## Deploy lên Vercel

1. Đẩy mã nguồn lên GitHub và import repository vào Vercel.
2. Trong **Settings → Environment Variables**, thêm ba biến ở bảng trên (bắt buộc, vì `.env` không được đẩy lên Git).
3. Deploy. Nếu thêm biến sau lần deploy đầu, hãy **Redeploy** để có hiệu lực.

Cấu hình build và cache đã có sẵn trong `vercel.json`.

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

Bên trong một chức năng (chỉ tạo folder khi cần):

| Thành phần | Nội dung |
| --- | --- |
| `components/` | Giao diện |
| `styles/` | CSS |
| `hooks/` | State và logic React |
| `utils/` | Hàm xử lý thuần |
| `services/` | Gọi API |
| `index.js` | Những gì chức năng cho bên ngoài sử dụng |

Quy ước:

- Bên ngoài chỉ import qua `index.js`, ví dụ `import { SearchBar } from '@/features/search'`.
- Các chức năng không import lẫn nhau; `dashboard` là nơi ghép chúng lại. Phần dùng chung đặt trong `shared/`.
- `@` là alias của `src/` (khai báo trong `vite.config.js` và `jsconfig.json`).
- Icon thời tiết là ảnh pixel trong `src/assets/icons` (khai báo ở `shared/utils/weatherIconSources.js`); icon giao diện lấy từ [lucide-react](https://lucide.dev/icons/).
