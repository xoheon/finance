# SME Supply Chain Intelligence

한국/미국 산업 섹터별 상위 3개 기업의 협력망과 SME 후보 공급 체인을 보는 React Flow 대시보드입니다.

## Local

UI만 확인할 때:

```bash
npm ci
npm run dev
```

`/api/news`까지 같이 확인할 때:

```bash
npm run dev:vercel
```

## Build

```bash
npm run build
```

## Vercel

Vercel에서 이 폴더를 프로젝트로 가져오면 됩니다.

- Framework Preset: `Vite`
- Install Command: `npm ci`
- Build Command: `npm run build`
- Output Directory: `dist`

위 값은 `vercel.json`에 이미 들어 있습니다.

## Live News API

`/api/news`는 Vercel Serverless Function입니다. GDELT DOC 2.0에서 최근 30분 기사만 가져오고, 앱에서 허용한 신뢰 도메인만 통과시킵니다.

현재 허용 소스 예시:

- 공식/정책: `sec.gov`, `dart.fss.or.kr`, `fss.or.kr`, `fsc.go.kr`, `bok.or.kr`, `motie.go.kr`
- 검증 뉴스/공시 배포: `reuters.com`, `apnews.com`, `yna.co.kr`, `businesswire.com`, `prnewswire.com`

로컬에서 API까지 같이 보려면 Vercel CLI로 실행하세요.

```bash
npm run dev:vercel
```

일반 `npm run dev`는 Vite만 실행하므로 `/api/news`가 Vercel Serverless Function으로 실행되지 않습니다.

## Analyst Data

애널리스트 의견 영역은 API 연결 가능한 구조로 분리되어 있습니다. 실제 리포트/컨센서스는 라이선스가 필요한 경우가 많으므로 FnGuide, WiseReport, FactSet, Finnhub 같은 공급자의 API 키를 연결해 갱신하도록 확장하면 됩니다.

### Vercel Node runtime

This project pins the Vercel runtime to Node.js 20.x via `package.json` to avoid Node 24 application deprecation warnings such as `DEP0169 url.parse()`. The API code itself uses the WHATWG `URL` API (`new URL(...)`).

