

import React, { useEffect, useState, useMemo, useRef } from 'react';
import { 
  Search, AlertCircle, LayoutGrid, DollarSign, Landmark, 
  Scale, FileText, Globe, X, Clock, ExternalLink,
  Home, Briefcase, Newspaper, Map as MapIcon, Flag, Beaker, Filter, Bitcoin, Crown, Shield, Zap, Globe2, Euro, Anchor, TrendingUp,
  Link as LinkIcon, Copy, Check
} from 'lucide-react';
import { format, isValid } from 'date-fns';
import { FEEDS, RSS_PROXIES } from './constants';
import { RSSItem } from './types';
import Panel from './components/Panel';
import Ticker from './components/Ticker';
import StatCard from './components/StatCard';
import Sparkline from './components/Sparkline';
import CentralBankMonitor, { RateData } from './components/CentralBankMonitor';

// --- FRED API CONFIGURATION ---
const FRED_API_KEY = 'd3789ba8e97b27510d17f711a8212f4b';
const FRED_BASE_URL = 'https://api.stlouisfed.org/fred/series/observations';

const CATEGORIES = [
  { id: 'ALL', label: 'OVERVIEW', icon: LayoutGrid },
  { id: 'TREASURY', label: 'TREASURY', icon: DollarSign },
  { id: 'FEDERAL RESERVE', label: 'FEDERAL RESERVE', icon: Landmark },
  { id: 'ENERGY', label: 'ENERGY SECTOR', icon: Zap },
  { id: 'EUROZONE', label: 'EUROZONE', icon: Euro },
  { id: 'ASIA_PACIFIC', label: 'ASIA PACIFIC', icon: Anchor },
  { id: 'GLOBAL_MACRO', label: 'GLOBAL MACRO', icon: Globe2 },
  { id: 'CRYPTO', label: 'CRYPTO CURRENCY', icon: Bitcoin },
  { id: 'STATE_DEPT', label: 'STATE DEPT.', icon: Flag },
  { id: 'MILITARY', label: 'U.S. MILITARY', icon: Shield },
  { id: 'UK', label: 'UNITED KINGDOM', icon: Crown },
  { id: 'RESEARCH', label: 'RESEARCH & GRANT', icon: Beaker },
  { id: 'MORTGAGE', label: 'MORTGAGE', icon: Globe },
  { id: 'REAL ESTATE', label: 'REAL ESTATE', icon: Home },
  { id: 'LEGISLATION', label: 'LEGISLATION', icon: Scale },
  { id: 'REGULATION', label: 'REGULATION', icon: FileText },
  { id: 'EXECUTIVE', label: 'EXECUTIVE', icon: Briefcase },
  { id: 'NEWS', label: 'NEWS', icon: Newspaper },
  { id: 'CANADA', label: 'CANADA', icon: MapIcon },
];

interface FredObservation {
    realtime_start: string;
    realtime_end: string;
    date: string;
    value: string;
}

interface FredResponse {
    observations?: FredObservation[];
}

interface YahooChartResult {
    chart?: {
        result?: Array<{
            meta?: {
                regularMarketPrice: number;
                previousClose: number;
            }
        }>
    }
}

const safeDate = (dateStr: string): Date => {
    if (!dateStr) return new Date();
    const d = new Date(dateStr);
    return isValid(d) ? d : new Date();
};

// --- SCROLLABLE FEED LIST COMPONENT (INFINITE SCROLL) ---
interface FeedListProps {
    items: RSSItem[];
    color: string;
    onItemClick: (item: RSSItem) => void;
}

const FeedList: React.FC<FeedListProps> = ({ items, color, onItemClick }) => {
    const [limit, setLimit] = useState(20);
    const containerRef = useRef<HTMLDivElement>(null);
    const [copyFeedbackId, setCopyFeedbackId] = useState<string | null>(null);

    const handleScroll = () => {
        if (containerRef.current) {
            const { scrollTop, scrollHeight, clientHeight } = containerRef.current;
            // Load more when user is 50px from bottom
            if (scrollTop + clientHeight >= scrollHeight - 50) {
                if (limit < items.length) {
                    setLimit(prev => Math.min(prev + 20, items.length));
                }
            }
        }
    };

    const handleCopy = (e: React.MouseEvent, item: RSSItem) => {
        e.stopPropagation();
        navigator.clipboard.writeText(item.link);
        setCopyFeedbackId(item.guid);
        setTimeout(() => setCopyFeedbackId(null), 1500);
    };

    return (
        <div 
            ref={containerRef}
            className="h-full overflow-y-auto scrollbar-thin flex flex-col"
            onScroll={handleScroll}
        >
            {items.slice(0, limit).map((item, idx) => (
                <div 
                    key={`${item.guid}-${idx}`} 
                    onClick={(e) => { e.stopPropagation(); onItemClick(item); }}
                    className="flex gap-3 px-3 py-2 border-b border-white/5 hover:bg-white/5 transition-colors cursor-pointer group relative"
                >
                    {/* DATE COLUMN */}
                    <div className="flex flex-col items-end shrink-0 w-12 pt-0.5">
                        <span className="text-[10px] font-bold tracking-tighter" style={{ color: color || '#9ca3af', opacity: 0.8 }}>
                            {isValid(safeDate(item.pubDate)) ? format(safeDate(item.pubDate), 'MM.dd') : '--.--'}
                        </span>
                        <span className="text-[9px] text-gray-600 font-mono">
                            {isValid(safeDate(item.pubDate)) ? format(safeDate(item.pubDate), 'HH:mm') : '--:--'}
                        </span>
                    </div>

                    {/* TITLE COLUMN */}
                    <div className="flex-1 min-w-0 pr-6">
                        <div className="text-xs font-normal text-gray-300 group-hover:text-cyan-50 leading-tight line-clamp-2 tracking-tight">
                            {item.title}
                        </div>
                    </div>

                    {/* ACTIONS */}
                    <button
                        onClick={(e) => handleCopy(e, item)}
                        className={`absolute right-2 top-1/2 -translate-y-1/2 p-1.5 rounded transition-all ${
                            copyFeedbackId === item.guid 
                            ? 'opacity-100 bg-green-500/20 text-green-400' 
                            : 'opacity-0 group-hover:opacity-100 hover:bg-white/10 text-gray-500 hover:text-cyan-400'
                        }`}
                        title="Copy Link"
                    >
                        {copyFeedbackId === item.guid ? <Check size={12} /> : <LinkIcon size={12} />}
                    </button>
                </div>
            ))}
            {limit < items.length && (
                <div className="p-2 text-center text-[10px] text-gray-600 animate-pulse tracking-widest">
                    LOADING MORE...
                </div>
            )}
        </div>
    );
};

const App: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState('ALL');
  const [searchTerm, setSearchTerm] = useState('');
  const [liveWireSourceFilter, setLiveWireSourceFilter] = useState('ALL');
  const [time, setTime] = useState(new Date());
  const [selectedItem, setSelectedItem] = useState<RSSItem | null>(null);
  const [expandedFeedId, setExpandedFeedId] = useState<string | null>(null);
  const [copyFeedback, setCopyFeedback] = useState(false);
  
  // Feed State
  const [feedStates, setFeedStates] = useState<Record<string, { items: RSSItem[]; loading: boolean; error: boolean }>>(() => {
    return FEEDS.reduce((acc, feed) => {
      acc[feed.id] = { items: [], loading: true, error: false };
      return acc;
    }, {} as Record<string, { items: RSSItem[]; loading: boolean; error: boolean }>);
  });

  const [globalStream, setGlobalStream] = useState<RSSItem[]>([]);
  
  // Treasury Data
  const [debtValue, setDebtValue] = useState<number>(0);
  const [debtHistory, setDebtHistory] = useState<{ value: number }[]>([]);
  
  const [cashValue, setCashValue] = useState<number>(0);
  const [goldValue, setGoldValue] = useState<number>(0);
  
  const [interestRate, setInterestRate] = useState<number>(0);
  const [ratesHistory, setRatesHistory] = useState<{ value: number }[]>([]);

  const [topTickerData, setTopTickerData] = useState<{symbol: string, name: string, price: number, change: number, type: string}[]>([]);
  const [stockIndices, setStockIndices] = useState<{symbol: string, name: string, price: number, change: number, percentChange: number}[]>([]);
  const [cryptoIndices, setCryptoIndices] = useState<{symbol: string, name: string, price: number, change: number, percentChange: number}[]>([]);

  // Macro Data (FRED)
  const [fedFunds, setFedFunds] = useState<{ value: number, date: string }[]>([]);
  
  const [yieldSpread, setYieldSpread] = useState<number | null>(null);
  const [spreadHistory, setSpreadHistory] = useState<{ value: number }[]>([]);

  const [cpiYOY, setCpiYOY] = useState<number | null>(null);
  const [cpiHistory, setCpiHistory] = useState<{ value: number }[]>([]);
  const [cpiTrend, setCpiTrend] = useState<'up' | 'down' | 'neutral'>('neutral');

  // Central Bank Rates
  const [centralBankRates, setCentralBankRates] = useState<RateData[]>([]);
  const [cbLoading, setCbLoading] = useState(true);

  // Clock
  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Handle Escape Key to close expand view
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (selectedItem) {
          setSelectedItem(null);
          return;
        }
        if (expandedFeedId) {
          setExpandedFeedId(null);
        }
      }
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [selectedItem, expandedFeedId]);

  // Reset copy feedback when item changes
  useEffect(() => {
      setCopyFeedback(false);
  }, [selectedItem]);

  // --- FETCH FRED DATA ---
  useEffect(() => {
      const fetchFredData = async () => {
          // Helper to fetch and parse FRED JSON via Proxy
          const getFredSeries = async (seriesId: string, limit = 1): Promise<FredObservation[] | null> => {
              const url = `${FRED_BASE_URL}?series_id=${seriesId}&api_key=${FRED_API_KEY}&file_type=json&sort_order=desc&limit=${limit}`;
              
              for (const proxyBase of RSS_PROXIES) {
                  try {
                      let fetchUrl = proxyBase;
                      // Handle proxies that require encoded/unencoded URL differently
                      if (proxyBase.includes('corsproxy.io')) {
                          fetchUrl = `${proxyBase}${url}`; 
                      } else {
                          fetchUrl = `${proxyBase}${encodeURIComponent(url)}`;
                      }

                      const res = await fetch(fetchUrl);
                      if (!res.ok) continue;
                      
                      let text = await res.text();
                      // Unwrap JSON-in-JSON
                      if (text.trim().startsWith('{')) {
                        try {
                           const json = JSON.parse(text);
                           if (json.contents) text = json.contents;
                           // Some proxies return the body in 'data'
                           else if (json.data && typeof json.data === 'string') text = json.data;
                           else if (json.observations) return json.observations;
                        } catch(e) {}
                      }
                      
                      const data = JSON.parse(text) as FredResponse;
                      if (data.observations) return data.observations;
                  } catch (e) {
                      // Silent fail, try next proxy
                  }
              }
              return null;
          };

          // Fetch multiple series in parallel for speed
          const [
              fundsData,
              spreadData,
              cpiData,
              ecbData,
              boeData,
              bojData,
              canData,
              ausData,
              cheData,
              braData,
              mexData,
              indData,
              chnData,
              korData,
              zafData,
              turData
          ] = await Promise.all([
              getFredSeries('DFF', 30),        // Daily Federal Funds Rate
              getFredSeries('T10Y2Y', 30),     // 10Y-2Y Treasury Spread
              getFredSeries('CPIAUCSL_PC1', 13), // CPI YoY
              getFredSeries('ECBMRRFR'),       // ECB Main Refinancing Ops
              getFredSeries('BOERUKM'),        // BOE Official Bank Rate
              getFredSeries('IRSTCI01JPM156N'),// Japan Call Rate
              getFredSeries('IRSTCI01CAM156N'),// Canada Overnight
              getFredSeries('IRSTCI01AUM156N'),// Australia Cash Rate
              getFredSeries('IRSTCI01CHM156N'),// Swiss SARON
              getFredSeries('IRSTCI01BRM156N'),// Brazil Interbank
              getFredSeries('IRSTCI01MXM156N'), // Mexico Interbank
              getFredSeries('IRSTCI01INM156N'), // India
              getFredSeries('IRSTCI01CNM156N'), // China
              getFredSeries('IRSTCI01KRM156N'), // Korea
              getFredSeries('IRSTCI01ZAM156N'), // South Africa
              getFredSeries('IRSTCI01TRM156N')  // Turkey
          ]);

          // 1. Fed Funds Rate (Sparkline Data - Last 12 Months)
          if (fundsData) {
              const chartData = [...fundsData].reverse().map((obs) => ({
                  value: parseFloat(obs.value),
                  date: obs.date
              }));
              setFedFunds(chartData);
          }

          // 2. 10Y-2Y Treasury Spread (Yield Curve Sentinel)
          if (spreadData && spreadData.length > 0) {
              setYieldSpread(parseFloat(spreadData[0].value));
              const hist = spreadData.map((d) => ({ value: parseFloat(d.value) })).reverse();
              setSpreadHistory(hist);
          }

          // 3. CPI YoY (Inflation Gauge)
          if (cpiData && cpiData.length > 0) {
              const current = parseFloat(cpiData[0].value);
              setCpiYOY(current);
              
              if (cpiData.length > 1) {
                  const prev = parseFloat(cpiData[1].value);
                  setCpiTrend(current > prev ? 'up' : current < prev ? 'down' : 'neutral');
              }
              
              const hist = cpiData.map((d) => ({ value: parseFloat(d.value) })).reverse();
              setCpiHistory(hist);
          }

          // 4. Global Central Bank Rates
          const newRates: RateData[] = [];
          
          if (fundsData && fundsData.length > 0) newRates.push({ country: 'USA', bank: 'FED', rate: parseFloat(fundsData[0].value) });
          if (ecbData && ecbData.length > 0) newRates.push({ country: 'EUR', bank: 'ECB', rate: parseFloat(ecbData[0].value) });
          if (boeData && boeData.length > 0) newRates.push({ country: 'GBR', bank: 'BOE', rate: parseFloat(boeData[0].value) });
          if (canData && canData.length > 0) newRates.push({ country: 'CAN', bank: 'BOC', rate: parseFloat(canData[0].value) });
          if (ausData && ausData.length > 0) newRates.push({ country: 'AUS', bank: 'RBA', rate: parseFloat(ausData[0].value) });
          if (cheData && cheData.length > 0) newRates.push({ country: 'CHE', bank: 'SNB', rate: parseFloat(cheData[0].value) });
          if (bojData && bojData.length > 0) newRates.push({ country: 'JPN', bank: 'BOJ', rate: parseFloat(bojData[0].value) });
          if (chnData && chnData.length > 0) newRates.push({ country: 'CHN', bank: 'PBOC', rate: parseFloat(chnData[0].value) });
          if (indData && indData.length > 0) newRates.push({ country: 'IND', bank: 'RBI', rate: parseFloat(indData[0].value) });
          if (braData && braData.length > 0) newRates.push({ country: 'BRA', bank: 'BCB', rate: parseFloat(braData[0].value) });
          if (mexData && mexData.length > 0) newRates.push({ country: 'MEX', bank: 'BMX', rate: parseFloat(mexData[0].value) });
          if (korData && korData.length > 0) newRates.push({ country: 'KOR', bank: 'BOK', rate: parseFloat(korData[0].value) });
          if (zafData && zafData.length > 0) newRates.push({ country: 'ZAF', bank: 'SARB', rate: parseFloat(zafData[0].value) });
          if (turData && turData.length > 0) newRates.push({ country: 'TUR', bank: 'CBRT', rate: parseFloat(turData[0].value) });

          setCentralBankRates(newRates);
          setCbLoading(false);
      };

      fetchFredData();
  }, []);

  // Fetch Stock & Crypto Data (Yahoo)
  useEffect(() => {
    const fetchMarketData = async () => {
        const symbols = [
            // INDICES & COMMODITIES
            { id: '%5EGSPC', name: 'S&P 500', type: 'MARKET' },
            { id: '%5EDJI', name: 'DOW JONES', type: 'MARKET' },
            { id: '%5EIXIC', name: 'NASDAQ', type: 'MARKET' },
            { id: '%5ERUT', name: 'RUSSELL 2K', type: 'MARKET' },
            { id: '%5EVIX', name: 'VIX', type: 'MARKET' },
            { id: 'DX-Y.NYB', name: 'DXY', type: 'MARKET' },
            { id: '%5EFTSE', name: 'FTSE 100', type: 'MARKET' },
            { id: '%5EN225', name: 'NIKKEI 225', type: 'MARKET' },
            { id: '%5EGDAXI', name: 'DAX', type: 'MARKET' },
            // CRYPTO
            { id: 'BTC-USD', name: 'BITCOIN', type: 'CRYPTO' },
            { id: 'ETH-USD', name: 'ETHEREUM', type: 'CRYPTO' },
            { id: 'SOL-USD', name: 'SOLANA', type: 'CRYPTO' },
            { id: 'XRP-USD', name: 'RIPPLE', type: 'CRYPTO' },
            { id: 'BNB-USD', name: 'BNB', type: 'CRYPTO' },
            { id: 'DOGE-USD', name: 'DOGECOIN', type: 'CRYPTO' },
            { id: 'ADA-USD', name: 'CARDANO', type: 'CRYPTO' },
            { id: 'AVAX-USD', name: 'AVALANCHE', type: 'CRYPTO' },
            { id: 'TRX-USD', name: 'TRON', type: 'CRYPTO' },
            { id: 'LINK-USD', name: 'CHAINLINK', type: 'CRYPTO' },
            { id: 'DOT-USD', name: 'POLKADOT', type: 'CRYPTO' },
            { id: 'LTC-USD', name: 'LITECOIN', type: 'CRYPTO' },
            { id: 'BCH-USD', name: 'BITCOIN CASH', type: 'CRYPTO' },
        ];

        const newMarket: typeof stockIndices = [];
        const newCrypto: typeof cryptoIndices = [];

        for (const s of symbols) {
            const targetUrl = `https://query1.finance.yahoo.com/v8/finance/chart/${s.id}?interval=1d&range=1d&_t=${Date.now()}`;
            
            for (const proxyBase of RSS_PROXIES) {
                try {
                    let fetchUrl = proxyBase;
                    if (proxyBase.includes('corsproxy.io')) {
                        fetchUrl = `${proxyBase}${targetUrl}`;
                    } else {
                        fetchUrl = `${proxyBase}${encodeURIComponent(targetUrl)}`;
                    }

                    const res = await fetch(fetchUrl);
                    if (!res.ok) continue;

                    let text = await res.text();
                    if (text.trim().startsWith('{')) {
                        try {
                            const json = JSON.parse(text);
                            if (json.contents) text = json.contents;
                            else if (json.data && typeof json.data === 'string') text = json.data;
                        } catch(e) {}
                    }

                    const data = JSON.parse(text) as YahooChartResult;
                    const meta = data.chart?.result?.[0]?.meta;
                    
                    if (meta) {
                        const change = meta.regularMarketPrice - meta.previousClose;
                        const percentChange = (change / meta.previousClose) * 100;
                        
                        const item = {
                            symbol: s.id,
                            name: s.name,
                            price: meta.regularMarketPrice,
                            change: change,
                            percentChange: percentChange
                        };

                        if (s.type === 'CRYPTO') {
                            newCrypto.push(item);
                        } else {
                            newMarket.push(item);
                        }
                        break; 
                    }
                } catch (e) {}
            }
        }
        
        if (newMarket.length > 0) setStockIndices(newMarket);
        if (newCrypto.length > 0) setCryptoIndices(newCrypto);
    };

    fetchMarketData();
    const interval = setInterval(fetchMarketData, 30000); 
    return () => clearInterval(interval);
  }, []);

  // Fetch Top Ticker Data (Bonds, Commodities, FX)
  useEffect(() => {
      const fetchTopTicker = async () => {
          const symbols = [
              // Bonds
              { id: '%5ETNX', name: 'US 10Y', type: 'BOND' },
              { id: '%5ETYX', name: 'US 30Y', type: 'BOND' },
              { id: '%5EFVX', name: 'US 05Y', type: 'BOND' },
              { id: '%5EIRX', name: 'US 13W', type: 'BOND' },
              // Metals
              { id: 'GC%3DF', name: 'GOLD', type: 'COMM' },
              { id: 'SI%3DF', name: 'SILVER', type: 'COMM' },
              // Energy
              { id: 'CL%3DF', name: 'CRUDE OIL', type: 'COMM' },
              { id: 'NG%3DF', name: 'NAT GAS', type: 'COMM' },
              { id: 'RB%3DF', name: 'GASOLINE (FUT)', type: 'COMM' },
              // FX
              { id: 'EURUSD%3DX', name: 'EUR/USD', type: 'FX' },
              { id: 'JPY%3DX', name: 'USD/JPY', type: 'FX' },
              { id: 'GBPUSD%3DX', name: 'GBP/USD', type: 'FX' },
              { id: 'AUDUSD%3DX', name: 'AUD/USD', type: 'FX' },
              { id: 'NZDUSD%3DX', name: 'NZD/USD', type: 'FX' },
              { id: 'CNY%3DX', name: 'USD/CNY', type: 'FX' },
              { id: 'INR%3DX', name: 'USD/INR', type: 'FX' },
              { id: 'SGD%3DX', name: 'USD/SGD', type: 'FX' },
              { id: 'MXN%3DX', name: 'USD/MXN', type: 'FX' },
              { id: 'PHP%3DX', name: 'USD/PHP', type: 'FX' },
              { id: 'IDR%3DX', name: 'USD/IDR', type: 'FX' },
              { id: 'THB%3DX', name: 'USD/THB', type: 'FX' },
              { id: 'MYR%3DX', name: 'USD/MYR', type: 'FX' },
              { id: 'ZAR%3DX', name: 'USD/ZAR', type: 'FX' },
              { id: 'RUB%3DX', name: 'USD/RUB', type: 'FX' },
          ];

          const newData: {symbol: string, name: string, price: number, change: number, type: string}[] = [];

          for (const s of symbols) {
              const targetUrl = `https://query1.finance.yahoo.com/v8/finance/chart/${s.id}?interval=1d&range=1d&_t=${Date.now()}`;
              
              for (const proxyBase of RSS_PROXIES) {
                  try {
                      const proxyUrl = `${proxyBase}${encodeURIComponent(targetUrl)}`;
                      const res = await fetch(proxyUrl);
                      if (!res.ok) continue;

                      let text = await res.text();
                      if (text.trim().startsWith('{')) {
                          try {
                              const json = JSON.parse(text);
                              if (json.contents) text = json.contents;
                          } catch(e) {}
                      }

                      const data = JSON.parse(text) as YahooChartResult;
                      const meta = data.chart?.result?.[0]?.meta;
                      
                      if (meta) {
                          newData.push({
                              symbol: s.id,
                              name: s.name,
                              price: meta.regularMarketPrice,
                              change: meta.regularMarketPrice - meta.previousClose,
                              type: s.type
                          });
                          break;
                      }
                  } catch (e) {}
              }
          }
          if (newData.length > 0) {
              setTopTickerData(newData);
          }
      };

      fetchTopTicker();
      const interval = setInterval(fetchTopTicker, 60000); 
      return () => clearInterval(interval);
  }, []);

  // Fetch Feeds Logic
  useEffect(() => {
    const fetchAllFeeds = async () => {
      for (const config of FEEDS) {
        
        const attemptFetch = async () => {
          // DIRECT API HANDLING FOR FISCAL DATA (Treasury)
          if (config.category === 'TREASURY' && config.url.includes('fiscaldata.treasury.gov')) {
             let json: any;
             let success = false;

             // Attempt 1: Direct Fetch with Headers
             try {
                const response = await fetch(config.url, {
                    method: 'GET',
                    headers: { 'Accept': 'application/json' },
                    cache: 'no-cache' // Ensure we don't get stale empty data
                });
                if (response.ok) {
                    json = await response.json();
                    success = true;
                }
             } catch (e) {
                 // console.warn("Direct Treasury Fetch Failed, attempting proxy...", e);
             }

             // Attempt 2: Proxy Fallback
             if (!success) {
                 for (const proxyBase of RSS_PROXIES) {
                     try {
                         const proxyUrl = `${proxyBase}${encodeURIComponent(config.url)}`;
                         const res = await fetch(proxyUrl);
                         if (!res.ok) continue;
                         
                         let text = await res.text();
                         // Unwrap JSON from proxy wrappers
                         if (text.trim().startsWith('{')) {
                             try {
                                 const wrapper = JSON.parse(text);
                                 if (wrapper.contents) text = wrapper.contents;
                                 else if (wrapper.data && typeof wrapper.data === 'string') text = wrapper.data;
                             } catch(e) {}
                         }
                         
                         json = JSON.parse(text);
                         if (json && json.data) {
                             success = true;
                             break;
                         }
                     } catch(e) {}
                 }
             }

             if (success && json) {
                // PARSE FISCAL DATA
                if (config.id === 'debt') {
                    const data = json.data;
                    
                    if (data && Array.isArray(data)) {
                        // Find the first valid entry where debt value is present and not null/zero
                        // The API sometimes returns a record for 'today' with null values early in the day
                        const validEntry = data.find((d: any) => d.tot_pub_debt_out_amt && parseFloat(d.tot_pub_debt_out_amt) > 0);
                        const displayEntry = validEntry || data[0]; // Fallback to latest even if invalid for RSS listing
                        
                        if (validEntry) {
                            const val = parseFloat(validEntry.tot_pub_debt_out_amt);
                            setDebtValue(val);
                        }
                        
                        const history = data
                            .map((d: any) => ({ value: parseFloat(d.tot_pub_debt_out_amt) }))
                            .filter((d: any) => !isNaN(d.value) && d.value > 0)
                            .reverse();
                            
                        setDebtHistory(history);

                        if (displayEntry) {
                            const pubDebt = displayEntry.debt_held_public_amt ? parseFloat(displayEntry.debt_held_public_amt) : 0;
                            const intraGov = displayEntry.intragov_hold_amt ? parseFloat(displayEntry.intragov_hold_amt) : 0;
                            const total = displayEntry.tot_pub_debt_out_amt ? parseFloat(displayEntry.tot_pub_debt_out_amt) : 0;

                            return [{
                                title: `Total Public Debt: ${new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(total)}`,
                                pubDate: displayEntry.record_date || new Date().toISOString(),
                                link: 'https://fiscaldata.treasury.gov/datasets/debt-to-the-penny/',
                                guid: `debt-${displayEntry.record_date}`,
                                author: 'U.S. Treasury',
                                description: `Public: ${new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', notation: 'compact' }).format(pubDebt)} | Intragov: ${new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', notation: 'compact' }).format(intraGov)}`,
                                content: '',
                                enclosure: {},
                                categories: ['Finance'],
                                sourceName: config.name
                            }];
                        }
                    }
                }
                
                if (config.id === 'treasury-cash') {
                    const data = json.data;
                    if (data && data.length > 0) {
                         // Find the most recent record (sometimes weekends are skipped)
                         const latest = data[0];
                         if (latest) {
                             const totalCash = parseFloat(latest.open_today_bal) || 0;
                             setCashValue(totalCash * 1000000); 
                         }
                         return [];
                    }
                }

                if (config.id === 'treasury-gold') {
                    const data = json.data;
                    if (data && data.length > 0) {
                         const latest = data[0];
                         const totalGold = parseFloat(latest.book_value_amt) || 0;
                         setGoldValue(totalGold);
                         return [];
                    }
                }

                if (config.id === 'treasury-rates') {
                     const data = json.data;
                     if (data && data.length > 0) {
                         const latest = data[0];
                         const rate = parseFloat(latest.avg_interest_rate_amt);
                         setInterestRate(rate);

                         const history = data.map((d: any) => ({ value: parseFloat(d.avg_interest_rate_amt) })).reverse();
                         setRatesHistory(history);

                         return [];
                     }
                }

                if (config.id === 'treasury-bills') {
                     const data = json.data;
                     if (data && Array.isArray(data)) {
                         return data.map((d: any) => ({
                             title: `${d.security_type_desc} - ${d.security_term}`,
                             link: 'https://fiscaldata.treasury.gov/datasets/monthly-statement-public-debt/summary-of-marketable-securities',
                             pubDate: d.issue_date ? new Date(d.issue_date).toISOString() : new Date().toISOString(),
                             description: `Rate: ${d.interest_rate || '0'}% | Maturity: ${d.maturity_date} | Amount: $${d.amt_outstanding_mil}M`,
                             guid: `tbill-${d.cusip || Math.random()}`,
                             author: 'U.S. Treasury',
                             thumbnail: '',
                             content: '',
                             categories: ['TREASURY'],
                             sourceName: config.name
                         }));
                     }
                }

                return [];
             } else {
                 throw new Error("API Fail");
             }
          }

          // STANDARD RSS FETCHING
          for (const proxyBase of RSS_PROXIES) {
             try {
               let proxyUrl = proxyBase;
               if (proxyBase.includes('corsproxy.io')) {
                    proxyUrl = `${proxyBase}${config.url}`;
               } else {
                    proxyUrl = `${proxyBase}${encodeURIComponent(config.url)}`;
               }

               const controller = new AbortController();
               const timeoutId = setTimeout(() => controller.abort(), 15000);
               const response = await fetch(proxyUrl, { 
                   signal: controller.signal,
                   headers: {
                       'Accept': 'application/rss+xml, application/xml, text/xml, */*'
                   } 
               });
               clearTimeout(timeoutId);

               if (!response.ok) continue;
               
               let contents = await response.text();
               if (!contents) throw new Error('No content');
               
               // Sanitize content before parsing
               contents = contents.trim();

               // Robust JSON Unwrapping for proxies like allorigins
               if (contents.startsWith('{')) {
                   try {
                       const json = JSON.parse(contents);
                       if (json.contents) contents = json.contents;
                       else if (json.data) contents = json.data; 
                       // Sometimes error messages are JSON, ignore if so
                       else if (json.status && json.status.http_code && json.status.http_code !== 200) continue;
                   } catch (e) {}
               }
               
               const parser = new DOMParser();
               const xmlDoc = parser.parseFromString(contents, "text/xml");
               if (xmlDoc.querySelector("parsererror")) throw new Error("XML Parse Error");

               let items = Array.from(xmlDoc.querySelectorAll("item"));
               // Fallback to Atom entries if no items found
               if (items.length === 0) {
                   items = Array.from(xmlDoc.querySelectorAll("entry"));
               }

               const parsedItems = items.map(item => ({
                   title: item.querySelector("title")?.textContent || "Untitled",
                   link: (item.querySelector("link")?.textContent || item.querySelector("link")?.getAttribute("href")) || "",
                   pubDate: item.querySelector("pubDate")?.textContent || item.querySelector("updated")?.textContent || new Date().toISOString(),
                   description: item.querySelector("description")?.textContent || item.querySelector("summary")?.textContent || "",
                   guid: item.querySelector("guid")?.textContent || item.querySelector("id")?.textContent || Math.random().toString(),
                   author: config.name,
                   thumbnail: '',
                   content: item.querySelector("description")?.textContent || item.querySelector("content")?.textContent || "",
                   enclosure: {},
                   categories: [],
                   sourceName: config.name
               }));
               
               // Return immediately if we got items
               if (parsedItems.length > 0) return parsedItems;
               
             } catch (err) { /* Next Proxy */ }
          }
          
          // RSS2JSON Fallback
          try {
              const rss2jsonUrl = `https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(config.url)}`;
              const res = await fetch(rss2jsonUrl);
              if (res.ok) {
                  const data = await res.json();
                  if (data.status === 'ok') {
                      return data.items.map((item: any) => ({
                          title: item.title,
                          link: item.link,
                          pubDate: item.pubDate,
                          description: item.description,
                          guid: item.guid,
                          author: item.author,
                          thumbnail: item.thumbnail,
                          content: item.content,
                          categories: item.categories || [],
                          sourceName: config.name
                      }));
                  }
              }
          } catch(e) {}

          throw new Error("Failed");
        };

        try {
          const result = await attemptFetch();
          const enriched = result.map(i => ({ ...i, color: config.color }));

          setFeedStates(prev => ({
            ...prev,
            [config.id]: { items: enriched, loading: false, error: false }
          }));

          setGlobalStream(prev => {
            const combined = [...prev, ...enriched];
            const unique = Array.from(new Map(combined.map(item => [item.link, item])).values()) as RSSItem[];
            return unique.sort((a, b) => safeDate(b.pubDate).getTime() - safeDate(a.pubDate).getTime()).slice(0, 200);
          });

        } catch (error) {
          setFeedStates(prev => ({ ...prev, [config.id]: { items: [], loading: false, error: true } }));
        }
      }
    };
    fetchAllFeeds();
  }, []);

  // Filter Logic
  const visibleFeeds = useMemo(() => {
      return FEEDS.filter(feed => {
          if (activeCategory !== 'ALL' && feed.category !== activeCategory) return false;
          if (!searchTerm) return true;
          const state = feedStates[feed.id];
          const hasItems = state?.items.length > 0;
          if (feed.name.toLowerCase().includes(searchTerm.toLowerCase())) return true;
          if (hasItems) return state.items.some(i => i.title.toLowerCase().includes(searchTerm.toLowerCase()));
          return false;
      });
  }, [activeCategory, searchTerm, feedStates]);

  const uniqueSources = useMemo(() => {
    return Array.from(new Set(globalStream.map(i => i.sourceName || 'Unknown'))).sort();
  }, [globalStream]);

  const liveStreamFiltered = useMemo(() => {
    let stream = globalStream;
    if (liveWireSourceFilter !== 'ALL') stream = stream.filter(i => i.sourceName === liveWireSourceFilter);
    if (!searchTerm) return stream;
    const lower = searchTerm.toLowerCase();
    return stream.filter(i => i.title.toLowerCase().includes(lower) || i.sourceName?.toLowerCase().includes(lower));
  }, [globalStream, searchTerm, liveWireSourceFilter]);

  // Formatted Values
  const formattedDebt = useMemo(() => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(debtValue), [debtValue]);
  const formattedCash = useMemo(() => new Intl.NumberFormat('en-US', { style: 'decimal', notation: 'compact', maximumFractionDigits: 1 }).format(cashValue), [cashValue]);
  const formattedGold = useMemo(() => new Intl.NumberFormat('en-US', { style: 'decimal', notation: 'compact', maximumFractionDigits: 1 }).format(goldValue), [goldValue]);

  // Ticker Items (Top)
  const tickerItems = useMemo(() => {
      return topTickerData.map(b => (
          <div key={b.symbol} className={`flex items-center gap-2 px-3 py-1 rounded-md border shadow-[0_0_10px_rgba(6,182,212,0.1)] transition-colors ${
              b.type === 'BOND' ? 'bg-cyan-900/10 border-cyan-500/30 hover:bg-cyan-900/30' :
              b.type === 'COMM' ? 'bg-amber-900/10 border-amber-500/30 hover:bg-amber-900/30' :
              'bg-indigo-900/10 border-indigo-500/30 hover:bg-indigo-900/30'
          }`}>
              <span className={`font-medium text-xs tracking-wider ${
                   b.type === 'BOND' ? 'text-cyan-400' :
                   b.type === 'COMM' ? 'text-amber-400' :
                   'text-indigo-400'
              }`}>{b.name}</span>
              <span className={`text-xs font-mono font-normal ${b.change >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                  {b.price.toFixed(b.type === 'FX' ? 4 : 2)}{b.type === 'BOND' ? '%' : ''}
              </span>
              <span className="text-[10px] text-gray-400 font-thin flex items-center">
                  {b.change >= 0 ? '▲' : '▼'} {Math.abs(b.change).toFixed(2)}
              </span>
          </div>
      ));
  }, [topTickerData]);

  // Stock Ticker Items
  const stockTickerItems = useMemo(() => {
      return stockIndices.map(s => (
          <div key={s.symbol} className="flex items-center gap-3 px-6 border-l border-white/5 bg-white/[0.02] h-full">
               <span className="font-bold text-cyan-500/80 text-[10px] tracking-widest">{s.name}</span>
               <span className="text-white font-mono text-xs font-medium">{new Intl.NumberFormat('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(s.price)}</span>
               <div className={`flex items-center text-[10px] font-mono ${s.change >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                  {s.change >= 0 ? '▲' : '▼'}
                  <span className="ml-1">{Math.abs(s.change).toFixed(2)}</span>
                  <span className="ml-1 opacity-70">({Math.abs(s.percentChange).toFixed(2)}%)</span>
               </div>
          </div>
      ));
  }, [stockIndices]);

  // Crypto Ticker Items
  const cryptoTickerItems = useMemo(() => {
      return cryptoIndices.map(s => (
          <div key={s.symbol} className="flex items-center gap-3 px-4 border-l border-white/5 bg-[#f59e0b]/[0.05] h-full">
               <span className="font-bold text-amber-500/80 text-[10px] tracking-widest">{s.name}</span>
               <span className="text-white font-mono text-xs font-medium">${new Intl.NumberFormat('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 4 }).format(s.price)}</span>
               <div className={`flex items-center text-[10px] font-mono ${s.change >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                  {s.change >= 0 ? '▲' : '▼'}
                  <span className="ml-1">{Math.abs(s.percentChange).toFixed(2)}%</span>
               </div>
          </div>
      ));
  }, [cryptoIndices]);

  // Military Ticker Items
  const militaryTickerItems = useMemo(() => {
    const milFeeds = FEEDS.filter(f => f.category === 'MILITARY');
    const items: RSSItem[] = [];
    milFeeds.forEach(feed => {
        const state = feedStates[feed.id];
        if (state?.items) items.push(...state.items);
    });
    
    // Sort by newest
    const sorted = items.sort((a, b) => safeDate(b.pubDate).getTime() - safeDate(a.pubDate).getTime()).slice(0, 30);

    return sorted.map((item, idx) => (
         <span key={`mil-${idx}`} className="flex items-center gap-2 px-4">
             <span className="w-1.5 h-1.5 bg-red-500 rounded-full animate-pulse"></span>
             <span className="text-red-500/70 font-bold text-[10px] tracking-widest uppercase">{item.sourceName}:</span>
             <span className="text-gray-400 text-xs font-mono font-thin uppercase">{item.title}</span>
         </span>
    ));
  }, [feedStates]);

  const categoriesToRender = useMemo(() => {
      if (activeCategory === 'ALL') return CATEGORIES.filter(c => c.id !== 'ALL');
      return CATEGORIES.filter(c => c.id === activeCategory);
  }, [activeCategory]);
  
  const expandedFeedConfig = useMemo(() => expandedFeedId ? FEEDS.find(f => f.id === expandedFeedId) : null, [expandedFeedId]);

  return (
    <div className="w-full h-screen flex flex-col text-gray-200 font-mono font-thin selection:bg-cyan-500/30 selection:text-cyan-200">
      
      {/* TOP BAR */}
      <div className="flex-none bg-black/40 backdrop-blur-md border-b border-white/10 z-50">
        <div className="flex h-14">
            <div className="w-64 flex-none flex items-center px-6 border-r border-white/10 bg-black/20">
                <div className="w-3 h-3 bg-cyan-500 rounded-sm mr-3 animate-pulse shadow-[0_0_10px_#06b6d4]"></div>
                <h1 className="text-2xl font-black tracking-widest text-gray-100">StackNews</h1>
            </div>
            <div className="flex-1 flex items-center overflow-hidden relative">
                <Ticker items={tickerItems} className="bg-black/40 border-b border-white/10" />
            </div>
            <div className="w-48 flex-none flex items-center justify-end px-6 gap-4 border-l border-white/10 bg-black/20 text-sm font-medium tracking-tight">
                 <Clock size={14} className="text-cyan-500" />
                 <span className="text-cyan-100 font-medium">{format(time, 'HH:mm:ss')}</span>
                 <span className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_8px_#22c55e]"></span>
            </div>
        </div>
      </div>

      {/* STOCK TICKER BAR */}
      {stockIndices.length > 0 && (
        <div className="flex-none bg-[#020617] border-b border-white/5 z-40 relative">
             <Ticker items={stockTickerItems} speed={25} className="h-9 bg-transparent" />
        </div>
      )}

      <div className="flex-1 flex overflow-hidden">
          
          {/* LEFT SIDEBAR */}
          <nav className="w-64 flex-none bg-black/20 backdrop-blur-lg border-r border-white/5 flex flex-col hidden lg:flex">
              <div className="p-4 space-y-1 flex-1 overflow-y-auto scrollbar-thin">
                  <div className="text-[10px] font-medium text-gray-500 mb-2 px-2 tracking-[0.2em] uppercase">Select Frequency</div>
                  {CATEGORIES.map(cat => (
                      <button
                        key={cat.id}
                        onClick={() => setActiveCategory(cat.id)}
                        className={`w-full flex items-center gap-3 px-4 py-2 rounded-lg transition-all duration-200 group relative overflow-hidden ${
                            activeCategory === cat.id 
                            ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 shadow-[0_0_15px_rgba(6,182,212,0.1)]' 
                            : 'text-gray-400 hover:bg-white/5 hover:text-white'
                        }`}
                      >
                          <cat.icon size={16} strokeWidth={1.5} />
                          <span className={`text-xs tracking-wider ${activeCategory === cat.id ? 'font-bold' : 'font-medium'}`}>{cat.label}</span>
                          {activeCategory === cat.id && <div className="absolute right-0 top-0 bottom-0 w-1 bg-cyan-500"></div>}
                      </button>
                  ))}
              </div>
              <div className="p-4 border-t border-white/5 flex-none">
                 <div className="bg-gradient-to-br from-red-900/20 to-black border border-red-500/30 p-3 rounded-lg">
                    <div className="text-[10px] text-red-400 font-medium mb-1 uppercase tracking-widest">National Debt</div>
                    <div className="text-lg text-white font-bold tabular-nums tracking-tighter">
                        {debtValue > 0 ? formattedDebt : 'SYNCING...'}
                    </div>
                 </div>
              </div>
          </nav>

          {/* MAIN CONTENT */}
          <main className="flex-1 flex flex-col min-w-0 bg-gradient-to-b from-transparent to-black/40 relative">
              
              <div className="p-4 border-b border-white/5 flex items-center gap-4 bg-white/[0.02]">
                  <div className="relative flex-1 max-w-2xl">
                      <Search className="absolute left-3 top-2.5 text-gray-500 w-4 h-4" />
                      <input 
                        type="text" 
                        placeholder="SEARCH DATA STREAMS..." 
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full bg-black/40 border border-white/10 rounded-md py-2 pl-10 pr-4 text-xs font-normal font-mono text-white focus:outline-none focus:border-cyan-500/50 focus:border-opacity-50 focus:shadow-[0_0_15px_rgba(6,182,212,0.2)] transition-all placeholder-gray-600 caret-cyan-500 selection:bg-cyan-500/30 tracking-wide font-thin"
                      />
                  </div>
                  <div className="text-xs font-thin text-gray-500 hidden md:block tracking-wide">
                      SHOWING <span className="text-white font-medium">{visibleFeeds.length}</span> FEEDS
                  </div>
              </div>

              <div className="flex-1 overflow-y-auto p-6 scrollbar-thin">
                  
                  {/* TREASURY HERO ROW */}
                  {(activeCategory === 'ALL' || activeCategory === 'TREASURY') && (
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8 animate-fade-in">
                          <StatCard 
                            label="Total Public Debt" 
                            tooltip="The total money the U.S. government owes. This includes money owed to other countries, investors, and its own agencies."
                            value={debtValue > 0 ? formattedDebt : 'LOADING...'} 
                            trend="up" 
                            color="#ef4444" 
                            isLive 
                            className="md:col-span-2"
                          >
                             {debtHistory.length > 0 && <Sparkline data={debtHistory} color="#ef4444" />}
                          </StatCard>
                          <StatCard 
                            label="Operating Cash" 
                            tooltip="The money the government currently has in its checking account to pay for immediate bills and expenses."
                            value={cashValue > 0 ? formattedCash : 'LOADING...'} 
                            prefix="$" 
                            subValue="LIQUID ASSETS" 
                            trend="neutral" 
                            color="#22c55e" 
                          />
                          <StatCard 
                            label="Avg Interest Rate" 
                            tooltip="The average interest rate the government pays on the money it borrows. Higher rates mean more tax money goes to paying interest."
                            value={interestRate > 0 ? interestRate.toFixed(3) : '--'} 
                            prefix="%" 
                            subValue="COST OF DEBT" 
                            trend="neutral" 
                            color="#38bdf8"
                          >
                              {ratesHistory.length > 0 && <Sparkline data={ratesHistory} color="#38bdf8" />}
                          </StatCard>
                      </div>
                  )}

                  {/* MACRO/FED HERO ROW */}
                  {(activeCategory === 'ALL' || activeCategory === 'FEDERAL RESERVE') && (
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8 animate-fade-in">
                          {/* Fed Funds Rate + Sparkline */}
                          <StatCard 
                            label="Fed Funds Rate" 
                            tooltip="The interest rate banks charge each other for overnight loans. The Fed sets this to influence the economy and inflation."
                            value={`${fedFunds.length > 0 ? fedFunds[fedFunds.length-1].value : '--'}%`} 
                            trend="neutral" 
                            color="#a78bfa"
                          >
                             {fedFunds.length > 0 && <Sparkline data={fedFunds} color="#a78bfa" />}
                          </StatCard>

                          {/* Yield Curve Sentinel */}
                          <StatCard 
                            label="10Y-2Y Spread" 
                            tooltip="The difference between 10-year and 2-year Treasury yields. Negative values often predict recessions."
                            value={yieldSpread !== null ? `${yieldSpread.toFixed(2)}%` : '--'} 
                            subValue={yieldSpread !== null && yieldSpread < 0 ? "RECESSION SIGNAL" : "NORMAL YIELD"}
                            trend={yieldSpread !== null && yieldSpread < 0 ? 'down' : 'up'} 
                            color="#f472b6"
                            valueColor={yieldSpread !== null && yieldSpread < 0 ? '#ef4444' : '#22d3ee'}
                          >
                              {spreadHistory.length > 0 && <Sparkline data={spreadHistory} color="#f472b6" />}
                          </StatCard>
                          
                          {/* Inflation Gauge */}
                          <StatCard 
                            label="US CPI (YoY)" 
                            tooltip="Consumer Price Index: A measure of the average change over time in the prices paid by consumers (Year-Over-Year)."
                            value={cpiYOY !== null ? `${cpiYOY.toFixed(1)}%` : '--'}
                            trend={cpiTrend}
                            color="#facc15"
                          >
                              {cpiHistory.length > 0 && <Sparkline data={cpiHistory} color="#facc15" />}
                          </StatCard>

                          {/* Central Bank Monitor */}
                          <CentralBankMonitor rates={centralBankRates} loading={cbLoading} className="h-52" />
                      </div>
                  )}

                  {/* FEED GRID */}
                  {categoriesToRender.map(category => {
                      const sectionFeeds = visibleFeeds.filter(f => f.category === category.id);
                      if (sectionFeeds.length === 0) return null;

                      return (
                          <div key={category.id} className="mb-12 animate-fade-in">
                              <div className="flex items-center gap-3 mb-6 px-1 border-b border-white/10 pb-2">
                                  <category.icon size={18} className="text-cyan-500" />
                                  <h2 className="text-xs font-extrabold text-cyan-400 tracking-[0.2em] uppercase border-l-4 border-cyan-500 pl-3">{category.label}</h2>
                                  <div className="flex-1 h-px bg-gradient-to-r from-cyan-500/20 to-transparent"></div>
                              </div>

                              {/* DENSE GRID LAYOUT - 1-4 COLUMNS */}
                              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-4">
                                  {sectionFeeds.map((feed) => {
                                      const state = feedStates[feed.id];
                                      const isExpanded = expandedFeedId === feed.id;

                                      return (
                                          <React.Fragment key={feed.id}>
                                            {/* Placeholder for grid layout stability when expanded */}
                                            {isExpanded && <div className="h-[400px] rounded-lg bg-white/5 border border-white/5" />}

                                            <div className={isExpanded ? 'hidden' : 'block'}>
                                              <Panel 
                                                  title={feed.name} 
                                                  color={state.error ? '#ef4444' : feed.color}
                                                  loading={state.loading}
                                                  isExpanded={isExpanded}
                                                  onExpand={() => setExpandedFeedId(isExpanded ? null : feed.id)}
                                                  className="h-[400px]"
                                                  actionIcon={state.items.length > 0 ? <div className="text-[10px] font-medium opacity-50 tracking-wide">{state.items.length} LOGS</div> : null}
                                              >
                                                  {state.error ? (
                                                      <div className="h-full flex flex-col items-center justify-center text-red-500 gap-2">
                                                          <AlertCircle size={24} />
                                                          <span className="text-xs font-medium tracking-widest">CONNECTION LOST</span>
                                                      </div>
                                                  ) : (
                                                      <FeedList 
                                                        items={state.items} 
                                                        color={feed.color} 
                                                        onItemClick={(item) => setSelectedItem(item)} 
                                                      />
                                                  )}
                                              </Panel>
                                            </div>
                                          </React.Fragment>
                                      );
                                  })}
                              </div>
                          </div>
                      );
                  })}
              </div>
          </main>

          {/* RIGHT SIDEBAR: Live Wire */}
          <aside className="w-80 flex-none bg-black/20 backdrop-blur-md border-l border-white/5 flex flex-col hidden 2xl:flex">
              <div className="p-3 border-b border-white/10 flex flex-col gap-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold tracking-widest text-cyan-400 uppercase flex items-center gap-2">
                        Live Wire
                        <span className="inline-block w-1.5 h-3 bg-cyan-500 animate-pulse shadow-[0_0_8px_#06b6d4]"></span>
                    </span>
                    <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                  </div>
                  
                  <div className="relative">
                      <Filter className="absolute left-2 top-2 text-cyan-500/50" size={12} />
                      <select 
                        value={liveWireSourceFilter}
                        onChange={(e) => setLiveWireSourceFilter(e.target.value)}
                        className="w-full bg-black/40 border border-white/10 rounded text-[10px] font-medium py-1.5 pl-7 pr-2 text-gray-300 focus:outline-none focus:border-cyan-500/50 appearance-none cursor-pointer hover:bg-white/5 tracking-wide font-thin"
                      >
                          <option value="ALL">ALL SOURCES</option>
                          {uniqueSources.map(source => (
                              <option key={source} value={source}>{source}</option>
                          ))}
                      </select>
                  </div>
              </div>
              
              <div className="flex-1 overflow-y-auto p-0 scrollbar-thin">
                  {liveStreamFiltered.map((item, idx) => (
                      <div 
                        key={`${item.link}-${idx}`} 
                        onClick={() => setSelectedItem(item)}
                        className="p-4 border-b border-white/5 hover:bg-white/5 cursor-pointer transition-colors group relative"
                      >
                          <div className="flex items-center gap-2 mb-1">
                              <span className="w-1 h-3 rounded-full" style={{ backgroundColor: item.color || '#fff' }}></span>
                              <span className="text-[10px] font-bold uppercase text-gray-500 group-hover:text-gray-400 tracking-wider">{item.sourceName}</span>
                          </div>
                          <h4 className="text-[11px] font-medium text-gray-300 group-hover:text-cyan-400 transition-colors leading-snug mb-1 tracking-tight pr-6">
                              {item.title}
                          </h4>
                          <div className="text-[10px] font-medium text-gray-600">
                              {format(safeDate(item.pubDate), 'HH:mm:ss')}
                          </div>
                          
                          {/* Copy Button */}
                          <button
                              onClick={(e) => {
                                  e.stopPropagation();
                                  navigator.clipboard.writeText(item.link);
                                  setCopyFeedback(true);
                                  setTimeout(() => setCopyFeedback(false), 2000);
                              }}
                              className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 p-1.5 hover:bg-white/10 rounded text-gray-500 hover:text-cyan-400 transition-all"
                              title="Copy Link"
                          >
                              {copyFeedback ? <Check size={12} className="text-green-400" /> : <LinkIcon size={12} />}
                          </button>
                      </div>
                  ))}
              </div>
          </aside>
      </div>
      
      {/* BOTTOM TICKERS */}
      <div className="flex-none z-50 flex flex-col">
        {/* CRYPTO TICKER */}
        <Ticker items={cryptoTickerItems} speed={25} className="bg-[#0f172a] border-t border-white/10" />
        {/* MILITARY TICKER */}
        <Ticker items={militaryTickerItems} speed={30} className="bg-[#030712] border-t border-white/10" />
      </div>

      {/* EXPANDED FEED OVERLAY (Fixed at Root for correct z-index/transform behavior) */}
      {expandedFeedConfig && (
        <Panel 
            title={expandedFeedConfig.name} 
            color={feedStates[expandedFeedConfig.id]?.error ? '#ef4444' : expandedFeedConfig.color}
            loading={feedStates[expandedFeedConfig.id]?.loading}
            isExpanded={true}
            onExpand={() => setExpandedFeedId(null)}
            className="fixed inset-4 z-[90] h-auto bg-[#030712]/95 backdrop-blur-xl shadow-2xl border-opacity-50"
            actionIcon={feedStates[expandedFeedConfig.id]?.items.length > 0 ? <div className="text-[10px] font-medium opacity-50 tracking-wide">{feedStates[expandedFeedConfig.id]?.items.length} LOGS</div> : null}
        >
            {feedStates[expandedFeedConfig.id]?.error ? (
                <div className="h-full flex flex-col items-center justify-center text-red-500 gap-2">
                    <AlertCircle size={24} />
                    <span className="text-xs font-medium tracking-widest">CONNECTION LOST</span>
                </div>
            ) : (
                <FeedList 
                   items={feedStates[expandedFeedConfig.id]?.items} 
                   color={expandedFeedConfig.color} 
                   onItemClick={(item) => setSelectedItem(item)}
                />
            )}
        </Panel>
      )}

      {/* DETAIL OVERLAY */}
      {selectedItem && (
          <div className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in" onClick={() => setSelectedItem(null)}>
              <div className="bg-[#0f172a] border border-white/10 w-full max-w-3xl rounded-xl shadow-2xl overflow-hidden flex flex-col max-h-[80vh]" onClick={(e) => e.stopPropagation()}>
                  <div className="p-6 border-b border-white/10 flex justify-between items-start bg-black/20">
                      <div>
                          <div className="flex items-center gap-3 mb-2">
                              <span className="px-2 py-0.5 rounded text-[10px] font-extrabold uppercase tracking-widest bg-white/10 text-white" style={{ color: selectedItem.color }}>
                                  {selectedItem.sourceName}
                              </span>
                              <span className="text-xs font-medium text-gray-500">{format(safeDate(selectedItem.pubDate), 'PPP p')}</span>
                          </div>
                          <h2 className="text-xl md:text-2xl font-black text-white leading-snug tracking-tight">{selectedItem.title}</h2>
                      </div>
                      <button onClick={() => setSelectedItem(null)} className="p-2 hover:bg-white/10 rounded-full text-gray-400 hover:text-white transition-colors">
                          <X size={20} />
                      </button>
                  </div>
                  
                  <div className="p-8 overflow-y-auto flex-1 text-sm text-gray-400 font-medium leading-relaxed space-y-4 tracking-wide">
                      <p>
                          {selectedItem.description?.replace(/<[^>]*>?/gm, '') || "No description provided by source feed."}
                          <span className="inline-block w-2 h-4 bg-cyan-500 ml-1 animate-pulse align-middle shadow-[0_0_8px_#06b6d4]"></span>
                      </p>
                  </div>

                  <div className="p-6 border-t border-white/10 bg-black/20 flex justify-end gap-4">
                      <button 
                          onClick={() => {
                              navigator.clipboard.writeText(selectedItem.link);
                              setCopyFeedback(true);
                              setTimeout(() => setCopyFeedback(false), 2000);
                          }}
                          className={`flex items-center gap-2 bg-white/5 hover:bg-white/10 text-gray-300 px-4 py-2 rounded-lg font-bold transition-all text-xs uppercase tracking-widest border border-white/5 ${copyFeedback ? 'text-green-400 border-green-500/30 bg-green-900/10' : ''}`}
                      >
                          {copyFeedback ? (
                              <><span>Copied!</span><Check size={14} /></>
                          ) : (
                              <><span>Copy Link</span><Copy size={14} /></>
                          )}
                      </button>

                      <a 
                        href={selectedItem.link} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 bg-cyan-600 hover:bg-cyan-500 text-white px-6 py-2 rounded-lg font-bold transition-colors text-xs uppercase tracking-widest"
                      >
                          <span>Open Source Document</span>
                          <ExternalLink size={14} />
                      </a>
                  </div>
              </div>
          </div>
      )}

    </div>
  );
};

export default App;