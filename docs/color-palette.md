# Bảng màu hệ thống (Color Palette)

> Tổng hợp mã màu sử dụng trong `modules/`. Toàn bộ là **hex hardcode** (không dùng CSS variables).
> Nguồn chuẩn: [modules/shared/style.css](../modules/shared/style.css) — design system dùng chung cho mọi module.
>
> Thống kê: ~2.580 lần dùng màu trên 100+ file (`.html` / `.css` / `.js`). Cập nhật: 2026-06-22.

## 1. Màu thương hiệu / Primary

| Mã màu | Số lần | Vai trò & Vị trí |
|--------|--------|------------------|
| `#105E96` | 428 | **Xanh thương hiệu chính.** Header bar, sidebar logo, `.btn-primary`, `.btn-ghost`, nav active/open, breadcrumb hiện tại, focus border input, `accent-color` checkbox, `.stat-num`, pagination hover |
| `#1F7FC4` | 37 | Xanh primary sáng (hover / gradient phụ) |
| `#2563EB` | 32 | Xanh link / nhấn (module biên bản, đánh giá) |
| `#366AE2` | 27 | Xanh nhấn phụ |
| `#1E40AF` | 13 | Xanh đậm (badge / link) |
| `#1E3A5F` | 34 | Xanh navy đậm (tiêu đề tài liệu in) |

## 2. Màu trạng thái (status / tag)

### Success (xanh lá)
| Mã màu | Số lần | Vai trò & Vị trí |
|--------|--------|------------------|
| `#33B54D` | 79 | **Success.** `.tag-success`, `.toast-success`, `.feature-badge.available`, file đã chọn |
| `#E7F8EB` | 49 | Nền tag success nhạt |
| `#DCFCE7` | 16 | Badge xanh (module đầu tư) |
| `#166534` | 15 | Chữ badge xanh đậm (module đầu tư) |

### Danger (đỏ)
| Mã màu | Số lần | Vai trò & Vị trí |
|--------|--------|------------------|
| `#ED392C` | 126 | **Danger.** `.btn-danger`, `.tag-error`, `.toast-error`, `.form-error`, dropdown `.danger` |
| `#FDEDEC` | 48 | Nền tag error nhạt |
| `#EF4444` | 38 | Đỏ phụ (alert module khác) |
| `#E53E3E` | 13 | Đỏ phụ |
| `#FEE2E2` | 18 | Nền badge đỏ (module đầu tư) |
| `#991B1B` | 15 | Chữ badge đỏ đậm (module đầu tư) |

### Warning (cam)
| Mã màu | Số lần | Vai trò & Vị trí |
|--------|--------|------------------|
| `#FC6B03` | 48 | **Warning.** `.tag-warning` |
| `#FFF3EB` | 33 | Nền tag warning nhạt |

### Info (xanh nhạt)
| Mã màu | Số lần | Vai trò & Vị trí |
|--------|--------|------------------|
| `#D9F2FD` | 47 | Nền tag info |
| `#E8F3FB` | 21 | Nền info nhạt |

## 3. Màu chữ (text — thang xám)

| Mã màu | Số lần | Vai trò |
|--------|--------|---------|
| `#0F172A` | 116 | Chữ chính (đậm nhất) |
| `#1F2937` | 38 | Chữ tiêu đề đậm |
| `#1D2329` | 23 | Chữ body mặc định (`body`) |
| `#374151` | 350 | Chữ tiêu đề / label |
| `#4B5563` | 41 | Chữ phụ |
| `#475467` | 30 | Chữ phụ |
| `#525659` | 14 | Chữ phụ |
| `#6B7280` | 337 | Chữ mờ / phụ chú |
| `#9CA3AF` | 261 | Placeholder, icon mờ |
| `#8B94A3` | 20 | Icon / chữ mờ |
| `#5B6472` | 20 | Chữ phụ |

## 4. Màu nền & viền (background / border)

### Nền
| Mã màu | Số lần | Vai trò |
|--------|--------|---------|
| `#FFF` / `#FFFFFF` | 443 | Nền trắng card / sidebar |
| `#F0F2F5` | — | Nền trang (`body`) |
| `#F0F5FA` | 10 | Nền hover / active xanh nhạt (nav, btn-icon, dot-btn) |
| `#E8F1F8` | — | Nền nav active |
| `#EDF2FD` | 27 | Nền `.dot-btn.open` |
| `#F3F4F6` | 176 | Nền xám nhạt (table header, ô) |
| `#F9FAFB` | 43 | Nền xám rất nhạt |
| `#F1F5F9` | 70 | Nền xám nhạt |
| `#F8FAFC` | 10 | Nền xám nhạt |
| `#FAFBFC` | 18 | Nền xám nhạt |

### Viền / divider
| Mã màu | Số lần | Vai trò |
|--------|--------|---------|
| `#E8EAF0` | 300 | Viền / divider chính |
| `#E2E8F0` | 61 | Viền |
| `#E5E7EB` | 26 | Viền |
| `#EEF0F5` | 34 | Viền nhạt |
| `#E4E7EC` | 12 | Viền |
| `#D9D9D9` | 117 | Viền input / control |
| `#D0D7E2` | — | Viền nút toggle sidebar |
| `#CBD5E1` | 22 | Viền |
| `#C7CCD3` | 15 | Viền |
| `#CCC` | 20 | Viền |
| `#E0E0E0` | 19 | Viền |

## 5. Màu bóng đổ & overlay (rgba)

| Mã màu | Số lần | Vai trò |
|--------|--------|---------|
| `rgba(0,0,0,.12)` | 61 | Box-shadow dropdown / card |
| `rgba(0,0,0,.15)` | 15 | Box-shadow |
| `rgba(0,0,0,.35)` | 13 | Overlay modal |
| `rgba(16,24,40,.10)` | 10 | Shadow tông xanh-xám |
| `rgba(16,24,40,.06)` | 6 | Shadow nhẹ |
| `rgba(16,94,150,.1)` | 6 | **Focus ring** (input / select focus, tông primary) |
| `rgba(0,0,0,.4)` | 3 | Overlay modal |
| `rgba(0,32,80,.6)` | 3 | Overlay tông xanh navy |
| `rgba(255,255,255,.12)` | 1 | Highlight trên nền tối |

## 6. Tổng quan & lưu ý

- **4 màu nhận diện cốt lõi:**
  - `#105E96` — Primary (xanh thương hiệu)
  - `#33B54D` — Success (xanh lá)
  - `#ED392C` — Danger (đỏ)
  - `#FC6B03` — Warning (cam)
- **Không đồng nhất:** một số module (đầu tư, biên bản) dùng thang màu Tailwind riêng (`#2563EB`, `#366AE2`, `#166534`, `#991B1B`, `#EF4444`…) thay vì palette chuẩn trong `shared/style.css`.
- **Khuyến nghị:** chuẩn hóa các module lệch palette về đúng design system gốc, hoặc trích xuất palette thành CSS variables (`:root`) để dễ bảo trì.
