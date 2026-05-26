# Teacher Management MERN

Final test Web Fullstack: hệ thống quản lý thông tin giáo viên bằng MERN Stack.

## Chức Năng

- Danh sách giáo viên có phân trang.
- Tạo giáo viên mới, tự sinh mã GV 10 chữ số, email không trùng.
- Upload avatar giáo viên và lưu base64.
- Xem chi tiết giáo viên.
- Danh sách vị trí công tác.
- Tạo vị trí công tác, mã vị trí không trùng.
- Import dữ liệu mẫu từ `khoatranpc/WEB.git` branch `mock-data-fullstack`.

## API

- `GET /teachers?page=1&limit=10`
- `POST /teachers`
- `GET /teacher-positions`
- `POST /teacher-positions`

## Công Nghệ

- Backend: Node.js, ExpressJS, MongoDB, Mongoose.
- Frontend: ReactJS, Vite, Axios, lucide-react.

## Chạy Dự Án

Backend:

```bash
cd Backend
npm install
copy .env.example .env
npm run dev
```

Frontend:

```bash
cd Frontend
npm install
npm run dev
```

Link:

- Frontend: http://localhost:5173
- Backend: http://localhost:5000

## Import Dữ Liệu Mẫu

Các file mẫu nằm trong `Backend/src/data`.

```bash
cd Backend
npm run import:mock
```

Lệnh này import `users`, `teachers`, `teacherpositions` vào MongoDB.

## .env Backend

```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/web95_final_test
CLIENT_URL=http://localhost:5173
```

## Demo Nộp Bài

Khi quay video demo:

- Mở danh sách giáo viên.
- Test phân trang.
- Tạo giáo viên mới.
- Xem chi tiết giáo viên.
- Mở danh sách vị trí công tác.
- Tạo vị trí công tác mới.
- Gọi thử API backend.

