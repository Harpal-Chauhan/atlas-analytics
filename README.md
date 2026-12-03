# ATLAS – Multi-Tenant Product Analytics

ATLAS is a secure and scalable product analytics platform that helps organizations collect, monitor, and analyze user activities from their websites and applications.

## 🚀 Features

- **Authentication:** Secure signup, login, and session management.
- **Organization Management:** Create organizations, manage members, and invite team members.
- **API Key Management:** Generate, manage, and revoke API keys.
- **Event Ingestion:** Collect single and batch events through REST APIs.
- **Analytics Dashboard:** Track DAU, WAU, MAU, event volume, and top events.
- **Funnel Analysis:** Analyze user journeys and conversion rates.
- **Retention Analysis:** Monitor user engagement and retention.
- **Multi-Tenant Security:** PostgreSQL Row-Level Security (RLS) for data isolation.
- **Rate Limiting & Quotas:** Control API requests and monthly event usage.
- **Operations Console:** Monitor tenants, usage, and platform activity.
- **Data Processing:** Automated hourly and daily analytics rollups.

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| Next.js 15 | Frontend & Backend |
| React 19 | UI Development |
| TypeScript | Type Safety |
| Tailwind CSS | Styling |
| PostgreSQL | Database |
| Prisma ORM | Database Management |
| Auth.js | Authentication |
| Zod | Data Validation |
| Sentry | Error Monitoring |
| Vitest | Testing |
| Playwright | E2E Testing |

## ⚙️ Getting Started

**1. Clone the repository**

```bash
git clone https://github.com/Harpal-Chauhan/atlas-analytics.git
cd atlas-analytics
```

**2. Install dependencies**

```bash
npm install
```

**3. Configure environment variables**

Create a `.env` file and configure the required database, authentication, application, email, and monitoring environment variables.

**4. Run database migrations**

```bash
npx prisma migrate deploy
npx prisma generate
```

**5. Start the development server**

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## 📡 Main API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/v1/events` | Ingest events |
| GET | `/api/api-keys` | List API keys |
| POST | `/api/api-keys` | Create API key |
| PATCH | `/api/api-keys/[id]` | Revoke API key |
| GET | `/api/analytics/funnel` | Funnel analytics |
| GET | `/api/analytics/retention` | Retention analytics |
| GET | `/api/analytics/export` | Export analytics |
| GET | `/api/analytics/live` | Live activity updates |

## 🧪 Available Commands

```bash
npm run dev
npm run build
npm run start
npm run lint
npm test
npm run rollups
npm run seed:events
npm run test:e2e
```

## 🔐 Security

- PostgreSQL Row-Level Security (RLS)
- Tenant-based data isolation
- Secure API key hashing
- Role-based access control
- API rate limiting
- Monthly event quotas
- Idempotency protection

## 📊 Performance

- Tested with 5 million generated events across 5 tenants.
- 20,000-event ingestion load test.
- Approximately 204 events/second measured throughput.
- 90-day DAU query benchmark: 0.909 ms.

*Performance results depend on the execution environment.*

## 📌 Project Status

**Phase 1, 2, 3 & 4:** Completed

## 🔗 Repository

[GitHub – ATLAS Analytics](https://github.com/Harpal-Chauhan/atlas-analytics)

## 📖 Documentation

[Event Ingestion Quickstart](docs/INGESTION-QUICKSTART.md)

---

*Developed for academic and demonstration purposes.*
