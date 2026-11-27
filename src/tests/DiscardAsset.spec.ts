import { AddEquipmentPage } from 'pages/equipment/AddEquipmentPage';
import { test, expect } from '../fixtures/authFixture';
import { LeftNavigationBar } from '../pages/navigation/LeftNavigationBar';
import { LostFoundEquipmentPage } from 'pages/equipment/LostFoudEquipmentPage';
import { EquipmentListPage } from 'pages/equipment/EquipmentListPage';
import { EmailLogsPage } from 'pages/systemlogs/EmailLogsPage';
import { LostFoundListPage } from 'pages/equipment/LostFoundEquipmentListPage';
import { DiscardEquipmentPage } from 'pages/equipment/DiscardEquipmentPage';
import { DiscardEquipmentListPage } from 'pages/equipment/DiscardEquipmentListPage';
import { DiscardedEquipmentViewPage } from 'pages/equipment/DiscardEquipmentViewPage';



test.describe('Create Discarded Asset', () => {



    test('User should be able to discard Asset from asset list', async ({ page, data, homePage }) => {
        const leftNav = new LeftNavigationBar(page);
        const addEquipment = new AddEquipmentPage(page);
        const equipmentListPage = new EquipmentListPage(page);
        const LostFoundEquipment = new LostFoundEquipmentPage(page);
        const lostFoundListPage = new LostFoundListPage(page);
        const emailLogs = new EmailLogsPage(page);
        const discardAssetPage = new DiscardEquipmentPage(page)
        const discardListPage = new DiscardEquipmentListPage(page);

        await leftNav.goToAddEquipment();

        let uniqueAssetName: string = '';

        await test.step('Get unique description', async () => {
            uniqueAssetName = await addEquipment.getUniqueDescription(); // Generate unique description and store in variable;
        });


        // Add Asset
        await test.step('Add Asset', async () => {
            await leftNav.goToAddEquipment();
            await addEquipment.enterEquipmentName(uniqueAssetName);
            await addEquipment.selectEquipmentType(data.equipment.equipmentType);
            await addEquipment.clickClearButtonForLocation();
            // await addEquipment.enterCurrentLocation(data.equipment.location);
            await addEquipment.selectCurrentLocation(data.equipment.location);
            await addEquipment.enterEquipmentTagNumber(uniqueAssetName);
            await addEquipment.selectHomeLocation(data.equipment.homeLocation);
            await addEquipment.selectStatus(data.equipment.status);
            await addEquipment.selectRevenueGroup(data.equipment.revenueGroup);
            await addEquipment.clickPurchaseInfoSection();
            await addEquipment.selectNotChargeable(data.equipment.notChargeable);
            await addEquipment.save();
            // await addEquipment.saveAndVerify();
            await leftNav.clickAssetManagementMenu();
        });

        // asset discard from - equipment list
        await test.step('Asset Discard form Asset screen', async () => {
            await leftNav.clickEquipmentList();
            await equipmentListPage.enterEquipmentName(uniqueAssetName);
            await equipmentListPage.scrollToStatusFilter();
            await equipmentListPage.verifyStatusFilter(data.equipment.status);
            await equipmentListPage.scrollToStatus();
            await equipmentListPage.verifyLinkEquipmentFilter("");

            // click on lost and found btn -   lost asset form Fill details - save - lost asset 
            await equipmentListPage.clickEllipsisButton();
            await discardAssetPage.clickDiscardOrSellButton();
            await discardAssetPage.verifyModalVisible();
            await discardAssetPage.enterRemarks('AutoTest');
            await discardAssetPage.selectReason('Damage/Write Off');
            await discardAssetPage.enterFinalRemarks("Final Remark");
            await discardAssetPage.enterDiscardDate();
            await discardAssetPage.clickUpdateBtn();
            await addEquipment.verifyToast('Done!', 'Information has been saved successfully');

            // // status - Damage/Write Off
            // await leftNav.clickEquipmentList();
            // await equipmentListPage.enterEquipmentName(uniqueAssetName);
            // await equipmentListPage.scrollToStatusFilter();
            // await equipmentListPage.verifyStatusFilter('Damage/Write Off');
            // await equipmentListPage.scrollToStatus();
            // await equipmentListPage.verifyLinkEquipmentFilter("");
        })


        // verify this asset does not exist in equipment list.
        await test.step(' verify this asset does not exist in equipment list.', async () => {
            await leftNav.clickEquipmentList();
            await equipmentListPage.enterEquipmentName(uniqueAssetName);
            await equipmentListPage.verifyAssetPresence(uniqueAssetName);

        })

        // // email Verify - discard asset
        await test.step('email verify - Discard Asset Case', async () => {
            // await emailLogs.gotoemail();
            await leftNav.goToEmailLogs();
            await emailLogs.enterEmailSubject(data.email.discardAssetEmailSubject);
            await emailLogs.verifyEmailSubject(data.email.discardAssetEmailSubject);
            await emailLogs.enterEmailTo(data.validUser.username);
            await emailLogs.verifyEmailTo(data.validUser.username);
            await emailLogs.validatedeliveredDate();
            await emailLogs.validateRecordCreationDate();
            // await emailLogs.scrollToEmailToFilterInput();
            // await emailLogs.verifyEmailCCFilter(';');

        })

        // // verify discard asset list
        await test.step('discarde asset list - ', async () => {
            await discardListPage.gotoDiscardlist();
            await equipmentListPage.selectDefaultView('Default View')
            await equipmentListPage.waitForGridToLoad();
            await discardListPage.filterByAssetName(uniqueAssetName)
            await discardListPage.verifyAssetName(uniqueAssetName)
            // await discardListPage.verifyAssetWiseRemark(data.discardAsset.assetWiseRemark);
            // await discardListPage.verifyTransactionNumber('20260519171636');
            await discardListPage.scrollToForRemarks();
            await discardListPage.verifyRemarks(data.discardAsset.remarks);
            await discardListPage.verifyPurchasePrice('0');
            await discardListPage.scrollToDiscardDate();
            await discardListPage.scrollValueOfAsset();
            await discardListPage.scrollToCategory();
            await discardListPage.scrollTolastknowLocation();
            await discardListPage.scrollToStatus();

            await discardListPage.verifyStatus(data.discardAsset.status);
            await discardListPage.scrollToDiscardedBy();
            await discardListPage.verifyDiscardedBy(data.validUser.user);


            await discardListPage.filterByAssetName(uniqueAssetName)
            await discardListPage.verifyAssetName(uniqueAssetName)


        })


        //  // Restore this asset after 
        // Verify Asset is Not Present in Discard List
        // verify Asset the present in Equipment List
       await test.step('Restore Discarded Asset – Verify Asset is Not Present in Discard List but present inEquipment List ', async () => {
            await discardListPage.gotoDiscardlist();
            await equipmentListPage.selectDefaultView('Default View')
            await equipmentListPage.waitForGridToLoad();
            await discardListPage.filterByAssetName(uniqueAssetName)
            await discardListPage.verifyAssetName(uniqueAssetName)


            // await discardListPage.filterByAssetName('1778936153992')
            // await discardListPage.verifyAssetName('1778936153992')
            // await discardListPage.verifyAssetWiseRemark('AutoTest');

            // Restore Asset
            await discardListPage.clickEllipsis();
            await discardListPage.clickRestore();
            await discardListPage.verifyRestoreHeading();
            await discardListPage.clickRestoreUpdateButton();
            await addEquipment.verifyToast('Done!', 'Information has been saved successfully');

            // verify this After restore discraded asset  - should not exit in discard list
            await discardListPage.gotoDiscardlist();
            await discardListPage.filterByAssetName(uniqueAssetName)
            await discardListPage.verifyAssetPresence(uniqueAssetName)

            // // verify this asset does exist in equipment list.
            await leftNav.clickEquipmentList();
            await equipmentListPage.gotoEquipmentList();
            await equipmentListPage.enterEquipmentName(uniqueAssetName);
            await equipmentListPage.verifyAsset(uniqueAssetName);
        })




    })




    // //  view form
    // test('User should be able to discard Asset from asset list - then verify the view form -', async ({ page, data, homePage }) => {
    //     const leftNav = new LeftNavigationBar(page);
    //     const addEquipment = new AddEquipmentPage(page);
    //     const equipmentListPage = new EquipmentListPage(page);
    //     const emailLogs = new EmailLogsPage(page);
    //     const discardAssetPage = new DiscardEquipmentPage(page)
    //     const discardListPage = new DiscardEquipmentListPage(page);
    //     const discardedViewPage = new DiscardedEquipmentViewPage(page);

    //     await leftNav.goToAddEquipment();

    //     let uniqueAssetName: string = '';

    //     await test.step('Get unique description', async () => {
    //         uniqueAssetName = await addEquipment.getUniqueDescription(); // Generate unique description and store in variable;
    //     });

    //     await test.step('Add Asset', async () => {
    //         await leftNav.goToAddEquipment();
    //         await addEquipment.enterEquipmentName(uniqueAssetName);
    //         await addEquipment.selectEquipmentType(data.equipment.equipmentType);
    //         await addEquipment.clickClearButtonForLocation();
    //         // await addEquipment.enterCurrentLocation(data.equipment.location);
    //         await addEquipment.selectCurrentLocation(data.equipment.location);
    //         await addEquipment.enterEquipmentTagNumber(uniqueAssetName);
    //         await addEquipment.selectHomeLocation(data.equipment.homeLocation);
    //         await addEquipment.selectStatus(data.equipment.status);
    //         await addEquipment.selectRevenueGroup(data.equipment.revenueGroup);
    //         await addEquipment.clickPurchaseInfoSection();
    //         await addEquipment.selectNotChargeable(data.equipment.notChargeable);
    //         await addEquipment.save();
    //         // await addEquipment.saveAndVerify();
    //         await leftNav.clickAssetManagementMenu();
    //     });

    //     // // asset discard from - equipment list
    //     await test.step('Asset Discard form Asset screen', async () => {
    //         await leftNav.clickEquipmentList();
    //         await equipmentListPage.enterEquipmentName(uniqueAssetName);
    //         await equipmentListPage.scrollToStatusFilter();
    //         await equipmentListPage.verifyStatusFilter(data.equipment.status);
    //         await equipmentListPage.scrollToStatus();
    //         await equipmentListPage.verifyLinkEquipmentFilter("");

    //         // click on lost and found btn -   lost asset form Fill details - save - lost asset 
    //         await equipmentListPage.clickEllipsisButton();
    //         await discardAssetPage.clickDiscardOrSellButton();
    //         await discardAssetPage.verifyModalVisible();
    //         await discardAssetPage.enterRemarks('AutoTest')
    //         await discardAssetPage.selectReason('Damage/Write Off')
    //         await discardAssetPage.enterFinalRemarks("Final Remark")
    //         await discardAssetPage.enterDiscardDate();
    //         await discardAssetPage.clickUpdateBtn();
    //         await addEquipment.verifyToast('Done!', 'Information has been saved successfully');

    //         // // status - Damage/Write Off
    //         // await leftNav.clickEquipmentList();
    //         // await equipmentListPage.enterEquipmentName(uniqueAssetName);
    //         // await equipmentListPage.scrollToStatusFilter();
    //         // await equipmentListPage.verifyStatusFilter('Damage/Write Off');
    //         // await equipmentListPage.scrollToStatus();
    //         // await equipmentListPage.verifyLinkEquipmentFilter("");
    //     })


    //     // // verify this asset does not exist in equipment list.
    //     await test.step(' verify this asset does not exist in equipment list.', async () => {
    //         await leftNav.clickEquipmentList();
    //         await equipmentListPage.enterEquipmentName(uniqueAssetName);
    //         await equipmentListPage.verifyAssetPresence(uniqueAssetName);

    //     })



    //     // // // verify discard asset list
    //     await test.step('discarde asset list - ', async () => {
    //         await discardListPage.gotoDiscardlist();
    //         await discardListPage.filterByAssetName(uniqueAssetName)
    //         await discardListPage.verifyAssetName(uniqueAssetName)
    //         await discardListPage.verifyAssetWiseRemark('AutoTest');
    //         // await discardListPage.verifyTransactionNumber('20260519171636');
    //          await discardedViewPage.clickEllipsisButton();
    //         await discardedViewPage.clickViewButton();
    //         await discardedViewPage.verifyModalVisible();

    //          await discardedViewPage.verifyEquipmentName(uniqueAssetName);
    //         await discardedViewPage.verifyEquipmentType(data.equipment.equipmentType);
    //         await discardedViewPage.verifyCurrentLocation(data.equipment.location);
    //         await discardedViewPage.verifyEquipmentTagNumber(uniqueAssetName);
    //         await discardedViewPage.verifyHomeLocation(data.equipment.homeLocation);
    //         await discardedViewPage.verifyStatus(data.equipment.status);
    //         // await discardedViewPage.verifyCondition(discardedViewFormData.condition);
    //         // await discardedViewPage.verifyCreatedBy(discardedViewFormData.createdBy);

    //     })






    //     // test.step('TC_016 - Verify All Populated Fields in View Form', async ({ }) => {

    //     //     const discardedViewFormData = {
    //     //         equipmentName: "AUTO1779084283380",
    //     //         equipmentType: "Consumables > Cold Weather Gloves",
    //     //         currentLocation: "_Testing Region > assetlocation231",
    //     //         detailedLocation: "",
    //     //         equipmentTagNumber: "AUTO1779084283380",
    //     //         equipmentImage: "",
    //     //         homeLocation: "Automation_location_Chhaya",
    //     //         status: "Damage/Write Off",
    //     //         revenueGroupOrExpenditureOrg: "",
    //     //         condition: "Fully Functional",
    //     //         geoLocation: "",
    //     //         linkedEquipmentOrComponent: "",
    //     //         createdBy: "ChhayaSengar",
    //     //         createdDate: "18/05/2026 11:36 am",
    //     //         modifiedBy: "ChhayaSengar",
    //     //         modifiedDate: "19/05/2026 10:46 pm",
    //     //         lastScannedBy: "",
    //     //         lastScannedDate: "",
    //     //         parentEquipment: "",
    //     //         ageOfEquipment: "",
    //     //         ble: "",
    //     //         cwipInvoiceId: "",
    //     //         equipmentId: "WSP-0000292",
    //     //         purchasePrice: "0.00",
    //     //         capitalizationPrice: "0.00",
    //     //     };
    //     //     await discardListPage.gotoDiscardlist();
    //     //     await discardListPage.filterByAssetName('AUTO1779084283380')
    //     //     await discardListPage.verifyAssetName('AUTO1779084283380')
    //     //     await discardListPage.verifyAssetWiseRemark('AutoTest');



    //     //     await discardedViewPage.clickEllipsisButton();
    //     //     await discardedViewPage.clickViewButton();
    //     //     await discardedViewPage.verifyModalVisible();

    //     //     // ===== Required / Populated Fields =====
    //     //     await discardedViewPage.verifyEquipmentName(discardedViewFormData.equipmentName);
    //     //     await discardedViewPage.verifyEquipmentType(discardedViewFormData.equipmentType);
    //     //     await discardedViewPage.verifyCurrentLocation(discardedViewFormData.currentLocation);
    //     //     await discardedViewPage.verifyEquipmentTagNumber(discardedViewFormData.equipmentTagNumber);
    //     //     await discardedViewPage.verifyHomeLocation(discardedViewFormData.homeLocation);
    //     //     await discardedViewPage.verifyStatus(discardedViewFormData.status);
    //     //     await discardedViewPage.verifyCondition(discardedViewFormData.condition);
    //     //     await discardedViewPage.verifyCreatedBy(discardedViewFormData.createdBy);
    //     //     await discardedViewPage.verifyCreatedDate(discardedViewFormData.createdDate);
    //     //     await discardedViewPage.verifyModifiedBy(discardedViewFormData.modifiedBy);
    //     //     await discardedViewPage.verifyModifiedDate(discardedViewFormData.modifiedDate);
    //     //     await discardedViewPage.verifyEquipmentId(discardedViewFormData.equipmentId);
    //     //     await discardedViewPage.verifyPurchasePriceCurrencyGrid(discardedViewFormData.purchasePrice);
    //     //     await discardedViewPage.verifyCapitalizationPriceCurrencyGrid(discardedViewFormData.capitalizationPrice);
    //     //     await discardedViewPage.clickCancelButton();

    //     //     await expect(
    //     //         page.locator('//h1[contains(text(),"Equipment Details")]')
    //     //     ).not.toBeVisible({ timeout: 10000 });

    //     // });









    // })


    // Restore check - this asset 


    test('User should be able to discard Restore check - this asset ', async ({ page, data, homePage }) => {
        const leftNav = new LeftNavigationBar(page);
        const addEquipment = new AddEquipmentPage(page);
        const equipmentListPage = new EquipmentListPage(page);
        const LostFoundEquipment = new LostFoundEquipmentPage(page);
        const lostFoundListPage = new LostFoundListPage(page);
        const emailLogs = new EmailLogsPage(page);
        const discardAssetPage = new DiscardEquipmentPage(page)
        const discardListPage = new DiscardEquipmentListPage(page);

        await leftNav.goToAddEquipment();

        let uniqueAssetName: string = '';

        await test.step('Get unique description', async () => {
            uniqueAssetName = await addEquipment.getUniqueDescription(); // Generate unique description and store in variable;
        });

        await test.step('Add Asset', async () => {
            await leftNav.goToAddEquipment();
            await addEquipment.enterEquipmentName(uniqueAssetName);
            await addEquipment.selectEquipmentType(data.equipment.equipmentType);
            await addEquipment.clickClearButtonForLocation();
            // await addEquipment.enterCurrentLocation(data.equipment.location);
            await addEquipment.selectCurrentLocation(data.equipment.location);
            await addEquipment.enterEquipmentTagNumber(uniqueAssetName);
            await addEquipment.selectHomeLocation(data.equipment.homeLocation);
            await addEquipment.selectStatus(data.equipment.status);
            await addEquipment.selectRevenueGroup(data.equipment.revenueGroup);
            await addEquipment.clickPurchaseInfoSection();
            await addEquipment.selectNotChargeable(data.equipment.notChargeable);
            await addEquipment.save();
            // await addEquipment.saveAndVerify();
            await leftNav.clickAssetManagementMenu();
        });

        // asset discard from - equipment list
        await test.step('Asset Discard form Asset screen', async () => {
            await leftNav.clickEquipmentList();
            await equipmentListPage.selectDefaultView('Default View')
            await equipmentListPage.waitForGridToLoad();
            await equipmentListPage.enterEquipmentName(uniqueAssetName);
            await equipmentListPage.scrollToStatusFilter();
            await equipmentListPage.verifyStatusFilter(data.equipment.status);
            await equipmentListPage.scrollToStatus();
            await equipmentListPage.verifyLinkEquipmentFilter("");

            // click on lost and found btn -   lost asset form Fill details - save - lost asset 
            await equipmentListPage.clickEllipsisButton();
            await discardAssetPage.clickDiscardOrSellButton();
            await discardAssetPage.verifyModalVisible();
            await discardAssetPage.enterRemarks('AutoTest')
            await discardAssetPage.selectReason('Damage/Write Off')
            await discardAssetPage.enterFinalRemarks("Final Remark")
            await discardAssetPage.enterDiscardDate();
            await discardAssetPage.clickUpdateBtn();
            await addEquipment.verifyToast('Done!', 'Information has been saved successfully');

            // // status - Damage/Write Off
            // await leftNav.clickEquipmentList();
            // await equipmentListPage.enterEquipmentName(uniqueAssetName);
            // await equipmentListPage.scrollToStatusFilter();
            // await equipmentListPage.verifyStatusFilter('Damage/Write Off');
            // await equipmentListPage.scrollToStatus();
            // await equipmentListPage.verifyLinkEquipmentFilter("");
        })


        // verify this asset does not exist in equipment list.
        await test.step(' verify this asset does not exist in equipment list.', async () => {
            await leftNav.clickEquipmentList();
            await equipmentListPage.selectDefaultView('Default View')
            await equipmentListPage.waitForGridToLoad();
            await equipmentListPage.enterEquipmentName(uniqueAssetName);
            await equipmentListPage.verifyAssetPresence(uniqueAssetName);
        })


        //  // Restore this asset after 
        await test.step('Restore Discarded Asset – Verify Asset is Not Present in Discard List and present inEquipment List ', async () => {
            await discardListPage.gotoDiscardlist();
            await equipmentListPage.selectDefaultView('Default View')
            await equipmentListPage.waitForGridToLoad();
            await discardListPage.filterByAssetName(uniqueAssetName)
            await discardListPage.verifyAssetName(uniqueAssetName)


            // await discardListPage.filterByAssetName('1778936153992')
            // await discardListPage.verifyAssetName('1778936153992')
            // await discardListPage.verifyAssetWiseRemark('AutoTest');

            // Restore Asset
            await discardListPage.clickEllipsis();
            await discardListPage.clickRestore();
            await discardListPage.verifyRestoreHeading();
            await discardListPage.clickRestoreUpdateButton();
            await addEquipment.verifyToast('Done!', 'Information has been saved successfully');

            // verify this After restore discraded asset  - should not exit in discard list
            await discardListPage.gotoDiscardlist();
            await discardListPage.filterByAssetName(uniqueAssetName)
            await discardListPage.verifyAssetPresence(uniqueAssetName)

            // // verify this asset does exist in equipment list.
            await leftNav.clickEquipmentList();
            await equipmentListPage.gotoEquipmentList();
            await equipmentListPage.enterEquipmentName(uniqueAssetName);
            await equipmentListPage.verifyAsset(uniqueAssetName);
        })







    })


    // delete case - 
    test('delete case of discard asset', async ({ page, data, homePage }) => {

        const leftNav = new LeftNavigationBar(page);
        const addEquipment = new AddEquipmentPage(page);
        const equipmentListPage = new EquipmentListPage(page);
        const LostFoundEquipment = new LostFoundEquipmentPage(page);
        const lostFoundListPage = new LostFoundListPage(page);
        const emailLogs = new EmailLogsPage(page);
        const discardAssetPage = new DiscardEquipmentPage(page)
        const discardListPage = new DiscardEquipmentListPage(page);

        await leftNav.goToAddEquipment();

        let uniqueAssetName: string = '';

        await test.step('Get unique description', async () => {
            uniqueAssetName = await addEquipment.getUniqueDescription(); // Generate unique description and store in variable;
        });

        await test.step('Add Asset', async () => {
            await leftNav.goToAddEquipment();
            await addEquipment.enterEquipmentName(uniqueAssetName);
            await addEquipment.selectEquipmentType(data.equipment.equipmentType);
            await addEquipment.clickClearButtonForLocation();
            // await addEquipment.enterCurrentLocation(data.equipment.location);
            await addEquipment.selectCurrentLocation(data.equipment.location);
            await addEquipment.enterEquipmentTagNumber(uniqueAssetName);
            await addEquipment.selectHomeLocation(data.equipment.homeLocation);
            await addEquipment.selectStatus(data.equipment.status);
            await addEquipment.selectRevenueGroup(data.equipment.revenueGroup);
            await addEquipment.clickPurchaseInfoSection();
            await addEquipment.selectNotChargeable(data.equipment.notChargeable);
            await addEquipment.save();
            // await addEquipment.saveAndVerify();
            await leftNav.clickAssetManagementMenu();
        });

        // asset discard from - equipment list
        await test.step('Asset Discard form Asset screen', async () => {
            await leftNav.clickEquipmentList();
            await equipmentListPage.enterEquipmentName(uniqueAssetName);
            await equipmentListPage.scrollToStatusFilter();
            await equipmentListPage.verifyStatusFilter(data.equipment.status);
            await equipmentListPage.scrollToStatus();
            await equipmentListPage.verifyLinkEquipmentFilter("");

            // click on lost and found btn -   lost asset form Fill details - save - lost asset 
            await equipmentListPage.clickEllipsisButton();
            await discardAssetPage.clickDiscardOrSellButton();
            await discardAssetPage.verifyModalVisible();
            await discardAssetPage.enterRemarks('AutoTest')
            await discardAssetPage.selectReason('Damage/Write Off')
            await discardAssetPage.enterFinalRemarks("Final Remark")
            await discardAssetPage.enterDiscardDate();
            await discardAssetPage.clickUpdateBtn();
            await addEquipment.verifyToast('Done!', 'Information has been saved successfully');

        })


        // verify this asset does not exist in equipment list.
        await test.step(' verify this discrded asset does not exist in equipment list.', async () => {
            await leftNav.clickEquipmentList();
            await equipmentListPage.enterEquipmentName(uniqueAssetName);
            await equipmentListPage.verifyAssetPresence(uniqueAssetName);

        })

        //  // Delete this asset after 
        await test.step('Delete Discarded Asset – Verify Asset is Not Present in Discard List and Equipment List ', async () => {
            await discardListPage.gotoDiscardlist();
            await discardListPage.filterByAssetName(uniqueAssetName)
            await discardListPage.verifyAssetName(uniqueAssetName)
            // await discardListPage.filterByAssetName('1778936153992')
            // await discardListPage.verifyAssetName('1778936153992')
            // await discardListPage.verifyAssetWiseRemark('AutoTest');
            // Delete
            await discardListPage.clickEllipsis();
            await discardListPage.clickDelete();
            await discardListPage.verifyHeading();
            await discardListPage.clickYesButton();

            await addEquipment.verifyToast('Done!', 'Data deleted successfully');


            // verify this After delete discraded asset  - should not exit in discard list
            await discardListPage.gotoDiscardlist();
            await discardListPage.filterByAssetName(uniqueAssetName)
            await discardListPage.verifyAssetPresence(uniqueAssetName)

            // // verify this deleted - should not exit in discard list
            // await discardListPage.gotoDiscardlist();
            // await discardListPage.filterByAssetName('1778936153992')
            // await discardListPage.verifyAssetPresence('1778936153992')

        })

        // verify this deleted asset does not exist in equipment list.
        await test.step(' verify this deleted asset does not exist in equipment list.', async () => {
            await leftNav.clickEquipmentList();
            await equipmentListPage.enterEquipmentName(uniqueAssetName);
            await equipmentListPage.verifyAssetPresence(uniqueAssetName);

        })

    })




})