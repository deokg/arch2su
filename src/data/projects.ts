export const featuredSection = {
  preHeadline: "FEATURED PROJECTS",
  heading: "현장에서 검증된 설계",
  subheading:
    "최근 진행한 대표 프로젝트입니다. 전체 200건의 포트폴리오 중 일부를 추리고 있으며, 카테고리별 사례는 포트폴리오 페이지에서 확인하실 수 있습니다.",
};

export type Project = {
  slug: string;
  category: string;
  group:
    | "competition"
    | "lodging"
    | "residential"
    | "commercial"
    | "remodeling";
  title: string;
  location: string;
  year: string;
  scale: string;
  description: string;
  body?: string[];
  image: string;
  gallery?: string[];
  featured?: boolean;
  isCategory?: boolean;
};

const range = (slug: string, n: number) =>
  Array.from({ length: n }, (_, i) =>
    `/images/portfolio/${slug}/img-${String(i + 1).padStart(2, "0")}.jpg`
  );

export const projects: Project[] = [
  // ============== FEATURED (홈 노출용) ==============
  {
    slug: "sojunghan-house",
    category: "주택 설계",
    group: "residential",
    title: "송정동 단독주택 — 소중한家",
    location: "울산 송정동",
    year: "2023",
    scale: "단독주택",
    description:
      "가족 동선·채광·외부 정원을 우선으로 설계한 주택. 외관의 화려함보다 매일 머무는 공간의 합리성을 먼저 검토했습니다.",
    image: "/images/portfolio/sojunghan-house/img-01.jpg",
    gallery: range("sojunghan-house", 22),
    featured: true,
  },
  {
    slug: "viewrest-villa",
    category: "숙박시설 설계",
    group: "lodging",
    title: "구유동 뷰레스트 풀빌라",
    location: "울산 구유동",
    year: "2022",
    scale: "독채 풀빌라 / 운영형 숙박",
    description:
      "동해안 풍경을 100% 살리는 배치와 운영 동선을 함께 검토한 독채 풀빌라. 디벨로퍼·시공사와의 긴밀한 협업이 만든 결과물입니다.",
    image: "/images/portfolio/viewrest-villa/img-01.jpg",
    gallery: range("viewrest-villa", 12),
    featured: true,
  },
  {
    slug: "goheon-kindergarten",
    category: "설계공모",
    group: "competition",
    title: "송정 고헌유치원",
    location: "울산 송정동",
    year: "공모 2018 · 준공 2021",
    scale: "공공 유치원",
    description:
      "관급 설계공모 진행작. 어린이 동선·채광·외부 마당 활용을 우선 검토한 설계로, 설계안과 실제 준공 사진을 모두 정리했습니다.",
    image: "/images/portfolio/goheon-kindergarten/img-01.jpg",
    gallery: range("goheon-kindergarten", 9),
    featured: true,
  },
  {
    slug: "smos-gyeongju",
    category: "숙박시설 설계",
    group: "lodging",
    title: "스모스경주 펜션",
    location: "경상북도 경주",
    year: "2025",
    scale: "펜션 / 운영형 숙박",
    description:
      "기존 건물의 운영 효율과 게스트 동선까지 재설계한 펜션 리모델링. 같은 콘셉트의 신축·리모델링 의뢰가 자주 들어오는 사례입니다.",
    image: "/images/portfolio/smos-gyeongju/img-01.jpg",
    gallery: range("smos-gyeongju", 6),
    featured: true,
  },

  // ============== 설계공모 ==============
  {
    slug: "sangbuk-cultural-center",
    category: "설계공모",
    group: "competition",
    title: "상북농공단지 복합문화센터",
    location: "울산 울주군 상북면",
    year: "공모 진행작",
    scale: "복합문화센터",
    description:
      "농공단지 근로자·지역 주민 모두를 위한 복합문화센터 공모안. 단일 매스에 다양한 프로그램을 효율적으로 담는 방법을 제안했습니다.",
    image: "/images/portfolio/sangbuk-cultural-center/img-01.jpg",
    gallery: range("sangbuk-cultural-center", 3),
  },
  {
    slug: "gohneul-coastal-cafe",
    category: "설계공모",
    group: "competition",
    title: "고늘지구 해안카페",
    location: "울산 고늘지구",
    year: "공모 진행작",
    scale: "해안 카페",
    description:
      "해안 절경을 정면으로 받아내는 매스와 데크 구성. 외부 뷰 활용과 운영자 동선을 함께 풀어낸 공모안입니다.",
    image: "/images/portfolio/gohneul-coastal-cafe/img-01.jpg",
    gallery: range("gohneul-coastal-cafe", 6),
  },
  {
    slug: "jangsaengpo-artplex",
    category: "설계공모",
    group: "competition",
    title: "장생포 아트플렉스",
    location: "울산 남구 장생포",
    year: "공모 진행작",
    scale: "복합 문화시설",
    description:
      "장생포 일대의 산업 유산과 예술 공간을 잇는 복합문화 시설 공모안. 부지 맥락에 맞춘 매스와 동선을 제안했습니다.",
    image: "/images/portfolio/jangsaengpo-artplex/img-01.jpg",
    gallery: range("jangsaengpo-artplex", 2),
  },
  {
    slug: "blind-welfare-center",
    category: "설계공모",
    group: "competition",
    title: "울산 시각장애인 복지관",
    location: "울산",
    year: "공모 진행작",
    scale: "공공 복지관",
    description:
      "시각장애인 사용자 동선·촉각·음향 환경을 우선으로 검토한 복지관 설계 공모안. 보편적 접근성을 핵심 기준으로 풀어낸 설계입니다.",
    image: "/images/portfolio/blind-welfare-center/img-01.jpg",
    gallery: range("blind-welfare-center", 4),
  },

  // ============== 상가 / 상가주택 ==============
  {
    slug: "jinjang-neighborhood",
    category: "근린생활시설",
    group: "commercial",
    title: "진장동 근린생활시설",
    location: "울산 진장동",
    year: "준공",
    scale: "근린생활시설",
    description:
      "유동 인구·임차 수요를 분석한 상가 파사드와 1층 가시성을 우선한 근린생활시설 신축.",
    image: "/images/portfolio/jinjang-neighborhood/img-01.jpg",
    gallery: range("jinjang-neighborhood", 6),
  },
  {
    slug: "jinjang-office",
    category: "사옥 신축",
    group: "commercial",
    title: "진장동 사옥 신축",
    location: "울산 진장동",
    year: "준공",
    scale: "사옥",
    description:
      "기업 정체성을 외관·로비에 자연스럽게 담아낸 사옥 신축. 업무 동선과 임직원 휴게 공간의 균형을 함께 검토했습니다.",
    image: "/images/portfolio/jinjang-office/img-01.jpg",
    gallery: range("jinjang-office", 6),
  },
  {
    slug: "hogye-narrow-mixed",
    category: "협소 상가주택",
    group: "commercial",
    title: "호계동 협소상가주택",
    location: "울산 호계동",
    year: "준공",
    scale: "협소 상가주택",
    description:
      "협소한 토지에 1층 상가와 상부 주거를 함께 담아낸 사례. 좁은 면적에서 임대 수익과 거주 편의를 동시에 확보한 균형 설계입니다.",
    image: "/images/portfolio/hogye-narrow-mixed/img-01.jpg",
    gallery: range("hogye-narrow-mixed", 5),
  },
  {
    slug: "sinjeong-bank",
    category: "근린생활시설 (은행)",
    group: "commercial",
    title: "신정동 근린생활시설 — 은행",
    location: "울산 신정동",
    year: "설계 + 준공",
    scale: "은행 입점 근린생활시설",
    description:
      "1층 은행 입점을 위한 보안·접근성·가시성을 함께 풀어낸 설계. 설계안과 실제 준공 사진을 모두 정리했습니다.",
    image: "/images/portfolio/sinjeong-bank/img-01.jpg",
    gallery: range("sinjeong-bank", 6),
  },
  {
    slug: "sinjeong-mixed-design",
    category: "상가주택",
    group: "commercial",
    title: "신정동 상가주택 (설계안)",
    location: "울산 신정동",
    year: "설계 진행작",
    scale: "상가주택",
    description:
      "임대 수익성과 거주 편의성을 함께 고려한 상가주택 설계안. 실제 준공 사진은 추후 추가 업데이트 예정입니다.",
    image: "/images/portfolio/sinjeong-mixed-design/img-01.jpg",
    gallery: range("sinjeong-mixed-design", 3),
  },

  // ============== 주택 설계 ==============
  {
    slug: "songjeong-house-a",
    category: "단독주택",
    group: "residential",
    title: "송정동 단독주택 (a)",
    location: "울산 송정동",
    year: "설계 + 준공",
    scale: "단독주택",
    description:
      "송정동 단독주택 시리즈 중 한 사례. 가족 라이프 스타일과 토지 조건을 깊이 인터뷰한 후 한 분만을 위한 설계로 이어진 결과물.",
    image: "/images/portfolio/songjeong-house-a/img-01.jpg",
    gallery: range("songjeong-house-a", 7),
  },
  {
    slug: "sinjeong-multi-family",
    category: "다가구주택",
    group: "residential",
    title: "신정동 다가구주택",
    location: "울산 신정동",
    year: "준공",
    scale: "다가구주택",
    description:
      "임대 수익률·공실률·관리 편의성을 함께 검토한 다가구주택 설계. 입지에 맞춘 평면·세대 구성을 적용했습니다.",
    image: "/images/portfolio/sinjeong-multi-family/img-01.jpg",
    gallery: range("sinjeong-multi-family", 6),
  },
  {
    slug: "woojeong-duplex",
    category: "듀플렉스 하우스",
    group: "residential",
    title: "우정혁신도시 듀플렉스 하우스",
    location: "울산 우정혁신도시",
    year: "준공",
    scale: "듀플렉스 하우스",
    description:
      "두 세대가 한 건물에서 서로의 사생활을 지키며 독립적으로 생활할 수 있도록 동선·외부 공간을 분리 설계한 듀플렉스.",
    image: "/images/portfolio/woojeong-duplex/img-01.jpg",
    gallery: range("woojeong-duplex", 6),
  },
  {
    slug: "hwabong-house",
    category: "단독주택",
    group: "residential",
    title: "화봉동 단독주택",
    location: "울산 화봉동",
    year: "준공",
    scale: "단독주택",
    description:
      "도심 인접 부지에서 사생활을 지키면서 채광·통풍을 살리는 매스와 창호 구성을 풀어낸 단독주택.",
    image: "/images/portfolio/hwabong-house/img-01.jpg",
    gallery: range("hwabong-house", 6),
  },
  {
    slug: "songjeong-house-b",
    category: "단독주택",
    group: "residential",
    title: "송정동 단독주택 (b)",
    location: "울산 송정동",
    year: "준공",
    scale: "단독주택",
    description:
      "송정동 단독주택 시리즈 중 한 사례. 토지 조건과 건축주 라이프 스타일에 맞춘 합리적 매스 구성을 적용한 결과물입니다.",
    image: "/images/portfolio/songjeong-house-b/img-01.jpg",
    gallery: range("songjeong-house-b", 3),
  },
  {
    slug: "songjeong-house-c",
    category: "단독주택",
    group: "residential",
    title: "송정동 단독주택 (c)",
    location: "울산 송정동",
    year: "준공",
    scale: "단독주택",
    description:
      "송정동 단독주택 시리즈. 외장재·창호·단열재 선택까지 시공 예산을 함께 검토해 합리적인 결과물을 만들었습니다.",
    image: "/images/portfolio/songjeong-house-c/img-01.jpg",
    gallery: range("songjeong-house-c", 6),
  },
  {
    slug: "songjeong-house-d",
    category: "단독주택",
    group: "residential",
    title: "송정동 단독주택 (d)",
    location: "울산 송정동",
    year: "준공",
    scale: "단독주택",
    description:
      "송정동 단독주택 시리즈. 가족 동선·외부 마당의 단계적 연결을 핵심으로 풀어낸 사례입니다.",
    image: "/images/portfolio/songjeong-house-d/img-01.jpg",
    gallery: range("songjeong-house-d", 6),
  },

  // ============== 리모델링 (추후 업데이트) ==============
  {
    slug: "remodeling-cases",
    category: "리모델링",
    group: "remodeling",
    title: "리모델링 설계 모음",
    location: "울산 외",
    year: "다년간",
    scale: "단독·상가·숙박 리모델링",
    description:
      "기존 건물의 가치를 끌어올리는 전략적 리모델링. 구조 안전·법규·예산 최적화를 모두 고려한 결과물. 본 사이트에는 대표 사례를 정리해 추가 업데이트할 예정입니다.",
    image:
      "https://images.unsplash.com/photo-1487958449943-2429e8be8625?w=1600&q=80&auto=format&fit=crop",
    isCategory: true,
  },
];

export const projectGroups = {
  all: { label: "전체", group: null },
  competition: { label: "설계공모", group: "competition" as const },
  lodging: { label: "숙박시설", group: "lodging" as const },
  commercial: { label: "상가/상가주택", group: "commercial" as const },
  residential: { label: "주택", group: "residential" as const },
  remodeling: { label: "리모델링", group: "remodeling" as const },
};
