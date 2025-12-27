export async function POST(req: Request) {
  const { email, amt } = await req.json();

  try {
    const response = await fetch("https://api.flutterwave.com/v3/payments", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.FLUTTERWAVE}`,
      },
      body: JSON.stringify({
        tx_ref: crypto.randomUUID(),
        amount: amt,
        currency: "NGN",
        redirect_url: "http://localhost:3000/payment",
        customer: {
          email: email,
          name: "David Augustine",
          phonenumber: "08145508195",
        },
        customizations: {
          title: "Next college",
        },
      }),
    });
    const result = await response.json();
    console.log(result);
    return new Response(JSON.stringify({ link: result.data.link }));
  } catch (error) {
    throw new Error("something is  wrong!!!");
  }
}
