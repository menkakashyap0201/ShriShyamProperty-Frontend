export type SendResult = "sent" | "failed";

export async function sendEmail(
  fields: Record<string, string>,
  subject: string
): Promise<SendResult> {
  try {
    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ subject, fields }),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok || !data?.success) {
      console.error("Contact API error:", data);
      // DEBUG popup: remove this line once sending works
      alert(`DEBUG status=${res.status} response=${JSON.stringify(data)}`);
      return "failed";
    }
    return "sent";
  } catch (err) {
    console.error("sendEmail error:", err);
    // DEBUG popup: remove this line once sending works
    alert(`DEBUG network error: ${String(err)}`);
    return "failed";
  }
}