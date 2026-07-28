import "@supabase/functions-js/edge-runtime.d.ts";
import { Resend } from "resend";

const resend = new Resend(Deno.env.get("resend_api_key")!);

Deno.serve(async (req: Request) => {
  try {
    const {
      email,
      role,
      department,
      token,
    } = await req.json();

    // TODO: Apna actual frontend URL yahan lagana
    const baseUrl = "https://YOUR-DOMAIN.com";

    const acceptUrl = `${baseUrl}/accept-role?token=${token}`;
    const rejectUrl = `${baseUrl}/reject-role?token=${token}`;

    const { error } = await resend.emails.send({
      from: "DC Kasur <onboarding@resend.dev>",
      to: email,
      subject: "Deputy Commissioner Kasur | Role Invitation",

      html: `
      <div style="font-family:Arial,sans-serif;padding:30px">

        <h2 style="color:#15803d">
          Deputy Commissioner Kasur
        </h2>

        <p>You have been invited to join the DASTAK Portal.</p>

        <table style="margin-top:20px">
          <tr>
            <td><strong>Role:</strong></td>
            <td>${role}</td>
          </tr>

          <tr>
            <td><strong>Department:</strong></td>
            <td>${department}</td>
          </tr>
        </table>

        <div style="margin-top:35px">

          <a
            href="${acceptUrl}"
            style="
              background:#15803d;
              color:white;
              padding:14px 24px;
              text-decoration:none;
              border-radius:8px;
              margin-right:15px;
              display:inline-block;
            "
          >
            Accept Invitation
          </a>

          <a
            href="${rejectUrl}"
            style="
              background:#dc2626;
              color:white;
              padding:14px 24px;
              text-decoration:none;
              border-radius:8px;
              display:inline-block;
            "
          >
            Reject Invitation
          </a>

        </div>

      </div>
      `,
    });

    if (error) {
      return new Response(
        JSON.stringify({
          success: false,
          error,
        }),
        {
          status: 500,
          headers: {
            "Content-Type": "application/json",
          },
        },
      );
    }

    return new Response(
      JSON.stringify({
        success: true,
        message: "Invitation sent successfully.",
      }),
      {
        headers: {
          "Content-Type": "application/json",
        },
      },
    );
  } catch (err) {
    return new Response(
      JSON.stringify({
        success: false,
        error: String(err),
      }),
      {
        status: 500,
        headers: {
          "Content-Type": "application/json",
        },
      },
    );
  }
});