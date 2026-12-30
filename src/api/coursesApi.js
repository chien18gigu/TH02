const API_URL = 'https://jsonplaceholder.typicode.com/posts?_limit=12';

const LEVELS = ['Cơ bản', 'Trung cấp', 'Nâng cao'];
const INSTRUCTORS = [
  'ThS. Nguyễn Đình Chiểu' ,
  'TS. Trần Thị Ngọc Anh',
  'PGS. Lê Văn Công',
  'ThS. Phạm Minh Duy',
];

export async function fetchCourses({ simulateError = false, timeoutMs = 8000 } = {}) {
  if (simulateError) {
    throw new Error('Đã bật chế độ mô phỏng lỗi API (503 / mất kết nối).');
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const response = await fetch(API_URL, { signal: controller.signal });
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: Không thể tải danh sách khóa học.`);
    }

    const raw = await response.json();
    if (!Array.isArray(raw)) {
      throw new Error('Dữ liệu JSON trả về không đúng định dạng mảng.');
    }

    return raw.map((item, idx) => ({
      id: String(item.id),
      title: item.title,
      summary: item.body,
      level: LEVELS[idx % LEVELS.length],
      instructor: INSTRUCTORS[idx % INSTRUCTORS.length],
      credits: (idx % 3) + 2,
    }));
  } catch (err) {
    if (err?.name === 'AbortError') {
      throw new Error('Hết thời gian chờ phản hồi từ máy chủ (timeout).');
    }
    throw err;
  } finally {
    clearTimeout(timer);
  }
}