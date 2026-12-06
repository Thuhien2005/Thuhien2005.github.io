// Google Apps Script backend — lưu trữ lời chúc & ảnh tốt nghiệp miễn phí với Google Sheets + Google Drive.

const WISH_SHEET = 'Wishes';
const PHOTO_SHEET = 'Photos';
const DRIVE_FOLDER_NAME = 'Anh-Tot-Nghiep-Thu-Hien';

const WISH_HEADERS = [
  'Thời gian',
  'Tên người gửi',
  'Mối quan hệ',
  'Xác nhận tham dự',
  'Biểu tượng',
  'Lời chúc',
  'Khách được mời (URL)'
];

const PHOTO_HEADERS = [
  'Thời gian',
  'Người gửi',
  'Chú thích',
  'Chặng',
  'Drive File ID',
  'Link ảnh',
  'Khách được mời (URL)'
];

function getSheet_(name, headers) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(name);
  if (!sh) {
    sh = ss.insertSheet(name);
    sh.appendRow(headers);
    sh.getRange(1, 1, 1, headers.length).setFontWeight('bold');
  }
  return sh;
}

function getDriveFolder_() {
  const folders = DriveApp.getFoldersByName(DRIVE_FOLDER_NAME);
  if (folders.hasNext()) return folders.next();
  return DriveApp.createFolder(DRIVE_FOLDER_NAME);
}

function doGet(e) {
  const action = (e && e.parameter && e.parameter.action) ? String(e.parameter.action) : 'wishes';

  if (action === 'photos') {
    const sh = getSheet_(PHOTO_SHEET, PHOTO_HEADERS);
    const rows = sh.getDataRange().getValues();
    const photos = rows
      .slice(1)
      .filter(function (r) { return r[5]; })
      .map(function (r, idx) {
        return {
          id: 'guest-' + (r[4] || idx),
          createdAt: r[0] ? new Date(r[0]).toISOString() : '',
          sender: String(r[1] || 'Khách mời'),
          caption: String(r[2] || ''),
          stage: String(r[3] || 'guest'),
          fileId: String(r[4] || ''),
          src: String(r[5] || ''),
          guest: String(r[6] || '')
        };
      });

    return ContentService
      .createTextOutput(JSON.stringify({ ok: true, photos: photos }))
      .setMimeType(ContentService.MimeType.JSON);
  }

  const sh = getSheet_(WISH_SHEET, WISH_HEADERS);
  const rows = sh.getDataRange().getValues();
  const wishes = rows
    .slice(1)
    .filter(function (r) { return r[1] && r[5]; })
    .map(function (r) {
      return {
        createdAt: r[0] ? new Date(r[0]).toISOString() : '',
        sender: String(r[1] || ''),
        relation: String(r[2] || ''),
        attendance: String(r[3] || ''),
        sticker: String(r[4] || '✨'),
        wish: String(r[5] || ''),
        guest: String(r[6] || '')
      };
    });

  return ContentService
    .createTextOutput(JSON.stringify({ ok: true, wishes: wishes }))
    .setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  const raw = (e && e.postData && e.postData.contents) ? e.postData.contents : '{}';
  const data = JSON.parse(raw);

  // 1. Xử lý tải ảnh / chụp ảnh từ khách mời lưu vào Google Drive + tab Photos
  if (data.action === 'uploadPhoto') {
    const sender = String(data.sender || 'Khách mời').trim().slice(0, 80);
    const caption = String(data.caption || '').trim().slice(0, 300);
    const stage = String(data.stage || 'guest').trim().slice(0, 30);
    const guest = String(data.guest || '').trim().slice(0, 100);
    const base64 = String(data.imageBase64 || '').replace(/^data:image\/[a-zA-Z0-9+.-]+;base64,/, '');

    if (!base64) {
      return ContentService
        .createTextOutput(JSON.stringify({ ok: false, error: 'Missing image data' }))
        .setMimeType(ContentService.MimeType.JSON);
    }

    const bytes = Utilities.base64Decode(base64);
    const safeName = sender.replace(/[^a-zA-Z0-9_-]/g, '_') || 'khach';
    const fileName = 'grad_' + Date.now() + '_' + safeName + '.jpg';
    const blob = Utilities.newBlob(bytes, 'image/jpeg', fileName);

    const folder = getDriveFolder_();
    const file = folder.createFile(blob);
    file.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);

    const fileId = file.getId();
    const imgUrl = 'https://drive.google.com/thumbnail?id=' + fileId + '&sz=w1200';

    getSheet_(PHOTO_SHEET, PHOTO_HEADERS).appendRow([
      new Date(),
      sender,
      caption,
      stage,
      fileId,
      imgUrl,
      guest
    ]);

    return ContentService
      .createTextOutput(JSON.stringify({
        ok: true,
        photo: {
          id: 'guest-' + fileId,
          sender: sender,
          caption: caption,
          stage: stage,
          src: imgUrl
        }
      }))
      .setMimeType(ContentService.MimeType.JSON);
  }

  // 2. Xử lý gửi lời chúc như cũ (lưu vào tab Wishes)
  const sender = String(data.sender || '').trim().slice(0, 80);
  const relation = String(data.relation || '').trim().slice(0, 50);
  const attendance = String(data.attendance || '').trim().slice(0, 60);
  const sticker = String(data.sticker || '✨').trim().slice(0, 8);
  const wish = String(data.wish || '').trim().slice(0, 1000);
  const guest = String(data.guest || '').trim().slice(0, 100);

  if (!sender || !wish) {
    return ContentService
      .createTextOutput(JSON.stringify({ ok: false, error: 'Missing sender or wish' }))
      .setMimeType(ContentService.MimeType.JSON);
  }

  getSheet_(WISH_SHEET, WISH_HEADERS).appendRow([
    new Date(),
    sender,
    relation,
    attendance,
    sticker,
    wish,
    guest
  ]);

  return ContentService
    .createTextOutput(JSON.stringify({ ok: true }))
    .setMimeType(ContentService.MimeType.JSON);
}
