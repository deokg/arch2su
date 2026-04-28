import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PageHeader } from "@/components/PageHeader";
import { CTA } from "@/components/sections/CTA";
import { processSection, processSteps } from "@/data/process";

const processFAQ = [
  {
    q: "초기 상담은 비용이 드나요?",
    a: "초기 상담은 무료입니다. 부지·예산·일정만 알려주시면 부지 가능성과 사업성에 대한 현실적인 첫 답변을 드립니다.",
  },
  {
    q: "설계 비용은 어떻게 산정되나요?",
    a: "건물 종류·규모·복잡도에 따라 달라지며, 1차 미팅 후 견적을 정식으로 드립니다. 설계 표준 요율을 기준으로 협의합니다.",
  },
  {
    q: "시공사 추천도 받을 수 있나요?",
    a: "원하시면 함께 일해 본 신뢰할 수 있는 시공사들을 추천해 드립니다. 시공사를 별도로 정하셔도 시공 자문·감리는 본 사무소가 진행합니다.",
  },
  {
    q: "기존에 받아둔 도면이 있는데 검토만 받을 수 있나요?",
    a: "가능합니다. 도면 검토·법규 검토·시공성 검토 등 단일 항목 자문도 진행합니다. 검토 범위에 따라 별도 견적을 드립니다.",
  },
  {
    q: "준공 후 사후 관리는 어디까지 되나요?",
    a: "사용 승인 이후에도 수선·개조·증축·리모델링 자문까지 진행합니다. 한 번 인연 맺은 건축주와는 길게 동행하는 것이 이수의 원칙입니다.",
  },
];

export default function ProcessPage() {
  return (
    <>
      <Navbar />

      <PageHeader
        preHeadline="WORK PROCESS"
        heading="설계는 도면이 아니라 대화에서 시작됩니다"
        description="초기 상담에서 사용 승인까지 — 5단계로 동행합니다."
      />

      {/* Steps */}
      <section className="bg-cream py-20 md:py-28">
        <div className="container-narrow">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <p className="text-base md:text-lg text-muted leading-relaxed">
              {processSection.subheading}
            </p>
          </div>

          <ol className="space-y-4 md:space-y-6 max-w-4xl mx-auto">
            {processSteps.map((step) => (
              <li
                key={step.step}
                className="bg-white rounded-2xl p-6 md:p-10 border border-charcoal-200 flex gap-5 md:gap-8"
              >
                <div className="flex-none size-12 md:size-14 rounded-full bg-gold-500 text-white flex items-center justify-center font-bold text-sm md:text-base shadow-lg shadow-gold-500/30">
                  {step.step}
                </div>
                <div className="flex-1">
                  <div className="text-xs font-semibold text-gold-600 uppercase tracking-widest mb-2">
                    {step.role}
                  </div>
                  <h3 className="text-xl md:text-2xl font-bold text-charcoal-900 mb-3">
                    {step.title}
                  </h3>
                  <p className="text-base md:text-lg text-muted leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-charcoal-900 text-white py-20 md:py-28">
        <div className="container-narrow">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <div className="text-xs font-mono tracking-[0.3em] text-gold-400 mb-5">
              FAQ
            </div>
            <h2 className="text-3xl md:text-4xl font-bold leading-tight">
              자주 묻는 질문
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6 md:gap-8 max-w-5xl mx-auto">
            {processFAQ.map((item) => (
              <div
                key={item.q}
                className="bg-charcoal-800/60 border border-white/10 rounded-2xl p-7 md:p-8"
              >
                <div className="flex items-start gap-3 mb-4">
                  <CheckCircle2 className="size-5 text-gold-400 shrink-0 mt-1" />
                  <h3 className="text-base md:text-lg font-bold text-gold-200 leading-snug">
                    {item.q}
                  </h3>
                </div>
                <p className="text-sm md:text-base text-white/70 leading-relaxed pl-8">
                  {item.a}
                </p>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-gold-500 hover:bg-gold-600 px-8 py-4 text-base md:text-lg font-semibold text-white transition shadow-lg shadow-gold-500/30"
            >
              설계 문의 보내기
              <ArrowRight className="size-5" />
            </Link>
          </div>
        </div>
      </section>

      <CTA />
      <Footer />
    </>
  );
}
