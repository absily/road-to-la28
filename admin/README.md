# ROAD TO LA28 — Google Apps Script admin
1. Create a private Google Sheet. Do not publish/share it publicly.
2. In Extensions > Apps Script, copy Code.gs and create HTML file Admin with Admin.html contents.
3. In Project Settings > Script Properties set SHEET_ID to the ID between /d/ and /edit in the Sheet URL.
4. Run setup() once and authorize.
5. Deploy > New deployment > Web app. Execute as Me; Who has access: Only myself. Never deploy this admin publicly. Test in a separate browser account to verify access is denied.
6. Analytics: create GA4 property and web stream for public site. Enable Google Analytics Data API advanced service in Apps Script (AnalyticsData). If required enable API in the associated Cloud project. Set GA_PROPERTY_ID to numeric property ID, not measurement ID. Authorize account with property read access.
7. Send public measurement ID G-... separately so consent-gated collection can be integrated into the site. No tracking is installed yet.
8. Content export is manual in this version: click Export JSON, review the data, then upload to GitHub as data/public-content.json. Public rendering requires a subsequent integration. No public write endpoint or secrets.
