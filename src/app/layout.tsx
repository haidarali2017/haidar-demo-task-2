import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import 'bootstrap/dist/css/bootstrap.min.css'; // Bootstrap CSS
import './globals.css'; // Custom global CSS
import Script from 'next/script'; 

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Metafusion | Home",
  description: "MetaFusion Labs Next.js Migration",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        {/* Google Fonts */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Montserrat:ital,wght@0,100..900;1,100..900&family=Oxanium:wght@200..800&display=swap"
          rel="stylesheet"
        />

        {/* Font Awesome */}
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.7.2/css/all.min.css"
          integrity="sha512-Evv84Mr4kqVGRNSgIGL/F/aIDqQb7xQ2vcrdIwxfjThSH8CSR7PBEakCr51Ck+w+/U6swU2Im1vVX0SVk9ABhg=="
          crossOrigin="anonymous"
          referrerPolicy="no-referrer"
        />

        {/* Simplebar */}
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/npm/simplebar@latest/dist/simplebar.css"
        />

        {/* Your custom CSS */}
        <link rel="stylesheet" href="/assets/css/main.css" />
        <link rel="stylesheet" href="/assets/css/batch-levels.css" />
        <link rel="stylesheet" href="/assets/css/responsive.css" />
      </head>
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        {children}

        {/* jQuery */}
        <Script src="https://code.jquery.com/jquery-3.7.1.min.js" strategy="afterInteractive" />

        {/* Bootstrap JS */}
        <Script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js" strategy="afterInteractive" />

        {/* Popper JS */}
        <Script src="https://cdn.jsdelivr.net/npm/@popperjs/core@2.11.8/dist/umd/popper.min.js" strategy="afterInteractive" />

        {/* Custom JS */}
        <Script src="/assets/js/jquery.flipbox.js" strategy="afterInteractive" />
        <Script src="/assets/js/tab.js" strategy="afterInteractive" />
        <Script src="/assets/js/main.js" strategy="afterInteractive" />

        {/* Inline Script for rotating badges */}
        <Script id="rotate-badges" strategy="afterInteractive">
          {`
            document.addEventListener("DOMContentLoaded", function () {
              const badgeList = document.getElementById("badgeList");
              if (badgeList) {
                const badges = Array.from(badgeList.querySelectorAll(".badge-item"));
                function rotateBadges() {
                  const firstBadge = badges.shift();
                  badges.push(firstBadge);
                  badges.forEach((badge) => badgeList.appendChild(badge));
                  const lastElement = document.querySelector(".badge-count");
                  if (lastElement) badgeList.appendChild(lastElement);
                }
                setInterval(rotateBadges, 3000);
              }
            });
          `}
        </Script>

        {/* Inline jQuery script for notifications */}
        <Script id="notification-close" strategy="afterInteractive">
          {`
            $(document).ready(function () {
              if ($(".notification-close .close-icon").length) {
                $(".notification-close .close-icon").on("click", function () {
                  $(this)
                    .closest(".user-notification-box-section")
                    .slideUp(300, function () {
                      $(this).remove();
                    });
                });
              }
            });
          `}
        </Script>
      </body>
    </html>
  );
}
