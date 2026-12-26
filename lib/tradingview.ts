import type { MarketQuote } from "./types";

export interface InstrumentMeta {
  symbol: string;
  slug: string;
  name: string;
  assetClass: MarketQuote["assetClass"];
  region?: "India" | "Global";
  exchange?: "NSE" | "BSE" | "GLOBAL";
  currency?: "INR" | "USD";
  tvSymbol: string;
  yahooSymbol: string;
  binanceSymbol?: string;
  isEquity?: boolean;
  description: string;
}

export const INSTRUMENTS: InstrumentMeta[] = [
  // NSE / Nifty Indices (Left Market Pulse slot)
  { symbol: "NIFTY", slug: "NIFTY", name: "Nifty 50", assetClass: "Indices", region: "India", exchange: "NSE", tvSymbol: "NSE:NIFTY", yahooSymbol: "^NSEI", description: "Flagship Indian equity benchmark on the National Stock Exchange." },
  { symbol: "BANKNIFTY", slug: "BANKNIFTY", name: "Nifty Bank", assetClass: "Indices", region: "India", exchange: "NSE", tvSymbol: "NSE:BANKNIFTY", yahooSymbol: "^NSEBANK", description: "Index tracking the most liquid and large capitalized Indian banking stocks." },
  { symbol: "FINNIFTY", slug: "FINNIFTY", name: "Nifty Fin Service", assetClass: "Indices", region: "India", exchange: "NSE", tvSymbol: "NSE:CNXFINANCE", yahooSymbol: "NIFTY_FIN_SERVICE.NS", description: "Tracks the performance of Indian banks, NBFCs, insurers, and financial firms." },
  { symbol: "NIFTYIT", slug: "NIFTYIT", name: "Nifty IT", assetClass: "Indices", region: "India", exchange: "NSE", tvSymbol: "NSE:CNXIT", yahooSymbol: "^CNXIT", description: "Tracks India's leading information technology and software services exporters." },
  { symbol: "NIFTYMID50", slug: "NIFTYMID50", name: "Nifty Midcap 50", assetClass: "Indices", region: "India", exchange: "NSE", tvSymbol: "NSE:NIFTYMIDCAP50", yahooSymbol: "^NSEMDCP50", description: "Indian mid-cap benchmark capturing 50 leading mid-sized NSE companies." },
  { symbol: "NIFTYNEXT50", slug: "NIFTYNEXT50", name: "Nifty Next 50", assetClass: "Indices", region: "India", exchange: "NSE", tvSymbol: "NSE:NIFTYJR", yahooSymbol: "^NSMIDCP", description: "Represents the next 50 large-cap NSE stocks after the Nifty 50." },
  { symbol: "NIFTYAUTO", slug: "NIFTYAUTO", name: "Nifty Auto", assetClass: "Indices", region: "India", exchange: "NSE", tvSymbol: "NSE:CNXAUTO", yahooSymbol: "^CNXAUTO", description: "Tracks India's passenger, commercial, two-wheeler, and auto component leaders." },
  { symbol: "NIFTYPHARMA", slug: "NIFTYPHARMA", name: "Nifty Pharma", assetClass: "Indices", region: "India", exchange: "NSE", tvSymbol: "NSE:CNXPHARMA", yahooSymbol: "^CNXPHARMA", description: "Tracks Indian pharmaceutical, diagnostics, and healthcare exporters." },
  { symbol: "NIFTYFMCG", slug: "NIFTYFMCG", name: "Nifty FMCG", assetClass: "Indices", region: "India", exchange: "NSE", tvSymbol: "NSE:CNXFMCG", yahooSymbol: "^CNXFMCG", description: "Tracks India's fast-moving consumer goods and staples companies." },
  { symbol: "NIFTYMETAL", slug: "NIFTYMETAL", name: "Nifty Metal", assetClass: "Indices", region: "India", exchange: "NSE", tvSymbol: "NSE:CNXMETAL", yahooSymbol: "^CNXMETAL", description: "Tracks Indian ferrous, non-ferrous metals, and mining companies." },
  { symbol: "INDIAVIX", slug: "INDIAVIX", name: "India VIX", assetClass: "Indices", region: "India", exchange: "NSE", tvSymbol: "NSE:INDIAVIX", yahooSymbol: "^INDIAVIX", description: "NSE volatility gauge measuring expected near-term swings in Nifty 50." },

  // BSE Indices (Middle Market Pulse slot)
  { symbol: "SENSEX", slug: "SENSEX", name: "BSE Sensex", assetClass: "Indices", region: "India", exchange: "BSE", tvSymbol: "BSE:SENSEX", yahooSymbol: "^BSESN", description: "Benchmark index of 30 well-established, financially sound companies on BSE." },
  { symbol: "BSEBANKEX", slug: "BSEBANKEX", name: "BSE Bankex", assetClass: "Indices", region: "India", exchange: "BSE", tvSymbol: "BSE:BANK", yahooSymbol: "BSE-BANK.BO", description: "Tracks the performance of leading banking stocks listed on the Bombay Stock Exchange." },
  { symbol: "BSE100", slug: "BSE100", name: "BSE 100", assetClass: "Indices", region: "India", exchange: "BSE", tvSymbol: "BSE:BSE100", yahooSymbol: "BSE-100.BO", description: "Broad benchmark of the 100 largest and most liquid companies on BSE." },
  { symbol: "BSE200", slug: "BSE200", name: "BSE 200", assetClass: "Indices", region: "India", exchange: "BSE", tvSymbol: "BSE:BSE200", yahooSymbol: "BSE-200.BO", description: "Tracks 200 major Indian equities across large and mid-cap segments on BSE." },
  { symbol: "BSE500", slug: "BSE500", name: "BSE 500", assetClass: "Indices", region: "India", exchange: "BSE", tvSymbol: "BSE:BSE500", yahooSymbol: "BSE-500.BO", description: "Broad market index covering 500 companies across major Indian industries on BSE." },
  { symbol: "BSEIT", slug: "BSEIT", name: "BSE IT", assetClass: "Indices", region: "India", exchange: "BSE", tvSymbol: "BSE:IT", yahooSymbol: "BSE-IT.BO", description: "Tracks leading software, consulting, and IT services stocks on BSE." },
  { symbol: "BSEAUTO", slug: "BSEAUTO", name: "BSE Auto", assetClass: "Indices", region: "India", exchange: "BSE", tvSymbol: "BSE:AUTO", yahooSymbol: "BSE-AUTO.BO", description: "Tracks automobile manufacturers and ancillary leaders on BSE." },
  { symbol: "BSEHC", slug: "BSEHC", name: "BSE Healthcare", assetClass: "Indices", region: "India", exchange: "BSE", tvSymbol: "BSE:HC", yahooSymbol: "BSE-HC.BO", description: "Tracks Indian pharmaceutical, biotech, and hospital stocks on BSE." },
  { symbol: "BSEFMCG", slug: "BSEFMCG", name: "BSE FMCG", assetClass: "Indices", region: "India", exchange: "BSE", tvSymbol: "BSE:FMCG", yahooSymbol: "BSE-FMCG.BO", description: "Tracks consumer staples and FMCG companies listed on BSE." },
  { symbol: "BSEMETAL", slug: "BSEMETAL", name: "BSE Metal", assetClass: "Indices", region: "India", exchange: "BSE", tvSymbol: "BSE:METAL", yahooSymbol: "BSE-METAL.BO", description: "Tracks metals, alloys, and mining companies listed on BSE." },

  // Global Indices (Right Market Pulse slot)
  { symbol: "SPX", slug: "SPX", name: "S&P 500", assetClass: "Indices", region: "Global", exchange: "GLOBAL", tvSymbol: "SP:SPX", yahooSymbol: "^GSPC", description: "Benchmark index tracking 500 leading U.S. large-cap public companies." },
  { symbol: "IXIC", slug: "IXIC", name: "Nasdaq Composite", assetClass: "Indices", region: "Global", exchange: "GLOBAL", tvSymbol: "NASDAQ:IXIC", yahooSymbol: "^IXIC", description: "Major U.S. growth and technology-weighted equity benchmark." },
  { symbol: "DJI", slug: "DJI", name: "Dow Jones", assetClass: "Indices", region: "Global", exchange: "GLOBAL", tvSymbol: "DJ:DJI", yahooSymbol: "^DJI", description: "Price-weighted index of 30 prominent U.S. blue-chip corporations." },
  { symbol: "RUT", slug: "RUT", name: "Russell 2000", assetClass: "Indices", region: "Global", exchange: "GLOBAL", tvSymbol: "TVC:RUT", yahooSymbol: "^RUT", description: "Small-cap U.S. equity index tracking 2,000 domestic companies." },
  { symbol: "FTSE", slug: "FTSE", name: "FTSE 100", assetClass: "Indices", region: "Global", exchange: "GLOBAL", tvSymbol: "FTSE:UKX", yahooSymbol: "^FTSE", description: "Leading index of the 100 largest London Stock Exchange issuers." },
  { symbol: "N225", slug: "N225", name: "Nikkei 225", assetClass: "Indices", region: "Global", exchange: "GLOBAL", tvSymbol: "TVC:NI225", yahooSymbol: "^N225", description: "Flagship Japanese equity index covering 225 Tokyo Stock Exchange leaders." },
  { symbol: "HSI", slug: "HSI", name: "Hang Seng", assetClass: "Indices", region: "Global", exchange: "GLOBAL", tvSymbol: "TVC:HSI", yahooSymbol: "^HSI", description: "Primary benchmark of the largest companies traded on the Hong Kong Exchange." },

  // Indian Stocks (NSE only)
  { symbol: "RELIANCE", slug: "RELIANCE", name: "Reliance Industries", assetClass: "Stocks", region: "India", currency: "INR", tvSymbol: "NSE:RELIANCE", yahooSymbol: "RELIANCE.NS", isEquity: true, description: "India's largest conglomerate spanning energy, Jio telecom, and retail." },
  { symbol: "TCS", slug: "TCS", name: "Tata Consultancy Services", assetClass: "Stocks", region: "India", currency: "INR", tvSymbol: "NSE:TCS", yahooSymbol: "TCS.NS", isEquity: true, description: "Leading Indian global IT services, consulting, and business solutions firm." },
  { symbol: "HDFCBANK", slug: "HDFCBANK", name: "HDFC Bank", assetClass: "Stocks", region: "India", currency: "INR", tvSymbol: "NSE:HDFCBANK", yahooSymbol: "HDFCBANK.NS", isEquity: true, description: "India's largest private sector bank by assets and market capitalization." },
  { symbol: "INFY", slug: "INFY", name: "Infosys", assetClass: "Stocks", region: "India", currency: "INR", tvSymbol: "NSE:INFY", yahooSymbol: "INFY.NS", isEquity: true, description: "Global digital services, AI, and enterprise consulting leader from Bengaluru." },
  { symbol: "ICICIBANK", slug: "ICICIBANK", name: "ICICI Bank", assetClass: "Stocks", region: "India", currency: "INR", tvSymbol: "NSE:ICICIBANK", yahooSymbol: "ICICIBANK.NS", isEquity: true, description: "Major Indian private lender across retail, corporate, and digital banking." },
  { symbol: "SBIN", slug: "SBIN", name: "State Bank of India", assetClass: "Stocks", region: "India", currency: "INR", tvSymbol: "NSE:SBIN", yahooSymbol: "SBIN.NS", isEquity: true, description: "India's largest public sector bank and benchmark domestic financial institution." },
  { symbol: "BHARTIARTL", slug: "BHARTIARTL", name: "Bharti Airtel", assetClass: "Stocks", region: "India", currency: "INR", tvSymbol: "NSE:BHARTIARTL", yahooSymbol: "BHARTIARTL.NS", isEquity: true, description: "Leading Indian telecom operator with mobile, broadband, and enterprise services." },
  { symbol: "ITC", slug: "ITC", name: "ITC Limited", assetClass: "Stocks", region: "India", currency: "INR", tvSymbol: "NSE:ITC", yahooSymbol: "ITC.NS", isEquity: true, description: "Diversified Indian FMCG, hotels, paperboards, and agribusiness giant." },
  { symbol: "KOTAKBANK", slug: "KOTAKBANK", name: "Kotak Mahindra Bank", assetClass: "Stocks", region: "India", currency: "INR", tvSymbol: "NSE:KOTAKBANK", yahooSymbol: "KOTAKBANK.NS", isEquity: true, description: "Premier Indian private bank offering wealth management, lending, and securities." },
  { symbol: "LT", slug: "LT", name: "Larsen & Toubro", assetClass: "Stocks", region: "India", currency: "INR", tvSymbol: "NSE:LT", yahooSymbol: "LT.NS", isEquity: true, description: "India's flagship engineering, construction, infrastructure, and defense EPC leader." },

  // Commodities (exact real commodity symbols)
  { symbol: "XAU/USD", slug: "XAU-USD", name: "Gold", assetClass: "Commodities", tvSymbol: "TVC:GOLD", yahooSymbol: "GC=F", description: "Gold benchmark price per troy ounce quoted in U.S. dollars." },
  { symbol: "XAG/USD", slug: "XAG-USD", name: "Silver", assetClass: "Commodities", tvSymbol: "TVC:SILVER", yahooSymbol: "SI=F", description: "Silver benchmark price per troy ounce quoted in U.S. dollars." },
  { symbol: "WTI", slug: "WTI", name: "Crude Oil WTI", assetClass: "Commodities", tvSymbol: "TVC:USOIL", yahooSymbol: "CL=F", description: "West Texas Intermediate benchmark U.S. light sweet crude oil." },
  { symbol: "BRENT", slug: "BRENT", name: "Brent Crude Oil", assetClass: "Commodities", tvSymbol: "TVC:UKOIL", yahooSymbol: "BZ=F", description: "Global seaborne benchmark for North Sea Brent crude oil." },
  { symbol: "NG", slug: "NG", name: "Natural Gas", assetClass: "Commodities", tvSymbol: "NYMEX:NG1!", yahooSymbol: "NG=F", description: "Benchmark North American natural gas futures price." },

  // Currencies
  { symbol: "EUR/USD", slug: "EUR-USD", name: "Euro / US Dollar", assetClass: "Currencies", tvSymbol: "FX:EURUSD", yahooSymbol: "EURUSD=X", description: "Most actively traded global currency pair in foreign exchange." },
  { symbol: "GBP/USD", slug: "GBP-USD", name: "British Pound / USD", assetClass: "Currencies", tvSymbol: "FX:GBPUSD", yahooSymbol: "GBPUSD=X", description: "Major sterling-dollar exchange rate tracked by global FX desks." },
  { symbol: "USD/JPY", slug: "USD-JPY", name: "US Dollar / Japanese Yen", assetClass: "Currencies", tvSymbol: "FX:USDJPY", yahooSymbol: "JPY=X", description: "Key Asia-Pacific carry trade and central-bank yield-spread pair." },
  { symbol: "USD/INR", slug: "USD-INR", name: "US Dollar / Indian Rupee", assetClass: "Currencies", tvSymbol: "FX_IDC:USDINR", yahooSymbol: "INR=X", description: "Spot exchange rate between the U.S. dollar and Indian rupee." },
  { symbol: "DXY", slug: "DXY", name: "US Dollar Index", assetClass: "Currencies", tvSymbol: "TVC:DXY", yahooSymbol: "DX-Y.NYB", description: "Weighted measure of the U.S. dollar against six major global currencies." },

  // Crypto (real-time Binance WebSocket + REST candles)
  { symbol: "BTC", slug: "BTC", name: "Bitcoin", assetClass: "Crypto", tvSymbol: "BINANCE:BTCUSDT", yahooSymbol: "BTC-USD", binanceSymbol: "BTCUSDT", description: "Largest decentralized digital asset traded 24/7 across global venues." },
  { symbol: "ETH", slug: "ETH", name: "Ethereum", assetClass: "Crypto", tvSymbol: "BINANCE:ETHUSDT", yahooSymbol: "ETH-USD", binanceSymbol: "ETHUSDT", description: "Leading smart-contract blockchain platform and native ETH token." },
  { symbol: "SOL", slug: "SOL", name: "Solana", assetClass: "Crypto", tvSymbol: "BINANCE:SOLUSDT", yahooSymbol: "SOL-USD", binanceSymbol: "SOLUSDT", description: "High-throughput layer-one blockchain for decentralized applications." },
  { symbol: "XRP", slug: "XRP", name: "XRP", assetClass: "Crypto", tvSymbol: "BINANCE:XRPUSDT", yahooSymbol: "XRP-USD", binanceSymbol: "XRPUSDT", description: "Digital asset designed for cross-border payments and liquidity settlement." },
];

export function symbolToSlug(symbol: string): string {
  return symbol.replace(/\//g, "-").toUpperCase();
}

export function getInstrumentBySlug(slug: string): InstrumentMeta | null {
  const normalized = slug.toUpperCase();
  return (
    INSTRUMENTS.find(
      (i) => i.slug.toUpperCase() === normalized || i.symbol.toUpperCase() === normalized
    ) ?? null
  );
}

export function resolveInstrument(slug: string): InstrumentMeta {
  const known = getInstrumentBySlug(slug);
  if (known) return known;
  const clean = slug.replace(/[^a-zA-Z0-9.-]/g, "").toUpperCase().slice(0, 14) || "RELIANCE";
  const hasSuffix = clean.endsWith(".NS") || clean.endsWith(".BO");
  return {
    symbol: clean,
    slug: clean,
    name: clean,
    assetClass: "Stocks",
    region: "India",
    currency: "INR",
    tvSymbol: clean.includes(":") ? clean : `NSE:${clean.replace(/\.(NS|BO)$/i, "")}`,
    yahooSymbol: hasSuffix ? clean : `${clean}.NS`,
    isEquity: true,
    description: "Live NSE equity chart, price action, and technical indicators.",
  };
}
