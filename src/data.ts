export type CountryId = 'KR' | 'US';
export type CompanyTier = 'anchor' | 'tier1' | 'tier2';
export type RiskLevel = 'low' | 'medium' | 'high';
export type CompanyStatus = 'core' | 'watch' | 'opportunity';
export type SourceType = 'official' | 'verified-news' | 'analyst-api-ready' | 'seed-model';

export interface CountryDefinition {
  id: CountryId;
  label: string;
  currency: string;
  regulatorSources: string[];
}

export interface SectorDefinition {
  id: string;
  country: CountryId;
  label: string;
  description: string;
  newsKeywords: string[];
}

export interface AnchorCompany {
  id: string;
  country: CountryId;
  sectorId: string;
  rank: 1 | 2 | 3;
  name: string;
  legalName: string;
  ticker: string;
  exchange: string;
  sector: string;
  region: string;
  products: string[];
  newsKeywords: string[];
}

export interface Company {
  id: string;
  anchorId: string;
  country: CountryId;
  sectorId: string;
  name: string;
  legalName: string;
  tier: CompanyTier;
  sector: string;
  region: string;
  products: string[];
  anchorCustomer: string;
  revenue: string;
  revenueTrend: number;
  opMargin: string;
  debtRatio: string;
  customerConcentration: string;
  analystSignal: string;
  investmentView: string;
  riskLevel: RiskLevel;
  status: CompanyStatus;
  tags: string[];
  notes: string;
  sourceType: SourceType;
  sourceNote: string;
  layout: {
    column: 0 | 1 | 2;
    row: number;
  };
}

export interface SupplyLink {
  id: string;
  anchorId: string;
  source: string;
  target: string;
  label: string;
  dependency: number;
  value: string;
}

export interface AnalystOpinion {
  id: string;
  companyId: string;
  firm: string;
  stance: string;
  horizon: string;
  date: string;
  summary: string;
  sourceType: SourceType;
}

export interface SourcePolicy {
  label: string;
  domains: string[];
  note: string;
}

type ChainTemplate = {
  tier1: Array<{
    label: string;
    sector: string;
    products: string[];
    tags: string[];
    children: Array<{
      label: string;
      sector: string;
      products: string[];
      tags: string[];
      risk: RiskLevel;
      status: CompanyStatus;
    }>;
  }>;
};

export const countries: CountryDefinition[] = [
  {
    id: 'KR',
    label: '한국',
    currency: 'KRW',
    regulatorSources: ['DART', '금융감독원', '한국은행', '산업통상자원부'],
  },
  {
    id: 'US',
    label: '미국',
    currency: 'USD',
    regulatorSources: ['SEC', 'Federal Reserve', 'U.S. Treasury', 'Commerce Department'],
  },
];

export const sectors: SectorDefinition[] = [
  {
    id: 'kr-semiconductors',
    country: 'KR',
    label: '반도체',
    description: '메모리, 파운드리, 반도체 장비·소재 협력망',
    newsKeywords: ['semiconductor', 'memory chip', 'HBM', 'foundry', '반도체', 'HBM'],
  },
  {
    id: 'kr-automotive',
    country: 'KR',
    label: '자동차/EV',
    description: '완성차, 전장, 배터리 팩, 모듈 협력망',
    newsKeywords: ['EV', 'automotive', 'battery pack', 'vehicle', '전기차', '자동차'],
  },
  {
    id: 'kr-battery-materials',
    country: 'KR',
    label: '배터리/소재',
    description: '배터리 셀, 양극재, 전해액, 리사이클 협력망',
    newsKeywords: ['battery', 'cathode', 'electrolyte', 'lithium', '배터리', '양극재'],
  },
  {
    id: 'us-semiconductors',
    country: 'US',
    label: 'Semiconductors',
    description: 'AI accelerator, CPU/GPU, foundry and advanced packaging chain',
    newsKeywords: ['semiconductor', 'AI chip', 'GPU', 'foundry', 'advanced packaging'],
  },
  {
    id: 'us-automotive',
    country: 'US',
    label: 'Automotive/EV',
    description: 'EV platforms, batteries, power electronics and vehicle modules',
    newsKeywords: ['EV', 'automotive', 'battery pack', 'vehicle production', 'charging'],
  },
  {
    id: 'us-cloud-ai',
    country: 'US',
    label: 'Cloud/AI Infra',
    description: 'Hyperscale cloud, AI data centers, networking and power equipment',
    newsKeywords: ['cloud', 'AI infrastructure', 'data center', 'GPU cluster', 'hyperscaler'],
  },
];

export const anchors: AnchorCompany[] = [
  {
    id: 'kr-semiconductors-samsung',
    country: 'KR',
    sectorId: 'kr-semiconductors',
    rank: 1,
    name: '삼성전자',
    legalName: 'Samsung Electronics',
    ticker: '005930.KS',
    exchange: 'KRX',
    sector: '반도체/전자',
    region: '경기 수원',
    products: ['메모리', '파운드리', '모바일'],
    newsKeywords: ['Samsung Electronics', '삼성전자', 'HBM', 'foundry'],
  },
  {
    id: 'kr-semiconductors-sk-hynix',
    country: 'KR',
    sectorId: 'kr-semiconductors',
    rank: 2,
    name: 'SK하이닉스',
    legalName: 'SK hynix',
    ticker: '000660.KS',
    exchange: 'KRX',
    sector: '메모리 반도체',
    region: '경기 이천',
    products: ['DRAM', 'NAND', 'HBM'],
    newsKeywords: ['SK hynix', 'SK하이닉스', 'HBM', 'memory chip'],
  },
  {
    id: 'kr-semiconductors-db-hitek',
    country: 'KR',
    sectorId: 'kr-semiconductors',
    rank: 3,
    name: 'DB하이텍',
    legalName: 'DB HiTek',
    ticker: '000990.KS',
    exchange: 'KRX',
    sector: '파운드리',
    region: '경기 부천',
    products: ['8-inch foundry', '전력반도체'],
    newsKeywords: ['DB HiTek', 'DB하이텍', 'foundry'],
  },
  {
    id: 'kr-automotive-hyundai',
    country: 'KR',
    sectorId: 'kr-automotive',
    rank: 1,
    name: '현대차',
    legalName: 'Hyundai Motor',
    ticker: '005380.KS',
    exchange: 'KRX',
    sector: '완성차',
    region: '서울 서초',
    products: ['EV', '상용차', '글로벌 완성차'],
    newsKeywords: ['Hyundai Motor', '현대차', 'EV'],
  },
  {
    id: 'kr-automotive-kia',
    country: 'KR',
    sectorId: 'kr-automotive',
    rank: 2,
    name: '기아',
    legalName: 'Kia',
    ticker: '000270.KS',
    exchange: 'KRX',
    sector: '완성차',
    region: '서울 서초',
    products: ['EV', 'SUV', 'PBV'],
    newsKeywords: ['Kia', '기아', 'EV', 'PBV'],
  },
  {
    id: 'kr-automotive-mobis',
    country: 'KR',
    sectorId: 'kr-automotive',
    rank: 3,
    name: '현대모비스',
    legalName: 'Hyundai Mobis',
    ticker: '012330.KS',
    exchange: 'KRX',
    sector: '자동차 부품',
    region: '서울 강남',
    products: ['전장', '모듈', '램프'],
    newsKeywords: ['Hyundai Mobis', '현대모비스', 'automotive module'],
  },
  {
    id: 'kr-battery-materials-lg-energy',
    country: 'KR',
    sectorId: 'kr-battery-materials',
    rank: 1,
    name: 'LG에너지솔루션',
    legalName: 'LG Energy Solution',
    ticker: '373220.KS',
    exchange: 'KRX',
    sector: '배터리 셀',
    region: '서울 영등포',
    products: ['EV battery', 'ESS', 'cell manufacturing'],
    newsKeywords: ['LG Energy Solution', 'LG에너지솔루션', 'battery'],
  },
  {
    id: 'kr-battery-materials-samsung-sdi',
    country: 'KR',
    sectorId: 'kr-battery-materials',
    rank: 2,
    name: '삼성SDI',
    legalName: 'Samsung SDI',
    ticker: '006400.KS',
    exchange: 'KRX',
    sector: '배터리/전자재료',
    region: '경기 용인',
    products: ['EV battery', 'small battery', 'electronic materials'],
    newsKeywords: ['Samsung SDI', '삼성SDI', 'battery'],
  },
  {
    id: 'kr-battery-materials-posco-futurem',
    country: 'KR',
    sectorId: 'kr-battery-materials',
    rank: 3,
    name: '포스코퓨처엠',
    legalName: 'POSCO Future M',
    ticker: '003670.KS',
    exchange: 'KRX',
    sector: '배터리 소재',
    region: '경북 포항',
    products: ['양극재', '음극재'],
    newsKeywords: ['POSCO Future M', '포스코퓨처엠', 'cathode'],
  },
  {
    id: 'us-semiconductors-nvidia',
    country: 'US',
    sectorId: 'us-semiconductors',
    rank: 1,
    name: 'NVIDIA',
    legalName: 'NVIDIA Corporation',
    ticker: 'NVDA',
    exchange: 'NASDAQ',
    sector: 'AI 반도체',
    region: 'Santa Clara, CA',
    products: ['GPU', 'AI accelerator', 'networking'],
    newsKeywords: ['NVIDIA', 'NVDA', 'AI chip', 'GPU'],
  },
  {
    id: 'us-semiconductors-intel',
    country: 'US',
    sectorId: 'us-semiconductors',
    rank: 2,
    name: 'Intel',
    legalName: 'Intel Corporation',
    ticker: 'INTC',
    exchange: 'NASDAQ',
    sector: 'CPU/Foundry',
    region: 'Santa Clara, CA',
    products: ['CPU', 'foundry', 'advanced packaging'],
    newsKeywords: ['Intel', 'INTC', 'foundry', 'CPU'],
  },
  {
    id: 'us-semiconductors-amd',
    country: 'US',
    sectorId: 'us-semiconductors',
    rank: 3,
    name: 'AMD',
    legalName: 'Advanced Micro Devices',
    ticker: 'AMD',
    exchange: 'NASDAQ',
    sector: 'CPU/GPU',
    region: 'Santa Clara, CA',
    products: ['CPU', 'GPU', 'AI accelerator'],
    newsKeywords: ['AMD', 'Advanced Micro Devices', 'AI chip'],
  },
  {
    id: 'us-automotive-tesla',
    country: 'US',
    sectorId: 'us-automotive',
    rank: 1,
    name: 'Tesla',
    legalName: 'Tesla, Inc.',
    ticker: 'TSLA',
    exchange: 'NASDAQ',
    sector: 'EV',
    region: 'Austin, TX',
    products: ['EV', 'battery', 'charging'],
    newsKeywords: ['Tesla', 'TSLA', 'EV', 'battery'],
  },
  {
    id: 'us-automotive-gm',
    country: 'US',
    sectorId: 'us-automotive',
    rank: 2,
    name: 'General Motors',
    legalName: 'General Motors Company',
    ticker: 'GM',
    exchange: 'NYSE',
    sector: '완성차',
    region: 'Detroit, MI',
    products: ['vehicle', 'EV', 'battery platform'],
    newsKeywords: ['General Motors', 'GM', 'EV'],
  },
  {
    id: 'us-automotive-ford',
    country: 'US',
    sectorId: 'us-automotive',
    rank: 3,
    name: 'Ford',
    legalName: 'Ford Motor Company',
    ticker: 'F',
    exchange: 'NYSE',
    sector: '완성차',
    region: 'Dearborn, MI',
    products: ['truck', 'EV', 'commercial vehicle'],
    newsKeywords: ['Ford Motor', 'Ford', 'EV'],
  },
  {
    id: 'us-cloud-ai-microsoft',
    country: 'US',
    sectorId: 'us-cloud-ai',
    rank: 1,
    name: 'Microsoft',
    legalName: 'Microsoft Corporation',
    ticker: 'MSFT',
    exchange: 'NASDAQ',
    sector: 'Cloud/AI',
    region: 'Redmond, WA',
    products: ['Azure', 'AI platform', 'data center'],
    newsKeywords: ['Microsoft', 'MSFT', 'Azure', 'AI infrastructure'],
  },
  {
    id: 'us-cloud-ai-amazon',
    country: 'US',
    sectorId: 'us-cloud-ai',
    rank: 2,
    name: 'Amazon',
    legalName: 'Amazon.com, Inc.',
    ticker: 'AMZN',
    exchange: 'NASDAQ',
    sector: 'Cloud/e-commerce',
    region: 'Seattle, WA',
    products: ['AWS', 'data center', 'AI services'],
    newsKeywords: ['Amazon', 'AMZN', 'AWS', 'data center'],
  },
  {
    id: 'us-cloud-ai-alphabet',
    country: 'US',
    sectorId: 'us-cloud-ai',
    rank: 3,
    name: 'Alphabet',
    legalName: 'Alphabet Inc.',
    ticker: 'GOOGL',
    exchange: 'NASDAQ',
    sector: 'Cloud/AI',
    region: 'Mountain View, CA',
    products: ['Google Cloud', 'TPU', 'AI services'],
    newsKeywords: ['Alphabet', 'Google Cloud', 'GOOGL', 'AI infrastructure'],
  },
];

const chainTemplates: Record<string, ChainTemplate> = {
  'kr-semiconductors': {
    tier1: [
      {
        label: '공정장비 협력사',
        sector: '반도체 장비',
        products: ['식각/증착 장비', '공정 자동화'],
        tags: ['CAPEX 민감', '수주잔고', '장비 사이클'],
        children: [
          {
            label: '정밀부품 SME',
            sector: '정밀부품',
            products: ['세라믹 링', '정밀 밸브'],
            tags: ['소모품', '반복 매출'],
            risk: 'low',
            status: 'core',
          },
          {
            label: '검사·계측 SME',
            sector: '테스트/검사',
            products: ['프로브 카드', '불량 분석'],
            tags: ['고성장', '고객집중'],
            risk: 'high',
            status: 'opportunity',
          },
        ],
      },
      {
        label: '소재·가스 협력사',
        sector: '반도체 소재',
        products: ['CMP 슬러리', '특수가스'],
        tags: ['소재 국산화', '고객집중'],
        children: [
          {
            label: '전자화학 SME',
            sector: '전자화학',
            products: ['세정액', '첨가제'],
            tags: ['원재료 가격', '단가 협상'],
            risk: 'medium',
            status: 'watch',
          },
          {
            label: '클린룸 설비 SME',
            sector: '클린룸 설비',
            products: ['진공 펌프', '필터 모듈'],
            tags: ['설비 투자', 'A/S 매출'],
            risk: 'medium',
            status: 'opportunity',
          },
        ],
      },
    ],
  },
  'kr-automotive': {
    tier1: [
      {
        label: '전장 모듈 협력사',
        sector: '전장 모듈',
        products: ['제어기', '인버터'],
        tags: ['EV 전환', '전장화'],
        children: [
          {
            label: '차량 센서 SME',
            sector: '차량 센서',
            products: ['레이다 센서', '온도 센서'],
            tags: ['ADAS', '고마진'],
            risk: 'low',
            status: 'opportunity',
          },
          {
            label: '하네스 SME',
            sector: '하네스',
            products: ['고전압 하네스', '커넥터'],
            tags: ['저마진', '고객집중'],
            risk: 'high',
            status: 'watch',
          },
        ],
      },
      {
        label: '배터리 팩 협력사',
        sector: '배터리 팩',
        products: ['배터리 팩', 'BMS'],
        tags: ['원가 압박', '수주'],
        children: [
          {
            label: '정밀 금형 SME',
            sector: '정밀 금형',
            products: ['팩 케이스', '금형'],
            tags: ['플랫폼 전환', '증설'],
            risk: 'medium',
            status: 'core',
          },
          {
            label: '차량용 반도체 SME',
            sector: '차량용 반도체',
            products: ['MCU', '보안칩'],
            tags: ['고마진', '보안'],
            risk: 'low',
            status: 'opportunity',
          },
        ],
      },
    ],
  },
  'kr-battery-materials': {
    tier1: [
      {
        label: '양극재 협력사',
        sector: '양극재',
        products: ['NCM 전구체', '양극재'],
        tags: ['메탈 가격', '증설'],
        children: [
          {
            label: '패키징 소재 SME',
            sector: '패키징',
            products: ['파우치 필름', '절연재'],
            tags: ['수율', '품질 인증'],
            risk: 'medium',
            status: 'watch',
          },
          {
            label: '분리막 필름 SME',
            sector: '분리막 필름',
            products: ['코팅 필름', '부자재'],
            tags: ['고객 다변화', '마진'],
            risk: 'low',
            status: 'core',
          },
        ],
      },
      {
        label: '전해액 협력사',
        sector: '전해액',
        products: ['전해액', '첨가제'],
        tags: ['첨가제', '고객 다변화'],
        children: [
          {
            label: '공정 설비 SME',
            sector: '공정 설비',
            products: ['혼합 설비', '건조 설비'],
            tags: ['수주', '증설'],
            risk: 'medium',
            status: 'opportunity',
          },
          {
            label: '리사이클 SME',
            sector: '배터리 리사이클',
            products: ['블랙매스', '금속 회수'],
            tags: ['고성장', '현금흐름'],
            risk: 'high',
            status: 'watch',
          },
        ],
      },
    ],
  },
  'us-semiconductors': {
    tier1: [
      {
        label: 'Advanced Packaging Vendor',
        sector: 'Advanced packaging',
        products: ['substrates', 'interposers'],
        tags: ['AI cluster', 'capacity'],
        children: [
          {
            label: 'Substrate SME',
            sector: 'IC substrates',
            products: ['ABF substrate', 'test socket'],
            tags: ['capacity', 'yield'],
            risk: 'medium',
            status: 'opportunity',
          },
          {
            label: 'Thermal Module SME',
            sector: 'thermal management',
            products: ['cold plate', 'heat sink'],
            tags: ['AI server', 'liquid cooling'],
            risk: 'low',
            status: 'opportunity',
          },
        ],
      },
      {
        label: 'Fab Equipment Vendor',
        sector: 'semiconductor equipment',
        products: ['process tools', 'metrology'],
        tags: ['capex', 'foundry'],
        children: [
          {
            label: 'Precision Parts SME',
            sector: 'precision components',
            products: ['valves', 'ceramics'],
            tags: ['consumables', 'margin'],
            risk: 'low',
            status: 'core',
          },
          {
            label: 'Specialty Gas SME',
            sector: 'specialty chemicals',
            products: ['process gas', 'cleaning chemicals'],
            tags: ['input cost', 'safety'],
            risk: 'high',
            status: 'watch',
          },
        ],
      },
    ],
  },
  'us-automotive': {
    tier1: [
      {
        label: 'Power Electronics Vendor',
        sector: 'power electronics',
        products: ['inverter', 'on-board charger'],
        tags: ['EV mix', 'margin'],
        children: [
          {
            label: 'SiC Module SME',
            sector: 'power semiconductor',
            products: ['SiC module', 'gate driver'],
            tags: ['EV efficiency', 'qualification'],
            risk: 'medium',
            status: 'opportunity',
          },
          {
            label: 'Connector SME',
            sector: 'connectors',
            products: ['high-voltage connector', 'harness'],
            tags: ['volume', 'labor cost'],
            risk: 'high',
            status: 'watch',
          },
        ],
      },
      {
        label: 'Battery System Vendor',
        sector: 'battery systems',
        products: ['battery pack', 'thermal system'],
        tags: ['warranty', 'commodity cost'],
        children: [
          {
            label: 'Thermal Plate SME',
            sector: 'thermal parts',
            products: ['cooling plate', 'valve'],
            tags: ['platform launch', 'tooling'],
            risk: 'medium',
            status: 'core',
          },
          {
            label: 'BMS Firmware SME',
            sector: 'battery software',
            products: ['BMS firmware', 'diagnostics'],
            tags: ['software', 'safety'],
            risk: 'low',
            status: 'opportunity',
          },
        ],
      },
    ],
  },
  'us-cloud-ai': {
    tier1: [
      {
        label: 'AI Server Integrator',
        sector: 'AI servers',
        products: ['GPU server', 'rack integration'],
        tags: ['GPU availability', 'backlog'],
        children: [
          {
            label: 'Power Shelf SME',
            sector: 'power equipment',
            products: ['power shelf', 'busbar'],
            tags: ['data center power', 'efficiency'],
            risk: 'medium',
            status: 'opportunity',
          },
          {
            label: 'Liquid Cooling SME',
            sector: 'cooling systems',
            products: ['CDU', 'manifold'],
            tags: ['thermal density', 'AI cluster'],
            risk: 'low',
            status: 'opportunity',
          },
        ],
      },
      {
        label: 'Networking Vendor',
        sector: 'data center networking',
        products: ['switch', 'optics'],
        tags: ['AI fabric', 'latency'],
        children: [
          {
            label: 'Optical Module SME',
            sector: 'optical modules',
            products: ['800G transceiver', 'cable'],
            tags: ['capacity', 'ASP'],
            risk: 'medium',
            status: 'core',
          },
          {
            label: 'Facility Services SME',
            sector: 'facility services',
            products: ['commissioning', 'maintenance'],
            tags: ['labor', 'utilization'],
            risk: 'high',
            status: 'watch',
          },
        ],
      },
    ],
  },
};

const defaultTemplate = chainTemplates['kr-semiconductors'];

function slugify(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9가-힣]+/gi, '-')
    .replace(/^-|-$/g, '');
}

function metric(seed: number, base: number, step: number, unit = '') {
  return `${base + seed * step}${unit}`;
}

function buildCompanies() {
  const generatedCompanies: Company[] = [];
  const generatedLinks: SupplyLink[] = [];
  const generatedOpinions: AnalystOpinion[] = [];

  anchors.forEach((anchor, anchorIndex) => {
    const template = chainTemplates[anchor.sectorId] ?? defaultTemplate;
    const isKR = anchor.country === 'KR';
    const anchorCompany: Company = {
      id: anchor.id,
      anchorId: anchor.id,
      country: anchor.country,
      sectorId: anchor.sectorId,
      name: anchor.name,
      legalName: anchor.legalName,
      tier: 'anchor',
      sector: anchor.sector,
      region: anchor.region,
      products: anchor.products,
      anchorCustomer: '원청사',
      revenue: isKR ? '공시 연결' : 'SEC 연결',
      revenueTrend: 5.4 + anchor.rank * 1.6,
      opMargin: '공시 연결',
      debtRatio: '공시 연결',
      customerConcentration: 'N/A',
      analystSignal: '컨센서스 API 연결 대상',
      investmentView: `${anchor.sector} 공급망의 기준 기업`,
      riskLevel: 'low',
      status: 'core',
      tags: ['상위 3개 앵커', anchor.exchange, anchor.ticker],
      notes: '실제 공시/IR/뉴스 API와 하위 SME 후보군을 연결하는 기준 노드입니다.',
      sourceType: 'official',
      sourceNote: isKR ? 'DART/거래소/회사 IR 연결 대상' : 'SEC/거래소/회사 IR 연결 대상',
      layout: { column: 0, row: 1 },
    };
    generatedCompanies.push(anchorCompany);

    generatedOpinions.push(
      {
        id: `${anchor.id}-consensus`,
        companyId: anchor.id,
        firm: isKR ? 'FnGuide/WiseReport 연결 필드' : 'FactSet/Finnhub 연결 필드',
        stance: anchor.rank === 1 ? '비중확대 관찰' : anchor.rank === 2 ? '선별 매수 관찰' : '중립/턴어라운드 관찰',
        horizon: '6-12개월',
        date: 'API 연결 시 최신화',
        summary: `${anchor.name}의 원청 투자·수요 사이클이 하위 SME 매출 가시성의 1차 변수입니다.`,
        sourceType: 'analyst-api-ready',
      },
      {
        id: `${anchor.id}-risk`,
        companyId: anchor.id,
        firm: 'Supply-chain risk lens',
        stance: '리스크 모니터링',
        horizon: '분기별',
        date: 'seed',
        summary: '고객 집중도, CAPEX 변동, 원재료 가격, 수주잔고를 함께 추적하도록 설계했습니다.',
        sourceType: 'seed-model',
      },
    );

    template.tier1.forEach((tier1, tier1Index) => {
      const tier1Id = `${anchor.id}-${slugify(tier1.label)}`;
      const trendSeed = anchorIndex + tier1Index + 1;
      const tier1Company: Company = {
        id: tier1Id,
        anchorId: anchor.id,
        country: anchor.country,
        sectorId: anchor.sectorId,
        name: tier1.label,
        legalName: `${anchor.name} ${tier1.label}`,
        tier: 'tier1',
        sector: tier1.sector,
        region: isKR ? '국내 협력망' : 'North America / global vendor base',
        products: tier1.products,
        anchorCustomer: anchor.name,
        revenue: isKR ? `${metric(trendSeed, 1_200, 310)}억` : `$${metric(trendSeed, 180, 42)}M`,
        revenueTrend: 6.2 + trendSeed * 2.4,
        opMargin: `${(6.8 + trendSeed * 1.1).toFixed(1)}%`,
        debtRatio: `${metric(trendSeed, 46, 8)}%`,
        customerConcentration: `${metric(trendSeed, 36, 6)}%`,
        analystSignal: '원청 노출도 기반 SME 스코어',
        investmentView: `${anchor.name} 투자 사이클의 1차 수혜 후보`,
        riskLevel: tier1Index === 0 ? 'medium' : 'low',
        status: tier1Index === 0 ? 'opportunity' : 'watch',
        tags: tier1.tags,
        notes: '실명 공급업체가 아닌 산업 카테고리/후보군 노드입니다. 실제 관계는 공시·IR·조달 데이터 연결 후 확정해야 합니다.',
        sourceType: 'seed-model',
        sourceNote: '공급망 구조 목업용 seed 데이터',
        layout: { column: 1, row: tier1Index },
      };
      generatedCompanies.push(tier1Company);
      generatedLinks.push({
        id: `${anchor.id}-${tier1Id}`,
        anchorId: anchor.id,
        source: anchor.id,
        target: tier1Id,
        label: tier1.label,
        dependency: 42 + tier1Index * 13 + anchor.rank,
        value: isKR ? `연 ${metric(trendSeed, 420, 90)}억` : `$${metric(trendSeed, 62, 18)}M`,
      });

      generatedOpinions.push({
        id: `${tier1Id}-opinion`,
        companyId: tier1Id,
        firm: 'SME scoring model',
        stance: tier1Index === 0 ? '기회 우선순위 높음' : '검증 후 편입',
        horizon: '3-6개월',
        date: 'seed',
        summary: `${anchor.name}의 증설·신제품·재고 사이클 변화가 ${tier1.label} 후보군의 수주 가시성에 직접 영향을 줍니다.`,
        sourceType: 'seed-model',
      });

      tier1.children.forEach((child, childIndex) => {
        const childId = `${tier1Id}-${slugify(child.label)}`;
        const childSeed = anchorIndex + tier1Index * 2 + childIndex + 2;
        const childCompany: Company = {
          id: childId,
          anchorId: anchor.id,
          country: anchor.country,
          sectorId: anchor.sectorId,
          name: child.label,
          legalName: `${anchor.name} ${child.label}`,
          tier: 'tier2',
          sector: child.sector,
          region: isKR ? '국내 SME 후보군' : 'SME vendor candidate',
          products: child.products,
          anchorCustomer: tier1.label,
          revenue: isKR ? `${metric(childSeed, 320, 74)}억` : `$${metric(childSeed, 42, 12)}M`,
          revenueTrend: child.status === 'opportunity' ? 14.8 + childSeed * 1.7 : 3.5 + childSeed * 1.1,
          opMargin: `${(4.2 + childSeed * 0.9).toFixed(1)}%`,
          debtRatio: child.risk === 'high' ? `${metric(childSeed, 92, 9)}%` : `${metric(childSeed, 38, 7)}%`,
          customerConcentration: child.risk === 'high' ? `${metric(childSeed, 58, 4)}%` : `${metric(childSeed, 31, 3)}%`,
          analystSignal: child.status === 'opportunity' ? '수혜 가능성 높음' : '리스크 확인 필요',
          investmentView: child.status === 'opportunity' ? '원청 투자 확장 시 탄력 후보' : '재무/고객집중 검증 필요',
          riskLevel: child.risk,
          status: child.status,
          tags: child.tags,
          notes: 'SME 실명 확정 전 후보 카테고리입니다. 실제 하청 관계는 공시, 공급계약, 회사 IR, 조달 데이터로 검증해야 합니다.',
          sourceType: 'seed-model',
          sourceNote: '공급망 구조 목업용 seed 데이터',
          layout: { column: 2, row: tier1Index * 2 + childIndex },
        };
        generatedCompanies.push(childCompany);
        generatedLinks.push({
          id: `${tier1Id}-${childId}`,
          anchorId: anchor.id,
          source: tier1Id,
          target: childId,
          label: child.label,
          dependency: child.risk === 'high' ? 68 : child.risk === 'medium' ? 51 : 36,
          value: isKR ? `연 ${metric(childSeed, 90, 34)}억` : `$${metric(childSeed, 12, 6)}M`,
        });

        generatedOpinions.push({
          id: `${childId}-opinion`,
          companyId: childId,
          firm: 'SME risk lens',
          stance: child.risk === 'high' ? '주의' : child.status === 'opportunity' ? '관심' : '중립',
          horizon: '분기별',
          date: 'seed',
          summary:
            child.risk === 'high'
              ? '고객집중도와 부채 부담이 높아 실제 편입 전 공시·재무 검증이 필요합니다.'
              : '원청 수요와 연결된 제품군이어서 뉴스·공시 이벤트 발생 시 우선 확인할 후보입니다.',
          sourceType: 'seed-model',
        });
      });
    });
  });

  return { generatedCompanies, generatedLinks, generatedOpinions };
}

const built = buildCompanies();

export const companies = built.generatedCompanies;
export const links = built.generatedLinks;
export const analystOpinions = built.generatedOpinions;

export const sourcePolicies: SourcePolicy[] = [
  {
    label: '공식 공시/정책',
    domains: ['sec.gov', 'dart.fss.or.kr', 'fss.or.kr', 'fsc.go.kr', 'bok.or.kr', 'motie.go.kr'],
    note: '기업 공시, 감독기관, 중앙은행, 산업정책 자료를 우선합니다.',
  },
  {
    label: '검증 뉴스',
    domains: ['reuters.com', 'apnews.com', 'yna.co.kr', 'businesswire.com', 'prnewswire.com'],
    note: '최근 30분 뉴스 API는 신뢰 도메인만 필터링합니다.',
  },
  {
    label: '애널리스트',
    domains: ['FnGuide/WiseReport', 'FactSet/Finnhub', '증권사 리포트'],
    note: '대부분 유료/라이선스 데이터라 API 키 연결 필드로 분리했습니다.',
  },
];
