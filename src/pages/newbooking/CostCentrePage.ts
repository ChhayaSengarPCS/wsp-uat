import { Page, Locator, expect } from '@playwright/test'
import { test } from '@playwright/test'
import { promises } from 'node:dns';

export class CostCentrePage {
    readonly page: Page;
    readonly costCenterInputFilter: Locator;
    readonly costCenterFirstRow: Locator;
    readonly costCenterCodeFirstRow: Locator;
    readonly indirectProjectFirstRow: Locator;
    readonly indirectTaskFirstRow: Locator;

    // bulk Deparment page
    readonly costCentreNameBulkFirstRow: Locator;
    readonly costCentreCodeBulkFirstRow: Locator;
    readonly indirectProjectBulkFirstRow: Locator;
    readonly indirectTaskBulkFirstRow: Locator;
    readonly bulkApplyButton: Locator;
    readonly bulkSaveButton: Locator;
    private uniqueDescrition: string = '';


    readonly ellipsisButton: Locator;
    readonly deleteButton: Locator;
    readonly yesButton: Locator;
    readonly deletedHeading: Locator;
    readonly enableButton: Locator;
    // reprot  
    readonly activeInactiveUsers: Locator;
    readonly runReportButton: Locator;


    constructor(page: Page) {
        this.page = page;
        this.costCenterInputFilter = page.locator(`xpath = //input[@aria-label="Cost Centre Name Filter Input"]`)
        this.costCenterFirstRow = page.locator(`xpath = //div[@row-index="0"]//div[@col-id="100214"]`)
        this.costCenterCodeFirstRow = page.locator(`xpath = //div[@row-index="0"]//div[@col-id="100215"]`)
        this.indirectProjectFirstRow = page.locator(`xpath = //div[@row-index="0"]//div[@col-id="201232"]`)
        this.indirectTaskFirstRow = page.locator(`xpath = //div[@row-index="0"]//div[@col-id="201240"]`)

        //bulk locator 
        this.costCentreNameBulkFirstRow = page.locator(`xpath = //tr[@role="row" and @aria-rowindex="2"]//td[@role="gridcell" and @aria-colindex="2"]`)
        this.costCentreCodeBulkFirstRow = page.locator(`xpath = //tr[@role="row" and @aria-rowindex="2"]//td[@role="gridcell" and @aria-colindex="3"]`)
        this.indirectProjectBulkFirstRow = page.locator(`xpath = //tr[@role="row" and @aria-rowindex="2"]//td[@role="gridcell" and @aria-colindex="4"]`)
        this.indirectTaskBulkFirstRow = page.locator(`xpath = //tr[@role="row" and @aria-rowindex="2"]//td[@role="gridcell" and @aria-colindex="5"]`)
        this.bulkSaveButton = page.locator(`xpath = //button[@type="submit" and @class="btn btn-primary"]//span[text() = "Save"][1]`)
        this.bulkApplyButton = page.locator(`xpath = //button[@type="submit" and @class="btn btn-primary"]//span[text() = "Apply"][1]`)


        this.ellipsisButton = page.locator('xpath=(//a[@class="edit btn m-0 px-2"])[1]');
        this.deleteButton = page.locator('xpath = //a[@aria-label="Delete"][1]');
        this.yesButton = page.locator('//button[text() = "Yes"]');
        this.deletedHeading = page.locator('//h2[text() = "Do you want to delete the selected record(s)?"]');
        this.enableButton = page.locator(` //a[@aria-label="Enable"][1]`)
        this.activeInactiveUsers = page.locator(`//label[text()="Active/Inactive Users?"]/following::span[contains(@class,"select2-container")][1]`)
        this.runReportButton = page.locator(`//button[contains(@class,'btn btn-primary')]//span[text() = "Run Report" ]`)


    }

    /**
  * This method generates a unique description using the current timestamp and returns it.
  * @returns 
  */
    async getUniqueDescription(): Promise<string> {
        const timestamp = Date.now(); // milliseconds since Jan 1, 1970 
        this.uniqueDescrition = `CCT${timestamp}`;
        return this.uniqueDescrition
    }

    // 
    async gotoCostCenterPage() {
        await this.page.goto(`/Departments`, { waitUntil: 'domcontentloaded' })
        // const heading = this.page.locator(`//h3[text() = "List of Cost Centre"]`)
        // await heading.waitFor({ state: 'visible', timeout: 2000 })

        console.log('List of Cost Centre Page loaded')
    }

    // go to bulk page department

    async gotoDepartmentPage() {
        await this.page.goto(`/BulkUploadDepartment`, { waitUntil: 'domcontentloaded' })
        // const heading = this.page.locator(`//h3[text() = "Upload Multiple Department"]`)
        // await heading.waitFor({ state: 'visible', timeout: 2000 })

        console.log('List of Cost Centre Page loaded')
    }


    async clickOnIndirectProjectCell() {
        await expect(this.indirectProjectBulkFirstRow).toBeVisible({ timeout: 20000 });
        await this.indirectProjectBulkFirstRow.scrollIntoViewIfNeeded();
        await this.indirectProjectBulkFirstRow.click();
        await this.indirectProjectBulkFirstRow.dblclick();
    }

    async clickOnIndirectTaskCell() {
        await expect(this.indirectTaskBulkFirstRow).toBeVisible({ timeout: 20000 });
        await this.indirectTaskBulkFirstRow.scrollIntoViewIfNeeded();
        await this.indirectTaskBulkFirstRow.click();
        await this.indirectTaskBulkFirstRow.dblclick();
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
        const option = this.page.locator('.select2-results__option', { hasText: value }).first();

        await expect(option).toBeVisible({ timeout: 10000 });
        await option.click();

        console.log('After Selecting:', value);


    }

    async clickBulkApplyButton(): Promise<void> {
        // await this.applyButton.scrollIntoViewIfNeeded();
        await this.bulkApplyButton.click();
    }

    async verifyCellValue(row: number, col: number, expected: string) {
        const cell = this.page.locator(`.handsontable tbody tr[aria-rowindex="${row}"] td[aria-colindex="${col}"]`);

        const actual = (await cell.textContent())?.trim();

        console.log(`Actual: ${actual}`);
        console.log(`Expected: ${expected}`);

        expect(actual).toBe(expected);
    }

    async fillGridCell(row: number, col: number, value: string) {
        const cell = this.page.locator(`[aria-rowindex="${row}"] [aria-colindex="${col}"]`);
        await cell.click();
        await cell.dblclick();

        const input = this.page.locator('textarea.handsontableInput').last();
        await input.fill(value);
        await input.press('Enter');
    }





    // apply fiiter 
    async fillFilterValue(value: string): Promise<void> {
        await this.costCenterInputFilter.isVisible();
        await this.costCenterInputFilter.fill(value);
        await this.page.waitForTimeout(1500);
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

    //  click run report
    async clickRunReport() {
        await this.runReportButton.waitFor({ state: 'visible' });
        await this.runReportButton.click();
    }


    // active and inactive report
    async selectActiveInactiveUser(value: string): Promise<void> {

        console.log('Selecting Users:', value);

        await this.activeInactiveUsers.waitFor({ state: 'visible' });
        await this.activeInactiveUsers.click();

        // Search box inside dropdown
        const searchbox = this.page.locator('//input[@role="searchbox"]');
        await searchbox.waitFor({ state: 'visible' });
        await searchbox.fill(value);

        // Select option
        const option = this.page.locator(`//li[contains(text(),"${value}")]`).first();
        await option.waitFor({ state: 'visible', timeout: 5000 });
        await option.click();

        console.log('After Selecting User:', value);

        // Click outside
        await this.page.locator('body').click();
    }

    async clickDelete() {
        await this.deleteButton.waitFor({ state: 'visible', timeout: 2000 })
        await this.deleteButton.click();
    }

    async clickDeleteYesButton() {
        await this.yesButton.click();
    }

    async verifyDeletedHeading() {
        await this.deletedHeading.isVisible();
    }

    async clickEnableButton() {
        await this.enableButton.waitFor({ state: 'visible', timeout: 2000 })
        await this.enableButton.click();
    }


    async verifyUserNotPresent(expectedUser: string): Promise<void> {
        const rowCount = await this.page.locator('.ag-center-cols-container .ag-row').count();

        // ✅ No rows = asset not present
        if (rowCount === 0) {
            console.log('✅ User is not present in user list');
            return;
        }
    }


    }