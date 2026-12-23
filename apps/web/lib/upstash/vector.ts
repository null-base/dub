import { Index } from "@upstash/vector";

export const vectorIndex = new Index({
  url: process.env.UPSTASH_VECTOR_REST_URL || "https://vector.invalid",
  token: process.env.UPSTASH_VECTOR_REST_TOKEN || "disabled",
});

export const emojiVectorIndex = new Index<{
  emoji: string;
  label: string;
}>({
  url: process.env.UPSTASH_VECTOR_EMOJI_REST_URL || "https://vector.invalid",
  token: process.env.UPSTASH_VECTOR_EMOJI_REST_TOKEN || "disabled",
});
