# TỔNG HỢP TOÀN DIỆN: NÂNG CẤP HỆ THỐNG PAHT THEO 6 LUỒNG NGHIỆP VỤ BPMN & CHUẨN CỔNG DỊCH VỤ CÔNG QUỐC GIA

> **Dự án:** Hệ thống Tiếp nhận, Phân loại, Định tuyến Phản ánh & Dịch vụ công (PAHT)  
> **Thời gian chuẩn hóa:** 23/08/2026  
> **Phạm vi cập nhật:** Đồng bộ hóa toàn diện giữa **Quy trình Nghiệp vụ (Business / BPMN / Pháp lý)** và **Hệ thống Giao diện Thực thi (UI/UX / Cổng DVC / Workspace Cán bộ)**.

---

## MỤC LỤC
1. [I. Khung Kiến trúc & Nguyên tắc Vận hành Nghiệp vụ](#i-khung-kiến-trúc--nguyên-tắc-vận-hành-nghiệp-vụ)
2. [II. Đặc tả Chi tiết 5 Bước Tiền Xử Lý Chung](#ii-đặc-tả-chi-tiết-5-bước-tiền-xử-lý-chung)
3. [III. Đặc tả Nghiệp vụ & Giao diện Chi tiết 6 Luồng BPMN (A – F)](#iii-đặc-tả-nghiệp-vụ--giao-diện-chi-tiết-6-luồng-bpmn-a--f)
4. [IV. Ma trận Chuyển Luồng Liên Thông Động (Dynamic Transitions)](#iv-ma-trận-chuyển-luồng-liên-thông-động-dynamic-transitions)
5. [V. Ma trận Cấu hình SLA & Phân quyền Bảo mật](#v-ma-trận-cấu-hình-sla--phân-quyền-bảo-mật)
6. [VI. Nâng cấp Giao diện Chuẩn Cổng Dịch vụ công Quốc gia](#vi-nâng-cấp-giao-diện-chuẩn-cổng-dịch-vụ-công-quốc-gia)
7. [VII. Giải pháp Bàn làm việc Hàng đợi Đa hồ sơ (Chống Sót Việc)](#vii-giải-pháp-bàn-làm-việc-hàng-đợi-đa-hồ-sơ-chống-sót-việc)
8. [VIII. Bảng Ánh xạ Nghiệp vụ ⟷ Giao diện (Traceability Matrix)](#viii-bảng-ánh-xạ-nghiệp-vụ--giao-diện-traceability-matrix)
9. [IX. Danh mục Tệp đã Cập nhật & Hướng dẫn Trải nghiệm](#ix-danh-mục-tệp-đã-cập-nhật--hướng-dẫn-trải-nghiệm)

---

## I. KHUNG KIẾN TRÚC & NGUYÊN TẮC VẬN HÀNH NGHIỆP VỤ

```
                                  NGƯỜI DÂN (CITIZEN PORTAL)
                    [Nộp Hồ sơ 6 Luồng] ── [SOS P0 Khẩn cấp] ── [Tra cứu An toàn]
                                                │
                                                ▼ (API Tiếp nhận & Cấp mã)
                               ┌────────────────────────────────┐
                               │ BƯỚC 1 - 3: TIỀN XỬ LÝ AN TOÀN │
                               │ • Realtime Safety Check Engine │
                               │ • AI Multi-label & Intent Triage│
                               └────────────────┬───────────────┘
                                                │
                                                ▼
                               ┌────────────────────────────────┐
                               │ BƯỚC 4 - 5: TRUNG TÂM ĐIỀU PHỐI│
                               │ • Điều phối viên kiểm tra AI   │
                               │ • Flow Switcher (Đổi luồng)    │
                               │ • Giao Cơ quan Chủ trì & P.Hợp │
                               └────────────────┬───────────────┘
                                                │
         ┌───────────────┬──────────────┬───────┴──────┬──────────────┬──────────────┐
         ▼               ▼              ▼              ▼              ▼              ▼
     [Luồng A]       [Luồng B]      [Luồng C]      [Luồng D]      [Luồng E]      [Luồng F]
    Đội Quản lý     Phòng Tham     Ban Thanh tra   Thanh tra      Cơ quan CSĐT   Trung tâm Chỉ
      Đô thị          mưu GTVT        Quận         (Bảo mật)       Công an Quận   huy Cứu nạn
  (Khắc phục &     (Nghiên cứu &  (Luật Khiếu nại (Luật Tố cáo -  (Thông tư liên (SLA Khẩn cấp
   Nghiệm thu)      Tiếp thu)      - Đối thoại)   Masked Data)     tịch BCA/VKS)   P0 < 15 phút)
         │               │              │              │              │              │
         └───────────────┴──────────────┼──────────────┴──────────────┴──────────────┘
                                        ▼ (Tổng hợp kết quả & Ban hành)
                               ┌────────────────────────────────┐
                               │    NGƯỜI DÂN NHẬN KẾT QUẢ      │
                               │ • Ảnh Trước/Sau (Đánh giá sao) │
                               │ • Quyết định GQKN (Kèm file ký)│
                               │ • Văn bản tiếp thu / Báo tin   │
                               └────────────────────────────────┘
```

### Nguyên tắc nghiệp vụ cốt lõi:
1. **Một đầu mối tiếp nhận đa lĩnh vực nhưng phân về 01 luồng chính:** Người dân có thể gửi nội dung phức hợp (vừa phản ánh đường hỏng vừa kiến nghị chính sách), nhưng hệ thống và Điều phối viên sẽ phân loại vào 01 luồng nghiệp vụ xử lý chính.
2. **Cơ cấu Cơ quan Chủ trì (Lead) & Cơ quan Phối hợp (Co-operating):**
   - **01 Cơ quan Chủ trì:** Chịu trách nhiệm toàn diện về tiến độ, chất lượng giải quyết và ký ban hành kết quả cuối cùng.
   - **N Cơ quan Phối hợp:** Nhận phân công nhiệm vụ thành phần, có trách nhiệm khảo sát, thẩm định chuyên môn và gửi phản hồi cho Cơ quan Chủ trì trong thời hạn Sub-SLA.
3. **Tuân thủ Hành lang Pháp lý chuyên ngành:**
   - Luồng A theo Quy chế Quản lý Đô thị & Dịch vụ công.
   - Luồng B theo Quy chế Dân chủ ở cơ sở & Tiếp thu kiến nghị cử tri.
   - Luồng C tuân thủ chặt chẽ **Luật Khiếu nại 2011** (Thông báo thụ lý ➔ Kế hoạch xác minh ➔ Đối thoại ➔ Quyết định giải quyết).
   - Luồng D tuân thủ **Luật Tố cáo 2018** (Bảo vệ tuyệt đối bí mật danh tính người tố cáo).
   - Luồng E tuân thủ **Bộ luật Tố tụng Hình sự 2015** và Thông tư liên tịch về giải quyết tin báo tội phạm.
   - Luồng F áp dụng cơ chế **Fast-track P0**, bypass mọi thủ tục giấy tờ hành chính thông thường để ưu tiên cứu nạn tính mạng.

---

## II. ĐẶC TẢ CHI TIẾT 5 BƯỚC TIỀN XỬ LÝ CHUNG

| Bước | Diễn giải Nghiệp vụ (Business Rule) | Hiện thực hóa trên Giao diện (UI/UX) | Trạng thái Dữ liệu |
| :---: | :--- | :--- | :---: |
| **Bước 1: Nộp hồ sơ** | Người dân nhập tiêu đề, mô tả, vị trí GPS/bản đồ, thời gian, đính kèm ảnh/video/tài liệu scan, mức độ nguy hiểm và tùy chọn bảo mật. | Smart Form 4 bước tại [`gui-phan-anh`](file:///d:/CNTT/PAHT/modules/citizen-portal/gui-phan-anh/index.html) tự động thay đổi trường nhập liệu theo luồng chọn. | `DRAFT` ➔ `SUBMITTED` |
| **Bước 2: Hệ thống tiếp nhận** | Sinh mã định danh hồ sơ duy nhất (VD: `PA260528-00076`), kiểm tra tính hợp lệ của trường bắt buộc, mã hóa dữ liệu nhạy cảm. | Màn hình [`gui-thanh-cong`](file:///d:/CNTT/PAHT/modules/citizen-portal/gui-thanh-cong/index.html) cấp mã tra cứu, sao chép 1-chạm và hướng dẫn an tâm. | `RECEIVED` |
| **Bước 3: Safety Check** | Quét tự động từ khóa nguy cơ tính mạng, sập đổ, cháy nổ, bạo hành trẻ em, điện giật. | **Realtime Safety Warning Banner** xuất hiện ngay khi đang gõ text, hướng dẫn gọi các hotline khẩn cấp `114`, `113`, `115`, `111`. | `SAFETY_CHECKED` |
| **Bước 4: AI Triage** | Mô hình ngôn ngữ lớn phân loại Intent (A–F), tính điểm tin cậy (%), gán nhãn mức ưu tiên (`P0`–`P3`), đề xuất Cơ quan Chủ trì & Phối hợp. | Thẻ **AI Triage Proposal Box** hiển thị nổi bật trên màn hình Cán bộ với đầy đủ thông số dự đoán. | `AI_CLASSIFIED` |
| **Bước 5: Điều phối viên xác nhận** | Cán bộ Điều phối (IOC) kiểm tra đề xuất của AI, có quyền điều chỉnh luồng, chọn Đơn vị Chủ trì và thêm Đơn vị Phối hợp. | Modal **Flow Switcher** cho phép đổi luồng + Form chọn đơn vị chủ trì và danh sách đơn vị phối hợp có checkbox. | `DISPATCHED` / `ASSIGNED` |

---

## III. ĐẶC TẢ NGHIỆP VỤ & GIAO DIỆN CHI TIẾT 6 LUỒNG BPMN (A – F)

```
┌──────────────────────────────────────────────────────────────────────────────────────────────────┐
│                                 BẢNG SO SÁNH 6 LUỒNG NGHIỆP VỤ                                   │
├───────┬──────────────────────────┬─────────────────┬──────────────────────┬──────────────────────┤
│ Luồng │ Tên Nghiệp Vụ            │ Cơ Quan Chủ Trì │ Hành Động Trọng Tâm  │ Kết Quả Trả Cho Dân  │
├───────┼──────────────────────────┼─────────────────┼──────────────────────┼──────────────────────┤
│ **A** │ Phản ánh hiện trường     │ Đội QLĐT/Môi tr.│ Khảo sát & Khắc phục │ Ảnh Trước/Sau + 5★   │
│ **B** │ Kiến nghị / Góp ý        │ Phòng Tham mưu  │ Nghiên cứu & Tham vấn│ Công văn tiếp thu    │
│ **C** │ Khiếu nại hành chính     │ Ban Thanh tra   │ Đối thoại & Thụ lý   │ Quyết định giải quyết│
│ **D** │ Tố cáo sai phạm          │ Thanh tra (Mật) │ Xác minh Masked Data │ Kết luận an toàn     │
│ **E** │ Tố giác tội phạm         │ Cơ quan CSĐT    │ Điều tra & Bắt giữ   │ Thông báo tiến độ TTHS│
│ **F** │ Khẩn cấp / Cứu nạn P0    │ Chỉ huy 114/113 │ Xuất kích cứu nạn    │ Báo cáo an toàn      │
└───────┴──────────────────────────┴─────────────────┴──────────────────────┴──────────────────────┘
```

### 1. Luồng A – Phản ánh Hiện trường Dân sinh
* **Phạm vi áp dụng:** Đường sá hư hỏng, rác thải tồn đọng, đèn chiếu sáng tắt, cây xanh gãy đổ, cống nghẹt ngập úng, trật tự vỉa hè.
* **Quy trình xử lý (BPMN Lanes):**
  - *Người dân:* Gửi ảnh chụp hiện trường + tọa độ ➔ Theo dõi ➔ Nhận kết quả ➔ Đánh giá hài lòng 5 sao.
  - *Cơ quan Chủ trì (Đội QLĐT):* Cử tổ kỹ thuật xuống hiện trường ➔ Thi công khắc phục ➔ Chụp ảnh sau xử lý ➔ Nộp báo cáo nghiệm thu.
* **Giao diện thực thi:** Bàn làm việc Luồng A tại [`xu-ly-phan-anh`](file:///d:/CNTT/PAHT/modules/officer-portal/xu-ly-phan-anh/index.html), form đính kèm ảnh Trước/Sau.

### 2. Luồng B – Kiến nghị / Góp ý Quản lý
* **Phạm vi áp dụng:** Góp ý chính sách, đề xuất cải cách thủ tục hành chính, phương án tổ chức giao thông, quy hoạch đô thị.
* **Quy trình xử lý (BPMN Lanes):**
  - *Người dân:* Trình bày bất cập và giải pháp kiến nghị (không bắt buộc vị trí/ảnh).
  - *Cơ quan Chủ trì (Phòng Tham mưu):* Nghiên cứu tính khả thi ➔ Gửi phiếu tham vấn các đơn vị liên quan ➔ Soạn thảo công văn phản hồi.
* **Giao diện thực thi:** Form soạn công văn trả lời kèm phân loại: *Tiếp thu đưa vào kế hoạch / Ghi nhận nghiên cứu / Giải thích quy định pháp luật*.

### 3. Luồng C – Khiếu nại Hành chính (Luật Khiếu nại)
* **Phạm vi áp dụng:** Công dân yêu cầu xem xét lại quyết định hành chính (thu hồi đất, xử phạt VPHC, cấp phép) hoặc hành vi hành chính.
* **Quy trình xử lý chuẩn Luật:**
  1. *Kiểm tra điều kiện thụ lý:* Ra Thông báo Thụ lý hoặc Thông báo Từ chối thụ lý (nếu không đủ điều kiện).
  2. *Xác minh thực tế:* Thành lập Tổ xác minh khiếu nại.
  3. *Tổ chức Đối thoại:* Lên lịch và lập biên bản đối thoại trực tiếp giữa Lãnh đạo UBND với người khiếu nại.
  4. *Ban hành Quyết định giải quyết:* Tải lên file Quyết định (PDF có ký số) gửi cho công dân.
* **Giao diện thực thi:** Bộ 3 nút nghiệp vụ: `1. Thông báo Thụ lý` ➔ `2. Lên lịch Đối thoại` ➔ `3. Ban hành Quyết định (File đính kèm)`.

### 4. Luồng D – Tố cáo Sai phạm (Bảo vệ Người Tố cáo)
* **Phạm vi áp dụng:** Báo cáo hành vi vi phạm công vụ, tham nhũng, lạm quyền, nhũng nhiễu.
* **Chế độ bảo mật nghiêm ngặt (Privacy Sensitive):**
  - Giao diện áp dụng **Masked Data**: Tự động mã hóa và ẩn toàn bộ họ tên, SĐT, CCCD, địa chỉ của người tố cáo.
  - Chỉ cán bộ thanh tra có thẩm quyền bảo mật mới được phân quyền mở khóa thông tin gốc.
  - *Gateway rẽ nhánh:* Nút chức năng `Kiến nghị chuyển sang Luồng E` nếu xác minh thấy có dấu hiệu tội phạm hình sự.
* **Giao diện thực thi:** Khung cảnh báo bảo vệ danh tính màu vàng + Form ban hành kết luận tố cáo đã che chắn thông tin.

### 5. Luồng E – Tố giác / Tin báo về Tội phạm
* **Phạm vi áp dụng:** Cung cấp thông tin về cướp giật, ma túy, lừa đảo, rải đinh bẫy xe, hành vi xâm hại có dấu hiệu hình sự.
* **Quy trình xử lý:**
  - Tiếp nhận vào **Sổ thụ lý tin báo tội phạm** theo quy định Bộ luật TTHS.
  - Phân công Điều tra viên thụ lý ➔ Tiến hành xác minh nguồn tin / Bắt giữ đối tượng.
  - Ban hành Quyết định khởi tố vụ án hoặc Chuyển giao Viện Kiểm sát.
* **Giao diện thực thi:** Phiếu tiếp nhận nguồn tin tội phạm + Cập nhật tiến độ điều tra an toàn cho người báo tin.

### 6. Luồng F – Sự việc Khẩn cấp / Cứu nạn P0
* **Phạm vi áp dụng:** Cháy nổ đang diễn ra, sập đổ công trình, điện giật rò rỉ, bạo lực hung khí, trẻ em đang bị bạo hành/xâm hại.
* **Quy trình Fast-track SOS P0:**
  - Người dân bấm **Nút SOS 1-chạm** ➔ Tự động lấy tọa độ GPS tức thời.
  - Trung tâm Chỉ huy kích hoạt **Live Emergency Tracker** với đồng hồ đếm ngược SLA (15 phút tiếp nhận).
  - Điều động lực lượng ứng cứu (Xe chữa cháy 114, Cảnh sát 113, Cấp cứu 115).
  - *Gateway chuyển tiếp:* Sau khi hiện trường an toàn ➔ Chọn nút `Chuyển tiếp sau khẩn cấp` (sang Luồng A dọn dẹp hoặc Luồng E điều tra nguyên nhân).

---

## IV. MA TRẬN CHUYỂN LUỒNG LIÊN THÔNG ĐỘNG (DYNAMIC TRANSITIONS)

Hệ thống hỗ trợ Điều phối viên và Cán bộ thụ lý thực hiện đổi luồng linh hoạt khi phát hiện bản chất pháp lý khác:

| Từ Luồng Gốc | Phát hiện Dấu hiệu Nghiệp vụ | Chuyển sang Luồng Đích | Thao tác trên Giao diện |
| :---: | :--- | :---: | :--- |
| **Luồng A (Hiện trường)** | Phát hiện cây sắp đổ đè người, cột điện cháy nổ, nhà sắp sập. | ➔ **Luồng F (Khẩn cấp P0)** | Bấm `⇄ Đổi luồng` ➔ Chọn Luồng F ➔ Phát lệnh điều động 114/113. |
| **Luồng A / B** | Phát hiện có Quyết định hành chính xâm phạm trực tiếp quyền lợi. | ➔ **Luồng C (Khiếu nại)** | Bấm `⇄ Đổi luồng` ➔ Chọn Luồng C ➔ Chuyển Ban Thanh tra thụ lý. |
| **Luồng A / B / C** | Phát hiện cán bộ có hành vi tham nhũng, vòi vĩnh, lạm quyền. | ➔ **Luồng D (Tố cáo)** | Bấm `⇄ Đổi luồng` ➔ Kích hoạt chế độ Masked Data bảo mật người gửi. |
| **Luồng D (Tố cáo)** | Xác minh thấy số tiền chiếm đoạt lớn hoặc có tổ chức tội phạm. | ➔ **Luồng E (Tố giác tội phạm)** | Bấm nút `🚓 Kiến nghị chuyển sang Luồng E` ➔ Bàn giao Cơ quan CSĐT. |
| **Bất kỳ Luồng nào** | Phát hiện bạo lực đang xảy ra, trẻ em bị xâm hại tức thời. | ➔ **Luồng F (Cứu nạn P0)** | Kích hoạt cơ chế Fast-track SOS cứu nạn ngay lập tức. |

---

## V. MA TRẬN CẤU HÌNH SLA & PHÂN QUYỀN BẢO MẬT

### 1. Ma trận SLA chuẩn hóa 6 Luồng
* **Luồng F (Khẩn cấp P0):** Tiếp nhận `< 15 phút` · Can thiệp hiện trường `< 1 giờ`.
* **Luồng E (Tố giác tội phạm):** Tiếp nhận `< 2 giờ` · Bàn giao thụ lý điều tra `< 24 giờ`.
* **Luồng A (Hiện trường dân sinh):** Tiếp nhận `< 4 giờ` · Khảo sát & Khắc phục `< 48 giờ`.
* **Luồng B (Kiến nghị chính sách):** Tiếp nhận `< 24 giờ` · Nghiên cứu & Phản hồi `< 15 ngày`.
* **Luồng C (Khiếu nại hành chính):** Thụ lý `< 10 ngày` · Giải quyết lần 1 `< 30 ngày` (Luật Khiếu nại).
* **Luồng D (Tố cáo sai phạm):** Thụ lý `< 10 ngày` · Xác minh kết luận `< 30 ngày` (Luật Tố cáo).

### 2. Ma trận Phân quyền & Bảo mật dữ liệu
* **Cán bộ Điều phối (Dispatcher):** Toàn quyền xem và chuyển tiếp mọi luồng, nhưng bị che danh tính người tố cáo Luồng D.
* **Cán bộ Hiện trường / Tham mưu (Luồng A, B):** Chỉ xem các hồ sơ phân công cho đơn vị mình.
* **Cán bộ Thanh tra Bảo mật (Luồng D):** Được phân quyền giải mã xem thông tin người tố cáo để phục vụ xác minh.
* **Điều tra viên Công an (Luồng E):** Tiếp cận hồ sơ tố giác tội phạm, dữ liệu được cô lập khỏi cổng công cộng.
* **Trực ban Tác chiến (Luồng F):** Quyền phát lệnh điều động khẩn cấp phương tiện cứu nạn 24/7.

---

## VI. NÂNG CẤP GIAO DIỆN CHUẨN CỔNG DỊCH VỤ CÔNG QUỐC GIA

Giao diện Cổng Người dân ([`modules/citizen-portal/`](file:///d:/CNTT/PAHT/modules/citizen-portal/)) đã được nâng cấp đồng bộ theo tiêu chuẩn Cổng Dịch vụ công:

1. **Thanh Quốc gia & Tiêu ngữ (`gov-topbar`):**  
   `🇻🇳 CỘNG HÒA XÃ HỘI CHỦ NGHĨA VIỆT NAM — Độc lập - Tự do - Hạnh phúc` + Nút `★ Đăng nhập bằng VNeID` + Hotline `1022`.
2. **Nhận diện Thương hiệu Hành chính:**  
   Biểu trưng Quốc huy mạ vàng viền đỏ đô (`#A31D1D`), Tiêu đề cơ quan: **ỦY BAN NHÂN DÂN THÀNH PHỐ HÀ NỘI**.
3. **Hero Banner & Master Lookup Bar:**  
   Họa tiết Trống đồng Đông Sơn mờ chìm trang trọng. Ô tìm kiếm trung tâm hỗ trợ tra cứu tiến độ bằng **Mã hồ sơ** hoặc **Số CCCD/Định danh**.
4. **Bảng Thống kê Điều hành Thời gian thực (Live Metrics):**  
   - Tổng hồ sơ tiếp nhận: `142.580` (+842 hôm nay).
   - Tỷ lệ giải quyết đúng hạn: `98.6%`.
   - Mức độ hài lòng: `99.2%` (★ ★ ★ ★ ★).
   - Thời gian xử lý trung bình: `1.8 Ngày`.
5. **Chân trang Nhà nước (Official Footer):**  
   Thông tin cơ quan chủ quản UBND Thành phố, Trung tâm Điều hành Thông minh (IOC), Hotline tiếp nhận 24/7 và bản quyền cổng.

---

## VII. GIẢI PHÁP BÀN LÀM VIỆC HÀNG ĐỢI ĐA HỒ SƠ (CHỐNG SÓT VIỆC)

Khắc phục triệt để nhược điểm hiển thị đơn lẻ, màn hình [`xu-ly-phan-anh`](file:///d:/CNTT/PAHT/modules/officer-portal/xu-ly-phan-anh/index.html) được thiết kế theo cấu trúc **Master-Detail Inbox Queue**:

```
┌─────────────────────────────────────────────────────────────────────────────────────────────┐
│ [🛣️ Luồng A: 5 hồ sơ] [💡 Luồng B: 3] [⚖️ Luồng C: 4] [🛡️ Luồng D: 2] [🚓 Luồng E: 3] [🚨 Luồng F: 1]│
├─────────────────────────────────────────┬───────────────────────────────────────────────────┤
│ 📋 CỘT TRÁI: HÀNG ĐỢI HỒ SƠ CỦA ĐƠN VỊ  │ 📝 CỘT PHẢI: CHI TIẾT & THAO TÁC NỘP KẾT QUẢ      │
│ (Tìm kiếm, lọc theo Trạng thái & SLA)   │                                                   │
│                                         │ • Hiển thị chi tiết nội dung, ảnh chụp, tọa độ GPS│
│ • [PA260528-00076] Ổ gà Nguyễn Trãi (P2)│ • Ý kiến chỉ đạo từ Điều phối viên                │
│ • [PA260528-00049] Nắp cống sụt lún (P1)│                                                   │
│ • [PA260527-00031] Rác thải Nghĩa Tân(P2│ • FORM NGHIỆP VỤ & NÚT GỬI KẾT QUẢ CHO DÂN:       │
│ • [PA260527-00022] Cây gãy đường Láng(P1│   - Luồng A: Upload ảnh Trước/Sau ➔ Nghiệm thu    │
│ • [PA260526-00015] Đèn đường H.Cầu (P3) │   - Luồng C: Quyết định thụ lý ➔ Ký Quyết định    │
│   (Click vào hồ sơ nào để xử lý hồ sơ đó│   - Luồng D/E: Kết luận bảo mật / Khởi tố CSĐT    │
└─────────────────────────────────────────┴───────────────────────────────────────────────────┘
```

* **Lợi ích:** Cán bộ có thể kiểm soát toàn bộ danh sách hồ sơ được giao, lọc nhanh các hồ sơ sắp hết hạn SLA, xử lý liên tục từng hồ sơ và gửi kết quả trả ngược về cho người dân mà không cần chuyển trang.

---

## VIII. BẢNG ÁNH XẠ NGHIỆP VỤ ⟷ GIAO DIỆN (TRACEABILITY MATRIX)

| Giai đoạn BPMN | Vai trò thực hiện | Màn hình Giao diện tương ứng | Thao tác / Chức năng chính | Kết quả đầu ra |
| :--- | :--- | :--- | :--- | :--- |
| **Gửi ý kiến / PAHT** | Người dân | [`gui-phan-anh`](file:///d:/CNTT/PAHT/modules/citizen-portal/gui-phan-anh/index.html) | Chọn 1 trong 6 luồng ➔ Nhập form động ➔ Nhận cảnh báo Safety Check. | Hồ sơ hợp lệ được ghi nhận vào DB. |
| **Cấp mã tra cứu** | Hệ thống | [`gui-thanh-cong`](file:///d:/CNTT/PAHT/modules/citizen-portal/gui-thanh-cong/index.html) | Tự động sinh mã định danh `PA-XXXX` và khởi tạo tiến trình xử lý. | Mã hồ sơ cho người dân theo dõi. |
| **Điều phối & Triage** | Điều phối viên | [`dashboard`](file:///d:/CNTT/PAHT/modules/officer-portal/dashboard/index.html) | Xem gợi ý AI Triage ➔ Đổi luồng qua Flow Switcher ➔ Phân công Đơn vị Chủ trì & Phối hợp. | Hồ sơ chuyển vào Hàng đợi của Cơ quan Chủ trì. |
| **Xử lý chuyên sâu** | Cán bộ Cơ quan Thụ lý | [`xu-ly-phan-anh`](file:///d:/CNTT/PAHT/modules/officer-portal/xu-ly-phan-anh/index.html) | Chọn hồ sơ trong hàng đợi ➔ Thực hiện nghiệp vụ đặc thù ➔ Bấm nút gửi kết quả. | Báo cáo nghiệm thu / Quyết định ký số / Công văn. |
| **Nhận kết quả & Đánh giá** | Người dân | [`chi-tiet-phan-anh`](file:///d:/CNTT/PAHT/modules/citizen-portal/chi-tiet-phan-anh/index.html) | Xem so sánh ảnh Trước/Sau hoặc tải Quyết định giải quyết ➔ Chấm điểm sao hài lòng. | Đóng hồ sơ hoàn tất quy trình. |

---

## IX. DANH MỤC TỆP ĐÃ CẬP NHẬT & HƯỚNG DẪN TRẢI NGHIỆM

### 1. Danh sách tệp cốt lõi đã chỉnh sửa & tạo mới
1. [`modules/citizen-portal/government-theme.css`](file:///d:/CNTT/PAHT/modules/citizen-portal/government-theme.css): Bộ Design Tokens chuẩn Cổng Dịch vụ công Quốc gia (Đỏ đun, Vàng kim, Topbar, Search box, Live Metrics, Footer).
2. [`modules/citizen-portal/fidelity.css`](file:///d:/CNTT/PAHT/modules/citizen-portal/fidelity.css): Style cho 6 Luồng BPMN, nút SOS nhấp nháy, Safety Warning Alert, Flow Selector Cards.
3. [`modules/citizen-portal/citizen.js`](file:///d:/CNTT/PAHT/modules/citizen-portal/citizen.js): Toàn bộ logic Form động 6 luồng, Realtime Safety Check Engine, Tra cứu bảo mật Luồng D/E, DVC Footer.
4. [`modules/officer-portal/officer-workspace.css`](file:///d:/CNTT/PAHT/modules/officer-portal/officer-workspace.css): Style bảng AI Triage, nhãn ưu tiên P0-P3, Flow Tags, đồng hồ đếm ngược Live SLA Tracker.
5. [`modules/officer-portal/officer-workspace.js`](file:///d:/CNTT/PAHT/modules/officer-portal/officer-workspace.js): Tích hợp AI Triage Proposal, Flow Switcher Modal, Phân công Lead & Cooperating.
6. [`modules/officer-portal/xu-ly-phan-anh/index.html`](file:///d:/CNTT/PAHT/modules/officer-portal/xu-ly-phan-anh/index.html): **Bàn làm việc 6 Cơ quan nghiệp vụ thụ lý** theo cấu trúc Split-view Hàng đợi đa hồ sơ (Master-Detail).
7. [`modules/system-admin/sla-escalation/mock-data.js`](file:///d:/CNTT/PAHT/modules/system-admin/sla-escalation/mock-data.js): Ma trận SLA chuẩn hóa 6 Luồng.
8. [`modules/system-admin/cau-hinh-ai/index.html`](file:///d:/CNTT/PAHT/modules/system-admin/cau-hinh-ai/index.html): Cấu hình AI Triage Confidence & Bộ quy tắc từ khóa Safety Engine.

### 2. Các liên kết trải nghiệm trực tiếp trên trình duyệt (Cổng 8080)
* 🌐 **Trang chủ Cổng DVC Người dân:** [http://localhost:8080/modules/citizen-portal/trang-chu/index.html](http://localhost:8080/modules/citizen-portal/trang-chu/index.html)
* 📋 **Biểu mẫu Nộp hồ sơ 6 Luồng & SOS P0:** [http://localhost:8080/modules/citizen-portal/gui-phan-anh/index.html](http://localhost:8080/modules/citizen-portal/gui-phan-anh/index.html)
* 🔍 **Tra cứu Hồ sơ DVC & Bảo mật Luồng D/E:** [http://localhost:8080/modules/citizen-portal/tra-cuu-phan-anh/index.html](http://localhost:8080/modules/citizen-portal/tra-cuu-phan-anh/index.html)
* 🏛️ **Cổng Tiếp nhận & Điều phối Trung gian (AI Triage):** [http://localhost:8080/modules/officer-portal/dashboard/index.html](http://localhost:8080/modules/officer-portal/dashboard/index.html)
* 🏢 **Bàn làm việc Cơ quan Nghiệp vụ Thụ lý (Hàng đợi đa hồ sơ):** [http://localhost:8080/modules/officer-portal/xu-ly-phan-anh/index.html](http://localhost:8080/modules/officer-portal/xu-ly-phan-anh/index.html)
* ⚙️ **Quản trị Ma trận SLA & Cấu hình AI:** [http://localhost:8080/modules/system-admin/sla-escalation/index.html](http://localhost:8080/modules/system-admin/sla-escalation/index.html)
