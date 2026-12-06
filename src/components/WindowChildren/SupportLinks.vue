<!--
  Support block for the About Me page: GitHub Sponsors, Buy Coffee and
  the Install app button (shown by /pwa.js when the browser can install the
  site), in the light Deepin window colours.
-->
<template>
  <section class="sk-support" aria-labelledby="sk-support-lead">
    <p class="sk-support__lead" id="sk-support-lead">Like it? Support development</p>
    <div class="sk-support__actions">
      <a class="sk-btn" href="https://github.com/sponsors/dawidolko" target="_blank" rel="noopener"><svg viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path fill="currentColor" d="M8 0c4.42 0 8 3.58 8 8a8.013 8.013 0 0 1-5.45 7.59c-.4.08-.55-.17-.55-.38 0-.27.01-1.13.01-2.2 0-.75-.25-1.23-.54-1.48 1.78-.2 3.65-.88 3.65-3.95 0-.88-.31-1.59-.82-2.15.08-.2.36-1.02-.08-2.12 0 0-.67-.22-2.2.82-.64-.18-1.32-.27-2-.27-.68 0-1.36.09-2 .27-1.53-1.03-2.2-.82-2.2-.82-.44 1.1-.16 1.92-.08 2.12-.51.56-.82 1.28-.82 2.15 0 3.06 1.86 3.75 3.64 3.95-.23.2-.44.55-.51 1.07-.46.21-1.61.55-2.33-.66-.15-.24-.6-.83-1.23-.82-.67.01-.27.38.01.53.34.19.73.9.82 1.13.16.45.68 1.31 2.69.94 0 .67.01 1.3.01 1.49 0 .21-.15.45-.55.38A7.995 7.995 0 0 1 0 8c0-4.42 3.58-8 8-8Z"/></svg><span>GitHub Sponsors</span><svg class="sk-heart" viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path fill="currentColor" d="M7.655 14.916v-.001h-.002l-.006-.003-.018-.01a22.066 22.066 0 0 1-3.744-2.584C2.045 10.731 0 8.35 0 5.5 0 2.836 2.086 1 4.25 1 5.797 1 7.153 1.802 8 3.02 8.847 1.802 10.203 1 11.75 1 13.914 1 16 2.836 16 5.5c0 2.85-2.044 5.231-3.886 6.818a22.094 22.094 0 0 1-3.433 2.414 7.152 7.152 0 0 1-.31.17l-.018.01-.008.004a.75.75 0 0 1-.69 0Z"/></svg><span class="sk-sr">(opens in a new tab)</span></a>
      <a class="sk-btn" href="https://buycoffee.to/dawidolko" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 2v2M14 2v2M6 2v2"/><path d="M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1"/></svg><span>Buy Coffee</span><span class="sk-sr">(opens in a new tab)</span></a>
      <button type="button" class="sk-btn sk-install" data-pwa-install aria-controls="sk-support-hint"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 15V3M7 10l5 5 5-5"/><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/></svg><span>Install app</span></button>
    </div>
    <p class="sk-hint" id="sk-support-hint" data-pwa-hint hidden>On iPhone or iPad, tap Share, then Add to Home Screen.</p>
  </section>
</template>

<style>
.sk-support {
  --sk-fg: #1f1f1f;
  --sk-muted: #555555;
  --sk-bg: #ffffff;
  --sk-bg-hover: #eef0ff;
  --sk-border: #c9c9d6;
  --sk-accent: #3d2fb5;
  --sk-focus: #3d2fb5;
  --sk-radius: 8px;
}

.about-support {
  width: 100%;
  max-width: 520px;
  margin: 24px auto 16px;
  padding: 0 24px;
  text-align: left;
}

.about-support .sk-support__lead {
  text-align: center;
}

.about-support .sk-install {
  justify-self: center;
}

.sk-support {
  display: flex;
  flex-direction: column;
  gap: 10px;
  width: 100%;
  max-width: 448px;
  font-family: inherit;
}

.sk-support .sk-support__lead {
  margin: 0;
  font-size: 15px;
  font-weight: 600;
  line-height: 1.4;
  color: var(--sk-fg);
}

.sk-support .sk-support__actions {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 200px), 1fr));
  gap: 8px;
  margin: 0;
  padding: 0;
}

.sk-support .sk-btn {
  box-sizing: border-box;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  min-height: 44px;
  margin: 0;
  padding: 8px 16px;
  border: 1px solid var(--sk-border);
  border-radius: var(--sk-radius);
  background: var(--sk-bg);
  color: var(--sk-fg);
  font: inherit;
  font-size: 14px;
  font-weight: 600;
  line-height: 1.2;
  letter-spacing: normal;
  text-align: center;
  text-decoration: none;
  text-transform: none;
  white-space: nowrap;
  box-shadow: none;
  cursor: pointer;
  transition: border-color 0.15s ease, background-color 0.15s ease, color 0.15s ease;
}

.sk-support .sk-btn:hover {
  border-color: var(--sk-accent);
  background: var(--sk-bg-hover, var(--sk-bg));
  color: var(--sk-fg);
  text-decoration: none;
}

.sk-support .sk-btn:focus-visible {
  outline: 2px solid var(--sk-focus, var(--sk-accent));
  outline-offset: 2px;
}

.sk-support .sk-btn svg {
  flex: none;
  width: 18px;
  height: 18px;
}

.sk-support .sk-btn .sk-heart {
  width: 14px;
  height: 14px;
  color: #db61a2;
}

.sk-install {
  justify-self: start;
}

.sk-support .sk-install {
  display: none;
  grid-column: 1 / -1;
}

html[data-pwa='prompt'] .sk-support .sk-install,
html[data-pwa='ios'] .sk-support .sk-install {
  display: inline-flex;
}

.sk-support .sk-hint {
  margin: 0;
  font-size: 13px;
  line-height: 1.45;
  color: var(--sk-muted, var(--sk-fg));
}

.sk-support .sk-sr {
  position: absolute;
  width: 1px;
  height: 1px;
  margin: -1px;
  padding: 0;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
  border: 0;
}

@media (max-width: 400px) {
  .sk-install {
    justify-self: stretch;
  }
}

@media (prefers-reduced-motion: reduce) {
  .sk-support .sk-btn {
    transition: none;
  }
}
</style>
