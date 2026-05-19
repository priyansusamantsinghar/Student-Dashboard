export const G = `
  @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600;700&family=Space+Grotesk:wght@400;500;600;700&display=swap');
  
  * {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }
  
  /* Defaults to light theme variables */
  :root {
    --bg-app: #f8fafc;
    --text-app: #0f172a;
    --bg-card: rgba(255, 255, 255, 0.85);
    --border-card: rgba(0, 0, 0, 0.05);
    --bg-inp: rgba(255, 255, 255, 0.9);
    --border-inp: rgba(0, 0, 0, 0.08);
    --text-placeholder: #94a3b8;
    --text-lbl: #64748b;
    --bg-aside: #ffffff;
    --border-aside: rgba(0, 0, 0, 0.08);
    --text-aside: #64748b;
    --text-aside-name: #0f172a;
    --border-divider: rgba(0, 0, 0, 0.08);
    --scroll-track: #f1f5f9;
    --scroll-thumb: #cbd5e1;
    --scroll-thumb-hover: #94a3b8;
    --badge-bg: rgba(0, 0, 0, 0.03);
    --tag-bg: rgba(0, 0, 0, 0.02);
    --tag-border: rgba(0, 0, 0, 0.04);
    --drop-border: rgba(0, 0, 0, 0.1);
    --drop-bg: rgba(0, 0, 0, 0.005);
    --csel-arrow: #64748b;
    --student-item-bg: #f8fafc;
    --student-item-border: rgba(0, 0, 0, 0.04);
    --sub-desc-bg: #f8fafc;
    --sub-desc-border: rgba(0, 0, 0, 0.04);
    --sub-desc-text: #475569;
    --course-card-bg: #ffffff;
    --sidebar-category: #94a3b8;
    --brand-border: rgba(0, 0, 0, 0.08);
    --brand-bg: #ffffff;
    --brand-glow: radial-gradient(circle,rgba(99, 102, 241, 0.05),transparent 70%);
  }
  
  /* Dark Theme Mode */
  [data-theme="dark"] {
    --bg-app: #0d0d12;
    --text-app: #f0f0f5;
    --bg-card: rgba(22, 22, 34, 0.65);
    --border-card: rgba(255, 255, 255, 0.05);
    --bg-inp: rgba(20, 20, 30, 0.85);
    --border-inp: rgba(255, 255, 255, 0.05);
    --text-placeholder: #4a4a6a;
    --text-lbl: #626284;
    --bg-aside: #0d0d12;
    --border-aside: rgba(255, 255, 255, 0.05);
    --text-aside: #8f92a1;
    --text-aside-name: #f0f0f5;
    --border-divider: rgba(255, 255, 255, 0.05);
    --scroll-track: #0d0d12;
    --scroll-thumb: #27273a;
    --scroll-thumb-hover: #3b3b54;
    --badge-bg: rgba(255, 255, 255, 0.05);
    --tag-bg: rgba(255, 255, 255, 0.02);
    --tag-border: rgba(255, 255, 255, 0.05);
    --drop-border: rgba(255, 255, 255, 0.08);
    --drop-bg: rgba(255, 255, 255, 0.01);
    --csel-arrow: #626284;
    --student-item-bg: #111118;
    --student-item-border: #18182a;
    --sub-desc-bg: #0d0d12;
    --sub-desc-border: rgba(255, 255, 255, 0.05);
    --sub-desc-text: #8c8ca8;
    --course-card-bg: rgba(22, 22, 34, 0.65);
    --sidebar-category: #4b5563;
    --brand-border: #22223a;
    --brand-bg: #16161e;
    --brand-glow: radial-gradient(circle,#6366f112,transparent 70%);
  }
  
  /* Mixed Theme Mode (Ultra-Stylish Hybrid: Deep Violet Night Sidebar & Lavendar Glassmorphic Content Workspace) */
  [data-theme="mix"] {
    /* Main Panel (Lavender & Slate Soft Glow Background) */
    --bg-app: linear-gradient(135deg, #f5f3ff 0%, #fcfbfe 50%, #eff6ff 100%);
    --text-app: #1e1b4b; /* Deep high-contrast violet */
    --bg-card: rgba(255, 255, 255, 0.72); /* Enhanced translucent glass */
    --border-card: rgba(255, 255, 255, 0.6); /* 3D light-edge effect */
    --bg-inp: rgba(255, 255, 255, 0.75);
    --border-inp: rgba(99, 102, 241, 0.12);
    --text-placeholder: #a5b4fc;
    --text-lbl: #6366f1;
    --scroll-track: #f5f3ff;
    --scroll-thumb: #c7d2fe;
    --scroll-thumb-hover: #818cf8;
    --badge-bg: rgba(99, 102, 241, 0.06);
    --tag-bg: rgba(255, 255, 255, 0.6);
    --tag-border: rgba(99, 102, 241, 0.06);
    --drop-border: rgba(99, 102, 241, 0.2);
    --drop-bg: rgba(255, 255, 255, 0.4);
    --csel-arrow: #6366f1;
    --student-item-bg: rgba(255, 255, 255, 0.55);
    --student-item-border: rgba(99, 102, 241, 0.05);
    --sub-desc-bg: rgba(255, 255, 255, 0.5);
    --sub-desc-border: rgba(99, 102, 241, 0.04);
    --sub-desc-text: #4338ca;
    --course-card-bg: rgba(255, 255, 255, 0.7);

    /* Sidebar (Luxury Dark Night Sky with Indigo-Purple Gradient) */
    --bg-aside: linear-gradient(180deg, #09090f 0%, #110e25 100%);
    --border-aside: rgba(255, 255, 255, 0.05);
    --text-aside: #8f92a1;
    --text-aside-name: #f0f0f5;
    --border-divider: rgba(255, 255, 255, 0.05);
    --sidebar-category: #6366f1; /* Purple category title */
    --brand-border: rgba(255, 255, 255, 0.06);
    --brand-bg: rgba(255, 255, 255, 0.02);
    --brand-glow: radial-gradient(circle,rgba(139, 92, 246, 0.12),transparent 70%);
  }
  
  body {
    background: var(--bg-app);
    color: var(--text-app);
    font-family: 'DM Sans', sans-serif;
    -webkit-font-smoothing: antialiased;
    transition: background 0.4s ease, color 0.3s ease;
    min-height: 100vh;
  }
  
  ::-webkit-scrollbar {
    width: 6px;
    height: 6px;
  }
  ::-webkit-scrollbar-track {
    background: var(--scroll-track);
  }
  ::-webkit-scrollbar-thumb {
    background: var(--scroll-thumb);
    border-radius: 10px;
  }
  ::-webkit-scrollbar-thumb:hover {
    background: var(--scroll-thumb-hover);
  }
  
  input, textarea, select {
    outline: none;
    font-family: inherit;
  }
  
  button {
    cursor: pointer;
    font-family: inherit;
    transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
  }
  
  @keyframes fadeUp {
    from {
      opacity: 0;
      transform: translateY(20px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
  
  @keyframes fadeIn {
    from { opacity: 0; }
    to { opacity: 1; }
  }
  
  @keyframes spin {
    to { transform: rotate(360deg); }
  }
  
  .fade-up {
    animation: fadeUp 0.5s cubic-bezier(0.16, 1, 0.3, 1) both;
  }
  
  .fade-in {
    animation: fadeIn 0.3s cubic-bezier(0.16, 1, 0.3, 1) both;
  }
  
  .card {
    background: var(--bg-card);
    backdrop-filter: blur(20px);
    -webkit-backdrop-filter: blur(20px);
    border: 1px solid var(--border-card);
    border-radius: 16px;
    box-shadow: 0 10px 30px -10px rgba(99, 102, 241, 0.05);
    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  }
  
  .card:hover {
    border-color: #6366f1;
    box-shadow: 0 20px 40px -5px rgba(99, 102, 241, 0.12), 0 0 25px -5px rgba(99, 102, 241, 0.08);
    transform: translateY(-4px) scale(1.005);
  }

  /* Reliable Gradient Text Helpers (Bypasses React prefix bugs) */
  .gt-brand {
    background: linear-gradient(135deg, #4f46e5, #8b5cf6);
    -webkit-background-clip: text !important;
    -webkit-text-fill-color: transparent !important;
    background-clip: text !important;
    color: transparent !important;
    display: inline-block;
  }
  .gt-text-dark {
    background: linear-gradient(135deg, #ffffff, #a5b4fc);
    -webkit-background-clip: text !important;
    -webkit-text-fill-color: transparent !important;
    background-clip: text !important;
    color: transparent !important;
    display: inline-block;
  }
  .gt-text-light {
    background: linear-gradient(135deg, #1e1b4b, #4f46e5);
    -webkit-background-clip: text !important;
    -webkit-text-fill-color: transparent !important;
    background-clip: text !important;
    color: transparent !important;
    display: inline-block;
  }
  .gt-logo {
    background: linear-gradient(135deg, #a5b4fc, #c4b5fd);
    -webkit-background-clip: text !important;
    -webkit-text-fill-color: transparent !important;
    background-clip: text !important;
    color: transparent !important;
    display: inline-block;
  }
  
  .btn-p {
    background: linear-gradient(135deg, #6366f1, #8b5cf6);
    color: #fff;
    border: none;
    border-radius: 10px;
    padding: 10px 22px;
    font-weight: 600;
    font-size: 14px;
    box-shadow: 0 4px 15px rgba(99, 102, 241, 0.2);
    position: relative;
    overflow: hidden;
  }
  
  .btn-p::after {
    content: '';
    position: absolute;
    top: 0; left: -100%;
    width: 100%; height: 100%;
    background: linear-gradient(90deg, transparent, rgba(255,255,255,0.15), transparent);
    transition: all 0.5s;
  }
  
  .btn-p:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 25px rgba(99, 102, 241, 0.35);
  }
  
  .btn-p:hover::after {
    left: 100%;
  }
  
  .btn-p:active {
    transform: translateY(0);
  }
  
  .btn-p:disabled {
    opacity: 0.5;
    cursor: not-allowed;
    transform: none;
    box-shadow: none;
  }
  
  .btn-g {
    background: rgba(0, 0, 0, 0.02);
    color: var(--text-aside);
    border: 1.5px solid var(--border-inp);
    border-radius: 10px;
    padding: 9px 20px;
    font-weight: 500;
    font-size: 14px;
    backdrop-filter: blur(4px);
    -webkit-backdrop-filter: blur(4px);
  }
  
  .btn-g:hover {
    border-color: #6366f1;
    color: #4f46e5;
    background: rgba(99, 102, 241, 0.04);
    transform: translateY(-1px);
  }
  
  .btn-g:active {
    transform: translateY(0);
  }
  
  .inp {
    width: 100%;
    background: var(--bg-inp);
    border: 1.5px solid var(--border-inp);
    border-radius: 10px;
    padding: 11px 14px;
    color: var(--text-app);
    font-size: 14px;
    box-shadow: inset 0 2px 4px rgba(0,0,0,0.02);
    transition: all 0.25s ease;
  }
  
  .inp:focus {
    border-color: #6366f1;
    background: var(--bg-card);
    box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.15), inset 0 2px 4px rgba(0,0,0,0.02);
  }
  
  .inp::placeholder {
    color: var(--text-placeholder);
  }
  
  select.inp {
    appearance: none;
    -webkit-appearance: none;
    cursor: pointer;
  }
  
  .badge {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    padding: 4px 12px;
    border-radius: 20px;
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 0.03em;
    text-transform: uppercase;
  }
  
  .tag {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    padding: 4px 10px;
    border-radius: 8px;
    font-size: 11px;
    font-weight: 600;
    background: var(--tag-bg);
    color: var(--text-aside);
    border: 1px solid var(--tag-border);
  }
  
  /* Sidebar Links */
  .sl {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 12px 16px;
    border-radius: 12px;
    color: var(--text-aside);
    font-size: 14px;
    font-weight: 500;
    cursor: pointer;
    transition: all 0.2s ease;
    user-select: none;
    border: 1px solid transparent;
  }
  
  .sl:hover {
    background: rgba(255, 255, 255, 0.03);
    color: var(--text-aside-name);
    transform: translateX(4px);
  }
  
  .sl.act {
    background: linear-gradient(90deg, rgba(99, 102, 241, 0.15), rgba(139, 92, 246, 0.02));
    color: #a5b4fc;
    border-left: 3px solid #6366f1;
    border-color: rgba(99, 102, 241, 0.1) rgba(99, 102, 241, 0.05) rgba(99, 102, 241, 0.05) #6366f1;
    padding-left: 13px;
    font-weight: 600;
  }
  
  .prog {
    height: 6px;
    background: rgba(0, 0, 0, 0.05);
    border-radius: 4px;
    overflow: hidden;
  }
  
  .prog-f {
    height: 100%;
    border-radius: 4px;
    transition: width 0.8s cubic-bezier(0.16, 1, 0.3, 1);
  }
  
  .tab {
    padding: 10px 22px;
    border-radius: 8px;
    font-size: 14px;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
    border: 1px solid transparent;
    background: transparent;
    color: var(--text-aside);
  }
  
  .tab:hover {
    color: #4f46e5;
  }
  
  .tab.act {
    background: linear-gradient(135deg, #6366f1, #8b5cf6);
    color: #fff;
    box-shadow: 0 4px 12px rgba(99, 102, 241, 0.2);
  }
  
  .drop {
    border: 2px dashed var(--drop-border);
    border-radius: 12px;
    padding: 28px;
    text-align: center;
    cursor: pointer;
    transition: all 0.25s cubic-bezier(0.4, 0, 0.2, 1);
    background: var(--drop-bg);
  }
  
  .drop:hover, .drop.drag {
    border-color: #6366f1;
    background: rgba(99, 102, 241, 0.03);
    transform: scale(1.01);
  }
  
  .csel {
    position: relative;
  }
  
  .csel::after {
    content: "▾";
    position: absolute;
    right: 15px;
    top: 50%;
    transform: translateY(-55%);
    color: var(--csel-arrow);
    pointer-events: none;
    font-size: 14px;
    transition: all 0.2s;
  }
  
  .csel:hover::after {
    color: #6366f1;
  }
  
  .lbl {
    font-size: 11px;
    color: var(--text-lbl);
    font-weight: 700;
    display: block;
    margin-bottom: 8px;
    letter-spacing: 0.08em;
    text-transform: uppercase;
  }

  /* ==========================================================================
     Responsive Utility & Layout Classes
     ========================================================================== */

  .container-padding {
    padding: 32px 36px;
  }
  @media (max-width: 1024px) {
    .container-padding {
      padding: 24px 20px;
    }
  }
  @media (max-width: 640px) {
    .container-padding {
      padding: 20px 16px;
    }
  }

  /* Responsive Grid systems */
  .grid-stats {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 14px;
  }
  @media (max-width: 1024px) {
    .grid-stats {
      grid-template-columns: repeat(2, 1fr);
    }
  }
  @media (max-width: 520px) {
    .grid-stats {
      grid-template-columns: 1fr;
    }
  }

  .grid-dashboard-split {
    display: grid;
    grid-template-columns: 2fr 1fr;
    gap: 18px;
  }
  @media (max-width: 900px) {
    .grid-dashboard-split {
      grid-template-columns: 1fr;
      gap: 16px;
    }
  }

  .grid-admin-split {
    display: grid;
    grid-template-columns: 1fr 1.7fr;
    gap: 20px;
  }
  @media (max-width: 900px) {
    .grid-admin-split {
      grid-template-columns: 1fr;
      gap: 18px;
    }
  }

  .grid-courses {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 18px;
  }
  @media (max-width: 768px) {
    .grid-courses {
      grid-template-columns: 1fr;
      gap: 14px;
    }
  }

  .grid-admin-stats {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 10px;
  }
  @media (max-width: 480px) {
    .grid-admin-stats {
      grid-template-columns: 1fr;
      gap: 8px;
    }
  }

  /* Responsive Assignment Cards */
  .assignment-card {
    padding: 18px;
    display: flex;
    align-items: flex-start;
    gap: 16px;
  }
  @media (max-width: 600px) {
    .assignment-card {
      flex-direction: column;
      align-items: stretch;
      gap: 12px;
    }
  }

  .assignment-right {
    text-align: right;
    flex-shrink: 0;
    min-width: 110px;
  }
  @media (max-width: 600px) {
    .assignment-right {
      text-align: left;
      border-top: 1px solid var(--border-divider);
      padding-top: 10px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      min-width: 0;
    }
  }

  /* Responsive Grading Panel */
  .admin-grade-row {
    display: flex;
    gap: 8px;
    align-items: flex-end;
  }
  @media (max-width: 600px) {
    .admin-grade-row {
      flex-direction: column;
      align-items: stretch;
      gap: 10px;
    }
    .admin-grade-row > div {
      width: 100% !important;
    }
    .admin-grade-row > button {
      width: 100%;
    }
  }

  /* Theme button label hiding on mobile */
  @media (max-width: 500px) {
    .theme-btn-text {
      display: none;
    }
  }

  /* Shell Layout & Drawer styling */
  .shell-layout {
    display: flex;
    min-height: 100vh;
    position: relative;
  }

  .shell-sidebar {
    width: 220px;
    background: var(--bg-aside);
    border-right: 1px solid var(--border-aside);
    display: flex;
    flex-direction: column;
    position: sticky;
    top: 0;
    height: 100vh;
    flex-shrink: 0;
    transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1), background-color 0.3s ease, border-color 0.3s ease;
    z-index: 100;
  }

  .shell-main {
    flex: 1;
    min-width: 0; /* Prevents layout breakouts */
    overflow-y: auto;
    background: var(--bg-app);
    transition: background-color 0.3s ease;
  }

  /* Responsive Sidebar overrides */
  @media (max-width: 768px) {
    .shell-sidebar {
      position: fixed;
      left: 0;
      top: 0;
      height: 100vh;
      transform: translateX(-100%);
      box-shadow: 0 0 30px rgba(0, 0, 0, 0.15);
    }
    
    .shell-sidebar.open {
      transform: translateX(0);
    }
    
    .mobile-header {
      display: flex !important;
    }
    
    .mobile-overlay.open {
      display: block !important;
    }
  }

  /* Mobile Top Navbar styling */
  .mobile-header {
    display: none;
    align-items: center;
    justify-content: space-between;
    padding: 12px 16px;
    background: var(--bg-aside);
    border-bottom: 1px solid var(--border-divider);
    position: sticky;
    top: 0;
    z-index: 90;
    backdrop-filter: blur(20px);
    -webkit-backdrop-filter: blur(20px);
    transition: background-color 0.3s ease, border-color 0.3s ease;
  }

  .mobile-overlay {
    display: none;
    position: fixed;
    inset: 0;
    background: rgba(15, 23, 42, 0.4);
    backdrop-filter: blur(4px);
    -webkit-backdrop-filter: blur(4px);
    z-index: 95;
    animation: fadeIn 0.2s ease-out;
  }

  .burger-btn {
    background: var(--badge-bg);
    border: 1px solid var(--border-card);
    color: var(--text-app);
    font-size: 18px;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 8px 10px;
    border-radius: 8px;
    cursor: pointer;
    transition: all 0.2s;
  }

  .burger-btn:hover {
    background: var(--tag-bg);
    border-color: var(--border-inp);
  }

  .mobile-brand-container {
    display: flex;
    align-items: center;
    gap: 8px;
  }

  .mobile-brand-text {
    font-family: 'Space Grotesk', sans-serif;
    font-weight: 700;
    font-size: 16px;
  }
`;
