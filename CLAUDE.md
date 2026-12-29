# Hướng dẫn cho Claude khi cập nhật website Hẹn Ước 20

- Web tĩnh, không build. Nhánh `main` là bản đang chạy trên GitHub Pages: cho người dùng xem trước và đồng ý rồi mới đẩy lên `main`.
- Luôn dùng đường dẫn tương đối (`assets/...`), không bắt đầu bằng `/`, vì web nằm trong thư mục con `/hen-uoc-20/`.
- Dữ liệu: `sheets-adapter.js` gọi Google Apps Script. 5 tab: LoiChuc, HaiLaThu, TimBan, BinhLuan (chờ duyệt) và CayHenUoc (hiện ngay). Không đổi địa chỉ `/exec`.
- Ảnh album lớp: thêm file `assets/album-<lop>-NN.jpg` và một dòng trong `classAlbumPhotos` ở `community.js`.
- Nhạc nền: file `assets/nhac-nen.mp3` (đổi bài thì thay file này); giây bắt đầu là `MUSIC_START` trong `reunion.js`. Ảnh ngày 14/11: `reunion.js`. Tin tức: `news.js`. Lịch trình, hoạt động: `app.js`. Đồng hồ đếm ngược, cây hẹn ước: `promise-tree.js`.
- Khi sửa file JS/CSS, kiểm tra cả máy tính và điện thoại.
- Kho này công khai: không đưa mật khẩu, khóa, danh sách liên hệ hay dữ liệu cá nhân vào đây.
