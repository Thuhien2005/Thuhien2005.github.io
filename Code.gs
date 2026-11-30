// Google Apps Script backend — lưu trữ lời chúc tốt nghiệp miễn phí với Google Sheets.
// Hướng dẫn cài đặt chi tiết trong file README_VI.txt

const SHEET_NAME = 'Wishes';
const HEADERS = [
  'Thời gian',
  'Tên người gửi',
  'Mối quan hệ',
  'Xác nhận tham dự',
  'Biểu tượng',
  'Lời chúc',
  'Khách được mời (URL)'
];

function getSheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(SHEET_NAME);
  if (!sh) {
    sh = ss.insertSheet(SHEET_NAME);
    sh.appendRow(HEADERS);
    sh.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold');
  }
  return sh;
}

function doGet() {
  const sh = getSheet_();
  const rows = sh.getDataRange().getValues();
  const wishes = rows
    .slice(1)
    .filter(function (r) {
      return r[1] && r[5];
    })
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

  getSheet_().appendRow([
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
