/**
 * Trigger for manual sheet edits
 */
function onEdit(e) {
  const sheet = e.range.getSheet();
  const HEADER_ROW = 1;
  const UPDATED_AT_COL_NAME = 'updated_at';

  // List of column names to monitor
  const WATCHED_COLS = [
    'ad_name', 'invested_in_traffic_usd', 'showings', 'clicks',
    'winner', 'client', 'coming', 'leads'
  ];

  const row = e.range.getRow();
  const col = e.range.getColumn();
  if (row <= HEADER_ROW) return;

  const headers = sheet.getRange(HEADER_ROW, 1, 1, sheet.getLastColumn()).getValues()[0];
  const updatedAtCol = headers.indexOf(UPDATED_AT_COL_NAME) + 1;
  
  if (updatedAtCol === 0) return;

  const colName = headers[col - 1];
  if (!WATCHED_COLS.includes(colName)) return;
  if (col === updatedAtCol) return;

  sheet.getRange(row, updatedAtCol).setValue(new Date());
}
