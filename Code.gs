/**
 * GOOGLE APPS SCRIPT (v24 - TỐI ƯU CHỊU TẢI 60 NGƯỜI CÙNG LÚC) - KIẾN TRÚC LƯU TỪNG DÒNG ĐỘC LẬP (CHỐNG GHI ĐÈ & KHÔNG GIỚI HẠN 50.000 KÝ TỰ)
 * TRƯỜNG THPT NGUYỄN DU, TỈNH NINH BÌNH
 *
 * 04 Trang tính tự động tạo trong Google Sheet:
 * 1. USERS_AUTH  : EMAIL | PASSWORD | UPDATED_AT (Lưu mật khẩu từng người độc lập)
 * 2. KPI_RECORDS : RECORD_KEY | YEAR | EMAIL | QUARTER | JSON_DATA | UPDATED_AT (Mỗi phiếu quý của 1 GV là 1 dòng riêng)
 * 3. ORG_RECORDS : ORG_KEY | YEAR | ORG_ID | JSON_DATA | UPDATED_AT (Mỗi hồ sơ tổ là 1 dòng riêng)
 * 4. APP_META    : KEY | JSON_VALUE (Lưu danh sách yêu cầu cấp lại MK, trần HTXS 25%, danh sách năm/nhân sự bổ sung)
 */
const AUTH_SHEET_NAME = 'USERS_AUTH';
const KPI_SHEET_NAME  = 'KPI_RECORDS';
const ORG_SHEET_NAME  = 'ORG_RECORDS';
const META_SHEET_NAME = 'APP_META';
const LEGACY_SHEET    = 'KPI_DATA';

const DRIVE_ROOT_FOLDER_ID   = '1GMFZOBshzZSNf8B-i73tasq_ykhlYdDw';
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

/**
 * HÀM CHẠY KIỂM TRA & KHỞI TẠO HỆ THỐNG (Đặt đầu tiên để bấm "Chạy" là chạy ngay không lỗi)
 */
function kiemTraVaKhoiTaoHeThong() {
  const ss = getSpreadsheet();
  getOrCreateSheet(AUTH_SHEET_NAME, ['EMAIL', 'PASSWORD', 'UPDATED_AT']);
  getOrCreateSheet(KPI_SHEET_NAME, ['RECORD_KEY', 'YEAR', 'EMAIL', 'QUARTER', 'JSON_DATA', 'UPDATED_AT']);
  getOrCreateSheet(ORG_SHEET_NAME, ['ORG_KEY', 'YEAR', 'ORG_ID', 'JSON_DATA', 'UPDATED_AT']);
  getOrCreateSheet(META_SHEET_NAME, ['KEY', 'JSON_VALUE']);
  const root = getOrCreateRootFolder();
  Logger.log('✅ KHỞI TẠO THÀNH CÔNG!');
  Logger.log('📄 Google Sheet kho dữ liệu: ' + ss.getName() + ' | Link: ' + ss.getUrl());
  Logger.log('📁 Thư mục Drive minh chứng: ' + root.getName() + ' | Link: ' + root.getUrl());
  return { ok: true, sheetUrl: ss.getUrl(), folderUrl: root.getUrl() };
}

function getSpreadsheet() {
  let ss = SpreadsheetApp.getActiveSpreadsheet();
  if (ss) return ss;
  // Hỗ trợ trường hợp tạo Apps Script độc lập (không mở từ Google Sheet)
  const props = PropertiesService.getScriptProperties();
  const savedId = props.getProperty('KPI_SPREADSHEET_ID');
  if (savedId) {
    try { return SpreadsheetApp.openById(savedId); } catch (e) {}
  }
  ss = SpreadsheetApp.create('KHO_DU_LIEU_KPI_THPT_NGUYEN_DU');
  props.setProperty('KPI_SPREADSHEET_ID', ss.getId());
  return ss;
}

function getOrCreateSheet(name, headers) {
  const sheetName = name || AUTH_SHEET_NAME;
  const cols = Array.isArray(headers) && headers.length ? headers : ['KEY', 'VALUE'];
  const ss = getSpreadsheet();
  let sh = ss.getSheetByName(sheetName);
  if (!sh) {
    sh = ss.insertSheet(sheetName);
    sh.getRange(1, 1, 1, cols.length).setValues([cols]);
    sh.setFrozenRows(1);
  }
  return sh;
}


/* ==================== CACHE SERVICE CHỊU TẢI 60 NGƯỜI TRUY CẬP CÙNG LÚC ==================== */
function getCachedJson(key) {
  try {
    const raw = CacheService.getScriptCache().get(key);
    return raw ? JSON.parse(raw) : null;
  } catch (e) { return null; }
}

function setCachedJson(key, obj, ttlSec) {
  try {
    const str = JSON.stringify(obj);
    if (str.length < 95000) CacheService.getScriptCache().put(key, str, ttlSec || 60);
  } catch (e) {}
}

function clearAuthCache() {
  try { CacheService.getScriptCache().remove('AUTH_MAP_V24'); } catch (e) {}
}

function clearDataCache() {
  try { CacheService.getScriptCache().remove('FULL_STATE_V24'); } catch (e) {}
}

function readAuthMapCached() {
  const cached = getCachedJson('AUTH_MAP_V24');
  if (cached) return cached;
  const fresh = readAuthMap();
  setCachedJson('AUTH_MAP_V24', fresh, 120);
  return fresh;
}

function assembleUserState(targetEmail) {
  const em = String(targetEmail || '').trim().toLowerCase();
  const passwords = readAuthMapCached();
  const meta = readMetaObj();
  const stateObj = {
    resetEpoch: Number(meta.resetEpoch || 0),
    passwords: passwords,
    resetRequests: Array.isArray(meta.resetRequests) ? meta.resetRequests : [],
    htxs25: !!meta.htxs25,
    yearData: {}
  };
  const kpiSh = getOrCreateSheet(KPI_SHEET_NAME, ['RECORD_KEY', 'YEAR', 'EMAIL', 'QUARTER', 'JSON_DATA', 'UPDATED_AT']);
  const kpiRows = kpiSh.getDataRange().getValues();
  for (let i = 1; i < kpiRows.length; i++) {
    const rowEm = String(kpiRows[i][2] || '').trim().toLowerCase();
    if (rowEm !== em) continue;
    const year = String(kpiRows[i][1] || '').trim();
    const quarter = String(kpiRows[i][3] || '').trim();
    const raw = String(kpiRows[i][4] || '');
    if (!year || !quarter || !raw) continue;
    if (!stateObj.yearData[year]) stateObj.yearData[year] = { isTransition: year === '2026-2027', records: {}, orgRecords: {} };
    try { stateObj.yearData[year].records[rowEm + '__' + quarter] = JSON.parse(raw); } catch (e) {}
  }
  return stateObj;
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
      clearAuthCache();
      return true;
    }
  }
  sh.appendRow([em, password, nowStr]);
  clearAuthCache();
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
  clearAuthCache();
  return true;
}

function upsertRowByKey(sheetName, headers, keyVal, rowValues) {
  const sh = getOrCreateSheet(sheetName, headers);
  const data = sh.getDataRange().getValues();
  for (let i = 1; i < data.length; i++) {
    if (String(data[i][0] || '').trim() === keyVal) {
      sh.getRange(i + 1, 1, 1, rowValues.length).setValues([rowValues]);
      clearDataCache();
      return true;
    }
  }
  sh.appendRow(rowValues);
  clearDataCache();
  return true;
}

function readMetaObj() {
  const sh = getOrCreateSheet(META_SHEET_NAME, ['KEY', 'JSON_VALUE']);
  const data = sh.getDataRange().getValues();
  const out = {};
  for (let i = 1; i < data.length; i++) {
    const k = String(data[i][0] || '').trim();
    const v = String(data[i][1] || '');
    if (k && v) {
      try { out[k] = JSON.parse(v); } catch (e) {}
    }
  }
  return out;
}

function writeMetaKey(key, valObj) {
  upsertRowByKey(META_SHEET_NAME, ['KEY', 'JSON_VALUE'], key, [key, JSON.stringify(valObj)]);
}

function assembleFullState() {
  const passwords = readAuthMap();
  const meta = readMetaObj();
  const stateObj = {
    resetEpoch: Number(meta.resetEpoch || 0),
    passwords: passwords,
    resetRequests: Array.isArray(meta.resetRequests) ? meta.resetRequests : [],
    htxs25: !!meta.htxs25,
    yearData: {}
  };

  // Đọc tất cả phiếu viên chức từ KPI_RECORDS
  const kpiSh = getOrCreateSheet(KPI_SHEET_NAME, ['RECORD_KEY', 'YEAR', 'EMAIL', 'QUARTER', 'JSON_DATA', 'UPDATED_AT']);
  const kpiRows = kpiSh.getDataRange().getValues();
  for (let i = 1; i < kpiRows.length; i++) {
    const year = String(kpiRows[i][1] || '').trim();
    const email = String(kpiRows[i][2] || '').trim().toLowerCase();
    const quarter = String(kpiRows[i][3] || '').trim();
    const raw = String(kpiRows[i][4] || '');
    if (!year || !email || !quarter || !raw) continue;
    if (!stateObj.yearData[year]) stateObj.yearData[year] = { isTransition: year === '2026-2027', records: {}, orgRecords: {} };
    try {
      stateObj.yearData[year].records[email + '__' + quarter] = JSON.parse(raw);
    } catch (e) {}
  }

  // Đọc tất cả hồ sơ tổ từ ORG_RECORDS
  const orgSh = getOrCreateSheet(ORG_SHEET_NAME, ['ORG_KEY', 'YEAR', 'ORG_ID', 'JSON_DATA', 'UPDATED_AT']);
  const orgRows = orgSh.getDataRange().getValues();
  for (let i = 1; i < orgRows.length; i++) {
    const year = String(orgRows[i][1] || '').trim();
    const orgId = String(orgRows[i][2] || '').trim();
    const raw = String(orgRows[i][3] || '');
    if (!year || !orgId || !raw) continue;
    if (!stateObj.yearData[year]) stateObj.yearData[year] = { isTransition: year === '2026-2027', records: {}, orgRecords: {} };
    try {
      stateObj.yearData[year].orgRecords[orgId] = JSON.parse(raw);
    } catch (e) {}
  }

  return stateObj;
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
    const p = (e && e.parameter) ? e.parameter : {};
    const action = p.action || 'getAll';

    if (action === 'ping') {
      return jsonOut({ ok: true, version: 'v24', time: new Date().toISOString() });
    }

    if (action === 'getAuth') {
      const meta = readMetaObj();
      return jsonOut({ ok: true, version: 'v24', passwords: readAuthMapCached(), resetRequests: meta.resetRequests || [] });
    }

    // Kênh dự phòng GET cho đổi/đặt lại mật khẩu (vượt mọi chặn POST/CORS trên Safari/iOS)
    if (action === 'setPassword' && p.email && p.password) {
      const lock = LockService.getScriptLock();
      try {
        lock.waitLock(30000);
        const ok = writeUserPassword(p.email, p.password);
        return jsonOut({ ok: ok, via: 'GET' });
      } finally {
        try { lock.releaseLock(); } catch (e2) {}
      }
    }

    if (action === 'resetPassword' && p.email) {
      const lock = LockService.getScriptLock();
      try {
        lock.waitLock(30000);
        deleteUserPassword(p.email);
        return jsonOut({ ok: true, via: 'GET' });
      } finally {
        try { lock.releaseLock(); } catch (e2) {}
      }
    }

    
    if (action === 'factoryReset' && p.actorEmail) {
      const lock = LockService.getScriptLock();
      try {
        lock.waitLock(30000);
        const actor = String(p.actorEmail || '').trim().toLowerCase();
        if (actor !== 'hieutruong@c3nguyendu.edu.vn') {
          return jsonOut({ ok: false, error: 'Chỉ tài khoản Hiệu trưởng mới có quyền khôi phục dữ liệu.' });
        }
        const clearSheetBody = (shName, headers) => {
          const sh = getOrCreateSheet(shName, headers);
          const lastRow = sh.getLastRow();
          if (lastRow > 1) sh.deleteRows(2, lastRow - 1);
        };
        clearSheetBody(KPI_SHEET_NAME, ['RECORD_KEY', 'YEAR', 'EMAIL', 'QUARTER', 'JSON_DATA', 'UPDATED_AT']);
        clearSheetBody(ORG_SHEET_NAME, ['ORG_KEY', 'YEAR', 'ORG_ID', 'JSON_DATA', 'UPDATED_AT']);
        clearSheetBody(META_SHEET_NAME, ['KEY', 'JSON_VALUE']);
        if (p.resetPasswords === '1') {
          clearSheetBody(AUTH_SHEET_NAME, ['EMAIL', 'PASSWORD', 'UPDATED_AT']);
        }
        const resetEpoch = Date.now();
        writeMetaKey('resetEpoch', resetEpoch);
        let trashedFiles = 0;
        if (p.clearDriveFiles === '1') {
          const root = getOrCreateRootFolder();
          const subIt = root.getFolders();
          while (subIt.hasNext()) {
            const sub = subIt.next();
            const fIt = sub.getFiles();
            while (fIt.hasNext()) { fIt.next().setTrashed(true); trashedFiles++; }
          }
        }
        return jsonOut({ ok: true, via: 'GET', resetEpoch: resetEpoch, trashedFiles: trashedFiles });
      } finally {
        try { lock.releaseLock(); } catch (e2) {}
      }
    }

    if (action === 'getUserState' && p.email) {
      return jsonOut({ ok: true, version: 'v24', state: assembleUserState(p.email) });
    }
    const cachedFull = getCachedJson('FULL_STATE_V24');
    if (cachedFull) return jsonOut({ ok: true, version: 'v24', cached: true, state: cachedFull });
    const full = assembleFullState();
    setCachedJson('FULL_STATE_V24', full, 20);
    return jsonOut({ ok: true, version: 'v24', state: full });
  } catch (err) {
    return jsonOut({ ok: false, error: String(err) });
  }
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(30000);
    const payload = JSON.parse((e && e.postData && e.postData.contents) ? e.postData.contents : '{}');
    const nowStr = new Date().toLocaleString('vi-VN');

    if (payload.action === 'setPassword') {
      return jsonOut({ ok: writeUserPassword(payload.email, payload.password) });
    }

    if (payload.action === 'resetPassword') {
      deleteUserPassword(payload.email);
      return jsonOut({ ok: true });
    }

    if (payload.action === 'saveRecord' && payload.year && payload.email && payload.quarter && payload.record) {
      const em = String(payload.email).trim().toLowerCase();
      const key = payload.year + '__' + em + '__' + payload.quarter;
      upsertRowByKey(
        KPI_SHEET_NAME,
        ['RECORD_KEY', 'YEAR', 'EMAIL', 'QUARTER', 'JSON_DATA', 'UPDATED_AT'],
        key,
        [key, payload.year, em, payload.quarter, JSON.stringify(payload.record), nowStr]
      );
      return jsonOut({ ok: true, key: key });
    }

    if (payload.action === 'saveOrgRecord' && payload.year && payload.orgId && payload.orgRecord) {
      const key = payload.year + '__' + payload.orgId;
      upsertRowByKey(
        ORG_SHEET_NAME,
        ['ORG_KEY', 'YEAR', 'ORG_ID', 'JSON_DATA', 'UPDATED_AT'],
        key,
        [key, payload.year, payload.orgId, JSON.stringify(payload.orgRecord), nowStr]
      );
      return jsonOut({ ok: true, key: key });
    }

    if (payload.action === 'saveMeta') {
      if (Array.isArray(payload.resetRequests)) writeMetaKey('resetRequests', payload.resetRequests);
      if (typeof payload.htxs25 === 'boolean') writeMetaKey('htxs25', payload.htxs25);
      return jsonOut({ ok: true });
    }

    if (payload.action === 'saveAll' && payload.state) {
      const st = payload.state;
      const pws = st.passwords || {};
      const existingAuth = readAuthMap();
      Object.keys(pws).forEach(em => {
        if (pws[em] && !existingAuth[em.toLowerCase()]) writeUserPassword(em, pws[em]);
      });
      if (Array.isArray(st.resetRequests)) writeMetaKey('resetRequests', st.resetRequests);
      if (typeof st.htxs25 === 'boolean') writeMetaKey('htxs25', st.htxs25);

      if (st.yearData) {
        Object.keys(st.yearData).forEach(year => {
          const yd = st.yearData[year];
          if (yd && yd.records) {
            Object.keys(yd.records).forEach(rk => {
              const parts = rk.split('__');
              if (parts.length === 2) {
                const key = year + '__' + parts[0].toLowerCase() + '__' + parts[1];
                upsertRowByKey(KPI_SHEET_NAME, ['RECORD_KEY', 'YEAR', 'EMAIL', 'QUARTER', 'JSON_DATA', 'UPDATED_AT'], key, [key, year, parts[0].toLowerCase(), parts[1], JSON.stringify(yd.records[rk]), nowStr]);
              }
            });
          }
          if (yd && yd.orgRecords) {
            Object.keys(yd.orgRecords).forEach(orgId => {
              const key = year + '__' + orgId;
              upsertRowByKey(ORG_SHEET_NAME, ['ORG_KEY', 'YEAR', 'ORG_ID', 'JSON_DATA', 'UPDATED_AT'], key, [key, year, orgId, JSON.stringify(yd.orgRecords[orgId]), nowStr]);
            });
          }
        });
      }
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

    
    if (payload.action === 'factoryReset') {
      const actor = String(payload.actorEmail || '').trim().toLowerCase();
      if (actor !== 'hieutruong@c3nguyendu.edu.vn') {
        return jsonOut({ ok: false, error: 'Chỉ tài khoản Hiệu trưởng mới có quyền khôi phục dữ liệu.' });
      }
      const clearSheetBody = (shName, headers) => {
        const sh = getOrCreateSheet(shName, headers);
        const lastRow = sh.getLastRow();
        if (lastRow > 1) sh.deleteRows(2, lastRow - 1);
      };
      clearSheetBody(KPI_SHEET_NAME, ['RECORD_KEY', 'YEAR', 'EMAIL', 'QUARTER', 'JSON_DATA', 'UPDATED_AT']);
      clearSheetBody(ORG_SHEET_NAME, ['ORG_KEY', 'YEAR', 'ORG_ID', 'JSON_DATA', 'UPDATED_AT']);
      clearSheetBody(META_SHEET_NAME, ['KEY', 'JSON_VALUE']);
      if (payload.resetPasswords) {
        clearSheetBody(AUTH_SHEET_NAME, ['EMAIL', 'PASSWORD', 'UPDATED_AT']);
      }
      const resetEpoch = Date.now();
      writeMetaKey('resetEpoch', resetEpoch);

      let trashedFiles = 0;
      if (payload.clearDriveFiles) {
        const root = getOrCreateRootFolder();
        const subIt = root.getFolders();
        while (subIt.hasNext()) {
          const sub = subIt.next();
          const fIt = sub.getFiles();
          while (fIt.hasNext()) {
            fIt.next().setTrashed(true);
            trashedFiles++;
          }
        }
      }
      return jsonOut({ ok: true, resetEpoch: resetEpoch, trashedFiles: trashedFiles, resetPasswords: !!payload.resetPasswords });
    }

    return jsonOut({ ok: false, error: 'Invalid action' });
  } catch (err) {
    return jsonOut({ ok: false, error: String(err) });
  } finally {
    try { lock.releaseLock(); } catch (e2) {}
  }
}
