/**
 * 건축사 사무소 이수 (arch2su) 사이트 콘텐츠 데이터
 * 카피·연락처·메뉴 등 사이트 전반의 콘텐츠를 한 곳에서 관리합니다.
 * 텍스트 수정은 이 파일만 편집하면 사이트 전체에 반영됩니다.
 */

export const siteConfig = {
  name: "이수 건축사사무소",
  legalName: "건축사 사무소 이수",
  tagline: "실용적이고 합리적인 설계",
  description:
    "200+ 설계 경험의 이재길 건축사. 설계공모·숙박·상가·주택·리모델링 5개 분야에 특화된 울산 건축사사무소.",
  url: "https://arch2su.com",
};

export const contact = {
  email: "splendid99@gmail.com",
  phone: "010-7257-2607",
  phoneLabel: "대표 건축사 직통",
  representative: "이재길 대표 건축사",
  address: "울산광역시 남구 신정로 152 울산건축사회관 2층 202호",
  social: {
    blog: "https://blog.naver.com/leejeagil",
    instagram: "https://www.instagram.com/arch2su/",
    naverPlace: "https://naver.me/x3jPVt5R",
  },
};

export const navigation = [
  { label: "홈", href: "/" },
  { label: "회사 소개", href: "/about" },
  { label: "포트폴리오", href: "/portfolio" },
  { label: "진행 절차", href: "/process" },
  { label: "문의", href: "/contact" },
];

export const cta = {
  primary: { label: "설계 문의", href: "/contact" },
  topNav: { label: "설계 문의", href: "/contact" },
};
