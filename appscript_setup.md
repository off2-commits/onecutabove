# Booking System Setup Instructions

To save booking inquiries directly to your specific Google Sheet (`153AQGrSiTQT2qGEnTLNz0KBxwVB0_hcWmbdjVezwLf0`), follow these steps:

1. **Verify Google Sheet Columns**:
   - Open your sheet: https://docs.google.com/spreadsheets/d/153AQGrSiTQT2qGEnTLNz0KBxwVB0_hcWmbdjVezwLf0/edit
   - Make sure you have empty columns ready (e.g., A to G) to hold the incoming data.

2. **Open Google Apps Script**:
   - Go to [script.google.com](https://script.google.com/) and create a **New Project**.
   - (Or you can still open it via `Extensions` -> `Apps Script` in your sheet).

3. **Add the Script Code**:
   - Delete any code in the editor and paste the following snippet. We've hardcoded your Sheet ID into it:

   ```javascript
   const SHEET_ID = '153AQGrSiTQT2qGEnTLNz0KBxwVB0_hcWmbdjVezwLf0';

   function doPost(e) {
     try {
       // Open the specific sheet via the hardcoded ID and get the first tab
       const sheet = SpreadsheetApp.openById(SHEET_ID).getSheets()[0];
       
       const rowData = [
         new Date(),
         e.parameter.name || '',
         e.parameter.email || '',
         e.parameter.phone || '',
         e.parameter.address || '',
         '', // Subject column is empty
         e.parameter.message || '',
         e.parameter.service || ''
       ];
       
       sheet.appendRow(rowData);
       
       return ContentService.createTextOutput(JSON.stringify({ 'result': 'success' }))
         .setMimeType(ContentService.MimeType.JSON);
         
     } catch (error) {
       return ContentService.createTextOutput(JSON.stringify({ 'result': 'error', 'error': error.message }))
         .setMimeType(ContentService.MimeType.JSON);
     }
   }
   ```

4. **Deploy the Script**:
   - Click the blue `Deploy` button -> `New deployment`.
   - Click the gear icon next to "Select type" and choose `Web app`.
   - Set "Execute as" to `Me` (your Google account).
   - Set "Who has access" to `Anyone`.
   - Click `Deploy`.
   - **Crucial step**: Authorize the necessary permissions if prompted. 
     *(Ignore the "Google hasn’t verified this app" warning by clicking Advanced -> Go to script (unsafe)).*
   
5. **Update your App (.env)**:
   - Copy the "Web app URL" provided after deployment.
   - Paste it into the `.env` file in the root of this project:
     `VITE_APPSCRIPT_URL=https://script.google.com/macros/s/..../exec`

Now every time the form is submitted, the AppScript will find the exact sheet ID provided and reliably append the row.
