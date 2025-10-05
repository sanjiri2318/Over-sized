import express from "express";
import { Resend } from "resend";

const app = express();
app.use(express.json());

const resend = new Resend(process.env.RESEND_API_KEY);

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

app.options("/send-order-email", (req: express.Request, res: express.Response) => {
  res.set(corsHeaders).sendStatus(204);
});

app.post("/send-order-email", async (req: express.Request, res: express.Response) => {
  try {
    const { customerName, customerEmail, items, total, orderId, address } = req.body;

    type Item = {
      name: string;
      color: string;
      size: string;
      quantity: number;
      price: number;
    };

    const itemsTyped: Item[] = items;

    const itemsHTML = itemsTyped.map((item: Item) => `
      <tr>
        <td style="padding: 8px; border-bottom: 1px solid #eee;">${item.name}</td>
        <td style="padding: 8px; border-bottom: 1px solid #eee;">${item.color}</td>
        <td style="padding: 8px; border-bottom: 1px solid #eee;">${item.size}</td>
        <td style="padding: 8px; border-bottom: 1px solid #eee;">${item.quantity}</td>
        <td style="padding: 8px; border-bottom: 1px solid #eee;">₹${item.price}</td>
      </tr>
    `).join('');

    const emailResponse = await resend.emails.send({
      from: "Oversized Store <onboarding@resend.dev>",
      to: ["messureit@gmail.com"],
      subject: `New Order Received - #${orderId}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
          <h1 style="color: #333; border-bottom: 2px solid #f0f0f0; padding-bottom: 10px;">New Order Notification</h1>
          <div style="margin: 20px 0;">
            <h2 style="color: #555;">Order Details</h2>
            <p><strong>Order ID:</strong> #${orderId}</p>
            <p><strong>Customer Name:</strong> ${customerName}</p>
            <p><strong>Customer Email:</strong> ${customerEmail}</p>
            ${address ? `
            <h3 style="color: #555;">Delivery Address</h3>
            <p><strong>Name:</strong> ${address.fullName}</p>
            <p><strong>Phone:</strong> ${address.phone}</p>
            <p><strong>Address:</strong> ${address.addressLine1}</p>
            ${address.addressLine2 ? `<p>${address.addressLine2}</p>` : ''}
            <p><strong>City:</strong> ${address.city}, ${address.state} ${address.postalCode}</p>
            ` : ''}
          </div>
          <div style="margin: 20px 0;">
            <h2 style="color: #555;">Items Ordered</h2>
            <table style="width: 100%; border-collapse: collapse; margin: 10px 0;">
              <thead>
                <tr style="background-color: #f5f5f5;">
                  <th style="padding: 10px; text-align: left; border-bottom: 2px solid #ddd;">Product</th>
                  <th style="padding: 10px; text-align: left; border-bottom: 2px solid #ddd;">Color</th>
                  <th style="padding: 10px; text-align: left; border-bottom: 2px solid #ddd;">Size</th>
                  <th style="padding: 10px; text-align: left; border-bottom: 2px solid #ddd;">Qty</th>
                  <th style="padding: 10px; text-align: left; border-bottom: 2px solid #ddd;">Price</th>
                </tr>
              </thead>
              <tbody>
                ${itemsHTML}
              </tbody>
            </table>
          </div>
          <div style="margin: 20px 0; padding: 15px; background-color: #f9f9f9; border-radius: 5px;">
            <h3 style="color: #333; margin: 0;">Total Amount: ₹${total}</h3>
          </div>
          <p style="color: #666; font-size: 14px; margin-top: 30px;">
            This is an automated notification from your oversized T-shirt store.
          </p>
        </div>
      `,
    });

    res.set(corsHeaders).status(200).json(emailResponse);
  } catch (error) {
    const errorMessage = typeof error === "object" && error !== null && "message" in error
      ? (error as { message: string }).message
      : String(error);
    res.set(corsHeaders).status(500).json({ error: errorMessage });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});