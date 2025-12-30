import { Redis } from "@upstash/redis";
const UPSTASH_REDIS_REST_URL="https://pro-caribou-17303.upstash.io"
const UPSTASH_REDIS_REST_TOKEN="AUOXAAIncDFkNGNkMTZlOTdiZjk0ZTQ2YjE4OWIxOWU4YzZkNjdmMnAxMTczMDM"

export const redis = new Redis({
  url: UPSTASH_REDIS_REST_URL,
  token: UPSTASH_REDIS_REST_TOKEN,
});
