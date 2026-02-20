# Data Model: Alert Component

**Entities**:
- Alert
- Slots: base, title, description, mainWrapper, closeButton, iconWrapper, alertIcon

**Props**:
- color: "default" | "primary" | "secondary" | "success" | "warning" | "danger"
- variant: "solid" | "bordered" | "flat" | "faded"
- radius: "none" | "sm" | "md" | "lg" | "full"
- isVisible: boolean
- onVisibleChange: (visible: boolean) => void
- onClose: () => void
- customStyles: Record<string, string>

**Relationships**:
- Alert contiene slots para personalización
- Slots pueden recibir clases y contenido personalizado

**Validation Rules**:
- Si isVisible es false, Alert no se renderiza
- Si closeable, debe mostrar botón de cierre
- Si falta title/description, debe mostrar solo icono

**State Transitions**:
- isVisible: true → false (por cierre manual o evento)
- onVisibleChange se dispara en cada transición
- onClose se dispara al cerrar manualmente

---

Modelo listo para contratos y quickstart.
