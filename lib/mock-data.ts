import { Asset, Report, Signal } from "./types";

export const assetsSeed: Asset[] = [
  { id: "btc", symbol: "BTC", name: "Bitcoin", price: 104260, change24h: 2.8, marketCap: "$2.06T", risk: "Low", segment: "Layer 1" },
  { id: "eth", symbol: "ETH", name: "Ethereum", price: 5860, change24h: 4.1, marketCap: "$704B", risk: "Medium", segment: "Layer 1" },
  { id: "sol", symbol: "SOL", name: "Solana", price: 248, change24h: -1.9, marketCap: "$119B", risk: "Medium", segment: "Infrastructure" },
  { id: "link", symbol: "LINK", name: "Chainlink", price: 34.7, change24h: 5.6, marketCap: "$21B", risk: "Medium", segment: "DeFi" },
  { id: "tao", symbol: "TAO", name: "Bittensor", price: 712, change24h: 8.4, marketCap: "$5.6B", risk: "High", segment: "AI" }
];

export const signalsSeed: Signal[] = [
  { id: "s1", asset: "BTC", title: "Accumulation wave above 100K", confidence: 86, status: "Active" },
  { id: "s2", asset: "ETH", title: "ETF inflow pressure", confidence: 74, status: "Draft" },
  { id: "s3", asset: "TAO", title: "AI sector heat spike", confidence: 69, status: "Active" }
];

export const reportsSeed: Report[] = [
  { id: "r1", title: "Weekly alpha desk", audience: "Private investors", date: "2026-06-18" },
  { id: "r2", title: "Layer 1 rotation map", audience: "Portfolio teams", date: "2026-06-16" },
  { id: "r3", title: "DeFi liquidity radar", audience: "Research desk", date: "2026-06-11" }
];

export const chartData = [
  { day: "Mon", btc: 99, eth: 42, volume: 72 },
  { day: "Tue", btc: 101, eth: 46, volume: 76 },
  { day: "Wed", btc: 98, eth: 45, volume: 64 },
  { day: "Thu", btc: 104, eth: 49, volume: 82 },
  { day: "Fri", btc: 106, eth: 53, volume: 91 },
  { day: "Sat", btc: 103, eth: 51, volume: 70 },
  { day: "Sun", btc: 108, eth: 57, volume: 94 }
];
