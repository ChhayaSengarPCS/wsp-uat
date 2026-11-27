import { Page, Locator, expect } from '@playwright/test';

export class DiscardedEquipmentViewPage {

  readonly page: Page;

  // ================= Buttons =================
  readonly ellipsisButton: Locator;
  readonly viewButton: Locator;
  readonly editButton: Locator;

  // ================= Modal =================
  readonly modalTitle: Locator;
  readonly cancelButton: Locator;

  // ================= View Form Locators =================
  readonly equipmentNameValue: Locator;
  readonly equipmentTypeValue: Locator;
  readonly currentLocationValue: Locator;
  readonly detailedLocationValue: Locator;
  readonly equipmentTagNumberValue: Locator;
  readonly equipmentImageValue: Locator;
  readonly homeLocationValue: Locator;
  readonly statusValue: Locator;
  readonly revenueGroupValue: Locator;
  readonly conditionValue: Locator;
  readonly geoLocationValue: Locator;
  readonly linkedEquipmentValue: Locator;
  readonly createdByValue: Locator;
  readonly createdDateValue: Locator;
  readonly modifiedByValue: Locator;
  readonly modifiedDateValue: Locator;
  readonly lastScannedByValue: Locator;
  readonly lastScannedDateValue: Locator;
  readonly parentEquipmentValue: Locator;
  readonly ageOfEquipmentValue: Locator;
  readonly bleValue: Locator;
  readonly cwipInvoiceIdValue: Locator;
  readonly equipmentIdValue: Locator;
  readonly purchasePriceCurrencyGridValue: Locator;
  readonly capitalizationPriceCurrencyGridValue: Locator;

  constructor(page: Page) {

    this.page = page;

    // ================= Buttons =================
    this.ellipsisButton =
      page.locator('(//a[@class="edit btn m-0 px-2"])[1]');

     this.ellipsisButton = page.locator('xpath=(//a[@class="edit btn m-0 px-2"])[1]');
    this.viewButton = page.locator('xpath = //a[@aria-label="View"][1]');
    // this.viewFormModalTitle = page.locator('//h1[text() = "Update Category"]');
    // this.copyButton = page.locator('xpath = //a[@aria-label="Copy"][1]');
    this.editButton = page.locator('xpath = //a[@aria-label="Edit"][1]');

    // ================= Modal =================
    this.modalTitle = page.locator('//h1[text() = "Equipment Details"]');

    this.cancelButton = page.getByRole('button', { name: 'Cancel/Clear' });
 
    // ================= View Form Locators =================

    this.equipmentNameValue = page.locator(
      '//label[normalize-space()="Equipment Name"]/following-sibling::label'
    );

    this.equipmentTypeValue = page.locator(
      '//label[normalize-space()="Equipment Type"]/following-sibling::label'
    );

    this.currentLocationValue = page.locator(
      '//label[normalize-space()="Current Location"]/following-sibling::label'
    );

    this.detailedLocationValue = page.locator(
      '//label[normalize-space()="Detailed location"]/following-sibling::label'
    );

    this.equipmentTagNumberValue = page.locator(
      '//label[normalize-space()="Equipment Tag Number"]/following-sibling::label'
    );

    this.homeLocationValue = page.locator(
      '//label[normalize-space()="Home Location"]/following-sibling::label'
    );

    this.statusValue = page.locator(
      '//label[normalize-space()="Status"]/following-sibling::label'
    );

    this.revenueGroupValue = page.locator(
      '//label[normalize-space()="Revenue Group/Expenditure Org"]/following-sibling::label'
    );

    this.conditionValue = page.locator(
      '//label[normalize-space()="Condition"]/following-sibling::label'
    );

    this.geoLocationValue = page.locator(
      '//label[normalize-space()="Geo Location"]/following-sibling::label'
    );

    this.linkedEquipmentValue = page.locator(
      '//label[normalize-space()="Linked Equipment/Component"]/following-sibling::label'
    );

    this.createdByValue = page.locator(
      '//label[normalize-space()="Created By"]/following-sibling::label'
    );

    this.createdDateValue = page.locator(
      '//label[normalize-space()="Created Date"]/following-sibling::label'
    );

    this.modifiedByValue = page.locator(
      '//label[normalize-space()="Modified By"]/following-sibling::label'
    );

    this.modifiedDateValue = page.locator(
      '//label[normalize-space()="Modified Date"]/following-sibling::label'
    );

    this.lastScannedByValue = page.locator(
      '//label[normalize-space()="Last Scanned By"]/following-sibling::label'
    );

    this.lastScannedDateValue = page.locator(
      '//label[normalize-space()="Last Scanned Date"]/following-sibling::label'
    );

    this.parentEquipmentValue = page.locator(
      '//label[normalize-space()="Parent Equipment"]/following-sibling::label'
    );

    this.ageOfEquipmentValue = page.locator(
      '//label[normalize-space()="Age of the Equipment"]/following-sibling::label'
    );

    this.bleValue = page.locator(
      '//label[normalize-space()="BLE"]/following-sibling::label'
    );

    this.cwipInvoiceIdValue = page.locator(
      '//label[normalize-space()="CWIP Invoice Id"]/following-sibling::label'
    );

    this.equipmentIdValue = page.locator(
      '//label[normalize-space()="Equipment ID"]/following-sibling::label'
    );

    this.purchasePriceCurrencyGridValue = page.locator(
      '//label[normalize-space()="Purchase Price Currency Grid"]/following-sibling::label'
    );

    this.capitalizationPriceCurrencyGridValue = page.locator(
      '//label[normalize-space()="Capitalization Price Currency Grid"]/following-sibling::label'
    );

    // Image locator (no label sibling — uses control-id)
    this.equipmentImageValue = page.locator(
      'div[data-control-id="101741"]'
    );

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
    await expect(this.modalTitle).toBeVisible({ timeout: 20000 });
  }

  // ================= Equipment Name =================

  async getEquipmentName(): Promise<string> {
    const actual = await this.equipmentNameValue.innerText();
    console.log(`Actual Equipment Name: ${actual}`);
    return actual.trim();
  }

  async verifyEquipmentName(expected: string): Promise<void> {
    const actual = await this.getEquipmentName();
    expect(actual).toBe(expected);
  }

  // ================= Equipment Type =================

  async getEquipmentType(): Promise<string> {
    const actual = await this.equipmentTypeValue.innerText();
    console.log(`Actual Equipment Type: ${actual}`);
    return actual.trim();
  }

  async verifyEquipmentType(expected: string): Promise<void> {
    const actual = await this.getEquipmentType();
    expect(actual).toBe(expected);
  }

  // ================= Current Location =================

  async getCurrentLocation(): Promise<string> {
    const actual = await this.currentLocationValue.innerText();
    console.log(`Actual Current Location: ${actual}`);
    return actual.trim();
  }

  async verifyCurrentLocation(expected: string): Promise<void> {
    const actual = await this.getCurrentLocation();
    expect(actual).toBe(expected);
  }

  // ================= Detailed Location =================

  async getDetailedLocation(): Promise<string> {
    const actual = await this.detailedLocationValue.innerText();
    console.log(`Actual Detailed Location: ${actual}`);
    return actual.trim();
  }

  async verifyDetailedLocation(expected: string): Promise<void> {
    const actual = await this.getDetailedLocation();
    expect(actual).toBe(expected);
  }

  // ================= Equipment Tag Number =================

  async getEquipmentTagNumber(): Promise<string> {
    const actual = await this.equipmentTagNumberValue.innerText();
    console.log(`Actual Equipment Tag Number: ${actual}`);
    return actual.trim();
  }

  async verifyEquipmentTagNumber(expected: string): Promise<void> {
    const actual = await this.getEquipmentTagNumber();
    expect(actual).toBe(expected);
  }

  // ================= Home Location =================

  async getHomeLocation(): Promise<string> {
    const actual = await this.homeLocationValue.innerText();
    console.log(`Actual Home Location: ${actual}`);
    return actual.trim();
  }

  async verifyHomeLocation(expected: string): Promise<void> {
    const actual = await this.getHomeLocation();
    expect(actual).toBe(expected);
  }

  // ================= Status =================

  async getStatus(): Promise<string> {
    const actual = await this.statusValue.innerText();
    console.log(`Actual Status: ${actual}`);
    return actual.trim();
  }

  async verifyStatus(expected: string): Promise<void> {
    const actual = await this.getStatus();
    expect(actual).toBe(expected);
  }

  // ================= Revenue Group / Expenditure Org =================

  async getRevenueGroup(): Promise<string> {
    const actual = await this.revenueGroupValue.innerText();
    console.log(`Actual Revenue Group/Expenditure Org: ${actual}`);
    return actual.trim();
  }

  async verifyRevenueGroup(expected: string): Promise<void> {
    const actual = await this.getRevenueGroup();
    expect(actual).toBe(expected);
  }

  // ================= Condition =================

  async getCondition(): Promise<string> {
    const actual = await this.conditionValue.innerText();
    console.log(`Actual Condition: ${actual}`);
    return actual.trim();
  }

  async verifyCondition(expected: string): Promise<void> {
    const actual = await this.getCondition();
    expect(actual).toBe(expected);
  }

  // ================= Geo Location =================

  async getGeoLocation(): Promise<string> {
    const actual = await this.geoLocationValue.innerText();
    console.log(`Actual Geo Location: ${actual}`);
    return actual.trim();
  }

  async verifyGeoLocation(expected: string): Promise<void> {
    const actual = await this.getGeoLocation();
    expect(actual).toBe(expected);
  }

  // ================= Linked Equipment/Component =================

  async getLinkedEquipment(): Promise<string> {
    const actual = await this.linkedEquipmentValue.innerText();
    console.log(`Actual Linked Equipment/Component: ${actual}`);
    return actual.trim();
  }

  async verifyLinkedEquipment(expected: string): Promise<void> {
    const actual = await this.getLinkedEquipment();
    expect(actual).toBe(expected);
  }

  // ================= Created By =================

  async getCreatedBy(): Promise<string> {
    const actual = await this.createdByValue.innerText();
    console.log(`Actual Created By: ${actual}`);
    return actual.trim();
  }

  async verifyCreatedBy(expected: string): Promise<void> {
    const actual = await this.getCreatedBy();
    expect(actual).toBe(expected);
  }

  // ================= Created Date =================

  async getCreatedDate(): Promise<string> {
    const actual = await this.createdDateValue.innerText();
    console.log(`Actual Created Date: ${actual}`);
    return actual.trim();
  }

  async verifyCreatedDate(expected: string): Promise<void> {
    const actual = await this.getCreatedDate();
    expect(actual).toContain(expected);
  }

  // ================= Modified By =================

  async getModifiedBy(): Promise<string> {
    const actual = await this.modifiedByValue.innerText();
    console.log(`Actual Modified By: ${actual}`);
    return actual.trim();
  }

  async verifyModifiedBy(expected: string): Promise<void> {
    const actual = await this.getModifiedBy();
    expect(actual).toBe(expected);
  }

  // ================= Modified Date =================

  async getModifiedDate(): Promise<string> {
    const actual = await this.modifiedDateValue.innerText();
    console.log(`Actual Modified Date: ${actual}`);
    return actual.trim();
  }

  async verifyModifiedDate(expected: string): Promise<void> {
    const actual = await this.getModifiedDate();
    expect(actual).toContain(expected);
  }

  // ================= Last Scanned By =================

  async getLastScannedBy(): Promise<string> {
    const actual = await this.lastScannedByValue.innerText();
    console.log(`Actual Last Scanned By: ${actual}`);
    return actual.trim();
  }

  async verifyLastScannedBy(expected: string): Promise<void> {
    const actual = await this.getLastScannedBy();
    expect(actual).toBe(expected);
  }

  // ================= Last Scanned Date =================

  async getLastScannedDate(): Promise<string> {
    const actual = await this.lastScannedDateValue.innerText();
    console.log(`Actual Last Scanned Date: ${actual}`);
    return actual.trim();
  }

  async verifyLastScannedDate(expected: string): Promise<void> {
    const actual = await this.getLastScannedDate();
    expect(actual).toContain(expected);
  }

  // ================= Parent Equipment =================

  async getParentEquipment(): Promise<string> {
    const actual = await this.parentEquipmentValue.innerText();
    console.log(`Actual Parent Equipment: ${actual}`);
    return actual.trim();
  }

  async verifyParentEquipment(expected: string): Promise<void> {
    const actual = await this.getParentEquipment();
    expect(actual).toBe(expected);
  }

  // ================= Age of the Equipment =================

  async getAgeOfEquipment(): Promise<string> {
    const actual = await this.ageOfEquipmentValue.innerText();
    console.log(`Actual Age of the Equipment: ${actual}`);
    return actual.trim();
  }

  async verifyAgeOfEquipment(expected: string): Promise<void> {
    const actual = await this.getAgeOfEquipment();
    expect(actual).toBe(expected);
  }

  // ================= BLE =================

  async getBLE(): Promise<string> {
    const actual = await this.bleValue.innerText();
    console.log(`Actual BLE: ${actual}`);
    return actual.trim();
  }

  async verifyBLE(expected: string): Promise<void> {
    const actual = await this.getBLE();
    expect(actual).toBe(expected);
  }

  // ================= CWIP Invoice Id =================

  async getCWIPInvoiceId(): Promise<string> {
    const actual = await this.cwipInvoiceIdValue.innerText();
    console.log(`Actual CWIP Invoice Id: ${actual}`);
    return actual.trim();
  }

  async verifyCWIPInvoiceId(expected: string): Promise<void> {
    const actual = await this.getCWIPInvoiceId();
    expect(actual).toBe(expected);
  }

  // ================= Equipment ID =================

  async getEquipmentId(): Promise<string> {
    const actual = await this.equipmentIdValue.innerText();
    console.log(`Actual Equipment ID: ${actual}`);
    return actual.trim();
  }

  async verifyEquipmentId(expected: string): Promise<void> {
    const actual = await this.getEquipmentId();
    expect(actual).toBe(expected);
  }

  // ================= Purchase Price Currency Grid =================

  async getPurchasePriceCurrencyGrid(): Promise<string> {
    const actual = await this.purchasePriceCurrencyGridValue.innerText();
    console.log(`Actual Purchase Price Currency Grid: ${actual}`);
    return actual.trim();
  }

  async verifyPurchasePriceCurrencyGrid(expected: string): Promise<void> {
    const actual = await this.getPurchasePriceCurrencyGrid();
    expect(actual).toContain(expected);
  }

  // ================= Capitalization Price Currency Grid =================

  async getCapitalizationPriceCurrencyGrid(): Promise<string> {
    const actual = await this.capitalizationPriceCurrencyGridValue.innerText();
    console.log(`Actual Capitalization Price Currency Grid: ${actual}`);
    return actual.trim();
  }

  async verifyCapitalizationPriceCurrencyGrid(expected: string): Promise<void> {
    const actual = await this.getCapitalizationPriceCurrencyGrid();
    expect(actual).toContain(expected);
  }

}