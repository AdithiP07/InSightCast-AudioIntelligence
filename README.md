# InsightCast AI

InsightCast AI is a business intelligence frontend for turning business reports into clear metrics and summaries. It provides a marketing site and a role-based analytics dashboard for exploring reports, KPIs, comparisons, audio summaries, and AI chat.

## Frontend flow

1. **Explore the landing page:** Learn about the product, its workflow, and its features.
2. **Create an account or log in:** Signup supports Cognito's temporary-password setup when Cognito is configured. Login currently validates the form locally.
3. **Open the dashboard:** Select a role-based workspace and review dashboard metrics and sample reports.
4. **Explore report tools:** Use the upload, reports, comparison, audio, chat, profile, and administration screens. These screens currently use frontend state and sample data.

## Main features

- Role-based dashboards for executives, finance, sales, marketing, operations, and administrators
- Report upload interface, report listing, KPI views, and report comparison
- Audio summary and report chat interfaces
- Organization insights, profile settings, and administration screens
- Responsive landing page and authentication forms

## Run locally

```bash
npm install
npm run dev
```

Vite prints the local development URL in the terminal. To build the frontend, run `npm run build`.

## Integration status

The frontend currently uses sample data for dashboard and report workflows. API Gateway and Lambda are not connected yet. Cognito signup reads `VITE_COGNITO_REGION` and `VITE_COGNITO_CLIENT_ID` from a local `.env.local` file; use a public app client without a client secret.
