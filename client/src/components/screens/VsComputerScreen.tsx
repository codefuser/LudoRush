import React, { useState } from 'react';
import { ArrowLeft, User, Timer, Cpu, Play, Zap } from 'lucide-react';
import { COLOR_CONFIG, PLAYER_COLORS, PlayerColor } from '@ludo/shared';
import { BotDifficulty } from '../../game/botAI.js';

interface VsComputerScreenProps {
  defaultName: string;
  onNamePersist: (name: string) => void;
  onBack: () => void;
  onStartBotGame: (
    playerName: string,
    totalPlayers: 2 | 3 | 4,
    humanColor: PlayerColor,
    turnTimerSeconds: number,
    difficulty: BotDifficulty,
    quickMode: boolean
  ) => void;
}

const DIFFICULTIES: { id: BotDifficulty; label: string; desc: string; className: string }[] = [
  { id: 'easy', label: 'Easy', desc: 'Casual', className: 'is-easy' },
  { id: 'medium', label: 'Medium', desc: 'Smart AI', className: 'is-medium' },
  { id: 'hard', label: 'Hard', desc: 'Tactical', className: 'is-hard' },
];

export const VsComputerScreen: React.FC<VsComputerScreenProps> = ({
  defaultName,
  onNamePersist,
  onBack,
  onStartBotGame,
}) => {
  const [playerName, setPlayerName] = useState(defaultName);
  const [humanColor, setHumanColor] = useState<PlayerColor>('red');
  const [difficulty, setDifficulty] = useState<BotDifficulty>('medium');
  const [turnTimer, setTurnTimer] = useState<number>(30);
  const [quickMode, setQuickMode] = useState<boolean>(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = playerName.trim() || 'Player';
    onNamePersist(cleanName);
    // Always 2 players: You vs 1 Computer
    onStartBotGame(cleanName, 2, humanColor, turnTimer, difficulty, quickMode);
  };

  return (
    <div className="lr-page-container lr-screen-enter">
      {/* Top Bar */}
      <div className="lr-topbar-nav">
        <button type="button" onClick={onBack} className="lr-back-btn cursor-pointer">
          <ArrowLeft size={16} />
          <span>Home</span>
        </button>
        <span style={{ fontSize: 11, fontWeight: 800, color: '#6EE7B7', letterSpacing: '0.06em', textTransform: 'uppercase' }}>
          1v1 Solo AI Duel
        </span>
      </div>

      {/* Form Card */}
      <form onSubmit={handleSubmit} className="lr-card" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div>
          <h1 style={{ fontSize: 21, fontWeight: 900, color: '#FFFFFF', margin: '0 0 2px' }}>
            Play vs Computer (1v1)
          </h1>
          <p style={{ fontSize: 12, color: '#94A3B8', margin: 0 }}>
            Head-to-head offline battle — You vs 1 Smart AI.
          </p>
        </div>

        {/* Name */}
        <div className="lr-field-group">
          <label className="lr-field-label" htmlFor="lr-bot-name">
            <User size={13} color="#34D399" />
            <span>Your Name</span>
          </label>
          <input
            id="lr-bot-name"
            type="text"
            maxLength={18}
            value={playerName}
            onChange={(e) => setPlayerName(e.target.value)}
            placeholder="e.g. Strategist"
            className="lr-input"
          />
        </div>

        {/* Color Selector */}
        <div className="lr-field-group">
          <span className="lr-field-label">Choose Your Color</span>
          <div className="lr-color-grid">
            {PLAYER_COLORS.map((color) => {
              const cfg = COLOR_CONFIG[color];
              const selected = humanColor === color;
              return (
                <button
                  key={color}
                  type="button"
                  onClick={() => setHumanColor(color)}
                  className={`lr-color-btn cursor-pointer ${selected ? 'is-selected' : ''}`}
                  style={
                    selected
                      ? {
                          borderColor: cfg.hex,
                          boxShadow: `0 0 18px ${cfg.bgGlow}`,
                        }
                      : undefined
                  }
                >
                  <span
                    style={{
                      width: 11,
                      height: 11,
                      borderRadius: '9999px',
                      backgroundColor: cfg.hex,
                      boxShadow: `0 0 8px ${cfg.hex}`,
                    }}
                  />
                  <span>{cfg.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* AI Difficulty */}
        <div className="lr-field-group">
          <span className="lr-field-label">
            <Cpu size={13} color="#22D3EE" />
            <span>AI Difficulty</span>
          </span>
          <div className="lr-diff-grid">
            {DIFFICULTIES.map((diff) => {
              const active = difficulty === diff.id;
              return (
                <button
                  key={diff.id}
                  type="button"
                  onClick={() => setDifficulty(diff.id)}
                  className={`lr-diff-card cursor-pointer ${active ? diff.className : ''}`}
                >
                  <span
                    style={{
                      fontSize: 13,
                      fontWeight: 800,
                      color: active ? '#FFFFFF' : '#CBD5E1',
                    }}
                  >
                    {diff.label}
                  </span>
                  <span style={{ fontSize: 10, color: '#94A3B8', fontWeight: 600 }}>
                    {diff.desc}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Game Mode & Turn Timer */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
            gap: 10,
          }}
        >
          <div className="lr-field-group">
            <span className="lr-field-label">
              <Zap size={13} color="#22D3EE" />
              <span>Match Type</span>
            </span>
            <div className="lr-chip-row">
              <button
                type="button"
                onClick={() => setQuickMode(false)}
                className={`lr-chip cursor-pointer ${!quickMode ? 'is-active-emerald' : ''}`}
              >
                Classic
              </button>
              <button
                type="button"
                onClick={() => setQuickMode(true)}
                className={`lr-chip cursor-pointer ${quickMode ? 'is-active-emerald' : ''}`}
                title="First coin to Home wins!"
              >
                ⚡ Rush
              </button>
            </div>
          </div>

          <div className="lr-field-group">
            <span className="lr-field-label">
              <Timer size={13} color="#FBBF24" />
              <span>Turn Timer</span>
            </span>
            <div className="lr-chip-row">
              {[0, 15, 30].map((sec) => (
                <button
                  key={sec}
                  type="button"
                  onClick={() => setTurnTimer(sec)}
                  className={`lr-chip cursor-pointer ${
                    turnTimer === sec ? 'is-active-emerald' : ''
                  }`}
                >
                  {sec === 0 ? 'Off' : `${sec}s`}
                </button>
              ))}
            </div>
          </div>
        </div>

        <button type="submit" className="lr-btn lr-btn-emerald cursor-pointer">
          <Play size={18} fill="currentColor" />
          <span>{quickMode ? 'Play 1v1 Rush (1 Coin)' : 'Play vs Computer (1v1)'}</span>
        </button>
      </form>
    </div>
  );
};

