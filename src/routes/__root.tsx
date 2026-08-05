import { Outlet, Link, createRootRoute, HeadContent, Scripts } from "@tanstack/react-router";
import { lazy, Suspense } from "react";
import appCss from "../styles.css?url";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ThemeProvider, themeScript } from "@/components/ThemeProvider";
import { SITE } from "@/lib/site";


const FloatingWhatsApp = lazy(() => import("@/components/FloatingWhatsApp").then(m => ({ default: m.FloatingWhatsApp })));
const BackToTop = lazy(() => import("@/components/BackToTop").then(m => ({ default: m.BackToTop })));
const CookieBanner = lazy(() => import("@/components/CookieBanner").then(m => ({ default: m.CookieBanner })));
const Toaster = lazy(() => import("@/components/ui/sonner").then(m => ({ default: m.Toaster })));

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-gradient">404</h1>
        <h2 className="mt-4 text-xl font-semibold">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { name: "author", content: SITE.name },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: SITE.name },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "theme-color", content: "#0a0f1e" },
      { property: "og:image", content: "https://storage.googleapis.com/gpt-engineer-file-uploads/4yMtcQLO6MOj6nnJBsqByMlVI2t2/social-images/social-1781764475460-F46E293F-2CAE-4BA6-AB20-5B819794368E.webp" },
      { name: "twitter:image", content: "https://storage.googleapis.com/gpt-engineer-file-uploads/4yMtcQLO6MOj6nnJBsqByMlVI2t2/social-images/social-1781764475460-F46E293F-2CAE-4BA6-AB20-5B819794368E.webp" },
      { name: "google-site-verification", content: "bEYM7_S8z-RuBZ-JzOOUWauXLSj7EtJIAxzvtDDDnIs" },
      { title: "Shree Kanha RO Sale and Service | RO & CCTV Jaipur" },
      { property: "og:title", content: "Shree Kanha RO Sale and Service | RO & CCTV Jaipur" },
      { name: "twitter:title", content: "Shree Kanha RO Sale and Service | RO & CCTV Jaipur" },
      { name: "description", content: "RO repair, CCTV installation, plumbing & AMC services in Jaipur — fast response, genuine parts and expert support." },
      { property: "og:description", content: "RO repair, CCTV installation, plumbing & AMC services in Jaipur — fast response, genuine parts and expert support." },
      { name: "twitter:description", content: "RO repair, CCTV installation, plumbing & AMC services in Jaipur — fast response, genuine parts and expert support." },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" } as never,
      { rel: "preconnect", href: "https://cdn.gpteng.co", crossOrigin: "anonymous" } as never,
      { rel: "preconnect", href: "https://www.googletagmanager.com" },
      { rel: "dns-prefetch", href: "https://cdn.gpteng.co" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap", media: "print", ["onload" as never]: "this.media='all'" } as never,
    ],
    scripts: [
      { src: "https://www.googletagmanager.com/gtag/js?id=G-QS3H4S71PS", async: true },
      {
        children:
          "window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','G-QS3H4S71PS');",
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: SITE.name,
          url: "https://shreekanharo.lovable.app/",
        }),
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
});

function RootShell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  return (
    <ThemeProvider>
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1">
          <Outlet />
        </main>
        <Footer />
        <Suspense fallback={null}>
          <FloatingWhatsApp />
          <BackToTop />
          <CookieBanner />
          <Toaster />
        </Suspense>
      </div>
    </ThemeProvider>
  );
}

