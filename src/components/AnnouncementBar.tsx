export default function AnnouncementBar() {
  return (
    <div className="fixed top-0 left-0 right-0 z-[55] h-8 bg-accent-red flex items-center justify-center px-3 overflow-hidden">
      <p className="text-white text-[11px] md:text-xs font-bold uppercase tracking-wide whitespace-nowrap">
        🚚 GRATIS ONGKIR SELURUH INDONESIA
        <span className="hidden sm:inline"> — khusus order di website</span>
      </p>
    </div>
  );
}
