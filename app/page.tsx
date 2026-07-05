// "use client";

// import React from "react";

// export default function Home() {
//   return (
//     <div className="min-h-screen bg-[#f3f6fc] flex items-center justify-center p-6 font-sans">
//       <div className="max-w-xl w-full text-center space-y-8">
//         {/* Warning Icon Container */}
//         <div className="flex justify-center">
//           <div className="w-24 h-24 sm:w-32 sm:h-32 bg-[#f87171] rounded-full flex items-center justify-center shadow-lg">
//             <svg
//               xmlns="http://www.w3.org/2000/svg"
//               viewBox="0 0 24 24"
//               fill="white"
//               className="w-12 h-12 sm:w-16 sm:h-16"
//             >
//               <path
//                 fillRule="evenodd"
//                 d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25Zm-1.72 6.97a.75.75 0 1 0-1.06 1.06L10.94 12l-1.72 1.72a.75.75 0 1 0 1.06 1.06L12 13.06l1.72 1.72a.75.75 0 1 0 1.06-1.06L13.06 12l1.72-1.72a.75.75 0 1 0-1.06-1.06L12 10.94l-1.72-1.72Z"
//                 clipRule="evenodd"
//               />
//               <circle
//                 cx="12"
//                 cy="12"
//                 r="10"
//                 fill="none"
//                 stroke="white"
//                 strokeWidth="0"
//               />
//               {/* Using a simpler exclamation icon to match the image precisely */}
//               <text
//                 x="50%"
//                 y="50%"
//                 textAnchor="middle"
//                 dy=".3em"
//                 fill="white"
//                 fontSize="16"
//                 fontWeight="bold"
//               >
//                 !
//               </text>
//             </svg>
//             <div className="absolute flex items-center justify-center">
//               <span className="text-white text-5xl sm:text-7xl font-bold">
//                 !
//               </span>
//             </div>
//           </div>
//         </div>

//         {/* Heading */}
//         <div className="space-y-4">
//           <h1 className="text-3xl sm:text-4xl font-extrabold text-[#334155] tracking-tight">
//             Developer payment is pending! 😞
//           </h1>

//           <p className="text-lg sm:text-xl text-[#64748b] font-medium leading-relaxed max-w-lg mx-auto">
//             Developer ke paise nahi dene ke kaaran site ko stop kar diya hai...
//             Please clear any unpaid invoices to restore your site access.
//           </p>
//         </div>

//         {/* Action Button */}
//         <div className="flex flex-col items-center gap-6">
//           <a href="https://rzp.io/rzp/TekYhn8B">
//             <button
//               className="group relative inline-flex items-center justify-center gap-3 bg-[#5484d7] hover:bg-[#4a74c0] text-white px-10 py-4 rounded-xl font-bold text-lg transition-all shadow-md active:scale-95 border-2 border-[#5484d7]"
//               style={{ boxShadow: "0 0 0 8px rgba(84, 132, 215, 0.1)" }}
//             >
//               <svg
//                 xmlns="http://www.w3.org/2000/svg"
//                 fill="none"
//                 viewBox="0 0 24 24"
//                 strokeWidth="2.5"
//                 stroke="currentColor"
//                 className="w-6 h-6 outline-hidden"
//               >
//                 <path
//                   strokeLinecap="round"
//                   strokeLinejoin="round"
//                   d="M2.25 8.25h19.5M2.25 9h19.5m-16.5 5.25h6m-6 2.25h3m-3.75 3h15a2.25 2.25 0 0 0 2.25-2.25V6.75A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25v10.5A2.25 2.25 0 0 0 4.5 19.5Z"
//                 />
//               </svg>
//               PAY INVOICES
//             </button>
//           </a>

//           {/* Support Link */}
//           <a
//             href="#"
//             className="flex items-center gap-2 text-[#5484d7] hover:text-[#4a74c0] font-bold text-lg transition-colors group"
//           >
//             <svg
//               xmlns="http://www.w3.org/2000/svg"
//               fill="none"
//               viewBox="0 0 24 24"
//               strokeWidth="2.5"
//               stroke="currentColor"
//               className="w-6 h-6 group-hover:scale-110 transition-transform"
//             >
//               <path
//                 strokeLinecap="round"
//                 strokeLinejoin="round"
//                 d="M8.625 12a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0H8.25m4.125 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0H12m4.125 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.764 9.764 0 0 1-2.555-.337A5.972 5.972 0 0 1 5.41 20.97a.598.598 0 0 1-.474-.065.598.598 0 0 1-.356-.62 3.72 3.72 0 0 0 .763-2.327c0-.273-.012-.544-.037-.81C3.815 15.79 3 13.989 3 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25Z"
//               />
//             </svg>
//             Talk to Support
//           </a>
//         </div>
//       </div>

//       <style jsx global>{`
//         @import url("https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap");
//         body {
//           font-family: "Inter", sans-serif;
//         }
//       `}</style>
//     </div>
//   );
// }


"use client";
import Image from "next/image";
import Script from "next/script";
import { useEffect, useState } from 'react';
import { ref, onValue } from "firebase/database";
import { db } from "./lib/firebase";

export default function Home() {
  const [contactNumber, setContactNumber] = useState("");
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    // Fetch Contact Number
    const contactRef = ref(db, 'admin_settings/contact_number');
    const unsubscribeContact = onValue(contactRef, (snapshot) => {
      const val = snapshot.val();
      if (val) setContactNumber(val.toString());
    });

    return () => {
      unsubscribeContact();
    };
  }, []);

  const handleWhatsApp = () => {
    if (contactNumber) {
      window.open(`https://wa.me/${contactNumber.replace(/\D/g, '')}`, '_blank');
    }
  };

  return (
    <>
      <Script id="facebook-pixel" strategy="afterInteractive">
        {`
          !function(f,b,e,v,n,t,s)
          {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
          n.callMethod.apply(n,arguments):n.queue.push(arguments)};
          if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
          n.queue=[];t=b.createElement(e);t.async=!0;
          t.src=v;s=b.getElementsByTagName(e)[0];
          s.parentNode.insertBefore(t,s)}(window, document,'script',
          'https://connect.facebook.net/en_US/fbevents.js');
          fbq('init', '1475356470878244');
          fbq('track', 'PageView');
        `}
      </Script>
      <noscript>
        <img 
          height="1" 
          width="1" 
          style={{ display: 'none' }}
          src="https://www.facebook.com/tr?id=1475356470878244&ev=PageView&noscript=1"
          alt="facebook pixel"
        />
      </noscript>
      <div className="min-h-screen bg-neutral-950 text-white font-sans selection:bg-amber-500/30 overflow-x-hidden relative">
      {/* Background Ambience */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-purple-900/20 blur-[120px] rounded-full animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-amber-600/10 blur-[120px] rounded-full" />
        <div className="absolute inset-0 bg-[url('/grid-pattern.svg')] opacity-[0.03]" />
      </div>

      {/* Floating WhatsApp Button */}
      {contactNumber && (
        <button
          onClick={handleWhatsApp}
          className="fixed bottom-8 right-8 z-50 bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-[0_0_20px_rgba(34,197,94,0.4)] transition-all hover:scale-110 hover:-translate-y-1 active:scale-95 animate-bounce-slow"
          aria-label="Chat on WhatsApp"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="currentColor"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.017-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" /></svg>
        </button>
      )}

      {/* Header */}
      <header className="sticky top-0 z-40 w-full border-b border-white/10 bg-neutral-950/80 backdrop-blur-md supports-backdrop-filter:bg-neutral-950/60">
        <div className="container mx-auto flex h-20 items-center justify-between px-6 lg:px-8">
          <div className="flex items-center gap-3 group cursor-pointer">
            <div className="relative flex h-10 w-10 md:h-12 md:w-12 items-center justify-center bg-linear-to-br from-amber-400 to-amber-600 rounded-xl shadow-[0_0_15px_rgba(245,158,11,0.4)] group-hover:scale-105 transition-transform duration-300">
              <span className="text-xl md:text-2xl font-black text-black">M</span>
            </div>
            <div className="flex flex-col">
              <span className="text-lg md:text-xl font-black tracking-widest text-white uppercase group-hover:text-amber-400 transition-colors">
                MAHADEV<span className="text-amber-500">MATKA</span>
              </span>
              <span className="text-[8px] md:text-[10px] uppercase tracking-[0.2em] text-neutral-400 font-bold">
                Elite Gaming Platform
              </span>
            </div>
          </div>

          <nav className="hidden lg:flex items-center gap-8">
            {["Home", "Games", "Features", "VIP Access"].map((item) => (
              <a
                key={item}
                href="#"
                className="relative text-sm font-bold uppercase tracking-wider text-neutral-400 transition-all hover:text-white group py-2"
              >
                {item}
                <span className="absolute bottom-0 left-0 h-[2px] w-0 bg-amber-500 transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2 md:gap-4">
            <a
              href="/realmahadevmatka.apk"
              download
              className="hidden sm:inline-flex relative overflow-hidden bg-linear-to-r from-amber-500 to-amber-600 px-4 md:px-6 py-2 md:py-2.5 rounded-lg text-[10px] md:text-sm font-black text-black uppercase tracking-wider shadow-[0_0_20px_rgba(245,158,11,0.3)] hover:shadow-[0_0_30px_rgba(245,158,11,0.5)] transition-all hover:-translate-y-0.5 items-center"
            >
              <span className="relative z-10 flex items-center gap-2">
                Download App
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="7 10 12 15 17 10" /><line x1="12" y1="15" x2="12" y2="3" /></svg>
              </span>
            </a>

            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="lg:hidden p-2 text-white hover:text-amber-500 transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                {isMenuOpen ? <line x1="18" y1="6" x2="6" y2="18" /> : <line x1="3" y1="12" x2="21" y2="12" />}
                {isMenuOpen ? <line x1="6" y1="6" x2="18" y2="18" /> : <><line x1="3" y1="6" x2="21" y2="6" /><line x1="3" y1="18" x2="21" y2="18" /></>}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu Overlay */}
        <div className={`lg:hidden fixed inset-0 z-50 transition-all duration-500 ${isMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}>
          <div className="absolute inset-0 bg-neutral-950/95 backdrop-blur-xl" />
          <nav className="relative h-full flex flex-col items-center justify-center gap-8 p-6 text-center">
            <button onClick={() => setIsMenuOpen(false)} className="absolute top-6 right-6 p-2 text-neutral-400">
              <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>
            </button>
            {["Home", "Games", "Features", "VIP Access"].map((item, i) => (
              <a
                key={item}
                href="#"
                onClick={() => setIsMenuOpen(false)}
                className={`text-4xl font-black uppercase tracking-tighter text-white hover:text-amber-500 transition-all duration-300 transform ${isMenuOpen ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'}`}
                style={{ transitionDelay: `${i * 100}ms` }}
              >
                {item}
              </a>
            ))}
            <div className={`mt-8 transform transition-all duration-500 ${isMenuOpen ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'}`} style={{ transitionDelay: '400ms' }}>
              <a
                href="/realmahadevmatka.apk"
                download
                className="bg-linear-to-r from-amber-500 to-amber-600 px-10 py-4 rounded-xl text-lg font-black text-black uppercase tracking-widest flex items-center gap-3 shadow-[0_0_30px_rgba(245,158,11,0.3)]"
              >
                Download App
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="7 10 12 15 17 10" /><line x1="12" y1="15" x2="12" y2="3" /></svg>
              </a>
            </div>
          </nav>
        </div>
      </header>

      <main className="flex flex-col relative z-10">
        {/* Hero Section */}
        <section className="relative py-20 lg:py-32 overflow-hidden">
          <div className="container mx-auto px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
              {/* Left Content */}
              <div className="flex flex-col gap-8 text-center lg:text-left z-20">
                <div className="inline-flex self-center lg:self-start items-center gap-3 border border-amber-500/30 bg-amber-500/10 px-5 py-2 rounded-full backdrop-blur-sm">
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber-400 opacity-75"></span>
                    <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-amber-500"></span>
                  </span>
                  <span className="text-xs font-bold uppercase tracking-widest text-amber-400">
                    India's #1 Premium Matka Server
                  </span>
                </div>

                <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-black leading-[0.9] tracking-tighter text-white drop-shadow-2xl">
                  PLAY <span className="text-transparent bg-clip-text bg-linear-to-r from-amber-400 to-amber-600">BIG</span>. <br />
                  WIN <span className="text-transparent bg-clip-text bg-linear-to-r from-indigo-400 to-purple-500">BIGGER</span>.
                </h1>

                <p className="max-w-[600px] text-base md:text-lg lg:text-xl font-medium text-neutral-400 leading-relaxed border-l-4 border-amber-500/50 pl-6 mx-auto lg:mx-0">
                  Enter the arena of next-gen betting. Instant payouts, bank-grade security, and a community of 50,000+ elite players.
                </p>

                <div className="flex flex-col sm:flex-row items-center gap-4 md:gap-6 justify-center lg:justify-start pt-4">
                  <a
                    href="/realmahadevmatka.apk"
                    download
                    className="group relative h-14 md:h-16 w-full sm:w-auto px-8 md:px-10 bg-linear-to-r from-amber-500 to-amber-600 rounded-xl flex items-center justify-center gap-3 transition-all hover:scale-[1.02] hover:shadow-[0_0_40px_rgba(245,158,11,0.4)]"
                  >
                    <span className="font-black text-black text-base md:text-lg uppercase tracking-wider">Download App</span>
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="text-black group-hover:translate-y-1 transition-transform h-5 w-5 md:h-6 md:w-6"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="7 10 12 15 17 10" /><line x1="12" y1="15" x2="12" y2="3" /></svg>
                  </a>

                  <div className="flex items-center gap-4 bg-white/5 px-6 py-3 rounded-xl border border-white/5 hover:bg-white/10 transition-colors w-full sm:w-auto justify-center">
                    <div className="flex -space-x-3">
                      {[1, 2, 3, 4].map((i) => (
                        <div key={i} className="h-10 w-10 text-xs font-bold text-black flex items-center justify-center rounded-full border-2 border-neutral-900 bg-neutral-200 shadow-lg">U{i}</div>
                      ))}
                    </div>
                    <div className="text-left">
                      <p className="font-bold text-white text-lg leading-none">50k+</p>
                      <p className="text-[10px] text-neutral-400 uppercase tracking-widest font-bold">Active Players</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Image */}
              <div className="relative w-full max-w-[500px] lg:max-w-none mx-auto perspective-1000">
                {/* Decorative Elements around image */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-amber-500/10 blur-[80px] rounded-full pointer-events-none" />

                <div className="relative z-10 animate-float duration-[6s]">
                  <div className="relative rounded-3xl p-2 bg-linear-to-b from-white/10 to-transparent backdrop-blur-md border border-white/10 shadow-2xl skew-y-1 transform transition-transform hover:skew-y-0 duration-500">
                    <Image
                      src="/hero-img.png"
                      alt="Game Interface"
                      width={600}
                      height={600}
                      className="rounded-2xl shadow-inner"
                      priority
                      style={{ objectFit: 'cover' }}
                    />

                    {/* Floating Cards */}
                    <div className="absolute -left-8 top-12 bg-neutral-900/90 p-4 rounded-xl border border-white/10 shadow-xl backdrop-blur-md animate-pulse-slow hidden md:block">
                      <div className="text-[10px] text-neutral-400 uppercase tracking-wider mb-1">Live Win</div>
                      <div className="text-xl font-black text-green-400">₹45,000</div>
                    </div>

                    <div className="absolute -right-6 bottom-16 bg-neutral-900/90 p-4 rounded-xl border border-white/10 shadow-xl backdrop-blur-md hidden md:block">
                      <div className="flex items-center gap-3">
                        <span className="relative flex h-3 w-3">
                          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-400 opacity-75"></span>
                          <span className="relative inline-flex h-3 w-3 rounded-full bg-red-500"></span>
                        </span>
                        <div>
                          <div className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider">System Status</div>
                          <div className="text-sm font-bold text-white uppercase tracking-wider">Live & Online</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-10 border-y border-white/5 bg-neutral-900/50 backdrop-blur-sm">
          <div className="container mx-auto px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
              {[
                { label: "Active Players", value: "50K+" },
                { label: "Total Payouts", value: "₹10Cr+" },
                { label: "Fastest Withdrawal", value: "30s" },
                { label: "Support Rating", value: "4.9/5" }
              ].map((stat, i) => (
                <div key={i} className="text-center group cursor-default">
                  <h3 className="text-3xl lg:text-5xl font-black text-white mb-2 group-hover:text-amber-500 transition-colors drop-shadow-lg">
                    {stat.value}
                  </h3>
                  <p className="text-xs font-bold uppercase tracking-[0.15em] text-neutral-500 group-hover:text-neutral-300 transition-colors">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Winner Leaderboard Section */}
        <section className="relative py-24 lg:py-32 bg-neutral-950">
          <div className="container mx-auto px-6 lg:px-8">
            <div className="flex flex-col md:flex-row items-end justify-between mb-20 gap-8">
              <div>
                <span className="text-amber-500 font-bold uppercase tracking-widest text-sm mb-3 block">Live Operations</span>
                <h2 className="text-4xl md:text-6xl font-black text-white uppercase italic tracking-tight">
                  Top <span className="text-transparent bg-clip-text bg-linear-to-r from-amber-400 to-amber-600">Winners</span>
                </h2>
              </div>
              <button className="px-8 py-3 bg-neutral-900 border border-white/10 rounded-lg text-sm font-bold uppercase tracking-wider hover:bg-neutral-800 hover:border-amber-500/50 transition-all text-neutral-300">
                View All Rankings
              </button>
            </div>

            {/* Podium */}
            <div className="flex flex-col md:grid md:grid-cols-3 gap-8 md:gap-6 items-center md:items-end mb-24 max-w-5xl mx-auto">
              <div className="order-2 md:order-1 w-full max-w-sm">
                <WinnerCard rank={2} name="Vikram S." amount="₹12.5L" color="silver" />
              </div>
              <div className="order-1 md:order-2 w-full max-w-sm md:max-w-none transform md:-translate-y-12">
                <div className="relative z-10">
                  <div className="absolute -top-12 left-1/2 -translate-x-1/2 text-4xl">👑</div>
                  <WinnerCard rank={1} name="Aditya R." amount="₹18.2L" color="gold" isCenter />
                </div>
              </div>
              <div className="order-3 md:order-3 w-full max-w-sm">
                <WinnerCard rank={3} name="Karan M." amount="₹8.4L" color="bronze" />
              </div>
            </div>
          </div>

          {/* Ticker Tape */}
          <div className="w-full overflow-hidden bg-amber-500/5 border-y border-amber-500/10 py-5 backdrop-blur-sm">
            <div className="flex animate-marquee gap-16 whitespace-nowrap">
              {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
                <div key={i} className="flex items-center gap-4 text-sm md:text-base">
                  <span className="font-mono text-amber-500 font-bold bg-amber-500/10 px-2 py-1 rounded">#WIN</span>
                  <span className="text-white font-bold uppercase tracking-wide">Jackpot Hit: <span className="text-green-400">₹45,000</span> by User782</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Mission Briefing (How to Play) */}
        <section className="relative py-24 bg-neutral-900/40">
          <div className="container mx-auto px-6 lg:px-8">
            <div className="text-center mb-20">
              <span className="text-amber-500 font-bold uppercase tracking-widest text-sm mb-3 block">Tutorial Mode</span>
              <h2 className="text-4xl md:text-6xl font-black text-white uppercase italic tracking-tight">
                Mission <span className="text-transparent bg-clip-text bg-linear-to-r from-green-400 to-emerald-600">Briefing</span>
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 lg:gap-8">
              <MissionCard
                step="01"
                title="Initialize"
                desc="Create your secure profile in the system database in under 30 seconds."
                icon={<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></svg>}
              />
              <MissionCard
                step="02"
                title="Load Credits"
                desc="Top up your account wallet instantly via secure UPI gateways."
                icon={<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12V7H5a2 2 0 0 1 0-4h14v4" /><path d="M3 5v14a2 2 0 0 0 2 2h16v-5" /><path d="M18 12a2 2 0 0 0 0 4h4v-4Z" /></svg>}
              />
              <MissionCard
                step="03"
                title="Select Target"
                desc="Choose your game mode and set your wager parameters."
                icon={<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><line x1="22" y1="12" x2="18" y2="12" /><line x1="6" y1="12" x2="2" y2="12" /><line x1="12" y1="6" x2="12" y2="2" /><line x1="12" y1="22" x2="12" y2="18" /></svg>}
              />
              <MissionCard
                step="04"
                title="Extract Loot"
                desc="Cash out your winnings instantly to your bank account."
                icon={<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>}
                isLast
              />
            </div>
          </div>
        </section>

        {/* Game Rates Table */}
        <section className="relative py-24 bg-neutral-950">
          <div className="container mx-auto px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-black text-white uppercase italic mb-4">Market <span className="text-transparent bg-clip-text bg-linear-to-r from-blue-400 to-indigo-500">Rates</span></h2>
              <p className="text-neutral-400 max-w-2xl mx-auto text-lg">Real-time market data directly from the main server.</p>
            </div>

            <div className="max-w-5xl mx-auto bg-neutral-900/50 rounded-2xl overflow-hidden border border-white/5 shadow-2xl">
              <div className="overflow-x-auto md:overflow-hidden">
                <div className="min-w-full md:min-w-[700px]">
                  <div className="hidden md:grid grid-cols-4 gap-4 p-8 bg-white/5 text-xs font-bold uppercase tracking-widest text-neutral-400 border-b border-white/10">
                    <div>Game Mode</div>
                    <div>Multiplier</div>
                    <div>Limit</div>
                    <div className="text-right">Action</div>
                  </div>
                  <div className="divide-y divide-white/5">
                    <GameRateRow mode="Single Digit" rate="1 : 10" limit="10 - 1000" />
                    <GameRateRow mode="Jodi Digit" rate="1 : 100" limit="10 - 1000" />
                    <GameRateRow mode="Single Pana" rate="1 : 160" limit="50 - 5000" />
                    <GameRateRow mode="Double Pana" rate="1 : 320" limit="50 - 5000" />
                    <GameRateRow mode="Full Sangam" rate="1 : 1000" limit="100 - 10000" isHot />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Grid */}
        <section className="relative py-24 bg-neutral-900">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,var(--tw-gradient-stops))] from-amber-500/5 to-transparent opacity-50" />
          <div className="container mx-auto px-6 lg:px-8 relative z-10">
            <div className="text-center mb-16">
              <span className="text-amber-500 font-bold uppercase tracking-widest text-sm mb-3 block">System Specs</span>
              <h2 className="text-3xl md:text-5xl font-black text-white uppercase italic tracking-tight">
                Why We <span className="text-amber-500">Dominate</span>
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <TechFeatureCard title="Anti-Cheat Tech" desc="Advanced encryption ensures fair play always." icon="🛡️" />
              <TechFeatureCard title="Instant Payouts" desc="Automated withdrawal systems 24/7." icon="⚡" />
              <TechFeatureCard title="Live Support" desc="Elite support team on standby." icon="🎧" />
              <TechFeatureCard title="High Rollers" desc="No limits on your winning potential." icon="💎" />
              <TechFeatureCard title="Secure Server" desc="99.9% Uptime with DDoS protection." icon="🔒" />
              <TechFeatureCard title="Cross-Platform" desc="Play seamlessly on any device." icon="📱" />
              <TechFeatureCard title="Bonus loot" desc="Daily rewards for active agents." icon="🎁" />
              <TechFeatureCard title="Global Markets" desc="Access all major Matka markets." icon="🌍" />
            </div>
          </div>
        </section>

        {/* Payment Gateways */}
        <section className="relative py-20 border-y border-white/5 bg-neutral-950">
          <div className="container mx-auto px-6 lg:px-8 text-center">
            <h3 className="text-xl font-black uppercase tracking-[0.2em] mb-12 text-neutral-400">Secure Payment Gateways</h3>
            <div className="flex flex-wrap justify-center gap-8 opacity-70 hover:opacity-100 transition-opacity duration-500">
              {/* Using generic placeholders if images missing, ideally proper svgs */}
              <GatewayCard name="UPI" icon="icon/upi.png" />
              <GatewayCard name="GPay" icon="icon/gpay.png" />
              <GatewayCard name="PayTM" icon="icon/paytm.png" />
              <GatewayCard name="PhonePe" icon="icon/phonepay.png" />
              <GatewayCard name="Bank Transfer" icon="icon/bank.png" />
            </div>
            <div className="mt-12 flex items-center justify-center gap-3 text-xs font-bold uppercase tracking-widest text-green-500 bg-green-500/5 py-2 px-4 rounded-full mx-auto w-fit border border-green-500/20">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500"></span>
              </span>
              256-Bit SSL Encrypted Connection
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="bg-black border-t border-white/10 pt-20 pb-10">
          <div className="container mx-auto px-6 lg:px-8">
            <div className="flex flex-col md:flex-row justify-between items-center gap-10 mb-16">
              <div className="flex items-center gap-5">
                <div className="h-16 w-16 bg-linear-to-br from-amber-400 to-amber-600 rounded-xl flex items-center justify-center shadow-lg shadow-amber-500/20">
                  <span className="text-4xl font-black text-black">M</span>
                </div>
                <div>
                  <h2 className="text-2xl font-black text-white uppercase tracking-widest">Mahadev<span className="text-amber-500">Matka</span></h2>
                  <p className="text-xs text-neutral-500 uppercase tracking-widest font-bold mt-1">Level Up Your Game</p>
                </div>
              </div>
              <div className="flex gap-4">
                {["Twitter", "Instagram", "Discord"].map((social) => (
                  <a key={social} href="#" className="h-12 w-12 rounded-full bg-white/5 flex items-center justify-center hover:bg-amber-500 hover:text-black transition-all duration-300">
                    <span className="text-xs font-bold uppercase tracking-widest">{social[0]}</span>
                  </a>
                ))}
              </div>
            </div>
            <div className="text-center border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
              <p className="text-neutral-600 text-sm">© 2026 MAHADEV MATKA GAMING. ALL RIGHTS RESERVED.</p>
              {contactNumber && <p className="text-neutral-500 text-sm font-bold">Support: <span className="text-green-500">{contactNumber}</span></p>}
            </div>
          </div>
        </footer>

      </main>
    </div>
    </>
  );
}

// --- Components ---

function WinnerCard({ rank, name, amount, color, isCenter }: { rank: number; name: string; amount: string; color: string; isCenter?: boolean }) {
  const height = isCenter ? "h-[380px] md:h-[420px]" : "h-[320px] md:h-[360px]";
  const borderColor = color === 'gold' ? 'border-amber-500' : color === 'silver' ? 'border-neutral-300' : 'border-orange-700';
  const textColor = color === 'gold' ? 'text-amber-500' : color === 'silver' ? 'text-neutral-300' : 'text-orange-700';
  const bgColor = color === 'gold' ? 'bg-amber-500/10' : color === 'silver' ? 'bg-neutral-300/10' : 'bg-orange-700/10';

  return (
    <div className={`relative ${height} w-full rounded-2xl border border-white/5 bg-neutral-900 flex flex-col items-center justify-end pb-8 group transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl overflow-hidden`}>
      {/* Background Glow */}
      <div className={`absolute inset-0 ${bgColor} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

      {/* Rank Badge */}
      <div className={`absolute top-4 right-4 text-6xl md:text-8xl font-black opacity-5 ${textColor}`}>{rank}</div>

      {/* Avatar */}
      <div className={`relative z-10 mb-6 h-20 w-20 md:h-24 md:w-24 rounded-full border-4 ${borderColor} bg-neutral-800 flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform duration-300`}>
        <span className={`text-3xl md:text-4xl font-black ${textColor}`}>{name[0]}</span>
      </div>

      <div className="text-center z-10 px-4">
        <h3 className="text-xl md:text-2xl font-black text-white uppercase tracking-wider mb-1">{name}</h3>
        <p className={`text-[10px] md:text-xs font-bold uppercase tracking-[0.2em] mb-5 ${textColor}`}>Rank {rank}</p>
        <div className="bg-black/60 px-6 py-2 rounded-full border border-white/10 backdrop-blur-md">
          <span className="text-green-400 font-mono font-bold text-lg md:text-xl tracking-tight">{amount}</span>
        </div>
      </div>

      <div className={`absolute bottom-0 w-full h-1.5 ${color === 'gold' ? 'bg-amber-500' : color === 'silver' ? 'bg-neutral-300' : 'bg-orange-700'}`} />
    </div>
  )
}

function GameRateRow({ mode, rate, limit, isHot }: { mode: string; rate: string; limit: string; isHot?: boolean }) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-6 md:p-8 items-center hover:bg-white/2 transition-colors group">
      <div className="flex items-center gap-3">
        {isHot && <span className="h-2 w-2 bg-red-500 rounded-full animate-pulse shadow-[0_0_10px_rgba(239,68,68,0.5)]" />}
        <span className="font-bold text-white uppercase tracking-wider group-hover:text-amber-500 transition-colors text-sm">{mode}</span>
      </div>
      <div className="flex flex-col md:block">
        <span className="text-[10px] uppercase text-neutral-500 font-bold md:hidden">Rate</span>
        <span className="font-mono text-neutral-400 text-sm tracking-wide">{rate}</span>
      </div>
      <div className="flex flex-col md:block">
        <span className="text-[10px] uppercase text-neutral-500 font-bold md:hidden">Limit</span>
        <span className="font-mono text-neutral-400 text-sm tracking-wide">{limit}</span>
      </div>
      <div className="text-right">
        <button className="text-[10px] font-bold uppercase tracking-[0.15em] text-amber-500 border border-amber-500/30 px-6 py-2 rounded-full hover:bg-amber-500 hover:text-black transition-all hover:shadow-[0_0_15px_rgba(245,158,11,0.3)]">
          Bet Now
        </button>
      </div>
    </div>
  )
}

function MissionCard({ step, title, desc, icon, isLast }: { step: string; title: string; desc: string; icon: React.ReactNode; isLast?: boolean }) {
  return (
    <div className="relative group p-1">
      <div className="relative h-full bg-neutral-900 rounded-2xl p-8 border border-white/5 hover:border-amber-500/30 transition-all duration-300 overflow-hidden">
        {/* Glow effect on hover */}
        <div className="absolute -right-10 -top-10 h-32 w-32 bg-amber-500/10 blur-[50px] rounded-full group-hover:bg-amber-500/20 transition-all duration-500" />

        <div className="relative z-10">
          <div className="flex justify-between items-start mb-6">
            <span className="text-5xl font-black text-white/5 group-hover:text-amber-500/10 transition-colors select-none">{step}</span>
            <div className="h-12 w-12 text-amber-500 bg-amber-500/10 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">{icon}</div>
          </div>
          <h3 className="text-xl font-bold text-white uppercase tracking-wider mb-3 group-hover:text-amber-500 transition-colors">{title}</h3>
          <p className="text-sm text-neutral-400 font-medium leading-relaxed">{desc}</p>
        </div>
      </div>
      {!isLast && (
        <div className="hidden lg:block absolute -right-4 top-1/2 -translate-y-1/2 text-white/10 z-20">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6" /></svg>
        </div>
      )}
    </div>
  )
}

function TechFeatureCard({ title, desc, icon }: { title: string; desc: string; icon: string }) {
  return (
    <div className="bg-neutral-900 border border-white/5 p-6 rounded-xl hover:bg-neutral-800 transition-all hover:-translate-y-1 hover:border-amber-500/20 group">
      <div className="text-4xl mb-4 grayscale group-hover:grayscale-0 transition-all">{icon}</div>
      <h4 className="font-bold text-white uppercase tracking-wider mb-2 text-sm">{title}</h4>
      <p className="text-xs text-neutral-500 font-semibold uppercase tracking-wide group-hover:text-neutral-400 transition-colors">{desc}</p>
    </div>
  )
}

function GatewayCard({ name, icon }: { name: string; icon?: string }) {
  return (
    <div className="h-20 w-32 flex flex-col items-center justify-center gap-2 border border-white/10 bg-white/2 rounded-lg hover:border-amber-500 hover:bg-amber-500/5 transition-all cursor-default group">
      {icon ? (
        <div className="relative h-8 w-16 opacity-50 group-hover:opacity-100 transition-all grayscale group-hover:grayscale-0">
          <Image src={`/${icon}`} alt={name} fill className="object-contain" />
        </div>
      ) : (
        <span className="text-2xl opacity-50 group-hover:opacity-100">💳</span>
      )}
      <span className="text-[10px] font-bold uppercase tracking-widest text-neutral-500 group-hover:text-white transition-colors">{name}</span>
    </div>
  )
}
