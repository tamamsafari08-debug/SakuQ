import type { ReactNode } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { APP_INFO, NAV_ITEMS } from '../data/mockData';

export interface AppShellProps {
  readonly title: string;
  readonly headerRight?: ReactNode;
  readonly isDark: boolean;
  readonly onToggleTheme: () => void;
  readonly onOpenBackup: () => void;
  readonly children: ReactNode;
}

export function AppShell({
  title,
  headerRight,
  isDark,
  onToggleTheme,
  onOpenBackup,
  children,
}: AppShellProps) {
  const location = useLocation();

  return (
    <div className="min-h-screen w-full bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface flex flex-col md:flex-row">
      {/* Tablet & Desktop Left Sidebar */}
      <aside
        aria-label="Navigasi samping"
        className="hidden md:flex md:w-64 lg:w-72 md:flex-col md:fixed md:inset-y-0 md:left-0 bg-light-surface-container-lowest dark:bg-dark-surface-container-low border-r border-light-outline-variant dark:border-dark-outline-variant z-30"
      >
        <div className="px-gutter-lg py-gutter-lg border-b border-light-outline-variant dark:border-dark-outline-variant">
          <Link to="/" className="flex items-center gap-gutter-sm group">
            <div className="w-10 h-10 rounded-full bg-light-primary-container dark:bg-dark-primary-container border border-light-outline-variant dark:border-dark-outline-variant overflow-hidden shrink-0">
              <img
                src={APP_INFO.avatarUrl}
                alt={APP_INFO.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="min-w-0">
              <p className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface group-hover:text-light-primary dark:group-hover:text-dark-primary transition-colors">
                {APP_INFO.name}
              </p>
              <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant truncate">
                {APP_INFO.subtitle}
              </p>
            </div>
          </Link>
        </div>

        <nav aria-label="Menu utama" className="flex-1 p-gutter-md flex flex-col gap-gutter-xs">
          {NAV_ITEMS.map((item) => {
            const active = location.pathname === item.to;
            return (
              <Link
                key={item.to}
                to={item.to}
                aria-current={active ? 'page' : undefined}
                className={`flex items-center gap-gutter-sm px-gutter-md py-3 rounded-lg font-label text-label-lg transition-colors duration-state-change ease-state-change ${
                  active
                    ? 'bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container'
                    : 'text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container hover:text-light-on-surface dark:hover:text-dark-on-surface'
                }`}
              >
                <span
                  className="material-symbols-outlined text-headline-md"
                  style={active ? { fontVariationSettings: "'FILL' 1" } : undefined}
                  aria-hidden="true"
                >
                  {item.icon}
                </span>
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="p-gutter-md border-t border-light-outline-variant dark:border-dark-outline-variant flex flex-col gap-gutter-xs">
          <button
            type="button"
            onClick={onOpenBackup}
            className="w-full flex items-center gap-gutter-sm px-gutter-md py-2.5 rounded-lg text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container hover:text-light-on-surface dark:hover:text-dark-on-surface font-label text-label-md transition-colors"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              backup
            </span>
            <span>Backup &amp; Restore</span>
          </button>
          <button
            type="button"
            onClick={onToggleTheme}
            className="w-full flex items-center gap-gutter-sm px-gutter-md py-2.5 rounded-lg text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container hover:text-light-on-surface dark:hover:text-dark-on-surface font-label text-label-md transition-colors"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              {isDark ? 'light_mode' : 'dark_mode'}
            </span>
            <span>{isDark ? 'Mode Terang' : 'Mode Gelap'}</span>
          </button>
        </div>
      </aside>

      {/* Main Column */}
      <div className="flex-1 flex flex-col min-w-0 md:pl-64 lg:pl-72 pb-24 md:pb-gutter-xl">
        {/* Top App Header */}
        <header className="sticky top-0 z-20 safe-top bg-light-surface/95 dark:bg-dark-surface/95 backdrop-blur-sm border-b border-light-outline-variant dark:border-dark-outline-variant">
          <div className="w-full max-w-md md:max-w-5xl mx-auto px-page-margin md:px-gutter-lg py-gutter-md flex items-center justify-between gap-gutter-sm">
            <div className="flex items-center gap-gutter-sm min-w-0">
              <Link
                to="/"
                aria-label="Kembali ke Dashboard SakuQ"
                className="w-9 h-9 rounded-full bg-light-primary-container dark:bg-dark-primary-container border border-light-outline-variant dark:border-dark-outline-variant overflow-hidden shrink-0 md:hidden"
              >
                <img
                  src={APP_INFO.avatarUrl}
                  alt={APP_INFO.name}
                  className="w-full h-full object-cover"
                />
              </Link>
              <div className="min-w-0">
                <h1 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface truncate">
                  {title}
                </h1>
                <Link
                  to="/"
                  className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant hover:underline md:hidden"
                >
                  {APP_INFO.name}
                </Link>
              </div>
            </div>

            <div className="flex items-center gap-gutter-xs shrink-0">
              {headerRight}
              <button
                type="button"
                onClick={onOpenBackup}
                aria-label="Backup dan restore data"
                title="Backup & Restore"
                className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded-full bg-light-surface-container-low dark:bg-dark-surface-container-high border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface transition-colors"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  backup
                </span>
              </button>
              <button
                type="button"
                onClick={onToggleTheme}
                aria-label={isDark ? 'Aktifkan mode terang' : 'Aktifkan mode gelap'}
                title={isDark ? 'Mode Terang' : 'Mode Gelap'}
                className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded-full bg-light-surface-container-low dark:bg-dark-surface-container-high border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface transition-colors"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  {isDark ? 'light_mode' : 'dark_mode'}
                </span>
              </button>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 w-full max-w-md md:max-w-5xl mx-auto px-page-margin md:px-gutter-lg pt-gutter-md md:pt-gutter-lg">
          {children}
        </main>
      </div>

      {/* Mobile Bottom Navigation */}
      <nav
        aria-label="Navigasi utama"
        className="md:hidden fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-light-surface-container-lowest dark:bg-dark-surface-container-low border-t border-light-outline-variant dark:border-dark-outline-variant px-gutter-sm py-gutter-sm safe-bottom z-30"
      >
        <div className="grid grid-cols-4 items-center gap-gutter-xs">
          {NAV_ITEMS.map((item) => {
            const active = location.pathname === item.to;
            return (
              <Link
                key={item.to}
                to={item.to}
                aria-current={active ? 'page' : undefined}
                className={`flex flex-col items-center justify-center gap-gutter-xs py-gutter-xs rounded-md transition-colors duration-state-change ease-state-change ${
                  active
                    ? 'bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container'
                    : 'text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface'
                }`}
              >
                <span
                  className="material-symbols-outlined text-title-md"
                  style={active ? { fontVariationSettings: "'FILL' 1" } : undefined}
                  aria-hidden="true"
                >
                  {item.icon}
                </span>
                <span className="font-label text-label-sm">{item.label}</span>
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
