export type Asset = {
  id: string;
  symbol: string;
  name: string;
  price: number;
  change24h: number;
  marketCap: string;
  risk: "Low" | "Medium" | "High";
  segment: "Layer 1" | "DeFi" | "AI" | "Meme" | "Infrastructure";
};

export type Signal = {
  id: string;
  asset: string;
  title: string;
  confidence: number;
  status: "Draft" | "Active" | "Archived";
};

export type Report = {
  id: string;
  title: string;
  audience: string;
  date: string;
};
