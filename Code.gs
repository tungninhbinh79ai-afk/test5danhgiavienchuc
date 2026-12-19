/**
 * GOOGLE APPS SCRIPT (v14) - XÁC THỰC ĐA THIẾT BỊ (SHEET RIÊNG + LOCKSERVICE),
 * ĐỒNG BỘ DỮ LIỆU KPI & TỰ ĐỘNG LƯU MINH CHỨNG GOOGLE DRIVE
 * TRƯỜNG THPT NGUYỄN DU, TỈNH NINH BÌNH
 *
 * Điểm mới v14 (Xử lý dứt điểm lỗi quên mật khẩu trên thiết bị/trình duyệt khác):
 * - Tách riêng trang tính USERS_AUTH (EMAIL | PASSWORD | UPDATED_AT) để lưu mật khẩu độc lập.
 * - Dùng LockService chống ghi đè khi nhiều giáo viên đăng nhập/đổi mật khẩu cùng lúc.
 * - API chuyên biệt: getAuth, setPassword, resetPassword (nhanh, chính xác tuyệt đối).
 */
const SHEET_NAME = 'KPI_DATA';
const AUTH_SHEET_NAME = 'USERS_AUTH';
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

function getOrCreateSheet(name, headers) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(name);
  if (!sh) {
    sh = ss.insertSheet(name);
    sh.getRange(1, 1, 1, headers.length).setValues([headers]);
  }
  return sh;
}

function readAuthMap() {
  const sh = getOrCreateSheet(AUTH_SHEET_NAME, ['EMAIL', 'PASSWORD', 'UPDATED_AT']);
  const data = sh.getDataRange().getValues();
  const map = {};
  for (let i = 1; i < data.length; i++) {
    const em = String(data[i][0] || '').trim().toLowerCase();
    const pw = String(data[i][1] || '');
    if (em && pw) map[em] = pw;
  }
  return map;
}

function writeUserPassword(email, password) {
  const em = String(email || '').trim().toLowerCase();
  if (!em || !password) return false;
  const sh = getOrCreateSheet(AUTH_SHEET_NAME, ['EMAIL', 'PASSWORD', 'UPDATED_AT']);
  const data = sh.getDataRange().getValues();
  const nowStr = new Date().toLocaleString('vi-VN');
  for (let i = 1; i < data.length; i++) {
    if (String(data[i][0] || '').trim().toLowerCase() === em) {
      sh.getRange(i + 1, 2, 1, 2).setValues([[password, nowStr]]);
      return true;
    }
  }
  sh.appendRow([em, password, nowStr]);
  return true;
}

function deleteUserPassword(email) {
  const em = String(email || '').trim().toLowerCase();
  if (!em) return false;
  const sh = getOrCreateSheet(AUTH_SHEET_NAME, ['EMAIL', 'PASSWORD', 'UPDATED_AT']);
  const data = sh.getDataRange().getValues();
  for (let i = data.length - 1; i >= 1; i--) {
    if (String(data[i][0] || '').trim().toLowerCase() === em) {
      sh.deleteRow(i + 1);
    }
  }
  return true;
}

function getOrCreateRootFolder() {
  try {
    if (DRIVE_ROOT_FOLDER_ID) return DriveApp.getFolderById(DRIVE_ROOT_FOLDER_ID);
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
    if (it.hasNext()) existing++;
    else { root.createFolder(clean); created++; }
  });
  return { ok: true, rootName: root.getName(), created, existing, total: created + existing };
}

function jsonOut(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

function doGet(e) {
  try {
    const action = (e && e.parameter && e.parameter.action) ? e.parameter.action : 'getAll';
    const authPasswords = readAuthMap();

    if (action === 'getAuth') {
      return jsonOut({ ok: true, passwords: authPasswords });
    }

    const sh = getOrCreateSheet(SHEET_NAME, ['KEY', 'JSON_VALUE']);
    const data = sh.getDataRange().getValues();
    let raw = '';
    for (let i = 1; i < data.length; i++) {
      if (data[i][0] === 'STATE_V5') { raw = data[i][1]; break; }
    }
    const stateObj = raw ? JSON.parse(raw) : null;
    if (stateObj) {
      // Luôn ưu tiên mật khẩu từ trang tính USERS_AUTH
      stateObj.passwords = Object.assign({}, stateObj.passwords || {}, authPasswords);
    }
    return jsonOut({ ok: true, state: stateObj });
  } catch (err) {
    return jsonOut({ ok: false, error: String(err) });
  }
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(15000);
    const payload = JSON.parse((e && e.postData && e.postData.contents) ? e.postData.contents : '{}');

    if (payload.action === 'setPassword') {
      const ok = writeUserPassword(payload.email, payload.password);
      return jsonOut({ ok });
    }

    if (payload.action === 'resetPassword') {
      deleteUserPassword(payload.email);
      return jsonOut({ ok: true });
    }

    if (payload.action === 'saveAll' && payload.state) {
      // Đồng bộ mọi mật khẩu mới vào USERS_AUTH trước (không bao giờ xóa mất mật khẩu người khác)
      const pws = payload.state.passwords || {};
      const existingAuth = readAuthMap();
      Object.keys(pws).forEach(em => {
        if (pws[em] && !existingAuth[em.toLowerCase()]) {
          writeUserPassword(em, pws[em]);
        }
      });

      const sh = getOrCreateSheet(SHEET_NAME, ['KEY', 'JSON_VALUE']);
      const data = sh.getDataRange().getValues();
      let rowIdx = -1;
      for (let i = 1; i < data.length; i++) {
        if (data[i][0] === 'STATE_V5') { rowIdx = i + 1; break; }
      }
      const str = JSON.stringify(payload.state);
      if (rowIdx > 0) sh.getRange(rowIdx, 2).setValue(str);
      else sh.appendRow(['STATE_V5', str]);
      return jsonOut({ ok: true });
    }

    if (payload.action === 'initStaffFolders') {
      return jsonOut(batchInitStaffFolders(payload.staffNames || DANH_SACH_54_VIEN_CHUC));
    }

    if (payload.action === 'uploadEvidence') {
      const staffFolder = getOrCreateStaffFolder(payload.staffName);
      const bytes = Utilities.base64Decode(payload.base64 || '');
      const blob = Utilities.newBlob(bytes, payload.mimeType || 'application/octet-stream', payload.fileName || 'minh_chung');
      const file = staffFolder.createFile(blob);
      try { file.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW); } catch (permErr) {}
      return jsonOut({ ok: true, fileName: file.getName(), fileUrl: file.getUrl(), folderName: staffFolder.getName() });
    }

    return jsonOut({ ok: false, error: 'Invalid action' });
  } catch (err) {
    return jsonOut({ ok: false, error: String(err) });
  } finally {
    try { lock.releaseLock(); } catch (e2) {}
  }
}
