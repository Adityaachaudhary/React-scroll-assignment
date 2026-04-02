import React from 'react';
import styles from './Sidebar.module.css';

const SECTIONS = [
  { id: 'section-a', label: 'Section A', sub: 'Personal Info' },
  { id: 'section-b', label: 'Section B', sub: 'Contact Details' },
  { id: 'section-c', label: 'Section C', sub: 'Professional Info' },
  { id: 'section-d', label: 'Section D', sub: 'Preferences' },
];

const Sidebar = ({ activeSection }) => {
  const activeIndex = SECTIONS.findIndex((s) => s.id === activeSection);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <aside className={styles.sidebar}>
      <div className={styles.brand}>
        <span className={styles.brandMark}>◈</span>
        <span className={styles.brandName}>FormFlow</span>
      </div>

      <div className={styles.progress}>
        <div className={styles.progressLabel}>
          {activeIndex >= 0 ? `${activeIndex + 1} of ${SECTIONS.length}` : '0 of 4'}
        </div>
        <div className={styles.progressBar}>
          <div
            className={styles.progressFill}
            style={{
              width: activeIndex >= 0 ? `${((activeIndex + 1) / SECTIONS.length) * 100}%` : '0%',
            }}
          />
        </div>
      </div>

      <nav className={styles.nav}>
        <div className={styles.track} />
        {SECTIONS.map((section, index) => {
          // Cumulative: highlight if this section or any before it has been visited
          const isHighlighted = activeIndex >= 0 && index <= activeIndex;
          const isActive = index === activeIndex;

          return (
            <button
              key={section.id}
              className={`${styles.navItem} ${isHighlighted ? styles.highlighted : ''} ${isActive ? styles.active : ''}`}
              onClick={() => scrollTo(section.id)}
              aria-label={`Navigate to ${section.label}`}
            >
              <span className={styles.bulletWrapper}>
                <span className={styles.bullet}>
                  {isHighlighted && <span className={styles.bulletFill} />}
                </span>
                {index < SECTIONS.length - 1 && (
                  <span className={`${styles.connector} ${isHighlighted && activeIndex > index ? styles.connectorFilled : ''}`} />
                )}
              </span>
              <span className={styles.navText}>
                <span className={styles.navLabel}>{section.label}</span>
                <span className={styles.navSub}>{section.sub}</span>
              </span>
            </button>
          );
        })}
      </nav>

      <div className={styles.footer}>
        <p className={styles.footerText}>All data is encrypted<br />and stored securely.</p>
      </div>
    </aside>
  );
};

export default Sidebar;
