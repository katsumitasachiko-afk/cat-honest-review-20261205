import { chmodSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";

function loadReview(): Buffer {
  const reviewBytes = readFileSync(new URL("./review.txt", import.meta.url));
  const reviewText = new TextDecoder("utf-8", { fatal: true, ignoreBOM: true }).decode(reviewBytes);

  if (!reviewText.endsWith("\n") || reviewText.indexOf("\n") !== reviewText.length - 1) {
    throw new Error("review.txt must have exactly one final LF and no embedded LF.");
  }

  const reviewLine = reviewText.slice(0, -1);
  if (reviewLine.trim().length === 0) {
    throw new Error("review.txt must contain a non-whitespace review.");
  }

  const characterCount = Array.from(reviewLine).length;
  if (characterCount > 120) {
    throw new Error(`review.txt has ${characterCount} Unicode code points; the maximum is 120.`);
  }

  if (/[\p{Cc}\p{Cf}\u2028\u2029]/u.test(reviewLine)) {
    throw new Error("review.txt must not contain embedded control, format, or line-separator characters.");
  }

  return reviewBytes;
}

try {
  const entryBytes = loadReview();
  const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR;

  if (outputDirectory !== undefined) {
    if (outputDirectory.length === 0) {
      throw new Error("MAKEFUN_OUTPUT_DIR is empty; provide an existing directory.");
    }

    if (!statSync(outputDirectory).isDirectory()) {
      throw new Error("MAKEFUN_OUTPUT_DIR must name an existing directory.");
    }

    const artifactPath = join(outputDirectory, "entry.txt");
    writeFileSync(artifactPath, entryBytes, { mode: 0o644 });
    chmodSync(artifactPath, 0o644);
  }

  writeFileSync(process.stdout.fd, entryBytes);
} catch (failure) {
  const detail = failure instanceof Error ? failure.message : String(failure);
  process.stderr.write(`Cannot produce the cat review: ${detail}\n`);
  process.exitCode = 1;
}
