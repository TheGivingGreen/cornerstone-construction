import Script from 'next/script';
import { flags } from '@/lib/flags';

export function Analytics() {
  const gaId = process.env.NEXT_PUBLIC_GA_ID;
  if (!flags.production) return null;
  return (
    <>
      {gaId && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`} strategy="afterInteractive" />
          <Script id="ga" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config',${JSON.stringify(gaId)});`}
          </Script>
        </>
      )}
      {flags.callrail && (
        <Script src="https://cdn.callrail.com/companies/555204813/96e7fd3bc8b181fd3436/12/swap.js" strategy="afterInteractive" />
      )}
    </>
  );
}
