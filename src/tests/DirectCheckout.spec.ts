import { BookingsFilterPage } from 'pages/newbooking/BookingsFilterPage';
import { test, expect } from '../fixtures/authFixture';
import { LeftNavigationBar } from '../pages/navigation/LeftNavigationBar';
import { NewBookingPage } from '../pages/newbooking/NewBookingPage';
import { AddEquipmentPage } from 'pages/equipment/AddEquipmentPage';
import { CreateBookingPage } from 'pages/newbooking/CreateBookingPage';
import { ProjectSelectionModal } from 'pages/newbooking/ProjectSelectionModal';
import { AssetsForCheckOutPage } from 'pages/checkOut/AssetsForCheckOutPage';
import { SearchAssetCodesRFIDScannerPage } from 'pages/checkOut/SearchAssetCodesRFIDScannerPage';
import { CheckInCheckOutPage } from 'pages/checkOut/CheckInCheckOutPage';
import { EquipmentListPage } from 'pages/equipment/EquipmentListPage';
import { MovementHistoryPage } from 'pages/reports/MovementHistoryPage';
import { RecurringTicketsPage } from 'pages/tickets/RecurringTicketsPage';
import { EmailLogsPage } from 'pages/systemlogs/EmailLogsPage';
import { EquipmentTypeListPage } from 'pages/administration/EquipmentTypeListPage';
import { ViewAssetPage } from 'pages/equipment/ViewAssetPage';
import { MovementSummaryPage } from 'pages/reports/MovementSummaryPage';



/**
 * Direct Checkout
 * ---------------------
 */
test.describe('Direct Checkout', () => {

  // // User should be able to direct checkout equipment
    // If asset is fullyChargeable- on checkout-checkin -billing will created (Correct)
  test('case - fully Chargeable User should be able to direct checkout equipment', async ({ page, data, homePage }) => {

    const leftNav = new LeftNavigationBar(page);
    const newBookingPage = new NewBookingPage(page);
    const projectSelectionModalPage = new ProjectSelectionModal(page);
    const bookingPage = new BookingsFilterPage(page);
    const createBookingPage = new CreateBookingPage(page);
    const addEquipment = new AddEquipmentPage(page);
    const assetsForCheckOutPage = new AssetsForCheckOutPage(page);
    const searchAssetCodesRFIDScannerPage = new SearchAssetCodesRFIDScannerPage(page);
    const checkInCheckOutPage = new CheckInCheckOutPage(page);
    const equipmentListPage = new EquipmentListPage(page);
    const movementHistoryPage = new MovementHistoryPage(page);
    const recurringTicketsPage = new RecurringTicketsPage(page);
    const movementSummaryPage = new MovementSummaryPage(page);

    const assetView = new ViewAssetPage(page);


    // Declare requisitionNumber at test scope so it can be reused in later steps
    //let requisitionNumber: string = ''; 
    let uniqueDescription: string = '';
    let nlr: string = '';

    await test.step('Get unique description', async () => {
      uniqueDescription = await addEquipment.getUniqueDescription(); // Generate unique description and store in variable;
    });

    let uniqueName = uniqueDescription;


    //  await leftNav.goToAddEquipment();
    await test.step('Add Equipment', async () => {
      await leftNav.goToAddEquipment();
      // await leftNav.goToEquipmentPage();
      await page.waitForTimeout(2000);
      await addEquipment.enterEquipmentName(uniqueName);
      await addEquipment.selectEquipmentType(data.equipment.equipmentTypeForCheckout);
      await addEquipment.clickClearButtonForLocation();
      await addEquipment.enterCurrentLocation(data.equipment.cuurentLocation);
      await addEquipment.enterEquipmentTagNumber(uniqueName);
      await addEquipment.selectHomeLocation(data.equipment.cuurentLocation);
      await addEquipment.selectStatus(data.equipment.status);
      await addEquipment.selectRevenueGroup(data.equipment.revenueGroup);
      // await addEquipment.selectRevenueGroup('9219 - Project Delivery');
      await page.waitForTimeout(2000)
      await addEquipment.clickOnAdditionalInfo();
      await addEquipment.selectNLRListScope(data.equipment.NLRListScope);
      await page.waitForTimeout(2000); // Wait for 5 seconds to ensure the page is fully loaded
      await addEquipment.selectNLR(data.equipment.NLR);
      // await page.waitForTimeout(5000);
      nlr = await addEquipment.getDropdownValue(addEquipment.NLRDropdown);
      console.log('NLR value', nlr);
      await page.waitForTimeout(2000);
      await addEquipment.verifyDropdownValue(addEquipment.NLRDropdown, nlr);
      await addEquipment.clickPurchaseInfoSection();
      await page.waitForTimeout(2000);
      // await addEquipment.selectNotChargeable(data.equipment.notChargeable);
      await addEquipment.selectNotChargeable(data.equipment.fullyChargeable);
      await addEquipment.save();
      await page.waitForTimeout(8000);
      // await leftNav.clickAssetManagementMenu();
    });

    await test.step('Select Available Equipment from Equipment List', async () => {
      await leftNav.clickEquipmentList();
      await equipmentListPage.selectDefaultView('Default View');
      await page.waitForTimeout(2000);
      await equipmentListPage.enterEquipmentName(uniqueName);
      await equipmentListPage.scrollToStatusFilter();
      await equipmentListPage.verifyStatusFilter("Available/Checked In");

    })

    await test.step('Transfer Equipment', async () => {
      await leftNav.clickEquipmentList();
      // await recurringTicketsPage.selectDefaultView('Default View')
      // await page.waitForTimeout(5000);
      // await equipmentList.gotoEquipmentList();
      await equipmentListPage.selectDefaultView('Default View');
      await page.waitForTimeout(2000);
      await equipmentListPage.enterEquipmentName(uniqueName);
      await equipmentListPage.scrollToStatusFilter();
      await equipmentListPage.verifyStatusFilter("Available/Checked In");
      await equipmentListPage.clickEllipsisButton();
      await equipmentListPage.clickCheckInCheckOutButton();
      await checkInCheckOutPage.verifyModelTiTle();
      await page.waitForTimeout(8000);
      await checkInCheckOutPage.verifyPreFilledNLRListScopeDropdown(data.equipment.NLRListScope);
      await checkInCheckOutPage.verifyPreFilledNLRDropdown(nlr);
      await checkInCheckOutPage.verifyEquipmentName(uniqueName);
      await checkInCheckOutPage.verifyTransferStatus("Checked Out");
      await page.waitForTimeout(2000)
      await createBookingPage.selectBillingFrequency('Daily');
      //  await checkInCheckOutPage.verifyTransferTo(data.validUser.username);
      //  await checkInCheckOutPage.selectCheckOut('chhayauattest@pcs.in')
      await checkInCheckOutPage.enterCheckedOutUntilDate();
      await createBookingPage.openProjectSelectionModal();
      await projectSelectionModalPage.filterByProjectNumber(data.booking.modalwindow.project);
      await projectSelectionModalPage.selectProjectRowbyNumber(data.booking.modalwindow.project);
      await projectSelectionModalPage.clickApplyButton();
      await createBookingPage.selectTask(data.booking.modalwindow.task)
      await page.waitForTimeout(5000)
      // await createBookingPage.selectTask();
      await page.waitForTimeout(2000)
      await checkInCheckOutPage.verifyChargeableBehaviourDropdown(data.equipment.fullyChargeable);
      await page.waitForTimeout(2000)
      await checkInCheckOutPage.selectChargeableBehaviour(data.equipment.fullyChargeable);
      // await checkInCheckOutPage.verifyChargeableBehaviourDropdown("Chargeable");
      await checkInCheckOutPage.clickUpdateButton();
      await checkInCheckOutPage.verifyToast('Done!', 'Information has been saved successfully')

    })





    await test.step('Verify Billing Id In Movement History', async () => {
      await leftNav.goToMovementHistoryPage();
      // await equipmentListPage.gotoEquipmentList();
      await equipmentListPage.loadTime(
        movementHistoryPage.grid,
        'MovementHistory Data'
      );
      await movementHistoryPage.scrollToEquipmentTagFilter();
      await movementHistoryPage.enterEquipmentTag(uniqueName);
      // await movementHistoryPage.enterEquipmentTag('AUTO1780647113106');
      await movementHistoryPage.verifyField(movementHistoryPage.statusFirstRow, 'Checked Out', 'statusFirstRow');
      await movementHistoryPage.scrollToBillingIdFilter();
      await movementHistoryPage.verifyBillingIdNotBlank();
    });

    // verify ticket history on asset view page
    await test.step(`verify ticket history on asset view page`, async () => {
      await equipmentListPage.gotoEquipmentList();
      await equipmentListPage.verifyAssetLoadTime();
      await equipmentListPage.selectDefaultView('Default View');
      await equipmentListPage.enterEquipmentNameClear()
      //  await equipmentList.enterEquipmentName(filtervalue);
      await equipmentListPage.enterEquipmentName(uniqueName);
      await equipmentListPage.clickEplisButton();
      await equipmentListPage.clickViewIcon();
      await page.waitForTimeout(10000);
      // await addEquipment.clickOnTicketHistoryInfo();
      await assetView.clickOnCheckOutInformationInfo();


      await equipmentListPage.verifyDateIsToday(assetView.checkOutUntil, "Check Out Until")
      await equipmentListPage.verifyField(assetView.checkedOutTo, data.validUser.usernamewithemail, "checkedOutTo");
      await equipmentListPage.verifyField(assetView.allottedTo, "", "Allotted To");
      await page.waitForTimeout(5000);

      await assetView.clickOnMovementHistoryInformationInfo();
      await equipmentListPage.verifyField(assetView.equipmentLocation, data.equipment.cuurentLocation, "Equipment Location")
      await equipmentListPage.verifyField(assetView.equipmentLocationFirstRow, data.equipment.cuurentLocation, "Equipment Location")
      await equipmentListPage.verifyField(assetView.costCentre, "1", "costCentre")
      await equipmentListPage.verifyField(assetView.costCentreFirstRow, "1", "costCentre")
      await equipmentListPage.verifyField(assetView.status, "Checked Out", "Status")
      await equipmentListPage.verifyField(assetView.statusFirstRow, "Available/Checked In", "Status")
      await equipmentListPage.verifyField(assetView.condition, "Fully Functional", "Condition")
      await equipmentListPage.verifyField(assetView.conditionFirstRow, "Fully Functional", "Condition")
      await equipmentListPage.verifyField(assetView.doneBy, "chhaya", "Done By")
      await equipmentListPage.verifyField(assetView.doneByFirstRow, "chhaya", "Done By")
      await equipmentListPage.verifyField(assetView.transferTo, "chhaya", "transferTo")
      await equipmentListPage.verifyField(assetView.transferToFirstRow, "", "transferTo")
      await equipmentListPage.verifyDateIsToday(assetView.transferDate, "transfer Date")
      await equipmentListPage.verifyDateIsToday(assetView.transferDateFirstRow, "transfer Date")
      await equipmentListPage.verifyField(assetView.statusType, "Allotted Assets", "statusType")
      await equipmentListPage.verifyField(assetView.statusTypeFirstRow, "Unallotted Assets", "statusType")
      await equipmentListPage.verifyField(assetView.remarks, "", "Remarks")
      await equipmentListPage.verifyField(assetView.files, "", "Files")
      await assetView.clickCancelButton();



    })

    // verify the movement summary
    //verify the movement summary 
    await test.step('Verify Project and task In Movement Summary', async () => {
      await leftNav.goToMovementSummaryPage();
      // await equipmentListPage.gotoEquipmentList();
      await equipmentListPage.loadTime(
        movementSummaryPage.grid,
        'MovementSummary Data'
      );
      // await movementSummaryPage.scrollToEquipmentTagFilter();
      await movementSummaryPage.enterEquipmentTagNo(uniqueDescription);
      await page.waitForTimeout(8000);

      // await movementHistoryPage.enterEquipmentTag('AUTO1780647113106');
      // Verify asset has maximum 2 movement history entries
      await movementSummaryPage.clickView();
      await movementSummaryPage.verifyField(movementSummaryPage.isThisEquipmentBeingUsedOnAProject, 'Yes');
      await movementSummaryPage.verifyField(movementSummaryPage.project, '31032601');
      await movementSummaryPage.verifyField(movementSummaryPage.task, 'test');
      await movementSummaryPage.clickCancelButton()
      await page.waitForTimeout(3000);

    });




  });




  // // If asset is not chargeable- on checkout-checkin -billing will not be created (Correct)
  test('If asset is not chargeable- on checkout-checkin -billing will not be created (Correct)', async ({ page, data, homePage }) => {

    const leftNav = new LeftNavigationBar(page);
    const newBookingPage = new NewBookingPage(page);
    const projectSelectionModalPage = new ProjectSelectionModal(page);
    const bookingPage = new BookingsFilterPage(page);
    const createBookingPage = new CreateBookingPage(page);
    const addEquipment = new AddEquipmentPage(page);
    const assetsForCheckOutPage = new AssetsForCheckOutPage(page);
    const searchAssetCodesRFIDScannerPage = new SearchAssetCodesRFIDScannerPage(page);
    const checkInCheckOutPage = new CheckInCheckOutPage(page);
    const equipmentListPage = new EquipmentListPage(page);
    const movementHistoryPage = new MovementHistoryPage(page);
    const recurringTicketsPage = new RecurringTicketsPage(page);
    const emailLogs = new EmailLogsPage(page);

    // Declare requisitionNumber at test scope so it can be reused in later steps
    //let requisitionNumber: string = ''; 
    let uniqueDescription: string = '';
    let nlr: string = '';

    await test.step('Get unique description', async () => {
      uniqueDescription = await addEquipment.getUniqueDescription(); // Generate unique description and store in variable;
    });


    //  await leftNav.goToAddEquipment();
    await test.step('Add Equipment', async () => {
      await leftNav.goToAddEquipment();
      // await leftNav.goToEquipmentPage(); 
      await addEquipment.enterEquipmentName(uniqueDescription);
      await page.waitForTimeout(5000)
      await addEquipment.selectEquipmentType(data.equipment.equipmentTypeForCheckout);
      await addEquipment.clickClearButtonForLocation();
      await addEquipment.enterCurrentLocation(data.equipment.cuurentLocation);
      await addEquipment.enterEquipmentTagNumber(uniqueDescription);
      await addEquipment.selectHomeLocation(data.equipment.cuurentLocation);
      await addEquipment.selectStatus(data.equipment.status);
      await addEquipment.selectRevenueGroup(data.equipment.revenueGroup);
      // await addEquipment.selectRevenueGroup('9219 - Project Delivery');
      await page.waitForTimeout(2000)
      await addEquipment.clickOnAdditionalInfo();
      await addEquipment.selectNLRListScope(data.equipment.NLRListScope);
      await page.waitForTimeout(5000); // Wait for 5 seconds to ensure the page is fully loaded
      await addEquipment.selectNLR(data.equipment.NLR);
      nlr = await addEquipment.getDropdownValue(addEquipment.NLRDropdown);
      console.log('NLR value', nlr);
      await page.waitForTimeout(5000);
      await addEquipment.clickPurchaseInfoSection();
      await page.waitForTimeout(2000);
      await addEquipment.selectNotChargeable(data.equipment.notChargeable);
      await addEquipment.save();
      await page.waitForTimeout(8000);
      // await leftNav.clickAssetManagementMenu();
    });

    await test.step('Select Available Equipment from Equipment List', async () => {
      await leftNav.clickEquipmentList();
      await equipmentListPage.selectDefaultView('Default View');
      await page.waitForTimeout(2000);
      await equipmentListPage.enterEquipmentName(uniqueDescription);
      await equipmentListPage.scrollToStatusFilter();
      await equipmentListPage.verifyStatusFilter("Available/Checked In");

    })

    await test.step('Transfer Equipment', async () => {
      await leftNav.clickEquipmentList();
      // await recurringTicketsPage.selectDefaultView('Default View')
      // await page.waitForTimeout(5000);
      // await equipmentList.gotoEquipmentList();
      await equipmentListPage.selectDefaultView('Default View');
      await page.waitForTimeout(2000);
      await equipmentListPage.enterEquipmentName(uniqueDescription);
      await equipmentListPage.scrollToStatusFilter();
      await equipmentListPage.verifyStatusFilter("Available/Checked In");
      await equipmentListPage.clickEllipsisButton();
      await equipmentListPage.clickCheckInCheckOutButton();
      await checkInCheckOutPage.verifyModelTiTle();
      await page.waitForTimeout(8000);
      await checkInCheckOutPage.verifyPreFilledNLRListScopeDropdown(data.equipment.NLRListScope);
      await checkInCheckOutPage.verifyPreFilledNLRDropdown(nlr);
      await checkInCheckOutPage.verifyEquipmentName(uniqueDescription);
      await checkInCheckOutPage.verifyTransferStatus("Checked Out");
      await page.waitForTimeout(2000)
      await createBookingPage.selectBillingFrequency('Daily')
      //  await checkInCheckOutPage.verifyTransferTo(data.validUser.username);
      //  await checkInCheckOutPage.selectCheckOut('chhayauattest@pcs.in')
      await checkInCheckOutPage.enterCheckedOutUntilDate();
      await createBookingPage.openProjectSelectionModal();
      await projectSelectionModalPage.filterByProjectNumber(data.booking.modalwindow.project);
      await projectSelectionModalPage.selectProjectRowbyNumber(data.booking.modalwindow.project);
      await projectSelectionModalPage.clickApplyButton();
      await createBookingPage.selectTask(data.booking.modalwindow.task)
      await page.waitForTimeout(5000)
      // await createBookingPage.selectTask();
      await page.waitForTimeout(2000)
      await checkInCheckOutPage.verifyChargeableBehaviourDropdown(data.equipment.notChargeable);
      await page.waitForTimeout(2000)
      await checkInCheckOutPage.selectChargeableBehaviour(data.equipment.notChargeable);
      // await checkInCheckOutPage.verifyChargeableBehaviourDropdown("Chargeable");
      await checkInCheckOutPage.clickUpdateButton();
      await checkInCheckOutPage.verifyToast('Done!', 'Information has been saved successfully')

    })



    await test.step('Verify Billing Id In Movement History', async () => {
      // await leftNav.goToMovementHistory();
      await leftNav.goToMovementHistoryPage();
      // await equipmentListPage.gotoEquipmentList();
      await equipmentListPage.loadTime(
        movementHistoryPage.grid,
        'MovementHistory Data'
      );
      await movementHistoryPage.scrollToEquipmentTagFilter();
      await movementHistoryPage.enterEquipmentTag(uniqueDescription);
      // await movementHistoryPage.enterEquipmentTag('AUTO1780647113106');
      await movementHistoryPage.scrollToBillingIdFilter();
      await movementHistoryPage.verifyField(movementHistoryPage.statusFirstRow, 'Checked Out', 'statusFirstRow');
      await movementHistoryPage.verifyBillingIdBlank()
      console.log('Billing ID is blank as expected for non-chargeable equipment')
      // await movementHistoryPage.verifyBillingIdNotBlank();
    });

    await test.step('Mail should trigger to booked for and booked by person', async () => {
      console.log('Mail should trigger to booked for and booked by person')
      // await leftNav.goToAddEquipment();
      await leftNav.goToEmailLogs();

      // await emailLogs.gotoemail();
      await emailLogs.enterEmailSubject(`Equipment Check-Out Confirmed`);
      await emailLogs.verifyEmailSubject(`Equipment Check-Out Confirmed`);
      await emailLogs.enterEmailTo(data.validUser.username);
      await emailLogs.verifyEmailTo(data.validUser.username);
      await emailLogs.verifyIsDelivered('No');
      await emailLogs.validatedeliveredDate();
      await emailLogs.validateRecordCreationDate();
      await emailLogs.verifyCurrentDateTime(emailLogs.deliveredDateFirstRow, 'Delivered Date');
      await emailLogs.verifyCurrentDateTime(emailLogs.RecordCreationDateFirstRow, 'Record Creation Date');
      await emailLogs.scrollToEmailToFilterInput();
      await emailLogs.verifyEmailCCFilter(";;");
    })



  });


  // // // // If asset is partially chargeable billing will be created on selected project during Checkout
  test('If asset is partially chargeable billing will be created on selected project during Checkout', async ({ page, data, homePage }) => {

    const leftNav = new LeftNavigationBar(page);
    const newBookingPage = new NewBookingPage(page);
    const projectSelectionModalPage = new ProjectSelectionModal(page);
    const bookingPage = new BookingsFilterPage(page);
    const createBookingPage = new CreateBookingPage(page);
    const addEquipment = new AddEquipmentPage(page);
    const assetsForCheckOutPage = new AssetsForCheckOutPage(page);
    const searchAssetCodesRFIDScannerPage = new SearchAssetCodesRFIDScannerPage(page);
    const checkInCheckOutPage = new CheckInCheckOutPage(page);
    const equipmentListPage = new EquipmentListPage(page);
    const movementHistoryPage = new MovementHistoryPage(page);
    const recurringTicketsPage = new RecurringTicketsPage(page);
    const emailLogs = new EmailLogsPage(page);

    // Declare requisitionNumber at test scope so it can be reused in later steps
    //let requisitionNumber: string = ''; 
    let uniqueDescription: string = '';
    let billingID: string = '';
    let nlr: string = '';

    await test.step('Get unique description', async () => {
      uniqueDescription = await addEquipment.getUniqueDescription(); // Generate unique description and store in variable;
    });


    //  await leftNav.goToAddEquipment();
    await test.step('Add Equipment', async () => {
      await leftNav.goToAddEquipment();
      // await leftNav.goToEquipmentPage();
      await page.waitForTimeout(2000);
      await addEquipment.enterEquipmentName(uniqueDescription);
      await page.waitForTimeout(5000)
      await addEquipment.selectEquipmentType(data.equipment.equipmentTypeForCheckout);
      await addEquipment.clickClearButtonForLocation();
      await addEquipment.enterCurrentLocation(data.equipment.cuurentLocation);
      await addEquipment.enterEquipmentTagNumber(uniqueDescription);
      await addEquipment.selectHomeLocation(data.equipment.cuurentLocation);
      await addEquipment.selectStatus(data.equipment.status);
      await addEquipment.selectRevenueGroup(data.equipment.revenueGroup);
      // await addEquipment.selectRevenueGroup('9219 - Project Delivery');
      await page.waitForTimeout(2000)
      await addEquipment.clickOnAdditionalInfo();
      await addEquipment.selectNLRListScope(data.equipment.NLRListScope);
      await page.waitForTimeout(5000); // Wait for 5 seconds to ensure the page is fully loaded
      await addEquipment.selectNLR(data.equipment.NLR);
      nlr = await addEquipment.getDropdownValue(addEquipment.NLRDropdown);
      console.log('NLR value', nlr);
      await page.waitForTimeout(2000);
      await addEquipment.clickPurchaseInfoSection();
      // await addEquipment.selectNotChargeable(data.equipment.notChargeable);
      await addEquipment.selectNotChargeable(data.equipment.partiallyChargeable);
      await addEquipment.save();
      await page.waitForTimeout(8000);
      // await leftNav.clickAssetManagementMenu();
    });

    await test.step('Select Available Equipment from Equipment List', async () => {
      await leftNav.clickEquipmentList();
      await equipmentListPage.selectDefaultView('Default View');
      await page.waitForTimeout(2000);
      await equipmentListPage.enterEquipmentName(uniqueDescription);
      await equipmentListPage.scrollToStatusFilter();
      await equipmentListPage.verifyStatusFilter("Available/Checked In");

    })

    await test.step('Transfer Equipment', async () => {
      await leftNav.clickEquipmentList();
      // await recurringTicketsPage.selectDefaultView('Default View')
      // await page.waitForTimeout(5000);
      // await equipmentList.gotoEquipmentList();
      await equipmentListPage.selectDefaultView('Default View');
      await page.waitForTimeout(2000);
      await equipmentListPage.enterEquipmentName(uniqueDescription);
      await equipmentListPage.scrollToStatusFilter();
      await equipmentListPage.verifyStatusFilter("Available/Checked In");
      await equipmentListPage.clickEllipsisButton();
      await equipmentListPage.clickCheckInCheckOutButton();
      await checkInCheckOutPage.verifyModelTiTle();
      await page.waitForTimeout(8000);
      await checkInCheckOutPage.verifyPreFilledNLRListScopeDropdown(data.equipment.NLRListScope);
      await checkInCheckOutPage.verifyPreFilledNLRDropdown(nlr);
      await checkInCheckOutPage.verifyEquipmentName(uniqueDescription);
      await checkInCheckOutPage.verifyTransferStatus("Checked Out");
      await page.waitForTimeout(2000)
      await createBookingPage.selectBillingFrequency('Daily')
      //  await checkInCheckOutPage.verifyTransferTo(data.validUser.username);
      //  await checkInCheckOutPage.selectCheckOut('chhayauattest@pcs.in')
      await checkInCheckOutPage.enterCheckedOutUntilDate();
      await createBookingPage.openProjectSelectionModal();
      await projectSelectionModalPage.filterByProjectNumber(data.booking.modalwindow.project);
      await projectSelectionModalPage.selectProjectRowbyNumber(data.booking.modalwindow.project);
      await projectSelectionModalPage.clickApplyButton();
      await createBookingPage.selectTask(data.booking.modalwindow.task)
      await page.waitForTimeout(5000)
      // await createBookingPage.selectTask();
      // await page.waitForTimeout(2000)
      await checkInCheckOutPage.verifyChargeableBehaviourDropdown(data.equipment.partiallyChargeable);
      await page.waitForTimeout(2000)
      await checkInCheckOutPage.selectChargeableBehaviour(data.equipment.partiallyChargeable);
      // await checkInCheckOutPage.verifyChargeableBehaviourDropdown("Chargeable");
      await checkInCheckOutPage.clickUpdateButton();
      await checkInCheckOutPage.verifyToast('Done!', 'Information has been saved successfully')

    })



    await test.step('Verify Billing Id In Movement History', async () => {
      await leftNav.goToMovementHistoryPage();
      // await equipmentListPage.gotoEquipmentList();
      await equipmentListPage.loadTime(
        movementHistoryPage.grid,
        'MovementHistory Data'
      );
      await movementHistoryPage.scrollToEquipmentTagFilter();
      await movementHistoryPage.enterEquipmentTag(uniqueDescription);
      // await movementHistoryPage.enterEquipmentTag('AUTO1780647113106');
      await movementHistoryPage.verifyField(movementHistoryPage.statusFirstRow, 'Checked Out', 'statusFirstRow');
      await movementHistoryPage.scrollToBillingIdFilter();
      await movementHistoryPage.verifyBillingIdNotBlank();
    });

    await test.step('email verify the Equipment Check-Out Confirmed', async () => {
      console.log('email verify the Equipment Check-Out Confirmed')
      // await leftNav.goToAddEquipment();
      await leftNav.goToEmailLogs();

      // await emailLogs.gotoemail();
      await emailLogs.enterEmailSubject(`Equipment Check-Out Confirmed`);
      await emailLogs.verifyEmailSubject(`Equipment Check-Out Confirmed`);
      await emailLogs.enterEmailTo(data.validUser.username);
      await emailLogs.verifyEmailTo(data.validUser.username);
      await emailLogs.verifyIsDelivered('No');
      await emailLogs.validatedeliveredDate();
      await emailLogs.validateRecordCreationDate();
      // await emailLogs.verifyCurrentDateTime(emailLogs.deliveredDateFirstRow, 'Delivered Date');
      // await emailLogs.verifyCurrentDateTime(emailLogs.RecordCreationDateFirstRow, 'Record Creation Date');
      // await emailLogs.scrollToEmailToFilterInput();
      // await emailLogs.verifyEmailCCFilter(data.validUser.emailCC);
    })

  });


  // //Automation Script- create asset with vendor. that vendor will have permission of multiple location now transfer that asset and check movement history-multiple entries should not be created
  test('Automation Script- create asset with vendor. that vendor will have permission of multiple location now transfer that asset and check movement history-multiple entries should not be created', async ({ page, data, homePage }) => {

    const leftNav = new LeftNavigationBar(page);
    const newBookingPage = new NewBookingPage(page);
    const projectSelectionModalPage = new ProjectSelectionModal(page);
    const bookingPage = new BookingsFilterPage(page);
    const createBookingPage = new CreateBookingPage(page);
    const addEquipment = new AddEquipmentPage(page);
    const assetsForCheckOutPage = new AssetsForCheckOutPage(page);
    const searchAssetCodesRFIDScannerPage = new SearchAssetCodesRFIDScannerPage(page);
    const checkInCheckOutPage = new CheckInCheckOutPage(page);
    const equipmentListPage = new EquipmentListPage(page);
    const movementHistoryPage = new MovementHistoryPage(page);
    const recurringTicketsPage = new RecurringTicketsPage(page);
    const emailLogs = new EmailLogsPage(page);

    // Declare requisitionNumber at test scope so it can be reused in later steps
    //let requisitionNumber: string = ''; 
    let uniqueDescription: string = '';
    let billingID: string = '';
    let nlr: string = '';

    await test.step('Get unique description', async () => {
      uniqueDescription = await addEquipment.getUniqueDescription(); // Generate unique description and store in variable;
    });


    //  await leftNav.goToAddEquipment();
    await test.step('Add Equipment', async () => {
      await leftNav.goToAddEquipment();
      // await leftNav.goToEquipmentPage();
      await page.waitForTimeout(2000);
      await addEquipment.enterEquipmentName(uniqueDescription);
      await page.waitForTimeout(5000)
      await addEquipment.selectEquipmentType(data.equipment.equipmentTypeForCheckout);
      await addEquipment.clickClearButtonForLocation();
      await addEquipment.enterCurrentLocation(data.equipment.cuurentLocation);
      await addEquipment.enterEquipmentTagNumber(uniqueDescription);
      await addEquipment.selectHomeLocation(data.equipment.cuurentLocation);
      await addEquipment.selectStatus(data.equipment.status);
      await addEquipment.selectRevenueGroup(data.equipment.revenueGroup);
      // await addEquipment.selectRevenueGroup('9219 - Project Delivery');
      await page.waitForTimeout(2000)
      await addEquipment.clickOnAdditionalInfo();
      await addEquipment.selectNLRListScope(data.equipment.NLRListScope);
      await page.waitForTimeout(5000); // Wait for 5 seconds to ensure the page is fully loaded
      await addEquipment.selectNLR(data.equipment.NLR);
      nlr = await addEquipment.getDropdownValue(addEquipment.NLRDropdown);
      console.log('NLR value', nlr);
      await page.waitForTimeout(2000);
      await addEquipment.clickPurchaseInfoSection();
      await addEquipment.selectVendor("Automation-Anshika");
      // await addEquipment.selectNotChargeable(data.equipment.notChargeable);
      await addEquipment.selectNotChargeable(data.equipment.partiallyChargeable);
      await addEquipment.save();
      await page.waitForTimeout(8000);
      // await leftNav.clickAssetManagementMenu();
    });

    // // Select Available Equipment from Equipment List
    // await test.step('Select Available Equipment from Equipment List', async () => {
    //   await leftNav.clickEquipmentList();
    //   await equipmentListPage.selectDefaultView('Default View');
    //   await page.waitForTimeout(2000);
    //   await equipmentListPage.enterEquipmentName(uniqueDescription);
    //   await equipmentListPage.scrollToStatusFilter();
    //   await equipmentListPage.verifyStatusFilter("Available/Checked In");

    // })

    await test.step('Transfer Equipment', async () => {
      await leftNav.clickEquipmentList();
      // await recurringTicketsPage.selectDefaultView('Default View')
      // await page.waitForTimeout(5000);
      // await equipmentList.gotoEquipmentList();
      await equipmentListPage.selectDefaultView('Default View');
      await page.waitForTimeout(2000);
      await equipmentListPage.enterEquipmentName(uniqueDescription);
      await equipmentListPage.scrollToStatusFilter();
      await equipmentListPage.verifyStatusFilter("Available/Checked In");
      await equipmentListPage.clickEllipsisButton();
      await equipmentListPage.clickCheckInCheckOutButton();
      await checkInCheckOutPage.verifyModelTiTle();
      await page.waitForTimeout(8000);
      await checkInCheckOutPage.verifyPreFilledNLRListScopeDropdown(data.equipment.NLRListScope);
      await checkInCheckOutPage.verifyPreFilledNLRDropdown(nlr);
      await checkInCheckOutPage.verifyEquipmentName(uniqueDescription);
      await checkInCheckOutPage.verifyTransferStatus("Checked Out");
      await page.waitForTimeout(2000)
      await createBookingPage.selectBillingFrequency('Daily')
      //  await checkInCheckOutPage.verifyTransferTo(data.validUser.username);
      //  await checkInCheckOutPage.selectCheckOut('chhayauattest@pcs.in')
      await checkInCheckOutPage.enterCheckedOutUntilDate();
      await createBookingPage.openProjectSelectionModal();
      await projectSelectionModalPage.filterByProjectNumber(data.booking.modalwindow.project);
      await projectSelectionModalPage.selectProjectRowbyNumber(data.booking.modalwindow.project);
      await projectSelectionModalPage.clickApplyButton();
      // Verify task dropdown list
      // await createBookingPage.verifyTaskDropdownListFormat();
      // await page.waitForTimeout(2000);
      // Select task
      await createBookingPage.selectTask(data.booking.modalwindow.task);

      await page.waitForTimeout(2000);
      // Verify selected task
      await createBookingPage.verifySelectedTaskValue('test (0001)')
      await page.waitForTimeout(5000)
      // await createBookingPage.selectTask();
      // await page.waitForTimeout(2000)
      await checkInCheckOutPage.verifyChargeableBehaviourDropdown(data.equipment.partiallyChargeable);
      await page.waitForTimeout(2000)
      await checkInCheckOutPage.selectChargeableBehaviour(data.equipment.partiallyChargeable);
      // await checkInCheckOutPage.verifyChargeableBehaviourDropdown("Chargeable");
      await checkInCheckOutPage.clickUpdateButton();
      await checkInCheckOutPage.verifyToast('Done!', 'Information has been saved successfully')

    })



    await test.step('Verify Billing Id In Movement History', async () => {
      await leftNav.goToMovementHistoryPage();
      // await equipmentListPage.gotoEquipmentList();
      await equipmentListPage.loadTime(
        movementHistoryPage.grid,
        'MovementHistory Data'
      );
      await movementHistoryPage.scrollToEquipmentTagFilter();
      await movementHistoryPage.enterEquipmentTag(uniqueDescription);
      await page.waitForTimeout(8000);
      // await movementHistoryPage.enterEquipmentTag('AUTO1780647113106');
      // Verify asset has maximum 2 movement history entries
      await movementHistoryPage.verifyAssetMovementHistoryEntries(3);
      await movementHistoryPage.verifyField(movementHistoryPage.statusFirstRow, 'Checked Out', 'statusFirstRow');
      await movementHistoryPage.scrollToBillingIdFilter();
      await movementHistoryPage.verifyBillingIdNotBlank();
    });






    await test.step('email verify the Equipment Check-Out Confirmed', async () => {
      console.log('email verify the Equipment Check-Out Confirmed')
      // await leftNav.goToAddEquipment();
      await leftNav.goToEmailLogs();
      await page.waitForTimeout(2000);


      // await emailLogs.gotoemail();
      await emailLogs.enterEmailSubject(`Equipment Check-Out Confirmed`);
      await page.waitForTimeout(2000);
      await emailLogs.verifyEmailSubject(`Equipment Check-Out Confirmed`);
      await emailLogs.enterEmailTo(data.validUser.username);
      await page.waitForTimeout(2000);
      await emailLogs.verifyEmailTo(data.validUser.username);
      await emailLogs.verifyIsDelivered('No');
      await emailLogs.validatedeliveredDate();
      await emailLogs.validateRecordCreationDate();
      // await emailLogs.verifyCurrentDateTime(emailLogs.deliveredDateFirstRow, 'Delivered Date');
      // await emailLogs.verifyCurrentDateTime(emailLogs.RecordCreationDateFirstRow, 'Record Creation Date');
      // await emailLogs.scrollToEmailToFilterInput();
      // await emailLogs.verifyEmailCCFilter(data.validUser.emailCC);
    })

  });

})
