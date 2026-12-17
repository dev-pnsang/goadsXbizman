// Generates CommaDesk-styled illustrative UI images for the GOADS x Bizman presentation.
// Usage: node gen.mjs <presentation-dir> [onlyIdPrefix]
// All dates shown are between 01/09/2026 and 31/10/2026 (before November 2026).
import { chromium } from 'playwright';
import fs from 'node:fs';

const ROOT = process.argv[2];
const ONLY = process.argv[3] || '';
const sys = JSON.parse(fs.readFileSync(`${ROOT}/data/system.json`, 'utf8'));
const nguon = fs.readFileSync(`${ROOT}/assets/NGUON-ANH.md`, 'utf8');
const isReal = (code) => new RegExp(`\\| ${code.replace('.', '\\.')} \\|[^\\n]*\\| Ảnh thật \\|`).test(nguon);

// ---------- helpers ----------
const hash = (s) => { let h = 2166136261; for (const c of s) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; };
const mk = (seed) => { let a = hash(seed); return () => { a |= 0; a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const fmtMoney = (n) => n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.') + ' đ';
const D0 = Date.UTC(2026, 8, 1);
const fmtDate = (off) => { const d = new Date(D0 + off * 864e5); return `${String(d.getUTCDate()).padStart(2, '0')}/${String(d.getUTCMonth() + 1).padStart(2, '0')}/2026`; };

const CUST = ['Vinamilk', 'Samsung Vietnam', 'Honda Vietnam', 'Grab Vietnam', 'Masan Consumer', 'Techcombank', 'Thế Giới Di Động', 'Highlands Coffee', 'Unilever VN', 'Coca-Cola VN'];
const SITES = ['LED Cầu Rồng Đà Nẵng', 'LED Phạm Văn Đồng', 'LED Võ Văn Kiệt', 'LED Trần Duy Hưng', 'LED Aeon Mall Tân Phú', 'LED Royal City', 'LED Vòng xoay Điện Biên Phủ', 'LED Ngã tư Hàng Xanh', 'LED Sân bay Tân Sơn Nhất', 'LED Nguyễn Huệ'];
const PEOPLE = ['Nguyễn Văn An', 'Trần Thị Bích', 'Lê Hoàng Nam', 'Phạm Minh Châu', 'Võ Ngọc Lan', 'Đặng Quốc Huy', 'Bùi Thu Hà', 'Hoàng Gia Bảo', 'Ngô Thanh Tùng', 'Đỗ Khánh Linh'];
const DEPT = ['Kinh doanh', 'Vận hành', 'Kỹ thuật', 'Kế toán', 'Nhân sự', 'Sáng tạo nội dung', 'Mua hàng'];
const CAMP = ['Combo Vinamilk Q4', 'Ra mắt Galaxy Z — Samsung', 'Honda Winner X 2026', 'Grab Tết sớm', 'Masan — Chinsu mùa lễ', 'Techcombank Pay', 'Back to school TGDĐ', 'Highlands Trung thu'];
const ST = { ok: '#16a34a', warn: '#d97706', bad: '#dc2626', info: '#2563eb', mute: '#64748b' };
const chip = (t, k) => `<span class="chip ${k}">${esc(t)}</span>`;

// ---------- per-module configuration ----------
const MODS = {
  mod01: { menu: ['Tổng quan', 'Dashboard điều hành', 'Bản đồ điều hành', 'Báo cáo quản trị', 'Phân tích thông minh', 'Cấu hình dashboard'], tabs: ['Tổng quan', 'Doanh thu', 'Vận hành DOOH', 'Thiết bị', 'Báo cáo'], accent: '#4f46e5',
    cols: ['Chiến dịch', 'Khách hàng', 'Doanh thu', 'Fill rate', 'Trạng thái'],
    row: (r, i) => [CAMP[i % 8], CUST[i % 8], fmtMoney(int(r, 80, 900) * 1e6), `${int(r, 62, 98)}%`, st(r, [['Đang chạy', 'ok'], ['Sắp kết thúc', 'warn'], ['Hoàn tất', 'mute']])] },
  mod02: { menu: ['Tổng quan', 'Sơ đồ tổ chức', 'Hồ sơ nhân sự', 'Chấm công & ca', 'Lương & bảng công', 'Văn thư', 'Đánh giá KPI'], tabs: ['Nhân viên', 'Hợp đồng', 'Chấm công', 'Bảng lương', 'Văn bản'], accent: '#7c3aed',
    cols: ['Mã NV', 'Họ tên', 'Phòng ban', 'Chức vụ', 'Ngày hiệu lực', 'Trạng thái'],
    row: (r, i) => [`NV${String(1001 + i * 7)}`, PEOPLE[i % 10], DEPT[i % 7], pk(r, ['Chuyên viên', 'Trưởng nhóm', 'Quản lý', 'Kỹ sư', 'Nhân viên']), fmtDate(int(r, 0, 57)), st(r, [['Đang làm việc', 'ok'], ['Thử việc', 'info'], ['Nghỉ phép', 'warn']])] },
  mod03: { menu: ['Tổng quan', 'Sổ cái', 'Công nợ', 'Thu - chi', 'Hóa đơn điện tử', 'Thuế', 'Tài sản cố định', 'Báo cáo tài chính'], tabs: ['Chứng từ', 'Công nợ', 'Thu chi', 'Thuế', 'Báo cáo'], accent: '#059669',
    cols: ['Số chứng từ', 'Ngày', 'Đối tượng', 'Diễn giải', 'Số tiền', 'Trạng thái'],
    row: (r, i) => [`${pk(r, ['PT', 'PC', 'HD', 'BT'])}-2610-${String(100 + i * 13)}`, fmtDate(int(r, 0, 57)), CUST[i % 10], pk(r, ['Thu tiền hợp đồng quảng cáo', 'Chi thuê mặt bằng', 'Phí vận hành màn hình', 'Khấu hao thiết bị', 'Thanh toán nhà thầu']), fmtMoney(int(r, 12, 480) * 1e6), st(r, [['Đã ghi sổ', 'ok'], ['Chờ duyệt', 'warn'], ['Đã đối soát', 'info']])] },
  mod04: { menu: ['Tổng quan', 'Dự án', 'Công việc của tôi', 'Lịch', 'Báo cáo dự án', 'Rủi ro', 'Time tracking'], tabs: ['Kanban', 'Danh sách', 'Gantt', 'Rủi ro', 'Ngân sách'], accent: '#2563eb',
    cols: ['Mã', 'Công việc', 'Dự án', 'Phụ trách', 'Hạn', 'Tiến độ', 'Trạng thái'],
    row: (r, i) => [`TASK-${String(210 + i * 3)}`, pk(r, ['Khảo sát vị trí', 'Xin giấy phép quảng cáo', 'Lắp đặt module LED', 'Đấu nối điện & controller', 'Cấu hình player', 'Nghiệm thu khách hàng']), pk(r, ['Lắp đặt LED Hà Nội', 'Tết Sale — Samsung', 'Honda Tân Sơn Nhất']), PEOPLE[i % 10], fmtDate(int(r, 10, 57)), `~${int(r, 10, 100)}`, st(r, [['Đang thực hiện', 'info'], ['Hoàn thành', 'ok'], ['Cần làm', 'mute'], ['Chờ duyệt', 'warn']])] },
  mod05: { menu: ['Tổng quan', 'Cơ hội kinh doanh', 'Khách hàng', 'Báo giá', 'Hợp đồng', 'Media plan', 'Doanh số & hoa hồng'], tabs: ['Cơ hội', 'Khách hàng', 'Báo giá', 'Hợp đồng', 'Báo cáo'], accent: '#db2777',
    cols: ['Mã', 'Khách hàng', 'Chiến dịch', 'Giá trị', 'Giai đoạn', 'Phụ trách', 'Dự kiến chốt'],
    row: (r, i) => [`CH-26-${String(31 + i * 4).padStart(3, '0')}`, CUST[i % 10], CAMP[i % 8], fmtMoney(int(r, 90, 1800) * 1e6), st(r, [['Đàm phán', 'warn'], ['Báo giá', 'info'], ['Thắng', 'ok'], ['Tiềm năng', 'mute']]), PEOPLE[i % 10], fmtDate(int(r, 20, 60))] },
  mod06: { menu: ['Tổng quan', 'Phát triển vị trí', 'Khảo sát hiện trường', 'Định mức vật tư', 'Lệnh sản xuất', 'Thi công & nghiệm thu', 'Kho vật tư'], tabs: ['Pipeline', 'Khảo sát', 'Sản xuất', 'Thi công', 'Giá thành'], accent: '#ea580c',
    cols: ['Mã', 'Vị trí / hạng mục', 'Khu vực', 'Công đoạn', 'Tiến độ', 'Phụ trách', 'Trạng thái'],
    row: (r, i) => [`VT-26-${String(18 + i * 2).padStart(3, '0')}`, pk(r, ['Biển LED 8x4m Nguyễn Huệ', 'Pano ngã tư Hàng Xanh', 'Cột LED Phạm Văn Đồng', 'Màn LED Aeon Tân Phú', 'Billboard cầu Rồng']), pk(r, ['TP.HCM', 'Hà Nội', 'Đà Nẵng', 'Hải Phòng']), pk(r, ['Khảo sát', 'Thẩm định', 'Sản xuất khung', 'Lắp đặt', 'Nghiệm thu']), `~${int(r, 10, 100)}`, PEOPLE[i % 10], st(r, [['Đang thực hiện', 'info'], ['Chờ duyệt', 'warn'], ['Hoàn thành', 'ok']])] },
  mod07: { menu: ['Tổng quan', 'Nhà cung cấp', 'Yêu cầu mua hàng', 'RFQ & báo giá', 'Đơn mua hàng', 'Nhận hàng (GRN)', 'Báo cáo mua hàng'], tabs: ['PR', 'RFQ', 'PO', 'Đối chiếu', 'Nhà cung cấp'], accent: '#0891b2',
    cols: ['Số', 'Nhà cung cấp', 'Hạng mục', 'Giá trị', 'Ngày', 'Người duyệt', 'Trạng thái'],
    row: (r, i) => [`${pk(r, ['PR', 'PO', 'RFQ'])}-26-${String(140 + i * 9)}`, pk(r, ['Cty Điện tử Lumi', 'Cơ khí Hòa Phát', 'Thiết bị Nova LED', 'Vận tải Bình An', 'In ấn Sao Mai']), pk(r, ['Module LED P3.9', 'Khung thép biển bảng', 'Card nhận sending', 'Cáp nguồn & tủ điện', 'Vận chuyển lắp đặt']), fmtMoney(int(r, 8, 380) * 1e6), fmtDate(int(r, 0, 57)), PEOPLE[(i + 3) % 10], st(r, [['Đã duyệt', 'ok'], ['Chờ duyệt', 'warn'], ['Đã nhận hàng', 'info']])] },
  mod08: { menu: ['Tổng quan', 'Danh sách thiết bị', 'Giám sát realtime', 'Bản đồ vị trí', 'Bảo trì & work order', 'Camera & AI', 'Pháp lý & CAPEX'], tabs: ['Giám sát', 'Danh sách thiết bị', 'Cảnh báo', 'Bảo trì', 'OTA'], accent: '#16a34a',
    cols: ['Mã màn', 'Màn hình / vị trí', 'Kích thước', 'Trạng thái', 'Nhiệt độ', 'Độ sáng', 'Cập nhật'],
    row: (r, i) => [`LED-${String(i + 1).padStart(3, '0')}`, SITES[i % 10], pk(r, ['8×4 m', '6×3 m', '10×5 m', '4×2 m']), st(r, [['Online', 'ok'], ['Online', 'ok'], ['Online', 'ok'], ['Offline', 'bad'], ['Cảnh báo', 'warn']]), `${int(r, 34, 58)}°C`, `${int(r, 55, 100)}%`, `${fmtDate(int(r, 50, 57)).slice(0, 5)}/2026 ${String(int(r, 6, 22)).padStart(2, '0')}:${String(int(r, 0, 59)).padStart(2, '0')}`] },
  mod09: { menu: ['Tổng quan', 'Chiến dịch', 'Thư viện media', 'Lịch phát', 'Tồn kho slot', 'Proof of Play', 'Client Portal'], tabs: ['Chiến dịch', 'Media', 'Lịch phát', 'Tồn kho slot', 'PoP'], accent: '#7c3aed',
    cols: ['Mã', 'Chiến dịch', 'Khách hàng', 'Màn hình', 'Khung giờ', 'Thời lượng', 'Trạng thái'],
    row: (r, i) => [`CP-26-${String(60 + i * 5)}`, CAMP[i % 8], CUST[i % 8], SITES[(i * 3) % 10], pk(r, ['06:00–22:00', '08:00–20:00', '17:00–22:00', '11:00–14:00']), `${pk(r, [10, 15, 20, 30])} giây`, st(r, [['Đang phát', 'ok'], ['Chờ duyệt', 'warn'], ['Đã lên lịch', 'info'], ['Hoàn tất', 'mute']])] },
};
function int(r, a, b) { return Math.floor(a + r() * (b - a + 1)); }
function pk(r, a) { return a[Math.floor(r() * a.length)]; }
function st(r, a) { const [t, k] = a[Math.floor(r() * a.length)]; return { t, k }; }

// ---------- CSS / shell ----------
const CSS = `
*{box-sizing:border-box;margin:0;padding:0}
body{width:1600px;height:900px;overflow:hidden;font-family:'DejaVu Sans',Arial,sans-serif;font-size:13px;color:#0f172a;background:#f8fafc}
.app{display:flex;width:1600px;height:900px}
.side{width:256px;background:#fff;border-right:1px solid #e5e7eb;display:flex;flex-direction:column;flex:none}
.brand{height:52px;display:flex;align-items:center;gap:12px;padding:0 16px;border-bottom:1px solid #eef0f3}
.logo{width:32px;height:32px;border-radius:9px;background:linear-gradient(135deg,#6366f1,#7c3aed);color:#fff;font-weight:700;font-size:12px;display:flex;align-items:center;justify-content:center}
.brand b{font-size:12px;white-space:nowrap;letter-spacing:-.2px}
.cap{font-size:10px;letter-spacing:1.2px;color:#64748b;font-weight:700;padding:18px 24px 8px}
.mi{display:flex;align-items:center;gap:12px;height:40px;margin:2px 10px;padding:0 14px;border-radius:10px;color:#334155;font-weight:600;font-size:12.5px}
.mi i{width:17px;height:17px;border-radius:5px;display:block;flex:none;opacity:.9}
.mi.on{background:#eef2ff;color:#4338ca}
.sfoot{margin-top:auto;padding:12px}
.sfoot div{border:1px solid #e5e7eb;border-radius:12px;padding:12px;font-size:12px;font-weight:600;background:#fff;box-shadow:0 1px 2px rgba(0,0,0,.05);margin-top:8px}
.main{flex:1;display:flex;flex-direction:column;min-width:0;position:relative}
.top{height:52px;background:#fff;border-bottom:1px solid #e5e7eb;display:flex;align-items:center;padding:0 18px;gap:10px}
.tabs{display:flex;gap:4px;background:#f1f5f9;padding:4px;border-radius:12px}
.tab{padding:7px 14px;border-radius:9px;font-weight:600;font-size:12.5px;color:#475569}
.tab.on{background:#fff;box-shadow:0 1px 3px rgba(0,0,0,.12);color:#0f172a}
.sp{flex:1}
.bell{position:relative;width:20px;height:20px;border:2px solid #64748b;border-radius:6px}
.bell s{position:absolute;top:-9px;right:-10px;background:#ef4444;color:#fff;border-radius:9px;font-size:9px;padding:1px 5px;text-decoration:none}
.av{width:34px;height:34px;border-radius:50%;background:#4f46e5;color:#fff;font-size:11px;font-weight:700;display:flex;align-items:center;justify-content:center}
.page{padding:18px 20px;flex:1;overflow:hidden;display:flex;flex-direction:column;gap:14px}
.ph h1{font-size:19px;letter-spacing:-.3px}.ph p{color:#64748b;font-size:12.5px;margin-top:4px}
.card{background:#fff;border:1px solid #e8ebf0;border-radius:14px;box-shadow:0 1px 3px rgba(15,23,42,.06)}
.tool{display:flex;gap:10px;align-items:center;padding:10px 12px}
.in{border:1px solid #e2e8f0;border-radius:10px;padding:9px 12px;color:#94a3b8;background:#fff;min-width:230px;font-size:12px}
.sel{border:1px solid #e2e8f0;border-radius:10px;padding:9px 12px;color:#334155;background:#fff;font-size:12px}
.btn{border-radius:10px;padding:9px 14px;font-weight:700;font-size:12px;border:1px solid #e2e8f0;background:#fff}
.btn.p{background:var(--ac);border-color:var(--ac);color:#fff}
.kpis{display:flex;gap:14px}.kpi{flex:1;padding:14px 16px}
.kpi small{display:block;font-size:10.5px;letter-spacing:1px;font-weight:700;color:#64748b;text-transform:uppercase}
.kpi b{display:block;font-size:25px;margin-top:6px;letter-spacing:-.5px}
.kpi em{font-style:normal;font-size:11.5px;font-weight:700}
table{width:100%;border-collapse:collapse}
th{text-align:left;font-size:10.5px;letter-spacing:1px;color:#64748b;text-transform:uppercase;padding:11px 14px;border-bottom:1px solid #eef0f3}
td{padding:11px 14px;border-bottom:1px solid #f1f5f9;font-size:12.5px;white-space:nowrap}
td.n{font-weight:700}
.chip{display:inline-block;padding:3px 10px;border-radius:99px;font-size:11px;font-weight:700}
.chip.ok{background:#dcfce7;color:#15803d}.chip.warn{background:#fef3c7;color:#b45309}.chip.bad{background:#fee2e2;color:#b91c1c}.chip.info{background:#dbeafe;color:#1d4ed8}.chip.mute{background:#f1f5f9;color:#475569}
.bar{width:90px;height:7px;border-radius:9px;background:#e2e8f0;display:inline-block;vertical-align:middle;margin-right:8px;overflow:hidden}.bar i{display:block;height:100%;background:var(--ac)}
.row{display:flex;gap:14px}.row>*{min-width:0}.col{display:flex;flex-direction:column;gap:14px}
.sec{padding:14px 16px}.sec h3{font-size:13.5px;margin-bottom:10px}
.li{display:flex;gap:10px;align-items:center;padding:8px 0;border-bottom:1px solid #f1f5f9;font-size:12.5px;color:#334155}
.li:last-child{border:0}.dot{width:8px;height:8px;border-radius:50%;background:var(--ac);flex:none}
.kb{flex:1;background:#f1f5f9;border-radius:12px;padding:10px;display:flex;flex-direction:column;gap:10px}
.kb h4{font-size:11.5px;display:flex;justify-content:space-between;color:#475569;padding:2px 4px}
.kc{background:#fff;border:1px solid #e8ebf0;border-radius:10px;padding:11px;font-size:12px;box-shadow:0 1px 2px rgba(0,0,0,.05)}
.kc b{display:block;margin-bottom:6px}.kc small{color:#64748b}
.mark{position:absolute;right:14px;bottom:8px;font-size:10px;color:#94a3b8}
.step{display:flex;align-items:center;gap:0}.stp{flex:1;text-align:center;font-size:11.5px;font-weight:700;color:#475569}
.stp i{display:flex;margin:0 auto 7px;width:32px;height:32px;border-radius:50%;align-items:center;justify-content:center;background:#e2e8f0;font-style:normal}
.stp.d i{background:var(--ac);color:#fff}.stp.c i{background:#fff;border:2px solid var(--ac);color:var(--ac)}
`;
const shell = (m, cfg, active, inner, title, tabIdx) => `<!doctype html><meta charset=utf-8><style>${CSS}:root{--ac:${cfg.accent}}</style><div class=app>
<div class=side><div class=brand><div class=logo>GM</div><b>GOADS Media Technology</b></div><div class=cap>DANH MỤC CHÍNH</div>
${cfg.menu.map((x, i) => `<div class="mi ${i === active ? 'on' : ''}"><i style="background:${['#6366f1', '#0ea5e9', '#f59e0b', '#10b981', '#ec4899', '#8b5cf6', '#ef4444'][i % 7]}33;border:2px solid ${['#6366f1', '#0ea5e9', '#f59e0b', '#10b981', '#ec4899', '#8b5cf6', '#ef4444'][i % 7]}"></i>${esc(x)}</div>`).join('')}
<div class=sfoot><div>Tuỳ chỉnh menu</div><div>Gửi yêu cầu hỗ trợ</div></div></div>
<div class=main><div class=top><div class=tabs>${cfg.tabs.map((t, i) => `<div class="tab ${i === (tabIdx ?? (active % cfg.tabs.length)) ? 'on' : ''}">${esc(t)}</div>`).join('')}</div><div class=sp></div><div class=in style="min-width:40px;padding:8px">⌕</div><div class=bell><s>3</s></div><div class=av>AD</div></div>
<div class=page>${inner}</div></div></div>`;

// ---------- building blocks ----------
const headBlock = (f) => `<div class=ph><h1>${esc(f.name)}</h1><p>${esc(f.description)}</p></div>`;
const toolbar = (phr, btn) => `<div class="card tool"><div class=in>⌕ ${esc(phr)}</div><div class=sel>Tất cả trạng thái ▾</div><div class=sel>01/09/2026 – 31/10/2026</div><div class=sp></div><div class=btn>Xuất Excel</div><div class="btn p">+ ${esc(btn)}</div></div>`;
const cell = (v) => (v && v.t ? chip(v.t, v.k) : esc(v));
function tableHtml(cfg, rng, n, cols) {
  const idx = cols || cfg.cols.map((_, i) => i);
  const rows = Array.from({ length: n }, (_, i) => cfg.row(rng, i));
  const pcell = (v, c) => (/Tiến độ/.test(cfg.cols[c]) ? `<span class=bar><i style="width:${String(v).replace('~', '')}%"></i></span>${String(v).replace('~', '')}%` : cell(v));
  return `<div class=card><table><tr>${idx.map((c) => `<th>${esc(cfg.cols[c])}</th>`).join('')}</tr>${rows.map((r) => `<tr>${idx.map((c, k) => `<td class="${k === 0 ? 'n' : ''}">${pcell(r[c], c)}</td>`).join('')}</tr>`).join('')}</table></div>`;
}
const kpiRow = (rng, cfg, labels) => `<div class=kpis>${labels.map(([l, v, d, k]) => `<div class="card kpi"><small>${esc(l)}</small><b>${esc(v)}</b><em style="color:${ST[k || 'ok']}">${esc(d)}</em></div>`).join('')}</div>`;
function barChart(rng, title, unit) {
  const mo = ['Thg 5', 'Thg 6', 'Thg 7', 'Thg 8', 'Thg 9', 'Thg 10'];
  const v = mo.map((_, i) => 40 + int(rng, 0, 40) + i * 6);
  const mx = Math.max(...v);
  return `<div class="card sec" style="flex:1.4"><h3>${esc(title)} <span style="color:#94a3b8;font-weight:500">(${unit})</span></h3><svg width=100% height=190 viewBox="0 0 560 190">${[0, 1, 2, 3].map((g) => `<line x1=30 x2=550 y1=${20 + g * 45} y2=${20 + g * 45} stroke="#eef0f3"/>`).join('')}${v.map((x, i) => { const h = (x / mx) * 140; return `<rect x=${55 + i * 85} y=${165 - h} width=46 height=${h} rx=7 fill="var(--ac)" opacity="${0.55 + i * 0.09}" /><text x=${78 + i * 85} y=185 font-size=11 fill="#64748b" text-anchor=middle>${mo[i]}</text><text x=${78 + i * 85} y=${158 - h} font-size=10.5 fill="#334155" text-anchor=middle font-weight=700>${x}</text>`; }).join('')}<polyline fill=none stroke="#f59e0b" stroke-width=2.5 points="${v.map((x, i) => `${78 + i * 85},${165 - (x / mx) * 120}`).join(' ')}"/></svg></div>`;
}
function donut(rng, title, parts) {
  const tot = parts.reduce((a, b) => a + b[1], 0); let a0 = -Math.PI / 2; const R = 62;
  const cols = ['var(--ac)', '#f59e0b', '#10b981', '#94a3b8'];
  const arcs = parts.map(([l, v], i) => { const a1 = a0 + (v / tot) * Math.PI * 2; const p = `M${90 + R * Math.cos(a0)},${90 + R * Math.sin(a0)} A${R},${R} 0 ${a1 - a0 > Math.PI ? 1 : 0} 1 ${90 + R * Math.cos(a1)},${90 + R * Math.sin(a1)}`; a0 = a1; return `<path d="${p}" stroke="${cols[i]}" stroke-width=22 fill=none />`; }).join('');
  return `<div class="card sec" style="flex:1"><h3>${esc(title)}</h3><div class=row style="align-items:center"><svg width=180 height=180>${arcs}<text x=90 y=96 text-anchor=middle font-size=20 font-weight=700>${tot}</text></svg><div>${parts.map(([l, v], i) => `<div class=li style="border:0;padding:5px 0"><span class=dot style="background:${cols[i]}"></span>${esc(l)} — <b>${v}</b></div>`).join('')}</div></div></div>`;
}
const phrases = (f) => f.description.split(/[,;]|\s-\s/).map((s) => s.trim()).filter(Boolean).slice(0, 6);
function listCard(title, items) { return `<div class="card sec" style="flex:1"><h3>${esc(title)}</h3>${items.map((x) => `<div class=li><span class=dot></span>${esc(x)}</div>`).join('')}</div>`; }
function kanban(cfg, rng, f) {
  const cols = [['Cần làm', 'mute'], ['Đang thực hiện', 'info'], ['Chờ duyệt', 'warn'], ['Hoàn thành', 'ok']];
  return `<div class=row style="flex:1">${cols.map(([c], ci) => `<div class=kb><h4><b>${c}</b><span>${3 - (ci % 2)}</span></h4>${Array.from({ length: 3 - (ci % 2) }, (_, k) => { const r = cfg.row(rng, ci * 3 + k); return `<div class=kc><b>${esc(String(r[1]))}</b><small>${esc(String(r[2]))} · ${esc(String(r[cfg.cols.length - 1].t ? r[cfg.cols.length - 2] : r[cfg.cols.length - 1]))}</small></div>`; }).join('')}</div>`).join('')}</div>`;
}
function gantt(cfg, rng) {
  const wk = ['T36', 'T37', 'T38', 'T39', 'T40', 'T41', 'T42', 'T43']; const names = ['Khảo sát vị trí', 'Xin giấy phép', 'Thiết kế kết cấu', 'Sản xuất khung', 'Lắp đặt module', 'Đấu nối & cấu hình', 'Chạy thử', 'Nghiệm thu'];
  return `<div class=card style="flex:1;padding:14px 16px"><div class=row style="margin-left:200px">${wk.map((w, i) => `<div style="flex:1;font-size:10.5px;color:#64748b;font-weight:700">${w}<br><span style="font-weight:500">${fmtDate(i * 7).slice(0, 5)}</span></div>`).join('')}</div>${names.map((n, i) => { const s = Math.min(i * 0.85, 6); const l = 1.2 + (hash(n) % 20) / 10; return `<div class=row style="align-items:center;height:42px;border-top:1px solid #f1f5f9"><div style="width:200px;font-size:12.5px;font-weight:600">${n}</div><div style="flex:1;position:relative;height:100%"><div style="position:absolute;left:${(s / 8) * 100}%;width:${(l / 8) * 100}%;top:11px;height:20px;border-radius:7px;background:${i < 4 ? 'var(--ac)' : '#93c5fd'};opacity:.9"></div></div></div>`; }).join('')}</div>`;
}
function map(rng, cfg) {
  const pins = Array.from({ length: 12 }, (_, i) => [60 + int(rng, 0, 560), 30 + int(rng, 0, 360), i % 5 === 3 ? '#ef4444' : '#16a34a']);
  return `<div class=row style="flex:1"><div class=card style="flex:1;position:relative;overflow:hidden;background:#eef2f7"><svg width=100% height=100% viewBox="0 0 700 440" preserveAspectRatio=none>${Array.from({ length: 9 }, (_, i) => `<rect x=${20 + (i % 3) * 225} y=${15 + Math.floor(i / 3) * 140} width=190 height=110 rx=10 fill="${i % 2 ? '#e2e8f0' : '#dbe4ee'}"/>`).join('')}<path d="M0 130 L700 150 M0 275 L700 285 M215 0 L225 440 M440 0 L430 440" stroke="#fff" stroke-width=14 fill=none /><path d="M0 330 C200 380 400 300 700 360" stroke="#bfdbfe" stroke-width=20 fill=none />${pins.map(([x, y, c]) => `<circle cx=${x} cy=${y} r=11 fill="${c}" stroke="#fff" stroke-width=3 /><circle cx=${x} cy=${y} r=3.5 fill="#fff"/>`).join('')}</svg></div>
  <div class="card sec" style="width:380px"><h3>Thiết bị theo vị trí</h3>${SITES.slice(0, 7).map((s, i) => `<div class=li><span class=dot style="background:${i === 3 ? '#ef4444' : '#16a34a'}"></span><b style="flex:1">${s}</b>${chip(i === 3 ? 'Offline' : 'Online', i === 3 ? 'bad' : 'ok')}</div>`).join('')}</div></div>`;
}
function phone(f, cfg) {
  const ph = (t, body) => `<div style="width:290px;height:560px;border-radius:38px;border:8px solid #0f172a;background:#fff;overflow:hidden;box-shadow:0 20px 40px rgba(15,23,42,.25)"><div style="background:var(--ac);color:#fff;padding:26px 18px 16px;font-weight:700;font-size:15px">${esc(t)}</div><div style="padding:14px;display:flex;flex-direction:column;gap:10px">${body}</div></div>`;
  const it = (a, b, k) => `<div class=card style="padding:12px"><b style="font-size:12.5px">${esc(a)}</b><div style="margin-top:6px;display:flex;justify-content:space-between;font-size:11.5px;color:#64748b">${esc(b)}${chip(k[0], k[1])}</div></div>`;
  return `<div class=row style="flex:1;justify-content:center;align-items:center;gap:60px;background:linear-gradient(135deg,#eef2ff,#f8fafc);border-radius:16px">${ph('GOADS Mobile', it('Phê duyệt đơn nghỉ phép', 'Nguyễn Văn An · 20/10/2026', ['Chờ duyệt', 'warn']) + it('Báo giá Samsung Vietnam', '1.250.000.000 đ', ['Đã duyệt', 'ok']) + it('Work order LED Royal City', 'Hạn 29/10/2026', ['Đang xử lý', 'info']) + it('Chấm công hôm nay', '08:02 — vị trí hợp lệ', ['Hợp lệ', 'ok']))}${ph(f.name.slice(0, 26), phrases(f).slice(0, 4).map((p) => it(p, 'Cập nhật 28/10/2026', ['Mới', 'info'])).join(''))}</div>`;
}
function flow(rng, cfg, f) {
  const steps = ['Tạo đề xuất', 'Trưởng bộ phận', 'Kế toán', 'Giám đốc', 'Hoàn tất']; const done = int(rng, 1, 3);
  return `<div class="card sec"><div class=step>${steps.map((s, i) => `<div class="stp ${i < done ? 'd' : i === done ? 'c' : ''}"><i>${i < done ? '✓' : i + 1}</i>${s}</div>`).join('')}</div></div>${tableHtml(cfg, rng, 6)}`;
}

// ---------- layouts ----------
function featureHtml(f, mid) {
  if (CUSTOM[f.id]) { const c = CUSTOM[f.id]; return shell(mid, MODS[mid], c.act, c.inner(f), f.name, c.tab ?? (mid === 'mod09' ? Math.max(0, c.act - 1) : [0, 1, 0, 0, 3, 0, 0][c.act])); }
  const cfg = MODS[mid]; const rng = mk(f.id); const h = hash(f.id); const n = f.name;
  const has = (re) => re.test(n);
  let kind = 'table';
  if (has(/bản đồ|map|gps/i)) kind = 'map';
  else if (has(/gantt|lịch (bật|phát|làm)|calendar|routing|điều độ/i)) kind = 'gantt';
  else if (has(/pipeline|kanban|work order|lệnh sản xuất/i)) kind = 'kanban';
  else if (has(/ứng dụng|ios|android|điện thoại|softphone|hiện trường/i)) kind = 'phone';
  else if (has(/phê duyệt|duyệt|ký|nghiệm thu|đề nghị/i)) kind = 'flow';
  else if (has(/dashboard|kpi|báo cáo|phân tích|chỉ số|fill rate|heatmap|uptime|dự báo|khán giả|chân dung|giá thành|đối soát|sla|ngân sách/i)) kind = 'dash';
  else kind = ['table', 'split', 'split'][h % 3];
  const kp = kpiRow(rng, cfg, [['Tổng số', String(int(rng, 120, 480)), `+${int(rng, 2, 12)}% so với tháng 9`], ['Đang xử lý', String(int(rng, 20, 90)), 'cập nhật 28/10/2026', 'info'], ['Cần chú ý', String(int(rng, 2, 14)), `${int(rng, 1, 6)} quá hạn`, 'warn'], ['Hoàn tất tháng 10', `${int(rng, 82, 99)}%`, `+${int(rng, 1, 5)}%`]]);
  let inner = headBlock(f);
  if (kind === 'dash') inner += kp + `<div class=row>${barChart(rng, 'Xu hướng 6 tháng gần nhất', 'triệu đồng')}${donut(rng, 'Cơ cấu theo trạng thái', [['Hoàn tất', int(rng, 40, 70)], ['Đang xử lý', int(rng, 20, 40)], ['Chờ duyệt', int(rng, 5, 15)], ['Quá hạn', int(rng, 2, 8)]])}</div>` + tableHtml(cfg, rng, 4);
  else if (kind === 'map') inner += map(rng, cfg);
  else if (kind === 'gantt') inner += gantt(cfg, rng);
  else if (kind === 'kanban') inner += kanban(cfg, rng, f);
  else if (kind === 'phone') inner += phone(f, cfg);
  else if (kind === 'flow') inner += flow(rng, cfg, f);
  else if (kind === 'split') inner += toolbar('Tìm theo mã, tên…', 'Tạo mới') + `<div class=row style="align-items:flex-start"><div style="flex:1.7">${tableHtml(cfg, rng, 7)}</div>${listCard('Nội dung chính', phrases(f))}</div>`;
  else inner += kp + toolbar('Tìm theo mã, tên…', 'Tạo mới') + tableHtml(cfg, rng, 8);
  return shell(mid, cfg, 1 + (h % (cfg.menu.length - 1)), inner, n);
}
const win = (html, s, w = 1600, h = 900) => `<div style="width:${w * s}px;height:${h * s}px;border-radius:16px;overflow:hidden;box-shadow:0 30px 60px rgba(15,23,42,.35);position:relative;background:#fff"><iframe srcdoc="${esc(html)}" style="width:${w}px;height:${h}px;border:0;transform:scale(${s});transform-origin:0 0"></iframe></div>`;
function coverHtml(title, sub, chips, innerHtml, rot = 0) {
  return `<!doctype html><meta charset=utf-8><body style="margin:0;width:1600px;height:900px;overflow:hidden;font-family:'DejaVu Sans',Arial;background:linear-gradient(135deg,#1e1b4b,#4338ca 55%,#7c3aed);color:#fff;position:relative">
  <div style="position:absolute;left:80px;top:150px;width:620px"><div style="font-size:14px;letter-spacing:3px;opacity:.75;font-weight:700">GOADS × BIZMAN MEDIA</div><div style="font-size:54px;line-height:1.12;font-weight:800;margin-top:18px;letter-spacing:-1.5px">${esc(title)}</div><div style="font-size:20px;line-height:1.5;opacity:.88;margin-top:22px">${esc(sub)}</div><div style="margin-top:34px;display:flex;gap:10px;flex-wrap:wrap">${chips.map((c) => `<span style="background:rgba(255,255,255,.16);border-radius:99px;padding:9px 16px;font-size:14px;font-weight:700">${esc(c)}</span>`).join('')}</div></div>
  <div style="position:absolute;left:760px;top:${rot ? 150 : 170}px;transform:rotate(${rot}deg)">${innerHtml}</div></body>`;
}
function archHtml() {
  const chip = (t, hl) => `<span style="display:inline-block;background:${hl ? '#fff3cf' : '#f1f5f9'};border:1.5px solid ${hl ? '#f59e0b' : '#cbd5e1'};color:#0f172a;border-radius:10px;padding:11px 16px;font-size:16px;font-weight:600;white-space:nowrap">${esc(t)}</span>`;
  const mod = (code, name, n, star) => `<div style="background:${star ? '#fff3cf' : '#eef2ff'};border:1.5px solid ${star ? '#f59e0b' : '#a5b4fc'};border-radius:12px;padding:11px 14px;min-width:0"><div style="font-size:12px;letter-spacing:.12em;font-weight:800;color:${star ? '#b45309' : '#4338ca'}">${code}${star ? ' ★ TRỌNG ĐIỂM' : ''}</div><div style="font-size:17px;font-weight:700;margin-top:3px;line-height:1.25;color:#0f172a">${esc(name)}</div><div style="font-size:13px;color:#475569;margin-top:2px">${n} chức năng</div></div>`;
  const layer = (n, title, sub, body, accent) => `<div style="display:flex;background:#fff;border:1.5px solid #cbd5e1;border-radius:16px;overflow:hidden;box-shadow:0 2px 8px rgba(15,23,42,.08)"><div style="width:210px;flex:none;padding:16px 18px;background:${accent}1f;border-right:6px solid ${accent}"><div style="font-size:13px;letter-spacing:.14em;font-weight:800;color:${accent}">${n}</div><div style="font-size:18px;font-weight:800;margin-top:4px;line-height:1.25;color:#0f172a">${esc(title)}</div><div style="font-size:13px;color:#475569;margin-top:5px;line-height:1.4">${esc(sub)}</div></div><div style="flex:1;padding:16px 18px;display:flex;align-items:center">${body}</div></div>`;
  const arrow = `<div style="text-align:center;color:#64748b;font-size:15px;line-height:12px;height:12px">▼</div>`;
  const row = (items) => `<div style="display:flex;flex-wrap:wrap;gap:10px;width:100%">${items.join('')}</div>`;
  return `<!doctype html><meta charset=utf-8><body style="margin:0;width:1600px;height:900px;overflow:hidden;font-family:'DejaVu Sans',Arial;background:#f8fafc;color:#0f172a;padding:34px 54px;box-sizing:border-box">
  <div style="display:flex;flex-direction:column;gap:8px">
  ${layer('1 · AI SỬ DỤNG', 'Người dùng', 'Mỗi người một giao diện phù hợp vai trò', row([chip('Lãnh đạo & nhân viên (web)'), chip('Ứng dụng điện thoại'), chip('Khách hàng quảng cáo (cổng khách hàng)'), chip('Nhà cung cấp'), chip('Kỹ thuật viên hiện trường')]), '#0284c7')}
  ${arrow}
  ${layer('2 · NGHIỆP VỤ', '9 module quản lý', 'Mỗi module phụ trách một mảng công việc', `<div style="display:grid;grid-template-columns:repeat(5,1fr);gap:9px;width:100%">${mod('MOD01', 'Dashboard phân tích', 14)}${mod('MOD02', 'Quản lý nhân sự', 27)}${mod('MOD03', 'Tài chính - kế toán', 15)}${mod('MOD04', 'Quản lý dự án', 12)}${mod('MOD05', 'Quản lý bán hàng', 23)}${mod('MOD06', 'Quản lý sản xuất', 12)}${mod('MOD07', 'Quản lý mua hàng', 9)}${mod('MOD08', 'Quản lý màn hình LED', 21, 1)}${mod('MOD09', 'Nội dung phát trên màn hình', 22, 1)}<div style="border:1.5px dashed #94a3b8;border-radius:12px;padding:11px 14px;font-size:13.5px;color:#334155;display:flex;align-items:center;line-height:1.45">Dữ liệu liên thông: hợp đồng → dự án → màn hình → nội dung → đối soát → công nợ</div></div>`, '#4f46e5')}
  ${arrow}
  ${layer('3 · DÙNG CHUNG', 'Tiện ích chung', 'Làm một lần, mọi module cùng dùng', row([chip('Phân quyền theo vai trò'), chip('Phê duyệt nhiều cấp'), chip('Thông báo qua app, Zalo, SMS, Email'), chip('Báo cáo tổng hợp'), chip('Nhật ký mọi thao tác'), chip('Bảo mật & sao lưu')]), '#9333ea')}
  ${arrow}
  ${layer('4 · KẾT NỐI', 'Thiết bị & dịch vụ bên ngoài', 'Kết nối được nhiều hãng, không bị phụ thuộc một nhà cung cấp', row([chip('Màn hình LED (nhiều hãng: Novastar, Colorlight, Huidu…)', 1), chip('Camera giám sát màn hình & đo khán giả', 1), chip('Máy chấm công'), chip('Hóa đơn điện tử'), chip('Ngân hàng'), chip('Ký hợp đồng điện tử'), chip('Tổng đài'), chip('Nền tảng mua quảng cáo tự động (sẵn sàng kết nối)')]), '#d97706')}
  ${arrow}
  ${layer('5 · HẠ TẦNG', 'Máy chủ & lưu trữ', 'Đặt tại trung tâm dữ liệu, tách riêng môi trường thử nghiệm', row([chip('Máy chủ chạy ứng dụng'), chip('Cơ sở dữ liệu'), chip('Máy chủ nhận tín hiệu từ màn hình LED'), chip('Kho lưu video & ảnh bằng chứng'), chip('Đường truyền đẩy nội dung'), chip('Môi trường thử nghiệm riêng')]), '#059669')}
  </div></body>`;
}
const HELP = { esc, chip, head: headBlock, kpi: kpiRow, barChart, donut, SITES, CUST, CAMP, PEOPLE, map: () => map(mk('m'), null), mkr: mk };
const CUSTOM = { ...(await import('./custom89.mjs')).default(HELP), ...(await import('./custom_map.mjs')).default(HELP), ...(await import('./rest1.mjs')).default(HELP), ...(await import('./rest2.mjs')).default(HELP) };
// ---------- main ----------
const b = await chromium.launch(); const pg = await (await b.newContext({ viewport: { width: 1600, height: 900 } })).newPage();
const out = async (path, html) => { await pg.setContent(html, { waitUntil: 'load' }); await pg.screenshot({ path, type: 'jpeg', quality: 88 }); };
let n = 0;
const COVER_FEAT = { mod09: 'mod09-06', mod08: 'mod08-13', mod03: 'mod03-12', mod06: 'mod06-07', mod07: 'mod07-03' };
const miniDash = (mid) => { if (COVER_FEAT[mid]) { const ff = sys.modules.flatMap((x) => x.subsystems.flatMap((y) => y.features)).find((x) => x.id === COVER_FEAT[mid]); return win(featureHtml(ff, mid), 0.62); } const cfg = MODS[mid]; const f = { id: 'cv' + mid, name: sys.modules.find((m) => m.id === mid).name, description: sys.modules.find((m) => m.id === mid).desc }; return win(featureHtml(f, mid), 0.62); };
for (const m of sys.modules) {
  for (const s of m.subsystems) for (const f of s.features) {
    if (ONLY && !f.id.startsWith(ONLY)) continue;
    if (isReal(f.code)) continue;
    await out(`${ROOT}/assets/features/${f.id}.jpg`, featureHtml(f, m.id)); n++;
  }
  if (['mod03', 'mod06', 'mod07', 'mod09'].includes(m.id) && (!ONLY || m.id.startsWith(ONLY))) await out(`${ROOT}/assets/modules/${m.id}.jpg`, coverHtml(m.name, m.tagline + ' — ' + m.desc, m.benefits, miniDash(m.id), 0));
}
if (!ONLY || ONLY === 'ss') for (const ss of sys.subsystemsCatalog) {
  const mid = ('mod0' + ((ss.modules[0] || 'MOD01').slice(-1))).toLowerCase();
  const m = MODS[mid] ? mid : 'mod01';
  const f = { id: 'cv' + ss.id, name: ss.name, description: ss.desc };
  await out(`${ROOT}/assets/subsystems/${ss.id}.jpg`, coverHtml(ss.name, ss.desc, ss.modules.map((x) => x), win(featureHtml(f, m), 0.62), 0));
}
if (!ONLY || ONLY === 'ov') {
  const f = { id: 'ovhero', name: 'Dashboard điều hành 360°', description: 'Doanh thu, vận hành màn hình LED, chiến dịch và tài chính trên một màn hình' };
  await out(`${ROOT}/assets/overview/hero.jpg`, featureHtml({ id: 'hero', name: sys.system.name, description: sys.system.slogan }, 'mod01'));
  await out(`${ROOT}/assets/overview/architecture.jpg`, archHtml());
}
await b.close(); console.log('generated features:', n);
