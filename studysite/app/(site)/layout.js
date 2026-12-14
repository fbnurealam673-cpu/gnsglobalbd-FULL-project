import Link from 'next/link'; import Script from 'next/script';
import { getContent, safeUrl } from '@/lib/content'; import { studentSession } from '@/lib/auth'; import { gaId, gtmId } from '@/lib/seo';
import Header from '@/components/Header'; import AuthModal from '@/components/AuthModal'; import Footer from '@/components/Footer';
export const dynamic = 'force-dynamic';
export default async function SiteLayout({ children }) {
  const { site, nav, seo, footer } = await getContent(); const st = await studentSession();
  const ga = gaId(seo.ga4), gtm = gtmId(seo.gtm); const href = (u) => safeUrl(u) || '#';
  return (<>
    {gtm && <Script id="gtm" strategy="afterInteractive" dangerouslySetInnerHTML={{ __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${gtm}');` }} />}
    {ga && <><Script src={`https://www.googletagmanager.com/gtag/js?id=${ga}`} strategy="afterInteractive" /><Script id="ga4" strategy="afterInteractive" dangerouslySetInnerHTML={{ __html: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${ga}');` }} /></>}
    {gtm && <noscript><iframe src={`https://www.googletagmanager.com/ns.html?id=${gtm}`} height="0" width="0" style={{ display: 'none', visibility: 'hidden' }} title="Google Tag Manager" /></noscript>}
    <div className="hidden md:block bg-brand text-white text-xs"><div className="max-w-6xl mx-auto px-4 py-2 flex flex-wrap gap-4 justify-between">
      <span>{site.phone} &nbsp; {site.email} &nbsp; {site.address}</span>
      <span className="flex gap-3"><a href={href(site.facebook)}>Facebook</a><a href={href(site.youtube)}>YouTube</a><a href={href(site.linkedin)}>LinkedIn</a></span></div></div>
    <Header site={site} nav={nav} loggedIn={!!st} />
    <AuthModal site={site} />
    <main>{children}</main>
    <Footer site={site} f={footer} />
  </>);
}
