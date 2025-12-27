export async function POST(req: Request) {
  const body = await req.json();
  const headers = req.headers;
  console.log("webhook");
  console.log(body);
  const secrete = headers.get("verif-hash");
  if (secrete !== process.env.FLUTTER_HASH) {
    throw new Error("something went wrong");
  }
  return new Response(JSON.stringify({ message: "successful" }));
}

export async function PUT(req: Request) {
  const { transaction_id } = await req.json();
  console.log(transaction_id);
  const response = await fetch(
    `https://api.flutterwave.com/v3/transactions/${transaction_id}/verify`,
    {
      headers: {
        Authorization: `Bearer ${process.env.FLUTTERWAVE}`,
      },
    }
  );
  const body = await response.json();
  console.log(body);
  return new Response(JSON.stringify({ message: "successful" }));
}
