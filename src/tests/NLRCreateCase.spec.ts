
import { CreateLocationsPage } from 'pages/administration/locationMaster/CreateLocationsPage';
import { test, expect } from '../fixtures/authFixture';
import { LeftNavigationBar } from '../pages/navigation/LeftNavigationBar';
import { AddEquipmentPage } from 'pages/equipment/AddEquipmentPage';
import { unlink } from 'fs';
import { CreateUserPage } from 'pages/manageUser/CreateUserPage';
import { ManageUserListPage } from 'pages/manageUser/ManageUserListPage';
import { ResetPasswordPage } from 'pages/manageUser/ResetPasswordPage';
import { EmailLogsPage } from 'pages/systemlogs/EmailLogsPage';
import { RecurringTicketsPage } from 'pages/tickets/RecurringTicketsPage';
import { MyNewBookingPage } from 'pages/newbooking/MyNewBookingPage';
import { ManageUserViewPage } from 'pages/manageUser/ManageUserViewPage';
import { ManagerUserEditPage } from 'pages/manageUser/ManageUserEditPage';
import { EquipmentListPage } from 'pages/equipment/EquipmentListPage';
import { createNLRPage } from 'pages/equipmentBooking/createNLRPage';
import { LocationListPage } from 'pages/administration/locationMaster/LocationListPage';



/**
 * Create Booking
 * --------------------------------
 */
test.describe('Create NLR', () => {

    // // User should be able to create location - Done message
    test('User should be able to create User - Done message and verify in grid also', async ({ page, data, homePage }) => {

        const leftNav = new LeftNavigationBar(page);

        const addEquipment = new AddEquipmentPage(page);
        const nlrPage = new createNLRPage(page);
        const createLocationPage = new CreateLocationsPage(page);
        const locationListPage = new LocationListPage(page);

        let uniqueLocation: string = '';

        await test.step('Get unique description', async () => {
            uniqueLocation = await createLocationPage.getUniqueDescription(); // Generate unique description and store in variable;
        });
          
        // let uniqueLocationName = uniqueLocation;
        //  create location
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
            // await createLocationPage.clicklocationNameLocalizationInfoSection()
            // await createLocationPage.enterlocalizedLocationName(data.location.locationName);
            // await createLocationPage.selectLangauge(data.location.language);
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
        const nlrLocationName = nlrPage.generateNlrLocationName();
        let nlrLocationNameUni = nlrLocationName;

        // // // Create User - 
        await test.step('Create NLR LIST', async () => {

            await leftNav.goToAddEquipment();
            await addEquipment.enterEquipmentName(uniqueLocationName);
            await page.waitForTimeout(2000)
            await leftNav.gotoNLR();
            await nlrPage.verifyHeading();
            await page.waitForTimeout(5000);

            // fill nlr oracle id
            await nlrPage.fillGridCell(2, 2, nlrLocationNameUni);
            await page.waitForTimeout(200)
            await nlrPage.verifyCellValue(2, 2, nlrLocationNameUni);

            // // fill set
            // await page.waitForTimeout(2000); 
            // await nlrPage.fillGridCell(2, 3, 'test-01');
            // await page.waitForTimeout(200)
            // await nlrPage.verifyCellValue(2, 3, 'test-01');

            await page.waitForTimeout(2000);

            // fill nlr name
            await nlrPage.fillGridCell(2, 4, nlrLocationNameUni);
            await page.waitForTimeout(2000)
            await nlrPage.verifyCellValue(2, 4, nlrLocationNameUni);
            await page.waitForTimeout(2000);

            //select labourResourceOrg
            await nlrPage.clickOnLabourResourceOrgFirstRow();
            await page.waitForTimeout(3000);
            await nlrPage.selectOption('WSP Global');
            await page.waitForTimeout(1000);
            await nlrPage.clickSelectOptionApplyButton();
            // await createEquipmentTypeConfig.clickSelectOptionNLRListScopeApplyButton();
            await nlrPage.verifyCellValue(2, 5, 'WSP Global');

            // fill rate
            await page.waitForTimeout(2000);
            await nlrPage.fillGridCell(2, 6, '12');
            await page.waitForTimeout(200)
            await nlrPage.verifyCellValue(2, 6, '12');
            await page.waitForTimeout(2000);


            // select expenditure
            await nlrPage.clickOnexpenditureFirstRow();
            await page.waitForTimeout(3000);
            await nlrPage.selectOption('Day');
            await page.waitForTimeout(1000);
            await nlrPage.clickSelectOptionApplyButton();
            // await createEquipmentTypeConfig.clickSelectOptionNLRListScopeApplyButton();
            await nlrPage.verifyCellValue(2, 7, 'Day');

            // select unit of measures
            await nlrPage.clickOnUnitOfMeasureFirstRowCell();
            await page.waitForTimeout(3000);
            await nlrPage.selectOption('Day');
            await page.waitForTimeout(1000);
            await nlrPage.clickSelectOptionApplyButton();
            // await createEquipmentTypeConfig.clickSelectOptionNLRListScopeApplyButton();
            await nlrPage.verifyCellValue(2, 8, 'Day');
            await page.waitForTimeout(2000);

            //select start date
            await nlrPage.clickOnStartDateFirstRowCell();
            await page.waitForTimeout(3000);
            await nlrPage.fillStartDate();
            await page.waitForTimeout(2000);


            // select the end date
            await nlrPage.clickOnEndDateFirstRowCell();
            await page.waitForTimeout(3000);
            await nlrPage.fillEndDate();
            await page.waitForTimeout(2000);

            //select the region(location)
            await nlrPage.clickOnLocationCell();
            await page.waitForTimeout(2000);
            await nlrPage.selectLocation(uniqueLocationName);
            await nlrPage.clickLocationApplyButton();
            await nlrPage.verifyCellValue(2, 11, uniqueLocationName);
            await page.waitForTimeout(2000);

            //select the currency
            await nlrPage.clickOnCurrencyCell();
            await page.waitForTimeout(3000);
            await nlrPage.selectOption('USD');
            await page.waitForTimeout(1000);
            await nlrPage.clickSelectOptionApplyButton();
            await nlrPage.verifyCellValue(2, 12, 'USD');
            await page.waitForTimeout(2000);

            await nlrPage.save();
            await nlrPage.verifyToast('Done!', 'Information has been saved successfully');
            await page.waitForTimeout(3000);

            // verify the nlr detail list data

            await leftNav.gotoNLRDetail();
            await page.waitForTimeout(2000);
            await nlrPage.filterByNlrOracleIDFilter(nlrLocationNameUni);
            await page.waitForTimeout(5000);
            await nlrPage.verifyField(nlrPage.nlrOracleID, nlrLocationNameUni, "NLR Oracle ID");
            await nlrPage.verifyField(nlrPage.nlrName, "", "Nlr Name")








        })

        test('check filter on location', async() => {
            
        })






    })

    test('check filter ', async({page, data, homePage}) => {
        const leftNav = new LeftNavigationBar(page);
        const addEquipment = new AddEquipmentPage(page);
        const nlrPage = new createNLRPage(page);

         // verify the nlr detail list data
           await leftNav.goToAddEquipment();
            // await addEquipment.enterEquipmentName(uniqueLocationName);
            await page.waitForTimeout(2000)

            await leftNav.gotoNLRDetail();
            await page.waitForTimeout(2000);
            await nlrPage.filterByNlrOracleIDFilter('NlR-test-ALT273');
            await page.waitForTimeout(5000);
            await nlrPage.verifyField(nlrPage.nlrOracleID, 'NlR-test-ALT273', "NLR Oracle ID");
            await nlrPage.verifyField(nlrPage.nlrName, "NlR-test-ALT273", "Nlr Name")
            await nlrPage.scrollToNLRNameToRegion();
            // Open the region picker, search for the location, and select it.
            await nlrPage.clickRegionFirstRowCell();
            await nlrPage.enterOnEquipmentLocation('ALT1791262816273')
            await nlrPage.clickOnEquipmentLocationCheckbox();
            await nlrPage.clickOnApplyButton();

            await page.waitForTimeout(10000);








    })



})