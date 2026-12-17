"use client";

import Image from "next/image";

import { useState, useEffect } from "react";
import {
  Layers3,
  ClipboardCheck,
  RefreshCw,
  Package,
  Wrench,
  AlertCircle,
  Phone,
  Mail,
  MapPin,
  MessageCircle,
  Menu,
  X,
  ChevronDown,
  Shield,
  Award,
  Users,
  CheckCircle2,
} from "lucide-react";
import { siteConfig } from "../../siteConfig";

// ── Icon map for services ──────────────────────────────────────────────────
const serviceIcons: Record<string, React.ReactNode> = {
  montaj: <Layers3 className="w-7 h-7" />,
  bakim: <ClipboardCheck className="w-7 h-7" />,
  revizyon: <RefreshCw className="w-7 h-7" />,
  "yedek-parca": <Package className="w-7 h-7" />,
  servis: <Wrench className="w-7 h-7" />,
  ariza: <AlertCircle className="w-7 h-7" />,
};

// ── Nav links ──────────────────────────────────────────────────────────────
const navLinks = [
  { label: "Hizmetlerimiz", href: "#hizmetler" },
  { label: "Hakkımızda", href: "#hakkimizda" },
  { label: "Standartlarımız", href: "#standartlar" },
  { label: "İletişim", href: "#iletisim" },
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="bg-white text-slate-900 font-sans">

      {/* ══════════════════════════════════════════════
          HEADER — Sticky Navigation
      ══════════════════════════════════════════════ */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled
          ? "bg-slate-900/98 backdrop-blur-sm shadow-lg shadow-black/30"
          : "bg-slate-900"
          }`}
      >
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="flex items-center">
            <Image
              src="/logo.png"
              alt="ÜÇ-EL Asansör"
              width={160}
              height={56}
              className="h-12 w-auto object-contain"
              priority
            />
          </a>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-slate-300 hover:text-blue-400 text-sm font-medium transition-colors duration-200"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Phone CTA */}
          <a
            href={`tel:${siteConfig.contact.phone.replace(/\s/g, "")}`}
            className="hidden md:flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-200 shadow-md shadow-blue-700/40"
          >
            <Phone className="w-4 h-4" />
            {siteConfig.contact.phone}
          </a>

          {/* Mobile menu toggle */}
          <button
            className="md:hidden text-white p-1"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Menüyü aç/kapat"
          >
            {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="md:hidden bg-slate-800 border-t border-slate-700">
            <div className="max-w-6xl mx-auto px-6 py-4 flex flex-col gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="text-slate-200 hover:text-blue-400 text-sm font-medium transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <a
                href={`tel:${siteConfig.contact.phone.replace(/\s/g, "")}`}
                className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-semibold w-fit"
              >
                <Phone className="w-4 h-4" />
                {siteConfig.contact.phone}
              </a>
            </div>
          </div>
        )}
      </header>

      {/* ══════════════════════════════════════════════
          HERO
      ══════════════════════════════════════════════ */}
      <section
        id="hero"
        className="relative min-h-screen flex items-center justify-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1920&q=80')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        {/* Dark gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-950/95 via-slate-900/85 to-blue-950/80" />

        {/* Decorative lines */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/3 left-0 right-0 h-px bg-blue-500/10" />
          <div className="absolute top-2/3 left-0 right-0 h-px bg-blue-500/10" />
          <div className="absolute left-1/3 top-0 bottom-0 w-px bg-blue-500/10" />
          <div className="absolute left-2/3 top-0 bottom-0 w-px bg-blue-500/10" />
        </div>

        <div className="relative z-10 max-w-6xl mx-auto px-6 text-center">
          {/* Founded badge */}
          <div className="inline-flex items-center gap-2 bg-blue-600/20 border border-blue-500/30 rounded-full px-4 py-1.5 mb-6">
            <Award className="w-4 h-4 text-blue-400" />
            <span className="text-blue-300 text-sm font-semibold">
              {siteConfig.established} yılından beri İzmir&apos;de hizmetinizde
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-white leading-tight mb-6">
            1988&apos;den Günümüze:
            <br />
            <span className="text-blue-400">Güvenle Yükselen</span>
            <br />
            Tecrübe
          </h1>

          <p className="text-slate-300 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
            Emin Çınarlıer önderliğinde başlayan, bugün Sadık, Semih ve Sezgin
            Çınarlıer ile devam eden asansör uzmanlığı. İzmir&apos;in her noktasında
            EN81 standartlarında profesyonel çözümler.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#iletisim"
              className="inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-bold px-8 py-4 rounded-xl text-lg shadow-xl shadow-blue-700/40 transition-all duration-200 hover:scale-105"
            >
              Hemen Teklif Al
              <ChevronDown className="w-5 h-5" />
            </a>
            <a
              href={`https://wa.me/${siteConfig.contact.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold px-8 py-4 rounded-xl text-lg backdrop-blur-sm transition-all duration-200"
            >
              <MessageCircle className="w-5 h-5 text-green-400" />
              WhatsApp&apos;tan Yaz
            </a>
          </div>

          {/* Stats row */}
          <div className="mt-20 grid grid-cols-3 gap-6 max-w-xl mx-auto">
            {[
              { value: "35+", label: "Yıllık Tecrübe" },
              { value: "3.000+", label: "Tamamlanan Proje" },
              { value: "7/24", label: "Acil Servis" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="bg-white/5 border border-white/10 rounded-xl p-4 backdrop-blur-sm"
              >
                <div className="text-2xl md:text-3xl font-black text-blue-400">
                  {stat.value}
                </div>
                <div className="text-slate-400 text-xs mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════
          HİZMETLERİMİZ
      ══════════════════════════════════════════════ */}
      <section id="hizmetler" className="py-24 bg-slate-50">
        <div className="max-w-6xl mx-auto px-6">
          {/* Section header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 text-blue-600 font-semibold text-sm uppercase tracking-widest mb-3">
              <span className="w-8 h-px bg-blue-600 inline-block" />
              Ne Yapıyoruz
              <span className="w-8 h-px bg-blue-600 inline-block" />
            </div>
            <h2 className="text-3xl md:text-4xl font-black text-slate-900 mt-1">
              Profesyonel Asansör Çözümleri
            </h2>
            <p className="text-slate-500 mt-3 max-w-lg mx-auto">
              Tüm hizmetlerimiz EN81 güvenlik standartlarına ve CE sertifikasyon
              gerekliliklerine uygun yürütülmektedir.
            </p>
          </div>

          {/* 3×2 Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {siteConfig.services.map((service) => (
              <div
                key={service.id}
                className="group bg-white rounded-2xl p-7 border border-slate-100 shadow-sm hover:shadow-xl hover:shadow-blue-600/10 hover:-translate-y-1 transition-all duration-300"
              >
                <div className="w-14 h-14 bg-blue-50 group-hover:bg-blue-600 text-blue-600 group-hover:text-white rounded-xl flex items-center justify-center mb-5 transition-all duration-300 shadow-sm">
                  {serviceIcons[service.id]}
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">
                  {service.title}
                </h3>
                <p className="text-slate-500 text-sm leading-relaxed">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════
          HAKKIMIZDA
      ══════════════════════════════════════════════ */}
      <section id="hakkimizda" className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Left — Image */}
            <div className="relative">
              <div className="relative overflow-hidden rounded-2xl shadow-2xl aspect-[4/3]">
                <Image
                  src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=80"
                  alt="Üçel Asansör Ekibi"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                {/* Overlay with badge */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent" />
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="bg-blue-600 rounded-xl px-4 py-3 inline-block">
                    <div className="text-white font-black text-2xl">35+</div>
                    <div className="text-blue-100 text-sm">Yıllık Deneyim</div>
                  </div>
                </div>
              </div>
              {/* Decorative accent */}
              <div className="absolute -top-4 -left-4 w-24 h-24 bg-blue-600/10 rounded-2xl -z-10" />
              <div className="absolute -bottom-4 -right-4 w-16 h-16 bg-slate-200 rounded-2xl -z-10" />
            </div>

            {/* Right — Content */}
            <div>
              <div className="inline-flex items-center gap-2 text-blue-600 font-semibold text-sm uppercase tracking-widest mb-4">
                <span className="w-8 h-px bg-blue-600 inline-block" />
                Kim Biz?
              </div>
              <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-6 leading-tight">
                Yılların Tecrübesi,
                <br />
                <span className="text-blue-600">Tükenmeyen Güven</span>
              </h2>
              <p className="text-slate-600 leading-relaxed mb-8">
                {siteConfig.about}
              </p>

              {/* Founders */}
              <div className="mb-8 p-5 bg-slate-50 rounded-xl border border-slate-100">
                <div className="flex items-center gap-2 mb-3">
                  <Users className="w-5 h-5 text-blue-600" />
                  <span className="font-bold text-slate-700 text-sm">Yönetim</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {[...siteConfig.founders, ...siteConfig.team].map((name) => (
                    <span
                      key={name}
                      className="bg-white border border-slate-200 text-slate-700 text-sm px-3 py-1 rounded-full shadow-sm"
                    >
                      {name}
                    </span>
                  ))}
                </div>
              </div>

              {/* Quality points */}
              <div className="space-y-3">
                {[
                  "EN81 standartlarına tam uyum",
                  "95/16/AT asansör direktifi sertifikası",
                  "TSE ve CE belgeli malzeme kullanımı",
                  "Kendi bünyesinde üretim ve montaj",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-blue-600 shrink-0" />
                    <span className="text-slate-600 text-sm">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════
          STANDARTLAR — Certificate Band
      ══════════════════════════════════════════════ */}
      <section id="standartlar" className="py-20 bg-slate-900">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 text-blue-400 font-semibold text-sm uppercase tracking-widest mb-3">
              <Shield className="w-4 h-4" />
              Kalite Güvencesi
            </div>
            <h2 className="text-2xl md:text-3xl font-black text-white mt-1">
              Sertifika ve Standartlarımız
            </h2>
            <p className="text-slate-400 mt-3 max-w-lg mx-auto text-sm">
              Kullanılan tüm malzemeler TSE, TSEK ve CE kalite belgeli olup uluslararası
              asansör güvenlik standartlarına tam uyum sağlanmaktadır.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
            {siteConfig.standards.map((std) => (
              <div
                key={std.label}
                className="bg-slate-800 border border-slate-700 rounded-xl p-6 text-center hover:border-blue-500/50 hover:bg-slate-750 transition-all duration-200 group"
              >
                <div className="w-14 h-14 bg-blue-600/15 group-hover:bg-blue-600/30 border border-blue-500/30 rounded-xl flex items-center justify-center mx-auto mb-3 transition-all duration-200">
                  <span className="text-blue-400 font-black text-sm tracking-tight">
                    {std.label}
                  </span>
                </div>
                <p className="text-slate-400 text-xs leading-snug mt-1">
                  {std.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════
          İLETİŞİM
      ══════════════════════════════════════════════ */}
      <section id="iletisim" className="py-24 bg-slate-50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 text-blue-600 font-semibold text-sm uppercase tracking-widest mb-3">
              <span className="w-8 h-px bg-blue-600 inline-block" />
              Bize Ulaşın
              <span className="w-8 h-px bg-blue-600 inline-block" />
            </div>
            <h2 className="text-3xl md:text-4xl font-black text-slate-900 mt-1">
              Ücretsiz Keşif İste
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Left — Contact Info + Map placeholder */}
            <div className="space-y-8">
              <div className="bg-white rounded-2xl p-8 border border-slate-100 shadow-sm">
                <h3 className="text-lg font-bold text-slate-900 mb-6">
                  İletişim Bilgileri
                </h3>
                <div className="space-y-5">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center shrink-0">
                      <MapPin className="w-5 h-5 text-blue-600" />
                    </div>
                    <div>
                      <div className="text-xs text-slate-400 font-medium uppercase tracking-wide mb-1">
                        Adres
                      </div>
                      <p className="text-slate-700 text-sm leading-relaxed">
                        {siteConfig.contact.address}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center shrink-0">
                      <Phone className="w-5 h-5 text-blue-600" />
                    </div>
                    <div>
                      <div className="text-xs text-slate-400 font-medium uppercase tracking-wide mb-1">
                        Telefon
                      </div>
                      <a
                        href={`tel:${siteConfig.contact.phone.replace(/\s/g, "")}`}
                        className="text-slate-700 text-sm hover:text-blue-600 transition-colors font-medium"
                      >
                        {siteConfig.contact.phone}
                      </a>
                      <span className="text-slate-300 mx-2">|</span>
                      <a
                        href={`tel:${siteConfig.contact.mobile.replace(/\s/g, "")}`}
                        className="text-slate-700 text-sm hover:text-blue-600 transition-colors font-medium"
                      >
                        {siteConfig.contact.mobile}
                      </a>
                    </div>
                  </div>

                  {siteConfig.contact.emails.map((email) => (
                    <div key={email} className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center shrink-0">
                        <Mail className="w-5 h-5 text-blue-600" />
                      </div>
                      <div>
                        <div className="text-xs text-slate-400 font-medium uppercase tracking-wide mb-1">
                          E-posta
                        </div>
                        <a
                          href={`mailto:${email}`}
                          className="text-slate-700 text-sm hover:text-blue-600 transition-colors"
                        >
                          {email}
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Google Maps Embed */}
              <div className="w-full h-52 rounded-2xl overflow-hidden border border-slate-200 shadow-sm">
                <iframe
                  src="https://maps.google.com/maps?q=8050+Sokak+No+45+Egekent+%C3%87i%C4%9Fli+%C4%B0zmir+Turkey&output=embed&z=16"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="ÜÇ-EL Asansör Konum"
                />
              </div>
            </div>

            {/* Right — WhatsApp Quote */}
            <div className="bg-white rounded-2xl p-8 border border-slate-100 shadow-sm flex flex-col">
              {/* Header */}
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-green-500 rounded-xl flex items-center justify-center shadow-lg shadow-green-500/30">
                  <MessageCircle className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900 leading-tight">
                    WhatsApp&apos;tan Teklif Al
                  </h3>
                  <p className="text-slate-400 text-xs">Hızlı yanıt · Ücretsiz danışma</p>
                </div>
              </div>

              <p className="text-slate-600 text-sm leading-relaxed mb-6">
                Asansör projeniz için hemen WhatsApp üzerinden bizimle iletişime geçin.
                Hizmet türünüzü seçerek mesajınızı otomatik olarak oluşturun ve
                dakikalar içinde yanıt alın.
              </p>

              {/* Service quick-select buttons */}
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-3">
                Hizmet seçin, direkt mesaj atın
              </p>
              <div className="grid grid-cols-2 gap-2 mb-6">
                {[
                  { label: "Montaj", msg: "Merhaba, asansör montajı için fiyat teklifi almak istiyorum." },
                  { label: "Periyodik Bakım", msg: "Merhaba, asansör periyodik bakım hizmeti için bilgi almak istiyorum." },
                  { label: "Revizyon", msg: "Merhaba, asansör revizyon/modernizasyon için teklif almak istiyorum." },
                  { label: "Yedek Parça", msg: "Merhaba, asansör yedek parça talebi için bilgi almak istiyorum." },
                  { label: "Teknik Servis", msg: "Merhaba, asansörüm için teknik servis hizmeti talep ediyorum." },
                  { label: "Acil Arıza", msg: "Merhaba, asansörümde arıza var, acil yardım istiyorum!" },
                ].map((item) => (
                  <a
                    key={item.label}
                    href={`https://wa.me/${siteConfig.contact.whatsapp}?text=${encodeURIComponent(item.msg)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 border border-slate-200 hover:border-green-400 hover:bg-green-50 text-slate-700 hover:text-green-700 text-xs font-medium px-3 py-2.5 rounded-xl transition-all duration-200 group"
                  >
                    <MessageCircle className="w-3.5 h-3.5 text-green-500 shrink-0" />
                    {item.label}
                  </a>
                ))}
              </div>

              {/* Divider */}
              <div className="flex items-center gap-3 mb-6">
                <div className="flex-1 h-px bg-slate-100" />
                <span className="text-xs text-slate-400">ya da</span>
                <div className="flex-1 h-px bg-slate-100" />
              </div>

              {/* Main CTA */}
              <a
                href={`https://wa.me/${siteConfig.contact.whatsapp}?text=${encodeURIComponent("Merhaba, asansör hizmetleriniz hakkında bilgi almak istiyorum.")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-3 bg-green-500 hover:bg-green-400 text-white font-bold py-4 rounded-xl shadow-lg shadow-green-500/30 transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] mt-auto"
              >
                <MessageCircle className="w-5 h-5" />
                WhatsApp&apos;ta Yaz — Hemen Teklif Al
              </a>

              <p className="text-center text-xs text-slate-400 mt-3">
                {siteConfig.contact.mobile} · Genellikle dakikalar içinde yanıt
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════
          FOOTER
      ══════════════════════════════════════════════ */}
      <footer className="bg-slate-950 text-slate-400 py-12">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            {/* Brand */}
            <div className="text-center md:text-left">
              <div className="flex items-center justify-center md:justify-start mb-2">
                <Image
                  src="/logo.png"
                  alt="ÜÇ-EL Asansör"
                  width={130}
                  height={44}
                  className="h-10 w-auto object-contain"
                />
              </div>
              <p className="text-slate-500 text-sm">{siteConfig.slogan}</p>
            </div>

            {/* Nav */}
            <div className="flex flex-wrap gap-5 justify-center">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-slate-500 hover:text-blue-400 text-sm transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </div>

            {/* Contact */}
            <div className="text-center md:text-right text-sm">
              <a
                href={`tel:${siteConfig.contact.phone.replace(/\s/g, "")}`}
                className="text-slate-300 hover:text-white transition-colors block"
              >
                {siteConfig.contact.phone}
              </a>
              <a
                href={`mailto:${siteConfig.contact.emails[0]}`}
                className="text-slate-500 hover:text-slate-300 transition-colors text-xs"
              >
                {siteConfig.contact.emails[0]}
              </a>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-slate-800 text-center text-xs text-slate-600">
            © 2024 ÜÇ-EL Asansör. Tüm Hakları Saklıdır. &nbsp;|&nbsp; İzmir,
            Türkiye &nbsp;|&nbsp; Tasarım ve yazılım:{" "}
            <a
              href="https://izmirwebstore.com/"
              className="hover:text-slate-400 transition-colors"
            >
              İzmir WebStore
            </a>
          </div>
        </div>
      </footer>

      {/* ══════════════════════════════════════════════
          FLOATING WHATSAPP BUTTON
      ══════════════════════════════════════════════ */}
      <a
        href={`https://wa.me/${siteConfig.contact.whatsapp}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp ile bize yazın"
        className="fixed bottom-6 right-6 z-50 group"
      >
        <div className="flex items-center gap-3 bg-green-500 hover:bg-green-400 text-white px-4 py-3 rounded-2xl shadow-xl shadow-green-700/40 transition-all duration-300 hover:scale-105">
          <MessageCircle className="w-5 h-5" />
          <span className="text-sm font-bold max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-300 whitespace-nowrap">
            WhatsApp&apos;tan Yaz
          </span>
        </div>
        {/* Pulse animation */}
        <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-green-400 rounded-full animate-ping" />
        <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-green-500 rounded-full" />
      </a>
    </div>
  );
}
