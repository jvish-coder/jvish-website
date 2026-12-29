# Google tracking

Tracking is off until you add an ID. With the three values below left blank, the site loads no Google scripts and makes no Google network calls.

You do not need to change any code later. Paste the IDs into the site's environment variables, then rebuild and redeploy so the new values are included.

## The three values

| Variable | What it looks like | Where to find it |
| --- | --- | --- |
| `NEXT_PUBLIC_GA4_ID` | `G-XXXXXXXX` | In Google Analytics, open **Admin**, then **Data streams**, then the website stream. Copy the **Measurement ID**. |
| `NEXT_PUBLIC_GOOGLE_ADS_ID` | `AW-XXXXXXXXX` | In Google Ads, open the Google tag or a conversion action. Copy the ID that starts with `AW-`. |
| `NEXT_PUBLIC_GOOGLE_ADS_LEAD_LABEL` | a short code, for example `AbCdEfGhIj` | In Google Ads, open **Goals**, then **Conversions**, then the lead conversion. The tag snippet shows `send_to: 'AW-XXXXXXXXX/LABEL'`. Paste only the part after the slash. This one is optional. |

You can set GA4 only, Google Ads only, or both. The lead label is used only when the Ads ID is also set.

## Where to paste them

1. Open the hosting settings for this website and find Environment Variables.
2. Add each value under the exact name in the table. Paste the ID only, not the full Google script.
3. Save, then rebuild and redeploy the site.

For a local check, copy `.env.example` to `.env.local`, paste the IDs there, and restart `npm run dev`. Do not commit `.env.local`.

## What gets recorded once tracking is on

- `whatsapp_click` when someone taps a WhatsApp link or button
- `email_click` when someone taps an email link
- `phone_click` when someone taps a phone number
- `brief_step` when the brief builder moves to another step, with the step number
- `generate_lead` when an enquiry is sent, or when the brief is handed off by WhatsApp or email, with the event type and the method

If both the Ads ID and the lead label are set, a completed brief handoff also sends the Google Ads conversion.
