import { AddEquipmentPage } from 'pages/equipment/AddEquipmentPage';
import { test, expect } from '../fixtures/authFixture';
import { LeftNavigationBar } from '../pages/navigation/LeftNavigationBar';
import { LostFoundEquipmentPage } from 'pages/equipment/LostFoudEquipmentPage';
import { EquipmentListPage } from 'pages/equipment/EquipmentListPage';
import { EmailLogsPage } from 'pages/systemlogs/EmailLogsPage';
import { LostFoundListPage } from 'pages/equipment/LostFoundEquipmentListPage';
import { DiscardEquipmentPage } from 'pages/equipment/DiscardEquipmentPage';
import { DiscardEquipmentListPage } from 'pages/equipment/DiscardEquipmentListPage';
import { log } from 'console';
// import { LocationEditFormPage } from 'pages/administration/locationMaster/LocationEditFormPage';
import { LostFoundEditEquipmentPage } from 'pages/equipment/LostFoundEditEquipmentPage';



test.describe('Create lost and Found', () => {

    // // // // // User should be able to lost and found asset by asset screen
    // test('User should be able to lost and found asset by asset screen', async ({ page, data, homePage }) => {

    //     const leftNav = new LeftNavigationBar(page);
    //     const addEquipment = new AddEquipmentPage(page);
    //     const equipmentListPage = new EquipmentListPage(page);
    //     const LostFoundEquipment = new LostFoundEquipmentPage(page);
    //     const lostFoundListPage = new LostFoundListPage(page);
    //     const emailLogs = new EmailLogsPage(page);


    //     let uniqueAssetName: string = '';
    //     let nlr:string = '';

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
    //         await page.waitForTimeout(5000);
    //         // await addEquipment.expandSection('Additional Information');
    //         await addEquipment.clickOnAdditionalInfo()
    //         await addEquipment.selectNLRListScope(data.equipment.NLRListScope);
    //         await page.waitForTimeout(2000); // Wait for 5 seconds to ensure the page is fully loaded
    //         await addEquipment.selectNLR(data.equipment.lostFindNLR);
    //         await page.waitForTimeout(2000);
    //         nlr = await addEquipment.getDropdownValue(addEquipment.NLRDropdown);
    //         console.log('NLR value', nlr);
    //         await page.waitForTimeout(2000);
    //         await addEquipment.verifyDropdownValue(addEquipment.NLRDropdown, nlr);
    //         await page.waitForTimeout(5000);
    //         await addEquipment.clickPurchaseInfoSection();
    //         await addEquipment.selectNotChargeable(data.equipment.notChargeable);
    //         await addEquipment.save();
    //         await page.waitForTimeout(5000);
    //         // await addEquipment.saveAndVerify();
    //         await leftNav.clickAssetManagementMenu();
    //     });

    //     // asset lost from - equipment list
    //     await test.step('Asset Lost form Asset screen', async () => {
    //         await leftNav.clickEquipmentList();
    //         await equipmentListPage.selectDefaultView('Default View')
    //         await equipmentListPage.waitForGridToLoad();
    //         await equipmentListPage.enterEquipmentName(uniqueAssetName);
    //         await equipmentListPage.waitForGridToLoad();
    //         await equipmentListPage.verifyAsset(uniqueAssetName);
    //         await equipmentListPage.scrollToStatusFilter();
    //         await equipmentListPage.verifyStatusFilter(data.equipment.status);
    //         await equipmentListPage.scrollToStatus();
    //         await equipmentListPage.verifyLinkEquipmentFilter("");

    //         // click on lost and found btn -   lost asset form Fill details - save - lost asset 
    //         await equipmentListPage.clickEllipsisButton();
    //         await equipmentListPage.clickLostAssetButton();
    //         await LostFoundEquipment.verifyModalVisible();
    //         await LostFoundEquipment.selectAsset(uniqueAssetName);
    //         await LostFoundEquipment.enterRemarks(data.lostFoundAsset.remarks);
    //         await LostFoundEquipment.selectStatus(data.lostFoundAsset.assetStatusMissing);
    //         await LostFoundEquipment.selectAdditionalCC(data.lostFoundAsset.additionalCC[0])
    //         await LostFoundEquipment.clickSave();
    //         await addEquipment.verifyToast('Done!', 'Information has been saved successfully');
    //         //  await equipmentListPage.enterEquipmentName('AUTO1778570279740');
    //     })

    //     // After lost Asset then  Verify Status - Missing
    //     await test.step('Verify Status - Missing ', async () => {
    //         console.log(' // After lost Asset then  Verify Status - Missing')
    //         await leftNav.clickEquipmentList();
    //         await equipmentListPage.selectDefaultView('Default View')
    //         await equipmentListPage.waitForGridToLoad();
    //         await equipmentListPage.enterEquipmentName(uniqueAssetName);
    //         await equipmentListPage.scrollToStatusFilter();
    //         await equipmentListPage.verifyStatusFilter("Missing");
    //     })

    //     //  Verify lost asset show in grid of L&F-  status with missing 
    //     await test.step('Verify lost asset show in grid of L&F-  status with missing ', async () => {
    //         console.log(' Verify status of lost asset with missing show in grid of L&F ----  status with missing')
    //         await LostFoundEquipment.gotoLostFound();
    //         await equipmentListPage.selectDefaultView('Default View')
    //         await equipmentListPage.waitForGridToLoad();
    //         await lostFoundListPage.enterAsset(uniqueAssetName);
    //         await lostFoundListPage.verifyAsset(uniqueAssetName);
    //         await lostFoundListPage.verifyLastKnowLocation("");
    //         await lostFoundListPage.verifyPoliceReportwasfilledFirstRow('No');
    //         await lostFoundListPage.verifyRemarks(data.lostFoundAsset.remarks)
    //         // status - missing
    //         await lostFoundListPage.verifyStatus(data.lostFoundAsset.assetStatusMissing);
    //     })

    //     // 1.Found this Asset  4.found Asset Verify status - change - Available/Chcek In
    //     await test.step('Asset Found , Status  - Available/Chcek In ', async () => {
    //         //click on found asset btn - 
    //         console.log('Asset Found from equipment list , Status  - Available/Chcek In')
    //         await leftNav.clickEquipmentList();
    //         await equipmentListPage.selectDefaultView('Default View')
    //         await equipmentListPage.waitForGridToLoad();
    //         await equipmentListPage.enterEquipmentName(uniqueAssetName);
    //         await equipmentListPage.waitForGridToLoad();
    //         await equipmentListPage.verifyAsset(uniqueAssetName);
    //         await equipmentListPage.clickEllipsisButton();
    //         await equipmentListPage.clickFoundAssetButton();
    //         await LostFoundEquipment.clickFoundYesButton();
    //         await addEquipment.verifyToast('Done!', 'Asset Marked as Found');

    //         await leftNav.clickEquipmentList();
    //         await equipmentListPage.selectDefaultView('Default View')
    //         await equipmentListPage.waitForGridToLoad();
    //         await equipmentListPage.enterEquipmentName(uniqueAssetName);
    //         await equipmentListPage.scrollToStatusFilter();
    //         await equipmentListPage.verifyStatusFilter(data.equipment.status);

    //     })

    //     //  Verify lost asset show in grid of L&F-  status with Found
    //     await test.step('Verify lost asset show in grid of L&F-  status with Found ', async () => {
    //         console.log('Verify Found Asset - Status - show in grid of L&F-  status with Found')
    //         await LostFoundEquipment.gotoLostFound();
    //         await equipmentListPage.selectDefaultView('Default View')
    //         await equipmentListPage.waitForGridToLoad();
    //         await lostFoundListPage.enterAsset(uniqueAssetName);
    //         await lostFoundListPage.verifyAsset(uniqueAssetName);
    //         await lostFoundListPage.verifyLastKnowLocation("");
    //         await lostFoundListPage.verifyPoliceReportwasfilledFirstRow('No');
    //         await lostFoundListPage.verifyRemarks(data.lostFoundAsset.remarks)
    //         // status - missing
    //         await lostFoundListPage.verifyStatus(data.lostFoundAsset.assetStatusFound);
    //     })







    //     // // // lost asset case - Email Verify ES, ETo, Date EC,
    //     await test.step('email verify - lost Asset case', async () => {
    //         console.log('email verify - lost Asset case')
    //         await leftNav.goToAddEquipment();
    //         await leftNav.goToEmailLogs();

    //         // await emailLogs.gotoemail();
    //         await emailLogs.enterEmailSubject(data.email.lostEmailSubject);
    //         await emailLogs.verifyEmailSubject(data.email.lostEmailSubject);
    //         await emailLogs.enterEmailTo(data.email.lostEmailTo);
    //         await emailLogs.verifyEmailTo(data.email.lostEmailTo);
    //         await emailLogs.validatedeliveredDate();
    //         await emailLogs.validateRecordCreationDate();
    //         // await emailLogs.verifyCurrentDateTime(emailLogs.deliveredDateFirstRow, 'Delivered Date');
    //         // await emailLogs.verifyCurrentDateTime(emailLogs.RecordCreationDateFirstRow, 'Record Creation Date');
    //         await emailLogs.scrollToEmailToFilterInput();
    //         await emailLogs.verifyEmailCCFilter(data.email.lostEmailCC);

    //     })


    //     // // // found - email verify
    //     await test.step('email verify - Found Asset Case', async () => {
    //         console.log('email verify - Found Asset Case')
    //         await leftNav.goToEmailLogs();
    //         // await emailLogs.gotoemail();
    //         await emailLogs.enterEmailSubject(data.email.foundEmailSubject);
    //         await emailLogs.verifyEmailSubject(data.email.foundEmailSubject);
    //         await emailLogs.enterEmailTo(data.email.foundEmailTo);
    //         await emailLogs.verifyEmailTo(data.email.lostEmailTo);
    //         // await emailLogs.verifyCurrentDateTime(emailLogs.deliveredDateFirstRow, 'Delivered Date');
    //         // await emailLogs.verifyCurrentDateTime(emailLogs.RecordCreationDateFirstRow, 'Record Creation Date');
    //         await emailLogs.validatedeliveredDate();
    //         await emailLogs.validateRecordCreationDate();
    //         await emailLogs.scrollToEmailToFilterInput();
    //         await emailLogs.verifyEmailCCFilter(data.email.foundEmailCC);


    //     })


    //     // // // This Case - Parent Asset Lost then Child Asset should be Lost  
    //     // let uniqueParentAssetName: string = '';

    //     // await test.step('Get unique Asset Name', async () => {
    //     //     uniqueParentAssetName = await addEquipment.getUniqueDescription(); // Generate unique description and store in variable;
    //     // });

    //     // // Add Parent Asset with link child asset
    //     // await test.step('Add Parent Asset with link child asset ', async () => {
    //     //     await leftNav.goToAddEquipment();
    //     //     await addEquipment.enterEquipmentName(uniqueParentAssetName);
    //     //     await addEquipment.selectEquipmentType(data.equipment.equipmentType);
    //     //     await addEquipment.clickClearButtonForLocation();
    //     //     // await addEquipment.enterCurrentLocation(data.equipment.location);
    //     //     await addEquipment.selectCurrentLocation(data.equipment.location);
    //     //     await addEquipment.enterEquipmentTagNumber(uniqueParentAssetName);
    //     //     await addEquipment.selectHomeLocation(data.equipment.homeLocation);
    //     //     await addEquipment.selectStatus(data.equipment.status);
    //     //     await addEquipment.selectRevenueGroup(data.equipment.revenueGroup);
    //     //     await addEquipment.selectLinkEquipment(uniqueAssetName)
    //     //     await addEquipment.clickPurchaseInfoSection();
    //     //     await addEquipment.selectNotChargeable(data.equipment.notChargeable);
    //     //     await addEquipment.save();
    //     //     //   await addEquipment.saveAndVerify();
    //     //     await leftNav.clickAssetManagementMenu();
    //     // });

    //     // // 'Parent Asset Lost then child asset should be lost  - Status - Missing - form Asset screen and Email Verify
    //     // await test.step('Parent Asset Lost then child asset should be loat - form Asset screen and Email Verify', async () => {
    //     //     // Verify data - Parent Asset add with link child Asset - status - Avialable/checkin 
    //     //     await leftNav.clickEquipmentList();
    //     //     await equipmentListPage.enterEquipmentName(uniqueParentAssetName);
    //     //     // await equipmentListPage.enterEquipmentName('AUTO1778570279740');AUTO177886999407
    //     //     await equipmentListPage.scrollToStatusFilter();
    //     //     await equipmentListPage.verifyStatusFilter(data.equipment.status);
    //     //     await equipmentListPage.scrollToStatus();
    //     //     await equipmentListPage.verifyLinkEquipmentFilter(uniqueAssetName);
    //     //     // await equipmentListPage.verifyLinkEquipmentFilter('AUTO1778936505481(WSP-0000251)')


    //     //     // verify clcik Lost asset button  - open form - fill all from - lost the parent asset - status with missing
    //     //     await equipmentListPage.clickEllipsisButton();
    //     //     await equipmentListPage.clickLostAssetButton();
    //     //     await LostFoundEquipment.verifyModalVisible();
    //     //     await LostFoundEquipment.selectAsset(uniqueParentAssetName)
    //     //     await LostFoundEquipment.enterRemarks(data.lostFoundAsset.remarks);
    //     //     // await LostFoundEquipment.selectStatus('Missing');
    //     //     await LostFoundEquipment.selectStatus(data.lostFoundAsset.assetStatus);
    //     //     // await LostFoundEquipment.selectAdditionalCC('abbie.lees@test.com');
    //     //     await LostFoundEquipment.selectAdditionalCC(data.lostFoundAsset.additionalCC[0])
    //     //     await LostFoundEquipment.clickSave();
    //     //     await addEquipment.verifyToast('Done!', 'Information has been saved successfully');

    //     //     //  verify grid data - parent asset with link child asset show in linkEquipment column - status with missing
    //     //     await leftNav.clickEquipmentList();
    //     //     await equipmentListPage.enterEquipmentName(uniqueParentAssetName);
    //     //     await equipmentListPage.scrollToStatusFilter();
    //     //     await equipmentListPage.verifyStatusFilter(data.lostFoundAsset.assetStatus);
    //     //     await equipmentListPage.scrollToStatus();
    //     //     await equipmentListPage.verifyLinkEquipmentFilter(uniqueAssetName);

    //     //     // verify the grid data - child asset present in - status with missing
    //     //     await leftNav.clickEquipmentList();
    //     //     await equipmentListPage.enterEquipmentName(uniqueAssetName);
    //     //     // await equipmentListPage.enterEquipmentName('AUTO1778570279740');
    //     //     await equipmentListPage.scrollToStatusFilter();
    //     //     await equipmentListPage.verifyStatusFilter(data.lostFoundAsset.assetStatus);
    //     //     await equipmentListPage.scrollToStatus();
    //     //     await equipmentListPage.verifyLinkEquipmentFilter("");
    //     // });


    //     // // // lost asset case
    //     // await test.step('email verify - lost Asset case', async () => {
    //     //     await leftNav.goToAddEquipment();
    //     //     //  leftNav.goToEmailLogs();

    //     //     await emailLogs.gotoemail();
    //     //     await emailLogs.enterEmailSubject(data.email.lostEmailSubject);
    //     //     await emailLogs.verifyEmailSubject(data.email.lostEmailSubject);
    //     //     await emailLogs.enterEmailTo(data.email.lostEmailTo);
    //     //     await emailLogs.verifyEmailTo(data.email.lostEmailTo);
    //     //     await emailLogs.validatedeliveredDate();
    //     //     await emailLogs.validateRecordCreationDate();
    //     //     await emailLogs.scrollToEmailToFilterInput();
    //     //     await emailLogs.verifyEmailCCFilter(data.email.lostEmailCC);

    //     // })

    //     // // // Found Parent Asset then child asset also found it After then - Verify grid data - status - Avialable/checkin
    //     // await test.step('Found Parent Asset then child asset also found it After then - Verify grid data - status - Avialable/checkin', async () => {
    //     //     // Parent Asset
    //     //     await leftNav.clickEquipmentList();
    //     //     await equipmentListPage.enterEquipmentName(uniqueParentAssetName);

    //     //     await equipmentListPage.scrollToStatusFilter();
    //     //     await equipmentListPage.verifyStatusFilter("Missing");

    //     //     // found -  Parent Asset
    //     //     await equipmentListPage.clickEllipsisButton();
    //     //     await equipmentListPage.clickFoundAssetButton();
    //     //     await LostFoundEquipment.clickFoundYesButton();
    //     //     await addEquipment.verifyToast('Done!', 'Asset Marked as Found');


    //     //     // After Found verify Parent Asset  this list with status - Available/Checkin
    //     //     await leftNav.clickEquipmentList();
    //     //     await equipmentListPage.enterEquipmentName(uniqueParentAssetName);
    //     //     await equipmentListPage.scrollToStatusFilter();
    //     //     await equipmentListPage.verifyStatusFilter(data.equipment.status);


    //     //     // After Found child asset - status - Available/Checkin

    //     //     await leftNav.clickEquipmentList();
    //     //     await equipmentListPage.enterEquipmentName(uniqueAssetName);
    //     //     await equipmentListPage.scrollToStatusFilter();
    //     //     await equipmentListPage.verifyStatusFilter(data.equipment.status);
    //     // })


    //     // //  // // emai verify - found 
    //     // await test.step('email verify - Found Parent Asset Case And Child Asset Case', async () => {
    //     //     await emailLogs.gotoemail();
    //     //     await emailLogs.enterEmailSubject(data.email.foundEmailSubject);
    //     //     await emailLogs.verifyEmailSubject(data.email.foundEmailSubject);
    //     //     await emailLogs.enterEmailTo(data.email.foundEmailTo);
    //     //     await emailLogs.verifyEmailTo(data.email.lostEmailTo);
    //     //     await emailLogs.validatedeliveredDate();
    //     //     await emailLogs.validateRecordCreationDate();
    //     //     await emailLogs.scrollToEmailToFilterInput();
    //     //     await emailLogs.verifyEmailCCFilter(data.email.foundEmailCC);

    //     // })

    //     // //  all complete above case - in parent  child case.

    //     // // asset lost ---> from lost And Found Screen
    //     // await test.step('asset lost from lost And Found Screen', async () => {
    //     //     await LostFoundEquipment.gotoLostFound();
    //     //     await LostFoundEquipment.clickCreateButton();
    //     //     await LostFoundEquipment.verifyModalVisible();
    //     //     await LostFoundEquipment.selectAsset(uniqueAssetName)
    //     //     await LostFoundEquipment.enterRemarks(data.lostFoundAsset.remarks);
    //     //     // await LostFoundEquipment.selectStatus('Missing');
    //     //     await LostFoundEquipment.selectStatus(data.lostFoundAsset.assetStatus);
    //     //     // await LostFoundEquipment.selectAdditionalCC('abbie.lees@test.com');
    //     //     await LostFoundEquipment.selectAdditionalCC(data.lostFoundAsset.additionalCC[0])
    //     //     await LostFoundEquipment.clickSave();
    //     //     await addEquipment.verifyToast('Done!', 'Information has been saved successfully');

    //     //     await lostFoundListPage.enterAsset(uniqueAssetName);
    //     //     await lostFoundListPage.verifyAsset(uniqueAssetName);
    //     //     await lostFoundListPage.verifyRemarks(data.lostFoundAsset.remarks)

    //     // })

    //     // // //list lost and found grid -
    //     // await test.step('list lost and found grid', async () => {
    //     //     await leftNav.goToAddEquipment();
    //     //     await LostFoundEquipment.gotoLostFound();
    //     //     await lostFoundListPage.enterAsset('1779084283380');
    //     //     await lostFoundListPage.verifyAsset('1779084283380');
    //     //     await lostFoundListPage.verifyLastKnowLocation("");
    //     //     await lostFoundListPage.verifyPoliceReportwasfilledFirstRow('No');
    //     //     await lostFoundListPage.verifyRemarks(data.lostFoundAsset.remarks)
    //     //     // await lostFoundListPage.verifyStatus("Missing");
    //     //     // await lostFoundListPage.scrollToStatus();
    //     //     // await lostFoundListPage.verifyAddtionalCC("abbie.lees@test.com");
    //     //     // await lostFoundListPage.verifyCreatedBy("ChhayaSengar")
    //     //     // await lostFoundListPage.validateCreatedDate();
    //     //     // await lostFoundListPage.verifyModifiedBy("ChhayaSengar");
    //     //     // await lostFoundListPage.validateCModifiedDate();

    //     //     //     // found -  Parent Asset
    //     //     // await equipmentListPage.clickEllipsisButton();
    //     //     // await lostFoundListPage.clickFoundButton();
    //     //     // await LostFoundEquipment.clickFoundYesButton();
    //     //     // await addEquipment.verifyToast('Done!', 'Data deleted successfully');

    //     //     // // check in view form
    //     //     await equipmentListPage.clickEllipsisButton();
    //     //     await lostFoundListPage.clickViewFormButton();
    //     //     await lostFoundListPage.verifyModalVisible();
    //     //     await lostFoundListPage.verifyViewAsset('1779084283380')
    //     //     await lostFoundListPage.verifyViewAssetStatus('Missing')
    //     //     await lostFoundListPage.verifyViewFormAddtionalCC('abbie.lees@test.com');
    //     //     await lostFoundListPage.verifyViewFormCreatedBy('ChhayaSengar');
    //     //     await lostFoundListPage.validateViewCreatedDate();
    //     //     await lostFoundListPage.verifyViewFormModifiedBy('ChhayaSengar');
    //     //     await lostFoundListPage.validateViewModifiedDate();
    //     //     await lostFoundListPage.clickCancelButton();

    //     //     // check in edit form
    //     //     //  await equipmentListPage.clickEllipsisButton();
    //     //     //  await lostFoundListPage.clickEditFormButton();
    //     //     //   await lostFoundListPage.verifyModalVisible();
    //     //     // //   await LostFoundEquipment.verifyEditAssetValue('1779084283380');
    //     //     //   await LostFoundEquipment.verifyEditFormRemarks('AutoTest-1');





    //     // })


    // })


    // // asset lost from lost And Found Screen 
    // //  Verify list case , Found Case, Verify View case, Verify Edit case,  
    // test("asset lost from lost And Found Screen", async ({ page, data, homePage }) => {
    //     const leftNav = new LeftNavigationBar(page);
    //     const addEquipment = new AddEquipmentPage(page);
    //     const equipmentListPage = new EquipmentListPage(page);
    //     const LostFoundEquipment = new LostFoundEquipmentPage(page);
    //     const lostFoundListPage = new LostFoundListPage(page);
    //     const lostFoundEditPage = new LostFoundEditEquipmentPage(page)
    //     const emailLogs = new EmailLogsPage(page);


    //     await leftNav.goToAddEquipment();
    //     let uniqueAssetName: string = '';
    //     let nlr: string = '';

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
    //         await page.waitForTimeout(5000);
    //         // await addEquipment.expandSection('Additional Information');
    //         await addEquipment.clickOnAdditionalInfo()
    //         await addEquipment.selectNLRListScope(data.equipment.NLRListScope);
    //         await page.waitForTimeout(2000); // Wait for 5 seconds to ensure the page is fully loaded
    //         await addEquipment.selectNLR(data.equipment.lostFindNLR);
    //         await page.waitForTimeout(2000);
    //         nlr = await addEquipment.getDropdownValue(addEquipment.NLRDropdown);
    //         console.log('NLR value', nlr);
    //         await page.waitForTimeout(2000);
    //         await addEquipment.verifyDropdownValue(addEquipment.NLRDropdown, nlr);
    //         await page.waitForTimeout(5000);
    //         await addEquipment.clickPurchaseInfoSection();
    //         await addEquipment.selectNotChargeable(data.equipment.notChargeable);
    //         await addEquipment.save();
    //         await page.waitForTimeout(5000);
    //         // await addEquipment.saveAndVerify();
    //         await leftNav.clickAssetManagementMenu();
    //     });

    //     await test.step('Asset add in equipment list', async () => {

    //         await leftNav.clickEquipmentList();
    //         await equipmentListPage.selectDefaultView('Default View')
    //         await equipmentListPage.waitForGridToLoad();
    //         await equipmentListPage.enterEquipmentName(uniqueAssetName);
    //         await equipmentListPage.scrollToStatusFilter();
    //         await equipmentListPage.verifyStatusFilter(data.equipment.status);
    //         await equipmentListPage.scrollToStatus();
    //         await equipmentListPage.verifyLinkEquipmentFilter("");
    //     })



    //     // asset lost from lost And Found Screen -  save with status missing
    //     await test.step('asset lost from lost And Found Screen - save with status missing ', async () => {
    //         console.log('asset lost from lost And Found Screen -  save with status missing')
    //         await LostFoundEquipment.gotoLostFound();
    //         // await leftNav.goToLostAndFoundPage();
    //         await LostFoundEquipment.clickCreateButton();
    //         await LostFoundEquipment.verifyModalVisible();
    //         await LostFoundEquipment.selectAsset(uniqueAssetName)
    //         await LostFoundEquipment.enterRemarks(data.lostFoundAsset.remarks);
    //         // await LostFoundEquipment.selectStatus('Missing');
    //         await LostFoundEquipment.selectStatus(data.lostFoundAsset.assetStatusMissing);
    //         // await LostFoundEquipment.selectAdditionalCC('abbie.lees@test.com');
    //         await LostFoundEquipment.selectAdditionalCC(data.lostFoundAsset.additionalCC[0])
    //         await LostFoundEquipment.clickSave();
    //         await addEquipment.verifyToast('Done!', 'Information has been saved successfully');

    //         await lostFoundListPage.enterAsset(uniqueAssetName);
    //         await lostFoundListPage.verifyAsset(uniqueAssetName);
    //         await lostFoundListPage.verifyRemarks(data.lostFoundAsset.remarks)

    //     })



    //     // 1. Verify lost asset show in lost and found grid -  status with missing.
    //     // 2. Verify View form - click on cancle btn 
    //     // 3. Verify Edit case - hold
    //     await test.step('Verify lost asset show in grid And View From of L&F-  status with missing ', async () => {
    //         console.log('Verify lost asset show in lost and found grid -  status with missing.')
    //         await LostFoundEquipment.gotoLostFound();
    //         // await leftNav.goToLostAndFoundPage();
    //         await equipmentListPage.selectDefaultView('Default View')
    //         await equipmentListPage.waitForGridToLoad();
    //         await lostFoundListPage.enterAsset(uniqueAssetName);
    //         await lostFoundListPage.verifyAsset(uniqueAssetName);
    //         await lostFoundListPage.verifyLastKnowLocation("");
    //         await lostFoundListPage.verifyPoliceReportwasfilledFirstRow('No');
    //         await lostFoundListPage.verifyRemarks(data.lostFoundAsset.remarks)
    //         // status - missing
    //         await lostFoundListPage.verifyStatus(data.lostFoundAsset.assetStatusMissing);
    //         await lostFoundListPage.scrollToStatus();
    //         await lostFoundListPage.verifyAddtionalCC(data.lostFoundAsset.lostFoundGridAdditionalCC);
    //         await lostFoundListPage.verifyCreatedBy(data.validUser.user)
    //         await lostFoundListPage.validateCreatedDate();
    //         await lostFoundListPage.verifyModifiedBy('');
    //         await lostFoundListPage.verifyModifiedDate('');

    //         console.log('verify lost asset show in View From of L&F-  status with missing')
    //         // // check in view form
    //         await equipmentListPage.clickEllipsisButton();
    //         await lostFoundListPage.clickViewFormButton();
    //         await lostFoundListPage.verifyModalVisible();
    //         // await lostFoundListPage.verifyViewAsset(uniqueAssetName)
    //         await lostFoundListPage.verifyViewAssetStatus(data.lostFoundAsset.assetStatusMissing)
    //         await lostFoundListPage.verifyViewFormAddtionalCC(data.lostFoundAsset.lostFoundGridAdditionalCC);
    //         // await lostFoundListPage.verifyViewFormCreatedBy(data.validUser.user);
    //         // await lostFoundListPage.validateViewCreatedDate();
    //         // await lostFoundListPage.verifyViewFormModifiedBy('');
    //         // await lostFoundListPage.validateViewModifiedDate();
    //         await lostFoundListPage.clickCancelButton();



    //         console.log('verify lost asset show in edit From of L&F-  status with missing')
    //         // // check in edit form
    //         // await equipmentListPage.clickEllipsisButton();
    //         await LostFoundEquipment.gotoLostFound();
    //         await equipmentListPage.selectDefaultView('Default View');
    //         await equipmentListPage.waitForGridToLoad();
    //         await lostFoundListPage.enterAsset(uniqueAssetName);
    //         await lostFoundListPage.verifyAsset(uniqueAssetName);
    //         await page.waitForTimeout(2000);
    //         await lostFoundListPage.clickEditFromButton();
    //         await lostFoundListPage.verifyModalVisible();
    //         await page.waitForTimeout(3000);
    //         await lostFoundEditPage.verifyAssetAutoId(uniqueAssetName)
    //         await lostFoundEditPage.verifyRemarks('AutoTest-1');
    //         await lostFoundEditPage.verifyStatus('Missing');
    //         await lostFoundEditPage.verifyadditionalCCDropdown('abbie.lees@test.com');
    //         await lostFoundEditPage.clickCancelButton();
    //     })


    //     // After lost Asset then  Verify Status - Missing
    //     await test.step('Verify Status - Missing ', async () => {
    //         console.log(' // After lost Asset then  Verify Status - Missing')
    //         await leftNav.clickEquipmentList();
    //         await equipmentListPage.selectDefaultView('Default View')
    //         await equipmentListPage.waitForGridToLoad();
    //         await equipmentListPage.enterEquipmentName(uniqueAssetName);
    //         await equipmentListPage.scrollToStatusFilter();
    //         await equipmentListPage.verifyStatusFilter("Missing");
    //     })



    //     // Verify Found asset show in lost and found grid -  status with found
    //     await test.step('Verify Found asset show in grid of L&F -  status with found', async () => {
    //         // select particular row 
    //         await LostFoundEquipment.gotoLostFound();
    //         // await leftNav.goToLostAndFoundPage();
    //         await equipmentListPage.selectDefaultView('Default View')
    //         await equipmentListPage.waitForGridToLoad();
    //         await lostFoundListPage.enterAsset(uniqueAssetName);
    //         await lostFoundListPage.verifyAsset(uniqueAssetName);
    //         // click on found btn 
    //         await equipmentListPage.clickEllipsisButton();
    //         await lostFoundListPage.clickFoundButton();
    //         await LostFoundEquipment.clickFoundYesButton();
    //         await addEquipment.verifyToast('Done!', 'Data deleted successfully');

    //         // found -   Asset - status - Found
    //         await lostFoundListPage.enterAsset(uniqueAssetName);
    //         await lostFoundListPage.verifyAsset(uniqueAssetName);
    //         await lostFoundListPage.verifyLastKnowLocation("");
    //         await lostFoundListPage.verifyPoliceReportwasfilledFirstRow('No');
    //         await lostFoundListPage.verifyRemarks(data.lostFoundAsset.remarks);
    //         await lostFoundListPage.verifyStatus(data.lostFoundAsset.assetStatusFound);
    //         await lostFoundListPage.scrollToStatus();
    //         await lostFoundListPage.verifyAddtionalCC("abbie.lees@test.com");
    //         await lostFoundListPage.verifyCreatedBy(data.validUser.user)
    //         await lostFoundListPage.validateCreatedDate();
    //         await lostFoundListPage.verifyModifiedBy(data.validUser.user);
    //         await lostFoundListPage.validateUpdateModifiedDate();

    //         // 
    //         console.log('verify found asset show in View From of L&F-  status with found')
    //         // // check in view form
    //         await LostFoundEquipment.gotoLostFound();
    //         // await leftNav.goToLostAndFoundPage();
    //         await equipmentListPage.selectDefaultView('Default View')
    //         await equipmentListPage.waitForGridToLoad();
    //         await lostFoundListPage.enterAsset(uniqueAssetName);
    //         await lostFoundListPage.verifyAsset(uniqueAssetName);
    //         await page.waitForTimeout(2000);
    //         // await equipmentListPage.clickEllipsisButton();
    //         await lostFoundListPage.clickViewFormButton();
    //         await lostFoundListPage.verifyModalVisible();
    //         // await lostFoundListPage.verifyViewAsset(uniqueAssetName)
    //         await lostFoundListPage.verifyViewAssetStatus(data.lostFoundAsset.assetStatusMissing)
    //         await lostFoundListPage.verifyViewFormAddtionalCC(data.lostFoundAsset.lostFoundGridAdditionalCC);
    //         // await lostFoundListPage.verifyViewFormCreatedBy(data.validUser.user);
    //         // await lostFoundListPage.validateViewCreatedDate();
    //         // await lostFoundListPage.verifyViewFormModifiedBy('');
    //         // await lostFoundListPage.validateViewModifiedDate();
    //         await lostFoundListPage.clickCancelButton();

    //         // After Found Asset then founded Asset present in equipment list
    //         console.log(' After Found Asset then founded Asset present in equipment list - status - Available/Checked In')
    //         await leftNav.clickEquipmentList();
    //         await equipmentListPage.selectDefaultView('Default View')
    //         await equipmentListPage.waitForGridToLoad();
    //         await equipmentListPage.enterEquipmentName(uniqueAssetName);
    //         await equipmentListPage.scrollToStatusFilter();
    //         await equipmentListPage.verifyStatusFilter(data.equipment.status);
    //     })

    //     // lost asset case Email - Email verify
    //     await test.step('email verify - lost Asset case', async () => {
    //         console.log('email verify - lost Asset case')
    //         // await leftNav.goToAddEquipment();
    //         await leftNav.goToEmailLogs();

    //         // await emailLogs.gotoemail();
    //         await emailLogs.enterEmailSubject(data.email.lostEmailSubject);
    //         await emailLogs.verifyEmailSubject(data.email.lostEmailSubject);
    //         await emailLogs.enterEmailTo(data.email.lostEmailTo);
    //         await emailLogs.verifyEmailTo(data.email.lostEmailTo);
    //         await emailLogs.validatedeliveredDate();
    //         await emailLogs.validateRecordCreationDate();
    //         // await emailLogs.scrollToEmailToFilterInput();
    //         // await emailLogs.verifyEmailCCFilter(data.email.lostEmailCC);

    //     })

    //     // found Email -
    //     await test.step('email verify - Found Parent Asset Case And Child Asset Case', async () => {
    //         console.log('email verify - Found Parent Asset Case And Child Asset Case')
    //         // await emailLogs.gotoemail();
    //         await leftNav.goToEmailLogs();
    //         await emailLogs.enterEmailSubject(data.email.foundEmailSubject);
    //         await emailLogs.verifyEmailSubject(data.email.foundEmailSubject);
    //         await emailLogs.enterEmailTo(data.email.foundEmailTo);
    //         await emailLogs.verifyEmailTo(data.email.lostEmailTo);
    //         await emailLogs.validatedeliveredDate();
    //         await emailLogs.validateRecordCreationDate();
    //         // await emailLogs.scrollToEmailToFilterInput();
    //         // await emailLogs.verifyEmailCCFilter(data.email.foundEmailCC);

    //     })






    // })





    // // User should be able to discard Asset from  lost and found asset
   
   
    test('User should be able to discard Asset from  lost and found asset', async ({ page, data, homePage }) => {
        console.log('User should be able to discard Asset from  lost and found asset');
        const leftNav = new LeftNavigationBar(page);
        const addEquipment = new AddEquipmentPage(page);
        const equipmentListPage = new EquipmentListPage(page);
        const LostFoundEquipment = new LostFoundEquipmentPage(page);
        const lostFoundListPage = new LostFoundListPage(page);
        const emailLogs = new EmailLogsPage(page);
        const discardAssetPage = new DiscardEquipmentPage(page)
        const discardListPage = new DiscardEquipmentListPage(page);

        await leftNav.goToAddEquipment();

        await leftNav.goToAddEquipment();

        let uniqueAssetName: string = '';
        let nlr: string = ''

        await test.step('Get unique description', async () => {
            uniqueAssetName = await addEquipment.getUniqueDescription(); // Generate unique description and store in variable;
        });

        await test.step('Add Asset', async () => {
            await leftNav.goToAddEquipment();
            await addEquipment.enterEquipmentName(uniqueAssetName);
            await page.waitForTimeout(2000);
            await addEquipment.selectEquipmentType(data.equipment.equipmentType);
             await page.waitForTimeout(10000);
            await addEquipment.clickClearButtonForLocation();
            // await addEquipment.enterCurrentLocation(data.equipment.location);
            await addEquipment.selectCurrentLocation(data.equipment.location);
            await addEquipment.enterEquipmentTagNumber(uniqueAssetName);
            await addEquipment.selectHomeLocation(data.equipment.homeLocation);
            await addEquipment.selectStatus(data.equipment.status);
            await addEquipment.selectRevenueGroup(data.equipment.revenueGroup);
            await page.waitForTimeout(2000);
            // await addEquipment.expandSection('Additional Information');
            await addEquipment.clickOnAdditionalInfo()
            await addEquipment.selectNLRListScope(data.equipment.NLRListScope);
            await page.waitForTimeout(2000); // Wait for 5 seconds to ensure the page is fully loaded
            await addEquipment.selectNLR(data.equipment.lostFindNLR);
            await page.waitForTimeout(2000);
            nlr = await addEquipment.getDropdownValue(addEquipment.NLRDropdown);
            console.log('NLR value', nlr);
            await page.waitForTimeout(2000);
            await addEquipment.verifyDropdownValue(addEquipment.NLRDropdown, nlr);
            await page.waitForTimeout(5000);
            await addEquipment.clickPurchaseInfoSection();
            await addEquipment.selectNotChargeable(data.equipment.notChargeable);
            await addEquipment.save();
            await page.waitForTimeout(5000);
            // await addEquipment.saveAndVerify();
            // await leftNav.clickAssetManagementMenu();
        });

        await test.step('Asset list Asset screen', async () => {
            // await leftNav.clickEquipmentList();
            await leftNav.clickEquipmentListLost();
            // await equipmentListPage.gotoEquipmentList();

            await equipmentListPage.selectDefaultView('Default View')
            await equipmentListPage.waitForGridToLoad();
            await equipmentListPage.enterEquipmentName(uniqueAssetName);
            await equipmentListPage.scrollToStatusFilter();
            await equipmentListPage.verifyStatusFilter(data.equipment.status);
            // await equipmentListPage.scrollToStatus();
            // await equipmentListPage.verifyLinkEquipmentFilter(""); 
        });


        // asset lost from lost And Found Screen -  save with status missing
        await test.step('asset lost from lost And Found Screen - save with status missing ', async () => {
            console.log('User should be able to discard Asset from  lost and found asset')
            console.log('asset lost from lost And Found Screen - save with status missing ')
            // await LostFoundEquipment.gotoLostFound();
            await leftNav.goToLostAndFoundPage();
            // await leftNav.clickEquipmentListLost();


            await LostFoundEquipment.clickCreateButton();
            await LostFoundEquipment.verifyModalVisible();
            await LostFoundEquipment.selectAsset(uniqueAssetName)
            await LostFoundEquipment.enterRemarks(data.lostFoundAsset.remarks);
            // await LostFoundEquipment.selectStatus('Missing');
            await LostFoundEquipment.selectStatus(data.lostFoundAsset.assetStatusMissing);
            // await LostFoundEquipment.selectAdditionalCC('abbie.lees@test.com');
            await LostFoundEquipment.selectAdditionalCC(data.lostFoundAsset.additionalCC[0])
            await LostFoundEquipment.clickSave();
            await addEquipment.verifyToast('Done!', 'Information has been saved successfully');

        })



        // //   Discarded Asset - From Lost and Found Screen
        //  discard asset  verify - 1.clcik on clance btn - 2.clcik on upadte btn - 3.status - discarded on L&F list Page
        await test.step('Discarded Asset - From Lost and Found Screen', async () => {
            console.log('Discarded Asset - From Lost and Found Screen')
            // await LostFoundEquipment.gotoLostFound();
            // await lostFoundListPage.enterAsset(uniqueAssetName);
            // await lostFoundListPage.verifyAsset(uniqueAssetName);
            // // await lostFoundListPage.verifyLastKnowLocation("");
            // await lostFoundListPage.verifyPoliceReportwasfilledFirstRow('No');
            // // await lostFoundListPage.verifyRemarks(data.lostFoundAsset.remarks)
            // await lostFoundListPage.verifyStatus("Missing");
            // await equipmentListPage.clickEllipsisButton();
            // await discardAssetPage.clickDiscardButton();
            // await discardAssetPage.verifyModalVisible();
            // await discardAssetPage.enterRemarks('AutoTest')
            // await discardAssetPage.selectReason('Damage/Write Off')
            // await discardAssetPage.enterFinalRemarks("Final Remark")
            // await discardAssetPage.enterDiscardDate();
            // await discardAssetPage.clickCancel();

            //  discard asset - clcik on upadte btn - with msg - Done! Information has been saved successfully
            // await LostFoundEquipment.gotoLostFound();
            await equipmentListPage.selectDefaultView('Default View')
            await equipmentListPage.waitForGridToLoad();
            await lostFoundListPage.enterAsset(uniqueAssetName);
            await lostFoundListPage.verifyAsset(uniqueAssetName);
            // await lostFoundListPage.verifyLastKnowLocation("");
            // await lostFoundListPage.verifyPoliceReportwasfilledFirstRow('No');
            // await lostFoundListPage.verifyRemarks(data.lostFoundAsset.remarks)
            await lostFoundListPage.verifyStatus("Missing");
            await equipmentListPage.clickEllipsisButton();
            await discardAssetPage.clickDiscardButton();
            await discardAssetPage.verifyModalVisible();
            await discardAssetPage.enterRemarks('AutoTest')
            await discardAssetPage.selectReason('Damage/Write Off')
            await discardAssetPage.enterFinalRemarks("Final Remark")
            await discardAssetPage.enterDiscardDate();
            await discardAssetPage.clickUpdateBtn();
            await addEquipment.verifyToast('Done!', 'Information has been saved successfully');

            // after discard Asset then verify -status - discarded on lost and found list Page
            console.log('// after discard Asset then verify -status - discarded on lost and found list Page')
            await equipmentListPage.selectDefaultView('Default View')
            await equipmentListPage.waitForGridToLoad();
            await lostFoundListPage.enterAsset(uniqueAssetName);
            await lostFoundListPage.verifyAsset(uniqueAssetName);
            await lostFoundListPage.verifyLastKnowLocation("");
            await lostFoundListPage.verifyPoliceReportwasfilledFirstRow('No');
            await lostFoundListPage.verifyRemarks(data.lostFoundAsset.remarks)
            await lostFoundListPage.verifyStatus("Discarded");

        })


        // verify this asset does not exist in equipment list.
        await test.step(' verify this asset does not exist in equipment list.', async () => {
            console.log(' // verify this discard asset does not exist in equipment list.')
            // await leftNav.clickEquipmentList();
            await leftNav.goToEquipmentListPage();
            // await equipmentListPage.gotoEquipmentList();
            await equipmentListPage.gotoEquipmentList();
            await equipmentListPage.selectDefaultView('Default View')
            await equipmentListPage.waitForGridToLoad();
            await equipmentListPage.enterEquipmentName(uniqueAssetName);
            await equipmentListPage.verifyAssetPresence(uniqueAssetName);

        })



        // verify discard asset should be presnt in discard list
        await test.step('discarde asset list - ', async () => {
            await discardListPage.gotoDiscardlist();
            await equipmentListPage.selectDefaultView('Default View')
            await equipmentListPage.waitForGridToLoad();
            await discardListPage.filterByAssetName(uniqueAssetName)
            await discardListPage.verifyAssetName(uniqueAssetName)
            //    await discardListPage.verifyAssetWiseRemark('AutoTest');
            //    await discardListPage.verifyTransactionNumber('20260519171636');
            await discardListPage.scrollToForRemarks();
            await discardListPage.verifyRemarks('Final Remark');
            await discardListPage.verifyPurchasePrice('0');
            await discardListPage.scrollToDiscardDate();
            await discardListPage.scrollValueOfAsset();
            await discardListPage.scrollToCategory();
            await discardListPage.scrollTolastknowLocation();
            await discardListPage.scrollToStatus();

            await discardListPage.verifyStatus('Damage/Write Off');
            await discardListPage.scrollToDiscardedBy();
            await discardListPage.verifyDiscardedBy(data.validUser.user);


        })

        // email Verify - discard asset
        await test.step('email verify - Discard Asset Case', async () => {
            // await emailLogs.gotoemail();
            await leftNav.goToEmailLogs();
            await emailLogs.enterEmailSubject(data.email.discardAssetEmailSubject);
            await emailLogs.verifyEmailSubject(data.email.discardAssetEmailSubject);
            // await emailLogs.enterEmailTo('chhaya@pcsinfinity.in');
            // await emailLogs.verifyEmailTo('chhaya@pcsinfinity.in');
            await emailLogs.enterEmailTo(data.validUser.username);
            await emailLogs.verifyEmailTo(data.validUser.username);
            await emailLogs.validatedeliveredDate();
            await emailLogs.validateRecordCreationDate();
            // await emailLogs.scrollToEmailToFilterInput();
            // await emailLogs.verifyEmailCCFilter(';');

        })


    })



    // User should be able to Parent Asset lost and found asset by asset screen
    test('User should be able to Parent Asset lost and found asset by asset screen', async ({ page, data, homePage }) => {

        const leftNav = new LeftNavigationBar(page);
        const addEquipment = new AddEquipmentPage(page);
        const equipmentListPage = new EquipmentListPage(page);
        const LostFoundEquipment = new LostFoundEquipmentPage(page);
        const lostFoundListPage = new LostFoundListPage(page);
        const emailLogs = new EmailLogsPage(page);


        let uniqueAssetName: string = '';
        let nlr: string = '';

        await test.step('Get unique description', async () => {
            uniqueAssetName = await addEquipment.getUniqueDescription(); // Generate unique description and store in variable;
        });

        await test.step('Add Asset', async () => {
            await leftNav.goToAddEquipment();
            await addEquipment.enterEquipmentName(uniqueAssetName);
            await page.waitForTimeout(2000);
            await addEquipment.selectEquipmentType(data.equipment.equipmentType);
            await page.waitForTimeout(2000);
            await addEquipment.clickClearButtonForLocation();
            // await addEquipment.enterCurrentLocation(data.equipment.location);
            await addEquipment.selectCurrentLocation(data.equipment.location);
            await addEquipment.enterEquipmentTagNumber(uniqueAssetName);
            await addEquipment.selectHomeLocation(data.equipment.homeLocation);
            await addEquipment.selectStatus(data.equipment.status);
            await addEquipment.selectRevenueGroup(data.equipment.revenueGroup);
            await page.waitForTimeout(2000);
            // await addEquipment.expandSection('Additional Information');
            await addEquipment.clickOnAdditionalInfo()
            await addEquipment.selectNLRListScope(data.equipment.NLRListScope);
            await page.waitForTimeout(2000); // Wait for 5 seconds to ensure the page is fully loaded
            await addEquipment.selectNLR(data.equipment.lostFindNLR);
            await page.waitForTimeout(2000);
            nlr = await addEquipment.getDropdownValue(addEquipment.NLRDropdown);
            console.log('NLR value', nlr);
            await page.waitForTimeout(2000);
            await addEquipment.verifyDropdownValue(addEquipment.NLRDropdown, nlr);
            await page.waitForTimeout(2000);
            await addEquipment.clickPurchaseInfoSection();
            await addEquipment.selectNotChargeable(data.equipment.notChargeable);
            await addEquipment.save();
            await page.waitForTimeout(5000);
            // await addEquipment.saveAndVerify();
            // await leftNav.clickAssetManagementMenu();
        });

        // verify this asset add - equipment list - statt - avibalable
        await test.step('Asset Lost form Asset screen', async () => {
            // await leftNav.clickEquipmentList();
            await leftNav.clickEquipmentListLost();
            // await equipmentListPage.gotoEquipmentList();
            await equipmentListPage.selectDefaultView('Default View')
            await equipmentListPage.waitForGridToLoad();

            await equipmentListPage.enterEquipmentName(uniqueAssetName);
            // await equipmentListPage.enterEquipmentName(uniqueAssetName);
            await equipmentListPage.scrollToStatusFilter();
            await equipmentListPage.verifyStatusFilter(data.equipment.status);
            await equipmentListPage.scrollToStatus();
            await equipmentListPage.verifyLinkEquipmentFilter("");
        })




        // // This Case - Parent Asset Lost then Child Asset should be Lost  
        let uniqueParentAssetName: string = '';

        await test.step('Get unique Asset Name', async () => {
            uniqueParentAssetName = await addEquipment.getUniqueDescription(); // Generate unique description and store in variable;
        });

        // Add Parent Asset with link child asset
        await test.step('Add Parent Asset with link child asset ', async () => {
            console.log('Add Parent Asset with link child asset')
            await leftNav.goToAddEquipment();
            await addEquipment.enterEquipmentName(uniqueParentAssetName);
            await page.waitForTimeout(2000);
            await addEquipment.selectEquipmentType(data.equipment.equipmentType);
            await page.waitForTimeout(2000);
            await addEquipment.clickClearButtonForLocation();
            // await addEquipment.enterCurrentLocation(data.equipment.location);
            await addEquipment.selectCurrentLocation(data.equipment.location);
            await addEquipment.enterEquipmentTagNumber(uniqueParentAssetName);
            await addEquipment.selectHomeLocation(data.equipment.homeLocation);
            await addEquipment.selectStatus(data.equipment.status);
            await addEquipment.selectRevenueGroup(data.equipment.revenueGroup);
            await page.waitForTimeout(10000);
            await addEquipment.selectLinkEquipment(uniqueAssetName)
            await page.waitForTimeout(2000);
            await addEquipment.clickOnAdditionalInfo()
            await addEquipment.selectNLRListScope(data.equipment.NLRListScope);
            await page.waitForTimeout(2000); // Wait for 5 seconds to ensure the page is fully loaded
            await addEquipment.selectNLR(data.equipment.lostFindNLR);
            await page.waitForTimeout(2000);
            nlr = await addEquipment.getDropdownValue(addEquipment.NLRDropdown);
            console.log('NLR value', nlr);
            await page.waitForTimeout(2000);
            await addEquipment.verifyDropdownValue(addEquipment.NLRDropdown, nlr);
            await page.waitForTimeout(5000);
            await addEquipment.clickPurchaseInfoSection();
            await addEquipment.selectNotChargeable(data.equipment.notChargeable);
            await addEquipment.save();
            await page.waitForTimeout(10000);
            //   await addEquipment.saveAndVerify();
            // await leftNav.clickAssetManagementMenu();
        });

        // 'Parent Asset Lost then child asset should be lost  - Status - Missing - form Asset screen and Email Verify
        await test.step('Parent Asset Lost then child asset should be lost - form Asset screen and Email Verify', async () => {
            // Verify data - Parent Asset add with link child Asset - status - Avialable/checkin 
            console.log(' // Verify data - Parent Asset add with link child Asset - status - Avialable/checkin ')
            // await leftNav.clickEquipmentList();

            // await equipmentListPage.gotoEquipmentList();
            await equipmentListPage.selectDefaultView('Default View')
            await equipmentListPage.waitForGridToLoad();
            await equipmentListPage.enterEquipmentName(uniqueParentAssetName);
            // await equipmentListPage.enterEquipmentName('AUTO1778570279740');AUTO177886999407
            await equipmentListPage.scrollToStatusFilter();
            await equipmentListPage.verifyStatusFilter(data.equipment.status);
            await equipmentListPage.scrollToStatus();
            await equipmentListPage.verifyLinkEquipmentFilter(uniqueAssetName);
            // await equipmentListPage.verifyLinkEquipmentFilter('AUTO1778936505481(WSP-0000251)')


            // verify clcik Lost asset button  - open form - fill all from - lost the parent asset - status with missing
            console.log('Parent Asset Lost then child asset should be lost  - Status - Missing - form Asset screen and Email Verify')
            await equipmentListPage.clickEllipsisButton();
            await equipmentListPage.clickLostAssetButton();
            await LostFoundEquipment.verifyModalVisible();
            await LostFoundEquipment.selectAsset(uniqueParentAssetName)
            await LostFoundEquipment.enterRemarks(data.lostFoundAsset.remarks);
            // await LostFoundEquipment.selectStatus('Missing');
            await LostFoundEquipment.selectStatus(data.lostFoundAsset.assetStatusMissing);
            // await LostFoundEquipment.selectAdditionalCC('abbie.lees@test.com');
            await LostFoundEquipment.selectAdditionalCC(data.lostFoundAsset.additionalCC[0])
            await LostFoundEquipment.clickSave();
            await addEquipment.verifyToast('Done!', 'Information has been saved successfully');

            //  verify grid data - parent asset with link child asset show in linkEquipment column - status with missing
            console.log('verify grid data - parent asset with link child asset show in linkEquipment column - status with missing')
            await leftNav.clickEquipmentList();
            await equipmentListPage.selectDefaultView('Default View')
            await equipmentListPage.waitForGridToLoad();
            await equipmentListPage.enterEquipmentName(uniqueParentAssetName);
            await equipmentListPage.scrollToStatusFilter();
            await equipmentListPage.verifyStatusFilter(data.lostFoundAsset.assetStatusMissing);
            await equipmentListPage.scrollToStatus();
            await equipmentListPage.verifyLinkEquipmentFilter(uniqueAssetName);

            // verify the grid data - child asset present in - status with missing
            console.log(' // verify the grid data - child asset present in - status with missing')
            await leftNav.clickEquipmentList();
            await equipmentListPage.selectDefaultView('Default View')
            await equipmentListPage.waitForGridToLoad();
            await equipmentListPage.enterEquipmentName(uniqueAssetName);
            // await equipmentListPage.enterEquipmentName('AUTO1778570279740');
            await equipmentListPage.scrollToStatusFilter();
            await equipmentListPage.verifyStatusFilter(data.lostFoundAsset.assetStatusMissing);
            await equipmentListPage.scrollToStatus();
            await equipmentListPage.verifyLinkEquipmentFilter("");
        });




        // // Found Parent Asset then child asset also found it After then - Verify grid data - status - Avialable/checkin
        await test.step('Found Parent Asset then child asset also found it After then - Verify grid data - status - Avialable/checkin', async () => {
            console.log('Found Parent Asset then child asset also found it After then - Verify grid data - status - Avialable/checkin')
            // Parent Asset
            await leftNav.clickEquipmentList();
            await equipmentListPage.selectDefaultView('Default View')
            await equipmentListPage.waitForGridToLoad();
            await equipmentListPage.enterEquipmentName(uniqueParentAssetName);

            await equipmentListPage.scrollToStatusFilter();
            await equipmentListPage.verifyStatusFilter("Missing");

            // found -  Parent Asset
            await equipmentListPage.clickEllipsisButton();
            await equipmentListPage.clickFoundAssetButton();
            await LostFoundEquipment.clickFoundYesButton();
            // await LostFoundEquipment.verifyToast('Asset Marked as Found');
            // await addEquipment.verifyToast('Done!', 'Asset Marked as Found');


            // After Found verify Parent Asset  this list with status - Available/Checkin
            console.log('After Found verify Parent Asset  this list with status - Available/Checkin')
            await leftNav.clickEquipmentList();
            await equipmentListPage.selectDefaultView('Default View')
            await equipmentListPage.waitForGridToLoad();
            await equipmentListPage.enterEquipmentName(uniqueParentAssetName);
            await equipmentListPage.scrollToStatusFilter();
            await equipmentListPage.verifyStatusFilter(data.equipment.status);


            // After Found child asset - status - Available/Checkin
            console.log(' // After Found child asset - status - Available/Checkin')

            await leftNav.clickEquipmentList();
            await equipmentListPage.selectDefaultView('Default View')
            await equipmentListPage.waitForGridToLoad();
            await equipmentListPage.enterEquipmentName(uniqueAssetName);
            await equipmentListPage.scrollToStatusFilter();
            await equipmentListPage.verifyStatusFilter(data.equipment.status);
        })


        // // lost asset case
        await test.step('email verify - lost Asset case', async () => {
            console.log('email verify - lost Asset case')
            // await leftNav.goToAddEquipment();
            await leftNav.goToEmailLogs();

            // await emailLogs.gotoemail();
            await emailLogs.enterEmailSubject(data.email.lostEmailSubject);
            await emailLogs.verifyEmailSubject(data.email.lostEmailSubject);
            await emailLogs.enterEmailTo(data.email.lostEmailTo);
            await emailLogs.verifyEmailTo(data.email.lostEmailTo);
            await emailLogs.validatedeliveredDate();
            await emailLogs.validateRecordCreationDate();
            await emailLogs.scrollToEmailToFilterInput();
            await emailLogs.verifyEmailCCFilter(data.email.lostEmailCC);

        })

        //  // // email verify- found 
        await test.step('email verify - Found Parent Asset Case And Child Asset Case', async () => {
            console.log('email verify - Found Parent Asset Case And Child Asset Case')
            await leftNav.goToEmailLogs();
            // await emailLogs.gotoemail();
            await emailLogs.enterEmailSubject(data.email.foundEmailSubject);
            await emailLogs.verifyEmailSubject(data.email.foundEmailSubject);
            await emailLogs.enterEmailTo(data.email.foundEmailTo);
            await emailLogs.verifyEmailTo(data.email.lostEmailTo);
            await emailLogs.validatedeliveredDate();
            await emailLogs.validateRecordCreationDate();
            await emailLogs.scrollToEmailToFilterInput();
            // await emailLogs.verifyEmailCCFilter(data.validUser.emailCC);

        })

        //  all complete above case -  child case - when chlid missing then parent status does not change.








    })





})