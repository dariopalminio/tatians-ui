import { type Page, type Locator } from "@playwright/test";
import { gotoWithRetry } from "../utils/navigation";

export class ModalPage {
  readonly page: Page;

  // Basic modal
  readonly openBasicButton: Locator;
  readonly basicModal: Locator;
  readonly basicModalBackdrop: Locator;
  readonly cancelButton: Locator;
  readonly confirmButton: Locator;

  // Non-dismissable modal
  readonly openNonDismissable: Locator;
  readonly nonDismissableModal: Locator;
  readonly nonDismissableCancel: Locator;
  readonly nonDismissableConfirm: Locator;

  constructor(page: Page) {
    this.page = page;

    this.openBasicButton = page.getByTestId("modal-demo-open-basic");
    this.basicModal = page.getByTestId("modal-demo-basic");
    this.basicModalBackdrop = page.getByTestId("modal-demo-basic-backdrop");
    this.cancelButton = page.getByTestId("modal-demo-cancel");
    this.confirmButton = page.getByTestId("modal-demo-confirm");

    this.openNonDismissable = page.getByTestId("modal-demo-open-non-dismissable");
    this.nonDismissableModal = page.getByTestId("modal-demo-non-dismissable");
    this.nonDismissableCancel = page.getByTestId("modal-demo-non-dismissable-cancel");
    this.nonDismissableConfirm = page.getByTestId("modal-demo-non-dismissable-confirm");
  }

  async goto() {
    await gotoWithRetry(this.page, "/modal");
    await this.openBasicButton.waitFor({ state: "visible", timeout: 5000 });
  }

  async openBasic() {
    await this.openBasicButton.click();
    await this.basicModal.waitFor({ state: "visible", timeout: 5000 });
  }

  getSizeOpenButton(size: string): Locator {
    return this.page.getByTestId(`modal-demo-open-size-${size}`);
  }

  getSizeModal(size: string): Locator {
    return this.page.getByTestId(`modal-demo-size-${size}`);
  }

  getPlacementOpenButton(placement: string): Locator {
    return this.page.getByTestId(`modal-demo-open-placement-${placement}`);
  }

  getPlacementModal(placement: string): Locator {
    return this.page.getByTestId(`modal-demo-placement-${placement}`);
  }
}
