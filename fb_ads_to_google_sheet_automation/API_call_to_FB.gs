const FB_TOKEN = 'YOUR_ACCESS_TOKEN';
const AD_ACCOUNT_ID = 'act_XXXXXXXXX';
const SHEET_NAME = 'Sheet1'; 

function syncFacebookAds() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName(SHEET_NAME);
  
  const fields = [
    'ad_id', 'ad_name', 'spend', 'impressions', 'clicks', 
    'cpm', 'cpc', 'ctr', 'actions', 
    'video_thruplay_watched_actions',
    'date_start', 'date_stop'
  ];
  
  // Use 'maximum' for the first run, then 'yesterday' for daily updates
  const DATE_PRESET = 'yesterday'; 
  
  const url = `https://graph.facebook.com/v18.0/${AD_ACCOUNT_ID}/insights?level=ad&date_preset=${DATE_PRESET}&fields=${fields.join(',')}&access_token=${FB_TOKEN}`;
  
  const response = UrlFetchApp.fetch(url);
  const fbData = JSON.parse(response.getContentText()).data;

  if (!fbData || fbData.length === 0) return;

  // Get existing IDs for Upsert logic
  const lastRow = sheet.getLastRow();
  let existingIds = [];
  if (lastRow > 1) {
    existingIds = sheet.getRange(2, 2, lastRow - 1, 1).getValues().flat().map(String);
  }

  // Find the first empty row in column B
  let firstEmptyRow = 2;
  while (sheet.getRange(firstEmptyRow, 2).getValue() !== "") {
    firstEmptyRow++;
  }

  fbData.forEach(ad => {
    const adId = String(ad.ad_id);
    const now = new Date();
    
    // Extract actions
    const leads = extractValue(ad.actions, 'lead');
    const video3s = extractValue(ad.actions, 'video_view'); 
    const thruplays = extractValue(ad.video_thruplay_watched_actions, 'video_view');

    // Store as numbers for Google Sheets compatibility
    const rowValues = [
      ad.date_start, 
      ad.date_stop, 
      ad.ad_name, 
      Number(ad.spend || 0),
      Number(ad.impressions || 0),
      Number(ad.clicks || 0),
      Number(ad.cpm || 0),
      Number(ad.cpc || 0),
      Number(ad.ctr || 0),
      leads, 
      video3s, 
      thruplays
    ];

    const rowIndex = existingIds.indexOf(adId);

    if (rowIndex !== -1) {
      // UPDATE existing row (Columns E-P)
      sheet.getRange(rowIndex + 2, 5, 1, 12).setValues([rowValues]);
      // Update Column C (updated_at)
      sheet.getRange(rowIndex + 2, 3).setValue(now); 
    } else {
      // INSERT new record
      sheet.getRange(firstEmptyRow, 2).setValue(adId);
      // Initialize Column D (winner) as FALSE to prevent validation errors
      sheet.getRange(firstEmptyRow, 4).setValue(false); 
      sheet.getRange(firstEmptyRow, 5, 1, 12).setValues([rowValues]);
      sheet.getRange(firstEmptyRow, 3).setValue(now); 
      firstEmptyRow++;
    }
  });
}

/**
 * Helper to find action values in FB's nested JSON
 */
function extractValue(dataArray, type) {
  if (!dataArray || !Array.isArray(dataArray)) return 0;
  const item = dataArray.find(i => i.action_type === type);
  return item ? parseInt(item.value) : 0;
}
