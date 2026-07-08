import { importShared } from '../__federation_fn_import-tp3magTI.js';
import { j as jsxRuntimeExports } from '../jsx-runtime-CyoIsdjr.js';

const theme = {
  colors: {
    primary: "#5B5BD6",
    primarySoft: "#EAEAFB",
    accent: "#0EA5A4",
    warning: "#F59E0B",
    danger: "#EF4444",
    success: "#22C55E",
    shellBg: "#0E1330",
    canvas: "#F6F7FB",
    surface: "#FFFFFF",
    border: "#E6E8F0",
    text: "#1A1F36",
    textMuted: "#6B7280",
    textOnDark: "#E8EAF6",
    textOnDarkMuted: "#9AA0C7",
    textOnPrimary: "#FFFFFF"
  },
  radius: { sm: 8, md: 12, lg: 16, pill: 999 },
  space: (n) => n * 8,
  shadow: {
    card: "0 1px 2px rgba(16,24,64,0.06), 0 8px 24px rgba(16,24,64,0.06)",
    pop: "0 12px 40px rgba(16,24,64,0.18)"
  },
  font: {
    family: "'Inter', system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif"
  }
};

const {useSyncExternalStore} = await importShared('react');

function createMemoryStore(seed = []) {
  let items = [...seed];
  const listeners = /* @__PURE__ */ new Set();
  const emit = () => listeners.forEach((l) => l());
  const genId = () => typeof crypto !== "undefined" && "randomUUID" in crypto ? crypto.randomUUID() : `id_${Date.now()}_${Math.floor(Math.random() * 1e6)}`;
  return {
    getAll: () => items,
    get: (id) => items.find((it) => it.id === id),
    create: (data) => {
      const entity = { ...data, id: genId() };
      items = [...items, entity];
      emit();
      return entity;
    },
    update: (id, patch) => {
      let updated;
      items = items.map((it) => {
        if (it.id !== id) return it;
        updated = { ...it, ...patch };
        return updated;
      });
      if (updated) emit();
      return updated;
    },
    remove: (id) => {
      const before = items.length;
      items = items.filter((it) => it.id !== id);
      if (items.length !== before) emit();
    },
    subscribe: (listener) => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    }
  };
}
function useStore(store) {
  return useSyncExternalStore(store.subscribe, store.getAll, store.getAll);
}

const base = {
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  gap: 8,
  border: "1px solid transparent",
  borderRadius: theme.radius.sm,
  padding: "8px 14px",
  fontFamily: theme.font.family,
  fontSize: 14,
  fontWeight: 600,
  cursor: "pointer",
  transition: "filter .15s ease, background .15s ease"
};
const byVariant = {
  primary: { background: theme.colors.primary, color: theme.colors.textOnPrimary },
  ghost: { background: "transparent", color: theme.colors.text, borderColor: theme.colors.border },
  danger: { background: theme.colors.danger, color: "#fff" }
};
function Button({ variant = "primary", style, disabled, ...rest }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "button",
    {
      ...rest,
      disabled,
      style: {
        ...base,
        ...byVariant[variant],
        ...disabled ? { opacity: 0.5, cursor: "not-allowed" } : null,
        ...style
      },
      onMouseEnter: (e) => !disabled && (e.currentTarget.style.filter = "brightness(0.95)"),
      onMouseLeave: (e) => e.currentTarget.style.filter = "none"
    }
  );
}

function Card({ children, style }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      style: {
        background: theme.colors.surface,
        border: `1px solid ${theme.colors.border}`,
        borderRadius: theme.radius.lg,
        boxShadow: theme.shadow.card,
        ...style
      },
      children
    }
  );
}

const wrap = { display: "flex", flexDirection: "column", gap: 6 };
const labelStyle = {
  fontSize: 12,
  fontWeight: 600,
  color: theme.colors.textMuted,
  fontFamily: theme.font.family
};
const inputStyle = {
  height: 40,
  padding: "0 12px",
  borderRadius: theme.radius.sm,
  border: `1px solid ${theme.colors.border}`,
  fontSize: 14,
  fontFamily: theme.font.family,
  color: theme.colors.text,
  outline: "none"
};
function TextField({ label, id, style, ...rest }) {
  const inputId = id ?? `f_${label.replace(/\s+/g, "_").toLowerCase()}`;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { htmlFor: inputId, style: wrap, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: labelStyle, children: label }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "input",
      {
        id: inputId,
        style: { ...inputStyle, ...style },
        onFocus: (e) => e.currentTarget.style.borderColor = theme.colors.primary,
        onBlur: (e) => e.currentTarget.style.borderColor = theme.colors.border,
        ...rest
      }
    )
  ] });
}

const tones = {
  neutral: { bg: theme.colors.primarySoft, fg: theme.colors.primary },
  success: { bg: "#DCFCE7", fg: "#15803D" },
  warning: { bg: "#FEF3C7", fg: "#B45309" },
  danger: { bg: "#FEE2E2", fg: "#B91C1C" }
};
function Badge({ tone = "neutral", children }) {
  const c = tones[tone];
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "span",
    {
      style: {
        display: "inline-flex",
        alignItems: "center",
        background: c.bg,
        color: c.fg,
        borderRadius: theme.radius.pill,
        padding: "2px 10px",
        fontSize: 12,
        fontWeight: 700,
        fontFamily: theme.font.family
      },
      children
    }
  );
}

function Modal({ open, title, onClose, children }) {
  if (!open) return null;
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      role: "presentation",
      onClick: onClose,
      style: {
        position: "fixed",
        inset: 0,
        background: "rgba(10,14,40,0.45)",
        display: "grid",
        placeItems: "center",
        zIndex: 50,
        padding: 16
      },
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          role: "dialog",
          "aria-modal": "true",
          "aria-label": title,
          onClick: (e) => e.stopPropagation(),
          style: {
            width: "min(520px, 100%)",
            background: theme.colors.surface,
            borderRadius: theme.radius.lg,
            boxShadow: theme.shadow.pop,
            overflow: "hidden"
          },
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "header",
              {
                style: {
                  padding: "16px 20px",
                  borderBottom: `1px solid ${theme.colors.border}`,
                  fontWeight: 700,
                  fontSize: 16,
                  color: theme.colors.text,
                  fontFamily: theme.font.family
                },
                children: title
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { padding: 20 }, children })
          ]
        }
      )
    }
  );
}

export { Badge, Button, Card, Modal, TextField, createMemoryStore, theme, useStore };
