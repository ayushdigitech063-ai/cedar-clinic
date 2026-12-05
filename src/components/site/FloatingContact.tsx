import { Phone } from "lucide-react";

export function FloatingContact() {
  return (
    <div className="fixed bottom-5 right-5 md:bottom-6 md:right-6 z-[60] flex flex-col gap-3">
      <a
        href="https://wa.me/96599481111"
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
        className="h-12 w-12 md:h-14 md:w-14 rounded-full bg-[#25D366] text-white shadow-lg shadow-black/20 flex items-center justify-center transition-transform duration-200 hover:scale-110 focus:outline-none focus:ring-2 focus:ring-[#25D366]/50"
      >
        <svg viewBox="0 0 32 32" className="h-6 w-6 md:h-7 md:w-7" fill="currentColor" aria-hidden="true">
          <path d="M16.001 3C9.373 3 4 8.373 4 15c0 2.647.86 5.093 2.318 7.09L4 29l7.166-2.28A11.94 11.94 0 0 0 16.001 27C22.627 27 28 21.627 28 15S22.627 3 16.001 3zm0 21.6a9.55 9.55 0 0 1-4.868-1.33l-.35-.207-4.253 1.353 1.373-4.144-.228-.36A9.556 9.556 0 0 1 6.4 15c0-5.293 4.308-9.6 9.601-9.6S25.6 9.707 25.6 15s-4.306 9.6-9.599 9.6zm5.487-7.176c-.3-.15-1.775-.876-2.05-.976-.276-.1-.476-.15-.677.15-.2.3-.775.976-.95 1.176-.175.2-.35.225-.65.075-.3-.15-1.267-.467-2.414-1.489-.892-.796-1.494-1.78-1.669-2.08-.175-.3-.019-.462.131-.611.135-.135.3-.351.45-.526.15-.176.2-.3.3-.5.1-.201.05-.376-.025-.526-.075-.15-.677-1.63-.927-2.234-.244-.585-.492-.506-.677-.515l-.577-.01c-.2 0-.526.075-.802.375-.276.301-1.052 1.028-1.052 2.507 0 1.479 1.077 2.909 1.227 3.109.15.2 2.121 3.24 5.14 4.545.719.31 1.28.495 1.717.633.721.229 1.377.197 1.896.12.579-.086 1.775-.725 2.026-1.425.25-.7.25-1.3.175-1.425-.075-.125-.276-.201-.576-.35z" />
        </svg>
      </a>
      <a
        href="tel:+96599481111"
        aria-label="Call Cedar Clinic"
        className="h-12 w-12 md:h-14 md:w-14 rounded-full bg-primary text-primary-foreground shadow-lg shadow-black/20 flex items-center justify-center transition-transform duration-200 hover:scale-110 focus:outline-none focus:ring-2 focus:ring-primary/50"
      >
        <Phone className="h-5 w-5 md:h-6 md:w-6" />
      </a>
    </div>
  );
}
