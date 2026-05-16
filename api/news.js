const TRUSTED_DOMAINS = [
  'reuters.com',
  'apnews.com',
  'sec.gov',
  'federalreserve.gov',
  'treasury.gov',
  'commerce.gov',
  'businesswire.com',
  'prnewswire.com',
  'yna.co.kr',
  'dart.fss.or.kr',
  'fss.or.kr',
  'fsc.go.kr',
  'bok.or.kr',
  'motie.go.kr',
  'koreaherald.com',
  'koreatimes.co.kr',
];

const SECTOR_KEYWORDS = {
  'kr-semiconductors': ['Samsung Electronics', 'SK hynix', 'DB HiTek', 'HBM', 'semiconductor', '반도체'],
  'kr-automotive': ['Hyundai Motor', 'Kia', 'Hyundai Mobis', 'EV', 'automotive', '전기차'],
  'kr-battery-materials': ['LG Energy Solution', 'Samsung SDI', 'POSCO Future M', 'battery', 'cathode', '배터리'],
  'us-semiconductors': ['NVIDIA', 'Intel', 'AMD', 'AI chip', 'GPU', 'semiconductor'],
  'us-automotive': ['Tesla', 'General Motors', 'Ford', 'EV', 'battery pack', 'automotive'],
  'us-cloud-ai': ['Microsoft', 'Amazon AWS', 'Google Cloud', 'AI infrastructure', 'data center'],
};

const ANCHOR_KEYWORDS = {
  'kr-semiconductors-samsung': ['Samsung Electronics', '삼성전자'],
  'kr-semiconductors-sk-hynix': ['SK hynix', 'SK하이닉스'],
  'kr-semiconductors-db-hitek': ['DB HiTek', 'DB하이텍'],
  'kr-automotive-hyundai': ['Hyundai Motor', '현대차'],
  'kr-automotive-kia': ['Kia', '기아'],
  'kr-automotive-mobis': ['Hyundai Mobis', '현대모비스'],
  'kr-battery-materials-lg-energy': ['LG Energy Solution', 'LG에너지솔루션'],
  'kr-battery-materials-samsung-sdi': ['Samsung SDI', '삼성SDI'],
  'kr-battery-materials-posco-futurem': ['POSCO Future M', '포스코퓨처엠'],
  'us-semiconductors-nvidia': ['NVIDIA', 'NVDA'],
  'us-semiconductors-intel': ['Intel', 'INTC'],
  'us-semiconductors-amd': ['AMD', 'Advanced Micro Devices'],
  'us-automotive-tesla': ['Tesla', 'TSLA'],
  'us-automotive-gm': ['General Motors', 'GM'],
  'us-automotive-ford': ['Ford Motor', 'Ford'],
  'us-cloud-ai-microsoft': ['Microsoft', 'MSFT', 'Azure'],
  'us-cloud-ai-amazon': ['Amazon', 'AMZN', 'AWS'],
  'us-cloud-ai-alphabet': ['Alphabet', 'Google Cloud', 'GOOGL'],
};

const UPSTREAM_TIMEOUT_MS = 3500;

function normalizeDomain(value) {
  if (!value) return '';
  return String(value)
    .toLowerCase()
    .replace(/^www\./, '')
    .trim();
}

function domainFromUrl(url) {
  try {
    return normalizeDomain(new URL(url).hostname);
  } catch {
    return '';
  }
}

function isTrustedDomain(domain) {
  const normalized = normalizeDomain(domain);
  return TRUSTED_DOMAINS.some((trusted) => normalized === trusted || normalized.endsWith(`.${trusted}`));
}

function unique(values) {
  return Array.from(new Set(values.filter(Boolean)));
}

function buildQuery(sector, anchor) {
  const keywords = unique([...(ANCHOR_KEYWORDS[anchor] || []), ...(SECTOR_KEYWORDS[sector] || [])]).slice(0, 8);
  const quoted = keywords.map((keyword) => `"${keyword.replace(/"/g, '')}"`);
  return quoted.length ? `(${quoted.join(' OR ')})` : '"supply chain"';
}

function buildSimpleNewsQuery(sector, anchor) {
  const anchorKeywords = ANCHOR_KEYWORDS[anchor] || [];
  const sectorKeywords = SECTOR_KEYWORDS[sector] || [];
  const keywords = unique([...anchorKeywords.slice(0, 2), ...sectorKeywords.slice(0, 3)]);
  return keywords.length ? keywords.map((keyword) => `"${keyword.replace(/"/g, '')}"`).join(' OR ') : '"supply chain"';
}

function errorMessage(error) {
  if (!(error instanceof Error)) return String(error || 'unknown error');
  const cause = error.cause;
  const causeParts = [];
  if (cause && typeof cause === 'object') {
    if ('code' in cause && cause.code) causeParts.push(String(cause.code));
    if ('message' in cause && cause.message) causeParts.push(String(cause.message));
  }
  return causeParts.length ? `${error.message}: ${causeParts.join(' / ')}` : error.message;
}

async function fetchText(url, timeoutMs = UPSTREAM_TIMEOUT_MS) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const response = await fetch(url, {
      signal: controller.signal,
      headers: {
        accept: 'application/json, application/rss+xml, application/xml, text/xml;q=0.9, */*;q=0.8',
        'user-agent': 'sme-supply-chain-intelligence/0.1',
      },
    });
    const text = await response.text();
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${text.slice(0, 160)}`);
    }
    return text;
  } finally {
    clearTimeout(timeout);
  }
}

function toGdeltDate(value) {
  if (!value) return '';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}Z$/, 'Z');
}

function decodeXml(value) {
  if (!value) return '';
  return value
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/&#x([0-9a-fA-F]+);/g, (_, code) => String.fromCodePoint(parseInt(code, 16)))
    .replace(/&#(\d+);/g, (_, code) => String.fromCodePoint(parseInt(code, 10)))
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&')
    .trim();
}

function tagValue(block, tagName) {
  const match = block.match(new RegExp(`<${tagName}(?:\\s[^>]*)?>([\\s\\S]*?)<\\/${tagName}>`, 'i'));
  return decodeXml(match?.[1] || '');
}

function tagAttr(block, tagName, attrName) {
  const match = block.match(new RegExp(`<${tagName}\\b[^>]*\\s${attrName}=["']([^"']+)["'][^>]*>`, 'i'));
  return decodeXml(match?.[1] || '');
}

function normalizeArticle(article) {
  const domain = normalizeDomain(article.domain) || domainFromUrl(article.url) || domainFromUrl(article.sourceUrl);
  return {
    title: article.title || 'Untitled',
    url: article.url,
    domain,
    source: article.source || domain,
    seendate: article.seendate || '',
    language: article.language,
    country: article.country,
    provider: article.provider,
  };
}

async function fetchGdeltArticles(query, protocol = 'https:') {
  const url = new URL('https://api.gdeltproject.org/api/v2/doc/doc');
  url.protocol = protocol;
  url.searchParams.set('query', query);
  url.searchParams.set('mode', 'artlist');
  url.searchParams.set('format', 'json');
  url.searchParams.set('sort', 'datedesc');
  url.searchParams.set('maxrecords', '75');
  url.searchParams.set('timespan', '30min');

  const responseText = await fetchText(url);
  let payload;
  try {
    payload = JSON.parse(responseText);
  } catch {
    throw new Error(responseText.slice(0, 160) || 'GDELT returned non-JSON response');
  }

  const articles = Array.isArray(payload.articles) ? payload.articles : [];
  return articles.map((article) =>
    normalizeArticle({
      title: article.title,
      url: article.url,
      domain: article.domain,
      source: article.source,
      seendate: article.seendate || article.seendate2,
      language: article.language || article.sourceLanguage,
      country: article.sourceCountry,
      provider: 'GDELT DOC 2.0',
    }),
  );
}

async function fetchGoogleNewsArticles(sector, anchor, country) {
  const simpleQuery = buildSimpleNewsQuery(sector, anchor);
  const url = new URL('https://news.google.com/rss/search');
  url.searchParams.set('q', `${simpleQuery} when:30m`);
  url.searchParams.set('hl', country === 'KR' ? 'ko' : 'en-US');
  url.searchParams.set('gl', country === 'KR' ? 'KR' : 'US');
  url.searchParams.set('ceid', country === 'KR' ? 'KR:ko' : 'US:en');

  const xml = await fetchText(url, 3000);
  const itemBlocks = xml.match(/<item\b[\s\S]*?<\/item>/gi) || [];
  return itemBlocks.map((block) => {
    const sourceUrl = tagAttr(block, 'source', 'url');
    const source = tagValue(block, 'source');
    return normalizeArticle({
      title: tagValue(block, 'title'),
      url: tagValue(block, 'link'),
      domain: domainFromUrl(sourceUrl) || normalizeDomain(source),
      source,
      sourceUrl,
      seendate: toGdeltDate(tagValue(block, 'pubDate')),
      language: country === 'KR' ? 'ko' : 'en',
      country,
      provider: 'Google News RSS fallback',
    });
  });
}

function dedupeAndTrust(articles) {
  const seen = new Set();
  return articles
    .filter((article) => article.url && isTrustedDomain(article.domain))
    .filter((article) => {
      const key = article.url || `${article.title}:${article.domain}`;
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    })
    .slice(0, 12);
}

export default async function handler(req, res) {
  const { country = 'KR', sector = 'kr-semiconductors', anchor = '' } = req.query || {};
  const normalizedCountry = String(country).toUpperCase();
  const normalizedSector = String(sector);
  const normalizedAnchor = String(anchor);
  const query = buildQuery(normalizedSector, normalizedAnchor);
  const upstreamErrors = [];
  let provider = 'GDELT DOC 2.0';
  let articles = [];

  for (const protocol of ['https:', 'http:']) {
    try {
      articles = await fetchGdeltArticles(query, protocol);
      provider = `GDELT DOC 2.0 (${protocol.replace(':', '')})`;
      break;
    } catch (error) {
      upstreamErrors.push(`GDELT ${protocol.replace(':', '')}: ${errorMessage(error)}`);
    }
  }

  let trustedArticles = dedupeAndTrust(articles);

  if (!trustedArticles.length) {
    try {
      const fallbackArticles = await fetchGoogleNewsArticles(normalizedSector, normalizedAnchor, normalizedCountry);
      const trustedFallbackArticles = dedupeAndTrust(fallbackArticles);
      if (trustedFallbackArticles.length) {
        trustedArticles = trustedFallbackArticles;
        provider = 'Google News RSS fallback';
      }
    } catch (error) {
      upstreamErrors.push(`Google News RSS: ${errorMessage(error)}`);
    }
  }

  res.setHeader('Cache-Control', 's-maxage=120, stale-while-revalidate=600');
  res.status(200).json({
    updatedAt: new Date().toISOString(),
    country: normalizedCountry,
    sector: normalizedSector,
    anchor: normalizedAnchor,
    window: '30min',
    provider,
    trustedDomains: TRUSTED_DOMAINS,
    query,
    articles: trustedArticles,
    degraded: upstreamErrors.length > 0,
    upstreamErrors,
  });
}
