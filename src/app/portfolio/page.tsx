import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PageHeader } from "@/components/PageHeader";
import { CTA } from "@/components/sections/CTA";
import { PortfolioGrid } from "@/components/PortfolioGrid";

export const metadata: Metadata = {
  title: "포트폴리오 — 200+ 설계 사례 중 대표작",
  description:
    "설계공모·숙박시설·상가·주택·리모델링 5개 분야의 대표 프로젝트. 카테고리별 필터로 이수가 진행한 설계 사례를 살펴보실 수 있습니다.",
};

export default function PortfolioPage() {
  return (
    <>
      <Navbar />

      <PageHeader
        preHeadline="PORTFOLIO"
        heading="200+ 설계 사례 중 대표작"
        description="설계공모·숙박·상가·주택·리모델링까지 — 카테고리별로 필터해 보실 수 있습니다. 각 프로젝트는 클릭 시 도면·사진 갤러리로 이어집니다."
      />

      <section className="bg-cream py-16 md:py-24">
        <div className="container-narrow">
          <PortfolioGrid />
        </div>
      </section>

      <CTA />
      <Footer />
    </>
  );
}
