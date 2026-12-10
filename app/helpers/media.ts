const S3_BASE_URL = "https://platodevelopment.s3.us-east-2.amazonaws.com";

/**
 * Resolves a Payload media filename or static asset path to an absolute or local URL.
 */
export function getMediaUrl(filename?: string | null): string | null {
  if (!filename) {
    return null;
  }

  if (
    filename.startsWith("http://") ||
    filename.startsWith("https://") ||
    filename.startsWith("/")
  ) {
    return filename;
  }

  return `${S3_BASE_URL}/${encodeURIComponent(filename)}`;
}
