import { type Page, type Locator } from "@playwright/test";
import { gotoWithRetry } from "../utils/navigation";

/** Aviso que la demo muestra en lugar de cada alerta controlada al descartarla */
const DISMISSED_NOTICE: Record<string, RegExp> = {
  "controlled-1": /^Alert dismissed\./,
  "controlled-2": /^Error alert dismissed\./,
};

export class AlertPage {
  readonly page: Page;
  /** Ancla de navegación: la primera alerta que renderiza la demo */
  readonly firstAlert: Locator;

  constructor(page: Page) {
    this.page = page;
    this.firstAlert = this.colorVariant("default");
  }

  async goto() {
    await gotoWithRetry(this.page, "/alert");
    await this.firstAlert.waitFor({ state: "visible", timeout: 5000 });
  }

  /** Alerta de la demo por el sufijo de su data-testid (`alert-<id>`) */
  alert(id: string): Locator {
    return this.page.getByTestId(`alert-${id}`);
  }

  colorVariant(color: string): Locator {
    return this.alert(`color-${color}`);
  }

  visualVariant(variant: string): Locator {
    return this.alert(`variant-${variant}`);
  }

  radiusVariant(radius: string): Locator {
    return this.alert(`radius-${radius}`);
  }

  /** Botón de cierre de una alerta, identificado por su rol y nombre accesible */
  getCloseButton(alertLocator: Locator): Locator {
    return alertLocator.getByRole("button", { name: "Close" });
  }

  /**
   * Enlace «Restore» de una alerta controlada ya descartada.
   * La demo renderiza un botón «Restore» por cada alerta controlada, todos con el
   * mismo nombre accesible, así que se acota por el párrafo que anuncia cuál se
   * descartó en lugar de por posición.
   */
  restoreButton(alertId: string): Locator {
    return this.page
      .getByRole("paragraph")
      .filter({ hasText: DISMISSED_NOTICE[alertId] })
      .getByRole("button", { name: "Restore" });
  }

  async closeAlert(alertId: string) {
    await this.getCloseButton(this.alert(alertId)).click();
  }

  async restoreAlert(alertId: string) {
    await this.restoreButton(alertId).click();
  }
}
