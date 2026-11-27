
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
import { ManageUserListPage } from 'pages/manageUser/ManageUserListPage';
import { MyNewBookingPage } from 'pages/newbooking/MyNewBookingPage';



/**
 * Create Booking
 * --------------------------------
 */
test.describe('Create Booking', () => {

  // //   // // verify extend button 
  // test('User should be able to create booking', async ({ page, data, homePage }) => {

  //   const leftNav = new LeftNavigationBar(page);
  //   const newBookingPage = new NewBookingPage(page);
  //   const projectSelectionModalPage = new ProjectSelectionModal(page);
  //   const bookingPage = new BookingsFilterPage(page);
  //   const createBookingPage = new CreateBookingPage(page);
  //   const addEquipment = new AddEquipmentPage(page);
  //   const assetsForCheckOutPage = new AssetsForCheckOutPage(page);
  //   const searchAssetCodesRFIDScannerPage = new SearchAssetCodesRFIDScannerPage(page);
  //   const checkInCheckOutPage = new CheckInCheckOutPage(page);
  //   const equipmentListPage = new EquipmentListPage(page);
  //   const movementHistoryPage = new MovementHistoryPage(page);
  //   const recurringTicketsPage = new RecurringTicketsPage(page);
  //   const emailLogs = new EmailLogsPage(page);

  //   // Declare requisitionNumber at test scope so it can be reused in later steps
  //   //let requisitionNumber: string = ''; 
  //   let billingID: string = '';
  //   let uniqueDescription: string = '';
  //   let nlr: string = '';

  //   await test.step('Get unique description', async () => {
  //     uniqueDescription = await addEquipment.getUniqueDescription(); // Generate unique description and store in variable;
  //   });

  //   // Add Asset
  //   await test.step('Add Asset', async () => {
  //     await leftNav.goToAddEquipment();
  //     await addEquipment.enterEquipmentName(uniqueDescription);
  //     await page.waitForTimeout(3000);
  //     // await addEquipment.selectEquipmentType(data.equipment.equipmentType);
  //     await addEquipment.selectEquipmentTypeDropdown('Equipment Type', 'Automation_Category');

  //     await addEquipment.clickClearButtonForLocation();
  //     await addEquipment.enterCurrentLocation(data.equipment.cuurentLocation);
  //     // await addEquipment.enterCurrentLocation('Automation_Category');
  //     await addEquipment.enterEquipmentTagNumber(uniqueDescription);
  //     await addEquipment.selectHomeLocation(data.equipment.cuurentLocation);
  //     //  await addEquipment.selectHomeLocation('Automation_Category');
  //     await addEquipment.selectStatus(data.equipment.status);
  //     await addEquipment.selectRevenueGroup(data.equipment.revenueGroup);
  //     await addEquipment.clickOnAdditionalInfo();
  //     await addEquipment.selectNLRListScope(data.equipment.NLRListScope);
  //     await page.waitForTimeout(5000); // Wait for 5 seconds to ensure the page is fully loaded
  //     await addEquipment.selectNLR(data.equipment.NLR);
  //     await page.waitForTimeout(5000);
  //     await addEquipment.clickPurchaseInfoSection();
  //     await addEquipment.selectNotChargeable(data.equipment.notChargeable);
  //     await page.waitForTimeout(2000);
  //     await addEquipment.save();
  //     await page.waitForTimeout(5000);
  //     await leftNav.clickAssetManagementMenu();
  //   });

  //   // Navigate to New Booking
  //   await test.step('Navigate to New Booking', async () => {
  //     // await leftNav.goToNewBooking();
  //     await newBookingPage.search.gotoNewBooking()
  //   });

  //   // Select location and equipment type
  //   await test.step('Select location and equipment type', async () => {
  //     // await newBookingPage.search.selectLocation(data.booking.location);
  //     // await newBookingPage.search.selectEquipmentType(data.booking.equipmentType);

  //     await recurringTicketsPage.selectTextareaDropdownByLabel('Location', 'Automation_location_Chhaya');
  //     await newBookingPage.search.selectEquipmentType(data.booking.equipmentType);
  //   });

  //   // Check availability
  //   await test.step('Check availability', async () => {
  //     await newBookingPage.search.checkAvailability();
  //   });

  //   // Click on plus icon for equipment
  //   await test.step('Click on plus icon for equipment', async () => {
  //     //const uniqueDescription = await addEquipment.getUniqueDescription();
  //     await newBookingPage.grid.maximizeWindow();
  //     await newBookingPage.grid.clickPlusIcon(uniqueDescription);

  //   });

  //   // Add booking details for equipment
  //   await test.step('Add booking details for equipment', async () => {
  //     //const uniqueDescription = await addEquipment.getUniqueDescription();
  //     await page.waitForTimeout(10000);
  //     await createBookingPage.selectDates();
  //     // await createBookingPage.selectCurrentDates();
  //     // await createBookingPage.selectNextWeekDates();
  //     //uniqueDescription = await createBookingPage.getUniqueDescription();
  //     await createBookingPage.notes.fill(uniqueDescription); // Use the generated unique description as notes
  //     // await createBookingPage.verifyPreFilledIsthiEequipmentBeingUsedOnaProject('×Yes')
  //     await createBookingPage.selectBillingFrequency('Daily');
  //     // await checkInCheckOutPage.verifyNLRDropdown("NLR-AU-L-Chhaya | 12.00 AUD | Day");
  //     // nlr = await checkInCheckOutPage.getDropdownValue(checkInCheckOutPage.NLRDropdown);
  //     // console.log('NLR value', nlr);
  //     // await page.waitForTimeout(2000);
  //     // await checkInCheckOutPage.verifyDropdownValue(checkInCheckOutPage.NLRDropdown, nlr);

  //     await createBookingPage.openProjectSelectionModal();
  //     await projectSelectionModalPage.filterByProjectNumber(data.booking.modalwindow.project);
  //     await projectSelectionModalPage.selectProjectRowbyNumber(data.booking.modalwindow.project);
  //     await projectSelectionModalPage.clickApplyButton();
  //     await page.waitForTimeout(2000);
  //     await createBookingPage.selectTask(data.booking.modalwindow.task);
  //     await page.waitForTimeout(2000);
  //     await createBookingPage.verifySelectedTaskValue('test (0001)');
  //     await page.waitForTimeout(2000);
  //     // await checkInCheckOutPage.verifyChargeableBehaviourDropdown("Not Chargeable");
  //     await page.waitForTimeout(2000);
  //     // await checkInCheckOutPage.selectChargeableBehaviour("Not Chargeable");
  //     // await createBookingPage.saveButton.click();
  //     // ✅ Wait for Save button to be visible & enabled
  //     await expect(createBookingPage.saveButton).toBeVisible();
  //     await expect(createBookingPage.saveButton).toBeEnabled();

  //     await createBookingPage.saveButton.click();
  //     await createBookingPage.verifyToast('Done!', 'Information has been saved successfully');


  //   });


  //   // Click on Bookings
  //   await test.step('Click on Bookings', async () => {
  //     //  await leftNav.clickBookings();
  //     await bookingPage.gotoBookingPage()
  //   });

  //   // Search Filter and Check Out
  //   await test.step('Search Filter and Check Out', async () => {
  //     await bookingPage.scrollToNotesFilter();
  //     await bookingPage.enterNotesFilter(uniqueDescription);
  //     await bookingPage.clickAssetsForCheckOut();
  //     await assetsForCheckOutPage.scrollToEquipmentTagFilter();
  //     // await assetsForCheckOutPage.enterEquipmentTagFilter(uniqueDescription);
  //     await assetsForCheckOutPage.clickRfidScanner();
  //     await searchAssetCodesRFIDScannerPage.clickOpenScanButton();
  //     await searchAssetCodesRFIDScannerPage.enterScanLog(uniqueDescription);
  //     await searchAssetCodesRFIDScannerPage.clickDoneButton();
  //     // await assetsForCheckOutPage.enterEquipmentTagFilter(uniqueDescription);
  //     // await assetsForCheckOutPage.clickCheckOutBookingLink();
  //     // await checkInCheckOutPage.clickUpdateButton();
  //   });

  //   // verify the checkout icon show
  //   await test.step('verify the checkout icon show ', async () => {
  //     await assetsForCheckOutPage.verifyHeading()
  //     await page.waitForTimeout(5000)
  //     await expect(assetsForCheckOutPage.checkOutBookingLink).toBeVisible();

  //     await assetsForCheckOutPage.clickCheckOutBookingLink();
  //     // add - verify status- fill bydefaualt status value- 
  //     await checkInCheckOutPage.verifyModelTiTle();
  //     await page.waitForTimeout(8000);
  //     await checkInCheckOutPage.verifyPreFilledNLRListScopeDropdown(data.equipment.NLRListScope);
  //     await checkInCheckOutPage.verifyPreFilledNLRDropdown(nlr);
  //     // await  checkInCheckOutPage.verifyTransferStatus('Checked Out')
  //     // await checkInCheckOutPage.verifyPreFilledEquipmentStatus('Checked Out')
  //     // await checkInCheckOutPage.verifyFieldExact()
  //     await createBookingPage.selectBillingFrequency('Daily')

  //     await checkInCheckOutPage.verifyFieldExact(checkInCheckOutPage.preFilledEquipmentStatus, 'Checked Out')
  //     await checkInCheckOutPage.verifyPreFilledIsThisEquipmentBeingUsedOnAProject('Yes');
  //     await checkInCheckOutPage.verifyFieldExactValue(checkInCheckOutPage.preFilledCheckOutTo, data.validUser.usernamewithemail)


  //     await expect(checkInCheckOutPage.updateButton).toBeVisible();
  //     await expect(checkInCheckOutPage.updateButton).toBeEnabled();

  //     await checkInCheckOutPage.clickUpdateButton();
  //     await checkInCheckOutPage.verifyToast('Done!', 'Information has been saved successfully');
  //     await checkInCheckOutPage.verifyPageTiTle()
  //   })

  //   // Click on Bookings
  //   await test.step('Click on Bookings', async () => {
  //     await leftNav.clickBookings();
  //     await bookingPage.gotoBookingPage()
  //   });


  //   //Verify booking in Bookings grid 
  //   await test.step('Verify booking in Bookings grid', async () => {
  //     // await leftNav.clickBookings();
  //     // await bookingPage.gotoBookingPage()
  //     await bookingPage.scrollToNotesFilter();
  //     await bookingPage.enterNotesFilter(uniqueDescription);
  //     await bookingPage.verifyField(bookingPage.isThisEequipmentBeingUsedOnaProjectFirstRow, "Yes", "Is this equipment being used on a project?");
  //     await bookingPage.verifyViewIconIsVisible();
  //     await bookingPage.verifyExtendReservationIconIsVisible();
  //     //await bookingPage.verifyMovingTruckIconIsNotVisible();
  //     await bookingPage.verifyEllipsisButtonIsNotVisible();
  //     await bookingPage.verifyDeleteIconIsNotVisible();
  //     await bookingPage.verifyEditIconIsNotVisible();
  //     await bookingPage.verifyField(bookingPage.bookingStatusFirstRow, 'Checked-Out', 'Booking Status');
  //     await bookingPage.scrollToBookingStatus()
  //     await bookingPage.verifyField(bookingPage.createdByFirstRow, data.validUser.user, "Created By")
  //     await bookingPage.verifyCreatedDateTime();
  //     await bookingPage.verifyBillingIdNotBlank();
  //     billingID = await bookingPage.getBillingId();
  //     // Print to console 
  //     console.log(`billingID Number: ${billingID}`);

  //   });

  //   // Verify Status in Equipment List
  //   await test.step('Verify Status in Equipment List', async () => {
  //     // await leftNav.clickEquipmentList();
  //     await equipmentListPage.gotoEquipmentList();
  //     await equipmentListPage.enterEquipmentName(uniqueDescription);
  //     await equipmentListPage.scrollToStatusFilter();
  //     await equipmentListPage.verifyStatusFilter("Checked Out");
  //   })

  //   // Verify Billing Id In Movement History
  //   await test.step('Verify Billing Id In Movement History', async () => {
  //     await leftNav.goToMovementHistory();
  //     await equipmentListPage.loadTime(
  //       movementHistoryPage.grid,
  //       'MovementHistory Data'
  //     );
  //     await movementHistoryPage.scrollToEquipmentTagFilter();
  //     await movementHistoryPage.enterEquipmentTag(uniqueDescription);
  //     await movementHistoryPage.scrollToBillingIdFilter();
  //     await movementHistoryPage.verifyBillingIdNotBlank();
  //   });

  //   // Mail should trigger to booked for and booked by person
  //   await test.step('Mail should trigger to booked for and booked by person', async () => {
  //     console.log('Mail should trigger to booked for and booked by person')
  //     // await leftNav.goToAddEquipment();
  //     await leftNav.goToEmailLogs();
  //     await page.waitForTimeout(2000);

  //     // await emailLogs.gotoemail();
  //     await emailLogs.enterEmailSubject(`Equipment Booking ${billingID} Created`);
  //     await page.waitForTimeout(2000);
  //     await emailLogs.verifyEmailSubject(`Equipment Booking ${billingID} Created`);
  //     await emailLogs.enterEmailTo(data.validUser.username);
  //     await page.waitForTimeout(2000);
  //     await emailLogs.verifyEmailTo(data.validUser.username);
  //     await emailLogs.verifyIsDelivered('No');
  //     await emailLogs.validatedeliveredDate();
  //     await emailLogs.validateRecordCreationDate();
  //     // await emailLogs.verifyCurrentDateTime(emailLogs.deliveredDateFirstRow, 'Delivered Date');
  //     // await emailLogs.verifyCurrentDateTime(emailLogs.RecordCreationDateFirstRow, 'Record Creation Date');
  //     await emailLogs.scrollToEmailToFilterInput();
  //     await emailLogs.verifyEmailCCFilter(data.validUser.emailCC);
  //   })



  //    //Click on Bookings
  //   await test.step('Click on Bookings', async () => {
  //     await leftNav.clickBookings();
  //     await bookingPage.gotoBookingPage()
  //   });

  //   //  When extension done- "To" Date in Booking and "Allotted Upto(Checkout Date)" should be updated.
  //   await test.step(' When extension done- "To" Date in Booking and "Allotted Upto(Checkout Date)" should be updated.', async () => {
  //     console.log(' When extension done- "To" Date in Booking and "Allotted Upto(Checkout Date)" should be updated.')
  //     await bookingPage.scrollToNotesFilter();
  //     await bookingPage.enterNotesFilter(uniqueDescription);

  //     await bookingPage.clickOnExtendReservationDate();
  //     await page.waitForTimeout(5000);
  //     await bookingPage.selectExtendReservationDate();
  //     await page.waitForTimeout(5000);
  //     const popupDate = await bookingPage.getExtendEndDate();
  //     console.log('Extend End date popupDate ', popupDate);
  //     await bookingPage.clcikOnUpdateButton();
  //     await createBookingPage.verifyToast('Done!', 'Information has been saved successfully')
  //     await page.waitForTimeout(5000);

  //     // verify this from date and to date
  //     await bookingPage.gotoBookingPage()

  //     await bookingPage.scrollToNotesFilter();
  //     await bookingPage.enterNotesFilter(uniqueDescription);
  //     await bookingPage.verifyViewIconIsVisible();
  //     await bookingPage.verifyExtendReservationIconIsVisible();
  //     //await bookingPage.verifyMovingTruckIconIsNotVisible();
  //     await bookingPage.verifyEllipsisButtonIsNotVisible();
  //     await bookingPage.verifyDeleteIconIsNotVisible();
  //     await bookingPage.verifyEditIconIsNotVisible();
  //     await bookingPage.verifyFromDate();
  //     // await bookingPage.getTodate();
  //     // const popupDate = await bookingPage.getExtendEndDate();
  //     const gridToDate = await bookingPage.getTodate();
  //     console.log('Grid to Date', gridToDate)
  //     expect(gridToDate).toBe(popupDate);
  //     console.log(`Grid To date ${gridToDate} is equal to PopupDate ${popupDate}`)



  //     await bookingPage.verifyField(bookingPage.bookingStatusFirstRow, 'Checked-Out', 'Booking Status');
  //     await bookingPage.scrollToBookingStatus()
  //     await bookingPage.verifyField(bookingPage.createdByFirstRow, data.validUser.user, "Created By")
  //     // await bookingPage.verifyCreatedDateTime();
  //     billingID = await bookingPage.getBillingId();
  //     // Print to console 
  //     console.log(`billingID Number: ${billingID}`);
  //   });


  // });


  // //  Verify that when you select More then 10 equipment type with large data the data should populate in Availability Calendar
  // test('Verify that when you select More then 10 equipment type with large data the data should populate in Availability Calendar', async ({ page, data, homePage }) => {

  //   const leftNav = new LeftNavigationBar(page);
  //   const newBookingPage = new NewBookingPage(page);
  //   const projectSelectionModalPage = new ProjectSelectionModal(page);
  //   const bookingPage = new BookingsFilterPage(page);
  //   const createBookingPage = new CreateBookingPage(page);
  //   const addEquipment = new AddEquipmentPage(page);
  //   const assetsForCheckOutPage = new AssetsForCheckOutPage(page);
  //   const searchAssetCodesRFIDScannerPage = new SearchAssetCodesRFIDScannerPage(page);
  //   const checkInCheckOutPage = new CheckInCheckOutPage(page);
  //   const equipmentListPage = new EquipmentListPage(page);
  //   const movementHistoryPage = new MovementHistoryPage(page);
  //   const recurringTicketsPage = new RecurringTicketsPage(page);
  //   const emailLogs = new EmailLogsPage(page);
  //   const userListPage = new ManageUserListPage(page);

  //   // Declare requisitionNumber at test scope so it can be reused in later steps
  //   //let requisitionNumber: string = ''; 
  //   let billingID: string = '';
  //   let uniqueDescription: string = '';

  //   await test.step('Get unique description', async () => {
  //     uniqueDescription = await addEquipment.getUniqueDescription(); // Generate unique description and store in variable;
  //   });

  //   // let name = uniqueDescription;
  //   let name = "auto_1793788691078";

  //   await test.step('Add Asset', async () => {
  //     await leftNav.goToAddEquipment();
  //     await addEquipment.enterEquipmentName(uniqueDescription);
  //     await leftNav.clickAssetManagementMenu();
  //   });

  //   // await test.step('Navigate to New Booking', async () => {
  //   //   // await leftNav.goToNewBooking();
  //   //   await newBookingPage.search.gotoNewBooking()
  //   // });

  //   // await test.step('Select location and equipment type', async () => {
  //   //   await page.waitForTimeout(2000);
  //   //    await newBookingPage.search.selectMultipleEquipmentType(data.booking.multipleEquipmentType);
  //   //   await page.waitForTimeout(2000);
  //   // });

  //   // //Check availability
  //   // await test.step('Check availability', async () => {
  //   //   await newBookingPage.search.checkAvailability();
  //   //   await page.waitForTimeout(10000);
  //   // });


  //   // case - check that when loading time equipemnt type
  //   await test.step('Navigate to New Booking', async () => {
  //     // await leftNav.goToNewBooking();
  //     await newBookingPage.search.gotoNewBooking()
  //   });

  //   await test.step('loading time equipemnt type equipment type', async () => {
  //     await page.waitForTimeout(2000);
  //     await newBookingPage.search.selectTakeLoadTimeEquipmentType(data.booking.equipmentType);
  //     await page.waitForTimeout(2000);
  //   });



  //   await test.step('Click on Bookings', async () => {
  //     await leftNav.clickBookings();
  //     await bookingPage.gotoBookingPage()
  //   });

  //   await test.step('Verify booking in Bookings grid', async () => {
  //     await bookingPage.scrollToNotesFilter();
  //     await bookingPage.enterNotesFilter(name);
  //     await bookingPage.verifyField(bookingPage.isThisEequipmentBeingUsedOnaProjectFirstRow, "Yes", "Is this equipment being used on a project?");
  //     // await bookingPage.verifyViewIconIsVisible();
  //     // await bookingPage.verifyExtendReservationIconIsVisible();
  //     // //await bookingPage.verifyMovingTruckIconIsNotVisible();
  //     // await bookingPage.verifyEllipsisButtonIsNotVisible();
  //     // await bookingPage.verifyDeleteIconIsNotVisible();
  //     // await bookingPage.verifyEditIconIsNotVisible();
  //     await bookingPage.verifyField(bookingPage.bookingStatusFirstRow, 'Due for Check-Out', 'Booking Status');
  //     await bookingPage.scrollToBookingStatus()
  //     await bookingPage.verifyField(bookingPage.createdByFirstRow, data.validUser.user, "Created By")
  //     await bookingPage.clickOnBookingStatusIconFilter();
  //     await page.waitForTimeout(5000);
  //     await userListPage.checkToastMessage();
  //     await bookingPage.verifyField(bookingPage.bookingStatusFirstRow, 'Due for Check-Out', 'Booking Status');
  //     // await bookingPage.verifyCreatedDateTime();
  //     await bookingPage.verifyBillingIdNotBlank();
  //     billingID = await bookingPage.getBillingId();
  //     // Print to console 
  //     console.log(`billingID Number: ${billingID}`);

  //   });








  // });



  //  // // verify extend button 
  test('User should be able to create booking, booking grid', async ({ page, data, homePage }) => {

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
    const myNewBookingPage = new MyNewBookingPage(page);
    const userListPage = new ManageUserListPage(page);

    // Declare requisitionNumber at test scope so it can be reused in later steps
    //let requisitionNumber: string = ''; 
    let billingID: string = '';
    let uniqueDescription: string = '';
    let nlr: string = '';
    let bookingBillingFreq: string = '';
    let bookingChargeableBehaviour: string = '';

    await test.step('Get unique description', async () => {
      uniqueDescription = await addEquipment.getUniqueDescription(); // Generate unique description and store in variable;
    });

    // Add Asset
    await test.step('Add Asset', async () => {
      await leftNav.goToAddEquipment();
      await addEquipment.enterEquipmentName(uniqueDescription);
      await page.waitForTimeout(3000);
      // await addEquipment.selectEquipmentType(data.equipment.equipmentType);
      await addEquipment.selectEquipmentTypeDropdown('Equipment Type', 'Automation_Category');

      await addEquipment.clickClearButtonForLocation();
      await addEquipment.enterCurrentLocation(data.equipment.cuurentLocation);
      // await addEquipment.enterCurrentLocation('Automation_Category');
      await addEquipment.enterEquipmentTagNumber(uniqueDescription);
      await addEquipment.selectHomeLocation(data.equipment.cuurentLocation);
      //  await addEquipment.selectHomeLocation('Automation_Category');
      await addEquipment.selectStatus(data.equipment.status);
      await addEquipment.selectRevenueGroup(data.equipment.revenueGroup);
      await addEquipment.clickOnAdditionalInfo();
      await addEquipment.selectNLRListScope(data.equipment.NLRListScope);
      await page.waitForTimeout(5000); // Wait for 5 seconds to ensure the page is fully loaded
      await addEquipment.selectNLR(data.equipment.NLR);
      nlr = await checkInCheckOutPage.getDropdownValue(checkInCheckOutPage.NLRDropdown);
      console.log('NLR value', nlr);
      await page.waitForTimeout(5000);
      await addEquipment.clickPurchaseInfoSection();
      await addEquipment.selectNotChargeable(data.equipment.partiallyChargeable);
      bookingChargeableBehaviour = await checkInCheckOutPage.getDropdownValue(checkInCheckOutPage.chargeableBehaviour);
      console.log('Chargeable Behaviour value', bookingChargeableBehaviour);
      await page.waitForTimeout(2000);
      await addEquipment.save();
      await page.waitForTimeout(5000);
      await leftNav.clickAssetManagementMenu();
    });

    // Navigate to New Booking
    await test.step('Navigate to New Booking', async () => {
      // await leftNav.goToNewBooking();
      await newBookingPage.search.gotoNewBooking()
    });

    // Select location and equipment type
    await test.step('Select location and equipment type', async () => {
      // await newBookingPage.search.selectLocation(data.booking.location);
      // await newBookingPage.search.selectEquipmentType(data.booking.equipmentType);

      await recurringTicketsPage.selectTextareaDropdownByLabel('Location', 'Automation_location_Chhaya');
      await newBookingPage.search.selectEquipmentType(data.booking.equipmentType);
    });

    // Check availability
    await test.step('Check availability', async () => {
      await newBookingPage.search.checkAvailability();
    });

    await test.step('verify this ticket does not show in calender', async () => {
      //  await myNewBookingPage.bookingSearch('AUTO1782884787308');
      await myNewBookingPage.bookingSearch(uniqueDescription);
      await page.waitForTimeout(5000);
    })

    // Click on plus icon for equipment
    await test.step('Click on plus icon for equipment', async () => {
      //const uniqueDescription = await addEquipment.getUniqueDescription();
      await newBookingPage.grid.maximizeWindow();
      await newBookingPage.grid.clickPlusIcon(uniqueDescription);

    });

    // Add booking details for equipment
    await test.step('Add booking details for equipment', async () => {
      //const uniqueDescription = await addEquipment.getUniqueDescription();
      await page.waitForTimeout(10000);
      await createBookingPage.selectDates();
      // await createBookingPage.selectCurrentDates();
      // await createBookingPage.selectNextWeekDates();
      //uniqueDescription = await createBookingPage.getUniqueDescription();
      await createBookingPage.notes.fill(uniqueDescription); // Use the generated unique description as notes
      // await createBookingPage.verifyPreFilledIsthiEequipmentBeingUsedOnaProject('×Yes')
      //  await createBookingPage.selectBillingFrequency('Daily');
      bookingBillingFreq = await checkInCheckOutPage.getDropdownValue(createBookingPage.billingFrequencyDropdown);
      console.log('billing frequency  value', bookingBillingFreq);
      await page.waitForTimeout(2000);
      // await checkInCheckOutPage.verifyDropdownValue(createBookingPage.billingFrequencyDropdown, bookingBillingFreq);
      // await createBookingPage.selectBillingFrequency('Daily');
      // await checkInCheckOutPage.verifyNLRDropdown("NLR-AU-L-Chhaya | 12.00 AUD | Day");
      // nlr = await checkInCheckOutPage.getDropdownValue(checkInCheckOutPage.NLRDropdown);
      // console.log('NLR value', nlr);
      // await page.waitForTimeout(2000);
      // await checkInCheckOutPage.verifyDropdownValue(checkInCheckOutPage.NLRDropdown, nlr);

      await createBookingPage.openProjectSelectionModal();
      await projectSelectionModalPage.filterByProjectNumber(data.booking.modalwindow.project);
      await projectSelectionModalPage.selectProjectRowbyNumber(data.booking.modalwindow.project);
      await projectSelectionModalPage.clickApplyButton();
      await page.waitForTimeout(2000);
      await createBookingPage.selectTask(data.booking.modalwindow.task);
      await page.waitForTimeout(2000);
      await createBookingPage.verifySelectedTaskValue('test (0001)');
      await page.waitForTimeout(2000);

      bookingChargeableBehaviour = await checkInCheckOutPage.getDropdownValue(checkInCheckOutPage.chargeableBehaviour);
      console.log('booking chargeable behaviour value', bookingChargeableBehaviour);
      await page.waitForTimeout(2000);
      // await checkInCheckOutPage.verifyChargeableBehaviourDropdown("Not Chargeable");
      // await page.waitForTimeout(2000);
      // await checkInCheckOutPage.selectChargeableBehaviour("Not Chargeable");

      // verify the booking details
      // await checkInCheckOutPage.verifyFieldExact(checkInCheckOutPage.preFilledEquipmentStatus, 'Due for Check-Out')
      await createBookingPage.verifyPreFilledNLRDropdown(nlr);
      await createBookingPage.verifyBookingDefaultValues();

      const equipmentType = await createBookingPage.getValue(createBookingPage.bookingDetailsEquipmentType);
      console.log('Equipment Type value', equipmentType);
      await page.waitForTimeout(2000);
      await createBookingPage.verifyDefaultValue(createBookingPage.bookingDetailsEquipmentType, 'Automation_Category');

      //equipment to be reserved
      const equipmentToBeReserved = await createBookingPage.getValue(createBookingPage.bookingEquipmentToBeReserved);
      console.log('bookingEquipmentToBeReserved value', equipmentToBeReserved);
      await page.waitForTimeout(2000);
      await createBookingPage.verifyDefaultValue(createBookingPage.bookingEquipmentToBeReserved, 'Automation_Category');

      //equipment to cost center
      const equipmentCostCenter = await createBookingPage.getValue(createBookingPage.bookingDetailsEquipmentCostCenter);
      console.log('bookingEquipmentCostCenter value', equipmentCostCenter);
      await page.waitForTimeout(2000);
      await createBookingPage.verifyDefaultValue(createBookingPage.bookingDetailsEquipmentCostCenter, 'data.equipment.revenueGroup');

      //daily cost of equipment
      const equipmentDailyCostOfEquipment = await createBookingPage.getValue(createBookingPage.bookingDetailsCostOfEquipment);
      console.log('equipmentDailyCostOfEquipment value', equipmentDailyCostOfEquipment);
      await page.waitForTimeout(2000);
      await createBookingPage.verifyDefaultValue(createBookingPage.bookingDetailsCostOfEquipment, '700.00');


      // ✅ Wait for Save button to be visible & enabled
      await expect(createBookingPage.saveButton).toBeVisible();
      await expect(createBookingPage.saveButton).toBeEnabled();

      await createBookingPage.saveButton.click();
      await createBookingPage.verifyToast('Done!', 'Information has been saved successfully');


    });


    // Click on Bookings
    await test.step('Click on Bookings', async () => {
      //  await leftNav.clickBookings();
      await bookingPage.gotoBookingPage()
    });

    // Search Filter and Check Out
    await test.step('Search Filter and Check Out', async () => {
      await bookingPage.scrollToNotesFilter();
      await bookingPage.enterNotesFilter(uniqueDescription);
      await bookingPage.clickAssetsForCheckOut();
      await assetsForCheckOutPage.scrollToEquipmentTagFilter();
      // await assetsForCheckOutPage.enterEquipmentTagFilter(uniqueDescription);
      await assetsForCheckOutPage.clickRfidScanner();
      await searchAssetCodesRFIDScannerPage.clickOpenScanButton();
      await searchAssetCodesRFIDScannerPage.enterScanLog(uniqueDescription);
      await searchAssetCodesRFIDScannerPage.clickDoneButton();
      // await assetsForCheckOutPage.enterEquipmentTagFilter(uniqueDescription);
      // await assetsForCheckOutPage.clickCheckOutBookingLink();
      // await checkInCheckOutPage.clickUpdateButton();
    });

    // verify the checkout icon show, and checkout the equipment from checkout page
    await test.step('verify the checkout icon show ', async () => {
      await assetsForCheckOutPage.verifyHeading()
      await page.waitForTimeout(5000)
      await expect(assetsForCheckOutPage.checkOutBookingLink).toBeVisible();

      await assetsForCheckOutPage.clickCheckOutBookingLink();
      // add - verify status- fill bydefaualt status value- 
      await checkInCheckOutPage.verifyModelTiTle();
      await page.waitForTimeout(10000);
      await checkInCheckOutPage.verifyPreFilledNLRListScopeDropdown(data.equipment.NLRListScope);
      await checkInCheckOutPage.verifyPreFilledNLRDropdown(nlr);
      // await  checkInCheckOutPage.verifyTransferStatus('Checked Out')
      // await checkInCheckOutPage.verifyPreFilledEquipmentStatus('Checked Out')
      // await checkInCheckOutPage.verifyFieldExact()

      bookingBillingFreq = await checkInCheckOutPage.getDropdownValue(createBookingPage.billingFrequencyDropdown);
      console.log('NLR value', bookingBillingFreq);
      await page.waitForTimeout(2000);
      await checkInCheckOutPage.verifyDropdownValue(createBookingPage.billingFrequencyDropdown, bookingBillingFreq);
      // await createBookingPage.selectBillingFrequency('Daily')

      await checkInCheckOutPage.verifyFieldExact(checkInCheckOutPage.preFilledEquipmentStatus, 'Checked Out')
      await checkInCheckOutPage.verifyPreFilledIsThisEquipmentBeingUsedOnAProject('Yes');
      await checkInCheckOutPage.verifyFieldExactValue(checkInCheckOutPage.preFilledCheckOutTo, data.validUser.usernamewithemail)


      bookingChargeableBehaviour = await checkInCheckOutPage.getDropdownValue(checkInCheckOutPage.chargeableBehaviour);
      console.log('Chargeable Behaviour value', bookingChargeableBehaviour);

      await page.waitForTimeout(2000);
      // await checkInCheckOutPage.verifyDropdownValue(checkInCheckOutPage.chargeableBehaviour, bookingChargeableBehaviour);

      await expect(checkInCheckOutPage.updateButton).toBeVisible();
      await expect(checkInCheckOutPage.updateButton).toBeEnabled();

      await checkInCheckOutPage.clickUpdateButton();
      await checkInCheckOutPage.verifyToast('Done!', 'Information has been saved successfully');
      await checkInCheckOutPage.verifyPageTiTle()
    })

    // Click on Bookings
    await test.step('Click on Bookings', async () => {
      await leftNav.clickBookings();
      await bookingPage.gotoBookingPage()
    });


    //Verify booking in Bookings grid 
    await test.step('Verify booking in Bookings grid', async () => {
      // await leftNav.clickBookings();
      // await bookingPage.gotoBookingPage()
      await bookingPage.scrollToNotesFilter();
      await bookingPage.enterNotesFilter(uniqueDescription);
      await bookingPage.verifyField(bookingPage.isThisEequipmentBeingUsedOnaProjectFirstRow, "Yes", "Is this equipment being used on a project?");
      await bookingPage.verifyViewIconIsVisible();
      await bookingPage.verifyExtendReservationIconIsVisible();
      //await bookingPage.verifyMovingTruckIconIsNotVisible();
      await bookingPage.verifyEllipsisButtonIsNotVisible();
      await bookingPage.verifyDeleteIconIsNotVisible();
      await bookingPage.verifyEditIconIsNotVisible();
      await bookingPage.verifyField(bookingPage.bookingStatusFirstRow, 'Checked-Out', 'Booking Status');
      await bookingPage.scrollToBookingStatus()
      await bookingPage.verifyField(bookingPage.createdByFirstRow, data.validUser.user, "Created By")
      await bookingPage.verifyCreatedDateTime();
      await bookingPage.verifyBillingIdNotBlank();
      billingID = await bookingPage.getBillingId();
      // Print to console 
      console.log(`billingID Number: ${billingID}`);

    });

    // Verify Status in Equipment List
    await test.step('Verify Status in Equipment List', async () => {
      // await leftNav.clickEquipmentList();
      await equipmentListPage.gotoEquipmentList();
      await equipmentListPage.enterEquipmentName(uniqueDescription);
      await equipmentListPage.scrollToStatusFilter();
      await equipmentListPage.verifyStatusFilter("Checked Out");
    })

    // Verify Billing Id In Movement History
    await test.step('Verify Billing Id In Movement History', async () => {
      await leftNav.goToMovementHistory();
      await equipmentListPage.loadTime(
        movementHistoryPage.grid,
        'MovementHistory Data'
      );
      await movementHistoryPage.scrollToequipmentIdToAssetName();
      await movementHistoryPage.scrollToEquipmentTagFilter();
      await movementHistoryPage.enterEquipmentTag(uniqueDescription);
      await movementHistoryPage.scrollToBillingIdFilter();
      await movementHistoryPage.verifyBillingIdNotBlank();
    });

    // Mail should trigger to booked for and booked by person
    await test.step('Mail should trigger to booked for and booked by person', async () => {
      console.log('Mail should trigger to booked for and booked by person')
      // await leftNav.goToAddEquipment();
      await leftNav.goToEmailLogs();
      await page.waitForTimeout(2000);

      // await emailLogs.gotoemail();
      await emailLogs.enterEmailSubject(`Equipment Booking ${billingID} Created`);
      await page.waitForTimeout(2000);
      await emailLogs.verifyEmailSubject(`Equipment Booking ${billingID} Created`);
      await emailLogs.enterEmailTo(data.validUser.username);
      await page.waitForTimeout(2000);
      await emailLogs.verifyEmailTo(data.validUser.username);
      await emailLogs.verifyIsDelivered('No');
      await emailLogs.validatedeliveredDate();
      await emailLogs.validateRecordCreationDate();
      // await emailLogs.verifyCurrentDateTime(emailLogs.deliveredDateFirstRow, 'Delivered Date');
      // await emailLogs.verifyCurrentDateTime(emailLogs.RecordCreationDateFirstRow, 'Record Creation Date');
      await emailLogs.scrollToEmailToFilterInput();
      await emailLogs.verifyEmailCCFilter(data.validUser.emailCC);
    })



    //Click on Bookings
    await test.step('Click on Bookings', async () => {
      await leftNav.clickBookings();
      await bookingPage.gotoBookingPage()
    });

    //  When extension done- "To" Date in Booking and "Allotted Upto(Checkout Date)" should be updated.
    await test.step(' When extension done- "To" Date in Booking and "Allotted Upto(Checkout Date)" should be updated.', async () => {
      console.log(' When extension done- "To" Date in Booking and "Allotted Upto(Checkout Date)" should be updated.')
      await bookingPage.scrollToNotesFilter();
      await bookingPage.enterNotesFilter(uniqueDescription);
      await page.waitForTimeout(3000);
      await bookingPage.clickOnExtendReservationDate();
      await page.waitForTimeout(5000);
      await bookingPage.selectExtendReservationDate();
      await page.waitForTimeout(5000);
      const popupDate = await bookingPage.getExtendEndDate();
      console.log('Extend End date popupDate ', popupDate);
      await bookingPage.clcikOnUpdateButton();
      await createBookingPage.verifyToast('Done!', 'Information has been saved successfully')
      await page.waitForTimeout(5000);

      // verify this from date and to date
      await bookingPage.gotoBookingPage()

      await bookingPage.scrollToNotesFilter();
      await bookingPage.enterNotesFilter(uniqueDescription);
      await bookingPage.verifyField(bookingPage.isThisEequipmentBeingUsedOnaProjectFirstRow, "Yes", "Is this equipment being used on a project?");
      
      await bookingPage.verifyField(bookingPage.chargeableBehaviourFirstRow, '', "Charge Behaviour");
      await bookingPage.verifyViewIconIsVisible();
      await bookingPage.verifyExtendReservationIconIsVisible();
      //await bookingPage.verifyMovingTruckIconIsNotVisible();
      await bookingPage.verifyEllipsisButtonIsNotVisible();
      await bookingPage.verifyDeleteIconIsNotVisible();
      await bookingPage.verifyEditIconIsNotVisible();


    

      await bookingPage.verifyField(bookingPage.bookingStatusFirstRow, 'Checked-Out', 'Booking Status');
      await bookingPage.scrollToBookingStatus()
      await bookingPage.verifyField(bookingPage.createdByFirstRow, data.validUser.user, "Created By");
      // await bookingPage.verifyCreatedDateTime();
      billingID = await bookingPage.getBillingId();
      // Print to console 
      console.log(`billingID Number: ${billingID}`);

      await bookingPage.scrollTobillingIDFirstRowToFromDate();
      await bookingPage.verifyFromDate();
      // await bookingPage.getTodate();
      // const popupDate = await bookingPage.getExtendEndDate();
      const gridToDate = await bookingPage.getTodate();
      console.log('Grid to Date', gridToDate)
      expect(gridToDate).toBe(popupDate);
      console.log(`Grid To date ${gridToDate} is equal to PopupDate ${popupDate}`);

      // await bookingPage.verifyField(bookingPage.chargeableBehaviourFirstRow, '', "Charge Behaviour");
      await bookingPage.verifyField(bookingPage.regionalCoversionFirstRow, 'No', "Regional Conversion");
      
      await bookingPage.verifyField(bookingPage.userCostCenterFirstRow, 'CA010158-WSP-CORP-Quebec-Finance Payroll', "User Cost Center");
      await bookingPage.scrollToFromDateFirstRowToNlRFirstRow();
      await bookingPage.verifyField(bookingPage.billingFrequencyFirstRow, "Daily", "Billing Freqency")
      await bookingPage.verifyField(bookingPage.bookedForFirstRow, data.validUser.user, "Booked For");
      await bookingPage.verifyField(bookingPage.equipmentCostCentreFirstRow, data.equipment.revenueGroup, "Equipment cost center")
      await bookingPage.verifyField(bookingPage.nlrFirstRow, nlr, "NLR")
      await bookingPage.verifyField(bookingPage.locationFilter, "Automation_location_Chhaya", "Location")
     
      await bookingPage.scrollToNlRFirstRowToIsPicKuplocationrequired();
      await bookingPage.verifyField(bookingPage.bookingCartIDFirstRow, "", "Booking CartID")
      await bookingPage.verifyField(bookingPage.equipmentToBeReservedFirstRow, "", "Equipment To Be Reserved")
      await bookingPage.verifyField(bookingPage.pickupLocationFirstRow, "", "Pick Up Location")
      await bookingPage.verifyField(bookingPage.equipmentTypeFirstRow, "Automation_Category", "Equipment Type")
      await bookingPage.verifyField(bookingPage.isPickupLocationRequiredFirstRow, "No", "Is PickUp location required")





    });

    //  verify the booking status filter- "not a blank" should be updated.
    await test.step(' verify the booking status filter- "not a blank" in Booking', async () => {
      console.log('verify the booking status filter- "not a blank" in Booking')
      await bookingPage.scrollToNotesFilter();
      await bookingPage.enterNotesFilter(uniqueDescription);

      await bookingPage.clickOnExtendReservationDate();
      await page.waitForTimeout(5000);
      await bookingPage.selectExtendReservationDate();
      await page.waitForTimeout(5000);
      const popupDate = await bookingPage.getExtendEndDate();
      console.log('Extend End date popupDate ', popupDate);
      await bookingPage.clcikOnUpdateButton();
      await createBookingPage.verifyToast('Done!', 'Information has been saved successfully')
      await page.waitForTimeout(5000);

      // verify this from date and to date
      await bookingPage.gotoBookingPage()

      await bookingPage.scrollToNotesFilter();
      await bookingPage.enterNotesFilter(uniqueDescription);
      await bookingPage.verifyField(bookingPage.bookingStatusFirstRow, 'Checked-Out', 'Booking Status');
      await bookingPage.clickOnBookingStatusIconFilter();
      await page.waitForTimeout(5000);
      await userListPage.checkToastMessage();
      await bookingPage.verifyField(bookingPage.bookingStatusFirstRow, 'Checked-Out', 'Booking Status');
    });








  });







})