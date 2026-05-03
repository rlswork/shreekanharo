import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";

export function CookieBanner() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (!localStorage.getItem("cookie-consent")) setShow(true);
  }, []);
  if (!show) return null;
  return (
    <div className="fixed bottom-0 inset-x-0 z-30 p-4">
      <div className="max-w-3xl mx-auto glass-card rounded-xl p-4 flex flex-col sm:flex-row items-center gap-4">
        <p className="text-sm text-muted-foreground flex-1">
          We use cookies to improve your experience and analyze site traffic. By using our site, you agree to our use of cookies.
        </p>
        <Button
          size="sm"
          onClick={() => {
            localStorage.setItem("cookie-consent", "1");
            setShow(false);
          }}
        >
          Accept
        </Button>
      </div>
    </div>
  );
}
