import { Page, Locator, expect } from "@playwright/test"
import exp from "node:constants";

export class CreateEquipmentTypeConfigPage {
    readonly page: Page;
    // readonly location: Locator;
    readonly pageHeading: Locator;
    readonly locationFirstRow: Locator;
    readonly searchInput: Locator;
    readonly selectCheckBox: Locator;
    readonly applyButton: Locator;




    readonly billingFrequencyFirstRow: Locator;
    readonly currencyFirstRow: Locator;
    readonly equipmentTypeFirstRow: Locator;
    readonly dailyRatesFirstRow: Locator;
    readonly revenueGroupFirstRow: Locator;
    readonly equipmentCustodianFirstRow: Locator;
    readonly nlrListScopeFirstRow : Locator;
    readonly chargeableBehaviourFirstRow: Locator;
    readonly saveButton: Locator;


    constructor(page: Page) {
        this.page = page
        this.pageHeading = page.locator(`xpath = //h3[text() = "Upload Equipment Type Configuration"]`)
        this.locationFirstRow = page.locator(`xpath = //tr[@role="row" and @aria-rowindex="2"]//td[@role="gridcell" and @aria-colindex="2"]`)
        // this.locationFirstRowEditCell = page.locator('xpath=(//span[text()="Location"]//following::div/input[@type="text"])[1]');
        this.searchInput = page.locator(`xpath=//input[@class="form-control form-control-solid treeview-input" and @placeholder="Search"]`);
        this.selectCheckBox = page.locator('xpath=//h5[text()="Select"]//following::input[@type="checkbox" and @aria-live="polite"]');
        this.applyButton = page.locator('xpath=//button[@type = "submit" and @class="btn btn-primary"]//span[@class="indicator-label" and text() = "Apply"]');

        this.billingFrequencyFirstRow = page.locator(`xpath = //tr[@role="row" and @aria-rowindex="2"]//td[@role="gridcell" and @aria-colindex="3"]`)
        this.currencyFirstRow = page.locator(`xpath = //tr[@role="row" and @aria-rowindex="2"]//td[@role="gridcell" and @aria-colindex="4"]`)
         this.nlrListScopeFirstRow = page.locator(`xpath = //tr[@role="row" and @aria-rowindex="2"]//td[@role="gridcell" and @aria-colindex="5"]`)
        this.equipmentTypeFirstRow = page.locator(`xpath = //tr[@role="row" and @aria-rowindex="2"]//td[@role="gridcell" and @aria-colindex="6"]`)

        this.dailyRatesFirstRow = page.locator(`xpath = //tr[@role="row" and @aria-rowindex="2"]//td[@role="gridcell" and @aria-colindex="7"]`)
        this.revenueGroupFirstRow = page.locator(`xpath = //tr[@role="row" and @aria-rowindex="2"]//td[@role="gridcell" and @aria-colindex="8"]`)
        this.equipmentCustodianFirstRow = page.locator(`xpath = //tr[@role="row" and @aria-rowindex="2"]//td[@role="gridcell" and @aria-colindex="9"]`)
        this.chargeableBehaviourFirstRow = page.locator(`xpath = //tr[@role="row" and @aria-rowindex="2"]//td[@role="gridcell" and @aria-colindex="10"]`)
        
       
        // this.saveButton = page.locator(`xpath = //button[@type = "submit" and @class="btn btn-primary"]//span[@class="indicator-label" and text() = "Save"][1]`)
        this.saveButton = page.locator("form[class='form'] button[type='submit']")

    }



    async gotoEquipmentTypeConfigPage(): Promise<void> {
        console.log('📧 Navigating Equipment type Config page...');

        await this.page.goto('/Equipment%20Rates%20Location%20and%20Category', {
            waitUntil: 'domcontentloaded'
        });
        await this.pageHeading.waitFor({ state: 'visible', timeout: 20000 });

        console.log('   ✅Equipment type Page loaded');
    }



    //    verify the heading
    async verifyHeading() {
        await this.pageHeading.waitFor({ state: 'visible', timeout: 2000 })
        console.log('   ✅ Equipment  Type page loaded');

    }

    async clickOnLocationCell() {
        await expect(this.locationFirstRow).toBeVisible({ timeout: 20000 });
        await this.locationFirstRow.scrollIntoViewIfNeeded();
        await this.locationFirstRow.click();
        await this.locationFirstRow.dblclick();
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



    async verifyCellValue(row: number, col: number, expected: string) {
        const cell = this.page.locator(`.handsontable tbody tr[aria-rowindex="${row}"] td[aria-colindex="${col}"]`);

        const actual = (await cell.textContent())?.trim();

        console.log(`Actual: ${actual}`);
        console.log(`Expected: ${expected}`);

        expect(actual).toBe(expected);
    }

    async verifySelectedCustodian(
        expectedName: string,
        expectedEmail: string
    ): Promise<void> {

        const selectedValue = this.page.locator(
            '.modal.show .select2-selection__rendered'
        );

        await expect(selectedValue).toBeVisible({ timeout: 10000 });

        const actual = (await selectedValue.textContent())?.trim() ?? '';

        console.log(`Selected Custodian: ${actual}`);

        expect(actual).toContain(expectedName);
        expect(actual).toContain(expectedEmail);
    }




    async enterEquipmentLocation(equipmentLocation: string): Promise<void> {
        await this.searchInput.fill(equipmentLocation);
        this.page.waitForTimeout(3000)
    }

    async clickEquipmentLocationCheckbox(): Promise<void> {
        await this.selectCheckBox.click();
    }

    async clickApplyButton(): Promise<void> {
        // await this.applyButton.scrollIntoViewIfNeeded();
        await this.applyButton.click();
    }

    //billing

    async clickOnBillingCell() {
        await expect(this.billingFrequencyFirstRow).toBeVisible({ timeout: 20000 });
        await this.billingFrequencyFirstRow.scrollIntoViewIfNeeded();
        await this.billingFrequencyFirstRow.click();
        await this.billingFrequencyFirstRow.dblclick();
    }


     async clickOnNlrListScopeCell() {
        await expect(this.nlrListScopeFirstRow).toBeVisible({ timeout: 20000 });
        await this.nlrListScopeFirstRow.scrollIntoViewIfNeeded();
        await this.nlrListScopeFirstRow.click();
        await this.nlrListScopeFirstRow.dblclick();
    }

    // select option
    //     async selectOption(value: string): Promise<void> {

    //     console.log('Selecting Option:', value);
    //    const placeholder = this.page.locator(`xpath = //span[@role="combobox"]//span[@class="select2-selection__placeholder" and text() = "Select an option"][2]`)
    //      await placeholder.waitFor({ state: 'visible' });
    //     await placeholder.click();

    //     // Search box inside dropdown
    //     const searchbox = this.page.locator('//input[@role="searchbox" and @aria-label="Search"]');
    //     await searchbox.waitFor({ state: 'visible' });
    //     await searchbox.fill(value);

    //     // Select option
    //     const option = this.page.locator(`//li[contains(text(),"${value}")]`);
    //     await option.waitFor({ state: 'visible', timeout: 5000 });
    //     await option.click();

    //     console.log('After Selecting time zone:', value);
    //     await this.applyButton.
    //      await this.applyButton.click();
    //    }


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


    async SelectedCustodian(value: string, email: string): Promise<void> {
    console.log(`Selecting Custodian: ${value}`);
    console.log(`Expected Email: ${email}`);

    const dropdown = this.page.locator('.modal.show span.select2-selection');

    await expect(dropdown).toBeVisible({ timeout: 15000 });
    await dropdown.click();

    const searchbox = this.page.locator(
        '.select2-container--open input.select2-search__field'
    );

    await expect(searchbox).toBeVisible({ timeout: 10000 });
    await searchbox.fill(value);

    const option = this.page
        .locator('.select2-container--open .select2-results__option')
        .filter({ hasText: value })
        .filter({ hasText: email })
        .first();

    await expect(option).toBeVisible({ timeout: 10000 });

    const optionText = (await option.textContent())?.trim() ?? '';

    console.log(`Dropdown Option: ${optionText}`);

    // Verify name is present
    expect(optionText).toContain(value);

    // Verify email is present
    expect(optionText).toContain(email);

    await option.click();

    console.log(`Custodian selected: ${optionText}`);
}


    //
    async verifyBillingFrequencyOptionsAreUnique(value:string): Promise<void> {
        const dropdown = this.page.locator('.modal.show span.select2-selection');

        await expect(dropdown).toBeVisible({ timeout: 15000 });
        await dropdown.click();

        // ✅ Wait for search box
        const searchbox = this.page.locator('.select2-container--open input.select2-search__field');
        await expect(searchbox).toBeVisible({ timeout: 10000 });

        await searchbox.click();

        const options = this.page.locator(
            '.select2-container--open .select2-results__option'
        );

        await expect(options.first()).toBeVisible({ timeout: 10000 });

        const optionTexts = (await options.allTextContents())
            .map(text => text.trim())
            .filter(Boolean);

        const duplicates = optionTexts.filter(
            (value, index, array) => array.indexOf(value) !== index
        );

        expect(
            duplicates,
            `Duplicate Billing Frequency option(s) found: ${[
                ...new Set(duplicates)
            ].join(', ')}`
        ).toEqual([]);

        console.log('Billing Frequency options:', optionTexts);
        console.log('✅ No duplicate Billing Frequency options found.');

        //  console.log('Selecting Option:', value);

       

        // ✅ Wait for search boxFill value 
        const searchboxFill = this.page.locator('.select2-container--open input.select2-search__field');
        await expect(searchboxFill).toBeVisible({ timeout: 10000 });

        await searchboxFill.fill(value);

        // ✅ Select option (VERY IMPORTANT: use select2-results__option)
        const option = this.page.locator('.select2-results__option', { hasText: value }).first();

        await expect(option).toBeVisible({ timeout: 10000 });
        await option.click();

        console.log('After Selecting:', value);
    }

    async clickSelectOptionApplyButton() {
        const applyBtn = this.page.locator('//button[@type="submit"]//span[text()="Apply"]').nth(1);
        //  const applyBtn = this.page.locator('//button[@type="submit"]//span[text()="Apply"]');
        await applyBtn.click();
    }

    async clickSelectEquipmentTypeApplyButton() {
        const applyBtn = this.page.locator('button[type="submit"]:visible').filter({ hasText: 'Apply' }).last();
        //  const applyBtn = this.page.locator('//button[@type="submit"]//span[text()="Apply"]');
        await applyBtn.click();
    }



    //    currency cell
    async clickOnCurrencyCell() {
        await expect(this.currencyFirstRow).toBeVisible({ timeout: 20000 });
        await this.currencyFirstRow.scrollIntoViewIfNeeded();
        await this.currencyFirstRow.click();
        await this.currencyFirstRow.dblclick();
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

    //
    async selectChargeableBehaviour(value: string): Promise<void> {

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

        const applyButton = this.page.locator(`xpath = (//button[@type='submit'])[3]`)
        await applyButton.click();



    }



    // revenueGroupFirstRow
    async clickOnRevenueGroupCell() {
        await expect(this.revenueGroupFirstRow).toBeVisible({ timeout: 20000 });
        await this.revenueGroupFirstRow.scrollIntoViewIfNeeded();
        await this.revenueGroupFirstRow.click();
        await this.revenueGroupFirstRow.dblclick();
    }

    // chargeableBehaviourFirstRow
    async clickOnChargeableBehaviourCell() {
        await expect(this.chargeableBehaviourFirstRow).toBeVisible({ timeout: 20000 });
        // await this.chargeableBehaviourFirstRow.scrollIntoViewIfNeeded();
        await this.chargeableBehaviourFirstRow.click();
        await this.chargeableBehaviourFirstRow.dblclick();
    }


    // equipmentCustodianFirstRow
    async clickOnEquipmentCustodian() {
        await expect(this.equipmentCustodianFirstRow).toBeVisible({ timeout: 20000 });
        // await this.equipmentCustodianFirstRow.scrollIntoViewIfNeeded();
        await this.equipmentCustodianFirstRow.click();
        await this.equipmentCustodianFirstRow.dblclick();
    }


    async fillGridCell(row: number, col: number, value: string) {
        const cell = this.page.locator(`[aria-rowindex="${row}"] [aria-colindex="${col}"]`);
        await cell.click();
        await cell.dblclick();

        const input = this.page.locator('textarea.handsontableInput').last();
        await input.fill(value);
        await input.press('Enter');
    }

    async save(): Promise<void> {
        await this.saveButton.waitFor({ state: 'visible' })
        await this.saveButton.click();
        //await this.page.waitForTimeout(10000); // Wait for save to complete
        // await this.verifyToast('Done!', 'Information has been saved successfully');
    }

    /**
  * Verify toast message after saving
  * @param expectedTitle 
  * @param expectedMessage 
  */
    async verifyToast(expectedTitle: string, expectedMessage: string): Promise<void> {
        // Locate the toast container
        const toast = this.page.locator('.toast.toast-success');

        // Wait until the toast is visible
        await expect(toast).toBeVisible();

        // Verify the title
        await expect(toast.locator('.toast-title')).toHaveText(expectedTitle);

        // Verify the message
        await expect(toast.locator('.toast-message')).toHaveText(expectedMessage);

        // Optionally log the message for debugging
        const toastMessage = await toast.locator('.toast-message').textContent();
        console.log('Captured toast message:', toastMessage);

        // Optional: verify that the toast disappears after a few seconds
        await expect(toast).toBeHidden({ timeout: 10000 });
    }

    //

}
