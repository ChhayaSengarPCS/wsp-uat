import { Page, Locator, expect } from '@playwright/test'
import { getLabels } from 'utils/labelHelper';
import path from 'path';

export class BulkEquipmentPage {
    readonly page: Page;

    readonly bulkEquipmentHeading: Locator;
    // readonly uploadFileInput: Locator; 
    // readonly uploadButton: Locator;
    // readonly downloadTemplateButton: Locator;

    // readonly uploadSuccessMessage: Locator;
    // readonly uploadErrorMessage: Locator;
    // readonly uploadErrorMessageCloseButton: Locator;

    readonly equipmentNameFirstRow: Locator;
    readonly equipmentTypeFirstRow: Locator;
    readonly equipmentCurrentLocationFirstRow: Locator;
    readonly equipmentTagNumberFirstRow: Locator;
    readonly equipmentHomeLocationFirstRow: Locator;
    readonly statusFirstRow: Locator;
    readonly revenueGroupFirstRow: Locator;
    readonly conditionFirstRow: Locator;
    readonly linkAssetFirstRow: Locator;

    // readonly  purchasePriceCurrency : Locator;
    // readonly  equipmentID : Locator;
    // readonly  cwipInvoiceId : Locator;
    // readonly capitalizationPriceCurrency : Locator;
    // readonly capitalizationDate : Locator;

    // readonly  nlrListScope : Locator    ;
    // readonly Nlr : Locator;
    // readonly  description : Locator;
    // readonly equipmentSerialNo : Locator;
    // readonly  model : Locator;
    // readonly  make : Locator;
    // readonly  notes : Locator;
    readonly chargeableBehaviourFirstRow: Locator;

    readonly searchInput: Locator;
    readonly selectCheckBox: Locator;
    readonly applyButton: Locator;



    readonly cancelButton: Locator;
    readonly saveButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.bulkEquipmentHeading = page.locator(`xpath = //h3[text() = "Upload Multiple Assets"]`);
        this.equipmentNameFirstRow = page.locator(`xpath =  //tr[@role="row" and @aria-rowindex="2"]//td[@role="gridcell" and @aria-colindex="2"]`);

        this.equipmentTypeFirstRow = page.locator(`xpath =  //tr[@role="row" and @aria-rowindex="2"]//td[@role="gridcell" and @aria-colindex="3"]`);
        this.searchInput = page.locator(`xpath=//input[@class="form-control form-control-solid treeview-input" and @placeholder="Search"]`);
        this.selectCheckBox = page.locator('xpath=//h5[text()="Select"]//following::input[@type="checkbox" and @aria-live="polite"]');
        this.applyButton = page.locator('xpath=//button[@type = "submit" and @class="btn btn-primary"]//span[@class="indicator-label" and text() = "Apply"]');

        this.equipmentCurrentLocationFirstRow = page.locator(`xpath =  //tr[@role="row" and @aria-rowindex="2"]//td[@role="gridcell" and @aria-colindex="4"]`);
        this.equipmentTagNumberFirstRow = page.locator(`xpath =  //tr[@role="row" and @aria-rowindex="2"]//td[@role="gridcell" and @aria-colindex="5"]`);
        this.equipmentHomeLocationFirstRow = page.locator(`xpath =  //tr[@role="row" and @aria-rowindex="2"]//td[@role="gridcell" and @aria-colindex="7"]`);
        this.statusFirstRow = page.locator(`xpath =  //tr[@role="row" and @aria-rowindex="2"]//td[@role="gridcell" and @aria-colindex="8"]`);
        this.revenueGroupFirstRow = page.locator(`xpath =  //tr[@role="row" and @aria-rowindex="2"]//td[@role="gridcell" and @aria-colindex="9"]`);
        this.conditionFirstRow = page.locator(`xpath =  //tr[@role="row" and @aria-rowindex="2"]//td[@role="gridcell" and @aria-colindex="10"]`);
        this.linkAssetFirstRow = page.locator(`xpath =  //tr[@role="row" and @aria-rowindex="2"]//td[@role="gridcell" and @aria-colindex="12"]`);
        this.chargeableBehaviourFirstRow = page.locator(`xpath =  //tr[@role="row" and @aria-rowindex="2"]//td[@role="gridcell" and @aria-colindex="54"]`);


        this.cancelButton = page.locator(`xpath = //button[@class="btn btn-danger me-3" and text() = "Cancel"]`);
        this.saveButton = page.locator(`form.form button[type='submit']`);
    }

    async gotoBulkEquipmentPage() {
        await this.page.goto('/ImportAsset', { waitUntil: 'domcontentloaded' });
        const heading = await this.bulkEquipmentHeading.textContent();
        expect(heading).toBe('Upload Multiple Assets');
    }

    async fillGridCell(row: number, col: number, value: string) {
        const cell = this.page.locator(`[aria-rowindex="${row}"] [aria-colindex="${col}"]`);
        await cell.click();
        await cell.dblclick();

        const input = this.page.locator('textarea.handsontableInput').last();
        await input.fill(value);
        await input.press('Enter');
    }

    async verifyCellValue(row: number, col: number, expected: string) {
        const cell = this.page.locator(`.handsontable tbody tr[aria-rowindex="${row}"] td[aria-colindex="${col}"]`);

        const actual = (await cell.textContent())?.trim();

        console.log(`Actual: ${actual}`);
        console.log(`Expected: ${expected}`);

        expect(actual).toBe(expected);
    }

    async clickSelectOptionApplyButton() {
        const applyBtn = this.page.locator('//button[@type="submit"]//span[text()="Apply"]').nth(1);
        //  const applyBtn = this.page.locator('//button[@type="submit"]//span[text()="Apply"]');
        await applyBtn.click();
    }


    async selectOption(value: string): Promise<void> {
        console.log('Selecting Option:', value);

        // ✅ Click dropdown (combobox inside modal)
        const dropdown = this.page.locator('.modal.show span.select2-selection');

        await expect(dropdown).toBeVisible({ timeout: 15000 });
        await dropdown.click();

        // ✅ Wait for search box
        const searchbox = this.page.locator('.select2-container--open input.select2-search__field');
        await expect(searchbox).toBeVisible({ timeout: 10000 });

        await searchbox.fill(value);

        // ✅ Select option (VERY IMPORTANT: use select2-results__option)
        const option = this.page.locator('.select2-container--open .select2-results__option', { hasText: value }).first();

        await expect(option).toBeVisible({ timeout: 10000 });
        await option.click();

        console.log('After Selecting:', value);


    }


    // revenueGroupFirstRow
    async clickOnRevenueGroupCell() {
        await expect(this.revenueGroupFirstRow).toBeVisible({ timeout: 20000 });
        await this.revenueGroupFirstRow.scrollIntoViewIfNeeded();
        await this.revenueGroupFirstRow.click();
        await this.revenueGroupFirstRow.dblclick();
    }


    //equipment Type cell
    async clickOnEquipmentTypeCell() {
        await expect(this.equipmentTypeFirstRow).toBeVisible({ timeout: 20000 });
        await this.equipmentTypeFirstRow.scrollIntoViewIfNeeded();
        await this.equipmentTypeFirstRow.click();
        await this.equipmentTypeFirstRow.dblclick();
    }


    async selectEquipmentType(value: string): Promise<void> {

        // const location = this.page.locator('//div[@data-control-id="101854"]//label[text() = "Default Location"]/following::textarea[@autocomplete = "off"][1]')
        // await this.locationFirstRow.waitFor({ state: 'visible', timeout: 5000 })
        // await this.locationFirstRow.dblclick();
        // await this.page.waitForTimeout(10000);
        await this.searchInput.waitFor({ state: 'visible', timeout: 5000 });
        await this.searchInput.press('Space');
        await this.page.waitForTimeout(300);
        await this.searchInput.fill(value);
        await this.page.waitForTimeout(1000)
        // await this.page.locator(`xpath=(//span[text()="${value}"])[1]`).click();
        // ✅ Use value instead of locator
        // const modal = this.page.locator('div[role="dialog"]');

        const option = this.page.locator(`span:has-text("${value}")`).first();
        // const option = this.page.locator(`//span[text()="${value}"]`).first();

        await option.waitFor({ state: 'visible', timeout: 5000 });
        await option.click();

    }

    async clickSelectEquipmentTypeApplyButton() {
        const applyBtn = this.page.locator('button[type="submit"]:visible').filter({ hasText: 'Apply' }).last();
        //  const applyBtn = this.page.locator('//button[@type="submit"]//span[text()="Apply"]');
        await applyBtn.click();
    }


    // Click and double-click on the given location cell
    async clickOnCell(cell: Locator) {
        await expect(cell).toBeVisible({ timeout: 20000 });
        await cell.scrollIntoViewIfNeeded();
        await cell.click();
        await cell.dblclick();
    }

    // select the current location 
    async clickOnLocationCell() {
        await expect(this.equipmentCurrentLocationFirstRow).toBeVisible({ timeout: 20000 });
        await this.equipmentCurrentLocationFirstRow.scrollIntoViewIfNeeded();
        await this.equipmentCurrentLocationFirstRow.click();
        await this.equipmentCurrentLocationFirstRow.dblclick();
    }

    async selectLocation(value: string): Promise<void> {

        // const location = this.page.locator('//div[@data-control-id="101854"]//label[text() = "Default Location"]/following::textarea[@autocomplete = "off"][1]')
        // await this.locationFirstRow.waitFor({ state: 'visible', timeout: 5000 })
        // await this.locationFirstRow.dblclick();
        // await this.page.waitForTimeout(10000);
        await this.searchInput.waitFor({ state: 'visible', timeout: 5000 });
        await this.searchInput.press('Space');
        await this.page.waitForTimeout(300);
        await this.searchInput.fill(value);
        await this.page.waitForTimeout(1000)
        // await this.page.locator(`xpath=(//span[text()="${value}"])[1]`).click();
        // ✅ Use value instead of locator
        // const modal = this.page.locator('div[role="dialog"]');

        const option = this.page.locator(`span:has-text("${value}")`).first();
        // const option = this.page.locator(`//span[text()="${value}"]`).first();

        await option.waitFor({ state: 'visible', timeout: 5000 });
        await option.click();
    }

    async clickApplyButton(): Promise<void> {
        // await this.applyButton.scrollIntoViewIfNeeded();
        await this.applyButton.click();
    }

 async clickOnSave(): Promise<void> {
        await this.saveButton.waitFor({ state: 'visible' })
        await this.saveButton.click();
        //await this.page.waitForTimeout(10000); // Wait for save to complete
        // await this.verifyToast('Done!', 'Information has been saved successfully');
    }



}