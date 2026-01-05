import { Request } from "node-fetch";
import { serve } from "@upstash/workflow";
import dayjs from "dayjs";
import { SERVER_URL } from "../config/env.js";
import Subscription from "../models/subscription.model.js";
import { sendReminderEmail } from "../utils/send-email.js";

const REMINDERS = [7, 5, 2, 1];

export const sendReminders = async (req, res) => {
  try {
    const url = `${SERVER_URL}${req.originalUrl}`;

    // Build a Fetch Request
    const request = new Request(url, req);

    const response = await handler(request);
    res.status(response.status).send(await response.text());
  } catch (err) {
    console.log("Workflow trigger failed: ", err);
    res.status(500).send("Workflow failed");
  }
};

const { handler } = serve(
  async (context) => {
    const { subscriptionId } = context.requestPayload;

    const subscription = await fetchSubscription(context, subscriptionId);

    if (!subscription || subscription.status !== "active") {
      console.log(`Subscription ${subscriptionId} not found or inactive`);
      return;
    }

    const renewalDate = dayjs(subscription.renewalDate);

    if (renewalDate.isBefore(dayjs())) {
      console.log(`Renewal date has passed for ${subscriptionId}`);
      return;
    }

    const now = dayjs();

    for (const daysBefore of REMINDERS) {
      const reminderDate = renewalDate.subtract(daysBefore, "day");

      // Skip if reminder date is in the past
      if (reminderDate.isBefore(now)) {
        console.log(
          `${daysBefore}-day reminder skipped (date ${reminderDate.format()} is in the past)`
        );
        continue;
      }

      // Sleep until the reminder time
      await sleepUntilReminder(context, daysBefore, reminderDate.toDate());

      // Send the email
      await triggerReminder(context, daysBefore, subscription);
    }
  },
  {
    url: `${SERVER_URL}/api/v1/workflows/subscription/reminder`,
  }
);

const fetchSubscription = async (context, subscriptionId) => {
  return await context.run("get subscription", async () => {
    return await Subscription.findById(subscriptionId)
      .populate("user", "name email")
      .lean();
  });
};

const sleepUntilReminder = async (context, daysBefore, date) => {
  await context.run(`log-sleep-${daysBefore}`, () => {
    console.log(
      `Sleeping until ${daysBefore}-day reminder → ${dayjs(date).format()}`
    );
  });

  await context.sleepUntil(`sleep-${daysBefore}-days`, date);
};

const triggerReminder = async (context, daysBefore, subscription) => {
  await context.run(`send-reminder-${daysBefore}-days`, async () => {
    console.log(
      `Sending ${daysBefore}-day reminder email to ${subscription.user.email}`
    );

    await sendReminderEmail({
      to: subscription.user.email,
      type: `${daysBefore} days before reminder`,
      subscription,
    });

    console.log(`${daysBefore}-day reminder sent successfully`);
  });
};
