import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { Resend } from "npm:resend";

const RESEND_API_KEY = Deno.env.get("RESEND_API_KEY");
const resend = new Resend(RESEND_API_KEY);

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  try {
    if (!RESEND_API_KEY) {
      console.error("RESEND_API_KEY secret is missing.");
      return new Response(
        JSON.stringify({ success: false, error: "Server email config missing: RESEND_API_KEY not set." }),
        { status: 500, headers: { "Content-Type": "application/json", ...corsHeaders } }
      );
    }

    const { email, role, department, token } = await req.json();

    if (!email || !token) {
      return new Response(
        JSON.stringify({ success: false, error: "Missing email or token in request body." }),
        { status: 400, headers: { "Content-Type": "application/json", ...corsHeaders } }
      );
    }

    const baseUrl = "https://dc-kasur.netlify.app";
    const acceptUrl = `${baseUrl}/accept-role?token=${token}`;
    const rejectUrl = `${baseUrl}/reject-role?token=${token}`;

    const { data, error } = await resend.emails.send({
      from: "DC Kasur <onboarding@resend.dev>",
      to: email,
      subject: "Deputy Commissioner Kasur | Role Invitation",
      html: `
      <div style="font-family:Arial;padding:30px">

        <h2 style="color:#15803d">
          Deputy Commissioner Kasur
        </h2>

        <p>You have been invited to join the DASTAK Portal.</p>

        <p><strong>Role:</strong> ${role}</p>

        <p><strong>Department:</strong> ${department}</p>

        <br>

        
          href="${acceptUrl}"
          style="background:#15803d;color:white;padding:12px 22px;border-radius:6px;text-decoration:none;margin-right:10px;"
        >
          Accept Invitation
        </a>

        
          href="${rejectUrl}"
          style="background:#dc2626;color:white;padding:12px 22px;border-radius:6px;text-decoration:none;"
        >
          Reject Invitation
        </a>

      </div>
      `,
    });

    if (error) {
      console.error("Resend API error:", JSON.stringify(error));
      return new Response(
        JSON.stringify({ success: false, error: error.message ?? JSON.stringify(error) }),
        { status: 500, headers: { "Content-Type": "application/json", ...corsHeaders } }
      );
    }

    return new Response(
      JSON.stringify({ success: true, id: data?.id }),
      { status: 200, headers: { "Content-Type": "application/json", ...corsHeaders } }
    );

  } catch (err) {
    console.error(err);
    return new Response(
      JSON.stringify({
        success: false,
        error: err instanceof Error ? err.message : String(err),
      }),
      {
        status: 500,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      }
    );
  }
});