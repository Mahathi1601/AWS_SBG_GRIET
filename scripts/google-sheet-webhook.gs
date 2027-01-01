const SPREADSHEET_ID = '1bCCe-CfX35RMQL_iZk0mycHepLba9BVzp9xptzAPZcQ';

function doPost(request) {
  const payload = JSON.parse(request.postData.contents);
  const sheet = SpreadsheetApp.openById(SPREADSHEET_ID).getSheetByName('Registrations')
    || SpreadsheetApp.openById(SPREADSHEET_ID).insertSheet('Registrations');

  if (sheet.getLastRow() === 0) {
    sheet.appendRow([
      'Submitted At', 'Full Name', 'Roll Number', 'Phone Number', 'Year', 'Branch',
      'Section', 'Registration Type', 'Member 2 Name', 'Member 2 Roll Number',
      'Member 2 Year/Branch/Section', 'Member 3 Name', 'Member 3 Roll Number',
      'Member 3 Year/Branch/Section', 'Member 4 Name', 'Member 4 Roll Number',
      'Member 4 Year/Branch/Section', 'Payment Done', 'WhatsApp Joined',
      'Payment Screenshot',
    ]);
  }

  const screenshot = payload.paymentScreenshot;
  let screenshotUrl = '';
  if (screenshot?.data) {
    const file = DriveApp.createFile(
      Utilities.newBlob(
        Utilities.base64Decode(screenshot.data),
        screenshot.type || 'application/octet-stream',
        screenshot.name || 'payment-screenshot'
      )
    );
    file.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
    screenshotUrl = file.getUrl();
  }

  sheet.appendRow([
    payload.submittedAt, payload.fullName, payload.rollNumber, payload.phoneNumber,
    payload.year, payload.branch, (payload.sectionName || payload.section || ''),
    payload.registrationType,
    payload.member2Name || '', payload.member2RollNumber || '',
    payload.member2YearBranchSection || '', payload.member3Name || '',
    payload.member3RollNumber || '', payload.member3YearBranchSection || '',
    payload.member4Name || '', payload.member4RollNumber || '',
    payload.member4YearBranchSection || '', payload.paymentDone,
    payload.whatsappJoined, screenshotUrl,
  ]);

  return ContentService
    .createTextOutput(JSON.stringify({ ok: true }))
    .setMimeType(ContentService.MimeType.JSON);
}
