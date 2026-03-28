# Interactive Portfolio Website

Next.js로 만든 한 페이지형 UI/UX 인터랙티브 포트폴리오 웹사이트입니다.  
DB 없이 정적으로 동작하며, 강한 타이포그래피, 유리 질감 카드, 호버 인터랙션, 마퀴 애니메이션을 중심으로 구성했습니다.

## Tech Stack

- Next.js 16
- React 19
- TypeScript
- CSS

## Features

- 한 페이지 구성의 포트폴리오 랜딩 사이트
- 반응형 레이아웃
- 프로젝트 카드 호버 인터랙션
- 흐르는 텍스트 마퀴 애니메이션
- 브랜드 중심 비주얼 스타일
- DB 없이 정적 페이지로 동작

## Getting Started

### 1. Install

```bash
npm install
```

### 2. Run Dev Server

```bash
npm run dev
```

브라우저에서 `http://localhost:3000`으로 접속하면 됩니다.

### 3. Production Build

```bash
npm run build
npm run start
```

## Project Structure

```text
.
├── app
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── eslint.config.mjs
├── next.config.ts
├── package.json
├── tsconfig.json
└── README.md
```

## Main Files

- `app/page.tsx`
  포트폴리오 메인 페이지 구조와 섹션 콘텐츠를 정의합니다.
- `app/globals.css`
  전체 스타일, 반응형 레이아웃, 애니메이션, 인터랙션을 담당합니다.
- `app/layout.tsx`
  메타데이터와 전역 레이아웃을 설정합니다.

## Sections

- Hero
- Strength Marquee
- About
- Featured Work
- Workflow
- Contact

## Customizing Content

`app/page.tsx`에서 아래 내용을 쉽게 수정할 수 있습니다.

- 소개 문구
- 프로젝트 목록
- 워크플로우 카드
- 연락처 링크

## Scripts

```bash
npm run dev
npm run build
npm run start
npm run lint
```

## Notes

- 현재 예시 콘텐츠는 포트폴리오 데모용 텍스트로 구성되어 있습니다.
- 실제 포트폴리오로 사용할 때는 프로젝트명, 소개 문구, 연락처를 본인 정보로 변경하면 됩니다.
- 별도 백엔드나 데이터베이스 연결 없이 배포할 수 있습니다.
