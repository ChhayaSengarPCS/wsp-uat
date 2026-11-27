import { Page, Locator, expect } from "@playwright/test";
 
 
export class AddAssetPage {
    readonly page: Page;
    readonly equipmentNameField: Locator;
    readonly equipmentTypeField: Locator;
    readonly currentLocationField: Locator;
    readonly homeLocationField: Locator;
    readonly statusField: Locator;
    readonly RevenueGroupExpenditureOrg: Locator;
    readonly equipmentTagNumberField: Locator;
    readonly additionalInfoArrow: Locator;
    readonly NLRListScopeDropdown: Locator;
    readonly NLRDropdown: Locator;
    readonly puchaseInfoArrow: Locator;
    readonly vendorField: Locator;
    readonly chargeableBehaviour: Locator;
    readonly saveButton: Locator;
    readonly selectViewButton: Locator;
    readonly assetNameGridFilter: Locator;
    readonly selectAllCheckbox: Locator;
    readonly bulkUpdateButton: Locator;
    readonly equipmentTagNumberHeader: Locator;
    readonly cancelButton: Locator;
    readonly equipmentTagNumberGridFilter: Locator;
    readonly revenueGroupHeader: Locator;
    readonly revenueGroupGridFilter: Locator;
 
    constructor(Browserpage: Page) {
        this.page = Browserpage;
        // Equipment Name field
        this.equipmentNameField = Browserpage.locator(`xpath=//input[@name="assetName"]`)
        this.equipmentTypeField = Browserpage.locator('xpath=//label[text()="Equipment Type"]/following::textarea[1]');
        this.currentLocationField = Browserpage.locator('xpath=//label[normalize-space()="Current Location"]/following::textarea[1]');
        this.homeLocationField = Browserpage.locator('xpath=//label[normalize-space()="Home Location"]/following::textarea[1]');
 
        this.statusField = Browserpage.locator(`xpath=//label[text()="Status"]/following::span[text()="Select an option"][1]`);
        this.RevenueGroupExpenditureOrg = Browserpage.locator('xpath=//label[normalize-space()="Revenue Group/Expenditure Org"]/following::span[contains(@class,"select2-container")][1]');
        this.equipmentTagNumberField = Browserpage.locator(`//input[@class="form-control form-control-solid input-main url-restricted-text"]`)
        this.additionalInfoArrow = Browserpage.locator("xpath=//div[@class='fs-4 fw-bold mb-0 ms-4' and text() = 'Additional Information']")
        this.NLRListScopeDropdown = Browserpage.locator(`xpath=//label[text()="NLR List Scope"]/following::span[1]`)
        this.NLRDropdown = Browserpage.locator(`xpath=//label[text()="NLR"]/following::span[1]`)
        this.puchaseInfoArrow = Browserpage.locator("xpath=//div[@class='fs-4 fw-bold mb-0 ms-4' and text() = 'Purchase Information']")
        this.vendorField = Browserpage.locator(`xpath=//label[text()="Vendor Name"]/following::span[1]`);
        this.chargeableBehaviour = Browserpage.locator(`xpath = //label[text() = "Chargeable Behaviour"]/following::span[1]`)
        this.saveButton = Browserpage.locator(`xpath=(//button[@type="reset"]/following-sibling::button[@type="submit"])[1]`);
        this.selectViewButton = Browserpage.locator('xpath=//span[@class="select2-selection select2-selection--single form-select form-select-transparent additional-select custom-view-select me-2"]');
        this.assetNameGridFilter = Browserpage.getByRole(
            "textbox",
            { name: "Equipment Name Filter Input" }
        );
        this.selectAllCheckbox = Browserpage.locator(
            '.ag-header-select-all input[type="checkbox"]:visible'
        );
        this.bulkUpdateButton = Browserpage.locator(
            "(//a[normalize-space()='Update Equipment'])[1]"
        );
        this.equipmentTagNumberHeader = Browserpage
            .locator('span.colHeader')
            .filter({ hasText: /^Equipment Tag Number\*?$/ })
            .first();
 
             this.revenueGroupHeader = Browserpage
            .locator('span.colHeader')
            .filter({ hasText: /^Revenue Group\/Expenditure Org\*?$/ })
            .first();
 
 
        this.cancelButton = this.page
            .getByRole('dialog')
            .getByRole('button', {
                name: 'Cancel/Clear',
                exact: true
            });
 
 
        this.equipmentTagNumberGridFilter = Browserpage.getByRole(
            "textbox",
            { name: "Equipment Tag Number Filter Input" }
        );
 
         this.revenueGroupGridFilter = Browserpage.getByRole(
            "textbox",
            { name: "Revenue Group\/Expenditure Org Filter Input" }
        );
 
 
 
    }
 
 
    async navigateToAddAsset() {
        await this.page.goto('/AddAsset', {
            waitUntil: 'domcontentloaded'
        });
    }
 
    async fillEquipmentName(equipmentName: string) {
        await this.equipmentNameField.fill(equipmentName);
    }
 
    async selectEquipmentType(option: string): Promise<void> {
        //this.page.waitForTimeout(8000);
        await this.equipmentTypeField.click();
        await this.equipmentTypeField.fill(option);
        await this.page.locator(`xpath=(//span[text()="${option}"])[1]`).click();
 
    }
    async selectCurrentLocation(option: string): Promise<void> {
        await this.currentLocationField.click();
        await this.currentLocationField.fill(option);
        await this.page.locator(`xpath=(//span[text()="${option}"])[1]`).click();
    }
    /**
   * This method returns the locator for the given option in Home Location dropdown. It is used to select the home location dynamically based on test data.
   * @param option
   * @returns
   */
    getOptionLocator(option: string): Locator {
        return this.page.locator(`xpath=//label[text()="Home Location"]/following::span[text()="${option}"]`);
    }
    async selectHomeLocation(option: string): Promise<void> {
        await this.homeLocationField.click();
        await this.homeLocationField.fill(option);
        await this.getOptionLocator(option).click();
        //await this.page.locator(`xpath=(//span[text()="${option}"])[1]`).click();
 
    }
 
    async selectStatus(option: string): Promise<void> {
        await this.statusField.click();
 
        const searchBox = this.page.locator(
            'input.select2-search__field[role="searchbox"]'
        );
 
        await searchBox.fill(option);
 
        await this.page
            .locator('.select2-results__option')
            .filter({ hasText: option }).first()
            .click();
    }
 
    async selectRevenueGroupExpenditureOrg(option: string): Promise<void> {
        await this.RevenueGroupExpenditureOrg.click();
 
        const searchBox = this.page.locator(
            'input.select2-search__field[role="searchbox"]'
        );
        await searchBox.fill(option);
 
        await this.page
            .locator('.select2-results__option')
            .filter({ hasText: option }).first()
            .click();
 
    }
 
    async fillEquipmentTagNumber(tagNumber: string): Promise<void> {
        await this.equipmentTagNumberField.fill(tagNumber);
    }
 
    async clickAdditionalInfoArrow(): Promise<void> {
        await this.additionalInfoArrow.click();
    }
    async selectNLRListScope(option: string): Promise<void> {
        await this.NLRListScopeDropdown.click();
        await this.page.waitForTimeout(500); // Wait for the dropdown to open
 
        const searchBoxLocator = this.page.locator(`xpath=//input[@role="searchbox" and @aria-label="Search"]`);
        await searchBoxLocator.waitFor({ state: 'visible', timeout: 2000 });
        await searchBoxLocator.fill(option);
        await this.page.waitForTimeout(500);
 
        const optionLocator = this.page.locator(`xpath=//li[text()="${option}"]`).first();
        await optionLocator.waitFor({ state: 'visible' });
        await optionLocator.click();
    }
    async selectNLR(option: string): Promise<void> {
        await this.NLRDropdown.click();
 
        const searchBox = this.page.locator(
            'input[role="searchbox"][aria-label="Search"]'
        );
 
        await searchBox.waitFor({
            state: 'visible',
            timeout: 2000
        });
 
        await searchBox.fill(option);
 
        const optionLocator = this.page
            .getByRole('option')
            .filter({ hasText: option })
            .first();
 
        await optionLocator.waitFor({
            state: 'visible',
            timeout: 3000
        });
 
        await optionLocator.click();
    }
 
    async clickPurchaseInfoArrow(): Promise<void> {
        await this.puchaseInfoArrow.click();
    }
 
    async selectVendor(option: string): Promise<void> {
        await this.vendorField.click();
        const searchBox = this.page.locator(
            'input[role="searchbox"][aria-label="Search"]'
        );
 
        await searchBox.waitFor({
            state: 'visible',
            timeout: 2000
        });
 
        await searchBox.fill(option);
 
        const optionLocator = this.page
            .getByRole('option')
            .filter({ hasText: option })
            .first();
 
        await optionLocator.waitFor({
            state: 'visible',
            timeout: 3000
        });
 
        await optionLocator.click();
    }
 
    async selectChargeableBehaviour(value: string): Promise<void> {
        console.log('Selecting Chargeable Behaviour value :', value)
        await this.chargeableBehaviour.click();
 
        const searchbox = this.page.locator(`//input[@role="searchbox" and @aria-label="Search"]`);
        await expect(searchbox).toBeVisible({ timeout: 10000 });
        await searchbox.fill(value);
 
        const option = this.page.locator(`xpath=//li[contains(text(),"${value}")]`);
        await expect(option).toBeVisible({ timeout: 10000 });
        await option.click();
 
        await this.page.locator('body').click();
 
    }
 
    async clickSaveButton(): Promise<void> {
        await this.saveButton.click();
    }
 
    //Go to Asset List
 
    async navigateToAssetList() {
        await this.page.goto('/Asset', {
            waitUntil: 'domcontentloaded'
        });
    }
 
    // Click on Select View button
    async clickSelectViewButton(): Promise<void> {
        await this.selectViewButton.click();
        const searchViewBox = this.page.locator("//input[@role='searchbox']")
        await searchViewBox.waitFor({ state: "visible" });
        await searchViewBox.click();
        await searchViewBox.fill("Default View");
        await this.page
            .locator('.select2-results__option')
            .filter({ hasText: "Default View" }).first()
            .click();
    }
    //verify asset on grid and apply filter
    async verifyAssetName(value: string): Promise<void> {
        await this.assetNameGridFilter.fill(value);
 
        await this.page.waitForTimeout(1000);
 
        const assetNameRow = this.page
            .locator(".ag-cell-value")
            .filter({
                hasText: value
            })
            .first();
 
        await expect(assetNameRow).toBeVisible({
            timeout: 10000
        });
 
        await expect(assetNameRow).toContainText(value);
    }
 
    /**
  * Verify toast message after saving
  * @param expectedTitle
  * @param expectedMessage
  */
    async verifyToast(
        expectedTitle: string,
        expectedMessage: string
    ): Promise<void> {
        const toast = this.page.locator(
            ".toast.toast-success"
        );
 
        await expect(toast).toBeVisible({
            timeout: 10000
        });
 
        await expect(
            toast.locator(".toast-title")
        ).toHaveText(expectedTitle);
 
        await expect(
            toast.locator(".toast-message")
        ).toHaveText(expectedMessage);
 
        const toastMessage = await toast
            .locator(".toast-message")
            .textContent();
 
        console.log(
            "Captured toast message:",
            toastMessage
        );
 
        await expect(toast).toBeHidden({
            timeout: 10000
        });
    }
 
 
 
    async verifyMultipleAssetName(value: {
        assetNames: string[];
    }): Promise<void> {
        // Apply the multi-asset filter
        const searchText = value.assetNames.join(', ');
        await this.assetNameGridFilter.fill(searchText);
 
        // Locate actual data rows, excluding filter/header rows
        const rows = this.page.locator(
            '.ag-center-cols-container .ag-row'
        );
 
        // Verify exactly 2 records are displayed
        await expect(rows).toHaveCount(value.assetNames.length, {
            timeout: 10000
        });
 
        // Verify both asset names are present
        for (const assetName of value.assetNames) {
            await expect(
                rows.filter({ hasText: assetName })
            ).toHaveCount(1);
        }
    }
 
    async selectAllRecordsCheckbox(): Promise<void> {
        await expect(this.selectAllCheckbox).toHaveCount(1);
 
        if (!(await this.selectAllCheckbox.isChecked())) {
            await this.selectAllCheckbox.check();
        }
 
        await expect(this.selectAllCheckbox).toBeChecked();
    }
 
    async clickBulkUpdateButton(): Promise<void> {
        await this.bulkUpdateButton.click();
    }
 
 
    async verifyEquipmentTagNumbers(
        expectedAssets: {
            equipmentName: string;
            tagNumber: string;
            revenueGroup: string;
        }[]
    ): Promise<void> {
        const dialog = this.page
            .getByRole("dialog")
            .filter({
                has: this.page.getByRole("heading", {
                    name: "Update Equipment",
                    exact: true
                })
            });
        const grid = dialog.locator(".ag-root").last();
        const rows = grid.locator(".ag-center-cols-container .ag-row");
        const rowIndexes = new Map<string, string>();
 
        await expect(grid).toBeVisible();
 
        for (const asset of expectedAssets) {
            const row = rows.filter({ hasText: asset.equipmentName });
 
            await expect(row).toHaveCount(1);
            await expect(
                row.getByRole("gridcell", {
                    name: asset.equipmentName,
                    exact: true
                })
            ).toHaveText(asset.equipmentName);
            await expect(
                row.getByRole("gridcell", {
                    name: asset.tagNumber,
                    exact: true
                })
            ).toHaveText(asset.tagNumber);
 
            const rowIndex = await row.getAttribute("row-index");
            if (rowIndex === null) {
                throw new Error(`Could not find the grid row for ${asset.equipmentName}.`);
            }
            rowIndexes.set(asset.equipmentName, rowIndex);
        }
 
        const revenueGroupColumnId = await this.scrollToColumn(
            "Revenue Group/Expenditure Org",
            "dialog"
        );
 
        for (const asset of expectedAssets) {
            const revenueGroupCell = grid.locator(
                `.ag-center-cols-container .ag-row[row-index="${rowIndexes.get(asset.equipmentName)}"] ` +
                `.ag-cell[col-id="${revenueGroupColumnId}"]`
            );
 
            await expect(revenueGroupCell).toHaveText(asset.revenueGroup);
        }
    }
 
    async clickCancelButton(): Promise<void> {
        await this.cancelButton.click();
    }
 
 
    async verifyEquipmentNameAndTagNumbers(
        expectedAssets: {
            equipmentName: string;
            tagNumber: string;
            revenueGroup: string;
        }[]
    ): Promise<void> {
        const grid = this.page.locator(".ag-root").last();
        const rows = grid.locator(".ag-center-cols-container .ag-row");
        const rowIndexes = new Map<string, string>();
 
        await expect(grid).toBeVisible();
 
        for (const asset of expectedAssets) {
            const row = rows.filter({
                hasText: asset.equipmentName
            });
 
            await expect(row).toHaveCount(1);
            await expect(
                row.getByRole("gridcell", {
                    name: asset.equipmentName,
                    exact: true
                })
            ).toHaveText(asset.equipmentName);
            await expect(
                row.getByRole("gridcell", {
                    name: asset.tagNumber,
                    exact: true
                })
            ).toHaveText(asset.tagNumber);
 
            const rowIndex = await row.getAttribute("row-index");
            if (rowIndex === null) {
                throw new Error(`Could not find the grid row for ${asset.equipmentName}.`);
            }
            rowIndexes.set(asset.equipmentName, rowIndex);
        }
 
        const revenueGroupColumnId = await this.scrollToColumn(
            "Revenue Group/Expenditure Org",
            "grid"
        );
 
        for (const asset of expectedAssets) {
            const revenueGroupCell = grid.locator(
                `.ag-center-cols-container .ag-row[row-index="${rowIndexes.get(asset.equipmentName)}"] ` +
                `.ag-cell[col-id="${revenueGroupColumnId}"]`
            );
 
            await expect(revenueGroupCell).toHaveText(asset.revenueGroup);
            console.log(
                `PASS: ${asset.equipmentName} -> ${asset.tagNumber} -> ${asset.revenueGroup}`
            );
        }
    }
 
    async scrollToColumn(
        columnName: string,
        scope: "grid" | "dialog" = "grid"
    ): Promise<string> {
        const grid: Locator =
            scope === "dialog"
                ? this.page
                    .getByRole("dialog")
                    .filter({
                        has: this.page.getByRole("heading", {
                            name: "Update Equipment",
                            exact: true
                        })
                    })
                    .locator(".ag-root")
                    .last()
                : this.page.locator(".ag-root").last();
 
        await expect(grid).toBeVisible();
 
        const horizontalScroll = grid.locator(
            ".ag-body-horizontal-scroll-viewport"
        );
        await expect(horizontalScroll).toBeAttached();
 
        const header = grid
            .locator(".ag-header-cell")
            .filter({ hasText: columnName })
            .first();
        const maxAttempts = 30;
 
        for (let attempt = 0; attempt < maxAttempts; attempt++) {
            if (await header.count()) {
                const columnId = await header.getAttribute("col-id");
                const headerBox = await header.boundingBox();
                const scrollBox = await horizontalScroll.boundingBox();
 
                if (columnId && headerBox && scrollBox) {
                    const isVisible =
                        headerBox.x >= scrollBox.x - 1 &&
                        headerBox.x + headerBox.width <=
                            scrollBox.x + scrollBox.width + 1;
 
                    if (isVisible) {
                        console.log(
                            `${columnName} column ID in ${scope}: ${columnId}`
                        );
                        return columnId;
                    }
                }
            }
 
            const previousScrollLeft = await horizontalScroll.evaluate(
                element => (element as HTMLElement).scrollLeft
            );
            const currentScrollLeft = await horizontalScroll.evaluate(element => {
                const viewport = element as HTMLElement;
                viewport.scrollLeft = Math.min(
                    viewport.scrollLeft + Math.max(100, viewport.clientWidth * 0.7),
                    viewport.scrollWidth - viewport.clientWidth
                );
                return viewport.scrollLeft;
            });
 
            if (currentScrollLeft === previousScrollLeft) {
                break;
            }
        }
 
        throw new Error(
            `${columnName} was not found in the selected ${scope} grid.`
        );
    }
}