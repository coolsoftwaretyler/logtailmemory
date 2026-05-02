import { Logtail } from "@logtail/browser";

const token = process.env.EXPO_PUBLIC_LOGTAIL_SOURCE_TOKEN;

if (!token) {
  console.warn("LOGTAIL_SOURCE_TOKEN is not set");
}

export const logtail = new Logtail(token ?? "");
