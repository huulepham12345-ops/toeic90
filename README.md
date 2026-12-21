# TOEIC 90 – Học mỗi ngày

Ứng dụng web (PWA) tự học TOEIC Listening & Reading trong 90 ngày, chạy hoàn toàn trên trình duyệt, không cần máy chủ hay cơ sở dữ liệu.

## Tính năng

- Lộ trình 90 ngày chia 3 giai đoạn: Nền tảng – Tăng tốc – Luyện đề
- Bài học mỗi ngày: từ vựng, luyện nghe (Web Speech API), ngữ pháp, đọc hiểu
- Quiz trắc nghiệm Part 5 kèm giải thích đáp án
- Flashcards từ vựng, đánh dấu từ đã học
- Thống kê tiến độ, chuỗi ngày học, điểm quiz trung bình
- Cài đặt như app trên điện thoại/máy tính (PWA), hoạt động offline
- Dữ liệu tiến độ được lưu trong `localStorage` của trình duyệt

## Công nghệ

HTML, CSS, JavaScript thuần – không phụ thuộc thư viện ngoài.

## Cấu trúc

```
index.html            Giao diện chính
style.css             Giao diện
app.js                Logic ứng dụng
manifest.webmanifest  Cấu hình PWA
sw.js                 Service Worker (cache offline)
icon.svg              Biểu tượng ứng dụng
```

## Chạy thử trên máy

Mở trực tiếp `index.html` bằng trình duyệt, hoặc chạy một web server tĩnh bất kỳ:

```bash
# Python 3
python -m http.server 8080
# sau đó mở http://localhost:8080
```

## Triển khai với GitHub Pages

1. Vào **Settings → Pages** của repository.
2. Ở mục **Build and deployment**, chọn **Source: Deploy from a branch**.
3. Chọn branch `main` và thư mục `/ (root)`, bấm **Save**.
4. Sau ít phút, ứng dụng sẽ có tại `https://<username>.github.io/<repo-name>/`.

## Cài đặt như ứng dụng (PWA)

- **Android/Chrome:** mở trang web, bấm nút **Cài app** trên thanh tiêu đề hoặc chọn *Thêm vào màn hình chính*.
- **iPhone/Safari:** bấm *Chia sẻ → Thêm vào MH chính*.
- **Máy tính/Chrome/Edge:** bấm biểu tượng cài đặt trên thanh địa chỉ.

## Ghi chú

- Tiến độ học chỉ lưu trên thiết bị/trình duyệt đang dùng.
- Tính năng đọc to sử dụng giọng đọc có sẵn của trình duyệt (Web Speech API).
