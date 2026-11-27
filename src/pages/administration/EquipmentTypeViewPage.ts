import { Page, Locator, expect } from '@playwright/test';

export class EquipmentTypeViewPage {

  readonly page: Page;

  // ================= Buttons =================
  readonly ellipsisButton: Locator;
  readonly viewButton: Locator;
  readonly editButton: Locator;

  // ================= Modal =================
  readonly modalTitle: Locator;
  readonly cancelButton: Locator;

  // ================= View Form Locators =================
  readonly categoryNameValue: Locator;
  readonly categoryCodeValue: Locator;
  readonly parentCategoryValue : Locator;
  readonly cascadeValue: Locator;
  readonly categoryPathValue: Locator;
  readonly endOfLifeValue: Locator;
  readonly depreciationValue: Locator;
  readonly scrapValueValue: Locator;
  readonly createdByValue: Locator;
  readonly localizedCategoryName : Locator;
  readonly localizedLanguage : Locator;

  constructor(page: Page) {

    this.page = page;

    // ================= Buttons =================
    this.ellipsisButton =
      page.locator('(//a[@class="edit btn m-0 px-2"])[1]');

    this.viewButton = page.getByLabel('View').first();

    this.editButton = page.getByLabel('Edit').first();

    // ================= Modal =================
    this.modalTitle = page.locator('//h1[contains(text(),"Update Category")]');

    this.cancelButton = page.getByRole('button', {name: 'Cancel/Clear'});

    // ================= View Form Locators =================

    this.categoryNameValue = page.locator('//label[normalize-space()="Category Name"]/following-sibling::label');
     this.parentCategoryValue = page.locator('//label[normalize-space()="Parent Category"]/following-sibling::label');
    this.categoryCodeValue = page.locator('//label[normalize-space()="Category Code"]/following-sibling::label');

    this.cascadeValue = page.locator('//label[normalize-space()="Cascade"]/parent::div/following-sibling::div//label');

    this.categoryPathValue = page.locator('//label[normalize-space()="Category Path"]/following-sibling::label');

    this.endOfLifeValue = page.locator('//label[normalize-space()="End of Life"]/following-sibling::label');

    this.depreciationValue = page.locator('//label[normalize-space()="Depreciation %"]/following-sibling::label');

    this.scrapValueValue = page.locator('//label[normalize-space()="Scrap Value"]/following-sibling::label');

    this.createdByValue = page.locator('//label[normalize-space()="Created By"]/following-sibling::label');

    this.localizedCategoryName = this.page.locator('(//div[@role="row"])[last()]//div[@col-id="107828"]//span');
    this.localizedLanguage = this.page.locator('(//div[@role="row"])[last()]//div[@col-id="107829"]//span');
  
  }

  // ================= Actions =================

  async clickEllipsisButton(): Promise<void> {
    await expect(this.ellipsisButton).toBeVisible();
    await this.ellipsisButton.click();
  }

  async clickViewButton(): Promise<void> {
    await expect(this.viewButton).toBeVisible();
    await this.viewButton.click();
  }

  async clickEditButton(): Promise<void> {
    await expect(this.editButton).toBeVisible();
    await this.editButton.click();
  }

  async clickCancelButton(): Promise<void> {
    await expect(this.cancelButton).toBeVisible();
    await this.cancelButton.click();
  }

  // ================= Modal Verification =================

  async verifyModalVisible(): Promise<void> {

    await expect(this.modalTitle).toBeVisible({
      timeout: 20000
    });

  }
   async getValue(locator: Locator): Promise<string> {
    const value = await locator.innerText();
    console.log(`🔍 Value: ${value}`);
    // return value.trim();
    // ❌ No trim — return as it is
    return value;
  }

   // action - verify the parent location name 
  async verifyViewFormParentCategory(expected: string) {
    const actual = await this.getValue(this.parentCategoryValue);
    expect(actual).toContain(expected);
  }

  // ================= Category Name =================

  async getCategoryName(): Promise<string> {

    const actualCategoryName = await this.categoryNameValue.innerText();

    console.log(
      `Actual Category Name: ${actualCategoryName}`
    );

    return actualCategoryName.trim();
  }

  async verifyCategoryName(expected: string): Promise<void> {

    const actual = await this.getCategoryName();

    expect(actual).toBe(expected);

  }

  // ================= Category Code =================

  async getCategoryCode(): Promise<string> {

    const actualCategoryCode =
      await this.categoryCodeValue.innerText();

    console.log(
      `Actual Category Code: ${actualCategoryCode}`
    );

    return actualCategoryCode.trim();
  }


  // ===============================
  async verifyCategoryCode(expected: string): Promise<void> {

    const actual = await this.getCategoryCode();

    expect(actual).toBe(expected);

  }

  // ================= Cascade =================

  async getCascade(): Promise<string> {

    const actualCascade =
      await this.cascadeValue.innerText();

    console.log(
      `Actual Cascade: ${actualCascade}`
    );

    return actualCascade.trim();
  }

  async verifyCascade(expected: string): Promise<void> {
    await expect(this.page.locator('div[data-control-id="102035"]')).toBeVisible();

    const actualCascade = await this.page
      .locator('div[data-control-id="102035"] label.fs-5.text-muted')
      .innerText();

    console.log(`Actual Cascade: ${actualCascade}`);
    expect(actualCascade.trim()).toBe(expected);

    // const actual = await this.getCascade();

    // expect(actual).toBe(expected);

  }

   async verifyCategoryInventoryModule(expected: string): Promise<void> {
    await expect(this.page.locator('div[data-control-id="107141"]')).toBeVisible();

    const actualCascade = await this.page
      .locator('div[data-control-id="107141"] label.fs-5.text-muted')
      .innerText();

    console.log(`Actual Cascade: ${actualCascade}`);
    expect(actualCascade.trim()).toBe(expected);

    // const actual = await this.getCascade();

    // expect(actual).toBe(expected);

  }
  
   async verifyCategoryAssetsInLinkedAssets(expected: string): Promise<void> {
    await expect(this.page.locator('div[data-control-id="185038"]')).toBeVisible();

    const actualCascade = await this.page
      .locator('div[data-control-id="185038"] label.fs-5.text-muted')
      .innerText();

    console.log(`Actual Cascade: ${actualCascade}`);
    expect(actualCascade.trim()).toBe(expected);

    // const actual = await this.getCascade();

    // expect(actual).toBe(expected);

  }

  // ================= Category Path =================

  async getCategoryPath(): Promise<string> {

    const actualCategoryPath =
      await this.categoryPathValue.innerText();

    console.log(
      `Actual Category Path: ${actualCategoryPath}`
    );

    return actualCategoryPath.trim();
  }

  async verifyCategoryPath(expected: string): Promise<void> {

    const actual = await this.getCategoryPath();

    expect(actual).toBe(expected);

  }

  // ================= End Of Life =================

  async getEndOfLife(): Promise<string> {

    const actualEndOfLife =
      await this.endOfLifeValue.innerText();

    console.log(
      `Actual End Of Life: ${actualEndOfLife}`
    );

    return actualEndOfLife.trim();
  }

  async verifyEndOfLife(expected: string): Promise<void> {

    const actual = await this.getEndOfLife();

    expect(actual).toContain(expected);

  }

  // ================= Depreciation =================

  async getDepreciation(): Promise<string> {

    const actualDepreciation =
      await this.depreciationValue.innerText();

    console.log(
      `Actual Depreciation: ${actualDepreciation}`
    );

    return actualDepreciation.trim();
  }

  async verifyDepreciation(expected: string): Promise<void> {

    const actual = await this.getDepreciation();

    expect(actual).toContain(expected);

  }

  // ================= Scrap Value =================

  async getScrapValue(): Promise<string> {

    const actualScrapValue =
      await this.scrapValueValue.innerText();

    console.log(
      `Actual Scrap Value: ${actualScrapValue}`
    );

    return actualScrapValue.trim();
  }

  async verifyScrapValue(expected: string): Promise<void> {

    const actual = await this.getScrapValue();

    expect(actual).toContain(expected);

  }

  // ================= Created By =================

  async getCreatedBy(): Promise<string> {

    const actualCreatedBy =
      await this.createdByValue.innerText();

    console.log(
      `Actual Created By: ${actualCreatedBy}`
    );

    return actualCreatedBy.trim();
  }

  async verifyCreatedBy(expected: string): Promise<void> {

    const actual = await this.getCreatedBy();

    expect(actual).toBe(expected);

  }

  async getLocalizedCategoryName(): Promise<string> {
  await this.localizedCategoryName.waitFor({ state: 'visible' });
  return (await this.localizedCategoryName.innerText()).trim();
}

async getLocalizedLanguage(): Promise<string> {
  await this.localizedLanguage.waitFor({ state: 'visible' });
  return (await this.localizedLanguage.innerText()).trim();
}

async verifyLocalizedCategoryName(expected: string): Promise<void> {
  const actual = await this.getLocalizedCategoryName();
  console.log(`Localized Category Name: ${actual}`);
  expect(actual).toBe(expected);
}

async verifyLocalizedLanguage(expected: string): Promise<void> {
  const actual = await this.getLocalizedLanguage();
  console.log(`Localized Language: ${actual}`);
  expect(actual).toBe(expected);
}

}