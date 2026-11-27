// import { Page, Locator, expect } from '@playwright/test';

// /**
//  * PurchaseOrderPage
//  * -----------------
//  * Handles Purchase Order list page interactions and grid operations
//  */
// export class PurchaseOrderList {
//   readonly page: Page;

//   // Filter Locators
//   readonly requestNumberFilter: Locator;
//   readonly vendorFilter: Locator;
//   readonly poCreatedByFilter: Locator;
//   readonly poModifiedByFilter: Locator;
//   readonly poDiscountFilter: Locator;
//   readonly paymentTermsFilter: Locator;
//   readonly purchaseOrderNumberFilter: Locator;
//   readonly purchaseOrderDateFilter: Locator;

//   // Grid Row Locators (First Row)
//   readonly firstRowRequestNumber: Locator;
//   readonly firstRowVendor: Locator;
//   readonly firstRowPOCreatedBy: Locator;
//   readonly firstRowPOModifiedBy: Locator;
//   readonly firstRowPODiscount: Locator;
//   readonly firstRowPaymentTerms: Locator;
//   readonly firstRowPurchaseOrderNumber: Locator;
//   readonly firstRowPurchaseOrderDate: Locator;

//   // Action Buttons
//   readonly firstRowEditButton: Locator;
//   readonly firstRowViewButton: Locator;
//   readonly firstRowCopyButton: Locator;
//   readonly firstRowEllipsisButton: Locator;
//   readonly firstRowCheckbox: Locator;

//   // Page Elements
//   readonly clearFiltersButton: Locator;
//   readonly forceCloseButton: Locator;
//   readonly defaultViewDropdown: Locator;
//   readonly recordsCountDropdown: Locator;

//   constructor(page: Page) {
//     this.page = page;

//     // Filter Input Locators
//     this.requestNumberFilter = page.locator('xpath=//input[@aria-label="Request Number Filter Input"]');
//     this.vendorFilter = page.locator('xpath=//input[@aria-label="Vendor Filter Input"]');
//     this.poCreatedByFilter = page.locator('xpath=//input[@aria-label="PO Created By Filter Input"]');
//     this.poModifiedByFilter = page.locator('xpath=//input[@aria-label="PO Modified By Filter Input"]');
//     this.poDiscountFilter = page.locator('xpath=//input[@aria-label="PO Discount Filter Input"]');
//     this.paymentTermsFilter = page.locator('xpath=//input[@aria-label="Payment Terms Filter Input"]');
//     this.purchaseOrderNumberFilter = page.locator('xpath=//input[@aria-label="Purchase Order # Filter Input"]');
//     this.purchaseOrderDateFilter = page.locator('xpath=//input[@aria-label="Purchase Order Date Filter Input"]');

//     // First Row Grid Cell Locators (based on the HTML structure)
//     this.firstRowRequestNumber = page.locator('xpath=(//div[@col-id="102616"])[1]/div/span');
//     this.firstRowVendor = page.locator('xpath=(//div[@col-id="102617"])[1]/div/span');
//     this.firstRowPOCreatedBy = page.locator('xpath=(//div[@col-id="107321"])[1]/div/span');
//     this.firstRowPOModifiedBy = page.locator('xpath=(//div[@col-id="107322"])[1]/div/span');
//     this.firstRowPODiscount = page.locator('xpath=(//div[@col-id="107323"])[1]/div/span');
//     this.firstRowPaymentTerms = page.locator('xpath=(//div[@col-id="102618"])[1]/div/span');
//     this.firstRowPurchaseOrderNumber = page.locator('xpath=(//div[@col-id="100965"])[1]/div/span');
//     this.firstRowPurchaseOrderDate = page.locator('xpath=(//div[@col-id="100969"])[1]/div/span/span');

//     // Action Button Locators
//     this.firstRowEditButton = page.locator('xpath=(//a[@class="edit btn m-0 px-2"])[1]');
//     this.firstRowViewButton = page.locator('xpath=(//a[@class="view btn m-0 px-2"])[1]');
//     this.firstRowCopyButton = page.locator('xpath=(//a[@class="copy btn m-0 px-2"])[1]');
//     this.firstRowEllipsisButton = page.locator('xpath=(//button[@class="btn m-0 px-2"])[1]');
//     this.firstRowCheckbox = page.locator('xpath=(//div[@role="gridcell"]//input[@type="checkbox"])[1]');

//     // Page Control Elements
//     this.clearFiltersButton = page.locator('xpath=//button[contains(text(),"Clear Filters")]');
//     this.forceCloseButton = page.locator('xpath=//button[contains(@class,"force-close")]');
//     this.defaultViewDropdown = page.locator('xpath=//select[contains(@class,"view-dropdown")]');
//     this.recordsCountDropdown = page.locator('xpath=//select[@class="ag-page-size"]');
//   }

//   /**
//    * Filter Methods
//    */
//   async filterByRequestNumber(requestNumber: string): Promise<void> {
//     await this.requestNumberFilter.fill(requestNumber);
//     await this.page.waitForTimeout(2000); // Wait for filter to apply
//   }

//   async filterByVendor(vendor: string): Promise<void> {
//     await this.vendorFilter.fill(vendor);
//     await this.page.waitForTimeout(2000);
//   }

//   async filterByPOCreatedBy(creator: string): Promise<void> {
//     await this.poCreatedByFilter.fill(creator);
//     await this.page.waitForTimeout(2000);
//   }

//   // PO4202622
//   async filterByPurchaseOrderNumber(poNumber: string): Promise<void> {
//     await this.purchaseOrderNumberFilter.fill(poNumber);
//     await this.page.waitForTimeout(2000);
//   }

//   async clearAllFilters(): Promise<void> {
//     await this.clearFiltersButton.click();
//     await this.page.waitForTimeout(1000);
//   }

//   /**
//    * Grid Data Retrieval Methods
//    */
//   async getFirstRowRequestNumber(): Promise<string> {
//     const requestNumber = await this.firstRowRequestNumber.innerText();
//     console.log(`Request Number: ${requestNumber}`);
//     return requestNumber;
//   }

//   async getFirstRowVendor(): Promise<string> {
//     const vendor = await this.firstRowVendor.innerText();
//     console.log(`Vendor: ${vendor}`);
//     return vendor;
//   }

//   async getFirstRowPOCreatedBy(): Promise<string> {
//     const creator = await this.firstRowPOCreatedBy.innerText();
//     console.log(`PO Created By: ${creator}`);
//     return creator;
//   }

//   async getFirstRowPurchaseOrderNumber(): Promise<string> {
//     const poNumber = await this.firstRowPurchaseOrderNumber.innerText();
//     console.log(`Purchase Order #: ${poNumber}`);
//     return poNumber;
//   }

//   async getFirstRowPurchaseOrderDate(): Promise<string> {
//     const poDate = await this.firstRowPurchaseOrderDate.innerText();
//     console.log(`Purchase Order Date: ${poDate}`);
//     return poDate;
//   }

//   async getFirstRowPaymentTerms(): Promise<string> {
//     const paymentTerms = await this.firstRowPaymentTerms.innerText();
//     console.log(`Payment Terms: ${paymentTerms}`);
//     return paymentTerms;
//   }

//   /**
//    * Scroll to specific column (similar to scrollToStatusFilter)
//    */
//   async scrollToPurchaseOrderNumber(): Promise<void> {
//     await this.page.waitForTimeout(3000);
//     await this.requestNumberFilter.click();
    
//     let attempts = 0;
//     const maxAttempts = 20;
    
//     while (!(await this.firstRowPurchaseOrderNumber.isVisible())) {
//       await this.page.keyboard.press('ArrowRight');
//       await this.page.waitForTimeout(500);
//       attempts++;
      
//       if (attempts >= maxAttempts) {
//         throw new Error('Purchase Order # column not found after scrolling');
//       }
//     }
    
//     if (await this.firstRowPurchaseOrderNumber.isVisible()) {
//       console.log('Purchase Order # column is now visible');
//     }
//   }

//   /**
//    * Action Button Methods
//    */
//   async clickFirstRowEdit(): Promise<void> {
//     await expect(this.firstRowEditButton).toBeVisible();
//     await this.firstRowEditButton.click();
//   }

//   async clickFirstRowView(): Promise<void> {
//     await expect(this.firstRowViewButton).toBeVisible();
//     await this.firstRowViewButton.click();
//   }

//   async clickFirstRowCopy(): Promise<void> {
//     await expect(this.firstRowCopyButton).toBeVisible();
//     await this.firstRowCopyButton.click();
//   }

//   async clickFirstRowEllipsis(): Promise<void> {
//     await expect(this.firstRowEllipsisButton).toBeVisible();
//     await this.firstRowEllipsisButton.click();
//   }

//   async selectFirstRow(): Promise<void> {
//     await expect(this.firstRowCheckbox).toBeVisible();
//     await this.firstRowCheckbox.check();
//   }

//   /**
//    * Verification Methods
//    */
//   async verifyRequestNumber(expectedRequestNumber: string): Promise<void> {
//     const actualRequestNumber = await this.getFirstRowRequestNumber();
//     expect(actualRequestNumber).toContain(expectedRequestNumber);
//   }

//   async verifyVendor(expectedVendor: string): Promise<void> {
//     const actualVendor = await this.getFirstRowVendor();
//     expect(actualVendor).toBe(expectedVendor);
//   }

//   async verifyPurchaseOrderNumber(expectedPONumber: string): Promise<void> {
//     const actualPONumber = await this.getFirstRowPurchaseOrderNumber();
//     expect(actualPONumber).toBe(expectedPONumber);
//   }

//   async verifyPOCreatedBy(expectedCreator: string): Promise<void> {
//     const actualCreator = await this.getFirstRowPOCreatedBy();
//     expect(actualCreator).toBe(expectedCreator);
//   }

//   /**
//    * Wait for grid to load
//    */
//   async waitForGridToLoad(): Promise<void> {
//     await this.page.waitForTimeout(5000);
//     await expect(this.firstRowRequestNumber).toBeVisible({ timeout: 10000 });
//   }

//   /**
//    * Get row count
//    */
//   async getDisplayedRowCount(): Promise<number> {
//     const rows = await this.page.locator('xpath=//div[@role="row" and contains(@class,"ag-row")]').count();
//     console.log(`Total rows displayed: ${rows}`);
//     return rows;
//   }

//   /**
//    * Change records per page
//    */
//   async setRecordsPerPage(count: string): Promise<void> {
//     await this.recordsCountDropdown.selectOption(count);
//     await this.page.waitForTimeout(2000);
//   }
// }

// -------------------------------------------------------------------------------------------



// import { Page, Locator, expect } from '@playwright/test';

// /**
//  * PurchaseOrderPage
//  * -----------------
//  * Handles Purchase Order list page interactions and grid operations
//  */
// export class PurchaseOrderList {
//   readonly page: Page;

//   // Filter Locators
//   readonly requestNumberFilter: Locator;
//   readonly vendorFilter: Locator;
//   readonly poCreatedByFilter: Locator;
//   readonly poModifiedByFilter: Locator;
//   readonly poDiscountFilter: Locator;
//   readonly paymentTermsFilter: Locator;
//   readonly purchaseOrderNumberFilter: Locator;
//   readonly purchaseOrderDateFilter: Locator;

//   // Grid Row Locators (First Row)
//   readonly firstRowRequestNumber: Locator;
//   readonly firstRowVendor: Locator;
//   readonly firstRowPOCreatedBy: Locator;
//   readonly firstRowPOModifiedBy: Locator;
//   readonly firstRowPODiscount: Locator;
//   readonly firstRowPaymentTerms: Locator;
//   readonly firstRowPurchaseOrderNumber: Locator;
//   readonly firstRowPurchaseOrderDate: Locator;

//   // Action Buttons
//   readonly firstRowEditButton: Locator;
//   readonly firstRowViewButton: Locator;
//   readonly firstRowCopyButton: Locator;
//   readonly firstRowEllipsisButton: Locator;
//   readonly firstRowCheckbox: Locator;

//   // Page Elements
//   readonly clearFiltersButton: Locator;
//   readonly forceCloseButton: Locator;
//   readonly defaultViewDropdown: Locator;
//   readonly recordsCountDropdown: Locator;

//   constructor(page: Page) {
//     this.page = page;

//     // Filter Input Locators
//     this.requestNumberFilter = page.locator('xpath=//input[@aria-label="Request Number Filter Input"]');
//     this.vendorFilter = page.locator('xpath=//input[@aria-label="Vendor Filter Input"]');
//     this.poCreatedByFilter = page.locator('xpath=//input[@aria-label="PO Created By Filter Input"]');
//     this.poModifiedByFilter = page.locator('xpath=//input[@aria-label="PO Modified By Filter Input"]');
//     this.poDiscountFilter = page.locator('xpath=//input[@aria-label="PO Discount Filter Input"]');
//     this.paymentTermsFilter = page.locator('xpath=//input[@aria-label="Payment Terms Filter Input"]');
//     this.purchaseOrderNumberFilter = page.locator('xpath=//input[@aria-label="Purchase Order # Filter Input"]');
//     this.purchaseOrderDateFilter = page.locator('xpath=//input[@aria-label="Purchase Order Date Filter Input"]');

//     // First Row Grid Cell Locators (based on the HTML structure)
//     this.firstRowRequestNumber = page.locator('xpath=(//div[@col-id="102616"])[1]/div/span');
//     this.firstRowVendor = page.locator('xpath=(//div[@col-id="102617"])[1]/div/span');
//     this.firstRowPOCreatedBy = page.locator('xpath=(//div[@col-id="107321"])[1]/div/span');
//     this.firstRowPOModifiedBy = page.locator('xpath=(//div[@col-id="107322"])[1]/div/span');
//     this.firstRowPODiscount = page.locator('xpath=(//div[@col-id="107323"])[1]/div/span');
//     this.firstRowPaymentTerms = page.locator('xpath=(//div[@col-id="102618"])[1]/div/span');
//     this.firstRowPurchaseOrderNumber = page.locator('xpath=(//div[@col-id="100965"])[1]/div/span');
//     this.firstRowPurchaseOrderDate = page.locator('xpath=(//div[@col-id="100969"])[1]/div/span/span');

//     // Action Button Locators
//     this.firstRowEditButton = page.locator('xpath=(//a[@class="edit btn m-0 px-2"])[1]');
//     this.firstRowViewButton = page.locator('xpath=(//a[@class="view btn m-0 px-2"])[1]');
//     this.firstRowCopyButton = page.locator('xpath=(//a[@class="copy btn m-0 px-2"])[1]');
//     this.firstRowEllipsisButton = page.locator('xpath=(//button[@class="btn m-0 px-2"])[1]');
//     this.firstRowCheckbox = page.locator('xpath=(//div[@role="gridcell"]//input[@type="checkbox"])[1]');

//     // Page Control Elements
//     this.clearFiltersButton = page.locator('xpath=//button[contains(text(),"Clear Filters")]');
//     this.forceCloseButton = page.locator('xpath=//button[contains(@class,"force-close")]');
//     this.defaultViewDropdown = page.locator('xpath=//select[contains(@class,"view-dropdown")]');
//     this.recordsCountDropdown = page.locator('xpath=//select[@class="ag-page-size"]');
//   }

//   /**
//    * Scroll helpers - adapted from ManageInventoryPage
//    */
//   private async _waitForGridReady(timeout = 30_000): Promise<void> {
//     const gridReadyCandidates = [
//       'input[aria-label="Purchase Order # Filter Input"]',
//       'input[aria-label="Request Number Filter Input"]',
//       '.ag-floating-filter-input',
//       '.ag-header-row[aria-rowindex="2"]',
//       '.ag-center-cols-container',
//     ];

//     const deadline = Date.now() + timeout;
//     while (Date.now() < deadline) {
//       for (const sel of gridReadyCandidates) {
//         try {
//           if (await this.page.locator(sel).count() > 0) {
//             console.log(`  ✔ Grid ready: "${sel}"`);
//             return;
//           }
//         } catch (_) {}
//       }
//       await this.page.waitForTimeout(300);
//     }
//     throw new Error(`Grid not ready within ${timeout}ms`);
//   }

//   private async _verticalScrollToGrid(): Promise<void> {
//     const gridReadyCandidates = [
//       'input[aria-label="Purchase Order # Filter Input"]',
//       'input[aria-label="Request Number Filter Input"]',
//       '.ag-floating-filter-input',
//       '.ag-header-row[aria-rowindex="2"]',
//       '.ag-center-cols-container',
//     ];

//     await this.page.evaluate((candidates) => {
//       for (const sel of candidates) {
//         const el = document.querySelector(sel);
//         if (el) {
//           el.scrollIntoView({ behavior: 'instant', block: 'center' });
//           console.log(`  ✔ Scrolled to: "${sel}"`);
//           return;
//         }
//       }
//       // Fallback: scroll to bottom
//       window.scrollTo(0, document.body.scrollHeight);
//     }, gridReadyCandidates);
    
//     await this.page.waitForTimeout(500);
//   }

//   private async _horizontalScrollToStart(): Promise<void> {
//     await this.page.evaluate(() => {
//       [
//         '.ag-body-horizontal-scroll-viewport',
//         '.ag-header-viewport',
//         '.ag-center-cols-viewport',
//       ].forEach(sel =>
//         document.querySelectorAll(sel).forEach(el => { el.scrollLeft = 0; })
//       );
//     });
//     await this.page.waitForTimeout(300);
//   }

//   /**
//    * Filter Methods
//    */
//   async filterByRequestNumber(requestNumber: string): Promise<void> {
//     await this._verticalScrollToGrid();
//     await this.requestNumberFilter.fill(requestNumber);
//     await this.page.waitForTimeout(2000); // Wait for filter to apply
//   }

//   async filterByVendor(vendor: string): Promise<void> {
//     await this._verticalScrollToGrid();
//     await this.vendorFilter.fill(vendor);
//     await this.page.waitForTimeout(2000);
//   }

//   async filterByPOCreatedBy(creator: string): Promise<void> {
//     await this._verticalScrollToGrid();
//     await this.poCreatedByFilter.fill(creator);
//     await this.page.waitForTimeout(2000);
//   }

//   /**
//    * Filter by Purchase Order Number with full workflow
//    */
//   async filterByPurchaseOrderNumber(poNumber: string): Promise<void> {
//     console.log(`🔍 Filtering by Purchase Order #: ${poNumber}`);
    
//     // Step 1: Scroll to grid
//     await this._verticalScrollToGrid();
    
//     // Step 2: Click on the Purchase Order # filter input
//     await this.purchaseOrderNumberFilter.waitFor({ state: 'visible', timeout: 10000 });
//     await this.purchaseOrderNumberFilter.click();
    
//     // Step 3: Clear any existing filter
//     await this.purchaseOrderNumberFilter.fill('');
//     await this.page.waitForTimeout(500);
    
//     // Step 4: Enter the PO number
//     await this.purchaseOrderNumberFilter.fill(poNumber);
//     console.log(`  ✔ Entered filter value: ${poNumber}`);
    
//     // Step 5: Press Enter to apply filter
//     await this.purchaseOrderNumberFilter.press('Enter');
    
//     // Step 6: Wait for loading overlay to disappear
//     try {
//       await this.page.locator('.ag-overlay-loading-wrapper').first()
//         .waitFor({ state: 'hidden', timeout: 15_000 }).catch(() => {});
//     } catch (e) {
//       // Loading overlay might not exist
//     }
    
//     // Step 7: Wait for filter to apply
//     await this.page.waitForTimeout(2000);
    
//     // Step 8: Scroll vertically again to ensure row is visible
//     await this._verticalScrollToGrid();
    
//     console.log(`  ✅ Filter applied successfully`);
//   }

//   async clearAllFilters(): Promise<void> {
//     await this._verticalScrollToGrid();
    
//     // Try multiple ways to clear filters
//     try {
//       // Method 1: Click clear filters button
//       const clearBtn = this.page.locator('button:has-text("Clear Filters"), a:has-text("Clear Filters")').first();
//       if (await clearBtn.count() > 0) {
//         await clearBtn.click();
//         console.log('  ✔ Clicked Clear Filters button');
//         await this.page.waitForTimeout(2000);
//         return;
//       }
//     } catch (e) {
//       console.log('  ℹ Clear Filters button not found, clearing manually...');
//     }
    
//     // Method 2: Clear each filter input manually
//     const filterInputs = await this.page.locator('.ag-floating-filter-input input').count();
    
//     if (filterInputs > 0) {
//       for (let i = 0; i < filterInputs; i++) {
//         const input = this.page.locator('.ag-floating-filter-input input').nth(i);
//         await input.fill('');
//       }
//       console.log(`  ✔ Cleared ${filterInputs} filter inputs manually`);
//       await this.page.waitForTimeout(2000);
//     }
//   }

//   /**
//    * Grid Data Retrieval Methods
//    */
//   async getFirstRowRequestNumber(): Promise<string> {
//     await this._verticalScrollToGrid();
//     await this._horizontalScrollToStart();
//     const requestNumber = await this.firstRowRequestNumber.innerText();
//     console.log(`Request Number: ${requestNumber}`);
//     return requestNumber;
//   }

//   async getFirstRowVendor(): Promise<string> {
//     await this._verticalScrollToGrid();
//     await this._horizontalScrollToStart();
//     const vendor = await this.firstRowVendor.innerText();
//     console.log(`Vendor: ${vendor}`);
//     return vendor;
//   }

//   async getFirstRowPOCreatedBy(): Promise<string> {
//     await this._verticalScrollToGrid();
//     await this._horizontalScrollToStart();
//     const creator = await this.firstRowPOCreatedBy.innerText();
//     console.log(`PO Created By: ${creator}`);
//     return creator;
//   }

//   async getFirstRowPurchaseOrderNumber(): Promise<string> {
//     await this._verticalScrollToGrid();
//     const poNumber = await this.firstRowPurchaseOrderNumber.innerText();
//     console.log(`Purchase Order #: ${poNumber}`);
//     return poNumber;
//   }

//   async getFirstRowPurchaseOrderDate(): Promise<string> {
//     await this._verticalScrollToGrid();
//     const poDate = await this.firstRowPurchaseOrderDate.innerText();
//     console.log(`Purchase Order Date: ${poDate}`);
//     return poDate;
//   }

//   async getFirstRowPaymentTerms(): Promise<string> {
//     await this._verticalScrollToGrid();
//     const paymentTerms = await this.firstRowPaymentTerms.innerText();
//     console.log(`Payment Terms: ${paymentTerms}`);
//     return paymentTerms;
//   }

//   /**
//    * Get ALL data from the first row (all visible columns)
//    */
//   async getFirstRowAllData(): Promise<{
//     requestNumber: string;
//     vendor: string;
//     poCreatedBy: string;
//     poModifiedBy: string;
//     poDiscount: string;
//     paymentTerms: string;
//     purchaseOrderNumber: string;
//     purchaseOrderDate: string;
//   }> {
//     console.log('📋 Reading all data from first row...');
    
//     await this._verticalScrollToGrid();
//     await this._horizontalScrollToStart();
    
//     // Wait for first row to be visible
//     await expect(this.firstRowRequestNumber).toBeVisible({ timeout: 10000 });
    
//     const data = {
//       requestNumber: await this.firstRowRequestNumber.innerText(),
//       vendor: await this.firstRowVendor.innerText(),
//       poCreatedBy: await this.firstRowPOCreatedBy.innerText(),
//       poModifiedBy: await this.firstRowPOModifiedBy.innerText().catch(() => ''),
//       poDiscount: await this.firstRowPODiscount.innerText().catch(() => ''),
//       paymentTerms: await this.firstRowPaymentTerms.innerText(),
//       purchaseOrderNumber: await this.firstRowPurchaseOrderNumber.innerText(),
//       purchaseOrderDate: await this.firstRowPurchaseOrderDate.innerText(),
//     };
    
//     console.log('  ✅ First row data retrieved:');
//     console.table(data);
    
//     return data;
//   }

//   /**
//    * Verify all columns in first row have data
//    */
//   async verifyFirstRowHasData(expectedPONumber?: string): Promise<void> {
//     console.log('✅ Verifying first row has data in all columns...');
    
//     const data = await this.getFirstRowAllData();
    
//     // Verify each field is not empty
//     expect(data.requestNumber).toBeTruthy();
//     expect(data.vendor).toBeTruthy();
//     expect(data.poCreatedBy).toBeTruthy();
//     expect(data.paymentTerms).toBeTruthy();
//     expect(data.purchaseOrderNumber).toBeTruthy();
//     expect(data.purchaseOrderDate).toBeTruthy();
    
//     // If expected PO number provided, verify it matches
//     if (expectedPONumber) {
//       expect(data.purchaseOrderNumber).toBe(expectedPONumber);
//       console.log(`  ✔ Purchase Order # matches: ${expectedPONumber}`);
//     }
    
//     console.log('  ✅ All columns verified - data is present');
//   }

//   /**
//    * Scroll to specific column (similar to scrollToStatusFilter)
//    */
//   async scrollToPurchaseOrderNumber(): Promise<void> {
//     await this._verticalScrollToGrid();
//     await this.page.waitForTimeout(3000);
//     await this.requestNumberFilter.click();
    
//     let attempts = 0;
//     const maxAttempts = 20;
    
//     while (!(await this.firstRowPurchaseOrderNumber.isVisible())) {
//       await this.page.keyboard.press('ArrowRight');
//       await this.page.waitForTimeout(500);
//       attempts++;
      
//       if (attempts >= maxAttempts) {
//         throw new Error('Purchase Order # column not found after scrolling');
//       }
//     }
    
//     if (await this.firstRowPurchaseOrderNumber.isVisible()) {
//       console.log('Purchase Order # column is now visible');
//     }
//   }

//    async searchBoookingInGrid(): Promise<void> {
//     await this.purchaseOrderNumberFilter.click();
//     await this.purchaseOrderNumberFilter.fill('PO4202622')
//     await this.page.waitForTimeout(5000); // Wait for grid to refresh with filtered results
//    // await this.page.click('body');
//   }

//   /**
//    * Action Button Methods
//    */
//   async clickFirstRowEdit(): Promise<void> {
//     await this._verticalScrollToGrid();
//     await expect(this.firstRowEditButton).toBeVisible();
//     await this.firstRowEditButton.click();
//   }

//   async clickFirstRowView(): Promise<void> {
//     await this._verticalScrollToGrid();
//     await expect(this.firstRowViewButton).toBeVisible();
//     await this.firstRowViewButton.click();
//   }

//   async clickFirstRowCopy(): Promise<void> {
//     await this._verticalScrollToGrid();
//     await expect(this.firstRowCopyButton).toBeVisible();
//     await this.firstRowCopyButton.click();
//   }

//   async clickFirstRowEllipsis(): Promise<void> {
//     await this._verticalScrollToGrid();
//     await expect(this.firstRowEllipsisButton).toBeVisible();
//     await this.firstRowEllipsisButton.click();
//   }

//   async selectFirstRow(): Promise<void> {
//     await this._verticalScrollToGrid();
//     await expect(this.firstRowCheckbox).toBeVisible();
//     await this.firstRowCheckbox.check();
//   }

//   /**
//    * Verification Methods
//    */
//   async verifyRequestNumber(expectedRequestNumber: string): Promise<void> {
//     const actualRequestNumber = await this.getFirstRowRequestNumber();
//     expect(actualRequestNumber).toContain(expectedRequestNumber);
//   }

//   async verifyVendor(expectedVendor: string): Promise<void> {
//     const actualVendor = await this.getFirstRowVendor();
//     expect(actualVendor).toBe(expectedVendor);
//   }

//   async verifyPurchaseOrderNumber(expectedPONumber: string): Promise<void> {
//     const actualPONumber = await this.getFirstRowPurchaseOrderNumber();
//     expect(actualPONumber).toBe(expectedPONumber);
//   }

//   async verifyPOCreatedBy(expectedCreator: string): Promise<void> {
//     const actualCreator = await this.getFirstRowPOCreatedBy();
//     expect(actualCreator).toBe(expectedCreator);
//   }

//   /**
//    * Wait for grid to load - FIXED VERSION
//    */
//   async waitForGridToLoad(): Promise<void> {
//     console.log('⏳ Waiting for Purchase Order grid to load...');
    
//     // Step 1: Wait for page network to be idle
//     await this.page.waitForLoadState('networkidle', { timeout: 30_000 }).catch(() => {
//       console.log('  ⚠ Network not idle, continuing...');
//     });
    
//     // Step 2: Wait for grid structure to be ready
//     await this._waitForGridReady(30_000);
    
//     // Step 3: Scroll vertically to bring grid into view
//     await this._verticalScrollToGrid();
    
//     // Step 4: Reset horizontal scroll to start
//     await this._horizontalScrollToStart();
    
//     // Step 5: Wait for AG Grid to finish rendering
//     await this.page.waitForTimeout(3000);
    
//     // Step 6: Check for loading overlays
//     try {
//       const loadingOverlay = this.page.locator('.ag-overlay-loading-wrapper, .loading-overlay').first();
//       await loadingOverlay.waitFor({ state: 'hidden', timeout: 15_000 }).catch(() => {
//         console.log('  ℹ No loading overlay detected');
//       });
//     } catch (e) {
//       // Loading overlay might not exist, continue
//     }
    
//     // Step 7: Wait for data rows to appear
//     const maxWaitTime = 30_000;
//     const startTime = Date.now();
//     let hasData = false;
    
//     while (Date.now() - startTime < maxWaitTime) {
//       const rowCount = await this.page.locator('.ag-center-cols-container .ag-row[row-index="0"]').count();
      
//       if (rowCount > 0) {
//         hasData = true;
//         console.log(`  ✔ Grid has data - found first row`);
//         break;
//       }
      
//       // Check for "no data" message
//       const noDataCount = await this.page.locator('.ag-overlay-no-rows-wrapper, text="No Rows To Show"').count();
//       if (noDataCount > 0) {
//         console.log(`  ℹ Grid loaded but empty - "No rows to show" message present`);
//         throw new Error('Purchase Order grid is empty - no data available');
//       }
      
//       await this.page.waitForTimeout(500);
//     }
    
//     if (!hasData) {
//       throw new Error('Purchase Order grid failed to load data within 30 seconds');
//     }
    
//     // Step 8: Scroll to grid again
//     await this._verticalScrollToGrid();
//     await this.page.waitForTimeout(1000);
    
//     // Step 9: Verify first row is visible
//     try {
//       await expect(this.firstRowRequestNumber).toBeVisible({ timeout: 10000 });
//       console.log('✅ Grid fully loaded and first row visible');
//     } catch (visibilityError) {
//       // Debug info
//       const cellCount = await this.page.locator('[col-id="102616"]').count();
//       const rowCount = await this.page.locator('.ag-center-cols-container .ag-row').count();
      
//       console.error(`  ✘ First row cell not visible. Debug info:`);
//       console.error(`     - Cells with col-id="102616": ${cellCount}`);
//       console.error(`     - Total rows: ${rowCount}`);
      
//       throw new Error(`Grid loaded with ${rowCount} rows but first cell (col-id="102616") not visible`);
//     }
//   }

//   /**
//    * Get row count
//    */
//   async getDisplayedRowCount(): Promise<number> {
//     await this._verticalScrollToGrid();
//     const rows = await this.page.locator('xpath=//div[@role="row" and contains(@class,"ag-row")]').count();
//     console.log(`Total rows displayed: ${rows}`);
//     return rows;
//   }

//   /**
//    * Change records per page
//    */
//   async setRecordsPerPage(count: string): Promise<void> {
//     await this._verticalScrollToGrid();
//     await this.recordsCountDropdown.selectOption(count);
//     await this.page.waitForTimeout(2000);
//   }
// }







// ---------------------------------------------------------
// import { Page, Locator, expect } from '@playwright/test';

// // ─────────────────────────────────────────────────────────────────────────────
// // Column ID map  (col-id attribute values from the real DOM)
// // ─────────────────────────────────────────────────────────────────────────────



// const COL_ID: Record<string, string> = {
//   'Request Number'                    : '102616',
//   'Vendor'                            : '102617',
//   'PO Created By'                     : '107321',
//   'PO Modified By'                    : '107322',
//   'PO Discount Value'                 : '107323',
//   'Payment Terms'                     : '102618',
//   'Purchase Order #'                  : '100965',
//   'Purchase Order Date'               : '100969',  // MIDDLE column, not right!
//   'Delivery Date'                     : '100967',  // MIDDLE column, not right!
//   'PO Created Date'                   : '107319',
//   'PO Modified Date'                  : '107320',
//   'Budget'                            : '105195',
  
//   // Add these far-right columns:
//   'PO Status'                         : '102619',
//   'Pending Approver'                  : '102620',
//   'Delivery Location'                 : '100970',
//   'Status'                            : '102621',
//   'PO value (without Tax)'            : '102622',
//   'PO Value (with Tax)'               : '102623',
//   'Balance Value (without Tax)'       : '102624',
//   'Balance Value (with Tax)'          : '102625',
//   'Additional Email Recipients (cc)'  : '104255',
//   'PR Description'                    : '102626',
//   'Save as draft?'                    : '103638',
//   'Bulk upload PO line items'         : '107483',
// };

// // Columns whose filter inputs sit on the RIGHT side of the grid
// // (horizontal scroll needed before reading or filtering them)
// // Columns on the LEFT (no horizontal scroll needed)
// const LEFT_SIDE_COLS = new Set([
//   'Request Number',
//   'Vendor',
//   'PO Created By',
//   'PO Modified By',
//   'PO Discount Value',
//   'Payment Terms',
//   'Purchase Order #',
// ]);

// // Columns in the MIDDLE (need moderate scroll)
// const MIDDLE_COLS = new Set([
//   'Purchase Order Date',
//   'Delivery Date',
//   'PO Created Date',
//   'PO Modified Date',
//   'Budget',
// ]);

// // Columns on the FAR RIGHT (need full scroll to end)
// const RIGHT_SIDE_COLS = new Set([
//   'PO Status',
//   'Pending Approver',
//   'Delivery Location',
//   'Status',
//   'PO value (without Tax)',
//   'PO Value (with Tax)',
//   'Balance Value (without Tax)',
//   'Balance Value (with Tax)',
//   'Additional Email Recipients (cc)',
//   'PR Description',
//   'Save as draft?',
//   'Bulk upload PO line items',
// ]);

// // ─────────────────────────────────────────────────────────────────────────────
// // JS snippet injected into the browser to read a cell by col-id across
// // ALL AG Grid row containers (pinned-left / center / pinned-right).
// // Returns '__NOT_FOUND__' when the cell is absent in the current viewport.
// // ─────────────────────────────────────────────────────────────────────────────
// const JS_READ_CELL = `
// (function(colId) {
//   var containers = document.querySelectorAll(
//     '.ag-pinned-left-cols-container, ' +
//     '.ag-center-cols-container, ' +
//     '.ag-pinned-right-cols-container'
//   );
//   var rowMap = {};
//   containers.forEach(function(c) {
//     c.querySelectorAll('.ag-row').forEach(function(row) {
//       var idx = parseInt(row.getAttribute('row-index') || '9999', 10);
//       if (!rowMap[idx]) rowMap[idx] = [];
//       rowMap[idx].push(row);
//     });
//   });
//   var indexes = Object.keys(rowMap)
//     .map(Number)
//     .sort(function(a, b) { return a - b; });
//   for (var i = 0; i < indexes.length; i++) {
//     var rows = rowMap[indexes[i]];
//     for (var j = 0; j < rows.length; j++) {
//       var cell = rows[j].querySelector('[col-id="' + colId + '"].ag-cell');
//       if (cell) return (cell.textContent || '').trim();
//     }
//   }
//   return '__NOT_FOUND__';
// })
// `;

// // Selectors that prove the grid has finished initialising
// const GRID_READY_CANDIDATES = [
//   'input[aria-label="Purchase Order # Filter Input"]',
//   'input[aria-label="Request Number Filter Input"]',
//   '.ag-floating-filter-input',
//   '.ag-header-row[aria-rowindex="2"]',
//   '.ag-center-cols-container',
// ];

// // ─────────────────────────────────────────────────────────────────────────────

// /**
//  * PurchaseOrderList
//  * -----------------
//  * Page-Object for the AG-Grid based Purchase Order list screen.
//  *
//  * Root cause of the original failure
//  * ───────────────────────────────────
//  * XPath locators like `(//div[@col-id="102616"])[1]/div/span` succeed in the
//  * DOM (element exists) but AG Grid's virtual scroll keeps the element outside
//  * the browser viewport, so Playwright's `isVisible()` / `toBeVisible()` fail.
//  *
//  * Fix
//  * ───
//  * All cell reads now use `page.evaluate(JS_READ_CELL, colId)` which queries
//  * the DOM directly without any viewport / visibility constraint.  The grid is
//  * scrolled into view BEFORE the evaluate call so AG Grid renders the cells.
//  */
// export class PurchaseOrderList {
//   readonly page: Page;

//   // ── Filter inputs (these are always in the DOM – safe to use as Locators) ──
//   readonly requestNumberFilter:       Locator;
//   readonly vendorFilter:              Locator;
//   readonly poCreatedByFilter:         Locator;
//   readonly poModifiedByFilter:        Locator;
//   readonly poDiscountFilter:          Locator;
//   readonly paymentTermsFilter:        Locator;
//   readonly purchaseOrderNumberFilter: Locator;
//   readonly purchaseOrderDateFilter:   Locator;

//   // ── Action Buttons ──────────────────────────────────────────────────────────
//   readonly firstRowEditButton:     Locator;
//   readonly firstRowViewButton:     Locator;
//   readonly firstRowCopyButton:     Locator;
//   readonly firstRowEllipsisButton: Locator;
//   readonly firstRowCheckbox:       Locator;

//   // ── Page Controls ───────────────────────────────────────────────────────────
//   readonly clearFiltersButton:  Locator;
//   readonly recordsCountDropdown: Locator;

//   constructor(page: Page) {
//     this.page = page;

//     // Filter inputs – identified by stable aria-label attributes
//     this.requestNumberFilter       = page.locator('input[aria-label="Request Number Filter Input"]');
//     this.vendorFilter              = page.locator('input[aria-label="Vendor Filter Input"]');
//     this.poCreatedByFilter         = page.locator('input[aria-label="PO Created By Filter Input"]');
//     this.poModifiedByFilter        = page.locator('input[aria-label="PO Modified By Filter Input"]');
//     this.poDiscountFilter          = page.locator('input[aria-label="PO Discount Value Filter Input"]');
//     this.paymentTermsFilter        = page.locator('input[aria-label="Payment Terms Filter Input"]');
//     this.purchaseOrderNumberFilter = page.locator('input[aria-label="Purchase Order # Filter Input"]');
//     this.purchaseOrderDateFilter   = page.locator('input[aria-label="Purchase Order Date Filter Input"]');

//     // Action buttons
//     this.firstRowEditButton     = page.locator('a[aria-label="Edit"]').first();
//     this.firstRowViewButton     = page.locator('a[aria-label="View"]').first();
//     this.firstRowCopyButton     = page.locator('a[aria-label="Copy"]').first();
//     this.firstRowEllipsisButton = page.locator('a:has(i.fa-ellipsis-v)').first();
//     this.firstRowCheckbox       = page.locator('.ag-row[row-index="0"] input[type="checkbox"]').first();

//     // Page controls
//     this.clearFiltersButton   = page.locator('button:has-text("Clear Filters"), a:has-text("Clear Filters")').first();
//     this.recordsCountDropdown = page.locator('.ag-page-size').first();
//   }

//   // ═══════════════════════════════════════════════════════════════════════════
//   // Private scroll / grid helpers
//   // ═══════════════════════════════════════════════════════════════════════════

//   /**
//    * Polls until any gridReadyCandidate selector is present in the DOM.
//    * Does NOT check visibility – we only care that AG Grid has been mounted.
//    */
//   private async _waitForGridReady(timeout = 30_000): Promise<void> {
//     const deadline = Date.now() + timeout;
//     while (Date.now() < deadline) {
//       for (const sel of GRID_READY_CANDIDATES) {
//         try {
//           if (await this.page.locator(sel).count() > 0) {
//             console.log(`  ✔ Grid ready via: "${sel}"`);
//             return;
//           }
//         } catch (_) { /* keep polling */ }
//       }
//       await this.page.waitForTimeout(300);
//     }
//     throw new Error(`PO Grid not ready within ${timeout} ms`);
//   }

//   /**
//    * Scrolls the PAGE vertically so the AG Grid enters the browser viewport.
//    * This forces AG Grid to render the visible rows in the virtual DOM.
//    */
//   private async _verticalScrollToGrid(): Promise<void> {
//     await this.page.evaluate((candidates: string[]) => {
//       for (const sel of candidates) {
//         const el = document.querySelector(sel);
//         if (el) {
//           el.scrollIntoView({ behavior: 'instant', block: 'center' });
//           return;
//         }
//       }
//       window.scrollTo(0, document.body.scrollHeight);
//     }, GRID_READY_CANDIDATES);
//     await this.page.waitForTimeout(500);
//   }

//   /** Resets AG Grid horizontal scroll to the leftmost position. */
//   private async _horizontalScrollToStart(): Promise<void> {
//     await this.page.evaluate(() => {
//       [
//         '.ag-body-horizontal-scroll-viewport',
//         '.ag-header-viewport',
//         '.ag-center-cols-viewport',
//       ].forEach(sel =>
//         document.querySelectorAll(sel).forEach((el: any) => { el.scrollLeft = 0; })
//       );
//     });
//     await this.page.waitForTimeout(300);
//   }

//   /** Scrolls AG Grid horizontal scroll to the rightmost position. */
//   private async _horizontalScrollToEnd(): Promise<void> {
//     await this.page.evaluate(() => {
//       document.querySelectorAll('.ag-body-horizontal-scroll-viewport')
//         .forEach((el: any) => {
//           el.scrollLeft = el.scrollWidth;
//           el.dispatchEvent(new Event('scroll'));
//         });
//       ['.ag-header-viewport', '.ag-center-cols-viewport']
//         .forEach(sel =>
//           document.querySelectorAll(sel).forEach((el: any) => { el.scrollLeft = el.scrollWidth; })
//         );
//     });
//     await this.page.waitForTimeout(300);
//   }

//   /**
//    * Brings a specific column's header into view by scrolling horizontally.
//    * Also nudges the filter-input row into the viewport.
//    */
//   private async _horizontalScrollToColumn(columnName: string): Promise<void> {
//     await this.page.evaluate((colName: string) => {
//       const gridDiv = document.querySelector('.ag-root-wrapper');
//       if (!gridDiv) return;
//       const headerCell = [...gridDiv.querySelectorAll('.ag-header-cell')]
//         .find((el: any) => el.innerText?.trim().includes(colName));
//       if (headerCell) {
//         const bodyViewport =
//           gridDiv.querySelector('.ag-body-horizontal-scroll-viewport') ||
//           gridDiv.querySelector('.ag-center-cols-viewport');
//         if (bodyViewport) {
//           (bodyViewport as any).scrollLeft = Math.max(0, (headerCell as any).offsetLeft - 100);
//         }
//         (headerCell as any).scrollIntoView({ inline: 'center' });
//       }
//     }, columnName);
//     await this.page.waitForTimeout(500);
//   }

//   /**
//    * Waits for the loading overlay (shown while the grid fetches data) to
//    * disappear.  Safe to call even when the overlay never appears.
//    */
 
//   // private async _waitForLoadingOverlay(): Promise<void> {
//   //   await this.page
//   //     .locator('.ag-overlay-loading-wrapper')
//   //     .first()
//   //     .waitFor({ state: 'hidden', timeout: 15_000 })
//   //     .catch(() => { /* overlay may never appear */ });
//   // }

//   private async _waitForLoadingOverlay(): Promise<void> {
//   try {
//     // First check if overlay appears
//     const overlay = this.page.locator('.ag-overlay-loading-wrapper, .ag-overlay-loading-center').first();
    
//     // Wait for it to appear (max 2 seconds)
//     await overlay.waitFor({ state: 'visible', timeout: 2_000 }).catch(() => {
//       console.log('    ℹ No loading overlay appeared');
//     });
    
//     // Then wait for it to disappear
//     await overlay.waitFor({ state: 'hidden', timeout: 15_000 }).catch(() => {
//       console.log('    ℹ Loading overlay wait timeout');
//     });
    
//   } catch (e) {
//     // Overlay may never appear, which is fine
//   }
// }

//   // ═══════════════════════════════════════════════════════════════════════════
//   // Cell reading  (JS-based – bypasses viewport / visibility constraints)
//   // ═══════════════════════════════════════════════════════════════════════════

//   /**
//    * Reads the text content of the **first rendered row's** cell for
//    * `columnName` using a JS evaluate call.
//    *
//    * Why JS evaluate?
//    * ────────────────
//    * AG Grid's virtual scroll keeps cells in the DOM even when they are
//    * outside the browser viewport.  Playwright's `innerText` / `textContent`
//    * locator methods throw or return empty string for off-screen elements.
//    * `page.evaluate` queries the DOM directly with no visibility check.
//    *
//    * The method scrolls left or right first so that AG Grid has actually
//    * rendered the column's cell container before we try to read it.
//    *
//    * @param columnName  key from the COL_ID map
//    */
//   // async getFirstRowCellText(columnName: string): Promise<string> {
//   //   const colId = COL_ID[columnName];
//   //   if (!colId) {
//   //     throw new Error(
//   //       `getFirstRowCellText: unknown column "${columnName}". ` +
//   //       `Known: ${Object.keys(COL_ID).join(', ')}`
//   //     );
//   //   }

//   //   // 1. Ensure grid is in the browser viewport
//   //   await this._verticalScrollToGrid();

//   //   // 2. Scroll horizontally so AG Grid renders this column's cells
//   //   if (RIGHT_SIDE_COLS.has(columnName)) {
//   //     await this._horizontalScrollToEnd();
//   //   } else {
//   //     await this._horizontalScrollToStart();
//   //   }

//   //   // 3. Wait until the cell element is present in the DOM
//   //   await this.page.waitForFunction(
//   //     (id: string) => {
//   //       const containers = document.querySelectorAll(
//   //         '.ag-pinned-left-cols-container, ' +
//   //         '.ag-center-cols-container, ' +
//   //         '.ag-pinned-right-cols-container'
//   //       );
//   //       for (const c of containers) {
//   //         if (c.querySelector(`[col-id="${id}"].ag-cell`)) return true;
//   //       }
//   //       return false;
//   //     },
//   //     colId,
//   //     { timeout: 10_000, polling: 200 }
//   //   );

//   //   // 4. Read the cell value via JS (no visibility constraint)
//   //   const text = await this.page.evaluate(
//   //     ([fnStr, id]: [string, string]) => {
//   //       // eslint-disable-next-line no-eval
//   //       const fn = eval(fnStr);
//   //       return fn(id);
//   //     },
//   //     [JS_READ_CELL, colId] as [string, string]
//   //   );

//   //   if (text === '__NOT_FOUND__') {
//   //     throw new Error(`Cell col-id="${colId}" (${columnName}) not found in any row container`);
//   //   }

//   //   console.log(`    [${columnName}]: "${text}"`);
//   //   return text;
//   // }

//   // ═══════════════════════════════════════════════════════════════════════════
//   // Filter helpers
//   // ═══════════════════════════════════════════════════════════════════════════
   

//  async getFirstRowCellText(columnName: string): Promise<string> {
//   const colId = COL_ID[columnName];
//   if (!colId) {
//     throw new Error(
//       `getFirstRowCellText: unknown column "${columnName}". ` +
//       `Known: ${Object.keys(COL_ID).join(', ')}`
//     );
//   }

//   // 1. Ensure grid is in the browser viewport
//   await this._verticalScrollToGrid();

//   // 2. First check if we have any rows at all
//   const rowCount = await this.getRowCount();
//   if (rowCount === 0) {
//     throw new Error(
//       `Cannot read cell text - grid has 0 rows. ` +
//       `Column: "${columnName}". Did the filter return no results?`
//     );
//   }

//   // 3. Scroll horizontally based on column position
//   if (RIGHT_SIDE_COLS.has(columnName)) {
//     // Far right columns - scroll all the way to the end
//     await this._horizontalScrollToEnd();
//   } else if (MIDDLE_COLS.has(columnName)) {
//     // Middle columns - scroll to that specific column
//     await this._horizontalScrollToColumn(columnName);
//   } else {
//     // Left columns - scroll to start
//     await this._horizontalScrollToStart();
//   }

//   // Give AG Grid time to render after scroll
//   await this.page.waitForTimeout(1000);

  

//   // 4. Wait until the cell element is present in the DOM
//   try {
//     await this.page.waitForFunction(
//       (id: string) => {
//         const containers = document.querySelectorAll(
//           '.ag-pinned-left-cols-container, ' +
//           '.ag-center-cols-container, ' +
//           '.ag-pinned-right-cols-container'
//         );
//         for (const c of containers) {
//           if (c.querySelector(`[col-id="${id}"].ag-cell`)) return true;
//         }
//         return false;
//       },
//       colId,
//       { timeout: 15_000, polling: 300 }
//     );
//   } catch (timeoutError) {
//     // Enhanced debugging when cell not found
//     console.error(`  ✘ Timeout waiting for cell: col-id="${colId}" (${columnName})`);
    
//     // Debug: List all col-ids currently in DOM
//     const allColIds = await this.page.evaluate(() => {
//       const cells = document.querySelectorAll('.ag-cell[col-id]');
//       const ids = new Set<string>();
//       cells.forEach(cell => {
//         const id = cell.getAttribute('col-id');
//         if (id) ids.add(id);
//       });
//       return Array.from(ids).sort();
//     });
    
//     console.error(`  ℹ Available col-ids in DOM: [${allColIds.join(', ')}]`);
//     console.error(`  ℹ Looking for col-id: "${colId}"`);
//     console.error(`  ℹ Grid has ${rowCount} row(s)`);
    
//     // Check if this column exists in headers
//     const headerExists = await this.page.evaluate((id: string) => {
//       const header = document.querySelector(`.ag-header-cell[col-id="${id}"]`);
//       return header !== null;
//     }, colId);
    
//     console.error(`  ℹ Column header exists: ${headerExists}`);
    
//     // Try scrolling one more time
//     console.log(`  🔄 Retrying horizontal scroll for "${columnName}"...`);
//     if (RIGHT_SIDE_COLS.has(columnName)) {
//       await this._horizontalScrollToEnd();
//     } else {
//       await this._horizontalScrollToStart();
//     }
//     await this.page.waitForTimeout(1500);
    
//     // Final attempt
//     const cellExistsNow = await this.page.evaluate((id: string) => {
//       const containers = document.querySelectorAll(
//         '.ag-pinned-left-cols-container, ' +
//         '.ag-center-cols-container, ' +
//         '.ag-pinned-right-cols-container'
//       );
//       for (const c of containers) {
//         if (c.querySelector(`[col-id="${id}"].ag-cell`)) return true;
//       }
//       return false;
//     }, colId);
    
//     if (!cellExistsNow) {
//       throw new Error(
//         `Cell col-id="${colId}" (${columnName}) not found in DOM after 15s + retry. ` +
//         `Grid has ${rowCount} rows but cell is not rendered. ` +
//         `Available col-ids: [${allColIds.slice(0, 10).join(', ')}${allColIds.length > 10 ? '...' : ''}]`
//       );
//     }
//   }

//   // 5. Read the cell value via JS (no visibility constraint)
//   const text = await this.page.evaluate(
//     ([fnStr, id]: [string, string]) => {
//       // eslint-disable-next-line no-eval
//       const fn = eval(fnStr);
//       return fn(id);
//     },
//     [JS_READ_CELL, colId] as [string, string]
//   );

//   if (text === '__NOT_FOUND__') {
//     throw new Error(
//       `Cell col-id="${colId}" (${columnName}) found in DOM but text extraction failed. ` +
//       `Cell might be empty or row-index selector is wrong.`
//     );
//   }

//   console.log(`    [${columnName}]: "${text}"`);
//   return text;
// }
//   /**
//    * Generic filter method.  Scrolls vertically first, then types into the
//    * filter input identified by its aria-label.
//    *
//    * @param columnName  must match a key in COL_ID (used to build aria-label)
//    * @param value       text to filter by
//    */
//   async applyFilter(columnName: string, value: string): Promise<void> {
//     // For right-side columns we need to scroll horizontally first
//     if (RIGHT_SIDE_COLS.has(columnName)) {
//       await this._verticalScrollToGrid();
//       await this._horizontalScrollToColumn(columnName);
//       await this.page.waitForTimeout(800);

//       // Also scroll the filter input itself into view via JS
//       await this.page.evaluate((colName: string) => {
//         const inputs = [...document.querySelectorAll('input[aria-label]')] as HTMLInputElement[];
//         const target = inputs.find(el => el.getAttribute('aria-label')?.includes(colName));
//         if (target) target.scrollIntoView({ inline: 'center', block: 'center' });
//       }, columnName);
//       await this.page.waitForTimeout(300);
//     } else {
//       await this._verticalScrollToGrid();
//     }

//     const input = this.page.locator(`input[aria-label="${columnName} Filter Input"]`).first();

//     try {
//       await input.waitFor({ state: 'visible', timeout: 5_000 });
//     } catch {
//       // Second attempt – re-scroll and wait longer
//       if (RIGHT_SIDE_COLS.has(columnName)) {
//         await this._horizontalScrollToColumn(columnName);
//         await this.page.waitForTimeout(1_000);
//       }
//       await input.waitFor({ state: 'visible', timeout: 15_000 });
//     }

//     await input.click({ force: true });
//     await input.fill('');
//     await input.fill(value);
//     await input.press('Enter');

//     await this._waitForLoadingOverlay();
//     await this.page.waitForTimeout(1_500);
//     await this._verticalScrollToGrid();
//   }



//   /**
//    * Filters by Purchase Order # and waits for exactly one matching row.
//    * This is the main entry-point used in most tests.
//    *
//    * @param poNumber  e.g. 'PO4202622'
//    */
//   async filterByPurchaseOrderNumber(poNumber: string): Promise<void> {
//     console.log(`🔍 Filtering by Purchase Order #: ${poNumber}`);
//     await this.applyFilter('Purchase Order #', poNumber);
//     await this.waitForSingleRow(20_000);
//     console.log(`  ✅ Filter applied and single row confirmed`);
//   }

//   async clearAllFilters(): Promise<void> {
//     await this._verticalScrollToGrid();
//     try {
//       if (await this.clearFiltersButton.count() > 0) {
//         await this.clearFiltersButton.click();
//         await this.page.waitForTimeout(2_000);
//         return;
//       }
//     } catch (_) {}

//     // Fallback: clear each filter input manually
//     const inputs = this.page.locator('.ag-floating-filter-input input');
//     const n = await inputs.count();
//     for (let i = 0; i < n; i++) await inputs.nth(i).fill('');
//     await this.page.waitForTimeout(2_000);
//   }

//   // ═══════════════════════════════════════════════════════════════════════════
//   // Row-count helpers
//   // ═══════════════════════════════════════════════════════════════════════════

//   /**
//    * Returns the number of data rows currently rendered across ALL AG Grid row
//    * containers (de-duplicated by row-index).
//    */
//   async getRowCount(): Promise<number> {
//     await this._verticalScrollToGrid();
//     return await this.page.evaluate(() => {
//       const seen = new Set<string>();
//       document.querySelectorAll(
//         '.ag-pinned-left-cols-container .ag-row, .ag-center-cols-container .ag-row'
//       ).forEach(row => {
//         const idx = row.getAttribute('row-index');
//         if (idx !== null) seen.add(idx);
//       });
//       return seen.size;
//     });
//   }

//   /**
//    * Polls until the grid shows exactly one row.
//    * Throws if the condition is not met within `timeout` ms.
//    */
//   async waitForSingleRow(timeout = 15_000): Promise<void> {
//     const deadline = Date.now() + timeout;
//     while (Date.now() < deadline) {
//       const count = await this.getRowCount();
//       if (count === 1) {
//         console.log('  ✔ Single row confirmed in grid');
//         return;
//       }
//       await this.page.waitForTimeout(400);
//     }
//     const final = await this.getRowCount();
//     if (final !== 1) {
//       throw new Error(
//         `Expected exactly 1 row after filter but found ${final} rows within ${timeout} ms`
//       );
//     }
//   }

//   // ═══════════════════════════════════════════════════════════════════════════
//   // waitForGridToLoad  – FIXED
//   // ═══════════════════════════════════════════════════════════════════════════

//   /**
//    * Waits for the Purchase Order AG Grid to be fully initialised and to
//    * contain at least one data row.
//    *
//    * ### What changed vs the broken version
//    * The original `waitForGridToLoad` called
//    * `expect(this.firstRowRequestNumber).toBeVisible()` at the end.
//    * That XPath locator (`(//div[@col-id="102616"])[1]/div/span`) resolves to a
//    * DOM element that AG Grid keeps off-screen when the row is not in the
//    * browser viewport.  Playwright's visibility check therefore fails even
//    * though the grid has loaded correctly (11 rows were present).
//    *
//    * The fix replaces the final visibility assertion with a JS-based DOM
//    * presence check (`waitForFunction`) which does NOT require the element to
//    * be inside the viewport – only that it exists in the DOM.  This mirrors the
//    * pattern used in `getFirstRowCellText`.
//    */
//   async waitForGridToLoad(): Promise<void> {
//     console.log('⏳ Waiting for Purchase Order grid to load...');

//     // ── 1. Network idle ──────────────────────────────────────────────────────
//     await this.page.waitForLoadState('networkidle', { timeout: 30_000 }).catch(() => {
//       console.log('  ⚠ Network not fully idle, continuing...');
//     });

//     // ── 2. AG Grid DOM ready ─────────────────────────────────────────────────
//     await this._waitForGridReady(30_000);

//     // ── 3. Vertical scroll so the grid is in the browser viewport ────────────
//     //    This forces AG Grid to render cells in the virtual DOM.
//     await this._verticalScrollToGrid();

//     // ── 4. Reset horizontal scroll to the left edge ──────────────────────────
//     await this._horizontalScrollToStart();

//     // ── 5. Wait for the loading overlay to disappear ─────────────────────────
//     await this._waitForLoadingOverlay();

//     // ── 6. Wait for at least one row to be rendered ──────────────────────────
//     //    We poll getRowCount() instead of checking visibility of a specific
//     //    cell, because visibility is viewport-dependent in AG Grid.
//     const maxWaitTime = 30_000;
//     const startTime   = Date.now();
//     let hasData       = false;

//     while (Date.now() - startTime < maxWaitTime) {
//       const rowCount = await this.getRowCount();

//       if (rowCount > 0) {
//         hasData = true;
//         console.log(`  ✔ Grid has data – ${rowCount} rows rendered`);
//         break;
//       }

//       // Detect explicit "no rows" message
//       const noRows = await this.page
//         .locator('.ag-overlay-no-rows-wrapper, text="No Rows To Show"')
//         .count();
//       if (noRows > 0) {
//         console.log('  ℹ Grid loaded but empty ("No Rows To Show")');
//         throw new Error('Purchase Order grid is empty – no data available');
//       }

//       await this.page.waitForTimeout(500);
//     }

//     if (!hasData) {
//       throw new Error('Purchase Order grid failed to load data within 30 seconds');
//     }

//     // ── 7. Confirm the first cell is present in the DOM (JS – no viewport) ───
//     //    FIX: use waitForFunction instead of toBeVisible() so the check
//     //    succeeds even when the cell is outside the browser viewport.
//     await this.page.waitForFunction(
//       (colId: string) => {
//         const containers = document.querySelectorAll(
//           '.ag-pinned-left-cols-container, ' +
//           '.ag-center-cols-container, ' +
//           '.ag-pinned-right-cols-container'
//         );
//         for (const c of containers) {
//           if (c.querySelector(`[col-id="${colId}"].ag-cell`)) return true;
//         }
//         return false;
//       },
//       COL_ID['Request Number'],   // '102616'
//       { timeout: 10_000, polling: 200 }
//     );

//     console.log('✅ Grid fully loaded and first row cell present in DOM');

//     // ── 8. Final vertical scroll to keep grid in view for subsequent steps ───
//     await this._verticalScrollToGrid();
//     await this.page.waitForTimeout(500);
//   }

//   // ═══════════════════════════════════════════════════════════════════════════
//   // Data retrieval  (all use JS-based reading)
//   // ═══════════════════════════════════════════════════════════════════════════

//   async getFirstRowRequestNumber():    Promise<string> { return this.getFirstRowCellText('Request Number'); }
//   async getFirstRowVendor():           Promise<string> { return this.getFirstRowCellText('Vendor'); }
//   async getFirstRowPOCreatedBy():      Promise<string> { return this.getFirstRowCellText('PO Created By'); }
//   async getFirstRowPOModifiedBy():     Promise<string> { return this.getFirstRowCellText('PO Modified By'); }
//   async getFirstRowPODiscount():       Promise<string> { return this.getFirstRowCellText('PO Discount Value'); }
//   async getFirstRowPaymentTerms():     Promise<string> { return this.getFirstRowCellText('Payment Terms'); }
//   async getFirstRowPurchaseOrderNumber(): Promise<string> { return this.getFirstRowCellText('Purchase Order #'); }
//   async getFirstRowPurchaseOrderDate(): Promise<string> { return this.getFirstRowCellText('Purchase Order Date'); }
//   async getFirstRowDeliveryDate():     Promise<string> { return this.getFirstRowCellText('Delivery Date'); }
//   async getFirstRowPOCreatedDate():    Promise<string> { return this.getFirstRowCellText('PO Created Date'); }
//   async getFirstRowPOModifiedDate():   Promise<string> { return this.getFirstRowCellText('PO Modified Date'); }
//   async getFirstRowBudget():           Promise<string> { return this.getFirstRowCellText('Budget'); }

//   /**
//    * Reads ALL columns from the first row in a single call.
//    * Scrolls left → reads left columns → scrolls right → reads right columns.
//    */
//   async getFirstRowAllData(): Promise<Record<string, string>> {
//     console.log('📋 Reading all columns from first row...');

//     const leftCols  = ['Request Number', 'Vendor', 'PO Created By', 'PO Modified By',
//                        'PO Discount Value', 'Payment Terms', 'Purchase Order #'];
//     const rightCols = ['Purchase Order Date', 'Delivery Date',
//                        'PO Created Date', 'PO Modified Date', 'Budget'];

//     const result: Record<string, string> = {};

//     await this._verticalScrollToGrid();
//     await this._horizontalScrollToStart();
//     for (const col of leftCols) {
//       result[col] = await this.getFirstRowCellText(col);
//     }

//     await this._verticalScrollToGrid();
//     await this._horizontalScrollToEnd();
//     for (const col of rightCols) {
//       result[col] = await this.getFirstRowCellText(col);
//     }

//     console.log('  ✅ Full first-row data:');
//     console.table(result);
//     return result;
//   }

//   // ═══════════════════════════════════════════════════════════════════════════
//   // Main verification method
//   // ═══════════════════════════════════════════════════════════════════════════

//   /**
//    * Filters by PO number, waits for a single row, reads every column (left
//    * then right) and asserts against `expectedValues`.
//    *
//    * @param poNumber       e.g. 'PO4202622'
//    * @param expectedValues optional column → expected text map.
//    *                       Uses `.includes()` so partial / truncated values work.
//    *
//    * @example
//    * await poList.filterByPONumberAndVerifyRow('PO4202622', {
//    *   'Vendor'           : 'Vendor -test-01',
//    *   'PO Created By'    : 'ChhayaSengar',
//    *   'Purchase Order #' : 'PO4202622',
//    *   'Purchase Order Date' : '27/04/2026',
//    *   'Delivery Date'    : '30/04/2026',
//    * });
//    */
//   async filterByPONumberAndVerifyRow(
//     poNumber: string,
//     expectedValues: Record<string, string> = {}
//   ): Promise<Record<string, string>> {

//     // 1. Filter
//     console.log(`▶ filterByPONumberAndVerifyRow: "${poNumber}"`);
//     await this.filterByPurchaseOrderNumber(poNumber);   // includes waitForSingleRow

//     // 2. Read all columns
//     const rowData = await this.getFirstRowAllData();

//     // 3. Assert
//     if (Object.keys(expectedValues).length > 0) {
//       const mismatches: string[] = [];
//       for (const [col, expected] of Object.entries(expectedValues)) {
//         const actual = rowData[col] ?? '';
//         if (!actual.includes(expected)) {
//           mismatches.push(
//             `  Column "${col}":\n` +
//             `    Expected to contain : "${expected}"\n` +
//             `    Actual              : "${actual}"`
//           );
//         } else {
//           console.log(`  ✔ ${col}: "${actual}" ⊇ "${expected}"`);
//         }
//       }
//       if (mismatches.length > 0) {
//         throw new Error(
//           `Row verification FAILED for PO "${poNumber}":\n` +
//           mismatches.join('\n')
//         );
//       }
//     }

//     console.log(`✅ filterByPONumberAndVerifyRow complete for "${poNumber}"`);
//     return rowData;
//   }

//   // ═══════════════════════════════════════════════════════════════════════════
//   // Verification helpers
//   // ═══════════════════════════════════════════════════════════════════════════

//   async verifyFirstRowHasData(expectedPONumber?: string): Promise<void> {
//     const data = await this.getFirstRowAllData();
//     expect(data['Request Number']).toBeTruthy();
//     expect(data['Vendor']).toBeTruthy();
//     expect(data['PO Created By']).toBeTruthy();
//     expect(data['Purchase Order #']).toBeTruthy();
//     if (expectedPONumber) {
//       expect(data['Purchase Order #']).toContain(expectedPONumber);
//       console.log(`  ✔ PO # matches: ${expectedPONumber}`);
//     }
//     console.log('  ✅ All key columns have data');
//   }

//   async verifyRequestNumber(expected: string): Promise<void> {
//     expect(await this.getFirstRowRequestNumber()).toContain(expected);
//   }

//   async verifyVendor(expected: string): Promise<void> {
//     expect(await this.getFirstRowVendor()).toContain(expected);
//   }

//   async verifyPurchaseOrderNumber(expected: string): Promise<void> {
//     expect(await this.getFirstRowPurchaseOrderNumber()).toContain(expected);
//   }

//   async verifyPOCreatedBy(expected: string): Promise<void> {
//     expect(await this.getFirstRowPOCreatedBy()).toContain(expected);
//   }

//   // ═══════════════════════════════════════════════════════════════════════════
//   // Action button helpers
//   // ═══════════════════════════════════════════════════════════════════════════

//   /** Hovers the first row to reveal action icons, then clicks View. */
//   async clickFirstRowView(): Promise<void> {
//     await this._verticalScrollToGrid();
//     await this._horizontalScrollToStart();
//     const row = this.page.locator('.ag-pinned-left-cols-container .ag-row[row-index="0"]').first();
//     await row.waitFor({ state: 'visible', timeout: 8_000 });
//     await row.hover();
//     await this.page.waitForTimeout(300);
//     await this.firstRowViewButton.waitFor({ state: 'visible', timeout: 6_000 });
//     await this.firstRowViewButton.click();
//     console.log('  ✔ View button clicked');
//   }

//   async clickFirstRowEdit(): Promise<void> {
//     await this._verticalScrollToGrid();
//     await this._horizontalScrollToStart();
//     const row = this.page.locator('.ag-pinned-left-cols-container .ag-row[row-index="0"]').first();
//     await row.waitFor({ state: 'visible', timeout: 8_000 });
//     await row.hover();
//     await this.page.waitForTimeout(300);
//     await this.firstRowEditButton.waitFor({ state: 'visible', timeout: 6_000 });
//     await this.firstRowEditButton.click();
//     console.log('  ✔ Edit button clicked');
//   }

//   async clickFirstRowCopy(): Promise<void> {
//     await this._verticalScrollToGrid();
//     await this._horizontalScrollToStart();
//     const row = this.page.locator('.ag-pinned-left-cols-container .ag-row[row-index="0"]').first();
//     await row.waitFor({ state: 'visible', timeout: 8_000 });
//     await row.hover();
//     await this.page.waitForTimeout(300);
//     await this.firstRowCopyButton.waitFor({ state: 'visible', timeout: 6_000 });
//     await this.firstRowCopyButton.click();
//     console.log('  ✔ Copy button clicked');
//   }

//   // ═══════════════════════════════════════════════════════════════════════════
//   // Misc helpers
//   // ═══════════════════════════════════════════════════════════════════════════

//   async getDisplayedRowCount(): Promise<number> {
//     const count = await this.getRowCount();
//     console.log(`Total rows displayed: ${count}`);
//     return count;
//   }

//   async setRecordsPerPage(count: string): Promise<void> {
//     await this._verticalScrollToGrid();
//     await this.recordsCountDropdown.selectOption(count);
//     await this.page.waitForTimeout(2_000);
//   }
   

  
// }






// ------------------------------------------------------------------------------

// import { Page, Locator, expect } from '@playwright/test';

// const COL_ID: Record<string, string> = {
//   'Request Number'                    : '102616',
//   'Vendor'                            : '102617',
//   'PO Created By'                     : '107321',
//   'PO Modified By'                    : '107322',
//   'PO Discount Value'                 : '107323',
//   'Payment Terms'                     : '102618',
//   'Purchase Order #'                  : '100965',
//   'Purchase Order Date'               : '100969',
//   'Delivery Date'                     : '100967',
//   'PO Created Date'                   : '107319',
//   'PO Modified Date'                  : '107320',
//   'Budget'                            : '105195',
//   'PO Status'                         : '102619',
//   'Pending Approver'                  : '102620',
//   'Delivery Location'                 : '100970',
//   'Status'                            : '102621',
//   'PO value (without Tax)'            : '102622',
//   'PO Value (with Tax)'               : '102623',
//   'Balance Value (without Tax)'       : '102624',
//   'Balance Value (with Tax)'          : '102625',
//   'Additional Email Recipients (cc)'  : '104255',
//   'PR Description'                    : '102626',
//   'Save as draft?'                    : '103638',
//   'Bulk upload PO line items'         : '107483',
// };

// // Columns on the LEFT (no horizontal scroll needed)
// const LEFT_SIDE_COLS = new Set([
//   'Request Number',
//   'Vendor',
//   'PO Created By',
//   'PO Modified By',
//   'PO Discount Value',
//   'Payment Terms',
//   'Purchase Order #',
// ]);

// // Columns in the MIDDLE (need moderate scroll to specific column)
// const MIDDLE_COLS = new Set([
//   'Purchase Order Date',
//   'Delivery Date',
//   'PO Created Date',
//   'PO Modified Date',
//   'Budget',
// ]);

// // Columns on the FAR RIGHT (need full scroll to end)
// const RIGHT_SIDE_COLS = new Set([
//   'PO Status',
//   'Pending Approver',
//   'Delivery Location',
//   'Status',
//   'PO value (without Tax)',
//   'PO Value (with Tax)',
//   'Balance Value (without Tax)',
//   'Balance Value (with Tax)',
//   'Additional Email Recipients (cc)',
//   'PR Description',
//   'Save as draft?',
//   'Bulk upload PO line items',
// ]);

// // JS snippet: reads cell text by col-id from the LOWEST row-index row across all containers
// const JS_READ_CELL = `
// (function(colId) {
//   var containers = document.querySelectorAll(
//     '.ag-pinned-left-cols-container, ' +
//     '.ag-center-cols-container, ' +
//     '.ag-pinned-right-cols-container'
//   );
//   var rowMap = {};
//   containers.forEach(function(c) {
//     c.querySelectorAll('.ag-row').forEach(function(row) {
//       var idx = parseInt(row.getAttribute('row-index') || '9999', 10);
//       if (!rowMap[idx]) rowMap[idx] = [];
//       rowMap[idx].push(row);
//     });
//   });
//   var indexes = Object.keys(rowMap)
//     .map(Number)
//     .sort(function(a, b) { return a - b; });
//   for (var i = 0; i < indexes.length; i++) {
//     var rows = rowMap[indexes[i]];
//     for (var j = 0; j < rows.length; j++) {
//       var cell = rows[j].querySelector('[col-id="' + colId + '"].ag-cell');
//       if (cell) return (cell.textContent || '').trim();
//     }
//   }
//   return '__NOT_FOUND__';
// })
// `;

// const GRID_READY_CANDIDATES = [
//   'input[aria-label="Purchase Order # Filter Input"]',
//   'input[aria-label="Request Number Filter Input"]',
//   '.ag-floating-filter-input',
//   '.ag-header-row[aria-rowindex="2"]',
//   '.ag-center-cols-container',
// ];

// export class PurchaseOrderList {
//   readonly page: Page;

//   readonly requestNumberFilter:       Locator;
//   readonly vendorFilter:              Locator;
//   readonly poCreatedByFilter:         Locator;
//   readonly poModifiedByFilter:        Locator;
//   readonly poDiscountFilter:          Locator;
//   readonly paymentTermsFilter:        Locator;
//   readonly purchaseOrderNumberFilter: Locator;
//   readonly purchaseOrderDateFilter:   Locator;

//   readonly firstRowEditButton:     Locator;
//   readonly firstRowViewButton:     Locator;
//   readonly firstRowCopyButton:     Locator;
//   readonly firstRowEllipsisButton: Locator;
//   readonly firstRowCheckbox:       Locator;

//   readonly clearFiltersButton:   Locator;
//   readonly recordsCountDropdown: Locator;

//   constructor(page: Page) {
//     this.page = page;

//     this.requestNumberFilter       = page.locator('input[aria-label="Request Number Filter Input"]');
//     this.vendorFilter              = page.locator('input[aria-label="Vendor Filter Input"]');
//     this.poCreatedByFilter         = page.locator('input[aria-label="PO Created By Filter Input"]');
//     this.poModifiedByFilter        = page.locator('input[aria-label="PO Modified By Filter Input"]');
//     this.poDiscountFilter          = page.locator('input[aria-label="PO Discount Value Filter Input"]');
//     this.paymentTermsFilter        = page.locator('input[aria-label="Payment Terms Filter Input"]');
//     this.purchaseOrderNumberFilter = page.locator('input[aria-label="Purchase Order # Filter Input"]');
//     this.purchaseOrderDateFilter   = page.locator('input[aria-label="Purchase Order Date Filter Input"]');

//     this.firstRowEditButton     = page.locator('a[aria-label="Edit"]').first();
//     this.firstRowViewButton     = page.locator('a[aria-label="View"]').first();
//     this.firstRowCopyButton     = page.locator('a[aria-label="Copy"]').first();
//     this.firstRowEllipsisButton = page.locator('a:has(i.fa-ellipsis-v)').first();
//     this.firstRowCheckbox       = page.locator('.ag-row[row-index="0"] input[type="checkbox"]').first();

//     this.clearFiltersButton   = page.locator('button:has-text("Clear Filters"), a:has-text("Clear Filters")').first();
//     this.recordsCountDropdown = page.locator('.ag-page-size').first();
//   }

//   // ═══════════════════════════════════════════════════════════════════════════
//   // Private scroll / grid helpers
//   // ═══════════════════════════════════════════════════════════════════════════

//   private async _waitForGridReady(timeout = 30_000): Promise<void> {
//     const deadline = Date.now() + timeout;
//     while (Date.now() < deadline) {
//       for (const sel of GRID_READY_CANDIDATES) {
//         try {
//           if (await this.page.locator(sel).count() > 0) {
//             console.log(`  ✔ Grid ready via: "${sel}"`);
//             return;
//           }
//         } catch (_) {}
//       }
//       await this.page.waitForTimeout(300);
//     }
//     throw new Error(`PO Grid not ready within ${timeout} ms`);
//   }

//   private async _verticalScrollToGrid(): Promise<void> {
//     await this.page.evaluate((candidates: string[]) => {
//       for (const sel of candidates) {
//         const el = document.querySelector(sel);
//         if (el) {
//           el.scrollIntoView({ behavior: 'instant', block: 'center' });
//           return;
//         }
//       }
//       window.scrollTo(0, document.body.scrollHeight);
//     }, GRID_READY_CANDIDATES);
//     await this.page.waitForTimeout(500);
//   }

//   private async _horizontalScrollToStart(): Promise<void> {
//     await this.page.evaluate(() => {
//       [
//         '.ag-body-horizontal-scroll-viewport',
//         '.ag-header-viewport',
//         '.ag-center-cols-viewport',
//       ].forEach(sel =>
//         document.querySelectorAll(sel).forEach((el: any) => { el.scrollLeft = 0; })
//       );
//     });
//     await this.page.waitForTimeout(400);
//   }

//   private async _horizontalScrollToEnd(): Promise<void> {
//     await this.page.evaluate(() => {
//       document.querySelectorAll('.ag-body-horizontal-scroll-viewport')
//         .forEach((el: any) => {
//           el.scrollLeft = el.scrollWidth;
//           el.dispatchEvent(new Event('scroll'));
//         });
//       ['.ag-header-viewport', '.ag-center-cols-viewport']
//         .forEach(sel =>
//           document.querySelectorAll(sel).forEach((el: any) => { el.scrollLeft = el.scrollWidth; })
//         );
//     });
//     await this.page.waitForTimeout(400);
//   }

//   /**
//    * Scrolls AG Grid horizontally so the named column header is in view.
//    * This is the KEY method for MIDDLE columns — it scrolls to EXACTLY that
//    * column's offset, not to the far end (which would unload left/middle cells).
//    */
//   private async _horizontalScrollToColumn(columnName: string): Promise<void> {
//     await this.page.evaluate((colName: string) => {
//       const gridDiv = document.querySelector('.ag-root-wrapper');
//       if (!gridDiv) return;

//       // Find the header cell by col-id attribute first (more reliable than text match)
//       const allHeaders = gridDiv.querySelectorAll('.ag-header-cell[col-id]');
//       let headerCell: Element | undefined;

//       // Try col-id match via COL_ID lookup embedded approach: find by header text
//       headerCell = Array.from(allHeaders).find((el: any) =>
//         el.innerText?.trim().includes(colName)
//       );

//       if (headerCell) {
//         const bodyViewport =
//           gridDiv.querySelector('.ag-body-horizontal-scroll-viewport') ||
//           gridDiv.querySelector('.ag-center-cols-viewport');

//         if (bodyViewport) {
//           const cellLeft = (headerCell as HTMLElement).offsetLeft;
//           // Scroll to put the column near the left edge (with 100px padding)
//           (bodyViewport as any).scrollLeft = Math.max(0, cellLeft - 100);
//           bodyViewport.dispatchEvent(new Event('scroll'));
//         }

//         // Also sync header viewport
//         const headerViewport = gridDiv.querySelector('.ag-header-viewport');
//         if (headerViewport) {
//           const bodyViewport2 =
//             gridDiv.querySelector('.ag-body-horizontal-scroll-viewport') ||
//             gridDiv.querySelector('.ag-center-cols-viewport');
//           if (bodyViewport2) {
//             (headerViewport as any).scrollLeft = (bodyViewport2 as any).scrollLeft;
//           }
//         }
//       }
//     }, columnName);
//     await this.page.waitForTimeout(600);
//   }

//   private async _waitForLoadingOverlay(): Promise<void> {
//     try {
//       const overlay = this.page.locator('.ag-overlay-loading-wrapper, .ag-overlay-loading-center').first();
//       await overlay.waitFor({ state: 'visible', timeout: 2_000 }).catch(() => {
//         console.log('    ℹ No loading overlay appeared');
//       });
//       await overlay.waitFor({ state: 'hidden', timeout: 15_000 }).catch(() => {
//         console.log('    ℹ Loading overlay wait timeout');
//       });
//     } catch (_) {}
//   }

//   // ═══════════════════════════════════════════════════════════════════════════
//   // Cell reading — FIX: each column scrolls to its own correct position
//   // ═══════════════════════════════════════════════════════════════════════════

//   /**
//    * Reads cell text for the first row of the given column.
//    *
//    * FIX vs original:
//    * ─────────────────
//    * The original code classified Purchase Order Date / Delivery Date etc. as
//    * MIDDLE_COLS but getFirstRowAllData() still called _horizontalScrollToEnd()
//    * before reading them — which caused AG Grid's virtual scroll to unload those
//    * cells from the DOM entirely.
//    *
//    * Now: every column scroll is determined by its Set membership, and
//    * _horizontalScrollToColumn() is called for MIDDLE_COLS so the grid scrolls
//    * to exactly that column's offset (not to the far right end).
//    */
//   // async getFirstRowCellText(columnName: string): Promise<string> {
//   //   const colId = COL_ID[columnName];
//   //   if (!colId) {
//   //     throw new Error(
//   //       `getFirstRowCellText: unknown column "${columnName}". ` +
//   //       `Known: ${Object.keys(COL_ID).join(', ')}`
//   //     );
//   //   }

//   //   // 1. Grid must be in viewport
//   //   await this._verticalScrollToGrid();

//   //   // 2. Check rows exist
//   //   const rowCount = await this.getRowCount();
//   //   if (rowCount === 0) {
//   //     throw new Error(
//   //       `Cannot read cell text — grid has 0 rows. Column: "${columnName}".`
//   //     );
//   //   }

//   //   // 3. Scroll to the correct horizontal position for this column
//   //   //    CRITICAL: MIDDLE_COLS must use _horizontalScrollToColumn, NOT _horizontalScrollToEnd
//   //   if (RIGHT_SIDE_COLS.has(columnName)) {
//   //     await this._horizontalScrollToEnd();
//   //   } else if (MIDDLE_COLS.has(columnName)) {
//   //     // Scroll to start first to reset, then scroll to the specific column
//   //     await this._horizontalScrollToStart();
//   //     await this._horizontalScrollToColumn(columnName);
//   //   } else {
//   //     // LEFT_SIDE_COLS
//   //     await this._horizontalScrollToStart();
//   //   }

//   //   // Give AG Grid time to render virtualised cells after scroll
//   //   await this.page.waitForTimeout(800);

//   //   // 4. Wait for the cell to appear in DOM
//   //   try {
//   //     await this.page.waitForFunction(
//   //       (id: string) => {
//   //         const containers = document.querySelectorAll(
//   //           '.ag-pinned-left-cols-container, ' +
//   //           '.ag-center-cols-container, ' +
//   //           '.ag-pinned-right-cols-container'
//   //         );
//   //         for (const c of containers) {
//   //           if (c.querySelector(`[col-id="${id}"].ag-cell`)) return true;
//   //         }
//   //         return false;
//   //       },
//   //       colId,
//   //       { timeout: 15_000, polling: 300 }
//   //     );
//   //   } catch (timeoutError) {
//   //     console.error(`  ✘ Timeout waiting for cell: col-id="${colId}" (${columnName})`);

//   //     const allColIds = await this.page.evaluate(() => {
//   //       const cells = document.querySelectorAll('.ag-cell[col-id]');
//   //       const ids = new Set<string>();
//   //       cells.forEach(cell => {
//   //         const id = cell.getAttribute('col-id');
//   //         if (id) ids.add(id);
//   //       });
//   //       return Array.from(ids).sort();
//   //     });
//   //     console.error(`  ℹ Available col-ids in DOM: [${allColIds.join(', ')}]`);
//   //     console.error(`  ℹ Looking for col-id: "${colId}" | Column: "${columnName}"`);
//   //     console.error(`  ℹ Grid has ${rowCount} row(s)`);

//   //     // Check if header exists (confirms column is part of the grid)
//   //     const headerExists = await this.page.evaluate((id: string) => {
//   //       return document.querySelector(`.ag-header-cell[col-id="${id}"]`) !== null;
//   //     }, colId);
//   //     console.error(`  ℹ Column header exists in DOM: ${headerExists}`);

//   //     // Final retry: scroll directly to the column one more time
//   //     console.log(`  🔄 Final retry: scrolling directly to "${columnName}"...`);
//   //     await this._horizontalScrollToStart();
//   //     await this.page.waitForTimeout(500);
//   //     await this._horizontalScrollToColumn(columnName);
//   //     await this.page.waitForTimeout(1_500);

//   //     const cellExistsNow = await this.page.evaluate((id: string) => {
//   //       const containers = document.querySelectorAll(
//   //         '.ag-pinned-left-cols-container, .ag-center-cols-container, .ag-pinned-right-cols-container'
//   //       );
//   //       for (const c of containers) {
//   //         if (c.querySelector(`[col-id="${id}"].ag-cell`)) return true;
//   //       }
//   //       return false;
//   //     }, colId);

//   //     if (!cellExistsNow) {
//   //       throw new Error(
//   //         `Cell col-id="${colId}" (${columnName}) not found after scroll + retry.\n` +
//   //         `Available col-ids: [${allColIds.slice(0, 15).join(', ')}${allColIds.length > 15 ? '...' : ''}]`
//   //       );
//   //     }
//   //   }

//   //   // 5. Read cell value via JS (no visibility constraint)
//   //   const text = await this.page.evaluate(
//   //     ([fnStr, id]: [string, string]) => {
//   //       const fn = eval(fnStr); // eslint-disable-line no-eval
//   //       return fn(id);
//   //     },
//   //     [JS_READ_CELL, colId] as [string, string]
//   //   );

//   //   if (text === '__NOT_FOUND__') {
//   //     throw new Error(
//   //       `Cell col-id="${colId}" (${columnName}) found in DOM but text extraction failed.`
//   //     );
//   //   }

//   //   console.log(`    [${columnName}]: "${text}"`);
//   //   return text;
//   // }

//   // ═══════════════════════════════════════════════════════════════════════════
//   // Filter helpers
//   // ═══════════════════════════════════════════════════════════════════════════


//   async getFirstRowCellText(columnName: string): Promise<string> {
//   const colId: string | undefined = COL_ID[columnName];
//   const scrollPos: 'left' | 'right' = COL_SCROLL[columnName] ?? 'left';

//   if (!colId) {
//     throw new Error(`Unknown column: "${columnName}"`);
//   }

//   await this._verticalScrollToGrid();

//   if (scrollPos === 'right') {
//     await this._horizontalScrollToEnd();
//   } else {
//     await this._horizontalScrollToStart();
//   }

//   await this.page.waitForFunction(
//     (id: string) => {
//       const containers = document.querySelectorAll(
//         '.ag-pinned-left-cols-container, ' +
//         '.ag-center-cols-container, ' +
//         '.ag-pinned-right-cols-container'
//       );

//       for (const c of containers) {
//         if (c.querySelector(`[col-id="${id}"].ag-cell`)) return true;
//       }
//       return false;
//     },
//     colId,
//     { timeout: 10_000, polling: 200 }
//   );

//   const text = await this.page.evaluate((id) => {
//   const containers = document.querySelectorAll(
//     '.ag-pinned-left-cols-container, .ag-center-cols-container, .ag-pinned-right-cols-container'
//   );

//   for (const c of containers) {
//     const cell = c.querySelector(`[col-id="${id}"].ag-cell`);
//     if (cell) return cell.textContent?.trim() || '';
//   }

//   return '__NOT_FOUND__';
// }, colId);

//   if (text === '__NOT_FOUND__') {
//     throw new Error(`Cell col-id="${colId}" (${columnName}) not found`);
//   }

//   return text;
// }
  
// async applyFilter(columnName: string, value: string): Promise<void> {
//     if (RIGHT_SIDE_COLS.has(columnName)) {
//       await this._verticalScrollToGrid();
//       await this._horizontalScrollToColumn(columnName);
//       await this.page.waitForTimeout(800);
//       await this.page.evaluate((colName: string) => {
//         const inputs = [...document.querySelectorAll('input[aria-label]')] as HTMLInputElement[];
//         const target = inputs.find(el => el.getAttribute('aria-label')?.includes(colName));
//         if (target) target.scrollIntoView({ inline: 'center', block: 'center' });
//       }, columnName);
//       await this.page.waitForTimeout(300);
//     } else {
//       await this._verticalScrollToGrid();
//     }

//     const input = this.page.locator(`input[aria-label="${columnName} Filter Input"]`).first();
//     try {
//       await input.waitFor({ state: 'visible', timeout: 5_000 });
//     } catch {
//       if (RIGHT_SIDE_COLS.has(columnName)) {
//         await this._horizontalScrollToColumn(columnName);
//         await this.page.waitForTimeout(1_000);
//       }
//       await input.waitFor({ state: 'visible', timeout: 15_000 });
//     }

//     await input.click({ force: true });
//     await input.fill('');
//     await input.fill(value);
//     await input.press('Enter');

//     await this._waitForLoadingOverlay();
//     await this.page.waitForTimeout(1_500);
//     await this._verticalScrollToGrid();
//   }

//   async filterByRequestNumber(value: string): Promise<void> {
//     await this.applyFilter('Request Number', value);
//   }

//   async filterByVendor(value: string): Promise<void> {
//     await this.applyFilter('Vendor', value);
//   }

//   async filterByPOCreatedBy(value: string): Promise<void> {
//     await this.applyFilter('PO Created By', value);
//   }

//   async filterByPurchaseOrderNumber(poNumber: string): Promise<void> {
//     console.log(`🔍 Filtering by Purchase Order #: ${poNumber}`);
//     await this.applyFilter('Purchase Order #', poNumber);
//     await this.waitForSingleRow(20_000);
//     console.log(`  ✅ Filter applied and single row confirmed`);
//   }

//   async clearAllFilters(): Promise<void> {
//     await this._verticalScrollToGrid();
//     try {
//       if (await this.clearFiltersButton.count() > 0) {
//         await this.clearFiltersButton.click();
//         await this.page.waitForTimeout(2_000);
//         return;
//       }
//     } catch (_) {}
//     const inputs = this.page.locator('.ag-floating-filter-input input');
//     const n = await inputs.count();
//     for (let i = 0; i < n; i++) await inputs.nth(i).fill('');
//     await this.page.waitForTimeout(2_000);
//   }

//   // ═══════════════════════════════════════════════════════════════════════════
//   // Row-count helpers
//   // ═══════════════════════════════════════════════════════════════════════════

//   async getRowCount(): Promise<number> {
//     await this._verticalScrollToGrid();
//     return await this.page.evaluate(() => {
//       const seen = new Set<string>();
//       document.querySelectorAll(
//         '.ag-pinned-left-cols-container .ag-row, .ag-center-cols-container .ag-row'
//       ).forEach(row => {
//         const idx = row.getAttribute('row-index');
//         if (idx !== null) seen.add(idx);
//       });
//       return seen.size;
//     });
//   }

//   async waitForSingleRow(timeout = 15_000): Promise<void> {
//     const deadline = Date.now() + timeout;
//     while (Date.now() < deadline) {
//       const count = await this.getRowCount();
//       if (count === 1) {
//         console.log('  ✔ Single row confirmed in grid');
//         return;
//       }
//       await this.page.waitForTimeout(400);
//     }
//     const final = await this.getRowCount();
//     if (final !== 1) {
//       throw new Error(
//         `Expected exactly 1 row after filter but found ${final} rows within ${timeout} ms`
//       );
//     }
//   }

//   // ═══════════════════════════════════════════════════════════════════════════
//   // waitForGridToLoad
//   // ═══════════════════════════════════════════════════════════════════════════

//   async waitForGridToLoad(): Promise<void> {
//     console.log('⏳ Waiting for Purchase Order grid to load...');

//     await this.page.waitForLoadState('networkidle', { timeout: 30_000 }).catch(() => {
//       console.log('  ⚠ Network not fully idle, continuing...');
//     });

//     await this._waitForGridReady(30_000);
//     await this._verticalScrollToGrid();
//     await this._horizontalScrollToStart();
//     await this._waitForLoadingOverlay();

//     const maxWaitTime = 30_000;
//     const startTime   = Date.now();
//     let hasData       = false;

//     while (Date.now() - startTime < maxWaitTime) {
//       const rowCount = await this.getRowCount();
//       if (rowCount > 0) {
//         hasData = true;
//         console.log(`  ✔ Grid has data – ${rowCount} rows rendered`);
//         break;
//       }
//       const noRows = await this.page
//         .locator('.ag-overlay-no-rows-wrapper, text="No Rows To Show"')
//         .count();
//       if (noRows > 0) {
//         console.log('  ℹ Grid loaded but empty ("No Rows To Show")');
//         throw new Error('Purchase Order grid is empty – no data available');
//       }
//       await this.page.waitForTimeout(500);
//     }

//     if (!hasData) {
//       throw new Error('Purchase Order grid failed to load data within 30 seconds');
//     }

//     await this.page.waitForFunction(
//       (colId: string) => {
//         const containers = document.querySelectorAll(
//           '.ag-pinned-left-cols-container, .ag-center-cols-container, .ag-pinned-right-cols-container'
//         );
//         for (const c of containers) {
//           if (c.querySelector(`[col-id="${colId}"].ag-cell`)) return true;
//         }
//         return false;
//       },
//       COL_ID['Request Number'],
//       { timeout: 10_000, polling: 200 }
//     );

//     console.log('✅ Grid fully loaded and first row cell present in DOM');
//     await this._verticalScrollToGrid();
//     await this.page.waitForTimeout(500);
//   }

//   // ═══════════════════════════════════════════════════════════════════════════
//   // Data retrieval
//   // ═══════════════════════════════════════════════════════════════════════════

//   async getFirstRowRequestNumber():       Promise<string> { return this.getFirstRowCellText('Request Number'); }
//   async getFirstRowVendor():              Promise<string> { return this.getFirstRowCellText('Vendor'); }
//   async getFirstRowPOCreatedBy():         Promise<string> { return this.getFirstRowCellText('PO Created By'); }
//   async getFirstRowPOModifiedBy():        Promise<string> { return this.getFirstRowCellText('PO Modified By'); }
//   async getFirstRowPODiscount():          Promise<string> { return this.getFirstRowCellText('PO Discount Value'); }
//   async getFirstRowPaymentTerms():        Promise<string> { return this.getFirstRowCellText('Payment Terms'); }
//   async getFirstRowPurchaseOrderNumber(): Promise<string> { return this.getFirstRowCellText('Purchase Order #'); }
//   async getFirstRowPurchaseOrderDate():   Promise<string> { return this.getFirstRowCellText('Purchase Order Date'); }
//   async getFirstRowDeliveryDate():        Promise<string> { return this.getFirstRowCellText('Delivery Date'); }
//   async getFirstRowPOCreatedDate():       Promise<string> { return this.getFirstRowCellText('PO Created Date'); }
//   async getFirstRowPOModifiedDate():      Promise<string> { return this.getFirstRowCellText('PO Modified Date'); }
//   async getFirstRowBudget():              Promise<string> { return this.getFirstRowCellText('Budget'); }

//   /**
//    * Reads ALL columns from the first row.
//    *
//    * FIX: Previously this method batched MIDDLE_COLS under a single
//    * _horizontalScrollToEnd() call, which unloaded them from AG Grid's virtual
//    * DOM. Now each column is read via getFirstRowCellText() which handles its
//    * own scroll — LEFT cols scroll to start, MIDDLE cols scroll to that specific
//    * column, RIGHT cols scroll to end.
//    */
//   async getFirstRowAllData(): Promise<Record<string, string>> {
//     console.log('📋 Reading all columns from first row...');

//     // All columns in display order — getFirstRowCellText handles scroll per column
//     const allColumns = [
//       // Left columns
//       'Request Number',
//       'Vendor',
//       'PO Created By',
//       'PO Modified By',
//       'PO Discount Value',
//       'Payment Terms',
//       'Purchase Order #',
//       // Middle columns (each will scroll to its own position)
//       'Purchase Order Date',
//       'Delivery Date',
//       'PO Created Date',
//       'PO Modified Date',
//       'Budget',
//     ];

//     const result: Record<string, string> = {};

//     for (const col of allColumns) {
//       result[col] = await this.getFirstRowCellText(col);
//     }

//     console.log('  ✅ Full first-row data:');
//     console.table(result);
//     return result;
//   }

//   // ═══════════════════════════════════════════════════════════════════════════
//   // Main verification method
//   // ═══════════════════════════════════════════════════════════════════════════

//   async filterByPONumberAndVerifyRow(
//     poNumber: string,
//     expectedValues: Record<string, string> = {}
//   ): Promise<Record<string, string>> {

//     console.log(`▶ filterByPONumberAndVerifyRow: "${poNumber}"`);
//     await this.filterByPurchaseOrderNumber(poNumber);

//     const rowData = await this.getFirstRowAllData();

//     if (Object.keys(expectedValues).length > 0) {
//       const mismatches: string[] = [];
//       for (const [col, expected] of Object.entries(expectedValues)) {
//         const actual = rowData[col] ?? '';
//         if (!actual.includes(expected)) {
//           mismatches.push(
//             `  Column "${col}":\n` +
//             `    Expected to contain : "${expected}"\n` +
//             `    Actual              : "${actual}"`
//           );
//         } else {
//           console.log(`  ✔ ${col}: "${actual}" ⊇ "${expected}"`);
//         }
//       }
//       if (mismatches.length > 0) {
//         throw new Error(
//           `Row verification FAILED for PO "${poNumber}":\n` +
//           mismatches.join('\n')
//         );
//       }
//     }

//     console.log(`✅ filterByPONumberAndVerifyRow complete for "${poNumber}"`);
//     return rowData;
//   }

//   // ═══════════════════════════════════════════════════════════════════════════
//   // Verification helpers
//   // ═══════════════════════════════════════════════════════════════════════════

//   async verifyFirstRowHasData(expectedPONumber?: string): Promise<void> {
//     const data = await this.getFirstRowAllData();
//     expect(data['Request Number']).toBeTruthy();
//     expect(data['Vendor']).toBeTruthy();
//     expect(data['PO Created By']).toBeTruthy();
//     expect(data['Purchase Order #']).toBeTruthy();
//     if (expectedPONumber) {
//       expect(data['Purchase Order #']).toContain(expectedPONumber);
//       console.log(`  ✔ PO # matches: ${expectedPONumber}`);
//     }
//     console.log('  ✅ All key columns have data');
//   }

//   async verifyRequestNumber(expected: string): Promise<void> {
//     expect(await this.getFirstRowRequestNumber()).toContain(expected);
//   }

//   async verifyVendor(expected: string): Promise<void> {
//     expect(await this.getFirstRowVendor()).toContain(expected);
//   }

//   async verifyPurchaseOrderNumber(expected: string): Promise<void> {
//     expect(await this.getFirstRowPurchaseOrderNumber()).toContain(expected);
//   }

//   async verifyPOCreatedBy(expected: string): Promise<void> {
//     expect(await this.getFirstRowPOCreatedBy()).toContain(expected);
//   }

//   // ═══════════════════════════════════════════════════════════════════════════
//   // Action button helpers
//   // ═══════════════════════════════════════════════════════════════════════════

//   async clickFirstRowView(): Promise<void> {
//     await this._verticalScrollToGrid();
//     await this._horizontalScrollToStart();
//     const row = this.page.locator('.ag-pinned-left-cols-container .ag-row[row-index="0"]').first();
//     await row.waitFor({ state: 'visible', timeout: 8_000 });
//     await row.hover();
//     await this.page.waitForTimeout(300);
//     await this.firstRowViewButton.waitFor({ state: 'visible', timeout: 6_000 });
//     await this.firstRowViewButton.click();
//     console.log('  ✔ View button clicked');
//   }

//   async clickFirstRowEdit(): Promise<void> {
//     await this._verticalScrollToGrid();
//     await this._horizontalScrollToStart();
//     const row = this.page.locator('.ag-pinned-left-cols-container .ag-row[row-index="0"]').first();
//     await row.waitFor({ state: 'visible', timeout: 8_000 });
//     await row.hover();
//     await this.page.waitForTimeout(300);
//     await this.firstRowEditButton.waitFor({ state: 'visible', timeout: 6_000 });
//     await this.firstRowEditButton.click();
//     console.log('  ✔ Edit button clicked');
//   }

//   async clickFirstRowCopy(): Promise<void> {
//     await this._verticalScrollToGrid();
//     await this._horizontalScrollToStart();
//     const row = this.page.locator('.ag-pinned-left-cols-container .ag-row[row-index="0"]').first();
//     await row.waitFor({ state: 'visible', timeout: 8_000 });
//     await row.hover();
//     await this.page.waitForTimeout(300);
//     await this.firstRowCopyButton.waitFor({ state: 'visible', timeout: 6_000 });
//     await this.firstRowCopyButton.click();
//     console.log('  ✔ Copy button clicked');
//   }

//   // ═══════════════════════════════════════════════════════════════════════════
//   // Misc helpers
//   // ═══════════════════════════════════════════════════════════════════════════

//   async getDisplayedRowCount(): Promise<number> {
//     const count = await this.getRowCount();
//     console.log(`Total rows displayed: ${count}`);
//     return count;
//   }

//   async setRecordsPerPage(count: string): Promise<void> {
//     await this._verticalScrollToGrid();
//     await this.recordsCountDropdown.selectOption(count);
//     await this.page.waitForTimeout(2_000);
//   }
// }



// ---------First -----------------------------------

// import { Page, Locator, expect } from '@playwright/test';
// import { getDateWithOffset } from '../../utils/dateUtils';


// /**
//  * PurchaseRequisitionPage
//  * -----------------------
//  * Handles PR creation form
//  */
// export class PurchaseOrderListPage {
//   readonly page: Page;

//   readonly purchaseOrderNumberFilter: Locator;
//   readonly statusFilterFirstRow: Locator;
//   readonly equipmentNameFilterInput: Locator;
//   readonly ellipsisButton: Locator;
//   readonly checkInCheckOutButton: Locator;
  
  
  
  
//   // Class-level variable to hold the generated description 
//   //private uniqueDesc: string = ''; 
//   //private uniqueDesc: string = 'auto_1771511286025'; 


//   constructor(page: Page) {
//     this.page = page;

//     this.purchaseOrderNumberFilter = page.locator('xpath=(//span[text()="Purchase Order #"]/following::div[@aria-colindex="3"])[2]');
//     this.statusFilterFirstRow = page.locator('xpath=(//span[text()="Status"]/following::div[@aria-colindex="11"])[3]/div/span');
//     this.equipmentNameFilterInput = page.locator('xpath=//input[@aria-label="Equipment Name Filter Input"]');
//     this.ellipsisButton = page.locator('xpath=(//a[@class="edit btn m-0 px-2"])[1]');
//     this.checkInCheckOutButton = page.locator('xpath=(//a[@aria-label="Check-in/Check-out"])[1]');

//     // 100965
    

//   }




//   /**
//    * Enter Equipment Name
//    */
//   async enterpurchaseOrderNumber(purchaseOrder: string): Promise<void> {
//     await this.purchaseOrderNumberFilter.fill(purchaseOrder);
//     this.page.waitForTimeout(5000); // Wait for filter to apply
//   }


//    async scrollToStatusFilter(): Promise<void> { 
//     await this.page.waitForTimeout(10000); // Wait for grid to load
//     await this.purchaseOrderNumberFilter.click();
//     let attempts = 0; const maxAttempts = 20; 
//     while (!(await this.statusFilterFirstRow.isVisible())) { 
//       await this.page.keyboard.press('ArrowRight'); 
//       await this.page.waitForTimeout(500); 
//       attempts++; 
//     } 
//     if (await this.statusFilterFirstRow.isVisible()) { 
//       await this.statusFilterFirstRow.click(); 
//     } else { 
//       throw new Error('Status filter not found after scrolling with ArrowRight'); 
//     } 
//   }


//   async getStatusFilter(): Promise<string> {
//     const statusFilter = await this.statusFilterFirstRow.innerText();
//     console.log(`Status Filter in Grid: ${statusFilter}`); // Debug log  
//     return statusFilter;
//   }

//   async verifyStatusFilter(expectedStatus: string): Promise<void> {
//     const actualStatus = await this.getStatusFilter();
//     expect(actualStatus).toBe(expectedStatus);
//   }

//   async clickEllipsisButton(): Promise<void> {
//     expect(this.ellipsisButton).toBeVisible();
//     await this.ellipsisButton.click();
//   }

//   async clickCheckInCheckOutButton(): Promise<void> {
//     expect(this.checkInCheckOutButton).toBeVisible();
//     await this.checkInCheckOutButton.click();
//   }

   

  




// }



// -----------------------------framework --------------------------------------
import { Page, Locator } from '@playwright/test';


// ── Column IDs (from inspected HTML) ────────────────────────────────────────
const COL_ID = {
  'Request Number'     : '102616',
  'Vendor'             : '102617',
  'PO Created By'      : '107321',
  'PO Modified By'     : '107322',
  'PO Discount Value'  : '107323',
  'Payment Terms'      : '102618',
  'Purchase Order #'   : '100965',
  'Purchase Order Date': '100969',
  'Delivery Date'      : '100967',
  'PO Created Date'    : '107319',
  'PO Modified Date'   : '107320',
  'Budget'             : '105195',
  'PO Status'          : '100966',
   'Status'           :  '102621',
  // 'Status'             : '100968',
  'Pending Approval' : '102620',
  'Delivery Location' : '100970',
  'PO value (without Tax)' : '102622',
  'PO Value (with tax)' : '102623',
   'Balance Value (without Tax)' : '102624',
   'Balanc Value (with Tax)' : '102625',
   'Additional Email Recipients (cc)' : '104255',
   'PR Description' : '102626',
   'Save As draft ?' : '103638',
   'Bulk upload PO line items' : '103638'

  


} as const;

// postatus = 102619

type ColumnName = keyof typeof COL_ID;

// ── Scroll side hint ─────────────────────────────────────────────────────────
// const COL_SCROLL: Record<string, 'left' | 'right'> = {
//   'Request Number'     : 'left',
//   'Vendor'             : 'left',
//   'PO Created By'      : 'left',
//   'PO Modified By'     : 'left',
//   'PO Discount Value'  : 'left',
//   'Payment Terms'      : 'left',
//   'Purchase Order #'   : 'left',
//   'Purchase Order Date': 'right',
//   'Delivery Date'      : 'right',
//   'PO Created Date'    : 'right',
//   'PO Modified Date'   : 'right',
//   'Budget'             : 'right',
//   'PO Status'          : 'right',
//   'Status'             : 'right',
// };


const COL_SCROLL: Record<string, 'left' | 'right'> = {
  'Request Number'                     : 'left',
  'Vendor'                             : 'left',
  'PO Created By'                      : 'left',
  'PO Modified By'                     : 'left',
  'PO Discount Value'                  : 'left',
  'Payment Terms'                      : 'left',
  'Purchase Order #'                   : 'left',

  'Purchase Order Date'                : 'right',
  'Delivery Date'                      : 'right',
  'PO Created Date'                    : 'right',
  'PO Modified Date'                   : 'right',
  'Budget'                             : 'right',
  'PO Status'                          : 'right',
  'Status'                             : 'right',
  'Pending Approval'                   : 'right',
  'Delivery Location'                  : 'right',
  'PO value (without Tax)'             : 'right',
  'PO Value (with tax)'                : 'right',
  'Balance Value (without Tax)'        : 'right',
  'Balanc Value (with Tax)'            : 'right',
  'Additional Email Recipients (cc)'   : 'right',
  'PR Description'                     : 'right',
  'Save As draft ?'                    : 'right',
  'Bulk upload PO line items'          : 'right'
};

// ── Selectors ────────────────────────────────────────────────────────────────
const SEL = {
  gridReadyCandidates: [
    'input[aria-label="Purchase Order # Filter Input"]',
    '.ag-floating-filter-input',
    '.ag-header-row[aria-rowindex="2"]',
    '.ag-center-cols-container',
  ],
  headerCellText : '.ag-header-row[aria-rowindex="2"] .ag-header-cell-text',
  filterInput    : (col: string) => `input[aria-label="${col} Filter Input"]`,
  // Both class variants AG-Grid uses for its loading spinner
  loadingOverlay : '.ag-overlay-loading-wrapper, .ag-overlay-loading-center',
  pinnedRow      : (idx: string | number) =>
    `.ag-pinned-left-cols-container .ag-row[row-index="${idx}"]`,
  viewBtn        : 'a[aria-label="View"]',
  editBtn        : 'a[aria-label="Edit"]',
  deleteBtn      : 'a[aria-label="Delete"]',
};

// ── JS snippet: read first data-row cell across all AG-Grid containers ───────
const JS_READ_CELL = `
(function(colId) {
  var containers = document.querySelectorAll(
    '.ag-pinned-left-cols-container, ' +
    '.ag-center-cols-container, ' +
    '.ag-pinned-right-cols-container'
  );
  var rowMap = {};
  containers.forEach(function(c) {
    c.querySelectorAll('.ag-row').forEach(function(row) {
      var idx = parseInt(row.getAttribute('row-index') || '9999', 10);
      if (!rowMap[idx]) rowMap[idx] = [];
      rowMap[idx].push(row);
    });
  });
  var indexes = Object.keys(rowMap).map(Number).sort(function(a,b){return a-b;});
  for (var i = 0; i < indexes.length; i++) {
    var rows = rowMap[indexes[i]];
    for (var j = 0; j < rows.length; j++) {
      var cell = rows[j].querySelector('[col-id="' + colId + '"].ag-cell');
      if (cell) return (cell.textContent || '').trim();
    }
  }
  return '__NOT_FOUND__';
})
`;

export class PurchaseOrderListPage {
  readonly page: Page;
 

  constructor(page: Page) {
    this.page  = page;
   
  }

  // ── Navigation ─────────────────────────────────────────────────────────────

  async goto(): Promise<void> {
    await this.page.goto('/PurchaseOrder');
    await this.page.waitForLoadState('networkidle', { timeout: 60_000 });
    await this._waitForGridReady(60_000);
    await this._verticalScrollToGrid();
    await this._horizontalScrollToStart();
  }

  // ── Grid-ready guard ────────────────────────────────────────────────────────

  private async _waitForGridReady(timeout = 60_000): Promise<void> {
    const deadline = Date.now() + timeout;
    while (Date.now() < deadline) {
      for (const sel of SEL.gridReadyCandidates) {
        try {
          if (await this.page.locator(sel).count() > 0) {
            console.log(`  ✔ Grid ready: "${sel}"`);
            return;
          }
        } catch (_) { /* keep trying */ }
      }
      await this.page.waitForTimeout(300);
    }
    throw new Error(`Purchase Order grid not ready within ${timeout} ms`);
  }

  // ── Loading-overlay waiter ───────────────────────────────────────────────────
  /**
   * FIX: data loads in ~40 s.  Old code used a 15 s timeout — too short.
   *
   * Strategy (all steps run sequentially):
   *   1. Allow up to 5 s for the overlay to APPEAR (fast grids may skip it entirely).
   *   2. Wait up to `timeout` ms for the overlay to DISAPPEAR.
   *   3. Wait for networkidle as an additional safety net.
   *   4. Short settle buffer so AG-Grid can render the new rows.
   */
  private async _waitForGridDataLoaded(timeout = 90_000): Promise<void> {
    // Step 1 – wait briefly for overlay to appear
    await this.page.locator(SEL.loadingOverlay).first()
      .waitFor({ state: 'visible', timeout: 5_000 })
      .catch(() => { /* grid responded before overlay showed — fine */ });

    // Step 2 – wait for overlay to vanish (up to 90 s for slow endpoints)
    await this.page.locator(SEL.loadingOverlay).first()
      .waitFor({ state: 'hidden', timeout })
      .catch(() => {
        console.log(
          `  ⚠ Loading overlay still present after ${timeout / 1_000}s — proceeding anyway`
        );
      });

    // Step 3 – additional networkidle safety net
    await this.page.waitForLoadState('networkidle', { timeout: 15_000 })
      .catch(() => { /* other requests may keep network busy — ignore */ });

    // Step 4 – let AG-Grid virtualise and render rows
    await this.page.waitForTimeout(1_000);
    await this._verticalScrollToGrid();
  }

  // ── Scroll helpers ──────────────────────────────────────────────────────────

  private async _verticalScrollToGrid(): Promise<void> {
    await this.page.evaluate((candidates: string[]) => {
      for (const sel of candidates) {
        const el = document.querySelector(sel);
        if (el) {
          (el as HTMLElement).scrollIntoView({ behavior: 'instant', block: 'center' });
          return;
        }
      }
      window.scrollTo(0, document.body.scrollHeight);
    }, SEL.gridReadyCandidates);
    await this.page.waitForTimeout(500);
  }

  private async _horizontalScrollToStart(): Promise<void> {
    await this.page.evaluate(() => {
      [
        '.ag-body-horizontal-scroll-viewport',
        '.ag-header-viewport',
        '.ag-center-cols-viewport',
      ].forEach(sel =>
        document.querySelectorAll(sel).forEach((el: Element) => {
          (el as HTMLElement).scrollLeft = 0;
        })
      );
    });
    await this.page.waitForTimeout(300);
  }

  private async _horizontalScrollToEnd(): Promise<void> {
    await this.page.evaluate(() => {
      document.querySelectorAll('.ag-body-horizontal-scroll-viewport').forEach((el: Element) => {
        const e = el as HTMLElement;
        e.scrollLeft = e.scrollWidth;
        e.dispatchEvent(new Event('scroll'));
      });
      ['.ag-header-viewport', '.ag-center-cols-viewport'].forEach(sel =>
        document.querySelectorAll(sel).forEach((el: Element) => {
          (el as HTMLElement).scrollLeft = (el as HTMLElement).scrollWidth;
        })
      );
    });
    await this.page.waitForTimeout(300);
  }

  async scrollToStart(): Promise<void> { await this._horizontalScrollToStart(); }
  async scrollToEnd():   Promise<void> { await this._horizontalScrollToEnd();   }


  // ── Smart horizontal scroll to bring a specific col-id into view ─────────────
private async _scrollColumnIntoView(colId: string): Promise<void> {
  await this.page.evaluate((id: string) => {
    // Try AG-Grid's column API first (most reliable)
    const gridDiv = document.querySelector('.ag-root') as any;
    if (gridDiv && gridDiv.__agComponent) {
      try {
        const api = gridDiv.__agComponent.gridOptions?.api 
                 || gridDiv.__agComponent.api;
        if (api) {
          api.ensureColumnVisible(id);
          return;
        }
      } catch (_) { /* fall through */ }
    }

    // Fallback: find the header cell and scroll to its offset
    const header = document.querySelector(
      `.ag-header-cell[col-id="${id}"]`
    ) as HTMLElement | null;

    if (header) {
      const headerViewport = document.querySelector(
        '.ag-header-viewport'
      ) as HTMLElement | null;
      const centerViewport = document.querySelector(
        '.ag-center-cols-viewport'
      ) as HTMLElement | null;
      const scrollViewport = document.querySelector(
        '.ag-body-horizontal-scroll-viewport'
      ) as HTMLElement | null;

      // Get the column's left offset relative to the scrollable area
      const colLeft  = header.offsetLeft;
      const colWidth = header.offsetWidth;
      const vpWidth  = headerViewport?.offsetWidth ?? 800;

      // Centre the column in the viewport
      const targetScroll = colLeft - (vpWidth / 2) + (colWidth / 2);
      const clampedScroll = Math.max(0, targetScroll);

      [headerViewport, centerViewport, scrollViewport].forEach(el => {
        if (el) {
          el.scrollLeft = clampedScroll;
          el.dispatchEvent(new Event('scroll'));
        }
      });
      return;
    }

    // Last resort: scroll to centre of total scroll width
    const scrollEl = document.querySelector(
      '.ag-body-horizontal-scroll-viewport'
    ) as HTMLElement | null;
    if (scrollEl) {
      scrollEl.scrollLeft = scrollEl.scrollWidth / 2;
      scrollEl.dispatchEvent(new Event('scroll'));
    }
  }, colId);

  await this.page.waitForTimeout(400);
}

  // ── Filter ──────────────────────────────────────────────────────────────────

  /**
   * Type a value into an AG-Grid floating-filter input and wait for the slow
   * data reload (supports up to 90 s by default).
   *
   * FIX: old code had a 15 s overlay timeout which was too short for 40 s loads.
   */
  // async applyFilter(columnName: string, value: string): Promise<void> {
  //   await this._verticalScrollToGrid();

  //   if ((COL_SCROLL[columnName] ?? 'left') === 'right') {
  //     await this._horizontalScrollToEnd();
  //   } else {
  //     await this._horizontalScrollToStart();
  //   }

  //   const input = this.page.locator(SEL.filterInput(columnName)).first();
  //   await input.waitFor({ state: 'visible', timeout: 15_000 });
  //   await input.click({ force: true });
  //   await input.fill('');
  //   await input.fill(value);
  //   await input.press('Enter');

  //   console.log(`  ℹ Filter "${columnName}" = "${value}" — waiting for grid to reload…`);

  //   // FIX: use the robust waiter that handles slow (40 s+) data loads
  //   await this._waitForGridDataLoaded(90_000);

  //   console.log(`  ✔ Grid reloaded`);
  // }


//   // -----------------------------------------Apply filter -------------
//   async applyFilter(columnName: string, value: string): Promise<void> {
//   await this._verticalScrollToGrid();

//   // Use smart scroll instead of binary left/right
//   const colId = COL_ID[columnName as ColumnName];
//   if (colId) {
//     await this._scrollColumnIntoView(colId);
//   } else {
//     // For columns not in COL_ID (filter inputs), use old hint as fallback
//     (COL_SCROLL[columnName] ?? 'left') === 'right'
//       ? await this._horizontalScrollToEnd()
//       : await this._horizontalScrollToStart();
//   }

//   const input = this.page.locator(SEL.filterInput(columnName)).first();
//   await input.waitFor({ state: 'visible', timeout: 15_000 });
//   await input.click({ force: true });
//   await input.fill('');
//   await input.fill(value);
//   await input.press('Enter');

//   console.log(`  ℹ Filter "${columnName}" = "${value}" — waiting for grid to reload…`);
//   await this._waitForGridDataLoaded(90_000);
//   console.log(`  ✔ Grid reloaded`);
// }

async applyFilter(columnName: string, value: string): Promise<void> {
  await this._verticalScrollToGrid();

  const colId = COL_ID[columnName as ColumnName];
  if (colId) {
    // Sweep to find the filter input's column position
    await this._sweepScrollUntilCellVisible(colId);
  } else {
    // Fallback for columns not in COL_ID map
    (COL_SCROLL[columnName] ?? 'left') === 'right'
      ? await this._horizontalScrollToEnd()
      : await this._horizontalScrollToStart();
  }

  const input = this.page.locator(SEL.filterInput(columnName)).first();
  await input.waitFor({ state: 'visible', timeout: 15_000 });
  await input.click({ force: true });
  await input.fill('');
  await input.fill(value);
  await input.press('Enter');

  console.log(`  ℹ Filter "${columnName}" = "${value}" — waiting for grid to reload…`);
  await this._waitForGridDataLoaded(90_000);
  console.log(`  ✔ Grid reloaded`);
}

  // ── Row count ───────────────────────────────────────────────────────────────
   

  // ------------------------------------
  async getRowCount(): Promise<number> {
    await this._verticalScrollToGrid();
    return this.page.evaluate(() => {
      const seen = new Set<string>();
      document.querySelectorAll(
        '.ag-pinned-left-cols-container .ag-row, .ag-center-cols-container .ag-row'
      ).forEach(row => {
        const idx = row.getAttribute('row-index');
        if (idx !== null) seen.add(idx);
      });
      return seen.size;
    });
  }

  // ── Cell reading ─────────────────────────────────────────────────────────────

  /**
   * Read the first data-row cell for the given column name.
   *
   * ROOT CAUSE OF THE BUG that was fixed here:
   * ─────────────────────────────────────────────
   * The old implementation called `page.waitForFunction()` with a 10 s hard
   * timeout.  Because the grid takes ~40 s to load data after filtering, the
   * cell is simply not in the DOM yet when the timeout fires → TimeoutError.
   *
   * FIX — new strategy (no waitForFunction):
   *   1. Scroll to the correct side so AG-Grid renders the column into the DOM.
   *   2. Call `_pollForCellText()` which loops (every 300 ms) up to 60 s.
   *   3. If still NOT_FOUND, try the opposite scroll direction (centre columns).
   *   4. Only throw after both attempts are exhausted.
   */
  // async getFirstRowCellText(columnName: ColumnName): Promise<string> {
  //   const colId     = COL_ID[columnName];
  //   const scrollPos = COL_SCROLL[columnName] ?? 'left';

  //   // ── Attempt 1: scroll to the configured side ──────────────────────────────
  //   await this._verticalScrollToGrid();
  //   scrollPos === 'right'
  //     ? await this._horizontalScrollToEnd()
  //     : await this._horizontalScrollToStart();

  //   const text = await this._pollForCellText(colId, 60_000);
  //   if (text !== '__NOT_FOUND__') return text;

  //   // ── Attempt 2: try the other scroll direction (column may be centred) ─────
  //   console.log(`  ⚠ "${columnName}" not found on first scroll — retrying opposite direction`);
  //   scrollPos === 'right'
  //     ? await this._horizontalScrollToStart()
  //     : await this._horizontalScrollToEnd();

  //   await this.page.waitForTimeout(500);
  //   const text2 = await this._pollForCellText(colId, 15_000);
  //   if (text2 !== '__NOT_FOUND__') return text2;

  //   throw new Error(
  //     `getFirstRowCellText: col-id="${colId}" (${columnName}) not found in DOM.\n` +
  //     `Both scroll directions tried. Check that the column is visible in the grid.`
  //   );
  // }

//   // -------------Second 

//   async getFirstRowCellText(columnName: ColumnName): Promise<string> {
//   const colId = COL_ID[columnName];

//   await this._verticalScrollToGrid();

//   // ── Attempt 1: smart scroll — bring the exact column into view ────────────
//   await this._scrollColumnIntoView(colId);

//   const text = await this._pollForCellText(colId, 60_000);
//   if (text !== '__NOT_FOUND__') return text;

//   // ── Attempt 2: try scrolling to start ────────────────────────────────────
//   console.log(`  ⚠ "${columnName}" not found after smart scroll — trying scroll start`);
//   await this._horizontalScrollToStart();
//   await this.page.waitForTimeout(500);

//   const text2 = await this._pollForCellText(colId, 15_000);
//   if (text2 !== '__NOT_FOUND__') return text2;

//   // ── Attempt 3: try scrolling to end ──────────────────────────────────────
//   console.log(`  ⚠ "${columnName}" still not found — trying scroll end`);
//   await this._horizontalScrollToEnd();
//   await this.page.waitForTimeout(500);

//   const text3 = await this._pollForCellText(colId, 15_000);
//   if (text3 !== '__NOT_FOUND__') return text3;

//   throw new Error(
//     `getFirstRowCellText: col-id="${colId}" (${columnName}) not found in DOM.\n` +
//     `Smart scroll + both directions tried. Check that the column is visible in the grid.`
//   );
// }


// -----------

/**
 * Scroll horizontally in steps until the target col-id appears in the DOM.
 * AG-Grid virtualizes BOTH header cells and body cells, so we can't read
 * offsetLeft from a header that hasn't been rendered yet.
 *
 * Strategy: sweep the horizontal scroll viewport in ~300px increments,
 * pausing at each position to let AG-Grid render, then check if our cell exists.
 */
private async _sweepScrollUntilCellVisible(colId: string): Promise<boolean> {
  const totalWidth: number = await this.page.evaluate(() => {
    const container = document.querySelector(
      '.ag-body-horizontal-scroll-container'
    ) as HTMLElement | null;
    return container ? container.scrollWidth : 0;
  });

  if (totalWidth === 0) return false;

  const STEP = 250;
  const positions = [0];
  for (let pos = STEP; pos < totalWidth; pos += STEP) positions.push(pos);
  positions.push(totalWidth); // also try full right

  for (const scrollLeft of positions) {
    // Set scroll on all relevant viewports
    await this.page.evaluate((left: number) => {
      [
        '.ag-body-horizontal-scroll-viewport',
        '.ag-header-viewport',
        '.ag-center-cols-viewport',
      ].forEach(sel =>
        document.querySelectorAll(sel).forEach((el: Element) => {
          (el as HTMLElement).scrollLeft = left;
          el.dispatchEvent(new Event('scroll'));
        })
      );
    }, scrollLeft);

    await this.page.waitForTimeout(300); // let AG-Grid virtualise at this position

    const found: boolean = await this.page.evaluate((id: string) => {
      // Check header cell
      if (document.querySelector(`.ag-header-cell[col-id="${id}"]`)) return true;
      // Check body cell across all containers
      const containers = document.querySelectorAll(
        '.ag-pinned-left-cols-container, ' +
        '.ag-center-cols-container, ' +
        '.ag-pinned-right-cols-container'
      );
      for (const c of Array.from(containers)) {
        if (c.querySelector(`[col-id="${id}"].ag-cell`)) return true;
      }
      return false;
    }, colId);

    if (found) {
      console.log(`  ✔ col-id="${colId}" found at scrollLeft=${scrollLeft}`);
      return true;
    }
  }

  return false;
}

/**
 * Updated getFirstRowCellText — uses sweep scroll instead of binary left/right.
 */
async getFirstRowCellText(columnName: ColumnName): Promise<string> {
  const colId = COL_ID[columnName];

  await this._verticalScrollToGrid();

  // ── Phase 1: sweep scroll positions until the column appears in DOM ───────
  console.log(`  ▶ Locating col-id="${colId}" (${columnName}) via sweep scroll…`);
  const found = await this._sweepScrollUntilCellVisible(colId);

  if (!found) {
    throw new Error(
      `getFirstRowCellText: col-id="${colId}" (${columnName}) — ` +
      `column not found at ANY scroll position. ` +
      `Verify the column is enabled/visible in the grid view.`
    );
  }

  // ── Phase 2: now the column IS in DOM — poll for the cell text ───────────
  const text = await this._pollForCellText(colId, 30_000);
  if (text !== '__NOT_FOUND__') return text;

  throw new Error(
    `getFirstRowCellText: col-id="${colId}" (${columnName}) — ` +
    `header found in DOM but cell text still empty after 30s. ` +
    `Check that rows are loaded.`
  );
}
  /**
   * Internal polling loop — evaluates JS_READ_CELL every 300 ms until the cell
   * text is found OR the timeout elapses.
   *
   * Returns '__NOT_FOUND__' on timeout (does NOT throw) so the caller can decide.
   *
   * FIX: replaces `page.waitForFunction(..., { timeout: 10_000 })` which was
   * the direct cause of the TimeoutError when data takes ~40 s to load.
   */
  private async _pollForCellText(colId: string, timeout: number): Promise<string> {
    const deadline = Date.now() + timeout;

    while (Date.now() < deadline) {
      const text: string = await this.page.evaluate(
        ([fnStr, id]: [string, string]) => {
          // eslint-disable-next-line no-eval
          const fn = eval(fnStr) as (id: string) => string;
          return fn(id);
        },
        [JS_READ_CELL, colId] as [string, string]
      );

      if (text !== '__NOT_FOUND__') return text;

      await this.page.waitForTimeout(300);
    }

    return '__NOT_FOUND__';
  }

  /**
   * Read multiple columns at once, handling left/right scrolling automatically.
   */
  async getFirstRowData(
    leftColumns:  ColumnName[] = [],
    rightColumns: ColumnName[] = []
  ): Promise<Record<string, string>> {
    const result: Record<string, string> = {};

    await this._verticalScrollToGrid();
    await this._horizontalScrollToStart();
    for (const col of leftColumns) {
      result[col] = await this.getFirstRowCellText(col);
    }

    if (rightColumns.length) {
      await this._verticalScrollToGrid();
      await this._horizontalScrollToEnd();
      for (const col of rightColumns) {
        result[col] = await this.getFirstRowCellText(col);
      }
    }

    return result;
  }

  // ── Row-action helpers ───────────────────────────────────────────────────────

  private async _findAndHoverRow(poNumber: string): Promise<Locator> {
    await this.applyFilter('Purchase Order #', poNumber);

    const rowCount = await this.getRowCount();
    if (rowCount === 0) {
      throw new Error(`No rows found for Purchase Order # = "${poNumber}"`);
    }

    await this._verticalScrollToGrid();
    await this._horizontalScrollToStart();

    const matchedRowIndex: string | null = await this.page.evaluate(
      ([poNum, colId]: [string, string]) => {
        const containers = document.querySelectorAll(
          '.ag-pinned-left-cols-container, ' +
          '.ag-center-cols-container, ' +
          '.ag-pinned-right-cols-container'
        );
        const rowMap: Record<string, Element[]> = {};
        containers.forEach(c => {
          c.querySelectorAll('.ag-row').forEach(row => {
            const idx = row.getAttribute('row-index');
            if (idx !== null) {
              if (!rowMap[idx]) rowMap[idx] = [];
              rowMap[idx].push(row);
            }
          });
        });
        for (const idx of Object.keys(rowMap).sort((a, b) => +a - +b)) {
          for (const row of rowMap[idx]) {
            const cell = row.querySelector(`[col-id="${colId}"].ag-cell`);
            if (cell && (cell.textContent ?? '').trim() === poNum) return idx;
          }
        }
        return null;
      },
      [poNumber, COL_ID['Purchase Order #']] as [string, string]
    );

    if (matchedRowIndex === null) {
      throw new Error(`Row with Purchase Order # "${poNumber}" not found in grid`);
    }

    const pinnedRow = this.page.locator(SEL.pinnedRow(matchedRowIndex)).first();
    await pinnedRow.waitFor({ state: 'visible', timeout: 8_000 });
    await pinnedRow.hover();
    await this.page.waitForTimeout(400);

    return pinnedRow;
  }

  async findRowAndClickView(poNumber: string): Promise<void> {
    const pinnedRow = await this._findAndHoverRow(poNumber);
    const viewBtn   = pinnedRow.locator(SEL.viewBtn);
    await viewBtn.waitFor({ state: 'visible', timeout: 8_000 });
    await viewBtn.click();
  }

  async findRowAndClickEdit(poNumber: string): Promise<void> {
    const pinnedRow = await this._findAndHoverRow(poNumber);
    const editBtn   = pinnedRow.locator(SEL.editBtn);
    await editBtn.waitFor({ state: 'visible', timeout: 8_000 });
    await editBtn.click();
  }

  async findRowAndClickDelete(poNumber: string): Promise<void> {
    const pinnedRow = await this._findAndHoverRow(poNumber);
    const deleteBtn = pinnedRow.locator(SEL.deleteBtn);
    await deleteBtn.waitFor({ state: 'visible', timeout: 8_000 });
    await deleteBtn.click();
  }

  // ── Modal helpers ────────────────────────────────────────────────────────────

  async waitForViewModal(): Promise<Locator> {
    const modal = this.page
      .locator('[role="dialog"]')
      .filter({ hasText: 'Purchase Order' })
      .first();
    await modal.waitFor({ state: 'visible', timeout: 15_000 });
    return modal;
  }

  // ── Grid data assertions ─────────────────────────────────────────────────────

  /**
   * One-shot helper: filter by PO # then assert all expected column values.
   *
   * Example:
   *   await poPage.filterAndVerifyRow('AUTO1778353907206', {
   *     'Vendor'        : 'Vendor -test-01',
   *     'PO Created By' : 'ChhayaSengar',
   *     'PO Status'     : 'Pending',
   *   });
   */
  async filterAndVerifyRow(
    poNumber: string,
    expected: Partial<Record<ColumnName, string>>
  ): Promise<void> {
    await this.applyFilter('Purchase Order #', poNumber);

    const rowCount = await this.getRowCount();
    if (rowCount === 0) {
      throw new Error(`No rows found after filtering Purchase Order # = "${poNumber}"`);
    }
    console.log(`  ℹ filterAndVerifyRow: ${rowCount} row(s) for PO# "${poNumber}"`);

    for (const [colName, expectedValue] of Object.entries(expected) as [ColumnName, string][]) {
      if (!expectedValue) continue;   // skip empty placeholders from data file
      const actual = await this.getFirstRowCellText(colName);
      if (!actual.includes(expectedValue)) {
        throw new Error(
          `Column "${colName}" mismatch.\n` +
          `  Expected to contain : "${expectedValue}"\n` +
          `  Actual              : "${actual}"`
        );
      }
      console.log(`  ✔ ${colName}: "${actual}" ✓`);
    }

    console.log(`  ✅ All assertions passed for PO# "${poNumber}"`);
  }
}

export { COL_ID, SEL };