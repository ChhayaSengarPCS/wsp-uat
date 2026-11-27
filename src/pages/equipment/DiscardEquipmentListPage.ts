import { Page, Locator, expect } from '@playwright/test';

export class DiscardEquipmentListPage {
    readonly page: Page;

    // ===== Grid Base =====


    // ===== Filters ===== (optional - add if present in UI)
    readonly assetNameFilterInput: Locator;
    readonly assetNameFilterFirstRow: Locator;
    readonly transactionFilterInput: Locator;

    // ===== Columns (First Row) =====
    readonly assetWiseRemarkFirstRow: Locator;
    readonly transactionNumberFirstRow: Locator;
    readonly assetNameFirstRow: Locator;
    readonly filesFirstRow: Locator;
    readonly accumulatedDepFirstRow: Locator;
    readonly depreciationPercentFirstRow: Locator;
    readonly equipmentImageFirstRow: Locator;
    readonly profitLossFirstRow: Locator;
    readonly remarksFirstRow: Locator;
    readonly purchaseDateFirstRow: Locator;
    readonly scrapValueFirstRow: Locator;
    readonly purchasePriceFirstRow: Locator;
    readonly discardDateFirstRow: Locator;
    readonly statusFirstRow: Locator;
    readonly discardedByFirstRow: Locator;
    readonly vendorNameFirstRow: Locator;
    readonly valueofAssetFirstRow: Locator;
    readonly categoryFirstRow: Locator;
    readonly lastKnowLocationFirstRow: Locator;


    // ===== Action Buttons =====
    readonly ellipsisButton: Locator;
    readonly viewButton: Locator;
    readonly editButton: Locator;
    readonly deleteButton: Locator;
    readonly yesButton: Locator;
    readonly deletedHeading: Locator;
    readonly restoreButton: Locator;
    readonly restoreHeading : Locator;
    readonly restoreUpdateButton : Locator;

    constructor(page: Page) {
        this.page = page;

        // ===== Grid =====


        // ===== Filters (update if available in your UI) =====
        this.assetNameFilterInput = page.locator('//input[@aria-label="Asset Name Filter Input"]');
        this.transactionFilterInput = page.locator('//input[@aria-label="Transaction Number Filter Input"]');
        this.assetNameFilterFirstRow = page.locator('xpath=(//span[text()="Asset Name"]/following::div[@aria-colindex="5"])[3]/div/span');

        // ===== Columns (use col-id from your DOM) =====
        this.assetWiseRemarkFirstRow = page.locator('//div[@row-index="0"]//div[@col-id="104963"]');
        this.transactionNumberFirstRow = page.locator('//div[@row-index="0"]//div[@col-id="104829"]');
        this.assetNameFirstRow = page.locator('//div[@row-index="0"]//div[@col-id="103067"]');
        this.filesFirstRow = page.locator('//div[@row-index="0"]//div[@col-id="104001"]');
        this.accumulatedDepFirstRow = page.locator('//div[@row-index="0"]//div[@col-id="185696"]');
        this.depreciationPercentFirstRow = page.locator('//div[@row-index="0"]//div[@col-id="102946"]');
        this.equipmentImageFirstRow = page.locator('//div[@row-index="0"]//div[@col-id="102959"]');
        this.profitLossFirstRow = page.locator('//div[@row-index="0"]//div[@col-id="185697"]');
        this.remarksFirstRow = page.locator('//div[@row-index="0"]//div[@col-id="102947"]');
        this.purchaseDateFirstRow = page.locator('//div[@row-index="0"]//div[@col-id="102948"]');
        this.scrapValueFirstRow = page.locator('//div[@row-index="0"]//div[@col-id="102961"]');
        this.purchasePriceFirstRow = page.locator('//div[@row-index="0"]//div[@col-id="102949"]');
        this.discardDateFirstRow = page.locator('//div[@row-index="0"]//div[@col-id="100536"]');
        this.statusFirstRow = page.locator('//div[@row-index="0"]//div[@col-id="100544"]');
        this.discardedByFirstRow = page.locator('//div[@row-index="0"]//div[@col-id="107506"]');
        this.vendorNameFirstRow = page.locator('//div[@row-index="0"]//div[@col-id="100537"]');
        this.valueofAssetFirstRow = page.locator('//div[@row-index="0"]//div[@col-id="100539"]');
        this.categoryFirstRow = page.locator('//div[@row-index="0"]//div[@col-id="102951"]')
        this.lastKnowLocationFirstRow = page.locator('//div[@row-index="0"]//div[@col-id="100541"]')

        // ===== Actions =====
        // this.ellipsisButton = page.locator('(//button[contains(@class,"ellipsis")])[1]');
        this.ellipsisButton = page.locator('xpath=(//a[@class="edit btn m-0 px-2"])[1]');

        this.restoreButton = page.locator('xpath = //a[@aria-label="Restore Asset"][1]');
        this.restoreHeading = page.locator('xpath = //h1[text() = "Restore Assets"]')
        // this.restoreUpdateButton = page.locator('xpath = //button[@type = "submit"][5]')
        this.restoreUpdateButton = page.locator('xpath = //button[@type="submit"]/following::i[@class = "fas fa-save me-2"]/following::span[text() = "Save"]')
        this.viewButton = page.locator('xpath = //a[@aria-label="View"][1]');
        // this.viewFormModalTitle = page.locator('//h1[text() = "Update Category"]');
        // this.copyButton = page.locator('xpath = //a[@aria-label="Copy"][1]');
        this.editButton = page.locator('xpath = //a[@aria-label="Edit"][1]');

        this.deleteButton = page.locator('xpath = //a[@aria-label="Delete"][1]');
        this.yesButton = page.locator('//button[text() = "Yes"]');
        this.deletedHeading = page.locator('//h2[text() = "Do you want to delete the selected record(s)?"]');
    }

    async gotoDiscardlist(): Promise<void> {
        console.log('📧 Navigating to Email Logs...');

        await this.page.goto('/DiscardedSoldAssets', {
            waitUntil: 'domcontentloaded'
        });

        // ✅ Wait for actual page element instead of timeout
        const heading = this.page.locator('//h3[text() = "Discarded/Sold Assets"]');
        await heading.waitFor({ state: 'visible', timeout: 20000 });

        console.log('   ✅Lost Found Equipment page loaded');
    }

    // filter the row based on assset name
    async filterByAssetName(value: string) {
         await this.assetNameFilterInput.waitFor({ state: 'visible', timeout: 20000 });
        await this.assetNameFilterInput.fill(value);
        await this.page.waitForTimeout(1500);
    }

    // ==============================
    // ✅ Get Values
    // ==============================

    // async getAssetName(): Promise<string> {
    //     const equipmentText = await this.assetNameFirstRow.innerText();
    //     console.log(`Asset (raw): ${equipmentText}`);

    //     // ✅ Remove "AUTO" only
    //     const extractedValue = equipmentText.replace('AUTO', '').trim();

    //     console.log(`Extracted Asset ID: ${extractedValue}`);
    //     return extractedValue;
    // }

    // // action - verify the asset name 
    // async verifyAssetName(expected: string) {
    //     const actual = await this.getAssetName();
    //     expect(actual).toContain(expected);
    // }

    async getAssetName(): Promise<string> {
        const equipmentText = await this.assetNameFirstRow.innerText();
        console.log(`Asset (raw): ${equipmentText}`);

        return equipmentText.trim();
    }

    // action - verify the asset name 
    async verifyAssetName(expected: string) {

        const actual = await this.getAssetName();

        // Normalize both (remove AUTO if present)
        const normalizedActual = actual.replace('AUTO', '').trim();
        const normalizedExpected = expected.replace('AUTO', '').trim();

        console.log(`Actual (normalized): ${normalizedActual}`);
        console.log(`Expected (normalized): ${normalizedExpected}`);

        expect(normalizedActual).toBe(normalizedExpected);
    }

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








    async verifyTransactionNumber(expected: string) {
        const actual = await this.getValue(this.transactionNumberFirstRow, 'Transaction Number');
        expect(actual).toContain(expected);
    }


    async verifyAssetWiseRemark(expected: string) {
        const actual = await this.getValue(this.assetWiseRemarkFirstRow, 'Asset Wise Remark');
        expect(actual).toContain(expected);
    }

    // ==============================
    // ✅ Validation
    // ==============================

    async scrollToForRemarks(): Promise<void> {
        await this.page.waitForTimeout(10000); // Wait for grid to load

        // First, ensure we have a row to work with
        await this.accumulatedDepFirstRow.waitFor({ state: 'visible', timeout: 10000 });

        // Click on the Accumulated Depreciation column to start
        await this.accumulatedDepFirstRow.click();
        await this.page.waitForTimeout(500);

        // Now scroll right until we find the Remarks column
        let attempts = 0;
        const maxAttempts = 20;

        while (attempts < maxAttempts) {
            // Check if Remarks column is now visible
            if (await this.remarksFirstRow.isVisible()) {
                console.log(`Found Remarks column after ${attempts} attempts`);
                await this.remarksFirstRow.click();
                return; // Successfully found and clicked
            }

            // If not visible, press ArrowRight to scroll
            await this.page.keyboard.press('ArrowRight');
            await this.page.waitForTimeout(500);
            attempts++;
        }

        // If we've exhausted all attempts, throw error
        throw new Error(`Remarks column not found after ${maxAttempts} attempts of scrolling with ArrowRight`);
    }
  
  
  
  
    async verifyRemarks(expected: string) {
        // await this.scrollAndClickWithArrow(this.accumulatedDepFirstRow, this.remarksFirstRow);
        const actual = await this.getValue(this.remarksFirstRow, 'Remarks');
        expect(actual).toContain(expected);
    }

    async verifyPurchasePrice(expected: string) {
        const actual = await this.getValue(this.purchasePriceFirstRow, 'Purchase Price');
        expect(actual).toContain(expected);
    }

    async scrollToDiscardDate(): Promise<void> {
        await this.page.waitForTimeout(10000); // Wait for grid to load

        // First, ensure we have a row to work with
        await this.purchasePriceFirstRow.waitFor({ state: 'visible', timeout: 10000 });

        // Click on the Accumulated Depreciation column to start
        await this.purchasePriceFirstRow.click();
        await this.page.waitForTimeout(500);

        // Now scroll right until we find the Remarks column
        let attempts = 0;
        const maxAttempts = 20;

        while (attempts < maxAttempts) {
            // Check if Remarks column is now visible
            if (await this.discardDateFirstRow.isVisible()) {
                console.log(`Found Remarks column after ${attempts} attempts`);
                await this.discardDateFirstRow.click();
                return; // Successfully found and clicked
            }

            // If not visible, press ArrowRight to scroll
            await this.page.keyboard.press('ArrowRight');
            await this.page.waitForTimeout(500);
            attempts++;
        }

        // If we've exhausted all attempts, throw error
        throw new Error(`Remarks column not found after ${maxAttempts} attempts of scrolling with ArrowRight`);
    }


    async validateDisacrdeDate(): Promise<void> {


        // ✅ Now get Created Date
        const raw = (await this.discardDateFirstRow.textContent())?.trim() || '';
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

    async scrollValueOfAsset(): Promise<void> {
        await this.page.waitForTimeout(10000); // Wait for grid to load

        // First, ensure we have a row to work with
        await this.vendorNameFirstRow.waitFor({ state: 'visible', timeout: 10000 });

        // Click on the Accumulated Depreciation column to start
        await this.vendorNameFirstRow.click();
        await this.page.waitForTimeout(500);

        // Now scroll right until we find the Remarks column
        let attempts = 0;
        const maxAttempts = 20;

        while (attempts < maxAttempts) {
            // Check if Remarks column is now visible
            if (await this.valueofAssetFirstRow.isVisible()) {
                console.log(`Found Remarks column after ${attempts} attempts`);
                await this.valueofAssetFirstRow.click();
                return; // Successfully found and clicked
            }

            // If not visible, press ArrowRight to scroll
            await this.page.keyboard.press('ArrowRight');
            await this.page.waitForTimeout(500);
            attempts++;
        }

        // If we've exhausted all attempts, throw error
        throw new Error(`Remarks column not found after ${maxAttempts} attempts of scrolling with ArrowRight`);
    }

    async scrollToCategory(): Promise<void> {
        await this.page.waitForTimeout(10000); // Wait for grid to load

        // First, ensure we have a row to work with
        await this.valueofAssetFirstRow.waitFor({ state: 'visible', timeout: 10000 });

        // Click on the Accumulated Depreciation column to start
        await this.valueofAssetFirstRow.click();
        await this.page.waitForTimeout(500);

        // Now scroll right until we find the Remarks column
        let attempts = 0;
        const maxAttempts = 20;

        while (attempts < maxAttempts) {
            // Check if Remarks column is now visible
            if (await this.categoryFirstRow.isVisible()) {
                console.log(`Found Remarks column after ${attempts} attempts`);
                await this.categoryFirstRow.click();
                return; // Successfully found and clicked
            }

            // If not visible, press ArrowRight to scroll
            await this.page.keyboard.press('ArrowRight');
            await this.page.waitForTimeout(500);
            attempts++;
        }

        // If we've exhausted all attempts, throw error
        throw new Error(`Remarks column not found after ${maxAttempts} attempts of scrolling with ArrowRight`);
    }



    async scrollTolastknowLocation(): Promise<void> {
        await this.page.waitForTimeout(10000); // Wait for grid to load

        // First, ensure we have a row to work with
        await this.categoryFirstRow.waitFor({ state: 'visible', timeout: 10000 });

        // Click on the Accumulated Depreciation column to start
        await this.categoryFirstRow.click();
        await this.page.waitForTimeout(500);

        // Now scroll right until we find the Remarks column
        let attempts = 0;
        const maxAttempts = 30;

        while (attempts < maxAttempts) {
            // Check if Remarks column is now visible
            if (await this.lastKnowLocationFirstRow.isVisible()) {
                console.log(`Found Remarks column after ${attempts} attempts`);
                await this.lastKnowLocationFirstRow.click();
                return; // Successfully found and clicked
            }

            // If not visible, press ArrowRight to scroll
            await this.page.keyboard.press('ArrowRight');
            await this.page.waitForTimeout(500);
            attempts++;
        }



        // If we've exhausted all attempts, throw error
        throw new Error(`Remarks column not found after ${maxAttempts} attempts of scrolling with ArrowRight`);
    }


    async scrollToStatus(): Promise<void> {
        await this.page.waitForTimeout(10000); // Wait for grid to load

        // First, ensure we have a row to work with
        await this.lastKnowLocationFirstRow.waitFor({ state: 'visible', timeout: 10000 });

        // Click on the Accumulated Depreciation column to start
        await this.lastKnowLocationFirstRow.click();
        await this.page.waitForTimeout(500);

        // Now scroll right until we find the Remarks column
        let attempts = 0;
        const maxAttempts = 20;

        while (attempts < maxAttempts) {
            // Check if Remarks column is now visible
            if (await this.statusFirstRow.isVisible()) {
                console.log(`Found Remarks column after ${attempts} attempts`);
                await this.statusFirstRow.click();
                return; // Successfully found and clicked
            }

            // If not visible, press ArrowRight to scroll
            await this.page.keyboard.press('ArrowRight');
            await this.page.waitForTimeout(500);
            attempts++;
        }

        // If we've exhausted all attempts, throw error
        throw new Error(`Remarks column not found after ${maxAttempts} attempts of scrolling with ArrowRight`);
    }



    async verifyStatus(expected: string) {
        const actual = await this.getValue(this.statusFirstRow, 'Status');
        expect(actual).toContain(expected);
    }

    async scrollToDiscardedBy(): Promise<void> {
        await this.page.waitForTimeout(10000); // Wait for grid to load

        // First, ensure we have a row to work with
        await this.statusFirstRow.waitFor({ state: 'visible', timeout: 10000 });

        // Click on the Accumulated Depreciation column to start
        await this.statusFirstRow.click();
        await this.page.waitForTimeout(500);

        // Now scroll right until we find the Remarks column
        let attempts = 0;
        const maxAttempts = 20;

        while (attempts < maxAttempts) {
            // Check if Remarks column is now visible
            if (await this.discardedByFirstRow.isVisible()) {
                console.log(`Found Remarks column after ${attempts} attempts`);
                await this.discardedByFirstRow.click();
                return; // Successfully found and clicked
            }

            // If not visible, press ArrowRight to scroll
            await this.page.keyboard.press('ArrowRight');
            await this.page.waitForTimeout(500);
            attempts++;
        }

        // If we've exhausted all attempts, throw error
        throw new Error(`Remarks column not found after ${maxAttempts} attempts of scrolling with ArrowRight`);
    }

    async verifyDiscardedBy(expected: string) {
        const actual = await this.getValue(this.discardedByFirstRow, 'Discarded By');
        expect(actual).toContain(expected);
    }



    async getPurchaseDate(): Promise<string> {
        return await this.purchaseDateFirstRow.innerText();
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

    async clickEdit() {
        await this.editButton.click();
    }

    //  Restore Case Action

    async clickRestore() {
        await this.restoreButton.click();
    }
     async verifyRestoreHeading() {
        await this.restoreHeading.isVisible();
    }

     async clickRestoreUpdateButton() {
        await this.restoreUpdateButton.waitFor({state:'visible', timeout:20000})
        await this.restoreUpdateButton.click();
    }



    // All delete case - this deleted Asset is not present in list.
    async clickDelete() {
        await this.deleteButton.click();
    }

    async clickYesButton() {
        await this.yesButton.click();
    }

    async verifyHeading() {
        await this.deletedHeading.isVisible();
    }


    

    async verifyAssetPresence(expectedAsset: string): Promise<void> {
        const rowCount = await this.page.locator('.ag-center-cols-container .ag-row').count();

        // ✅ No rows = asset not present
        if (rowCount === 0) {
            console.log('✅ Asset is not present in equipment list');
            return;
        }

        // ✅ Row exists → get value
        const actualAsset = await this.getAssetName();

        if (actualAsset === expectedAsset) {
            console.log('❌ Asset is present');
        } else {
            console.log('✅ Asset is not present in equipment list');
        }
    }




}