
import React from 'react';
import { SlideData, ICON_MAP } from '../types';
import '../styles/app.css';

interface SlideCanvasProps {
  data: SlideData;
}

const SlideCanvas: React.FC<SlideCanvasProps> = ({ data }) => {
  const { theme } = data;

  /**
   * وظيفة لضمان أن الصور الخارجية تدعم CORS
   */
  const secureImageUrl = (url: string) => {
    if (!url) return '';
    if (url.startsWith('data:')) return url;

    try {
      const u = new URL(url);
      if (u.hostname.includes('unsplash.com')) {
         u.searchParams.set('v', Date.now().toString());
      }
      return u.toString();
    } catch (e) {
      return url;
    }
  };

  // Tag colors for variety - Mint, Purple, Orange
  const tagColors = [
    { bg: '#D1FAE5', text: '#065F46' }, // Mint Green
    { bg: '#E9D5FF', text: '#5B21B6' }, // Soft Purple
    { bg: '#FED7AA', text: '#C2410C' }, // Orange
    { bg: '#DBEAFE', text: '#1E40AF' }, // Electric Blue
    { bg: '#F3E8FF', text: '#6B21A8' }, // Light Purple
    { bg: '#FEF3C7', text: '#92400E' }, // Amber
  ];

  return (
    <div
      id="infographic-slide"
      className="slide-root slide-root-modern"
      style={{
        fontFamily: "'Cairo', 'Tajawal', 'Almarai', sans-serif",
        backgroundColor: theme.background
      }}
    >
      {/* Inject Custom CSS Scope */}
      <style dangerouslySetInnerHTML={{ __html: data.customCss || '' }} />

      {/* Subtle Background Gradient */}
      <div className="slide-modern-bg-gradient"></div>

      {/* Custom Logo Container */}
      {data.logoImage && (
        <div className="slide-logo-container-modern">
          <img
            src={secureImageUrl(data.logoImage)}
            alt="Custom Logo"
            crossOrigin="anonymous"
            className="slide-logo-image-modern"
          />
        </div>
      )}

      {/* Content Layer */}
      <div className="slide-content-modern">

        {/* Header Section */}
        <div className="slide-modern-header">
          <div className="slide-modern-brand">
            <span className="slide-modern-brand-label" style={{ color: theme.secondary }}>
              التاجر الرقمي
            </span>
            <h1 className="slide-modern-main-title" style={{ color: theme.primary }}>
              {data.mainTitle}
            </h1>
          </div>
          <div
            className="slide-modern-highlight-box"
            style={{ backgroundColor: `${theme.secondary}10`, borderColor: `${theme.secondary}30` }}
          >
            <p className="slide-modern-highlight-text" style={{ color: theme.text }}>
              {data.highlightText}
            </p>
          </div>
        </div>

        {/* Points Grid with Modern Cards */}
        <div className="slide-points-grid-modern">
          {data.points.map((point, index) => {
            const tagColor = tagColors[index % tagColors.length];
            return (
              <div key={point.id} className="slide-point-modern">
                <div className="slide-point-modern-content">
                  <div
                    className="slide-point-modern-tag"
                    style={{ backgroundColor: tagColor.bg, color: tagColor.text }}
                  >
                    <span className="slide-point-modern-tag-text">{point.text}</span>
                  </div>
                  <div
                    className="slide-point-modern-icon-wrapper"
                    style={{ backgroundColor: `${theme.secondary}15` }}
                  >
                    <span className="slide-point-modern-icon">{ICON_MAP[point.icon] || '📍'}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="slide-modern-spacer"></div>

        {/* Bottom Speaker Section */}
        <div className="slide-bottom-section-modern">
          <div className="slide-speaker-card-modern">
            <div className="slide-speaker-card-content">
              <div className="slide-speaker-info">
                <p className="slide-speaker-name-modern" style={{ color: theme.primary }}>
                  {data.speakerName}
                </p>
                <p
                  className="slide-speaker-title-modern"
                  style={{ color: theme.secondary }}
                >
                  {data.speakerTitle}
                </p>
              </div>
              <div className="slide-event-badge-modern">
                <span className="slide-event-title">{data.eventTitle}</span>
                <span className="slide-event-date">{data.eventDate}</span>
              </div>
            </div>
          </div>

          {/* Speaker Image with Modern Frame */}
          <div className="slide-speaker-photo-wrapper-modern">
            <div
              className="slide-speaker-photo-frame-modern"
              style={{ 
                background: `linear-gradient(135deg, ${theme.secondary}20, ${theme.secondary}05)`,
                borderColor: `${theme.secondary}40`
              }}
            >
              <img
                src={secureImageUrl(data.speakerImage)}
                alt="Speaker"
                crossOrigin="anonymous"
                className="slide-speaker-photo-modern"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Modern Footer */}
      <div
        className="slide-footer-modern"
        style={{
          background: `linear-gradient(90deg, ${theme.primary}, ${theme.secondary})`,
        }}
      >
        <div className="slide-footer-modern-inner">
          <div className="slide-footer-modern-right">
            <span className="slide-footer-platform-modern" style={{ color: '#FFFFFF' }}>
              منصة التاجر الرقمية
            </span>
          </div>
          <div className="slide-footer-modern-left">
            <span className="slide-footer-website-modern" style={{ color: '#FFFFFF' }}>
              al-tajer.digital
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SlideCanvas;
