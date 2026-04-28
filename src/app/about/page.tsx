import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Phone, MapPin } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PageHeader } from "@/components/PageHeader";
import { CTA } from "@/components/sections/CTA";
import { InstagramIcon } from "@/components/icons/InstagramIcon";
import { values } from "@/data/values";
import { stats } from "@/data/about";
import { contact } from "@/data/site";

export const metadata: Metadata = {
  title: "회사 소개 — 200+ 설계 경험의 이재길 건축사",
  description:
    "건축사 사무소 이수는 이재길 대표 건축사가 운영하는 울산 기반 건축사사무소. 설계공모·숙박·상가·주택·리모델링 5개 분야에서 200건 이상의 설계 경험을 쌓아왔습니다.",
};

export default function AboutPage() {
  return (
    <>
      <Navbar />

      <PageHeader
        preHeadline="ABOUT"
        heading="이쁜 곳만이 아니라, 끝까지 합리적인 설계"
        description="설계가 끝나는 지점이 아니라, 시공이 시작되는 지점에서 진짜가 보입니다. 이수가 200건의 경험에서 다듬어온 기준입니다."
      />

      {/* Career Story */}
      <section className="bg-cream py-20 md:py-32">
        <div className="container-narrow">
          <div className="grid lg:grid-cols-12 gap-12">
            <div className="lg:col-span-4">
              <div className="text-xs font-mono tracking-[0.3em] text-gold-600 mb-5">
                FOUNDER
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-charcoal-900 leading-tight">
                {contact.representative}
              </h2>
              <div className="mt-8 space-y-3 text-sm text-muted">
                <div className="flex items-center gap-2">
                  <Phone className="size-4 text-gold-500" />
                  <a
                    href={`tel:${contact.phone.replace(/-/g, "")}`}
                    className="hover:text-gold-600 transition-colors"
                  >
                    {contact.phone}
                  </a>
                </div>
                <div className="flex items-start gap-2">
                  <MapPin className="size-4 text-gold-500 mt-0.5 shrink-0" />
                  <a
                    href={contact.social.naverPlace}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-gold-600 transition-colors"
                  >
                    {contact.address}
                  </a>
                </div>
                <div className="flex items-center gap-2">
                  <InstagramIcon className="size-4 text-gold-500" />
                  <a
                    href={contact.social.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-gold-600 transition-colors"
                  >
                    @arch2su
                  </a>
                </div>
              </div>
            </div>

            <div className="lg:col-span-8 space-y-6 text-lg text-charcoal-900 leading-relaxed">
              <p>
                건축사 사무소 이수는 <strong className="text-gold-600">이재길 대표 건축사</strong>가 운영하는 울산 기반의 건축사사무소입니다. 설계공모, 숙박시설, 상가, 주택, 리모델링까지 5개 분야에서 <strong>200건 이상의 설계 경험</strong>을 쌓아왔습니다.
              </p>
              <p>
                건물의 이쁜 곳에만 치중하지 않습니다. 시공사·시행사·건축주가 현장에서 마주칠 모든 단계를 함께 고민하고, <strong className="text-charcoal-900">실용적이고 합리적인 공사가 진행되도록 곁에서 도와주는 건축사</strong>. 그것이 이수가 지키는 원칙입니다.
              </p>
              <p>
                도면이 예쁘다고 좋은 건축이 아닙니다. 현장에서 시공사·건축주가 부딪히는 문제까지 미리 풀어 두는 설계가 진짜 도면이라고 믿습니다. 한 번 인연 맺은 건축주와는 사용 승인 이후 수선·증축까지 길게 동행합니다.
              </p>
              <p className="text-base text-muted italic pt-4 border-l-2 border-gold-500 pl-5">
                "설계가 끝나는 지점이 아니라, 시공이 시작되는 지점에서 진짜가 보입니다."
                <br />
                — {contact.representative}
              </p>
            </div>
          </div>

          {/* Stats row */}
          <div className="mt-20 grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 pt-16 border-t border-charcoal-200">
            {stats.map((stat) => (
              <div key={stat.label}>
                <div className="h-px w-12 bg-gold-500 mb-5" />
                <div className="text-4xl md:text-5xl font-bold tracking-tight mb-3 text-charcoal-900">
                  {stat.value}
                </div>
                <div className="text-sm text-muted leading-snug">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4 Values */}
      <section className="bg-charcoal-900 text-white py-20 md:py-32">
        <div className="container-narrow">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="text-xs font-mono tracking-[0.3em] text-gold-400 mb-5">
              FOUR PRINCIPLES
            </div>
            <h2 className="text-3xl md:text-5xl font-bold leading-tight">
              이수가 지키는
              <br />
              네 가지 기준
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6 md:gap-8">
            {values.map((value) => (
              <div
                key={value.label}
                className="bg-charcoal-800/60 border border-white/10 rounded-2xl p-8 md:p-10 hover:border-gold-500/50 transition-colors"
              >
                <div className="flex items-start gap-5">
                  <span className="text-sm font-mono text-gold-400 tracking-widest pt-2">
                    {value.label}
                  </span>
                  <div className="flex-1">
                    <h3 className="text-2xl md:text-3xl font-bold mb-4 text-gold-300">
                      {value.title}
                    </h3>
                    <p className="text-base md:text-lg text-white/75 leading-relaxed">
                      {value.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-16">
            <Link
              href="/process"
              className="inline-flex items-center gap-2 text-sm font-semibold text-white border-b-2 border-white pb-1 hover:text-gold-400 hover:border-gold-400 transition-colors"
            >
              진행 절차 자세히 보기
              <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>
      </section>

      <CTA />
      <Footer />
    </>
  );
}
