import { LeftNavigationBar } from 'pages/navigation/LeftNavigationBar';
import { test, expect } from '../fixtures/authFixture';
import { CreateEquipmentTypeConfigPage } from 'pages/equipment/CreateEquipmentTypeConfigPage';
import { AddEquipmentPage } from 'pages/equipment/AddEquipmentPage';
import { EquipmentTypeConfigurationTablePage } from 'pages/equipment/EquipmentTypeConfigurationTablePage';
import { CreateLocationsPage } from 'pages/administration/locationMaster/CreateLocationsPage';
import { LocationListPage } from 'pages/administration/locationMaster/LocationListPage';
import { unlink } from 'fs';
import { create } from 'domain';

test.describe('Create equipment config ', () => {


    // // Create - The Create equipment config
    test('Create - The Create equipment config ', async ({ page, data, homePage }) => {
        const leftNav = new LeftNavigationBar(page);
        const equipmentTypeConfigurationTablePage = new EquipmentTypeConfigurationTablePage(page);
        const createEquipmentTypeConfig = new CreateEquipmentTypeConfigPage(page);
        const addEquipment = new AddEquipmentPage(page);
        const createLocationPage = new CreateLocationsPage(page);
        const locationListPage = new LocationListPage(page);

        let equipmentRateText: string = '';
        let uniqueDescription: string = '';
        await test.step('Get unique description', async () => {
            uniqueDescription = await addEquipment.getUniqueDescription(); // Generate unique description and store in variable;
        });


        let uniqueLocation: string = '';

        await test.step('Get unique description', async () => {
            uniqueLocation = await createLocationPage.getUniqueDescription(); // Generate unique description and store in variable;
        });



        await leftNav.goToAddEquipment();

        // // location add - 
        await test.step('create location', async () => {

            await leftNav.goToAddEquipment();
            // await addEquipment.enterEquipmentName(uniqueLocation);
            await createLocationPage.gotoLocation();
            await createLocationPage.clickCreateButton();
            // await createLocationPage.verifyModelTille();
            await page.waitForTimeout(5000);
            await createLocationPage.enterLocationName(uniqueLocation);
            await createLocationPage.enterLocationCode(uniqueLocation);
            await createLocationPage.enterDescription(uniqueLocation);
            await createLocationPage.selectPrimaryLocationhead(data.location.primaryLocationhead)
            await createLocationPage.enterAddressLine1(uniqueLocation)
            await createLocationPage.enterAddressLine2(uniqueLocation)
            await createLocationPage.enterCountry(data.location.country)
            await createLocationPage.enterRegion(data.location.region)
            await createLocationPage.enterSubRegion(data.location.subRegion)
            await createLocationPage.enterCity(data.location.city)
            await createLocationPage.enterPostCode(data.location.postCode);
            await createLocationPage.selectAlternateLocationHead(data.location.alternateLocationHead)
            await createLocationPage.setInventoryLocationToggel(true);
            await createLocationPage.selectCostCenter(data.location.costCenter);
            await createLocationPage.selectUsers(data.location.users)
            await createLocationPage.clicklocationNameLocalizationInfoSection()
            await createLocationPage.enterlocalizedLocationName(data.location.locationName);
            await createLocationPage.selectLangauge(data.location.language);
            await createLocationPage.save();
            await createLocationPage.verifyToast('Done!', 'Information has been saved successfully');
        })


        // // Verify  Grid
        await test.step('Verify Created Location Appears in Grid', async () => {
            console.log('verify all saved value show correct in grid')
            // await leftNav.goToAddEquipment();
            // await addEquipment.enterEquipmentName(uniqueLocation);
            await createLocationPage.gotoLocation();
            await locationListPage.selectDefaultView(data.location.customView)
            await locationListPage.filterLocationNameFilterInput(uniqueLocation)
        })

        // let uniqueLocationName = 'ALT1790575793680';
        let uniqueLocationName = uniqueLocation;

        // case -1 create new data and verify data in grid also
        await test.step(' case -1 create new data and verify data in grid also and create Rate should come as per mapping in equipment-rate configuration table', async () => {
            //equipmentRateText = await billingTransactionsPage.getEquipmentRateFirstRow();
            // await leftNav.goToEquipmentTypeConfigurationTable();
            // await leftNav.goToAddEquipment();

            // await addEquipment.enterEquipmentName(uniqueDescription)
            await createEquipmentTypeConfig.gotoEquipmentTypeConfigPage();


            // await leftNav.goToUploadEquipmentTypeConfiguration();
            await createEquipmentTypeConfig.verifyHeading();

            //select the location 
            await createEquipmentTypeConfig.clickOnLocationCell();
            await page.waitForTimeout(2000);
            await createEquipmentTypeConfig.selectLocation(uniqueLocationName);
            await createEquipmentTypeConfig.clickApplyButton();
            await createEquipmentTypeConfig.verifyCellValue(2, 2, uniqueLocationName);

            //select equipment type
            await createEquipmentTypeConfig.clickOnBillingCell();
            await page.waitForTimeout(2000);
            await createEquipmentTypeConfig.selectOption('Daily');
            await page.waitForTimeout(1000);
            await createEquipmentTypeConfig.clickSelectOptionApplyButton();
            await createEquipmentTypeConfig.verifyCellValue(2, 3, 'Daily');

            //

            // //currency
            // await createEquipmentTypeConfig.clickOnCurrencyCell();
            // await page.waitForTimeout(8000);
            // await createEquipmentTypeConfig.selectOption('USD');
            // await createEquipmentTypeConfig.clickApplyButton();
            // await createEquipmentTypeConfig.verifyCellValue(2, 4, 'USD');

            //NLR List Scope
            await createEquipmentTypeConfig.clickOnNlrListScopeCell();
            await page.waitForTimeout(3000);
            await createEquipmentTypeConfig.selectOption('All Regional NLRs');
            await page.waitForTimeout(1000);
            await createEquipmentTypeConfig.clickSelectOptionApplyButton();
            // await createEquipmentTypeConfig.clickSelectOptionNLRListScopeApplyButton();
            await createEquipmentTypeConfig.verifyCellValue(2, 5, 'All Regional NLRs');


            // select equipment type
            await createEquipmentTypeConfig.clickOnEquipmentTypeCell();
            await page.waitForTimeout(3000);
            //   await createEquipmentTypeConfig.clickLocationFirstRowEditCell();
            await createEquipmentTypeConfig.selectEquipmentType('Automation_Chhaya');
            // / await createEquipmentTypeConfig.clickApplyButton();
            // await createEquipmentTypeConfig.clickSelectOptionApplyButton();
            await createEquipmentTypeConfig.clickSelectEquipmentTypeApplyButton();
            await createEquipmentTypeConfig.verifyCellValue(2, 6, 'Automation_Chhaya');

            // select Daily rates
            // await createEquipmentTypeConfig.fillGridCell(2, 7, '12');
            // await page.waitForTimeout(3000);
            // await createEquipmentTypeConfig.verifyCellValue(2, 7, '12');
               await page.waitForTimeout(3000);
            //select Revenue group
            await createEquipmentTypeConfig.clickOnRevenueGroupCell();
            await page.waitForTimeout(3000);
            // await createEquipmentTypeConfig.selectOption('TestingUAT');
            // await page.waitForTimeout(1000);
            // await createEquipmentTypeConfig.clickSelectOptionApplyButton();
            // await createEquipmentTypeConfig.verifyCellValue(2, 8, 'TestingUAT');

            await createEquipmentTypeConfig.selectOption('CA000034-GCC-Global IT-Business Solution, GBL-IN');
            await page.waitForTimeout(1000);
            await createEquipmentTypeConfig.clickSelectOptionApplyButton();
            await createEquipmentTypeConfig.verifyCellValue(2, 8, 'CA000034-GCC-Global IT-Business Solution, GBL-IN');

            // select custodian
            await createEquipmentTypeConfig.clickOnEquipmentCustodian();
            await page.waitForTimeout(3000);
            await createEquipmentTypeConfig.selectOption('Aasman, Alex');
            await page.waitForTimeout(1000);
            await createEquipmentTypeConfig.clickSelectOptionApplyButton();
            await createEquipmentTypeConfig.verifyCellValue(2, 9, "Aasman, Alex (Alex.Aasman@test.com)");
            await page.waitForTimeout(2000);

            //select chargeable behaviour
            await page.waitForTimeout(2000);
            await createEquipmentTypeConfig.clickOnChargeableBehaviourCell();
            await page.waitForTimeout(3000);
            await createEquipmentTypeConfig.selectOption('Not Chargeable');
            await page.waitForTimeout(1000);
            await createEquipmentTypeConfig.clickSelectOptionApplyButton();
            await createEquipmentTypeConfig.verifyCellValue(2, 10, 'Not Chargeable');



            // save button
            await createEquipmentTypeConfig.save();
            await createEquipmentTypeConfig.verifyToast('Done!', 'Information has been saved successfully');
            await page.waitForTimeout(2000);


            //equipmentRateText = await billingTransactionsPage.getEquipmentRateFirstRow();
            // await leftNav.goToEquipmentTypeConfigurationTable();
            await leftNav.goToEquipmentTypeConfigurationTablePage();

            await equipmentTypeConfigurationTablePage.clickLocationFirstRowEditCell();
            // await equipmentTypeConfigurationTablePage.enterEquipmentLocation('Automation_location_Chhaya');
            await equipmentTypeConfigurationTablePage.enterEquipmentLocation(uniqueLocationName);
            await equipmentTypeConfigurationTablePage.clickEquipmentLocationCheckbox();
            await equipmentTypeConfigurationTablePage.clickApplyButton();
            // await equipmentTypeConfigurationTablePage.verifyField(equipmentTypeConfigurationTablePage.locationFirstRow, "Automation_location_Chhaya", "Location");
            await equipmentTypeConfigurationTablePage.verifyField(equipmentTypeConfigurationTablePage.locationFirstRow, uniqueLocationName, "Location");

            await equipmentTypeConfigurationTablePage.verifyField(equipmentTypeConfigurationTablePage.billingFrequencyFirstRow, "Daily", "Billing Frequency");
            //    await equipmentTypeConfigurationTablePage.verifyField(equipmentTypeConfigurationTablePage.nlrListScopeFirstRow, "All Regional NLRs", "NLR List Scope")
            await equipmentTypeConfigurationTablePage.verifyField(equipmentTypeConfigurationTablePage.equipmentTypeFirstRow, "Automation_Chhaya", "Equipment Type");

            //  verify rate
            // await equipmentTypeConfigurationTablePage.verifyDailyRates(equipmentRateText);
            await equipmentTypeConfigurationTablePage.verifyField(equipmentTypeConfigurationTablePage.dailyRatesFirstRow, "12.00", "Daily Rates");

            // verify  Revenue Group/Expenditure Org
            await equipmentTypeConfigurationTablePage.verifyField(equipmentTypeConfigurationTablePage.revenueGroupExpenditureOrgFirstRow, "TestingUAT", "Revenue Group/Expenditure Org");

            //scroll 
            await equipmentTypeConfigurationTablePage.scrollToRevenueGroupFirstRow();

            // verify  custodian
            await equipmentTypeConfigurationTablePage.verifyField(equipmentTypeConfigurationTablePage.equipmentCustodianFirstRow, "Aasman, Alex (Alex.Aasman@test.com)", "Equipment Custodian");
            await equipmentTypeConfigurationTablePage.verifyField(equipmentTypeConfigurationTablePage.notChargeableFirstRow, "Not Chargeable", "Chargeable Behaviour")

            // verify  link
            await equipmentTypeConfigurationTablePage.verifyField(equipmentTypeConfigurationTablePage.linkFirstRow, "", "");


            // verify  Non-Labor Resource ID
            await equipmentTypeConfigurationTablePage.verifyField(equipmentTypeConfigurationTablePage.nonLaborResourceIDFirstRow, "", "Non-Labor Resource ID");

            // verify  Non-Labor Resource Code
            await equipmentTypeConfigurationTablePage.verifyField(equipmentTypeConfigurationTablePage.nonLaborResourceCodeFirstRow, "", "Non-Labor Resource Code");

            // verify  Non-Labor Resource Org
            await equipmentTypeConfigurationTablePage.verifyField(equipmentTypeConfigurationTablePage.nonLaborResourceOrganizationFirstRow, "", "Non-Labor Resource Organization");

            //  scroll -  
            await equipmentTypeConfigurationTablePage.scrollToCreatedDateFirstRow();

            //  Rates Date From
            await equipmentTypeConfigurationTablePage.verifyField(equipmentTypeConfigurationTablePage.ratesDateFromFirstRow, "", "Rates Date From");


            //  Rates Date To
            await equipmentTypeConfigurationTablePage.verifyField(equipmentTypeConfigurationTablePage.ratesDateToFirstRow, "", "Rates Date To");

            //  Create By From
            await equipmentTypeConfigurationTablePage.verifyField(equipmentTypeConfigurationTablePage.createdByFirstRow, "chhaya", "Created By");

            //  create Date
            // await equipmentTypeConfigurationTablePage.verifyCreatedDate();
            await equipmentTypeConfigurationTablePage.verifyDateIsToday(equipmentTypeConfigurationTablePage.createdDateFirstRow, "Created Date")

            //   Modified By
            await equipmentTypeConfigurationTablePage.verifyField(equipmentTypeConfigurationTablePage.modifiedByFirstRow, "", "Modified By");

            //   Modified Date - empty
            await equipmentTypeConfigurationTablePage.verifyField(equipmentTypeConfigurationTablePage.modifiedDateFirstRow, "", "Modified Date");
        })


        //case -2 update data - check modified date and name come
        await test.step('case -2 update data - check modified date and name come and Rate should come as per mapping in equipment-rate configuration table', async () => {
            //equipmentRateText = await billingTransactionsPage.getEquipmentRateFirstRow();
            // await leftNav.goToEquipmentTypeConfigurationTable();
            // await leftNav.goToAddEquipment();

            // await addEquipment.enterEquipmentName(uniqueDescription)
            await createEquipmentTypeConfig.gotoEquipmentTypeConfigPage();


            // await leftNav.goToUploadEquipmentTypeConfiguration();
            await createEquipmentTypeConfig.verifyHeading();
            await createEquipmentTypeConfig.clickOnLocationCell();
            await page.waitForTimeout(2000);
            // await createEquipmentTypeConfig.selectLocation('Automation_location_Chhaya');
            await createEquipmentTypeConfig.selectLocation(uniqueLocationName);

            await createEquipmentTypeConfig.clickApplyButton();
            // await createEquipmentTypeConfig.verifyCellValue(2, 2, 'Automation_location_Chhaya');
            await createEquipmentTypeConfig.verifyCellValue(2, 2, uniqueLocationName);

            await createEquipmentTypeConfig.clickOnBillingCell();
            await page.waitForTimeout(2000);
            await createEquipmentTypeConfig.selectOption('Daily');
            await page.waitForTimeout(1000);
            await createEquipmentTypeConfig.clickSelectOptionApplyButton();
            await createEquipmentTypeConfig.verifyCellValue(2, 3, 'Daily');

            //

            // //currency
            // await createEquipmentTypeConfig.clickOnCurrencyCell();
            // await page.waitForTimeout(8000);
            // await createEquipmentTypeConfig.selectOption('USD');
            // await createEquipmentTypeConfig.clickApplyButton();
            // await createEquipmentTypeConfig.verifyCellValue(2, 4, 'USD');

            //NLR List Scope
            await createEquipmentTypeConfig.clickOnNlrListScopeCell();
            await page.waitForTimeout(3000);
            await createEquipmentTypeConfig.selectOption('All Regional NLRs');
            await page.waitForTimeout(1000);
            await createEquipmentTypeConfig.clickSelectOptionApplyButton();
            await createEquipmentTypeConfig.verifyCellValue(2, 5, 'All Regional NLRs');


            // equipment type
            await createEquipmentTypeConfig.clickOnEquipmentTypeCell();
            await page.waitForTimeout(3000);
            //   await createEquipmentTypeConfig.clickLocationFirstRowEditCell();
            await createEquipmentTypeConfig.selectEquipmentType('Automation_Chhaya');
            // / await createEquipmentTypeConfig.clickApplyButton();
            // await createEquipmentTypeConfig.clickSelectOptionApplyButton();
            await createEquipmentTypeConfig.clickSelectEquipmentTypeApplyButton();
            await createEquipmentTypeConfig.verifyCellValue(2, 6, 'Automation_Chhaya');

            // Daily rates
            await createEquipmentTypeConfig.fillGridCell(2, 7, '12');
            await page.waitForTimeout(3000);
            await createEquipmentTypeConfig.verifyCellValue(2, 7, '12');

            //Revenue group
            await createEquipmentTypeConfig.clickOnRevenueGroupCell();
            await page.waitForTimeout(3000);
            await createEquipmentTypeConfig.selectOption('TestingUAT');
            await page.waitForTimeout(1000);
            await createEquipmentTypeConfig.clickSelectOptionApplyButton();
            await createEquipmentTypeConfig.verifyCellValue(2, 8, 'TestingUAT');

            // custodian
            await createEquipmentTypeConfig.clickOnEquipmentCustodian();
            await page.waitForTimeout(3000);
            await createEquipmentTypeConfig.selectOption('Aasman, Alex');
            await page.waitForTimeout(1000);
            await createEquipmentTypeConfig.clickSelectOptionApplyButton();
            await createEquipmentTypeConfig.verifyCellValue(2, 9, "Aasman, Alex (Alex.Aasman@test.com)");
            await page.waitForTimeout(2000);

            //chargeable behaviour
            await page.waitForTimeout(2000);
            await createEquipmentTypeConfig.clickOnChargeableBehaviourCell();
            await page.waitForTimeout(3000);
            await createEquipmentTypeConfig.selectOption('Not Chargeable');
            await page.waitForTimeout(1000);
            await createEquipmentTypeConfig.clickSelectOptionApplyButton();
            await createEquipmentTypeConfig.verifyCellValue(2, 10, 'Not Chargeable');



            // save button
            await createEquipmentTypeConfig.save();
            await createEquipmentTypeConfig.verifyToast('Done!', 'Information has been saved successfully');
            await page.waitForTimeout(2000);



            //equipmentRateText = await billingTransactionsPage.getEquipmentRateFirstRow();
            // await leftNav.goToEquipmentTypeConfigurationTable();
            await leftNav.goToEquipmentTypeConfigurationTablePage();

            await equipmentTypeConfigurationTablePage.clickLocationFirstRowEditCell();
            // await equipmentTypeConfigurationTablePage.enterEquipmentLocation('Automation_location_Chhaya');
            await equipmentTypeConfigurationTablePage.enterEquipmentLocation(uniqueLocationName);
            await equipmentTypeConfigurationTablePage.clickEquipmentLocationCheckbox();
            await equipmentTypeConfigurationTablePage.clickApplyButton();
            // await equipmentTypeConfigurationTablePage.verifyField(equipmentTypeConfigurationTablePage.locationFirstRow, "Automation_location_Chhaya", "Location");
            await equipmentTypeConfigurationTablePage.verifyField(equipmentTypeConfigurationTablePage.locationFirstRow, uniqueLocationName, "Location");

            await equipmentTypeConfigurationTablePage.verifyField(equipmentTypeConfigurationTablePage.billingFrequencyFirstRow, "Daily", "Billing Frequency");
            //  await equipmentTypeConfigurationTablePage.verifyField(equipmentTypeConfigurationTablePage.nlrListScopeFirstRow, "All Regional NLRs", "NLR List Scope")

            await equipmentTypeConfigurationTablePage.verifyField(equipmentTypeConfigurationTablePage.equipmentTypeFirstRow, "Automation_Chhaya", "Equipment Type");
            //  verify rate
            // await equipmentTypeConfigurationTablePage.verifyDailyRates(equipmentRateText);
            await equipmentTypeConfigurationTablePage.verifyField(equipmentTypeConfigurationTablePage.dailyRatesFirstRow, "12.00", "Daily Rates");
            // verify  Revenue Group/Expenditure Org
            await equipmentTypeConfigurationTablePage.verifyField(equipmentTypeConfigurationTablePage.revenueGroupExpenditureOrgFirstRow, "TestingUAT", "Revenue Group/Expenditure Org");
            //scroll 
            await equipmentTypeConfigurationTablePage.scrollToRevenueGroupFirstRow();
            // verify  custodian
            await equipmentTypeConfigurationTablePage.verifyField(equipmentTypeConfigurationTablePage.equipmentCustodianFirstRow, "Aasman, Alex (Alex.Aasman@test.com)", "Equipment Custodian");
            await equipmentTypeConfigurationTablePage.verifyField(equipmentTypeConfigurationTablePage.notChargeableFirstRow, "Not Chargeable", "Chargeable Behaviour")
            // verify  link
            await equipmentTypeConfigurationTablePage.verifyField(equipmentTypeConfigurationTablePage.linkFirstRow, "", "");
            // verify  Non-Labor Resource ID
            await equipmentTypeConfigurationTablePage.verifyField(equipmentTypeConfigurationTablePage.nonLaborResourceIDFirstRow, "", "Non-Labor Resource ID");
            // verify  Non-Labor Resource Code
            await equipmentTypeConfigurationTablePage.verifyField(equipmentTypeConfigurationTablePage.nonLaborResourceCodeFirstRow, "", "Non-Labor Resource Code");
            // verify  Non-Labor Resource Org
            await equipmentTypeConfigurationTablePage.verifyField(equipmentTypeConfigurationTablePage.nonLaborResourceOrganizationFirstRow, "", "Non-Labor Resource Organization");
            //  scroll -  
            await equipmentTypeConfigurationTablePage.scrollToCreatedDateFirstRow();
            //  Rates Date From
            await equipmentTypeConfigurationTablePage.verifyField(equipmentTypeConfigurationTablePage.ratesDateFromFirstRow, "", "Rates Date From");
            //  Rates Date To
            await equipmentTypeConfigurationTablePage.verifyField(equipmentTypeConfigurationTablePage.ratesDateToFirstRow, "", "Rates Date To");
            //  Create By From
            await equipmentTypeConfigurationTablePage.verifyField(equipmentTypeConfigurationTablePage.createdByFirstRow, "chhaya", "Created By");
            //  create Date
            // await equipmentTypeConfigurationTablePage.verifyCreatedDate();
            await equipmentTypeConfigurationTablePage.verifyDateIsToday(equipmentTypeConfigurationTablePage.createdDateFirstRow, "Created Date")

            //   Modified By
            await equipmentTypeConfigurationTablePage.verifyField(equipmentTypeConfigurationTablePage.modifiedByFirstRow, "chhaya", "Modified By");
            //   Modified Date
            // await equipmentTypeConfigurationTablePage.verifyModifiedDate();
            await equipmentTypeConfigurationTablePage.verifyDateIsToday(equipmentTypeConfigurationTablePage.modifiedDateFirstRow, "Modified Date");

        })





    })


    //Verify that duplicate values are not displayed in the Billing Frequency field in the Equipment Configuration table.
    test('Verify that duplicate values are not displayed in the Billing Frequency field in the Equipment Configuration table. ', async ({ page, data, homePage }) => {
        const leftNav = new LeftNavigationBar(page);
        const equipmentTypeConfigurationTablePage = new EquipmentTypeConfigurationTablePage(page);
        const createEquipmentTypeConfig = new CreateEquipmentTypeConfigPage(page);
        const addEquipment = new AddEquipmentPage(page);
        const createLocationPage = new CreateLocationsPage(page);
        const locationListPage = new LocationListPage(page);

        let equipmentRateText: string = '';
        let uniqueDescription: string = '';
        await test.step('Get unique description', async () => {
            uniqueDescription = await addEquipment.getUniqueDescription(); // Generate unique description and store in variable;
        });


        let uniqueLocation: string = '';

        await test.step('Get unique description', async () => {
            uniqueLocation = await createLocationPage.getUniqueDescription(); // Generate unique description and store in variable;
        });

        await leftNav.goToAddEquipment();
        // await addEquipment.enterEquipmentName(uniqueLocation);




        //  create new data
        await test.step('create Rate should come as per mapping in equipment-rate configuration table', async () => {
            //equipmentRateText = await billingTransactionsPage.getEquipmentRateFirstRow();
            // await leftNav.goToEquipmentTypeConfigurationTable();
            // await leftNav.goToAddEquipment();

            // await addEquipment.enterEquipmentName(uniqueDescription)
            await createEquipmentTypeConfig.gotoEquipmentTypeConfigPage();


            // await leftNav.goToUploadEquipmentTypeConfiguration();
            await createEquipmentTypeConfig.verifyHeading();


            await createEquipmentTypeConfig.clickOnBillingCell();
            await page.waitForTimeout(2000);
            // await createEquipmentTypeConfig.selectOption('Daily');
            await createEquipmentTypeConfig.verifyBillingFrequencyOptionsAreUnique('Daily');
            // await page.waitForTimeout(5000);
            // await createEquipmentTypeConfig.selectOption('Daily');
            await page.waitForTimeout(2000);
            await createEquipmentTypeConfig.clickSelectOptionApplyButton();
            await page.waitForTimeout(1000);
            await createEquipmentTypeConfig.verifyCellValue(2, 3, 'Daily');
            await page.waitForTimeout(1000);

            // await createEquipmentTypeConfig.clickSelectOptionApplyButton();
            // await createEquipmentTypeConfig.verifyCellValue(2, 3, 'Daily');

            await createEquipmentTypeConfig.clickOnEquipmentCustodian();
            await page.waitForTimeout(3000);
            await createEquipmentTypeConfig.selectOption('Aasman, Alex');
            await page.waitForTimeout(1000);


            await createEquipmentTypeConfig.verifySelectedCustodian('Aasman, Alex','Alex.Aasman@test.com');
            await createEquipmentTypeConfig.clickSelectOptionApplyButton();
            await page.waitForTimeout(2000);
            await createEquipmentTypeConfig.verifyCellValue(2, 9, "Aasman, Alex (Alex.Aasman@test.com)");
            await page.waitForTimeout(2000);
            // save button





        })








    })

})