import { Page, Locator, expect } from '@playwright/test';
import { getPriority } from 'os';
import { FormHelper } from 'utils/FormHelper';

export class ManageTicketEditPage {

  readonly page: Page;

  readonly formHelper: FormHelper;

  // ================= Buttons =================
  readonly ellipsisButton: Locator;
  readonly editButton: Locator;
  readonly updateButton: Locator;
  readonly cancelButton: Locator;
  readonly clearParentCategoryButton: Locator;

  // ================= Modal =================
  readonly modalTitle: Locator;


  //   ==========Edit form Fields===========
  readonly assetName: Locator;
  readonly equipmentLocation: Locator;
  readonly ticketType: Locator;
  readonly ticketGroup: Locator;
  readonly priority: Locator;
  readonly details: Locator;
  readonly assignedTo: Locator;
  readonly severity: Locator;
  readonly startDate: Locator;
  readonly resolutionNTracking: Locator;
  readonly closeToggle: Locator;
  readonly relatedCost: Locator;
  readonly remarks: Locator;
  readonly updateBtn: Locator;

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

  // dropdown
  readonly assetNameDropdown: Locator;
  readonly equipmentLocationDropdown: Locator;
  readonly ticketTypeDropdown: Locator;
  readonly ticketGroupDropdown: Locator;

  constructor(page: Page) {
    this.page = page;
    this.formHelper = new FormHelper(page);

    // ================= Buttons =================
    this.ellipsisButton = page.locator('(//a[@class="edit btn m-0 px-2"])[1]');
    this.editButton = page.locator('xpath = //a[@aria-label="Edit"][1]');
    this.updateButton = page.getByRole('button', { name: 'Update' });
    this.cancelButton = page.getByRole('button', { name: 'Cancel/Clear' });
    this.clearParentCategoryButton = page.locator('a.clear-button[title="Clear"]').first();


    this.ellipsisButton = page.locator('xpath=(//a[@class="edit btn m-0 px-2"])[1]');
    // this.viewButton = page.locator('xpath = //a[@aria-label="View"][1]');
    // this.viewFormModalTitle = page.locator('//h1[text() = "Update Ticket"]');
    // this.copyButton = page.locator('xpath = //a[@aria-label="Copy"][1]');
    this.editButton = page.locator('xpath = //a[@aria-label="Edit"][1]');


    // ================= Modal =================
    this.modalTitle = page.locator('//h1[contains(text(),"Update Ticket")]');

    // =================Edit Form Fields=======================

    this.assetName = page.locator(`xpath = //select[@name = "assetId"]`)
    this.equipmentLocation = page.locator(`xpath=//label[text()="Equipment Location"]/following::textarea[1] `)
    this.ticketType = page.locator(`xpath = //xpath=//label[text()="Tikcet Type"]/following::textarea[1]`)
    this.ticketGroup = page.locator(`xpath = //select[@name = "groupId"]`);

    //dropdown
    this.assetNameDropdown = page.locator(`xapth = //label[text() = "Asset"]/following::span[1]`)
    this.equipmentLocationDropdown = page.locator(`xpath = //label[text() = "Equipment Location"]/following::textarea[1] `)
    this.ticketTypeDropdown = page.locator(`xpath = //label[text() = "Ticket Type"]/following::textarea[1]`)
    this.ticketGroupDropdown = page.locator(`xpath = //label[text() = "Ticket Group"]/following::span[1]`);
   
    //
    this.priority = page.locator(`xpath = //select[@name = "priorityId"]`);
    this.details = page.locator(`xpath = //textarea[@name = "description"]`);
    this.assignedTo = page.locator(`xpath = //select[@name="assigneeId"]`)
    this.severity = page.locator(`xpath = //select[@name = "severityid"]`);
    this.startDate = page.locator(`xpath = //div[@data-control-id="201230"]`)
    this.resolutionNTracking = page.locator(`xpath = //div[text() = "Resolution & Tracking"]`)
    this.closeToggle = page.locator(`xpath = //label[@data-control-id="103166"]`);
    this.relatedCost = page.locator(`xpath = //input[@name = "expenseAmount"]`);
    this.remarks = page.locator(`xpath = //textarea[@name="ticketRemarks"]`);
    this.updateBtn = page.locator(`xpath = //button[@type = "submit"][5]`);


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
  async clickEllipsisButton() {
    await this.ellipsisButton.click();
  }


  async clickEditButton(): Promise<void> {
    await expect(this.editButton).toBeVisible();
    await this.editButton.click();
  }


 

async clickTimeloadEditButton(): Promise<void> {

    const RED = '\x1B[31m';
    const GREEN = '\x1B[32m';
    const RESET = '\x1B[0m';

    console.log('Clicking Edit Button...');

    const startTime = performance.now();

    await expect(this.editButton).toBeVisible();
    await this.editButton.click();

    await expect(this.modalTitle).toBeVisible({
        timeout: 60000
    });

    const loadingTime = (performance.now() - startTime) / 1000;

    console.log('\n========== EDIT FORM PERFORMANCE ==========');

    if (loadingTime > 5) {
        console.log(
            `${RED}WARNING: Edit form took ${loadingTime.toFixed(2)} seconds to open (Above 5 seconds)${RESET}`
        );
    } else {
        console.log(
            `${GREEN}Edit form opening time: ${loadingTime.toFixed(2)} seconds${RESET}`
        );
    }

    console.log('===========================================\n');
}



  //   async clickEditButton() {
  //     await this.editButton.click();
  //   }



  async clickCancelButton(): Promise<void> {
    await expect(this.cancelButton).toBeVisible();
    await this.cancelButton.click();
  }

  // ================= Modal Verification =================

  async verifyModalVisible(): Promise<void> {
    await expect(this.modalTitle).toBeVisible({ timeout: 20000 });
  }

  //  wait  for loding 
  async waitForFormToLoad(): Promise<void> {
    await this.page.waitForLoadState('networkidle');
  }

  // ================= Get Pre-filled Values =================

  //get the dropdown value
  async getDropdownValue(locator: Locator): Promise<string> {
    await expect(locator).toBeVisible({ timeout: 10000 });

    const actual = await locator.textContent();

    console.log(`Dropdown value: ${actual}`);

    return actual ?? '';
  }
 
  // verify the dropdown
  async verifyDropdownValue(locator: Locator, expected: string): Promise<void> {
    const actual = await this.getDropdownValue(locator);

    expect(actual).toBe(expected);
  }



  async getAssetName(): Promise<string> {
    await this.assetName.waitFor({ state: 'visible' });
    const value = await this.assetName.inputValue();
    console.log(`Pre-filled Asset Name: ${value}`);
    return value.trim();
  }

  async verifyAssetName(expected: string): Promise<void> {
    const actual = await this.getAssetName();
    expect(actual).toBe(expected);
  }



  async getEquipmentLocation(): Promise<string> {
    await this.equipmentLocation.waitFor({ state: 'visible' });
    const value = await this.equipmentLocation.inputValue();
    console.log(`Pre-filled equipmentLocation: ${value}`);
    return value.trim();

  }

  async verifyEquipmentLocation(expected: string): Promise<void> {
    const actual = await this.getEquipmentLocation();
    expect(actual).toBe(expected);
  }



  async getTicketType(): Promise<boolean> {
    await this.ticketType.waitFor({ state: 'visible' });
    const isChecked = await this.ticketType.isChecked();
    console.log(`Pre-filled Cascade Status: ${isChecked ? 'Yes' : 'No'}`);
    return isChecked;
  }

  //   verify Ticket type
  async verifyTicketType(expected: string): Promise<void> {
    const actual = await this.getTicketType();
    expect(actual).toBe(expected);
  }


  async getTicketGroup(): Promise<string> {
    await this.ticketGroup.waitFor({ state: 'visible' });
    const value = await this.ticketGroup.inputValue();
    console.log(`Pre-filled ticketGroup: ${value}`);
    return value.trim();
  }

  //   verify Ticket Group
  async verifyTicketgroup(expected: string): Promise<void> {
    const actual = await this.getTicketGroup();
    expect(actual).toBe(expected);
  }



  async getPriority(): Promise<string> {
    await this.priority.waitFor({ state: 'visible' });
    const value = await this.priority.inputValue();
    console.log(`Pre-filled priority: ${value}`);
    return value.trim();
  }


  //   //   verify Ticket type
  async verifyTicketPriority(expected: string): Promise<void> {
    const actual = await this.getPriority();
    expect(actual).toBe(expected);
  }

  async getDetials(): Promise<string> {
    await this.details.waitFor({ state: 'visible' });
    const value = await this.details.inputValue();
    console.log(`Pre-filled details: ${value}`);
    return value.trim();
  }

  //   verify Ticket Details
  async verifyTicketDetials(expected: string): Promise<void> {
    const actual = await this.getDetials();
    expect(actual).toBe(expected);
  }

  async getAssignedTo(): Promise<string> {
    await this.assignedTo.waitFor({ state: 'visible' });
    const value = await this.assignedTo.inputValue();
    console.log(`Pre-filled assignedTo: ${value}`);
    return value.trim();
  }

  //   verify Assigned To
  async verifyAssignedTo(expected: string): Promise<void> {
    const actual = await this.getAssignedTo();
    expect(actual).toBe(expected);
  }

  //   severity
  async getSeverity(): Promise<string> {
    await this.severity.waitFor({ state: 'visible' });
    const value = await this.severity.inputValue();
    console.log(`Pre-filled severityn: ${value}`);
    return value.trim();
  }

  //   verify Ticket Severity
  async verifySeverity(expected: string): Promise<void> {
    const actual = await this.getSeverity();
    expect(actual).toBe(expected);
  }

  //   startDate
  async getStartDate(): Promise<string> {
    await this.startDate.waitFor({ state: 'visible' });
    const value = await this.startDate.inputValue();
    console.log(`Pre-filled startDate: ${value}`);
    return value.trim();
  }

  //   click on Resolution & Tracking
  async ExpandResolutionNTrackingInfo(): Promise<void> {
    await this.resolutionNTracking.click();
  }

  // =========================
  // ✅ TOGGLES (SMART)
  // =========================
  async setToggle(toggle: Locator, value: boolean) {
    const isChecked = await toggle.isChecked();
    if (isChecked !== value) {
      await toggle.click();
    }
  }

  async enableTicketClose() {
    await this.setToggle(this.closeToggle, true);
  }

  // //   fill Related Cost

  async fillRelatedCost(value: string) {
    await this.relatedCost.fill(value)
  }

  async fillRemarks(value: string) {
    await this.remarks.fill(value)
  }

  async clickUpdateButton(): Promise<void> {
    await expect(this.updateButton).toBeVisible();
    await this.updateButton.click();
  }







}