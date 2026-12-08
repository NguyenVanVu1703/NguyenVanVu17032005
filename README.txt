GOLD HUNTER V23 — HỒ SƠ, LƯU TIẾN ĐỘ VÀ CLOUD
Đọc HUONG_DAN_V23.txt trước. Chế độ khách hoạt động ngay; online cần cấu hình firebase-config.js và firestore.rules.
Kiểm thử logic cục bộ: node tests/test-local.cjs.

--- LỊCH SỬ CÁC BẢN TRƯỚC ---
GOLD HUNTER V12.0 – HERO SELECTION

V12: Nhân vật là nút riêng trên menu chính. Hai nhân vật miễn phí, chỉ khác ngoại hình, dùng 8 tư thế từ ảnh đã chốt. Chọn xong lưu trên trình duyệt và thay nhân vật trực tiếp trong màn chơi. Không thay tốc độ móc, thời gian, vàng hay tính năng V11. Các tư thế được chuyển theo trạng thái game; không phải hoạt ảnh xương liên tục.

GOLD HUNTER – MANDARIN ADVENTURE V10.1 (Adventure Beta)
Giải nén, mở index.html hoặc tải toàn bộ nội dung thư mục GoldHunter_V10_1 lên GitHub Pages. Không cần máy chủ.

CÁCH CHƠI
- Vào HSK > màn > Thử thách. Từ vựng 20s, điền câu 25s (HSK1), nghe hiểu 25s (HSK1–4), xếp câu 50s (HSK1). Luyện tập vẫn 30s, móc 0,68 rad/s.
- Nghe: tự phát từ, nghe lại tối đa 3 lần, cần trình duyệt/thiết bị có giọng Mandarin và bật phát âm. Chữ Hán trên vàng, không có pinyin mặc định. Nếu âm thanh lỗi, có thể thoát lượt và thử trên thiết bị khác.
- Xếp câu: 90 câu HSK1 đã chia cụm, 10 câu mỗi màn thường, boss 15 câu. Kéo từng cụm đúng thứ tự, sai trả lại vàng, đúng giữ cụm trên bảng; hết giờ hiện cả câu. Không có đá trong dạng này. Một câu hoàn chỉnh = một điểm.
- Boss: vào màn 10 > Thử thách > Đấu Boss; 15 câu, 9 đúng hạ Boss (HP 9); HSK1 luân phiên 4 loại, HSK2–4 luân phiên từ vựng/nghe, thêm đá theo tiến trình và World. Các chế độ qua màn cũ vẫn hoạt động.
- Trại thợ mỏ: nút mới ở menu. Cửa hàng mua bằng vàng kiếm trong game, không có tiền thật. Trang bị 3 màu móc; không thay tốc độ. Túi đồ trong màn chơi dùng vật phẩm đã mua; công cụ miễn phí cũ vẫn giữ nguyên. Cuộn giấy gợi ý xếp câu đánh dấu cụm cần kéo, còn chế độ khác hiện pinyin. Thuốc chậm có hiệu lực trong 10 giây ngắm.
- Kho từ cần ôn: nhóm từ sai/hết giờ theo màn; ôn riêng, không mở khóa level. Từ từng sai nhưng đã trả lời đúng sạch sẽ rời danh sách. Thống kê sử dụng dữ liệu đã lưu.
- Nhiệm vụ ngày: đúng 10 câu, hoàn thành lượt, nghe đúng 5 từ. Nhận thưởng thủ công; thành tựu và chuỗi ngày học lưu trên thiết bị. Ngày tính theo giờ địa phương. Không đồng bộ thiết bị hoặc chống chỉnh giờ.
- Flashcard, ví dụ, nhạc, 4 world, 40 màn và 2000 mục từ từ V9 được giữ nguyên.

KIỂM TRA & PHẠM VI BETA
Đã kiểm tra cú pháp JS, ngân hàng 90 câu ghép, mô phỏng va chạm kéo đúng/sai, hết giờ, lặp âm thanh (lệnh gọi), boss, cửa hàng, nhiệm vụ, lưu tiến độ. Không kiểm thử được giao diện trực tiếp do trình duyệt môi trường chặn URL; cần thử trên thiết bị thật. Chất lượng TTS phụ thuộc thiết bị. 90 câu xếp theo ví dụ sẵn có, chưa được giáo viên duyệt. Boss dùng biểu tượng và thanh HP, không có sprite động riêng. Nâng cấp ngoại hình là màu móc. Chưa có viết chữ Hán, chấm phát âm micro, bảng xếp hạng hay multiplayer; chưa thêm ảnh gợi ý riêng từng từ. Dữ liệu localStorage vẫn dùng khóa goldHunter_v5. Không xóa tiến độ trừ khi người chơi chọn đặt lại.

V10.1: thêm 7 icon SVG tự vẽ cho cửa hàng, giữ nguyên luật mua, dùng vật phẩm và trang bị. Tham khảo hình dáng vật phẩm ở https://grab3d.com/sprites/cozy-item-icons/ ; không sao chép ảnh nguồn vì không tải được.

V11.0 – TREASURE & PET ADVENTURE (Beta)
- Trại thợ mỏ: Cửa hàng, Xưởng rèn, Trại linh thú, Kho rương, Túi đồ, Nhiệm vụ (gồm kho từ sai).
- 9 vật phẩm: 4 cũ + nam châm, đèn soi, dây thần tốc, bùa hoàng kim, bùa hồi thời gian. Năm món mới dùng trong câu hiện tại; không mua bằng tiền thật.
- 6 móc, trang bị bằng vàng hoặc phần thưởng. Ngoại hình và phụ kiện thay đổi, tốc độ mặc định vẫn 0,68 rad/s.
- 3 loại rương: đạt 2 sao lần đầu mỗi màn, đạt 3 sao thử thách lần đầu mỗi màn, vượt Boss lần đầu. Mốc thưởng V11 tính từ lúc cài V11; chơi lại màn đã vượt để nhận. Tỷ lệ ghi tại Kho rương. Rương không bán. Phần thưởng thiếu nhóm (đã sưu tập hết) đổi thành vàng.
- 6 linh thú: mua trực tiếp hoặc nhận trứng từ rương, chọn ấp (chỉ 1 trứng mỗi lúc), 30 câu đúng để nở. Mỗi câu đúng với thú đang đồng hành +1 EXP. 20 EXP/cấp, tối đa 10; cấp 5/10 có hiệu ứng ngoại hình. Không cho ăn. Một thú mỗi lượt; kỹ năng kích hoạt bằng nút Linh thú trong màn chơi, riêng Rồng vàng và Kỳ lân có thưởng tự động.
- Giữ localStorage goldHunter_v5. Các mục mới lưu trong adventure. Chưa đồng bộ online.
- Tài nguyên SVG tự dựng riêng cho bản V11, không dùng ảnh tải từ trang tham khảo. Tham khảo cơ chế trứng/thú Habitica: https://habitica.fandom.com/wiki/Pets và icon game OpenGameArt: https://opengameart.org/content/game-icons.
- Chạy bằng mở index.html hoặc upload toàn bộ file/thư mục lên GitHub Pages. Môi trường kiểm thử chặn mở file bằng Chromium; kiểm thử logic Node.js, kiểm tra SVG và ZIP, chưa xác nhận trực tiếp UI/âm thanh trên trình duyệt. Hoạt ảnh rương là hiệu ứng hiện thưởng; chưa có sprite mở nắp hoặc hoạt ảnh tiến hóa riêng biệt.

V12.1 - STARTUP FIX
- Giai nen ZIP vao mot thu muc. Nhan dup CHOI_GAME.bat hoac index.html de choi. Khong can localhost, Python, Node.js hay Live Server.
- VS Code: File > Open Folder, chon thu muc CHUA index.html va .vscode, F5, chon Gold Hunter. Khong mo thu muc cha co launch.json cu tro localhost:8080.
- GitHub Pages: upload cac file game va thu muc assets, music vao root repo. Khong can upload CHOI_GAME.bat hay .vscode.
- boot.js khoi tao menu sau khi tat ca module duoc nap. Giu gameplay va hai nhan vat V12.

V12.2 - WINCH ANIMATION
- May keo 2D theo mau da chot, khung va cuon day tach rieng. Banh rang quay theo chieu dai day, tay quay bam theo moc tay cua sprite khi keo.
- Giu nguyen toa do moc, toc do 0.68, thoi gian va luat choi.
- Giu cach mo index.html/CHOI_GAME.bat cua V12.1.

V12.3 - WINCH SYNC
- May keo nho hon 15% ca chieu rong va cao, giu nguyen vi tri goc day.
- Goc cuon day tinh truc tiep theo chieu dai day; banh rang hien thi co ti so 2:1, dung khi day dung va dao chieu khi thu day.
- Giu nguyen toc do tha/thu day, moc 0.68 rad/s, nhan vat, thoi gian va du lieu tien do.

V13.0 SKYLINE – 2.5D preview (08/12/2026)
- Base V12.3; giữ nguyên dữ liệu học, tốc độ 0,68 rad/s, logic kéo vàng Canvas 2D và localStorage goldHunter_v5.
- Giao diện HTML/CSS vector mới, tông tím lam/hồng đào, nền thành phố nhiều lớp, chuyển động khí cầu và parallax. Các tinh thể trang trí được kết xuất WebGL nếu thiết bị hỗ trợ; nếu không, giao diện vẫn hoạt động.
- 4 minh họa khu vực HSK, menu và chọn màn mới. Trại thợ mỏ, nhân vật, cửa hàng, nhiệm vụ, sổ tay/Flashcard và HUD đổi theme. Nhân vật, máy kéo, vật phẩm và linh thú gốc vẫn là sprite 2D; chưa dựng model 3D hay cảnh làng tương tác 3D.
- Không sử dụng asset của Metatopia, chỉ tham khảo phong cách từ ảnh người dùng và dự án Studio VØR (https://dribbble.com/shots/25100243-metatopia).
- Mở index.html hoặc CHOI_GAME.bat; tải toàn bộ nội dung thư mục lên GitHub Pages (nhớ skyline.css, skyline.js và assets/skyline). Giữ bản V12.3 dự phòng. Không cần thư viện CDN hay backend.

V19.0 SKYLINE EXPEDITION
- 4 mo hinh dao noi low-poly ket xuat tu hinh hoc 3D, anh WebP 1280x836, tai nguyen local.
- Ban do 10 tram theo duong ran, vien neon khi re chuot, anh sang theo toa do con tro, hien ten chu de.
- Hieu ung chuyen World, hat sang, sao hoan thanh, mo khoa moi; nut Hieu ung de bat/tat va ho tro prefers-reduced-motion.
- Giu nguyen logic dao vang 2D, moc 0.68 rad/s, 4 World, 40 level, khoa luu goldHunter_v5, 2 nhan vat, vat pham, linh thu, ruong, flashcard va cac che do V13.
- Mo index.html hoac CHOI_GAME.bat. Khong can npm, may chu, hay tai nguyen mang.
- Cap nhat GitHub: giai nen va upload TOAN BO noi dung thu muc GoldHunter_V14 vao root repo; khong upload thu muc bao ngoai hay ZIP.
- Ky thuat tham khao: MDN CSS transform / perspective / prefers-reduced-motion. Mo hinh moi la anh render low-poly, khong phai canh 3D xoay tu do.

V20: Tách đội tàu vào vùng hero riêng, phục hồi silhouette tàu từ ảnh V17, giữ tỷ lệ ảnh, thêm lề an toàn và bố cục mobile. Không đổi gameplay hoặc khóa lưu.
