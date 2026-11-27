
import { CreateLocationsPage } from 'pages/administration/locationMaster/CreateLocationsPage';
import { test, expect } from '../fixtures/authFixture';
import { LeftNavigationBar } from '../pages/navigation/LeftNavigationBar';
import { AddEquipmentPage } from 'pages/equipment/AddEquipmentPage';
import { unlink } from 'fs';
import { LocationListPage } from 'pages/administration/locationMaster/LocationListPage';
import { LocationViewPage } from 'pages/administration/locationMaster/LocationViewPage';
import { LocationEditFormPage } from 'pages/administration/locationMaster/LocationEditFormPage';
import { EquipmentListPage } from 'pages/equipment/EquipmentListPage';



/**
 * Create Booking
 * --------------------------------
 */
test.describe('Create Location', () => {

  // // User should be able to create location - Done message
  // test('User should be able to create location - Done message', async ({ page, data, homePage }) => {

  //   const leftNav = new LeftNavigationBar(page);

  //   const addEquipment = new AddEquipmentPage(page);
  //   const createLocationPage = new CreateLocationsPage(page);
  //   const locationListPage = new LocationListPage(page);
  //   const locationViewPage = new LocationViewPage(page);

  //   const locationEditPage = new LocationEditFormPage(page);
  //   const equipmentList = new EquipmentListPage(page);

  //   let uniqueLocation: string = '';

  //   await test.step('Get unique description', async () => {
  //     uniqueLocation = await createLocationPage.getUniqueDescription(); // Generate unique description and store in variable;
  //   });


  //   let updateUniqueLocation: string = '';

  //   await test.step('Get unique description', async () => {
  //     updateUniqueLocation = await createLocationPage.getUpdateUniqueDescription(); // Generate unique description and store in variable;
  //   });


  //   // // location add - 
  //   await test.step('create location', async () => {

  //     await leftNav.goToAddEquipment();
  //     // await addEquipment.enterEquipmentName(uniqueLocation);
  //     await createLocationPage.gotoLocation();
  //     await createLocationPage.clickCreateButton();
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
  //   })



  //   // // Verify  Grid
  //   await test.step('Verify Created Location Appears in Grid', async () => {
  //     console.log('verify all saved value show correct in grid')
  //     // await leftNav.goToAddEquipment();
  //     // await addEquipment.enterEquipmentName(uniqueLocation);
  //     await createLocationPage.gotoLocation();
  //     await equipmentList.loadTime(
  //               equipmentList.assetGrid,
  //               'Location data'
  //           );
  //     await locationListPage.selectDefaultView(data.location.customView)
  //     await locationListPage.filterLocationNameFilterInput(uniqueLocation)
  //     await locationListPage.verifyLocationName(uniqueLocation)
  //     await locationListPage.verifyLocationCode(uniqueLocation)
  //     await locationListPage.verifyDescription(uniqueLocation);
  //     await locationListPage.scrollTolocationHead()
  //     await locationListPage.verifyPrimaryLocationHead(data.location.primaryLocationhead)
  //     await locationListPage.verifyAddressLine1(uniqueLocation);
  //     await locationListPage.verifyAddressLine2(uniqueLocation);
  //     await locationListPage.scrollToSubRegionFirstRow();
  //     await locationListPage.verifyCountry(data.location.country)
  //     // await locationListPage.scrollToSubRegionFirstRow()
  //     await locationListPage.verifyRegion(data.location.region)
  //     await locationListPage.verifySubRegion(data.location.subRegion);
  //     await locationListPage.verifyCity(data.location.city)
  //     await locationListPage.verifyPostCode(data.location.postCode)
  //     await locationListPage.scrollToActiveFirstRow()
  //     await locationListPage.verifyAlternateLocationHead(data.location.alternateLocationHead)
  //     // await locationListPage.scrollToActiveFirstRow()
  //     await locationListPage.verifyInventoryLocation('Yes')
  //     await locationListPage.verifyActive('No')
  //     await locationListPage.scrollToGeoLocationRangeFirstRow()
  //     await locationListPage.verifyGeoLocationRange(data.location.geoLocationRange)
  //     await locationListPage.scrollToModifiedDateFirstRow()
  //     await locationListPage.verifyFirstModifiedDate('')
  //     await locationListPage.verifyLocationPath(uniqueLocation)
  //     await locationListPage.verifyModifiedBy('');
  //     await locationListPage.verifyCreatedDate();
  //     await locationListPage.verifyCreatedBy(data.validUser.user);
  //   })

  //   // verify the view form 
  //   await test.step('view form', async () => {
  //     console.log('verify all saved value show correct in View form')
  //     // await leftNav.goToAddEquipment();
  //     // await addEquipment.enterEquipmentName(uniqueLocation);
  //     await createLocationPage.gotoLocation();
  //     await locationListPage.selectDefaultView(data.location.customView)
  //     await locationListPage.filterLocationNameFilterInput(uniqueLocation)
  //     await locationListPage.verifyLocationName(uniqueLocation)
  //     await locationViewPage.clickEllipsis()
  //     await locationViewPage.clickView()
  //     await locationViewPage.verifyModalVisible();

  //     await locationViewPage.verifyField(locationViewPage.locationValue, uniqueLocation, "Location");
  //     await locationViewPage.verifyField(locationViewPage.parentLocationNameValue, "", "Parent Location Name");
  //     await locationViewPage.verifyField(locationViewPage.descriptionValue, uniqueLocation, "Description");
  //     await locationViewPage.verifyField(locationViewPage.primaryLocationHeadValue, "Aasman, Alex", "Primary Location Head");

  //     await locationViewPage.verifyField(locationViewPage.addressLine1Value, uniqueLocation, "Address Line 1");
  //     await locationViewPage.verifyField(locationViewPage.addressLine2Value, uniqueLocation, "Address Line 2");


  //     await locationViewPage.verifyField(locationViewPage.countryValue, data.location.country, "Country");
  //     await locationViewPage.verifyField(locationViewPage.regionValue, data.location.region, "Region");
  //     await locationViewPage.verifyField(locationViewPage.subregionValue, data.location.subRegion, "Subregion");
  //     await locationViewPage.verifyField(locationViewPage.cityValue, data.location.city, "City");
  //     await locationViewPage.verifyField(locationViewPage.postCodeValue, data.location.postCode, "Post Code");
  //     await locationViewPage.verifyField(locationViewPage.alternateLocationHeadValue, data.location.alternateLocationHead, "Alternate Location Head");

  //     // await locationViewPage.verifyField(locationViewPage.inventoryLocationValue, "Yes", "Inventory Location");
  //     await locationViewPage.verifyField(locationViewPage.geoLocationRangeValue, data.location.geoLocationRange, "Geo Location Range");

  //     //  await locationViewPage.verifyField(locationViewPage.costCentreValue, "1", "Cost Centre")
  //     //  await locationViewPage.verifyField(locationViewPage.usersValue, "Aasman, Alex", "Users");
  //     await locationViewPage.verifyField(locationViewPage.locationPathValue, uniqueLocation, "Location Path");
  //     await locationViewPage.verifyField(locationViewPage.createdByValue, data.validUser.user, "Created By");


  //     //  await createLocationPage.clicklocationNameLocalizationInfoSection()
  //     //  await locationViewPage.verifyField(locationViewPage.localizedLocationName, data.location.locationName, "Location Name");
  //     //  await locationViewPage.verifyField(locationViewPage.localizedLanguage, data.location.language, "Language");

  //     await locationViewPage.clickCancelButton();


  //   })


  //   // edit form 
  //   await test.step('edit form cancle button', async () => {
  //     console.log('verify all saved value show correct in edit form and click on cancle button modal should be closed')
  //     // await leftNav.goToAddEquipment();
  //     await createLocationPage.gotoLocation();
  //     await locationListPage.selectDefaultView(data.location.customView);
  //     await locationListPage.filterLocationNameFilterInput(uniqueLocation)
  //     await locationListPage.verifyLocationName(uniqueLocation)
  //     // await locationViewPage.clickEllipsis()
  //     await locationEditPage.clickEditButton()
  //     await locationEditPage.verifyModalVisible()
  //     await page.waitForTimeout(2000);
  //     await locationEditPage.verifyLocationName(uniqueLocation)
  //     await locationEditPage.verifyLocationCode(uniqueLocation)
  //     await locationEditPage.verifyDepreciation(uniqueLocation)
  //     await locationEditPage.verifyPrimaryLocationhead(data.location.updatePrimaryLocationhead)
  //     await locationEditPage.verifyEditFormField(locationEditPage.addressLine1, uniqueLocation)
  //     await locationEditPage.verifyEditFormField(locationEditPage.addressLine2, uniqueLocation)
  //     await locationEditPage.verifyEditFormField(locationEditPage.country, data.location.country)
  //     await locationEditPage.verifyEditFormField(locationEditPage.region, data.location.region)
  //     await locationEditPage.verifyEditFormField(locationEditPage.subregion, data.location.subRegion)
  //     await locationEditPage.verifyEditFormField(locationEditPage.city, data.location.city)
  //     await locationEditPage.verifyEditFormField(locationEditPage.postCode, data.location.postCode)
  //     await locationEditPage.verifyAlternateLocationHead(data.location.updateAlternateLocationHead)
  //     await locationEditPage.verifyInventoryToggel(true)
  //     await locationEditPage.verifyInventoryText('Yes')
  //     //  await createLocationPage.clicklocationNameLocalizationInfoSection()
  //     // await locationEditPage.verifyLocalizedLocationName('testlocation');
  //     // await locationEditPage.verifyLocalizedLocationLanguage('Arabic')
  //     await locationEditPage.clickCancelButton()

  //     console.log('verify all saved value show correct in edit form and click on update button and verify scueess message')
  //     //  click on update button 
  //     // await leftNav.goToAddEquipment();
  //     await createLocationPage.gotoLocation();
  //     await locationListPage.selectDefaultView(data.location.customView)
  //     await locationListPage.filterLocationNameFilterInput(uniqueLocation)
  //     await locationListPage.verifyLocationName(uniqueLocation)
  //     // await locationViewPage.clickEllipsis()
  //     await locationEditPage.clickEditButton()
  //     await locationEditPage.verifyModalVisible()
  //     await locationEditPage.verifyLocationName(uniqueLocation)
  //     await locationEditPage.verifyLocationCode(uniqueLocation)
  //     await locationEditPage.verifyDepreciation(uniqueLocation)
  //     await locationEditPage.verifyPrimaryLocationhead(data.location.updatePrimaryLocationhead)
  //     await locationEditPage.verifyEditFormField(locationEditPage.addressLine1, uniqueLocation)
  //     await locationEditPage.verifyEditFormField(locationEditPage.addressLine2, uniqueLocation)
  //     await locationEditPage.verifyEditFormField(locationEditPage.country, data.location.country)
  //     await locationEditPage.verifyEditFormField(locationEditPage.region, data.location.region)
  //     await locationEditPage.verifyEditFormField(locationEditPage.subregion, data.location.subRegion)
  //     await locationEditPage.verifyEditFormField(locationEditPage.city, data.location.city)
  //     await locationEditPage.verifyEditFormField(locationEditPage.postCode, data.location.postCode)

  //     await locationEditPage.verifyAlternateLocationHead(data.location.updateAlternateLocationHead)
  //     await locationEditPage.verifyInventoryToggel(true)
  //     await locationEditPage.verifyInventoryText('Yes')
  //     //  await createLocationPage.clicklocationNameLocalizationInfoSection()
  //     // await locationEditPage.verifyLocalizedLocationName('testlocation');
  //     // await locationEditPage.verifyLocalizedLocationLanguage('Arabic')
  //     await locationEditPage.clickUpdateButton();
  //     await createLocationPage.verifyToast('Done!', 'Information has been saved successfully');
  //     // await leftNav.goToAddEquipment();
  //     console.log('After scueess message check - grid')
  //     await createLocationPage.gotoLocation();
  //     await locationListPage.selectDefaultView(data.location.customView)
  //     await locationListPage.filterLocationNameFilterInput(uniqueLocation)
  //     await locationListPage.verifyLocationName(uniqueLocation)
  //     await locationListPage.verifyLocationCode(uniqueLocation);


  //   })

  //   // all updated  value these value- verify grid data, and view form
  //   await test.step(' all updated  value these value- verify grid data, and view form ', async () => {
  //     console.log('verify all saved value update and then save and verify grid data, and verify scueess message')
  //     //  click on update button 
  //     // await locationListPage.filterLocationNameFilterInput(uniqueLocation)
  //     // await locationListPage.verifyLocationName(uniqueLocation)
  //     // await locationViewPage.clickEllipsis()
  //     await locationEditPage.clickEditButton()
  //     await locationEditPage.verifyModalVisible()
  //     await createLocationPage.updateLocationName(updateUniqueLocation);
  //     await createLocationPage.updateLocationCode(updateUniqueLocation);
  //     await createLocationPage.updateDescription(updateUniqueLocation);
  //     await createLocationPage.selectPrimaryLocationhead(data.location.primaryLocationhead)
  //     await createLocationPage.updateAddressLine1(updateUniqueLocation)
  //     await createLocationPage.updateAddressLine2(updateUniqueLocation)
  //     await createLocationPage.updateCountry(data.location.country)
  //     await createLocationPage.updateRegion(data.location.region)
  //     await createLocationPage.updateSubRegion(data.location.subRegion)
  //     await createLocationPage.updateCity(data.location.city)
  //     await createLocationPage.updatePostCode(data.location.postCode);
  //     await createLocationPage.selectAlternateLocationHead(data.location.alternateLocationHead)
  //     await createLocationPage.setInventoryLocationToggel(true);
  //     await createLocationPage.selectCostCenter(data.location.costCenter);
  //     await createLocationPage.selectUsers(data.location.users)
  //     await createLocationPage.clicklocationNameLocalizationInfoSection()
  //     await createLocationPage.updatelocalizedLocationName(data.location.locationName);
  //     await createLocationPage.selectLangauge(data.location.language);
  //     await locationEditPage.clickUpdateButton();
  //     await createLocationPage.verifyToast('Done!', 'Information has been saved successfully');

  //     console.log('after all saved value updated and then verify grid data')

  //     await locationListPage.filterLocationNameFilterInput(updateUniqueLocation)
  //     await locationListPage.verifyLocationName(updateUniqueLocation)
  //     await locationListPage.verifyLocationCode(updateUniqueLocation)
  //     await locationListPage.verifyDescription(updateUniqueLocation);
  //     await locationListPage.scrollTolocationHead()
  //     await locationListPage.verifyPrimaryLocationHead(data.location.primaryLocationhead)
  //     await locationListPage.verifyAddressLine1(updateUniqueLocation);
  //     await locationListPage.verifyAddressLine2(updateUniqueLocation);
  //     await locationListPage.scrollToSubRegionFirstRow();
  //     await locationListPage.verifyCountry(data.location.country)
  //     // await locationListPage.scrollToSubRegionFirstRow()
  //     await locationListPage.verifyRegion(data.location.region)
  //     await locationListPage.verifySubRegion(data.location.subRegion);
  //     await locationListPage.verifyCity(data.location.city)
  //     await locationListPage.verifyPostCode(data.location.postCode)
  //     await locationListPage.scrollToActiveFirstRow()
  //     await locationListPage.verifyAlternateLocationHead(data.location.alternateLocationHead)
  //     // await locationListPage.scrollToActiveFirstRow();
      
  //     await locationListPage.verifyInventoryLocation('Yes')
  //     await locationListPage.verifyActive('No')
  //     await locationListPage.scrollToGeoLocationRangeFirstRow()
  //     await locationListPage.verifyGeoLocationRange('0')
  //     await locationListPage.scrollToModifiedDateFirstRow()
  //     await locationListPage.verifyModifiedDate()
  //     await locationListPage.verifyLocationPath(updateUniqueLocation)
  //     await locationListPage.verifyModifiedBy(data.validUser.user);
  //     await locationListPage.verifyCreatedDate();
  //     await locationListPage.verifyCreatedBy(data.validUser.user);
  //   })


  //   // after upadte value then verify view form
  //   await test.step('after upadte value then verify view form', async () => {
  //     console.log('after upadte value then verify view form')
  //     // await leftNav.goToAddEquipment();
  //     // await addEquipment.enterEquipmentName(uniqueLocation);
  //     await createLocationPage.gotoLocation();
  //     await locationListPage.selectDefaultView(data.location.customView)
  //     await locationListPage.filterLocationNameFilterInput(updateUniqueLocation)
  //     await locationListPage.verifyLocationName(updateUniqueLocation)
  //     await locationViewPage.clickEllipsis()
  //     await locationViewPage.clickView()
  //     await locationViewPage.verifyModalVisible();

  //     await locationViewPage.verifyField(locationViewPage.locationValue, updateUniqueLocation, "Location");
  //     await locationViewPage.verifyField(locationViewPage.parentLocationNameValue, "", "Parent Location Name");
  //     await locationViewPage.verifyField(locationViewPage.descriptionValue, updateUniqueLocation, "Description");
  //     await locationViewPage.verifyField(locationViewPage.primaryLocationHeadValue, "Aasman, Alex", "Primary Location Head");

  //     await locationViewPage.verifyField(locationViewPage.addressLine1Value, updateUniqueLocation, "Address Line 1");
  //     await locationViewPage.verifyField(locationViewPage.addressLine2Value, updateUniqueLocation, "Address Line 2");


  //     await locationViewPage.verifyField(locationViewPage.countryValue, data.location.country, "Country");
  //     await locationViewPage.verifyField(locationViewPage.regionValue, data.location.region, "Region");
  //     await locationViewPage.verifyField(locationViewPage.subregionValue, data.location.subRegion, "Subregion");
  //     await locationViewPage.verifyField(locationViewPage.cityValue, data.location.city, "City");
  //     await locationViewPage.verifyField(locationViewPage.postCodeValue, data.location.postCode, "Post Code");
  //     await locationViewPage.verifyField(locationViewPage.alternateLocationHeadValue, data.location.alternateLocationHead, "Alternate Location Head");

  //     // await locationViewPage.verifyField(locationViewPage.inventoryLocationValue, "Yes", "Inventory Location");
  //     await locationViewPage.verifyField(locationViewPage.geoLocationRangeValue, data.location.geoLocationRange, "Geo Location Range");

  //     //  await locationViewPage.verifyField(locationViewPage.costCentreValue, "1", "Cost Centre")
  //     //  await locationViewPage.verifyField(locationViewPage.usersValue, "Aasman, Alex", "Users");
  //     await locationViewPage.verifyField(locationViewPage.locationPathValue, updateUniqueLocation, "Location Path");
  //     await locationViewPage.verifyField(locationViewPage.createdByValue, data.validUser.user, "Created By");


  //     //  await createLocationPage.clicklocationNameLocalizationInfoSection()
  //     //  await locationViewPage.verifyField(locationViewPage.localizedLocationName, data.location.locationName, "Location Name");
  //     //  await locationViewPage.verifyField(locationViewPage.localizedLanguage, data.location.language, "Language");

  //     await locationViewPage.clickCancelButton();


  //   })



  // })


  // // Error - Message Primary Location Head and Alternate Location Head can not be same
  // test('Error - Message Primary Location Head and Alternate Location Head can not be same', async ({ page, data, homePage }) => {

  //   const leftNav = new LeftNavigationBar(page);

  //   const addEquipment = new AddEquipmentPage(page);
  //   const createLocationPage = new CreateLocationsPage(page);
  //   // Declare requisitionNumber at test scope so it can be reused in later steps
  //   //let requisitionNumber: string = ''; 
  //   let uniqueLocation: string = '';

  //   await test.step('Get unique description', async () => {
  //     uniqueLocation = await createLocationPage.getUniqueDescription(); // Generate unique description and store in variable;
  //   });

  //   await test.step('Primary Location Head and Alternate Location Head can not be same', async () => {
  //     await leftNav.goToAddEquipment();
  //     // await addEquipment.enterEquipmentName(uniqueLocation);
  //     await createLocationPage.gotoLocation();
  //     await createLocationPage.clickCreateButton();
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
  //     await createLocationPage.verifyErrorToast('Primary Location Head and Alternate Location Head can not be same');
  //   })



  // })

  // // Delete Case 
  test('Delete case - verify delete location is not present in grid of location', async ({ page, data, homePage }) => {
    console.log('Delete case - verify delete location is not present in grid of location')
    const leftNav = new LeftNavigationBar(page);
    const addEquipment = new AddEquipmentPage(page);
    const createLocationPage = new CreateLocationsPage(page);
    const locationListPage = new LocationListPage(page);
    // Declare requisitionNumber at test scope so it can be reused in later steps
    //let requisitionNumber: string = ''; 
    let uniqueLocation: string = '';

    await test.step('Get unique description', async () => {
      uniqueLocation = await createLocationPage.getUniqueDescription(); // Generate unique description and store in variable;
    });


    // // location add - 
    await test.step('Add location', async () => {

      await leftNav.goToAddEquipment();
      // await addEquipment.enterEquipmentName(uniqueLocation);
      await createLocationPage.gotoLocation();
      await createLocationPage.clickCreateButton();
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
      await page.waitForTimeout(3000);

      console.log('Delete case - verify delete location is not present in grid of location')
      // Filter
      // await locationListPage.selectDefaultView('Default view')
      await locationListPage.filterLocationNameFilterInput(uniqueLocation)
      await page.waitForTimeout(2000);
      await locationListPage.verifyLocationName(uniqueLocation)
    
      // Delete
      await locationListPage.clickEllipsis();
      await locationListPage.clickDelete();
      await locationListPage.verifyDeletedHeading();
      await locationListPage.clickDeleteYesButton();
      await page.waitForTimeout(5000);
      await locationListPage.clickDeleteUpdateButton();

      // await createLocationPage.verifyToast('Done!', 'Data deleted successfully');
      await createLocationPage.verifyToast('Done!', 'Information has been saved successfully');

      await page.waitForTimeout(2000);

      // Re-filter
      // await locationListPage.selectDefaultView('Default view');
      await locationListPage.filterLocationNameFilterInput(uniqueLocation);

      // ✅ Correct validation → should NOT exist
      await locationListPage.verifyLocationNotPresent(uniqueLocation);

    })

   

  })


  // //  // User should be able to create location - Done message
  //   test('Edit Form should be able to check location - Done message', async ({ page, data, homePage }) => {

  //     const leftNav = new LeftNavigationBar(page);

  //     const addEquipment = new AddEquipmentPage(page);
  //     const createLocationPage = new CreateLocationsPage(page);
  //     const locationListPage = new LocationListPage(page);
  //     const locationViewPage = new LocationViewPage(page);
  //     const locationEditPage = new LocationEditFormPage(page);

  //     let uniqueLocation: string = '';

  //     await test.step('Get unique description', async () => {
  //       uniqueLocation = await createLocationPage.getUniqueDescription(); // Generate unique description and store in variable;
  //     });


  //     // // location add - 
  //     await test.step('Add location', async () => {

  //       await leftNav.goToAddEquipment();
  //       await addEquipment.enterEquipmentName(uniqueLocation);
  //       await createLocationPage.gotoLocation();
  //       await createLocationPage.clickCreateButton();
  //       // await createLocationPage.verifyModelTille();
  //       await createLocationPage.enterLocationName(uniqueLocation);
  //       await createLocationPage.enterLocationCode(uniqueLocation);
  //       await createLocationPage.enterDescription(uniqueLocation);
  //       await createLocationPage.selectPrimaryLocationhead('Aasman, Alex')
  //       await createLocationPage.enterAddressLine1("Add1")
  //       await createLocationPage.enterAddressLine2("Add2")
  //       await createLocationPage.enterCountry("India")
  //       await createLocationPage.enterRegion("Asia")
  //       await createLocationPage.enterSubRegion('Uttar Pradesh')
  //       await createLocationPage.enterCity("Noida")
  //       await createLocationPage.enterPostCode('201309');
  //       await createLocationPage.selectAlternateLocationHead('Adom, Denise')
  //       await createLocationPage.setInventoryLocationToggel(true);
  //       await createLocationPage.selectCostCenter('1');
  //       await createLocationPage.selectUsers('Aasman, Alex')
  //       await createLocationPage.clicklocationNameLocalizationInfoSection()
  //       await createLocationPage.enterlocalizedLocationName('testlocation');
  //       await createLocationPage.selectLangauge('Arabic');
  //       await createLocationPage.save();
  //       await createLocationPage.verifyToast('Done!', 'Information has been saved successfully');
  //     })





  //     // edit form
  //     await test.step('edit form cancle button and update', async() => {
  //       await leftNav.goToAddEquipment();
  //       await createLocationPage.gotoLocation();
  //       await locationListPage.filterLocationNameFilterInput(uniqueLocation)
  //       await locationListPage.verifyLocationName(uniqueLocation)
  //       // await locationViewPage.clickEllipsis()
  //       await locationEditPage.clickEditButton()
  //       await locationEditPage.verifyModalVisible()
  //       await locationEditPage.verifyLocationName(uniqueLocation)
  //        await locationEditPage.verifyLocationCode(uniqueLocation)
  //        await locationEditPage.verifyDepreciation(uniqueLocation)
  //        await locationEditPage.verifyPrimaryLocationhead('Aasman, Alex')
  //        await locationEditPage.verifyAlternateLocationHead('Adom, Denise')
  //        await locationEditPage.verifyInventoryToggel(true)
  //        await locationEditPage.verifyInventoryText('Yes')
  //        await createLocationPage.clicklocationNameLocalizationInfoSection()


  //       await locationEditPage.verifyLocalizedLocationName('testlocation');
  //       await locationEditPage.verifyLocalizedLocationLanguage('Arabic')
  //       await locationEditPage.clickCancelButton()

  //       //  click on update button 
  //        await leftNav.goToAddEquipment();
  //       await createLocationPage.gotoLocation();
  //       await locationListPage.filterLocationNameFilterInput(uniqueLocation)
  //       await locationListPage.verifyLocationName(uniqueLocation)
  //       // await locationViewPage.clickEllipsis()
  //       await locationEditPage.clickEditButton()
  //       await locationEditPage.verifyModalVisible()
  //       await locationEditPage.verifyLocationName(uniqueLocation)
  //        await locationEditPage.verifyLocationCode(uniqueLocation)
  //        await locationEditPage.verifyDepreciation(uniqueLocation)
  //        await locationEditPage.verifyPrimaryLocationhead('Aasman, Alex')
  //        await locationEditPage.verifyAlternateLocationHead('Adom, Denise')
  //        await locationEditPage.verifyInventoryToggel(true)
  //        await locationEditPage.verifyInventoryText('Yes')
  //        await createLocationPage.clicklocationNameLocalizationInfoSection()


  //       await locationEditPage.verifyLocalizedLocationName('testlocation');
  //       await locationEditPage.verifyLocalizedLocationLanguage('Arabic')
  //       await locationEditPage.clickUpdateButton();
  //       await createLocationPage.verifyToast('Done!', 'Information has been saved successfully');
  //       await leftNav.goToAddEquipment();
  //       await createLocationPage.gotoLocation();
  //       await locationListPage.filterLocationNameFilterInput(uniqueLocation)
  //       await locationListPage.verifyLocationName(uniqueLocation)
  //       await locationListPage.verifyLocationCode(uniqueLocation)


  //     })


  //     // // Verify  Grid
  //     await test.step('Verify Created Location Appears in Grid', async () => {
  //       await leftNav.goToAddEquipment();
  //       await addEquipment.enterEquipmentName(uniqueLocation);
  //       await createLocationPage.gotoLocation();
  //       await locationListPage.filterLocationNameFilterInput(uniqueLocation)
  //       await locationListPage.verifyLocationName(uniqueLocation)
  //       await locationListPage.verifyLocationCode(uniqueLocation)
  //       await locationListPage.verifyDescription(uniqueLocation);
  //       await locationListPage.scrollTolocationHead()
  //       await locationListPage.verifyPrimaryLocationHead('Aasman, Alex')
  //       await locationListPage.verifyAddressLine1('Add1');
  //       await locationListPage.verifyAddressLine2('Add2');
  //       await locationListPage.verifyCountry('India')
  //       await locationListPage.scrollToSubRegionFirstRow()
  //       await locationListPage.verifyRegion('Asia')
  //       await locationListPage.verifySubRegion('Uttar Pradesh');
  //       await locationListPage.verifyCity('Noida')
  //       await locationListPage.verifyPostCode('201309')
  //       await locationListPage.verifyAlternateLocationHead('Adom, Denise')
  //       await locationListPage.scrollToActiveFirstRow()
  //       await locationListPage.verifyInventoryLocation('Yes')
  //       await locationListPage.verifyActive('No')
  //       await locationListPage.scrollToGeoLocationRangeFirstRow()
  //       await locationListPage.verifyGeoLocationRange('0')
  //       await locationListPage.scrollToModifiedDateFirstRow()
  //       await locationListPage.verifyModifiedDate()
  //       await locationListPage.verifyLocationPath(uniqueLocation)
  //       await locationListPage.verifyModifiedBy(data.validUser.user);
  //       await locationListPage.verifyCreatedDate();
  //       await locationListPage.verifyCreatedBy(data.validUser.user);
  //     })

  //     // verify the view form 
  //     await test.step('view form', async () => {
  //       await leftNav.goToAddEquipment();
  //       // await addEquipment.enterEquipmentName(uniqueLocation);
  //       // await createLocationPage.gotoLocation();
  //       // await locationListPage.filterLocationNameFilterInput(uniqueLocation)
  //       // await locationListPage.verifyLocationName(uniqueLocation)
  //       // await locationViewPage.clickEllipsis()
  //       // await locationViewPage.clickView()
  //       // await locationViewPage.verifyModalVisible();

  //       // 
  //       // await addEquipment.enterEquipmentName("ALT1780044777926");
  //       await createLocationPage.gotoLocation();
  //       await locationListPage.filterLocationNameFilterInput(uniqueLocation)
  //       await locationListPage.verifyLocationName(uniqueLocation)
  //       await locationViewPage.clickEllipsis()
  //       await locationViewPage.clickView()
  //       await locationViewPage.verifyModalVisible();

  //       await locationViewPage.verifyField(locationViewPage.locationValue, uniqueLocation, "Location");
  //       await locationViewPage.verifyField(locationViewPage.parentLocationNameValue, "", "Parent Location Name");
  //       await locationViewPage.verifyField(locationViewPage.descriptionValue, uniqueLocation, "Description");
  //       await locationViewPage.verifyField(locationViewPage.primaryLocationHeadValue, "Aasman, Alex", "Primary Location Head");

  //       await locationViewPage.verifyField(locationViewPage.addressLine1Value, "Add1", "Address Line 1");
  //       await locationViewPage.verifyField(locationViewPage.addressLine2Value, "Add2", "Address Line 2");


  //       await locationViewPage.verifyField(locationViewPage.countryValue, "India", "Country");
  //       await locationViewPage.verifyField(locationViewPage.regionValue, "Asia", "Region");
  //       await locationViewPage.verifyField(locationViewPage.subregionValue, "Uttar Pradesh", "Subregion");
  //       await locationViewPage.verifyField(locationViewPage.cityValue, "Noida", "City");
  //       await locationViewPage.verifyField(locationViewPage.postCodeValue, "201309", "Post Code");
  //       await locationViewPage.verifyField(locationViewPage.alternateLocationHeadValue, "Adom, Denise", "Alternate Location Head");

  //       // await locationViewPage.verifyField(locationViewPage.inventoryLocationValue, "Yes", "Inventory Location");
  //       await locationViewPage.verifyField(locationViewPage.geoLocationRangeValue, "0", "Geo Location Range");

  //       //  await locationViewPage.verifyField(locationViewPage.costCentreValue, "1", "Cost Centre")
  //       //  await locationViewPage.verifyField(locationViewPage.usersValue, "Aasman, Alex", "Users");
  //       await locationViewPage.verifyField(locationViewPage.locationPathValue, uniqueLocation, "Location Path");
  //       await locationViewPage.verifyField(locationViewPage.createdByValue, data.validUser.user, "Created By");


  //        await createLocationPage.clicklocationNameLocalizationInfoSection()
  //        await locationViewPage.verifyField(locationViewPage.localizedLocationName, "testlocation", "Location Name");
  //        await locationViewPage.verifyField(locationViewPage.localizedLanguage, "Arabic", "Language");


  //     })

  //   })


  // parent location select User should be able to create child location - Done message
  
  
  // test('User should be able to create child location - Done message', async ({ page, data, homePage }) => {

  //   const leftNav = new LeftNavigationBar(page);

  //   const addEquipment = new AddEquipmentPage(page);
  //   const createLocationPage = new CreateLocationsPage(page);
  //   const locationListPage = new LocationListPage(page);
  //   const locationViewPage = new LocationViewPage(page);

  //   const locationEditPage = new LocationEditFormPage(page);

  //   let uniqueParentLocation: string = '';

  //   await test.step('Get unique parent location', async () => {
  //     uniqueParentLocation = await createLocationPage.getUniqueDescription(); // Generate unique description and store in variable;
  //   });


  //   let uniqueChildLocation: string = '';
  //   await test.step('Get unique child location', async () => {
  //     uniqueChildLocation = await createLocationPage.getUniqueChildLocation(); // Generate unique description and store in variable;
  //   });


  //   let updateUniqueLocation: string = '';

  //   await test.step('Get unique description', async () => {
  //     updateUniqueLocation = await createLocationPage.getUpdateUniqueDescription(); // Generate unique description and store in variable;
  //   });


  //   // // location add - 
  //   await test.step(' Add Parent  location', async () => {

  //     await leftNav.goToAddEquipment();
  //     // await addEquipment.enterEquipmentName(uniqueLocation);
  //     await createLocationPage.gotoLocation();
  //     await createLocationPage.clickCreateButton();

  //     // await createLocationPage.verifyModelTille();
  //     await createLocationPage.enterLocationName(uniqueParentLocation);
  //     await page.waitForTimeout(5000);
  //     // await createLocationPage.selectParentLocationNameDropdown('ALT1782202908046');
  //     await createLocationPage.enterLocationCode(uniqueParentLocation);
  //     await createLocationPage.enterDescription(uniqueParentLocation);
  //     await createLocationPage.selectPrimaryLocationhead(data.location.primaryLocationhead)
  //     await createLocationPage.enterAddressLine1(uniqueParentLocation)
  //     await createLocationPage.enterAddressLine2(uniqueParentLocation)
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
  //   })

  //   // // location add - 
  //   await test.step(' Add Child location With Parent location', async () => {

  //     await leftNav.goToAddEquipment();
  //     // await addEquipment.enterEquipmentName(uniqueLocation);
  //     await createLocationPage.gotoLocation();
  //     await createLocationPage.clickCreateButton();

  //     // await createLocationPage.verifyModelTille();
  //     await createLocationPage.enterLocationName(uniqueChildLocation);
  //     await page.waitForTimeout(5000);
  //     await createLocationPage.selectParentLocationNameDropdown(uniqueParentLocation);
  //     await createLocationPage.enterLocationCode(uniqueChildLocation);
  //     await createLocationPage.enterDescription(uniqueChildLocation);
  //     await createLocationPage.selectPrimaryLocationhead(data.location.primaryLocationhead)
  //     await createLocationPage.enterAddressLine1(uniqueChildLocation)
  //     await createLocationPage.enterAddressLine2(uniqueChildLocation)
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
  //   })



  //   // // // Verify  Grid
  //   await test.step('Verify Created Location Appears in Grid', async () => {
  //     console.log('verify parent location in grid')
  //     // await leftNav.goToAddEquipment();
  //     // await addEquipment.enterEquipmentName(uniqueLocation);
  //     // await createLocationPage.gotoLocation();
  //     await locationListPage.selectDefaultView(data.location.customView)
  //     await locationListPage.filterLocationNameFilterInput(uniqueChildLocation)
  //     await locationListPage.verifyLocationName(uniqueChildLocation);
  //     await locationListPage.verifyParentLocationName(uniqueParentLocation)
  //     await locationListPage.verifyLocationCode(uniqueChildLocation)
  //     await locationListPage.verifyDescription(uniqueChildLocation);
  //     await locationListPage.scrollTolocationHead()
  //     await locationListPage.verifyPrimaryLocationHead(data.location.primaryLocationhead)
  //     await locationListPage.verifyAddressLine1(uniqueChildLocation);
  //     await locationListPage.verifyAddressLine2(uniqueChildLocation);
  //     await locationListPage.scrollToSubRegionFirstRow();
  //     await locationListPage.verifyCountry(data.location.country)
  //     // await locationListPage.scrollToSubRegionFirstRow()
  //     await locationListPage.verifyRegion(data.location.region)
  //     await locationListPage.verifySubRegion(data.location.subRegion);
  //     await locationListPage.verifyCity(data.location.city)
  //     await locationListPage.verifyPostCode(data.location.postCode)
  //      await locationListPage.scrollToActiveFirstRow()
  //     await locationListPage.verifyAlternateLocationHead(data.location.alternateLocationHead)
  //     // await locationListPage.scrollToActiveFirstRow();
  //     await locationListPage.verifyInventoryLocation('Yes')
  //     await locationListPage.verifyActive('No')
  //     await locationListPage.scrollToGeoLocationRangeFirstRow()
  //     await locationListPage.verifyGeoLocationRange(data.location.geoLocationRange)
  //     await locationListPage.scrollToModifiedDateFirstRow()
  //     await locationListPage.verifyFirstModifiedDate('')
  //     await locationListPage.verifyLocationPath(uniqueChildLocation)
  //     // await locationListPage.verifyParentChildLocationPath(`${parentLocation}>${uniqueLocation}`);
  //     await locationListPage.verifyParentChildLocationPath(uniqueParentLocation, uniqueChildLocation);
  //     await locationListPage.verifyModifiedBy('');
  //     await locationListPage.verifyCreatedDate();
  //     await locationListPage.verifyCreatedBy(data.validUser.user);
  //   })


  //   // verify the view form 
  //   await test.step('check in parent location view form', async () => {
  //     console.log('verify all saved value show correct in View form')
  //     // await leftNav.goToAddEquipment();
  //     // await addEquipment.enterEquipmentName(uniqueLocation);
  //     await createLocationPage.gotoLocation();
  //     await locationListPage.selectDefaultView(data.location.customView)
  //     await locationListPage.filterLocationNameFilterInput(uniqueParentLocation)
  //     await locationListPage.verifyLocationName(uniqueParentLocation)
  //     await locationViewPage.clickEllipsis()
  //     await locationViewPage.clickView()
  //     await locationViewPage.verifyModalVisible();

  //     await locationViewPage.verifyField(locationViewPage.locationValue, uniqueParentLocation, "Location");
  //     await locationViewPage.verifyField(locationViewPage.parentLocationNameValue, uniqueParentLocation, "Parent Location Name");
  //     await locationViewPage.verifyField(locationViewPage.descriptionValue, uniqueParentLocation, "Description");
  //     await locationViewPage.verifyField(locationViewPage.primaryLocationHeadValue, "Aasman, Alex", "Primary Location Head");

  //     await locationViewPage.verifyField(locationViewPage.addressLine1Value, uniqueParentLocation, "Address Line 1");
  //     await locationViewPage.verifyField(locationViewPage.addressLine2Value, uniqueParentLocation, "Address Line 2");


  //     await locationViewPage.verifyField(locationViewPage.countryValue, data.location.country, "Country");
  //     await locationViewPage.verifyField(locationViewPage.regionValue, data.location.region, "Region");
  //     await locationViewPage.verifyField(locationViewPage.subregionValue, data.location.subRegion, "Subregion");
  //     await locationViewPage.verifyField(locationViewPage.cityValue, data.location.city, "City");
  //     await locationViewPage.verifyField(locationViewPage.postCodeValue, data.location.postCode, "Post Code");
  //     await locationViewPage.verifyField(locationViewPage.alternateLocationHeadValue, data.location.alternateLocationHead, "Alternate Location Head");

  //     // await locationViewPage.verifyField(locationViewPage.inventoryLocationValue, "Yes", "Inventory Location");
  //     await locationViewPage.verifyField(locationViewPage.geoLocationRangeValue, data.location.geoLocationRange, "Geo Location Range");

  //     //  await locationViewPage.verifyField(locationViewPage.costCentreValue, "1", "Cost Centre")
  //     //  await locationViewPage.verifyField(locationViewPage.usersValue, "Aasman, Alex", "Users");
  //     await locationViewPage.verifyField(locationViewPage.locationPathValue, uniqueParentLocation, "Location Path");
  //     await locationViewPage.verifyField(locationViewPage.createdByValue, data.validUser.user, "Created By");


  //     //  await createLocationPage.clicklocationNameLocalizationInfoSection()
  //     //  await locationViewPage.verifyField(locationViewPage.localizedLocationName, data.location.locationName, "Location Name");
  //     //  await locationViewPage.verifyField(locationViewPage.localizedLanguage, data.location.language, "Language");

  //     await locationViewPage.clickCancelButton();


  //   })

  //   // // edit form 
  //   await test.step('verify all saved value show correct in edit form and click on cancle button modal should be closed', async () => {
  //     console.log('verify all saved value show correct in edit form and click on cancle button modal should be closed')
  //     // await leftNav.goToAddEquipment();
  //     await createLocationPage.gotoLocation();
  //     await locationListPage.selectDefaultView(data.location.customView);
  //     await locationListPage.filterLocationNameFilterInput(uniqueChildLocation)
  //     await locationListPage.verifyLocationName(uniqueChildLocation)
  //     // await locationViewPage.clickEllipsis()
  //     await locationEditPage.clickEditButton()
  //     await locationEditPage.verifyModalVisible()
  //     await locationEditPage.verifyLocationName(uniqueChildLocation)
  //     await page.waitForTimeout(10000);
  //     await locationEditPage.verifyParentLocationName(uniqueParentLocation);
  //     await locationEditPage.verifyLocationCode(uniqueChildLocation)
  //     await locationEditPage.verifyDepreciation(uniqueChildLocation)
  //     await locationEditPage.verifyPrimaryLocationhead(data.location.updatePrimaryLocationhead)
  //     await locationEditPage.verifyEditFormField(locationEditPage.addressLine1, uniqueChildLocation)
  //     await locationEditPage.verifyEditFormField(locationEditPage.addressLine2, uniqueChildLocation)
  //     await locationEditPage.verifyEditFormField(locationEditPage.country, data.location.country)
  //     await locationEditPage.verifyEditFormField(locationEditPage.region, data.location.region)
  //     await locationEditPage.verifyEditFormField(locationEditPage.subregion, data.location.subRegion)
  //     await locationEditPage.verifyEditFormField(locationEditPage.city, data.location.city)
  //     await locationEditPage.verifyEditFormField(locationEditPage.postCode, data.location.postCode)
  //     await locationEditPage.verifyAlternateLocationHead(data.location.updateAlternateLocationHead)
  //     await locationEditPage.verifyInventoryToggel(true)
  //     await locationEditPage.verifyInventoryText('Yes')
  //     //  await createLocationPage.clicklocationNameLocalizationInfoSection()
  //     // await locationEditPage.verifyLocalizedLocationName('testlocation');
  //     // await locationEditPage.verifyLocalizedLocationLanguage('Arabic')
  //     await locationEditPage.clickCancelButton()

  //     console.log('verify all saved value show correct in edit form and click on update button and verify scueess message')
  //     //  click on update button 
  //     // await leftNav.goToAddEquipment();
  //     await createLocationPage.gotoLocation();
  //     await locationListPage.selectDefaultView(data.location.customView)
  //     await locationListPage.filterLocationNameFilterInput(uniqueChildLocation)
  //     await locationListPage.verifyLocationName(uniqueChildLocation)
  //     // await locationViewPage.clickEllipsis()
  //     await locationEditPage.clickEditButton()
  //     await locationEditPage.verifyModalVisible()
  //     await locationEditPage.verifyLocationName(uniqueChildLocation)
  //     await page.waitForTimeout(10000);
  //     await locationEditPage.verifyParentLocationName(uniqueParentLocation);
  //     await locationEditPage.verifyLocationCode(uniqueChildLocation)
  //     await locationEditPage.verifyDepreciation(uniqueChildLocation)
  //     await locationEditPage.verifyPrimaryLocationhead(data.location.updatePrimaryLocationhead)
  //     await locationEditPage.verifyEditFormField(locationEditPage.addressLine1, uniqueChildLocation)
  //     await locationEditPage.verifyEditFormField(locationEditPage.addressLine2, uniqueChildLocation)
  //     await locationEditPage.verifyEditFormField(locationEditPage.country, data.location.country)
  //     await locationEditPage.verifyEditFormField(locationEditPage.region, data.location.region)
  //     await locationEditPage.verifyEditFormField(locationEditPage.subregion, data.location.subRegion)
  //     await locationEditPage.verifyEditFormField(locationEditPage.city, data.location.city)
  //     await locationEditPage.verifyEditFormField(locationEditPage.postCode, data.location.postCode)

  //     await locationEditPage.verifyAlternateLocationHead(data.location.updateAlternateLocationHead)
  //     await locationEditPage.verifyInventoryToggel(true)
  //     await locationEditPage.verifyInventoryText('Yes')
  //     //  await createLocationPage.clicklocationNameLocalizationInfoSection()
  //     // await locationEditPage.verifyLocalizedLocationName('testlocation');
  //     // await locationEditPage.verifyLocalizedLocationLanguage('Arabic')
  //     await locationEditPage.clickUpdateButton();
  //     await createLocationPage.verifyToast('Done!', 'Information has been saved successfully');
  //     // await leftNav.goToAddEquipment();
  //     console.log('After update Verify updated Location Appears in Grid')
  //     await createLocationPage.gotoLocation();
  //     await locationListPage.selectDefaultView(data.location.customView)
  //     await locationListPage.filterLocationNameFilterInput(uniqueChildLocation)
  //     await locationListPage.verifyLocationName(uniqueChildLocation)
  //     // await locationListPage.verifyLocationCode(uniqueLocation)


  //   })


  //   await test.step('After update Verify updated Location Appears in Grid', async () => {
  //     console.log('After update Verify updated Location Appears in Grid')
  //     // // await leftNav.goToAddEquipment();
  //     // // await addEquipment.enterEquipmentName(uniqueLocation);
  //     // // await createLocationPage.gotoLocation();
  //     // await locationListPage.selectDefaultView(data.location.customView)
  //     // await locationListPage.filterLocationNameFilterInput(uniqueLocation)
  //     // await locationListPage.verifyLocationName(uniqueLocation)
  //     await locationListPage.verifyParentLocationName(uniqueParentLocation)
  //     await locationListPage.verifyLocationCode(uniqueChildLocation)
  //     await locationListPage.verifyDescription(uniqueChildLocation);
  //     await locationListPage.scrollTolocationHead()
  //     await locationListPage.verifyPrimaryLocationHead(data.location.primaryLocationhead)
  //     await locationListPage.verifyAddressLine1(uniqueChildLocation);
  //     await locationListPage.verifyAddressLine2(uniqueChildLocation);
  //     await locationListPage.scrollToSubRegionFirstRow()
  //     await locationListPage.verifyCountry(data.location.country)
  //     // await locationListPage.scrollToSubRegionFirstRow()
  //     await locationListPage.verifyRegion(data.location.region)
  //     await locationListPage.verifySubRegion(data.location.subRegion);
  //     await locationListPage.verifyCity(data.location.city)
  //     await locationListPage.verifyPostCode(data.location.postCode)
  //     await locationListPage.scrollToActiveFirstRow()
  //     await locationListPage.verifyAlternateLocationHead(data.location.alternateLocationHead)
  //     // await locationListPage.scrollToActiveFirstRow()
  //     await locationListPage.verifyInventoryLocation('Yes')
  //     await locationListPage.verifyActive('No')
  //     await locationListPage.scrollToGeoLocationRangeFirstRow()
  //     await locationListPage.verifyGeoLocationRange(data.location.geoLocationRange)
  //     await locationListPage.scrollToModifiedDateFirstRow()
  //     await locationListPage.verifyModifiedDate()
  //     await locationListPage.verifyLocationPath(uniqueChildLocation)
  //     // await locationListPage.verifyParentChildLocationPath(`${parentLocation}>${uniqueLocation}`);
  //     await locationListPage.verifyParentChildLocationPath(uniqueParentLocation, uniqueChildLocation);
  //     await locationListPage.verifyModifiedBy(data.validUser.user);
  //     await locationListPage.verifyCreatedDate();
  //     await locationListPage.verifyCreatedBy(data.validUser.user);
  //   })


  //   // all value update and then save and verify grid data, and view form
  //   await test.step('all value update and then save and verify grid data, and view form ', async () => {
  //     console.log('verify all saved value updated and then save and verify grid data, and verify scueess message')
  //     //  click on update button 
  //     await createLocationPage.gotoLocation();
  //     await locationListPage.selectDefaultView(data.location.customView);
  //     await locationListPage.filterLocationNameFilterInput(uniqueChildLocation)
  //     await locationListPage.verifyLocationName(uniqueChildLocation)
  //     await locationViewPage.clickEllipsis()
  //     await locationEditPage.clickEditButton()
  //     await locationEditPage.verifyModalVisible()
  //     await createLocationPage.updateLocationName(updateUniqueLocation);
  //     await page.waitForTimeout(6000);
  //     await createLocationPage.selectEditParentLocationNameDropdown(uniqueParentLocation)
  //     await createLocationPage.updateLocationCode(updateUniqueLocation);
  //     await createLocationPage.updateDescription(updateUniqueLocation);
  //     await createLocationPage.selectPrimaryLocationhead(data.location.primaryLocationhead)
  //     await createLocationPage.updateAddressLine1(updateUniqueLocation)
  //     await createLocationPage.updateAddressLine2(updateUniqueLocation)
  //     await createLocationPage.updateCountry(data.location.country)
  //     await createLocationPage.updateRegion(data.location.region)
  //     await createLocationPage.updateSubRegion(data.location.subRegion)
  //     await createLocationPage.updateCity(data.location.city)
  //     await createLocationPage.updatePostCode(data.location.postCode);
  //     await createLocationPage.selectAlternateLocationHead(data.location.alternateLocationHead)
  //     await createLocationPage.setInventoryLocationToggel(true);
  //     await createLocationPage.selectCostCenter(data.location.costCenter);
  //     await createLocationPage.selectUsers(data.location.users)
  //     await createLocationPage.clicklocationNameLocalizationInfoSection()
  //     await createLocationPage.updatelocalizedLocationName(data.location.locationName);
  //     await createLocationPage.selectLangauge(data.location.language);
  //     await locationEditPage.clickUpdateButton();
  //     await createLocationPage.verifyToast('Done!', 'Information has been saved successfully');

  //     console.log('after all saved value updated and then verify grid data')

  //     await locationListPage.filterLocationNameFilterInput(updateUniqueLocation)
  //     await locationListPage.verifyLocationName(updateUniqueLocation)
  //     await locationListPage.verifyParentLocationName(uniqueParentLocation)
  //     await locationListPage.verifyLocationCode(updateUniqueLocation)
  //     await locationListPage.verifyDescription(updateUniqueLocation);
  //     await locationListPage.scrollTolocationHead()
  //     await locationListPage.verifyPrimaryLocationHead(data.location.primaryLocationhead)
  //     await locationListPage.verifyAddressLine1(updateUniqueLocation);
  //     await locationListPage.verifyAddressLine2(updateUniqueLocation);
  //     await locationListPage.scrollToSubRegionFirstRow();
  //     await locationListPage.verifyCountry(data.location.country)
  //     await locationListPage.verifyRegion(data.location.region)
  //     await locationListPage.verifySubRegion(data.location.subRegion);
  //     await locationListPage.verifyCity(data.location.city)
  //     await locationListPage.verifyPostCode(data.location.postCode)
  //     await locationListPage.scrollToActiveFirstRow()
  //     await locationListPage.verifyAlternateLocationHead(data.location.alternateLocationHead)
  //     // await locationListPage.scrollToActiveFirstRow()
  //     await locationListPage.verifyInventoryLocation('Yes')
  //     await locationListPage.verifyActive('No')
  //     await locationListPage.scrollToGeoLocationRangeFirstRow()
  //     await locationListPage.verifyGeoLocationRange('0')
  //     await locationListPage.scrollToModifiedDateFirstRow()
  //     await locationListPage.verifyModifiedDate()
  //     // await locationListPage.verifyLocationPath(updateUniqueLocation)
  //     await locationListPage.verifyParentChildLocationPath(uniqueParentLocation, updateUniqueLocation);
  //     await locationListPage.verifyModifiedBy(data.validUser.user);
  //     await locationListPage.verifyCreatedDate();
  //     await locationListPage.verifyCreatedBy(data.validUser.user);
  //   })


  //   // after upadte value then verify view form
  //   await test.step('after upadte value then verify view form', async () => {
  //     console.log('after upadte value then verify view form')
  //     // await leftNav.goToAddEquipment();
  //     // await addEquipment.enterEquipmentName(uniqueLocation);
  //     await createLocationPage.gotoLocation();
  //     await locationListPage.selectDefaultView(data.location.customView)
  //     await locationListPage.filterLocationNameFilterInput(updateUniqueLocation)
  //     await locationListPage.verifyLocationName(updateUniqueLocation)
  //     await locationViewPage.clickEllipsis()
  //     await locationViewPage.clickView()
  //     await locationViewPage.verifyModalVisible();

  //     await locationViewPage.verifyField(locationViewPage.locationValue, updateUniqueLocation, "Location");
  //     await locationViewPage.verifyField(locationViewPage.parentLocationNameValue, uniqueParentLocation, "Parent Location Name");
  //     await locationViewPage.verifyField(locationViewPage.descriptionValue, updateUniqueLocation, "Description");
  //     await locationViewPage.verifyField(locationViewPage.primaryLocationHeadValue, "Aasman, Alex", "Primary Location Head");

  //     await locationViewPage.verifyField(locationViewPage.addressLine1Value, updateUniqueLocation, "Address Line 1");
  //     await locationViewPage.verifyField(locationViewPage.addressLine2Value, updateUniqueLocation, "Address Line 2");


  //     await locationViewPage.verifyField(locationViewPage.countryValue, data.location.country, "Country");
  //     await locationViewPage.verifyField(locationViewPage.regionValue, data.location.region, "Region");
  //     await locationViewPage.verifyField(locationViewPage.subregionValue, data.location.subRegion, "Subregion");
  //     await locationViewPage.verifyField(locationViewPage.cityValue, data.location.city, "City");
  //     await locationViewPage.verifyField(locationViewPage.postCodeValue, data.location.postCode, "Post Code");
  //     await locationViewPage.verifyField(locationViewPage.alternateLocationHeadValue, data.location.alternateLocationHead, "Alternate Location Head");

  //     // await locationViewPage.verifyField(locationViewPage.inventoryLocationValue, "Yes", "Inventory Location");
  //     await locationViewPage.verifyField(locationViewPage.geoLocationRangeValue, data.location.geoLocationRange, "Geo Location Range");

  //     //  await locationViewPage.verifyField(locationViewPage.costCentreValue, "1", "Cost Centre")
  //     //  await locationViewPage.verifyField(locationViewPage.usersValue, "Aasman, Alex", "Users");
  //     await locationViewPage.verifyField(locationViewPage.locationPathValue, updateUniqueLocation, "Location Path");
  //     await locationViewPage.verifyField(locationViewPage.createdByValue, data.validUser.user, "Created By");


  //     //  await createLocationPage.clicklocationNameLocalizationInfoSection()
  //     //  await locationViewPage.verifyField(locationViewPage.localizedLocationName, data.location.locationName, "Location Name");
  //     //  await locationViewPage.verifyField(locationViewPage.localizedLanguage, data.location.language, "Language");

  //     await locationViewPage.clickCancelButton();


  //   })

  
  
  // })



})