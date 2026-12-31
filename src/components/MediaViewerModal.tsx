import React, { useState, useEffect } from 'react';
import { X, Layers, Tag, ZoomIn, ZoomOut } from 'lucide-react';
import type { QuestionMedia } from '../types/qbank';
import { ClinicalMediaGraphic } from './Icons';

interface MediaViewerModalProps {
  media: QuestionMedia | null;
  imageUrl?: string | null;
  onClose: () => void;
  canShowDescription: boolean;
}

export const MediaViewerModal: React.FC<MediaViewerModalProps> = ({
  media,
  imageUrl,
  onClose,
  canShowDescription,
}) => {
  const [showOverlay, setShowOverlay] = useState(false);
  const [showLabels, setShowLabels] = useState(false);
  const [showDesc, setShowDesc] = useState(false);
  const [zoomed, setZoomed] = useState(false);

  useEffect(() => {
    if (!media && !imageUrl) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.shiftKey && e.key.toLowerCase() === 'o') setShowOverlay((v) => !v);
      if (e.shiftKey && e.key.toLowerCase() === 'b') setShowLabels((v) => !v);
      if (e.shiftKey && e.key.toLowerCase() === 'z') setZoomed((v) => !v);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [media, imageUrl, onClose]);

  if (!media && !imageUrl) return null;

  return (
    <div
      role="dialog"
      aria-label={media?.title ?? 'Clinical Image'}
      style={{
        position: 'fixed',
        inset: 0,
        backgroundColor: 'rgba(15, 23, 28, 0.88)',
        zIndex: 120,
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {/* Top Bar */}
      <div
        style={{
          height: 52,
          padding: '0 20px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          color: '#fff',
          borderBottom: '1px solid rgba(255,255,255,0.12)',
        }}
      >
        <div style={{ fontWeight: 700, fontSize: 15 }}>
          {media?.title ?? 'Clinical Image'}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          {media && (
            <>
              <button
                type="button"
                onClick={() => setShowOverlay((v) => !v)}
                style={{
                  background: showOverlay ? '#047a88' : 'rgba(255,255,255,0.12)',
                  color: '#fff',
                  border: '1px solid rgba(255,255,255,0.2)',
                  borderRadius: 6,
                  padding: '5px 10px',
                  fontSize: 12,
                  fontWeight: 700,
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                }}
              >
                <Layers size={14} />
                <span>Overlay (Shift+O)</span>
              </button>

              <button
                type="button"
                onClick={() => setShowLabels((v) => !v)}
                style={{
                  background: showLabels ? '#047a88' : 'rgba(255,255,255,0.12)',
                  color: '#fff',
                  border: '1px solid rgba(255,255,255,0.2)',
                  borderRadius: 6,
                  padding: '5px 10px',
                  fontSize: 12,
                  fontWeight: 700,
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                }}
              >
                <Tag size={14} />
                <span>Labels (Shift+B)</span>
              </button>
            </>
          )}

          <button
            type="button"
            onClick={() => setZoomed((v) => !v)}
            style={{
              background: zoomed ? '#047a88' : 'rgba(255,255,255,0.12)',
              color: '#fff',
              border: '1px solid rgba(255,255,255,0.2)',
              borderRadius: 6,
              padding: '5px 10px',
              fontSize: 12,
              fontWeight: 700,
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
            }}
          >
            {zoomed ? <ZoomOut size={14} /> : <ZoomIn size={14} />}
            <span>SmartZoom (Shift+Z)</span>
          </button>

          {media && (
            <button
              type="button"
              disabled={!canShowDescription}
              onClick={() => setShowDesc((v) => !v)}
              title={
                canShowDescription
                  ? 'Toggle finding description'
                  : 'Answer the question to unlock Description'
              }
              style={{
                background: showDesc ? '#047a88' : 'rgba(255,255,255,0.12)',
                color: canShowDescription ? '#fff' : 'rgba(255,255,255,0.45)',
                border: '1px solid rgba(255,255,255,0.2)',
                borderRadius: 6,
                padding: '5px 10px',
                fontSize: 12,
                fontWeight: 700,
                cursor: canShowDescription ? 'pointer' : 'not-allowed',
              }}
            >
              Description
            </button>
          )}

          <button
            type="button"
            onClick={onClose}
            aria-label="Close Media Viewer"
            style={{
              background: 'transparent',
              border: 'none',
              color: '#fff',
              padding: 6,
            }}
          >
            <X size={20} />
          </button>
        </div>
      </div>

      {/* Main Image Canvas */}
      <div
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: 24,
          overflow: 'auto',
        }}
      >
        {imageUrl ? (
          <img
            src={imageUrl}
            alt="Enlarged clinical figure"
            style={{
              maxWidth: zoomed ? '96vw' : 'min(820px, 90vw)',
              maxHeight: zoomed ? '88vh' : '76vh',
              borderRadius: 8,
              objectFit: 'contain',
              background: '#fff',
              transition: 'max-width 0.2s ease',
            }}
          />
        ) : media ? (
          <div
            style={{
              width: zoomed ? 'min(1080px, 95vw)' : 'min(760px, 90vw)',
              transition: 'width 0.2s ease',
            }}
          >
            <ClinicalMediaGraphic
              media={media}
              showLabels={showLabels}
              showOverlay={showOverlay}
            />
          </div>
        ) : null}

        {media && showDesc && canShowDescription && (
          <div
            style={{
              marginTop: 16,
              maxWidth: 760,
              background: 'rgba(255,255,255,0.1)',
              color: '#fff',
              padding: '12px 16px',
              borderRadius: 8,
              fontSize: 13,
              lineHeight: 1.5,
            }}
          >
            <strong>Findings: </strong>
            {media.caption}
          </div>
        )}
      </div>
    </div>
  );
};
