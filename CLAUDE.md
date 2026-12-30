# Hướng dẫn cho Claude khi cập nhật website Hẹn Ước 20

- Web tĩnh, không build. Nhánh `main` là bản đang chạy trên GitHub Pages: cho người dùng xem trước và đồng ý rồi mới đẩy lên `main`.
- Luôn dùng đường dẫn tương đối (`assets/...`), không bắt đầu bằng `/`.
- Dữ liệu: `sheets-adapter.js` gọi Google Apps Script. 6 tab: LoiChuc, HaiLaThu, TimBan, BinhLuan (chờ duyệt), CayHenUoc và BanDo (hiện ngay). Không đổi địa chỉ `/exec`.
- Ảnh album lớp: thêm file `assets/album-<lop>-NN.jpg` và một dòng trong `classAlbumPhotos` ở `community.js`.
- Nhạc nền: file `assets/nhac-nen.mp3` (đổi bài thì thay file này); giây bắt đầu là `MUSIC_START` trong `reunion.js`. Ảnh ngày 14/11: `reunion.js`. Tin tức: `news.js` (tin mới đặt đầu mảng, `"pinned": true` để ghim; 5 tin đầu là ô ảnh, từ tin thứ 6 là danh sách, hiện 3 dòng rồi cuộn). Lịch trình, hoạt động: `app.js`. Đồng hồ đếm ngược, cây hẹn ước: `promise-tree.js`.
- Bản đồ kết nối: `connect-map*.js/css`. Số liệu thống kê theo nơi ở nằm trong `connect-map-base.js`; danh sách tên ban đầu nằm trong tab BanDo (id bắt đầu bằng `bd-`), không đưa vào kho này. Luôn giữ hình quần đảo Hoàng Sa, Trường Sa và dòng ghi chú dưới bản đồ.
- Khi sửa file JS/CSS, kiểm tra cả máy tính và điện thoại.
- Kho này công khai: không đưa mật khẩu, khóa, danh sách liên hệ hay dữ liệu cá nhân vào đây.
