import { Resend } from "resend";
import { RESEND_API_KEY, CONTACT_TO_EMAIL } from "astro:env/server";

export const prerender = false;

function escapeHtml(value) {
    return value.replace(/[&<>"']/g, (character) => {
        const entities = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;",
        };

        return entities[character];
    });
}

export async function POST({ request, redirect }) {
    const formData = await request.formData();

    if (formData.get("website")) {
        return redirect("/thanks", 303);
    }

    const name = String(formData.get("name") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const message = String(formData.get("message") ?? "").trim();
    const emailLooksValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    if (
        !name ||
        !emailLooksValid ||
        !message ||
        name.length > 100 ||
        message.length > 2000
    ) {
        return redirect("/error", 303);
    }

    if (!RESEND_API_KEY || !CONTACT_TO_EMAIL) {
        console.error("Missing RESEND_API_KEY or CONTACT_TO_EMAIL");
        return redirect("/error", 303);
    }

    const resend = new Resend(RESEND_API_KEY);
    const safeName = escapeHtml(name);
    const safeEmail = escapeHtml(email);
    const safeMessage = escapeHtml(message).replace(/\r?\n/g, "<br>");
    const { error } = await resend.emails.send({
        from: "Website Contact <onboarding@resend.dev>",
        to: CONTACT_TO_EMAIL,
        replyTo: email,
        subject: "New message from KULOTWORKZZ",
        text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
        html: `
            <div style="margin:0;padding:32px 16px;background-color:#17110c;font-family:Arial,Helvetica,sans-serif;color:#fff8ef;">
                <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:600px;margin:0 auto;border:1px solid #5b3b20;border-radius:16px;background-color:#20150c;">
                    <tr>
                        <td style="padding:28px 32px;border-bottom:1px solid #5b3b20;">
                            <span style="font-size:22px;font-weight:800;letter-spacing:1px;color:#fff8ef;">KULOT<span style="color:#f4ae52;">WORKZZ</span></span>
                        </td>
                    </tr>
                    <tr>
                        <td style="padding:32px;">
                            <p style="margin:0 0 8px;color:#f4ae52;font-size:12px;font-weight:700;letter-spacing:2px;text-transform:uppercase;">Website contact</p>
                            <h1 style="margin:0 0 24px;font-size:26px;line-height:1.3;color:#fff8ef;">You have a new message</h1>
                            <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border:1px solid #5b3b20;border-radius:12px;background-color:#17110c;">
                                <tr>
                                    <td style="padding:20px 22px 12px;color:#f4ae52;font-size:12px;font-weight:700;letter-spacing:1px;text-transform:uppercase;">Name</td>
                                </tr>
                                <tr>
                                    <td style="padding:0 22px 18px;color:#fff8ef;font-size:16px;line-height:1.5;">${safeName}</td>
                                </tr>
                                <tr>
                                    <td style="padding:0 22px 8px;color:#f4ae52;font-size:12px;font-weight:700;letter-spacing:1px;text-transform:uppercase;">Email</td>
                                </tr>
                                <tr>
                                    <td style="padding:0 22px 18px;font-size:16px;line-height:1.5;"><a href="mailto:${safeEmail}" style="color:#f4ae52;text-decoration:underline;">${safeEmail}</a></td>
                                </tr>
                                <tr>
                                    <td style="padding:0 22px 8px;color:#f4ae52;font-size:12px;font-weight:700;letter-spacing:1px;text-transform:uppercase;">Message</td>
                                </tr>
                                <tr>
                                    <td style="padding:0 22px 22px;color:#fff8ef;font-size:16px;line-height:1.6;">${safeMessage}</td>
                                </tr>
                            </table>
                            <p style="margin:24px 0 0;color:#d3bda7;font-size:13px;line-height:1.5;">Reply directly to this email to get back to ${safeName}.</p>
                        </td>
                    </tr>
                </table>
            </div>
        `,
    });

    if (error) {
        console.error(error);
        return redirect("/error", 303);
    }

    return redirect("/thanks", 303);
}