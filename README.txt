GOLD HUNTER — MANDARIN ADVENTURE | V5

CÁCH CHẠY: giải nén toàn bộ ZIP, mở index.html bằng Chrome/Edge hoặc VS Code Live Server. Không cần mạng để chơi (phát âm cần giọng zh-CN của thiết bị).

- 4 World, mỗi World 9 nhóm từ + boss, tổng 40 màn. 15 giây/câu, 10 câu/lượt, boss 15 câu. Móc tự đung đưa; bấm chuột, Space hoặc nút THẢ MÓC. Không ngắm bằng chuột.
- Luyện tập có pinyin, không mất mạng; thử thách 3 mạng. Hoàn thành toàn bộ từ của nhóm qua nhiều lượt và đạt 8/10 (boss 13/15) để mở khóa. Boss mở World kế tiếp. Từ chưa kéo đúng được ưu tiên.
- Vàng nhỏ, đá, kim cương, túi bí ẩn. Thiết kế bố cục bảo vệ hướng kéo đến từ đúng; vẫn cần căn góc. Hoạt ảnh thợ mỏ 6 khung, kéo dài chuyển động thu dây để nhìn rõ hơn.
- Dữ liệu: 300 + 200 + 500 + 1000 mục từ mới (2.000 mục từ tích lũy). Số mục theo đề cương, có các từ đồng hình khác nghĩa/cách đọc. Không đưa hai từ đồng hình vào cùng câu hỏi. HSK1 giữ nhóm chủ đề cũ; HSK2–4 xếp độ khó tương đối theo độ dài, tính cụ thể và từ chức năng, chia đều 9 nhóm. Đây là phân nhóm thiết kế game, không phải thứ tự chính thức.
- Nghĩa tiếng Việt là chú giải ngắn do trợ lý biên soạn, không phải bản dịch chính thức; chưa được giáo viên rà soát toàn bộ. Từ đồng nghĩa có thể cần thêm ngữ cảnh. Dữ liệu chỉnh được trong data.js hoặc các tệp TSV tham khảo trong assets.
- Nguồn danh sách chữ Hán, pinyin và số thứ tự: https://github.com/chelsea6502/hsk-2025-data (vocabulary.tsv, bản đề cương tháng 11/2025), đối chiếu số lượng https://github.com/uranbekanarbaev/hsk-3.0-vocabulary-dataset . Danh sách được chép từ các dòng nguồn, không tải trực tiếp được TSV. Nguồn HSK: https://www.chinesetest.cn/HSK?lang=en .
- Lưu tiến độ localStorage V5. Nếu truy cập được bản lưu V4, giữ toàn bộ tiến độ. Nếu chỉ có save V3/V2, chuyển tiến độ HSK1 và vàng; không chuyển kết quả bộ mẫu HSK2–4 vì danh sách thay đổi. Đường dẫn file mới có thể dùng vùng lưu riêng.
- Giữ nền gameplay biến thể màu và hình boss cơ bản như V3, không phải bộ cảnh/boss mới đầy đủ.

V5 — ÂM THANH VÀ SỔ TAY
- Menu và HSK 3–4 (kể cả boss): music/word0.mp3. HSK 1: music/word1.mp3. HSK 2: music/word2.mp3. Nhạc lặp, giữ vị trí phát khi chuyển câu, chơi lại hoặc chuyển giữa các màn dùng chung bài. Chrome/Edge thường yêu cầu nhấn chuột hoặc phím lần đầu mới cho phát nhạc.
- Nút Âm thanh tại menu, bản đồ và màn chơi: bật/tắt nhạc, hiệu ứng, phát âm; chỉnh âm lượng riêng, tự lưu. Khi đọc tiếng Trung nhạc giảm âm lượng; cần thiết bị có giọng đọc tiếng Trung.
- Sổ tay: tab HSK 1–4, tìm kiếm, lọc trạng thái, 20 từ/trang, nút X và Quay lại cố định; Escape để đóng. Tại một level, sổ tay chỉ hiển thị nhóm từ của level đó. Trạng thái Đã kéo đúng không đồng nghĩa đã thuộc lâu dài.
- Hạn chế dịch tự động Chrome bằng translate=no và thẻ meta; nếu vẫn bị dịch, tắt Translate trên trình duyệt. Không sửa phiên âm/dịch nghĩa trong V5; cần rà soát riêng.
- Thêm nhạc World 3–4: sao chép MP3 vào music/ và sửa mảng tracks và worldTracks trong audio.js. Ba bản nhạc do người dùng cung cấp; chưa kiểm tra giấy phép, cần xác nhận trước khi phát hành.
- Thời gian cơ bản 15 giây/câu; túi bí ẩn/kim cương và nút +5 vẫn có thể cộng giờ.
