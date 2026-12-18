# Studyroom Web — tài liệu bàn giao kỹ thuật

Cập nhật: 12/12/2026

Tài liệu này mô tả mã nguồn web trong thư mục này. Đây là ứng dụng web tĩnh, không có máy chủ API riêng và không dùng framework/build step.

## 1. Thành phần và nơi chạy

```text
Trình duyệt / PWA / Android WebView
  ├─ index.html, app.js, core.js, stylesheets
  ├─ IndexedDB trên từng thiết bị: đề nhập, ảnh, tiến độ, cài đặt, lịch sử
  ├─ Studyroom catalog JSON và ảnh ──> Cloudflare Pages
  ├─ Kết quả chung ──> Supabase REST (nếu được cấu hình trong app)
  └─ Đồng bộ hồ sơ/tiến độ tùy chọn ──> Firebase (nếu firebase-config.json có cấu hình)

Mã giao diện và APK tải về ──> Vercel project studyroom-offline
GitHub repository (sau khi kết nối) ──> Vercel tự deploy khi push nhánh production
```

| Thành phần | Vai trò |
| --- | --- |
| `index.html` | Entry point, metadata PWA, nạp CSS và JavaScript |
| `app.js` | Thư viện, nhập đề, các chế độ học, chấm điểm, lịch sử, xếp hạng, cài đặt |
| `core.js` | Chuẩn hóa manifest, khôi phục đáp án từ comments/votes, nhóm môn/năm, chấm điểm |
| `styles.css`, `web.css`, `android.css`, `streak.css` | Giao diện nền tảng và streak |
| `web.js` | ZIP import trên trình duyệt, service worker, xử lý iPhone/PWA |
| `android.js`, `bridge.js` | Android WebView, chọn thiết bị/tệp, remote Android TV, bố cục điện thoại |
| `zip-worker.js`, `vendor/fflate.js` | Giải nén ZIP trong Web Worker |
| `sw.js`, `manifest.webmanifest`, `icon*.png` | PWA, offline cache và biểu tượng |
| `firebase-client.mjs` | Tích hợp Firebase Auth ẩn danh, Firestore và Storage khi được bật |
| `v2/` | Catalog tương thích dữ liệu cũ; không phải entry point hiện tại |
| `downloads/` | APK được phục vụ bằng liên kết tải trên trang chủ |
| `catalog-source.json` | URL gốc catalog công khai trên Cloudflare Pages |
| `vercel.json` | Cấu hình deploy static và headers |

## 2. Khởi động ứng dụng

Mở terminal tại thư mục repo `studyroom-web` rồi chạy:

```powershell
py -m http.server 4173
```

Mở `http://localhost:4173`. Nên dùng máy chủ local thay vì mở `index.html` trực tiếp vì IndexedDB, module JavaScript, service worker và ZIP worker cần origin HTTP(S).

Ứng dụng dùng JavaScript thuần và không cần `npm install` hay lệnh build. Firebase SDK được nạp động từ Google CDN nếu cấu hình có `projectId`; ZIP library được vendor trong repo.

## 3. Luồng khởi động và dữ liệu

1. `app.js` mở IndexedDB `studyroom-library` phiên bản 2. Các object store: `exams`, `assets`, `history`, `settings`, `handles`, `sessions`, `stars`.
2. Tải `catalog-source.json`, rồi tải `index.json` từ Cloudflare. Catalog index chứa metadata và fingerprint; JSON riêng của từng đề chứa nội dung câu hỏi. Ảnh được tải riêng khi cần.
3. Dữ liệu đã nhập do người dùng chọn nằm trong IndexedDB của origin/trình duyệt đó. Ảnh nhị phân nằm ở store `assets`; trạng thái làm bài và cài đặt nằm ở các store riêng.
4. Khi mở đề trực tuyến, ảnh dùng URL catalog. Hàm `warmNextQuestion` giải mã trước ảnh câu kế tiếp để điều hướng nhanh hơn.
5. Service worker chỉ cache app shell cùng các tài nguyên giao diện. Nội dung catalog/ảnh trực tuyến không được tải trước toàn bộ.

Đề người dùng tự nhập không tự chuyển sang máy khác. Người dùng cần nhập lại ZIP/thư mục trên thiết bị mới. Xóa dữ liệu website của trình duyệt có thể xóa thư viện local.

## 4. Định dạng nhập đề

Ứng dụng tìm `manifest.json`, `manifest-N.json` hoặc `quiz_data.json` trong ZIP/thư mục đã chọn. `core.normalizeManifest()` biến đổi định dạng exporter thành mô hình nội bộ:

```text
Exam: id, title, subject, year, questions[], unknown, missing
Question: index, image, full, answer[], answerMethod, explanation,
          options[], type, comments[], community
```

Ảnh câu hỏi thường ở `originals/Q001.png`; ảnh ghép có thể là `Q001.png`. Khi nhập ZIP, `zip-worker.js` chỉ nhận JSON và ảnh PNG/JPEG/WebP/SVG, chặn đường dẫn traversal, giới hạn 10.000 tệp, 64 MiB mỗi tệp và 512 MiB giải nén. Kích thước ZIP đầu vào giới hạn ở giao diện nhập.

`answerMethod` quyết định nguồn đáp án, ví dụ `manifest`, `structured_comments`, `vote_counts`, `printed_reference`, `ai_supplemented` hoặc `manual`. Đáp án AI được gắn `answerProvenance` và `explanation`; không đặt `community.verified=true` nếu chưa được xác minh.

## 5. Các chế độ học

- **Luyện tập**: chấm từng câu, giải thích/bình luận, streak và tiến độ.
- **Thi thử EOS**: chọn đáp án toàn bài, nộp và xem kết quả.
- **Học thuộc**: đọc ảnh câu hỏi/ảnh ghép và bình luận, chuyển câu bằng nút hoặc danh sách.

Ở web, điều khiển bàn phím dùng A–F hoặc 1–6 để chọn; mũi tên để chuyển/kiểm tra; Enter để kiểm tra; R để làm lại câu. Android TV nhận remote qua `AndroidStudy` bridge hoặc sự kiện bàn phím.

## 6. Lưu kết quả và đồng bộ

### Local

Kết quả, nickname, lịch sử và phiên đang học lưu cục bộ trong IndexedDB. Các lần học được gắn với ID bộ đề và fingerprint nội dung.

### Supabase

`app.js` gọi REST endpoint `/users` và `/study_history` để lưu bảng xếp hạng/lịch sử chung. Mã hiện dùng publishable/anonymous key phía client; quyền ghi/đọc phải được giới hạn bằng RLS ở Supabase. Không nhúng service-role key vào ứng dụng.

### Firebase

`firebase-client.mjs` hỗ trợ đăng nhập anonymous, lưu `profile`, `sessions`, `history` theo UID và truy vấn điểm trong Firestore; hàm `download()` hỗ trợ lấy blob catalog từ Storage. Tuy nhiên file `firebase-config.json` hiện là `null`, nên tích hợp này đang tắt cho tới khi cấu hình Firebase hợp lệ và thiết lập Firestore/Storage Rules. Nếu bật, giữ cấu hình web Firebase công khai trong repo nhưng không bao giờ commit private service-account key.

### Chỉnh đáp án

Nút sửa đáp án lưu thay đổi vào bản đề local trong IndexedDB. Nó không cập nhật JSON catalog và không phát tán sang thiết bị khác. Mật khẩu `Demo@123` hiện được kiểm tra trong JavaScript phía client; nó có thể đọc được trong mã đã deploy, vì vậy chỉ là chặn thao tác giao diện, không phải xác thực bảo mật. Nếu cần sửa đáp án chung có kiểm soát, cần endpoint server-side có xác thực và ghi audit.

## 7. Phát triển và phát hành

### Vercel

- Project: `studyroom-offline`
- Production URL: <https://studyroom-offline.vercel.app>
- Root directory nếu repo chỉ chứa nội dung thư mục này: `.`
- Framework preset: Other; không có build command; output là thư mục gốc.
- `vercel.json` đặt security headers, `no-cache` cho `sw.js` và `app.js`, cùng MIME/download headers cho APK.
- Sau khi GitHub được kết nối trong Vercel, push lên nhánh production (thường `main`) sẽ tạo production deployment; push nhánh khác tạo preview.

Kiểm tra trước khi commit:

```powershell
node -e "require('./core.js'); console.log('core loaded')"
node -e "new Function(require('fs').readFileSync('app.js','utf8')); console.log('app syntax ok')"
```

Đổi danh sách file cache hoặc nội dung PWA thì tăng `CACHE` trong `sw.js`. Nếu đổi tên/query version script trong `index.html`, cập nhật cache list tương ứng.

### Catalog đề trên Cloudflare

Catalog/ảnh không nằm trong repo web và không được Vercel build. Catalog được xuất thành static files tại `Studyroom-Public/catalog`, còn app đọc URL từ `catalog-source.json`. Khi cập nhật catalog, giữ nguyên quy trình xuất bản catalog riêng lên Cloudflare Pages project `studyroom-library-8caf3`. Mỗi lần thay JSON đề: tạo fingerprint mới, cập nhật catalog index, deploy dữ liệu, rồi kiểm tra URL JSON/ảnh trước khi phát hành giao diện.

Không commit toàn bộ thư mục `Studyroom-Public` hoặc thư mục đề gốc vào repo mã nguồn web; chúng nằm ngoài repo này và có thể rất lớn.

## 8. Hạng mục bàn giao còn cần làm

- Tạo/ chọn GitHub repository cho mã nguồn này và push nhánh production.
- Trong Vercel, import repository đó vào project `studyroom-offline`, đặt root directory là `.`, xác nhận production branch, rồi bật automatic deployments.
- Cấu hình Firebase trong `firebase-config.json` chỉ khi đã chuẩn bị Rules và muốn bật đồng bộ; tệp hiện tại để `null`.
- Chuyển kiểm tra mật khẩu sửa đáp án lên server nếu cần bảo vệ thực sự; password client-side hiện có thể xem trong source.
- Duy trì deploy catalog Cloudflare riêng; Vercel không tự publish bộ đề chỉ vì có thay đổi giao diện.

## 9. Dữ liệu nhạy cảm và an toàn repo

Trước khi push, rà soát không đưa vào repo: Firebase service-account JSON, private key, `.env`, ZIP đề, thư mục đề đầy đủ hoặc dữ liệu cá nhân. Firebase web config và Supabase publishable key không phải secret; bảo vệ dữ liệu bằng Rules/RLS. `.vercel/` được bỏ qua bởi Git.

## Studyroom Web 1.7

- Trong từng môn, chọn **Tạo đề ngẫu nhiên** và đánh dấu đề nguồn. Bộ đề được lưu trong IndexedDB, tham chiếu ảnh gốc. Giữ lại các đề cục bộ dùng làm nguồn. Trùng ảnh được loại theo mã băm hoặc liên kết, chưa so khớp ngữ nghĩa.
- Đảo câu dùng thứ tự riêng của từng lượt. Đảo lựa chọn dùng Tesseract trên máy, lưu lựa chọn theo chữ cái gốc. Khi xem lại, ảnh và đáp án đều ở thứ tự gốc. OCR chưa chắc chắn sẽ giữ nguyên ảnh.
- Các bảng Supabase dùng chung gồm question_records, question_overrides, ai_answers, question_notes, study_history. Đề gốc trực tuyến dùng SHA-256 của source khi có. Đề sao và đề ngẫu nhiên giữ liên kết về câu gốc.
- Đồng bộ ghi chú cần bật ở Cài đặt. Hệ thống dùng biệt danh, không xác thực danh tính. Không ghi thông tin nhạy cảm. Mật khẩu sửa đáp án kiểm tra phía trình duyệt, không thay thế phân quyền máy chủ.
- API Vercel dùng GEMINI_API_KEY và tùy chọn GEMINI_MODEL. Nếu chưa đặt khóa máy chủ, người học có thể dùng khóa riêng trong cửa sổ AI Answer. Khóa riêng chỉ lưu trong bộ nhớ tab và gọi trực tiếp tới Google. Chỉ khi bấm hỏi, ảnh gốc được gửi để phân tích. Kết quả AI được lưu chung.
- Tham khảo mã từ [DepBo/Tool_EOS_FE_V2](https://github.com/DepBo/Tool_EOS_FE_V2/tree/4d78269d9b0911ca579ddb620cbd20875f8ec6cd), gồm phần tách lựa chọn và API kiểm tra đáp án. Thư viện OCR cùng giấy phép nằm trong vendor/ocr.
