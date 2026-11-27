import { BookingsFilterPage } from 'pages/newbooking/BookingsFilterPage';
import { test, expect } from '../fixtures/authFixture';
import { LeftNavigationBar } from '../pages/navigation/LeftNavigationBar';
import { NewBookingPage } from '../pages/newbooking/NewBookingPage';
import { PurchaseRequisitionPage } from '../pages/newbooking/PurchaseRequisitionPage';
import { AddEquipmentPage } from 'pages/equipment/AddEquipmentPage';
import { PendingRequestFulfilmentPage } from 'pages/newbooking/PendingRequestFulfilmentPage';
import { CreateBookingPage } from 'pages/newbooking/CreateBookingPage';
import { MyNewBookingPage } from 'pages/newbooking/MyNewBookingPage';
import { CreateLocationsPage } from 'pages/administration/locationMaster/CreateLocationsPage';
import { LocationListPage } from 'pages/administration/locationMaster/LocationListPage';
import { EquipmentTypeListPage } from 'pages/administration/EquipmentTypeListPage';
import { CreateEquipmentTypePage } from 'pages/administration/CreateEquipmentTypePage';
import { EquipmentListPage } from 'pages/equipment/EquipmentListPage';

/**
 * Requisition without Auto-Fulfillment
 * --------------------------------
 * End-to-end flow from booking to PR creation
 */
test.describe('Requisition without Auto-Fulfillment', () => {


  // // User should create PR successfully from booking
  test('User should create PR successfully from booking', async ({ page, data, homePage }) => {

    const leftNav = new LeftNavigationBar(page);
    const bookingPage = new NewBookingPage(page);
    const prPage = new PurchaseRequisitionPage(page);
    const bookPage = new BookingsFilterPage(page);
    const addEquipment = new AddEquipmentPage(page);
    const pendingRequestFulfilmentPage = new PendingRequestFulfilmentPage(page);
    const createBookingPage = new CreateBookingPage(page);
    const myNewBookingPage = new MyNewBookingPage(page);
    const createLocationPage = new CreateLocationsPage(page);
    const locationListPage = new LocationListPage(page);
    const equipmentTypePage = new CreateEquipmentTypePage(page);
    const equipmentTypeListPage = new EquipmentTypeListPage(page);
    const equipmentListPage = new EquipmentListPage(page);

    // first create location 
    let uniqueLocation: string = '';
    let nlr: string = ''

    await test.step('Get unique description', async () => {
      uniqueLocation = await createLocationPage.getUniqueDescription(); // Generate unique description and store in variable;
    });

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


    // // location add - 
    await test.step('create location', async () => {

      await leftNav.goToAddEquipment();
      await addEquipment.enterEquipmentName(uniqueLocation);
      await createLocationPage.gotoLocation();
      await createLocationPage.clickCreateButton();
      await page.waitForTimeout(5000);
      // await createLocationPage.verifyModelTille();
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

      // check in list - its create
      await equipmentListPage.selectDefaultView('Default View')
      await locationListPage.filterLocationNameFilterInput(uniqueLocation)
      await locationListPage.verifyLocationName(uniqueLocation)
    })






    // // Add Equipment Type
    await test.step('create Equipment Type', async () => {
      await leftNav.goToAddEquipment();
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

    // // // Verify Equipment Type List
    await test.step('Verify Equipment Type List ', async () => {
      await equipmentListPage.selectDefaultView('Default View')
      // await leftNav.goToAddEquipment();
      // await equipmentTypePage.gotoEquipmentType();
      await equipmentTypePage.verifyHeadingPage();
      // await recurringTicketsPage.selectDefaultView('Default View')
      await equipmentTypeListPage.filtercategoryNameFilterInput(uniqueCategoryName);
      await equipmentTypeListPage.verifyCategoryName(uniqueCategoryName);

      await page.waitForTimeout(20000);

    })

    // Declare requisitionNumber at test scope so it can be reused in later steps
    let requisitionNumber: string = '';
    let uniqueDescription: string = '';
    let uniqueTag: string = '';

    let equipmentType = uniqueCategoryName;
    let location = uniqueLocation;

    //  let equipmentType = 'ACATE1790831515746';
    // let location = 'ALT1790830262211Update';
    // let nlrvalue = 'ALT-test-11'
   

    //  await leftNav.goToAddEquipment();
    await test.step('Add Asset', async () => {
      await leftNav.goToAddEquipment();
      uniqueTag = await addEquipment.getUniqueDescription(); // Generate unique description and store in variable
      await addEquipment.enterEquipmentName(uniqueTag);
      // reqequipmentType":"Automation_Chhaya",
      await addEquipment.selectEquipmentTypeDropdown('Equipment Type', equipmentType)
      // await addEquipment.selectEquipmentTypeDropdown('Equipment Type', data.requisitionWithoutAutoFulfillment.reqequipmentType);
      await addEquipment.clickClearButtonForLocation();
      // await addEquipment.enterCurrentLocation(data.requisitionWithoutAutoFulfillment.reqlocation);
      await addEquipment.enterCurrentLocation(location);
      // await addEquipment.enterCurrentLocation('Automation location test')
      await addEquipment.enterEquipmentTagNumber(uniqueTag);
      // await addEquipment.selectHomeLocation(data.requisitionWithoutAutoFulfillment.reqlocation);
      await addEquipment.selectHomeLocation(location);
      // await addEquipment.selectHomeLocation('Automation location test')
      await addEquipment.selectStatus(data.equipment.status);
      await addEquipment.selectRevenueGroup(data.equipment.revenueGroup);
      await page.waitForTimeout(5000);
      await addEquipment.clickOnAdditionalInfo()
      await addEquipment.selectNLRListScope(data.equipment.NLRListScope);
      await page.waitForTimeout(2000); // Wait for 5 seconds to ensure the page is fully loaded
      // await addEquipment.selectNLR(data.equipment.NLR);
      //  await addEquipment.selectNLR(nlrvalue);
      await page.waitForTimeout(8000);
      // nlr = await addEquipment.getDropdownValue(addEquipment.NLRDropdown);
      // console.log('NLR value', nlr);
      // await page.waitForTimeout(2000);
      // await addEquipment.verifyDropdownValue(addEquipment.NLRDropdown, nlr);
      await page.waitForTimeout(5000);
      await addEquipment.clickPurchaseInfoSection();
      await addEquipment.selectNotChargeable(data.equipment.notChargeable);
      await addEquipment.save();
      await page.waitForTimeout(10000);
      await leftNav.clickAssetManagementMenu();
      await page.waitForTimeout(3000);
    });

    // Navigate to New Booking
    await test.step('Navigate to New Booking', async () => {

      // await leftNav.goToNewBooking();
      await myNewBookingPage.gotoNewBookingPage();
    });

    await test.step('Select location and equipment type', async () => {
      // await bookingPage.search.selectLocation(data.requisitionWithoutAutoFulfillment.location);
      // await bookingPage.search.selectEquipmentType(data.requisitionWithoutAutoFulfillment.equipmentType);
      //  // reqlocation -Automation location test
      // // await myNewBookingPage.selectTextareaDropdownByLabel('Location', data.requisitionWithoutAutoFulfillment.reqlocation);
      // // await bookingPage.search.selectEquipmentType(data.requisitionWithoutAutoFulfillment.equipmentType);
      await myNewBookingPage.selectTextareaDropdownByLabel('Location', location);
      await myNewBookingPage.selectEquipmentType(equipmentType);

      // await myNewBookingPage.selectTextareaDropdownByLabel('Location', data.requisitionWithoutAutoFulfillment.reqlocation);
      // await myNewBookingPage.selectEquipmentType(data.requisitionWithoutAutoFulfillment.newrequest.equipmentType);

    });

    await test.step('Check availability', async () => {
      await bookingPage.search.checkAvailability();
    });



    await test.step('Create Purchase Requisition', async () => {
      await bookingPage.grid.clickCreatePR();
    });

    await test.step('Fill PR form', async () => {
      await page.waitForTimeout(5000);
      // await prPage.selectRequestType('Auto New Booking Request')
      await prPage.selectRequestTType('Auto New Booking Request')
      // await prPage.selectDates(data.requisitionWithoutAutoFulfillment.newrequest.requiredDateOffset, data.requisitionWithoutAutoFulfillment.newrequest.requiredUntilOffset);
      // await prPage.selectLocation(uniqueLocation);
      await page.waitForTimeout(2000);
      await prPage.selectRequiredDates();

      // await prPage.enterDescription();
      await prPage.verifyRequestedFor(data.validUser.username);
      await prPage.selectLocation(location);
      // await prPage.selectLocation('Automation location test');
      await prPage.enterDescription();
      //  await prPage.selectEquipmentType(data.requisitionWithoutAutoFulfillment.newrequest.equipmentType);
      await prPage.selectEquipmentType(equipmentType);
      await prPage.enterQuantity(data.requisitionWithoutAutoFulfillment.newrequest.quantity); // removed stray space
      await prPage.enterRemarks('Auto test');
      await prPage.verifyProjectDetailsHeading();
      const projectModal = await prPage.openProjectSelectionModal();
      await projectModal.filterByProjectNumber(data.requisitionWithoutAutoFulfillment.modalwindow.project);
      await projectModal.selectProjectRowbyNumber(data.requisitionWithoutAutoFulfillment.modalwindow.project);
      await projectModal.clickApplyButton();
      await page.waitForTimeout(5000)
      await prPage.selectTask(data.requisitionWithoutAutoFulfillment.newrequest.task);
      await page.waitForTimeout(3000);
    });

    await test.step('Save PR', async () => {
      await prPage.save();
      await page.waitForTimeout(8000)

    });


    await test.step('Verify PR creation', async () => {
      await prPage.selectDefaultView('Default View')
      await prPage.scrollToDescriptionFilter();
      await prPage.searchBoookingInGrid();
      await prPage.scrollToRequisitionFilter();
      // await prPage.validateStatusInGrid("Pending");
      await prPage.verifyField(prPage.statusFirstRow, "Pending")
      requisitionNumber = await prPage.getRequisitionNumberFromGrid();
      // Print to console 
      console.log(`Requisition Number: ${requisitionNumber}`);
    })
      ;

    await test.step('Click on Bookings', async () => {
      // await leftNav.clickBookings();
      await bookPage.gotoBookingPage();
    });

    await test.step('Validate Booking Grid', async () => {
      uniqueDescription = await prPage.getUniqueDescription(); // Get the unique description used for booking
      console.log(`Unique Description used for booking: ${uniqueDescription}`); // Debug log
      await bookPage.scrollToNotesFilter();
      await bookPage.enterNotesFilter(uniqueDescription);
      await bookPage.validateFromDate(data.requisition.newrequest.requiredDateOffset);
      await bookPage.validateToDate(data.requisition.newrequest.requiredUntilOffset);
    });

    // here to check - 
    await test.step('Validate Requisition in Pending Request Validation Grid', async () => {

      await leftNav.goToPendingRequestFulfilment();
      await pendingRequestFulfilmentPage.enterRequisitionNumberFilter(requisitionNumber);
      await pendingRequestFulfilmentPage.verifyRequisitionNumberInGrid(requisitionNumber);
    });

    /*  await test.step('Click Equipment Booking icon ', async () => {
        await pendingRequestFulfilmentPage.clickEquipmentBookingIcon();
      });
  
      await test.step('Create Booking', async () => {
        await createBookingPage.enterNotes(uniqueDescription);
        await createBookingPage.save();
      });
      */

    await test.step('Verify Quantities', async () => {
      await pendingRequestFulfilmentPage.scrollToRequestedQuantityFilter();
      const actualRequestedQuantitytext = await pendingRequestFulfilmentPage.requestedQuantity.textContent();
      const actualRemainingQuantitytext = await pendingRequestFulfilmentPage.remainingQuantity.textContent();
      const actualRequestedQuantity = parseInt(actualRequestedQuantitytext || '0', 10);
      const actualRemainingQuantity = parseInt(actualRemainingQuantitytext || '0', 10);
      console.log(`Actual Requested Quantity: ${actualRequestedQuantity}`);
      console.log(`Actual Remaining Quantity: ${actualRemainingQuantity}`);
      const expectedRequestedQuantity = parseInt(data.requisitionWithoutAutoFulfillment.newrequest.quantity, 10);
      const expectedRemainingQuantity = expectedRequestedQuantity - 1; // Assuming 1 unit is booked
      console.log(`Expected Requested Quantity: ${expectedRequestedQuantity}`);
      console.log(`Expected Remaining Quantity: ${expectedRemainingQuantity}`);
      expect(actualRequestedQuantity).toBe(expectedRequestedQuantity);
      expect(actualRemainingQuantity).toBe(expectedRemainingQuantity);
    });



  });




  // // User Select future Date
  // test('User should be select future Date', async ({ page, data, homePage }) => {

  //   const leftNav = new LeftNavigationBar(page);
  //   const bookingPage = new NewBookingPage(page);
  //   const prPage = new PurchaseRequisitionPage(page);
  //   const bookPage = new BookingsFilterPage(page);
  //   const addEquipment = new AddEquipmentPage(page);
  //   const pendingRequestFulfilmentPage = new PendingRequestFulfilmentPage(page);
  //   const createBookingPage = new CreateBookingPage(page);
  //   const myNewBookingPage = new MyNewBookingPage(page);
  //   const createLocationPage = new CreateLocationsPage(page);
  //   const locationListPage = new LocationListPage(page);
  //   const equipmentTypePage = new CreateEquipmentTypePage(page);
  //   const equipmentTypeListPage = new EquipmentTypeListPage(page);
  //   const equipmentListPage = new EquipmentListPage(page);

  //   // first create location 
  //   let uniqueLocation: string = '';
  //   let requiredDate: string;
  //   let requiredUntilDate: string;

  //   await test.step('Get unique description', async () => {
  //     uniqueLocation = await createLocationPage.getUniqueDescription(); // Generate unique description and store in variable;
  //   });

  //   //  create equipment type
  //   // Declare requisitionNumber at test scope so it can be reused in later steps
  //   let uniqueCategoryName: string = '';
  //   await test.step('Get unique description', async () => {
  //     uniqueCategoryName = await equipmentTypePage.getUniqueDescription(); // Generate unique description and store in variable;
  //   });

  //   let uniqueCategoryCode: string = '';
  //   await test.step('Get unique description', async () => {
  //     uniqueCategoryCode = await equipmentTypePage.getUniqueDescription(); // Generate unique description and store in variable;
  //   });


  //   // // location add - 
  //   await test.step('create location', async () => {

  //     await leftNav.goToAddEquipment();
  //     await addEquipment.enterEquipmentName(uniqueLocation);
  //     await createLocationPage.gotoLocation();
  //     await createLocationPage.clickCreateButton();
  //     await page.waitForTimeout(5000);
  //     // await createLocationPage.verifyModelTille();
  //     await createLocationPage.enterLocationName(uniqueLocation);
  //     await createLocationPage.enterLocationCode(uniqueLocation);
  //     await createLocationPage.enterDescription(uniqueLocation);
  //     await createLocationPage.selectPrimaryLocationhead(data.location.primaryLocationhead)
  //     await createLocationPage.enterAddressLine1(uniqueLocation)
  //     await createLocationPage.enterAddressLine2(uniqueLocation)
  //     await createLocationPage.enterCountry(data.location.country)
  //     await createLocationPage.enterRegion(data.location.region)
  //     await createLocationPage.enterSubRegion(data.location.subRegion)
  //     await createLocationPage.enterCity(data.location.city)
  //     await createLocationPage.enterPostCode(data.location.postCode);
  //     await createLocationPage.selectAlternateLocationHead(data.location.alternateLocationHead)
  //     await createLocationPage.setInventoryLocationToggel(true);
  //     await createLocationPage.selectCostCenter(data.location.costCenter);
  //     await createLocationPage.selectUsers(data.location.users)
  //     await createLocationPage.clicklocationNameLocalizationInfoSection()
  //     await createLocationPage.enterlocalizedLocationName(data.location.locationName);
  //     await createLocationPage.selectLangauge(data.location.language);
  //     await createLocationPage.save();
  //     await createLocationPage.verifyToast('Done!', 'Information has been saved successfully');

  //     // check in list - its create
  //     await equipmentListPage.selectDefaultView('Default View')
  //     await locationListPage.filterLocationNameFilterInput(uniqueLocation)
  //     await locationListPage.verifyLocationName(uniqueLocation)
  //   })






  //   // Add Equipment Type
  //   await test.step('create Equipment Type', async () => {
  //     await leftNav.goToAddEquipment();
  //     await equipmentTypePage.gotoEquipmentType();
  //     await equipmentTypePage.clickCreateButton();
  //     await equipmentTypePage.verifyModalVisible();
  //     await page.waitForTimeout(5000);
  //     await equipmentTypePage.enterCategoryName(uniqueCategoryName);
  //     await equipmentTypePage.enterCategoryCode(uniqueCategoryCode);

  //     await equipmentTypePage.enableCascade();
  //     await equipmentTypePage.enableInventory();
  //     // await equipmentTypePage.enableLinkedAssets();
  //     await equipmentTypePage.clickFinancialInfoSection();
  //     await equipmentTypePage.fillEndOfLifeInput(data.equipmentType.endOfLife);
  //     await equipmentTypePage.selectEndOfLife(data.equipmentType.endOfLifeType);
  //     await equipmentTypePage.fillDepreciationInput(data.equipmentType.depreciationPercent);
  //     await equipmentTypePage.fillScrapValueInput(data.equipmentType.scrapValue);
  //     await equipmentTypePage.selectScrapValueType(data.equipmentType.scrapValueType);
  //     await equipmentTypePage.clickCategoryInfoSection();
  //     await equipmentTypePage.addLocalizationCategoryNameInput(data.equipmentType.categoryNameforLanguage)
  //     await equipmentTypePage.selectLangauge(data.equipmentType.language);
  //     await equipmentTypePage.saveAndVerify();
  //      await equipmentTypePage.verifyToast('Done!', 'Information has been saved successfully');


  //   })

  //   // // Verify Equipment Type List
  //   await test.step('Verify Equipment Type List ', async () => {
  //     await equipmentListPage.selectDefaultView('Default View')
  //     // await leftNav.goToAddEquipment();
  //     // await equipmentTypePage.gotoEquipmentType();
  //     await equipmentTypePage.verifyHeadingPage();
  //     // await recurringTicketsPage.selectDefaultView('Default View')
  //     await equipmentTypeListPage.filtercategoryNameFilterInput(uniqueCategoryName);
  //     await equipmentTypeListPage.verifyCategoryName(uniqueCategoryName);

  //   })

  //   // Declare requisitionNumber at test scope so it can be reused in later steps
  //   let requisitionNumber: string = '';
  //   let uniqueDescription: string = '';
  //   let uniqueTag: string = '';


  //   //  await leftNav.goToAddEquipment();
  //   await test.step('Add Asset', async () => {
  //     await leftNav.goToAddEquipment();
  //     uniqueTag = await addEquipment.getUniqueDescription(); // Generate unique description and store in variable
  //     await addEquipment.enterEquipmentName(uniqueTag);
  //     // reqequipmentType":"Automation_Chhaya",
  //     await addEquipment.selectEquipmentTypeDropdown('Equipment Type', uniqueCategoryName)
  //     // await addEquipment.selectEquipmentTypeDropdown('Equipment Type', data.requisitionWithoutAutoFulfillment.reqequipmentType);
  //     await addEquipment.clickClearButtonForLocation();
  //     // await addEquipment.enterCurrentLocation(data.requisitionWithoutAutoFulfillment.reqlocation);
  //     await addEquipment.enterCurrentLocation(uniqueLocation);
  //     // await addEquipment.enterCurrentLocation('Automation location test')
  //     await addEquipment.enterEquipmentTagNumber(uniqueTag);
  //     // await addEquipment.selectHomeLocation(data.requisitionWithoutAutoFulfillment.reqlocation);
  //     await addEquipment.selectHomeLocation(uniqueLocation);
  //     // await addEquipment.selectHomeLocation('Automation location test')
  //     await addEquipment.selectStatus(data.equipment.status);
  //     await addEquipment.selectRevenueGroup(data.equipment.revenueGroup);
  //     await addEquipment.clickPurchaseInfoSection();
  //     await addEquipment.selectNotChargeable(data.equipment.notChargeable);
  //     await addEquipment.save();
  //     await leftNav.clickAssetManagementMenu();
  //     await page.waitForTimeout(3000);
  //   });

  //   // Navigate to New Booking
  //   await test.step('Navigate to New Booking', async () => {

  //     // await leftNav.goToNewBooking();
  //     await myNewBookingPage.gotoNewBookingPage();
  //   });

  //   await test.step('Select location and equipment type', async () => {
  //     // await bookingPage.search.selectLocation(data.requisitionWithoutAutoFulfillment.location);
  //     // await bookingPage.search.selectEquipmentType(data.requisitionWithoutAutoFulfillment.equipmentType);
  //     //  // reqlocation -Automation location test
  //     // // await myNewBookingPage.selectTextareaDropdownByLabel('Location', data.requisitionWithoutAutoFulfillment.reqlocation);
  //     // // await bookingPage.search.selectEquipmentType(data.requisitionWithoutAutoFulfillment.equipmentType);
  //     await myNewBookingPage.selectTextareaDropdownByLabel('Location', uniqueLocation);
  //     await myNewBookingPage.selectEquipmentType(uniqueCategoryName);

  //     // await myNewBookingPage.selectTextareaDropdownByLabel('Location', data.requisitionWithoutAutoFulfillment.reqlocation);
  //     // await myNewBookingPage.selectEquipmentType(data.requisitionWithoutAutoFulfillment.newrequest.equipmentType);

  //   });

  //   await test.step('Check availability', async () => {
  //     await bookingPage.search.checkAvailability();
  //   });



  //   await test.step('Create Purchase Requisition', async () => {
  //     await bookingPage.grid.clickCreatePR();
  //   });

  //   await test.step('Fill PR form', async () => {
  //     await prPage.selectRequestType('Auto New Booking Request')
  //     // await prPage.selectDates(data.requisitionWithoutAutoFulfillment.newrequest.requiredDateOffset, data.requisitionWithoutAutoFulfillment.newrequest.requiredUntilOffset);
  //     // await prPage.selectLocation(uniqueLocation);
  //     await prPage.selectRequiredFutureDates();
  //     await page.waitForTimeout(8000);
  //      requiredDate = await prPage.getRequiredDateInput()
  //     console.log("Requied Date", requiredDate);
  //     await page.waitForTimeout(2000);
  //      requiredUntilDate = await prPage.getRequiredDateInput()
  //     console.log("Requied Until Date", requiredUntilDate)

  //     // await prPage.enterDescription();
  //     await prPage.verifyRequestedFor(data.validUser.username);
  //     await prPage.selectLocation(uniqueLocation);
  //     // await prPage.selectLocation('Automation location test');
  //     await prPage.enterDescription();
  //     //  await prPage.selectEquipmentType(data.requisitionWithoutAutoFulfillment.newrequest.equipmentType);
  //     await prPage.selectEquipmentType(uniqueCategoryName);
  //     await prPage.enterQuantity(data.requisitionWithoutAutoFulfillment.newrequest.quantity); // removed stray space
  //     await prPage.enterRemarks('Auto test');
  //     await prPage.verifyProjectDetailsHeading();
  //     const projectModal = await prPage.openProjectSelectionModal();
  //     await projectModal.filterByProjectNumber(data.requisitionWithoutAutoFulfillment.modalwindow.project);
  //     await projectModal.selectProjectRowbyNumber(data.requisitionWithoutAutoFulfillment.modalwindow.project);
  //     await projectModal.clickApplyButton();
  //     await prPage.selectTask(data.requisitionWithoutAutoFulfillment.newrequest.task);
  //     await prPage.save();
  //     // await equipmentTypePage.verifyToast('Done!', 'Information has been saved successfully');

  //     // await prPage.selectDefaultView('Default View')
  //     // await prPage.scrollToDescriptionFilter();
  //     // const gridRequireDate = await prPage.getGridRequiredDate();
  //     // console.log('Grid to Required Date', gridRequireDate)
  //     // expect(gridRequireDate).toBe(requiredDate);
  //     // console.log(`Grid To date ${gridRequireDate} is equal to PopupDate ${requiredDate}`)

  //     // const gridRequireUntilDate = await prPage.getGridRequiredDate();
  //     // console.log('Grid to Required Date', gridRequireUntilDate)
  //     // expect(gridRequireUntilDate).toBe(requiredUntilDate);
  //     // console.log(`Grid To date ${gridRequireUntilDate} is equal to PopupDate ${requiredUntilDate}`)
  //     // await prPage.searchBoookingInGrid();
  //     // await prPage.scrollToRequisitionFilter();
  //     // // await prPage.validateStatusInGrid("Pending");
  //     // await prPage.verifyField(prPage.statusFirstRow, "Pending")
  //     // requisitionNumber = await prPage.getRequisitionNumberFromGrid();
  //     // // Print to console 
  //     // console.log(`Requisition Number: ${requisitionNumber}`);


  //   });

  //   await test.step('Save PR', async () => {
  //     await prPage.save();

  //   });


  //   await test.step('Verify created PR  shown in list', async () => {
  //     await prPage.selectDefaultView('Default View')
  //     await prPage.scrollToDescriptionFilter();
  //     const gridRequireDate = await prPage.getGridRequiredDate(); 
  //     console.log('Grid to Required Date',  gridRequireDate)
  //     expect(gridRequireDate).toBe(requiredDate);
  //     console.log(`Grid To date ${gridRequireDate} is equal to PopupDate ${requiredDate}`)

  //     const gridRequireUntilDate = await prPage.getGridRequiredDate();
  //      console.log('Grid to Required Date', gridRequireUntilDate)
  //     expect(gridRequireUntilDate).toBe(requiredUntilDate);
  //     console.log(`Grid To date ${gridRequireUntilDate} is equal to PopupDate ${requiredUntilDate}`)
  //     await prPage.searchBoookingInGrid();
  //     await prPage.scrollToRequisitionFilter();
  //     // await prPage.validateStatusInGrid("Pending");
  //     await prPage.verifyField(prPage.statusFirstRow, "Pending")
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
  //     // await bookPage.validateFromDate(data.requisition.newrequest.requiredDateOffset);
  //     // await bookPage.validateToDate(data.requisition.newrequest.requiredUntilOffset);

  //     const gridFromDate = await bookPage.getGridFromDate(); 
  //     console.log('Grid to From Date',  gridFromDate)
  //     expect(gridFromDate).toBe(requiredDate);
  //     console.log(`Grid From date ${gridFromDate} is equal to PopupDate ${requiredDate}`)

  //     const gridToDate = await bookPage.getGridToDate();
  //      console.log('Grid to Required Date', gridToDate)
  //     expect(gridToDate).toBe(requiredUntilDate);
  //     console.log(`Grid To date ${gridToDate} is equal to PopupDate ${requiredUntilDate}`)
  //   });

  //   // here to check - 
  //   await test.step('Validate Requisition in Pending Request Validation Grid', async () => {

  //     await leftNav.goToPendingRequestFulfilment();
  //     await pendingRequestFulfilmentPage.enterRequisitionNumberFilter(requisitionNumber);
  //     await pendingRequestFulfilmentPage.verifyRequisitionNumberInGrid(requisitionNumber);
  //   });

  //   /*  await test.step('Click Equipment Booking icon ', async () => {
  //       await pendingRequestFulfilmentPage.clickEquipmentBookingIcon();
  //     });

  //     await test.step('Create Booking', async () => {
  //       await createBookingPage.enterNotes(uniqueDescription);
  //       await createBookingPage.save();
  //     });
  //     */

  //   await test.step('Verify Quantities', async () => {
  //     await pendingRequestFulfilmentPage.scrollToRequestedQuantityFilter();
  //     const actualRequestedQuantitytext = await pendingRequestFulfilmentPage.requestedQuantity.textContent();
  //     const actualRemainingQuantitytext = await pendingRequestFulfilmentPage.remainingQuantity.textContent();
  //     const actualRequestedQuantity = parseInt(actualRequestedQuantitytext || '0', 10);
  //     const actualRemainingQuantity = parseInt(actualRemainingQuantitytext || '0', 10);
  //     console.log(`Actual Requested Quantity: ${actualRequestedQuantity}`);
  //     console.log(`Actual Remaining Quantity: ${actualRemainingQuantity}`);
  //     const expectedRequestedQuantity = parseInt(data.requisitionWithoutAutoFulfillment.newrequest.quantity, 10);
  //     const expectedRemainingQuantity = expectedRequestedQuantity - 1; // Assuming 1 unit is booked
  //     console.log(`Expected Requested Quantity: ${expectedRequestedQuantity}`);
  //     console.log(`Expected Remaining Quantity: ${expectedRemainingQuantity}`);
  //     expect(actualRequestedQuantity).toBe(expectedRequestedQuantity);
  //     expect(actualRemainingQuantity).toBe(expectedRemainingQuantity);
  //   });



  // });

});