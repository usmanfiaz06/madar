import { routing } from "@/i18n/routing";

/**
 * Root entry point for the site. The app is locale-prefixed (/en, /ar), so the
 * bare domain forwards to the default locale.
 *
 * The root layout is a pass-through — each locale layout renders its own <html> —
 * so this page renders a complete document itself. The redirect is a
 * <meta http-equiv="refresh"> baked into the exported HTML, so it fires during
 * parse, before any JavaScript loads, and works for crawlers and no-JS clients.
 */
export default function RootPage() {
  const target = `/${routing.defaultLocale}`;

  return (
    <html lang={routing.defaultLocale}>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta httpEquiv="refresh" content={`0; url=${target}`} />
        <link rel="canonical" href={`https://madar.cx${target}`} />
        <link rel="icon" href="/favicon.svg" />
        <title>Madar — The Digital Design Language of Riyadh</title>
        <style>{`
          body {
            margin: 0;
            min-height: 100vh;
            display: flex;
            align-items: center;
            justify-content: center;
            background: #050E09;
            color: #A3DCBE;
            font-family: 'Inter', system-ui, sans-serif;
            font-size: 15px;
          }
          a { color: #5BBF8A; }
        `}</style>
      </head>
      <body>
        <a href={target}>Continue to Madar</a>
      </body>
    </html>
  );
}
