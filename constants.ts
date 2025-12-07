

import { FeedConfig } from './types';

// Updated Fallback proxy strategy
export const RSS_PROXIES = [
    'https://corsproxy.io/?', // High reliability for streaming
    'https://api.allorigins.win/raw?url=',
    'https://api.codetabs.com/v1/proxy?quest=', // Reliable backup
    'https://api.allorigins.win/get?url=' // Fallback JSON wrapper
];

export const FEEDS: FeedConfig[] = [
  // Treasury Feeds (High Priority)
  {
    id: 'debt',
    // Updated to match PDF Example Request exactly (no fields param, just sort and pagination)
    url: 'https://api.fiscaldata.treasury.gov/services/api/fiscal_service/v2/accounting/od/debt_to_the_penny?sort=-record_date&format=json&page[number]=1&page[size]=30',
    name: 'DEBT TO THE PENNY',
    color: '#ef4444', // Red (Critical)
    category: 'TREASURY'
  },
  {
    id: 'treasury-cash',
    // Increased to 60 to ensure we get enough unique dates after grouping
    url: 'https://api.fiscaldata.treasury.gov/services/api/fiscal_service/v1/accounting/dts/operating_cash_balance?sort=-record_date&page[size]=60',
    name: 'OPERATING CASH',
    color: '#22c55e', // Green
    category: 'TREASURY'
  },
  {
    id: 'treasury-gold',
    url: 'https://api.fiscaldata.treasury.gov/services/api/fiscal_service/v2/accounting/od/status_of_treasury_owned_gold?sort=-record_date&page[size]=20',
    name: 'GOLD RESERVES',
    color: '#facc15', // Yellow/Gold
    category: 'TREASURY'
  },
  {
    id: 'treasury-rates',
    // Increased to 13 (1 year + 1 month) for trend
    url: 'https://api.fiscaldata.treasury.gov/services/api/fiscal_service/v2/accounting/od/avg_interest_rates?sort=-record_date&page[size]=13',
    name: 'AVG INTEREST RATES',
    color: '#38bdf8', // Light Blue
    category: 'TREASURY'
  },
  {
    id: 'treasury-bills',
    url: 'https://api.fiscaldata.treasury.gov/services/api/fiscal_service/v2/accounting/od/marketable_securities?sort=-issue_date&format=json&page[number]=1&page[size]=50',
    name: 'TREASURY BILLS',
    color: '#fb923c',
    category: 'TREASURY'
  },
  {
    id: 'auctions',
    url: 'https://www.treasurydirect.gov/TA_WS/securities/auctioned/rss',
    name: 'TREASURY AUCTIONS',
    color: '#fbbf24', // Amber
    category: 'TREASURY'
  },
  {
    id: 'offerings',
    url: 'https://www.treasurydirect.gov/TA_WS/securities/announced/rss',
    name: 'TREASURY OFFERINGS',
    color: '#84cc16', // Lime
    category: 'TREASURY'
  },
  {
    id: 'treasury-news',
    url: 'https://home.treasury.gov/press-releases/rss',
    name: 'TREASURY PRESS',
    color: '#0ea5e9',
    category: 'TREASURY'
  },
  
  // Federal Reserve Feeds
  {
    id: 'fed-monetary',
    url: 'https://www.federalreserve.gov/feeds/press_monetary.xml',
    name: 'MONETARY POLICY',
    color: '#a78bfa', 
    category: 'FEDERAL RESERVE'
  },
  {
    id: 'fed-reg',
    url: 'https://www.federalreserve.gov/feeds/press_bcreg.xml',
    name: 'REGULATORY POLICY',
    color: '#818cf8', 
    category: 'FEDERAL RESERVE'
  },
  {
    id: 'fed-h10',
    url: 'https://www.federalreserve.gov/feeds/h10.xml',
    name: 'FX RATES (H.10)',
    color: '#c4b5fd', 
    category: 'FEDERAL RESERVE'
  },
  {
    id: 'fed-all',
    url: 'https://www.federalreserve.gov/feeds/press_all.xml',
    name: 'PRESS RELEASES',
    color: '#6366f1', 
    category: 'FEDERAL RESERVE'
  },
  {
    id: 'fed-speeches',
    url: 'https://www.federalreserve.gov/feeds/speeches.xml',
    name: 'SPEECHES',
    color: '#60a5fa', 
    category: 'FEDERAL RESERVE'
  },
  {
    id: 'fed-testimony',
    url: 'https://www.federalreserve.gov/feeds/testimony.xml',
    name: 'TESTIMONY',
    color: '#38bdf8', 
    category: 'FEDERAL RESERVE'
  },
  {
    id: 'fed-chgdel',
    url: 'https://www.federalreserve.gov/feeds/chgdel.xml',
    name: 'CHARGE-OFF RATES',
    color: '#e879f9', 
    category: 'FEDERAL RESERVE'
  },
  {
    id: 'fed-cp',
    url: 'https://www.federalreserve.gov/feeds/cp.xml',
    name: 'COMMERCIAL PAPER',
    color: '#c084fc', 
    category: 'FEDERAL RESERVE'
  },
  {
    id: 'fed-g19',
    url: 'https://www.federalreserve.gov/feeds/g19.xml',
    name: 'CONSUMER CREDIT (G.19)',
    color: '#8b5cf6', 
    category: 'FEDERAL RESERVE'
  },
  {
    id: 'fed-h41',
    url: 'https://www.federalreserve.gov/feeds/h41.xml',
    name: 'RESERVE BALANCES',
    color: '#3b82f6', 
    category: 'FEDERAL RESERVE'
  },
  {
    id: 'fed-z1',
    url: 'https://www.federalreserve.gov/feeds/z1.xml',
    name: 'US FINANCIAL ACCOUNTS',
    color: '#0ea5e9', 
    category: 'FEDERAL RESERVE'
  },
  {
    id: 'fed-prates',
    url: 'https://www.federalreserve.gov/feeds/h15.xml',
    name: 'INTEREST RATES (H.15)',
    color: '#06b6d4', 
    category: 'FEDERAL RESERVE'
  },

  // State Dept Feeds
  {
    id: 'state-africa',
    url: 'https://www.state.gov/rss-feed/africa/feed/',
    name: 'BUREAU OF AFRICA',
    color: '#3b82f6',
    category: 'STATE_DEPT'
  },
  {
    id: 'state-releases',
    url: 'https://www.state.gov/rss-feed/collected-department-releases/feed/',
    name: 'DEPT RELEASES',
    color: '#3b82f6',
    category: 'STATE_DEPT'
  },
  {
    id: 'state-business',
    url: 'https://www.state.gov/rss-feed/direct-line-to-american-business/feed/',
    name: 'AMERICAN BUSINESS',
    color: '#3b82f6',
    category: 'STATE_DEPT'
  },
  {
    id: 'state-eap',
    url: 'https://www.state.gov/rss-feed/east-asia-and-the-pacific/feed/',
    name: 'EAST ASIA & PACIFIC',
    color: '#3b82f6',
    category: 'STATE_DEPT'
  },
  {
    id: 'state-eur',
    url: 'https://www.state.gov/rss-feed/europe-and-eurasia/feed/',
    name: 'EUROPE & EURASIA',
    color: '#3b82f6',
    category: 'STATE_DEPT'
  },
  {
    id: 'state-io',
    url: 'https://www.state.gov/rss-feed/international-organizations/feed/',
    name: 'INTL ORGS',
    color: '#3b82f6',
    category: 'STATE_DEPT'
  },
  {
    id: 'state-nea',
    url: 'https://www.state.gov/rss-feed/near-east/feed/',
    name: 'NEAR EAST',
    color: '#3b82f6',
    category: 'STATE_DEPT'
  },
  {
    id: 'state-press',
    url: 'https://www.state.gov/rss-feed/press-releases/feed/',
    name: 'PRESS RELEASES',
    color: '#3b82f6',
    category: 'STATE_DEPT'
  },
  {
    id: 'state-schedule',
    url: 'https://www.state.gov/rss-feed/public-schedule/feed/',
    name: 'PUBLIC SCHEDULE',
    color: '#3b82f6',
    category: 'STATE_DEPT'
  },
  {
    id: 'state-sec',
    url: 'https://www.state.gov/rss-feed/secretarys-remarks/feed/',
    name: 'SECRETARY REMARKS',
    color: '#3b82f6',
    category: 'STATE_DEPT'
  },
  {
    id: 'state-sca',
    url: 'https://www.state.gov/rss-feed/south-and-central-asia/feed/',
    name: 'SOUTH & CENTRAL ASIA',
    color: '#3b82f6',
    category: 'STATE_DEPT'
  },
  {
    id: 'state-travel',
    url: 'https://travel.state.gov/_res/rss/TAsTWs.xml',
    name: 'TRAVEL ADVISORIES',
    color: '#ef4444', // Red for alerts
    category: 'STATE_DEPT'
  },
  {
    id: 'state-treaties',
    url: 'https://www.state.gov/rss-feed/treaties-new/feed/',
    name: 'TREATIES (TIAS)',
    color: '#3b82f6',
    category: 'STATE_DEPT'
  },
  {
    id: 'state-wha',
    url: 'https://www.state.gov/rss-feed/western-hemisphere/feed/',
    name: 'WESTERN HEMISPHERE',
    color: '#3b82f6',
    category: 'STATE_DEPT'
  },
  
  // UK Feeds
  {
    id: 'uk-mod',
    url: 'https://www.gov.uk/government/organisations/ministry-of-defence.atom',
    name: 'MINISTRY OF DEFENCE',
    color: '#2563eb', // Royal Blue
    category: 'UK'
  },
  {
    id: 'uk-boe',
    url: 'https://www.bankofengland.co.uk/rss/publications',
    name: 'BANK OF ENGLAND',
    color: '#3b82f6',
    category: 'UK'
  },
  {
    id: 'uk-parliament',
    url: 'https://rss.parliament.uk/parliament/default.aspx',
    name: 'UK PARLIAMENT',
    color: '#60a5fa',
    category: 'UK'
  },

  // EUROZONE Feeds
  {
    id: 'ecb-press',
    url: 'https://www.ecb.europa.eu/rss/press.xml',
    name: 'ECB PRESS',
    color: '#3b82f6',
    category: 'EUROZONE'
  },
  {
    id: 'ecb-fx',
    url: 'https://www.ecb.europa.eu/rss/fxref-usd.xml',
    name: 'EUR/USD REF RATE',
    color: '#60a5fa',
    category: 'EUROZONE'
  },
  {
    id: 'bundesbank',
    url: 'https://www.bundesbank.de/service/rss/en/press-releases',
    name: 'BUNDESBANK',
    color: '#fbbf24',
    category: 'EUROZONE'
  },
  {
    id: 'insee',
    url: 'https://www.insee.fr/en/rss/affiche?id=10',
    name: 'INSEE FRANCE',
    color: '#3b82f6',
    category: 'EUROZONE'
  },

  // ASIA PACIFIC Feeds
  {
    id: 'boj',
    url: 'https://www.boj.or.jp/en/rss/whatsnew.xml',
    name: 'BANK OF JAPAN',
    color: '#f87171',
    category: 'ASIA_PACIFIC'
  },
  {
    id: 'rba',
    url: 'https://www.rba.gov.au/rss/rss-cb-media-releases.xml',
    name: 'RBA (AUSTRALIA)',
    color: '#fcd34d',
    category: 'ASIA_PACIFIC'
  },
  {
    id: 'abs',
    url: 'https://www.abs.gov.au/media-centre/media-releases/feed',
    name: 'ABS STATS (AU)',
    color: '#fbbf24',
    category: 'ASIA_PACIFIC'
  },
  {
    id: 'rbi',
    url: 'https://rbi.org.in/notifications_rss.xml',
    name: 'RBI (INDIA)',
    color: '#f97316',
    category: 'ASIA_PACIFIC'
  },
  {
    id: 'caixin',
    url: 'https://www.caixinglobal.com/rss/',
    name: 'CAIXIN (CHINA)',
    color: '#ef4444',
    category: 'ASIA_PACIFIC'
  },
  {
    id: 'scmp',
    url: 'https://www.scmp.com/rss/92/feed',
    name: 'SCMP ECONOMY',
    color: '#ef4444',
    category: 'ASIA_PACIFIC'
  },

  // GLOBAL MACRO Feeds
  {
    id: 'world-bank',
    url: 'https://www.worldbank.org/en/news/rss',
    name: 'WORLD BANK',
    color: '#3b82f6',
    category: 'GLOBAL_MACRO'
  },
  {
    id: 'imf',
    url: 'https://www.imf.org/en/News/RSS',
    name: 'IMF NEWS',
    color: '#60a5fa',
    category: 'GLOBAL_MACRO'
  },
  {
    id: 'bank-russia',
    url: 'https://www.cbr.ru/rss/EngRssPress',
    name: 'BANK OF RUSSIA',
    color: '#dc2626',
    category: 'GLOBAL_MACRO'
  },
  {
    id: 'bcb-brazil',
    url: 'https://www.bcb.gov.br/api/servico/site/rss/en',
    name: 'CENTRAL BANK BRAZIL',
    color: '#f59e0b',
    category: 'GLOBAL_MACRO'
  },
  {
    id: 'saudi-gastat',
    url: 'https://www.stats.gov.sa/en/news/rss',
    name: 'GASTAT SAUDI',
    color: '#10b981',
    category: 'GLOBAL_MACRO'
  },

  // ENERGY Feeds
  {
    id: 'eia-rss',
    url: 'https://www.eia.gov/rss/thisweekinpetroleum.xml',
    name: 'EIA PETROLEUM',
    color: '#f97316',
    category: 'ENERGY'
  },
  {
    id: 'oilprice',
    url: 'https://oilprice.com/rss/main',
    name: 'OILPRICE.COM',
    color: '#f59e0b',
    category: 'ENERGY'
  },
  {
    id: 'rigzone',
    url: 'https://www.rigzone.com/news/rss/rigzone_headlines.aspx',
    name: 'RIGZONE',
    color: '#f97316',
    category: 'ENERGY'
  },
  {
    id: 'world-nuclear',
    url: 'https://www.world-nuclear-news.org/RSS/WNN-News.xml',
    name: 'WORLD NUCLEAR NEWS',
    color: '#10b981',
    category: 'ENERGY'
  },

  // Research & Grant Feeds
  {
    id: 'darpa-projects',
    url: 'https://www.darpa.mil/rss/opportunities.xml',
    name: 'DARPA PROJECTS',
    color: '#8b5cf6', // High-tech Purple
    category: 'RESEARCH'
  },
  
  // Military Feeds
  {
    id: 'mil-leak',
    url: 'https://militaryleak.com/feed/',
    name: 'MILITARY LEAK',
    color: '#4ade80',
    category: 'MILITARY'
  },
  // USMC
  {
    id: 'usmc-tv',
    url: 'https://www.dvidshub.net/rss/unit/637',
    name: 'MARINES TV',
    color: '#ef4444',
    category: 'MILITARY'
  },
  {
    id: 'usmc-news',
    url: 'https://www.marines.mil/DesktopModules/ArticleCS/RSS.ashx?max=10&ContentType=1&Site=481',
    name: 'MARINE CORPS NEWS',
    color: '#ef4444',
    category: 'MILITARY'
  },
  {
    id: 'usmc-press',
    url: 'https://www.marines.mil/DesktopModules/ArticleCS/RSS.ashx?max=10&ContentType=2&Site=481',
    name: 'MARINE CORPS PRESS',
    color: '#ef4444',
    category: 'MILITARY'
  },
  {
    id: 'usmc-alarms',
    url: 'https://www.marines.mil/DesktopModules/ArticleCS/RSS.ashx?ContentType=6&Site=481&max=10&category=14335',
    name: 'MARINE ALARMS',
    color: '#ef4444',
    category: 'MILITARY'
  },
  {
    id: 'usmc-maradmin',
    url: 'https://www.marines.mil/DesktopModules/ArticleCS/RSS.ashx?ContentType=6&Site=481&max=10&category=14336',
    name: 'MARADMINS',
    color: '#ef4444',
    category: 'MILITARY'
  },
  {
    id: 'usmc-orders',
    url: 'https://www.marines.mil/DesktopModules/ArticleCS/RSS.ashx?ContentType=5&Site=481&max=10',
    name: 'USMC ORDERS',
    color: '#ef4444',
    category: 'MILITARY'
  },
  {
    id: 'mil-marines',
    url: 'https://www.military.com/rss-feeds/content?keyword=marine-corps&type=news',
    name: 'MIL.COM MARINES',
    color: '#ef4444',
    category: 'MILITARY'
  },
  // ARMY
  {
    id: 'army-tech',
    url: 'https://www.army-technology.com/feed/',
    name: 'ARMY TECHNOLOGY',
    color: '#16a34a',
    category: 'MILITARY'
  },
  {
    id: 'mil-army',
    url: 'https://www.military.com/rss-feeds/content?keyword=army&type=news',
    name: 'MIL.COM ARMY',
    color: '#16a34a',
    category: 'MILITARY'
  },
  // AIR FORCE
  {
    id: 'mil-af',
    url: 'https://www.military.com/rss-feeds/content?keyword=air-force&type=news',
    name: 'MIL.COM AIR FORCE',
    color: '#0ea5e9',
    category: 'MILITARY'
  },
  // NATIONAL GUARD
  {
    id: 'nat-guard',
    url: 'https://www.nationalguard.mil/DesktopModules/ArticleCS/RSS.ashx?ContentType=1&Site=688&Category=11200&max=20/feed',
    name: 'NATIONAL GUARD NEWS',
    color: '#94a3b8',
    category: 'MILITARY'
  },
  // COAST GUARD
  {
    id: 'mil-cg',
    url: 'https://www.military.com/rss-feeds/content?keyword=coast-guard&type=news',
    name: 'MIL.COM COAST GUARD',
    color: '#f97316',
    category: 'MILITARY'
  },
  // MIL.COM GENERAL
  {
    id: 'mil-headlines',
    url: 'https://www.military.com/rss-feeds/content?keyword=headlines&channel=news&type=news',
    name: 'MIL.COM HEADLINES',
    color: '#84cc16',
    category: 'MILITARY'
  },
  {
    id: 'mil-benefits',
    url: 'https://www.military.com/rss-feeds/content?channel=benefits',
    name: 'MIL.COM BENEFITS',
    color: '#84cc16',
    category: 'MILITARY'
  },
  {
    id: 'mil-spouse',
    url: 'https://www.military.com/rss-feeds/content?channel=spouse+and+family&type=evergreen,news',
    name: 'MILITARY SPOUSE',
    color: '#84cc16',
    category: 'MILITARY'
  },
  {
    id: 'mil-finance',
    url: 'https://www.military.com/rss-feeds/content?channel=money&type=evergreen,news',
    name: 'MILITARY FINANCIAL',
    color: '#84cc16',
    category: 'MILITARY'
  },
  {
    id: 'mil-report',
    url: 'https://www.military.com/rss-feeds/content?channel=military-report&type=newsletter_article',
    name: 'MILITARY REPORT',
    color: '#84cc16',
    category: 'MILITARY'
  },
  // CENTCOM
  {
    id: 'centcom',
    url: 'https://www.centcom.mil/DesktopModules/ArticleCS/RSS.ashx?ContentType=1&Site=808&max=20/feed',
    name: 'US CENTCOM',
    color: '#f59e0b',
    category: 'MILITARY'
  },
  // DOD
  {
    id: 'mil-dod',
    url: 'https://www.military.com/rss-feeds/content?keyword=dod&type=news',
    name: 'MIL.COM DOD',
    color: '#64748b',
    category: 'MILITARY'
  },

  // Crypto Feeds
  {
    id: 'crypto-reddit',
    url: 'https://www.reddit.com/r/CryptoCurrency.rss',
    name: 'CRYPTO REDDIT',
    color: '#f7931a', // Bitcoin Orange
    category: 'CRYPTO'
  },
  // PROTOCOL / INFRA
  {
    id: 'btc-releases',
    url: 'https://bitcoin.org/en/rss/releases.rss',
    name: 'BITCOIN RELEASES',
    color: '#f7931a', 
    category: 'CRYPTO'
  },
  {
    id: 'btc-core-ann',
    url: 'https://bitcoincore.org/en/announcements.xml',
    name: 'BTC CORE ANN',
    color: '#fbbf24', 
    category: 'CRYPTO'
  },
  {
    id: 'btc-core-rss',
    url: 'https://bitcoincore.org/en/rss.xml',
    name: 'BTC CORE RSS',
    color: '#fbbf24', 
    category: 'CRYPTO'
  },
  // BROAD NEWS
  {
    id: 'cointelegraph',
    url: 'https://cointelegraph.com/feed',
    name: 'COINTELEGRAPH',
    color: '#fca5a5', 
    category: 'CRYPTO'
  },
  {
    id: 'btc-mag',
    url: 'https://bitcoinmagazine.com/feed',
    name: 'BITCOIN MAG',
    color: '#fcd34d', 
    category: 'CRYPTO'
  },
  {
    id: 'decrypt',
    url: 'https://decrypt.co/feed',
    name: 'DECRYPT',
    color: '#a5f3fc', 
    category: 'CRYPTO'
  },
  {
    id: 'cryptoslate',
    url: 'https://cryptoslate.com/feed/',
    name: 'CRYPTOSLATE',
    color: '#bae6fd', 
    category: 'CRYPTO'
  },
  {
    id: 'brave-coin',
    url: 'https://bravenewcoin.com/news/rss',
    name: 'BRAVE NEW COIN',
    color: '#7dd3fc', 
    category: 'CRYPTO'
  },
  {
    id: 'btc-news',
    url: 'https://news.bitcoin.com/feed/',
    name: 'BITCOIN.COM NEWS',
    color: '#facc15', 
    category: 'CRYPTO'
  },
  // COMPANY / INFRA
  {
    id: 'coinbase-blog',
    url: 'https://blog.coinbase.com/feed',
    name: 'COINBASE BLOG',
    color: '#2563eb', 
    category: 'CRYPTO'
  },
  {
    id: 'kraken-blog',
    url: 'https://blog.kraken.com/feed/',
    name: 'KRAKEN BLOG',
    color: '#6366f1', 
    category: 'CRYPTO'
  },
  {
    id: 'trezor-blog',
    url: 'https://blog.trezor.io/feed',
    name: 'TREZOR BLOG',
    color: '#10b981', 
    category: 'CRYPTO'
  },
  {
    id: 'coin-atm',
    url: 'https://coinatmradar.com/blog/feed/?x=1',
    name: 'COIN ATM RADAR',
    color: '#34d399', 
    category: 'CRYPTO'
  },
  // EDUCATION / REFERENCE
  {
    id: '99-bitcoins',
    url: 'https://99bitcoins.com/feed/',
    name: '99 BITCOINS',
    color: '#fca5a5', 
    category: 'CRYPTO'
  },
  {
    id: 'crypto-facts',
    url: 'https://cryptocurrencyfacts.com/blog/feed/',
    name: 'CRYPTO FACTS',
    color: '#cbd5e1', 
    category: 'CRYPTO'
  },
  // ANALYSIS
  {
    id: 'crypto-brief',
    url: 'https://cryptobriefing.com/feed/',
    name: 'CRYPTO BRIEFING',
    color: '#818cf8', 
    category: 'CRYPTO'
  },
  {
    id: 'crypto-potato',
    url: 'https://cryptopotato.com/feed',
    name: 'CRYPTO POTATO',
    color: '#f59e0b', 
    category: 'CRYPTO'
  },
  {
    id: 'dc-forecasts',
    url: 'https://www.dcforecasts.com/feed/',
    name: 'DC FORECASTS',
    color: '#60a5fa', 
    category: 'CRYPTO'
  },

  // Mortgage Feeds
  {
    id: 'mort-mbs',
    url: 'https://www.insidemortgagefinance.com/rss/topic/3831-mbs',
    name: 'MBS MARKET',
    color: '#fdba74', 
    category: 'MORTGAGE'
  },
  {
    id: 'mort-house',
    url: 'https://www.insidemortgagefinance.com/rss/topic/3716-affordable-housing',
    name: 'HOUSING POLICY',
    color: '#fb923c', 
    category: 'MORTGAGE'
  },
  {
    id: 'mort-fannie-sec',
    url: 'https://www.insidemortgagefinance.com/rss/topic/3719-fannie-mae',
    name: 'FANNIE MAE',
    color: '#fcd34d', 
    category: 'MORTGAGE'
  },
  {
    id: 'mort-fannie-corp',
    url: 'https://www.fanniemae.com/rss/rss.xml',
    name: 'FANNIE MAE CORP',
    color: '#fcd34d', 
    category: 'MORTGAGE'
  },
  {
    id: 'mort-news-daily',
    url: 'https://www.mortgagenewsdaily.com/rss',
    name: 'MORTGAGE NEWS DAILY',
    color: '#f59e0b', 
    category: 'MORTGAGE'
  },
  {
    id: 'mort-freddie1',
    url: 'https://www.insidemortgagefinance.com/rss/topic/3720-freddie-mac',
    name: 'FREDDIE MAC OPS',
    color: '#fbbf24', 
    category: 'MORTGAGE'
  },
  {
    id: 'mort-freddie2',
    url: 'https://www.insidemortgagefinance.com/rss/topic/3694-freddie-mac',
    name: 'FREDDIE MAC SEC',
    color: '#f59e0b', 
    category: 'MORTGAGE'
  },
  {
    id: 'mort-orig',
    url: 'https://www.insidemortgagefinance.com/rss/topic/1620-originations',
    name: 'ORIGINATIONS',
    color: '#fda4af', 
    category: 'MORTGAGE'
  },
  {
    id: 'mort-credit',
    url: 'https://www.insidemortgagefinance.com/rss/topic/3724-expanded-credit',
    name: 'EXPANDED CREDIT',
    color: '#fb7185', 
    category: 'MORTGAGE'
  },

  // Real Estate Feeds
  {
    id: 'zillow-mkts',
    url: 'https://zillow.mediaroom.com/press-releases?pagetemplate=rss&category=816',
    name: 'ZILLOW MARKETS',
    color: '#38bdf8', // Sky Blue
    category: 'REAL ESTATE'
  },
  {
    id: 'zillow-mlo',
    url: 'https://zillow.mediaroom.com/press-releases?pagetemplate=rss&category=821',
    name: 'ZILLOW MLO',
    color: '#60a5fa', // Blue 400
    category: 'REAL ESTATE'
  },
  {
    id: 'zillow-showing',
    url: 'https://zillow.mediaroom.com/press-releases?pagetemplate=rss&category=822',
    name: 'SHOWING TIME',
    color: '#22d3ee', // Cyan 400
    category: 'REAL ESTATE'
  },
  {
    id: 'usda',
    url: 'https://www.usda.gov/rss/home.xml',
    name: 'USDA NEWS',
    color: '#4ade80', // Green 400
    category: 'REAL ESTATE'
  },
  {
    id: 'hud',
    url: 'https://www.huduser.gov/portal/rss/news_rss.xml',
    name: 'HUD RESEARCH',
    color: '#2dd4bf', 
    category: 'REAL ESTATE'
  },

  // GovInfo Feeds
  {
    id: 'budget',
    url: 'https://www.govinfo.gov/rss/budget.xml',
    name: 'BUDGET OF THE US',
    color: '#fde047', 
    category: 'EXECUTIVE'
  },
  {
    id: 'bills',
    url: 'https://www.govinfo.gov/rss/bills.xml',
    name: 'CONGRESSIONAL BILLS',
    color: '#34d399', 
    category: 'LEGISLATION'
  },
  {
    id: 'bills-enr',
    url: 'https://www.govinfo.gov/rss/bills-enr.xml',
    name: 'ENROLLED BILLS',
    color: '#22d3ee', 
    category: 'LEGISLATION'
  },
  {
    id: 'billstatus',
    url: 'https://www.govinfo.gov/rss/billstatus.xml',
    name: 'BILL STATUS',
    color: '#2dd4bf', 
    category: 'LEGISLATION'
  },
  {
    id: 'cr',
    url: 'https://www.govinfo.gov/rss/cr.xml',
    name: 'CONGRESSIONAL RECORD',
    color: '#818cf8', 
    category: 'LEGISLATION'
  },
  {
    id: 'cfr',
    url: 'https://www.govinfo.gov/rss/cfr.xml',
    name: 'CODE OF FED REGS',
    color: '#60a5fa', 
    category: 'REGULATION'
  },
  {
    id: 'fr',
    url: 'https://www.govinfo.gov/rss/fr.xml',
    name: 'FEDERAL REGISTER',
    color: '#c084fc', 
    category: 'REGULATION'
  },
  {
    id: 'govman',
    url: 'https://www.govinfo.gov/rss/govman.xml',
    name: 'US GOVT MANUAL',
    color: '#f472b6', 
    category: 'EXECUTIVE'
  },
  {
    id: 'hman',
    url: 'https://www.govinfo.gov/rss/hman.xml',
    name: 'HOUSE MANUAL',
    color: '#fb7185', 
    category: 'LEGISLATION'
  },
  {
    id: 'pai',
    url: 'https://www.govinfo.gov/rss/pai.xml',
    name: 'PRIVACY ACT',
    color: '#fb923c', 
    category: 'REGULATION'
  },
  {
    id: 'ppp',
    url: 'https://www.govinfo.gov/rss/ppp.xml',
    name: 'PRESIDENTIAL PAPERS',
    color: '#fbbf24', 
    category: 'EXECUTIVE'
  },
  {
    id: 'statute',
    url: 'https://www.govinfo.gov/rss/statute.xml',
    name: 'STATUTES AT LARGE',
    color: '#a3e635', 
    category: 'LEGISLATION'
  },
  {
    id: 'plaw',
    url: 'https://www.govinfo.gov/rss/plaw.xml',
    name: 'PUBLIC LAWS',
    color: '#4ade80', 
    category: 'LEGISLATION'
  },

  // News Feeds
  {
    id: 'democracynow',
    url: 'https://www.democracynow.org/democracynow.rss',
    name: 'DEMOCRACY NOW',
    color: '#e11d48',
    category: 'NEWS'
  },
  {
    id: 'fox-latest',
    url: 'https://moxie.foxnews.com/google-publisher/latest.xml',
    name: 'FOX LATEST',
    color: '#f87171',
    category: 'NEWS'
  },
  {
    id: 'fox-world',
    url: 'https://moxie.foxnews.com/google-publisher/world.xml',
    name: 'FOX WORLD',
    color: '#ef4444',
    category: 'NEWS'
  },
  {
    id: 'msnbc-top',
    url: 'https://www.msnbc.com/feeds/latest', 
    name: 'MSNBC LATEST',
    color: '#60a5fa',
    category: 'NEWS'
  },
  {
    id: 'msnbc-all',
    url: 'https://feeds.nbcnews.com/msnbc/public/news',
    name: 'MSNBC ALL',
    color: '#3b82f6',
    category: 'NEWS'
  },
  {
    id: 'cnn-top',
    url: 'https://rss.cnn.com/rss/cnn_topstories.rss',
    name: 'CNN TOP',
    color: '#ef4444',
    category: 'NEWS'
  },
  {
    id: 'cnn-world',
    url: 'https://rss.cnn.com/rss/cnn_world.rss',
    name: 'CNN WORLD',
    color: '#dc2626',
    category: 'NEWS'
  },
  {
    id: 'npr-daily',
    url: 'https://feeds.npr.org/500005/podcast.xml',
    name: 'NPR DAILY',
    color: '#818cf8',
    category: 'NEWS'
  },
  {
    id: 'npr-up-first',
    url: 'https://feeds.npr.org/510318/podcast.xml',
    name: 'NPR UP FIRST',
    color: '#6366f1',
    category: 'NEWS'
  },
  {
    id: 'reuters-biz',
    url: 'https://search.cnbc.com/rs/search/combinedcms/view.xml?partnerId=wrss01&id=10001147',
    name: 'CNBC BUSINESS',
    color: '#fb923c',
    category: 'NEWS'
  },
  {
    id: 'harvard-biz',
    url: 'https://hbr.org/feed/',
    name: 'HARVARD BIZ',
    color: '#94a3b8',
    category: 'NEWS'
  },
  {
    id: 'biz-week',
    url: 'https://feeds.a.dj.com/rss/RSSMarketsMain.xml',
    name: 'WSJ MARKETS',
    color: '#60a5fa',
    category: 'NEWS'
  },
  {
    id: 'bloomberg-law',
    url: 'https://feeds.marketwatch.com/marketwatch/topstories/',
    name: 'MARKETWATCH',
    color: '#818cf8',
    category: 'NEWS'
  },

  // CANADA Feeds
  {
    id: 'can-stat',
    url: 'https://www150.statcan.gc.ca/n1/rss/dai-quo/0-eng.atom',
    name: 'STATCAN DAILY',
    color: '#ef4444',
    category: 'CANADA'
  },
  {
    id: 'boc-fx',
    url: 'https://www.bankofcanada.ca/valet/rss/fx/RSS',
    name: 'BANK OF CANADA FX',
    color: '#ef4444',
    category: 'CANADA'
  },
  {
    id: 'can-leader',
    url: 'https://leaderpost.com/feed',
    name: 'LEADER POST',
    color: '#f87171',
    category: 'CANADA'
  },
  {
    id: 'can-bbc',
    url: 'https://feeds.bbci.co.uk/news/world/us_and_canada/rss.xml',
    name: 'BBC CANADA',
    color: '#ef4444',
    category: 'CANADA'
  },
  {
    id: 'can-calgary-city',
    url: 'https://calgary.citynews.ca/featured/spotlight/feed/',
    name: 'CALGARY CITYNEWS',
    color: '#b91c1c',
    category: 'CANADA'
  },
  {
    id: 'can-walrus',
    url: 'https://thewalrus.ca/feed/',
    name: 'THE WALRUS',
    color: '#ef4444',
    category: 'CANADA'
  },
  {
    id: 'can-botb',
    url: 'https://backofthebook.ca/feed/',
    name: 'BACK OF THE BOOK',
    color: '#f87171',
    category: 'CANADA'
  },
  {
    id: 'can-cbc-pol',
    url: 'https://rss.cbc.ca/lineup/politics.xml',
    name: 'CBC POLITICS',
    color: '#dc2626',
    category: 'CANADA'
  },
  {
    id: 'can-cbc-main',
    url: 'https://www.cbc.ca/webfeed/rss/rss-canada',
    name: 'CBC CANADA',
    color: '#dc2626',
    category: 'CANADA'
  },
  {
    id: 'can-cbc-biz',
    url: 'https://rss.cbc.ca/lineup/business.xml',
    name: 'CBC BUSINESS',
    color: '#dc2626',
    category: 'CANADA'
  },
  {
    id: 'can-opendata',
    url: 'https://open.canada.ca/data/en/feeds/dataset.atom',
    name: 'CANADA OPEN DATA',
    color: '#fca5a5',
    category: 'CANADA'
  },
  {
    id: 'can-chamber',
    url: 'https://chamber.ca/feed',
    name: 'CANADA CHAMBER',
    color: '#ef4444',
    category: 'CANADA'
  },
  {
    id: 'can-iphone',
    url: 'https://www.iphoneincanada.ca/feed',
    name: 'IPHONE CANADA',
    color: '#38bdf8',
    category: 'CANADA'
  },
  {
    id: 'can-itworld',
    url: 'https://www.itworldcanada.com/feed',
    name: 'IT WORLD CANADA',
    color: '#0ea5e9',
    category: 'CANADA'
  },
  {
    id: 'can-rest',
    url: 'https://menumag.ca/feed/',
    name: 'RESTAURANTS CAN',
    color: '#f87171',
    category: 'CANADA'
  },
  {
    id: 'can-readers',
    url: 'https://www.readersdigest.ca/feed/',
    name: 'READERS DIGEST',
    color: '#ef4444',
    category: 'CANADA'
  },
  {
    id: 'can-cbc-indig',
    url: 'https://www.cbc.ca/webfeed/rss/rss-Indigenous',
    name: 'CBC INDIGENOUS',
    color: '#f87171',
    category: 'CANADA'
  },
  {
    id: 'can-cbc-bc',
    url: 'https://www.cbc.ca/webfeed/rss/rss-canada-britishcolumbia',
    name: 'CBC BC',
    color: '#dc2626',
    category: 'CANADA'
  },
  {
    id: 'can-cbc-kam',
    url: 'https://www.cbc.ca/webfeed/rss/rss-canada-kamloops',
    name: 'CBC KAMLOOPS',
    color: '#dc2626',
    category: 'CANADA'
  },
  {
    id: 'can-cbc-calg',
    url: 'https://www.cbc.ca/webfeed/rss/rss-canada-calgary',
    name: 'CBC CALGARY',
    color: '#dc2626',
    category: 'CANADA'
  },
  {
    id: 'can-cbc-edm',
    url: 'https://www.cbc.ca/webfeed/rss/rss-canada-edmonton',
    name: 'CBC EDMONTON',
    color: '#dc2626',
    category: 'CANADA'
  },
  {
    id: 'can-cbc-sask',
    url: 'https://www.cbc.ca/webfeed/rss/rss-canada-saskatchewan',
    name: 'CBC SASK',
    color: '#dc2626',
    category: 'CANADA'
  },
  {
    id: 'can-cbc-stoon',
    url: 'https://www.cbc.ca/webfeed/rss/rss-canada-saskatoon',
    name: 'CBC SASKATOON',
    color: '#dc2626',
    category: 'CANADA'
  },
  {
    id: 'can-cbc-mb',
    url: 'https://www.cbc.ca/webfeed/rss/rss-canada-manitoba',
    name: 'CBC MANITOBA',
    color: '#dc2626',
    category: 'CANADA'
  },
  {
    id: 'can-cbc-tbay',
    url: 'https://www.cbc.ca/webfeed/rss/rss-canada-thunderbay',
    name: 'CBC THUNDER BAY',
    color: '#dc2626',
    category: 'CANADA'
  },
  {
    id: 'can-cbc-sud',
    url: 'https://www.cbc.ca/webfeed/rss/rss-canada-sudbury',
    name: 'CBC SUDBURY',
    color: '#dc2626',
    category: 'CANADA'
  },
  {
    id: 'can-cbc-win',
    url: 'https://www.cbc.ca/webfeed/rss/rss-canada-windsor',
    name: 'CBC WINDSOR',
    color: '#dc2626',
    category: 'CANADA'
  },
  {
    id: 'can-cbc-lon',
    url: 'https://www.cbc.ca/webfeed/rss/rss-canada-london',
    name: 'CBC LONDON',
    color: '#dc2626',
    category: 'CANADA'
  },
  {
    id: 'can-cbc-kw',
    url: 'https://www.cbc.ca/webfeed/rss/rss-canada-kitchenerwaterloo',
    name: 'CBC K-W',
    color: '#dc2626',
    category: 'CANADA'
  },
  {
    id: 'can-cbc-tor',
    url: 'https://www.cbc.ca/webfeed/rss/rss-canada-toronto',
    name: 'CBC TORONTO',
    color: '#dc2626',
    category: 'CANADA'
  },
  {
    id: 'can-cbc-ham',
    url: 'https://www.cbc.ca/webfeed/rss/rss-canada-hamiltonnews',
    name: 'CBC HAMILTON',
    color: '#dc2626',
    category: 'CANADA'
  },
  {
    id: 'can-cbc-mtl',
    url: 'https://www.cbc.ca/webfeed/rss/rss-canada-montreal',
    name: 'CBC MONTREAL',
    color: '#dc2626',
    category: 'CANADA'
  },
  {
    id: 'can-cbc-nb',
    url: 'https://www.cbc.ca/webfeed/rss/rss-canada-newbrunswick',
    name: 'CBC NEW BRUNSWICK',
    color: '#dc2626',
    category: 'CANADA'
  },
  {
    id: 'can-cbc-pei',
    url: 'https://www.cbc.ca/webfeed/rss/rss-canada-pei',
    name: 'CBC PEI',
    color: '#dc2626',
    category: 'CANADA'
  },
  {
    id: 'can-cbc-ns',
    url: 'https://www.cbc.ca/webfeed/rss/rss-canada-novascotia',
    name: 'CBC NOVA SCOTIA',
    color: '#dc2626',
    category: 'CANADA'
  },
  {
    id: 'can-cbc-nfld',
    url: 'https://www.cbc.ca/webfeed/rss/rss-canada-newfoundland',
    name: 'CBC NFLD & LAB',
    color: '#dc2626',
    category: 'CANADA'
  },
  {
    id: 'can-cbc-north',
    url: 'https://www.cbc.ca/webfeed/rss/rss-canada-north',
    name: 'CBC NORTH',
    color: '#dc2626',
    category: 'CANADA'
  },
  {
    id: 'can-cbc-ott',
    url: 'https://www.cbc.ca/webfeed/rss/rss-canada-ottawa',
    name: 'CBC OTTAWA',
    color: '#dc2626',
    category: 'CANADA'
  }
];