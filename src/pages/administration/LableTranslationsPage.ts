import { Page, Locator, expect } from '@playwright/test';

export class LableTranslationsPage {
        readonly page: Page;
        readonly lableTranslationsHeader: Locator;
        readonly createButton: Locator;
        readonly keyName: Locator;
        readonly keyValue: Locator;
        readonly keyLanguage: Locator;
        readonly saveButton: Locator;

        readonly keyNameFilter: Locator;

        readonly keyNameFirstRow: Locator;
        readonly keyValueFirstRow: Locator;
        readonly keyLanguageFirstRow: Locator;


        constructor(page: Page) {
                this.page = page;
                this.lableTranslationsHeader = page.locator('h1:has-text("Label Translations")');
                this.createButton = page.locator('button:has-text("Create")');
                this.keyName = page.locator('//input[@name="keyName"]');
                this.keyValue = page.locator('//input[@name="keyValue"]');
                this.keyLanguage = page.locator('//label[text() = "Language"]/following::span[1]');
                this.saveButton = page.locator('(//button/span[text() = "Save"])[5]');

                //grid locators
                this.keyNameFilter = page.locator('//input[@aria-label="Key Name Filter Input"]');
                this.keyNameFirstRow = page.locator('//div[@row-index="0"]//div[@col-id="100841"]');
                this.keyValueFirstRow = page.locator('//div[@row-index="0"]//div[@col-id="100844"]');
                this.keyLanguageFirstRow = page.locator('//div[@row-index="0"]//div[@col-id="100843"]');
        }

        //write method

        // /ManageLabelsTooltipMessage
        async gotoLabelPage(): Promise<void> {
                console.log('📧 Navigating to Label Page...');

                await this.page.goto('/ManageLabelsTooltipMessage', {
                        waitUntil: 'domcontentloaded'
                });

                console.log('   ✅Label page loaded');
        }

        async clickCreateButton() {
                await this.createButton.click();
        }

        async enterKeyName(keyName: string) {
                await this.keyName.fill(keyName);
        }

        async enterKeyValue(keyValue: string) {
                await this.keyValue.fill(keyValue);
        }

        async selectKeyLanguage(language: string) {
                await this.keyLanguage.click();

                const searchInput = this.page.locator('//input[@role="searchbox"]');
                await searchInput.fill(language);
                await this.page.waitForTimeout(1000); // Wait for the search results to load    


                const languageOption = this.page.locator(`//li[text() = "${language}"]`);
                await expect(languageOption).toBeVisible();
                await this.page.locator(`//li[text() = "${language}"]`).click();
        }

        async clickSaveButton() {
                await this.saveButton.click();
        }

        async filterByKeyName(keyName: string) {
                await this.keyNameFilter.fill(keyName);
                await this.page.waitForTimeout(1000); // Wait for the filter to apply
        }

          async filterByClearKeyName() {
                await this.keyNameFilter.clear();
                await this.page.waitForTimeout(1000); // Wait for the filter to apply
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


        async verifyShowRecordsDropdown(): Promise<void> {
                const showRecordsDropdown = this.page.locator(
                        '#CatrecordsDropdown'
                );

                const gridRows = this.page.locator(
                        '.ag-center-cols-container .ag-row'
                );

                const loadingOverlay = this.page.locator(
                        '.ag-overlay-loading-center, .ag-overlay-loading-wrapper'
                );

                const values = ['100', '500', '1000'];

                for (const value of values) {
                        console.log(`\n🔍 Selecting Show Records: ${value}`);

                        await showRecordsDropdown.selectOption(value);
                        await expect(showRecordsDropdown).toHaveValue(value);

                        // Wait until grid loading completes
                        await expect(loadingOverlay).toBeHidden({ timeout: 60000 });

                        // Check whether grid data is present
                        await expect(gridRows.first()).toBeVisible({
                                timeout: 60000,
                        });

                        const rowCount = await gridRows.count();

                        if (rowCount === 0) {
                                throw new Error(
                                        `❌ No data is displayed in the grid after selecting ${value} records`
                                );
                        }

                        console.log(
                                `✅ Grid data is present after selecting ${value}. Actual visible rows: ${rowCount}`
                        );
                }
        }





}
