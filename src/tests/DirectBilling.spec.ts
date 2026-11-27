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
import { BillingTransactionsPage } from 'pages/newbooking/BillingTransactionsPage';
import { UpdateProjectBillingReportPage } from 'pages/newbooking/UpdateProjectBillingReportPage';



/**
 * Direct Checkout
 * ---------------------
 */
test.describe('Direct Billing', () => {

  test('User should be able to Direct Billing equipment', async ({ page, data, homePage }) => {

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
    const billingTransactionsPage = new BillingTransactionsPage(page);
    const updateProjectBillingReportPage = new UpdateProjectBillingReportPage(page);

    // Declare requisitionNumber at test scope so it can be reused in later steps
    //let requisitionNumber: string = ''; 
    let uniqueDescription: string = '';
    let billingId: string = '';


    await test.step('Get unique description', async () => {
      uniqueDescription = await addEquipment.getUniqueDescription(); // Generate unique description and store in variable;
    });

    await test.step('Add Equipment', async () => {
      await leftNav.goToAddEquipment();
      await addEquipment.enterEquipmentName(uniqueDescription);
      // await addEquipment.selectEquipmentType(data.equipment.equipmentType);
      await addEquipment.selectEquipmentTypeDropdown('Equipment Type', 'Automation_Chhaya');
      await addEquipment.clickClearButtonForLocation();
      await addEquipment.enterCurrentLocation(data.equipment.cuurentLocation);
      await addEquipment.enterEquipmentTagNumber(uniqueDescription);
      await addEquipment.selectHomeLocation(data.equipment.cuurentLocation);
      await addEquipment.selectStatus(data.equipment.status);
      await addEquipment.selectRevenueGroup(data.equipment.revenueGroup);
      await addEquipment.clickPurchaseInfoSection();
      await addEquipment.selectNotChargeable(data.equipment.notChargeable);
      await addEquipment.save();
      // await leftNav.clickAssetManagementMenu();
    });

    await test.step('Select Available Equipment from Equipment List', async () => {
      await leftNav.clickEquipmentList();
      await equipmentListPage.enterEquipmentName(uniqueDescription);
      await equipmentListPage.scrollToStatusFilter();
      await equipmentListPage.verifyStatusFilter("Available/Checked In");
      await equipmentListPage.scrollToStatus();
      await equipmentListPage.verifyLinkEquipmentFilter("");

      await equipmentListPage.verifyCreatedDate();
      await equipmentListPage.scrollToParentEquipmentFirstRow();
      await equipmentListPage.verifyField(equipmentListPage.parentEquipmentFirstRow, "");
      // await equipmentListPage.verifyField(equipmentListPage.equipmentIdFirstRow, "")
      const equipmentId = await equipmentListPage.equipmentIdFirstRow.textContent();
      console.log('Equipment ID:', equipmentId);

    })

    await test.step('Transfer Equipment', async () => {
      await leftNav.clickEquipmentList();
      await equipmentListPage.enterEquipmentName(uniqueDescription);
      await equipmentListPage.scrollToStatusFilter();
      await equipmentListPage.verifyStatusFilter("Available/Checked In");
      await equipmentListPage.clickEllipsisButton();
      await equipmentListPage.clickCheckInCheckOutButton();
      await checkInCheckOutPage.verifyModelTiTle();
      await checkInCheckOutPage.verifyEquipmentName(uniqueDescription);
      await checkInCheckOutPage.verifyTransferStatus("Checked Out");
      // await checkInCheckOutPage.verifyTransferTo(data.validUser.username);
      await checkInCheckOutPage.enterCheckedOutUntilDate();
      await createBookingPage.openProjectSelectionModal();
      await projectSelectionModalPage.filterByProjectNumber(data.booking.modalwindow.project);
      await projectSelectionModalPage.selectProjectRowbyNumber(data.booking.modalwindow.project);
      await projectSelectionModalPage.clickApplyButton();
      await createBookingPage.selectTask(data.booking.modalwindow.task)
      await checkInCheckOutPage.clickUpdateButton();
      await checkInCheckOutPage.verifyToast('Done!', 'Information has been saved successfully')


      await equipmentListPage.enterEquipmentName(uniqueDescription);
      await equipmentListPage.scrollToStatusFilter();
      await equipmentListPage.verifyStatusFilter("Checked Out");

    })


    await test.step('Verify Billing Id In Movement History', async () => {
      await leftNav.goToMovementHistory();
      await movementHistoryPage.scrollToEquipmentTagFilter();
      await movementHistoryPage.enterEquipmentTag(uniqueDescription);
      await movementHistoryPage.scrollToBillingIdFilter();
      billingId = await movementHistoryPage.getBillingId();
      await movementHistoryPage.verifyBillingIdNotBlank();
    });

    await test.step('Transfer Equipment to Available/Checked In', async () => {
      // await leftNav.clickEquipmentList();
      await equipmentListPage.gotoEquipmentList();
      await equipmentListPage.enterEquipmentName(uniqueDescription);
      await equipmentListPage.scrollToStatusFilter();
      await equipmentListPage.verifyStatusFilter("Checked Out");
      await equipmentListPage.clickEllipsisButton();
      await equipmentListPage.clickCheckInCheckOutButton();
      await checkInCheckOutPage.verifyModelTiTle();
      await checkInCheckOutPage.verifyEquipmentName(uniqueDescription);
      await checkInCheckOutPage.verifyTransferStatus("Available/Checked In");
      await checkInCheckOutPage.clickUpdateButton();
      await checkInCheckOutPage.verifyToast('Done!', 'Information has been saved successfully');
    })


    await test.step('Click on Billing Report', async () => {
      await leftNav.goToBillingTransactions();
    })

    await test.step('Billing report should be generated', async () => {
      await billingTransactionsPage.scrollToEquipmentNameFilter();
      await billingTransactionsPage.verifyBillingReportisGenerated(uniqueDescription);
    })

    await test.step('Verify Status Change Date', async () => {
      await billingTransactionsPage.scrollToStatusChangeDate();
      await billingTransactionsPage.verifyStatusChangeDate();
    })

    await test.step('On movement history same billing id should come on checkin', async () => {
      await billingTransactionsPage.scrollToBillingTransactionUniqueId();
      await billingTransactionsPage.verifyBillingTransactionUniqueId(billingId);
    })

    await test.step('Edit button should appear', async () => {
      await billingTransactionsPage.verifyEditIconVisible();
    })

    await test.step('Utilization should be 1', async () => {
      await billingTransactionsPage.scrollToUtilizationDays();
      await billingTransactionsPage.verifyUtilizationDaysFirstRow("1");
    })

    await test.step('Reserved cost price should be equal to =rate* utilization days', async () => {
      const utilizationDaysText = await billingTransactionsPage.getUtilizationDaysFirstRow();
      const equipmentRateText = await billingTransactionsPage.getEquipmentRateFirstRow();
      await billingTransactionsPage.scrollToReservedCostPrice();
      await billingTransactionsPage.verifyReservedCostPrice(utilizationDaysText, equipmentRateText);
    })

    await test.step('Click on Edit', async () => {
      await billingTransactionsPage.scrollToBillingCreatedDateFromReservedCostPrice();
      await billingTransactionsPage.clickEditIcon();
    })

    await test.step('add another project and change utilization to .5 and .5 in both and verify the same', async () => {
      await updateProjectBillingReportPage.clickPlusIcon();
      await updateProjectBillingReportPage.clickSelectDropdown();
      await updateProjectBillingReportPage.fillInputSearch(data.updateprojectbillingreport.secondprojectnameSearch);
      await updateProjectBillingReportPage.clickProjectOption(data.updateprojectbillingreport.secondprojectname);
      await updateProjectBillingReportPage.clickSelectDropdown();
      await updateProjectBillingReportPage.fillInputSearch(data.updateprojectbillingreport.secondtask);
      await updateProjectBillingReportPage.clickTaskOption(data.updateprojectbillingreport.secondtask);
      await updateProjectBillingReportPage.fillQuantityInputRowOne("0.5");
      await updateProjectBillingReportPage.fillQuantityInputRowTwo("0.5");
      await updateProjectBillingReportPage.clickSaveButton();
      await billingTransactionsPage.scrollToUtilizationDaysFromBillingCreatedDate();
      await billingTransactionsPage.verifyUtilizationDaysFirstRow("0.5");
      await billingTransactionsPage.verifyUtilizationDaysSecondRow("0.5");
    })



  });

})
