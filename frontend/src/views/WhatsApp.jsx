export default function WhatsApp() {
  return (
    <a href={"https://wa.me/923001234567?text=Hi%20Time%20Global%20Academy!%20I%20would%20like%20to%20know%20more%20about%20your%20courses."} target={"_blank"} rel={"noopener noreferrer"} aria-label={"Chat with us on WhatsApp"} className={"group fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-3 font-semibold text-[#08301c] shadow-lift transition-transform hover:scale-105"}>
      <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-message-circle h-5 w-5"}>
        <path d={"M7.9 20A9 9 0 1 0 4 16.1L2 22Z"} />
      </svg>
      <span className={"hidden text-sm sm:inline"}>
        {"Chat on WhatsApp"}
      </span>
    </a>
  );
}
