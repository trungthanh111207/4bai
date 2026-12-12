# DataLab • Mai Trần Trung Thành • 25CKDL

## Mở trên máy
Giải nén trước, sau đó mở public/index.html bằng Chrome hoặc Edge. Giữ nguyên sáu tệp trong public. Không cần cài Python khi trình chiếu.

## Đưa lên Render Free
1. Vào https://github.com/new, tạo kho riêng tư (Private), ví dụ python-datalab. Khởi tạo với README để có nhánh main.
2. Trong kho chọn Add file → Upload files. Kéo cả thư mục public và tệp render.yaml từ thư mục đã giải nén vào. Nhấn Commit changes. Không tải ZIP lên. Kiểm tra ở cấp ngoài cùng có public/index.html và render.yaml. Các tệp Python và thư mục source có thể giữ riêng trên máy.
3. Đăng nhập https://dashboard.render.com, chọn New → Static Site, kết nối GitHub và chọn đúng kho. Cấp quyền đọc kho nếu cần.
4. Name đặt tùy ý, ví dụ python-datalab-25ckdl. Chọn nhánh main, để trống Root Directory. Build Command nhập echo ready. Publish Directory nhập public. Không cần Start Command, biến môi trường hay Gunicorn.
5. Chọn Deploy Static Site. Sau khi Live, mở đường dẫn onrender.com được cấp trong cửa sổ ẩn danh, thử bốn thẻ trước khi gửi thầy. Khi mở từng bài, có thể sao chép cả phần sau dấu # để gửi liên kết riêng.
6. Nếu gặp 404, kiểm tra đường dẫn trong GitHub. Nếu có demo/public/index.html thì đặt Root Directory thành demo. Nếu bị hỏi Start Command, kiểm tra bạn đã chọn Static Site.
Trang đã triển khai sẽ công khai cả tên người làm, lớp và bảng điểm mẫu. Chỉ dùng dữ liệu được phép chia sẻ. Tệp chọn trong bài CSV được đọc tại trình duyệt, không gửi đi.

## Kịch bản demo
- 01 • Phát video, bấm Về n = 1, tăng tới 30 và 100. Trục dọc tự đổi thang. So sánh độ rộng của phân phối và sai số chuẩn. MP4 tạo mới bằng video.py vì thư mục video gốc trống. Mẫu đều trên [0, 1], lặp 5.000 lần cho mỗi n. Phần tương tác lấy mẫu ngẫu nhiên độc lập.
- 02 • So sánh hai lớp CTK46A và CTK46B. Mở Cách tính điểm dưới bảng. Trọng số lấy từ data_service.py.
- 03 • Với giá trị mặc định, dự đoán 4,63. Kéo giờ học lên 20, kết quả thành 6,29. Bấm Đặt lại. Dữ liệu mô phỏng, dùng cho minh họa. Không suy diễn quan hệ nhân quả.
- 04 • Chọn biểu đồ Cột trung bình, X là group, Y là score. So sánh hai nhóm. Thử tệp source/csv-statistics-voila/sample_data.csv. CSV UTF-8 tối đa 3 MB, 50.000 dòng, 100 cột. Đường và phân tán dùng X số và tối đa 3.000 cặp đầu. Hộp dùng râu min–max. Cột hiển thị tối đa 30 nhóm.

## Mã và dữ liệu
Đây là bản chuyển giao diện và phần tương tác sang HTML, CSS, JavaScript. Render chỉ phục vụ public. Mã FastAPI, notebook Voilà, dữ liệu và mô hình gốc nằm trong source để đối chiếu, không chạy trên máy chủ. Dùng bản Python gốc khi cần trình bày ipywidgets, API hoặc quy trình huấn luyện.
Để tái tạo public/data.js, cài numpy pandas scikit-learn rồi chạy python build.py tại thư mục chứa tệp này. Mã dùng dữ liệu có sẵn, chia 80/20 với random_state=42, chuẩn hóa và huấn luyện lại theo train_model.py, sau đó quy đổi hệ số về đơn vị ban đầu. Để tạo lại MP4 cần matplotlib, numpy và FFmpeg trong PATH, chạy python video.py. Ảnh cover.jpg là một khung hình trích ở giây 16.
Tài liệu Render https://render.com/docs/static-sites
