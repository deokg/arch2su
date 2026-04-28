"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight, Phone } from "lucide-react";
import { contact } from "@/data/site";

export function CTA() {
  return (
    <section className="bg-charcoal-900 relative overflow-hidden">
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            "radial-gradient(circle at 25% 50%, rgba(184,92,31,0.25) 0%, transparent 50%), radial-gradient(circle at 75% 80%, rgba(184,92,31,0.15) 0%, transparent 50%)",
        }}
      />

      <div className="container-narrow relative py-20 md:py-28">
        <div className="text-center max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5 }}
            className="text-xs font-mono tracking-[0.3em] text-gold-400 mb-5"
          >
            START YOUR DESIGN
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl md:text-5xl font-bold text-white tracking-tight leading-tight"
          >
            지금, 건축사와 직접 상담해 보세요
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-6 text-base md:text-lg text-white/85 leading-relaxed"
          >
            대지·예산·일정만 알려주시면 부지 가능성과 사업성에 대한
            <br className="hidden md:block" /> 현실적인 첫 답변을 무료로 드립니다.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-10 flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-gold-500 hover:bg-gold-600 px-8 py-4 text-base md:text-lg font-semibold text-white transition shadow-lg shadow-gold-500/30"
            >
              설계 문의 보내기
              <ArrowRight className="size-5" />
            </Link>
            <a
              href={`tel:${contact.phone.replace(/-/g, "")}`}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur border border-white/30 px-8 py-4 text-base md:text-lg font-semibold text-white transition"
            >
              <Phone className="size-5" />
              {contact.phone}
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
