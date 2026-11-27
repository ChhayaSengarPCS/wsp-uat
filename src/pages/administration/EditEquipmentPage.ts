import { Page, Locator, expect } from '@playwright/test';

export class EquipmentTypeEditPage {

  readonly page: Page;

  // ================= Buttons =================
  readonly ellipsisButton: Locator;
  readonly editButton: Locator;
  readonly updateButton: Locator;
  readonly cancelButton: Locator;
  readonly clearParentCategoryButton: Locator;

  // ================= Modal =================
  readonly modalTitle: Locator;

  // ================= Form Fields =================
  readonly parentCategoryInput: Locator;
  readonly categoryNameInput: Locator;
  readonly categoryCodeInput: Locator;
  readonly cascadeToggle: Locator;
  readonly showCategoryInInventoryToggle: Locator;
  readonly showCategoryAssetsInLinkedAssetsToggle: Locator;
  readonly categoryPathInput: Locator;
  
  // Financial Information Section
  readonly financialInformationSection: Locator;
  readonly endOfLifeInput: Locator;
  readonly endOfLifeTypeDropdown: Locator;
  readonly depreciationInput: Locator;
  readonly scrapValueInput: Locator;
  readonly scrapValueTypeDropdown: Locator;

  // Category Name Localization Section
  readonly categoryNameLocalizationSection: Locator;
  readonly localizedCategoryNameInput: Locator;
  readonly localizedLanguageDropdown: Locator;
  readonly addLocalizationButton: Locator;
  readonly removeLocalizationButton: Locator;

  constructor(page: Page) {
    this.page = page;

    // ================= Buttons =================
    this.ellipsisButton = page.locator('(//a[@class="edit btn m-0 px-2"])[1]');
    this.editButton = page.getByLabel('Edit').first();
    this.updateButton = page.getByRole('button', { name: 'Update' });
    this.cancelButton = page.getByRole('button', { name: 'Cancel/Clear' });
    this.clearParentCategoryButton = page.locator('a.clear-button[title="Clear"]').first();

    // ================= Modal =================
    this.modalTitle = page.locator('//h1[contains(text(),"Update Category")]');

    // ================= Form Fields =================
    this.parentCategoryInput = page.locator('input[name="parentCategoryId"]').first();
    this.categoryNameInput = page.locator('input[name="categoryName"]');
    this.categoryCodeInput = page.locator('input[name="categoryCode"]');
    this.cascadeToggle = page.locator('input[name="isCasCade"]');
    this.showCategoryInInventoryToggle = page.locator('input[name="isInventoryCategory"]');
    this.showCategoryAssetsInLinkedAssetsToggle = page.locator('input[name="isCategorylinked"]');
    this.categoryPathInput = page.locator('input[name="categoryPath"]');

    // Financial Information Section
    this.financialInformationSection = page.locator('div[data-section-id="85"]');
    this.endOfLifeInput = page.locator('input[name="endOfLife"]');
    this.endOfLifeTypeDropdown = page.locator('select[name="endOfLifeType"]');
    this.depreciationInput = page.locator('input[name="depreciation"]');
    this.scrapValueInput = page.locator('input[name="scrapValue"]');
    this.scrapValueTypeDropdown = page.locator('select[name="scrapValueType"]');

    // Category Name Localization Section
    this.categoryNameLocalizationSection = page.locator('div[data-section-id="31275"]');
    this.localizedCategoryNameInput = page.locator('input[data-name="keyValue"]').last();
    this.localizedLanguageDropdown = page.locator('select[data-name="languageCode"]').last();
    this.addLocalizationButton = page.locator('//div[@data-name="languageCode"]//a[contains(@onclick, "add")]').last();
    this.removeLocalizationButton = page.locator('//div[@data-name="languageCode"]//a[contains(@onclick, "remove")]').last();
  }

  // ================= Navigation Actions =================

  async clickEllipsisButton(): Promise<void> {
    await expect(this.ellipsisButton).toBeVisible();
    await this.ellipsisButton.click();
  }

  async clickEditButton(): Promise<void> {
    await expect(this.editButton).toBeVisible();
    await this.editButton.click();
  }

  async clickUpdateButton(): Promise<void> {
    await expect(this.updateButton).toBeVisible();
    await this.updateButton.click();
  }

  async clickCancelButton(): Promise<void> {
    await expect(this.cancelButton).toBeVisible();
    await this.cancelButton.click();
  }

  // ================= Modal Verification =================

  async verifyModalVisible(): Promise<void> {
    await expect(this.modalTitle).toBeVisible({ timeout: 20000 });
  }

  // ================= Get Pre-filled Values =================

  async getCategoryName(): Promise<string> {
    await this.categoryNameInput.waitFor({ state: 'visible' });
    const value = await this.categoryNameInput.inputValue();
    console.log(`Pre-filled Category Name: ${value}`);
    return value.trim();
  }

  async getCategoryCode(): Promise<string> {
    await this.categoryCodeInput.waitFor({ state: 'visible' });
    const value = await this.categoryCodeInput.inputValue();
    console.log(`Pre-filled Category Code: ${value}`);
    return value.trim();
  }

  async getCascadeStatus(): Promise<boolean> {
    await this.cascadeToggle.waitFor({ state: 'visible' });
    const isChecked = await this.cascadeToggle.isChecked();
    console.log(`Pre-filled Cascade Status: ${isChecked ? 'Yes' : 'No'}`);
    return isChecked;
  }

  async getShowCategoryInInventoryStatus(): Promise<boolean> {
    await this.showCategoryInInventoryToggle.waitFor({ state: 'visible' });
    const isChecked = await this.showCategoryInInventoryToggle.isChecked();
    console.log(`Pre-filled Show Category in Inventory: ${isChecked ? 'Yes' : 'No'}`);
    return isChecked;
  }

  async getShowCategoryAssetsInLinkedAssetsStatus(): Promise<boolean> {
    await this.showCategoryAssetsInLinkedAssetsToggle.waitFor({ state: 'visible' });
    const isChecked = await this.showCategoryAssetsInLinkedAssetsToggle.isChecked();
    console.log(`Pre-filled Show Category Assets in Linked Assets: ${isChecked ? 'Yes' : 'No'}`);
    return isChecked;
  }

  async getCategoryPath(): Promise<string> {
    const value = await this.categoryPathInput.inputValue();
    console.log(`Pre-filled Category Path: ${value}`);
    return value.trim();
  }

  async getEndOfLife(): Promise<string> {
    await this.endOfLifeInput.waitFor({ state: 'visible' });
    const value = await this.endOfLifeInput.inputValue();
    console.log(`Pre-filled End of Life: ${value}`);
    return value.trim();
  }

  async getEndOfLifeType(): Promise<string> {
    const selectedOption = await this.endOfLifeTypeDropdown.locator('option[selected]').innerText();
    console.log(`Pre-filled End of Life Type: ${selectedOption}`);
    return selectedOption.trim();
  }

  async getDepreciation(): Promise<string> {
    await this.depreciationInput.waitFor({ state: 'visible' });
    const value = await this.depreciationInput.inputValue();
    console.log(`Pre-filled Depreciation: ${value}`);
    return value.trim();
  }

  async getScrapValue(): Promise<string> {
    await this.scrapValueInput.waitFor({ state: 'visible' });
    const value = await this.scrapValueInput.inputValue();
    console.log(`Pre-filled Scrap Value: ${value}`);
    return value.trim();
  }

  async getScrapValueType(): Promise<string> {
    const selectedOption = await this.scrapValueTypeDropdown.locator('option[selected]').innerText();
    console.log(`Pre-filled Scrap Value Type: ${selectedOption}`);
    return selectedOption.trim();
  }

  async getLocalizedCategoryName(): Promise<string> {
    await this.localizedCategoryNameInput.waitFor({ state: 'visible' });
    const value = await this.localizedCategoryNameInput.inputValue();
    console.log(`Pre-filled Localized Category Name: ${value}`);
    return value.trim();
  }

  async getLocalizedLanguage(): Promise<string> {
    const selectedOption = await this.localizedLanguageDropdown.locator('option[selected]').innerText();
    console.log(`Pre-filled Localized Language: ${selectedOption}`);
    return selectedOption.trim();
  }

  // ================= Verification Methods =================

  async verifyCategoryName(expected: string): Promise<void> {
    const actual = await this.getCategoryName();
    expect(actual).toBe(expected);
  }

  async verifyCategoryCode(expected: string): Promise<void> {
    const actual = await this.getCategoryCode();
    expect(actual).toBe(expected);
  }

  async verifyCascade(expected: boolean): Promise<void> {
    const actual = await this.getCascadeStatus();
    expect(actual).toBe(expected);
  }

  async verifyCascadeText(expected: string): Promise<void> {
    const isChecked = await this.getCascadeStatus();
    const actualText = isChecked ? 'Yes' : 'No';
    expect(actualText).toBe(expected);
  }

  async verifyShowCategoryInInventory(expected: boolean): Promise<void> {
    const actual = await this.getShowCategoryInInventoryStatus();
    expect(actual).toBe(expected);
  }

  async verifyShowCategoryInInventoryText(expected: string): Promise<void> {
    const isChecked = await this.getShowCategoryInInventoryStatus();
    const actualText = isChecked ? 'Yes' : 'No';
    expect(actualText).toBe(expected);
  }

  async verifyShowCategoryAssetsInLinkedAssets(expected: boolean): Promise<void> {
    const actual = await this.getShowCategoryAssetsInLinkedAssetsStatus();
    expect(actual).toBe(expected);
  }

  async verifyShowCategoryAssetsInLinkedAssetsText(expected: string): Promise<void> {
    const isChecked = await this.getShowCategoryAssetsInLinkedAssetsStatus();
    const actualText = isChecked ? 'Yes' : 'No';
    expect(actualText).toBe(expected);
  }

  async verifyCategoryPath(expected: string): Promise<void> {
    const actual = await this.getCategoryPath();
    expect(actual).toBe(expected);
  }

  async verifyEndOfLife(expected: string): Promise<void> {
    const actual = await this.getEndOfLife();
    expect(actual).toBe(expected);
  }

  async verifyEndOfLifeType(expected: string): Promise<void> {
    const actual = await this.getEndOfLifeType();
    expect(actual).toBe(expected);
  }

  async verifyDepreciation(expected: string): Promise<void> {
    const actual = await this.getDepreciation();
    expect(actual).toBe(expected);
  }

  async verifyScrapValue(expected: string): Promise<void> {
    const actual = await this.getScrapValue();
    expect(actual).toBe(expected);
  }

  async verifyScrapValueType(expected: string): Promise<void> {
    const actual = await this.getScrapValueType();
    expect(actual).toBe(expected);
  }

  async verifyLocalizedCategoryName(expected: string): Promise<void> {
    const actual = await this.getLocalizedCategoryName();
    expect(actual).toBe(expected);
  }

  async verifyLocalizedLanguage(expected: string): Promise<void> {
    const actual = await this.getLocalizedLanguage();
    expect(actual).toBe(expected);
  }

  // ================= Combined Verification Method =================

  async verifyAllPrefilledValues(expectedData: {
    categoryName?: string;
    categoryCode?: string;
    cascade?: string;
    showInInventory?: string;
    showInLinkedAssets?: string;
    categoryPath?: string;
    endOfLife?: string;
    endOfLifeType?: string;
    depreciation?: string;
    scrapValue?: string;
    scrapValueType?: string;
    localizedCategoryName?: string;
    localizedLanguage?: string;
  }): Promise<void> {
    
    console.log('=== Verifying All Pre-filled Values ===');

    if (expectedData.categoryName !== undefined) {
      await this.verifyCategoryName(expectedData.categoryName);
    }

    if (expectedData.categoryCode !== undefined) {
      await this.verifyCategoryCode(expectedData.categoryCode);
    }

    if (expectedData.cascade !== undefined) {
      await this.verifyCascadeText(expectedData.cascade);
    }

    if (expectedData.showInInventory !== undefined) {
      await this.verifyShowCategoryInInventoryText(expectedData.showInInventory);
    }

    if (expectedData.showInLinkedAssets !== undefined) {
      await this.verifyShowCategoryAssetsInLinkedAssetsText(expectedData.showInLinkedAssets);
    }

    if (expectedData.categoryPath !== undefined) {
      await this.verifyCategoryPath(expectedData.categoryPath);
    }

    if (expectedData.endOfLife !== undefined) {
      await this.verifyEndOfLife(expectedData.endOfLife);
    }

    if (expectedData.endOfLifeType !== undefined) {
      await this.verifyEndOfLifeType(expectedData.endOfLifeType);
    }

    if (expectedData.depreciation !== undefined) {
      await this.verifyDepreciation(expectedData.depreciation);
    }

    if (expectedData.scrapValue !== undefined) {
      await this.verifyScrapValue(expectedData.scrapValue);
    }

    if (expectedData.scrapValueType !== undefined) {
      await this.verifyScrapValueType(expectedData.scrapValueType);
    }

    if (expectedData.localizedCategoryName !== undefined) {
      await this.verifyLocalizedCategoryName(expectedData.localizedCategoryName);
    }

    if (expectedData.localizedLanguage !== undefined) {
      await this.verifyLocalizedLanguage(expectedData.localizedLanguage);
    }

    console.log('=== All Pre-filled Values Verified Successfully ===');
  }

  // ================= Edit Actions =================

  async fillCategoryName(value: string): Promise<void> {
    await this.categoryNameInput.clear();
    await this.categoryNameInput.fill(value);
  }

  async fillCategoryCode(value: string): Promise<void> {
    await this.categoryCodeInput.clear();
    await this.categoryCodeInput.fill(value);
  }

  async setCascade(value: boolean): Promise<void> {
    const isCurrentlyChecked = await this.cascadeToggle.isChecked();
    if (isCurrentlyChecked !== value) {
      await this.cascadeToggle.click();
    }
  }

  async fillEndOfLife(value: string): Promise<void> {
    await this.endOfLifeInput.clear();
    await this.endOfLifeInput.fill(value);
  }

  async selectEndOfLifeType(value: string): Promise<void> {
    await this.endOfLifeTypeDropdown.selectOption({ label: value });
  }

  async fillDepreciation(value: string): Promise<void> {
    await this.depreciationInput.clear();
    await this.depreciationInput.fill(value);
  }

  async fillScrapValue(value: string): Promise<void> {
    await this.scrapValueInput.clear();
    await this.scrapValueInput.fill(value);
  }

  async selectScrapValueType(value: string): Promise<void> {
    await this.scrapValueTypeDropdown.selectOption({ label: value });
  }

  async fillLocalizedCategoryName(value: string): Promise<void> {
    await this.localizedCategoryNameInput.clear();
    await this.localizedCategoryNameInput.fill(value);
  }

  async selectLocalizedLanguage(value: string): Promise<void> {
    await this.localizedLanguageDropdown.selectOption({ label: value });
  }
}