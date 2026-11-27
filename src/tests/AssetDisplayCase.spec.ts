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



/**
 * Create Booking
 * --------------------------------
 */
test.describe('Create Booking', () => {

  test('User should be able to create booking', async ({ page, data, homePage }) => {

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

    // Declare requisitionNumber at test scope so it can be reused in later steps
    //let requisitionNumber: string = ''; 
    let uniqueDescription: string = '';

    await test.step('Get unique description', async () => {
      uniqueDescription = await addEquipment.getUniqueDescription(); // Generate unique description and store in variable;
    });

    await test.step('Add Asset', async () => {
      await leftNav.goToAddEquipment();
      await addEquipment.enterEquipmentName(uniqueDescription);
      // await addEquipment.selectEquipmentType(data.equipment.equipmentType);
      await addEquipment.selectEquipmentTypeForNg(data.assetdisplayinbooking.addequipmentType);
      await addEquipment.clickClearButtonForLocation();
      await addEquipment.enterCurrentLocation(data.assetdisplayinbooking.equipmentCurrentLocation);
      await addEquipment.enterEquipmentTagNumber(uniqueDescription);
      await addEquipment.selectHomeLocation(data.assetdisplayinbooking.equipmentHomeLocation);
      await addEquipment.selectStatus(data.equipment.status);
      await addEquipment.selectRevenueGroup(data.equipment.revenueGroup);
      await addEquipment.clickPurchaseInfoSection();
      await addEquipment.selectNotChargeable(data.equipment.notChargeable);
      await addEquipment.save();
      await leftNav.clickAssetManagementMenu();
    });

    await test.step('Navigate to New Booking', async () => {
      await leftNav.goToNewBooking();
    });

    await test.step('Select location and equipment type', async () => {
      await newBookingPage.search.selectNewBookingLocation(data.assetdisplayinbooking.location);
      await newBookingPage.search.selectEquipmentType(data.assetdisplayinbooking.equipmentType);
    });

    await test.step('Check availability', async () => {
      await newBookingPage.search.checkAvailability();
    });

    await test.step('Click on plus icon for equipment', async () => {
        //const uniqueDescription = await addEquipment.getUniqueDescription();
        await newBookingPage.grid.maximizeWindow();
        await newBookingPage.grid.clickPlusIcon(uniqueDescription);
        
    });   

})



})