import { type FormEvent, type ReactNode, useEffect, useRef, useState } from "react";
import {
  ArrowDownRight,
  ArrowUpRight,
  CalendarDays,
  CarFront,
  ChevronRight,
  Clock3,
  Fuel,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  ShieldCheck,
  Star,
  UsersRound,
  X,
} from "lucide-react";

const WA_NUMBER = "6285945621716";
const wa = (message: string) => `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(message)}`;

const fleet = [
  { name: "Toyota Avanza", class: "MPV / 7 kursi", badge: null, price12: "350", price24: "550", image: "https://cdn.phototourl.com/free/2026-08-03-352fb494-8cd2-4df5-aaa4-3c00c623c12a.jpg", seats: "7 kursi", fuel: "Bensin" },
  { name: "Innova Reborn", class: "MPV premium / 7 kursi", badge: "DENGAN DRIVER", price12: "450", price24: "750", image: "https://images.unsplash.com/photo-1712688262653-48b4511d341b?w=900&h=720&fit=crop&auto=format", seats: "7 kursi", fuel: "Diesel" },
  { name: "Toyota Fortuner", class: "SUV / 7 kursi", badge: "PREMIUM", price12: "600", price24: "950", image: "https://images.unsplash.com/photo-1590144702999-8eba8d6dcb75?w=900&h=720&fit=crop&auto=format", seats: "7 kursi", fuel: "Diesel" },
  { name: "Toyota Alphard", class: "Executive van / 7 kursi", badge: "PREMIUM", price12: "1.200", price24: "1.800", image: "https://images.unsplash.com/photo-1654617783689-9e85155659da?w=900&h=720&fit=crop&auto=format", seats: "7 kursi", fuel: "Bensin" },
  { name: "Toyota Hiace", class: "Group van / 14–16 kursi", badge: "POPULER", price12: "700", price24: "1.100", image: "https://images.unsplash.com/photo-1650807486050-a142ea418b19?w=900&h=720&fit=crop&auto=format", seats: "16 kursi", fuel: "Diesel" },
  { name: "Daihatsu Xenia", class: "MPV / 7 kursi", badge: "POPULER", price12: "300", price24: "500", image: "https://images.unsplash.com/photo-1723134324876-b8e8ef1bcd33?w=900&h=720&fit=crop&auto=format", seats: "7 kursi", fuel: "Bensin" },
];

const gallery = [
  "https://images.unsplash.com/photo-1604624544849-a0605e84b80a?w=900&h=1000&fit=crop&auto=format",
  "https://images.unsplash.com/photo-1654617783689-9e85155659da?w=900&h=1000&fit=crop&auto=format",
  "https://images.unsplash.com/photo-1739956699804-37342482cf83?w=900&h=1000&fit=crop&auto=format",
  "https://images.unsplash.com/photo-1672384946806-cd7f2fa4b543?w=900&h=1000&fit=crop&auto=format",
  "https://images.unsplash.com/photo-1708004123662-dd03fef48843?w=900&h=1000&fit=crop&auto=format",
];

function Reveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) setShown(true); }, { threshold: 0.12 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  return <div ref={ref} className={`${shown ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"} transition-all duration-700 ease-out ${className}`}>{children}</div>;
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [duration, setDuration] = useState<"12" | "24">("12");
  const [vehicle, setVehicle] = useState("Toyota Avanza");
  const [start, setStart] = useState("");
  const [end, setEnd] = useState("");

  const scrollTo = (id: string) => { setMenuOpen(false); document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }); };
  const submitBooking = (event: FormEvent) => {
    event.preventDefault();
    window.open(wa(`Halo DF Rental Mobil & Hiace Bogor, saya ingin reservasi:\n\n• Armada: ${vehicle}\n• Durasi: ${duration} jam\n• Mulai: ${start || "belum dipilih"}\n• Selesai: ${end || "belum dipilih"}\n\nMohon info ketersediaan dan total harganya. Terima kasih.`), "_blank");
  };

  return (
    <main className="overflow-hidden bg-[#f6f0e7] text-[#231f20]">
      <header className="absolute inset-x-0 top-0 z-30 border-b border-white/20 text-white">
        <div className="mx-auto flex h-[78px] max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
          <button onClick={() => scrollTo("home")} className="flex items-center gap-3 text-left" aria-label="DF Rental home">
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/45 font-serif text-lg italic">DF</span>
            <span className="font-sans text-[10px] font-bold uppercase tracking-[0.2em] leading-tight">Rental Mobil<br />& Hiace Bogor</span>
          </button>
          <nav className="hidden items-center gap-8 text-[11px] font-bold uppercase tracking-[0.16em] lg:flex">
            <button onClick={() => scrollTo("armada")} className="transition hover:text-[#f9cebc]">Armada</button>
            <button onClick={() => scrollTo("tentang")} className="transition hover:text-[#f9cebc]">Mengapa DF</button>
            <button onClick={() => scrollTo("ulasan")} className="transition hover:text-[#f9cebc]">Ulasan</button>
          </nav>
          <a href={wa("Halo DF Rental Mobil & Hiace Bogor, saya ingin bertanya.")} target="_blank" rel="noreferrer" className="hidden items-center gap-2 border border-white/50 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.13em] transition hover:bg-white hover:text-[#9d1831] sm:flex"><MessageCircle size={15} /> WhatsApp</a>
          <button onClick={() => setMenuOpen(!menuOpen)} className="lg:hidden" aria-label="Buka menu">{menuOpen ? <X /> : <Menu />}</button>
        </div>
        {menuOpen && <div className="border-t border-white/20 bg-[#9d1831] px-5 py-5 lg:hidden"><div className="flex flex-col gap-4 text-sm font-bold uppercase tracking-wider"><button onClick={() => scrollTo("armada")} className="text-left">Armada</button><button onClick={() => scrollTo("tentang")} className="text-left">Mengapa DF</button><button onClick={() => scrollTo("ulasan")} className="text-left">Ulasan</button></div></div>}
      </header>

      <section id="home" className="relative min-h-[790px] bg-[#9d1831] pt-[78px] text-white lg:min-h-[820px]">
        <div className="absolute inset-y-0 right-0 w-full bg-[linear-gradient(90deg,rgba(157,24,49,0.98)_0%,rgba(157,24,49,0.72)_44%,rgba(157,24,49,0.12)_73%),url('https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1900&h=1200&fit=crop&auto=format')] bg-cover bg-[center]" />
        <div className="pointer-events-none absolute left-[7%] top-[20%] h-60 w-60 rounded-full border border-white/15" />
        <div className="pointer-events-none absolute left-[14%] top-[34%] h-2 w-2 rounded-full bg-[#f9d0be]" />
        <div className="relative mx-auto grid min-h-[710px] max-w-[1440px] grid-cols-1 items-end px-5 pb-12 sm:px-8 lg:grid-cols-12 lg:px-12 lg:pb-20">
          <div className="col-span-7 max-w-3xl pb-12 lg:pb-0">
            <p className="mb-7 flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.24em] text-[#ffd7c9]"><span className="h-px w-10 bg-[#ffd7c9]" /> Pengalaman perjalanan yang tenang</p>
            <h1 className="max-w-2xl font-serif text-[clamp(3.65rem,8vw,8.2rem)] font-semibold leading-[0.82] tracking-[-0.045em]">Mulai dari<br /><i className="font-normal">perjalanan</i><br />yang tepat.</h1>
            <p className="mt-8 max-w-md text-[15px] leading-7 text-white/76">Rental mobil dan Hiace dengan layanan personal 24 jam untuk setiap arah perjalanan Anda dari Bogor.</p>
            <div className="mt-9 flex flex-wrap gap-3"><button onClick={() => scrollTo("booking")} className="group flex items-center gap-4 bg-[#f6f0e7] px-5 py-4 text-[11px] font-extrabold uppercase tracking-[0.15em] text-[#98142f] transition hover:bg-[#fff9f3]">Mulai reservasi <ArrowDownRight size={16} className="transition group-hover:translate-x-1 group-hover:translate-y-1" /></button><button onClick={() => scrollTo("armada")} className="px-5 py-4 text-[11px] font-bold uppercase tracking-[0.15em] text-white underline decoration-white/50 underline-offset-8 transition hover:decoration-white">Lihat armada</button></div>
          </div>
          <div className="col-span-5 self-end lg:justify-self-end">
            <div className="grid max-w-sm grid-cols-2 border-t border-white/30 pt-4 text-white">
              <div><p className="font-serif text-4xl leading-none">4,9<span className="text-lg">/5</span></p><p className="mt-2 text-[9px] font-bold uppercase tracking-[0.16em] text-white/70">Google rating</p></div>
              <div className="border-l border-white/30 pl-5"><p className="font-serif text-4xl leading-none">114</p><p className="mt-2 text-[9px] font-bold uppercase tracking-[0.16em] text-white/70">Ulasan terverifikasi</p></div>
            </div>
          </div>
        </div>
      </section>

      <section id="booking" className="relative z-10 mx-auto -mt-1 max-w-[1440px] bg-[#f6f0e7] px-5 py-12 sm:px-8 lg:px-12 lg:py-16">
        <Reveal className="grid gap-8 lg:grid-cols-[0.8fr_2.2fr] lg:items-end">
          <div><p className="font-mono text-[10px] font-bold tracking-[0.18em] text-[#a21834]">01 / CEK KETERSEDIAAN</p><h2 className="mt-3 font-serif text-4xl leading-[0.95] tracking-[-0.035em]">Susun jadwal<br />perjalanan Anda.</h2></div>
          <form onSubmit={submitBooking} className="grid gap-px bg-[#d5c7bd] sm:grid-cols-2 lg:grid-cols-5">
            <label className="bg-[#fffaf3] px-4 py-4"><span className="mb-2 flex items-center gap-2 font-mono text-[9px] font-bold uppercase tracking-[0.14em] text-[#866f68]"><CalendarDays size={13} /> Tanggal mulai</span><input value={start} onChange={(e) => setStart(e.target.value)} required type="date" className="w-full bg-transparent text-sm outline-none" /></label>
            <label className="bg-[#fffaf3] px-4 py-4"><span className="mb-2 flex items-center gap-2 font-mono text-[9px] font-bold uppercase tracking-[0.14em] text-[#866f68]"><CalendarDays size={13} /> Tanggal selesai</span><input value={end} onChange={(e) => setEnd(e.target.value)} required type="date" className="w-full bg-transparent text-sm outline-none" /></label>
            <label className="bg-[#fffaf3] px-4 py-4"><span className="mb-2 flex items-center gap-2 font-mono text-[9px] font-bold uppercase tracking-[0.14em] text-[#866f68]"><CarFront size={13} /> Armada</span><select value={vehicle} onChange={(e) => setVehicle(e.target.value)} className="w-full bg-transparent text-sm outline-none">{fleet.map((item) => <option key={item.name}>{item.name}</option>)}</select></label>
            <div className="bg-[#fffaf3] px-4 py-4"><span className="mb-2 block font-mono text-[9px] font-bold uppercase tracking-[0.14em] text-[#866f68]">Durasi sewa</span><div className="flex gap-2"><button type="button" onClick={() => setDuration("12")} className={`px-3 py-1 text-xs font-bold ${duration === "12" ? "bg-[#9d1831] text-white" : "border border-[#cdbbb0]"}`}>12 jam</button><button type="button" onClick={() => setDuration("24")} className={`px-3 py-1 text-xs font-bold ${duration === "24" ? "bg-[#9d1831] text-white" : "border border-[#cdbbb0]"}`}>24 jam</button></div></div>
            <button type="submit" className="flex min-h-20 items-center justify-center gap-3 bg-[#9d1831] px-4 text-[10px] font-extrabold uppercase tracking-[0.14em] text-white transition hover:bg-[#7f1026]">Tanya via WA <ArrowUpRight size={16} /></button>
          </form>
        </Reveal>
      </section>

      <section id="tentang" className="bg-[#201d1e] px-5 py-20 text-[#f8eee5] sm:px-8 lg:px-12 lg:py-28"><div className="mx-auto grid max-w-[1344px] gap-12 lg:grid-cols-12"><Reveal className="lg:col-span-7"><p className="font-mono text-[10px] font-bold tracking-[0.18em] text-[#e56d70]">02 / CARA KAMI MELAYANI</p><h2 className="mt-5 max-w-3xl font-serif text-[clamp(3rem,5vw,5.4rem)] leading-[0.9] tracking-[-0.04em]">Tidak sekadar kendaraan.<br /><i className="text-[#f2bba7]">Ruang untuk sampai.</i></h2></Reveal><Reveal className="grid gap-0 border-t border-white/20 lg:col-span-5 lg:mt-12"><p className="py-6 text-sm leading-7 text-white/68">DF hadir untuk rencana yang tidak bisa ditunda: rapat penting, penjemputan keluarga, perjalanan wisata, hingga agenda korporat. Kami urus kenyamanannya, Anda nikmati perjalanannya.</p><div className="grid grid-cols-3 border-t border-white/20"><div className="border-r border-white/20 py-5"><Clock3 size={18} className="text-[#f2bba7]" /><p className="mt-5 font-serif text-2xl">24 jam</p><p className="mt-1 text-[9px] font-bold uppercase tracking-[0.14em] text-white/50">Siap bantu</p></div><div className="border-r border-white/20 px-4 py-5"><ShieldCheck size={18} className="text-[#f2bba7]" /><p className="mt-5 font-serif text-2xl">Terawat</p><p className="mt-1 text-[9px] font-bold uppercase tracking-[0.14em] text-white/50">Unit pilihan</p></div><div className="px-4 py-5"><UsersRound size={18} className="text-[#f2bba7]" /><p className="mt-5 font-serif text-2xl">Personal</p><p className="mt-1 text-[9px] font-bold uppercase tracking-[0.14em] text-white/50">Layanan kami</p></div></div></Reveal></div></section>

      <section id="armada" className="bg-[#e6ded3] px-5 py-20 sm:px-8 lg:px-12 lg:py-28"><div className="mx-auto max-w-[1344px]"><Reveal className="mb-12 flex flex-col justify-between gap-6 sm:flex-row sm:items-end"><div><p className="font-mono text-[10px] font-bold tracking-[0.18em] text-[#a21834]">03 / PILIH ARMADA</p><h2 className="mt-3 font-serif text-[clamp(3rem,5.5vw,5rem)] leading-[0.9] tracking-[-0.04em]">Untuk setiap<br />arah perjalanan.</h2></div><a href={wa("Halo DF Rental Mobil & Hiace Bogor, saya ingin melihat seluruh pilihan armada dan harga.")} target="_blank" rel="noreferrer" className="group flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-[0.15em] underline underline-offset-8">Tanyakan unit lain <ChevronRight size={15} className="transition group-hover:translate-x-1" /></a></Reveal><div className="grid gap-x-6 gap-y-12 md:grid-cols-2 lg:grid-cols-3">{fleet.map((car, index) => <Reveal key={car.name} className="group"><article><div className="relative aspect-[5/4] overflow-hidden bg-[#b9aea5]"><img src={car.image} alt={`${car.name} DF Rental Bogor`} className="h-full w-full object-cover transition duration-700 group-hover:scale-105" /><span className="absolute left-0 top-0 bg-[#9d1831] px-3 py-2 font-mono text-[9px] font-bold tracking-[0.12em] text-white">{String(index + 1).padStart(2, "0")} / {car.badge}</span></div><div className="border-b border-[#baaa9f] py-4"><div className="flex items-baseline justify-between gap-3"><h3 className="font-serif text-3xl tracking-[-0.025em]">{car.name}</h3><span className="whitespace-nowrap font-mono text-[9px] font-bold tracking-[0.12em] text-[#967d74]">{car.class}</span></div><div className="mt-4 flex gap-5 text-[10px] font-bold uppercase tracking-[0.1em] text-[#625853]"><span className="flex items-center gap-1.5"><UsersRound size={13} /> {car.seats}</span><span className="flex items-center gap-1.5"><Fuel size={13} /> {car.fuel}</span></div></div><div className="grid grid-cols-2 gap-3 pt-4"><p className="text-[10px] text-[#776a62]">12 jam <strong className="ml-1 text-base text-[#231f20]">Rp {car.price12}rb</strong></p><p className="border-l border-[#baaa9f] pl-3 text-[10px] text-[#776a62]">24 jam <strong className="ml-1 text-base text-[#231f20]">Rp {car.price24}rb</strong></p></div><a href={wa(`Halo DF Rental Mobil & Hiace Bogor, saya ingin menanyakan ketersediaan ${car.name}.`)} target="_blank" rel="noreferrer" className="mt-5 flex items-center justify-between border-t border-[#baaa9f] pt-4 text-[10px] font-extrabold uppercase tracking-[0.15em] transition hover:text-[#9d1831]">Cek ketersediaan <ArrowUpRight size={15} /></a></article></Reveal>)}</div></div></section>

      <section className="bg-[#f6f0e7] py-16"><div className="flex w-max animate-[marquee-left_32s_linear_infinite] gap-4">{[...gallery, ...gallery].map((image, index) => <div key={`${image}-${index}`} className={`relative overflow-hidden bg-[#c4b4a9] ${index % 3 === 0 ? "h-72 w-72 sm:h-96 sm:w-96" : "mt-12 h-56 w-56 sm:h-72 sm:w-72"}`}><img src={image} alt="Koleksi perjalanan DF Rental" className="h-full w-full object-cover grayscale-[20%]" /></div>)}</div><div className="mx-auto mt-10 flex max-w-[1344px] items-center justify-between px-5 sm:px-8 lg:px-12"><p className="font-serif text-2xl italic text-[#7f1630]">Perjalanan yang tersimpan baik.</p><p className="font-mono text-[9px] font-bold uppercase tracking-[0.18em] text-[#89786f]">Bogor / Jakarta / Jawa Barat</p></div></section>

      <section id="ulasan" className="bg-[#9d1831] px-5 py-20 text-white sm:px-8 lg:px-12 lg:py-28"><div className="mx-auto max-w-[1344px]"><Reveal className="grid gap-8 lg:grid-cols-12"><div className="lg:col-span-5"><p className="font-mono text-[10px] font-bold tracking-[0.18em] text-[#ffcdbd]">04 / DARI MEREKA YANG PERNAH BERJALAN</p><h2 className="mt-4 font-serif text-[clamp(3.1rem,5vw,5.5rem)] leading-[0.88] tracking-[-0.04em]">Dipilih<br /><i className="text-[#ffcdbd]">berulang kali.</i></h2><div className="mt-10 flex items-center gap-4"><div className="flex -space-x-2">{[1,2,3,4].map((x) => <span key={x} className="h-7 w-7 rounded-full border-2 border-[#9d1831] bg-[#f3b9a6]" />)}</div><div><div className="flex gap-1">{[1,2,3,4,5].map((x) => <Star key={x} size={13} fill="currentColor" className="text-[#ffd7c8]" />)}</div><p className="mt-1 text-[10px] font-bold tracking-wide text-white/65">4,9 dari 114 ulasan Google</p></div></div></div><div className="grid gap-4 md:grid-cols-3 lg:col-span-7">{[{n:"Muhamad Abdul Majid",t:"Pelayanan rental mobilnya mantap. Unit bersih, wangi, nyaman buat perjalanan jauh. Adminnya juga ramah banget."},{n:"Fadly Makmur",t:"Mobilnya bersih, wangi, pelayanannya bintang 5. Harga terjangkau, pokoknya puas banget."},{n:"Kannu Make Up Artist",t:"Cari rental yang unitnya bersih, rapi, dan pelayanan OK cuma di sini. Pasti balik lagi."}].map((review, i) => <article key={review.n} className="flex min-h-64 flex-col justify-between border border-white/25 p-5"><p className="font-serif text-xl leading-relaxed">“{review.t}”</p><div className="border-t border-white/20 pt-3"><p className="text-[10px] font-extrabold uppercase tracking-[0.12em]">{review.n}</p><p className="mt-1 text-[9px] font-bold tracking-[0.12em] text-white/55">Google Maps · {i + 3} bulan lalu</p></div></article>)}</div></Reveal></div></section>

      <footer className="bg-[#201d1e] px-5 pb-7 pt-14 text-[#f7eee5] sm:px-8 lg:px-12"><div className="mx-auto max-w-[1344px]"><div className="grid gap-12 pb-14 lg:grid-cols-12"><div className="lg:col-span-6"><p className="font-serif text-5xl leading-[0.9] tracking-[-0.04em]">Siap berangkat<br /><i className="text-[#e26e72]">kapan saja.</i></p><a href={wa("Halo DF Rental Mobil & Hiace Bogor, saya ingin konsultasi kebutuhan perjalanan saya.")} target="_blank" rel="noreferrer" className="mt-8 inline-flex items-center gap-3 bg-[#e26e72] px-5 py-4 text-[10px] font-extrabold uppercase tracking-[0.15em] text-white transition hover:bg-[#f58a8e]"><MessageCircle size={16} /> Hubungi lewat WhatsApp</a></div><div className="grid gap-8 sm:grid-cols-2 lg:col-span-6"><div><p className="font-mono text-[9px] font-bold tracking-[0.16em] text-[#e26e72]">KUNJUNGI KAMI</p><p className="mt-4 flex gap-3 text-sm leading-6 text-white/70"><MapPin size={17} className="mt-1 shrink-0 text-[#e26e72]" />Pakuan Regency, Cluster Jayadewata,<br />Bogor Barat, Kota Bogor</p></div><div><p className="font-mono text-[9px] font-bold tracking-[0.16em] text-[#e26e72]">HUBUNGI LANGSUNG</p><a href="tel:+6285945621716" className="mt-4 flex items-center gap-3 text-sm text-white/70 transition hover:text-white"><Phone size={16} className="text-[#e26e72]" />0859-4562-1716</a><p className="mt-3 flex items-center gap-3 text-sm text-white/70"><Clock3 size={16} className="text-[#e26e72]" />Buka 24 jam</p></div></div></div><div className="flex flex-col justify-between gap-4 border-t border-white/15 pt-6 text-[9px] font-bold uppercase tracking-[0.14em] text-white/45 sm:flex-row"><p>© 2026 DF Rental Mobil & Hiace Bogor</p><p>Rental berkelas, layanan berisi.</p></div></div></footer>

      <a href={wa("Halo DF Rental Mobil & Hiace Bogor, saya ingin bertanya.")} target="_blank" rel="noreferrer" aria-label="Chat via WhatsApp" className="fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25d366] text-white shadow-[0_12px_35px_rgba(0,0,0,0.25)] transition hover:scale-110"><MessageCircle size={25} /></a>
    </main>
  );
}
