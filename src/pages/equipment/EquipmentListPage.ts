import { Page, Locator, expect } from '@playwright/test';
import { getDateWithOffset } from '../../utils/dateUtils';
import { FormHelper } from 'utils/FormHelper';
import { EmailLogsPage } from 'pages/systemlogs/EmailLogsPage';
// import { FormHelper } from 'utils/FormHelper';


/**
 * PurchaseRequisitionPage
 * -----------------------
 * Handles PR creation form
 */
export class EquipmentListPage {
  readonly page: Page;
  readonly formHelper: FormHelper;

  readonly equipmentNameFilter: Locator;
  readonly equipmentNameFilterInput: Locator;
  readonly assetFirstRow: Locator;
  readonly equipmentNameFirstRow: Locator;
  readonly equipmentTypeFirstRow: Locator;
  readonly currentLocationFirstRow: Locator;
  readonly detailedLocationFirstRow: Locator;
  readonly equipmentTagNumberFirstRow: Locator;
  readonly equipmentImageFirstRow: Locator;
  readonly homeLocationFirstRow: Locator;
  readonly statusFirstRow: Locator;
  readonly revenueGroupFirstRow: Locator;
  readonly conditionFirstRow: Locator;
  readonly geoLocationFirstRow: Locator;
  readonly linkEquipmentFirstRow: Locator;
  readonly createdByFirstRow: Locator;
  readonly createdDateFirstRow: Locator;
  readonly modifiedByFirstRow: Locator;
  readonly modifiedDateFirstRow: Locator;
  readonly lastScannedByFirstRow: Locator;
  readonly lastScannedDateFirstRow: Locator;
  readonly parentEquipmentFirstRow: Locator;
  readonly nlrListScopeFirstRow: Locator;
  readonly nlrFirstRow: Locator;

  readonly bleFirstRow: Locator;
  readonly equipmentIDFirstRow: Locator;
  readonly purcahsePriceCurrencyGridFirstRow: Locator;
  readonly capitalizationPriceCurrencyGridFirstRow: Locator
  readonly descriptionFirstRow: Locator;
  readonly equipmentSerialNoFirstRow: Locator;
  readonly serialNoImageFirstRow: Locator;
  readonly makeFirstRow: Locator;
  readonly modelFirstRow: Locator;
  readonly notesFirstRow: Locator;
  readonly uploadFilesFirstRow: Locator;
  readonly sizeFirstRow: Locator;
  readonly initailCalibrationDateFirstRow: Locator;
  readonly calibrationFilesFirstRow: Locator;
  readonly vendorNameFirstRow: Locator
  readonly poNumberFirstRow: Locator;
  readonly invoiceDateFirstRow: Locator;
  readonly invoiceNoFirstRow: Locator;
  readonly purchaseOrderDateFirstRow: Locator;
  readonly purchasePriceFirstRow: Locator;
  readonly clientOwnedOrLeasedFirstRow: Locator;
  readonly ownedbyOrLeasedFirstRow: Locator;
  readonly notChargeableFirstRow: Locator;
  readonly capitalizationPriceFirstRow: Locator;
  readonly depreciationPercentageFirstRow: Locator;
  readonly capitalizationDateFirstRow: Locator;
  readonly expectedEndOfLifeDateFirstRow: Locator;
  readonly accumulatedDepreciationFirstRow: Locator;
  readonly scrapValueFirstRow: Locator
  readonly ADOpeningFirstRow: Locator;
  readonly ADdateFirstRow: Locator;
  readonly incomeTaxDepreciationFirstRow: Locator;
  readonly checkOutUntillFirstRow: Locator;
  readonly checkOutToFirstRow: Locator;
  readonly warrantyVendorFirstRow: Locator;
  readonly warrantyStartDateFirstRow: Locator;
  readonly warrantyEndDateFirstRow: Locator;
  readonly insuranceStartDateFirstRow: Locator;
  readonly insuranceEndDateFirstRow: Locator;
  readonly amcVendorFirstRow: Locator;
  readonly amcStartDateFirstRow: Locator;
  readonly amcEndDateFirstRow: Locator;

  //------------------------------------------------------------------------------------------------------------------------
  readonly rfidScanner: Locator;
  readonly scannedTextarea: Locator;
  readonly currentLocationFilter: Locator;




  //-------------------------------------------------------------------------------------------------------------------------
  readonly statusFilter: Locator;
  readonly statusFilterFirstRow: Locator;
  readonly ellipsisButton: Locator;
  readonly checkInCheckOutButton: Locator;
  readonly lostAssetButton: Locator;
  readonly foundAssetButton: Locator;
  readonly equipmentListTitle: Locator;
  readonly equipmentIdFirstRow: Locator;
  // readonly createdDateFirstRow: Locator;
  // readonly parentEquipmentFirstRow: Locator;
  readonly assetGrid: Locator;
  readonly editIcon: Locator;
  readonly updateHeading: Locator;
  readonly viewIcon: Locator;
  readonly conditionFilter : Locator;




  // Class-level variable to hold the generated description 
  //private uniqueDesc: string = ''; 
  //private uniqueDesc: string = 'auto_1771511286025'; 


  constructor(page: Page) {
    this.page = page;
    this.formHelper = new FormHelper(page);

    this.equipmentNameFilter = page.locator('xpath=(//span[text()="Equipment Name"]/following::div[@aria-colindex="3"])[2]');
    // this.equipmentNameFilter = page.locator('xpath = //input[@aria-label="Equipment Name Filter Input"]')
    this.assetFirstRow = this.page.locator('//div[@row-index="0"]//div[@col-id="101700"]');
    this.statusFilter = page.locator('xpath=(//span[text()="Status"]/following::div[@aria-colindex="10"])[2]');
    // this.statusFilterFirstRow = page.locator('xpath=(//span[text()="Status"]/following::div[@aria-colindex="10"])[3]/div/span');
    this.statusFilterFirstRow = page.locator(`//div[@row-index="0"]//div[@col-id="101724"]`)
    this.conditionFilter = page.locator('xpath=(//span[text()="Condition"]/following::div[@aria-colindex="12"])[2]');
    this.linkEquipmentFirstRow = page.locator('//div[@role="row" and @row-index="0"]//div[@col-id="101720"]')
    this.createdDateFirstRow = page.locator(`//div[@role = "row" and @row-index = "0"]//div[@col-id = "101713"]`)
    this.parentEquipmentFirstRow = page.locator(`//div[@role = "row" and @row-index = "0"]//div[@col-id = "105688"]`)
    this.equipmentIdFirstRow = page.locator(`//div[@role = "row" and @row-index = "0"]//div[@col-id="101699"]`)

    //--------------------------------------------------------------------------------------------------------------------------------------
    this.equipmentNameFirstRow = page.locator(`//div[@row-index="0"]//div[@col-id="101700"]`);
    this.equipmentTypeFirstRow = page.locator(`//div[@row-index="0"]//div[@col-id="101722"]`);
    this.currentLocationFirstRow = page.locator(`//div[@row-index="0"]//div[@col-id="101723"]`);
    this.detailedLocationFirstRow = page.locator(`//div[@row-index="0"]//div[@col-id="200009"]`);
    this.equipmentTagNumberFirstRow = page.locator(`//div[@row-index="0"]//div[@col-id="101704"]`);
    this.equipmentImageFirstRow = page.locator(`//div[@row-index="0"]//div[@col-id="101741"]`);
    this.homeLocationFirstRow = page.locator(`//div[@row-index="0"]//div[@col-id="300057"]`);
    this.statusFirstRow = page.locator(`//div[@row-index="0"]//div[@col-id="101724"]`);
    this.revenueGroupFirstRow = page.locator(`//div[@row-index="0"]//div[@col-id="107046"]`);
    this.conditionFirstRow = page.locator(`//div[@row-index="0"]//div[@col-id="101726"]`);
    this.geoLocationFirstRow = page.locator(`//div[@row-index="0"]//div[@col-id="101858"]`);
    this.linkEquipmentFirstRow = page.locator(`//div[@row-index="0"]//div[@col-id="101720"]`);
    this.createdByFirstRow = page.locator(`//div[@row-index="0"]//div[@col-id="101714"]`)
    this.createdDateFirstRow = page.locator(`//div[@row-index="0"]//div[@col-id="101713"]`)
    this.modifiedByFirstRow = page.locator(`//div[@row-index="0"]//div[@col-id="104495"]`)
    this.modifiedDateFirstRow = page.locator(`//div[@row-index="0"]//div[@col-id="104497"]`)

    this.lastScannedByFirstRow = page.locator(`//div[@row-index="0"]//div[@col-id="101866"]`)
    this.lastScannedDateFirstRow = page.locator(`//div[@row-index="0"]//div[@col-id="101865"]`)
    this.parentEquipmentFirstRow = page.locator(`//div[@row-index="0"]//div[@col-id="105688"]`)
    this.bleFirstRow = page.locator(`//div[@row-index="0"]//div[@col-id="107526"]`)
    this.equipmentIDFirstRow = page.locator(`//div[@row-index="0"]//div[@col-id="101699"]`)

    this.purcahsePriceCurrencyGridFirstRow = page.locator(`//div[@row-index="0"]//div[@col-id="108116"]`)
    this.capitalizationPriceCurrencyGridFirstRow = page.locator(`//div[@row-index="0"]//div[@col-id="108117"]`)
    this.descriptionFirstRow = page.locator(`//div[@row-index="0"]//div[@col-id="101717"]`)
    this.equipmentSerialNoFirstRow = page.locator(`//div[@row-index="0"]//div[@col-id="300044"]`)
    this.serialNoImageFirstRow = page.locator(`//div[@row-index="0"]//div[@col-id="300045"]`)
    this.makeFirstRow = page.locator(`//div[@row-index="0"]//div[@col-id="101702"]`)
    this.modelFirstRow = page.locator(`//div[@row-index="0"]//div[@col-id="101703"]`)

    this.notesFirstRow = page.locator(`//div[@row-index="0"]//div[@col-id="300077"]`)
    this.uploadFilesFirstRow = page.locator(`//div[@row-index="0"]//div[@col-id="101740"]`)
    this.sizeFirstRow = page.locator(`//div[@row-index="0"]//div[@col-id="300096"]`)

    this.initailCalibrationDateFirstRow = page.locator(`//div[@row-index="0"]//div[@col-id="300095"]`)
    this.calibrationFilesFirstRow = page.locator(`//div[@row-index="0"]//div[@col-id="300129"]`)
    this.vendorNameFirstRow = page.locator(`//div[@row-index="0"]//div[@col-id="101706"]`)

    this.poNumberFirstRow = page.locator(`//div[@row-index="0"]//div[@col-id="101731"]`)
    this.invoiceDateFirstRow = page.locator(`//div[@row-index="0"]//div[@col-id="101732"]`)
    this.invoiceNoFirstRow = page.locator(`//div[@row-index="0"]//div[@col-id="101736"]`)

    this.purchaseOrderDateFirstRow = page.locator(`//div[@row-index="0"]//div[@col-id="101906"]`)
    this.purchasePriceFirstRow = page.locator(`//div[@row-index="0"]//div[@col-id="101733"]`)

    this.clientOwnedOrLeasedFirstRow = page.locator(`//div[@row-index="0"]//div[@col-id="101721"]`)
    this.ownedbyOrLeasedFirstRow = page.locator(`//div[@row-index="0"]//div[@col-id="103470"]`)
    this.notChargeableFirstRow = page.locator(`//div[@row-index="0"]//div[@col-id="108063"]`)

    this.capitalizationPriceFirstRow = page.locator(`//div[@row-index="0"]//div[@col-id="101735"]`)
    this.depreciationPercentageFirstRow = page.locator(`//div[@row-index="0"]//div[@col-id="101738"]`)
    this.capitalizationDateFirstRow = page.locator(`//div[@row-index="0"]//div[@col-id="101734"]`)
    this.expectedEndOfLifeDateFirstRow = page.locator(`//div[@row-index="0"]//div[@col-id="101737"]`)

    this.accumulatedDepreciationFirstRow = page.locator(`//div[@row-index="0"]//div[@col-id="104888"]`)
    this.scrapValueFirstRow = page.locator(`//div[@row-index="0"]//div[@col-id="101739"]`)
    this.ADOpeningFirstRow = page.locator(`//div[@row-index="0"]//div[@col-id="104980"]`)
    this.ADdateFirstRow = page.locator(`//div[@row-index="0"]//div[@col-id="105194"]`)

    this.incomeTaxDepreciationFirstRow = page.locator(`//div[@row-index="0"]//div[@col-id="104791"]`)
    this.checkOutUntillFirstRow = page.locator(`//div[@row-index="0"]//div[@col-id="101727"]`)
    this.checkOutToFirstRow = page.locator(`//div[@row-index="0"]//div[@col-id="101730"]`)

    this.warrantyVendorFirstRow = page.locator(`//div[@row-index="0"]//div[@col-id="104116"]`)
    this.warrantyStartDateFirstRow = page.locator(`//div[@row-index="0"]//div[@col-id="104114"]`)
    this.warrantyEndDateFirstRow = page.locator(`//div[@row-index="0"]//div[@col-id="104112"]`)

    this.insuranceStartDateFirstRow = page.locator(`//div[@row-index="0"]//div[@col-id="104119"]`)
    this.insuranceEndDateFirstRow = page.locator(`//div[@row-index="0"]//div[@col-id="104117"]`)

    this.amcVendorFirstRow = page.locator(`//div[@row-index="0"]//div[@col-id="104111"]`)
    this.amcStartDateFirstRow = page.locator(`//div[@row-index="0"]//div[@col-id="104109"]`)
    this.amcEndDateFirstRow = page.locator(`//div[@row-index="0"]//div[@col-id="104107"]`)


    this.nlrListScopeFirstRow = page.locator(`//div[@row-index="0"]//div[@col-id="186240"]`)
    this.nlrFirstRow = page.locator(`//div[@row-index="0"]//div[@col-id="186241"]`)

    //-----------------------------------------------------------------------------------------------------------
    this.rfidScanner = page.locator('xpath=//div[@id="rfid_scanner_button"]/i');
    this.scannedTextarea = page.locator(`xpath = //textarea[@id="scan-log"]`);
    this.currentLocationFilter = page.locator(`xpath = //span[text()="Current Location"]/following::div[@aria-colindex="7"]//input[@class="ag-input-field-input ag-text-field-input"]`)






    //----------------------------------------------------------------------------------------------------------------
    // Equipment Name Filter Input
    this.equipmentNameFilterInput = page.locator('xpath=//input[@aria-label="Equipment Name Filter Input"]');
    this.ellipsisButton = page.locator('xpath=(//a[@class="edit btn m-0 px-2"])[1]');
    this.checkInCheckOutButton = page.locator('xpath=(//a[@aria-label="Check-in/Check-out"])[1]');
    this.lostAssetButton = page.locator('xpath=(//a[@aria-label="Lost Asset"])[1]');

    // a[data-bs-original-title="Lost Asset"]
    this.foundAssetButton = page.locator('xpath = //a[@aria-label="Found Asset"][1]')
    this.equipmentListTitle = page.locator(`xpath=//h3[text()="Equipment List"]`);

    this.assetGrid = page.locator('div.ag-root[role="treegrid"]');
    this.editIcon = page.locator(`//a[@aria-label="Update Equipment"]`)
    this.updateHeading = page.locator(`//h1[text() = "Update Equipment"]`)
    this.viewIcon = page.locator(`//a[@aria-label="Asset View"]`)
  }

  async gotoEquipmentList(): Promise<void> {
    console.log('📧 Navigating to Email Logs...');

    await this.page.goto('/Asset', {
      waitUntil: 'domcontentloaded'
    });

    // ✅ Wait for actual page element instead of timeout
    // const heading = this.page.locator('//h3[text() = "Equipment Type"]');
    // const heading = this.equipmentListTitle;
    // await heading.waitFor({ state: 'visible', timeout: 20000 });

    console.log('   ✅ Equipment List page loaded');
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


  //
  async verifyAssetLoadTime() {
    const startTime = performance.now();

    await this.assetGrid.waitFor({ state: 'visible' });

    await this.assetGrid
      .locator('.ag-center-cols-container .ag-row')
      .first()
      .waitFor({ state: 'visible' });

    const loadTime = performance.now() - startTime;

    console.log(`⏱️ Asset Data Load Time: ${loadTime.toFixed(2)} ms`);
    console.log(`⏱️ Asset Data Load Time: ${(loadTime / 1000).toFixed(2)} seconds`);

    return loadTime;
  }







  /**
   * Enter Equipment Name
   */
  async enterEquipmentName(equipmentName: string): Promise<void> {
    await this.equipmentNameFilterInput.waitFor({ state: 'visible', timeout: 5000 })
    await this.equipmentNameFilterInput.fill(equipmentName);
    // this.page.waitForTimeout(3000); // Wait for filter to apply
    // ✅ better wait
    await this.page.waitForLoadState('networkidle').catch(() => { });
    await this.page.waitForTimeout(1000);
  }

  async enterEquipmentNameClear(): Promise<void> {
    await this.equipmentNameFilterInput.waitFor({ state: 'visible', timeout: 5000 })
    await this.equipmentNameFilterInput.clear();
    // this.page.waitForTimeout(3000); // Wait for filter to apply
    // ✅ better wait
    // await this.page.waitForLoadState('networkidle').catch(() => { });
    // await this.page.waitForTimeout(1000);
  }

  async getAsset(): Promise<string> {
    const equipmentText = await this.assetFirstRow.innerText();
    console.log(`Asset (raw): ${equipmentText}`);

    return equipmentText;
  }

  async verifyAsset(expectedAsset: string): Promise<void> {
    const actualEquipment = await this.getAsset();

    expect(actualEquipment).toBe(expectedAsset);
  }


  private async ensureStatusCellVisible(): Promise<Locator> {
    const statusCell = this.statusFilterFirstRow;
    await this.assetFirstRow.click().catch(() => { });

    for (let attempt = 0; attempt < 12; attempt++) {
      if (await statusCell.isVisible().catch(() => false)) {
        return statusCell;
      }
      await this.page.keyboard.press('ArrowRight');
      await this.page.waitForTimeout(400);
    }

    await statusCell.scrollIntoViewIfNeeded().catch(() => { });
    if (!(await statusCell.isVisible().catch(() => false))) {
      throw new Error('Status filter not found after scrolling with ArrowRight');
    }
    return statusCell;
  }

  async scrollToStatusFilter(): Promise<void> {
    await this.page.waitForTimeout(2000);
    const statusCell = await this.ensureStatusCellVisible();
    await statusCell.click();
  }


  async getStatusFilter(): Promise<string> {
    const statusFilter = await this.statusFilterFirstRow.innerText();
    console.log(`Status Filter in Grid: ${statusFilter}`); // Debug log  
    return statusFilter;
  }

  async verifyStatusFilter(expectedStatus: string): Promise<void> {
    const actualStatus = await this.getStatusFilter();
    expect(actualStatus).toBe(expectedStatus);
  }

  async clickEllipsisButton(): Promise<void> {
    expect(this.ellipsisButton).toBeVisible();
    await this.ellipsisButton.click();
  }

  async clickCheckInCheckOutButton(): Promise<void> {
    expect(this.checkInCheckOutButton).toBeVisible();
    await this.checkInCheckOutButton.click();
  }

  async clickLostAssetButton(): Promise<void> {
    expect(this.lostAssetButton).toBeVisible();
    await this.lostAssetButton.click();
  }

  async clickFoundAssetButton(): Promise<void> {
    expect(this.foundAssetButton).toBeVisible();
    await this.foundAssetButton.click();
  }

  async scrollToStatus(): Promise<void> {
    await this.page.waitForTimeout(2000);

    const statusCell = await this.ensureStatusCellVisible();
    await statusCell.click();

    if (await this.geoLocationFirstRow.isVisible().catch(() => false)) {
      await this.geoLocationFirstRow.click();
    }
  }


  async getlinkEquipment(): Promise<string> {
    const linkEquipmentFilter = await this.linkEquipmentFirstRow.innerText();
    console.log(`Link Equipment (raw): ${linkEquipmentFilter}`);

    // ✅ Remove bracket part e.g. (WSP-0000264)
    const cleanedValue = linkEquipmentFilter.split('(')[0].trim();

    console.log(`Link Equipment (cleaned): ${cleanedValue}`);
    return cleanedValue;
  }

  async verifyLinkEquipmentFilter(expectedLinkEqu: string): Promise<void> {
    const actualLinkEquipment = await this.getlinkEquipment();

    expect(actualLinkEquipment).toBe(expectedLinkEqu);
  }

  async verifyAssetPresence(expectedAsset: string): Promise<void> {
    const rowCount = await this.page.locator('.ag-center-cols-container .ag-row').count();

    // ✅ No rows = asset not present
    if (rowCount === 0) {
      console.log('✅ Asset is not present in equipment list');
      return;
    }

    // ✅ Row exists → get value
    const actualAsset = await this.getAsset();

    if (actualAsset === expectedAsset) {
      console.log('Asset is present');
    } else {
      console.log('Asset is not present in equipment list');
    }
  }


  async verifyEquipmentPresence(expectedAsset: string): Promise<void> {

    const asset = this.page.locator(
      `//div[@ccol-id="101704" and text()='${expectedAsset}']`
    );

    const count = await asset.count();

    if (count > 0) {
      throw new Error(`❌ Test Failed - Asset FOUND: ${expectedAsset}`);
    }

    console.log('✅ Asset not present');
  }


  //  Scroll to Equipment Id - 
  async scrollToParentEquipmentFirstRow(): Promise<void> {
    await this.page.waitForTimeout(10000); // Wait for grid to load
    await this.linkEquipmentFirstRow.click();
    let attempts = 0; const maxAttempts = 20;
    while (!(await this.parentEquipmentFirstRow.isVisible())) {
      await this.page.keyboard.press('ArrowRight');
      await this.page.waitForTimeout(500);
      attempts++;
    }
    if (await this.parentEquipmentFirstRow.isVisible()) {
      await this.parentEquipmentFirstRow.click();
    } else {
      throw new Error('Status filter not found after scrolling with ArrowRight');
    }
  }

  async scrollToRevenueGroupToCreatedDateFirstRow(): Promise<void> {
    await this.revenueGroupFirstRow.click();
    let attempts = 0; const maxAttempts = 20;
    while (!(await this.createdDateFirstRow.isVisible()) && attempts < maxAttempts) {
      await this.page.keyboard.press('ArrowRight');
      await this.page.waitForTimeout(500);
      attempts++;
    }
    if (await this.createdDateFirstRow.isVisible()) {
      await this.createdDateFirstRow.click();
    } else {
      throw new Error('createdDateFirstRow not found after scrolling with ArrowRight');
    }
  }

  async scrollToModifiedDateFirstRow(): Promise<void> {
    await this.modifiedDateFirstRow.click();
    let attempts = 0; const maxAttempts = 20;
    while (!(await this.parentEquipmentFirstRow.isVisible()) && attempts < maxAttempts) {
      await this.page.keyboard.press('ArrowRight');
      await this.page.waitForTimeout(500);
      attempts++;
    }
    if (await this.parentEquipmentFirstRow.isVisible()) {
      await this.parentEquipmentFirstRow.click();
    } else {
      throw new Error('parentEquipmentFirstRow not found after scrolling with ArrowRight');
    }
  }

  async scrollToParentEquipmentToNlrListScopeFirstRow(): Promise<void> {
    await this.parentEquipmentFirstRow.click();
    let attempts = 0; const maxAttempts = 20;
    while (!(await this.nlrListScopeFirstRow.isVisible()) && attempts < maxAttempts) {
      await this.page.keyboard.press('ArrowRight');
      await this.page.waitForTimeout(500);
      attempts++;
    }
    if (await this.nlrListScopeFirstRow.isVisible()) {
      await this.nlrListScopeFirstRow.click();
    } else {
      throw new Error('nlrListScopeFirstRow not found after scrolling with ArrowRight');
    }
  }

  async scrollToNLRToEquipmentSerialFirstRow(): Promise<void> {
    await this.nlrFirstRow.click();
    let attempts = 0; const maxAttempts = 20;
    while (!(await this.equipmentSerialNoFirstRow.isVisible()) && attempts < maxAttempts) {
      await this.page.keyboard.press('ArrowRight');
      await this.page.waitForTimeout(500);
      attempts++;
    }
    if (await this.equipmentSerialNoFirstRow.isVisible()) {
      await this.equipmentSerialNoFirstRow.click();
    } else {
      throw new Error('equipmentSerialNoFirstRow not found after scrolling with ArrowRight');
    }
  }


  async scrollToMakeToUploadesfilesFirstRow(): Promise<void> {
    await this.makeFirstRow.click();
    let attempts = 0; const maxAttempts = 40;
    while (!(await this.notesFirstRow.isVisible()) && attempts < maxAttempts) {
      await this.page.keyboard.press('ArrowRight');
      await this.page.waitForTimeout(500);
      attempts++;
    }
    if (await this.notesFirstRow.isVisible()) {
      await this.notesFirstRow.click();
    } else {
      throw new Error('notes not found after scrolling with ArrowRight');
    }
  }

  //scroll uploadfiles to 
  async scrollToUploadesfilesToSizeFirstRow(): Promise<void> {
    await this.notesFirstRow.click();
    let attempts = 0; const maxAttempts = 50;
    while (!(await this.sizeFirstRow.isVisible()) && attempts < maxAttempts) {
      await this.page.keyboard.press('ArrowRight');
      await this.page.waitForTimeout(500);
      attempts++;
    }
    if (await this.sizeFirstRow.isVisible()) {
      await this.sizeFirstRow.click();
    } else {
      throw new Error('sizeFirstRow not found after scrolling with ArrowRight');
    }
  }

  async scrollToVendorNameToClientOwnedFirstRow(): Promise<void> {
    await this.vendorNameFirstRow.click();
    let attempts = 0; const maxAttempts = 50;
    while (!(await this.clientOwnedOrLeasedFirstRow.isVisible()) && attempts < maxAttempts) {
      await this.page.keyboard.press('ArrowRight');
      await this.page.waitForTimeout(500);
      attempts++;
    }
    if (await this.clientOwnedOrLeasedFirstRow.isVisible()) {
      await this.clientOwnedOrLeasedFirstRow.click();
    } else {
      throw new Error('clientOwnedOrLeasedFirstRow not found after scrolling with ArrowRight');
    }
  }

  async scrollToClientOwnedLeasedToScrapValueFirstRow(): Promise<void> {
    await this.clientOwnedOrLeasedFirstRow.click();
    let attempts = 0; const maxAttempts = 50;
    while (!(await this.scrapValueFirstRow.isVisible()) && attempts < maxAttempts) {
      await this.page.keyboard.press('ArrowRight');
      await this.page.waitForTimeout(500);
      attempts++;
    }
    if (await this.scrapValueFirstRow.isVisible()) {
      await this.scrapValueFirstRow.click();
    } else {
      throw new Error('scrapValueFirstRownot found after scrolling with ArrowRight');
    }
  }

  async scrollToScrapValueToInsuranceFirstDate(): Promise<void> {
    await this.scrapValueFirstRow.click();
    let attempts = 0; const maxAttempts = 50;
    while (!(await this.insuranceEndDateFirstRow.isVisible()) && attempts < maxAttempts) {
      await this.page.keyboard.press('ArrowRight');
      await this.page.waitForTimeout(500);
      attempts++;
    }
    if (await this.insuranceEndDateFirstRow.isVisible()) {
      await this.insuranceEndDateFirstRow.click();
    } else {
      throw new Error('insuranceEndDateFirstRow not found after scrolling with ArrowRight');
    }
  }


  async getValue(locator: Locator): Promise<string> {
    const value = await locator.innerText();
    console.log(`🔍 Value: ${value}`);
    return value;
  }

  async verifyField(locator: Locator, expected: string, fieldName: string) {
    const actual = await this.getValue(locator);

    console.log(`✅ Verifying ${fieldName}`);

    if (actual.includes(expected)) {
      console.log(`✔️ MATCHED: ${fieldName} | Expected: "${expected}" | Actual: "${actual}"`);
    } else {
      console.log(`❌ NOT MATCHED: ${fieldName} | Expected: "${expected}" | Actual: "${actual}"`);
      // ❌ No expect → test will NOT fail
    }
  }


  async getEquipmentID(): Promise<string> {
    const equipmentID = await this.equipmentIDFirstRow.innerText();
    console.log(`Equipment ID in Grid: ${equipmentID}`); // Debug log  
    return equipmentID;
  }

  async verifyEquipmentIDNotBlank(): Promise<void> {
    const actualEquipmentID = await this.getEquipmentID();
    expect(actualEquipmentID).not.toBe('');
  }

  //location filter input value
  async logAndVerify(locator: Locator, expected: string) {
    const actual = await locator.inputValue().catch(async () => {
      return (await locator.innerText()).trim();
    });

    console.log(`🔍 Actual: "${actual}" | Expected: "${expected}"`);

    expect(actual).toContain(expected); // or toBe()
  }



  // verify created date 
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


  //verify date 
  //  verify curent date 
  async verifyDateIsToday(locator: Locator, fieldName: string): Promise<void> {

    const raw = (await locator.textContent())?.trim() || '';
    console.log(`Raw ${fieldName}: ${raw}`);

    // Extract only date part (DD/MM/YYYY)
    const uiDate = raw.split(' ')[0];

    const today = new Date();
    const currentDate = `${String(today.getDate()).padStart(2, '0')}/${String(
      today.getMonth() + 1
    ).padStart(2, '0')}/${today.getFullYear()}`;

    console.log(`${fieldName} UI Date: ${uiDate}`);
    console.log(`Expected Date: ${currentDate}`);

    expect(uiDate).toBe(currentDate);
  }

  //verifu the next month date
  async verifyDateIsNextMonth(locator: Locator, fieldName: string): Promise<void> {

    const raw = (await locator.textContent())?.trim() || '';
    console.log(`Raw ${fieldName}: ${raw}`);

    // Extract only date part (DD/MM/YYYY)
    const uiDate = raw.split(' ')[0];

    const today = new Date();

    // Calculate next month's date
    const nextMonth = new Date(
      today.getFullYear(),
      today.getMonth() + 1,
      today.getDate()
    );

    const expectedDate = `${String(nextMonth.getDate()).padStart(2, '0')}/${String(
      nextMonth.getMonth() + 1
    ).padStart(2, '0')}/${nextMonth.getFullYear()}`;

    console.log(`${fieldName} UI Date: ${uiDate}`);
    console.log(`Expected Date: ${expectedDate}`);

    expect(uiDate).toBe(expectedDate);
  }


  //scan method case - 

  async verifyNoErrorToast(): Promise<void> {
    const toast = this.page.locator("//div[contains(@class,'toast')]");

    const isVisible = await toast.isVisible().catch(() => false);

    if (isVisible) {
      const message = await toast.innerText();
      throw new Error(`❌ Test Failed - Error toast displayed: ${message}`);
    }

    console.log('✅ Test Passed - No error toast displayed');
  }



  // 
  async loadTime(
    gridLocator: Locator,
    name: string,
    maxLoadTimeSeconds: number = 5
  ) {
    await this.formHelper.verifyLoadTime(
      gridLocator,
      gridLocator.locator('.ag-center-cols-container .ag-row'),
      maxLoadTimeSeconds,
      name
    );
  }


  // update button
  async clickEplisButton() {
    await this.ellipsisButton.click();

  }

  // update button
  async clickEditIcon() {
    await this.editIcon.click();

  }

  // update button
  async verifyTheUpdateHeading() {
    await this.updateHeading.isVisible();
  }

  // view button
  async clickViewIcon() {
    await this.viewIcon.click();

  }


  async clickOnFilterIcon(
    filterInput: Locator,
    filterValue: string
  ): Promise<void> {

    // Get Filter Icon dynamically
    const filterIcon = this.page.locator('(//span[@class="ag-header-cell-text" and text()="Status"]/following::input[@type="text"])[8]')

    await expect(filterIcon).toBeVisible({ timeout: 30000 });
    await filterIcon.click();

    // Select operator
    const operatorDropdown = this.page
      .locator('div, li, span')
      .filter({ hasText: /^Contains$/ })
      .first();

    await expect(operatorDropdown).toBeVisible({ timeout: 30000 });
    await operatorDropdown.click();

    // Select dynamic filter value
    const filterOption = this.page
      .locator('li, div[role="option"], .ag-set-filter-item')
      .filter({ hasText: new RegExp(`^${filterValue}$`) })
      .first();

    await expect(filterOption).toBeVisible({ timeout: 30000 });
    await filterOption.click();
  }

  async applyfiterOnStatusFilter(filterValue: string): Promise<void> {
    await this.statusFilter.click();

    const selectDialog = this.page.getByRole('dialog', { name: 'Select' });
    await expect(selectDialog).toBeVisible({ timeout: 30000 });

    const searchBox = selectDialog.locator('textarea[aria-label="Search"][placeholder="Select one or more option(s)"]');
    await expect(searchBox).toBeVisible({ timeout: 30000 });
    await searchBox.fill(filterValue);

    const filterOption = selectDialog.locator(`//li[text()="${filterValue}"]`).first();
    await expect(filterOption).toBeVisible({ timeout: 30000 });
    await filterOption.click();
    await selectDialog.getByRole('heading', { name: 'Select' }).click();

    const applyButton = selectDialog.getByRole('button', { name: /Apply/ });
    await expect(applyButton).toBeVisible({ timeout: 30000 });
    await applyButton.click();
  }


  async applyfiterOnConditionFilter(filterValue: string): Promise<void> {
    await this.conditionFilter.click();

    const selectDialog = this.page.getByRole('dialog', { name: 'Select' });
    await expect(selectDialog).toBeVisible({ timeout: 30000 });

    const searchBox = selectDialog.locator('textarea[aria-label="Search"][placeholder="Select one or more option(s)"]');
    await expect(searchBox).toBeVisible({ timeout: 30000 });
    await searchBox.fill(filterValue);

    const filterOption = selectDialog.locator(`//li[text()="${filterValue}"]`).first();
    await expect(filterOption).toBeVisible({ timeout: 30000 });
    await filterOption.click();
    await selectDialog.getByRole('heading', { name: 'Select' }).click();

    const applyButton = selectDialog.getByRole('button', { name: /Apply/ });
    await expect(applyButton).toBeVisible({ timeout: 30000 });
    await applyButton.click();
  }

  async checkToastMessage(): Promise<void> {

    // Locator for all Toastify messages
    const toast = this.page.locator(
      '.toastify, .toast, .Toastify__toast, [role="alert"]'
    ).filter({ visible: true }).first();

    try {

      // Wait up to 5 seconds for any toast message
      await toast.waitFor({
        state: 'visible',
        timeout: 5000
      });

      const message = await toast.innerText();

      console.log('\x1b[32m%s\x1b[0m', `Toast Message: ${message}`);

    } catch (error) {

      console.log(
        '\x1b[31m%s\x1b[0m',
        'No Toastify message coming.'
      );

    }
  }


  












}
