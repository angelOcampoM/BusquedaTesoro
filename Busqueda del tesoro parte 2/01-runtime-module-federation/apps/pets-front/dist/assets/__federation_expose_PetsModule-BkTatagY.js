import { importShared } from './__federation_fn_import-tp3magTI.js';
import { j as jsxRuntimeExports } from './jsx-runtime-CyoIsdjr.js';

const {createMemoryStore} = await importShared('@nimbus/commons');

const seed = [
  { id: "p1", name: "Luna", species: "Perro", breed: "Labrador", age: 3, status: "available" },
  { id: "p2", name: "Michi", species: "Gato", breed: "Siamés", age: 2, status: "treatment" },
  { id: "p3", name: "Rocky", species: "Perro", breed: "Bulldog", age: 5, status: "adopted" },
  { id: "p4", name: "Nube", species: "Conejo", breed: "Mini Lop", age: 1, status: "available" }
];
const petsStore = createMemoryStore(seed);

const {useState: useState$1} = await importShared('react');

const {Button: Button$1,TextField,theme: theme$1} = await importShared('@nimbus/commons');

const empty = { name: "", species: "", breed: "", age: 0, status: "available" };
const STATUS_OPTIONS = [
  { value: "available", label: "En adopción" },
  { value: "treatment", label: "En tratamiento" },
  { value: "adopted", label: "Adoptada" }
];
function PetForm({ initial, onSubmit, onCancel }) {
  const [draft, setDraft] = useState$1(
    initial ? { name: initial.name, species: initial.species, breed: initial.breed, age: initial.age, status: initial.status } : empty
  );
  const set = (patch) => setDraft((d) => ({ ...d, ...patch }));
  const valid = draft.name.trim() && draft.species.trim();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "form",
    {
      onSubmit: (e) => {
        e.preventDefault();
        if (valid) onSubmit(draft);
      },
      style: { display: "grid", gap: 14 },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(TextField, { label: "Nombre", value: draft.name, onChange: (e) => set({ name: e.target.value }), autoFocus: true }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(TextField, { label: "Especie", value: draft.species, onChange: (e) => set({ species: e.target.value }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(TextField, { label: "Raza", value: draft.breed, onChange: (e) => set({ breed: e.target.value }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(TextField, { label: "Edad (años)", type: "number", min: 0, value: draft.age, onChange: (e) => set({ age: Number(e.target.value) }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { style: { display: "flex", flexDirection: "column", gap: 6 }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 12, fontWeight: 600, color: theme$1.colors.textMuted, fontFamily: theme$1.font.family }, children: "Estado" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "select",
              {
                value: draft.status,
                onChange: (e) => set({ status: e.target.value }),
                style: { height: 40, padding: "0 12px", borderRadius: theme$1.radius.sm, border: `1px solid ${theme$1.colors.border}`, fontSize: 14, fontFamily: theme$1.font.family, color: theme$1.colors.text, outline: "none", background: "#fff" },
                children: STATUS_OPTIONS.map((o) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: o.value, children: o.label }, o.value))
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", justifyContent: "flex-end", gap: 10, marginTop: 4 }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Button$1, { type: "button", variant: "ghost", onClick: onCancel, children: "Cancelar" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Button$1, { type: "submit", disabled: !valid, children: initial ? "Guardar cambios" : "Registrar mascota" })
        ] }),
        !valid && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 12, color: theme$1.colors.textMuted }, children: "Nombre y especie son obligatorios." })
      ]
    }
  );
}

const {useMemo,useState} = await importShared('react');

const {Badge,Button,Card,Modal,theme,useStore} = await importShared('@nimbus/commons');
const statusMeta = {
  available: { label: "En adopción", tone: "success" },
  treatment: { label: "En tratamiento", tone: "warning" },
  adopted: { label: "Adoptada", tone: "neutral" }
};
const ageLabel = (n) => n < 1 ? "< 1 año" : `${n} año${n === 1 ? "" : "s"}`;
function PetsModule() {
  const pets = useStore(petsStore);
  const [query, setQuery] = useState("");
  const [editing, setEditing] = useState(null);
  const [creating, setCreating] = useState(false);
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return pets;
    return pets.filter((p) => [p.name, p.species, p.breed].some((f) => f.toLowerCase().includes(q)));
  }, [pets, query]);
  const available = pets.filter((p) => p.status === "available").length;
  const treatment = pets.filter((p) => p.status === "treatment").length;
  const adopted = pets.filter((p) => p.status === "adopted").length;
  const handleCreate = (draft) => {
    petsStore.create(draft);
    setCreating(false);
  };
  const handleUpdate = (draft) => {
    if (editing) petsStore.update(editing.id, draft);
    setEditing(null);
  };
  const handleDelete = (p) => {
    if (confirm(`¿Eliminar a "${p.name}"?`)) petsStore.remove(p.id);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { fontFamily: theme.font.family, color: theme.colors.text }, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("header", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16, gap: 12 }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { style: { margin: 0, fontSize: 22 }, children: "Mascotas" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { style: { margin: "4px 0 0", color: theme.colors.textMuted, fontSize: 14 }, children: [
          "CRUD en memoria · microfront ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("code", { children: "pets_front" })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { onClick: () => setCreating(true), children: "+ Nueva mascota" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 12, marginBottom: 16 }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Metric, { label: "Mascotas", value: String(pets.length) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Metric, { label: "En adopción", value: String(available), tone: theme.colors.text }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Metric, { label: "En tratamiento", value: String(treatment), tone: treatment ? theme.colors.danger : theme.colors.text }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Metric, { label: "Adoptadas", value: String(adopted) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "input",
      {
        placeholder: "Buscar por nombre, especie o raza…",
        value: query,
        onChange: (e) => setQuery(e.target.value),
        style: {
          width: "100%",
          boxSizing: "border-box",
          height: 42,
          padding: "0 14px",
          marginBottom: 12,
          borderRadius: theme.radius.sm,
          border: `1px solid ${theme.colors.border}`,
          fontSize: 14,
          fontFamily: theme.font.family,
          color: theme.colors.text,
          background: theme.colors.surface
        }
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { overflowX: "auto" }, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { style: { width: "100%", borderCollapse: "collapse", fontSize: 14 }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { style: { textAlign: "left", color: theme.colors.textMuted }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Th, { children: "Mascota" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Th, { children: "Especie" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Th, { children: "Raza" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Th, { children: "Edad" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Th, { children: "Estado" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Th, { style: { textAlign: "right" }, children: "Acciones" })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("tbody", { children: [
        filtered.map((p) => /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { style: { borderTop: `1px solid ${theme.colors.border}` }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Td, { style: { fontWeight: 600 }, children: p.name }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Td, { children: p.species }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Td, { style: { color: theme.colors.textMuted }, children: p.breed || "—" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Td, { children: ageLabel(p.age) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Td, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { tone: statusMeta[p.status].tone, children: statusMeta[p.status].label }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Td, { style: { textAlign: "right", whiteSpace: "nowrap" }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { variant: "ghost", onClick: () => setEditing(p), style: { marginRight: 8 }, children: "Editar" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { variant: "danger", onClick: () => handleDelete(p), children: "Eliminar" })
          ] })
        ] }, p.id)),
        filtered.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(Td, { colSpan: 6, style: { textAlign: "center", color: theme.colors.textMuted, padding: 32 }, children: "Sin resultados." }) })
      ] })
    ] }) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Modal, { open: creating, title: "Nueva mascota", onClose: () => setCreating(false), children: /* @__PURE__ */ jsxRuntimeExports.jsx(PetForm, { onSubmit: handleCreate, onCancel: () => setCreating(false) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Modal, { open: !!editing, title: "Editar mascota", onClose: () => setEditing(null), children: editing && /* @__PURE__ */ jsxRuntimeExports.jsx(PetForm, { initial: editing, onSubmit: handleUpdate, onCancel: () => setEditing(null) }) })
  ] });
}
function Metric({ label, value, tone }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { style: { padding: 16 }, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { fontSize: 12, color: theme.colors.textMuted, fontWeight: 600 }, children: label }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { fontSize: 22, fontWeight: 800, marginTop: 4, color: tone ?? theme.colors.text }, children: value })
  ] });
}
function Th({ children, style }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("th", { style: { padding: "12px 16px", fontSize: 12, fontWeight: 700, ...style }, children });
}
function Td({ children, style, colSpan }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("td", { colSpan, style: { padding: "12px 16px", ...style }, children });
}

export { PetsModule as default };
