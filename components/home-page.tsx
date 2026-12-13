"use client"

import type React from "react"

import { useState, useEffect } from "react"
import Link from "next/link"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Separator } from "@/components/ui/separator"
import { ProductCard } from "@/components/product-card"
import { dictionary, getLocalizedProduct, type Locale } from "@/lib/i18n"
import { products } from "@/lib/products"
import { trackEvent } from "@/lib/analytics"
import { siteConfig } from "@/lib/site"
import { Menu, X, Phone, Mail, MapPin, Facebook, Linkedin, Award, Users, ShieldCheck, MessageCircle } from "lucide-react"

const fadeInUp = {
  initial: { opacity: 0, y: 60 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.5, ease: "easeOut" },
} as const

const fadeIn = {
  initial: { opacity: 0 },
  whileInView: { opacity: 1 },
  transition: { duration: 0.4, ease: "easeOut" },
} as const

const scaleIn = {
  initial: { opacity: 0, scale: 0.8 },
  whileInView: { opacity: 1, scale: 1 },
  transition: { duration: 0.5, ease: "easeOut" },
} as const

const staggerContainer = {
  initial: {},
  whileInView: {
    transition: {
      staggerChildren: 0.1,
    },
  },
} as const

const emailJsConfig = {
  serviceId: process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID,
  templateId: process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID,
  publicKey: process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY,
} as const

const contactFormRecipientEmail = "contact.pladet@gmail.com"

const trustedCompanies = [
  { name: "Lesieur Cristal", logo: "/lesieur-cristal-logo.jpg", alt: "Lesieur Cristal" },
  { name: "Montachem", logo: "/montachem-logo.png", alt: "Montachem International" },
  { name: "SABIC", logo: "/sabic-logo.jpg", alt: "SABIC" },
  { name: "Primaqua", logo: "/primaqua-logo.jpg", alt: "Primaqua" },
  { name: "Nejma", logo: "/nejma-logo-new.jpg", alt: "Nejma" },
  { name: "Safi", logo: "/safi-logo-new.png", alt: "Safi" },
  { name: "Olina", logo: "/olina-logo-new.png", alt: "Olina" },
  { name: "El Fanak", logo: "/catalogue/el-fanak.webp", alt: "El Fanak" },
  { name: "Polyoil", logo: "/catalogue/polyoil.webp", alt: "Polyoil" },
  { name: "Alif", logo: "/catalogue/alif.webp", alt: "Alif" },
  { name: "SFBT", logo: "/sfbt logo.png", alt: "Logo SFBT" },
]

type FormStatus = {
  type: "success" | "error"
  message: string
} | null

type HomePageProps = {
  locale?: Locale
}

export default function PladetEmballages({ locale = "fr" }: HomePageProps) {
  const t = dictionary[locale]
  const otherLocale = locale === "fr" ? "en" : "fr"
  const navItems = [
    { id: t.sectionIds.home, label: t.nav.home },
    { id: t.sectionIds.about, label: t.nav.about },
    { id: t.sectionIds.products, label: t.nav.products },
    { id: t.sectionIds.references, label: t.nav.references },
    { id: t.sectionIds.certifications, label: t.nav.certifications },
    { id: t.sectionIds.contact, label: t.nav.contact },
  ]
  const languageHref = otherLocale === "en" ? "/en/" : "/"
  const localeHomePath = locale === "en" ? "/en/" : "/"

  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [scrollProgress, setScrollProgress] = useState(0)
  const [isSending, setIsSending] = useState(false)
  const [formStatus, setFormStatus] = useState<FormStatus>(null)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  })

  useEffect(() => {
    const slug = new URLSearchParams(window.location.search).get("produit")
    const product = products.find((item) => item.slug === slug)
    if (!product) return
    const name = getLocalizedProduct(product, locale).name
    const message = locale === "fr"
      ? `Bonjour, je souhaite un devis pour le produit « ${name} ».`
      : `Hello, I would like a quote for the ${name}.`
    setFormData((current) => current.message ? current : { ...current, message })
  }, [locale])

  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 50
      setScrolled(isScrolled)

      // Calculate scroll progress
      const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight
      const progress = windowHeight > 0 ? (window.scrollY / windowHeight) * 100 : 0
      setScrollProgress(progress)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const scrollToSection = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" })
    setIsMenuOpen(false)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (isSending) return

    const { name, email, message } = formData

    if (!name || !email || !message) {
      setFormStatus({ type: "error", message: t.contact.requiredError })
      return
    }

    const missingConfig = Object.entries(emailJsConfig).filter(([, value]) => !value)
    if (missingConfig.length > 0) {
      setFormStatus({
        type: "error",
        message: `${t.contact.failure} ${siteConfig.email} ${
          locale === "fr" ? "ou par telephone au" : "or by phone at"
        } ${siteConfig.phoneDisplay}.`,
      })
      return
    }

    setIsSending(true)
    setFormStatus(null)

    try {
      const response = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          service_id: emailJsConfig.serviceId,
          template_id: emailJsConfig.templateId,
          user_id: emailJsConfig.publicKey,
          template_params: {
            from_name: name,
            from_email: email,
            reply_to: email,
            to_email: contactFormRecipientEmail,
            site_language: locale,
            message: message,
            subject: `Nouveau message de ${name}`,
          },
        }),
      })

      if (!response.ok) {
        const errorText = await response.text().catch(() => "")
        throw new Error(errorText || `EmailJS a retourné le statut ${response.status}`)
      }

      setFormStatus({
        type: "success",
        message: t.contact.success,
      })
      trackEvent("contact_form_success", { language: locale })
      trackEvent("generate_lead", { method: "contact_form", language: locale })
      setFormData({ name: "", email: "", message: "" })
    } catch (error) {
      if (process.env.NODE_ENV !== "production") {
        console.error("Erreur EmailJS:", error)
      }
      setFormStatus({
        type: "error",
        message: `${t.contact.failure} ${siteConfig.email} ${
          locale === "fr" ? "ou par telephone au" : "or by phone at"
        } ${siteConfig.phoneDisplay}.`,
      })
    } finally {
      setIsSending(false)
    }
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    if (formStatus) setFormStatus(null)
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const trackContactAction = (method: string) => {
    trackEvent("contact_action", { method, language: locale })
  }

  return (
    <div lang={locale} className="min-h-screen bg-white relative">
      {/* Scroll Progress Bar */}
      <div className="fixed top-0 left-0 h-1 bg-[#8DC63F] z-[100]" style={{ width: `${scrollProgress}%` }} />
      <motion.header
        initial={false}
        animate={{ y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className={`sticky top-0 w-full z-50 transition-all duration-500 ${
          scrolled
            ? "bg-white/95 backdrop-blur-xl shadow-md border-b border-gray-100"
            : "bg-white shadow-sm border-b border-gray-100"
        }`}
      >
        <div className="hidden border-b border-white/10 bg-[#111511] text-white md:block">
          <div className="mx-auto flex h-9 max-w-7xl items-center justify-between px-4 text-[13px] sm:px-6 lg:px-8">
            <p className="font-medium tracking-[0.08em] text-white/80">{t.topBar.welcome}</p>
            <div className="flex items-center gap-5 text-white/75">
              <a
                href={siteConfig.emailHref}
                onClick={() => trackContactAction("email")}
                className="inline-flex items-center gap-2 transition-colors hover:text-[#8DC63F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8DC63F]"
              >
                <Mail className="size-4 text-[#8DC63F]" />
                {siteConfig.email}
              </a>
              <span className="h-3 w-px bg-[#8DC63F]/60" />
              <span className="inline-flex items-center gap-2">
                <Phone className="size-4 text-[#8DC63F]" />
                <a
                  href={siteConfig.phonePrimaryHref}
                  onClick={() => trackContactAction("phone_primary")}
                  className="transition-colors hover:text-[#8DC63F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8DC63F]"
                >
                  {siteConfig.phonePrimary}
                </a>
                <span className="text-white/45">/</span>
                <a
                  href={siteConfig.phoneSecondaryHref}
                  onClick={() => trackContactAction("phone_secondary")}
                  className="transition-colors hover:text-[#8DC63F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8DC63F]"
                >
                  {siteConfig.phoneSecondary}
                </a>
              </span>
              <span className="h-3 w-px bg-[#8DC63F]/60" />
              <a
                href={siteConfig.social.facebookUrl}
                onClick={() => trackEvent("social_click", { network: "facebook" })}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t.topBar.facebookLabel}
                className="transition-colors hover:text-[#8DC63F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8DC63F]"
              >
                <Facebook className="size-4" />
              </a>
              {siteConfig.social.linkedinUrl ? (
                <a
                  href={siteConfig.social.linkedinUrl}
                  onClick={() => trackEvent("social_click", { network: "linkedin" })}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={t.topBar.linkedinLabel}
                  className="transition-colors hover:text-[#8DC63F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8DC63F]"
                >
                  <Linkedin className="size-4" />
                </a>
              ) : (
                <span
                  aria-label="LinkedIn Pladet Emballages à configurer"
                  title="LinkedIn à configurer"
                  className="text-white/40"
                >
                  <Linkedin className="size-4" />
                </span>
              )}
            </div>
          </div>
        </div>

        <nav className="bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative flex items-center justify-between gap-6 h-[84px]">
            <div className="flex shrink-0 items-center">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
                transition={{ duration: 0.2 }}
                type="button"
                onClick={() => scrollToSection(t.sectionIds.home)}
                aria-label={t.hero.logoAria}
                className="inline-flex items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8DC63F] focus-visible:ring-offset-2"
              >
                <img
                  src="/pladet-logo.png"
                  alt="Pladet Emballages"
                  className={`w-auto max-w-[170px] object-contain transition-all duration-300 sm:max-w-none ${scrolled ? "h-14" : "h-[68px]"}`}
                />
              </motion.button>
            </div>

            <div className="hidden min-w-0 xl:flex xl:items-center xl:justify-end">
              <div className="flex min-w-0 items-center gap-4 lg:gap-7 xl:gap-9">
                {navItems.map((item) => (
                  <motion.a
                    key={item.id}
                    href={`${localeHomePath}#${item.id}`}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={(event) => {
                      event.preventDefault()
                      scrollToSection(item.id)
                    }}
                    className="group relative whitespace-nowrap px-1 py-2 text-[14px] font-semibold uppercase tracking-[0.04em] text-gray-900 transition-colors duration-300 ease-out hover:text-[#6b9d2b] lg:px-2 lg:text-[15px] xl:text-base"
                  >
                    {item.label}
                    <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#8DC63F] transition-all duration-300 group-hover:w-full"></span>
                  </motion.a>
                ))}
                <div className="flex shrink-0 items-center gap-2 whitespace-nowrap pl-1 text-sm font-bold uppercase tracking-[0.04em]">
                  <Link
                    href={locale === "fr" ? "/" : "/"}
                    aria-label={t.language.frAria}
                    className={`transition-colors hover:text-[#6b9d2b] ${locale === "fr" ? "text-[#5f8f20]" : "text-gray-500"}`}
                  >
                    {t.language.frLabel}
                  </Link>
                  <span className="text-gray-300">|</span>
                  <Link
                    href={locale === "en" ? "/en/" : languageHref}
                    aria-label={t.language.enAria}
                    className={`transition-colors hover:text-[#6b9d2b] ${locale === "en" ? "text-[#5f8f20]" : "text-gray-500"}`}
                  >
                    {t.language.enLabel}
                  </Link>
                </div>
              </div>
            </div>

            <div className="absolute right-0 top-1/2 z-20 block -translate-y-1/2 xl:hidden">
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                aria-label={isMenuOpen ? t.hero.menuClose : t.hero.menuOpen}
                className="inline-flex h-12 w-12 items-center justify-center rounded-md border border-gray-200 bg-white text-gray-900 shadow-sm transition-colors duration-300 ease-out hover:border-[#8DC63F] hover:text-[#8DC63F]"
              >
                {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
              </motion.button>
            </div>
          </div>
        </div>
        </nav>

        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="xl:hidden"
          >
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white shadow-lg border-t border-gray-100">
              {navItems.map((item, index) => (
                <motion.a
                  key={item.id}
                  href={`${localeHomePath}#${item.id}`}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05, duration: 0.3 }}
                  whileHover={{ x: 8 }}
                  onClick={(event) => {
                    event.preventDefault()
                    scrollToSection(item.id)
                  }}
                  className="block w-full px-3 py-3 text-left text-sm font-semibold uppercase tracking-[0.08em] text-gray-800 transition-colors duration-300 ease-out hover:bg-gray-50 hover:text-[#8DC63F]"
                >
                  {item.label}
                </motion.a>
              ))}
              <div className="flex items-center gap-3 px-3 py-3 text-sm font-bold uppercase tracking-[0.08em]">
                <Link
                  href="/"
                  aria-label={t.language.frAria}
                  className={locale === "fr" ? "text-[#5f8f20]" : "text-gray-500"}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {t.language.frLabel}
                </Link>
                <span className="text-gray-300">|</span>
                <Link
                  href="/en/"
                  aria-label={t.language.enAria}
                  className={locale === "en" ? "text-[#5f8f20]" : "text-gray-500"}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {t.language.enLabel}
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </motion.header>

      {/* Hero Section */}
      <section
        id={t.sectionIds.home}
        className="relative flex min-h-[calc(100svh-84px)] items-center overflow-hidden bg-black bg-cover bg-center md:min-h-[calc(100svh-120px)]"
        style={{
          backgroundImage: "linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.7)), url('/catalogue/gamme.webp')",
        }}
      >
        <video
          className="absolute inset-0 h-full w-full object-cover"
          src="/pladet.mp4"
          poster="/catalogue/gamme.webp"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-black/60" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/35 to-black/20" />

        {/* Content - left side */}
        <div className="relative z-10 w-full max-w-[1500px] mx-auto px-4 py-20 sm:px-6 sm:py-24 lg:px-10 flex items-center">
          <div className="w-full max-w-3xl lg:w-3/5">
            <motion.div
              initial={false}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="flex flex-col items-start"
            >
              {/* Accent bar to the left of heading */}
              <div className="flex items-start gap-4 sm:gap-6 mb-8 sm:mb-10">
                <motion.div
                  initial={false}
                  animate={{ opacity: 1, height: 96 }}
                  transition={{ delay: 0.2, duration: 0.6, ease: "easeOut" }}
                  className="w-1 shrink-0"
                  style={{ backgroundColor: "#8DC63F" }}
                />
                <div className="flex-1">
                  {/* Heading */}
                  <motion.h1
                    className="mb-4 max-w-2xl text-lg font-bold uppercase leading-7 tracking-[0.14em] text-[#8DC63F] sm:text-xl"
                    initial={false}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.25, duration: 0.6, ease: "easeOut" }}
                  >
                    {t.hero.h1}
                  </motion.h1>
                  <motion.div
                    initial={false}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3, duration: 0.6, ease: "easeOut" }}
                    className="font-heading text-4xl font-extrabold uppercase leading-[1.04] tracking-[0.01em] text-white sm:text-5xl md:text-6xl lg:text-6xl"
                  >
                    {t.hero.displayTitleTop}
                    <br />
                    {t.hero.displayTitleBottom}
                  </motion.div>
                </div>
              </div>

              {/* Subtitle */}
              <motion.p
                initial={false}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.6, ease: "easeOut" }}
                className="mb-10 max-w-[21rem] break-words text-sm leading-7 text-gray-200 sm:max-w-2xl sm:text-lg sm:leading-8 md:text-xl"
              >
                {t.hero.subtitle}
              </motion.p>

              {/* CTA Button */}
              <motion.div
                initial={false}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.7, duration: 0.6, ease: "easeOut" }}
                className="flex w-full max-w-[22rem] flex-col gap-3 sm:w-auto sm:max-w-none sm:flex-row sm:items-center"
              >
                <Button
                  onClick={() => scrollToSection(t.sectionIds.contact)}
                  className="h-12 w-full rounded-md bg-[#8DC63F] hover:bg-[#7BB530] text-[#1A1A1A] px-8 text-sm font-bold uppercase tracking-[0.08em] transition-all duration-300 hover:scale-105 hover:shadow-xl sm:w-auto sm:px-10"
                >
                  {t.hero.contactCta}
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => scrollToSection(t.sectionIds.products)}
                  className="h-12 w-full rounded-md border border-[#8DC63F] bg-transparent px-8 text-sm font-bold uppercase tracking-[0.08em] text-white transition-all duration-300 hover:scale-105 hover:border-[#8DC63F] hover:bg-[#8DC63F] hover:text-[#1A1A1A] sm:w-auto sm:px-10"
                >
                  {t.hero.productsCta}
                </Button>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Produits */}
      <section id={t.sectionIds.products} className="bg-white py-20 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            {...fadeIn}
            viewport={{ once: true }}
            className="mb-14 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between"
          >
            <div className="max-w-3xl">
              <p className="mb-4 text-sm font-semibold uppercase tracking-[0.18em] text-[#5f8f20]">
                {t.products.eyebrow}
              </p>
              <motion.h2
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                viewport={{ once: true }}
                className="font-heading text-3xl min-[400px]:text-4xl font-bold uppercase tracking-[0.03em] text-black sm:text-6xl"
              >
                {t.products.title}
              </motion.h2>
              <motion.div {...scaleIn} viewport={{ once: true }} className="mt-6 h-1 w-24 bg-[#8BC34A]" />
              <p className="mt-8 text-lg leading-8 text-gray-700">
                {t.products.subtitle}
              </p>
            </div>
            <a
              href={siteConfig.cataloguePdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              download
              title={t.products.downloadTitle}
              onClick={() => trackEvent("catalogue_download", { file_name: "catalogue-pladet-emballages.pdf" })}
              className="inline-flex w-fit items-center justify-center rounded-md border border-neutral-900 px-5 py-3 text-sm font-bold uppercase tracking-[0.08em] text-neutral-950 transition hover:bg-neutral-950 hover:text-white"
            >
              {t.products.downloadCatalogue}
            </a>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true }}
            className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3"
          >
            {products.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} locale={locale} />
            ))}
          </motion.div>
        </div>
      </section>

      {/* Separator */}
      <Separator />

      {/* À Propos */}
      <section id={t.sectionIds.about} className="py-[100px] bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeIn} viewport={{ once: true }} className="text-center mb-16">
            <motion.h2
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              viewport={{ once: true }}
              className="font-heading text-3xl min-[400px]:text-4xl font-bold uppercase tracking-[0.03em] text-black mb-6"
            >
              {t.about.title}
            </motion.h2>
            <motion.div {...scaleIn} viewport={{ once: true }} className="w-24 h-1 bg-[#8BC34A] mx-auto mb-8" />
          </motion.div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div {...fadeInUp} viewport={{ once: true }}>
              <motion.img
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.3 }}
                src="/catalogue/gamme.webp"
                alt={t.about.imageAlt}
                loading="lazy"
                decoding="async"
                className="rounded-lg shadow-lg w-full object-contain hover:shadow-xl transition-shadow duration-500"
              />
            </motion.div>
            <motion.div {...fadeIn} viewport={{ once: true }}>
              <h3 className="font-heading text-3xl font-bold uppercase tracking-[0.03em] text-black mb-6">
                {t.about.since}
              </h3>
              <p className="max-w-2xl text-gray-700 mb-6 leading-relaxed">
                {t.about.paragraph}
              </p>
              <motion.div
                variants={staggerContainer}
                initial="initial"
                whileInView="whileInView"
                viewport={{ once: true }}
                className="grid grid-cols-3 gap-6 mt-8"
              >
                {[
                  { icon: Award, title: t.about.stats[0] },
                  { icon: Users, title: t.about.stats[1] },
                  {
                    icon: ShieldCheck,
                    title: t.about.stats[2],
                  },
                ].map((item, index) => (
                  <motion.div key={index} variants={scaleIn} className="text-center">
                    <motion.div
                      whileHover={{ scale: 1.1, backgroundColor: "#7CB342" }}
                      transition={{ duration: 0.3 }}
                      className="w-16 h-16 bg-[#8BC34A] rounded-full flex items-center justify-center mx-auto mb-3 hover:shadow-lg"
                    >
                      <item.icon className="text-white" size={24} />
                    </motion.div>
                    <p className="text-sm font-medium">{item.title}</p>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Separator */}
      <Separator />

      {/* Entreprises qui ont fait confiance */}
      <section id={t.sectionIds.references} className="py-[100px] bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeIn} viewport={{ once: true }} className="text-center mb-16">
            <motion.h2
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              viewport={{ once: true }}
              className="font-heading text-3xl min-[400px]:text-4xl font-bold uppercase tracking-[0.03em] text-black mb-6"
            >
              {t.references.title}
            </motion.h2>
            <motion.div {...scaleIn} viewport={{ once: true }} className="w-24 h-1 bg-[#8BC34A] mx-auto mb-8" />
            <p className="text-gray-700 max-w-3xl mx-auto">
              {t.references.subtitle}
            </p>
          </motion.div>

          <div className="relative overflow-hidden px-8 py-4 sm:px-10">
            <motion.div
              animate={{ x: ["0%", "-50%"] }}
              transition={{ duration: 38.5, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
              whileHover={{ animationPlayState: "paused" }}
              className="flex w-max"
            >
              {[0, 1].map((groupIndex) => (
                <div key={groupIndex} aria-hidden={groupIndex === 1} className="flex shrink-0 gap-6 px-3 sm:gap-8 sm:px-4">
                  {trustedCompanies.map((partner) => (
                    <div key={`${groupIndex}-${partner.name}`} className="flex-shrink-0 py-3">
                      <motion.div
                        whileHover={{ y: -4 }}
                        transition={{ duration: 0.3 }}
                        className="flex h-36 w-56 items-center justify-center rounded-lg bg-white p-7 shadow-sm transition-shadow duration-300 hover:shadow-lg sm:h-40 sm:w-64 sm:p-8"
                      >
                        <img
                          src={partner.logo}
                          alt={partner.alt}
                          loading="lazy"
                          decoding="async"
                          className="max-h-20 max-w-44 object-contain brightness-105 contrast-110 sm:max-w-48"
                        />
                      </motion.div>
                    </div>
                  ))}
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Separator */}
      <Separator />

      {/* Certifications */}
      <section id={t.sectionIds.certifications} className="py-[100px] bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeIn} viewport={{ once: true }} className="text-center mb-16">
            <motion.h2
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              viewport={{ once: true }}
              className="font-heading text-3xl min-[400px]:text-4xl font-bold uppercase tracking-[0.03em] text-black mb-6"
            >
              {t.certifications.title}
            </motion.h2>
            <motion.div {...scaleIn} viewport={{ once: true }} className="w-24 h-1 bg-[#8BC34A] mx-auto mb-8" />
            <p className="text-gray-700 max-w-3xl mx-auto">
              {t.certifications.subtitle}
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true }}
            className="grid gap-12 sm:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto"
          >
            {[
              {
                name: "SCORE",
                desc: t.certifications.quality,
                logo: "/score-logo.png",
                bgColor: "bg-blue-50",
              },
              {
                name: "ELU Brand Award",
                desc: t.certifications.award2024,
                logo: "/elu-brand-award.png",
                bgColor: "bg-yellow-50",
              },
              {
                name: "ELU Brand Award",
                desc: t.certifications.award2025,
                logo: "/elu-brand-award.png",
                bgColor: "bg-yellow-50",
              },
            ].map((cert, index) => (
              <motion.div key={index} variants={scaleIn} className="text-center group">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.3 }}
                  className={`${cert.bgColor} rounded-lg p-8 mb-6 h-32 flex items-center justify-center hover:shadow-lg transition-all duration-300`}
                >
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.3 }}
                    className="flex items-center justify-center"
                  >
                    <img
                      src={cert.logo}
                      alt={cert.name}
                      loading="lazy"
                      decoding="async"
                      className="h-16 w-auto object-contain"
                    />
                  </motion.div>
                </motion.div>
                <h3 className="font-heading text-2xl font-bold uppercase tracking-[0.03em] text-black mb-2 group-hover:text-[#8BC34A] transition-colors duration-300">
                  {cert.name}
                </h3>
                <p className="text-gray-600">{cert.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Separator */}
      <Separator />

      {/* Contact */}
      <section id={t.sectionIds.contact} className="py-[100px] bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeIn} viewport={{ once: true }} className="text-center mb-16">
            <motion.h2
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              viewport={{ once: true }}
              className="font-heading text-3xl min-[400px]:text-4xl font-bold uppercase tracking-[0.03em] text-black mb-6"
            >
              {t.contact.title}
            </motion.h2>
            <motion.div {...scaleIn} viewport={{ once: true }} className="w-24 h-1 bg-[#8BC34A] mx-auto mb-8" />
            <p className="text-gray-700 max-w-3xl mx-auto">
              {t.contact.subtitle}
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-12">
            <motion.div {...fadeInUp} viewport={{ once: true }}>
              <h3 className="font-heading text-3xl font-bold uppercase tracking-[0.03em] text-black mb-6">
                {t.contact.infoTitle}
              </h3>
              <motion.div
                variants={staggerContainer}
                initial="initial"
                whileInView="whileInView"
                viewport={{ once: true }}
                className="space-y-4"
              >
                {[
                  {
                    icon: Phone,
                    content: (
                      <span className="flex flex-wrap gap-x-2 gap-y-1">
                        <a
                          href={siteConfig.phonePrimaryHref}
                          onClick={() => trackContactAction("phone_primary")}
                          className="transition-colors hover:text-[#8BC34A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8BC34A]"
                        >
                          {siteConfig.phonePrimary}
                        </a>
                        <span>/</span>
                        <a
                          href={siteConfig.phoneSecondaryHref}
                          onClick={() => trackContactAction("phone_secondary")}
                          className="transition-colors hover:text-[#8BC34A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8BC34A]"
                        >
                          {siteConfig.phoneSecondary}
                        </a>
                      </span>
                    ),
                  },
                  {
                    icon: Mail,
                    content: (
                      <a
                        href={siteConfig.emailHref}
                        onClick={() => trackContactAction("email")}
                        className="break-all transition-colors hover:text-[#8BC34A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8BC34A]"
                      >
                        {siteConfig.email}
                      </a>
                    ),
                  },
                  {
                    icon: MapPin,
                    content: (
                      <a
                        href={siteConfig.mapsUrl}
                        onClick={() => trackContactAction("google_maps")}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="transition-colors hover:text-[#8BC34A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8BC34A]"
                      >
                        {siteConfig.address}
                      </a>
                    ),
                  },
                ].map((item, index) => (
                  <motion.div
                    key={index}
                    variants={fadeInUp}
                    whileHover={{ x: 8 }}
                    transition={{ duration: 0.3 }}
                    className="flex items-center group"
                  >
                    <div className="p-3 rounded-full bg-gray-100 group-hover:bg-[#8BC34A] mr-4 transition-all duration-300">
                      <item.icon
                        className="text-gray-600 group-hover:text-white transition-colors duration-300"
                        size={20}
                      />
                    </div>
                    <span className="text-gray-700 transition-colors duration-300 group-hover:text-[#8BC34A]">
                      {item.content}
                    </span>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>

            <motion.div {...fadeIn} viewport={{ once: true }}>
              <motion.form
                variants={staggerContainer}
                initial="initial"
                whileInView="whileInView"
                viewport={{ once: true }}
                className="space-y-6"
                onSubmit={handleSubmit}
              >
                <motion.div variants={fadeInUp}>
                  <Input
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder={t.contact.namePlaceholder}
                    aria-label={t.contact.namePlaceholder}
                    className="w-full"
                    required
                  />
                </motion.div>
                <motion.div variants={fadeInUp}>
                  <Input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder={t.contact.emailPlaceholder}
                    aria-label={t.contact.emailPlaceholder}
                    className="w-full"
                    required
                  />
                </motion.div>
                <motion.div variants={fadeInUp}>
                  <Textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder={t.contact.messagePlaceholder}
                    aria-label={t.contact.messagePlaceholder}
                    rows={5}
                    className="w-full"
                    required
                  />
                </motion.div>
                <motion.div variants={scaleIn}>
                  <Button
                    type="submit"
                    disabled={isSending}
                    className="w-full bg-[#8DC63F] text-white transition-all duration-300 hover:scale-105 hover:bg-[#7BB530] hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:scale-100"
                  >
                    {isSending ? t.contact.sending : t.contact.submit}
                  </Button>
                </motion.div>
                {formStatus ? (
                  <motion.p
                    variants={fadeInUp}
                    role={formStatus.type === "error" ? "alert" : "status"}
                    className={`rounded-md px-4 py-3 text-sm leading-6 ${
                      formStatus.type === "success"
                        ? "bg-[#8DC63F]/10 text-[#416f13]"
                        : "bg-red-50 text-red-700"
                    }`}
                  >
                    {formStatus.message}
                  </motion.p>
                ) : null}
              </motion.form>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Floating WhatsApp Button */}
      <motion.a
        href={siteConfig.whatsappUrl}
        onClick={() => trackContactAction("whatsapp")}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t.contact.whatsappAria}
        whileHover={{ scale: 1.08, y: -3 }}
        whileTap={{ scale: 0.9 }}
        className="fixed bottom-6 right-6 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#8DC63F] text-white shadow-lg shadow-black/20 transition-all duration-300 hover:bg-[#7BB530] hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8DC63F] focus-visible:ring-offset-2 sm:bottom-8 sm:right-8"
      >
        <MessageCircle className="size-7" aria-hidden="true" />
      </motion.a>

      {/* Google Maps */}
      <motion.section {...fadeIn} viewport={{ once: true }} className="h-96">
        <motion.iframe
          whileHover={{ filter: "brightness(1.1)" }}
          transition={{ duration: 0.3 }}
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d798.2380674837043!2d10.206602200188096!3d36.84361914458492!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x12fd34e651b8385b%3A0x37fc92c771c5f233!2sPladet%20Emballages!5e0!3m2!1sfr!2stn!4v1755011321638!5m2!1sfr!2stn"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title={t.contact.mapsTitle}
        />
      </motion.section>

      {/* Footer */}
      <footer className="bg-black text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true }}
            className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4"
          >
            <motion.div variants={fadeIn}>
              <div className="flex items-center mb-4">
                <motion.a
                  href={`${t.homePath}#${t.sectionIds.home}`}
                  aria-label={t.footer.logoAria}
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.3 }}
                  className="inline-flex focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8BC34A]"
                >
                  <img src="/pladet-logo.png" alt="Pladet Emballages" className="h-12 w-auto object-contain" />
                </motion.a>
              </div>
              <p className="text-gray-400 text-sm">
                {t.footer.intro}
              </p>
            </motion.div>

            <motion.div variants={fadeInUp}>
              <h4 className="font-heading text-xl font-bold uppercase tracking-[0.08em] mb-4">{t.footer.products}</h4>
              <ul className="space-y-2 text-sm">
                {[
                  { name: t.productPage.footerProducts[0], href: locale === "en" ? "/en/products/5l-plastic-jerry-can" : "/produits/bidon-5l" },
                  { name: t.productPage.footerProducts[1], href: locale === "en" ? "/en/products/20l-plastic-jerry-can" : "/produits/bidon-20l" },
                  { name: t.productPage.footerProducts[2], href: locale === "en" ? "/en/products/29-21-one-piece-pet-cap" : "/produits/bouchon-29-21-monopiece" },
                  { name: t.productPage.footerProducts[3], href: locale === "en" ? "/en/products/35mm-plastic-cap" : "/produits/bouchon-35mm" },
                  { name: t.productPage.footerProducts[4], href: locale === "en" ? "/en/products/38mm-plastic-handle" : "/produits/poignee-38mm" },
                ].map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <motion.div whileHover={{ x: 4 }} transition={{ duration: 0.2 }}>
                      <Link
                        href={link.href}
                        className="text-gray-400 hover:text-[#8BC34A] transition-colors duration-300 inline-block text-left"
                      >
                        {link.name}
                      </Link>
                    </motion.div>
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div variants={fadeInUp}>
              <h4 className="font-heading text-xl font-bold uppercase tracking-[0.08em] mb-4">{t.footer.contact}</h4>
              <ul className="space-y-3 text-sm text-gray-400">
                <li className="flex items-start gap-3">
                  <Phone className="mt-0.5 size-4 shrink-0 text-[#8BC34A]" />
                  <span className="flex flex-col gap-1">
                    <a
                      href={siteConfig.phonePrimaryHref}
                      onClick={() => trackContactAction("phone_primary")}
                      className="transition-colors duration-300 hover:text-[#8BC34A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8BC34A]"
                    >
                      {siteConfig.phonePrimary}
                    </a>
                    <a
                      href={siteConfig.phoneSecondaryHref}
                      onClick={() => trackContactAction("phone_secondary")}
                      className="transition-colors duration-300 hover:text-[#8BC34A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8BC34A]"
                    >
                      {siteConfig.phoneSecondary}
                    </a>
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <Mail className="mt-0.5 size-4 shrink-0 text-[#8BC34A]" />
                  <a
                    href={siteConfig.emailHref}
                    onClick={() => trackContactAction("email")}
                    className="break-all transition-colors duration-300 hover:text-[#8BC34A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8BC34A]"
                  >
                    {siteConfig.email}
                  </a>
                </li>
                <li className="flex items-start gap-3">
                  <MapPin className="mt-0.5 size-4 shrink-0 text-[#8BC34A]" />
                  <a
                    href={siteConfig.mapsUrl}
                    onClick={() => trackContactAction("google_maps")}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors duration-300 hover:text-[#8BC34A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8BC34A]"
                  >
                    {siteConfig.address}
                  </a>
                </li>
              </ul>
            </motion.div>

            <motion.div variants={scaleIn}>
              <h4 className="font-heading text-xl font-bold uppercase tracking-[0.08em] mb-4">{t.footer.follow}</h4>
              <div className="flex space-x-4">
                <motion.a
                  whileHover={{ scale: 1.25, y: -4 }}
                  transition={{ duration: 0.3 }}
                  href={siteConfig.social.facebookUrl}
                  onClick={() => trackEvent("social_click", { network: "facebook" })}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={t.topBar.facebookLabel}
                  className="text-gray-400 hover:text-[#8BC34A] transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8BC34A]"
                >
                  <Facebook size={20} />
                </motion.a>
                {siteConfig.social.linkedinUrl ? (
                  <motion.a
                    whileHover={{ scale: 1.25, y: -4 }}
                    transition={{ duration: 0.3 }}
                    href={siteConfig.social.linkedinUrl}
                    onClick={() => trackEvent("social_click", { network: "linkedin" })}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={t.topBar.linkedinLabel}
                    className="text-gray-400 transition-colors duration-300 hover:text-[#8BC34A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8BC34A]"
                  >
                    <Linkedin size={20} />
                  </motion.a>
                ) : (
                  <motion.span
                    whileHover={{ scale: 1.15, y: -3 }}
                    transition={{ duration: 0.3 }}
                    aria-label="LinkedIn Pladet Emballages à configurer"
                    title="LinkedIn à configurer"
                    className="text-gray-600"
                  >
                    <Linkedin size={20} />
                  </motion.span>
                )}
              </div>
            </motion.div>
          </motion.div>

          <motion.div {...fadeIn} viewport={{ once: true }} className="border-t border-gray-800 mt-8 pt-8 text-center">
            <p className="text-gray-400 text-sm">© 2026 Pladet Emballages. {t.footer.rights}</p>
          </motion.div>
        </div>
      </footer>
    </div>
  )
}

