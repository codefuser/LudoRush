import { useState, useCallback, useEffect } from 'react';
import { sounds } from '../game/soundEffects.js';
import { haptics } from '../game/haptics.js';

export type AvatarId = 'crown' | 'flame' | 'bolt' | 'star' | 'gem' | 'shield';
export type DiceSkin = 'neon' | 'gold' | 'wood';
export type BoardTheme = 'cyber' | 'luxury' | 'wood';

export interface LevelInfo {
  level: number;
  title: string;
  badge: string;
  currentLevelXp: number;
  nextLevelXp: number;
  progressPercent: number;
}

export function getLevelInfo(xp: number = 0): LevelInfo {
  const safeXp = Math.max(0, xp);
  const level = Math.floor(safeXp / 100) + 1;
  const currentLevelXp = safeXp % 100;
  const nextLevelXp = 100;
  const progressPercent = Math.min(100, Math.round((currentLevelXp / nextLevelXp) * 100));

  let title = 'Rookie';
  let badge = '🥉';
  if (level >= 15) {
    title = 'Grandmaster';
    badge = '👑';
  } else if (level >= 10) {
    title = 'Pro Master';
    badge = '💎';
  } else if (level >= 6) {
    title = 'Strategist';
    badge = '🥇';
  } else if (level >= 3) {
    title = 'Challenger';
    badge = '🥈';
  }

  return {
    level,
    title,
    badge,
    currentLevelXp,
    nextLevelXp,
    progressPercent,
  };
}

export interface PlayerProfile {
  name: string;
  avatar: AvatarId;
  soundEnabled: boolean;
  particlesEnabled: boolean;
  hapticsEnabled: boolean;
  gamesPlayed: number;
  wins: number;
  xp: number;
  winStreak: number;
  bestStreak: number;
  totalCaptures: number;
  diceSkin: DiceSkin;
  boardTheme: BoardTheme;
}

const PROFILE_STORAGE_KEY = 'ludo_rush_profile_v1';

const DEFAULT_PROFILE: PlayerProfile = {
  name: '',
  avatar: 'crown',
  soundEnabled: true,
  particlesEnabled: true,
  hapticsEnabled: true,
  gamesPlayed: 0,
  wins: 0,
  xp: 0,
  winStreak: 0,
  bestStreak: 0,
  totalCaptures: 0,
  diceSkin: 'neon',
  boardTheme: 'cyber',
};

function loadInitialProfile(): PlayerProfile {
  try {
    const legacyName = localStorage.getItem('ludo_player_name') || '';
    const raw = localStorage.getItem(PROFILE_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        ...DEFAULT_PROFILE,
        ...parsed,
        name: parsed.name || legacyName,
        hapticsEnabled: parsed.hapticsEnabled !== undefined ? Boolean(parsed.hapticsEnabled) : true,
        xp:
          typeof parsed.xp === 'number'
            ? parsed.xp
            : (parsed.wins || 0) * 150 + (parsed.gamesPlayed || 0) * 50,
        winStreak: typeof parsed.winStreak === 'number' ? parsed.winStreak : 0,
        bestStreak: typeof parsed.bestStreak === 'number' ? parsed.bestStreak : 0,
        totalCaptures: typeof parsed.totalCaptures === 'number' ? parsed.totalCaptures : 0,
        diceSkin: parsed.diceSkin || 'neon',
        boardTheme: parsed.boardTheme || 'cyber',
      };
    }
    return { ...DEFAULT_PROFILE, name: legacyName };
  } catch {
    return DEFAULT_PROFILE;
  }
}

export function usePlayerProfile() {
  const [profile, setProfile] = useState<PlayerProfile>(loadInitialProfile);

  useEffect(() => {
    sounds.enabled = profile.soundEnabled;
    haptics.enabled = profile.hapticsEnabled;
    try {
      localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(profile));
      if (profile.name) {
        localStorage.setItem('ludo_player_name', profile.name);
      }
    } catch {
      // Ignore storage quota errors
    }
  }, [profile]);

  const updateName = useCallback((name: string) => {
    setProfile((prev) => ({ ...prev, name }));
  }, []);

  const updateAvatar = useCallback((avatar: AvatarId) => {
    setProfile((prev) => ({ ...prev, avatar }));
  }, []);

  const toggleSound = useCallback(() => {
    setProfile((prev) => {
      const next = !prev.soundEnabled;
      sounds.enabled = next;
      return { ...prev, soundEnabled: next };
    });
  }, []);

  const toggleParticles = useCallback(() => {
    setProfile((prev) => ({ ...prev, particlesEnabled: !prev.particlesEnabled }));
  }, []);

  const toggleHaptics = useCallback(() => {
    setProfile((prev) => {
      const next = !prev.hapticsEnabled;
      haptics.enabled = next;
      return { ...prev, hapticsEnabled: next };
    });
  }, []);

  const updateDiceSkin = useCallback((diceSkin: DiceSkin) => {
    setProfile((prev) => ({ ...prev, diceSkin }));
  }, []);

  const updateBoardTheme = useCallback((boardTheme: BoardTheme) => {
    setProfile((prev) => ({ ...prev, boardTheme }));
  }, []);

  const addXp = useCallback((amount: number) => {
    if (amount <= 0) return;
    setProfile((prev) => ({
      ...prev,
      xp: (prev.xp || 0) + amount,
    }));
  }, []);

  const recordCapture = useCallback(() => {
    setProfile((prev) => ({
      ...prev,
      totalCaptures: (prev.totalCaptures || 0) + 1,
      xp: (prev.xp || 0) + 15,
    }));
  }, []);

  const recordTokenHome = useCallback(() => {
    setProfile((prev) => ({
      ...prev,
      xp: (prev.xp || 0) + 30,
    }));
  }, []);

  const recordMatch = useCallback((won: boolean) => {
    const gainedXp = won ? 150 : 50;
    setProfile((prev) => {
      const nextStreak = won ? (prev.winStreak || 0) + 1 : 0;
      const nextBest = Math.max(prev.bestStreak || 0, nextStreak);
      return {
        ...prev,
        gamesPlayed: prev.gamesPlayed + 1,
        wins: prev.wins + (won ? 1 : 0),
        winStreak: nextStreak,
        bestStreak: nextBest,
        xp: (prev.xp || 0) + gainedXp,
      };
    });
  }, []);

  const resetStats = useCallback(() => {
    setProfile((prev) => ({
      ...prev,
      gamesPlayed: 0,
      wins: 0,
      xp: 0,
      winStreak: 0,
      bestStreak: 0,
      totalCaptures: 0,
    }));
  }, []);

  return {
    profile,
    updateName,
    updateAvatar,
    toggleSound,
    toggleParticles,
    toggleHaptics,
    updateDiceSkin,
    updateBoardTheme,
    addXp,
    recordCapture,
    recordTokenHome,
    recordMatch,
    resetStats,
  };
}
