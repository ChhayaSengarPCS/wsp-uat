
import { TicketPriority } from 'pages/tickets/TicketPriorityPage';
import { test, expect } from '../fixtures/authFixture';
import { LeftNavigationBar } from '../pages/navigation/LeftNavigationBar';
import { AddEquipmentPage } from 'pages/equipment/AddEquipmentPage';
import { CreateLocationsPage } from 'pages/administration/locationMaster/CreateLocationsPage';
import { TicketTypePage } from 'pages/tickets/TicketTypePage';
import { CreateEquipmentTypePage } from 'pages/administration/CreateEquipmentTypePage';





/**
 * Create Booking
 * --------------------------------
 */
test.describe('Create Ticket Type', () => {

    test('User should be able to Ticket Type', async ({ page, data, homePage }) => {

        const leftNav = new LeftNavigationBar(page);

        const addEquipment = new AddEquipmentPage(page);
        const prioritySet = new TicketPriority(page);
        const createLocationPage = new CreateLocationsPage(page)
        const ticketTypePage = new TicketTypePage(page);
        const equipmentTypePage = new CreateEquipmentTypePage(page);


        // Declare requisitionNumber at test scope so it can be reused in later steps
        //let requisitionNumber: string = ''; 
        let uniqueDescription: string = '';

        await test.step('Get unique description', async () => {
            uniqueDescription = await addEquipment.getUniqueDescription(); // Generate unique description and store in variable;
        });

        await test.step('Add Asset', async () => {
            await leftNav.goToAddEquipment();
            await addEquipment.enterEquipmentName(uniqueDescription);
            // await addEquipment.selectEquipmentType(data.equipment.equipmentType)
        });



        let uniqueLocation: string = '';

        await test.step('Get unique description', async () => {
            uniqueLocation = await createLocationPage.getUniqueDescription(); // Generate unique description and store in variable;
        });


        let updateUniqueLocation: string = '';

        await test.step('Get unique description', async () => {
            updateUniqueLocation = await createLocationPage.getUpdateUniqueDescription(); // Generate unique description and store in variable;
        });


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

        //create equipment type
        
    //  create equipment type
    // Declare requisitionNumber at test scope so it can be reused in later steps
    let uniqueCategoryName: string = '';
    await test.step('Get unique description', async () => {
      uniqueCategoryName = await equipmentTypePage.getUniqueDescription(); // Generate unique description and store in variable;
    });

    let uniqueCategoryCode: string = '';
    await test.step('Get unique description', async () => {
      uniqueCategoryCode = await equipmentTypePage.getUniqueDescription(); // Generate unique description and store in variable;
    });
      // // Add Equipment Type
    await test.step('create Equipment Type', async () => {
    //   await leftNav.goToAddEquipment();
      await equipmentTypePage.gotoEquipmentType();
      await equipmentTypePage.clickCreateButton();
      await equipmentTypePage.verifyModalVisible();
      await page.waitForTimeout(5000);
      await equipmentTypePage.enterCategoryName(uniqueCategoryName);
      await equipmentTypePage.enterCategoryCode(uniqueCategoryCode);

      await equipmentTypePage.enableCascade();
      await equipmentTypePage.enableInventory();
      // await equipmentTypePage.enableLinkedAssets();
      await equipmentTypePage.clickFinancialInfoSection();
      await equipmentTypePage.fillEndOfLifeInput(data.equipmentType.endOfLife);
      await equipmentTypePage.selectEndOfLife(data.equipmentType.endOfLifeType);
      await equipmentTypePage.fillDepreciationInput(data.equipmentType.depreciationPercent);
      await equipmentTypePage.fillScrapValueInput(data.equipmentType.scrapValue);
      await equipmentTypePage.selectScrapValueType(data.equipmentType.scrapValueType);
      await equipmentTypePage.clickCategoryInfoSection();
      await equipmentTypePage.addLocalizationCategoryNameInput(data.equipmentType.categoryNameforLanguage)
      await equipmentTypePage.selectLangauge(data.equipmentType.language);
      await equipmentTypePage.saveAndVerify();
      await equipmentTypePage.verifyToast('Done!', 'Information has been saved successfully');


    })


        //ticket type add 
        await test.step('ticket type update', async () => {
            await ticketTypePage.gotoTicketTypePage();
            await page.waitForTimeout(2000);
            await ticketTypePage.fillTicketTypeInput('Ticket Type Automation')
            await page.waitForTimeout(5000);
            await ticketTypePage.verifyField(ticketTypePage.ticketTypeFirstRow, "Ticket Type Automation", "Ticket Type")
            await ticketTypePage.clickOnEditButton();
            await page.waitForTimeout(2000);
            await ticketTypePage.verifyOnUpdatePageHeading();
            const ticketTypeName = await ticketTypePage.getInputValue(ticketTypePage.ticketTypeInput)
            console.log('ticket type ---', ticketTypeName)
            expect('Ticket Type Automation').toBe(ticketTypeName);
            await page.waitForTimeout(5000);
            await ticketTypePage.clickOnEquipmentTypeAllSelectIcon();
            await page.waitForTimeout(2000);
            await ticketTypePage.clickOnLocationAllSelectIcon();
            await page.waitForTimeout(2000);
            // await ticketTypePage.clickOnCancelButton();
            await ticketTypePage.clickOnUpdateButton();
            await ticketTypePage.verifyToast('Done!', 'Information has been saved successfully')
             await page.waitForTimeout(2000);
            await ticketTypePage.fillTicketTypeInput('Ticket Type Automation')
            await ticketTypePage.verifyField(ticketTypePage.ticketTypeFirstRow, "Ticket Type Automation", "Ticket Type")




        })

        // // add priority 
        // await test.step('Update priority settings - low', async () => {
        //     await prioritySet.gotoPriority();
        //     await prioritySet.applyFilter('Low');
        //     await page.waitForTimeout(5000)
        //     await prioritySet.clickOnEditIcon();
        //     await prioritySet.verifyTheUpdateHeading();
        //     await page.waitForTimeout(5000)
        //     await prioritySet.selectAllAssetCategoriesIcon();
        //     await page.waitForTimeout(2000)
        //     await prioritySet.selectAllAssetLocationsIcon();
        //     await page.waitForTimeout(2000)
        //     await prioritySet.selectAllTicketTypeTcon();
        //     await page.waitForTimeout(2000)
        //     // await prioritySet.clickOnCancelButton();
        //     await prioritySet.clickOnUpdateButton();
        //     await prioritySet.verifyToast('Done!', 'Information has been saved successfully')

        // })

        // // add priority - medium
        // await test.step('Update priority settings -Medium1', async () => {
        //     await prioritySet.gotoPriority();
        //     await prioritySet.applyFilter('Medium1');
        //     await page.waitForTimeout(5000)
        //     await prioritySet.clickOnEditIcon();
        //     await prioritySet.verifyTheUpdateHeading();
        //     await page.waitForTimeout(5000)
        //     await prioritySet.selectAllAssetCategoriesIcon();
        //     await page.waitForTimeout(2000)
        //     await prioritySet.selectAllAssetLocationsIcon();
        //     await page.waitForTimeout(2000)
        //     // await prioritySet.selectAllTicketTypeTcon();
        //     //  await page.waitForTimeout(2000)
        //     // await prioritySet.clickOnCancelButton();
        //     await prioritySet.clickOnUpdateButton();
        //     await prioritySet.verifyToast('Done!', 'Information has been saved successfully')

        // })

        // // add priority - High
        // await test.step('Update priority settings - high', async () => {
        //     await prioritySet.gotoPriority();
        //     await prioritySet.applyFilter('High');
        //     await page.waitForTimeout(5000)
        //     await prioritySet.clickOnEditIcon();
        //     await prioritySet.verifyTheUpdateHeading();
        //     await page.waitForTimeout(5000)
        //     await prioritySet.selectAllAssetCategoriesIcon();
        //     await page.waitForTimeout(2000)
        //     await prioritySet.selectAllAssetLocationsIcon();
        //     await page.waitForTimeout(2000)
        //     //  await prioritySet.selectAllTicketTypeTcon();
        //     //  await page.waitForTimeout(2000)
        //     // await prioritySet.clickOnCancelButton();
        //     await prioritySet.clickOnUpdateButton();
        //     await prioritySet.verifyToast('Done!', 'Information has been saved successfully')

        // })








    })
})