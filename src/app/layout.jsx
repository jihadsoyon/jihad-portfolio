// import { Geist, JetBrains_Mono } from "next/font/google";
// import "./globals.css";
// import { ThemeProvider } from "@/components/layout/ThemeProvider";
// import { WindowManagerProvider } from "@/components/os/WindowManager";
// import Navbar from "@/components/layout/Navbar";
// import Footer from "@/components/layout/Footer";
// import RouteProgress from "@/components/ui/RouteProgress";
// import SplashScreen from "@/components/ui/SplashScreen";
// import SplashStyles from "@/components/ui/SplashStyles";
// import { site } from "@/data/site";
// import RouteSound from "@/components/os/RouteSound";

// const geistSans = Geist({
//   variable: "--font-geist-sans",
//   subsets: ["latin"],
// });

// const jetbrainsMono = JetBrains_Mono({
//   variable: "--font-jetbrains-mono",
//   subsets: ["latin"],
// });

// // Google search ও social preview-এর description। Hero-র tagline-এর সাথে এটা মেলানো দরকার নেই।
// const SEO_DESCRIPTION =
//   "Jihad Soyon is a Full-Stack MERN & Next.js Developer from Bangladesh specializing in TypeScript, Node.js, PostgreSQL, and scalable AI-powered SaaS web applications.";

// export const metadata = {
//   metadataBase: new URL(site.url),
//   title: {
//     default: `${site.name} | ${site.designation}`,
//     template: `%s | ${site.name}`,
//   },
//   description: SEO_DESCRIPTION ,
//   keywords: ["MERN Stack", "Next.js", "React", "Node.js", "Portfolio", "Jihad Soyon"],
//   authors: [{ name: site.name }],
//   openGraph: {
//     title: `${site.name} | ${site.designation}`,
//     description: SEO_DESCRIPTION ,
//     url: site.url,
//     siteName: site.name,
//     locale: "en_US",
//     type: "website",
//     images: ["/images/og-image.jpg"],
//   },
//   twitter: {
//     card: "summary_large_image",
//     title: `${site.name} | ${site.designation}`,
//     description: SEO_DESCRIPTION ,
//     images: ["/images/og-image.jpg"],
//   },
// };

// // CSS আসার আগেই background ঠিক থাকে
// const criticalCss = `
// html { background: #ffffff; color-scheme: light; }
// html.dark { background: #0b0f1a; color-scheme: dark; }
// `;

// // Theme ও splash paint-এর আগেই ঠিক হয়। ভাষা সবসময় English।
// const initScript = `
// (function () {
//   try {
//     var html = document.documentElement;

//     var t = localStorage.getItem('theme');
//     if (!t) t = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
//     html.classList.toggle('dark', t === 'dark');
//     html.style.colorScheme = t;

//     var nav = performance.getEntriesByType('navigation')[0];
//     var freshVisit = !nav || nav.type === 'navigate';
//     var seen = sessionStorage.getItem('splash-seen') === '1';
//     if (!freshVisit || seen) html.classList.add('splash-skip');
//     sessionStorage.setItem('splash-seen', '1');
//   } catch (e) {}
// })();
// `;

// export default function RootLayout({ children }) {
//   return (
//     <html
//       lang="en"
//       suppressHydrationWarning
//       className={`${geistSans.variable} ${jetbrainsMono.variable} lang-en h-full antialiased`}
//     >
//       <head>
//         <style dangerouslySetInnerHTML={{ __html: criticalCss }} />
//         <SplashStyles />
//         <script dangerouslySetInnerHTML={{ __html: initScript }} />
//       </head>
//       <body className="flex min-h-full flex-col">
//         <ThemeProvider>
//           <WindowManagerProvider>
//             <SplashScreen />
//             <Navbar />
//             <main className="flex-1">{children}</main>
//             <Footer />
//             <RouteSound />
//             <RouteProgress />
//           </WindowManagerProvider>
//         </ThemeProvider>
//       </body>
//     </html>
//   );
// }


import { Geist, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { WindowManagerProvider } from "@/components/os/WindowManager";
import SplashScreen from "@/components/ui/SplashScreen";
import SplashStyles from "@/components/ui/SplashStyles";
import RouteProgress from "@/components/ui/RouteProgress";
import { site } from "@/data/site";
import RouteSound from "@/components/os/RouteSound";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

const SEO_DESCRIPTION =
  "Jihad Soyon is a Full-Stack MERN & Next.js Developer from Bangladesh specializing in TypeScript, Node.js, PostgreSQL, and scalable AI-powered SaaS web applications.";

export const metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | ${site.designation}`,
    template: `%s | ${site.name}`,
  },
  description: SEO_DESCRIPTION,
  keywords: ["MERN Stack", "Next.js", "React", "Node.js", "Portfolio", "Jihad Soyon"],
  authors: [{ name: site.name }],
  openGraph: {
    title: `${site.name} | ${site.designation}`,
    description: SEO_DESCRIPTION,
    url: site.url,
    siteName: site.name,
    locale: "en_US",
    type: "website",
    images: ["/images/og-image.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} | ${site.designation}`,
    description: SEO_DESCRIPTION,
    images: ["/images/og-image.jpg"],
  },
};

// Site সবসময় dark। CSS আসার আগেই background ঠিক থাকে।
const criticalCss = `
html { background: #0b0f1a; color-scheme: dark; }
`;

// শুধু splash-এর logic। প্রথম visit-এ splash দেখাবে, reload বা পরের visit-এ skip।
const initScript = `
(function () {
  try {
    var nav = performance.getEntriesByType('navigation')[0];
    var freshVisit = !nav || nav.type === 'navigate';
    var seen = sessionStorage.getItem('splash-seen') === '1';
    if (!freshVisit || seen) document.documentElement.classList.add('splash-skip');
    sessionStorage.setItem('splash-seen', '1');
  } catch (e) {}
})();
`;

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${jetbrainsMono.variable} dark h-full antialiased`}
    >
      <head>
        <style dangerouslySetInnerHTML={{ __html: criticalCss }} />
        <SplashStyles />
        <script dangerouslySetInnerHTML={{ __html: initScript }} />
      </head>
      <body className="flex min-h-full flex-col">
        <WindowManagerProvider>
          <SplashScreen />
          <main className="flex-1">{children}</main>
          <RouteSound />
          <RouteProgress />
        </WindowManagerProvider>
      </body>
    </html>
  );
}
