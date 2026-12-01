import React from 'react';
import { ArrowLeft, PlusCircle, Hash, ArrowRight, Wifi, WifiOff } from 'lucide-react';

interface OnlineHubScreenProps {
  connected: boolean;
  onBack: () => void;
  onCreateRoom: () => void;
  onJoinRoom: () => void;
}

export const OnlineHubScreen: React.FC<OnlineHubScreenProps> = ({
  connected,
  onBack,
  onCreateRoom,
  onJoinRoom,
}) => {
  return (
    <div className="lr-page-wide lr-screen-enter" style={{ maxWidth: 680 }}>
      {/* Top Bar */}
      <div className="lr-topbar-nav">
        <button type="button" onClick={onBack} className="lr-back-btn cursor-pointer">
          <ArrowLeft size={16} />
          <span>Home</span>
        </button>

        <div className="lr-status-pill">
          {connected ? (
            <>
              <Wifi size={13} color="#34D399" />
              <span style={{ color: '#6EE7B7' }}>Server Online</span>
            </>
          ) : (
            <>
              <WifiOff size={13} color="#FBBF24" />
              <span style={{ color: '#FDE047' }}>Waking Server...</span>
            </>
          )}
        </div>
      </div>

      {/* Heading */}
      <div style={{ textAlign: 'center', margin: '0' }}>
        <h1 style={{ fontSize: 25, fontWeight: 900, color: '#FFFFFF', margin: '0 0 4px' }}>
          Online Multiplayer
        </h1>
        <p style={{ fontSize: 12, color: '#94A3B8', margin: 0 }}>
          Host your own custom room or join a live match using a 6-digit code.
        </p>
      </div>

      {/* 2 Compact Hub Cards */}
      <div className="lr-online-hub-grid">
        {/* Create Room */}
        <button
          type="button"
          onClick={onCreateRoom}
          className="lr-hub-card cursor-pointer"
          style={{
            borderColor: 'rgba(34, 211, 238, 0.25)',
          }}
        >
          <div
            className="lr-mode-glow"
            style={{ background: 'radial-gradient(circle, #22D3EE, transparent)' }}
          />
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <div
              className="lr-mode-icon-wrap"
              style={{
                width: 44,
                height: 44,
                borderRadius: 14,
                background: 'linear-gradient(135deg, #06B6D4, #2563EB)',
                boxShadow: '0 8px 20px rgba(6, 182, 212, 0.35)',
                flexShrink: 0,
              }}
            >
              <PlusCircle size={22} />
            </div>
            <div>
              <h2 style={{ fontSize: 18, fontWeight: 900, color: '#FFFFFF', margin: '0 0 2px' }}>
                Create Room
              </h2>
              <p style={{ fontSize: 12, color: '#94A3B8', lineHeight: 1.4, margin: 0 }}>
                Set players, timer, and rules, then share your room code.
              </p>
            </div>
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              paddingTop: 10,
              borderTop: '1px solid rgba(255, 255, 255, 0.08)',
              fontSize: 12,
              fontWeight: 800,
              color: '#67E8F9',
            }}
          >
            <span>Configure &amp; Host</span>
            <ArrowRight size={15} />
          </div>
        </button>

        {/* Join Room */}
        <button
          type="button"
          onClick={onJoinRoom}
          className="lr-hub-card cursor-pointer"
          style={{
            borderColor: 'rgba(168, 85, 247, 0.25)',
          }}
        >
          <div
            className="lr-mode-glow"
            style={{ background: 'radial-gradient(circle, #A855F7, transparent)' }}
          />
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <div
              className="lr-mode-icon-wrap"
              style={{
                width: 44,
                height: 44,
                borderRadius: 14,
                background: 'linear-gradient(135deg, #A855F7, #6366F1)',
                boxShadow: '0 8px 20px rgba(168, 85, 247, 0.35)',
                flexShrink: 0,
              }}
            >
              <Hash size={22} />
            </div>
            <div>
              <h2 style={{ fontSize: 18, fontWeight: 900, color: '#FFFFFF', margin: '0 0 2px' }}>
                Join Room
              </h2>
              <p style={{ fontSize: 12, color: '#94A3B8', lineHeight: 1.4, margin: 0 }}>
                Enter a 6-digit code to join a friend or rejoin a live match.
              </p>
            </div>
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              paddingTop: 10,
              borderTop: '1px solid rgba(255, 255, 255, 0.08)',
              fontSize: 12,
              fontWeight: 800,
              color: '#D8B4FE',
            }}
          >
            <span>Enter Room Code</span>
            <ArrowRight size={15} />
          </div>
        </button>
      </div>
    </div>
  );
};

