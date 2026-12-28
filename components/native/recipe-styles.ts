export const recipeStyles = `
:root{--background:#EAF4F1;--surface:#FFFFFF;--text:#12363C;--accent:#006D75;--secondary:#D7F45B;--hero:#0D4B55;--on-accent:#FFFFFF;--on-secondary:#12363C;--muted:#45656A;--line:#8BA8A6;--radius:22px;--radius-control:10px;--focus:#D7F45B}
html{background:var(--hero);color:var(--text);font-family:'Public Sans Variable',system-ui,sans-serif;line-height:1.65}
body{background:var(--hero);color:var(--text)}
h1,h2,h3{font-family:'Sofia Sans Variable','Public Sans Variable',sans-serif;font-weight:650;letter-spacing:-.015em;line-height:1.08;text-wrap:balance}
p,li{text-wrap:pretty}
a{color:var(--accent);text-decoration-thickness:2px;text-underline-offset:.18em}
a:hover{color:#004B52}
a:focus-visible,button:focus-visible,input:focus-visible,textarea:focus-visible,summary:focus-visible{outline:3px solid var(--focus);outline-offset:3px}
::selection{background:var(--secondary);color:var(--text)}
.ss-header,.ss-hero{background:var(--hero);color:#F7FCFA}
.ss-header h1,.ss-header a,.ss-hero h1,.ss-hero h2,.ss-hero p{color:#F7FCFA}
.ss-header a:hover{color:var(--secondary)}
.ss-brand{font-family:'Sofia Sans Variable','Public Sans Variable',sans-serif;font-weight:650}
.ss-brand svg{display:block}
.ss-tool{background:var(--surface);color:var(--text);border-radius:var(--radius)}
.destination-label{font-weight:600;color:#355B60}
.address-line{font-family:'IBM Plex Mono',monospace;font-weight:600;line-height:1.35;overflow-wrap:anywhere}
.address-segment{background:#D5E8E4;color:var(--text);border-radius:10px}
.address-segment-current{background:var(--secondary);color:var(--text)}
.address-punctuation{color:#355B60}
.condition-list{list-style:none}
.condition-list li{border-radius:14px;background:#EAF4F1;color:var(--text)}
.condition-name{font-family:'Sofia Sans Variable','Public Sans Variable',sans-serif;font-weight:650}
.condition-detail{color:#45656A}
.ss-primary{appearance:none;border:2px solid var(--accent);border-radius:var(--radius-control);background:var(--accent);color:var(--on-accent);font-family:'Public Sans Variable',system-ui,sans-serif;font-weight:700;cursor:pointer;text-decoration:none;transition:background-color 160ms ease,border-color 160ms ease,transform 160ms ease}
.ss-primary:hover{background:#00575E;border-color:#00575E;color:#FFFFFF}
.ss-primary:active{background:#00434A;border-color:#00434A;color:#FFFFFF;transform:translateY(2px)}
.ss-hero .ss-primary{background:var(--secondary);border-color:var(--secondary);color:var(--on-secondary)}
.ss-hero .ss-primary:hover{background:#BDE438;border-color:#BDE438;color:var(--on-secondary)}
.ss-hero .ss-primary:active{background:#A9CD2D;border-color:#A9CD2D;color:var(--on-secondary)}
.independent-note{color:#45656A}
@media(prefers-reduced-motion:reduce){*,*::before,*::after{animation-duration:.01ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important;scroll-behavior:auto!important}}
`;
