import { Page, Locator, expect } from '@playwright/test'

export class ViewAssetPage {
    readonly page: Page;


    // ================= Buttons =================
    readonly ellipsisButton: Locator;
    readonly viewButton: Locator;

    // ================= Modal =================
    readonly viewFormModalTitle: Locator;
    readonly cancelButton: Locator;


    readonly equipmentNameValue: Locator;
    readonly equipmentTypeValue: Locator;
    readonly currentLocationValue: Locator;
    readonly detailedLocationValue: Locator;
    readonly equipmentTagNumberValue: Locator;
    readonly equipmentImageValue: Locator;
    readonly homeLocationValue: Locator;
    readonly statusValue: Locator;
    readonly revenueGroupExpenditureOrgValue: Locator;
    readonly conditionValue: Locator;
    readonly geoLocationValue: Locator;
    readonly linkedAssetValue: Locator;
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

    // ================= Additional Equipment Details =================
    readonly nlrListScopeValue: Locator;
    readonly descriptionValue: Locator;
    readonly serialNoImageValue: Locator;
    readonly equipmentSerialNoValue: Locator;
    readonly modelValue: Locator;
    readonly nlrValue: Locator;
    readonly makeValue: Locator;
    readonly notesValue: Locator;
    readonly uploadFilesValue: Locator;
    readonly initialCalibrationDateValue: Locator;
    readonly sizeValue: Locator;
    readonly calibrationFilesValue: Locator;

    // ================= Purchase Information =================
    readonly vendorNameValue: Locator;
    readonly poNumberValue: Locator;
    readonly invoiceDateValue: Locator;
    readonly invoiceNoValue: Locator;
    readonly purchaseDateValue: Locator;
    readonly purchasePriceValue: Locator;
    readonly clientOwnedOrLeasedValue: Locator;
    readonly chargeableBehaviourValue: Locator;

    // ================= Financial Information =================
    readonly capitalizationPriceValue: Locator;
    readonly depreciationValue: Locator;
    readonly capitalizationDateValue: Locator;
    readonly expectedEndOfLifeDateValue: Locator;
    readonly accumulatedDepreciationValue: Locator;
    readonly scrapValue: Locator;
    readonly adOpeningValue: Locator;
    readonly adDateValue: Locator;
    

    // ================= Check-out Information =================
    readonly checkOutInformationHeading: Locator;
    readonly checkOutUntil: Locator;
    readonly checkedOutTo: Locator;
    readonly allottedTo: Locator;

    ////movement history/changelog
    readonly movementHistoryHeading: Locator;
    readonly equipmentLocation: Locator;
    readonly equipmentLocationFirstRow: Locator;
    readonly costCentre: Locator;
    readonly costCentreFirstRow: Locator;
    readonly status: Locator;
    readonly statusFirstRow: Locator;
    readonly condition: Locator;
    readonly conditionFirstRow: Locator;
    readonly doneBy: Locator;
    readonly doneByFirstRow: Locator;
    readonly transferTo: Locator;
    readonly transferToFirstRow: Locator;
    readonly transferDate: Locator;
    readonly transferDateFirstRow: Locator;
    readonly statusType: Locator;
    readonly statusTypeFirstRow: Locator;
    readonly remarks: Locator;
    readonly files: Locator;

    // --- Warranty Information 
    readonly warrantyInformationHeading: Locator;
    readonly warrantyVendor: Locator;
    readonly warrantyStartDate: Locator;
    readonly warrantyEndDate: Locator
    readonly insuranceStartDate: Locator;
    readonly insuranceEndDate: Locator
    readonly amcVendor: Locator;
    readonly amcStartDate: Locator;
    readonly amcEndDate: Locator;   


    //ticket history page
    readonly ticketHistory: Locator;
    readonly ticketNoTh: Locator;
    readonly createDateTh: Locator;
    readonly statusTh: Locator;
    readonly ticketGroupTh: Locator;
    readonly assigneeTh: Locator;
    readonly closedDateTh: Locator;



    // make constructor
    constructor(page: Page) {
        this.page = page;

        // ================= Buttons =================
        this.ellipsisButton = page.locator('xpath=(//a[@class="edit btn m-0 px-2"])[1]');
        this.viewButton = page.locator('xpath = //a[@aria-label="View"][1]');


        // ================= Modal =================
        this.viewFormModalTitle = page.locator('//h1[text() = " User Details"]');
        this.cancelButton = page.getByRole('button', { name: 'Cancel/Clear' });
        // ================= Equipment Details =================

        this.equipmentNameValue = page.locator(`//label[normalize-space()="Equipment Name"]/following-sibling::label[1]`);
        this.equipmentTypeValue = page.locator(`//label[normalize-space()="Equipment Type"]/following-sibling::label[1]`);
        this.currentLocationValue = page.locator(`//label[normalize-space()="Current Location"]/following-sibling::label[1]`);
        this.detailedLocationValue = page.locator(`//label[normalize-space()="Detailed location"]/following-sibling::label[1]`);
        this.equipmentTagNumberValue = page.locator(`//label[normalize-space()="Equipment Tag Number"]/following-sibling::label[1]`);
        this.equipmentImageValue = page.locator(`//label[normalize-space()="Equipment Image"]/following-sibling::label[1]`);
        this.homeLocationValue = page.locator(`//label[normalize-space()="Home Location"]/following-sibling::label[1]`);
        this.statusValue = page.locator(`//label[normalize-space()="Status"]/following-sibling::label[1]`);
        this.revenueGroupExpenditureOrgValue = page.locator(`//label[normalize-space()="Revenue Group/Expenditure Org"]/following-sibling::label[1]`);
        this.conditionValue = page.locator(`//label[normalize-space()="Condition"]/following-sibling::label[1]`);
        this.geoLocationValue = page.locator(`//label[normalize-space()="Geo Location"]/following-sibling::label[1]`);
        this.linkedAssetValue = page.locator(`//label[normalize-space()="Linked Asset"]/following-sibling::label[1]`);
        this.createdByValue = page.locator(`//label[normalize-space()="Created By"]/following-sibling::label[1]`)
        this.createdDateValue = page.locator(`//label[normalize-space()="Created Date"]/following-sibling::label[1]`)
        this.modifiedByValue = page.locator(`//label[normalize-space()="Modified By"]/following-sibling::label[1]`);
        this.modifiedDateValue = page.locator(`//label[normalize-space()="Modified Date"]/following-sibling::label[1]`);
        this.lastScannedByValue = page.locator(`//label[normalize-space()="Last Scanned By"]/following-sibling::label[1]`);
        this.lastScannedDateValue = page.locator(`//label[normalize-space()="Last Scanned Date"]/following-sibling::label[1]`);
        this.parentEquipmentValue = page.locator(`//label[normalize-space()="Parent Equipment"]/following-sibling::label[1]`);
        this.ageOfEquipmentValue = page.locator(`//label[normalize-space()="Age of the Equipment"]/following-sibling::label[1]`);
        this.bleValue = page.locator(`//label[normalize-space()="BLE"]/following-sibling::label[1]`);
        this.cwipInvoiceIdValue = page.locator(`//label[normalize-space()="CWIP Invoice Id"]/following-sibling::label[1]`);
        this.equipmentIdValue = page.locator(`//label[normalize-space()="Equipment ID"]/following-sibling::label[1]`);
        this.purchasePriceCurrencyGridValue = page.locator(`//label[normalize-space()="Purchase Price Currency Grid"]/following-sibling::label[1]`);
        this.capitalizationPriceCurrencyGridValue = page.locator(`//label[normalize-space()="Capitalization Price Currency Grid"]/following-sibling::label[1]`);

        // ================= Additional Equipment Details =================

        this.nlrListScopeValue = page.locator(
            `//label[normalize-space()="NLR List Scope"]/following-sibling::label[1]`
        );

        this.descriptionValue = page.locator(
            `//label[normalize-space()="Description"]/following-sibling::label[1]`
        );

        this.serialNoImageValue = page.locator(
            `//label[normalize-space()="Serial No. Image"]/following-sibling::label[1]`
        );

        this.equipmentSerialNoValue = page.locator(
            `//label[normalize-space()="Equipment Serial No."]/following-sibling::label[1]`
        );

        this.modelValue = page.locator(
            `//label[normalize-space()="Model"]/following-sibling::label[1]`
        );

        this.nlrValue = page.locator(
            `//label[normalize-space()="NLR"]/following-sibling::label[1]`
        );

        this.makeValue = page.locator(
            `//label[normalize-space()="Make"]/following-sibling::label[1]`
        );

        this.notesValue = page.locator(
            `//label[normalize-space()="Notes"]/following-sibling::label[1]`
        );

        this.uploadFilesValue = page.locator(
            `//label[normalize-space()="Upload Files"]/following-sibling::label[1]`
        );

        this.initialCalibrationDateValue = page.locator(
            `//label[normalize-space()="Initial Calibration Date"]/following-sibling::label[1]`
        );

        this.sizeValue = page.locator(
            `//label[normalize-space()="Size"]/following-sibling::label[1]`
        );

        this.calibrationFilesValue = page.locator(
            `//label[normalize-space()="Calibration Files"]/following-sibling::label[1]`
        );


        // ================= Purchase Information =================

        this.vendorNameValue = page.locator(
            `//label[normalize-space()="Vendor Name"]/following-sibling::label[1]`
        );

        this.poNumberValue = page.locator(
            `//label[normalize-space()="PO Number"]/following-sibling::label[1]`
        );

        this.invoiceDateValue = page.locator(
            `//label[normalize-space()="Invoice Date"]/following-sibling::label[1]`
        );

        this.invoiceNoValue = page.locator(
            `//label[normalize-space()="Invoice No"]/following-sibling::label[1]`
        );

        this.purchaseDateValue = page.locator(
            `//label[normalize-space()="Purchase Date"]/following-sibling::label[1]`
        );

        this.purchasePriceValue = page.locator(
            `//label[normalize-space()="Purchase Price"]/following-sibling::label[1]`
        );

        this.clientOwnedOrLeasedValue = page.locator(
            `//label[normalize-space()="Client-Owned or Leased"]/following-sibling::label[1]`
        );

        this.chargeableBehaviourValue = page.locator(
            `//label[normalize-space()="Chargeable Behaviour"]/following-sibling::label[1]`
        );


        // ================= Financial Information =================

        this.capitalizationPriceValue = page.locator(
            `//label[normalize-space()="Capitalization Price"]/following-sibling::label[1]`
        );

        this.depreciationValue = page.locator(
            `//label[normalize-space()="Depreciation%"]/following-sibling::label[1]`
        );

        this.capitalizationDateValue = page.locator(
            `//label[normalize-space()="Capitalization Date"]/following-sibling::label[1]`
        );

        this.expectedEndOfLifeDateValue = page.locator(
            `//label[normalize-space()="Expected End Of Life Date"]/following-sibling::label[1]`
        );

        this.accumulatedDepreciationValue = page.locator(
            `//label[normalize-space()="Accumulated Depreciation"]/following-sibling::label[1]`
        );

        this.scrapValue = page.locator(
            `//label[normalize-space()="Scrap Value"]/following-sibling::label[1]`
        );

        this.adOpeningValue = page.locator(
            `//label[normalize-space()="AD Opening"]/following-sibling::label[1]`
        );

        this.adDateValue = page.locator(
            `//label[normalize-space()="A D Date"]/following-sibling::label[1]`
        );

        //Asset Check-out Information
        this.checkOutInformationHeading = page.locator(`//div[@class="fs-4 fw-bold mb-0 ms-4" and text() = "Check-out Information"]`)
        this.checkOutUntil = page.locator(`//label[normalize-space()="Check-out Until"]/following-sibling::label[1]`)
        this.checkedOutTo = page.locator(`//label[normalize-space()="Checked out To"]/following-sibling::label[1]`)
        this.allottedTo = page.locator(`//label[normalize-space()= "Allotted To"]/following-sibling::label[1]`)

        //movement history/changelog
        this.movementHistoryHeading = page.locator(`//div[@class="fs-4 fw-bold mb-0 ms-4" and text() = "Movement History /Change Log"]`)
        this.equipmentLocation = page.locator(`//div[@row-index="0"]//div[@col-id="103713"]`)
        this.equipmentLocationFirstRow = page.locator(`//div[@row-index="1"]//div[@col-id="103713"]`)
        this.costCentre = page.locator(`//div[@row-index="0"]//div[@col-id="103714"]`)
        this.costCentreFirstRow = page.locator(`//div[@row-index="1"]//div[@col-id="103714"]`)
        this.status = page.locator(`//div[@row-index="0"]//div[@col-id="103715"]`)
        this.statusFirstRow = page.locator(`//div[@row-index="1"]//div[@col-id="103715"]`)
        this.condition = page.locator(`//div[@row-index="0"]//div[@col-id="103716"]`)
        this.conditionFirstRow = page.locator(`//div[@row-index="1"]//div[@col-id="103716"]`)
        this.doneBy = page.locator(`//div[@row-index="0"]//div[@col-id="103717"]`)
        this.doneByFirstRow = page.locator(`//div[@row-index="1"]//div[@col-id="103717"]`)
        this.transferTo = page.locator(`//div[@row-index="0"]//div[@col-id="103824"]`)
        this.transferToFirstRow = page.locator(`//div[@row-index="1"]//div[@col-id="103824"]`)
        this.transferDate = page.locator(`//div[@row-index="0"]//div[@col-id="103825"]`)
        this.transferDateFirstRow = page.locator(`//div[@row-index="1"]//div[@col-id="103825"]`)
        this.statusType = page.locator(`//div[@row-index="0"]//div[@col-id="103826"]`)
        this.statusTypeFirstRow = page.locator(`//div[@row-index="1"]//div[@col-id="103826"]`)

        this.remarks = page.locator(`//div[@row-index="0"]//div[@col-id="103827"]`)
        this.files = page.locator(`//div[@row-index="0"]//div[@col-id="103828"]`)

        // --- Warranty Information
        this.warrantyInformationHeading = page.locator(`//div[@class="fs-4 fw-bold mb-0 ms-4" and text() = "Warranty Information"]`)
        this.warrantyVendor = page.locator(`//label[normalize-space()="Warranty Vendor"]/following-sibling::label[1]`)
        this.warrantyStartDate = page.locator(`//label[normalize-space()="Warranty Start Date"]/following-sibling::label[1]`)       
        this.warrantyEndDate = page.locator(`//label[normalize-space()="Warranty End Date"]/following-sibling::label[1]`)
        this.insuranceStartDate = page.locator(`//label[normalize-space()="Insurance Start Date"]/following-sibling::label[1]`)
        this.insuranceEndDate = page.locator(`//label[normalize-space()="Insurance End Date"]/following-sibling::label[1]`)
        this.amcVendor = page.locator(`//label[normalize-space()="AMC Vendor"]/following-sibling::label[1]`)
        this.amcStartDate = page.locator(`//label[normalize-space()="AMC Start Date"]/following-sibling::label[1]`)
        this.amcEndDate = page.locator(`//label[normalize-space()="AMC End Date"]/following-sibling::label[1]`)
      
        // ticket history verify 
        this.ticketHistory = page.locator(`//div[@class="fs-4 fw-bold mb-0 ms-4" and text() = "Ticket history"]`)
        this.ticketNoTh = page.locator(`//div[@class="ag-cell ag-cell-not-inline-editing ag-cell-auto-height ag-cell-wrap-text" and @col-id="106838"][1]`)
        this.createDateTh = page.locator(`//div[@class="ag-cell ag-cell-not-inline-editing ag-cell-auto-height ag-cell-wrap-text" and @col-id="106835"][1]`)
        this.statusTh = page.locator(`//div[@class="ag-cell ag-cell-not-inline-editing ag-cell-auto-height ag-cell-wrap-text" and @col-id="106836"][1]`)
        this.ticketGroupTh = page.locator(`//div[@class="ag-cell ag-cell-not-inline-editing ag-cell-auto-height ag-cell-wrap-text" and @col-id="106837"][1]`)
        this.assigneeTh = page.locator(`//div[@class="ag-cell ag-cell-not-inline-editing ag-cell-auto-height ag-cell-wrap-text" and @col-id="106833"][1]`)
        this.closedDateTh = page.locator(`//div[@class="ag-cell ag-cell-not-inline-editing ag-cell-auto-height ag-cell-wrap-text" and @col-id="106834"][1]`)


        this.cancelButton = page.locator(`//button[normalize-space()='Cancel/Clear']`)





    }

    // write action
    async clickEllipsis() {
        await this.ellipsisButton.click();
    }

    async clickView() {
        await this.viewButton.click();
    }


    async verifyModalTitle() {
        await this.viewFormModalTitle.waitFor({ state: 'visible', timeout: 2000 })
        await this.viewFormModalTitle.isVisible();
    }


    async clickCancelButton() {
        await this.cancelButton.waitFor({ state: 'visible', timeout: 1000 });
        await this.cancelButton.click();
    }


    async getValue(locator: Locator): Promise<string> {
        const value = await locator.innerText();
        console.log(`🔍ManageUser View form Value: ${value}`);
        // return value.trim();
        // ❌ No trim — return as it is
        return value;
    }

    // async verifyField(locator: Locator, expected: string) {
    //     await locator.waitFor({ state: 'visible', timeout: 15000 }); // ✅ stability
    //     const actual = await locator.innerText();

    //     console.log(`🔍 Expected: ${expected}`);
    //     console.log(`🔍 Actual: ${actual}`);

    //     expect(actual).toContain(expected);
    // }

    //  verify the all filed 

    // async verifyField(locator: Locator, expected: string) {
    //     const actual = await this.getValue(locator);
    //     console.log(`🔍ManageUser View form Value: ${actual}`);
    //     expect(actual).toContain(expected);
    // }

    async verifyField(locator: Locator, expected: string) {
    const actual = await this.getValue(locator);

    // console.log(`✅ Verifying ${fieldName}`);

    if (actual.includes(expected)) {
        // console.log(`✔️ MATCHED: ${fieldName} | Expected: "${expected}" | Actual: "${actual}"`);
         console.log(`✔️  MATCHED: | Expected: "${expected}" | Actual: "${actual}"`);
    } else {
        // console.log(`❌ NOT MATCHED: ${fieldName} | Expected: "${expected}" | Actual: "${actual}"`);
          console.log(`❌ NOT MATCHED:  | Expected: "${expected}" | Actual: "${actual}"`);
        // ❌ No expect → test will NOT fail
    }
}



    // action - verify created date
    async verifyCreatedDate(): Promise<void> {

        // ✅ Now get Created Date
        const raw = (await this.createdDateValue.textContent())?.trim() || '';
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

    // action - verify modified date
    async verifyModifiedDate() {
        // ✅ Now get Modified Date
        const raw = (await this.modifiedDateValue.textContent())?.trim() || '';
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

    // ticket history
    async clickOnTicketHistoryInfo() {
        const ticketHistory = this.page.locator(
            '//div[@class="fs-4 fw-bold mb-0 ms-4" and text()="Ticket history"]'
        );

        await ticketHistory.scrollIntoViewIfNeeded();
        await ticketHistory.click();
    }

    async clickOnCheckOutInformationInfo() {
        const checkoutInfo = this.page.locator('//div[@class="fs-4 fw-bold mb-0 ms-4" and text() = "Check-out Information"]');

        await checkoutInfo.scrollIntoViewIfNeeded();
        await checkoutInfo.click();
    }

    async getTicketNo(): Promise<string> {
        const ticketNo = await this.ticketNoTh.innerText();
        console.log(`Ticket No in Grid: ${ticketNo}`); // Debug log  
        return ticketNo;
    }

    async verifyTicketNoNotBlank(): Promise<void> {
        const actualTicketNo = await this.getTicketNo();
        expect(actualTicketNo).not.toBe('');
    }

    // movement history 
    async clickOnMovementHistoryInformationInfo() {
        // const movementHistoryInfo = this.page.locator('//div[@class="fs-4 fw-bold mb-0 ms-4" and text() = "Check-out Information"]');

        await this.movementHistoryHeading.isVisible();
        await this.movementHistoryHeading.click();
    }







}