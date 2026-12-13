# Connect order requests to Google Sheets

1. Create a Google Sheet, then open **Extensions → Apps Script**.
2. Replace the editor contents with [`google-apps-script/Code.gs`](google-apps-script/Code.gs) and save.
3. In Apps Script, open **Project Settings → Script Properties** and add `ADMIN_KEY` with a long, private password. Do not share or publish this password.
4. Choose **Deploy → New deployment → Web app**. Set **Execute as** to your account and **Who has access** to **Anyone**, then deploy and authorize it. The web app URL is needed so customers can submit orders; the admin code protects the order list.
5. Send the deployed URL to the site administrator so it can be entered in `orders-config.js` and published.
6. Open the site's `/admin.html`, sign in, enter the `ADMIN_KEY` you chose, and press **Actualiser** to view requests.

The first request creates a `Demandes` tab in the spreadsheet. Keep the spreadsheet private. Anyone with the deployed web-app URL can submit a request, but only someone with the admin code can list saved requests.
