import type { Metadata } from "next";
import { Mail, Phone, MapPin, Clock, BookOpen } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PageHeader } from "@/components/PageHeader";
import { ContactForm } from "@/components/ContactForm";
import { InstagramIcon } from "@/components/icons/InstagramIcon";
import { contact } from "@/data/site";

export const metadata: Metadata = {
  title: "설계 문의 — 건축사와 직접 상담하세요",
  description:
    "대지·예산·일정만 알려주시면 부지 가능성과 사업성에 대한 현실적인 첫 답변을 무료로 드립니다. 설계공모·숙박·상가·주택·리모델링 모두 상담 가능.",
};

export default function ContactPage() {
  return (
    <>
      <Navbar />

      <PageHeader
        preHeadline="CONTACT"
        heading="건축사와 직접 상담하세요"
        description="대지·예산·일정만 알려주시면 부지 가능성과 사업성에 대한 현실적인 첫 답변을 드립니다. 도면 검토·자문 단일 항목 상담도 가능합니다."
      />

      <section className="bg-cream py-16 md:py-24">
        <div className="container-narrow">
          <div className="grid lg:grid-cols-12 gap-12 max-w-6xl mx-auto">
            {/* Contact Info */}
            <aside className="lg:col-span-4 space-y-8">
              <div>
                <div className="text-xs font-mono tracking-[0.3em] text-gold-600 mb-3">
                  GET IN TOUCH
                </div>
                <h2 className="text-2xl md:text-3xl font-bold text-charcoal-900 leading-tight mb-4">
                  무엇을 어떻게 지을지,
                  <br />
                  같이 정리해드립니다
                </h2>
                <p className="text-base text-muted leading-relaxed">
                  대지가 있어도, 없어도 괜찮습니다. 어떤 건물을 어떻게 운영·사용하고 싶으신지만 알려주시면 부지 가능성과 사업성을 함께 검토해드립니다.
                </p>
              </div>

              <ul className="space-y-5">
                <ContactItem icon={<Phone className="size-5" />} label={contact.phoneLabel}>
                  <a
                    href={`tel:${contact.phone.replace(/-/g, "")}`}
                    className="hover:text-gold-600 transition-colors"
                  >
                    {contact.phone}
                  </a>
                </ContactItem>
                <ContactItem icon={<Mail className="size-5" />} label="이메일">
                  <a
                    href={`mailto:${contact.email}`}
                    className="hover:text-gold-600 transition-colors break-all"
                  >
                    {contact.email}
                  </a>
                </ContactItem>
                <ContactItem icon={<MapPin className="size-5" />} label="사무실">
                  <a
                    href={contact.social.naverPlace}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-gold-600 transition-colors"
                  >
                    {contact.address}
                  </a>
                </ContactItem>
                <ContactItem icon={<BookOpen className="size-5" />} label="블로그">
                  <a
                    href={contact.social.blog}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-gold-600 transition-colors"
                  >
                    네이버 블로그
                  </a>
                </ContactItem>
                <ContactItem icon={<InstagramIcon className="size-5" />} label="인스타그램">
                  <a
                    href={contact.social.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-gold-600 transition-colors"
                  >
                    @arch2su
                  </a>
                </ContactItem>
                <ContactItem icon={<Clock className="size-5" />} label="응답 시간">
                  <span>영업일 기준 1~2일 내</span>
                </ContactItem>
              </ul>

              <div className="bg-charcoal-900 text-white rounded-2xl p-6 md:p-8">
                <div className="text-xs font-mono tracking-[0.2em] text-gold-400 mb-3">
                  TIP
                </div>
                <p className="text-sm leading-relaxed text-white/85">
                  처음 문의 시에는 간단한 메모만 있어도 충분합니다. 부지 주소(있다면), 원하시는 건물 종류·규모, 일정·예산 감만 알려주시면 첫 답변 드릴 수 있습니다.
                </p>
              </div>
            </aside>

            {/* Form */}
            <main className="lg:col-span-8">
              <div className="bg-white rounded-3xl border border-charcoal-200 p-6 md:p-10 lg:p-12 shadow-sm">
                <ContactForm />
              </div>
            </main>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}

function ContactItem({
  icon,
  label,
  children,
}: {
  icon: React.ReactNode;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <li className="flex items-start gap-4">
      <div className="size-10 rounded-full bg-gold-100 flex items-center justify-center text-gold-600 shrink-0">
        {icon}
      </div>
      <div>
        <div className="text-xs text-muted uppercase tracking-wider mb-1">
          {label}
        </div>
        <div className="text-base text-charcoal-900 font-medium">{children}</div>
      </div>
    </li>
  );
}
