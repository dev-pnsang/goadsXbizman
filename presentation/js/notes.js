/* Ghi chú trình bày (speaker notes) — GOADS x Bizman. Phím N: hiện/ẩn ghi chú; phím P: mở cửa sổ người trình bày. */
window.DECK_NOTES = {
  real: ["mod01-01", "mod01-07", "mod02-01", "mod02-04", "mod02-05", "mod02-06", "mod02-08", "mod02-09", "mod02-10", "mod02-11", "mod02-12", "mod02-16", "mod02-19", "mod02-21", "mod02-22", "mod02-23", "mod02-26", "mod04-01", "mod04-03", "mod04-04", "mod04-05", "mod04-08", "mod04-09", "mod04-10", "mod04-11", "mod04-12", "mod05-01", "mod05-02", "mod05-03", "mod05-04", "mod05-05", "mod05-14", "mod05-20", "mod07-05", "mod07-07", "mod08-01", "mod08-07", "mod08-08", "mod08-09", "mod08-12", "mod08-19", "mod08-06", "mod08-11", "mod09-01", "mod09-05"],
  slides: {
    cover: { min: 1, goal: "Mở đầu, nêu mục tiêu buổi làm việc.",
      say: ["Cảm ơn Quý Ban lãnh đạo Bizman Media đã dành thời gian.", "Hôm nay GOADS giới thiệu nền tảng WorkForce Enterprise: một hệ thống quản trị toàn bộ hoạt động kinh doanh quảng cáo ngoài trời (OOH/DOOH) của Bizman.", "Hồ sơ gồm 9 module, 13 phân hệ, 155 chức năng; báo giá số GOADS-BG-2612-01 lập ngày 02/12/2026.", "Cách làm việc: đi nhanh qua bức tranh tổng thể, dừng lâu ở những phần Quý Ban quan tâm. Bất cứ lúc nào cũng có thể mở ảnh từng chức năng."],
      show: "Chỉ vào ảnh Dashboard điều hành 360° bên phải: đây là màn hình lãnh đạo sẽ thấy hằng ngày.",
      qa: [["Hệ thống có sẵn chưa hay phải làm mới?", "Phần lớn chức năng nền đã chạy trên CommaDesk (khoảng 45/155 chức năng có ảnh chụp thật). Phần còn lại là thiết kế giao diện minh họa theo đúng phạm vi báo giá."]],
      next: "Trước khi vào chi tiết, xem toàn bộ 9 module trên một trang." },
    overview: { min: 2, goal: "Cho khách thấy quy mô và cách các module liên kết.",
      say: ["Chín module chia thành ba nhóm: kinh doanh (Bán hàng, Dự án, Sản xuất, Mua hàng), vận hành (Thiết bị LED, Nội dung phát) và quản trị (Dashboard, Nhân sự, Tài chính).", "Hai module có sao ★ là trọng điểm riêng cho ngành LED: Module 8 quản lý thiết bị và Module 9 quản lý nội dung phát.", "Điểm khác biệt: dữ liệu đi xuyên suốt từ hợp đồng đến dự án, thiết bị, nội dung phát, đối soát và công nợ, không nhập lại."],
      show: "Bấm vào thẻ MOD08 hoặc MOD09 để nhảy thẳng tới phần đó nếu khách muốn xem ngay.",
      qa: [["Có bắt buộc mua đủ 9 module không?", "Không. Các module độc lập nhưng dùng chung nền tảng; có thể triển khai theo giai đoạn. Báo giá chi tiết theo từng hạng mục nằm trong file báo giá."], ["Module nào nên làm trước?", "Gợi ý: 5 (bán hàng), 8 và 9 (thiết bị + nội dung) vì trực tiếp tạo doanh thu; sau đó 3 và 1 để kiểm soát."]],
      next: "Xem các lớp kết nối bên dưới những module này." },
    arch: { min: 2, goal: "Giúp lãnh đạo hiểu hệ thống ghép từ những lớp nào, không cần chi tiết kỹ thuật.",
      say: ["Đọc từ trên xuống: ai dùng (lớp 1), làm việc gì (lớp 2), tiện ích dùng chung (lớp 3), kết nối bên ngoài (lớp 4), máy chủ (lớp 5).", "Lớp 3 làm một lần cho mọi module: phân quyền, phê duyệt nhiều cấp, thông báo, báo cáo, nhật ký.", "Lớp 4 là điểm cần nhấn: kết nối nhiều hãng màn hình LED (Novastar, Colorlight, Huidu…), camera, hóa đơn điện tử, ngân hàng. Bizman không bị phụ thuộc một nhà cung cấp.", "Dữ liệu đặt tại trung tâm dữ liệu, có môi trường thử nghiệm riêng."],
      show: "Chỉ ô vàng ở lớp 4 (LED nhiều hãng và camera) rồi ô vàng MOD08, MOD09 ở lớp 2.",
      qa: [["Dữ liệu lưu ở đâu, có an toàn không?", "Máy chủ tại trung tâm dữ liệu, phân quyền theo vai trò, ghi nhật ký mọi thao tác, có sao lưu. Chi tiết hạ tầng nằm ở sheet Hạ tầng & triển khai của báo giá."], ["Có nối được với DSP/Programmatic không?", "Có kiến trúc sẵn sàng kết nối qua API (MOD09.22); cần thống nhất đối tác khi triển khai."]],
      next: "Bây giờ xem một chiến dịch đi qua các module như thế nào." },
    flow: { min: 2, goal: "Kể câu chuyện một chiến dịch từ đầu đến cuối để khách thấy giá trị liên thông.",
      say: ["Bước 1 Bán hàng: khách hàng, cơ hội, báo giá, hợp đồng (Module 5).", "Bước 2 Triển khai: tạo dự án, sản xuất, mua vật tư, thi công (Module 4, 6, 7).", "Bước 3 Vận hành và phát: màn hình hoạt động, nội dung lên lịch và phát đúng giờ (Module 8, 9).", "Bước 4 Quản trị: lãnh đạo xem dashboard, nhân sự, kế toán đối soát và thu công nợ (Module 1, 2, 3).", "Thông điệp: ký hợp đồng xong, hệ thống tự tạo dự án và việc cần làm; phát xong có bằng chứng để đối soát và xuất hóa đơn."],
      show: "Rê tay dọc dải mũi tên phía dưới: Hợp đồng → Dự án → Thiết bị → Nội dung phát → Đối soát → Công nợ.",
      qa: [["Hiện Bizman đang làm các bước này thế nào?", "Nên hỏi ngược lại để hiểu hiện trạng: Excel, phần mềm rời hay thủ công? Từ đó nhấn đúng chỗ mất thời gian nhất."]],
      next: "Đi vào từng module, bắt đầu từ Module 1: Dashboard điều hành." },
    mod01: { min: 2, goal: "Giá trị: lãnh đạo nhìn toàn cảnh trên một màn hình.",
      say: ["14 chức năng, tập trung vào ba việc: nhìn toàn cảnh, đi sâu theo quyền, dự báo và cảnh báo.", "Mỗi vai trò (kinh doanh, nhân sự, dự án) thấy bộ chỉ số riêng theo phạm vi được phân quyền.", "Có trợ lý AI hỏi bằng tiếng Việt, báo cáo tự gửi qua Email hoặc Zalo, và bản rút gọn trên điện thoại."],
      show: "Bấm các ô chức năng bên dưới để mở ảnh; nút 'Xem cả 14 chức năng' mở thư viện.",
      qa: [["Số liệu có realtime không?", "Chỉ số vận hành (thiết bị, fill rate) cập nhật theo thời gian thực; báo cáo tài chính theo chu kỳ làm mới kho dữ liệu (MOD01.14)."]],
      next: "Xem hai chức năng tiêu biểu của module này." },
    "mod01-s1": { min: 3, goal: "Minh họa cách lãnh đạo dùng dashboard hằng ngày.", feats: ["mod01-01", "mod01-06"], next: "Sang Module 2: Quản lý nhân sự." },
    mod02: { min: 2, goal: "Giá trị: quản lý con người trên một hệ thống, nối thẳng sang lương và hoa hồng.",
      say: ["27 chức năng, module lớn nhất: tổ chức, hồ sơ, hợp đồng lao động điện tử, chấm công, lương, BHXH, thuế TNCN, tuyển dụng, đánh giá KPI.", "Chấm công đa kênh: máy vân tay/FaceID, GPS, Wi-Fi, QR, selfie.", "Lương liên thông hoa hồng kinh doanh từ Module 5, không tính tay.", "Có chat nội bộ, họp trực tuyến và ứng dụng di động cho nhân viên."],
      show: "Nhấn vào chip 'Chấm công trên điện thoại' hoặc 'Cấu trúc lương' nếu khách quan tâm.",
      qa: [["Có đúng quy định BHXH và thuế TNCN Việt Nam không?", "Có chức năng riêng cho BHXH (tỷ lệ đóng, biến động lao động) và thuế TNCN (người phụ thuộc, giảm trừ, biểu lũy tiến). Cần rà soát lại tỷ lệ theo quy định hiện hành khi triển khai."]],
      next: "Hai chức năng tiêu biểu: hồ sơ nhân viên và bảng công." },
    "mod02-s1": { min: 3, goal: "Cho thấy nhân sự không phải nhập hai lần.", feats: ["mod02-04", "mod02-10"], next: "Sang Module 3: Tài chính - kế toán." },
    mod03: { min: 2, goal: "Giá trị: số liệu kế toán khớp với chiến dịch và hợp đồng.",
      say: ["15 chức năng theo chuẩn VAS (TT200/TT133): sổ cái, công nợ phải thu và phải trả, thu chi, hóa đơn điện tử, thuế, tài sản cố định, báo cáo tài chính.", "Điểm riêng của ngành: đối soát doanh thu theo từng chiến dịch, biên lợi nhuận theo khách hàng, vị trí và khu vực.", "Giá thành và lợi nhuận tính đến từng màn hình: điện, thuê mặt bằng, bảo trì, mạng."],
      show: "Nhấn 'Đối soát doanh thu, công nợ & biên lợi nhuận' để mở ảnh ở bước sau.",
      qa: [["Có thay phần mềm kế toán hiện tại không?", "Có thể thay hoặc chạy song song tùy Bizman. Cần trao đổi thêm về dữ liệu đầu kỳ và kế toán đang dùng."]],
      next: "Hai chức năng tiêu biểu: ghi nhận doanh thu và đối soát." },
    "mod03-s1": { min: 3, goal: "Nhấn mạnh đối soát theo chiến dịch.", feats: ["mod03-02", "mod03-12"], next: "Sang Module 4: Quản lý dự án." },
    mod04: { min: 2, goal: "Giá trị: mọi dự án lắp đặt và chiến dịch có tiến độ rõ ràng.",
      say: ["12 chức năng: dự án và mẫu dự án, task nhiều người thực hiện, Kanban, Gantt, lịch, nhắc hạn, ngân sách, rủi ro, nghiệm thu nhiều cấp.", "Cập nhật realtime nên nhiều người làm cùng lúc không bị lệch.", "Ngân sách dự án nối với kế toán nên thấy ngay thực chi so với dự toán."],
      show: "Mở chip 'Kanban Board' và 'Gantt Chart' để minh họa.",
      qa: [["Khác gì các phần mềm quản lý dự án phổ thông?", "Gắn trực tiếp với hợp đồng, kho vật tư, ngân sách và nghiệm thu của ngành LED, không cần nhập lại từ hệ thống khác."]],
      next: "Hai chức năng tiêu biểu: Kanban và Gantt." },
    "mod04-s1": { min: 3, goal: "Cho thấy quản lý công việc trực quan.", feats: ["mod04-08", "mod04-09"], next: "Sang Module 5: Quản lý bán hàng." },
    mod05: { min: 3, goal: "Giá trị: từ khách hàng tiềm năng đến hợp đồng, có kế hoạch truyền thông và báo giá chuẩn.",
      say: ["23 chức năng, CRM chuyên cho OOH/DOOH: khách hàng, cơ hội, báo giá, hợp đồng, hoa hồng, công nợ của kinh doanh, tổng đài.", "Media planning thông minh: gợi ý vị trí và khung giờ theo ngân sách, khu vực, tệp khán giả; xuất hồ sơ đề xuất PDF một chạm.", "Bảo hộ khách hàng: tránh hai nhân viên cùng chào một khách.", "Bảng giá đa chiều: theo vị trí, khung giờ, thời lượng, mùa vụ; báo giá dưới giá sàn phải được duyệt."],
      show: "Chip 'Sales pipeline Kanban' và 'Đăng ký bảo hộ' thường được hỏi nhiều.",
      qa: [["Báo giá có kiểm soát được chiết khấu không?", "Có: báo giá dưới giá sàn hoặc vượt chiết khấu phải qua duyệt giá và biên lợi nhuận (MOD05.14)."]],
      next: "Hai chức năng tiêu biểu: pipeline và gợi ý vị trí." },
    "mod05-s1": { min: 3, goal: "Kinh doanh nhìn thấy cơ hội và nhận gợi ý vị trí.", feats: ["mod05-04", "mod05-08"], next: "Sang Module 6: Quản lý sản xuất." },
    mod06: { min: 2, goal: "Giá trị: mở điểm quảng cáo mới và thi công có quy trình, không thất thoát vật tư.",
      say: ["12 chức năng: pipeline 8 bước phát triển vị trí mới, khảo sát bằng điện thoại, BOM, quy trình công đoạn, MRP, lệnh sản xuất, QC, kho theo lô/serial, giá thành.", "Từ tìm vị trí đến mở bán đều có phê duyệt đầu tư.", "MRP tự tính vật tư thiếu và đề xuất mua sang Module 7."],
      show: "Mở chip 'Pipeline phát triển vị trí mới' để kể 8 bước.",
      qa: [["Có dùng cho thi công biển bảng không chỉ màn LED?", "Có, BOM và lệnh sản xuất áp dụng cho biển bảng, pano và màn hình LED."]],
      next: "Hai chức năng tiêu biểu: pipeline 8 bước và khảo sát hiện trường." },
    "mod06-s1": { min: 3, goal: "Cho thấy quy trình mở điểm mới có kiểm soát.", feats: ["mod06-01", "mod06-02"], next: "Sang Module 7: Quản lý mua hàng." },
    mod07: { min: 2, goal: "Giá trị: mua đúng, trả đúng, không trả tiền cho hàng chưa nhận.",
      say: ["9 chức năng: hồ sơ nhà cung cấp, PR duyệt theo hạn mức, RFQ so sánh báo giá, PO, nhận hàng và QC đầu vào, đối chiếu ba chiều, ngân sách, cổng nhà cung cấp.", "Linh kiện LED, card, nguồn và bảo hành theo nhà cung cấp/lô hàng.", "Đối chiếu PO – GRN – hóa đơn tự động trước khi thanh toán."],
      show: "Chip 'Đối chiếu 3 chiều' là điểm nhấn.",
      qa: [["Nhà cung cấp có phải dùng hệ thống không?", "Không bắt buộc; Cổng nhà cung cấp là tùy chọn để họ tự phản hồi RFQ và cập nhật giao hàng."]],
      next: "Hai chức năng tiêu biểu: PR duyệt đa cấp và đối chiếu 3 chiều." },
    "mod07-s1": { min: 3, goal: "Kiểm soát chi tiêu mua hàng.", feats: ["mod07-02", "mod07-06"], next: "Sang Module 8: Quản lý thiết bị LED, module trọng điểm." },
    mod08: { min: 4, goal: "Đây là module trọng điểm: khách thấy được sự khác biệt của giải pháp.",
      say: ["21 chức năng: hồ sơ vị trí và màn hình, kết nối đa hãng controller, agent trên player, giám sát realtime, cảnh báo đa kênh, điều khiển từ xa, OTA, đo điện năng, camera AI, bảo trì, app kỹ thuật.", "Kết nối nhiều hãng controller (Novastar, Colorlight, Huidu…) qua lớp adapter chuẩn hóa: thêm hãng mới không phải viết lại hệ thống.", "Giám sát 24/7 và tự tạo phiếu bảo trì từ cảnh báo.", "Camera và Edge AI: xác minh màn hình hiển thị đúng và đo khán giả theo dữ liệu ẩn danh."],
      show: "Mở chip 'Kết nối đa hãng controller' rồi 'Giám sát realtime'.",
      qa: [["Hãng controller của chúng tôi chưa có thì sao?", "Thêm adapter cho hãng đó; cần SDK hoặc tài liệu giao thức của hãng. Nên hỏi Bizman đang dùng hãng nào để chốt phạm vi."], ["Đo khán giả có vi phạm quyền riêng tư không?", "Hệ thống chỉ lưu số liệu thống kê ẩn danh, không lưu dữ liệu nhận dạng cá nhân."]],
      next: "Hai nhóm chức năng tiêu biểu của Module 8." },
    "mod08-s1": { min: 3, goal: "Giám sát và bản đồ vị trí.", feats: ["mod08-07", "mod08-02"], next: "Tiếp tục: camera xác minh và bảo trì." },
    "mod08-s2": { min: 3, goal: "Xác minh nội dung hiển thị và bảo trì.", feats: ["mod08-13", "mod08-17"], next: "Sang Module 9: Nội dung phát trên màn hình." },
    mod09: { min: 4, goal: "Module trọng điểm thứ hai: nội dung phát, bằng chứng và cổng khách hàng.",
      say: ["22 chức năng: chiến dịch tự tạo từ hợp đồng, thư viện media, duyệt nội dung, lịch phát, tồn kho slot, Proof of Play, Client Portal, API cho đối tác.", "Lịch phát chính xác đến giây, tự phát hiện xung đột (trùng slot, vượt loop, đối thủ cùng ngành).", "Tồn kho slot cho phép tra tức thì và giữ chỗ chống bán trùng.", "Proof of Play: log từng lượt phát có chữ ký số, đối chiếu kế hoạch với thực tế để khách tin tưởng.", "Client Portal mang thương hiệu của Bizman: khách tự xem tiến độ, bằng chứng, nghiệm thu, công nợ 24/7."],
      show: "Chip 'Lịch phát tập trung', 'Proof of Play', 'Client Portal'.",
      qa: [["Khách yêu cầu bằng chứng phát, hệ thống đáp ứng thế nào?", "Log phát có chữ ký số và ảnh chụp từ camera; xuất báo cáo Proof of Play cho từng chiến dịch (MOD09.16, 09.17)."], ["Có bán slot theo thời gian thực/Programmatic?", "Có chức năng chuẩn hóa slot sẵn sàng API cho đối tác DSP (MOD09.22), kết nối theo đối tác được chọn."]],
      next: "Hai nhóm chức năng tiêu biểu của Module 9." },
    "mod09-s1": { min: 3, goal: "Lịch phát và tồn kho slot.", feats: ["mod09-06", "mod09-08"], next: "Tiếp tục: bằng chứng phát và cổng khách hàng." },
    "mod09-s2": { min: 3, goal: "Bằng chứng và minh bạch với khách.", feats: ["mod09-16", "mod09-20"], next: "Kết thúc: hỏi đáp và thư viện chức năng." },
    end: { min: 5, goal: "Chốt buổi, mở hỏi đáp, sẵn sàng tra cứu ảnh từng chức năng.",
      say: ["Tóm tắt ba ý: một nền tảng cho toàn bộ hoạt động; dữ liệu liên thông từ hợp đồng đến công nợ; hai module trọng điểm LED và nội dung phát.", "Mời Quý Ban nêu chức năng muốn xem kỹ; bấm L để tìm theo tên hoặc mã MOD.", "Đề xuất bước tiếp theo: thống nhất phạm vi giai đoạn 1, hãng controller đang dùng, và lịch demo trên dữ liệu thực."],
      show: "Bấm 'Mở thư viện 155 chức năng' hoặc phím L.",
      qa: [["Khi nào có thể chạy thử?", "Cần thống nhất phạm vi và dữ liệu đầu vào; lịch triển khai nằm trong sheet Hạ tầng & triển khai của báo giá."]],
      next: "Cảm ơn và hẹn buổi làm việc tiếp theo." },
  },
  features: {
    "mod01-01": { say: ["Đây là màn hình CEO mở mỗi sáng: doanh thu, chi phí, lợi nhuận, dòng tiền trên một trang.", "So sánh với kỳ trước và cùng kỳ năm trước để thấy xu hướng.", "Bấm vào bất kỳ con số nào để đi sâu xuống chi nhánh, phòng ban."], show: "Chỉ vào thẻ doanh thu và biểu đồ dòng tiền." },
    "mod01-06": { say: ["Bản đồ GPS các điểm đặt màn hình.", "Mỗi điểm hiển thị trạng thái online/offline, độ phủ slot và doanh thu.", "Lãnh đạo thấy ngay điểm nào đang chạy tốt, điểm nào trống."], show: "Bấm vào một ghim trên bản đồ để xem thẻ thông tin." },
    "mod02-04": { say: ["Một hồ sơ duy nhất cho mỗi nhân viên: thông tin cá nhân, học vấn, kinh nghiệm, tài liệu.", "Lịch sử thay đổi được lưu lại.", "In thẻ nhân viên và giấy xác nhận ngay từ hệ thống."], show: "Chỉ vào các tab của hồ sơ." },
    "mod02-10": { say: ["Bảng công tổng hợp tự động từ máy chấm công, GPS, Wi-Fi.", "Nhân viên giải trình đi muộn, quản lý duyệt trên cùng màn hình.", "Kết quả chuyển thẳng sang tính lương."], show: "Chỉ vào các cột công, OT, đi muộn." },
    "mod03-02": { say: ["Doanh thu ghi nhận theo hợp đồng và chiến dịch, không phải theo cảm tính.", "Liên kết hóa đơn và sổ kế toán.", "Thấy doanh thu đã ghi nhận so với phần chưa thực hiện."], show: "Chỉ vào bảng hợp đồng: đã ghi nhận, hóa đơn, còn lại." },
    "mod03-12": { say: ["Đối soát từng hợp đồng: giá trị, đã nghiệm thu, đã xuất hóa đơn, đã thu.", "Cột chênh lệch cho biết ngay khoản nào lệch.", "Biên lợi nhuận theo khách hàng và theo khu vực giúp quyết định chính sách giá."], show: "Chỉ vào cột chênh lệch và hai biểu đồ biên lợi nhuận." },
    "mod04-08": { say: ["Bảng Kanban kéo thả, nhiều người cập nhật cùng lúc.", "Mỗi thẻ là một công việc có người phụ trách và hạn.", "Phù hợp theo dõi các đầu việc lắp đặt và chiến dịch."], show: "Kéo một thẻ giữa hai cột (nếu demo trực tiếp)." },
    "mod04-09": { say: ["Gantt thể hiện tiến độ theo thời gian.", "Công việc phụ thuộc nhau; đường găng cho biết việc nào làm trễ sẽ trễ cả dự án.", "Kéo thả để điều chỉnh lịch."], show: "Chỉ vào đường phụ thuộc giữa các thanh." },
    "mod05-04": { say: ["Pipeline bán hàng từ Tiếp cận đến Chốt.", "Mỗi cơ hội có nhắc việc, lịch gọi và gặp.", "Quản lý kinh doanh thấy cơ hội nào kẹt ở giai đoạn nào."], show: "Chỉ vào các cột giai đoạn và giá trị mỗi cột." },
    "mod05-08": { say: ["Nhập ngân sách, khu vực, tệp khán giả; hệ thống gợi ý vị trí và khung giờ.", "Bản đồ và bảng xếp hạng theo độ phù hợp.", "So sánh nhiều phương án rồi xuất hồ sơ đề xuất."], show: "Chỉ vào cột độ phù hợp và reach đo lường." },
    "mod06-01": { say: ["Tám bước từ tìm vị trí đến mở bán, mỗi bước có phê duyệt.", "Không điểm nào được lắp đặt khi chưa qua duyệt đầu tư.", "Toàn bộ lịch sử nằm trên một hồ sơ vị trí."], show: "Đọc nhanh 8 bước trên thanh tiến trình." },
    "mod06-02": { say: ["Kỹ thuật viên khảo sát bằng điện thoại: chụp ảnh, ghi GPS, đo đạc theo checklist.", "Dữ liệu về hệ thống ngay tại chỗ, không chép lại.", "Dùng làm cơ sở đánh giá và thương lượng."], show: "Chỉ vào checklist và ảnh hiện trường." },
    "mod07-02": { say: ["Phòng ban lập đề xuất mua gắn với dự án.", "Duyệt theo hạn mức: giá trị càng lớn, càng nhiều cấp duyệt.", "Không còn đề xuất qua chat hay giấy."], show: "Chỉ vào luồng duyệt." },
    "mod07-06": { say: ["Tự khớp số lượng và đơn giá giữa đơn mua, phiếu nhận hàng và hóa đơn.", "Lệch thì chặn thanh toán và yêu cầu nhà cung cấp điều chỉnh.", "Khớp thì liên thông sang công nợ phải trả."], show: "Chỉ vào dòng chênh lệch đơn giá." },
    "mod08-07": { say: ["Toàn mạng màn hình trong một bảng: online/offline, nhiệt độ, điện áp, quạt.", "Cập nhật tức thời qua WebSocket/MQTT.", "Sự cố nổi bật bằng màu để xử lý ngay."], show: "Chỉ vào màn hình offline hoặc nhiệt độ cao." },
    "mod08-02": { say: ["Bản đồ GPS có cây phân cấp Vị trí → Kết cấu → Màn hình → Player.", "Lọc theo trạng thái, khu vực.", "Xem lịch sử khai thác của từng màn: ai đã thuê, thời gian nào."], show: "Chọn một màn hình để mở thẻ chi tiết." },
    "mod08-13": { say: ["Camera tại điểm chụp màn hình và AI so với nội dung đang phát.", "Phát hiện màn đen, sọc, mất điểm ảnh, sai màu, nội dung đứng, vật cản che khuất.", "Là bằng chứng chất lượng hiển thị cho khách hàng."], show: "Chỉ vào ảnh có nhãn lỗi và độ tin cậy." },
    "mod08-17": { say: ["Lịch bảo trì định kỳ và phiếu sửa chữa theo SLA.", "Cảnh báo sự cố tự tạo work order, giao đúng kỹ thuật viên.", "Cập nhật kèm ảnh và xác minh màn hình đã phục hồi."], show: "Chỉ vào cột nguồn 'Tự tạo từ cảnh báo' và SLA còn lại." },
    "mod09-06": { say: ["Một lịch phát tập trung cho mọi màn hình.", "Hệ thống tự phát hiện xung đột: trùng slot, vượt thời lượng loop, đối thủ cùng ngành trong một vòng.", "Xử lý trước khi nội dung lên sóng."], show: "Chỉ vào các dòng xung đột màu đỏ." },
    "mod09-08": { say: ["Tồn kho slot: trống, giữ chỗ, đã bán theo thời gian.", "Giữ chỗ tự hết hạn nên không bán trùng.", "Kinh doanh tra cứu tức thì khi chào khách."], show: "Chỉ vào ô màu của lưới slot." },
    "mod09-16": { say: ["Log từng lượt phát có chữ ký số.", "Đối chiếu kế hoạch với thực tế: phát bao nhiêu lượt, bù bao nhiêu.", "Là cơ sở nghiệm thu và xuất hóa đơn."], show: "Chỉ vào tỷ lệ phát thực tế so với kế hoạch." },
    "mod09-20": { say: ["Khách tự đăng nhập xem chiến dịch của mình 24/7.", "Thấy tiến độ, bằng chứng phát, số liệu khán giả, nghiệm thu và công nợ.", "Giao diện mang thương hiệu Bizman Media."], show: "Chỉ vào thương hiệu và các thẻ bằng chứng." },
  },
};

// ---- render helper (dùng chung cho khung ghi chú và cửa sổ người trình bày) ----
(function () {
  const N = window.DECK_NOTES;
  const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  N.badge = (id) => (N.real.includes(id) ? '<span class="nb real">Ảnh chụp thật từ CommaDesk</span>' : '<span class="nb mock">Ảnh minh họa thiết kế</span>');
  N.auto = (f) => ({ say: String(f.description || "").split(/[;,]\s*|\s-\s/).map((x) => x.trim()).filter(Boolean).slice(0, 6), show: "" });
  N.html = function (id, byId) {
    const s = N.slides[id]; if (!s) return "<p>Chưa có ghi chú cho slide này.</p>";
    let h = `<div class="nt"><b>${s.min} phút</b><span>${esc(s.goal)}</span></div>`;
    if (s.say) h += `<h4>Nói gì</h4><ul>${s.say.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>`;
    (s.feats || []).forEach((fid) => {
      const f = (byId && byId[fid]) || { name: fid, code: fid }; const n = N.features[fid] || N.auto(f);
      h += `<h4>${esc(f.code || fid)} · ${esc(f.name)}</h4><div>${N.badge(fid)}</div><ul>${n.say.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>`;
    });
    if (s.qa && s.qa.length) h += `<h4>Câu hỏi khách có thể hỏi</h4>${s.qa.map(([q, a]) => `<div class="qa"><b>Hỏi: ${esc(q)}</b><p>Đáp: ${esc(a)}</p></div>`).join("")}`;
    if (s.next) h += `<h4>Chuyển ý</h4><p>${esc(s.next)}</p>`;
    return h;
  };
  N.css = `.nt{display:flex;gap:10px;align-items:center;margin-bottom:6px}.nt b{background:#4f46e5;color:#fff;border-radius:99px;padding:3px 10px;font-size:12px;white-space:nowrap}.nt span{font-weight:700}h4{margin:16px 0 6px;font-size:11px;letter-spacing:.12em;text-transform:uppercase;color:#6366f1}ul{margin:0;padding-left:18px;line-height:1.55}li{margin:4px 0}p{margin:4px 0;line-height:1.55}.qa{border-left:3px solid #c7d2fe;padding:4px 10px;margin:8px 0}.qa p{color:#475569}.nb{display:inline-block;border-radius:99px;padding:2px 9px;font-size:11px;font-weight:700;margin:2px 0 4px}.nb.real{background:#dcfce7;color:#15803d}.nb.mock{background:#fef3c7;color:#b45309}.sh{color:#64748b;font-style:italic}`;
})();
