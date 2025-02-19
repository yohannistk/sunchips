import { google } from "googleapis";
async function _getGoogleSheetClient() {
  const auth = new google.auth.GoogleAuth({
    credentials: {
      private_key: process.env.GOOGLE_PRIVATE_KEY!.replace(/\\n/g, "\n"),
      client_email: process.env.GOOGLE_CLIENT_EMAIL,
    },
    scopes: ["https://www.googleapis.com/auth/spreadsheets.readonly"],
  });

  return google.sheets({
    version: "v4",
    auth,
  });
}

export async function readGoogleSheet(tabName: string) {
  const googleSheetClient = await _getGoogleSheetClient();
  const res = await googleSheetClient.spreadsheets.values.get({
    spreadsheetId: process.env.GOOGLE_SHEET_ID,
    range: tabName,
  });
  console.log("Hellow", res.data.values![res.data.values?.length!- 1])
  return res.data.values;
}
