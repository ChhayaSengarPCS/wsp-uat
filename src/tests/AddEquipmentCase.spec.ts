
import { verify } from 'crypto';
import { test, expect } from '../fixtures/authFixture';
import { LeftNavigationBar } from '../pages/navigation/LeftNavigationBar';
import { AddEquipmentPage } from 'pages/equipment/AddEquipmentPage';
import { EquipmentListPage } from 'pages/equipment/EquipmentListPage';
import { ViewAssetPage } from 'pages/equipment/ViewAssetPage';
import { BulkEquipmentPage } from 'pages/equipment/BulkEquipmentPage';
import { MovementHistoryPage } from 'pages/reports/MovementHistoryPage';
import { EmailLogsPage } from 'pages/systemlogs/EmailLogsPage';




/**
 * Create Booking
 * --------------------------------
 */
test.describe('Create Asset ', () => {

    // // create asset all case 
    test('User should be able to create Asset', async ({ page, data, homePage }) => {

        const leftNav = new LeftNavigationBar(page);
        const addEquipment = new AddEquipmentPage(page);
        const equipmentList = new EquipmentListPage(page);
        const assetView = new ViewAssetPage(page);
        const bulkEquipmentPage = new BulkEquipmentPage(page);

        // Declare requisitionNumber at test scope so it can be reused in later steps
        //let requisitionNumber: string = ''; 
        let uniqueDescription: string = '';
        let nlr: string = '';
        let equipmentID: string = '';
        let checkoutToValue: string = '';
        let ExpectedEndOfLifeDate: string = '';
        let WarrantyEndDate: string = '';
        let InsuranceEndDate: string = '';
        let AMCEndDate: string = '';
        let parentAsset: string = '';

        await test.step('Get unique description', async () => {
            uniqueDescription = await addEquipment.getUniqueDescription(); // Generate unique description and store in variable;
        });

        let filtervalue = uniqueDescription;
        // let filtervalue = 'AUTO1792319428941';
        await leftNav.goToAddEquipment();


        // create add asset with full data
        await test.step('Add Asset', async () => {
            // await leftNav.goToAddEquipment();
            // await leftNav.goToEquipmentPage();
            // ✅ wait for page load
            await page.waitForLoadState('networkidle');
            await page.waitForTimeout(5000); // Wait for 5 seconds to ensure the page is fully loaded
            await addEquipment.enterEquipmentName(filtervalue);
            await page.waitForTimeout(5000);
            // await addEquipment.selectEquipmentType(data.equipment.equipmentType);
            await addEquipment.selectEquipmentTypeDropdown('Equipment Type', data.assetdisplayinbooking.equipmentCurrentLocation);
            await page.waitForTimeout(10000);
            // await addEquipment.selectEquipmentTypeForNg(data.assetdisplayinbooking.addequipmentType);
            await addEquipment.clickClearButtonForLocation();
            await addEquipment.enterCurrentLocation(data.equipment.homeLocation);
            await addEquipment.enterEquipmentTagNumber(filtervalue);
            await addEquipment.uploadEquipmentImages();
            await page.waitForTimeout(5000); // Wait for 5 seconds to ensure the page is fully loaded
            await addEquipment.selectHomeLocation(data.equipment.homeLocation);
            await addEquipment.selectStatus(data.equipment.status);
            await addEquipment.selectRevenueGroup(data.equipment.revenueGroup);
            await addEquipment.selectFirstThreeLinkedEquipment();
            await addEquipment.fillBLE('1234');
            await addEquipment.fillCwip('5678');

            await addEquipment.clickOnAdditionalInfo();
            await addEquipment.selectNLRListScope(data.equipment.NLRListScope);
            await page.waitForTimeout(2000); // Wait for 2 seconds to ensure the page is fully loaded
            await addEquipment.fillDescriptionInput(filtervalue);
            await addEquipment.fillEquipmentSerailNo('1234');
            await addEquipment.fillmakeInput(filtervalue);
            await addEquipment.fillNotes('Auto-test');
            await addEquipment.selectNLR(data.equipment.NLR);
            await page.waitForTimeout(2000); // Wait for 5 seconds to ensure the page is fully loaded
            nlr = await addEquipment.getDropdownValue(addEquipment.NLRDropdown);
            console.log('NLR value', nlr);
            await page.waitForTimeout(2000);
            await addEquipment.verifyDropdownValue(addEquipment.NLRDropdown, nlr);
            await page.waitForTimeout(2000);
            await addEquipment.fillSerialnoImage()
            await page.waitForTimeout(2000);
            await addEquipment.fillModelInput(filtervalue);
            await addEquipment.fillSizeInput('10');
            await addEquipment.uploadFilesAttachfiles()
            await page.waitForTimeout(5000)
            await addEquipment.fillModelInput(filtervalue)
            await addEquipment.fillInitialCalibration();




            await addEquipment.clickPurchaseInfoSection();
            await page.waitForTimeout(2000) // Wait for 5 seconds to ensure the save operation is complete
            await addEquipment.fillPoNumber(filtervalue);
            await addEquipment.fillInvoiceDate();
            await addEquipment.fillInvoiceNo(filtervalue);
            await addEquipment.fillPurchaseDate();
            await addEquipment.fillPurchasePrice('1000');
            await addEquipment.selectNotChargeable(data.equipment.notChargeable);
            await page.waitForTimeout(5000);

            await addEquipment.clickFinancialInfoSection();
            await addEquipment.fillCapitalizationPrice('800');
            await addEquipment.fillDepreciationPercentage('10');
            await addEquipment.fillCapitalizationDate();
            await addEquipment.fillExpectedEndOfLifeDate();
            ExpectedEndOfLifeDate = await addEquipment.getInputTextValue(addEquipment.expectedEndOfLifeDate)
            console.log(ExpectedEndOfLifeDate);
            await addEquipment.fillAccumulatedDepreciation('100');
            await addEquipment.fillScrapValue('50');

            await addEquipment.clickCheckOutInfoSection();
            await addEquipment.fillCheckOutUntill();
            await addEquipment.selectCheckOutTo('Aasman, Alex');
            checkoutToValue = await addEquipment.getDropdownValue(addEquipment.checkOutToDropdown)
            console.log(checkoutToValue)



            await addEquipment.clickWarrantyInfoSection();
            // await addEquipment.selectWarrantyVendor(data.equipment.warrantyVendor);  
            await addEquipment.fillWarrantyStartDate();
            await addEquipment.fillWarrantyEndDate();
            WarrantyEndDate = await addEquipment.getInputTextValue(addEquipment.warrantyEndDate)
            console.log(WarrantyEndDate)
            await addEquipment.fillInsuranceStartDate();
            await addEquipment.fillInsuranceEndDate();
            InsuranceEndDate = await addEquipment.getInputTextValue(addEquipment.insuranceEndDate)
            console.log(InsuranceEndDate)
            // await addEquipment.selectAMCVendor(data.equipment.amcVendor);
            await addEquipment.fillAMCStartDate();
            await addEquipment.fillAMCEndDate();





            await addEquipment.save();
            await addEquipment.verifyToast('Done!', 'Information has been saved successfully');
            await leftNav.clickAssetManagementMenu();
        });


        //Verify Asset in Equipment List
        await test.step('Verify Asset in Equipment List', async () => {

            await page.waitForLoadState('networkidle');
            await page.waitForTimeout(5000);
            await equipmentList.gotoEquipmentList();
            await equipmentList.loadTime(
                equipmentList.assetGrid,
                'Asset Data'
            );
            await equipmentList.verifyAssetLoadTime();
            await equipmentList.selectDefaultView('Default View');
            // await equipmentList.enterEquipmentName(uniqueDescription);
            await equipmentList.enterEquipmentName(filtervalue);
            // await equipmentList.verifyAssetPresence(uniqueDescription);
            await equipmentList.verifyField(equipmentList.equipmentNameFirstRow, filtervalue, "Equipment Name");
            await equipmentList.verifyField(equipmentList.equipmentTypeFirstRow, 'Automation_Category', "Equipment Type")
            await equipmentList.verifyField(equipmentList.currentLocationFirstRow, data.equipment.homeLocation, "Current Location");
            await equipmentList.verifyField(equipmentList.detailedLocationFirstRow, "", "Detailed Location")
            await equipmentList.verifyField(equipmentList.equipmentTagNumberFirstRow, filtervalue, "Equipment Tag Number");
            await equipmentList.scrollToStatusFilter();
            await equipmentList.verifyField(equipmentList.equipmentImageFirstRow, "", "Equipment Image");
            await equipmentList.verifyField(equipmentList.homeLocationFirstRow, data.equipment.homeLocation, "Home Location");
            await equipmentList.verifyField(equipmentList.statusFirstRow, data.equipment.status, "Status");
            await page.waitForTimeout(2000);
            await equipmentList.applyfiterOnStatusFilter(data.equipment.status);
            await page.waitForTimeout(5000);
            await equipmentList.checkToastMessage();
            await equipmentList.verifyField(equipmentList.revenueGroupFirstRow, data.equipment.revenueGroup, "Revenue Group");

            await equipmentList.scrollToRevenueGroupToCreatedDateFirstRow();
            await equipmentList.verifyField(equipmentList.conditionFirstRow, "Fully Functional", "Condition");
            await page.waitForTimeout(2000);
            await equipmentList.applyfiterOnConditionFilter("Fully Functional");
            await page.waitForTimeout(5000);
            await equipmentList.checkToastMessage();
            await equipmentList.verifyField(equipmentList.linkEquipmentFirstRow, "", "Link Equipment");
            parentAsset = await equipmentList.getValue(equipmentList.linkEquipmentFirstRow);
            console.log('Parent Asset Value - ', parentAsset)
            await equipmentList.verifyField(equipmentList.geoLocationFirstRow, "", "Geo Location");
            await equipmentList.verifyDateIsToday(equipmentList.createdDateFirstRow, "Created Date")
            await equipmentList.verifyField(equipmentList.createdByFirstRow, data.validUser.user, "Created By");
            await equipmentList.verifyField(equipmentList.modifiedDateFirstRow, "", "Modified Date");
            await equipmentList.verifyField(equipmentList.modifiedByFirstRow, "", "Modified By");
            await page.waitForTimeout(2000);
            await equipmentList.scrollToModifiedDateFirstRow();

            await equipmentList.verifyField(equipmentList.lastScannedByFirstRow, "", "Last Scanned By");
            await equipmentList.verifyField(equipmentList.lastScannedDateFirstRow, "", "Last Scanned Date");
            await equipmentList.verifyField(equipmentList.parentEquipmentFirstRow, "", "Parent Equipment");
            await equipmentList.verifyField(equipmentList.bleFirstRow, "", "BLE");
            await equipmentList.verifyField(equipmentList.equipmentIDFirstRow, "", "Equipment ID");
            equipmentID = await equipmentList.getValue(equipmentList.equipmentIDFirstRow)
            console.log('eequipmentid', equipmentID)
            await equipmentList.verifyEquipmentIDNotBlank();

            // await page.waitForTimeout(2000);

            await equipmentList.scrollToParentEquipmentToNlrListScopeFirstRow();

            await equipmentList.verifyField(equipmentList.purcahsePriceCurrencyGridFirstRow, "1,000.00", "Purchase price");
            await equipmentList.verifyField(equipmentList.capitalizationPriceCurrencyGridFirstRow, "800.00", "capitalizationPriceCurrencyGridFirstRow");
            await equipmentList.verifyField(equipmentList.nlrListScopeFirstRow, "", "NLR List Scope");
            await equipmentList.verifyField(equipmentList.nlrFirstRow, "", "NL/R");
            await equipmentList.scrollToNLRToEquipmentSerialFirstRow();
            await equipmentList.verifyField(equipmentList.serialNoImageFirstRow, "", "Serial No Image");
            await equipmentList.verifyField(equipmentList.descriptionFirstRow, filtervalue, "Description");
            await equipmentList.verifyField(equipmentList.modelFirstRow, filtervalue, "Model")
            await equipmentList.verifyField(equipmentList.equipmentSerialNoFirstRow, "1234", "serial No")
            await equipmentList.verifyField(equipmentList.makeFirstRow, "", "Make")

            // scroll make to notes
            await page.waitForTimeout(2000);
            await equipmentList.scrollToMakeToUploadesfilesFirstRow();
            await equipmentList.verifyField(equipmentList.notesFirstRow, "Auto-test", "Notes")
            await equipmentList.verifyField(equipmentList.uploadFilesFirstRow, "", "Upload Files")


            // scroll notes to size
            await page.waitForTimeout(2000);
            await equipmentList.scrollToUploadesfilesToSizeFirstRow();
            await equipmentList.verifyDateIsToday(equipmentList.initailCalibrationDateFirstRow, "Initail Calibration Date")
            await equipmentList.verifyField(equipmentList.sizeFirstRow, "10", "Size")
            await equipmentList.verifyField(equipmentList.vendorNameFirstRow, "", "Vendor name")
            await equipmentList.verifyField(equipmentList.poNumberFirstRow, "", "PO Number")
            await equipmentList.verifyDateIsToday(equipmentList.invoiceDateFirstRow, "Invoice Date")

            //scroll Date
            await equipmentList.scrollToVendorNameToClientOwnedFirstRow();
            await equipmentList.verifyField(equipmentList.invoiceNoFirstRow, filtervalue, "Invoice No")
            await equipmentList.verifyDateIsToday(equipmentList.purchaseOrderDateFirstRow, "Purchase Date")
            await equipmentList.verifyField(equipmentList.purchasePriceFirstRow, "1,000", "Purchase Price")
            //scroll to purchases price to capitaliztion price
            await equipmentList.verifyField(equipmentList.capitalizationPriceFirstRow, "", "Capitalization Price")
            await equipmentList.scrollToClientOwnedLeasedToScrapValueFirstRow();
            await equipmentList.verifyField(equipmentList.depreciationPercentageFirstRow, "0", "Depreciation%")
            await equipmentList.verifyDateIsToday(equipmentList.capitalizationDateFirstRow, "Capitalization Date")
            await equipmentList.verifyDateIsNextMonth(equipmentList.expectedEndOfLifeDateFirstRow, "Expected End of Life Date")
            await equipmentList.verifyField(equipmentList.accumulatedDepreciationFirstRow, "100", "Acc Depreciation")
            await equipmentList.verifyField(equipmentList.scrapValueFirstRow, "50", "Scrap value")

            // await equipmentList.verifyField(equipmentList.checkOutUntillFirstRow, "", "Check Out Until")
            // await equipmentList.verifyField(equipmentList.checkOutToFirstRow, "", "Checked Out To")

            // await equipmentList.verifyField(equipmentList.checkOutUntillFirstRow, "", "Check Out Until")
            // await equipmentList.verifyField(equipmentList.checkOutToFirstRow, "", "Checked Out To")

            //  warranty 
            await equipmentList.scrollToScrapValueToInsuranceFirstDate();
            await equipmentList.verifyField(equipmentList.warrantyVendorFirstRow, "", "Warranty Vendor")
            await equipmentList.verifyDateIsToday(equipmentList.warrantyStartDateFirstRow, "Warranty StartDate")
            await equipmentList.verifyDateIsNextMonth(equipmentList.warrantyEndDateFirstRow, "Warranty EndDate")
            await equipmentList.verifyDateIsToday(equipmentList.insuranceStartDateFirstRow, "Insurance StartDate")
            await equipmentList.verifyDateIsNextMonth(equipmentList.insuranceEndDateFirstRow, "Insurance EndDate")
            await equipmentList.verifyDateIsToday(equipmentList.amcStartDateFirstRow, "Amc Start Date")
            await equipmentList.verifyDateIsNextMonth(equipmentList.amcEndDateFirstRow, "Amc End Date")





            // await equipmentList.verifyField(equipmentList.amcStartDateFirstRow, "", "AMC Start Date");


            await page.waitForTimeout(10000);



        })

        // Check update form ---Verify that all values entered during asset creation are correctly displayed on the Update Asset form, including the created date and time.
        await test.step(`update form - Verify that all values entered during asset creation are correctly displayed on the Update Asset form, including the created date and time.`, async () => {
            // await leftNav.goToAddEquipment();
            //  await page.waitForTimeout(8000);
            await equipmentList.gotoEquipmentList();
            await equipmentList.verifyAssetLoadTime();

            await equipmentList.selectDefaultView('Default View');
            await equipmentList.enterEquipmentName(filtervalue);
            await equipmentList.clickEplisButton();
            await equipmentList.clickEditIcon();
            await page.waitForTimeout(8000);
            await equipmentList.verifyTheUpdateHeading();
            await addEquipment.verifyInputTextValue(addEquipment.updateFormEquipmentName, filtervalue);
            await page.waitForTimeout(5000);
            await addEquipment.verifyInputTextValue(addEquipment.updateEquipmentTagNo, filtervalue);
            await addEquipment.verifyDropdownValue(addEquipment.revenueGroup, data.equipment.revenueGroup);
            // await addEquipment.verifyDropdownValue(addEquipment.NLRDropdown, nlr);
            await addEquipment.verifyDropdownValue(addEquipment.condition, '×Fully Functional')
            await page.waitForTimeout(2000);
            // await addEquipment.equipmentID.scrollIntoViewIfNeeded
            // await addEquipment.verifyDropdownValue(addEquipment.equipmentID, equipmentID)
            // await addEquipment.verifyDropdownValue(addEquipment.equipmentID, 'AST202621139')


            await addEquipment.clickOnAdditionalInfo();
            await addEquipment.verifyInputTextValue(addEquipment.equipmentID, equipmentID)
            // await addEquipment.verifyInputTextValue(addEquipment.updateFormParentEquipment, parentAsset);
            await addEquipment.verifyDropdownValue(addEquipment.NLRListScopeDropdown, '×All Regional NLRs')
            await addEquipment.verifyInputTextValue(addEquipment.descriptionInput, filtervalue)
            await addEquipment.verifyInputTextValue(addEquipment.equipmentSerialNo, "1234")
            //  await addEquipment.verifyDropdownValue(addEquipment.NLRDropdown, nlr)
            await addEquipment.verifyDropdownValue(addEquipment.NLRDropdown, '×NLR-AU-L-Chhaya | 12.00 AUD | Day')
            await addEquipment.verifyInputTextValue(addEquipment.modelInput, filtervalue)
            await addEquipment.verifyInputTextValue(addEquipment.makeInput, filtervalue)


            await addEquipment.clickPurchaseInfoSection();
            await addEquipment.verifyInputTextValue(addEquipment.poNumberInput, filtervalue);
            await addEquipment.verifyDateIsToday(addEquipment.invoiceDate, "Invoice Date");
            await addEquipment.verifyInputTextValue(addEquipment.invoiceNoInput, filtervalue);
            await addEquipment.verifyDateIsToday(addEquipment.purchaseDate, "Purchase Date");
            await addEquipment.verifyInputTextValue(addEquipment.purchasePrice, "1000");
            await addEquipment.verifyDropdownValue(addEquipment.notChargeableDropdown, data.equipment.notChargeable)




            //clcik Financial Information
            await addEquipment.clickFinancialInfoSection();
            await addEquipment.verifyInputTextValue(addEquipment.capitalizationPrice, "800")
            await addEquipment.verifyInputTextValue(addEquipment.depreciationPercentage, "0")
            await addEquipment.verifyDateIsToday(addEquipment.capitalizationDate, "capitalization date")
            await addEquipment.verifyInputTextValue(addEquipment.accumulatedDepreciation, "100")
            await addEquipment.verifyInputTextValue(addEquipment.scrapValue, "50")

            // click on checkinCheckout info
            await addEquipment.clickCheckOutInfoSection();
            await addEquipment.verifyDropdownValue(addEquipment.checkOutToDropdown, "Select an option");

            // click on waranty info
            await addEquipment.clickWarrantyInfoSection();
            await addEquipment.verifyDateIsToday(addEquipment.warrantyStartDate, "warrantyStartDate");
            await page.waitForTimeout(2000);
            //   await equipmentList.verifyField(addEquipment.warrantyEndDate, "warranty end date")
            //    await equipmentList.verifyField(addEquipment.warrantyEndDate, "Warranty End Date")
            await addEquipment.verifyDateIsToday(addEquipment.insuranceStartDate, "insaurancstartdate");
            // await equipmentList.verifyDateIsNextMonth(addEquipment.insuranceEndDate, "Insurance End Date")
            //  await equipmentList.verifyDateIsNextMonth(addEquipment.insuranceEndDate, "Insurance End Date")

            await addEquipment.clickOnCancel();




        });

        // //verify the all values on asset view form 
        await test.step(`verify the asset view form`, async () => {
            await equipmentList.selectDefaultView('Default View');
            await equipmentList.enterEquipmentNameClear()
            await equipmentList.enterEquipmentName(filtervalue);
            await equipmentList.clickEplisButton();
            await equipmentList.clickViewIcon();
            await page.waitForTimeout(8000);
            // await equipmentList.verifyTheUpdateHeading();

            // Verify Equipment Details
            await assetView.verifyField(assetView.equipmentNameValue, uniqueDescription);
            await assetView.verifyField(assetView.equipmentTypeValue, data.assetdisplayinbooking.equipmentCurrentLocation);
            await assetView.verifyField(assetView.currentLocationValue, data.equipment.homeLocation);
            await assetView.verifyField(assetView.equipmentTagNumberValue, uniqueDescription);
            await assetView.verifyField(assetView.homeLocationValue, data.equipment.homeLocation);
            await assetView.verifyField(assetView.statusValue, data.equipment.status);
            await assetView.verifyField(assetView.revenueGroupExpenditureOrgValue, data.equipment.revenueGroup);
            await assetView.verifyField(assetView.conditionValue, 'Fully Functional');
            await assetView.verifyField(assetView.linkedAssetValue, parentAsset);
            await equipmentList.verifyDateIsToday(assetView.createdDateValue, "Create Date")
            await assetView.verifyField(assetView.createdByValue, 'chhaya');
            await assetView.verifyField(assetView.modifiedByValue, '');
            await assetView.verifyField(assetView.modifiedDateValue, "")
            await equipmentList.verifyDateIsToday(assetView.createdDateValue, "Create Date")
            await assetView.verifyField(assetView.parentEquipmentValue, parentAsset);
            await assetView.verifyField(assetView.equipmentIdValue, equipmentID);
            await assetView.verifyField(assetView.purchasePriceCurrencyGridValue, '1,000.00');
            await assetView.verifyField(assetView.capitalizationPriceCurrencyGridValue, '800.00');


            await addEquipment.clickOnAdditionalInfo();
            await assetView.verifyField(assetView.nlrListScopeValue, "All Regional NLRs");
            await assetView.verifyField(assetView.descriptionValue, "");
            await assetView.verifyField(assetView.equipmentSerialNoValue, "1234");
            await assetView.verifyField(assetView.modelValue, "");
            await assetView.verifyField(assetView.nlrValue, "NLR-AU-L-Category");
            await assetView.verifyField(assetView.makeValue, "");
            await assetView.verifyField(assetView.notesValue, "Auto-test");
            await assetView.verifyField(assetView.sizeValue, "10");

            await addEquipment.clickPurchaseInfoSection();
            await assetView.verifyField(assetView.vendorNameValue, "");

            await assetView.verifyField(assetView.purchasePriceValue, "1,000");
            await assetView.verifyField(assetView.chargeableBehaviourValue, "Not Chargeable");

            await addEquipment.clickFinancialInfoSection();
            await assetView.verifyField(assetView.capitalizationPriceValue, "800");
            await assetView.verifyField(assetView.depreciationValue, "0");
            await assetView.verifyField(assetView.accumulatedDepreciationValue, "100");
            await assetView.verifyField(assetView.scrapValue, "50");

            await addEquipment.clickCheckOutInfoSection();
            await assetView.verifyField(assetView.checkedOutTo, "");

            await addEquipment.clickWarrantyInfoSection();
            await assetView.verifyField(assetView.warrantyEndDate, "");
            await assetView.verifyField(assetView.insuranceEndDate, "");
            await assetView.verifyField(assetView.amcStartDate, "");
            await assetView.verifyField(assetView.amcEndDate, "");

            await addEquipment.clickOnCancel();






        })


        // Check update form ---Verify that all values entered during asset creation are correctly displayed on the Update Asset form, including the created date and time.
        await test.step(`Verify that all values entered during asset creation are correctly displayed on the Update Asset form, including the created date and time.`, async () => {
            // await leftNav.goToAddEquipment();
            //  await page.waitForTimeout(8000);
            await equipmentList.gotoEquipmentList();
            await equipmentList.verifyAssetLoadTime();

            await equipmentList.selectDefaultView('Default View');
            await equipmentList.enterEquipmentName(filtervalue);
            await equipmentList.clickEplisButton();
            await equipmentList.clickEditIcon();
            await page.waitForTimeout(8000);
            await equipmentList.verifyTheUpdateHeading();
            await addEquipment.verifyInputTextValue(addEquipment.updateFormEquipmentName, filtervalue);
            await page.waitForTimeout(5000);
            await addEquipment.verifyInputTextValue(addEquipment.updateEquipmentTagNo, filtervalue);
            await addEquipment.verifyDropdownValue(addEquipment.revenueGroup, data.equipment.revenueGroup);
            // await addEquipment.verifyDropdownValue(addEquipment.NLRDropdown, nlr);
            await addEquipment.verifyDropdownValue(addEquipment.condition, '×Fully Functional')
            //  await addEquipment.verifyDropdownValue(addEquipment.equipmentID, equipmentID)
            // await addEquipment.verifyDropdownValue(addEquipment.equipmentID, 'AST202621139')


            await addEquipment.clickOnAdditionalInfo();
            await addEquipment.verifyDropdownValue(addEquipment.NLRListScopeDropdown, '×All Regional NLRs')
            await addEquipment.verifyInputTextValue(addEquipment.descriptionInput, filtervalue)
            await addEquipment.verifyInputTextValue(addEquipment.equipmentSerialNo, "1234")
            //  await addEquipment.verifyDropdownValue(addEquipment.NLRDropdown, nlr)
            await addEquipment.verifyDropdownValue(addEquipment.NLRDropdown, '×NLR-AU-L-Chhaya | 12.00 AUD | Day')
            await addEquipment.verifyInputTextValue(addEquipment.modelInput, filtervalue)
            await addEquipment.verifyInputTextValue(addEquipment.makeInput, filtervalue)


            await addEquipment.clickPurchaseInfoSection();
            await addEquipment.verifyInputTextValue(addEquipment.poNumberInput, filtervalue);
            await addEquipment.verifyDateIsToday(addEquipment.invoiceDate, "Invoice Date");
            await addEquipment.verifyInputTextValue(addEquipment.invoiceNoInput, filtervalue);
            await addEquipment.verifyDateIsToday(addEquipment.purchaseDate, "Purchase Date");
            await addEquipment.verifyInputTextValue(addEquipment.purchasePrice, "1000");
            await addEquipment.verifyDropdownValue(addEquipment.notChargeableDropdown, data.equipment.notChargeable)




            //clcik Financial Information
            await addEquipment.clickFinancialInfoSection();
            await addEquipment.verifyInputTextValue(addEquipment.capitalizationPrice, "800")
            await addEquipment.verifyInputTextValue(addEquipment.depreciationPercentage, "0")
            await addEquipment.verifyDateIsToday(addEquipment.capitalizationDate, "capitalization date")
            await addEquipment.verifyInputTextValue(addEquipment.accumulatedDepreciation, "100")
            await addEquipment.verifyInputTextValue(addEquipment.scrapValue, "50")

            // click on waranty info
            await addEquipment.clickCheckOutInfoSection();
            await addEquipment.verifyDropdownValue(addEquipment.checkOutToDropdown, "Select an option");

            await addEquipment.clickWarrantyInfoSection();
            await addEquipment.verifyDateIsToday(addEquipment.warrantyStartDate, "warrantyStartDate");
            // await equipmentList.verifynextmonthdate(addEquipment.warrantyEndDate, "warranty end date")
            await addEquipment.verifyDateIsToday(addEquipment.insuranceStartDate, "insaurancstartdate");
            // await equipmentList.verifynextmonthdate(addEquipment.InsuranceEndDate, "Insurance End Date")

            await addEquipment.clickOnUpdate();
            await addEquipment.verifyToast('Done!', 'Information has been saved successfully');





        });


        // //after update all values verify the all values on asset view form 
        // //verify the all values on asset view form 
        await test.step(`verify the asset view form`, async () => {
            await equipmentList.selectDefaultView('Default View');
            await equipmentList.enterEquipmentNameClear()
            await equipmentList.enterEquipmentName(filtervalue);
            await equipmentList.clickEplisButton();
            await equipmentList.clickViewIcon();
            await page.waitForTimeout(8000);
            // await equipmentList.verifyTheUpdateHeading();

            // Verify Equipment Details
            await assetView.verifyField(assetView.equipmentNameValue, uniqueDescription);
            await assetView.verifyField(assetView.equipmentTypeValue, data.assetdisplayinbooking.equipmentCurrentLocation);
            await assetView.verifyField(assetView.currentLocationValue, data.equipment.homeLocation);
            await assetView.verifyField(assetView.equipmentTagNumberValue, uniqueDescription);
            await assetView.verifyField(assetView.homeLocationValue, data.equipment.homeLocation);
            await assetView.verifyField(assetView.statusValue, data.equipment.status);
            await assetView.verifyField(assetView.revenueGroupExpenditureOrgValue, data.equipment.revenueGroup);
            await assetView.verifyField(assetView.conditionValue, 'Fully Functional');
            await assetView.verifyField(assetView.linkedAssetValue, parentAsset);
            await equipmentList.verifyDateIsToday(assetView.createdDateValue, "Create Date")
            await assetView.verifyField(assetView.createdByValue, 'chhaya');
            await assetView.verifyField(assetView.modifiedByValue, 'chhaya');
            await equipmentList.verifyDateIsToday(assetView.modifiedDateValue, "Modified Date")
            await equipmentList.verifyDateIsToday(assetView.createdDateValue, "Create Date")
            await assetView.verifyField(assetView.parentEquipmentValue, parentAsset);
            await assetView.verifyField(assetView.equipmentIdValue, equipmentID);
            await assetView.verifyField(assetView.purchasePriceCurrencyGridValue, '1,000.00');
            await assetView.verifyField(assetView.capitalizationPriceCurrencyGridValue, '800.00');


            await addEquipment.clickOnAdditionalInfo();
            await assetView.verifyField(assetView.nlrListScopeValue, "All Regional NLRs");
            await assetView.verifyField(assetView.descriptionValue, "");
            await assetView.verifyField(assetView.equipmentSerialNoValue, "1234");
            await assetView.verifyField(assetView.modelValue, "");
            await assetView.verifyField(assetView.nlrValue, "NLR-AU-L-Category");
            await assetView.verifyField(assetView.makeValue, "");
            await assetView.verifyField(assetView.notesValue, "Auto-test");
            await assetView.verifyField(assetView.sizeValue, "10");

            await addEquipment.clickPurchaseInfoSection();
            await assetView.verifyField(assetView.vendorNameValue, "");

            await assetView.verifyField(assetView.purchasePriceValue, "1,000");
            await assetView.verifyField(assetView.chargeableBehaviourValue, "Not Chargeable");

            await addEquipment.clickFinancialInfoSection();
            await assetView.verifyField(assetView.capitalizationPriceValue, "800");
            await assetView.verifyField(assetView.depreciationValue, "0");
            await assetView.verifyField(assetView.accumulatedDepreciationValue, "100");
            await assetView.verifyField(assetView.scrapValue, "50");

            await addEquipment.clickCheckOutInfoSection();
            await assetView.verifyField(assetView.checkedOutTo, "");

            await addEquipment.clickWarrantyInfoSection();
            await assetView.verifyField(assetView.warrantyEndDate, "");
            await assetView.verifyField(assetView.insuranceEndDate, "");
            await assetView.verifyField(assetView.amcStartDate, "");
            await assetView.verifyField(assetView.amcEndDate, "");

            await addEquipment.clickOnCancel();






        })

        // after update asset verify the grid 
        await test.step(' after update asset verify the grid ', async () => {

            await page.waitForLoadState('networkidle');
            await page.waitForTimeout(5000);
            await equipmentList.gotoEquipmentList();
            await equipmentList.loadTime(
                equipmentList.assetGrid,
                'Asset Data'
            );
            await equipmentList.verifyAssetLoadTime();
            await equipmentList.selectDefaultView('Default View');
            // await equipmentList.enterEquipmentName(uniqueDescription);
            await equipmentList.enterEquipmentName(filtervalue);
            // await equipmentList.verifyAssetPresence(uniqueDescription);
            await equipmentList.verifyField(equipmentList.equipmentNameFirstRow, filtervalue, "Equipment Name");
            await equipmentList.verifyField(equipmentList.equipmentTypeFirstRow, data.assetdisplayinbooking.equipmentCurrentLocation, "Equipment Type")
            await equipmentList.verifyField(equipmentList.currentLocationFirstRow, data.equipment.homeLocation, "Current Location");
            await equipmentList.verifyField(equipmentList.detailedLocationFirstRow, "", "Detailed Location")
            await equipmentList.verifyField(equipmentList.equipmentTagNumberFirstRow, filtervalue, "Equipment Tag Number");
            await equipmentList.scrollToStatusFilter();
            await equipmentList.verifyField(equipmentList.equipmentImageFirstRow, "", "Equipment Image");
            await equipmentList.verifyField(equipmentList.homeLocationFirstRow, data.equipment.homeLocation, "Home Location");
            await equipmentList.verifyField(equipmentList.statusFirstRow, data.equipment.status, "Status");
            await equipmentList.verifyField(equipmentList.revenueGroupFirstRow, data.equipment.revenueGroup, "Revenue Group");

            await equipmentList.scrollToRevenueGroupToCreatedDateFirstRow();
            await equipmentList.verifyField(equipmentList.conditionFirstRow, "Fully Functional", "Condition");
            await equipmentList.verifyField(equipmentList.linkEquipmentFirstRow, "", "Link Equipment");
            parentAsset = await equipmentList.getValue(equipmentList.linkEquipmentFirstRow);
            console.log('Parent Asset Value - ', parentAsset)
            await equipmentList.verifyField(equipmentList.geoLocationFirstRow, "", "Geo Location");
            await equipmentList.verifyDateIsToday(equipmentList.createdDateFirstRow, "Created Date")
            await equipmentList.verifyField(equipmentList.createdByFirstRow, "chhaya", "Created By");
            await equipmentList.verifyDateIsToday(equipmentList.modifiedDateFirstRow, "Modified Date");
            await equipmentList.verifyField(equipmentList.modifiedByFirstRow, "chhaya", "Modified By");
            await page.waitForTimeout(2000);
            await equipmentList.scrollToModifiedDateFirstRow();

            await equipmentList.verifyField(equipmentList.lastScannedByFirstRow, "", "Last Scanned By");
            await equipmentList.verifyField(equipmentList.lastScannedDateFirstRow, "", "Last Scanned Date");
            await equipmentList.verifyField(equipmentList.parentEquipmentFirstRow, "", "Parent Equipment");
            await equipmentList.verifyField(equipmentList.bleFirstRow, "", "BLE");
            await equipmentList.verifyField(equipmentList.equipmentIDFirstRow, "", "Equipment ID");
            equipmentID = await equipmentList.getValue(equipmentList.equipmentIDFirstRow)
            console.log('eequipmentid', equipmentID)
            await equipmentList.verifyEquipmentIDNotBlank();

            // await page.waitForTimeout(2000);

            await equipmentList.scrollToParentEquipmentToNlrListScopeFirstRow();

            await equipmentList.verifyField(equipmentList.purcahsePriceCurrencyGridFirstRow, "1,000.00", "Purchase price");
            await equipmentList.verifyField(equipmentList.capitalizationPriceCurrencyGridFirstRow, "800.00", "capitalizationPriceCurrencyGridFirstRow");
            await equipmentList.verifyField(equipmentList.nlrListScopeFirstRow, "", "NLR List Scope");
            await equipmentList.verifyField(equipmentList.nlrFirstRow, "", "NL/R");
            await equipmentList.scrollToNLRToEquipmentSerialFirstRow();
            await equipmentList.verifyField(equipmentList.serialNoImageFirstRow, "", "Serial No Image");
            await equipmentList.verifyField(equipmentList.descriptionFirstRow, filtervalue, "Description");
            await equipmentList.verifyField(equipmentList.modelFirstRow, filtervalue, "Model")
            await equipmentList.verifyField(equipmentList.equipmentSerialNoFirstRow, "1234", "serial No")
            await equipmentList.verifyField(equipmentList.makeFirstRow, "", "Make")

            // scroll make to notes
            await page.waitForTimeout(2000);
            await equipmentList.scrollToMakeToUploadesfilesFirstRow();
            await equipmentList.verifyField(equipmentList.notesFirstRow, "Auto-test", "Notes")
            await equipmentList.verifyField(equipmentList.uploadFilesFirstRow, "", "Upload Files")


            // scroll notes to size
            await page.waitForTimeout(2000);
            await equipmentList.scrollToUploadesfilesToSizeFirstRow();
            await equipmentList.verifyDateIsToday(equipmentList.initailCalibrationDateFirstRow, "Initail Calibration Date")
            await equipmentList.verifyField(equipmentList.sizeFirstRow, "10", "Size")
            await equipmentList.verifyField(equipmentList.vendorNameFirstRow, "", "Vendor name")
            await equipmentList.verifyField(equipmentList.poNumberFirstRow, "", "PO Number")
            await equipmentList.verifyDateIsToday(equipmentList.invoiceDateFirstRow, "Invoice Date")

            //scroll Date
            await equipmentList.scrollToVendorNameToClientOwnedFirstRow();
            await equipmentList.verifyField(equipmentList.invoiceNoFirstRow, filtervalue, "Invoice No")
            await equipmentList.verifyDateIsToday(equipmentList.purchaseOrderDateFirstRow, "Purchase Date")
            await equipmentList.verifyField(equipmentList.purchasePriceFirstRow, "1,000", "Purchase Price")
            //scroll to purchases price to capitaliztion price
            await equipmentList.verifyField(equipmentList.capitalizationPriceFirstRow, "", "Capitalization Price")
            await equipmentList.scrollToClientOwnedLeasedToScrapValueFirstRow();
            await equipmentList.verifyField(equipmentList.depreciationPercentageFirstRow, "0", "Depreciation%")
            await equipmentList.verifyDateIsToday(equipmentList.capitalizationDateFirstRow, "Capitalization Date")
            await equipmentList.verifyDateIsNextMonth(equipmentList.expectedEndOfLifeDateFirstRow, "Expected End of Life Date")
            await equipmentList.verifyField(equipmentList.accumulatedDepreciationFirstRow, "100", "Acc Depreciation")
            await equipmentList.verifyField(equipmentList.scrapValueFirstRow, "50", "Scrap value")

            // await equipmentList.verifyField(equipmentList.checkOutUntillFirstRow, "", "Check Out Until")
            // await equipmentList.verifyField(equipmentList.checkOutToFirstRow, "", "Checked Out To")

            // await equipmentList.verifyField(equipmentList.checkOutUntillFirstRow, "", "Check Out Until")
            // await equipmentList.verifyField(equipmentList.checkOutToFirstRow, "", "Checked Out To")

            //  warranty 
            await equipmentList.scrollToScrapValueToInsuranceFirstDate();
            await equipmentList.verifyField(equipmentList.warrantyVendorFirstRow, "", "Warranty Vendor")
            await equipmentList.verifyDateIsToday(equipmentList.warrantyStartDateFirstRow, "Warranty StartDate")
            await equipmentList.verifyDateIsNextMonth(equipmentList.warrantyEndDateFirstRow, "Warranty EndDate")
            await equipmentList.verifyDateIsToday(equipmentList.insuranceStartDateFirstRow, "Insurance StartDate")
            await equipmentList.verifyDateIsNextMonth(equipmentList.insuranceEndDateFirstRow, "Insurance EndDate")
            await equipmentList.verifyDateIsToday(equipmentList.amcStartDateFirstRow, "Amc Start Date")
            await equipmentList.verifyDateIsNextMonth(equipmentList.amcEndDateFirstRow, "Amc End Date")





            // await equipmentList.verifyField(equipmentList.amcStartDateFirstRow, "", "AMC Start Date");


            await page.waitForTimeout(10000);



        })



        // Check Update Asset by updating NLR and Chargable behaviour.
        await test.step(`Verify that all values Check Update Asset by updating NLR and Chargable behaviour.`, async () => {
            // await leftNav.goToAddEquipment();
            //  await page.waitForTimeout(8000);
            await equipmentList.gotoEquipmentList();
            await equipmentList.verifyAssetLoadTime();

            await equipmentList.selectDefaultView('Default View');
            await equipmentList.enterEquipmentName(filtervalue);
            await equipmentList.clickEplisButton();
            await equipmentList.clickEditIcon();
            await page.waitForTimeout(8000);
            await equipmentList.verifyTheUpdateHeading();
            await addEquipment.verifyInputTextValue(addEquipment.updateFormEquipmentName, filtervalue);
            await page.waitForTimeout(5000);
            await addEquipment.verifyInputTextValue(addEquipment.updateEquipmentTagNo, filtervalue);
            await addEquipment.verifyDropdownValue(addEquipment.revenueGroup, data.equipment.revenueGroup);
            // await addEquipment.verifyDropdownValue(addEquipment.NLRDropdown, nlr);
            await addEquipment.verifyDropdownValue(addEquipment.condition, '×Fully Functional')
            //  await addEquipment.verifyDropdownValue(addEquipment.equipmentID, equipmentID)
            // await addEquipment.verifyDropdownValue(addEquipment.equipmentID, 'AST202621139')


            await addEquipment.clickOnAdditionalInfo();
            await addEquipment.verifyDropdownValue(addEquipment.NLRListScopeDropdown, '×All Regional NLRs')
            await addEquipment.verifyInputTextValue(addEquipment.descriptionInput, filtervalue)
            await addEquipment.verifyInputTextValue(addEquipment.equipmentSerialNo, "1234")
            //  await addEquipment.verifyDropdownValue(addEquipment.NLRDropdown, nlr)
            await addEquipment.verifyDropdownValue(addEquipment.NLRDropdown, '×NLR-AU-L-Chhaya | 12.00 AUD | Day')
            await addEquipment.verifyInputTextValue(addEquipment.modelInput, filtervalue)
            await addEquipment.verifyInputTextValue(addEquipment.makeInput, filtervalue)


            await addEquipment.clickPurchaseInfoSection();
            await addEquipment.verifyInputTextValue(addEquipment.poNumberInput, filtervalue);
            await addEquipment.verifyDateIsToday(addEquipment.invoiceDate, "Invoice Date");
            await addEquipment.verifyInputTextValue(addEquipment.invoiceNoInput, filtervalue);
            await addEquipment.verifyDateIsToday(addEquipment.purchaseDate, "Purchase Date");
            await addEquipment.verifyInputTextValue(addEquipment.purchasePrice, "1000");
            await addEquipment.verifyDropdownValue(addEquipment.notChargeableDropdown, data.equipment.notChargeable)
            await page.waitForTimeout(3000);
            await addEquipment.selectNotChargeable(data.equipment.partiallyChargeable);
            await page.waitForTimeout(2000);





            //clcik Financial Information
            await addEquipment.clickFinancialInfoSection();
            await addEquipment.verifyInputTextValue(addEquipment.capitalizationPrice, "800")
            await addEquipment.verifyInputTextValue(addEquipment.depreciationPercentage, "0")
            await addEquipment.verifyDateIsToday(addEquipment.capitalizationDate, "capitalization date")
            await addEquipment.verifyInputTextValue(addEquipment.accumulatedDepreciation, "100")
            await addEquipment.verifyInputTextValue(addEquipment.scrapValue, "50")

            // click on waranty info
            await addEquipment.clickCheckOutInfoSection();
            await addEquipment.verifyDropdownValue(addEquipment.checkOutToDropdown, "Select an option");

            await addEquipment.clickWarrantyInfoSection();
            await addEquipment.verifyDateIsToday(addEquipment.warrantyStartDate, "warrantyStartDate");
            // await equipmentList.verifynextmonthdate(addEquipment.warrantyEndDate, "warranty end date")
            await addEquipment.verifyDateIsToday(addEquipment.insuranceStartDate, "insaurancstartdate");
            // await equipmentList.verifynextmonthdate(addEquipment.InsuranceEndDate, "Insurance End Date")

            await addEquipment.clickOnUpdate();
            await addEquipment.verifyToast('Done!', 'Information has been saved successfully');





        });


        // after update asset verify the grid 
        await test.step(' after update asset verify the grid ', async () => {

            await page.waitForLoadState('networkidle');
            await page.waitForTimeout(5000);
            await equipmentList.gotoEquipmentList();
            await equipmentList.loadTime(
                equipmentList.assetGrid,
                'Asset Data'
            );
            await equipmentList.verifyAssetLoadTime();
            await equipmentList.selectDefaultView('Default View');
            // await equipmentList.enterEquipmentName(uniqueDescription);
            await equipmentList.enterEquipmentName(filtervalue);
            // await equipmentList.verifyAssetPresence(uniqueDescription);
            await equipmentList.verifyField(equipmentList.equipmentNameFirstRow, filtervalue, "Equipment Name");
            await equipmentList.verifyField(equipmentList.equipmentTypeFirstRow, data.assetdisplayinbooking.equipmentCurrentLocation, "Equipment Type")
            await equipmentList.verifyField(equipmentList.currentLocationFirstRow, data.equipment.homeLocation, "Current Location");
            await equipmentList.verifyField(equipmentList.detailedLocationFirstRow, "", "Detailed Location")
            await equipmentList.verifyField(equipmentList.equipmentTagNumberFirstRow, filtervalue, "Equipment Tag Number");
            await equipmentList.scrollToStatusFilter();
            await equipmentList.verifyField(equipmentList.equipmentImageFirstRow, "", "Equipment Image");
            await equipmentList.verifyField(equipmentList.homeLocationFirstRow, data.equipment.homeLocation, "Home Location");
            await equipmentList.verifyField(equipmentList.statusFirstRow, data.equipment.status, "Status");
            await equipmentList.verifyField(equipmentList.revenueGroupFirstRow, data.equipment.revenueGroup, "Revenue Group");

            await equipmentList.scrollToRevenueGroupToCreatedDateFirstRow();
            await equipmentList.verifyField(equipmentList.conditionFirstRow, "Fully Functional", "Condition");
            await equipmentList.verifyField(equipmentList.linkEquipmentFirstRow, "", "Link Equipment");
            parentAsset = await equipmentList.getValue(equipmentList.linkEquipmentFirstRow);
            console.log('Parent Asset Value - ', parentAsset)
            await equipmentList.verifyField(equipmentList.geoLocationFirstRow, "", "Geo Location");
            await equipmentList.verifyDateIsToday(equipmentList.createdDateFirstRow, "Created Date")
            await equipmentList.verifyField(equipmentList.createdByFirstRow, "chhaya", "Created By");
            await equipmentList.verifyDateIsToday(equipmentList.modifiedDateFirstRow, "Modified Date");
            await equipmentList.verifyField(equipmentList.modifiedByFirstRow, "chhaya", "Modified By");
            await page.waitForTimeout(2000);
            await equipmentList.scrollToModifiedDateFirstRow();

            await equipmentList.verifyField(equipmentList.lastScannedByFirstRow, "", "Last Scanned By");
            await equipmentList.verifyField(equipmentList.lastScannedDateFirstRow, "", "Last Scanned Date");
            await equipmentList.verifyField(equipmentList.parentEquipmentFirstRow, "", "Parent Equipment");
            await equipmentList.verifyField(equipmentList.bleFirstRow, "", "BLE");
            await equipmentList.verifyField(equipmentList.equipmentIDFirstRow, "", "Equipment ID");
            equipmentID = await equipmentList.getValue(equipmentList.equipmentIDFirstRow)
            console.log('eequipmentid', equipmentID)
            await equipmentList.verifyEquipmentIDNotBlank();

            // await page.waitForTimeout(2000);

            await equipmentList.scrollToParentEquipmentToNlrListScopeFirstRow();

            await equipmentList.verifyField(equipmentList.purcahsePriceCurrencyGridFirstRow, "1,000.00", "Purchase price");
            await equipmentList.verifyField(equipmentList.capitalizationPriceCurrencyGridFirstRow, "800.00", "capitalizationPriceCurrencyGridFirstRow");
            await equipmentList.verifyField(equipmentList.nlrListScopeFirstRow, "All Regional NLRs", "NLR List Scope");
            await equipmentList.verifyField(equipmentList.nlrFirstRow, "NLR-AU-L-Chhaya | 12.00 AUD | Day", "NL/R");
            await equipmentList.scrollToNLRToEquipmentSerialFirstRow();
            await equipmentList.verifyField(equipmentList.serialNoImageFirstRow, "", "Serial No Image");
            await equipmentList.verifyField(equipmentList.descriptionFirstRow, filtervalue, "Description");
            await equipmentList.verifyField(equipmentList.modelFirstRow, filtervalue, "Model")
            await equipmentList.verifyField(equipmentList.equipmentSerialNoFirstRow, "1234", "serial No")
            await equipmentList.verifyField(equipmentList.makeFirstRow, "", "Make")

            // scroll make to notes
            await page.waitForTimeout(2000);
            await equipmentList.scrollToMakeToUploadesfilesFirstRow();
            await equipmentList.verifyField(equipmentList.notesFirstRow, "Auto-test", "Notes")
            await equipmentList.verifyField(equipmentList.uploadFilesFirstRow, "", "Upload Files")


            // scroll notes to size
            await page.waitForTimeout(2000);
            await equipmentList.scrollToUploadesfilesToSizeFirstRow();
            await equipmentList.verifyDateIsToday(equipmentList.initailCalibrationDateFirstRow, "Initail Calibration Date")
            await equipmentList.verifyField(equipmentList.sizeFirstRow, "10", "Size")
            await equipmentList.verifyField(equipmentList.vendorNameFirstRow, "", "Vendor name")
            await equipmentList.verifyField(equipmentList.poNumberFirstRow, "", "PO Number")
            await equipmentList.verifyDateIsToday(equipmentList.invoiceDateFirstRow, "Invoice Date")

            //scroll Date
            await equipmentList.scrollToVendorNameToClientOwnedFirstRow();
            await equipmentList.verifyField(equipmentList.invoiceNoFirstRow, filtervalue, "Invoice No")
            await equipmentList.verifyDateIsToday(equipmentList.purchaseOrderDateFirstRow, "Purchase Date")
            await equipmentList.verifyField(equipmentList.purchasePriceFirstRow, "1,000", "Purchase Price")
            //scroll to purchases price to capitaliztion price
            await equipmentList.verifyField(equipmentList.capitalizationPriceFirstRow, "", "Capitalization Price")
            await equipmentList.scrollToClientOwnedLeasedToScrapValueFirstRow();
            await equipmentList.verifyField(equipmentList.depreciationPercentageFirstRow, "0", "Depreciation%")
            await equipmentList.verifyDateIsToday(equipmentList.capitalizationDateFirstRow, "Capitalization Date")
            await equipmentList.verifyDateIsNextMonth(equipmentList.expectedEndOfLifeDateFirstRow, "Expected End of Life Date")
            await equipmentList.verifyField(equipmentList.accumulatedDepreciationFirstRow, "100", "Acc Depreciation")
            await equipmentList.verifyField(equipmentList.scrapValueFirstRow, "50", "Scrap value")

            // await equipmentList.verifyField(equipmentList.checkOutUntillFirstRow, "", "Check Out Until")
            // await equipmentList.verifyField(equipmentList.checkOutToFirstRow, "", "Checked Out To")

            // await equipmentList.verifyField(equipmentList.checkOutUntillFirstRow, "", "Check Out Until")
            // await equipmentList.verifyField(equipmentList.checkOutToFirstRow, "", "Checked Out To")

            //  warranty 
            await equipmentList.scrollToScrapValueToInsuranceFirstDate();
            await equipmentList.verifyField(equipmentList.warrantyVendorFirstRow, "", "Warranty Vendor")
            await equipmentList.verifyDateIsToday(equipmentList.warrantyStartDateFirstRow, "Warranty StartDate")
            await equipmentList.verifyDateIsNextMonth(equipmentList.warrantyEndDateFirstRow, "Warranty EndDate")
            await equipmentList.verifyDateIsToday(equipmentList.insuranceStartDateFirstRow, "Insurance StartDate")
            await equipmentList.verifyDateIsNextMonth(equipmentList.insuranceEndDateFirstRow, "Insurance EndDate")
            await equipmentList.verifyDateIsToday(equipmentList.amcStartDateFirstRow, "Amc Start Date")
            await equipmentList.verifyDateIsNextMonth(equipmentList.amcEndDateFirstRow, "Amc End Date")





            // await equipmentList.verifyField(equipmentList.amcStartDateFirstRow, "", "AMC Start Date");


            await page.waitForTimeout(10000);



        })



    })


    //Verify that Movement history-Duplicate Records Generated Under the Same Transaction Number
    test('Verify that Movement history-Duplicate Records Generated Under the Same Transaction Number', async ({ page, data, homePage }) => {
        const leftNav = new LeftNavigationBar(page);
        const addEquipment = new AddEquipmentPage(page);
        const equipmentList = new EquipmentListPage(page);
        const assetView = new ViewAssetPage(page);
        const bulkEquipmentPage = new BulkEquipmentPage(page);
        const movementHistoryPage = new MovementHistoryPage(page);
        const emailLogs = new EmailLogsPage(page);

        // Declare requisitionNumber at test scope so it can be reused in later steps
        //let requisitionNumber: string = ''; 
        let uniqueDescription: string = '';
        let nlr: string = '';
        let equipmentID: string = '';
        let checkoutToValue: string = '';
        let ExpectedEndOfLifeDate: string = '';
        let WarrantyEndDate: string = '';
        let InsuranceEndDate: string = '';
        let AMCEndDate: string = '';
        let parentAsset: string = '';

        await test.step('Get unique description', async () => {
            uniqueDescription = await addEquipment.getUniqueDescription(); // Generate unique description and store in variable;
        });

        let filtervalue = uniqueDescription;
        // let filtervalue = 'AUTO1792319428941';
        await leftNav.goToAddEquipment();


        // create add asset with full data
        await test.step('Add Asset', async () => {
            // await leftNav.goToAddEquipment();
            // await leftNav.goToEquipmentPage();
            // ✅ wait for page load
            await page.waitForLoadState('networkidle');
            await page.waitForTimeout(5000); // Wait for 5 seconds to ensure the page is fully loaded
            await addEquipment.enterEquipmentName(filtervalue);
            await page.waitForTimeout(5000);
            // await addEquipment.selectEquipmentType(data.equipment.equipmentType);
            await addEquipment.selectEquipmentTypeDropdown('Equipment Type', data.assetdisplayinbooking.equipmentCurrentLocation);
            await page.waitForTimeout(10000);
            // await addEquipment.selectEquipmentTypeForNg(data.assetdisplayinbooking.addequipmentType);
            await addEquipment.clickClearButtonForLocation();
            await addEquipment.enterCurrentLocation(data.equipment.homeLocation);
            await addEquipment.enterEquipmentTagNumber(filtervalue);
            await addEquipment.uploadEquipmentImages();
            await page.waitForTimeout(5000); // Wait for 5 seconds to ensure the page is fully loaded
            await addEquipment.selectHomeLocation(data.equipment.homeLocation);
            await addEquipment.selectStatus(data.equipment.status);
            await addEquipment.selectRevenueGroup(data.equipment.revenueGroup);
            await addEquipment.selectFirstThreeLinkedEquipment();
            await addEquipment.fillBLE('1234');
            await addEquipment.fillCwip('5678');

            await addEquipment.clickOnAdditionalInfo();
            await addEquipment.selectNLRListScope(data.equipment.NLRListScope);
            await page.waitForTimeout(2000); // Wait for 2 seconds to ensure the page is fully loaded
            await addEquipment.fillDescriptionInput(filtervalue);
            await addEquipment.fillEquipmentSerailNo('1234');
            await addEquipment.fillmakeInput(filtervalue);
            await addEquipment.fillNotes('Auto-test');
            await addEquipment.selectNLR(data.equipment.NLR);
            await page.waitForTimeout(2000); // Wait for 5 seconds to ensure the page is fully loaded
            nlr = await addEquipment.getDropdownValue(addEquipment.NLRDropdown);
            console.log('NLR value', nlr);
            await page.waitForTimeout(2000);
            await addEquipment.verifyDropdownValue(addEquipment.NLRDropdown, nlr);
            await page.waitForTimeout(2000);
            await addEquipment.fillSerialnoImage()
            await page.waitForTimeout(2000);
            await addEquipment.fillModelInput(filtervalue);
            await addEquipment.fillSizeInput('10');
            await addEquipment.uploadFilesAttachfiles()
            await page.waitForTimeout(5000)
            await addEquipment.fillModelInput(filtervalue)
            await addEquipment.fillInitialCalibration();




            await addEquipment.clickPurchaseInfoSection();
            await page.waitForTimeout(2000) // Wait for 5 seconds to ensure the save operation is complete
            await addEquipment.fillPoNumber(filtervalue);
            await addEquipment.fillInvoiceDate();
            await addEquipment.fillInvoiceNo(filtervalue);
            await addEquipment.fillPurchaseDate();
            await addEquipment.fillPurchasePrice('1000');
            await addEquipment.selectNotChargeable(data.equipment.notChargeable);
            await page.waitForTimeout(5000);

            await addEquipment.clickFinancialInfoSection();
            await addEquipment.fillCapitalizationPrice('800');
            await addEquipment.fillDepreciationPercentage('10');
            await addEquipment.fillCapitalizationDate();
            await addEquipment.fillExpectedEndOfLifeDate();
            ExpectedEndOfLifeDate = await addEquipment.getInputTextValue(addEquipment.expectedEndOfLifeDate)
            console.log(ExpectedEndOfLifeDate);
            await addEquipment.fillAccumulatedDepreciation('100');
            await addEquipment.fillScrapValue('50');

            await addEquipment.clickCheckOutInfoSection();
            await addEquipment.fillCheckOutUntill();
            await addEquipment.selectCheckOutTo('Aasman, Alex');
            checkoutToValue = await addEquipment.getDropdownValue(addEquipment.checkOutToDropdown)
            console.log(checkoutToValue)



            await addEquipment.clickWarrantyInfoSection();
            // await addEquipment.selectWarrantyVendor(data.equipment.warrantyVendor);  
            await addEquipment.fillWarrantyStartDate();
            await addEquipment.fillWarrantyEndDate();
            WarrantyEndDate = await addEquipment.getInputTextValue(addEquipment.warrantyEndDate)
            console.log(WarrantyEndDate)
            await addEquipment.fillInsuranceStartDate();
            await addEquipment.fillInsuranceEndDate();
            InsuranceEndDate = await addEquipment.getInputTextValue(addEquipment.insuranceEndDate)
            console.log(InsuranceEndDate)
            // await addEquipment.selectAMCVendor(data.equipment.amcVendor);
            await addEquipment.fillAMCStartDate();
            await addEquipment.fillAMCEndDate();





            await addEquipment.save();
            await addEquipment.verifyToast('Done!', 'Information has been saved successfully');
            await leftNav.clickAssetManagementMenu();
        });


        //Verify Asset in Equipment List
        await test.step('Verify Asset in Equipment List', async () => {

            await page.waitForLoadState('networkidle');
            await page.waitForTimeout(5000);
            await equipmentList.gotoEquipmentList();
            await equipmentList.loadTime(
                equipmentList.assetGrid,
                'Asset Data'
            );
            await equipmentList.verifyAssetLoadTime();
            await equipmentList.selectDefaultView('Default View');
            // await equipmentList.enterEquipmentName(uniqueDescription);
            await equipmentList.enterEquipmentName(filtervalue);
            // await equipmentList.verifyAssetPresence(uniqueDescription);
            await equipmentList.verifyField(equipmentList.equipmentNameFirstRow, filtervalue, "Equipment Name");
            await equipmentList.verifyField(equipmentList.equipmentTypeFirstRow, 'Automation_Category', "Equipment Type")
            await equipmentList.verifyField(equipmentList.currentLocationFirstRow, data.equipment.homeLocation, "Current Location");
            await equipmentList.verifyField(equipmentList.detailedLocationFirstRow, "", "Detailed Location")
            await equipmentList.verifyField(equipmentList.equipmentTagNumberFirstRow, filtervalue, "Equipment Tag Number");
            await equipmentList.scrollToStatusFilter();
            await equipmentList.verifyField(equipmentList.equipmentImageFirstRow, "", "Equipment Image");
            await equipmentList.verifyField(equipmentList.homeLocationFirstRow, data.equipment.homeLocation, "Home Location");
            await equipmentList.verifyField(equipmentList.statusFirstRow, data.equipment.status, "Status");
            await page.waitForTimeout(2000);
            await equipmentList.applyfiterOnStatusFilter(data.equipment.status);
            await page.waitForTimeout(5000);
            await equipmentList.checkToastMessage();
            await equipmentList.verifyField(equipmentList.revenueGroupFirstRow, data.equipment.revenueGroup, "Revenue Group");

            await equipmentList.scrollToRevenueGroupToCreatedDateFirstRow();
            await equipmentList.verifyField(equipmentList.conditionFirstRow, "Fully Functional", "Condition");
            await page.waitForTimeout(2000);
            await equipmentList.applyfiterOnConditionFilter("Fully Functional");
            await page.waitForTimeout(5000);
            await equipmentList.checkToastMessage();
            await equipmentList.verifyField(equipmentList.linkEquipmentFirstRow, "", "Link Equipment");
            parentAsset = await equipmentList.getValue(equipmentList.linkEquipmentFirstRow);
            console.log('Parent Asset Value - ', parentAsset)
            await equipmentList.verifyField(equipmentList.geoLocationFirstRow, "", "Geo Location");
            await equipmentList.verifyDateIsToday(equipmentList.createdDateFirstRow, "Created Date")
            await equipmentList.verifyField(equipmentList.createdByFirstRow, data.validUser.user, "Created By");
            await equipmentList.verifyField(equipmentList.modifiedDateFirstRow, "", "Modified Date");
            await equipmentList.verifyField(equipmentList.modifiedByFirstRow, "", "Modified By");
            await page.waitForTimeout(2000);
            await equipmentList.scrollToModifiedDateFirstRow();

            await equipmentList.verifyField(equipmentList.lastScannedByFirstRow, "", "Last Scanned By");
            await equipmentList.verifyField(equipmentList.lastScannedDateFirstRow, "", "Last Scanned Date");
            await equipmentList.verifyField(equipmentList.parentEquipmentFirstRow, "", "Parent Equipment");
            await equipmentList.verifyField(equipmentList.bleFirstRow, "", "BLE");
            await equipmentList.verifyField(equipmentList.equipmentIDFirstRow, "", "Equipment ID");
            equipmentID = await equipmentList.getValue(equipmentList.equipmentIDFirstRow)
            console.log('eequipmentid', equipmentID)
            await equipmentList.verifyEquipmentIDNotBlank();

            // await page.waitForTimeout(2000);

            await equipmentList.scrollToParentEquipmentToNlrListScopeFirstRow();

            await equipmentList.verifyField(equipmentList.purcahsePriceCurrencyGridFirstRow, "1,000.00", "Purchase price");
            await equipmentList.verifyField(equipmentList.capitalizationPriceCurrencyGridFirstRow, "800.00", "capitalizationPriceCurrencyGridFirstRow");
            await equipmentList.verifyField(equipmentList.nlrListScopeFirstRow, "", "NLR List Scope");
            await equipmentList.verifyField(equipmentList.nlrFirstRow, "", "NL/R");
            await equipmentList.scrollToNLRToEquipmentSerialFirstRow();
            await equipmentList.verifyField(equipmentList.serialNoImageFirstRow, "", "Serial No Image");
            await equipmentList.verifyField(equipmentList.descriptionFirstRow, filtervalue, "Description");
            await equipmentList.verifyField(equipmentList.modelFirstRow, filtervalue, "Model")
            await equipmentList.verifyField(equipmentList.equipmentSerialNoFirstRow, "1234", "serial No")
            await equipmentList.verifyField(equipmentList.makeFirstRow, "", "Make")

            // scroll make to notes
            await page.waitForTimeout(2000);
            await equipmentList.scrollToMakeToUploadesfilesFirstRow();
            await equipmentList.verifyField(equipmentList.notesFirstRow, "Auto-test", "Notes")
            await equipmentList.verifyField(equipmentList.uploadFilesFirstRow, "", "Upload Files")


            // scroll notes to size
            await page.waitForTimeout(2000);
            await equipmentList.scrollToUploadesfilesToSizeFirstRow();
            await equipmentList.verifyDateIsToday(equipmentList.initailCalibrationDateFirstRow, "Initail Calibration Date")
            await equipmentList.verifyField(equipmentList.sizeFirstRow, "10", "Size")
            await equipmentList.verifyField(equipmentList.vendorNameFirstRow, "", "Vendor name")
            await equipmentList.verifyField(equipmentList.poNumberFirstRow, "", "PO Number")
            await equipmentList.verifyDateIsToday(equipmentList.invoiceDateFirstRow, "Invoice Date")

            //scroll Date
            await equipmentList.scrollToVendorNameToClientOwnedFirstRow();
            await equipmentList.verifyField(equipmentList.invoiceNoFirstRow, filtervalue, "Invoice No")
            await equipmentList.verifyDateIsToday(equipmentList.purchaseOrderDateFirstRow, "Purchase Date")
            await equipmentList.verifyField(equipmentList.purchasePriceFirstRow, "1,000", "Purchase Price")
            //scroll to purchases price to capitaliztion price
            await equipmentList.verifyField(equipmentList.capitalizationPriceFirstRow, "", "Capitalization Price")
            await equipmentList.scrollToClientOwnedLeasedToScrapValueFirstRow();
            await equipmentList.verifyField(equipmentList.depreciationPercentageFirstRow, "0", "Depreciation%")
            await equipmentList.verifyDateIsToday(equipmentList.capitalizationDateFirstRow, "Capitalization Date")
            await equipmentList.verifyDateIsNextMonth(equipmentList.expectedEndOfLifeDateFirstRow, "Expected End of Life Date")
            await equipmentList.verifyField(equipmentList.accumulatedDepreciationFirstRow, "100", "Acc Depreciation")
            await equipmentList.verifyField(equipmentList.scrapValueFirstRow, "50", "Scrap value")

            // await equipmentList.verifyField(equipmentList.checkOutUntillFirstRow, "", "Check Out Until")
            // await equipmentList.verifyField(equipmentList.checkOutToFirstRow, "", "Checked Out To")

            // await equipmentList.verifyField(equipmentList.checkOutUntillFirstRow, "", "Check Out Until")
            // await equipmentList.verifyField(equipmentList.checkOutToFirstRow, "", "Checked Out To")

            //  warranty 
            await equipmentList.scrollToScrapValueToInsuranceFirstDate();
            await equipmentList.verifyField(equipmentList.warrantyVendorFirstRow, "", "Warranty Vendor")
            await equipmentList.verifyDateIsToday(equipmentList.warrantyStartDateFirstRow, "Warranty StartDate")
            await equipmentList.verifyDateIsNextMonth(equipmentList.warrantyEndDateFirstRow, "Warranty EndDate")
            await equipmentList.verifyDateIsToday(equipmentList.insuranceStartDateFirstRow, "Insurance StartDate")
            await equipmentList.verifyDateIsNextMonth(equipmentList.insuranceEndDateFirstRow, "Insurance EndDate")
            await equipmentList.verifyDateIsToday(equipmentList.amcStartDateFirstRow, "Amc Start Date")
            await equipmentList.verifyDateIsNextMonth(equipmentList.amcEndDateFirstRow, "Amc End Date")





            // await equipmentList.verifyField(equipmentList.amcStartDateFirstRow, "", "AMC Start Date");


            await page.waitForTimeout(10000);



        })

        // Check update form ---Verify that all values entered during asset creation are correctly displayed on the Update Asset form, including the created date and time.
        await test.step(`update form - Verify that all values entered during asset creation are correctly displayed on the Update Asset form, including the created date and time.`, async () => {
            // await leftNav.goToAddEquipment();
            //  await page.waitForTimeout(8000);
            await equipmentList.gotoEquipmentList();
            await equipmentList.verifyAssetLoadTime();

            await equipmentList.selectDefaultView('Default View');
            await equipmentList.enterEquipmentName(filtervalue);
            await equipmentList.clickEplisButton();
            await equipmentList.clickEditIcon();
            await page.waitForTimeout(8000);
            await equipmentList.verifyTheUpdateHeading();
            await addEquipment.verifyInputTextValue(addEquipment.updateFormEquipmentName, filtervalue);
            await page.waitForTimeout(5000);
            await addEquipment.verifyInputTextValue(addEquipment.updateEquipmentTagNo, filtervalue);
            await addEquipment.verifyDropdownValue(addEquipment.revenueGroup, data.equipment.revenueGroup);
            // await addEquipment.verifyDropdownValue(addEquipment.NLRDropdown, nlr);
            await addEquipment.verifyDropdownValue(addEquipment.condition, '×Fully Functional')
            await page.waitForTimeout(2000);
            // await addEquipment.equipmentID.scrollIntoViewIfNeeded
            // await addEquipment.verifyDropdownValue(addEquipment.equipmentID, equipmentID)
            // await addEquipment.verifyDropdownValue(addEquipment.equipmentID, 'AST202621139')


            await addEquipment.clickOnAdditionalInfo();
            await addEquipment.verifyInputTextValue(addEquipment.equipmentID, equipmentID)
            // await addEquipment.verifyInputTextValue(addEquipment.updateFormParentEquipment, parentAsset);
            await addEquipment.verifyDropdownValue(addEquipment.NLRListScopeDropdown, '×All Regional NLRs')
            await addEquipment.verifyInputTextValue(addEquipment.descriptionInput, filtervalue)
            await addEquipment.verifyInputTextValue(addEquipment.equipmentSerialNo, "1234")
            //  await addEquipment.verifyDropdownValue(addEquipment.NLRDropdown, nlr)
            await addEquipment.verifyDropdownValue(addEquipment.NLRDropdown, '×NLR-AU-L-Chhaya | 12.00 AUD | Day')
            await addEquipment.verifyInputTextValue(addEquipment.modelInput, filtervalue)
            await addEquipment.verifyInputTextValue(addEquipment.makeInput, filtervalue)


            await addEquipment.clickPurchaseInfoSection();
            await addEquipment.verifyInputTextValue(addEquipment.poNumberInput, filtervalue);
            await addEquipment.verifyDateIsToday(addEquipment.invoiceDate, "Invoice Date");
            await addEquipment.verifyInputTextValue(addEquipment.invoiceNoInput, filtervalue);
            await addEquipment.verifyDateIsToday(addEquipment.purchaseDate, "Purchase Date");
            await addEquipment.verifyInputTextValue(addEquipment.purchasePrice, "1000");
            await addEquipment.verifyDropdownValue(addEquipment.notChargeableDropdown, data.equipment.notChargeable)




            //clcik Financial Information
            await addEquipment.clickFinancialInfoSection();
            await addEquipment.verifyInputTextValue(addEquipment.capitalizationPrice, "800")
            await addEquipment.verifyInputTextValue(addEquipment.depreciationPercentage, "0")
            await addEquipment.verifyDateIsToday(addEquipment.capitalizationDate, "capitalization date")
            await addEquipment.verifyInputTextValue(addEquipment.accumulatedDepreciation, "100")
            await addEquipment.verifyInputTextValue(addEquipment.scrapValue, "50")

            // click on checkinCheckout info
            await addEquipment.clickCheckOutInfoSection();
            await addEquipment.verifyDropdownValue(addEquipment.checkOutToDropdown, "Select an option");

            // click on waranty info
            await addEquipment.clickWarrantyInfoSection();
            await addEquipment.verifyDateIsToday(addEquipment.warrantyStartDate, "warrantyStartDate");
            await page.waitForTimeout(2000);
            //   await equipmentList.verifyField(addEquipment.warrantyEndDate, "warranty end date")
            //    await equipmentList.verifyField(addEquipment.warrantyEndDate, "Warranty End Date")
            await addEquipment.verifyDateIsToday(addEquipment.insuranceStartDate, "insaurancstartdate");
            // await equipmentList.verifyDateIsNextMonth(addEquipment.insuranceEndDate, "Insurance End Date")
            //  await equipmentList.verifyDateIsNextMonth(addEquipment.insuranceEndDate, "Insurance End Date")

            await addEquipment.clickOnUpdate();
            await addEquipment.verifyToast('Done!', 'Information has been saved successfully');




        });

        // Verify Billing Id In Movement History
        await test.step('Verify Billing Id In Movement History', async () => {
            await leftNav.goToMovementHistory();
            await equipmentList.loadTime(
                movementHistoryPage.grid,
                'MovementHistory Data'
            );
            await page.waitForTimeout(5000);
            await movementHistoryPage.scrollToequipmentIdToAssetName();
            await movementHistoryPage.enterAssetName(uniqueDescription);
            await movementHistoryPage.verifyField(movementHistoryPage.assetName, uniqueDescription, "Asset Name");


            const matchingRows = movementHistoryPage.grid
                .locator('.ag-row')
                .filter({ hasText: uniqueDescription });

            await expect(matchingRows).toHaveCount(1, { timeout: 30000 });

            console.log('Verified: Only one row exists in Movement History.');

            //   // verify this asset does not exist in equipment list.
            //     await test.step(' verify this asset does not exist in equipment list.', async () => {
            //         await leftNav.clickEquipmentList();
            //         await equipmentList.enterEquipmentName(uniqueDescription);
            //         await equipmentList.verifyAssetPresence(uniqueDescription);

            //     })

        });

        // // Mail should trigger to booked for and booked by person
        // await test.step('Mail should trigger to booked for and booked by person', async () => {
        //   console.log('Mail should trigger to booked for and booked by person')
        //   // await leftNav.goToAddEquipment();
        //   await leftNav.goToEmailLogs();
        //   await page.waitForTimeout(2000);

        //   // await emailLogs.gotoemail();
        //   await emailLogs.enterEmailSubject(`Equipment Booking ${billingID} Created`);
        //   await page.waitForTimeout(2000);
        //   await emailLogs.verifyEmailSubject(`Equipment Booking ${billingID} Created`);
        //   await emailLogs.enterEmailTo(data.validUser.username);
        //   await page.waitForTimeout(2000);
        //   await emailLogs.verifyEmailTo(data.validUser.username);
        //   await emailLogs.verifyIsDelivered('No');
        //   await emailLogs.validatedeliveredDate();
        //   await emailLogs.validateRecordCreationDate();
        //   // await emailLogs.verifyCurrentDateTime(emailLogs.deliveredDateFirstRow, 'Delivered Date');
        //   // await emailLogs.verifyCurrentDateTime(emailLogs.RecordCreationDateFirstRow, 'Record Creation Date');
        //   await emailLogs.scrollToEmailToFilterInput();
        //   await emailLogs.verifyEmailCCFilter(data.validUser.emailCC);
        // })




    })


    // create bulk case 
    test('User should be able to create bulk Asset', async ({ page, data, homePage }) => {

        const leftNav = new LeftNavigationBar(page);
        const addEquipment = new AddEquipmentPage(page);
        const equipmentList = new EquipmentListPage(page);
        const assetView = new ViewAssetPage(page);
        const bulkEquipmentPage = new BulkEquipmentPage(page);

        // Declare requisitionNumber at test scope so it can be reused in later steps
        //let requisitionNumber: string = ''; 
        let uniqueDescription: string = '';
        let nlr: string = '';
        let equipmentID: string = '';
        let checkoutToValue: string = '';
        let ExpectedEndOfLifeDate: string = '';
        let WarrantyEndDate: string = '';
        let InsuranceEndDate: string = '';
        let AMCEndDate: string = '';
        let parentAsset: string = '';

        await test.step('Get unique description', async () => {
            uniqueDescription = await addEquipment.getUniqueDescription(); // Generate unique description and store in variable;
        });

        let filtervalue = uniqueDescription;
        // let filtervalue = 'AUTO1792319428941';
        await leftNav.goToAddEquipment();



        // go to bulk asset page
        await test.step(`go to bulk asset page`, async () => {

            await bulkEquipmentPage.gotoBulkEquipmentPage();
            await page.waitForTimeout(5000);

            // fill equipment name in grid cell
            await bulkEquipmentPage.fillGridCell(2, 2, filtervalue);
            await page.waitForTimeout(3000);
            await bulkEquipmentPage.verifyCellValue(2, 2, filtervalue);

            // fill equipment type in grid cell
            // equipment type
            await bulkEquipmentPage.clickOnCell(bulkEquipmentPage.equipmentTypeFirstRow);
            await page.waitForTimeout(3000);
            //   await createEquipmentTypeConfig.clickLocationFirstRowEditCell();
            await bulkEquipmentPage.selectEquipmentType('Automation_Chhaya');
            // / await createEquipmentTypeConfig.clickApplyButton();
            // await createEquipmentTypeConfig.clickSelectOptionApplyButton();
            await bulkEquipmentPage.clickSelectEquipmentTypeApplyButton();
            await bulkEquipmentPage.verifyCellValue(2, 3, 'Automation_Chhaya');

            // select current location
            await bulkEquipmentPage.clickOnCell(bulkEquipmentPage.equipmentCurrentLocationFirstRow);
            await page.waitForTimeout(2000);
            await bulkEquipmentPage.selectLocation('Automation_location_Chhaya');
            await bulkEquipmentPage.clickApplyButton();
            await bulkEquipmentPage.verifyCellValue(2, 4, 'Automation_location_Chhaya');

            // fill equipment tag no in grid cell
            await bulkEquipmentPage.fillGridCell(2, 6, filtervalue);
            await page.waitForTimeout(3000);
            await bulkEquipmentPage.verifyCellValue(2, 6, filtervalue);

            // fill home location 
            await bulkEquipmentPage.clickOnCell(bulkEquipmentPage.equipmentHomeLocationFirstRow);
            await page.waitForTimeout(2000);
            await bulkEquipmentPage.selectLocation('Automation_location_Chhaya');
            await bulkEquipmentPage.clickApplyButton();
            await bulkEquipmentPage.verifyCellValue(2, 7, 'Automation_location_Chhaya');


            //status
            await bulkEquipmentPage.clickOnCell(bulkEquipmentPage.statusFirstRow);
            await page.waitForTimeout(3000);
            await bulkEquipmentPage.selectOption('In Stock');
            await page.waitForTimeout(1000);
            await bulkEquipmentPage.clickSelectOptionApplyButton();
            await bulkEquipmentPage.verifyCellValue(2, 8, 'In Stock');


            //revenue group
            await bulkEquipmentPage.clickOnCell(bulkEquipmentPage.revenueGroupFirstRow);
            await page.waitForTimeout(3000);
            await bulkEquipmentPage.selectOption('TestingUAT');
            await page.waitForTimeout(1000);
            await bulkEquipmentPage.clickSelectOptionApplyButton();
            await bulkEquipmentPage.verifyCellValue(2, 9, 'TestingUAT');

            // //condition
            // await bulkEquipmentPage.clickOnCell(bulkEquipmentPage.conditionFirstRow);
            // await page.waitForTimeout(3000);
            // await bulkEquipmentPage.selectOption('Fully Functional');
            // await page.waitForTimeout(1000);
            // await bulkEquipmentPage.clickSelectOptionApplyButton();
            // await bulkEquipmentPage.verifyCellValue(2, 10, 'Fully Functional');

            //chargeable behaviour
            const bulkGridHolder = page.locator('.ht_master .wtHolder').first();
            const gridSize = await bulkGridHolder.evaluate((element: HTMLElement) => ({
                width: element.clientWidth,
                maxScroll: element.scrollWidth - element.clientWidth
            }));
            for (let left = 0; left <= gridSize.maxScroll; left += gridSize.width) {
                await bulkGridHolder.evaluate((element: HTMLElement, scrollLeft: number) => {
                    element.scrollLeft = scrollLeft;
                }, left);
                await page.waitForTimeout(200);
                console.log('Grid column headers:', left, await page.locator('[role="columnheader"]').evaluateAll(headers => headers.map(header => header.textContent?.trim())));
            }
            await bulkGridHolder.evaluate((element: HTMLElement, scrollLeft: number) => {
                element.scrollLeft = scrollLeft;
            }, gridSize.maxScroll);
            await page.waitForTimeout(10000);
            await bulkEquipmentPage.clickOnCell(bulkEquipmentPage.chargeableBehaviourFirstRow);
            await page.waitForTimeout(3000);
            await bulkEquipmentPage.selectOption('Not Chargeable');
            await page.waitForTimeout(1000);
            await bulkEquipmentPage.clickSelectOptionApplyButton();
            await bulkEquipmentPage.verifyCellValue(2, 54, 'Not Chargeable');



            await bulkEquipmentPage.clickOnSave();
            await page.waitForTimeout(5000);
            await addEquipment.verifyToast('Done!', 'Information has been saved successfully');

        })

        // after add asset verify the grid 
        await test.step(' after add asset verify the grid ', async () => {

            await page.waitForLoadState('networkidle');
            await page.waitForTimeout(5000);
            await equipmentList.gotoEquipmentList();
            await equipmentList.loadTime(
                equipmentList.assetGrid,
                'Asset Data'
            );
            await equipmentList.verifyAssetLoadTime();
            await equipmentList.selectDefaultView('Default View');
            // await equipmentList.enterEquipmentName(uniqueDescription);
            await equipmentList.enterEquipmentName(filtervalue);
            // await equipmentList.verifyAssetPresence(uniqueDescription);
            await equipmentList.verifyField(equipmentList.equipmentNameFirstRow, filtervalue, "Equipment Name");
            await equipmentList.verifyField(equipmentList.equipmentTypeFirstRow, "", "Equipment Type")
            await equipmentList.verifyField(equipmentList.currentLocationFirstRow, "", "Current Location");
            await equipmentList.verifyField(equipmentList.detailedLocationFirstRow, "", "Detailed Location")
            await equipmentList.verifyField(equipmentList.equipmentTagNumberFirstRow, filtervalue, "Equipment Tag Number");
            await equipmentList.scrollToStatusFilter();
            await equipmentList.verifyField(equipmentList.equipmentImageFirstRow, "", "Equipment Image");
            await equipmentList.verifyField(equipmentList.homeLocationFirstRow, "", "Home Location");
            await equipmentList.verifyField(equipmentList.statusFirstRow, "Available/Checked In", "Status");
            await equipmentList.verifyField(equipmentList.revenueGroupFirstRow, "TestingUAT", "Revenue Group");

            await equipmentList.scrollToRevenueGroupToCreatedDateFirstRow();
            await equipmentList.verifyDateIsToday(equipmentList.createdDateFirstRow, "Created Date")
            await equipmentList.verifyField(equipmentList.createdByFirstRow, "chhaya", "Created By");
            await equipmentList.verifyField(equipmentList.modifiedDateFirstRow, "", "Modified Date");
            await equipmentList.verifyField(equipmentList.modifiedByFirstRow, "chhaya", "Modified By");
            await page.waitForTimeout(2000);
            await equipmentList.scrollToModifiedDateFirstRow();
            await equipmentList.verifyField(equipmentList.equipmentIDFirstRow, "", "Equipment ID");
            equipmentID = await equipmentList.getValue(equipmentList.equipmentIDFirstRow)
            console.log('eequipmentid', equipmentID)
            await equipmentList.verifyEquipmentIDNotBlank();

            // await page.waitForTimeout(2000);


            await page.waitForTimeout(10000);



        })

        // Check update form ---Verify that all values entered during asset creation are correctly displayed on the Update Asset form, including the created date and time.
        await test.step(`Verify that all values entered during asset creation are correctly displayed on the Update Asset form, including the created date and time.`, async () => {
            // await leftNav.goToAddEquipment();
            //  await page.waitForTimeout(8000);
            await equipmentList.gotoEquipmentList();
            await equipmentList.verifyAssetLoadTime();

            await equipmentList.selectDefaultView('Default View');
            await equipmentList.enterEquipmentName(filtervalue);
            await equipmentList.clickEplisButton();
            await equipmentList.clickEditIcon();
            await page.waitForTimeout(8000);
            await equipmentList.verifyTheUpdateHeading();
            await addEquipment.verifyInputTextValue(addEquipment.updateFormEquipmentName, filtervalue);
            await page.waitForTimeout(5000);
            await addEquipment.verifyInputTextValue(addEquipment.updateEquipmentTagNo, filtervalue);
            await addEquipment.verifyDropdownValue(addEquipment.revenueGroup, 'TestingUAT');
            // await addEquipment.verifyDropdownValue(addEquipment.NLRDropdown, nlr);
            // await addEquipment.verifyDropdownValue(addEquipment.condition, '×Fully Functional')
            //  await addEquipment.verifyDropdownValue(addEquipment.equipmentID, equipmentID)
            // await addEquipment.verifyDropdownValue(addEquipment.equipmentID, 'AST202621139')
            await addEquipment.clickOnAdditionalInfo();
            await addEquipment.verifyInputTextValue(addEquipment.equipmentID, equipmentID)

            await addEquipment.clickOnUpdate();
            await addEquipment.verifyToast('Done!', 'Information has been saved successfully');





        });


        // //after update all values verify the all values on asset view form 
        // //verify the all values on asset view form 
        await test.step(`verify the asset view form`, async () => {
            await equipmentList.selectDefaultView('Default View');
            await equipmentList.enterEquipmentNameClear()
            await equipmentList.enterEquipmentName(filtervalue);
            await equipmentList.clickEplisButton();
            await equipmentList.clickViewIcon();
            await page.waitForTimeout(8000);
            // await equipmentList.verifyTheUpdateHeading();

            // Verify Equipment Details
            await assetView.verifyField(assetView.equipmentNameValue, uniqueDescription);
            await assetView.verifyField(assetView.equipmentTypeValue, 'Consumables>Cold Weather Gloves');
            await assetView.verifyField(assetView.currentLocationValue, 'Automation_location_Chhaya');
            await assetView.verifyField(assetView.equipmentTagNumberValue, uniqueDescription);
            await assetView.verifyField(assetView.homeLocationValue, 'Automation_location_Chhaya');
            await assetView.verifyField(assetView.statusValue, 'Available/Checked In');
            await assetView.verifyField(assetView.revenueGroupExpenditureOrgValue, 'TestingUAT');
            await assetView.verifyField(assetView.conditionValue, 'Fully Functional');
            await assetView.verifyField(assetView.createdByValue, 'chhaya');
            await assetView.verifyField(assetView.modifiedByValue, '');
            await assetView.verifyField(assetView.modifiedDateValue, "")
            await equipmentList.verifyDateIsToday(assetView.createdDateValue, "Create Date")

            await assetView.verifyField(assetView.equipmentIdValue, equipmentID);




            await addEquipment.clickOnCancel();






        })





    })


})