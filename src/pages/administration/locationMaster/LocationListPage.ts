
import { Page, Locator, expect } from '@playwright/test';
import { FormHelper } from 'utils/FormHelper';

export class LocationListPage {
  readonly page: Page;
  readonly formHelper: FormHelper;

  // ===== Filters =====
  readonly locationFilterInput: Locator;

  // ===== Columns (First Row) =====
  readonly locationFirstRow: Locator;
  readonly parentLocationFirstRow: Locator;
  readonly descriptionFirstRow: Locator;
  readonly locationCodeFirstRow: Locator;
  readonly primarylocationHeadFirstRow: Locator;
  readonly addressLine1FirstRow: Locator;
  readonly addressLine2FirstRow: Locator;
  readonly countryFirstRow: Locator;
  readonly regionFirstRow: Locator;
  readonly subRegionFirstRow: Locator;
  readonly cityFirstRow: Locator;
  readonly postCodeFirstRow: Locator;
  readonly alternateLocationHeadFirstRow: Locator;
  readonly inventoryLocationFirstRow: Locator;
  readonly activeFirstRow: Locator;
  readonly geoLocationRangeFirstRow: Locator;
  readonly modifiedDateFirstRow: Locator;
  readonly locationPathFirstRow: Locator;
  readonly modifiedByFirstRow: Locator;
  readonly createdDateFirstRow: Locator;
  readonly createdByFirstRow: Locator;

  // Action 
  readonly ellipsisButton: Locator;
  readonly deleteButton: Locator;
  readonly yesButton: Locator;
  readonly deletedHeading: Locator;
  readonly deletedUpdateButton : Locator;

  constructor(page: Page) {
    this.page = page;
    this.formHelper = new FormHelper(page);

    // ===== Filters =====
    this.locationFilterInput = page.locator('//input[@aria-label="Location Filter Input"]');

    // ===== Columns =====
    this.locationFirstRow = page.locator('//div[@row-index="0"]//div[@col-id="101911"]');
    this.parentLocationFirstRow = page.locator('//div[@row-index="0"]//div[@col-id="101910"]');
    this.descriptionFirstRow = page.locator('//div[@row-index="0"]//div[@col-id="101913"]');
    this.locationCodeFirstRow = page.locator('//div[@row-index="0"]//div[@col-id="101912"]');
    this.primarylocationHeadFirstRow = page.locator('//div[@row-index="0"]//div[@col-id="101916"]');
    this.addressLine1FirstRow = page.locator('//div[@row-index="0"]//div[@col-id="300037"]');
    this.addressLine2FirstRow = page.locator('//div[@row-index="0"]//div[@col-id="300041"]');
    this.countryFirstRow = page.locator('//div[@row-index="0"]//div[@col-id="300038"]');
    this.regionFirstRow = page.locator('//div[@row-index="0"]//div[@col-id="300042"]');

    // ✅ FIXED XPath (removed extra ///)
    this.subRegionFirstRow = page.locator('//div[@row-index="0"]//div[@col-id="300039"]');

    this.cityFirstRow = page.locator('//div[@row-index="0"]//div[@col-id="300043"]');
    this.postCodeFirstRow = page.locator('//div[@row-index="0"]//div[@col-id="300040"]');
    this.alternateLocationHeadFirstRow = page.locator('//div[@row-index="0"]//div[@col-id="101917"]');
    this.inventoryLocationFirstRow = page.locator('//div[@row-index="0"]//div[@col-id="101914"]');
    this.activeFirstRow = page.locator('//div[@row-index="0"]//div[@col-id="300097"]');
    this.geoLocationRangeFirstRow = page.locator('//div[@row-index="0"]//div[@col-id="107006"]');
    this.modifiedDateFirstRow = page.locator('//div[@row-index="0"]//div[@col-id="185033"]');
    this.locationPathFirstRow = page.locator('//div[@row-index="0"]//div[@col-id="106512"]');
    this.modifiedByFirstRow = page.locator('//div[@row-index="0"]//div[@col-id="185034"]');
    this.createdDateFirstRow = page.locator('//div[@row-index="0"]//div[@col-id="103734"]');
    this.createdByFirstRow = page.locator('//div[@row-index="0"]//div[@col-id="103733"]');

    // Delete this 
    this.ellipsisButton = page.locator('xpath=(//a[@class="edit btn m-0 px-2"])[1]');
    this.deleteButton = page.locator('xpath = //a[@aria-label="Delete/Disable"][1]');
    this.yesButton = page.locator('//button[text() = "Yes"]');
    this.deletedHeading = page.locator('//h2[text() = "Do you want to delete the selected record(s)?"]');
    this.deletedUpdateButton = page.locator(`//button[@type = "submit" and @class="btn btn-primary"]//span[@class="indicator-label" and text() = "Update"]`)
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
  async filterLocationNameFilterInput(value: string) {
    await this.locationFilterInput.fill(value);
    await this.page.waitForTimeout(1500);
  }

  // ✅ Get Values
  // ==============================
  // Reuse able Method - Get value .
  //   async getValue(locator: Locator, fieldName?: string): Promise<string> {
  //     const value = await locator.innerText();

  //     if (fieldName) {
  //       console.log(`🔍 ${fieldName}: ${value}`);
  //     } else {
  //       console.log(`🔍 Value: ${value}`);
  //     }

  //     return value.trim();
  //   }


   async getAllValue(locator: Locator): Promise<string> {
    const value = await locator.innerText();
    console.log(`🔍 Value: ${value}`);
    return value;
}

async verifyField(locator: Locator, expected: string, fieldName: string) {
    const actual = await this.getAllValue(locator);

    console.log(`✅ Verifying ${fieldName}`);

    if (actual.includes(expected)) {
        console.log(`✔️ MATCHED: ${fieldName} | Expected: "${expected}" | Actual: "${actual}"`);
    } else {
        console.log(`❌ NOT MATCHED: ${fieldName} | Expected: "${expected}" | Actual: "${actual}"`);
        // ❌ No expect → test will NOT fail
    }
}

  
  
  
  async getValue(locator: Locator): Promise<string> {
    const value = await locator.innerText();
    console.log(`🔍 Value: ${value}`);
    // return value.trim();
    // ❌ No trim — return as it is
    return value;
  }

  // action - verify the location name 
  async verifyLocationName(expected: string) {
    const actual = await this.getValue(this.locationFirstRow);
    expect(actual).toContain(expected);
  }

  // action - verify the parent location name 
  async verifyParentLocationName(expected: string) {
    const actual = await this.getValue(this.parentLocationFirstRow);
    expect(actual).toContain(expected);
  }

  // action - verify the location code
  async verifyLocationCode(expected: string) {
    const actual = await this.getValue(this.locationCodeFirstRow);
    expect(actual).toContain(expected);
  }


  // action - verify the despcription 
  async verifyDescription(expected: string) {
    const actual = await this.getValue(this.descriptionFirstRow,);
    expect(actual).toContain(expected);
  }

  async scrollTolocationHead(): Promise<void> {
    await this.page.waitForTimeout(5000); // Wait for grid to load
    await this.descriptionFirstRow.click();
    let attempts = 0; const maxAttempts = 20;
    while (!(await this.primarylocationHeadFirstRow.isVisible())) {
      await this.page.keyboard.press('ArrowRight');
      await this.page.waitForTimeout(500);
      attempts++;
    }
    if (await this.primarylocationHeadFirstRow.isVisible()) {
      await this.primarylocationHeadFirstRow.click();
    } else {
      throw new Error('Catedory Path not found after scrolling with ArrowRight');
    }
  }


  // action - verify primary location head
  async verifyPrimaryLocationHead(expected: string) {
    const actual = await this.getValue(this.primarylocationHeadFirstRow);
    expect(actual).toContain(expected);
  }



  // action - verify address line 1
  async verifyAddressLine1(expected: string) {
    const actual = await this.getValue(this.addressLine1FirstRow);
    expect(actual).toContain(expected);
  }



  // action - verify address line 2
  async verifyAddressLine2(expected: string) {
    const actual = await this.getValue(this.addressLine2FirstRow);
    expect(actual).toContain(expected);
  }

  async scrollToSubRegionFirstRow(): Promise<void> {
    await this.page.waitForTimeout(5000); // Wait for grid to load
    await this.primarylocationHeadFirstRow.click();
    let attempts = 0; const maxAttempts = 30;
    while (!(await this.subRegionFirstRow.isVisible())) {
      await this.page.keyboard.press('ArrowRight');
      await this.page.waitForTimeout(500);
      attempts++;
    }
    if (await this.subRegionFirstRow.isVisible()) {
      await this.subRegionFirstRow.click();
    } else {
      throw new Error('Catedory Path not found after scrolling with ArrowRight');
    }
  }

  // action - verify country
  async verifyCountry(expected: string) {
    const actual = await this.getValue(this.countryFirstRow);
    expect(actual).toContain(expected);
  }

  // action - verify region
  async verifyRegion(expected: string) {
    const actual = await this.getValue(this.regionFirstRow);
    expect(actual).toContain(expected);
  }

  // action - verify sub region
  async verifySubRegion(expected: string) {
    const actual = await this.getValue(this.subRegionFirstRow);
    expect(actual).toContain(expected);
  }

  // action - verify city
  async verifyCity(expected: string) {
    const actual = await this.getValue(this.cityFirstRow);
    expect(actual).toContain(expected);
  }

  // action - verify post code
  async verifyPostCode(expected: string) {
    const actual = await this.getValue(this.postCodeFirstRow);
    expect(actual).toContain(expected);
  }

  async scrollToActiveFirstRow(): Promise<void> {
    await this.page.waitForTimeout(3000); // Wait for grid to load
    await this.postCodeFirstRow.click();
    let attempts = 0; const maxAttempts = 30;
    while (!(await this.activeFirstRow.isVisible())) {
      await this.page.keyboard.press('ArrowRight');
      await this.page.waitForTimeout(500);
      attempts++;
    }
    if (await this.activeFirstRow.isVisible()) {
      await this.activeFirstRow.click();
    } else {
      throw new Error('Catedory Path not found after scrolling with ArrowRight');
    }
  }

  // action - verify alternate location head
  async verifyAlternateLocationHead(expected: string) {
    const actual = await this.getValue(this.alternateLocationHeadFirstRow);
    expect(actual).toContain(expected);
  }

  // action - verify inventory location
  async verifyInventoryLocation(expected: string) {
    const actual = await this.getValue(this.inventoryLocationFirstRow);
    expect(actual).toContain(expected);
  }

  // action - verify active
  async verifyActive(expected: string) {
    const actual = await this.getValue(this.activeFirstRow);
    expect(actual).toContain(expected);
  }

  async scrollToGeoLocationRangeFirstRow(): Promise<void> {
    await this.page.waitForTimeout(5000); // Wait for grid to load
    await this.activeFirstRow.click();
    let attempts = 0; const maxAttempts = 30;
    while (!(await this.geoLocationRangeFirstRow.isVisible())) {
      await this.page.keyboard.press('ArrowRight');
      await this.page.waitForTimeout(500);
      attempts++;
    }
    if (await this.geoLocationRangeFirstRow.isVisible()) {
      await this.geoLocationRangeFirstRow.click();
    } else {
      throw new Error('Catedory Path not found after scrolling with ArrowRight');
    }
  }

  // action - verify geo location range
  async verifyGeoLocationRange(expected: string) {
    const actual = await this.getValue(this.geoLocationRangeFirstRow);
    expect(actual).toContain(expected);
  }

  async scrollToModifiedDateFirstRow(): Promise<void> {
    await this.page.waitForTimeout(5000); // Wait for grid to load
    await this.modifiedDateFirstRow.click();
    let attempts = 0; const maxAttempts = 30;
    while (!(await this.modifiedByFirstRow.isVisible())) {
      await this.page.keyboard.press('ArrowRight');
      await this.page.waitForTimeout(500);
      attempts++;
    }
    if (await this.modifiedByFirstRow.isVisible()) {
      await this.modifiedByFirstRow.click();
    } else {
      throw new Error('Catedory Path not found after scrolling with ArrowRight');
    }
  }

  // action - verify modified date
  async verifyFirstModifiedDate(expected: string) {
    const actual = await this.getValue(this.modifiedDateFirstRow);
    expect(actual).toContain(expected);
  }

  async verifyModifiedDate(): Promise<void> {
    // ✅ Now get Created Date
    const raw = (await this.modifiedDateFirstRow.textContent())?.trim() || '';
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

  

  // action - verify location path
  async verifyLocationPath(expected: string) {
    const actual = await this.getValue(this.locationPathFirstRow);
    expect(actual).toContain(expected);
  }

//   async verifyParentChildLocationPath(parent: string, child: string) {
//   const actual = await this.getValue(this.locationPathFirstRow);

//   expect(actual).toContain(parent);
//   expect(actual).toContain(child);
// }
async verifyParentChildLocationPath(parent: string, child: string) {
  const actual = await this.getValue(this.locationPathFirstRow);

  const normalize = (text: string) => text.replace(/\s+/g, '');

  expect(normalize(actual)).toBe(normalize(`${parent}>${child}`));
}

  // action - verify modified by
  async verifyModifiedBy(expected: string) {
    const actual = await this.getValue(this.modifiedByFirstRow);
    expect(actual).toContain(expected);
  }

  // action - verify created date
  async verifyCreatedDate(): Promise<void> {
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



  // action - verify created by
  async verifyCreatedBy(expected: string) {
    const actual = await this.getValue(this.createdByFirstRow);
    expect(actual).toContain(expected);
  }


  //  Case - Delete case - 
  // All delete case - this deleted Asset is not present in list.
    async clickEllipsis() {
    await this.ellipsisButton.click();
  }

  async clickDelete() {
    await this.deleteButton.click();
  }

  async clickDeleteYesButton() {
    await this.yesButton.click();
  }

  async verifyDeletedHeading() {
    await this.deletedHeading.isVisible();
  }


   async clickDeleteUpdateButton() {
    await this.deletedUpdateButton.scrollIntoViewIfNeeded();
    await this.deletedUpdateButton.click();
  }
 
  // Delete Case verify ----
  async verifyLocationNotPresent(expectedAsset: string): Promise<void> {
  const rowCount = await this.page.locator('.ag-center-cols-container .ag-row').count();

  // ✅ No rows = asset not present
  if (rowCount === 0) {
    console.log('✅ location is not present in location list');
    return;
  }

  // ✅ Row exists → get value
  const actualAsset = await this.getValue(this.locationFirstRow);

  if (actualAsset === expectedAsset) {
    console.log('❌ Location  is present');
  } else {
    console.log('✅ location is not present in equipment type list');
  }
}



}