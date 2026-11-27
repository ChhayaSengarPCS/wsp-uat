import { BookingsFilterPage } from 'pages/newbooking/BookingsFilterPage';
import { test, expect } from '../fixtures/authFixture';
import { LeftNavigationBar } from '../pages/navigation/LeftNavigationBar';
import { NewBookingPage } from '../pages/newbooking/NewBookingPage';
import { PurchaseRequisitionPage } from '../pages/newbooking/PurchaseRequisitionPage';
import { AddEquipmentPage } from 'pages/equipment/AddEquipmentPage';
import { MyNewBookingPage } from 'pages/newbooking/MyNewBookingPage';
import { RecurringTicketsPage } from 'pages/tickets/RecurringTicketsPage';

/**
 * Requisition with Auto-Fulfillment
 * --------------------------------
 * End-to-end flow from booking to PR creation
 */
test.describe('Requisition with Auto-Fulfillment', () => {

  // // // User should create PR successfully from booking
  // test('User should create PR successfully from booking', async ({ page, data, homePage }) => {

  //   const leftNav = new LeftNavigationBar(page);
  //   const bookingPage = new NewBookingPage(page);
  //   const prPage = new PurchaseRequisitionPage(page);
  //   const bookPage = new BookingsFilterPage(page);
  //   const addEquipment = new AddEquipmentPage(page);
  //   const myNewBookingPage = new MyNewBookingPage(page);
  //   const recurringTicketsPage = new RecurringTicketsPage(page);

  //   // Declare requisitionNumber at test scope so it can be reused in later steps
  //   let requisitionNumber: string = ''; 
  //   let uniqueDescription: string = '';
  //   let uniqueTag: string = '';

  //   // await leftNav.goToAddEquipment();
  //   await test.step('Add Asset', async () => {
  //     await leftNav.goToAddEquipment();
  //     uniqueTag = await addEquipment.getUniqueDescription(); // Generate unique description and store in variable
  //     await addEquipment.enterEquipmentName(uniqueTag);
  //     // - reqequipmentType":"Automation_Chhaya",
  //     await addEquipment.selectEquipmentTypeDropdown('Equipment Type', 'Automation_Chhaya');
  //     await addEquipment.clickClearButtonForLocation();
  //     //  "reqlocation": "Automation location test",
  //     await addEquipment.enterCurrentLocation(data.requisitionWithoutAutoFulfillment.reqlocation);
  //     // await addEquipment.enterCurrentLocation('Automation location test')
  //     await addEquipment.enterEquipmentTagNumber(uniqueTag);
  //     await addEquipment.selectHomeLocation(data.requisitionWithoutAutoFulfillment.reqlocation);
  //     await addEquipment.selectHomeLocation('Automation location test')
  //     await addEquipment.selectStatus(data.equipment.status);
  //     await addEquipment.selectRevenueGroup(data.equipment.revenueGroup);
  //     await addEquipment.clickPurchaseInfoSection();
  //     await addEquipment.selectNotChargeable(data.equipment.notChargeable);
  //     await addEquipment.save();
  //     await leftNav.clickAssetManagementMenu();
  //     await page.waitForTimeout(3000);
  //   });

  //   await test.step('Navigate to New Booking', async () => {
  //     await leftNav.goToNewBooking();
  //   });

  //   await test.step('Select location and equipment type', async () => {
  //     // await bookingPage.search.selectLocation(data.requisition.location);
  //     // await bookingPage.search.selectEquipmentType(data.requisition.equipmentType);
  //     // reqlocation -Automation location test
  //     await myNewBookingPage.selectTextareaDropdownByLabel('Location', data.requisitionWithoutAutoFulfillment.reqlocation);
  //      await bookingPage.search.selectEquipmentType(data.requisition.equipmentType);
  //   });

  //   await test.step('Check availability', async () => {
  //     await bookingPage.search.checkAvailability();
  //   });



  //   await test.step('Create Purchase Requisition', async () => {
  //     await bookingPage.grid.clickCreatePR();
  //   });

  //   await test.step('Fill PR form', async () => {
  //     await page.waitForTimeout(5000)
  //     await prPage.verifyPreFilledRequestType('New Booking Request')

  //     // await prPage.selectDates(data.requisition.newrequest.requiredDateOffset, data.requisition.newrequest.requiredUntilOffset);
  //     await prPage.selectRequiredDates()
  //     // await prPage.selectRequiredDates(data.requisition.newrequest.requiredDateOffset);
  //     // await prPage.selectRequiredUntilDates(data.requisition.newrequest.requiredUntilOffset)
  //     await prPage.verifyRequestedFor(data.validUser.username);
  //     await prPage.selectLocation('Automation location test')
  //     // await prPage.enterDescription();    
  //     await prPage.selectEquipmentType(data.requisition.newrequest.equipmentType);
  //     await prPage.enterQuantity(data.requisition.newrequest.quantity); // removed stray space
  //     const projectModal = await prPage.openProjectSelectionModal();
  //     await projectModal.filterByProjectNumber(data.requisition.modalwindow.project);
  //     await projectModal.selectProjectRowbyNumber(data.requisition.modalwindow.project);
  //     await projectModal.clickApplyButton();
  //     await prPage.selectTask(data.requisition.newrequest.task);
  //     await prPage.enterDescription();    
  //     //  await prPage.selectRequiredDates(data.requisition.newrequest.requiredDateOffset);
  //     // await prPage.selectRequiredUntilDates(data.requisition.newrequest.requiredUntilOffset)


  //   });

  //   await test.step('Save PR', async () => {
  //     await prPage.save();

  //   });


  //   await test.step('Verify PR creation', async () => {
  //     await prPage.selectDefaultView('Default View')
  //     await prPage.scrollToDescriptionFilter();
  //     await prPage.searchBoookingInGrid();
  //     await prPage.scrollToRequisitionFilter();
  //     await prPage.validateStatusInGrid("Completed");
  //     requisitionNumber = await prPage.getRequisitionNumberFromGrid();
  //     // Print to console 
  //     console.log(`Requisition Number: ${requisitionNumber}`);
  //   });


  //   await test.step('Click on Bookings', async () => {
  //     // await leftNav.clickBookings();
  //     await bookPage.gotoBookingPage();
  //   });

  //   await test.step('Validate Booking Grid', async () => {
  //     uniqueDescription = await prPage.getUniqueDescription(); // Get the unique description used for booking
  //     console.log(`Unique Description used for booking: ${uniqueDescription}`); // Debug log
  //     await bookPage.scrollToNotesFilter();
  //     await bookPage.enterNotesFilter(uniqueDescription);
  //     await bookPage.validateFromDate(data.requisition.newrequest.requiredDateOffset);
  //     await bookPage.validateToDate(data.requisition.newrequest.requiredUntilOffset); 
  //   });

  // });


  // Verify Auto-populate Default Value (New Booking Request)

  test('Verify Auto-populate Default Value (New Booking Request)', async ({ page, data, homePage }) => {

    const leftNav = new LeftNavigationBar(page);
    const bookingPage = new NewBookingPage(page);
    const prPage = new PurchaseRequisitionPage(page);
    const bookPage = new BookingsFilterPage(page);
    const addEquipment = new AddEquipmentPage(page);
    const myNewBookingPage = new MyNewBookingPage(page);
    const recurringTicketsPage = new RecurringTicketsPage(page);

    // Declare requisitionNumber at test scope so it can be reused in later steps
    let requisitionNumber: string = '';
    let uniqueDescription: string = '';
    let uniqueTag: string = '';
    let nlr: string = '';

    // await leftNav.goToAddEquipment();
    await test.step('Add Asset', async () => {
      await leftNav.goToAddEquipment();
      uniqueTag = await addEquipment.getUniqueDescription(); // Generate unique description and store in variable
      await addEquipment.enterEquipmentName(uniqueTag);
      // - reqequipmentType":"Automation_Chhaya",
      await addEquipment.selectEquipmentTypeDropdown('Equipment Type', 'Automation_Chhaya');
      await addEquipment.clickClearButtonForLocation();
      //  "reqlocation": "Automation location test",
      await addEquipment.enterCurrentLocation(data.requisitionWithoutAutoFulfillment.reqlocation);
      // await addEquipment.enterCurrentLocation('Automation location test')
      await addEquipment.enterEquipmentTagNumber(uniqueTag);
      await addEquipment.selectHomeLocation(data.requisitionWithoutAutoFulfillment.reqlocation);
      await addEquipment.selectHomeLocation('Automation location test')
      await addEquipment.selectStatus(data.equipment.status);
      await addEquipment.selectRevenueGroup(data.equipment.revenueGroup);
      await page.waitForTimeout(5000);
      await addEquipment.clickOnAdditionalInfo()
      await addEquipment.selectNLRListScope(data.requisitionWithoutAutoFulfillment.nlrListDropdown);
      await page.waitForTimeout(2000); // Wait for 5 seconds to ensure the page is fully loaded
      await addEquipment.selectNLR(data.requisitionWithoutAutoFulfillment.nlr);
      await page.waitForTimeout(2000);
      nlr = await addEquipment.getDropdownValue(addEquipment.NLRDropdown);
      console.log('NLR value', nlr);
      await page.waitForTimeout(2000);
      await addEquipment.verifyDropdownValue(addEquipment.NLRDropdown, nlr);
      await page.waitForTimeout(5000);
      await addEquipment.clickPurchaseInfoSection();
      await addEquipment.selectNotChargeable(data.equipment.notChargeable);
      await addEquipment.save();
      await page.waitForTimeout(3000);
      await leftNav.clickAssetManagementMenu();
      await page.waitForTimeout(3000);
    });

    await test.step('Navigate to New Booking', async () => {
      // await leftNav.goToNewBooking();
      await myNewBookingPage.gotoNewBookingPage();

    });

    await test.step('Select location and equipment type', async () => {
      // await bookingPage.search.selectLocation(data.requisition.location);
      // await bookingPage.search.selectEquipmentType(data.requisition.equipmentType);
      // reqlocation -Automation location test
      await myNewBookingPage.selectTextareaDropdownByLabel('Location', data.requisitionWithoutAutoFulfillment.reqlocation);
      await bookingPage.search.selectEquipmentType(data.requisition.equipmentType);
    });

    await test.step('Check availability', async () => {
      await bookingPage.search.checkAvailability();
    });



    await test.step('Create Purchase Requisition', async () => {
      await bookingPage.grid.clickCreatePR();
    });

    await test.step('Fill PR form', async () => {
      await page.waitForTimeout(8000)
      await prPage.selectRequestType('New Booking Request')
      await page.waitForTimeout(3000)
      await prPage.verifyPreFilledRequestType('New Booking Request')

      // await prPage.selectDates(data.requisition.newrequest.requiredDateOffset, data.requisition.newrequest.requiredUntilOffset);
      await prPage.selectRequiredDates()
      await prPage.verifyRequestedFor(data.validUser.username);
      await page.waitForTimeout(1000)
      // await prPage.verifyPreFilledCostCentre('×CA010158-WSP-CORP-Quebec-Finance Payroll')
      await prPage.selectLocation('Automation location test');
      await prPage.selectEquipmentType(data.requisition.newrequest.equipmentType);
      await prPage.enterQuantity(data.requisition.newrequest.quantity); // removed stray space
      const projectModal = await prPage.openProjectSelectionModal();
      await projectModal.filterByProjectNumber(data.requisition.modalwindow.project);
      await projectModal.selectProjectRowbyNumber(data.requisition.modalwindow.project);
      await projectModal.clickApplyButton();
      await prPage.selectTask(data.requisition.newrequest.task);
     await  page.waitForTimeout(2000);
      await prPage.verifySelectedTaskValue('test (0001)')
      await page.waitForTimeout(5000);
      await prPage.enterDescription();

      await prPage.verifyPreFilledIsthiEequipmentBeingUsedOnaProject('×Yes')
      //  await prPage.selectRequiredDates(data.requisition.newrequest.requiredDateOffset);
      // await prPage.selectRequiredUntilDates(data.requisition.newrequest.requiredUntilOffset)


    });

    await test.step('Save PR', async () => {
      await prPage.save();
      await page.waitForTimeout(8000)

    });

    await test.step('Verify PR creation grid', async () => {
      await prPage.selectDefaultView('Default View')
      await prPage.scrollToDescriptionFilter();
      await prPage.searchBoookingInGrid();
      await prPage.verifyField(prPage.requestedForFirstRow, data.validUser.user, "Requested For")
      await prPage.verifyRequestedOnDateTime();
      await prPage.scrollToRequisitionFilter();
      await prPage.validateStatusInGrid("Completed");

      requisitionNumber = await prPage.getRequisitionNumberFromGrid();
      // Print to console 
      console.log(`Requisition Number: ${requisitionNumber}`);
      await prPage.verifyField(prPage.totalAmountFirstRow, "0.00", "Total Amount")
      await prPage.scrollToIsThisEquipmentBeingUsedOnProject();
      await prPage.verifyField(prPage.createdByFirstRow, data.validUser.user, "Created By")
      await prPage.verifyField(prPage.IsthisEequipmentBeingUsedOnaProjectFirstRow, "Yes", "Is this equipment being used on a project?")
      await prPage.verifyCreatedDateTime();
      //  await prPage.verifyField(prPage.bulkUploadPRLineItemsFirstRow, "No", "Bulk upload PR line items")

    });


    await test.step('Click on Bookings', async () => {
      // await leftNav.clickBookings();
      await bookPage.gotoBookingPage();
    });

    await test.step('Validate Booking Grid', async () => {
      uniqueDescription = await prPage.getUniqueDescription(); // Get the unique description used for booking
      console.log(`Unique Description used for booking: ${uniqueDescription}`); // Debug log
      await bookPage.scrollToNotesFilter();
      await bookPage.enterNotesFilter(uniqueDescription);
      await bookPage.verifyField(bookPage.isThisEequipmentBeingUsedOnaProjectFirstRow, "Yes", "Is this equipment being used on a project?");
      await bookPage.validateFromDate(data.requisition.newrequest.requiredDateOffset);
      await bookPage.validateToDate(data.requisition.newrequest.requiredUntilOffset);
      await bookPage.scrollToBookingStatus()
      await bookPage.verifyField(bookPage.createdByFirstRow, data.validUser.user, "Created By")
      await bookPage.verifyCreatedDateTime();
      await bookPage.verifyBillingIdNotBlank();
    

    });












  });

})