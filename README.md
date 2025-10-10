## 프로젝트 구성

- **웹 프레임워크**: Next.js 15 (App Router)
- **언어/런타임**: TypeScript, React 19
- **UI**: Tailwind CSS, Radix UI, Shadcn UI 컴포넌트
- **상태/데이터**: TanStack Query v5, tRPC v11 (RSC/Client 혼합)
- **인증**: Clerk (`@clerk/nextjs`), 미들웨어로 보호 라우팅(`src/middleware.ts`)
- **DB/ORM**: PostgreSQL (Neon), Drizzle ORM/Kit
- **웹훅**: Clerk Webhook → 사용자 생성/수정/삭제 동기화(`src/app/api/users/webhook/route.ts`)
- **라우팅**:
  - 홈: `src/app/(home)/page.tsx` + `HydrateClient`로 tRPC 사전패칭
  - 보호 페이지: `src/app/(home)/protected/page.tsx` (Clerk 미들웨어 보호)
  - tRPC 핸들러: `src/app/api/trpc/[trpc]/route.ts`
- **TRPC 서버 초기화**: `src/trpc/init.ts`, 라우터: `src/trpc/routers/_app.ts`
- **DB 스키마**: `src/db/schema.ts`

## 프로젝트 프로그램 설치방법

1. 저장소 클론 및 의존성 설치

```bash
git clone <REPO_URL>
cd youtube-clone-coding
bun install
```

2. 환경변수 설정(`.env.local`)

```bash
DATABASE_URL=postgres://<user>:<password>@<host>/<db>?sslmode=require
CLERK_PUBLISHABLE_KEY=pk_...
CLERK_SECRET_KEY=sk_...
CLERK_SIGNING_SECRET=whsec_... # Clerk Webhook 서명 검증용
VERCEL_URL=localhost:3000 # 배포 시 플랫폼에서 자동 설정
```

3. Drizzle 설정 및 마이그레이션

```bash
# drizzle.config.ts 는 이미 설정되어 있습니다
# 필요 시 drizzle-kit 명령 사용 예시
bunx drizzle-kit generate
bunx drizzle-kit migrate
```

## 프로젝트 프로그램 사용법

로컬 개발 서버 실행:

```bash
bun dev # 또는 npm run dev / yarn dev / bun dev
```

Clerk Webhook 개발용 터널(옵션):

```bash
bun dev:all # dev 서버 + ngrok 동시 실행
```

## 참고 및 출처

- Next.js 문서: https://nextjs.org/docs
- tRPC 문서: https://trpc.io/docs
- TanStack Query v5: https://tanstack.com/query/latest/docs
- Clerk Docs: https://clerk.com/docs
- Drizzle ORM/Kit: https://orm.drizzle.team/
- Radix UI: https://www.radix-ui.com/
