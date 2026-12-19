/**
 * GOOGLE APPS SCRIPT - ĐỒNG BỘ MẬT KHẨU, DỮ LIỆU KPI & TỰ ĐỘNG LƯU MINH CHỨNG GOOGLE DRIVE
 * TRƯỜNG THPT NGUYỄN DU, TỈNH NINH BÌNH
 *
 * Thư mục gốc trên Google Drive đã tạo sẵn: "Minh chứng đánh giá viên chức"
 */
const SHEET_NAME = 'KPI_DATA';
const DRIVE_ROOT_FOLDER_ID = '1GMFZOBshzZSNf8B-i73tasq_ykhlYdDw';
const DRIVE_ROOT_FOLDER_NAME = 'Minh chứng đánh giá viên chức';

const DANH_SACH_54_VIEN_CHUC = [
  'Nguyễn Thanh Tùng', 'Đỗ Văn Biền', 'Bùi Văn Trọng', 'Phạm Thị Thoa', 'Vũ Hùng Phấn',
  'Trần Thị Trang', 'Trần Thị Tươi', 'Phạm Thị Thùy Dương', 'Phùng Thị Thu Hiền', 'Nguyễn Thị Kim Ngân',
  'Tô Đức Anh', 'Trần Thị Diệu Linh', 'Cao Thị Nguyệt', 'Đoàn Văn Đối', 'Trần Đại An',
  'Hoàng Thị Ánh', 'Nguyễn Thị Bích', 'Nguyễn Thị Chầm', 'Nguyễn Thị Thu Cúc', 'Đoàn Đức Duy',
  'Đoàn Hương Giang', 'Đặng Thị Thu Hà', 'Mai Thị Thu Hằng', 'Nguyễn Thị Hồng Hạnh', 'Vũ Thị Hiên',
  'Nguyễn Hoàng Hiệu', 'Vũ Thị Hoa', 'Lê Thị Hoài', 'Nguyễn Thị Hoan', 'Đào Thị Huệ',
  'Phan Thị Huế', 'Đoàn Thị Hương', 'Vũ Thị Hường', 'Đào Thị Huyền', 'Lê Thị Lam',
  'Đặng Thị Linh', 'Mai Thị Lý', 'Phạm Thị Mai', 'Nguyễn Thị Nga', 'Nguyễn Thị Phương Ngân',
  'Phạm Thị Ánh Ngọc', 'Nguyễn Thị Thanh Ngọc', 'Vũ Ngọc Phan', 'Chu Quang Phát', 'Nguyễn Thế Phúc',
  'Trần Thị Phượng', 'Trần Thị Quý', 'Đỗ Đức Thái', 'Đoàn Văn Thắng', 'Đỗ Thị Thanh',
  'Lê Thị Thi', 'Ngô Thị Thư', 'Nguyễn Thị Thương', 'Nguyễn Thị Thanh Thủy'
];

function getOrCreateSheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(SHEET_NAME);
  if (!sh) {
    sh = ss.insertSheet(SHEET_NAME);
    sh.getRange('A1:B1').setValues([['KEY', 'JSON_VALUE']]);
  }
  return sh;
}

function getOrCreateRootFolder() {
  try {
    if (DRIVE_ROOT_FOLDER_ID) {
      return DriveApp.getFolderById(DRIVE_ROOT_FOLDER_ID);
    }
  } catch (e) {}
  const it = DriveApp.getFoldersByName(DRIVE_ROOT_FOLDER_NAME);
  if (it.hasNext()) return it.next();
  return DriveApp.createFolder(DRIVE_ROOT_FOLDER_NAME);
}

function getOrCreateStaffFolder(staffName) {
  const root = getOrCreateRootFolder();
  const cleanName = String(staffName || 'Chua_xac_dinh').trim();
  const it = root.getFoldersByName(cleanName);
  if (it.hasNext()) return it.next();
  return root.createFolder(cleanName);
}

/**
 * Chạy hàm này 1 lần trong Apps Script (hoặc bấm nút trong app)
 * để tạo sẵn toàn bộ 54 thư mục con theo tên từng viên chức.
 */
function khoiTaoTatCaThuMucVienChuc() {
  return batchInitStaffFolders(DANH_SACH_54_VIEN_CHUC);
}

function batchInitStaffFolders(names) {
  const root = getOrCreateRootFolder();
  let created = 0, existing = 0;
  (names || DANH_SACH_54_VIEN_CHUC).forEach(name => {
    const clean = String(name || '').trim();
    if (!clean) return;
    const it = root.getFoldersByName(clean);
    if (it.hasNext()) {
      existing++;
    } else {
      root.createFolder(clean);
      created++;
    }
  });
  return { ok: true, rootName: root.getName(), created, existing, total: created + existing };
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
  try {
    const payload = JSON.parse(e.postData.contents || '{}');

    if (payload.action === 'saveAll' && payload.state) {
      const sh = getOrCreateSheet();
      const data = sh.getDataRange().getValues();
      let rowIdx = -1;
      for (let i = 1; i < data.length; i++) {
        if (data[i][0] === 'STATE_V5') { rowIdx = i + 1; break; }
      }
      const str = JSON.stringify(payload.state);
      if (rowIdx > 0) sh.getRange(rowIdx, 2).setValue(str);
      else sh.appendRow(['STATE_V5', str]);
      return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(ContentService.MimeType.JSON);
    }

    if (payload.action === 'initStaffFolders') {
      const res = batchInitStaffFolders(payload.staffNames || DANH_SACH_54_VIEN_CHUC);
      return ContentService.createTextOutput(JSON.stringify(res)).setMimeType(ContentService.MimeType.JSON);
    }

    if (payload.action === 'uploadEvidence') {
      const staffFolder = getOrCreateStaffFolder(payload.staffName);
      const bytes = Utilities.base64Decode(payload.base64 || '');
      const blob = Utilities.newBlob(bytes, payload.mimeType || 'application/octet-stream', payload.fileName || 'minh_chung');
      const file = staffFolder.createFile(blob);
      try {
        file.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
      } catch (permErr) {}
      return ContentService.createTextOutput(JSON.stringify({
        ok: true,
        fileName: file.getName(),
        fileUrl: file.getUrl(),
        folderName: staffFolder.getName()
      })).setMimeType(ContentService.MimeType.JSON);
    }

    return ContentService.createTextOutput(JSON.stringify({ ok: false, error: 'Invalid action' })).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({ ok: false, error: String(err) })).setMimeType(ContentService.MimeType.JSON);
  }
}
