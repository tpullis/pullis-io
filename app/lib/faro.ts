"use client";

import { getWebInstrumentations, initializeFaro } from "@grafana/faro-web-sdk";
import { TracingInstrumentation } from "@grafana/faro-web-tracing";

let initialized = false;

export function initFaro() {
  if (
    typeof window === "undefined" ||
    initialized ||
    !process.env.NEXT_PUBLIC_FARO_COLLECTOR_URL
  )
    return;
  initialized = true;

  initializeFaro({
    url: process.env.NEXT_PUBLIC_FARO_COLLECTOR_URL,
    app: {
      name: process.env.NEXT_PUBLIC_FARO_APP_NAME ?? "pullis-io",
      environment: process.env.NEXT_PUBLIC_FARO_ENV ?? "development",
    },
    instrumentations: [
      ...getWebInstrumentations(),
      new TracingInstrumentation(),
    ],
  });
}
