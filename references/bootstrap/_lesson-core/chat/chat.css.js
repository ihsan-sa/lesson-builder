// All CSS for lessons: theme vars, layout, chat panel, bubbles, threads,
// context menu, collapsible blocks, etc. Injected via <style>{STYLES}</style>
// from the lesson file, both during KaTeX loading and in the main tree.
//
// This is the lessons' original stylesheet, plus only those newer rules whose
// selectors it has no rule for: a block is refused if ANY class in its selector
// is already styled above, so nothing appended can override the original look.
// Four deliberate deviations, each explained where it sits: the two rules for
// links under the theme blocks; .eq-block { position: relative } at the
// forward-ported seam, which anchors the Explain rail and paints nothing;
// .eq-label's top and background, which move the equation caption inside the
// panel because the classic panel is a scroll container and would clip it; and
// .thread-panel:focus-within, a state rule on a class styled above that paints
// only while a thread's input has focus. Everything else appended is verbatim.
//
// 39 of the 41 lessons predate LessonShell and have none of its markup, so a
// sheet written around the shell restyles them into a layout they were never
// built for. That sheet is chat/shell.css.js and LessonShell injects it; the
// two lessons that render inside the shell get it over this one. Nothing here
// is shell-specific, and no lesson had to be edited to tell them apart.
//
// Every var(--x) used here is declared in both theme blocks below; tests/
// css-vars-defined checks that, because the forward-ported rules arrived
// referencing tokens this sheet never defined and painted with unset values.
export const STYLES = `
@import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@400;500;600;700&family=IBM+Plex+Mono:wght@400;500&display=swap');

:root, .theme-dark {
  --bg-main: #0a0c10;
  --bg-panel: #0d0f14;
  --bg-card: #111318;
  --bg-eq: #13151c;
  --accent: #c8a45a;
  --border: #1e2028;
  --text-primary: #e4e4e8;
  --text-secondary: #b0b4c4;
  --text-dim: #6b7084;
  --text-muted: #9498ac;
  --chat-user-bg: #1c2333;
  --chat-user-text: #c0c8e0;
  --chat-input-text: #c0c8e0;
  --chat-placeholder: #3a3e52;
  --chat-chip-bg: #1a1c24;
  --chat-chip-border: rgba(200, 164, 90, 0.2);
  --chat-katex: #e8d89c;
  --chat-badge-text: #0a0c10;
  --chat-toggle-active-bg: #1a1c24;
  --chat-sent-dim: rgba(200, 164, 90, 0.53);
  --chat-sent-dim-bg: rgba(26, 28, 36, 0.53);
  --chat-stop-contrast: #0a0c10;
  --chat-stop-color: #e06c75;
  --ctx-hover-outline: rgba(200, 164, 90, 0.4);
  --ctx-hover-bg: rgba(200, 164, 90, 0.04);
  --ctx-flash-bg: rgba(200, 164, 90, 0.13);
  /* Tokens the forward-ported rules at the foot of this sheet ask for, mapped
     onto this sheet's palette so they follow the theme. Both theme blocks must
     declare them: an alias resolves where it is declared, so declaring these
     only in :root would hand .theme-light the dark values. */
  --ink: var(--text-primary);
  --ink-2: var(--text-secondary);
  --ink-3: var(--text-muted);
  --ink-4: var(--text-dim);
  --canvas: var(--bg-main);
  --surface: var(--bg-panel);
  --surface-2: var(--bg-card);
  --danger: var(--chat-stop-color);
  --accent-hover: #d8b877;
  /* A 1px halo just outside an accent border. The newer sheet freezes it as a
     pale tint of its terracotta accent, which would vanish on this sheet's dark
     theme, so it maps onto the one softened-accent line colour both themes
     already declare. */
  --accent-soft: var(--ctx-hover-outline);
  --font-mono: 'IBM Plex Mono', monospace;
  --ease: cubic-bezier(0.2, 0, 0, 1);
  --t-micro: 150ms;
}
.theme-light {
  --bg-main: #f5f5f7;
  --bg-panel: #eaeaee;
  --bg-card: #ffffff;
  --bg-eq: #f0efe8;
  --accent: #9a7b2e;
  --border: #d0d0d0;
  --text-primary: #1a1a1a;
  --text-secondary: #333;
  --text-dim: #777;
  --text-muted: #555;
  --chat-user-bg: #d6dce8;
  --chat-user-text: #1a1a2e;
  --chat-input-text: #1a1a1a;
  --chat-placeholder: #999;
  --chat-chip-bg: #e0ddd4;
  --chat-chip-border: rgba(154, 123, 46, 0.25);
  --chat-katex: #6b5a1e;
  --chat-badge-text: #ffffff;
  --chat-toggle-active-bg: #e0ddd4;
  --chat-sent-dim: rgba(154, 123, 46, 0.5);
  --chat-sent-dim-bg: rgba(220, 218, 210, 0.6);
  --chat-stop-contrast: #ffffff;
  --chat-stop-color: #c0392b;
  --ctx-hover-outline: rgba(154, 123, 46, 0.3);
  --ctx-hover-bg: rgba(154, 123, 46, 0.04);
  --ctx-flash-bg: rgba(154, 123, 46, 0.13);
  /* Tokens the forward-ported rules at the foot of this sheet ask for, mapped
     onto this sheet's palette so they follow the theme. Both theme blocks must
     declare them: an alias resolves where it is declared, so declaring these
     only in :root would hand .theme-light the dark values. */
  --ink: var(--text-primary);
  --ink-2: var(--text-secondary);
  --ink-3: var(--text-muted);
  --ink-4: var(--text-dim);
  --canvas: var(--bg-main);
  --surface: var(--bg-panel);
  --surface-2: var(--bg-card);
  --danger: var(--chat-stop-color);
  --accent-hover: #7d6325;
  --accent-soft: var(--ctx-hover-outline);
  --font-mono: 'IBM Plex Mono', monospace;
  --ease: cubic-bezier(0.2, 0, 0, 1);
  --t-micro: 150ms;
}

/* Every link: the colour of the text it sits in, with a thin grey underline.
   With no rule here a link in a lesson was the browser's own blue. A link that
   is a button (.chat-download-chip) sets its own colour and no underline. */
a { color: inherit; text-decoration-color: var(--text-dim); text-decoration-thickness: 1px; text-underline-offset: 3px; }
a:hover { text-decoration-color: currentColor; }

.header { padding: 20px 24px 12px; display: flex; align-items: center; gap: 12px; border-bottom: 1px solid var(--border); background: var(--bg-panel); }
.header > div { flex: 1; min-width: 0; }
.header h1 { margin: 0 0 2px; font-size: 17px; font-weight: 700; color: var(--accent); letter-spacing: 0.08em; text-transform: uppercase; font-family: 'IBM Plex Mono', monospace; }
.header p { margin: 0; font-size: 14px; color: var(--text-dim); }
.theme-toggle-btn { flex-shrink: 0; padding: 6px 14px; border: 1px solid var(--border); border-radius: 4px; background: var(--bg-card); color: var(--text-dim); font-size: 11px; font-family: 'IBM Plex Mono', monospace; font-weight: 500; cursor: pointer; transition: all 0.15s; letter-spacing: 0.05em; text-transform: uppercase; }
.theme-toggle-btn:hover { color: var(--accent); border-color: var(--accent); }

.tab-bar { display: flex; overflow-x: auto; background: var(--bg-panel); border-bottom: 1px solid var(--border); scrollbar-width: none; }
.tab-bar::-webkit-scrollbar { display: none; }
.tab-btn { flex-shrink: 0; padding: 10px 16px; background: none; border: none; border-bottom: 2px solid transparent; color: var(--text-dim); font-size: 14px; font-family: 'IBM Plex Mono', monospace; font-weight: 500; cursor: pointer; white-space: nowrap; transition: all 0.15s; }
.tab-btn:hover { color: var(--text-muted); background: var(--bg-card); }
.tab-btn.active { color: var(--accent); border-bottom-color: var(--accent); background: var(--bg-card); }

.lesson-body { padding: 24px; max-width: 920px; }
.section { margin-bottom: 28px; }
.section-title { font-size: 18px; font-weight: 700; color: var(--text-primary); margin: 0 0 12px; padding-bottom: 6px; border-bottom: 1px solid var(--border); }
.para { font-size: 16px; line-height: 1.65; color: var(--text-secondary); margin: 0 0 10px; }
.para b { color: var(--text-primary); font-weight: 600; }
.para i { color: var(--text-muted); }

.ctrl-btn { padding: 6px 16px; border-radius: 4px; border: 1px solid var(--border); background: var(--bg-main); color: var(--text-primary); font-family: 'IBM Plex Mono', monospace; font-size: 12px; cursor: pointer; transition: background 0.15s; }
.ctrl-btn:hover { background: var(--accent); color: var(--bg-main); }

.eq-block { margin: 12px 0; padding: 14px 18px; background: var(--bg-eq); border-left: 3px solid var(--accent); border-radius: 0 6px 6px 0; overflow-x: auto; }
.eq-block .katex { font-size: 1.15em; }
.eq-block .katex-html { color: var(--chat-katex); }
.katex-mathml { position: absolute !important; clip: rect(1px,1px,1px,1px) !important; clip-path: inset(50%) !important; height: 1px !important; width: 1px !important; overflow: hidden !important; white-space: nowrap !important; }
.eq-inline .katex { font-size: 1.0em; }
.eq-inline .katex-html { color: var(--chat-katex); }

.key-concept { margin: 10px 0; padding: 12px 14px; background: var(--bg-card); border: 1px solid var(--border); border-radius: 6px; }
.kc-label { display: block; font-family: 'IBM Plex Mono', monospace; font-size: 14px; font-weight: 600; color: var(--accent); margin-bottom: 4px; }
.kc-body { font-size: 15px; line-height: 1.6; color: var(--text-muted); }
.hw-tested { border-left: 3px solid #5cb85c !important; box-shadow: inset 4px 0 0 -1px rgba(92,184,92,0.15); }
.hw-tested .kc-label::after { content: " [TESTED]"; color: #5cb85c; font-size: 11px; font-weight: 400; }

.formula-sheet-box { margin: 10px 0; padding: 12px 14px; background: rgba(92, 184, 92, 0.07); border: 1px solid rgba(92, 184, 92, 0.30); border-left: 4px solid #5cb85c; border-radius: 6px; }
.fsb-label { display: block; font-family: 'IBM Plex Mono', monospace; font-size: 12px; font-weight: 700; color: #5cb85c; margin-bottom: 6px; letter-spacing: 0.08em; text-transform: uppercase; }
.fsb-body { font-size: 15px; line-height: 1.6; color: var(--text-muted); }
.fsb-body .para, .fsb-body p { color: var(--text-muted); margin: 4px 0; }
.fsb-body .eq-block { margin: 6px 0; }
.theme-light .formula-sheet-box { background: rgba(60, 140, 75, 0.08); border-color: rgba(60, 140, 75, 0.35); border-left-color: #3c8c4b; }
.theme-light .fsb-label { color: #2f7a3a; }

.summary-box { margin: 10px 0; padding: 12px 14px; background: rgba(227, 139, 183, 0.07); border: 1px solid rgba(227, 139, 183, 0.30); border-left: 4px solid #e388b7; border-radius: 6px; }
.sb-label { display: block; font-family: 'IBM Plex Mono', monospace; font-size: 12px; font-weight: 700; color: #e388b7; margin-bottom: 6px; letter-spacing: 0.08em; text-transform: uppercase; }
.sb-body { font-size: 15px; line-height: 1.6; color: var(--text-muted); }
.sb-body .para, .sb-body p { color: var(--text-muted); margin: 4px 0; }
.sb-body .eq-block { margin: 6px 0; }
.theme-light .summary-box { background: rgba(180, 90, 140, 0.08); border-color: rgba(180, 90, 140, 0.35); border-left-color: #b45a8c; }
.theme-light .sb-label { color: #a04a78; }

.info-list { margin: 8px 0; padding-left: 20px; list-style: none; }
.info-list li { position: relative; font-size: 15px; line-height: 2.2; color: var(--text-muted); padding-left: 4px; }
.info-list li::before { content: ">"; position: absolute; left: -16px; color: var(--accent); font-weight: 700; }

.compare-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 12px; margin: 12px 0; }
@media (max-width: 520px) { .compare-grid { grid-template-columns: 1fr; } }

.graph-controls { display: flex; gap: 12px; flex-wrap: wrap; align-items: center; margin-bottom: 10px; padding: 6px 8px; background: var(--bg-card); border: 1px solid var(--border); border-radius: 6px; }
.graph-controls label { display: flex; align-items: center; gap: 8px; flex: 1; min-width: 180px; }
.graph-ctrl-label { font-family: 'IBM Plex Mono', monospace; font-size: 11px; color: var(--accent); font-weight: 500; white-space: nowrap; min-width: 120px; }
.graph-slider { flex: 1; min-width: 100px; height: 4px; accent-color: var(--accent); cursor: pointer; }
.graph-select { background: var(--bg-main); border: 1px solid var(--border); border-radius: 4px; color: var(--text-muted); font-size: 11px; font-family: 'IBM Plex Mono', monospace; padding: 3px 6px; cursor: pointer; }
.graph-select:focus { border-color: var(--accent); outline: none; }
.graph-select option { background: var(--bg-panel); color: var(--text-muted); }

.compare-card { padding: 14px; background: var(--bg-card); border: 1px solid var(--border); border-radius: 6px; }
.compare-card h4 { margin: 0 0 8px; font-size: 16px; font-weight: 700; color: var(--accent); font-family: 'IBM Plex Mono', monospace; }

.data-table { margin: 12px 0; overflow-x: auto; }
.data-table table { width: 100%; border-collapse: collapse; font-size: 15px; }
.data-table th { text-align: left; padding: 8px 12px; background: var(--bg-eq); color: var(--accent); font-family: 'IBM Plex Mono', monospace; font-weight: 600; font-size: 13px; border-bottom: 1px solid var(--border); }
.data-table td { padding: 8px 12px; color: var(--text-secondary); border-bottom: 1px solid var(--border); font-family: 'IBM Plex Mono', monospace; }

.content-area { flex: 1; overflow-y: auto; padding-bottom: 80px; }

/* --- Chatbot --- */
.chat-toggle { position: fixed; bottom: 20px; right: 20px; width: 48px; height: 48px; border-radius: 50%; border: 1px solid var(--border); background: var(--bg-card); color: var(--accent); font-size: 20px; font-weight: 700; cursor: pointer; box-shadow: 0 4px 20px rgba(0,0,0,0.5); transition: all 0.2s; z-index: 1000; display: flex; align-items: center; justify-content: center; font-family: 'IBM Plex Mono', monospace; }
.chat-toggle:hover { background: var(--bg-panel); transform: scale(1.05); }
.chat-toggle-open { background: var(--chat-toggle-active-bg); border-color: var(--chat-chip-border); }
.chat-badge { position: absolute; top: -4px; right: -4px; min-width: 18px; height: 18px; background: var(--accent); color: var(--chat-badge-text); font-size: 10px; font-weight: 700; border-radius: 9px; display: flex; align-items: center; justify-content: center; padding: 0 4px; font-family: 'IBM Plex Mono', monospace; }

.chat-panel { position: fixed; bottom: 12px; right: 12px; width: min(42vw, 720px); height: calc(85vh); max-height: calc(100vh - 80px); background: var(--bg-panel); border: 1px solid var(--border); border-radius: 12px; display: flex; flex-direction: column; z-index: 999; box-shadow: 0 8px 40px rgba(0,0,0,0.6); overflow: hidden; transition: width 0.25s ease, height 0.25s ease, bottom 0.25s ease, left 0.25s ease; }
.chat-panel-expanded { --chat-content-w: 768px; right: 12px; bottom: 12px; top: 12px; height: auto; width: calc(100vw - var(--chat-content-w) - 24px); min-width: 380px; max-width: calc(100vw - 24px); }
@media (max-width: 1100px) { .chat-panel-expanded { width: min(600px, calc(100vw - 40px)); top: auto; height: min(80vh, 700px); } }
@media (max-width: 480px) { .chat-panel { width: calc(100vw - 32px); right: 16px; bottom: 12px; height: 60vh; } .chat-panel-expanded { width: calc(100vw - 16px); right: 8px; bottom: 8px; top: 8px; height: auto; } }

.chat-header { padding: 10px 14px; border-bottom: 1px solid var(--border); background: var(--bg-card); display: flex; align-items: center; gap: 8px; flex-shrink: 0; }
.chat-header-title { font-family: 'IBM Plex Mono', monospace; font-size: 15px; font-weight: 700; color: var(--accent); flex-shrink: 0; }
.chat-header-topic { font-size: 13px; color: var(--text-dim); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; flex: 1; min-width: 0; }
.chat-header-spend { font-size: 11px; color: var(--text-dim); font-family: 'IBM Plex Mono', monospace; opacity: 0.75; margin-left: 6px; }
.chat-model-select { background: var(--bg-main); border: 1px solid var(--border); border-radius: 5px; color: var(--text-muted); font-size: 11px; font-family: 'IBM Plex Mono', monospace; padding: 3px 6px; outline: none; cursor: pointer; flex-shrink: 0; }
.chat-model-select:focus { border-color: var(--chat-chip-border); }
.chat-model-select option { background: var(--bg-panel); color: var(--text-muted); }
.chat-expand-btn { background: none; border: 1px solid var(--border); border-radius: 5px; color: var(--text-dim); font-size: 14px; cursor: pointer; padding: 2px 6px; font-family: 'IBM Plex Mono', monospace; flex-shrink: 0; transition: color 0.15s; line-height: 1; }
.chat-expand-btn:hover { color: var(--accent); border-color: var(--chat-chip-border); }
.chat-kill-btn { padding: 2px 6px; border-radius: 5px; border: 1px solid var(--chat-stop-color); background: none; color: var(--chat-stop-color); font-size: 10px; font-family: 'IBM Plex Mono', monospace; font-weight: 700; cursor: pointer; letter-spacing: 0.05em; flex-shrink: 0; line-height: 1; }
.chat-kill-btn:hover { background: var(--chat-stop-color); color: var(--bg-main); }

.chat-messages { flex: 1; overflow-y: auto; padding: 16px; display: flex; flex-direction: column; gap: 12px; min-height: 0; }
.chat-empty { font-size: 15px; color: var(--text-dim); line-height: 1.6; padding: 24px 8px; text-align: center; }
.chat-msg { display: flex; flex-direction: column; }
.chat-msg-user { align-items: flex-end; }
.chat-msg-assistant { align-items: flex-start; }
.chat-msg-bubble { max-width: 90%; padding: 10px 14px; border-radius: 12px; font-size: 16px; line-height: 1.6; word-wrap: break-word; overflow-wrap: break-word; }
.chat-msg-user .chat-msg-bubble { background: var(--chat-user-bg); color: var(--chat-user-text); border-bottom-right-radius: 4px; white-space: pre-wrap; }
.chat-msg-rendered { background: transparent; color: var(--text-secondary); border: none; padding: 10px 4px; max-width: 100%; }
.chat-msg-rendered strong { color: var(--text-primary); font-weight: 600; }
.chat-msg-rendered .chat-code { background: var(--bg-eq); color: var(--chat-katex); padding: 1px 5px; border-radius: 4px; font-family: 'IBM Plex Mono', monospace; font-size: 0.9em; }
.chat-msg-rendered .chat-pre { background: var(--bg-eq); border: 1px solid var(--border); border-radius: 6px; padding: 12px 14px; margin: 8px 0; overflow-x: auto; }
.chat-msg-rendered .chat-code-block { font-family: 'IBM Plex Mono', monospace; font-size: 0.85em; color: var(--chat-katex); white-space: pre; display: block; }
.chat-msg-rendered .chat-eq-block { margin: 8px 0; padding: 10px 14px; background: var(--bg-eq); border-left: 3px solid var(--accent); border-radius: 0 6px 6px 0; overflow-x: auto; }
.chat-msg-rendered .chat-eq-block .katex { font-size: 1.1em; }
.chat-msg-rendered .katex { font-size: 1.0em; }
.chat-msg-rendered .katex-html { color: var(--chat-katex); }
.chat-msg-rendered em { color: var(--text-muted); font-style: italic; }
.chat-msg-rendered .chat-h { font-size: 16px; font-weight: 700; color: var(--accent); margin: 10px 0 4px; font-family: 'IBM Plex Mono', monospace; }
.chat-msg-rendered .chat-ul { margin: 4px 0; padding-left: 18px; }
.chat-msg-rendered .chat-ol { margin: 4px 0; padding-left: 22px; }
.chat-msg-rendered .chat-li, .chat-msg-rendered .chat-oli { font-size: 16px; line-height: 1.6; color: var(--text-secondary); }
.chat-msg-rendered .chat-table { width: 100%; border-collapse: collapse; margin: 8px 0; font-size: 15px; }
.chat-msg-rendered .chat-table th { background: var(--bg-eq); color: var(--accent); font-weight: 600; font-family: 'IBM Plex Mono', monospace; padding: 6px 10px; border: 1px solid var(--border); text-align: left; }
.chat-msg-rendered .chat-table td { padding: 5px 10px; border: 1px solid var(--border); color: var(--text-secondary); }
.chat-msg-rendered .chat-table tr:hover td { background: var(--bg-eq); }
.chat-msg-rendered .chat-hr { border: none; border-top: 1px solid var(--border); margin: 10px 0; }

.chat-loading { display: flex !important; flex-direction: row !important; gap: 5px; padding: 12px 16px !important; }
.chat-loading span { width: 6px; height: 6px; background: var(--text-dim); border-radius: 50%; animation: chatBounce 1.2s infinite; }
.chat-loading span:nth-child(2) { animation-delay: 0.15s; }
.chat-loading span:nth-child(3) { animation-delay: 0.3s; }
@keyframes chatBounce { 0%,80%,100% { opacity: 0.3; transform: scale(0.8); } 40% { opacity: 1; transform: scale(1.1); } }

.chat-input-row { display: flex; gap: 8px; padding: 10px 12px; border-top: 1px solid var(--border); background: var(--bg-card); flex-shrink: 0; }
.chat-input { flex: 1; background: var(--bg-main); border: 1px solid var(--border); border-radius: 8px; color: var(--chat-input-text); padding: 8px 12px; font-size: 16px; font-family: 'IBM Plex Sans', sans-serif; resize: none; outline: none; line-height: 1.4; min-width: 0; }
.chat-input::placeholder { color: var(--chat-placeholder); }
.chat-input:focus { border-color: var(--chat-chip-border); }
.chat-send { width: 36px; height: 36px; border-radius: 8px; border: 1px solid var(--border); background: var(--bg-card); color: var(--accent); font-size: 16px; cursor: pointer; display: flex; align-items: center; justify-content: center; transition: all 0.15s; font-family: 'IBM Plex Mono', monospace; flex-shrink: 0; }
.chat-send:hover:not(:disabled) { background: var(--bg-panel); }
.chat-send:disabled { opacity: 0.3; cursor: default; }

.chat-attach-btn { width: 36px; height: 36px; border-radius: 8px; border: 1px solid var(--border); background: var(--bg-card); color: var(--accent); font-size: 20px; cursor: pointer; display: flex; align-items: center; justify-content: center; transition: all 0.15s; font-family: 'IBM Plex Mono', monospace; flex-shrink: 0; line-height: 1; }
.chat-attach-btn:hover { background: var(--bg-panel); }
.chat-stop { width: 36px; height: 36px; border-radius: 8px; border: 1px solid var(--chat-stop-color); background: transparent; color: var(--chat-stop-color); font-size: 14px; cursor: pointer; display: flex; align-items: center; justify-content: center; transition: all 0.15s; font-family: 'IBM Plex Mono', monospace; flex-shrink: 0; }
.chat-stop:hover { background: var(--chat-stop-color); color: var(--chat-stop-contrast); }

.chat-att-bar { padding: 6px 12px; border-top: 1px solid var(--border); background: var(--bg-panel); display: flex; flex-wrap: wrap; gap: 6px; max-height: 90px; overflow-y: auto; flex-shrink: 0; }
.chat-att-preview { position: relative; display: inline-flex; align-items: center; gap: 4px; background: var(--chat-chip-bg); border: 1px solid var(--chat-chip-border); border-radius: 6px; padding: 3px; }
.chat-att-thumb { height: 48px; max-width: 80px; border-radius: 4px; object-fit: cover; display: block; }
.chat-att-fname { font-size: 10px; color: var(--accent); font-family: 'IBM Plex Mono', monospace; padding: 4px 6px; max-width: 100px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.chat-att-rm { position: absolute; top: -4px; right: -4px; width: 16px; height: 16px; border-radius: 50%; border: none; background: var(--chat-stop-color); color: var(--chat-stop-contrast); font-size: 9px; cursor: pointer; display: flex; align-items: center; justify-content: center; font-family: 'IBM Plex Mono', monospace; line-height: 1; }

.chat-msg-att-list { display: flex; flex-wrap: wrap; gap: 4px; margin-bottom: 4px; justify-content: flex-end; }
.chat-att-thumb-sent { height: 56px; max-width: 100px; border-radius: 6px; object-fit: cover; border: 1px solid var(--border); }
.chat-att-file-sent { font-size: 10px; color: var(--chat-sent-dim); font-family: 'IBM Plex Mono', monospace; background: var(--chat-sent-dim-bg); border-radius: 4px; padding: 4px 8px; }

/* --- Context Selection --- */
/* Lesson context blocks: transition is always present so the Ctrl-press-in
   feels smooth, but the pointer cursor and the hover outline only appear
   while Ctrl is held (body gets .ctx-ctrl-held from the Chatbot gate). */
.ctx-active .eq-block, .ctx-active .key-concept, .ctx-active .formula-sheet-box, .ctx-active .summary-box, .ctx-active .compare-card, .ctx-active .para, .ctx-active .info-list li, .ctx-active .section-title, .ctx-active .practice-problem { transition: outline 0.15s, background 0.15s; border-radius: 4px; }
body.ctx-ctrl-held .ctx-active .eq-block, body.ctx-ctrl-held .ctx-active .key-concept, body.ctx-ctrl-held .ctx-active .formula-sheet-box, body.ctx-ctrl-held .ctx-active .summary-box, body.ctx-ctrl-held .ctx-active .compare-card, body.ctx-ctrl-held .ctx-active .para, body.ctx-ctrl-held .ctx-active .info-list li, body.ctx-ctrl-held .ctx-active .section-title, body.ctx-ctrl-held .ctx-active .practice-problem { cursor: pointer; }
body.ctx-ctrl-held .ctx-active .eq-block:hover, body.ctx-ctrl-held .ctx-active .key-concept:hover, body.ctx-ctrl-held .ctx-active .formula-sheet-box:hover, body.ctx-ctrl-held .ctx-active .summary-box:hover, body.ctx-ctrl-held .ctx-active .compare-card:hover, body.ctx-ctrl-held .ctx-active .para:hover, body.ctx-ctrl-held .ctx-active .info-list li:hover, body.ctx-ctrl-held .ctx-active .practice-problem:hover { outline: 1px dashed var(--ctx-hover-outline); outline-offset: 2px; background: var(--ctx-hover-bg); }

@keyframes ctxFlash { 0% { background: var(--ctx-flash-bg); outline: 2px solid var(--accent); outline-offset: 2px; } 100% { background: transparent; outline: 2px solid transparent; outline-offset: 2px; } }
.ctx-flash { animation: ctxFlash 0.6s ease-out !important; }
.ctx-sel-flash { background: var(--accent); color: var(--chat-stop-contrast); font-size: 11px; font-weight: 600; font-family: 'IBM Plex Mono', monospace; padding: 2px 8px; border-radius: 4px; pointer-events: none; z-index: 9999; animation: ctxSelPop 0.8s ease-out forwards; }
@keyframes ctxSelPop { 0% { opacity: 1; transform: translateY(0); } 100% { opacity: 0; transform: translateY(-10px); } }

.chat-ctx-bar { padding: 6px 12px; border-top: 1px solid var(--border); background: var(--bg-panel); display: flex; flex-wrap: wrap; gap: 4px; max-height: 72px; overflow-y: auto; flex-shrink: 0; }
.chat-ctx-chip { display: flex; align-items: center; gap: 4px; background: var(--chat-chip-bg); border: 1px solid var(--chat-chip-border); border-radius: 6px; padding: 3px 8px; font-size: 11px; color: var(--accent); font-family: 'IBM Plex Mono', monospace; max-width: 100%; overflow: hidden; }
.chat-ctx-chip-text { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.chat-ctx-chip-x { background: none; border: none; color: var(--text-dim); font-size: 10px; cursor: pointer; padding: 0 2px; flex-shrink: 0; font-family: 'IBM Plex Mono', monospace; }
.chat-ctx-chip-x:hover { color: var(--chat-stop-color); }
.chat-msg-ctx-list { display: flex; flex-direction: column; gap: 3px; margin-bottom: 4px; align-items: flex-end; }
.chat-msg-ctx-chip-sent { font-size: 10px; color: var(--chat-sent-dim); font-family: 'IBM Plex Mono', monospace; background: var(--chat-sent-dim-bg); border-radius: 4px; padding: 2px 6px; max-width: 85%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }

.chat-tabs { display: flex; align-items: center; gap: 2px; margin-right: 6px; overflow-x: auto; max-width: 180px; scrollbar-width: none; }
.chat-tabs::-webkit-scrollbar { display: none; }
.chat-tab { position: relative; padding: 2px 6px; border-radius: 4px; border: 1px solid var(--border); background: none; color: var(--text-dim); font-size: 10px; font-family: 'IBM Plex Mono', monospace; cursor: pointer; white-space: nowrap; flex-shrink: 0; }
.chat-tab.active { background: var(--accent); color: var(--bg-main); border-color: var(--accent); }
.chat-tab-x { margin-left: 3px; font-size: 8px; opacity: 0.6; cursor: pointer; }
.chat-tab-x:hover { opacity: 1; }
.chat-tab-add { padding: 2px 6px; border-radius: 4px; border: 1px solid var(--border); background: none; color: var(--accent); font-size: 12px; font-family: 'IBM Plex Mono', monospace; cursor: pointer; flex-shrink: 0; font-weight: 700; }
.chat-tab-add:hover { background: var(--bg-eq); }
.chat-resize-l { position: absolute; left: -3px; top: 12px; bottom: 12px; width: 6px; cursor: ew-resize; z-index: 10; }
.chat-resize-t { position: absolute; top: -3px; left: 12px; right: 12px; height: 6px; cursor: ns-resize; z-index: 10; }
.chat-resize-tl { position: absolute; top: -4px; left: -4px; width: 12px; height: 12px; cursor: nwse-resize; z-index: 11; }
.chat-status { font-size: 14px; color: var(--text-dim); font-style: italic; font-family: 'IBM Plex Mono', monospace; padding: 4px 16px; opacity: 0.7; }

/* --- Chat Reply Blocks --- */
/* Chat reply blocks: same Ctrl-gated treatment as lesson blocks. */
.chat-msg-rendered [data-chat-block] { transition: outline 0.15s, background 0.15s; border-radius: 3px; }
body.ctx-ctrl-held .chat-msg-rendered [data-chat-block] { cursor: pointer; }
body.ctx-ctrl-held .chat-msg-rendered [data-chat-block]:hover { outline: 1px dashed var(--ctx-hover-outline); outline-offset: 2px; background: var(--ctx-hover-bg); }
.chat-reply-block { padding: 2px 0; }

/* --- Context Menu --- */
.ctx-menu { position: fixed; z-index: 10000; background: var(--bg-card); border: 1px solid var(--border); border-radius: 6px; padding: 4px 0; box-shadow: 0 4px 16px rgba(0,0,0,0.4); font-family: 'IBM Plex Mono', monospace; min-width: 160px; }
.ctx-menu-item { display: block; width: 100%; padding: 6px 14px; background: none; border: none; color: var(--text-secondary); font-size: 14px; font-family: 'IBM Plex Mono', monospace; cursor: pointer; text-align: left; }
.ctx-menu-item:hover { background: var(--ctx-hover-bg); color: var(--accent); }

/* --- Collapsible Block --- */
.collapsible-block { margin: 10px 0; border: 1px solid var(--border); border-radius: 6px; overflow: hidden; }
.collapsible-toggle { width: 100%; text-align: left; padding: 8px 12px; background: var(--bg-eq); border: none; color: var(--text-muted); font-size: 14px; font-family: 'IBM Plex Mono', monospace; cursor: pointer; transition: color 0.15s; }
.collapsible-toggle:hover { color: var(--accent); }
.collapsible-content { padding: 12px 14px; background: var(--bg-card); }

/* PracticeProblem */
.practice-problem { margin: 16px 0; padding: 14px 16px; background: var(--bg-card); border: 1px solid var(--border); border-left: 3px solid var(--border); border-radius: 6px; }
.practice-problem.pp-has-official { border-left-color: var(--accent); }
.pp-header { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; margin-bottom: 10px; padding-bottom: 8px; border-bottom: 1px dashed var(--border); }
.pp-badge { font-family: 'IBM Plex Mono', monospace; font-size: 10px; font-weight: 700; letter-spacing: 0.08em; padding: 3px 8px; border-radius: 3px; text-transform: uppercase; }
.pp-badge-official { background: var(--accent); color: var(--chat-badge-text); }
.pp-badge-ai { background: var(--bg-eq); color: var(--text-dim); border: 1px solid var(--border); }
.pp-source { font-family: 'IBM Plex Mono', monospace; font-size: 12px; color: var(--text-dim); font-style: italic; }
.pp-difficulty { font-family: 'IBM Plex Mono', monospace; font-size: 10px; color: var(--text-muted); text-transform: uppercase; letter-spacing: 0.05em; padding: 2px 6px; border: 1px solid var(--border); border-radius: 3px; margin-left: auto; }
.pp-diff-intro { color: #5cb85c; border-color: rgba(92, 184, 92, 0.35); }
.pp-diff-core { color: var(--text-muted); }
.pp-diff-stretch { color: var(--accent); border-color: var(--chat-chip-border); }
.pp-statement { font-size: 15px; line-height: 1.6; color: var(--text-secondary); margin-bottom: 10px; }
.pp-statement .para { margin-bottom: 6px; }
.pp-solution-wrap { border-top: 1px dashed var(--border); margin-top: 10px; padding-top: 10px; }
.pp-solution-toggle { background: none; border: none; padding: 4px 0; color: var(--text-muted); font-family: 'IBM Plex Mono', monospace; font-size: 13px; cursor: pointer; transition: color 0.15s; }
.pp-solution-toggle:hover { color: var(--accent); }
.pp-solution-body { padding: 10px 0 2px; font-size: 15px; line-height: 1.6; color: var(--text-secondary); }
.pp-solution-body .para { margin-bottom: 8px; }
.pp-ai-sources { margin-top: 12px; padding: 10px 12px; background: var(--bg-eq); border-radius: 4px; border-left: 2px solid var(--border); }
.pp-ai-sources-label { font-family: 'IBM Plex Mono', monospace; font-size: 11px; color: var(--text-dim); letter-spacing: 0.05em; text-transform: uppercase; margin-bottom: 6px; }
.pp-ai-sources-list { margin: 0; padding-left: 18px; font-size: 12px; color: var(--text-muted); }
.pp-ai-sources-list li { margin-bottom: 3px; line-height: 1.45; }

/* --- Inline demo blocks --- */
.chat-demo-block { margin: 8px 0; padding: 10px; background: var(--bg-eq); border: 1px solid var(--border); border-radius: 8px; overflow: hidden; }
.chat-demo-title { font-size: 11px; font-family: 'IBM Plex Mono', monospace; color: var(--accent); margin-bottom: 6px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.05em; }
.chat-demo-block svg { display: block; margin: 0 auto; }

/* --- Desmos chat embeds --- */
.chat-desmos-block { position: relative; margin: 8px 0; min-height: 520px; background: var(--bg-eq); border: 1px solid var(--border); border-radius: 8px; overflow: hidden; }
.chat-desmos-block:empty::before { content: 'Rendering graph...'; display: block; padding: 18px; text-align: center; font-family: 'IBM Plex Mono', monospace; font-size: 11px; color: var(--text-dim); letter-spacing: 0.05em; text-transform: uppercase; }
.chat-desmos-host { width: 100%; height: 520px; }
.chat-desmos-error { padding: 14px; font-family: 'IBM Plex Mono', monospace; font-size: 12px; color: var(--chat-stop-color); text-align: center; }

/* --- Media blocks (images, videos, standalone SVGs) --- */
.chat-media-block { margin: 8px 0; padding: 10px; background: var(--bg-eq); border: 1px solid var(--border); border-radius: 8px; overflow: hidden; text-align: center; }
.chat-media-block img, .chat-media-block video { max-width: 100%; border-radius: 6px; display: block; margin: 0 auto; }
.chat-media-block svg { display: block; margin: 0 auto; max-width: 100%; }

/* --- Sources dropdown --- */
.chat-sources { margin: 10px 0 4px 0; border: 1px solid var(--border); border-radius: 6px; font-size: 12px; background: var(--bg-eq); }
.chat-sources summary { padding: 6px 10px; cursor: pointer; color: var(--text-dim); font-family: 'IBM Plex Mono', monospace; font-size: 11px; font-weight: 600; letter-spacing: 0.05em; }
.chat-sources summary:hover { color: var(--accent); }
.chat-sources ul { padding: 6px 10px 8px 24px; margin: 0; list-style: disc; }
.chat-sources li { color: var(--text-muted); margin: 2px 0; line-height: 1.5; }

/* --- Suggestion bar --- */
.suggestion-bar { display: flex; align-items: center; gap: 8px; margin-top: 6px; padding: 6px 10px; background: var(--bg-eq); border: 1px solid var(--border); border-radius: 6px; flex-wrap: wrap; }
.suggestion-label { font-size: 12px; color: var(--text-dim); font-family: 'IBM Plex Mono', monospace; flex: 1; min-width: 120px; }
.suggestion-btn { padding: 3px 10px; border-radius: 5px; border: 1px solid var(--border); font-size: 11px; font-family: 'IBM Plex Mono', monospace; cursor: pointer; transition: all 0.15s; }
.s-btn-lesson { background: var(--accent); color: var(--bg-main); border-color: var(--accent); font-weight: 600; }
.s-btn-lesson:hover { opacity: 0.85; }
.s-btn-faq { background: var(--bg-panel); color: var(--accent); border-color: var(--accent); }
.s-btn-faq:hover { background: var(--bg-eq); }
.s-btn-no { background: none; color: var(--text-dim); }
.s-btn-no:hover { color: var(--chat-stop-color); border-color: var(--chat-stop-color); }

/* --- Commit chip (auto-commit flow from <<COMMIT_SUGGEST>>) --- */
.commit-chip { display: flex; align-items: center; gap: 8px; margin-top: 6px; padding: 6px 10px; background: var(--bg-eq); border: 1px solid var(--chat-chip-border); border-radius: 6px; flex-wrap: wrap; }
.commit-chip-ok { border-color: var(--accent); }
.commit-chip-err { border-color: var(--chat-stop-color); }
.commit-chip-label { font-size: 12px; color: var(--text-dim); font-family: 'IBM Plex Mono', monospace; flex-shrink: 0; }
.commit-chip-msg { font-size: 11px; font-family: 'IBM Plex Mono', monospace; color: var(--text-muted); background: var(--bg-main); padding: 2px 6px; border-radius: 4px; flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.commit-chip-btn { padding: 3px 10px; border-radius: 5px; border: 1px solid var(--accent); background: var(--accent); color: var(--bg-main); font-size: 11px; font-family: 'IBM Plex Mono', monospace; font-weight: 600; cursor: pointer; transition: all 0.15s; }
.commit-chip-btn:hover:not(:disabled) { opacity: 0.85; }
.commit-chip-btn:disabled { opacity: 0.5; cursor: not-allowed; }
.commit-chip-btn-dismiss { padding: 3px 10px; border-radius: 5px; border: 1px solid var(--border); background: none; color: var(--text-dim); font-size: 11px; font-family: 'IBM Plex Mono', monospace; cursor: pointer; transition: all 0.15s; }
.commit-chip-btn-dismiss:hover { color: var(--chat-stop-color); border-color: var(--chat-stop-color); }

/* --- Thread panel --- */
.thread-panel { margin-top: 6px; border: 1px solid var(--border); border-radius: 8px; overflow: hidden; background: var(--bg-card); font-size: 14px; }
.thread-header { display: flex; align-items: center; gap: 8px; padding: 5px 10px; background: var(--bg-eq); cursor: pointer; flex-wrap: wrap; min-height: 30px; }
.thread-collapse-btn { background: none; border: none; color: var(--text-dim); cursor: pointer; font-size: 10px; padding: 0 2px; flex-shrink: 0; }
.thread-collapse-btn:hover { color: var(--accent); }
.thread-snippet { font-family: 'IBM Plex Mono', monospace; font-size: 11px; color: var(--text-muted); font-style: italic; flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.thread-count { font-size: 11px; color: var(--text-dim); font-family: 'IBM Plex Mono', monospace; flex-shrink: 0; }
.thread-spend { font-size: 11px; color: var(--text-dim); font-family: 'IBM Plex Mono', monospace; flex-shrink: 0; opacity: 0.75; }
.thread-close-btn { background: none; border: none; color: var(--text-dim); cursor: pointer; font-size: 10px; padding: 0 2px; flex-shrink: 0; margin-left: auto; opacity: 0.5; }
.thread-close-btn:hover { opacity: 1; color: var(--chat-stop-color); }
.thread-portal-slot { margin: 4px 0; }
.thread-body { padding: 8px 10px; display: flex; flex-direction: column; gap: 6px; }
.thread-msg { display: flex; flex-direction: column; }
.thread-msg-user { align-items: flex-end; }
.thread-msg-assistant { align-items: flex-start; }
.thread-msg .chat-msg-bubble { font-size: 14px; padding: 6px 10px; }
.thread-msg .chat-msg-rendered { font-size: 14px; padding: 4px 2px; }
.thread-loading { display: flex; gap: 4px; padding: 6px 4px; }
.thread-loading span { width: 5px; height: 5px; background: var(--text-dim); border-radius: 50%; animation: chatBounce 1.2s infinite; }
.thread-loading span:nth-child(2) { animation-delay: 0.15s; }
.thread-loading span:nth-child(3) { animation-delay: 0.3s; }
.thread-input-row { display: flex; gap: 6px; padding-top: 4px; border-top: 1px solid var(--border); margin-top: 4px; }
.thread-input { flex: 1; background: var(--bg-main); border: 1px solid var(--border); border-radius: 6px; color: var(--chat-input-text); padding: 6px 10px; font-size: 14px; font-family: 'IBM Plex Sans', sans-serif; resize: none; outline: none; line-height: 1.4; min-width: 0; }
.thread-input:focus { border-color: var(--chat-chip-border); }
.thread-send { width: 30px; height: 30px; border-radius: 6px; border: 1px solid var(--border); background: var(--bg-card); color: var(--accent); font-size: 14px; cursor: pointer; display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
.thread-send:hover { background: var(--bg-panel); }
.thread-ctx-bar { display: flex; flex-wrap: wrap; gap: 4px; padding: 4px 0; }


/* ---- forward-ported: rules the classic sheet predates ---- */

/* The one declaration below that lands on a class the sheet above already
   styles, and it is deliberate. .eq-block above is position: static; .eq-side
   right below is position: absolute and anchors to its nearest positioned
   ancestor. With no anchor the side rail escapes to the initial containing
   block, and every Explain button in a lesson stacks at one point outside the
   content column and below the fold -- the button is still in the DOM and
   still works, but nobody can reach it. This anchors the rail; it repaints
   nothing, so the panel keeps the classic beige fill and gold left rule.
   Not forward-ported with it: .eq-block[data-latex] { padding-right: 92px }
   from the newer sheet, which reserves room for the rail. That padding is
   asymmetric and would shift the centred equation off the panel's middle,
   which is a look change. Nothing reserves room for the rail, so at a narrow
   width it lands on top of the equation -- see the media query below. */
.eq-block { position: relative; }

.eq-side {
  position: absolute;
  right: 16px; top: 50%;
  transform: translateY(-50%);
  display: flex; flex-direction: column; align-items: flex-end; gap: 7px;
}
/* Anchoring the rail (above) is what makes it overlap a wide equation, because
   the panel reserves no room for it. There is width to spare beside a centred
   equation on a desktop; at a phone width there is none, and the pill lands on
   the equation it belongs to. So below this width the rail stops floating and
   flows under the equation instead: nothing is covered, and the panel grows by
   the height of one pill. 520px is the breakpoint the sheet already uses. */
@media (max-width: 520px) {
  .eq-side {
    position: static;
    transform: none;
    align-items: flex-end;
    margin-top: 8px;
  }
}

.eq-num {
  font-family: var(--font-mono);
  font-size: 0.72em;
  color: var(--ink-4);
  white-space: nowrap;
}
.eq-num::before { content: attr(data-eq-num); }
.article[data-eq-nums="off"] .eq-num { display: none; }
.eq-explain {
  border: 1px solid var(--border);
  background: var(--canvas);
  color: var(--accent);
  font-family: inherit;
  font-size: 0.75em; font-weight: 500;
  padding: 4px 10px;
  border-radius: 999px;
  cursor: pointer;
  white-space: nowrap;
  transition: background var(--t-micro) var(--ease), color var(--t-micro) var(--ease);
}
.eq-explain:hover { background: var(--accent); color: var(--canvas); border-color: var(--accent); }
.article[data-eq-explain="off"] .eq-explain { display: none; }
/* Optional caption for the equation. Two values differ from the sheet this
   block came from, and they are the second deliberate deviation in this file.
   There the panel is overflow: visible and the caption rides the top border at
   top: -8px, knocked out of it by the page fill. Here the panel is the classic
   one, which sets overflow-x: auto -- and an overflow-x of auto computes
   overflow-y to auto too, so the panel is a scroll container and anything above
   its padding box is clipped, with no way to scroll up to it. The caption would
   render as 4 visible pixels of a 12px caption, in the page colour (measured). So it sits at the top of the
   padding box instead, on the panel's own fill: inside the panel's 14px of top
   padding, clear of the equation, and clipped by nothing. Fixing it the other
   way -- overflow: visible on .eq-block -- would drop the classic sheet's
   horizontal scrolling for wide equations. */
.eq-label {
  position: absolute;
  left: 24px; top: 0;
  background: var(--bg-eq);
  padding: 0 7px;
  font-size: 0.69em; font-weight: 600;
  letter-spacing: .06em;
  text-transform: uppercase;
  color: var(--ink-4);
}
.chat-window-bar {
  display: flex; align-items: center; gap: 8px;
  padding: 8px 12px;
  background: var(--surface-2);
  border-bottom: 1px solid var(--border);
  cursor: grab;
  flex: none;
  user-select: none;
}
.chat-window-bar:active { cursor: grabbing; }
.chat-window-title { font-size: 12px; font-weight: 500; color: var(--ink-2); flex: 1; min-width: 0; }
.chat-window-grip {
  position: absolute; right: 0; bottom: 0;
  width: 16px; height: 16px;
  cursor: nwse-resize;
  touch-action: none;
}
.chat-window-grip::after {
  content: ""; position: absolute; right: 3px; bottom: 3px;
  width: 7px; height: 7px;
  border-right: 1.5px solid var(--ink-4);
  border-bottom: 1.5px solid var(--ink-4);
}
.chat-blocked-note { font-size: 11px; color: var(--danger); padding: 0 12px 6px; }
.chat-tab-label { overflow: hidden; text-overflow: ellipsis; min-width: 0; }
.chat-header-titles { flex: 1; min-width: 0; }
.chat-header-dot { width: 6px; height: 6px; border-radius: 50%; background: var(--accent); flex: none; }
.chat-header-actions { display: flex; align-items: center; gap: 8px; flex: none; }
.chat-dock-switch {
  display: flex; gap: 2px;
  padding: 2px;
  background: var(--surface-2);
  border-radius: 8px;
}
.chat-icon-btn {
  width: 30px; height: 30px; flex: none;
  border: 0; border-radius: 8px;
  background: transparent;
  color: var(--ink-4);
  cursor: pointer;
  display: flex; align-items: center; justify-content: center;
  padding: 0;
  transition: background var(--t-micro) var(--ease), color var(--t-micro) var(--ease);
}
.chat-icon-btn:hover { background: var(--surface-2); color: var(--ink-2); }
/* The gear while its popover is open (Chatbot.jsx sets .active on it). Refused
   by the selector rule because the classic sheet styles .active -- but only as
   .tab-btn.active and .chat-tab.active, and no pre-shell lesson carries a
   .chat-icon-btn, so this compound cannot reach the original look. */
.chat-icon-btn.active { background: var(--surface-2); color: var(--accent); }
/* ── Settings popover ── */
.chat-settings {
  padding: 16px 18px;
  background: var(--canvas);
  border-bottom: 1px solid var(--border);
  display: flex; flex-direction: column; gap: 14px;
  flex: none;
}
.chat-setting-label {
  font-size: 11.5px; font-weight: 600;
  letter-spacing: .08em; text-transform: uppercase;
  color: var(--ink-4);
  margin-bottom: 6px;
}
/* Wraps rather than scrolls: the model list is 7 long, and a horizontally
   scrolling track with no visible scrollbar hides options entirely. */
.chat-segmented {
  display: flex; flex-wrap: wrap; gap: 2px;
  padding: 3px;
  background: var(--surface-2);
  border-radius: 8px;
}
.chat-segment {
  flex: 1;
  min-width: max-content;
  padding: 5px 10px;
  border: 0; border-radius: 6px;
  background: transparent;
  color: var(--ink-3);
  font-family: inherit;
  font-size: 12.5px; font-weight: 500;
  cursor: pointer;
  white-space: nowrap;
  transition: background var(--t-micro) var(--ease), color var(--t-micro) var(--ease);
}
.chat-segment:hover { color: var(--ink); }
/* Which model, effort and answer style are selected. Same refusal, same reason
   it is safe: .chat-segment is chat-panel-only. Without these three the popover
   shows seven identical transparent chips and nothing says which is live. The
   text colour is --chat-badge-text, the classic sheet's own colour for text on
   an --accent fill (see .chat-badge, .pp-badge-official), not the page fill the
   newer sheet uses. Both sheets have two themes now; this one keeps its own
   token because its accent is the gold, not the newer sheet's terracotta. */
.chat-segment.active { background: var(--accent); color: var(--chat-badge-text); }
.chat-segment.active:hover { color: var(--chat-badge-text); }
.chat-setting-help { font-size: 12px; color: var(--ink-4); margin-top: 6px; line-height: 1.5; }
.chat-msg-anchor::before { content: none; }
/* A turn the student stopped: the bubble keeps what streamed and carries this caption. */
.chat-stopped { font-family: 'IBM Plex Mono', monospace; font-size: 10.5px; letter-spacing: 0.06em; text-transform: uppercase; color: var(--ink-4); }
.chat-stopped::before { content: "■ "; color: var(--danger); }
/* ── Composer ── */
.chat-composer {
  border-top: 1px solid var(--border);
  padding: 12px 16px 14px;
  display: flex; flex-direction: column; gap: 10px;
  flex: none;
  background: var(--surface);
}
.chat-settings-chip { display: flex; align-items: center; gap: 8px; }
.chat-settings-chip-text {
  font-family: var(--font-mono);
  font-size: 10.5px;
  color: var(--ink-4);
  flex: 1; min-width: 0;
  overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
}
.chat-settings-change {
  border: 0; background: none;
  color: var(--accent);
  font-family: inherit;
  font-size: 11.5px; font-weight: 500;
  cursor: pointer;
  padding: 0;
  flex: none;
}
.chat-settings-change:hover { color: var(--accent-hover); text-decoration: underline; }
.thread-att-bar { display: flex; flex-wrap: wrap; gap: 4px; padding: 4px 0; }
.thread-loading-row { display: flex; align-items: center; gap: 8px; }
.thread-stop { width: 26px; height: 26px; border-radius: 999px; border: 1px solid var(--danger); background: transparent; color: var(--danger); font-size: 10px; cursor: pointer; display: flex; align-items: center; justify-content: center; flex: none; }
.thread-stop:hover { background: var(--danger); color: var(--canvas); }
.thread-attach { width: 30px; height: 30px; border-radius: 999px; border: 1px solid var(--border); background: var(--surface); color: var(--ink-3); font-size: 15px; cursor: pointer; display: flex; align-items: center; justify-content: center; flex: none; line-height: 1; }
.thread-attach:hover { background: var(--surface-2); }
/* A focused thread owns captured lesson context — make that visible, or the
   student cannot tell where their next Ctrl+Click is going to land.
   Third deviation from the refusal rule: .thread-panel IS styled above, but this
   is a state compound and paints nothing until a thread's input takes focus. */
.thread-panel:focus-within { border-color: var(--accent); box-shadow: 0 0 0 1px var(--accent-soft); }
/* ── Lesson anchor (a thread opened on lesson content, not a chat reply) ── */
.chat-msg-anchor { align-items: stretch; }
.chat-anchor-card {
  border: 1px solid var(--border);
  border-left: 3px solid var(--accent);
  border-radius: 0 10px 10px 0;
  background: var(--canvas);
  padding: 10px 13px;
}
.chat-anchor-label {
  display: block;
  font-size: 10px; font-weight: 600;
  letter-spacing: .08em; text-transform: uppercase;
  color: var(--ink-4);
  margin-bottom: 4px;
}
.chat-anchor-body { padding: 0 !important; font-size: 14px; color: var(--ink-3); font-style: italic; max-height: 8.4em; overflow-y: auto; }
/* ── Folded thread ──
   The one message a side thread ever puts into the main conversation. Styled
   as a card, not a tutor bubble: the student is reading what the thread is
   handing over, and they see it before the main tutor does. */
.chat-msg-fold { align-items: stretch; }
.chat-msg-fold::before { content: none; }
.chat-fold-card {
  border: 1px solid var(--border);
  border-left: 3px solid var(--accent);
  border-radius: 0 10px 10px 0;
  background: var(--canvas);
  padding: 10px 13px;
}
.chat-fold-label {
  display: block;
  font-size: 10px; font-weight: 600;
  letter-spacing: .08em; text-transform: uppercase;
  color: var(--ink-4);
  margin-bottom: 4px;
}
.chat-fold-body { padding: 0 !important; font-size: 14px; color: var(--ink-2); white-space: pre-wrap; }
.thread-fold-btn {
  background: none; border: none; cursor: pointer;
  color: var(--ink-4); font-size: 12px; padding: 0 4px;
}
.thread-fold-btn:hover:not([disabled]) { color: var(--accent); }
.thread-folding-note { font-size: 11px; color: var(--ink-4); font-style: italic; padding: 6px 2px; }
.thread-fold-btn[disabled] { opacity: .45; cursor: default; }
/* ── Dead-session recovery bar ── */
.chat-dead-session {
  display: flex; align-items: center; gap: 10px; flex-wrap: wrap;
  padding: 10px 12px;
  border: 1px solid var(--danger);
  border-radius: 10px;
  background: var(--canvas);
  font-size: 12px;
  color: var(--ink-3);
}
.chat-dead-session button { padding: 4px 11px; border-radius: 999px; border: 1px solid var(--accent); background: var(--accent); color: var(--canvas); font-size: 11.5px; font-family: inherit; font-weight: 500; cursor: pointer; }
.chat-dead-session button:hover { background: var(--accent-hover); }
/* ── Drag-and-drop attachment target ── */
.chat-panel-dragover { outline: 2px dashed var(--accent); outline-offset: -6px; }
.chat-panel-dragover::after {
  content: 'Drop image or PDF to attach';
  position: absolute; inset: 0;
  display: flex; align-items: center; justify-content: center;
  background: var(--ctx-hover-bg);
  color: var(--accent);
  font-size: 13px; letter-spacing: .05em;
  pointer-events: none; z-index: 20;
}
/* ── Shortcut overlay (Ctrl+Shift+/) ── */
.chat-help-overlay { position: absolute; inset: 0; z-index: 30; background: var(--canvas); display: flex; flex-direction: column; overflow-y: auto; padding: 16px 18px; }
.chat-help-overlay h4 { margin: 0 0 12px; font-size: 11.5px; font-weight: 600; letter-spacing: .08em; text-transform: uppercase; color: var(--ink-4); }
.chat-help-group { margin-bottom: 14px; }
.chat-help-group-title { font-size: 10px; font-weight: 600; letter-spacing: .08em; text-transform: uppercase; color: var(--ink-4); margin-bottom: 5px; }
.chat-help-row { display: flex; gap: 10px; align-items: baseline; font-size: 12.5px; color: var(--ink-2); padding: 2px 0; }
.chat-help-key { flex: none; min-width: 132px; font-family: var(--font-mono); font-size: 11.5px; color: var(--accent); }
.chat-help-close { position: absolute; top: 12px; right: 14px; background: none; border: 1px solid var(--border); border-radius: 999px; color: var(--ink-3); font-family: inherit; font-size: 11.5px; cursor: pointer; padding: 3px 10px; }
.chat-help-close:hover { color: var(--accent); border-color: var(--accent); }
/* ── Restored history, queued sends, leases, asks, downloads ── */
.chat-divider-restored { display: flex; align-items: center; gap: 8px; margin: 6px 0 10px; font-size: 10.5px; letter-spacing: .06em; text-transform: uppercase; color: var(--ink-4); }
.chat-divider-restored::before, .chat-divider-restored::after { content: ""; flex: 1; border-top: 1px dashed var(--border); }
.chat-queue { display: flex; flex-direction: column; gap: 4px; padding: 4px 10px; }
.chat-queued { display: flex; align-items: baseline; gap: 8px; opacity: .75; border: 1px dashed var(--border); border-radius: 8px; padding: 4px 8px; font-size: 12.5px; }
.chat-queued-failed { border-color: var(--danger); opacity: 1; }
.chat-queued-badge { flex: none; font-family: var(--font-mono); font-size: 10px; color: var(--accent); text-transform: uppercase; letter-spacing: .05em; }
.chat-queued-text { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; color: var(--ink-2); }
.chat-queued-error { flex: none; font-size: 11px; color: var(--danger); }
.chat-queued-x { flex: none; background: none; border: none; color: var(--ink-4); cursor: pointer; font-size: 14px; line-height: 1; padding: 0 2px; }
.chat-queued-x:hover { color: var(--danger); }
.chat-taken { display: flex; align-items: center; justify-content: space-between; gap: 8px; margin: 4px 10px; padding: 6px 10px; border: 1px solid var(--border); border-radius: 8px; font-size: 12px; color: var(--ink-3); }
.chat-takeover { flex: none; background: var(--accent); color: var(--bg-main); border: none; border-radius: 6px; padding: 4px 10px; font-family: inherit; font-size: 11.5px; font-weight: 600; cursor: pointer; }
.chat-ask-chips { display: flex; flex-wrap: wrap; gap: 4px; padding: 2px 10px; }
.chat-ask-chip { font-size: 10.5px; border: 1px solid var(--border); border-radius: 999px; padding: 1px 8px; color: var(--ink-3); }
.chat-ask-delivered { color: var(--accent); border-color: var(--accent); }
.chat-ask-answered { color: var(--bg-main); background: var(--accent); border-color: var(--accent); }
.chat-pick { display: inline-flex; flex-direction: column; align-items: flex-start; gap: 2px; text-align: left; }
.chat-pick-title { color: var(--ink-2); font-family: inherit; font-size: 11.5px; max-width: 220px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.chat-pick-when { color: var(--ink-4); font-size: 10px; }
.chat-download-chip { display: inline-flex; align-items: center; gap: 6px; margin: 4px 4px 4px 0; padding: 4px 10px; border: 1px solid var(--border); border-radius: 999px; background: var(--bg-eq); color: var(--accent); font-size: 12px; text-decoration: none; }
.chat-download-chip:hover { border-color: var(--accent); }
.chat-download-ext { font-family: var(--font-mono); font-size: 10px; color: var(--ink-4); }
`;
