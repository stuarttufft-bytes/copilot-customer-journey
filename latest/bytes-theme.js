/**
 * Bytes Software Services - Accessible Theme Controller
 * Manages theme switching, colour blind modes, and user preferences
 * Persists settings to localStorage
 */

(function() {
    'use strict';

    // Configuration
    const STORAGE_KEY = 'bytes-accessibility-prefs';
    const THEMES = ['light', 'dark', 'high-contrast'];
    const COLORBLIND_MODES = ['none', 'deuteranopia', 'protanopia', 'tritanopia'];

    // Default preferences
    const defaultPrefs = {
        theme: 'light',
        colorblind: 'none',
        reducedMotion: false,
        fontSize: 'normal',
        sidebarOpen: false
    };

    // Load preferences from localStorage
    function loadPreferences() {
        try {
            const stored = localStorage.getItem(STORAGE_KEY);
            if (stored) {
                return { ...defaultPrefs, ...JSON.parse(stored) };
            }
        } catch (e) {
            console.warn('Could not load accessibility preferences:', e);
        }
        return { ...defaultPrefs };
    }

    // Save preferences to localStorage
    function savePreferences(prefs) {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs));
        } catch (e) {
            console.warn('Could not save accessibility preferences:', e);
        }
    }

    // Apply theme to document
    function applyTheme(theme) {
        document.documentElement.setAttribute('data-theme', theme);

        // Update ARIA states on theme buttons (both sidebar and legacy)
        document.querySelectorAll('[data-theme-btn]').forEach(btn => {
            const isActive = btn.getAttribute('data-theme-btn') === theme;
            btn.setAttribute('aria-pressed', isActive);
            btn.classList.toggle('active', isActive);
        });
    }

    // Apply colorblind mode
    function applyColorblindMode(mode) {
        if (mode === 'none') {
            document.documentElement.removeAttribute('data-colorblind');
        } else {
            document.documentElement.setAttribute('data-colorblind', mode);
        }

        // Update ARIA states on colorblind buttons
        document.querySelectorAll('[data-colorblind-btn]').forEach(btn => {
            const isActive = btn.getAttribute('data-colorblind-btn') === mode;
            btn.setAttribute('aria-pressed', isActive);
            btn.classList.toggle('active', isActive);
        });
    }

    // Apply font size
    function applyFontSize(size) {
        const sizes = {
            'small': '14px',
            'normal': '16px',
            'large': '18px',
            'x-large': '20px'
        };
        document.documentElement.style.fontSize = sizes[size] || '16px';

        // Update ARIA states
        document.querySelectorAll('[data-fontsize-btn]').forEach(btn => {
            const isActive = btn.getAttribute('data-fontsize-btn') === size;
            btn.setAttribute('aria-pressed', isActive);
            btn.classList.toggle('active', isActive);
        });
    }

    // Toggle sidebar open/closed
    function toggleSidebar() {
        const sidebar = document.querySelector('.bytes-theme-sidebar');
        if (sidebar) {
            const isOpen = sidebar.classList.toggle('open');
            const prefs = loadPreferences();
            prefs.sidebarOpen = isOpen;
            savePreferences(prefs);

            // Update toggle button aria-expanded
            const toggle = sidebar.querySelector('.bytes-theme-toggle');
            if (toggle) {
                toggle.setAttribute('aria-expanded', isOpen);
            }

            announceChange(isOpen ? 'Accessibility panel opened' : 'Accessibility panel closed');
        }
    }

    // Initialize theme controller
    function init() {
        const prefs = loadPreferences();

        // Check for system dark mode preference
        if (prefs.theme === 'light' && window.matchMedia) {
            const prefersDark = window.matchMedia('(prefers-color-scheme: dark)');
            if (prefersDark.matches) {
                prefs.theme = 'dark';
            }
            // Listen for system theme changes
            prefersDark.addEventListener('change', (e) => {
                if (!localStorage.getItem(STORAGE_KEY)) {
                    applyTheme(e.matches ? 'dark' : 'light');
                }
            });
        }

        // Check for reduced motion preference
        if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            prefs.reducedMotion = true;
        }

        // Apply initial preferences
        applyTheme(prefs.theme);
        applyColorblindMode(prefs.colorblind);
        applyFontSize(prefs.fontSize);

        // Set up event listeners when DOM is ready
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', setupEventListeners);
        } else {
            setupEventListeners();
        }
    }

    // Set up click handlers for theme controls
    function setupEventListeners() {
        // Theme buttons
        document.querySelectorAll('[data-theme-btn]').forEach(btn => {
            btn.addEventListener('click', () => {
                const theme = btn.getAttribute('data-theme-btn');
                const prefs = loadPreferences();
                prefs.theme = theme;
                savePreferences(prefs);
                applyTheme(theme);
                announceChange(`Theme changed to ${theme}`);
            });
        });

        // Colorblind mode buttons
        document.querySelectorAll('[data-colorblind-btn]').forEach(btn => {
            btn.addEventListener('click', () => {
                const mode = btn.getAttribute('data-colorblind-btn');
                const prefs = loadPreferences();
                prefs.colorblind = mode;
                savePreferences(prefs);
                applyColorblindMode(mode);
                const modeName = mode === 'none' ? 'standard colours' : `${mode} mode`;
                announceChange(`Colour mode changed to ${modeName}`);
            });
        });

        // Font size buttons
        document.querySelectorAll('[data-fontsize-btn]').forEach(btn => {
            btn.addEventListener('click', () => {
                const size = btn.getAttribute('data-fontsize-btn');
                const prefs = loadPreferences();
                prefs.fontSize = size;
                savePreferences(prefs);
                applyFontSize(size);
                announceChange(`Font size changed to ${size}`);
            });
        });

        // Sidebar toggle
        document.querySelectorAll('.bytes-theme-toggle').forEach(btn => {
            btn.addEventListener('click', toggleSidebar);
        });

        // Keyboard navigation for button groups
        document.querySelectorAll('.theme-btn-group, .bytes-theme-options').forEach(group => {
            group.addEventListener('keydown', (e) => {
                const buttons = Array.from(group.querySelectorAll('button'));
                const currentIndex = buttons.indexOf(document.activeElement);

                if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
                    e.preventDefault();
                    const nextIndex = (currentIndex + 1) % buttons.length;
                    buttons[nextIndex].focus();
                } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
                    e.preventDefault();
                    const prevIndex = (currentIndex - 1 + buttons.length) % buttons.length;
                    buttons[prevIndex].focus();
                }
            });
        });

        // Close sidebar with Escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                const sidebar = document.querySelector('.bytes-theme-sidebar.open');
                if (sidebar) {
                    toggleSidebar();
                    sidebar.querySelector('.bytes-theme-toggle').focus();
                }
            }
        });

        // Restore sidebar state
        const prefs = loadPreferences();
        if (prefs.sidebarOpen) {
            const sidebar = document.querySelector('.bytes-theme-sidebar');
            if (sidebar) {
                sidebar.classList.add('open');
                const toggle = sidebar.querySelector('.bytes-theme-toggle');
                if (toggle) {
                    toggle.setAttribute('aria-expanded', 'true');
                }
            }
        }
    }

    // Announce changes to screen readers
    function announceChange(message) {
        let announcer = document.getElementById('bytes-announcer');
        if (!announcer) {
            announcer = document.createElement('div');
            announcer.id = 'bytes-announcer';
            announcer.setAttribute('role', 'status');
            announcer.setAttribute('aria-live', 'polite');
            announcer.setAttribute('aria-atomic', 'true');
            announcer.className = 'sr-only';
            document.body.appendChild(announcer);
        }
        announcer.textContent = message;

        // Clear after announcement
        setTimeout(() => {
            announcer.textContent = '';
        }, 1000);
    }

    // Generate sidebar HTML
    window.BytesTheme = {
        init: init,
        applyTheme: applyTheme,
        applyColorblindMode: applyColorblindMode,
        applyFontSize: applyFontSize,
        loadPreferences: loadPreferences,
        savePreferences: savePreferences,
        toggleSidebar: toggleSidebar,

        // Generate sidebar controls HTML - new collapsible sidebar
        generateSidebar: function() {
            return `
            <aside class="bytes-theme-sidebar" role="complementary" aria-label="Accessibility settings">
                <button type="button" class="bytes-theme-toggle" aria-expanded="false" aria-controls="bytes-theme-panel" aria-label="Open accessibility settings">
                    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M9 18l6-6-6-6"/>
                    </svg>
                </button>
                <div id="bytes-theme-panel" class="bytes-theme-panel">
                    <div class="bytes-theme-panel-header">
                        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <circle cx="12" cy="12" r="3"/>
                            <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/>
                        </svg>
                        <h2>Accessibility</h2>
                    </div>
                    <div class="bytes-theme-panel-content">
                        <div class="bytes-theme-section">
                            <h3 class="bytes-theme-section-title">Theme</h3>
                            <div class="bytes-theme-options" role="group" aria-label="Theme selection">
                                <button type="button" class="bytes-theme-option" data-theme-btn="light" aria-pressed="false">
                                    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                        <circle cx="12" cy="12" r="5"/>
                                        <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/>
                                    </svg>
                                    Light
                                </button>
                                <button type="button" class="bytes-theme-option" data-theme-btn="dark" aria-pressed="false">
                                    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                        <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
                                    </svg>
                                    Dark
                                </button>
                                <button type="button" class="bytes-theme-option" data-theme-btn="high-contrast" aria-pressed="false">
                                    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                        <circle cx="12" cy="12" r="10"/>
                                        <path d="M12 2v20M12 2a10 10 0 0 1 0 20"/>
                                    </svg>
                                    High Contrast
                                </button>
                            </div>
                        </div>

                        <div class="bytes-theme-section">
                            <h3 class="bytes-theme-section-title">Colour Vision</h3>
                            <div class="bytes-theme-options" role="group" aria-label="Colour blind mode selection">
                                <button type="button" class="bytes-theme-option" data-colorblind-btn="none" aria-pressed="true">
                                    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                                        <circle cx="12" cy="12" r="3"/>
                                    </svg>
                                    Standard
                                </button>
                                <button type="button" class="bytes-theme-option" data-colorblind-btn="deuteranopia" aria-pressed="false">
                                    Deuteranopia
                                </button>
                                <button type="button" class="bytes-theme-option" data-colorblind-btn="protanopia" aria-pressed="false">
                                    Protanopia
                                </button>
                                <button type="button" class="bytes-theme-option" data-colorblind-btn="tritanopia" aria-pressed="false">
                                    Tritanopia
                                </button>
                            </div>
                        </div>

                        <div class="bytes-theme-section">
                            <h3 class="bytes-theme-section-title">Text Size</h3>
                            <div class="bytes-theme-options font-size-row" role="group" aria-label="Font size selection">
                                <button type="button" class="bytes-theme-option" data-fontsize-btn="small" aria-pressed="false">A-</button>
                                <button type="button" class="bytes-theme-option" data-fontsize-btn="normal" aria-pressed="true">A</button>
                                <button type="button" class="bytes-theme-option" data-fontsize-btn="large" aria-pressed="false">A+</button>
                                <button type="button" class="bytes-theme-option" data-fontsize-btn="x-large" aria-pressed="false">A++</button>
                            </div>
                        </div>
                    </div>
                </div>
            </aside>`;
        },

        // Legacy: Generate inline controls HTML (deprecated, kept for backwards compatibility)
        generateControls: function() {
            return `
            <div class="theme-controls" role="region" aria-label="Accessibility settings">
                <fieldset>
                    <legend>Theme</legend>
                    <div class="theme-btn-group" role="group" aria-label="Theme selection">
                        <button type="button" class="theme-btn" data-theme-btn="light" aria-pressed="false">
                            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <circle cx="12" cy="12" r="5"/>
                                <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/>
                            </svg>
                            Light
                        </button>
                        <button type="button" class="theme-btn" data-theme-btn="dark" aria-pressed="false">
                            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
                            </svg>
                            Dark
                        </button>
                        <button type="button" class="theme-btn" data-theme-btn="high-contrast" aria-pressed="false">
                            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <circle cx="12" cy="12" r="10"/>
                                <path d="M12 2v20M12 2a10 10 0 0 1 0 20"/>
                            </svg>
                            High Contrast
                        </button>
                    </div>
                </fieldset>

                <fieldset>
                    <legend>Colour Vision</legend>
                    <div class="theme-btn-group" role="group" aria-label="Colour blind mode selection">
                        <button type="button" class="theme-btn" data-colorblind-btn="none" aria-pressed="true">
                            Standard
                        </button>
                        <button type="button" class="theme-btn" data-colorblind-btn="deuteranopia" aria-pressed="false">
                            Deuteranopia
                        </button>
                        <button type="button" class="theme-btn" data-colorblind-btn="protanopia" aria-pressed="false">
                            Protanopia
                        </button>
                        <button type="button" class="theme-btn" data-colorblind-btn="tritanopia" aria-pressed="false">
                            Tritanopia
                        </button>
                    </div>
                </fieldset>

                <fieldset>
                    <legend>Text Size</legend>
                    <div class="theme-btn-group" role="group" aria-label="Font size selection">
                        <button type="button" class="theme-btn" data-fontsize-btn="small" aria-pressed="false">
                            A-
                        </button>
                        <button type="button" class="theme-btn" data-fontsize-btn="normal" aria-pressed="true">
                            A
                        </button>
                        <button type="button" class="theme-btn" data-fontsize-btn="large" aria-pressed="false">
                            A+
                        </button>
                        <button type="button" class="theme-btn" data-fontsize-btn="x-large" aria-pressed="false">
                            A++
                        </button>
                    </div>
                </fieldset>
            </div>`;
        }
    };

    // Auto-initialize
    init();
})();
