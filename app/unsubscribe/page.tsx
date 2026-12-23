"use client";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";

function UnsubscribeContent() {
  const params = useSearchParams();
  const status = params.get("status");

  const isDone = status === "done";
  const isError = status === "error";

  return (
    <div style={{
      minHeight: "100vh",
      background: "#F4F6F8",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontFamily: "'Manrope', sans-serif",
      padding: "2rem",
    }}>
      <div style={{
        maxWidth: 480,
        textAlign: "center",
        color: "#0F1B2D",
      }}>
        {/* Logo mark */}
        <div style={{ marginBottom: "2rem", opacity: 0.6 }}>
          <svg width="40" height="40" viewBox="0 0 100 100" fill="none">
            <rect width="100" height="100" rx="20" fill="url(#g)"/>
            <text x="50" y="68" textAnchor="middle" fill="white" fontSize="52" fontWeight="900" fontStyle="italic" fontFamily="Barlow Condensed, sans-serif">F</text>
            <defs>
              <linearGradient id="g" x1="0" y1="0" x2="100" y2="100" gradientUnits="userSpaceOnUse">
                <stop stopColor="#1D6FE0"/>
                <stop offset="1" stopColor="#C2410C"/>
              </linearGradient>
            </defs>
          </svg>
        </div>

        {isError ? (
          <>
            <h1 style={{ fontSize: 28, fontWeight: 900, letterSpacing: 1, marginBottom: "1rem" }}>
              Something went wrong.
            </h1>
            <p style={{ color: "#4A5767", lineHeight: 1.6 }}>
              We couldn&apos;t process your request. Please reply to the email directly and we&apos;ll remove you right away.
            </p>
          </>
        ) : isDone ? (
          <>
            <h1 style={{ fontSize: 28, fontWeight: 900, letterSpacing: 1, marginBottom: "1rem" }}>
              You&apos;re unsubscribed.
            </h1>
            <p style={{ color: "#4A5767", lineHeight: 1.6 }}>
              You won&apos;t hear from us again. Sorry to see you go — if you ever want to bring an event to your city, we&apos;re at{" "}
              <a href="https://cityactivations.com" style={{ color: "#1D6FE0" }}>cityactivations.com</a>.
            </p>
          </>
        ) : (
          <>
            <h1 style={{ fontSize: 28, fontWeight: 900, letterSpacing: 1, marginBottom: "1rem" }}>
              Unsubscribe
            </h1>
            <p style={{ color: "#4A5767", lineHeight: 1.6 }}>
              This link doesn&apos;t look right. Please reply to the email directly and we&apos;ll remove you right away.
            </p>
          </>
        )}
      </div>
    </div>
  );
}

export default function UnsubscribePage() {
  return (
    <Suspense>
      <UnsubscribeContent />
    </Suspense>
  );
}
