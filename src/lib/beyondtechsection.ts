export interface ValoPlayerData {
  riotId: string;
  region: string;
  mainAgent: string;
  accountLevel: string;
  currentRank: string;
  rr: string;
  currentRankIcon: string;
  peakRank: string;
  peakAct: string;
  peakRankIcon: string;
}

export interface ChessPlayerData {
  username: string;
  league: string;
  rapidRating: number;
  puzzleRating: number;
  avatar: string;
}

const FALLBACK_VALO: ValoPlayerData = {
  riotId: "electro#2344",
  region: "AP",
  mainAgent: "Neon",
  accountLevel: "345",
  currentRank: "Gold 1",
  rr: "65",
  currentRankIcon: "https://media.valorant-api.com/competitivetiers/03621f52-342b-cf4e-4f86-9350a49c6d04/12/largeicon.png",
  peakRank: "Gold 3",
  peakAct: "EP 11 // ACT 6",
  peakRankIcon: "https://media.valorant-api.com/competitivetiers/03621f52-342b-cf4e-4f86-9350a49c6d04/14/largeicon.png",
};

const FALLBACK_CHESS: ChessPlayerData = {
  username: "Kakashi569",
  league: "Legend",
  rapidRating: 1403,
  puzzleRating: 2059,
  avatar: "https://images.chesscomfiles.com/uploads/v1/user/353825633.152e71d8.200x200o.4fd9293264a8.gif",
};

let memCacheValo: { data: ValoPlayerData; expires: number } | null = null;
let memCacheChess: { data: ChessPlayerData; expires: number } | null = null;

export async function getValoPlayerData(): Promise<ValoPlayerData> {
  const now = Date.now();
  if (memCacheValo && now < memCacheValo.expires) return memCacheValo.data;

  try {
    const res = await fetch("https://valohub.co/players/electro/2344", {
      next: { revalidate: 86400 },
      headers: { "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64)" },
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const h = await res.text();

    const lvl = h.match(/Level\s*(\d+)/i)?.[1] || FALLBACK_VALO.accountLevel;
    const cur = h.match(/class="display text-[^"]*">([^<]+)<\/div><div class="flex items-center gap-2.5 mt-1"><span class="num text-xs text-fg-2">(\d+)\s*RR/i);
    const peak = h.match(/Peak Rank<\/div><div class="text-base font-semibold text-fg mt-0.5">([^<]+)<\/div><div class="label">([^<]+)<\/div>/i);
    const tierIcons = [...h.matchAll(/src="(https:\/\/media\.valorant-api\.com\/competitivetiers\/[^"]+)"/g)].map((m) => m[1]);

    const actRaw = peak?.[2]?.trim() || "e11a6";
    const actFormatted = actRaw.replace(/^e(\d+)a(\d+)$/i, "EP $1 // ACT $2").toUpperCase();

    const data: ValoPlayerData = {
      riotId: "electro#2344",
      region: "AP",
      mainAgent: "Neon",
      accountLevel: lvl,
      currentRank: cur?.[1]?.trim() || FALLBACK_VALO.currentRank,
      rr: cur?.[2] || FALLBACK_VALO.rr,
      currentRankIcon: tierIcons[0] || FALLBACK_VALO.currentRankIcon,
      peakRank: peak?.[1]?.trim() || FALLBACK_VALO.peakRank,
      peakAct: actFormatted || FALLBACK_VALO.peakAct,
      peakRankIcon: tierIcons[1] || FALLBACK_VALO.peakRankIcon,
    };

    memCacheValo = { data, expires: now + 86400 * 1000 };
    return data;
  } catch {
    return memCacheValo ? memCacheValo.data : FALLBACK_VALO;
  }
}

export async function getChessPlayerData(): Promise<ChessPlayerData> {
  const now = Date.now();
  if (memCacheChess && now < memCacheChess.expires) return memCacheChess.data;

  try {
    const [statsRes, userRes] = await Promise.all([
      fetch("https://api.chess.com/pub/player/kakashi569/stats", {
        next: { revalidate: 86400 },
        headers: { "User-Agent": "Portfolio (contact: mantu)" },
      }),
      fetch("https://api.chess.com/pub/player/kakashi569", {
        next: { revalidate: 86400 },
        headers: { "User-Agent": "Portfolio (contact: mantu)" },
      }),
    ]);

    const stats = statsRes.ok ? await statsRes.json() : null;
    const user = userRes.ok ? await userRes.json() : null;

    const data: ChessPlayerData = {
      username: user?.username ? "Kakashi569" : FALLBACK_CHESS.username,
      league: user?.league || FALLBACK_CHESS.league,
      rapidRating: stats?.chess_rapid?.last?.rating || FALLBACK_CHESS.rapidRating,
      puzzleRating: stats?.tactics?.highest?.rating || FALLBACK_CHESS.puzzleRating,
      avatar: user?.avatar || FALLBACK_CHESS.avatar,
    };

    memCacheChess = { data, expires: now + 86400 * 1000 };
    return data;
  } catch {
    return memCacheChess ? memCacheChess.data : FALLBACK_CHESS;
  }
}
