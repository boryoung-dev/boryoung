const WEBHOOK_TIMEOUT_MS = 5000;

type InquiryWebhookPayload = Record<string, unknown>;

/**
 * Best-effort POST to INQUIRY_WEBHOOK_URL. No-ops when the URL is unset.
 * Never throws: webhook failures must not affect inquiry/booking responses.
 */
export async function sendInquiryWebhook(
  payload: InquiryWebhookPayload
): Promise<void> {
  const url = process.env.INQUIRY_WEBHOOK_URL?.trim();
  if (!url) {
    return;
  }

  try {
    const headers: Record<string, string> = {
      "Content-Type": "application/json",
    };

    const secret = process.env.INQUIRY_WEBHOOK_SECRET?.trim();
    if (secret) {
      headers.Authorization = `Bearer ${secret}`;
    }

    const response = await fetch(url, {
      method: "POST",
      headers,
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(WEBHOOK_TIMEOUT_MS),
    });

    if (!response.ok) {
      console.error(
        "Inquiry webhook request failed:",
        response.status,
        response.statusText
      );
    }
  } catch (error) {
    console.error("Inquiry webhook error:", error);
  }
}
