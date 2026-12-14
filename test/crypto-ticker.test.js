import { test } from "node:test";
import assert from "node:assert/strict";
import { tickerOf } from "../widgets/crypto.js";

test("crypto: CoinGecko ids show their ticker, not the upper-cased id", () => {
  assert.equal(tickerOf("bitcoin"), "BTC");
  assert.equal(tickerOf("ethereum"), "ETH");
  // Nano's CoinGecko id is "nano", but its ticker is XNO.
  assert.equal(tickerOf("nano"), "XNO");
  assert.equal(tickerOf("notacoin"), "NOTACOIN");
});

test("crypto: unknown multi-word CoinGecko ids are upper-cased as a whole", () => {
  assert.equal(tickerOf("shiba-inu"), "SHIBA-INU");
  assert.equal(tickerOf("tether"), "USDT");
});
