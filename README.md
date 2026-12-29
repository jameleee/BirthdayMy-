# Christmas 2026 — Unified Web

Một website, một engine, một bộ dữ liệu 3D. Không cần build, npm hay Python để chạy website. Python chỉ là source tham khảo được nhúng trong pane ASCII.

## Đổi phiên bản

Mở `settings.js`, sửa duy nhất dòng `const VIEW_MODE = 'LOVE';` thành `ASCII`, `CINEMATIC`, `LOVE` hoặc `GESTURE`. Lưu và tải lại `index.html`. Giá trị không hợp lệ sẽ báo lỗi rõ ràng. Mặc định LOVE trong bản polished v3.

- ASCII: ký tự ASCII, tùy chọn hiển thị source Python (`ASCII.SHOW_SOURCE_BY_DEFAULT`).
- CINEMATIC: WebGL point sprites, tuyết, đèn, sao; fallback Canvas 2D nếu WebGL không khả dụng.
- LOVE: ảnh và lời nhắn bí mật; đặt ảnh vào `assets/photos/`, khai báo tối đa 4 đường dẫn tương đối trong `LOVE.PHOTOS`. Sửa lời chúc tại `VIEWS.LOVE.greeting`, lời nhắn tại `LOVE.GIFT_MESSAGE`. Ảnh/lời chúc chỉnh bằng UI chỉ tồn tại trong phiên. Không đưa ảnh riêng tư lên repo public.
- GESTURE: tùy chọn camera MediaPipe; cần HTTPS hoặc localhost, mạng để tải model và quyền camera. Không tự bật camera.

Có thể chỉnh tiêu đề, lời chúc từng view, nhạc (nút bật/tắt nhạc) trong settings.js. Timeline gốc 20 giây giữ nguyên, sau đó cây tiếp tục xoay. Nhạc chime tạo tại trình duyệt, không nhúng bài Last Christmas. Dữ liệu 79.062 điểm từ source Python đã cung cấp, giữ credit gốc; kiểm tra quyền sử dụng trước khi công khai.

## Chạy local

Mở `index.html` bằng Chrome/Safari mới, hoặc chạy `python -m http.server 8000` trong thư mục repo rồi truy cập `http://localhost:8000`. Camera nên dùng localhost. Cần trình duyệt hỗ trợ DecompressionStream.

## Deploy GitHub Pages

1. Tạo hoặc dùng repository hiện có. Đưa **nội dung** thư mục này vào root branch `main`; nếu nâng cấp repo cũ, xóa 4 HTML phiên bản riêng đã lỗi thời.
2. Settings > Pages > Deploy from a branch > main / (root) > Save.
3. Chỉ dùng URL chính của repo. Muốn đổi view, sửa settings.js, commit/push rồi đợi Pages cập nhật. Không cần đổi URL.

## Cấu trúc

- index.html: layout dùng chung
- settings.js: tất cả cấu hình người dùng
- app.js: render, animation, audio, love, gesture
- styles.css: CSS chung
- assets/scene-data.js: dữ liệu mô hình nén dùng chung
- assets/python-source.js: source Python để hiển thị trong ASCII
- assets/photos/: ảnh tùy chọn

Repository đã có trên GitHub; GitHub Pages chưa được triển khai.

## Love Edition — Polished v3

`LOVE.MEMORY_ANIMATION.PATH`: `SIDES` (mặc định, hai ảnh mỗi bên, không chạy ngang mặt cây) hoặc `ORBIT` (xoay đủ vòng, có thể đi qua trước cây). `PERIOD_SECONDS`: chu kỳ 52 giây mặc định. `MOTION_AMOUNT`: cường độ chuyển động nhẹ, 0–1. Ảnh fade-in theo timeline, nghiêng 3D nhẹ; hỗ trợ reduced motion. Giữ nguyên dữ liệu cây, render và ba mode khác.

## Album sinh nhật LOVE

Lời chúc sinh nhật, dòng phụ và thư trong quà nằm ở `VIEWS.LOVE.greeting`, `VIEWS.LOVE.subtitle` và `LOVE.GIFT_MESSAGE` trong `settings.js`.

Bản này chứa bốn ảnh cá nhân trong `assets/photos/`. Nếu đưa lên GitHub Pages công khai, người khác có thể tải ảnh gốc dù bạn đã đổi chế độ xem. Xóa các tệp ảnh riêng tư khỏi thư mục trước khi đăng nếu bạn không muốn chia sẻ chúng.

Thứ tự của `LOVE.PHOTOS` và `LOVE.PHOTO_LABELS` lần lượt là trên trái, dưới trái, trên phải, dưới phải. Đổi đường dẫn và chú thích tại `settings.js`. Nếu muốn căn riêng ảnh mới, thêm đường dẫn vào `LOVE.PHOTO_FRAMES` kèm tọa độ góc trên bên trái và độ dài cạnh hình vuông theo pixel ảnh gốc. Khi chạm vào một khung, ảnh sẽ hiện đầy đủ.
