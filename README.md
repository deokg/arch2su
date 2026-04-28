# 건축사 사무소 이수 (arch2su)

200+ 설계 경험의 이재길 대표 건축사가 운영하는 울산 기반 건축사사무소의 공식 웹사이트입니다. 설계공모·숙박시설·상가·주택·리모델링 5개 분야의 포트폴리오를 노출합니다.

## 기술 스택

- **프레임워크**: [Next.js 16](https://nextjs.org) (App Router, React 19, Turbopack)
- **스타일**: [Tailwind CSS v4](https://tailwindcss.com)
- **애니메이션**: [Motion](https://motion.dev)
- **아이콘**: [Lucide](https://lucide.dev) + 커스텀 SVG (Instagram)
- **폰트**: [Pretendard](https://github.com/orioncactus/pretendard)
- **이메일**: [Resend](https://resend.com)
- **호스팅**: [Vercel](https://vercel.com)

## 페이지 구조

- `/` — 홈 (Hero / About / 4 강점 / 5 분야 / Featured 4 / Work Process / CTA)
- `/about` — 회사 소개 (대표 건축사 + 4 기준)
- `/portfolio` — 포트폴리오 (5 카테고리 필터)
- `/portfolio/[slug]` — 프로젝트 상세 (Masonry 갤러리)
- `/process` — 진행 절차 (5 단계 + FAQ)
- `/contact` — 설계 문의 폼

## 포트폴리오 데이터

블로그 글에서 추출한 130장 이미지를 `/public/images/portfolio/{slug}/` 에 저장. 카테고리:

- **설계공모**: 5건 (상북농공단지/고늘카페/고헌유치원/장생포 아트플렉스/시각장애인 복지관)
- **숙박시설**: 2건 (뷰레스트풀빌라, 스모스경주)
- **상가/상가주택**: 5건 (진장동 근생/사옥/호계동 협소/신정동 은행/신정동 상가주택)
- **주택**: 8건 (소중한家 외 송정동 시리즈, 신정동 다가구, 우정혁신, 화봉동)
- **리모델링**: placeholder (추후 추가)

## 콘텐츠 수정 방법

모든 텍스트는 `src/data/*.ts` 파일에 정리되어 있습니다.

| 파일 | 내용 |
| --- | --- |
| `src/data/site.ts` | 상호 / 메뉴 / 연락처 / SNS |
| `src/data/hero.ts` | Hero 섹션 카피 |
| `src/data/about.ts` | 회사 소개 + Stats |
| `src/data/values.ts` | 4 강점 |
| `src/data/services.ts` | 5 분야 카드 |
| `src/data/process.ts` | 진행 절차 5단계 |
| `src/data/projects.ts` | 포트폴리오 (20+ 프로젝트) |

## 환경 변수

`.env.local` 파일에 다음 값을 설정합니다 (Resend 폼 발송용).

```
RESEND_API_KEY=re_xxxxxxxxxxxxxxxxxxxxxxxx
CONTACT_EMAIL_TO=splendid99@gmail.com
```

## 개발 실행

```bash
npm install
npm run dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000) 접속.

## 배포

GitHub의 `main` 브랜치에 푸시하면 Vercel이 자동으로 빌드·배포합니다.

---

© 건축사 사무소 이수 · 200+ 설계 경험 · 실용적이고 합리적인 설계
