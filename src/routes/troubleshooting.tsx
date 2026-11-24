import { useState, type FormEvent } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { ArrowRight, LoaderCircle } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Textarea } from "@/components/ui/textarea";
import { SITE } from "@/lib/site";
import { recommendService } from "@/lib/troubleshooting.functions";
import {
  troubleshootingInputSchema,
  type TroubleshootingResult,
} from "@/lib/troubleshooting-schema";

const PAGE_URL = "https://shreekanharo.lovable.app/troubleshooting";

export const Route = createFileRoute("/troubleshooting")({
  head: () => ({
    meta: [
      { title: `RO & CCTV Troubleshooting | ${SITE.name}` },
      {
        name: "description",
        content: `Describe an RO purifier or CCTV problem and get safe service guidance from ${SITE.name} in ${SITE.city}.`,
      },
      { property: "og:title", content: `RO & CCTV Troubleshooting | ${SITE.name}` },
      {
        property: "og:description",
        content: `Get practical next steps for an RO purifier or CCTV issue in ${SITE.city}.`,
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: PAGE_URL }],
  }),
  component: TroubleshootingPage,
});

function TroubleshootingPage() {
  const [product, setProduct] = useState<"ro" | "cctv">("ro");
  const [problem, setProblem] = useState("");
  const [recommendation, setRecommendation] = useState<TroubleshootingResult | null>(null);
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);
  const requestRecommendation = useServerFn(recommendService);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setRecommendation(null);

    const parsed = troubleshootingInputSchema.safeParse({ product, problem });
    if (!parsed.success) {
      setError("Describe the problem in at least 10 characters so we can guide you.");
      return;
    }

    setPending(true);
    try {
      const response = await requestRecommendation({ data: parsed.data });
      if (response.ok) {
        setRecommendation(response.recommendation);
      } else {
        setError(response.message);
      }
    } catch {
      setError("We couldn’t prepare a recommendation right now. Please try again or contact our team.");
    } finally {
      setPending(false);
    }
  };

  return (
    <div className="pt-20 pb-14">
      <section className="container mx-auto max-w-3xl px-4">
        <header className="mb-8 text-center">
          <h1 className="text-4xl font-bold tracking-tight md:text-5xl">RO &amp; CCTV Troubleshooting</h1>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            Tell us what is happening with your device to get a suggested service and safe next steps.
          </p>
        </header>

        <form onSubmit={handleSubmit} className="glass-card space-y-6 rounded-2xl p-6 md:p-8">
          <fieldset>
            <legend className="mb-3 text-sm font-medium">Which product needs attention?</legend>
            <RadioGroup
              aria-label="Product type"
              value={product}
              onValueChange={(value) => {
                if (value === "ro" || value === "cctv") setProduct(value);
              }}
              className="grid gap-3 sm:grid-cols-2"
            >
              <div className={`flex items-center gap-3 rounded-lg border p-4 ${product === "ro" ? "border-primary bg-primary/5" : "border-border"}`}>
                <RadioGroupItem id="product-ro" value="ro" />
                <Label htmlFor="product-ro" className="cursor-pointer">RO water purifier</Label>
              </div>
              <div className={`flex items-center gap-3 rounded-lg border p-4 ${product === "cctv" ? "border-primary bg-primary/5" : "border-border"}`}>
                <RadioGroupItem id="product-cctv" value="cctv" />
                <Label htmlFor="product-cctv" className="cursor-pointer">CCTV camera or recorder</Label>
              </div>
            </RadioGroup>
          </fieldset>

          <div>
            <Label htmlFor="problem-description">Describe the problem</Label>
            <Textarea
              id="problem-description"
              value={problem}
              onChange={(event) => setProblem(event.target.value)}
              placeholder="For example: The purifier is running, but water flow has become very slow."
              minLength={10}
              maxLength={1000}
              rows={5}
              required
              aria-describedby={error ? "troubleshooting-error" : undefined}
              className="mt-2"
            />
            <p className="mt-2 text-sm text-muted-foreground">Do not include passwords, camera access codes, or payment details.</p>
          </div>

          {error && <p id="troubleshooting-error" role="alert" className="text-sm text-destructive">{error}</p>}

          <Button type="submit" variant="hero" size="lg" className="w-full" disabled={pending}>
            {pending ? <LoaderCircle className="animate-spin" aria-hidden="true" /> : null}
            {pending ? "Preparing recommendation…" : "Get service recommendation"}
          </Button>
        </form>

        {recommendation && (
          <section aria-live="polite" aria-atomic="true" className="glass-card mt-7 rounded-2xl p-6 md:p-8">
            <p className="text-sm font-semibold text-primary">RECOMMENDED SERVICE</p>
            <h2 className="mt-2 text-2xl font-bold">{recommendation.service}</h2>
            <p className="mt-3 text-muted-foreground">{recommendation.summary}</p>
            <p className="mt-3 text-sm">{recommendation.reason}</p>

            <h3 className="mt-6 font-semibold">Next steps</h3>
            <ol className="mt-2 list-decimal space-y-2 pl-5 text-muted-foreground">
              {recommendation.nextSteps.map((step, index) => <li key={`${index}-${step}`}>{step}</li>)}
            </ol>

            {recommendation.followUpQuestions.length > 0 && (
              <div className="mt-6">
                <h3 className="font-semibold">Helpful details to note</h3>
                <ul className="mt-2 list-disc space-y-2 pl-5 text-muted-foreground">
                  {recommendation.followUpQuestions.map((question) => <li key={question}>{question}</li>)}
                </ul>
              </div>
            )}

            <p className="mt-6 rounded-lg bg-muted p-4 text-sm text-muted-foreground">{recommendation.safetyNote}</p>
            <Button asChild variant="hero" size="lg" className="mt-6 w-full sm:w-auto">
              <Link to="/book-service" search={{ serviceType: recommendation.service }}>
                Book {recommendation.service} <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
          </section>
        )}
      </section>
    </div>
  );
}