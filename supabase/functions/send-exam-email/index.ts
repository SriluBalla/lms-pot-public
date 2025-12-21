import { serve } from "https://deno.land/std@0.177.0/http/server.ts";
import { Resend } from "npm:resend";

serve(async (req: Request) => {
  // Handle CORS preflight
  if (req.method === "OPTIONS") {
    return new Response("ok", {
      status: 200,
      headers: {
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Methods": "POST, OPTIONS",
        "Access-Control-Allow-Headers": "Content-Type, Authorization",
      },
    });
  }

  try {
    const {
      to,
      firstName,
      lastName,
      certName,
      examUUID,
      password,
      expiresAt,
    } = await req.json();

    const resend = new Resend(Deno.env.get("RESEND_API_KEY"));

    const { data, error } = await resend.emails.send({
      from: "Product Owner in Test <noreply@productownerintest.com>", // ✅ must be verified or allowed for testing
      to: [to],
      subject: `🎓 Your Access Code for ${certName}`,
      html: `
        <p>Hi ${firstName} ${lastName},</p>
        <p>You've been granted access to the <strong>${certName}</strong> final exam.</p>
        <ul>
          <li><strong>🔐 Password:</strong> ${password}</li>
          <li><strong>🔗 Exam Link:</strong> https://yourdomain.com/exam/${examUUID}</li>
          <li><strong>📅 Expires on:</strong> ${new Date(expiresAt).toLocaleString()}</li>
        </ul>
        <p>Please start the exam before the expiration date. Good luck!</p>
        <p>– The POT Certification Team</p>
      `,
    });

    if (error) {
      return new Response(JSON.stringify(error), {
        status: 400,
        headers: {
          "Access-Control-Allow-Origin": "*",
          "Content-Type": "application/json",
        },
      });
    }

    return new Response(JSON.stringify({ success: true }), {
      status: 200,
      headers: {
        "Access-Control-Allow-Origin": "*",
        "Content-Type": "application/json",
      },
    });
  } catch (err) {
    return new Response(JSON.stringify({ error: err.message }), {
      status: 500,
      headers: {
        "Access-Control-Allow-Origin": "*",
        "Content-Type": "application/json",
      },
    });
  }
});
