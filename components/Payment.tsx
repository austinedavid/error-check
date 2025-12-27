"use client";
import React from "react";
import { useMutation, useQuery } from "@tanstack/react-query";
import { useRouter, useSearchParams } from "next/navigation";

const CompletedPayment: React.FC<{ transaction_id: string | null }> = ({
  transaction_id,
}) => {
  const { isLoading, data } = useQuery({
    queryKey: ["confirm-payment"],
    queryFn: async () => {
      const response = await fetch("/api/payments/hooks", {
        method: "PUT",
        body: JSON.stringify({ transaction_id }),
      });
      return await response.json();
    },
  });
  if (isLoading) return <p>loading...</p>;
  return <div>Payment completed</div>;
};

const Payment = () => {
  const router = useRouter();
  const query = useSearchParams();
  console.log(query.getAll("status"));
  const mutation = useMutation({
    mutationKey: ["make-payment-now"],
    mutationFn: async () => {
      const response = await fetch("/api/payment", {
        method: "POST",
        body: JSON.stringify({ email: "austinedavid@gmail.com", amt: 2000 }),
      });
      return response;
    },
    onSuccess: async (response) => {
      if (response.ok) {
        const result = await response.json();
        return router.push(result.link);
      } else {
        alert("something went wrong!!!");
      }
    },
  });
  return (
    <div>
      {query.get("status") === "successful" ? (
        <CompletedPayment transaction_id={query.get("transaction_id")} />
      ) : (
        <button onClick={() => mutation.mutate()}>Pay now</button>
      )}
    </div>
  );
};

export default Payment;
