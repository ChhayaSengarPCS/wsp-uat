
import { CreateLocationsPage } from 'pages/administration/locationMaster/CreateLocationsPage';
import { test, expect } from '../fixtures/authFixture';
import { LeftNavigationBar } from '../pages/navigation/LeftNavigationBar';
import { AddEquipmentPage } from 'pages/equipment/AddEquipmentPage';
import { unlink } from 'fs';
import { CreateUserPage } from 'pages/manageUser/CreateUserPage';
import { UserGroupPage } from 'pages/tickets/UserGroupPage';
import { LableTranslationsPage } from 'pages/administration/LableTranslationsPage';




/**
 * Create Booking
 * --------------------------------
 */
test.describe('Create Label translation', () => {

    // // // User should be able to create lable translation- Done message
    test('User should be able to create label translation - Done message', async ({ page, data, homePage }) => {

        const leftNav = new LeftNavigationBar(page);

        const addEquipment = new AddEquipmentPage(page);

        const createUserGroupPage = new UserGroupPage(page);
        const lableTranslationsPage = new LableTranslationsPage(page)


        let uniqueName: string = '';
        await test.step('Get unique name', async () => {
            uniqueName = await createUserGroupPage.getUniqueName(); // Generate unique description and store in variable;
        });

        await test.step('Create Label translation', async () => {

            await leftNav.goToAddEquipment();
            await addEquipment.enterEquipmentName(uniqueName);
            await lableTranslationsPage.gotoLabelPage();

            await lableTranslationsPage.clickCreateButton();
            await page.waitForTimeout(3000);
            await lableTranslationsPage.enterKeyName(uniqueName);
            await page.waitForTimeout(3000);
            await lableTranslationsPage.enterKeyValue(uniqueName);
            await page.waitForTimeout(3000);
            await lableTranslationsPage.selectKeyLanguage('Arabic');
            await page.waitForTimeout(2000);

            await lableTranslationsPage.clickSaveButton();
            await createUserGroupPage.verifyToast('Done!', 'Information has been saved successfully')
            await page.waitForTimeout(5000);


            await lableTranslationsPage.filterByKeyName(uniqueName);

            await lableTranslationsPage.verifyField(lableTranslationsPage.keyNameFirstRow, uniqueName, 'Key Name');
            await lableTranslationsPage.verifyField(lableTranslationsPage.keyValueFirstRow, uniqueName, 'Key Value');
            await lableTranslationsPage.verifyField(lableTranslationsPage.keyLanguageFirstRow, 'Arabic', 'Language');
            await page.waitForTimeout(2000);
            await lableTranslationsPage.filterByClearKeyName();
            await lableTranslationsPage.verifyShowRecordsDropdown();





        })

    //  


    })
})