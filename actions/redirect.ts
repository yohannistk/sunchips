"use server";

export async function getRedirectUrl() {
  const targetUrl = `https://docs.google.com/spreadsheets/d/${process.env.GOOGLE_SHEET_ID}/edit`;
  return targetUrl;
}
