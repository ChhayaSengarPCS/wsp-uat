// import { BookingsFilterPage } from 'pages/newbooking/BookingsFilterPage';
// import { test, expect } from '../fixtures/authFixture';
// import { LeftNavigationBar } from '../pages/navigation/LeftNavigationBar';
// import { NewBookingPage } from '../pages/newbooking/NewBookingPage';
// import { AddEquipmentPage } from 'pages/equipment/AddEquipmentPage';
// import { CreateBookingPage } from 'pages/newbooking/CreateBookingPage';
// import { ProjectSelectionModal } from 'pages/newbooking/ProjectSelectionModal';
// import { AssetsForCheckOutPage } from 'pages/checkOut/AssetsForCheckOutPage';
// import { SearchAssetCodesRFIDScannerPage } from 'pages/checkOut/SearchAssetCodesRFIDScannerPage';
// import { CheckInCheckOutPage } from 'pages/checkOut/CheckInCheckOutPage';
// import { EquipmentListPage } from 'pages/equipment/EquipmentListPage';
// import { MovementHistoryPage } from 'pages/reports/MovementHistoryPage';
// import { UpdateProjectBillingReportPage } from 'pages/newbooking/UpdateProjectBillingReportPage';
// import { BillingTransactionsPage } from 'pages/newbooking/BillingTransactionsPage';
// import { EquipmentTypeConfigurationTablePage } from 'pages/equipment/EquipmentTypeConfigurationTablePage';
// // import {EquipmentTypeConfigurationTablePage} from 'pages/equipment/EquipmentTypeConfigurationTablePage'



// /**
//  * Create Indirect Billing
//  * --------------------------------
//  */
// test.describe('Create Indirect Billing', () => {

//   test('User should be able to create indirect billing', async ({ page, data, homePage }) => {

//     const leftNav = new LeftNavigationBar(page);
//     const newBookingPage = new NewBookingPage(page);
//     const projectSelectionModalPage = new ProjectSelectionModal(page);
//     const bookingPage = new BookingsFilterPage(page);
//     const createBookingPage = new CreateBookingPage(page);
//     const addEquipment = new AddEquipmentPage(page);
//     const assetsForCheckOutPage = new AssetsForCheckOutPage(page);
//     const searchAssetCodesRFIDScannerPage = new SearchAssetCodesRFIDScannerPage(page);
//     const checkInCheckOutPage = new CheckInCheckOutPage(page);
//     const equipmentListPage = new EquipmentListPage(page);
//     const movementHistoryPage = new MovementHistoryPage(page);
//     const billingTransactionsPage = new BillingTransactionsPage(page);
//     const updateProjectBillingReportPage = new UpdateProjectBillingReportPage(page);
//     const equipmentTypeConfigurationTablePage = new EquipmentTypeConfigurationTablePage(page);

//     // Declare requisitionNumber at test scope so it can be reused in later steps
//     //let requisitionNumber: string = ''; 
//     let uniqueDescription: string = '';
//     let billingId: string = '';
//     let projectName: string = '';
//     let equipmentRateText: string='';

//     await test.step('Get unique description', async () => {
//       uniqueDescription = await addEquipment.getUniqueDescription(); // Generate unique description and store in variable;
//     });

//      await test.step('Add Asset', async () => {
//       await leftNav.goToAddEquipment();
//       await addEquipment.enterEquipmentName(uniqueDescription);
//       await addEquipment.selectEquipmentType(data.equipment.equipmentType);
//       await addEquipment.clickClearButtonForLocation();
//       await addEquipment.enterCurrentLocation(data.equipment.location);
//       await addEquipment.enterEquipmentTagNumber(uniqueDescription);
//       await addEquipment.selectHomeLocation(data.equipment.location);
//       await addEquipment.selectStatus(data.equipment.status);
//       await addEquipment.selectRevenueGroup(data.equipment.revenueGroup);
//       await addEquipment.clickPurchaseInfoSection();
//       await addEquipment.selectNotChargeable(data.equipment.notChargeable);
//       await addEquipment.save();
//       //await leftNav.clickAssetManagementMenu();
//     });

//       await test.step('Select Available Equipment from Equipment List', async () => {
//       await leftNav.clickEquipmentList();
//       await equipmentListPage.enterEquipmentName(uniqueDescription);
//       await equipmentListPage.scrollToStatusFilter();
//       await equipmentListPage.verifyStatusFilter("Available/Checked In");
//     })

//     await test.step('Transfer Equipment', async () => {
//       await leftNav.clickEquipmentList();
//       await equipmentListPage.enterEquipmentName(uniqueDescription);
//       await equipmentListPage.scrollToStatusFilter();
//       await equipmentListPage.verifyStatusFilter("Available/Checked In");
//       await equipmentListPage.clickEllipsisButton();
//       await equipmentListPage.clickCheckInCheckOutButton();
//       await checkInCheckOutPage.verifyTransferStatus("Checked Out");
//       await checkInCheckOutPage.verifyTransferTo(data.validUser.username);
//       await checkInCheckOutPage.enterCheckedOutUntilDate();
//       await createBookingPage.openProjectSelectionModal();
//       await projectSelectionModalPage.filterByProjectNumber(data.booking.modalwindow.project);
//       projectName = await projectSelectionModalPage.getProjectName();
//       await projectSelectionModalPage.selectProjectRowbyNumber(data.booking.modalwindow.project);
//       await projectSelectionModalPage.clickApplyButton();
//       await createBookingPage.selectTask(data.booking.modalwindow.task)
//       await checkInCheckOutPage.clickUpdateButton();
//     })

//      await test.step('Verify Billing Id In Movement History', async () => {
//       await leftNav.goToMovementHistory();
//       await movementHistoryPage.scrollToEquipmentTagFilter();
//       await movementHistoryPage.enterEquipmentTag(uniqueDescription);
//       await movementHistoryPage.scrollToBillingIdFilter();
//       billingId = await movementHistoryPage.getBillingId();
//       await movementHistoryPage.verifyBillingIdNotBlank();
//     });

//     await test.step('Transfer Equipment to Available/Checked In', async () => {
//       await leftNav.clickEquipmentList();
//       await equipmentListPage.enterEquipmentName(uniqueDescription);
//       await equipmentListPage.scrollToStatusFilter();
//       await equipmentListPage.verifyStatusFilter("Checked Out");
//       await equipmentListPage.clickEllipsisButton();
//       await equipmentListPage.clickCheckInCheckOutButton();
//       await checkInCheckOutPage.verifyTransferStatus("Available/Checked In");
//       await checkInCheckOutPage.clickUpdateButton();
//     })
   
//      await test.step('Click on Billing Report', async () => {
//       await leftNav.goToBillingTransactions();
//     })

//     await test.step('Billing report should be generated', async () => {
//       await billingTransactionsPage.scrollToEquipmentNameFilter();
//       await billingTransactionsPage.verifyBillingReportisGenerated(uniqueDescription);
//     })

//     await test.step('On movement history same billing id should come on checkin', async () => {
//       await billingTransactionsPage.scrollToStatusChangeDate();
//       await billingTransactionsPage.scrollToBillingTransactionUniqueId();
//       await billingTransactionsPage.verifyBillingTransactionUniqueId(billingId);
//     })

//     await test.step('Project anme and number, task name should be same as saved during checkout', async () => {
//       await billingTransactionsPage.scrollToProjectNameCell();
//       await billingTransactionsPage.verifyProjectName(projectName)
//       await billingTransactionsPage.scrollToProjectNumberCell();
//       await billingTransactionsPage.verifyProjectNumber(data.booking.modalwindow.project)
//       await billingTransactionsPage.scrollToTaskNameCell();
//       await billingTransactionsPage.verifyTaskName(data.booking.modalwindow.task)
//     })
        
//     await test.step('Utilization should be 1', async () => {
//       await billingTransactionsPage.scrollToUtilizationDaysFromTaskName();
//       await billingTransactionsPage.verifyUtilizationDaysFirstRow("1");
//     })

//     await test.step('Reserved cost price should be equal to =rate* utilization days', async () => {
//       const utilizationDaysText = await billingTransactionsPage.getUtilizationDaysFirstRow();
//       equipmentRateText = await billingTransactionsPage.getEquipmentRateFirstRow();
//       await billingTransactionsPage.scrollToReservedCostPrice();
//       await billingTransactionsPage.verifyReservedCostPrice(utilizationDaysText, equipmentRateText);
//     })

//      await test.step('Rate should come as per mapping in equipment-rate configuration table', async () => {
//       //equipmentRateText = await billingTransactionsPage.getEquipmentRateFirstRow();
//       await leftNav.goToEquipmentTypeConfigurationTable();
//       await equipmentTypeConfigurationTablePage.clickLocationFirstRowEditCell();
//       await equipmentTypeConfigurationTablePage.enterEquipmentLocation(data.equipment.location);
//       await equipmentTypeConfigurationTablePage.clickEquipmentLocationCheckbox();
//       await equipmentTypeConfigurationTablePage.clickApplyButton();
//       await equipmentTypeConfigurationTablePage.verifyDailyRates(equipmentRateText)
//     //   await leftNav.goToBillingTransactions();
//     //  await billingTransactionsPage.scrollToEquipmentNameFilter();
//      // await billingTransactionsPage.verifyBillingReportisGenerated(uniqueDescription);
//     })

//  /*   await test.step('Click on Edit', async () => {
//       await billingTransactionsPage.scrollToBillingCreatedDateFromReservedCostPrice();
//       await billingTransactionsPage.clickEditIcon();
//     })
// */

//     /*    await test.step('Navigate to New Booking', async () => {
//       await leftNav.goToNewBooking();
//     });

//     await test.step('Select location and equipment type', async () => {
//       await newBookingPage.search.selectLocation(data.booking.location);
//       await newBookingPage.search.selectEquipmentType(data.booking.equipmentType);
//     });

//     await test.step('Check availability', async () => {
//       await newBookingPage.search.checkAvailability();
//     });

//     await test.step('Click on plus icon for equipment', async () => {
//         //const uniqueDescription = await addEquipment.getUniqueDescription();
//         await newBookingPage.grid.maximizeWindow();
//         await newBookingPage.grid.clickPlusIcon(uniqueDescription);
        
//     });

//     await test.step('Add booking details for equipment', async () => {
//         //const uniqueDescription = await addEquipment.getUniqueDescription();
//         await createBookingPage.selectDates();
//         //uniqueDescription = await createBookingPage.getUniqueDescription();
//         await createBookingPage.notes.fill(uniqueDescription); // Use the generated unique description as notes
//         await createBookingPage.openProjectSelectionModal();
//         await projectSelectionModalPage.filterByProjectNumber(data.booking.modalwindow.project);
//         await projectSelectionModalPage.selectProjectRowbyNumber(data.booking.modalwindow.project);
//         await projectSelectionModalPage.clickApplyButton();
//         await createBookingPage.selectTask(data.booking.modalwindow.task);
//         await createBookingPage.saveButton.click();
        
//     });

//     await test.step('Click on Bookings', async () => {
//       await leftNav.clickBookings();
//     });

//     await test.step('Search Filter and Check Out', async () => {
//       await bookingPage.scrollToNotesFilter();
//       await bookingPage.enterNotesFilter(uniqueDescription);
//       await bookingPage.clickAssetsForCheckOut();
//       await assetsForCheckOutPage.scrollToEquipmentTagFilter();
//       await assetsForCheckOutPage.enterEquipmentTagFilter(uniqueDescription);
//       await assetsForCheckOutPage.clickRfidScanner();
//       await searchAssetCodesRFIDScannerPage.clickOpenScanButton();
//       await searchAssetCodesRFIDScannerPage.enterScanLog(uniqueDescription);
//       await searchAssetCodesRFIDScannerPage.clickDoneButton();
//      // await assetsForCheckOutPage.enterEquipmentTagFilter(uniqueDescription);
//       await assetsForCheckOutPage.clickCheckOutBookingLink();
//       await checkInCheckOutPage.clickUpdateButton();
//     });

//     await test.step('Verify Status in Equipment List', async () => {
//       await leftNav.clickEquipmentList();
//       await equipmentListPage.enterEquipmentName(uniqueDescription);
//       await equipmentListPage.scrollToStatusFilter();
//       await equipmentListPage.verifyStatusFilter("Checked Out");
//     })

//     await test.step('Verify Billing Id In Movement History', async () => {
//       await leftNav.goToMovementHistory();
//       await movementHistoryPage.scrollToEquipmentTagFilter();
//       await movementHistoryPage.enterEquipmentTag(uniqueDescription);
//       await movementHistoryPage.scrollToBillingIdFilter();
//       billingId = await movementHistoryPage.getBillingId();
//       await movementHistoryPage.verifyBillingIdNotBlank();
//     });

//     await test.step('Transfer Equipment to Available/Checked In', async () => {
//       await leftNav.clickEquipmentList();
//       await equipmentListPage.enterEquipmentName(uniqueDescription);
//       await equipmentListPage.scrollToStatusFilter();
//       await equipmentListPage.verifyStatusFilter("Checked Out");
//       await equipmentListPage.clickEllipsisButton();
//       await equipmentListPage.clickCheckInCheckOutButton();
//       await checkInCheckOutPage.verifyTransferStatus("Available/Checked In");
//       await checkInCheckOutPage.clickUpdateButton();
//     })

//     await test.step('Click on Billing Report', async () => {
//       await leftNav.goToBillingTransactions();
//     })

//     await test.step('Billing report should be generated', async () => {
//       await billingTransactionsPage.scrollToEquipmentNameFilter();
//       await billingTransactionsPage.verifyBillingReportisGenerated(uniqueDescription);
//     })

//      await test.step('On movement history same billing id should come on checkin', async () => {
//       await billingTransactionsPage.scrollToStatusChangeDate();
//       await billingTransactionsPage.scrollToBillingTransactionUniqueId();
//       await billingTransactionsPage.verifyBillingTransactionUniqueId(billingId);
//     })

//     await test.step('Utilization should be 1', async () => {
//       await billingTransactionsPage.scrollToUtilizationDays();
//       await billingTransactionsPage.verifyUtilizationDaysFirstRow("1");
//     })

//     await test.step('Reserved cost price should be equal to =rate* utilization days', async () => {
//       const utilizationDaysText = await billingTransactionsPage.getUtilizationDaysFirstRow();
//       const equipmentRateText = await billingTransactionsPage.getEquipmentRateFirstRow();
//       await billingTransactionsPage.scrollToReservedCostPrice();
//       await billingTransactionsPage.verifyReservedCostPrice(utilizationDaysText, equipmentRateText);
//     })

//       await test.step('Click on Edit', async () => {
//       await billingTransactionsPage.scrollToBillingCreatedDateFromReservedCostPrice();
//       await billingTransactionsPage.clickEditIcon();
//     })

//     await test.step('Modify Project to make billing status as Pending Invalid', async () => {
//       await updateProjectBillingReportPage.clickProjectDropdownFirstRow();
//       await updateProjectBillingReportPage.fillInputSearch(data.indirectBilling.firstprojectnamesearch);
//       await updateProjectBillingReportPage.clickProjectOption(data.indirectBilling.firstprojectname);
//       await updateProjectBillingReportPage.clickTaskDropdownFirstRow();
//       await updateProjectBillingReportPage.fillInputSearch(data.indirectBilling.firsttask);
//       await updateProjectBillingReportPage.clickTaskOption(data.indirectBilling.firsttask);
//       await updateProjectBillingReportPage.clickSaveButton();
      
//     })

//     await test.step('Verify that billing status is changed to Pending Invalid', async () => {
//       await billingTransactionsPage.verifyBillingStatusFirstRow("Pending Invalid");
//     })
// */
//   });
// })