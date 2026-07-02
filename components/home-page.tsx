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

const navItems = [
  { id: "accueil", label: "Accueil" },
  { id: "a-propos", label: "À propos" },
  { id: "produits", label: "Produits" },
  { id: "partenaires", label: "Nos références" },
  { id: "certifications", label: "Certifications" },
  { id: "contact", label: "Contact" },
]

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
  { name: "SFBT", logo: "/sfbt logo.png", alt: "Logo SFBT" },
]

type FormStatus = {
  type: "success" | "error"
  message: string
} | null

export default function PladetEmballages() {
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
      setFormStatus({ type: "error", message: "Veuillez remplir tous les champs obligatoires." })
      return
    }

    const missingConfig = Object.entries(emailJsConfig).filter(([, value]) => !value)
    if (missingConfig.length > 0) {
      setFormStatus({
        type: "error",
        message: `L'envoi n'a pas abouti. Merci de nous contacter directement par e-mail à ${siteConfig.email} ou par téléphone au ${siteConfig.phoneDisplay}.`,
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
        message: "Votre message a été envoyé avec succès. Nous vous répondrons dans les plus brefs délais.",
      })
      trackEvent("contact_form_success")
      setFormData({ name: "", email: "", message: "" })
    } catch (error) {
      if (process.env.NODE_ENV !== "production") {
        console.error("Erreur EmailJS:", error)
      }
      setFormStatus({
        type: "error",
        message: `L'envoi n'a pas abouti. Merci de nous contacter directement par e-mail à ${siteConfig.email} ou par téléphone au ${siteConfig.phoneDisplay}.`,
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
    trackEvent("contact_action", { method })
  }

  return (
    <div className="min-h-screen bg-white relative">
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
            <p className="font-medium tracking-[0.08em] text-white/80">Bienvenue chez Pladet Emballages</p>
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
                aria-label="Facebook Pladet Emballages"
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
                  aria-label="Suivre Pladet Emballages sur LinkedIn"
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
          <div className="relative flex justify-between items-center h-[84px]">
            <div className="flex items-center">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
                transition={{ duration: 0.2 }}
                type="button"
                onClick={() => scrollToSection("accueil")}
                aria-label="Retour à la section accueil"
                className="inline-flex items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8DC63F] focus-visible:ring-offset-2"
              >
                <img
                  src="/pladet-logo.png"
                  alt="Pladet Emballages"
                  className={`w-auto max-w-[170px] object-contain transition-all duration-300 sm:max-w-none ${scrolled ? "h-14" : "h-[68px]"}`}
                />
              </motion.button>
            </div>

            <div className="hidden md:block">
              <div className="ml-10 flex items-center space-x-5 lg:space-x-10">
                {navItems.map((item) => (
                  <motion.button
                    key={item.id}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => scrollToSection(item.id)}
                    className="relative px-2 py-2 text-[15px] font-semibold uppercase tracking-[0.08em] text-gray-900 transition-colors duration-300 ease-out hover:text-[#6b9d2b] group lg:text-base"
                  >
                    {item.label}
                    <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#8DC63F] transition-all duration-300 group-hover:w-full"></span>
                  </motion.button>
                ))}
              </div>
            </div>

            <div className="absolute right-0 top-1/2 z-20 block -translate-y-1/2 md:hidden">
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                aria-label={isMenuOpen ? "Fermer le menu" : "Ouvrir le menu"}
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
            className="md:hidden"
          >
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white shadow-lg border-t border-gray-100">
              {navItems.map((item, index) => (
                <motion.button
                  key={item.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05, duration: 0.3 }}
                  whileHover={{ x: 8 }}
                  onClick={() => scrollToSection(item.id)}
                  className="block w-full px-3 py-3 text-left text-sm font-semibold uppercase tracking-[0.08em] text-gray-800 transition-colors duration-300 ease-out hover:bg-gray-50 hover:text-[#8DC63F]"
                >
                  {item.label}
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}
      </motion.header>

      {/* Hero Section */}
      <section
        id="accueil"
        className="relative flex min-h-[calc(100svh-84px)] items-center overflow-hidden bg-black bg-cover bg-center md:min-h-[calc(100svh-120px)]"
        style={{
          backgroundImage: "linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.7)), url('/industrial-plastic-containers.png')",
        }}
      >
        <video
          className="absolute inset-0 h-full w-full object-cover"
          src="/pladet.mp4"
          poster="/industrial-plastic-containers.png"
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
                    initial={false}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3, duration: 0.6, ease: "easeOut" }}
                    className="font-heading text-4xl font-extrabold uppercase leading-[1.04] tracking-[0.01em] text-white sm:text-5xl md:text-6xl lg:text-6xl"
                  >
                    Solutions
                    <br />
                    d’Emballage
                  </motion.h1>
                </div>
              </div>

              {/* Subtitle */}
              <motion.p
                initial={false}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.6, ease: "easeOut" }}
                className="mb-10 max-w-[21rem] break-words text-sm leading-7 text-gray-200 sm:max-w-2xl sm:text-lg sm:leading-8 md:text-xl"
              >
                Votre partenaire de confiance pour des solutions d'emballage plastique innovantes et durables
              </motion.p>

              {/* CTA Button */}
              <motion.div
                initial={false}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.7, duration: 0.6, ease: "easeOut" }}
                className="flex w-full max-w-[22rem] flex-col gap-3 sm:w-auto sm:max-w-none sm:flex-row sm:items-center"
              >
                <Button
                  onClick={() => scrollToSection("contact")}
                  className="h-12 w-full rounded-md bg-[#8DC63F] hover:bg-[#7BB530] text-[#1A1A1A] px-8 text-sm font-bold uppercase tracking-[0.08em] transition-all duration-300 hover:scale-105 hover:shadow-xl sm:w-auto sm:px-10"
                >
                  Nous Contacter
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => scrollToSection("produits")}
                  className="h-12 w-full rounded-md border border-[#8DC63F] bg-transparent px-8 text-sm font-bold uppercase tracking-[0.08em] text-white transition-all duration-300 hover:scale-105 hover:border-[#8DC63F] hover:bg-[#8DC63F] hover:text-[#1A1A1A] sm:w-auto sm:px-10"
                >
                  Voir nos Produits
                </Button>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Produits */}
      <section id="produits" className="bg-white py-20 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            {...fadeIn}
            viewport={{ once: true }}
            className="mb-14 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between"
          >
            <div className="max-w-3xl">
              <p className="mb-4 text-sm font-semibold uppercase tracking-[0.18em] text-[#5f8f20]">Catalogue</p>
              <motion.h2
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                viewport={{ once: true }}
                className="font-heading text-5xl font-bold uppercase tracking-[0.03em] text-black sm:text-6xl"
              >
                Nos Produits
              </motion.h2>
              <motion.div {...scaleIn} viewport={{ once: true }} className="mt-6 h-1 w-24 bg-[#8BC34A]" />
              <p className="mt-8 text-lg leading-8 text-gray-700">
                Découvrez nos principales solutions d'emballage plastique, conçues pour répondre aux exigences des
                secteurs industriels.
              </p>
            </div>
            <a
              href={siteConfig.cataloguePdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              download
              title="Télécharger le catalogue Pladet Emballages au format PDF"
              onClick={() => trackEvent("catalogue_download", { file_name: "catalogue-pladet-emballages.pdf" })}
              className="inline-flex w-fit items-center justify-center rounded-md border border-neutral-900 px-5 py-3 text-sm font-bold uppercase tracking-[0.08em] text-neutral-950 transition hover:bg-neutral-950 hover:text-white"
            >
              Télécharger le catalogue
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
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </motion.div>
        </div>
      </section>

      {/* Separator */}
      <Separator />

      {/* À Propos */}
      <section id="a-propos" className="py-[100px] bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeIn} viewport={{ once: true }} className="text-center mb-16">
            <motion.h2
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              viewport={{ once: true }}
              className="font-heading text-5xl font-bold uppercase tracking-[0.03em] text-black mb-6"
            >
              À Propos de Nous
            </motion.h2>
            <motion.div {...scaleIn} viewport={{ once: true }} className="w-24 h-1 bg-[#8BC34A] mx-auto mb-8" />
          </motion.div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div {...fadeInUp} viewport={{ once: true }}>
              <motion.img
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.3 }}
                src="/products.png"
                alt="Produits plastiques fabriqués par Pladet Emballages"
                loading="lazy"
                decoding="async"
                className="rounded-lg shadow-lg w-full object-contain hover:shadow-xl transition-shadow duration-500"
              />
            </motion.div>
            <motion.div {...fadeIn} viewport={{ once: true }}>
              <h3 className="font-heading text-3xl font-bold uppercase tracking-[0.03em] text-black mb-6">
                Depuis 2006
              </h3>
              <p className="max-w-2xl text-gray-700 mb-6 leading-relaxed">
                Pladet Emballages est une entreprise tunisienne spécialisée dans la fabrication de produits plastiques destinés aux professionnels et aux industriels, notamment les bidons, les bouchons et les poignées. Présente sur le marché depuis 2006, notre société s’est construite autour d’un engagement constant envers la qualité, la fiabilité et la satisfaction client. Grâce à notre savoir-faire industriel et à notre capacité à assurer une production régulière, nous accompagnons nos clients avec des produits pratiques, résistants et adaptés aux exigences de leurs activités.
              </p>
              <motion.div
                variants={staggerContainer}
                initial="initial"
                whileInView="whileInView"
                viewport={{ once: true }}
                className="grid grid-cols-3 gap-6 mt-8"
              >
                {[
                  { icon: Award, title: "Depuis 2006" },
                  { icon: Users, title: "500+ Clients Satisfaits" },
                  {
                    icon: ShieldCheck,
                    title: "Exigence qualité",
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
      <section id="partenaires" className="py-[100px] bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeIn} viewport={{ once: true }} className="text-center mb-16">
            <motion.h2
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              viewport={{ once: true }}
              className="font-heading text-5xl font-bold uppercase tracking-[0.03em] text-black mb-6"
            >
              Ils nous ont fait confiance
            </motion.h2>
            <motion.div {...scaleIn} viewport={{ once: true }} className="w-24 h-1 bg-[#8BC34A] mx-auto mb-8" />
            <p className="text-gray-700 max-w-3xl mx-auto">
              Des entreprises de référence ont choisi Pladet Emballages pour leurs besoins en conditionnement plastique.
            </p>
          </motion.div>

          <div className="relative overflow-hidden px-8 py-4 sm:px-10">
            <motion.div
              animate={{ x: ["0%", "-50%"] }}
              transition={{ duration: 28, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
              whileHover={{ animationPlayState: "paused" }}
              className="flex w-max"
            >
              {[0, 1].map((groupIndex) => (
                <div key={groupIndex} className="flex shrink-0 gap-6 px-3 sm:gap-8 sm:px-4">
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
      <section id="certifications" className="py-[100px] bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeIn} viewport={{ once: true }} className="text-center mb-16">
            <motion.h2
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              viewport={{ once: true }}
              className="font-heading text-5xl font-bold uppercase tracking-[0.03em] text-black mb-6"
            >
              Nos Certifications
            </motion.h2>
            <motion.div {...scaleIn} viewport={{ once: true }} className="w-24 h-1 bg-[#8BC34A] mx-auto mb-8" />
            <p className="text-gray-700 max-w-3xl mx-auto">
              Nos certifications témoignent de notre engagement envers la qualité et le respect des normes
              internationales.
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
                desc: "Certification Qualité",
                logo: "/score-logo.png",
                bgColor: "bg-blue-50",
              },
              {
                name: "ELU Brand Award",
                desc: "Marque de l'Année 2024-2025",
                logo: "/elu-brand-award.png",
                bgColor: "bg-yellow-50",
              },
              {
                name: "ELU Brand Award",
                desc: "Marque de l'Année 2025-2026",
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
      <section id="contact" className="py-[100px] bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeIn} viewport={{ once: true }} className="text-center mb-16">
            <motion.h2
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              viewport={{ once: true }}
              className="font-heading text-5xl font-bold uppercase tracking-[0.03em] text-black mb-6"
            >
              Contactez-Nous
            </motion.h2>
            <motion.div {...scaleIn} viewport={{ once: true }} className="w-24 h-1 bg-[#8BC34A] mx-auto mb-8" />
            <p className="text-gray-700 max-w-3xl mx-auto">
              Prêt à discuter de votre projet ? Notre équipe est là pour vous accompagner dans vos besoins d'emballage.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-12">
            <motion.div {...fadeInUp} viewport={{ once: true }}>
              <h3 className="font-heading text-3xl font-bold uppercase tracking-[0.03em] text-black mb-6">
                Informations de Contact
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
                    placeholder="Votre nom"
                    aria-label="Votre nom"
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
                    placeholder="Votre email"
                    aria-label="Votre email"
                    className="w-full"
                    required
                  />
                </motion.div>
                <motion.div variants={fadeInUp}>
                  <Textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="Votre message"
                    aria-label="Votre message"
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
                    {isSending ? "Envoi en cours..." : "Envoyer le Message"}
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
        aria-label="Contacter Pladet Emballages sur WhatsApp"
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
          title="Localisation Pladet Emballages"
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
                  href="/#accueil"
                  aria-label="Retour à l'accueil de Pladet Emballages"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.3 }}
                  className="inline-flex focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8BC34A]"
                >
                  <img src="/pladet-logo.png" alt="Pladet Emballages" className="h-12 w-auto object-contain" />
                </motion.a>
              </div>
              <p className="text-gray-400 text-sm">
                Votre partenaire de confiance pour des solutions d'emballage plastique innovantes et durables.
              </p>
            </motion.div>

            <motion.div variants={fadeInUp}>
              <h4 className="font-heading text-xl font-bold uppercase tracking-[0.08em] mb-4">Produits</h4>
              <ul className="space-y-2 text-sm">
                {[
                  { name: "Bidon 5 L", href: "/produits/bidon-5l" },
                  { name: "Bidon 20 L", href: "/produits/bidon-20l" },
                  { name: "Bouchon 29/21", href: "/produits/bouchon-29-21-monopiece" },
                  { name: "Bouchon 35 mm", href: "/produits/bouchon-35mm" },
                  { name: "Poignée 38 mm", href: "/produits/poignee-38mm" },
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
              <h4 className="font-heading text-xl font-bold uppercase tracking-[0.08em] mb-4">CONTACT</h4>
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
              <h4 className="font-heading text-xl font-bold uppercase tracking-[0.08em] mb-4">Suivez-Nous</h4>
              <div className="flex space-x-4">
                <motion.a
                  whileHover={{ scale: 1.25, y: -4 }}
                  transition={{ duration: 0.3 }}
                  href={siteConfig.social.facebookUrl}
                  onClick={() => trackEvent("social_click", { network: "facebook" })}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook Pladet Emballages"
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
                    aria-label="Suivre Pladet Emballages sur LinkedIn"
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
            <p className="text-gray-400 text-sm">© 2026 Pladet Emballages. Tous droits réservés.</p>
          </motion.div>
        </div>
      </footer>
    </div>
  )
}

