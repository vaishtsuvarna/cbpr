"use client";

import Error from "next/error";
import { useEffect } from "react";

export default function GlobalError({ error, reset }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <Error
      statusCode={500}
      title="An unexpected error occurred. Please try again later."
    />
  );
}