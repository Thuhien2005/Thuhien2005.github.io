WEBSITE THIỆP MỜI TỐT NGHIỆP — TRẦN THỊ THU HIỀN (UTH 2026)
===========================================================

1. TÍNH NĂNG CHÍNH
- Giao diện pastel Xanh dương nhạt + Vàng bơ sang trọng, tối ưu chuẩn cho điện thoại (iPhone, Android), máy tính bảng và máy tính.
- Phong bì mở thiệp cá nhân hóa theo tên từng khách mời (?to=Tên+Khách+Mời).
- Công cụ tạo hàng loạt link mời + tin nhắn gửi Zalo/Messenger tại file: tao-link-moi.html
- Đồng hồ đếm ngược trực tiếp đến 16:00 ngày 27/12/2026 & nút "Lưu vào Lịch" (.ics).
- Bản đồ tương tác + đường dẫn Google Maps chính xác đến Sân Trường CS1 - UTH.
- Album ảnh nhiều giai đoạn (Pre-Graduation, Ngày đi học, Kỷ niệm thanh xuân, Lễ tốt nghiệp), hỗ trợ thêm hàng chục ảnh, có trình xem phóng to toàn màn hình (Lightbox) hỗ trợ vuốt tay trên điện thoại.
- Sổ lưu niệm gửi lời chúc + xác nhận tham dự (RSVP) + lưu trữ tập trung miễn phí qua Google Sheets.

2. CHẠY THỬ TRÊN MÁY
- Mở file index.html bằng trình duyệt (Chrome, Edge, Safari...).
- Thử cá nhân hóa tên khách mời bằng cách thêm ?to=Minh%20Anh vào cuối địa chỉ.
- Mở tao-link-moi.html để tạo nhanh link cho từng người.

3. THÊM ẢNH THẬT CỦA HIỀN (HỖ TRỢ NHIỀU ẢNH)
- Tạo thư mục tên là `images` trong cùng thư mục chứa `index.html`.
- Chép tất cả ảnh của Hiền vào thư mục `images/` (ví dụ: pre-01.jpg, pre-02.jpg, campus-01.jpg...).
- Mở file `config.js`, tìm mục `PHOTOS: [...]`.
- Điền đường dẫn vào trường `src` của từng ảnh, ví dụ:
    src: "images/pre-01.jpg",
- Muốn thêm 20, 50 hay 100 ảnh: chỉ cần copy thêm khối `{ id: "...", stage: "pre", src: "images/...", title: "...", caption: "...", date: "...", aspect: "portrait", palette: "sky" }` vào mảng `PHOTOS`.
- Muốn thay ảnh chân dung ở mục "01 / NHÂN VẬT CHÍNH": mở `index.html`, tìm `id="portraitFrame"` và thay phần `<div class="portrait-art">...</div>` bằng `<img src="images/avatar.jpg" alt="Trần Thị Thu Hiền">`.
- Mẹo: Nén ảnh trước khi upload (dưới 400KB/ảnh, chiều rộng ~1200px) để khách mở trên 4G cực nhanh.

4. ĐƯA WEBSITE LÊN MẠNG MIỄN PHÍ (GITHUB PAGES)
- Tạo tài khoản miễn phí tại https://github.com/
- Tạo repository mới (Public), ví dụ: `graduation-thuhien`
- Upload toàn bộ các file: `index.html`, `style.css`, `app.js`, `config.js`, `tao-link-moi.html` và thư mục `images/`.
- Vào Settings > Pages > Build and deployment > Branch: `main`, Folder: `/(root)` > Save.
- Đợi ~1 phút sẽ có link dạng: https://TEN-GITHUB.github.io/graduation-thuhien/
- Mở https://TEN-GITHUB.github.io/graduation-thuhien/tao-link-moi.html để tạo link mời riêng cho từng người và gửi qua Zalo/Messenger!

5. LƯU LỜI CHÚC TẬP TRUNG MIỄN PHÍ BẰNG GOOGLE SHEETS + APPS SCRIPT
A. Tạo một Google Sheet mới, đặt tên: "Lời chúc tốt nghiệp - Thu Hiền".
B. Trên menu chọn Extensions (Tiện ích mở rộng) > Apps Script.
C. Xóa hết code mặc định, dán toàn bộ nội dung file `Code.gs` vào và bấm Lưu (Ctrl+S).
D. Chọn Deploy (Triển khai) > New deployment (Tùy chọn triển khai mới) > Chọn loại Web app (Ứng dụng web).
   - Execute as (Thực thi dưới dạng): Me (Tôi)
   - Who has access (Người có quyền truy cập): Anyone (Bất kỳ ai)
   - Nhấn Deploy và cấp quyền Google yêu cầu.
E. Copy "Web app URL" (có dạng https://script.google.com/macros/s/.../exec).
F. Mở file `config.js`, dán URL vào dòng `API_URL: "https://script.google.com/macros/s/.../exec"`.
G. Upload lại `config.js` lên GitHub Pages. Từ lúc này mọi lời chúc của khách đều tự động lưu vào Google Sheet và hiện trên website cho mọi người cùng xem!
