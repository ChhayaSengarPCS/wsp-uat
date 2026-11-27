
import { AssetsForCheckOutPage } from 'pages/checkOut/AssetsForCheckOutPage';
import { test, expect } from '../fixtures/authFixture';
import { LeftNavigationBar } from '../pages/navigation/LeftNavigationBar';
import { AddEquipmentPage } from 'pages/equipment/AddEquipmentPage';
import { EquipmentListPage } from 'pages/equipment/EquipmentListPage';
import { SearchAssetCodesRFIDScannerPage } from 'pages/checkOut/SearchAssetCodesRFIDScannerPage';
import { signoutpage } from 'pages/signout/signoutpage';



/**
 * Create Booking
 * --------------------------------
 */
test.describe('Create Booking', () => {

    test('User should be able to create Asset', async ({ page, data, homePage }) => {

        const leftNav = new LeftNavigationBar(page);
        const addEquipment = new AddEquipmentPage(page);
        const equipmentList = new EquipmentListPage(page);
        // const assetsForCheckOutPage = new AssetsForCheckOutPage(page);
        const assetForCheckOutPage = new AssetsForCheckOutPage(page);
        //  const searchAssetCodesRFIDScannerPage = new SearchAssetCodesRFIDScannerPage(page);
        const searchAssetCodeRFIDSCannerPage = new SearchAssetCodesRFIDScannerPage(page);
        const signout = new signoutpage(page);

        let equipmentTagNo: string = "";

        // Declare requisitionNumber at test scope so it can be reused in later steps
        //let requisitionNumber: string = ''; 
        let uniqueDescription: string = '';

        await test.step('Get unique description', async () => {
            uniqueDescription = await addEquipment.getUniqueDescription(); // Generate unique description and store in variable;
        });

        await leftNav.goToAddEquipment();

        // //user logout then login user role - owner then invoive approve workflow
        await test.step('user logout then , login user for login user', async () => {
            // test.setTimeout(240000); // 4 minutes


            await signout.clickSignout();
            console.log('🔑 Login test started');

            await signout.goto('/Login');
            // await signout.enterOrganization(userData.orgPage.organization);
            // await page.waitForTimeout(5000);
            // await  signout.login(userData.loginPage.loginEmail, userData.loginPage.password);
            await signout.clickonlink();
            await signout.login('faisal.hasan@assetinfinity.com', 'Abc@1234')

            // await signout.waitForDashboard();
            await page.waitForLoadState('networkidle');
            const dashboardEmail = await signout.getDashboardEmail();
            console.log("dashboardEmail---", dashboardEmail)
            // await expect(dashboardEmail.trim()).toBe('ashutosh.sharma@test.com');

            console.log('✅ Login test passed');
            await page.waitForTimeout(5000);

            // ✅ IMPORTANT: go to required page again
            //   await pendingApproval.gotoPendingApprovalPage();


        })


        ///Add Asset
        await test.step('Add Asset', async () => {
            await leftNav.goToAddEquipment();
            // ✅ wait for page load
            await page.waitForLoadState('networkidle');
            await page.waitForTimeout(5000); // Wait for 5 seconds to ensure the page is fully loaded
            await addEquipment.enterEquipmentName(uniqueDescription);
            await page.waitForTimeout(2000); 
            await addEquipment.selectEquipmentType(data.equipment.equipmentType);
            await page.waitForTimeout(5000); 
            // await addEquipment.selectEquipmentTypeForNg(data.assetdisplayinbooking.addequipmentType);
            await addEquipment.clickClearButtonForLocation();
            await addEquipment.enterCurrentLocation(data.assetdisplayinbooking.equipmentCurrentLocation);
            await addEquipment.enterEquipmentTagNumber(uniqueDescription);
            await addEquipment.uploadEquipmentImage()
            await addEquipment.selectHomeLocation(data.assetdisplayinbooking.equipmentHomeLocation);
            await addEquipment.selectStatus(data.equipment.status);
            await addEquipment.selectRevenueGroup(data.equipment.revenueGroup);
            await addEquipment.selectFirstThreeLinkedEquipment();
            await addEquipment.fillBLE('1234');
            await addEquipment.fillCwip('5678');

            await addEquipment.clickOnAdditionalInfo();
            await addEquipment.selectNLRListScope(data.assetdisplayinbooking.nlrListDropdown);
            await page.waitForTimeout(5000); // Wait for 5 seconds to ensure the page is fully loaded
            await addEquipment.selectNLR(data.assetdisplayinbooking.nlrAssetDisplayCase);
            await page.waitForTimeout(5000);

            await addEquipment.fillDescriptionInput(uniqueDescription);
            await addEquipment.fillEquipmentSerailNo('1234');
            await addEquipment.fillmakeInput(uniqueDescription);
            await addEquipment.fillNotes('Auto-test');
            await addEquipment.fillModelInput(uniqueDescription);
            await addEquipment.fillSizeInput('10');
            // await addEquipment.fillSerialnoImage()
            // await addEquipment.uploadFilesAttachfiles()
            await addEquipment.fillModelInput(uniqueDescription)
            await addEquipment.fillInitialCalibration();




            await addEquipment.clickPurchaseInfoSection();
            await page.waitForTimeout(2000) // Wait for 5 seconds to ensure the save operation is complete
            await addEquipment.fillPoNumber(uniqueDescription);
            await addEquipment.fillInvoiceDate();
            await addEquipment.fillInvoiceNo(uniqueDescription);
            await addEquipment.fillPurchaseDate();
            await addEquipment.fillPurchasePrice('1000');
            await addEquipment.selectNotChargeable(data.equipment.notChargeable);
            await page.waitForTimeout(5000);

            await addEquipment.clickFinancialInfoSection();
            await addEquipment.fillCapitalizationPrice('800');
            await addEquipment.fillDepreciationPercentage('10');
            await addEquipment.fillCapitalizationDate();
            await addEquipment.fillExpectedEndOfLifeDate();
            await addEquipment.fillAccumulatedDepreciation('100');
            await addEquipment.fillScrapValue('50');
            await addEquipment.clickCheckOutInfoSection();
            await addEquipment.fillCheckOutUntill();
            await addEquipment.selectCheckOutTo('Aasman, Alex');


            await addEquipment.clickWarrantyInfoSection();
            // await addEquipment.selectWarrantyVendor(data.equipment.warrantyVendor);  
            await addEquipment.fillWarrantyStartDate();
            await addEquipment.fillWarrantyEndDate();
            await addEquipment.fillInsuranceStartDate();
            await addEquipment.fillInsuranceEndDate();
            // await addEquipment.selectAMCVendor(data.equipment.amcVendor);
            await addEquipment.fillAMCStartDate();
            await addEquipment.fillAMCEndDate();





            await addEquipment.save();
            await page.waitForTimeout(5000);
            // await addEquipment.verifyToast('Done!', 'Information has been saved successfully');
            // await leftNav.clickAssetManagementMenu();
        });



        // select default view - equipment tag - scan after check
        await test.step('Verify Asset in Equipment List', async () => {

            // await page.waitForLoadState('networkidle');
            await page.waitForTimeout(5000);
            // await equipmentList.gotoEquipmentList();
            await leftNav.goToEquipmentListPage();
            await equipmentList.selectDefaultView('Default View');
            // await equipmentList.enterEquipmentName(uniqueDescription);
            // await equipmentList.enterEquipmentName('AUTO1785823812576');
            // await equipmentList.verifyAssetPresence(uniqueDescription);
            await equipmentList.verifyField(equipmentList.equipmentNameFirstRow, "", "Equipment Name");
            await page.waitForTimeout(2000);
            await equipmentList.verifyField(equipmentList.equipmentTypeFirstRow, "", "Equipment Type");
            await page.waitForTimeout(2000);
            await equipmentList.verifyField(equipmentList.currentLocationFirstRow, "", "Current Location");
            equipmentTagNo = await equipmentList.getValue(equipmentList.equipmentTagNumberFirstRow)
            console.log('Equipment Tag---', equipmentTagNo)

            await assetForCheckOutPage.clickRfidScanner();
            await searchAssetCodeRFIDSCannerPage.clickOpenScanButton();
            await searchAssetCodeRFIDSCannerPage.enterScanLog(equipmentTagNo);
            await page.waitForTimeout(2000);
            await searchAssetCodeRFIDSCannerPage.clickDoneButton();
            await page.waitForTimeout(5000);
            await equipmentList.verifyNoErrorToast()


            // await equipmentList.verifyEquipmentPresence(equipmentTagNo);
            await equipmentList.verifyAssetPresence(equipmentTagNo)
            await page.waitForTimeout(10000);





        })









        // Second case==============================================================
        let uniqueDescriptionSecond: string = '';

        await test.step('Get unique description', async () => {
            uniqueDescriptionSecond = await addEquipment.getUniqueDescription(); // Generate unique description and store in variable;
        });

        // await leftNav.goToAddEquipment();
        // //user logout then login user role - owner then invoive approve workflow
        await test.step('user logout then , login user for login user', async () => {
            // test.setTimeout(240000); // 4 minutes


            await signout.clickSignout();
            console.log('🔑 Login test started');

            await signout.goto('/Login');
            // await signout.enterOrganization(userData.orgPage.organization);
            // await page.waitForTimeout(5000);
            // await  signout.login(userData.loginPage.loginEmail, userData.loginPage.password);
            await signout.clickonlink();
            await signout.login('faisal.hasan@assetinfinity.com', 'Abc@1234')

            // await signout.waitForDashboard();
            await page.waitForLoadState('networkidle');
            const dashboardEmail = await signout.getDashboardEmail();
            console.log("dashboardEmail---", dashboardEmail)
            // await expect(dashboardEmail.trim()).toBe('ashutosh.sharma@test.com');

            console.log('✅ Login test passed');
            await page.waitForTimeout(5000);

            // ✅ IMPORTANT: go to required page again
            //   await pendingApproval.gotoPendingApprovalPage();


        })



        ///Add Asset
        await test.step('Add Asset', async () => {
            await leftNav.goToAddEquipment();
            // ✅ wait for page load
            await page.waitForLoadState('networkidle');
            await page.waitForTimeout(5000); // Wait for 5 seconds to ensure the page is fully loaded
            await addEquipment.enterEquipmentName(uniqueDescriptionSecond);
            await page.waitForTimeout(2000);
            await addEquipment.selectEquipmentType(data.equipment.equipmentType);
            await page.waitForTimeout(5000);
            // await addEquipment.selectEquipmentTypeForNg(data.assetdisplayinbooking.addequipmentType);
            await addEquipment.clickClearButtonForLocation();
            await addEquipment.enterCurrentLocation(data.assetdisplayinbooking.equipmentCurrentLocation);
            await addEquipment.enterEquipmentTagNumber(uniqueDescriptionSecond);
            await addEquipment.uploadEquipmentImage()
            await addEquipment.selectHomeLocation(data.assetdisplayinbooking.equipmentHomeLocation);
            await addEquipment.selectStatus(data.equipment.status);
            await addEquipment.selectRevenueGroup(data.equipment.revenueGroup);
            await addEquipment.selectFirstThreeLinkedEquipment();
            await addEquipment.fillBLE('1234');
            await addEquipment.fillCwip('5678');

            await addEquipment.clickOnAdditionalInfo();
           await addEquipment.selectNLRListScope(data.assetdisplayinbooking.nlrListDropdown);
            await page.waitForTimeout(5000); // Wait for 5 seconds to ensure the page is fully loaded
            await addEquipment.selectNLR(data.assetdisplayinbooking.nlrAssetDisplayCase);
            await page.waitForTimeout(5000);

            await addEquipment.fillDescriptionInput(uniqueDescriptionSecond);
            await addEquipment.fillEquipmentSerailNo('1234');
            await addEquipment.fillmakeInput(uniqueDescriptionSecond);
            await addEquipment.fillNotes('Auto-test');
            await addEquipment.fillModelInput(uniqueDescriptionSecond);
            await addEquipment.fillSizeInput('10');
            // await addEquipment.fillSerialnoImage()
            // await addEquipment.uploadFilesAttachfiles()
            await addEquipment.fillModelInput(uniqueDescriptionSecond)
            await addEquipment.fillInitialCalibration();




            await addEquipment.clickPurchaseInfoSection();
            await page.waitForTimeout(2000) // Wait for 5 seconds to ensure the save operation is complete
            await addEquipment.fillPoNumber(uniqueDescriptionSecond);
            await addEquipment.fillInvoiceDate();
            await addEquipment.fillInvoiceNo(uniqueDescriptionSecond);
            await addEquipment.fillPurchaseDate();
            await addEquipment.fillPurchasePrice('1000');
            await addEquipment.selectNotChargeable(data.equipment.notChargeable);
            await page.waitForTimeout(5000);

            await addEquipment.clickFinancialInfoSection();
            await addEquipment.fillCapitalizationPrice('800');
            await addEquipment.fillDepreciationPercentage('10');
            await addEquipment.fillCapitalizationDate();
            await addEquipment.fillExpectedEndOfLifeDate();
            await addEquipment.fillAccumulatedDepreciation('100');
            await addEquipment.fillScrapValue('50');
            await addEquipment.clickCheckOutInfoSection();
            await addEquipment.fillCheckOutUntill();
            await addEquipment.selectCheckOutTo('Aasman, Alex');


            await addEquipment.clickWarrantyInfoSection();
            // await addEquipment.selectWarrantyVendor(data.equipment.warrantyVendor);  
            await addEquipment.fillWarrantyStartDate();
            await addEquipment.fillWarrantyEndDate();
            await addEquipment.fillInsuranceStartDate();
            await addEquipment.fillInsuranceEndDate();
            // await addEquipment.selectAMCVendor(data.equipment.amcVendor);
            await addEquipment.fillAMCStartDate();
            await addEquipment.fillAMCEndDate();





            await addEquipment.save();
            await page.waitForTimeout(5000);
            // await addEquipment.verifyToast('Done!', 'Information has been saved successfully');
            // await leftNav.clickAssetManagementMenu();
        });



        // select view - Automation with filter - equipment tag - scan after check
        await test.step('Verify Automation with filter in Equipment List', async () => {

            // await page.waitForLoadState('networkidle');
            await page.waitForTimeout(5000);
            // await equipmentList.gotoEquipmentList();
            await leftNav.goToEquipmentListPage();
            await equipmentList.selectDefaultView('Automation with filter');
            // await equipmentList.enterEquipmentName(uniqueDescription);
            // await equipmentList.enterEquipmentName('AUTO1785823812576');
            // await equipmentList.verifyAssetPresence(uniqueDescription);
            await equipmentList.verifyField(equipmentList.equipmentNameFirstRow, "", "Equipment Name");
            await equipmentList.verifyField(equipmentList.equipmentTypeFirstRow, "", "Equipment Type")
            // await equipmentList.verifyField(equipmentList.currentLocationFirstRow, "", "Current Location");
            await equipmentList.logAndVerify(equipmentList.currentLocationFilter, '152 Selected');
            equipmentTagNo = await equipmentList.getValue(equipmentList.equipmentTagNumberFirstRow)
            console.log('Equipment Tag---', equipmentTagNo)

            await assetForCheckOutPage.clickRfidScanner();
            await searchAssetCodeRFIDSCannerPage.clickOpenScanButton();
            await searchAssetCodeRFIDSCannerPage.enterScanLog(equipmentTagNo);
            await page.waitForTimeout(2000);
            await searchAssetCodeRFIDSCannerPage.clickDoneButton();
            await page.waitForTimeout(5000);
            await equipmentList.verifyNoErrorToast()


            // await equipmentList.verifyEquipmentPresence(equipmentTagNo);
            await equipmentList.verifyAssetPresence(equipmentTagNo)
            await page.waitForTimeout(10000);





        })



        // third case //====================================================================================
        // third case
        // //user logout then login user role - owner then invoive approve workflow
        await test.step('user logout then , login user for login user', async () => {
            // test.setTimeout(240000); // 4 minutes


            await signout.clickSignout();
            console.log('🔑 Login test started');

            await signout.goto('/Login');
            // await signout.enterOrganization(userData.orgPage.organization);
            // await page.waitForTimeout(5000);
            // await  signout.login(userData.loginPage.loginEmail, userData.loginPage.password);
            await signout.clickonlink();
            await signout.login('faisal.hasan@assetinfinity.com', 'Abc@1234')

            // await signout.waitForDashboard();
            await page.waitForLoadState('networkidle');
            const dashboardEmail = await signout.getDashboardEmail();
            console.log("dashboardEmail---", dashboardEmail)
            // await expect(dashboardEmail.trim()).toBe('ashutosh.sharma@test.com');

            console.log('✅ Login test passed');
            await page.waitForTimeout(5000);

            // ✅ IMPORTANT: go to required page again
            //   await pendingApproval.gotoPendingApprovalPage();


        })

        let uniqueDescriptionThird: string = '';

        await test.step('Get unique description', async () => {
            uniqueDescriptionThird = await addEquipment.getUniqueDescription(); // Generate unique description and store in variable;
        });

        await leftNav.goToAddEquipment();


        ///Add Asset
        await test.step('Add Asset', async () => {
            await leftNav.goToAddEquipment();
            // ✅ wait for page load
            await page.waitForLoadState('networkidle');
            await page.waitForTimeout(5000); // Wait for 5 seconds to ensure the page is fully loaded
            await addEquipment.enterEquipmentName(uniqueDescriptionThird);
            await page.waitForTimeout(2000);
            await addEquipment.selectEquipmentType(data.equipment.equipmentType);
            await page.waitForTimeout(5000);
            // await addEquipment.selectEquipmentTypeForNg(data.assetdisplayinbooking.addequipmentType);
            await addEquipment.clickClearButtonForLocation();
            await addEquipment.enterCurrentLocation(data.assetdisplayinbooking.equipmentCurrentLocation);
            await addEquipment.enterEquipmentTagNumber(uniqueDescriptionThird);
            await addEquipment.uploadEquipmentImage()
            await addEquipment.selectHomeLocation(data.assetdisplayinbooking.equipmentHomeLocation);
            await addEquipment.selectStatus(data.equipment.status);
            await addEquipment.selectRevenueGroup(data.equipment.revenueGroup);
            await addEquipment.selectFirstThreeLinkedEquipment();
            await addEquipment.fillBLE('1234');
            await addEquipment.fillCwip('5678');

            await addEquipment.clickOnAdditionalInfo();
            await addEquipment.selectNLRListScope(data.assetdisplayinbooking.nlrListDropdown);
            await page.waitForTimeout(5000); // Wait for 5 seconds to ensure the page is fully loaded
            await addEquipment.selectNLR(data.assetdisplayinbooking.nlrAssetDisplayCase);
            await page.waitForTimeout(5000);

            await addEquipment.fillDescriptionInput(uniqueDescriptionThird);
            await addEquipment.fillEquipmentSerailNo('1234');
            await addEquipment.fillmakeInput(uniqueDescriptionThird);
            await addEquipment.fillNotes('Auto-test');
            await addEquipment.fillModelInput(uniqueDescriptionThird);
            await addEquipment.fillSizeInput('10');
            // await addEquipment.fillSerialnoImage()
            // await addEquipment.uploadFilesAttachfiles()
            await addEquipment.fillModelInput(uniqueDescriptionThird)
            await addEquipment.fillInitialCalibration();




            await addEquipment.clickPurchaseInfoSection();
            await page.waitForTimeout(2000) // Wait for 5 seconds to ensure the save operation is complete
            await addEquipment.fillPoNumber(uniqueDescriptionThird);
            await addEquipment.fillInvoiceDate();
            await addEquipment.fillInvoiceNo(uniqueDescriptionThird);
            await addEquipment.fillPurchaseDate();
            await addEquipment.fillPurchasePrice('1000');
            await addEquipment.selectNotChargeable(data.equipment.notChargeable);
            await page.waitForTimeout(5000);

            await addEquipment.clickFinancialInfoSection();
            await addEquipment.fillCapitalizationPrice('800');
            await addEquipment.fillDepreciationPercentage('10');
            await addEquipment.fillCapitalizationDate();
            await addEquipment.fillExpectedEndOfLifeDate();
            await addEquipment.fillAccumulatedDepreciation('100');
            await addEquipment.fillScrapValue('50');
            await addEquipment.clickCheckOutInfoSection();
            await addEquipment.fillCheckOutUntill();
            await addEquipment.selectCheckOutTo('Aasman, Alex');


            await addEquipment.clickWarrantyInfoSection();
            // await addEquipment.selectWarrantyVendor(data.equipment.warrantyVendor);  
            await addEquipment.fillWarrantyStartDate();
            await addEquipment.fillWarrantyEndDate();
            await addEquipment.fillInsuranceStartDate();
            await addEquipment.fillInsuranceEndDate();
            // await addEquipment.selectAMCVendor(data.equipment.amcVendor);
            await addEquipment.fillAMCStartDate();
            await addEquipment.fillAMCEndDate();





            await addEquipment.save();
            await page.waitForTimeout(5000);
            // await addEquipment.verifyToast('Done!', 'Information has been saved successfully');
            // await leftNav.clickAssetManagementMenu();
        });

        // select view - Automation without filter - equipment tag - scan after check
        await test.step('Verify Automation without filter in Equipment List', async () => {

            // await page.waitForLoadState('networkidle');
            await page.waitForTimeout(5000);
            // await equipmentList.gotoEquipmentList();
            await leftNav.goToEquipmentListPage();
            await equipmentList.selectDefaultView('Automation without filter');
            // await equipmentList.enterEquipmentName(uniqueDescription);
            // await equipmentList.enterEquipmentName('AUTO1785823812576');
            // await equipmentList.verifyAssetPresence(uniqueDescription);
            await equipmentList.verifyField(equipmentList.equipmentNameFirstRow, "", "Equipment Name");
            await equipmentList.verifyField(equipmentList.equipmentTypeFirstRow, "", "Equipment Type")
            // await equipmentList.verifyField(equipmentList.currentLocationFirstRow, "", "Current Location");
            equipmentTagNo = await equipmentList.getValue(equipmentList.equipmentTagNumberFirstRow)
            console.log('Equipment Tag---', equipmentTagNo)

            await assetForCheckOutPage.clickRfidScanner();
            await searchAssetCodeRFIDSCannerPage.clickOpenScanButton();
            await searchAssetCodeRFIDSCannerPage.enterScanLog(equipmentTagNo);
            await page.waitForTimeout(2000);
            await searchAssetCodeRFIDSCannerPage.clickDoneButton();
            await page.waitForTimeout(5000);
            await equipmentList.verifyNoErrorToast()


            // await equipmentList.verifyEquipmentPresence(equipmentTagNo);
            await equipmentList.verifyAssetPresence(equipmentTagNo)
            await page.waitForTimeout(10000);





        })






    })





})