import nodemailer from "nodemailer";

let transporter;

const getTransporter = () => {
  if (!transporter) {
    transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT),
      secure: Number(process.env.SMTP_PORT) === 465,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });
  }

  return transporter;
};

export const sendResetPasswordEmail = async (email, resetUrl) => {
  await getTransporter().sendMail({
    from: process.env.SMTP_FROM,
    to: email,
    subject: "Reset your admin password",
    html: `
      <p>You requested a password reset for your admin account.</p>

      <p>
        Click the link below. This link expires in
        ${process.env.RESET_PASSWORD_EXPIRES_MIN || 15} minutes.
      </p>

      <p>
        <a href="${resetUrl}">
          ${resetUrl}
        </a>
      </p>

      <p>
        If you didn't request this, you can safely ignore this email.
      </p>
    `,
  });
};

/**
 * Send notification when a user submits
 * a contact request.
 */
export const sendContactRequestEmail = async ({
  name,
  email,
  phone,
  subject,
  message,
}) => {
  await getTransporter().sendMail({
    from: process.env.SMTP_FROM,
    to: process.env.CONTACT_NOTIFICATION_EMAIL,
    replyTo: email,

    subject: `New Contact Request${subject ? ` - ${subject}` : ""}`,

    html: `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="UTF-8" />
          <title>New Contact Request</title>
        </head>

        <body
          style="
            margin: 0;
            padding: 0;
            background-color: #F8FAFC;
            font-family: Arial, sans-serif;
            color: #211711;
          "
        >
          <div
            style="
              max-width: 650px;
              margin: 30px auto;
              background: #FFFFFF;
              border-radius: 12px;
              overflow: hidden;
              border: 1px solid #E7DDD4;
            "
          >

            <!-- Header -->
            <div
              style="
                background: #B24426;
                padding: 25px 30px;
                color: #FFFFFF;
              "
            >
              <h2
                style="
                  margin: 0;
                  font-size: 22px;
                "
              >
                New Contact Request
              </h2>

              <p
                style="
                  margin: 8px 0 0;
                  font-size: 14px;
                  color: #FFE0A3;
                "
              >
                A new enquiry has been submitted
                from your website.
              </p>
            </div>

            <!-- Content -->
            <div style="padding: 30px;">

              <h3
                style="
                  margin-top: 0;
                  color: #211711;
                "
              >
                Customer Details
              </h3>

              <table
                width="100%"
                cellpadding="8"
                cellspacing="0"
                style="
                  border-collapse: collapse;
                  font-size: 14px;
                "
              >
                <tr>
                  <td
                    style="
                      width: 120px;
                      font-weight: bold;
                      color: #655B56;
                      border-bottom: 1px solid #F0E8E1;
                    "
                  >
                    Name
                  </td>

                  <td
                    style="
                      border-bottom: 1px solid #F0E8E1;
                    "
                  >
                    ${name}
                  </td>
                </tr>

                <tr>
                  <td
                    style="
                      font-weight: bold;
                      color: #655B56;
                      border-bottom: 1px solid #F0E8E1;
                    "
                  >
                    Email
                  </td>

                  <td
                    style="
                      border-bottom: 1px solid #F0E8E1;
                    "
                  >
                    <a
                      href="mailto:${email}"
                      style="
                        color: #B24426;
                        text-decoration: none;
                      "
                    >
                      ${email}
                    </a>
                  </td>
                </tr>

                <tr>
                  <td
                    style="
                      font-weight: bold;
                      color: #655B56;
                      border-bottom: 1px solid #F0E8E1;
                    "
                  >
                    Phone
                  </td>

                  <td
                    style="
                      border-bottom: 1px solid #F0E8E1;
                    "
                  >
                    ${phone || "Not provided"}
                  </td>
                </tr>

                <tr>
                  <td
                    style="
                      font-weight: bold;
                      color: #655B56;
                    "
                  >
                    Subject
                  </td>

                  <td>
                    ${subject || "General enquiry"}
                  </td>
                </tr>
              </table>

              <!-- Message -->
              <div style="margin-top: 30px;">

                <h3
                  style="
                    margin-bottom: 10px;
                    color: #211711;
                  "
                >
                  Message
                </h3>

                <div
                  style="
                    background: #F9F4EF;
                    border-radius: 10px;
                    padding: 18px;
                    font-size: 14px;
                    line-height: 1.7;
                    color: #211711;
                    white-space: pre-line;
                  "
                >
                  ${message}
                </div>

              </div>

              <!-- Reply button -->
              <div style="margin-top: 30px;">

                <a
                  href="mailto:${email}"
                  style="
                    display: inline-block;
                    padding: 12px 20px;
                    background: #B24426;
                    color: #FFFFFF;
                    text-decoration: none;
                    border-radius: 8px;
                    font-size: 14px;
                    font-weight: bold;
                  "
                >
                  Reply to Customer
                </a>

              </div>

            </div>

            <!-- Footer -->
            <div
              style="
                padding: 18px 30px;
                background: #0D0604;
                color: #756861;
                font-size: 12px;
              "
            >
              This notification was generated automatically
from the Fashion & Uniform Supplies website contact form.
            </div>

          </div>
        </body>
      </html>
    `,
  });
};
