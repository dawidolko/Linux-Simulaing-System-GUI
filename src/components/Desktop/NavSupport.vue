<!--
  Navbar support entry: a heart button that opens a small panel with the
  GitHub Sponsors and Buy Coffee links. It opens on hover (150 ms delay, only
  where the device really hovers), on keyboard focus and on click or tap;
  Esc, an outside click or moving focus away closes it. With `menu` set it
  renders the same pair as full-width buttons for the phone menu instead.
-->
<template>
  <div class="nsup-root">
  <div v-if="menu" class="nsup-menu" role="group" :aria-label="T.label">
    <p class="nsup__lead">{{ T.lead }}</p>
    <a class="nsup__opt" href="https://github.com/sponsors/dawidolko" target="_blank" rel="noopener">
      <svg viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path fill="currentColor" d="M8 0c4.42 0 8 3.58 8 8a8.013 8.013 0 0 1-5.45 7.59c-.4.08-.55-.17-.55-.38 0-.27.01-1.13.01-2.2 0-.75-.25-1.23-.54-1.48 1.78-.2 3.65-.88 3.65-3.95 0-.88-.31-1.59-.82-2.15.08-.2.36-1.02-.08-2.12 0 0-.67-.22-2.2.82-.64-.18-1.32-.27-2-.27-.68 0-1.36.09-2 .27-1.53-1.03-2.2-.82-2.2-.82-.44 1.1-.16 1.92-.08 2.12-.51.56-.82 1.28-.82 2.15 0 3.06 1.86 3.75 3.64 3.95-.23.2-.44.55-.51 1.07-.46.21-1.61.55-2.33-.66-.15-.24-.6-.83-1.23-.82-.67.01-.27.38.01.53.34.19.73.9.82 1.13.16.45.68 1.31 2.69.94 0 .67.01 1.3.01 1.49 0 .21-.15.45-.55.38A7.995 7.995 0 0 1 0 8c0-4.42 3.58-8 8-8Z"/></svg>
      <span><strong>GitHub Sponsors</strong><small>monthly or one-time</small></span>
      <span class="nsup__sr">(opens in a new tab)</span>
    </a>
    <a class="nsup__opt" href="https://buycoffee.to/dawidolko" target="_blank" rel="noopener">
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 2v2M14 2v2M6 2v2"/><path d="M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1"/></svg>
      <span><strong>Buy Coffee</strong><small>one-time tip in PLN</small></span>
      <span class="nsup__sr">(opens in a new tab)</span>
    </a>
  </div>
  <div
    v-else
    ref="root"
    class="nsup"
    @mouseenter="onEnter"
    @mouseleave="onLeave"
    @keydown.esc="onEsc"
    @focusout="onFocusOut"
  >
    <button
      ref="button"
      type="button"
      class="nsup__btn"
      :aria-expanded="open ? 'true' : 'false'"
      :aria-controls="panelId"
      :title="T.label"
      @focus="onFocus"
      @click="onClick"
    >
      <svg viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path fill="currentColor" d="M7.655 14.916v-.001h-.002l-.006-.003-.018-.01a22.066 22.066 0 0 1-3.744-2.584C2.045 10.731 0 8.35 0 5.5 0 2.836 2.086 1 4.25 1 5.797 1 7.153 1.802 8 3.02 8.847 1.802 10.203 1 11.75 1 13.914 1 16 2.836 16 5.5c0 2.85-2.044 5.231-3.886 6.818a22.094 22.094 0 0 1-3.433 2.414 7.152 7.152 0 0 1-.31.17l-.018.01-.008.004a.75.75 0 0 1-.69 0Z" /></svg>
      <span class="nsup__label">{{ T.label }}</span>
    </button>
    <div :id="panelId" class="nsup__panel" :hidden="!open">
      <p class="nsup__lead">{{ T.lead }}</p>
      <a class="nsup__opt" href="https://github.com/sponsors/dawidolko" target="_blank" rel="noopener">
        <svg viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path fill="currentColor" d="M8 0c4.42 0 8 3.58 8 8a8.013 8.013 0 0 1-5.45 7.59c-.4.08-.55-.17-.55-.38 0-.27.01-1.13.01-2.2 0-.75-.25-1.23-.54-1.48 1.78-.2 3.65-.88 3.65-3.95 0-.88-.31-1.59-.82-2.15.08-.2.36-1.02-.08-2.12 0 0-.67-.22-2.2.82-.64-.18-1.32-.27-2-.27-.68 0-1.36.09-2 .27-1.53-1.03-2.2-.82-2.2-.82-.44 1.1-.16 1.92-.08 2.12-.51.56-.82 1.28-.82 2.15 0 3.06 1.86 3.75 3.64 3.95-.23.2-.44.55-.51 1.07-.46.21-1.61.55-2.33-.66-.15-.24-.6-.83-1.23-.82-.67.01-.27.38.01.53.34.19.73.9.82 1.13.16.45.68 1.31 2.69.94 0 .67.01 1.3.01 1.49 0 .21-.15.45-.55.38A7.995 7.995 0 0 1 0 8c0-4.42 3.58-8 8-8Z"/></svg>
        <span><strong>GitHub Sponsors</strong><small>monthly or one-time</small></span>
        <span class="nsup__sr">(opens in a new tab)</span>
      </a>
      <a class="nsup__opt" href="https://buycoffee.to/dawidolko" target="_blank" rel="noopener">
        <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 2v2M14 2v2M6 2v2"/><path d="M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1"/></svg>
        <span><strong>Buy Coffee</strong><small>one-time tip in PLN</small></span>
        <span class="nsup__sr">(opens in a new tab)</span>
      </a>
    </div>
  </div>
  </div>
</template>

<script>
export default {
  name: 'NavSupport',
  props: { menu: { type: Boolean, default: false } },
  data() {
    return { open: false, byHover: false, timer: null, T: { label: "Support", lead: "Like it? Support development", newTab: "(opens in a new tab)" }, panelId: "nsup-panel" };
  },
  mounted() {
    this.onDoc = (event) => {
      if (this.open && this.$refs.root && !this.$refs.root.contains(event.target)) this.close();
    };
    document.addEventListener('click', this.onDoc);
  },
  beforeDestroy() {
    document.removeEventListener('click', this.onDoc);
    clearTimeout(this.timer);
  },
  methods: {
    canHover() {
      return window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    },
    close(focusBack) {
      this.open = false;
      this.byHover = false;
      if (focusBack && this.$refs.button) this.$refs.button.focus();
    },
    onClick() {
      if (this.open && this.byHover) {
        this.byHover = false;
        return;
      }
      this.byHover = false;
      this.open = !this.open;
    },
    onFocus(event) {
      if (event.target.matches(':focus-visible') && !this.open) this.open = true;
    },
    onEnter() {
      if (!this.canHover()) return;
      clearTimeout(this.timer);
      this.timer = setTimeout(() => {
        if (!this.open) {
          this.open = true;
          this.byHover = true;
        }
      }, 150);
    },
    onLeave() {
      if (!this.canHover()) return;
      clearTimeout(this.timer);
      this.timer = setTimeout(() => {
        if (this.byHover && !this.$refs.root.contains(document.activeElement)) this.close();
      }, 150);
    },
    onEsc(event) {
      if (!this.open) return;
      event.stopPropagation();
      this.close(true);
    },
    onFocusOut(event) {
      if (event.relatedTarget && !this.$refs.root.contains(event.relatedTarget)) this.close();
    },
  },
};
</script>

<style>
/* Dock tray heart: opens the support panel upwards, like the other tray items. */
.dock-support {
  --nsup-fg: #1f1f1f;
  --nsup-muted: #555555;
  --nsup-bg: #ffffff;
  --nsup-hover: rgba(61, 47, 181, 0.08);
  --nsup-border: rgba(0, 0, 0, 0.15);
  --nsup-accent: #3d2fb5;
  --nsup-focus: #3d2fb5;
  --nsup-radius: 12px;
  display: flex;
  align-items: center;
}

.dock-support .nsup .nsup__btn {
  width: 36px;
  height: 36px;
  min-height: 36px;
  min-width: 36px;
  padding: 0;
  justify-content: center;
  border: 0;
  border-radius: 8px;
}

.dock-support .nsup .nsup__btn:hover,
.dock-support .nsup .nsup__btn[aria-expanded='true'] {
  background: rgba(255, 255, 255, 0.6);
}

.dock-support .nsup .nsup__label {
  position: absolute;
  width: 1px;
  height: 1px;
  margin: -1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}

.dock-support .nsup .nsup__panel {
  top: auto;
  bottom: calc(100% + 14px);
  right: -8px;
}

.nsup {
  position: relative;
  display: inline-flex;
  flex: none;
}

.nsup .nsup__btn {
  box-sizing: border-box;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-height: 40px;
  min-width: 40px;
  margin: 0;
  padding: 6px 12px;
  border: 1px solid var(--nsup-border);
  border-radius: var(--nsup-pill-radius, 999px);
  background: transparent;
  color: var(--nsup-fg);
  font: inherit;
  font-size: 14px;
  font-weight: 600;
  line-height: 1;
  letter-spacing: normal;
  text-transform: none;
  white-space: nowrap;
  cursor: pointer;
  transition: border-color 0.15s ease, background-color 0.15s ease;
}

.nsup .nsup__btn:hover,
.nsup .nsup__btn[aria-expanded='true'] {
  border-color: var(--nsup-accent);
  background: var(--nsup-hover);
}

.nsup .nsup__btn:focus-visible {
  outline: 2px solid var(--nsup-focus, var(--nsup-accent));
  outline-offset: 2px;
}

.nsup .nsup__btn svg {
  flex: none;
  width: 16px;
  height: 16px;
  color: #db61a2;
}

.nsup .nsup__panel {
  box-sizing: border-box;
  position: absolute;
  top: calc(100% + 8px);
  right: 0;
  z-index: 1000;
  width: 272px;
  max-width: calc(100vw - 24px);
  padding: 12px;
  border: 1px solid var(--nsup-border);
  border-radius: var(--nsup-radius, 12px);
  background: var(--nsup-bg);
  color: var(--nsup-fg);
  box-shadow: 0 12px 32px rgb(0 0 0 / 22%);
  text-align: left;
}

.nsup .nsup__panel[hidden] {
  display: none;
}

.nsup .nsup__lead,
.nsup-menu .nsup__lead {
  margin: 0 0 8px;
  font-size: 14px;
  font-weight: 600;
  line-height: 1.4;
  color: var(--nsup-fg);
}

.nsup .nsup__opt,
.nsup-menu .nsup__opt {
  box-sizing: border-box;
  display: flex;
  align-items: center;
  gap: 10px;
  min-height: 44px;
  margin: 0;
  padding: 8px 10px;
  border: 1px solid transparent;
  border-radius: calc(var(--nsup-radius, 12px) - 4px);
  color: var(--nsup-fg);
  text-decoration: none;
  text-align: left;
}

.nsup .nsup__opt + .nsup__opt {
  margin-top: 4px;
}

.nsup .nsup__opt:hover,
.nsup-menu .nsup__opt:hover {
  border-color: var(--nsup-border);
  background: var(--nsup-hover);
  color: var(--nsup-fg);
  text-decoration: none;
}

.nsup .nsup__opt:focus-visible,
.nsup-menu .nsup__opt:focus-visible {
  outline: 2px solid var(--nsup-focus, var(--nsup-accent));
  outline-offset: 1px;
}

.nsup .nsup__opt svg,
.nsup-menu .nsup__opt svg {
  flex: none;
  width: 20px;
  height: 20px;
}

.nsup .nsup__opt span,
.nsup-menu .nsup__opt span {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.nsup .nsup__opt strong,
.nsup-menu .nsup__opt strong {
  font-size: 14px;
  font-weight: 600;
  line-height: 1.2;
}

.nsup .nsup__opt small,
.nsup-menu .nsup__opt small {
  font-size: 12px;
  line-height: 1.3;
  color: var(--nsup-muted, var(--nsup-fg));
}

.nsup-menu {
  display: flex;
  flex-direction: column;
  gap: 8px;
  width: 100%;
  margin-top: 12px;
  padding-top: 12px;
  border-top: 1px solid var(--nsup-border);
}

.nsup-menu .nsup__opt {
  justify-content: flex-start;
  width: 100%;
  border-color: var(--nsup-border);
  background: var(--nsup-bg);
}

.nsup .nsup__sr,
.nsup-menu .nsup__sr {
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

@media (min-width: 768px) and (max-width: 1100px) {
  .nsup .nsup__btn {
    padding: 6px;
    justify-content: center;
  }

  .nsup .nsup__label {
    position: absolute;
    width: 1px;
    height: 1px;
    margin: -1px;
    overflow: hidden;
    clip: rect(0 0 0 0);
    white-space: nowrap;
  }
}

@media (prefers-reduced-motion: reduce) {
  .nsup .nsup__btn {
    transition: none;
  }
}</style>
