# TH02 — Ứng dụng danh sách khóa học (REST API)

- **Expo Snack:** https://snack.expo.dev/@a-chien/th02
- **API nguồn:** `https://jsonplaceholder.typicode.com/posts?_limit=12`

## Trạng thái & Tính năng
- `loading`: Hiển thị `ActivityIndicator` khi đang gọi API.
- `success`: Hiển thị danh sách khóa học (`FlatList`), tìm kiếm theo từ khóa và lọc theo cấp độ (`Tất cả`, `Cơ bản`, `Trung cấp`, `Nâng cao`).
- `error`: Hiển thị `ErrorBanner`, nút **Tải lại**, hỗ trợ kéo xuống làm mới (`RefreshControl`) và nút **Giả lập lỗi**.

## Minh họa kết quả
- Bình thường: `docs/normal.png`
- Lỗi / mất mạng: `docs/error.png`
