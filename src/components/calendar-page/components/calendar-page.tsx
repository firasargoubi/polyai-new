/* tslint:disable:max-line-length */
/* eslint-disable max-len */
import { motion } from 'framer-motion';
import React, { FunctionComponent } from 'react';
import { useTranslation } from 'react-i18next';
import '../styles/calendar-page.scss';

/**
 * CalendarPage (from scratch)
 * - Dark theme with central timeline
 * - Left: single-date cards connected to spine with dot
 * - Right: range groups with a bracket that starts exactly at the spine and ends at card bottom
 * - Keeps original brand color variables; cleaner visuals and accessibility
 */

const CalendarPage: FunctionComponent = () => {
  const { t } = useTranslation();

  // Prevent persistent focus on mouse clicks so cards don't remain in a focused state
  const blurOnMouseUp = (e: React.MouseEvent<HTMLAnchorElement>) => {
    // Only blur for pointer/mouse interactions; keyboard users keep focus
    e.currentTarget.blur();
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.35 }}
      className="page calendar-page"
    >
      <h1 className="heading">{t('CalendarPage.seasonHeading')}</h1>

      <div className="calendar-container" role="list">
        {/* LEFT COLUMN — Single-date event 1 */}
        <section className="timeline-item left" role="listitem">
          <div className="header">
            <span className="date">{t('CalendarPage.learnml.date')}</span>
            <h3 className="title">
              <span className="icon" aria-hidden="true">{/* book/learn icon */}
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15.5A2.5 2.5 0 0 0 17.5 21H6.5A2.5 2.5 0 0 1 4 18.5V5.5Z" strokeWidth="1.5" stroke="currentColor"/>
                  <path d="M4 6.5h13.5A2.5 2.5 0 0 1 20 9v9" strokeWidth="1.5" stroke="currentColor"/>
                </svg>
              </span>
              {t('CalendarPage.learnml.title')}
            </h3>
            <span className="connector" aria-hidden="true" />
          </div>
          <p className="desc">{t('CalendarPage.learnml.description')}</p>
          <a
            className="calendar-cta"
            href="https://forms.gle/pFJxS16XmPBBsXAHA"
            role="button"
            target="_blank"
            rel="noopener noreferrer"
            onMouseUp={blurOnMouseUp}
          >
            {t('CalendarPage.cta')}
          </a>
        </section>

        {/* RIGHT COLUMN — Range group: pre-CodeML */}
        <section className="range-group right" aria-label={t('CalendarPage.preCodeML.groupLabel')}>
          <div className="range-bracket" aria-hidden="true" />
          <article className="range-card">
            <span className="date-range">{t('CalendarPage.preCodeML.dateRange')}</span>
            <h3 className="title">
              <span className="icon" aria-hidden="true">{/* calendar icon */}
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect x="3" y="5" width="18" height="16" rx="2" stroke="currentColor" strokeWidth="1.5"/>
                  <path d="M8 3v4M16 3v4M3 10h18" stroke="currentColor" strokeWidth="1.5"/>
                </svg>
              </span>
              {t('CalendarPage.preCodeML.title')}
            </h3>
            <p className="subtitle">{t('CalendarPage.preCodeML.subheading')}</p>
            <p className="desc">{t('CalendarPage.preCodeML.body')}</p>
            
          </article>
        </section>

        {/* LEFT COLUMN — Single-date event 2 */}
        <section className="timeline-item left" role="listitem">
          <div className="header">
            <span className="date">{t('CalendarPage.codeml.date')}</span>
            <h3 className="title">
              <span className="icon" aria-hidden="true">{/* trophy icon */}
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M6 5h12v2a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V5Z" stroke="currentColor" strokeWidth="1.5"/>
                  <path d="M8 21h8M12 11v4m0 0c0 2.209-1.791 4-4 4h8c-2.209 0-4-1.791-4-4Z" stroke="currentColor" strokeWidth="1.5"/>
                  <path d="M18 7h2a2 2 0 0 1-2 2M6 7H4a2 2 0 0 0 2 2" stroke="currentColor" strokeWidth="1.5"/>
                </svg>
              </span>
              {t('CalendarPage.codeml.title')}
            </h3>
            <span className="connector" aria-hidden="true" />
          </div>
          <p className="desc">{t('CalendarPage.codeml.description')}</p>
          <a
            className="calendar-cta"
            href="https://forms.gle/JJWkavRSXwnM6uPR6"
            role="button"
            target="_blank"
            rel="noopener noreferrer"
            onMouseUp={blurOnMouseUp}
          >
            {t('CalendarPage.cta')}
          </a>
        </section>

        {/* RIGHT COLUMN — Range group: ML Foundations */}
        <section className="range-group right" aria-label={t('CalendarPage.mlFoundations.groupLabel')}>
          <div className="range-bracket" aria-hidden="true" />
          <article className="range-card">
            <span className="date-range">{t('CalendarPage.mlFoundations.dateRange')}</span>
            <h3 className="title">
              <span className="icon" aria-hidden="true">{/* mortarboard icon */}
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 4 3 8l9 4 9-4-9-4Z" stroke="currentColor" strokeWidth="1.5"/>
                  <path d="M7 12v3.5a8 8 0 0 0 10 0V12" stroke="currentColor" strokeWidth="1.5"/>
                </svg>
              </span>
              {t('CalendarPage.mlFoundations.title')}
            </h3>
            <p className="subtitle">{t('CalendarPage.mlFoundations.subheading')}</p>
            <p className="desc">{t('CalendarPage.mlFoundations.body')}</p>
          </article>
        </section>
      </div>

      <p className="calendar-footnote">{t('CalendarPage.footnote')}</p>
    </motion.div>
  );
};

export default CalendarPage;
