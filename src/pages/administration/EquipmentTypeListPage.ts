import { Page, Locator, expect } from '@playwright/test';

export class EquipmentTypeListPage {
  readonly page: Page;

  // ===== Grid Base =====


  // ===== Filters ===== (optional - add if present in UI)
  readonly categoryNameFilterInput: Locator;


  // ===== Columns (First Row) =====
  readonly parentCategoryFirstRow: Locator;
  readonly categoryNameFirstRow: Locator;
  readonly categoryCodeFirstRow: Locator;
  readonly cascadeFirstRow: Locator;
  readonly showCategoryInInventoryModuleFirstRow: Locator;
  readonly categoryPathFirstRow: Locator;
  readonly showCategoryAssetsInLinkedAssetsDropdownFirstRow: Locator

  readonly endOfLifeFirstRow: Locator;
  readonly depreciationFirstRow: Locator;
  readonly scrapValueFirstRow: Locator;
  readonly createdByFirstRow: Locator;
  readonly createdDateFirstRow: Locator;



  // ===== Action Buttons =====
  readonly ellipsisButton: Locator;
  readonly viewButton: Locator;
  readonly viewFormModalTitle: Locator;
  readonly editButton: Locator;
  readonly deleteButton: Locator;
  readonly copyButton: Locator;
  readonly yesButton: Locator;
  readonly deletedHeading: Locator;

  constructor(page: Page) {
    this.page = page;

    // ===== Grid =====


    // ===== Filters (update if available in your UI) =====
    this.categoryNameFilterInput = page.locator('//input[@aria-label="Category Name Filter Input"]');

    // ===== Columns (use col-id from your DOM) =====
    this.parentCategoryFirstRow = page.locator('//div[@row-index="0"]//div[@col-id="102031"]');
    this.categoryNameFirstRow = page.locator('//div[@row-index="0"]//div[@col-id="102032"]');
    this.categoryCodeFirstRow = page.locator('//div[@row-index="0"]//div[@col-id="102033"]');
    this.cascadeFirstRow = page.locator('//div[@row-index="0"]//div[@col-id="102035"]');
    this.showCategoryInInventoryModuleFirstRow = page.locator('//div[@row-index="0"]//div[@col-id="107141"]');
    this.categoryPathFirstRow = page.locator('//div[@row-index="0"]//div[@col-id="106505"]');
    this.showCategoryAssetsInLinkedAssetsDropdownFirstRow = page.locator('//div[@row-index="0"]//div[@col-id="185038"]');
    this.endOfLifeFirstRow = page.locator('//div[@row-index="0"]//div[@col-id="103575"]');
    this.depreciationFirstRow = page.locator('//div[@row-index="0"]//div[@col-id="100416"]');
    this.scrapValueFirstRow = page.locator('//div[@row-index="0"]//div[@col-id="103577"]');
    this.createdByFirstRow = page.locator('//div[@row-index="0"]//div[@col-id="103005"]');
    this.createdDateFirstRow = page.locator('//div[@row-index="0"]//div[@col-id="103004"]');


    // ===== Actions =====
    this.ellipsisButton = page.locator('xpath=(//a[@class="edit btn m-0 px-2"])[1]');
    this.viewButton = page.locator('xpath = //a[@aria-label="View"][1]');
    this.viewFormModalTitle = page.locator('//h1[text() = "Update Category"]');
    this.copyButton = page.locator('xpath = //a[@aria-label="Copy"][1]');
    this.editButton = page.locator('xpath = //a[@aria-label="Edit"][1]');


    this.deleteButton = page.locator('xpath = //a[@aria-label="Delete"][1]');
    this.yesButton = page.locator('//button[text() = "Yes"]');
    this.deletedHeading = page.locator('//h2[text() = "Do you want to delete the selected record(s)?"]');
  }

  // select default view
  async selectDefaultView(value: string) {
    // const defaultview = this.page.locator('//select[@data-key="customViewId"]');
    const defaultview = this.page.locator('[data-key="customViewId"] + span .select2-selection').first();
    await defaultview.waitFor({ state: 'visible', timeout: 5000 });
    await defaultview.click();

    const searchbox = this.page.locator('//input[@role="searchbox"]');
    await searchbox.waitFor({ state: 'visible', timeout: 5000 });

    //  use variable, not string
    await searchbox.fill(value);

    //  fix XPath (add quotes)
    const option = this.page.locator(`//li[text()="${value}"]`);
    await option.waitFor({ state: 'visible', timeout: 5000 });

    await option.click();

    // optional - close dropdown
    await this.page.locator('body').click();
  }


  async waitForGridToLoad() {
    const overlay = this.page.locator('.ag-overlay-loading-center');

    if (await overlay.isVisible().catch(() => false)) {
      await overlay.waitFor({ state: 'hidden', timeout: 10000 });
    }

    const rows = this.page.locator('.ag-center-cols-container .ag-row');
    await rows.first().waitFor({ state: 'visible', timeout: 10000 });

    // 👇 optional micro-wait
    await this.page.waitForTimeout(200);
  }



  // filter the row based on assset name
  async filtercategoryNameFilterInput(value: string) {
    await this.categoryNameFilterInput.fill(value);
    await this.page.waitForTimeout(1500);
  }
  
  async filterInputCategoryName(value: string): Promise<void> {
    await this.categoryNameFilterInput.fill(value);
    await this.waitForGridUpdate();
  }

  async waitForGridUpdate(): Promise<void> {
    await this.page.locator('.ag-row').first().waitFor({ state: 'visible' });
  }
  
  // ==============================
  // ✅ Get Values
  // ==============================




  // Reuse able Method - Get value .
  async getValue(locator: Locator, fieldName?: string): Promise<string> {
    const value = await locator.innerText();

    if (fieldName) {
      console.log(`🔍 ${fieldName}: ${value}`);
    } else {
      console.log(`🔍 Value: ${value}`);
    }

    return value.trim();
  }



  // action - verify the asset name 
  async verifyCategoryName(expected: string) {
    const actual = await this.getValue(this.categoryNameFirstRow, 'Category Name');
    expect(actual).toContain(expected);
  }



  async verifyParentCategoryName(expected: string) {
    const actual = await this.getValue(this.parentCategoryFirstRow, 'Parent Category')
    expect(actual).toContain(expected);

  }

  async verifyCategoryCode(expected: string) {
    const actual = await this.getValue(this.categoryCodeFirstRow, 'Category Code');
    expect(actual).toContain(expected);
  }
  async verifyCascade(expected: string) {
    const actual = await this.getValue(this.cascadeFirstRow, 'Cascade')
    expect(actual).toContain(expected);
  }

  async verifyCategoryInventoryModule(expected: string) {
    const actual = await this.getValue(this.showCategoryInInventoryModuleFirstRow, 'Show Category InInventory Module');
    expect(actual).toContain(expected);
  }


  async scrollToCategoryPath(): Promise<void> {
    await this.page.waitForTimeout(2000); // Wait for grid to load
    await this.showCategoryInInventoryModuleFirstRow.click();
    let attempts = 0; const maxAttempts = 30;
    while (!(await this.depreciationFirstRow.isVisible())) {
      await this.page.keyboard.press('ArrowRight');
      await this.page.waitForTimeout(500);
      attempts++;
    }
    if (await this.depreciationFirstRow.isVisible()) {
      await this.depreciationFirstRow.click();
    } else {
      throw new Error('depreciation FirstRow not found after scrolling with ArrowRight');
    }
  }

  async verifycategoryPath(expected: string) {
    const actual = await this.getValue(this.categoryPathFirstRow, 'Category Path');
    expect(actual).toContain(expected);
  }

  async verifyParentCategoryPath(parent: string, child: string) {
  const actual = await this.getValue(this.categoryPathFirstRow, 'Category Path');

  const normalize = (text: string) => text.replace(/\s+/g, '');

  expect(normalize(actual)).toBe(normalize(`${parent}>${child}`));
}



  async verifyCategoryAssetInLinkedAssets(expected: string) {
    const actual = await this.getValue(this.showCategoryAssetsInLinkedAssetsDropdownFirstRow, 'Show these category assets in Linked Assets dropdown')
    expect(actual).toContain(expected)
  }


  async verifyEndOfLife(expected: string) {
    const actual = await this.getValue(this.endOfLifeFirstRow, 'End Of Life')
    expect(actual).toContain(expected)
  }

  async scrollToEndOfLifeScrapValueFirstRow(): Promise<void> {
    await this.page.waitForTimeout(3000); // Wait for grid to load
    await this.endOfLifeFirstRow.click();
    let attempts = 0; const maxAttempts = 30;
    while (!(await this.scrapValueFirstRow.isVisible())) {
      await this.page.keyboard.press('ArrowRight');
      await this.page.waitForTimeout(500);
      attempts++;
    }
    if (await this.scrapValueFirstRow.isVisible()) {
      await this.scrapValueFirstRow.click();
    } else {
      throw new Error('Scrap Value not found after scrolling with ArrowRight');
    }
  }


  async verifyDepreciation(expected: string) {
    const actual = await this.getValue(this.depreciationFirstRow, 'Depreciation %')
    expect(actual).toContain(expected)
  }
  async verifyScrapValue(expected: string) {
    const actual = await this.getValue(this.scrapValueFirstRow, 'Scrap Value')
    expect(actual).toContain(expected)
  }

  async verifyCreatedBy(expected: string) {
    const actual = await this.getValue(this.createdByFirstRow, 'Created By')
    expect(actual).toContain(expected)
  }




  // ==============================
  // ✅ Validation
  // ==============================


  async validateCreatedDate(): Promise<void> {


    // ✅ Now get Created Date
    const raw = (await this.createdDateFirstRow.textContent())?.trim() || '';
    console.log(`Raw Created Date: ${raw}`);

    const uiDate = raw.split(' ')[0];

    const today = new Date();
    const currentDate = `${String(today.getDate()).padStart(2, '0')}/${String(
      today.getMonth() + 1
    ).padStart(2, '0')}/${today.getFullYear()}`;

    console.log(`UI Date: ${uiDate}`);
    console.log(`Expected Date: ${currentDate}`);

    expect(uiDate).toBe(currentDate);
  }













  // ==============================
  // ✅ Actions
  // ==============================

  async clickEllipsis() {
    await this.ellipsisButton.click();
  }

  async clickView() {
    await this.viewButton.click();
  }

  async verifyModalVisible() {
    await this.viewFormModalTitle.isVisible();
  }

  async clickEdit() {
    await this.editButton.click();
  }


  async clickRestore() {
    await this.copyButton.click();
  }


  // All delete case - this deleted Asset is not present in list.
  async clickDelete() {
    await this.deleteButton.click();
  }

  async clickDeleteYesButton() {
    await this.yesButton.click();
  }

  async verifyDeletedHeading() {
    await this.deletedHeading.isVisible();
  }

  // Delete Case verify ----
  async verifyEquipmentTypeNotPresent(expectedAsset: string): Promise<void> {
    const rowCount = await this.page.locator('.ag-center-cols-container .ag-row').count();

    // ✅ No rows = asset not present
    if (rowCount === 0) {
      console.log('✅ Asset is not present in equipment type list');
      return;
    }

    // ✅ Row exists → get value
    const actualAsset = await this.getValue(this.categoryNameFirstRow, 'Category Name');;

    if (actualAsset === expectedAsset) {
      console.log('❌ Category  is present');
    } else {
      console.log('✅ Category is not present in equipment type list');
    }
  }


  // ================= VIEW FORM VALIDATION =================
  async verifyViewFormModalVisible() {
    await expect(this.viewFormModalTitle).toBeVisible({ timeout: 20000 });
  }

  async verifyViewFormData(expectedData: {
    categoryName?: string;
    categoryCode?: string;
    cascade?: string;
    categoryPath?: string;
    endOfLife?: string;
    depreciation?: string;
    scrapValue?: string;
    createdBy?: string;
  }): Promise<void> {

    // ===== Category Name =====
    if (expectedData.categoryName) {
      const actualCategoryName = await this.page
        .locator('//label[normalize-space()="Category Name"]/following-sibling::label')
        .innerText();

      console.log(`Actual Category Name: ${actualCategoryName}`);
      expect(actualCategoryName.trim()).toBe(expectedData.categoryName);
    }

    // ===== Category Code =====
    if (expectedData.categoryCode) {
      const actualCategoryCode = await this.page
        .locator('//label[normalize-space()="Category Code"]/following-sibling::label')
        .innerText();

      console.log(`Actual Category Code: ${actualCategoryCode}`);
      expect(actualCategoryCode.trim()).toBe(expectedData.categoryCode);
    }

    // ===== Cascade =====
    if (expectedData.cascade) {
      await expect(this.page.locator('div[data-control-id="102035"]')).toBeVisible();

      const actualCascade = await this.page
        .locator('div[data-control-id="102035"] label.fs-5.text-muted')
        .innerText();

      console.log(`Actual Cascade: ${actualCascade}`);
      expect(actualCascade.trim()).toBe(expectedData.cascade);
    }

    // ===== Category Path =====
    if (expectedData.categoryPath) {
      const actualCategoryPath = await this.page
        .locator('//label[normalize-space()="Category Path"]/following-sibling::label')
        .innerText();

      console.log(`Actual Category Path: ${actualCategoryPath}`);
      expect(actualCategoryPath.trim()).toBe(expectedData.categoryPath);
    }

    // ===== End Of Life =====
    if (expectedData.endOfLife) {
      const actualEndOfLife = await this.page
        .locator('//label[normalize-space()="End of Life"]/following-sibling::label')
        .innerText();

      console.log(`Actual End Of Life: ${actualEndOfLife}`);
      expect(actualEndOfLife.trim()).toContain(expectedData.endOfLife);
    }

    // ===== Depreciation =====
    if (expectedData.depreciation) {
      const actualDepreciation = await this.page
        .locator('//label[normalize-space()="Depreciation %"]/following-sibling::label')
        .innerText();

      console.log(`Actual Depreciation: ${actualDepreciation}`);
      expect(actualDepreciation.trim()).toContain(expectedData.depreciation);
    }

    // ===== Scrap Value =====
    if (expectedData.scrapValue) {
      const actualScrapValue = await this.page
        .locator('//label[normalize-space()="Scrap Value"]/following-sibling::label')
        .innerText();

      console.log(`Actual Scrap Value: ${actualScrapValue}`);
      expect(actualScrapValue.trim()).toContain(expectedData.scrapValue);
    }

    // ===== Created By =====
    if (expectedData.createdBy) {
      const actualCreatedBy = await this.page
        .locator('//label[normalize-space()="Created By"]/following-sibling::label')
        .innerText();

      console.log(`Actual Created By: ${actualCreatedBy}`);
      expect(actualCreatedBy.trim()).toBe(expectedData.createdBy);
    }
  }






}