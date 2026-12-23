const destinationEmail = "engimtiyaz121@gmail.com";

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

export async function POST(request: Request) {
  try {
    const payload = await request.json();
    const name = typeof payload.name === "string" ? payload.name.trim() : "";
    const address = typeof payload.address === "string" ? payload.address.trim() : "";
    const number = typeof payload.number === "string" ? payload.number.trim() : "";

    if (!name || !address || !number) {
      return Response.json(
        { error: "Name, address, and number are required." },
        { status: 400 },
      );
    }

    const apiKey = process.env.RESEND_API_KEY;
    const senderEmail = process.env.RESEND_FROM_EMAIL;

    if (!apiKey || !senderEmail) {
      return Response.json(
        { error: "The email service is not configured on the server." },
        { status: 503 },
      );
    }

    const text = [
      "New book-a-call request",
      "",
      `Name: ${name}`,
      `Address: ${address}`,
      `Number: ${number}`,
    ].join("\n");

    const resendResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: senderEmail,
        to: [destinationEmail],
        subject: `Book a call request from ${name}`,
        text,
        html: `
          <h2>New book-a-call request</h2>
          <p><strong>Name:</strong> ${escapeHtml(name)}</p>
          <p><strong>Address:</strong> ${escapeHtml(address)}</p>
          <p><strong>Number:</strong> ${escapeHtml(number)}</p>
        `,
      }),
      cache: "no-store",
    });

    if (!resendResponse.ok) {
      return Response.json(
        { error: "The email provider rejected the request." },
        { status: 502 },
      );
    }

    return Response.json({ success: true });
  } catch {
    return Response.json(
      { error: "Unable to process the contact request." },
      { status: 500 },
    );
  }
}
