import * as Sentry from "@sentry/nextjs";

import { clientEnv } from "@/infrastructure/config/env";
import { sentryDataCollection } from "@/infrastructure/monitoring/sentryDataCollection";

Sentry.init({
    dsn: clientEnv.sentryDsn,
    tracesSampleRate: 1,
    dataCollection: sentryDataCollection,
});

export const onRouterTransitionStart =
    Sentry.captureRouterTransitionStart;