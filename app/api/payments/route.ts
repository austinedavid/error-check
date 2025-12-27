export async function POST(req: Request) {
  const { amt, email } = await req.json();
  try {
    const reponse = await fetch("https://api.flutterwave.com/v3/payments", {
      method: "POST",
      headers: {
        authorization: `Bearer ${process.env.FLUTTER_SECRETE}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        tx_ref: crypto.randomUUID(),
        amount: amt,
        currency: "NGN",
        redirect_url: "http://localhost:3000/payment",
        customer: {
          email: email,
          name: "Augustine Mesoma",
          phonenumber: "09012345678",
        },
        customizations: {
          title: "Next college",
        },
        meta: {
          studentId: "jsjjsjsjsjjsjsj",
          studentemail: "student@gmail.com",
        },
      }),
    });
    const result = await reponse.json();

    return new Response(JSON.stringify({ link: result.data.link }));
  } catch (error) {
    throw new Error("something went wrong!!!");
  }
}
