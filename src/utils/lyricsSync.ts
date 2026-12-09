export interface SyncedLyricLine {
  time: number;
  text: string;
}

export interface TrackLyricsData {
  status: 'synced' | 'plain' | 'instrumental' | 'unavailable';
  lines: SyncedLyricLine[];
  plainLines: string[];
  matchedDuration?: number;
}

interface LrcLibRecord {
  id: number;
  trackName?: string;
  artistName?: string;
  duration?: number;
  instrumental?: boolean;
  syncedLyrics?: string | null;
  plainLyrics?: string | null;
}

const memoryCache = new Map<string, LrcLibRecord[]>();

export function parseLrcText(raw: string): SyncedLyricLine[] {
  const parsed: SyncedLyricLine[] = [];
  const lines = raw.split(/\r?\n/);

  for (const line of lines) {
    const tagMatches = [...line.matchAll(/\[(\d{1,2}):(\d{2})(?:\.(\d{1,3}))?\]/g)];
    if (tagMatches.length === 0) continue;

    const cleanText = line.replace(/\[(\d{1,2}):(\d{2})(?:\.(\d{1,3}))?\]/g, '').trim();
    if (!cleanText) continue;

    for (const match of tagMatches) {
      const mins = Number(match[1]);
      const secs = Number(match[2]);
      const fracRaw = match[3] || '0';
      const frac = Number(fracRaw) / Math.pow(10, fracRaw.length);
      const time = mins * 60 + secs + frac;
      if (Number.isFinite(time)) {
        parsed.push({ time, text: cleanText });
      }
    }
  }

  return parsed.sort((a, b) => a.time - b.time);
}

export function formatPlaybackTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00';
  const whole = Math.floor(seconds);
  const mins = Math.floor(whole / 60);
  const secs = whole % 60;
  return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
}

function selectBestRecord(records: LrcLibRecord[], targetDuration?: number): LrcLibRecord | null {
  if (!records || records.length === 0) return null;

  const isOddVariant = (r: LrcLibRecord) => {
    const name = `${r.trackName || ''} ${r.artistName || ''}`.toLowerCase();
    return /(sped up|slowed|reverb|nightcore|karaoke|8d|remix|acoustic version)/i.test(name);
  };

  const candidates = records.filter((r) => !isOddVariant(r));
  const pool = candidates.length > 0 ? candidates : records;

  const scored = pool.map((rec) => {
    let score = 0;
    if (rec.syncedLyrics) score += 100;
    else if (rec.plainLyrics) score += 30;
    else if (rec.instrumental) score += 20;

    const dur = rec.duration ?? 0;
    if (targetDuration && targetDuration > 10 && dur > 0) {
      const diff = Math.abs(dur - targetDuration);
      score -= diff * 0.8;
    } else if (dur > 0 && dur < 120) {
      // Avoid 90-100s radio/snippet cuts when full video duration isn't known yet
      score -= 45;
    }

    return { rec, score };
  });

  scored.sort((a, b) => b.score - a.score);
  return scored[0]?.rec ?? null;
}

export async function fetchTrackLyrics(
  artist: string,
  title: string,
  targetDuration?: number,
  signal?: AbortSignal
): Promise<TrackLyricsData> {
  const cacheKey = `${artist.toLowerCase()}::${title.toLowerCase()}`;
  let records = memoryCache.get(cacheKey);

  if (!records) {
    const queryLrcLib = async (qArtist: string, qTitle: string) => {
      const params = new URLSearchParams({
        artist_name: qArtist,
        track_name: qTitle,
      });
      const res = await fetch(`https://lrclib.net/api/search?${params.toString()}`, {
        signal,
      });
      if (!res.ok) {
        throw new Error(`Lyrics lookup failed (${res.status})`);
      }
      const json = (await res.json()) as LrcLibRecord[];
      return Array.isArray(json) ? json : [];
    };

    records = await queryLrcLib(artist, title);

    if (records.length === 0) {
      const strippedTitle = title.replace(/\s*\([^)]*\)\s*/g, ' ').trim();
      const primaryArtist = artist.split(/[,&]/)[0]?.trim() || artist;
      if (strippedTitle !== title || primaryArtist !== artist) {
        records = await queryLrcLib(primaryArtist, strippedTitle || title);
      }
    }

    memoryCache.set(cacheKey, records);
  }

  const best = selectBestRecord(records, targetDuration);
  if (!best) {
    return { status: 'unavailable', lines: [], plainLines: [] };
  }

  if (best.syncedLyrics) {
    const lines = parseLrcText(best.syncedLyrics);
    if (lines.length > 0) {
      return {
        status: 'synced',
        lines,
        plainLines: lines.map((l) => l.text),
        matchedDuration: best.duration,
      };
    }
  }

  if (best.plainLyrics) {
    const plainLines = best.plainLyrics
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter(Boolean);
    if (plainLines.length > 0) {
      return {
        status: 'plain',
        lines: [],
        plainLines,
        matchedDuration: best.duration,
      };
    }
  }

  if (best.instrumental) {
    return {
      status: 'instrumental',
      lines: [],
      plainLines: [],
      matchedDuration: best.duration,
    };
  }

  return { status: 'unavailable', lines: [], plainLines: [] };
}
