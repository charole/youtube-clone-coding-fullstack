### tRPC를 사용하는 이유

- **엔드투엔드 타입 안전성**: 서버의 프로시저 입력/출력 타입이 클라이언트로 그대로 전달됩니다. 별도 스키마/코드 생성 없이 런타임과 타입 시스템이 일치합니다.
- **간단한 DX**: GraphQL처럼 스키마/리졸버/코드젠이 필요 없고, 라우터/프로시저만으로 API 계약을 정의합니다. 유지보수 포인트가 줄어듭니다.
- **RSC/SSR 친화적 하이드레이션**: `@trpc/react-query/rsc`의 `createHydrationHelpers`로 서버에서 프리패칭하고 클라이언트에서 수화합니다. 이 프로젝트는 `src/trpc/server.tsx`의 `HydrateClient`와 `(home)/page.tsx`의 `trpc.hello.prefetch`를 사용합니다.
- **네트워크 효율성**: `httpBatchLink`로 여러 호출을 배치 전송해 왕복 횟수를 줄입니다(`src/trpc/client.tsx`).
- **단일 진실 소스**: API 계약은 `src/trpc/routers/_app.ts`에, 컨텍스트/초기화는 `src/trpc/init.ts`에 모여 있어 변경에 강합니다.

### React Query와의 차이점

- **역할의 차이**:
  - tRPC: 타입 안전한 API 계약과 호출 클라이언트 제공(RPC). 전송/배치/컨텍스트 처리.
  - React Query: 데이터 패칭 결과의 캐싱, 동기화, 재시도, 리패치, 상태 머신 제공.
- **전송 계층**: tRPC는 링크(`httpBatchLink` 등)로 전송 방식을 내장합니다. React Query는 전송에 중립이며, fetcher를 직접 제공해야 합니다.
- **타입 안전성**: tRPC는 서버 타입을 클라이언트로 그대로 공유합니다. React Query는 fetcher가 반환하는 타입에 의존하며 자체적으로 타입 추론을 제공하지 않습니다.
- **하이드레이션/SSR**: 둘 다 필요합니다. React Query는 `dehydrate/hydrate`를, tRPC는 RSC 헬퍼를 제공합니다. 이 프로젝트는 `src/trpc/query-client.ts`에서 dehydrate 설정, `src/trpc/server.tsx`에서 하이드레이션을 구성합니다.

> tRPC: “타입 안전한 백엔드 통신 프레임워크”
> React Query: “클라이언트 데이터 캐싱·패칭 관리 도구”
> 둘은 경쟁 관계가 아니라, 서로 보완 관계

**요약**

| 항목             | tRPC                              | React Query                             |
| ---------------- | --------------------------------- | --------------------------------------- |
| 관심사           | 서버와 클라이언트 타입 공유       | 클라이언트 데이터 상태 관리             |
| 통신 방식        | 직접 정의한 함수 호출 기반 RPC    | fetch/axios 등 비동기 요청 기반         |
| 타입 안전성      | ✅ 서버-클라이언트 자동 추론      | ❌ 수동 타입 정의 필요                  |
| 캐싱/리패치 기능 | ❌ 없음 (React Query에 위임)      | ✅ 있음                                 |
| 함께 사용 가능성 | ✅ tRPC가 React Query 위에서 동작 | ✅ 가능 (REST, GraphQL, tRPC 모두 지원) |

### 이 프로젝트에서의 결합 방식

- **라우터/컨텍스트**: `src/trpc/routers/_app.ts`에 프로시저 정의, `src/trpc/init.ts`에서 컨텍스트 생성.
- **서버 컴포넌트 통합**: `src/trpc/server.tsx`의 `HydrateClient`로 서버 프리패치 → 클라이언트 수화.
- **클라이언트 프로바이더**: `src/trpc/client.tsx`의 `TRPCProvider`가 `trpc` 클라이언트와 `QueryClientProvider`를 함께 설정.
- **API 엔드포인트**: `src/app/api/trpc/[trpc]/route.ts`로 Next.js App Router에 tRPC 핸들러 마운트.

### 언제 무엇을 써야 하나

- **서버 로직/계약 정의**: tRPC 라우터/프로시저를 추가하거나 수정합니다.
- **클라이언트 데이터 전략**: 캐시 지속시간, 리패치 정책, 재시도, 낙관적 업데이트, invalidation 등은 React Query 옵션/메서드를 사용합니다.
- **네트워크 최적화/헤더**: 배치, 헤더 주입, 베이스 URL 등은 tRPC 링크(`httpBatchLink`)에서 설정합니다(`src/trpc/client.tsx`).

참고: React Query만으로도 REST 호출을 구성할 수 있지만, 타입 안전한 계약 공유와 DX 측면에서 tRPC+React Query 조합이 유리합니다. GraphQL은 강력한 대안이지만 스키마/코드젠 비용이 있습니다.
