export const generateEmailTemplate = ({
  userName,
  subscriptionName,
  renewalDate,
  planName,
  price,
  paymentMethod,
  accountSettingsLink,
  supportLink,
  daysLeft,
}) => `
<div style="background-color:#0f172a;padding:40px 0;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="max-width:620px;margin:0 auto;background:#020617;border-radius:14px;overflow:hidden;box-shadow:0 20px 40px rgba(0,0,0,.45);">
    
    <tr>
      <td style="padding:32px 40px;background:linear-gradient(135deg,#2563eb,#38bdf8);color:#ffffff;">
        <p style="margin:0;font-size:28px;font-weight:800;letter-spacing:.4px;">SubDub</p>
        <p style="margin:6px 0 0;font-size:14px;opacity:.9;">Subscription reminder</p>
      </td>
    </tr>

    <tr>
      <td style="padding:40px;color:#e5e7eb;">
        <p style="margin:0 0 18px;font-size:16px;">
          Hello <strong style="color:#38bdf8;">${userName}</strong>,
        </p>

        <p style="margin:0 0 28px;font-size:16px;line-height:1.7;">
          Your <strong>${subscriptionName}</strong> subscription renews on
          <strong style="color:#38bdf8;"> ${renewalDate}</strong>
          <span style="color:#94a3b8;">(${daysLeft} days left)</span>.
        </p>

        <table width="100%" cellpadding="0" cellspacing="0" style="background:#020617;border:1px solid #1e293b;border-radius:12px;margin-bottom:32px;">
          <tr>
            <td style="padding:18px 22px;border-bottom:1px solid #1e293b;">
              <span style="color:#94a3b8;font-size:13px;">PLAN</span><br>
              <strong style="font-size:16px;">${planName}</strong>
            </td>
          </tr>
          <tr>
            <td style="padding:18px 22px;border-bottom:1px solid #1e293b;">
              <span style="color:#94a3b8;font-size:13px;">PRICE</span><br>
              <strong style="font-size:16px;">${price}</strong>
            </td>
          </tr>
          <tr>
            <td style="padding:18px 22px;">
              <span style="color:#94a3b8;font-size:13px;">PAYMENT METHOD</span><br>
              <strong style="font-size:16px;">${paymentMethod}</strong>
            </td>
          </tr>
        </table>

        <a href="${accountSettingsLink}"
           style="display:inline-block;background:#2563eb;color:#ffffff;text-decoration:none;padding:14px 22px;border-radius:10px;font-weight:600;">
          Manage subscription
        </a>

        <p style="margin:32px 0 0;font-size:14px;color:#94a3b8;">
          Need help?
          <a href="${supportLink}" style="color:#38bdf8;text-decoration:none;">Contact support</a>.
        </p>

        <p style="margin:32px 0 0;font-size:15px;">
          — The SubDub Team
        </p>
      </td>
    </tr>

    <tr>
      <td style="padding:24px 40px;background:#020617;border-top:1px solid #1e293b;text-align:center;font-size:12px;color:#64748b;">
        <p style="margin:0 0 8px;">SubDub Inc. · 123 Main St · Anytown</p>
        <p style="margin:0;">
          <a href="#" style="color:#64748b;text-decoration:none;margin:0 8px;">Unsubscribe</a> |
          <a href="#" style="color:#64748b;text-decoration:none;margin:0 8px;">Privacy</a> |
          <a href="#" style="color:#64748b;text-decoration:none;margin:0 8px;">Terms</a>
        </p>
      </td>
    </tr>

  </table>
</div>
`;

export const emailTemplates = [
  {
    label: "7 days before reminder",
    generateSubject: (data) =>
      `📅 Reminder: Your ${data.subscriptionName} Subscription Renews in 7 Days!`,
    generateBody: (data) => generateEmailTemplate({ ...data, daysLeft: 7 }),
  },
  {
    label: "5 days before reminder",
    generateSubject: (data) =>
      `⏳ ${data.subscriptionName} Renews in 5 Days – Stay Subscribed!`,
    generateBody: (data) => generateEmailTemplate({ ...data, daysLeft: 5 }),
  },
  {
    label: "2 days before reminder",
    generateSubject: (data) =>
      `🚀 2 Days Left!  ${data.subscriptionName} Subscription Renewal`,
    generateBody: (data) => generateEmailTemplate({ ...data, daysLeft: 2 }),
  },
  {
    label: "1 day before reminder",
    generateSubject: (data) =>
      `⚡ Final Reminder: ${data.subscriptionName} Renews Tomorrow!`,
    generateBody: (data) => generateEmailTemplate({ ...data, daysLeft: 1 }),
  },
];
