# ATLAS Event Ingestion Quickstart

## 1. Overview

ATLAS receives product analytics events from your application through its Events API.

**Production endpoint:**

`https://atlas-analytics-liard.vercel.app/api/v1/events`

## 2. Configure server environment variables

In your product application's server environment, configure:

ATLAS_INGEST_URL=https://atlas-analytics-liard.vercel.app/api/v1/events
ATLAS_API_KEY=your_active_atlas_api_key

Keep `ATLAS_API_KEY` on the server. Never expose it in browser-side JavaScript or public frontend environment variables.

## 3. Send an event

Send events from your application backend using an HTTP POST request.

```ts
const response = await fetch(
  process.env.ATLAS_INGEST_URL!,
  {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.ATLAS_API_KEY}`,
      "Content-Type": "application/json",
      "Idempotency-Key": crypto.randomUUID(),
    },
    body: JSON.stringify({
      eventName: "Product Viewed",
      properties: {
        productId: "product-123",
        source: "website",
      },
    }),
  },
);

if (!response.ok) {
  throw new Error(`ATLAS ingestion failed: ${response.status}`);
}
```

## 4. Live Activity

Live Activity initially displays the latest 50 events for the selected organization. After the initial load, it polls for newly ingested events every 5 seconds. It does not continuously replay the organization's full event history.

## 5. Hourly Activity

Hourly Activity displays events across the latest 24 UTC hourly buckets using raw Event records.

## 6. Security

- Keep API keys on trusted server environments.
- Never commit secrets to Git.
- Revoke keys that are no longer required.
- Send events only for the correct ATLAS organization.
