import React, { useState } from 'react';
import { AmbossLogoMark } from './Icons';
import type { UserProfile } from '../types/qbank';

interface ProfileAuthViewProps {
  existingProfile: UserProfile | null;
  onComplete: (profile: UserProfile) => void;
}

export const ProfileAuthView: React.FC<ProfileAuthViewProps> = ({
  existingProfile,
  onComplete,
}) => {
  const [mode, setMode] = useState<'register' | 'login'>(
    existingProfile ? 'login' : 'register'
  );
  const [nickname, setNickname] = useState(existingProfile?.nickname ?? 'Dr. ');
  const [email, setEmail] = useState(existingProfile?.email ?? '');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState(existingProfile?.role ?? 'NEET PG / INI-CET Aspirant');
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanEmail = email.trim();
    const cleanNick = nickname.trim();

    if (!cleanEmail || !cleanEmail.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }

    if (mode === 'login' && existingProfile) {
      if (
        existingProfile.email.toLowerCase() === cleanEmail.toLowerCase() &&
        existingProfile.password &&
        existingProfile.password !== password
      ) {
        setError('Incorrect password for this account.');
        return;
      }
      onComplete(existingProfile);
      return;
    }

    if (!cleanNick || cleanNick === 'Dr.') {
      setError('Please enter your nickname (e.g., Dr. Aafiya or Dr. Sa\'ad).');
      return;
    }

    onComplete({
      nickname: cleanNick,
      email: cleanEmail,
      password,
      role,
    });
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        width: '100%',
        backgroundColor: 'var(--color-background-secondary)',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {/* Top Teal Brand Strip */}
      <div
        style={{
          height: 54,
          backgroundColor: 'var(--color-topbar)',
          color: '#fff',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 24px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 9, fontWeight: 800, fontSize: 17, letterSpacing: '0.06em' }}>
          <AmbossLogoMark size={22} />
          <span>AAFIYA</span>
        </div>
        <span style={{ fontSize: 12, opacity: 0.85 }}>Medical Qbank &amp; Knowledge Links</span>
      </div>

      {/* Centered Card */}
      <div
        style={{
          flex: 1,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '24px 16px',
        }}
      >
        <div
          style={{
            width: '100%',
            maxWidth: 420,
            backgroundColor: 'var(--color-background-primary)',
            border: '1px solid var(--color-border-subtle)',
            borderRadius: 12,
            boxShadow: 'var(--shadow-elevated)',
            padding: '28px 28px 24px',
          }}
        >
          <div style={{ textAlign: 'center', marginBottom: 20 }}>
            <div
              style={{
                width: 44,
                height: 44,
                borderRadius: 12,
                backgroundColor: 'var(--color-background-accentSubtle)',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: 10,
              }}
            >
              <AmbossLogoMark size={24} />
            </div>
            <h1 style={{ margin: '0 0 4px 0', fontSize: 22, fontWeight: 900 }}>
              {mode === 'register' ? 'Create your Aafiya profile' : 'Welcome back to Aafiya'}
            </h1>
            <p style={{ margin: 0, fontSize: 13, color: 'var(--color-text-tertiary)' }}>
              Track solved PYQs, weak topics, and your rank on the leaderboard
            </p>
          </div>

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 13 }}>
            {mode === 'register' && (
              <div>
                <label style={labelStyle}>Nickname / Doctor Name</label>
                <input
                  type="text"
                  value={nickname}
                  onChange={(e) => setNickname(e.target.value)}
                  placeholder="Dr. Aafiya"
                  style={inputStyle}
                  required
                />
              </div>
            )}

            <div>
              <label style={labelStyle}>Email address</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="doctor@aafiya.med"
                style={inputStyle}
                required
              />
            </div>

            <div>
              <label style={labelStyle}>Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Minimum 6 characters"
                style={inputStyle}
                required
              />
            </div>

            {mode === 'register' && (
              <div>
                <label style={labelStyle}>Target Exam / Stage</label>
                <select
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  style={inputStyle}
                >
                  <option value="NEET PG / INI-CET Aspirant">NEET PG / INI-CET Aspirant</option>
                  <option value="MBBS Final Year">MBBS Final Year</option>
                  <option value="Intern / Post-Intern">Intern / Post-Intern</option>
                  <option value="USMLE / Residency">USMLE / Residency</option>
                </select>
              </div>
            )}

            {error && (
              <div
                style={{
                  backgroundColor: 'var(--color-qbank-answer-explanation-incorrect)',
                  color: 'var(--color-text-error)',
                  border: '1px solid var(--color-border-errorSubtle)',
                  borderRadius: 6,
                  padding: '8px 10px',
                  fontSize: 12.5,
                  fontWeight: 600,
                }}
              >
                {error}
              </div>
            )}

            <button
              type="submit"
              style={{
                marginTop: 4,
                backgroundColor: 'var(--color-background-cta)',
                color: '#ffffff',
                border: 'none',
                borderRadius: 6,
                padding: '11px 16px',
                fontSize: 14,
                fontWeight: 700,
              }}
            >
              {mode === 'register' ? 'Start Learning on Aafiya' : 'Log in'}
            </button>
          </form>

          <div
            style={{
              marginTop: 16,
              paddingTop: 14,
              borderTop: '1px solid var(--color-border-subtle)',
              textAlign: 'center',
              fontSize: 12.5,
              color: 'var(--color-text-tertiary)',
            }}
          >
            {mode === 'register' ? (
              <>
                Already have a profile?{' '}
                <button
                  type="button"
                  onClick={() => {
                    setMode('login');
                    setError(null);
                  }}
                  style={linkBtnStyle}
                >
                  Log in
                </button>
              </>
            ) : (
              <>
                New to Aafiya?{' '}
                <button
                  type="button"
                  onClick={() => {
                    setMode('register');
                    setError(null);
                  }}
                  style={linkBtnStyle}
                >
                  Register profile
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

const labelStyle: React.CSSProperties = {
  display: 'block',
  fontSize: 12,
  fontWeight: 700,
  color: 'var(--color-text-secondary)',
  marginBottom: 5,
};

const inputStyle: React.CSSProperties = {
  width: '100%',
  padding: '9px 11px',
  borderRadius: 6,
  border: '1px solid var(--color-border-subtle)',
  backgroundColor: 'var(--color-background-primary)',
  color: 'var(--color-text-primary)',
  fontSize: 13.5,
};

const linkBtnStyle: React.CSSProperties = {
  background: 'transparent',
  border: 'none',
  color: 'var(--color-text-accent)',
  fontWeight: 700,
  padding: 0,
  fontSize: 12.5,
};
