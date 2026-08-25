# KẾ HOẠCH TỔNG THỂ & ĐẶC TẢ KIẾN TRÚC: BÊN THỨ 3 & LUỒNG XỬ LÝ (PAHT SYSTEM)

Tài liệu này tổng hợp toàn diện thiết kế kiến trúc, ma trận nghiệp vụ, phân quyền và cơ chế tương tác cho **Bên thứ 3 (Đơn vị thực thi / Cơ quan chuyên trách)** trong hệ thống Phản Ánh Hiện Trường (PAHT).

---

## 1. TỔNG QUAN LUỒNG VẬN HÀNH TOÀN TRÌNH (END-TO-END WORKFLOW)

### 1.1. Sơ đồ Khối Trực Quan (Từng Bước Nghiệp Vụ)

```
 ┌──────────────────────────────────────────────────────────────────────────────────────────────────┐
 │ 👤 BƯỚC 1: NGƯỜI DÂN                                                                             │
 │    - Gửi thông tin: Nội dung mô tả + Hình ảnh/Video + Tọa độ GPS                                 │
 └────────────────────────────────┬─────────────────────────────────────────────────────────────────┘
                                  │
                                  ▼
 ┌──────────────────────────────────────────────────────────────────────────────────────────────────┐
 │ 🤖 BƯỚC 2: AI + ALGORITHM + FLOW ENGINE (PHÂN LOẠI & ĐỀ XUẤT 6 LUỒNG CHÍNH THỨC)                 │
 │    - Phân tích NLP & Ý định (Intent): Bóc tách từ khóa pháp lý, cảm xúc, mức độ nguy hiểm        │
 │    - Thuật toán GIS: Map vị trí vào Địa giới hành chính Phường/Xã/Quận                           │
 │                                                                                                  │
 │    👉 TỰ ĐỘNG PHÂN LOẠI VÀO 1 TRONG 6 LUỒNG NGHIỆP VỤ:                                           │
 │       • [Luồng A] - Phản ánh dân sinh / hiện trường (Rác, đường hỏng, cây xanh, đèn...)         │
 │       • [Luồng B] - Kiến nghị / góp ý quản lý (Đề xuất chính sách, quy hoạch đô thị)             │
 │       • [Luồng C] - Khiếu nại (Quyết định hành chính, chậm trễ TTHC)                             │
 │       • [Luồng D] - Tố cáo (Hối lộ, tham nhũng, cán bộ vòi vĩnh) -> ẨN DANH & MẬT                │
 │       • [Luồng E] - Tố giác / tin báo về tội phạm (Ma túy, cờ bạc, lừa đảo) -> BẢO MẬT CAO       │
 │       • [Luồng F] - Khẩn cấp / bảo vệ đặc biệt (Bạo hành trẻ em, cháy, sạt lở) -> BÁO ĐỘNG P0    │
 │                                                                                                  │
 │    📦 ĐÓNG GÓI "BẢN BÁO CÁO ĐỀ XUẤT": Luồng (A-F) + Cơ quan tiếp nhận + Cấp bảo mật + SLA         │
 └────────────────────────────────┬─────────────────────────────────────────────────────────────────┘
                                  │
                                  ▼
 ┌──────────────────────────────────────────────────────────────────────────────────────────────────┐
 │ 👨‍💼 BƯỚC 3: CỔNG TRUNG GIAN (CÁN BỘ ĐIỀU PHỐI DUYỆT)                                             │
 │    - Xem Báo cáo Đề xuất phân loại của AI                                                        │
 │    - 🟢 Nếu chuẩn xác (Không cần sửa)  ──>  Bấm [ ✅ 1-CLICK DUYỆT ]                              │
 │    - 🟡 Nếu cần điều chỉnh             ──>  [ ✏️ Sửa Luồng A-F / Sửa Cơ quan ] rồi Duyệt         │
 └────────────────────────────────┬─────────────────────────────────────────────────────────────────┘
                                  │
                                  ▼
 ┌──────────────────────────────────────────────────────────────────────────────────────────────────┐
 │ 🏢 BƯỚC 4: BÊN THỨ 3 (ĐƠN VỊ THỰC THI TIẾP NHẬN THEO ĐÚNG LUỒNG ĐÃ ĐƯỢC CHỐT)                   │
 │    - Luồng A ──> Đơn vị Tiện ích/Phường xuất quân sửa chữa, dọn dẹp hiện trường                  │
 │    - Luồng B ──> Phòng chuyên môn tiếp thu, trả lời văn bản góp ý                                │
 │    - Luồng C ──> Thanh tra/Lãnh đạo thụ lý giải quyết khiếu nại theo luật                        │
 │    - Luồng D ──> Ủy ban Kiểm tra/Thanh tra xác minh tố cáo (Cơ chế Mật, ẩn PII)                  │
 │    - Luồng E ──> Cơ quan Công an tiếp nhận xử lý tin báo tội phạm (Quy trình trinh sát)          │
 │    - Luồng F ──> Lực lượng 114/113/Cấp cứu kích hoạt ứng cứu tức thì (5 - 15 phút)               │
 └────────────────────────────────┬─────────────────────────────────────────────────────────────────┘
                                  │
                                  ▼
 ┌──────────────────────────────────────────────────────────────────────────────────────────────────┐
 │ 📸 BƯỚC 5: BÁO CÁO KẾT QUẢ & PHẢN HỒI DÂN                                                        │
 │    - Tải ảnh Before/After (Luồng A) hoặc Văn bản kết luận/xử lý (Luồng B,C,D,E,F)                │
 │    - Hệ thống gửi thông báo kết quả tức thì về thiết bị của Người dân                            │
 └────────────────────────────────┬─────────────────────────────────────────────────────────────────┘
                                  │
                                  ▼
 ┌──────────────────────────────────────────────────────────────────────────────────────────────────┐
 │ ⭐ BƯỚC 6: ĐÁNH GIÁ & ĐÓNG HỒ SƠ                                                                 │
 │    - 🟢 Dân chấm 4 - 5 sao  ──>  ✅ ĐÓNG HỒ SƠ                                                   │
 │    - 🔴 Dân chấm 1 - 2 sao  ──>  ⚠️ KHIẾU NẠI KẾT QUẢ (Mở lại hồ sơ chuyển Trung gian kiểm tra)  │
 └──────────────────────────────────────────────────────────────────────────────────────────────────┘
```

---

### 1.2. Sơ đồ Kiến trúc Điều hướng (Mermaid Architecture Diagram)

```mermaid
graph TD
    A["👤 1. NGƯỜI DÂN<br/>Gửi phản ánh (Ảnh + GPS)"]
    
    B["🤖 2. AI + ALGORITHM + FLOW ENGINE<br/>Đóng gói Báo cáo Đề xuất:<br/>(Lĩnh vực + Cơ quan + Địa chỉ + Luồng + SLA)"]
    
    C{"👨‍💼 3. CỔNG TRUNG GIAN<br/>Cán bộ duyệt Báo cáo"}
    
    D["🏢 4. BÊN THỨ 3<br/>Tiếp nhận & Thực thi"]
    
    E["📸 5. NGHIỆM THU<br/>Tải ảnh After & Báo cáo kết quả"]
    
    F{"⭐ 6. DÂN ĐÁNH GIÁ"}
    
    G["✅ ĐÓNG HỒ SƠ<br/>(4 - 5 Sao)"]
    H["⚠️ MỞ LẠI HỒ SƠ<br/>(1 - 2 Sao Khiếu nại)"]

    A --> B
    B --> C
    
    C -->|✅ Đúng: 1-Click Duyệt| D
    C -->|✏️ Chưa đúng: Sửa rồi Duyệt| D
    
    D --> E
    E --> F
    
    F -->|Hài lòng| G
    F -->|Chưa đạt| H
    H -.->|Trả về kiểm tra lại| C

    %% Styling
    style A fill:#e1f5fe,stroke:#0288d1,stroke-width:2px;
    style B fill:#ede7f6,stroke:#7e57c2,stroke-width:2px;
    style C fill:#fff3e0,stroke:#fb8c00,stroke-width:2px;
    style D fill:#e8f5e9,stroke:#43a047,stroke-width:2px;
    style E fill:#e0f2f1,stroke:#00897b,stroke-width:2px;
    style F fill:#fce4ec,stroke:#d81b60,stroke-width:2px;
    style G fill:#c8e6c9,stroke:#2e7d32,stroke-width:2px;
    style H fill:#ffcdd2,stroke:#c62828,stroke-width:2px;
```

---

## 2. PHÂN LOẠI 4 NHÓM "BÊN THỨ 3" TRONG HỆ THỐNG

Bên thứ 3 được phân thành 4 nhóm theo thẩm quyền và tính chất pháp lý:

| Nhóm | Phân loại | Đơn vị đại diện | Thẩm quyền & Căn cứ xử lý | Các vụ việc điển hình |
| :--- | :--- | :--- | :--- | :--- |
| **Nhóm 1** | **Cơ quan Quản lý Nhà nước** | UBND Phường/Xã/Quận, Đội Trật tự Đô thị, Công an, Phòng TN&MT, Thanh tra GTVT | Thẩm quyền hành chính, xử phạt vi phạm hành chính (VPHC), cưỡng chế | Lấn chiếm vỉa hè, tiếng ồn, xây dựng không phép, tệ nạn, trật tự xã hội |
| **Nhóm 2** | **Doanh nghiệp Tiện ích Đô thị** | URENCO (Môi trường), Thoát nước, Cấp nước, Cây xanh, Điện lực (EVN), Chiếu sáng | Hợp đồng đặt hàng dịch vụ công ích từ ngân sách nhà nước, giấy phép hạ tầng | Bãi rác tự phát, cống sụp, ngập nước, cây xanh gãy đổ, đứt dây điện, đèn đường hỏng |
| **Nhóm 3** | **Doanh nghiệp Tư nhân / Nhà thầu** | Nhà thầu thi công hạ tầng giao thông, Nhà mạng viễn thông (VNPT, Viettel, FPT), BOT | Nghĩa vụ bảo hành công trình theo hợp đồng, giấy phép ngầm hóa cáp | Ổ gà/sụt lún đường đang thi công/bảo hành, bó cáp viễn thông chùng võng |
| **Nhóm 4** | **Ban Quản lý Nội khu / Tự quản** | BQL Khu đô thị (Vinhomes, Ecopark...), BQL KCN, BQL Tòa nhà chung cư, BQL Chợ | Nội quy nội khu, quyền sở hữu tư nhân, cam kết hợp đồng dịch vụ cư dân | Sự cố phát sinh hoàn toàn bên trong ranh giới tự quản |

---

## 3. MÔ HÌNH VẬN HÀNH & PHÂN QUYỀN BÊN THỨ 3: 1 ROLE DUY NHẤT (ĐỀ XUẤT TỐI ƯU) VS NHIỀU ROLE

### 3.1. Bảng So sánh Chiến lược Phân quyền (Dành cho Họp Thảo luận)

| Tiêu chí | 🌟 PHƯƠNG ÁN 1: 1 ROLE DUY NHẤT (ĐỀ XUẤT TỐI ƯU) | PHƯƠNG ÁN 2: NHIỀU ROLE (SỐ HÓA 100%) |
| :--- | :--- | :--- |
| **Cơ chế vận hành** | **1 Cán bộ Đầu mối Đơn vị** nhận trên Web $\rightarrow$ Giao việc nội bộ qua Zalo/Bộ đàm $\rightarrow$ Nhận ảnh $\rightarrow$ Cập nhật lên PAHT | **Web Admin** gán việc số hóa $\rightarrow$ **Công nhân hiện trường** cài Mobile App riêng để nhận task và chụp ảnh |
| **Tính khả thi thực tế** | ⭐⭐⭐⭐⭐ **Cực kỳ cao.** Công nhân vệ sinh, thợ đào cống, trật tự viên lớn tuổi... không cần phải học dùng app. Phù hợp văn hóa Zalo Group tại VN. | ⭐⭐ **Rất khó triển khai.** Công nhân lao động phổ thông ngại cài app, quên mật khẩu, thiết bị yếu. |
| **Chi phí & Thời gian làm** | ⭐⭐⭐⭐⭐ **Gọn nhẹ, hoàn thành nhanh.** Chỉ cần phát triển 1 giao diện Web Single Dashboard. | ⭐⭐ **Tốn kém, kéo dài.** Phải phát triển và duy trì song song Web Admin + Mobile App cho Thợ. |
| **Quản trị tài khoản** | Mỗi phường / công ty chỉ cần **1 đến 2 tài khoản đầu mối**. Dễ bàn giao, bảo mật. | Phải tạo, phân quyền và quản lý tài khoản cho **hàng trăm công nhân/kỹ thuật viên**. |
| **Độ trễ vận hành** | 🚀 **Rất nhanh.** Triển khai sử dụng được ngay không cần đào tạo phức tạp. | ⏳ Phải tổ chức nhiều đợt tập huấn cho toàn bộ công nhân hiện trường. |

---

### 3.2. Thiết kế Chi tiết: Giao diện 1 Role Duy nhất (Single Unified Dashboard)

Trong phương án 1 Role, Cán bộ Đầu mối của Bên thứ 3 chỉ cần làm việc trên **1 màn hình duy nhất chia làm 3 cột trực quan**:

```
┌───────────────────────────────────────────────────────────────────────────────────────────────────────┐
│                    GIAO DIỆN TÁC NGHIỆP 1 MÀN HÌNH DUY NHẤT (BÊN THỨ 3)                              │
├──────────────────────────┬─────────────────────────────────────┬──────────────────────────────────────┤
│ 1. HỘP THƯ CÔNG VIỆC     │ 2. CHI TIẾT PHẢN ÁNH CỦA DÂN        │ 3. KHUNG HÀNH ĐỘNG & BÁO CÁO KẾT QUẢ │
│ (Inbox & Phân loại)      │ (Nội dung + Ảnh + Vị trí GPS)       │ (Xử lý & Phản hồi Dân)               │
├──────────────────────────┼─────────────────────────────────────┼──────────────────────────────────────┤
│ 🔴 #PAHT-8890 [P0 - Cháy]│ 🏷️ Lĩnh vực: Môi trường (Rác thải)  │ 🔀 CHUYỂN LUỒNG XỬ LÝ:               │
│    SLA còn: 15 phút      │ 📍 Địa chỉ: 123 Nguyễn Huệ, P. Bến  │ [❌ Từ chối/Sai tuyến] [🤝 Phối hợp] │
│                          │    Nghé, Quận 1 (Bản đồ GIS)        │ [📅 Đưa vào Kế hoạch vốn dài hạn]    │
│ 🟡 #PAHT-8899 [P1 - Cống]│                                     │                                      │
│    SLA còn: 03h 45m      │ 📝 Mô tả của dân:                   │ ──────────────────────────────────── │
│                          │ "Bãi rác tự phát bốc mùi hôi thối,  │ 📤 BÁO CÁO KẾT QUẢ HIỆN TRƯỜNG:      │
│ 🟢 #PAHT-8901 [P2 - Cáp] │  chắn một nửa lối đi bộ."           │ 1. Tải ảnh Sau xử lý (After Photo):  │
│    SLA còn: 23h 10m      │                                     │    [ 📁 Chọn ảnh từ máy tính/Zalo ]  │
│                          │ 🖼️ Ảnh hiện trường ban đầu (Before):│ 2. Nội dung phản hồi công dân:       │
│                          │ [ Ảnh đống rác ngập vỉa hè ]        │    [ Đơn vị đã thu dọn sạch sẽ...  ] │
│                          │                                     │                                      │
│                          │                                     │ 🚀 [ GỬI KẾT QUẢ & ĐÓNG HỒ SƠ ]      │
└──────────────────────────┴─────────────────────────────────────┴──────────────────────────────────────┘
```

* **Luồng thao tác thực tế của Cán bộ Bên thứ 3:**
  1. **Bước 1:** Nhìn Cột 1 $\rightarrow$ Bấm chọn hồ sơ cần xử lý (ưu tiên theo màu P0 đỏ / P1 vàng).
  2. **Bước 2:** Đọc thông tin ở Cột 2 $\rightarrow$ Nhắn tin Zalo / Gọi bộ đàm điều động anh em hiện trường đi làm.
  3. **Bước 3:** Đội hiện trường làm xong, gửi ảnh chụp qua Zalo $\rightarrow$ Cán bộ lưu ảnh về máy tính, tải lên Cột 3 và bấm **[GỬI KẾT QUẢ]**.
  4. Hệ thống tự động thông báo ngay lập tức cho Người dân kèm ảnh bằng chứng!

---

## 4. MA TRẬN ĐẶC TẢ 6 KỊCH BẢN XỬ LÝ (THE 6 CASE WORKFLOWS)

```
                                  ┌──────────────────────────────┐
                                  │   HỒ SƠ ĐÃ ĐƯỢC PHÂN PHỐI    │
                                  └──────────────┬───────────────┘
                                                 │
          ┌──────────────────────┬───────────────┴───────────────┬──────────────────────┐
          ▼                      ▼                               ▼                      ▼
    [1. TIÊU CHUẨN]        [2. TỪ CHỐI]                  [3. PHỐI HỢP]           [4. KẾ HOẠCH VỐN]
    (Standard Flow)       (Re-route Flow)             (Coordination Flow)        (Scheduled Flow)
          │                      │                               │                      │
          ▼                      ▼                               ▼                      ▼
    [5. KHẨN CẤP P0]       [6. BẢO MẬT]
    (Emergency Flow)     (Sensitive Flow)
```

### Chi tiết từng luồng:

#### Luồng 1: Xử lý Tiêu chuẩn (Standard Flow - Happy Path)
* **Kích hoạt khi:** Sự việc rõ ràng, thuộc đúng thẩm quyền và nguồn lực xử lý ngay trong ngày.
* **Các bước:** Tiếp nhận $\rightarrow$ Giao việc nội bộ $\rightarrow$ Xử lý hiện trường $\rightarrow$ Chụp ảnh nghiệm thu $\rightarrow$ Báo cáo hoàn tất.
* **Thời gian SLA chuẩn:** Thường từ 4h - 48h tùy mức độ ưu tiên.

#### Luồng 2: Từ chối & Chuyển tuyến (Reject & Re-route Flow)
* **Kích hoạt khi:** Cán bộ trung gian phân nhầm đơn vị, hoặc vị trí nằm ngoài địa giới hành chính.
* **Các bước:** Bên thứ 3 bấm `Reject` $\rightarrow$ Điền lý do pháp lý/căn cứ $\rightarrow$ Đề xuất đơn vị đúng $\rightarrow$ Trả về hòm thư Cán bộ Trung gian để duyệt chuyển tuyến.
* **Trạng thái báo dân:** *"Hệ thống đang chuyển tiếp hồ sơ sang đơn vị có thẩm quyền phù hợp."*

#### Luồng 3: Phối hợp Liên ngành (Inter-Agency Coordination Flow)
* **Kích hoạt khi:** Hiện trường phức tạp liên quan nhiều đơn vị (Ví dụ: Cây đổ đè đường điện và cáp viễn thông).
* **Các bước:** Đơn vị chủ trì tạo `Coordination Request` $\rightarrow$ Hệ thống gán các đơn vị phối hợp $\rightarrow$ Mỗi đơn vị hoàn thành task chuyên môn của mình $\rightarrow$ Đơn vị chủ trì tổng hợp kết quả đóng hồ sơ.
* **Trạng thái báo dân:** *"Đang phối hợp đa ngành (Điện lực + Cây xanh) để xử lý dứt điểm."*

#### Luồng 4: Kế hoạch Vốn / Dự án Dài hạn (Scheduled / Budget Planned Flow)
* **Kích hoạt khi:** Sự cố quy mô lớn (sửa cầu, nâng cấp 2km đường cống ngập), cần lập dự án đầu tư công.
* **Các bước:** Đơn vị đính kèm Quyết định phê duyệt dự án/chủ trương đầu tư $\rightarrow$ Cập nhật tiến độ dự kiến (Quý/Năm) $\rightarrow$ Đóng hồ sơ ở trạng thái `Đã ghi nhận kế hoạch`.
* **Trạng thái báo dân:** *"Đã đưa vào kế hoạch đầu tư công theo QĐ số... Dự kiến triển khai Quý...".*

#### Luồng 5: Khẩn cấp P0 (Emergency / Rapid Response Flow)
* **Kích hoạt khi:** Nguy cơ đe dọa tính mạng, sập nhà, cháy nổ, khí gas rò rỉ.
* **Các bước:** Hệ thống kích hoạt còi báo động $\rightarrow$ Xuất quân trong 5–15 phút (bỏ qua thủ tục giấy tờ) $\rightarrow$ Live update hiện trường.
* **Trạng thái báo dân:** *"🚨 Lực lượng phản ứng nhanh đang tiếp cận hiện trường (Dự kiến 5-10 phút)".*

#### Luồng 6: Nhạy cảm / Bảo mật (RESTRICTED / Sensitive Case Flow)
* **Kích hoạt khi:** Tố cáo tham nhũng, tệ nạn xã hội, điểm nóng tội phạm, bạo lực trẻ em.
* **Các bước:** Áp dụng cơ chế **Default Deny** (Ẩn toàn bộ SĐT, tên, địa chỉ người dân) $\rightarrow$ Chỉ cán bộ được cấp quyền mới thụ lý $\rightarrow$ Không công khai ảnh kết quả nhạy cảm lên cổng thông tin chung.

---

## 5. CƠ CHẾ CẬP NHẬT TIẾN ĐỘ & TƯƠNG TÁC NGƯỜI DÂN (CITIZEN INTERACTION)

### 5.1. Dòng thời gian Cột mốc (Milestone Timeline)
Người dân theo dõi trạng thái qua 5 cột mốc chính:

$$\text{1. Đã gửi} \longrightarrow \text{2. Đã tiếp nhận} \longrightarrow \text{3. Đang xử lý} \longrightarrow \text{4. Đã xử lý xong} \longrightarrow \text{5. Đánh giá hài lòng}$$

### 5.2. Minh chứng kết quả (Proof of Work)
Bảo đảm tính trung thực bằng cơ chế xác thực kép:
* **Ảnh Trước (Before):** Do người dân gửi.
* **Ảnh Sau (After):** Do Bên thứ 3 chụp qua app/Zalo (khớp vị trí GPS và thời gian xử lý).

### 5.3. Vòng lặp Đánh giá & Khiếu nại (Rating & Appeal Loop)
* **Đánh giá 4 - 5 sao:** Hồ sơ hoàn tất thành công, ghi nhận KPI cho Bên thứ 3.
* **Đánh giá 1 - 2 sao hoặc Bấm "Chưa hoàn thành":**
  * Yêu cầu người dân chụp ảnh hiện trạng thực tế.
  * Tự động **Mở lại hồ sơ (Re-open)** $\rightarrow$ Đẩy cảnh báo về Cán bộ Điều phối Trung tâm để thanh tra, xử lý đơn vị làm ẩu.

---

## 6. THIẾT KẾ KIẾN TRÚC KỸ THUẬT & DỮ LIỆU (TECHNICAL SPECS)

### 6.1. Kiến trúc Hướng Sự kiện (Event-Driven Notification Architecture)
* Khi Bên thứ 3 cập nhật trạng thái $\rightarrow$ Core API lưu PostgreSQL và bắn event vào **RabbitMQ** (`case.status.changed`).
* **Notification Service** tiêu thụ event và phát tán đa kênh:
  * **WebSocket / SSE:** Cập nhật tức thời trên Citizen Web & Staff Web.
  * **FCM (Firebase Cloud Messaging):** Gửi Push Notification về điện thoại người dân.
  * **Zalo ZNS / SMS Gateway:** Gửi tin nhắn tự động với người dùng không cài app.

### 6.2. Mô hình Thực thể Dữ liệu Chính (Core Data Entities)

```mermaid
erDiagram
    CASE ||--o{ CASE_TASK : contains
    CASE ||--o{ CASE_TIMELINE : logs
    CASE ||--o{ CASE_PROOF : has
    CASE ||--o{ CASE_RATING : receives
    AGENCY ||--o{ CASE_TASK : assigned_to
    AGENCY ||--o{ AGENCY_USER : employs

    CASE {
        uuid id PK
        string code "PAHT-2026-XXXX"
        string status "SUBMITTED | ROUTED | IN_PROGRESS | RESOLVED | CLOSED"
        string priority "P0 | P1 | P2 | P3"
        string security_level "PUBLIC | INTERNAL | RESTRICTED"
        geometry location "Point (Lat, Long)"
        uuid assigned_agency_id FK
    }

    CASE_TASK {
        uuid id PK
        uuid case_id FK
        uuid agency_id FK
        uuid assignee_user_id FK
        string task_type "MAIN | COORDINATION"
        string task_status "PENDING | ACCEPTED | IN_PROGRESS | COMPLETED | REJECTED"
        datetime sla_deadline
    }

    CASE_PROOF {
        uuid id PK
        uuid case_id FK
        string proof_type "BEFORE | IN_PROGRESS | AFTER"
        string media_url
        geometry captured_location
        datetime captured_at
    }

    CASE_RATING {
        uuid id PK
        uuid case_id FK
        int score "1 to 5"
        string comment
        boolean is_appealed
    }
```

---

## 7. KẾ HOẠCH KIỂM THỬ & XÁC MINH (VERIFICATION PLAN)

### Kiểm thử Tự động (Automated Tests)
* **Workflow State Machine Tests:** Kiểm tra chuyển đổi trạng thái hợp lệ giữa 6 luồng (chặn các bước nhảy trạng thái phi logic).
* **RBAC / Security Tests:** Xác minh chính sách Default Deny (đảm bảo Agency thường không đọc được dữ liệu nhạy cảm của Luồng 6).
* **SLA Calculation Tests:** Đảm bảo đồng hồ đếm ngược SLA kích hoạt đúng lúc Agency ấn nhận việc.

### Kiểm thử Nghiệp vụ (Manual & Integration Tests)
* **Kịch bản Happy Path:** Tạo case $\rightarrow$ AI gợi ý $\rightarrow$ Trung gian duyệt $\rightarrow$ Bên thứ 3 nhận task $\rightarrow$ Nộp ảnh After $\rightarrow$ Người dân nhận thông báo $\rightarrow$ Đánh giá 5 sao.
* **Kịch bản Re-route:** Bên thứ 3 từ chối $\rightarrow$ Case trở về Trung gian $\rightarrow$ Chuyển sang đơn vị thứ 2 thành công.
* **Kịch bản Appeal:** Người dân chấm 1 sao và bấm khiếu nại $\rightarrow$ Case tự động Re-open trên Dashboard Trung gian.
