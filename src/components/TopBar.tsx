import React, { useState, useRef, useEffect } from 'react';
import {
  Search,
  SlidersHorizontal,
  BarChart3,
  Sun,
  Moon,
  Monitor,
  ChevronDown,
  LayoutGrid,
  Link2,
  Menu,
  X,
  LogOut,
} from 'lucide-react';
import { AmbossLogoMark } from './Icons';
import type { ThemeMode, UserProfile } from '../types/qbank';

interface TopBarProps {
  userProfile: UserProfile;
  onLogout: () => void;
  onOpenHome: () => void;
  onOpenConnectedTopics: () => void;
  onOpenCustomSession: () => void;
  onOpenAnalysis: () => void;
  onOpenSearch: (initialQuery?: string) => void;
  theme: ThemeMode;
  onChangeTheme: (t: ThemeMode) => void;
  activeView: 'home' | 'connected' | 'session' | 'analysis';
}

export const TopBar: React.FC<TopBarProps> = ({
  userProfile,
  onLogout,
  onOpenHome,
  onOpenConnectedTopics,
  onOpenCustomSession,
  onOpenAnalysis,
  onOpenSearch,
  theme,
  onChangeTheme,
  activeView,
}) => {
  const [profileOpen, setProfileOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchInput, setSearchInput] = useState('');
  const popoverRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (popoverRef.current && !popoverRef.current.contains(e.target as Node)) {
        setProfileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onOpenSearch(searchInput.trim());
  };

  const initialLetter =
    userProfile.nickname.replace(/^Dr\.?\s*/i, '').charAt(0).toUpperCase() || 'A';

  const navItems = [
    { id: 'home', label: 'Heatmap', icon: LayoutGrid, active: activeView === 'home', onClick: onOpenHome },
    { id: 'connected', label: 'Connected', icon: Link2, active: activeView === 'connected', onClick: onOpenConnectedTopics },
    { id: 'custom', label: 'Custom', icon: SlidersHorizontal, active: false, onClick: onOpenCustomSession },
    { id: 'analysis', label: 'Analytics', icon: BarChart3, active: activeView === 'analysis', onClick: onOpenAnalysis },
  ] as const;

  return (
    <header
      style={{
        height: 48,
        backgroundColor: 'var(--color-topbar)',
        color: '#ffffff',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 14px',
        flexShrink: 0,
        zIndex: 50,
        position: 'relative',
        gap: 10,
      }}
    >
      {/* Left: Mobile Menu + AAFIYA Brand + Desktop Nav */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, minWidth: 0 }}>
        <button
          type="button"
          className="mobile-only"
          onClick={() => setMobileMenuOpen((v) => !v)}
          aria-label="Toggle navigation menu"
          style={{
            background: 'rgba(255,255,255,0.1)',
            border: 'none',
            borderRadius: 6,
            color: '#fff',
            padding: 6,
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
        </button>

        <button
          type="button"
          onClick={onOpenHome}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 7,
            fontWeight: 900,
            letterSpacing: '0.08em',
            fontSize: 15,
            userSelect: 'none',
            background: 'transparent',
            border: 'none',
            color: '#fff',
            padding: 0,
            flexShrink: 0,
          }}
          title="Aafiya Qbank Home"
        >
          <AmbossLogoMark size={20} />
          <span>AAFIYA</span>
        </button>

        <nav className="desktop-only" style={{ alignItems: 'center', gap: 4, marginLeft: 6 }}>
          {navItems.map(({ id, label, icon: Icon, active, onClick }) => (
            <button
              key={id}
              type="button"
              onClick={onClick}
              style={{
                background: active ? 'rgba(255,255,255,0.22)' : 'transparent',
                color: '#fff',
                border: active ? '1px solid rgba(255,255,255,0.28)' : '1px solid transparent',
                borderRadius: 6,
                padding: '5px 10px',
                fontSize: 12.5,
                fontWeight: 700,
                display: 'inline-flex',
                alignItems: 'center',
                gap: 5,
                whiteSpace: 'nowrap',
              }}
            >
              <Icon size={13} />
              <span>{label}</span>
            </button>
          ))}
        </nav>
      </div>

      {/* Center: Search Pill */}
      <form
        onSubmit={handleSearchSubmit}
        style={{
          flex: '1 1 280px',
          maxWidth: 360,
          minWidth: 110,
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            backgroundColor: 'var(--color-topbar-input)',
            border: '1px solid rgba(255,255,255,0.18)',
            borderRadius: 20,
            padding: '4px 10px',
            gap: 6,
          }}
        >
          <Search size={13} color="rgba(255,255,255,0.8)" style={{ flexShrink: 0 }} />
          <input
            type="text"
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            onFocus={() => onOpenSearch(searchInput)}
            placeholder="Search library..."
            aria-label="Search Aafiya library"
            style={{
              background: 'transparent',
              border: 'none',
              color: '#ffffff',
              fontSize: 12.5,
              width: '100%',
              outline: 'none',
            }}
          />
        </div>
      </form>

      {/* Right: Profile Pill */}
      <div ref={popoverRef} style={{ position: 'relative', flexShrink: 0 }}>
        <button
          type="button"
          onClick={() => setProfileOpen((p) => !p)}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 7,
            background: 'rgba(255,255,255,0.1)',
            border: '1px solid rgba(255,255,255,0.2)',
            borderRadius: 24,
            padding: '3px 9px 3px 4px',
            color: '#fff',
          }}
          aria-expanded={profileOpen}
          title="Account & Settings"
        >
          <span
            style={{
              width: 26,
              height: 26,
              borderRadius: '50%',
              backgroundColor: '#0aa6b8',
              color: '#ffffff',
              fontWeight: 800,
              fontSize: 12,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            {initialLetter}
          </span>
          <div className="desktop-only" style={{ flexDirection: 'column', textAlign: 'left', lineHeight: 1.15 }}>
            <span style={{ fontSize: 11.5, fontWeight: 700 }}>{userProfile.nickname}</span>
            <span style={{ fontSize: 9.5, opacity: 0.8 }}>{userProfile.role}</span>
          </div>
          <ChevronDown size={13} opacity={0.8} />
        </button>

        {profileOpen && (
          <div
            style={{
              position: 'absolute',
              right: 0,
              top: 'calc(100% + 8px)',
              width: 260,
              backgroundColor: 'var(--color-background-elevated)',
              color: 'var(--color-text-primary)',
              borderRadius: 'var(--radius-md)',
              border: '1px solid var(--color-border-subtle)',
              boxShadow: 'var(--shadow-elevated)',
              padding: 16,
              zIndex: 100,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
              <div
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: '50%',
                  backgroundColor: '#0aa6b8',
                  color: '#fff',
                  fontWeight: 800,
                  fontSize: 15,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                {initialLetter}
              </div>
              <div style={{ minWidth: 0 }}>
                <div style={{ fontWeight: 800, fontSize: 14 }}>{userProfile.nickname}</div>
                <div
                  style={{
                    fontSize: 11.5,
                    color: 'var(--color-text-tertiary)',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                  }}
                >
                  {userProfile.email}
                </div>
              </div>
            </div>

            <div
              style={{
                borderTop: '1px solid var(--color-border-subtle)',
                paddingTop: 12,
                marginBottom: 12,
              }}
            >
              <div
                style={{
                  fontSize: 11,
                  fontWeight: 700,
                  color: 'var(--color-text-tertiary)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.04em',
                  marginBottom: 6,
                }}
              >
                Theme
              </div>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(3, 1fr)',
                  gap: 4,
                  background: 'var(--color-background-secondary)',
                  padding: 3,
                  borderRadius: 6,
                }}
              >
                {(
                  [
                    { id: 'light', label: 'Light', icon: Sun },
                    { id: 'dark', label: 'Dark', icon: Moon },
                    { id: 'system', label: 'System', icon: Monitor },
                  ] as const
                ).map(({ id, label, icon: Icon }) => {
                  const active = theme === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => onChangeTheme(id)}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: 4,
                        padding: '5px 6px',
                        borderRadius: 4,
                        border: 'none',
                        fontSize: 12,
                        fontWeight: active ? 700 : 500,
                        backgroundColor: active
                          ? 'var(--color-background-primary)'
                          : 'transparent',
                        color: active ? 'var(--color-text-accent)' : 'var(--color-text-secondary)',
                        boxShadow: active ? '0 1px 3px rgba(0,0,0,0.1)' : 'none',
                      }}
                    >
                      <Icon size={12} />
                      <span>{label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                setProfileOpen(false);
                onLogout();
              }}
              style={{
                width: '100%',
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                background: 'var(--color-background-secondary)',
                border: '1px solid var(--color-border-subtle)',
                borderRadius: 6,
                padding: '7px 10px',
                color: 'var(--color-text-error)',
                fontSize: 12.5,
                fontWeight: 700,
              }}
            >
              <LogOut size={14} />
              <span>Switch / Log out</span>
            </button>
          </div>
        )}
      </div>

      {/* Mobile Dropdown Navigation */}
      {mobileMenuOpen && (
        <div
          className="mobile-only"
          style={{
            position: 'fixed',
            top: 48,
            left: 0,
            right: 0,
            backgroundColor: 'var(--color-topbar)',
            borderTop: '1px solid rgba(255,255,255,0.15)',
            padding: '10px 14px',
            flexDirection: 'column',
            gap: 6,
            zIndex: 90,
            boxShadow: 'var(--shadow-elevated)',
          }}
        >
          {navItems.map(({ id, label, icon: Icon, active, onClick }) => (
            <button
              key={id}
              type="button"
              onClick={() => {
                onClick();
                setMobileMenuOpen(false);
              }}
              style={{
                background: active ? 'rgba(255,255,255,0.2)' : 'rgba(255,255,255,0.06)',
                color: '#fff',
                border: 'none',
                borderRadius: 6,
                padding: '9px 12px',
                fontSize: 13.5,
                fontWeight: 700,
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                textAlign: 'left',
              }}
            >
              <Icon size={15} />
              <span>{label}</span>
            </button>
          ))}
        </div>
      )}
    </header>
  );
};
