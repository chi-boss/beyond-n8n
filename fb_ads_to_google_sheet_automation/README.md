# Facebook Ads to Google Sheets Automation 

### Project Overview
This project is designed for media buyers, affiliate marketers, and digital advertisers working with video ads in Facebook (Meta) Ads. The primary goal is to automate the collection of raw data from the Facebook Insights API and transform it into a functional dashboard with key performance metrics (Hook Rate, Hold Rate, CPL) without manual data entry.

**Target Audience:**
- **Media Buyers:** Who need to quickly evaluate creative quality.
- **Affiliate Marketers:** Tracking performance across multiple accounts.
- **Marketing Leads:** Monitoring real-time spend and conversion results in Google Sheets.

### Core Logic
The system operates on two levels:
1. **Sync Layer (Upsert Logic):** The script fetches statistics for each ad via the Facebook API and searches for a match in the sheet using the `ad_id`. If the ad exists, it updates the metrics; if not, it appends a new row while respecting pre-filled row UIDs.
2. **Analytical Layer:** Raw data (impressions, clicks, 3-second views, ThruPlays) is automatically recalculated into high-level metrics using Google Sheets formulas.

### Tracked Metrics:
- **Hook Rate:** The percentage of people who watched at least 3 seconds of the video.
- **Hold Rate:** The ratio of people who reached the "ThruPlay" (15s) mark relative to those who watched 3 seconds.
- **CPL (Cost Per Lead):** The cost of acquiring a single lead.
- **CR (Conversion Rate):** The percentage of clicks that converted into leads.

---

## Setup Instructions

1. **Google Sheets:** Prepare a sheet with headers from Column A to T (from `sheet_row_uid` to `cr`).
2. **Apps Script:** Copy the provided `.gs` files into your Google Apps Script editor.
3. **Facebook API:** Enter your `FB_TOKEN` and `AD_ACCOUNT_ID` in the main script.
4. **Triggers:** Set up a time-driven trigger for the `syncFacebookAds` function (e.g., daily between 4 AM - 5 AM).
