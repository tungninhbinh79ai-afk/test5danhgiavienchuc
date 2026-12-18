/**
 * GOOGLE APPS SCRIPT - ĐỒNG BỘ MẬT KHẨU & DỮ LIỆU KPI TRƯỜNG THPT NGUYỄN DU
 * Hướng dẫn cài đặt (2 phút):
 * 1. Tạo 1 Google Sheet mới trên Drive nhà trường (ví dụ: DB_KPI_THPT_NguyenDu).
 * 2. Vào Tiện ích mở rộng -> Apps Script -> Dán toàn bộ mã này vào Code.gs -> Lưu.
 * 3. Bấm Triển khai (Deploy) -> Tùy chọn triển khai mới (New deployment) -> Loại: Ứng dụng web (Web app).
 *    - Thực thi với tư cách (Execute as): Tôi (Me)
 *    - Ai có quyền truy cập (Who has access): Bất kỳ ai (Anyone)
 * 4. Copy đường dẫn Web App URL (https://script.google.com/macros/s/.../exec)
 *    -> Dán vào mục "Đồng bộ đám mây" trong ứng dụng (hoặc dán vào biến DEFAULT_CLOUD_URL trong index.html).
 */
const SHEET_NAME = 'KPI_DATA';

function getOrCreateSheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(SHEET_NAME);
  if (!sh) {
    sh = ss.insertSheet(SHEET_NAME);
    sh.getRange('A1:B1').setValues([['KEY', 'JSON_VALUE']]);
  }
  return sh;
}

function doGet(e) {
  const sh = getOrCreateSheet();
  const data = sh.getDataRange().getValues();
  let raw = '';
  for (let i = 1; i < data.length; i++) {
    if (data[i][0] === 'STATE_V5') { raw = data[i][1]; break; }
  }
  const out = raw ? { ok: true, state: JSON.parse(raw) } : { ok: true, state: null };
  return ContentService.createTextOutput(JSON.stringify(out)).setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  const payload = JSON.parse(e.postData.contents || '{}');
  if (payload.action === 'saveAll' && payload.state) {
    const sh = getOrCreateSheet();
    const data = sh.getDataRange().getValues();
    let rowIdx = -1;
    for (let i = 1; i < data.length; i++) {
      if (data[i][0] === 'STATE_V5') { rowIdx = i + 1; break; }
    }
    const str = JSON.stringify(payload.state);
    if (rowIdx > 0) {
      sh.getRange(rowIdx, 2).setValue(str);
    } else {
      sh.appendRow(['STATE_V5', str]);
    }
    return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(ContentService.MimeType.JSON);
  }
  return ContentService.createTextOutput(JSON.stringify({ ok: false, error: 'Invalid action' })).setMimeType(ContentService.MimeType.JSON);
}
