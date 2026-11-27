import { Page, Locator, expect } from '@playwright/test';
import * as fs from 'fs';

type TimeoutConfig = {
  short: number;
  medium: number;
  long: number;
};

export class FormHelper {
  readonly page: Page;
  // readonly defaultTimeout: number;
    private defaultTimeout: TimeoutConfig;

    

  constructor(page: Page) {
    this.page = page;
    // this.defaultTimeout = 300;

    this.defaultTimeout = {
      short: 300,
      medium: 500,
      long: 800
    };
  
    
  }

  async fillByName(name: string, value: string): Promise<void> {
    if (!value) return;

    const input: Locator = this.page.locator(`input[name="${name}"]`).first();
    await input.scrollIntoViewIfNeeded();
    await this.page.waitForTimeout(200);
    await input.fill(value);
  }

  async fillByLabel(label: string, value: string): Promise<void> {
    if (!value) return;

    const input = this.page
      .locator(`label:has-text("${label}")`)
      .locator('xpath=following::input[1]')
      .first();

    await input.scrollIntoViewIfNeeded();
    await this.page.waitForTimeout(200);
    await input.fill(value);
  }

 

  async fillByNameInputclearAfterfill(nameOrSelector: string, value: string | number): Promise<void> {
    if (value === undefined || value === null) return;

    const input = nameOrSelector.startsWith('input')
      ? this.page.locator(nameOrSelector).first()
      : this.page.locator(`input[name="${nameOrSelector}"]`).first();

    await input.scrollIntoViewIfNeeded();
    await input.waitFor({ state: 'visible' });

    if (await input.inputValue()) {
      await input.fill('');
    }

    await input.fill(String(value));
  }

  async fillByRadioInputclearAfterfill(nameOrSelector: string, value: string): Promise<void> {
    if (value === undefined || value === null) return;

    const radioLabel = this.page.locator(
      `label.form-check-label:has-text("${value}")`
    ).first();

    if ((await radioLabel.count()) > 0) {
      await radioLabel.scrollIntoViewIfNeeded();
      await radioLabel.waitFor({ state: 'visible' });
      await radioLabel.click();
      return;
    }

    const input = nameOrSelector.startsWith('input')
      ? this.page.locator(nameOrSelector).first()
      : this.page.locator(`input[name="${nameOrSelector}"]`).first();

    await input.scrollIntoViewIfNeeded();
    await input.waitFor({ state: 'visible' });

    if (await input.inputValue()) await input.fill('');
    await input.fill(value);
  }

  async fillByNameWithoutScrollView(name: string, value: string): Promise<void> {
    if (!value) return;
    const input = this.page.locator(`input[name="${name}"]`).first();
    await this.page.waitForTimeout(200);
    await input.fill(value);
  }

  async fillnumbers(nameOrSelector: string, value: string | number): Promise<void> {
    if (value === undefined || value === null) return;

    const input = nameOrSelector.startsWith('input')
      ? this.page.locator(nameOrSelector).first()
      : this.page.locator(`input[name="${nameOrSelector}"]`).first();

    await input.scrollIntoViewIfNeeded();
    await input.waitFor({ state: 'visible' });

    if (await input.inputValue()) {
      await input.fill('');
    }

    await input.fill(String(value));
  }

  async selectTextareaDropdownByLabel(
    label: string,
    value: string,
    strict: boolean = false
  ): Promise<boolean> {
    if (!value) return false;

    try {
      const dropdownInput = this.page
        .locator(`label:has-text("${label}")`)
        .locator('xpath=following::textarea[1]')
        .first();

      await dropdownInput.scrollIntoViewIfNeeded();
      await dropdownInput.click();
      await dropdownInput.fill('');
      await this.page.waitForTimeout(300);

      if (value.includes('>')) {
        const parts = value.split('>').map(p => p.trim());
        const parentItem = parts[0];
        const childItem = parts[parts.length - 1];

        await dropdownInput.pressSequentially(parentItem, { delay: 100 });
        await this.page.waitForTimeout(1200);

        const parentLocator = this.page.locator(`text="${parentItem}"`).first();
        const parentVisible = await parentLocator.isVisible({ timeout: 2000 }).catch(() => false);

        if (!parentVisible) return false;

        await parentLocator.click();
        await this.page.waitForTimeout(800);

        await dropdownInput.click();
        await dropdownInput.fill('');
        await dropdownInput.pressSequentially(childItem, { delay: 100 });
        await this.page.waitForTimeout(1200);

        const childMatches = this.page.locator(`text="${childItem}"`);
        const count = await childMatches.count();

        if (count > 0) {
          await childMatches.first().click();
          await this.page.waitForTimeout(500);
          return true;
        }

        return false;
      } else {
        await dropdownInput.pressSequentially(value, { delay: 100 });
        await this.page.waitForTimeout(1200);

        const option = this.page.locator(`text="${value}"`).first();
        if (await option.isVisible().catch(() => false)) {
          await option.click();
          return true;
        }

        await this.page.keyboard.press('ArrowDown');
        await this.page.keyboard.press('Enter');
        return true;
      }
    } catch {
      return false;
    }
  }

  async fillTextareaByDataName(dataName: string, value: string): Promise<void> {
    if (!value) return;

    const textarea = this.page.locator(`textarea[data-name="${dataName}"]`).first();
    await textarea.scrollIntoViewIfNeeded();
    await this.page.waitForTimeout(200);
    await textarea.fill(value);
  }

  async clearFocus(): Promise<void> {
    try {
      await this.page.keyboard.press('Escape');
      await this.page.waitForTimeout(200);
      await this.page.mouse.click(100, 100);
      await this.page.waitForTimeout(200);
    } catch {}
  }

  async expandSection(headingText: string): Promise<void> {
    await this.clearFocus();

    const sectionHeading = this.page.locator(`text=${headingText}`);
    await sectionHeading.scrollIntoViewIfNeeded();
    await this.page.waitForTimeout(300);
    await sectionHeading.click();
    await this.page.waitForTimeout(500);
  }

  async uploadFile(path: string, selector: string = 'input[type="file"]'): Promise<boolean> {
    if (!path) return false;

    try {
      if (!fs.existsSync(path)) return false;

      await this.page.locator(selector).first().setInputFiles(path);
      await this.page.waitForTimeout(1000);
      return true;
    } catch {
      return false;
    }
  }

  async clickButton(selector: string): Promise<void> {
    const button = this.page.locator(selector).first();
    await button.scrollIntoViewIfNeeded();
    await this.page.waitForTimeout(500);
    await button.click();
  }

  async clickSaveButton(selector: string): Promise<void> {
    const button = this.page.locator(selector).first();
    await button.click();
  }

  async clickUpdateButton(): Promise<void> {
    const updateButton = this.page.locator('button.btn-primary:has-text("Update")').first();
    await updateButton.scrollIntoViewIfNeeded();
    await this.page.waitForTimeout(500);
    await updateButton.click();
  }

  async verifySuccessToast(expectedText: string = 'Information has been saved successfully'): Promise<void> {
    const toast = this.page.locator('.Toastify__toast--success');

    await toast.waitFor({ state: 'visible', timeout: 10000 });

    await this.page
      .locator('.Toastify__toast-body')
      .filter({ hasText: expectedText })
      .waitFor({ state: 'visible' });
  }

  async waitForSuccessMessage(timeout: number = 5000): Promise<string | null> {
    try {
      const successToast = this.page
        .locator('.swal2-success, .toast-success, .alert-success')
        .first();

      const isVisible = await successToast.isVisible({ timeout });

      if (isVisible) {
        const text = await successToast.textContent();
        return text?.trim() || null;
      }

      return null;
    } catch {
      return null;
    }
  }



//   async selectByLocator(
//   selectLocator: string,
//   value: string,
//   strict: boolean = false
// ): Promise<boolean> {
//   if (!value) return false;

//   console.log(`🔍 Selecting "${value}" in ${selectLocator}`);

//   try {
//     const selectElement = this.page.locator(selectLocator).first();
//     await selectElement.waitFor({ state: 'visible' });
//     await selectElement.scrollIntoViewIfNeeded();

//     // Select2 rendered span (next sibling)
//     const select2Span = selectElement
//       .locator('xpath=following-sibling::span[contains(@class,"select2")]')
//       .first();

//     await select2Span.click();

//     // Search input inside dropdown
//     const searchInput = this.page.locator('input.select2-search__field').first();
//     await searchInput.fill(value);

//     // Select option
//     const option = this.page
//       .locator('.select2-results__option')
//       .filter({ hasText: value })
//       .first();

//     await option.waitFor({ state: 'visible', timeout: 10000 });
//     await option.click();

//     console.log(`✅ Selected "${value}"`);
//     return true;

//   } catch (error: any) {
//     const message = `Error selecting "${value}": ${error.message}`;

//     if (strict) throw new Error(message);

//     console.log(`⚠️ ${message}`);

//     // Optional chaining safe call
//     await this.closeDropdown?.();

//     return false;
//   }
// }
  
  async selectByLocator(
    selectLocator: string,
    value: string,
    strict: boolean = false
  ): Promise<boolean> {
    if (!value) return false;

    console.log(`🔍 Selecting "${value}" in ${selectLocator}`);

    try {
      const selectElement = this.page.locator(selectLocator).first();
      await selectElement.waitFor({ state: 'visible' }).catch(() => {});
      await selectElement.scrollIntoViewIfNeeded().catch(() => {});

      const nativeOption = selectElement.locator('option').filter({ hasText: value }).first();
      if ((await nativeOption.count()) > 0) {
        await selectElement.selectOption({ label: value });
        console.log(`✅ Selected "${value}"`);
        return true;
      }

      const select2Span = selectElement
        .locator('xpath=following-sibling::span[contains(@class,"select2")]')
        .first();

      if ((await select2Span.count()) > 0) {
        await select2Span.click();

        const searchInput = this.page.locator('input.select2-search__field').first();
        await searchInput.fill(value);

        const option = this.page
          .locator('.select2-results__option')
          .filter({ hasText: value })
          .first();

        await option.waitFor({ state: 'visible', timeout: 10000 });
        await option.click();

        console.log(`✅ Selected "${value}"`);
        return true;
      }

      const directText = this.page.getByText(value, { exact: true }).first();
      if (await directText.isVisible().catch(() => false)) {
        await directText.click();
        return true;
      }

      throw new Error(`No matching option found for "${value}"`);

    } catch (error: unknown) {
      const message =
        error instanceof Error ? error.message : String(error);

      if (strict) throw new Error(`Error selecting "${value}": ${message}`);

      console.log(`⚠️ Error selecting "${value}": ${message}`);
      await this.closeDropdown();
      return false;
    }
  }

  // ==============================
  // ✅ Close Dropdown (Escape)
  async closeDropdown(): Promise<void> {
    try {
      await this.page.keyboard.press('Escape');
      await this.page.waitForTimeout(this.defaultTimeout.short);
    } catch {
      // ignore
    }
  }

  // ==============================
  // ✅ Set Timeouts
  // setTimeouts(timeouts: Partial<TimeoutConfig>): void {
  //   this.defaultTimeout = {
  //     ...this.defaultTimeout,
  //     ...timeouts
  //   };

  async selectDropdown(
  selectLocator: string | Locator,
  value: string,
  strict: boolean = false
): Promise<boolean> {
  if (!value) return false;

  const selectElement =
    typeof selectLocator === 'string'
      ? this.page.locator(selectLocator).first()
      : selectLocator.first();

  try {
    await selectElement.waitFor({ state: 'visible' });
    await selectElement.scrollIntoViewIfNeeded();

    const select2Span = selectElement
      .locator('xpath=following-sibling::span[contains(@class,"select2")]')
      .first();

    await select2Span.click();

    const searchInput = this.page.locator('input.select2-search__field').first();
    await searchInput.fill(value);

    const option = this.page
      .locator('.select2-results__option')
      .filter({ hasText: value })
      .first();

    await option.waitFor({ state: 'visible', timeout: 10000 });
    await option.click();

    return true;

  } catch (error) {
    if (strict) throw error;
    await this.closeDropdown();
    return false;
  }
}


// select equipment type 
async selectTicketType(label: string, value: string): Promise<void> {
  // Find the select2 container under the label
  const select2Container = this.page
    .locator(`label:has-text("${label}")`)
    .locator('xpath=following::div[contains(@class,"treeviewStep")][1]')
    .first();

  // Click the select2 trigger to open dropdown
  const select2Trigger = select2Container
    .locator('span.select2-selection')
    .first();

  await select2Trigger.click();
  await this.page.waitForTimeout(500);

  // Wait for dropdown options to appear and click matching option
  const option = this.page
    .locator('.select2-results__option')
    .filter({ hasText: value })
    .first();

  await option.waitFor({ state: 'visible', timeout: 5000 });
  await option.click();

  await this.page.waitForTimeout(300);

  // Verify hidden input has value set
  const hiddenInput = select2Container.locator('input[name="ticketTypeId"]');
  const selectedVal = await hiddenInput.inputValue();
  console.log(`✅ Ticket Type selected, ticketTypeId = ${selectedVal}`);
}


async selectSelect2ByLabel(label: string, value: string): Promise<void> {
  // Open the dropdown
  const trigger = this.page
    .locator(`label:has-text("${label}")`)
    .locator('xpath=following::span[contains(@class,"select2-selection")][1]')
    .first();

  await trigger.scrollIntoViewIfNeeded();
  await trigger.click();
  await this.page.waitForTimeout(500);

  // Type to filter if needed
  const searchBox = this.page.locator('.select2-search__field').last();
  const isSearchVisible = await searchBox.isVisible();
  if (isSearchVisible) {
    await searchBox.fill(value);
    await this.page.waitForTimeout(500);
  }

  // Click matching option
  const option = this.page
    .locator('.select2-results__option')
    .filter({ hasText: value })
    .first();

  await option.waitFor({ state: 'visible', timeout: 5000 });
  await option.click();

  await this.page.waitForTimeout(300);
  console.log(`✅ "${label}" set to "${value}"`);
}


/**
   * Verify toast message after saving
   * @param expectedTitle 
   * @param expectedMessage 
   */
  async verifyToast(expectedTitle: string, expectedMessage: string): Promise<void> {
    // Locate the toast container
    const toast = this.page.locator('.toast.toast-success');
    await expect(toast).toBeVisible();
    await expect(toast.locator('.toast-title')).toHaveText(expectedTitle);
    await expect(toast.locator('.toast-message')).toHaveText(expectedMessage);
    // Optionally log the message for debugging
    const toastMessage = await toast.locator('.toast-message').textContent();
    console.log('Captured toast message:', toastMessage);
    // Optional: verify that the toast disappears after a few seconds
    await expect(toast).toBeHidden({ timeout: 10000 });
  }



  async verifyErrorToast(message: string): Promise<void> {
    const toast = this.page.locator('#toast-container');
    await expect(toast).toBeVisible();
    await expect(toast).toContainText(message);
    console.log(`✅ Toast verified: ${message}`);
  }



  // selectDefault dropdown
  async selectDefaultdropdown(
  locator: string | Locator,
  value: string,
  strict: boolean = false
): Promise<boolean> {
  if (!value) return false;

  try {
    const selectElement =
      typeof locator === 'string'
        ? this.page.locator(locator).first()
        : locator.first();

    await selectElement.waitFor({ state: 'attached' });
    await selectElement.scrollIntoViewIfNeeded();

    // Find the visible Select2 container sibling
    const select2Container = selectElement.locator(
      'xpath=following-sibling::span[contains(@class,"select2-container")]'
    ).first();

    await select2Container.waitFor({ state: 'visible' });
    await select2Container.click();

    // Wait for search input inside the dropdown
    const searchInput = this.page
      .locator('.select2-search--dropdown .select2-search__field')
      .first();
    await searchInput.waitFor({ state: 'visible', timeout: 5000 });
    await searchInput.fill(value);

    // Match option by text
    const option = this.page
      .locator('.select2-results__option')
      .filter({ hasText: value })
      .first();

    await option.waitFor({ state: 'visible', timeout: 10000 });
    await option.click();

    // Verify selection
    const rendered = await select2Container
      .locator('.select2-selection__rendered')
      .textContent();

    const isSelected = rendered?.trim().includes(value) ?? false;

    if (!isSelected && strict) {
      throw new Error(`Value "${value}" was not selected in dropdown`);
    }

    return isSelected;

  } catch (error) {
    await this.page.keyboard.press('Escape');
    if (strict) throw error;
    console.warn(`selectSelect2Dropdown failed for value "${value}":`, error);
    return false;
  }
}



async verifyLoadTime(
    locator: Locator,
    dataLocator: Locator,
    maxLoadTimeSeconds: number = 10,
    name: string = 'Data'
): Promise<number> {

    const startTime = performance.now();

    // Wait for main container
    await locator.waitFor({ state: 'visible' });

    // Wait for actual data
    await dataLocator.first().waitFor({ state: 'visible' });

    const loadTime = performance.now() - startTime;
    const loadTimeSeconds = loadTime / 1000;

    const message =
        `⏱️ ${name} Load Time: ${loadTimeSeconds.toFixed(2)} seconds`;

    if (loadTimeSeconds > maxLoadTimeSeconds) {
        console.log(
            `\x1b[31m${message} - SLOW (Limit: ${maxLoadTimeSeconds}s)\x1b[0m`
        );
    } else {
        console.log(
            `${message} - OK (Limit: ${maxLoadTimeSeconds}s)`
        );
    }

    return loadTime;
}


  






}