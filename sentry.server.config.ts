import * as Sentry from "@sentry/nextjs";

import { sentryDataCollection } from "@/infrastructure/monitoring/sentryDataCollection";

Sentry.init({
    dsn: process.env.NEXT_PUBLIC_SENTRY_DSN,
    tracesSampleRate: 1,
    dataCollection: sentryDataCollection,
});