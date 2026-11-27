

import { test, expect } from '../fixtures/authFixture';
import { LeftNavigationBar } from '../pages/navigation/LeftNavigationBar';
import { AddEquipmentPage } from 'pages/equipment/AddEquipmentPage';
import { CreateEquipmentTypePage } from 'pages/administration/CreateEquipmentTypePage';
import { EquipmentTypeListPage } from 'pages/administration/EquipmentTypeListPage';
import { equal } from 'assert';
import { EquipmentTypeViewPage } from 'pages/administration/EquipmentTypeViewPage';
import { RecurringTicketsPage } from 'pages/tickets/RecurringTicketsPage';



/**
 * Create Booking
 * --------------------------------
 */
test.describe('Create Equipment Type', () => {

  // // User should be able to create Equipment type
  // test('User should be able to create Equipment type', async ({ page, data, homePage }) => {

  //   const leftNav = new LeftNavigationBar(page);
  //   const equipmentTypePage = new CreateEquipmentTypePage(page)
  //   const addEquipment = new AddEquipmentPage(page);
  //   const equipmentTypeListPage = new EquipmentTypeListPage(page);
  //   const equipmentTypeViewPage = new EquipmentTypeViewPage(page);
  //   const recurringTicketsPage = new RecurringTicketsPage(page);


  //   // Declare requisitionNumber at test scope so it can be reused in later steps
  //   let uniqueCategoryName: string = '';
  //   await test.step('Get unique description', async () => {
  //     uniqueCategoryName = await equipmentTypePage.getUniqueDescription(); // Generate unique description and store in variable;
  //   });

  //   let uniqueCategoryCode: string = '';
  //   await test.step('Get unique description', async () => {
  //     uniqueCategoryCode = await equipmentTypePage.getUniqueDescription(); // Generate unique description and store in variable;
  //   });




  //   // Add Equipment Type
  //   await test.step('Add Equipment Type', async () => {
  //     await leftNav.goToAddEquipment();
  //     await equipmentTypePage.gotoEquipmentType();
  //     await equipmentTypePage.clickCreateButton();
  //     await equipmentTypePage.verifyModalVisible();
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
  //     await equipmentTypePage.verifyToast('Done!', 'Information has been saved successfully');


  //   })

  //   // // Verify Equipment Type List
  //   await test.step('Verify Equipment Type List ', async () => {
  //     console.log("Verify Equipment Type List after creation equipment type")
  //     // await leftNav.goToAddEquipment();
  //     // await equipmentTypePage.gotoEquipmentType();
  //     await equipmentTypePage.verifyHeadingPage();
  //     await recurringTicketsPage.selectDefaultView('Default View')
  //     await equipmentTypeListPage.filtercategoryNameFilterInput(uniqueCategoryName);
  //     // await equipmentTypeListPage.verifyParentCategoryName('parent');
  //     await equipmentTypeListPage.verifyCategoryName(uniqueCategoryName);
  //     await equipmentTypeListPage.verifyCategoryCode(uniqueCategoryCode);
  //     await equipmentTypeListPage.verifyCascade(data.equipmentType.cascadeToggle)
  //     await equipmentTypeListPage.verifyCategoryInventoryModule(data.equipmentType.inventoryToggle);
  //     await equipmentTypeListPage.scrollToCategoryPath()
  //     await equipmentTypeListPage.verifycategoryPath(uniqueCategoryName);
  //     await equipmentTypeListPage.verifyCategoryAssetInLinkedAssets(data.equipmentType.linkedAssetToggle);
  //     // await equipmentTypeListPage.scrollToEndOfLifeScrapValueFirstRow();
  //     await equipmentTypeListPage.verifyEndOfLife(data.equipmentType.viewEndOfLife);
  //     await equipmentTypeListPage.verifyDepreciation(data.equipmentType.viewDepreciationPercent);
  //     await equipmentTypeListPage.verifyScrapValue(data.equipmentType.viewScrapValueType);
  //     await equipmentTypeListPage.verifyCreatedBy(data.validUser.user);
  //     await equipmentTypeListPage.validateCreatedDate();


  //   });





  //   // click on view form of equipment type
  //   await test.step('Verify view form of equipment type', async () => {
  //     console.log("Verify view form of equipment type after creation ET")
  //     await equipmentTypePage.gotoEquipmentType();
  //     await equipmentTypeListPage.filtercategoryNameFilterInput(uniqueCategoryName);
  //     // await equipmentTypeListPage.verifyParentCategoryName('parent');
  //     await equipmentTypeListPage.verifyCategoryName(uniqueCategoryName);
  //     await equipmentTypeListPage.verifyCategoryCode(uniqueCategoryCode);
  //     await equipmentTypeListPage.clickView()
  //     await equipmentTypeListPage.verifyViewFormModalVisible();
  //     await equipmentTypeViewPage.verifyCategoryName(uniqueCategoryName);
  //     await equipmentTypeViewPage.verifyCategoryCode(uniqueCategoryCode);
  //     await equipmentTypeViewPage.verifyCascade('Yes');
  //     await equipmentTypeViewPage.verifyCategoryInventoryModule('Yes');
  //     await equipmentTypeViewPage.verifyCategoryAssetsInLinkedAssets('Yes');
  //     // await equipmentTypeViewPage.verifyCategoryPath(uniqueCategoryName);
  //     await equipmentTypePage.clickFinancialInfoSection()
  //     await equipmentTypeViewPage.verifyEndOfLife(data.equipmentType.viewEndOfLife);
  //     await equipmentTypeViewPage.verifyDepreciation(data.equipmentType.viewDepreciationPercent);
  //     await equipmentTypeViewPage.verifyScrapValue(data.equipmentType.viewScrapValueType);
  //     // await equipmentTypeViewPage.verifyCreatedBy(data.equipmentType.createdBy);
  //     await equipmentTypeViewPage.verifyCreatedBy(data.validUser.user);
  //     await equipmentTypePage.clickCategoryInfoSection();
  //     await equipmentTypeViewPage.verifyLocalizedCategoryName(data.equipmentType.categoryNameforLanguage);
  //     await equipmentTypeViewPage.verifyLocalizedLanguage(data.equipmentType.language);
  //     await equipmentTypeViewPage.clickCancelButton();
  //   });

  //   // Click on edit form - Verify the value of edit form 
  //   await test.step('Verify the edit form of equipment type list', async () => {
  //     console.log("Verify the edit form of equipment type list - after creation ET")
  //     await equipmentTypePage.gotoEquipmentType();
  //     await equipmentTypeListPage.filtercategoryNameFilterInput(uniqueCategoryName);
  //     await equipmentTypeListPage.verifyCategoryName(uniqueCategoryName);

  //     await equipmentTypeListPage.clickEdit();
  //     await equipmentTypeListPage.verifyModalVisible();

  //     // Verify individual fields
  //     await equipmentTypePage.verifyCategoryName(uniqueCategoryName);
  //     await equipmentTypePage.verifyCategoryCode(uniqueCategoryCode);
  //     await equipmentTypePage.verifyCascadeText(data.equipmentType.cascadeToggle);
  //     await equipmentTypePage.verifyShowCategoryInInventoryText(data.equipmentType.inventoryToggle);
  //     await equipmentTypePage.verifyShowCategoryAssetsInLinkedAssetsText(data.equipmentType.linkedAssetToggle);
  //     await equipmentTypePage.clickFinancialInfoSection();
  //     await equipmentTypePage.verifyEndOfLife(data.equipmentType.endOfLife);
  //     await equipmentTypePage.verifyEndOfLifeType(data.equipmentType.endOfLifeType);
  //     await equipmentTypePage.verifyDepreciation(data.equipmentType.depreciationPercent);
  //     await equipmentTypePage.verifyScrapValue(data.equipmentType.scrapValue);
  //     await equipmentTypePage.verifyScrapValueType(data.equipmentType.scrapValueType);
  //     await equipmentTypePage.clickCategoryInfoSection();
  //     await equipmentTypePage.verifyLocalizedCategoryName(data.equipmentType.categoryNameforLanguage);
  //     await equipmentTypePage.verifyLocalizedLanguage(data.equipmentType.language);
  //     await equipmentTypePage.clickCancelButton();
  //     await page.waitForTimeout(8000);
  //     await equipmentTypePage.gotoEquipmentType();
  //   })


  //   // Edit value of equipment type then check
  //   test.step('Edit value of equipment type then check - ', async () => {
  //     // const updatedCategoryName = 'Updated Category ' + Date.now();
  //     // const updatedCategoryCode = 'UC' + Date.now();
  //     let updateCategoryName: string = '';
  //     await test.step('Get unique description', async () => {
  //       updateCategoryName = await equipmentTypePage.getUpdateUniqueDescription(); // Generate unique description and store in variable;
  //     });

  //     let updateCategoryCode: string = '';
  //     await test.step('Get unique description', async () => {
  //       updateCategoryCode = await equipmentTypePage.getUpdateUniqueDescription(); // Generate unique description and store in variable;
  //     });

  //     const updatedEndOfLife = '10';
  //     const updatedDepreciation = '5';
  //     const updatedScrapValue = '100';




  //     // await equipmentTypePage.gotoEquipmentType();
  //     await equipmentTypeListPage.filtercategoryNameFilterInput(uniqueCategoryName);
  //     // await equipmentTypeListPage.verifyParentCategoryName('parent');
  //     await equipmentTypeListPage.verifyCategoryName(uniqueCategoryName);
  //     await equipmentTypeListPage.verifyCategoryCode(uniqueCategoryCode);
  //     await equipmentTypeListPage.clickEllipsis()
  //     await equipmentTypeListPage.clickEdit();
  //     await equipmentTypeListPage.verifyModalVisible();

  //     await equipmentTypePage.editfillCategoryName(updateCategoryName);
  //     await equipmentTypePage.editfillCategoryCode(updateCategoryCode);
  //     await equipmentTypePage.editsetCascade(true);

  //     await equipmentTypePage.editfillEndOfLife(updatedEndOfLife);
  //     await equipmentTypePage.editselectEndOfLifeType('Month(s)');

  //     await equipmentTypePage.editfillDepreciation(updatedDepreciation);
  //     await equipmentTypePage.editfillScrapValue(updatedScrapValue);
  //     await equipmentTypePage.editselectEditScrapValueType('Amount');

  //     await equipmentTypePage.editfillLocalizedCategoryName('Update Localized Name');
  //     await equipmentTypePage.editselectLocalizedLanguage('English (Australia)');
  //     await equipmentTypePage.update();
  //     await equipmentTypePage.verifyToast('Done!', 'Information has been saved successfully');

  //     await equipmentTypeListPage.filtercategoryNameFilterInput(updateCategoryName);
  //     // await equipmentTypeListPage.verifyParentCategoryName('parent');
  //     await equipmentTypeListPage.verifyCategoryName(updateCategoryName);
  //     await equipmentTypeListPage.verifyCategoryCode(updateCategoryCode);


  //     // // Verify Equipment Type List
  //     await test.step('Verify Equipment Type List ', async () => {
  //       console.log("Verify Equipment Type List after creation update equipment type")
  //       // await leftNav.goToAddEquipment();
  //       // await equipmentTypePage.gotoEquipmentType();
  //       await equipmentTypePage.verifyHeadingPage();
  //       await recurringTicketsPage.selectDefaultView('Default View')
  //       await equipmentTypeListPage.filtercategoryNameFilterInput(updateCategoryName);
  //       // await equipmentTypeListPage.verifyParentCategoryName('parent');
  //       await equipmentTypeListPage.verifyCategoryName(updateCategoryName);
  //       await equipmentTypeListPage.verifyCategoryCode(updateCategoryCode);
  //       await equipmentTypeListPage.verifyCascade(data.equipmentType.cascadeToggle)
  //       await equipmentTypeListPage.verifyCategoryInventoryModule(data.equipmentType.inventoryToggle);
  //       await equipmentTypeListPage.scrollToCategoryPath()
  //       await equipmentTypeListPage.verifycategoryPath(updateCategoryName);
  //       await equipmentTypeListPage.verifyCategoryAssetInLinkedAssets(data.equipmentType.linkedAssetToggle);
  //       // await equipmentTypeListPage.scrollToEndOfLifeScrapValueFirstRow();
  //       // await equipmentTypeListPage.verifyEndOfLife(data.equipmentType.viewEndOfLife);
  //       // await equipmentTypeListPage.verifyDepreciation(data.equipmentType.viewDepreciationPercent);
  //       // await equipmentTypeListPage.verifyScrapValue(data.equipmentType.viewScrapValueType);
  //       await equipmentTypeListPage.verifyCreatedBy(data.validUser.user);
  //       await equipmentTypeListPage.validateCreatedDate();


  //     });





  //     // click on view form of equipment type
  //     await test.step('Verify view form of equipment type', async () => {
  //       console.log("Verify view form of equipment type after update ET")
  //       await equipmentTypePage.gotoEquipmentType();
  //       await equipmentTypeListPage.filtercategoryNameFilterInput(updateCategoryName);
  //       // await equipmentTypeListPage.verifyParentCategoryName('parent');
  //       await equipmentTypeListPage.verifyCategoryName(updateCategoryName);
  //       await equipmentTypeListPage.verifyCategoryCode(updateCategoryCode);
  //       await equipmentTypeListPage.clickView()
  //       await equipmentTypeListPage.verifyViewFormModalVisible();
  //       await equipmentTypeViewPage.verifyCategoryName(updateCategoryName);
  //       await equipmentTypeViewPage.verifyCategoryCode(updateCategoryCode);
  //       await equipmentTypeViewPage.verifyCascade('Yes');
  //       await equipmentTypeViewPage.verifyCategoryInventoryModule('Yes');
  //       await equipmentTypeViewPage.verifyCategoryAssetsInLinkedAssets('Yes');
  //       // await equipmentTypeViewPage.verifyCategoryPath(uniqueCategoryName);
  //       await equipmentTypePage.clickFinancialInfoSection()
  //       await equipmentTypeViewPage.verifyEndOfLife('10 - Day(s)');
  //       await equipmentTypeViewPage.verifyDepreciation('5');
  //       await equipmentTypeViewPage.verifyScrapValue('100 - Percentage(%)');
  //       // await equipmentTypeViewPage.verifyCreatedBy(data.equipmentType.createdBy);
  //       await equipmentTypeViewPage.verifyCreatedBy(data.validUser.user);
  //       await equipmentTypePage.clickCategoryInfoSection();
  //       await equipmentTypeViewPage.verifyLocalizedCategoryName(data.equipmentType.categoryNameforLanguage);
  //       await equipmentTypeViewPage.verifyLocalizedLanguage(data.equipmentType.language);
  //       await equipmentTypeViewPage.clickCancelButton();
  //     });

  //     // Click on edit form - Verify the value of edit form 
  //     await test.step('Verify the edit form of equipment type list', async () => {
  //       console.log("Verify the edit form of equipment type list - after creation ET")
  //       await equipmentTypePage.gotoEquipmentType();
  //       await equipmentTypeListPage.filtercategoryNameFilterInput(uniqueCategoryName);
  //       await equipmentTypeListPage.verifyCategoryName(uniqueCategoryName);

  //       await equipmentTypeListPage.clickEdit();
  //       await equipmentTypeListPage.verifyModalVisible();

  //       // Verify individual fields
  //       await equipmentTypePage.verifyCategoryName(uniqueCategoryName);
  //       await equipmentTypePage.verifyCategoryCode(uniqueCategoryCode);
  //       await equipmentTypePage.verifyCascadeText(data.equipmentType.cascadeToggle);
  //       await equipmentTypePage.verifyShowCategoryInInventoryText(data.equipmentType.inventoryToggle);
  //       await equipmentTypePage.verifyShowCategoryAssetsInLinkedAssetsText(data.equipmentType.linkedAssetToggle);
  //       await equipmentTypePage.clickFinancialInfoSection();
  //       await equipmentTypePage.verifyEndOfLife('10');
  //       await equipmentTypePage.verifyEndOfLifeType('Day(s)');
  //       await equipmentTypePage.verifyDepreciation('5');
  //       await equipmentTypePage.verifyScrapValue('100');
  //       await equipmentTypePage.verifyScrapValueType('Percentage(%)');
  //       await equipmentTypePage.clickCategoryInfoSection();
  //       await equipmentTypePage.verifyLocalizedCategoryName(data.equipmentType.categoryNameforLanguage);
  //       await equipmentTypePage.verifyLocalizedLanguage(data.equipmentType.language);
  //       await equipmentTypePage.clickCancelButton();
  //     })


  //   })


  // })




 



  
 
// Delete case verify data in list of equipment type - data should not present
 
test('Delete case verify data in list of equipment type - data should not present', async ({ page, data, homePage }) => {

    const leftNav = new LeftNavigationBar(page);
    const equipmentTypePage = new CreateEquipmentTypePage(page);
    const equipmentTypeListPage = new EquipmentTypeListPage(page);
    const recurringTicketsPage = new RecurringTicketsPage(page);

    // ===== Generate Unique Data =====
    let uniqueCategoryName = await equipmentTypePage.getUniqueDescription();
    let uniqueCategoryCode = await equipmentTypePage.getUniqueDescription();

    // ===== Add Equipment Type =====
    await test.step('Add Equipment Type', async () => {
      await leftNav.goToAddEquipment();
      await equipmentTypePage.gotoEquipmentType();
      await equipmentTypePage.clickCreateButton();
      await equipmentTypePage.verifyModalVisible();

      await equipmentTypePage.enterCategoryName(uniqueCategoryName);
      await equipmentTypePage.enterCategoryCode(uniqueCategoryCode);

      await equipmentTypePage.enableCascade();
      await equipmentTypePage.enableInventory();

      await equipmentTypePage.clickFinancialInfoSection();
      await equipmentTypePage.fillEndOfLifeInput(data.equipmentType.endOfLife);
      await equipmentTypePage.selectEndOfLife(data.equipmentType.endOfLifeType);
      await equipmentTypePage.fillDepreciationInput(data.equipmentType.depreciationPercent);
      await equipmentTypePage.fillScrapValueInput(data.equipmentType.scrapValue);
      await equipmentTypePage.selectScrapValueType(data.equipmentType.scrapValueType);

      await equipmentTypePage.clickCategoryInfoSection();
      await equipmentTypePage.addLocalizationCategoryNameInput(data.equipmentType.categoryNameforLanguage);
      await equipmentTypePage.selectLangauge(data.equipmentType.language);

      await equipmentTypePage.saveAndVerify();
      await equipmentTypePage.verifyToast('Done!', 'Information has been saved successfully');
    });

    // ===== Delete + Verify =====
    await test.step('Delete and verify record not present', async () => {

      // await leftNav.goToAddEquipment();
      // await equipmentTypePage.gotoEquipmentType();
      await equipmentTypePage.verifyHeadingPage();
      await recurringTicketsPage.selectDefaultView('Default View')

      // Filter
      await equipmentTypeListPage.filtercategoryNameFilterInput(uniqueCategoryName);

      // Verify Present BEFORE delete
      await equipmentTypeListPage.verifyCategoryName(uniqueCategoryName);
      await equipmentTypeListPage.verifyCategoryCode(uniqueCategoryCode);

      // Delete
      await equipmentTypeListPage.clickDelete();
      await equipmentTypeListPage.verifyDeletedHeading();
      await equipmentTypeListPage.clickDeleteYesButton();

      await equipmentTypePage.verifyToast('Done!', 'Data deleted successfully');

      // Re-filter
      await equipmentTypeListPage.filtercategoryNameFilterInput(uniqueCategoryName);

      // ✅ Correct validation → should NOT exist
      await equipmentTypeListPage.verifyEquipmentTypeNotPresent(uniqueCategoryName);
    });

  });


  // =============================================================================================
  // toggele for parent off inventory category and make child toggle on-error should come
 test('toggele for parent off inventory category and make child toggle on-error should come', async ({ page, data, homePage }) => {

    const leftNav = new LeftNavigationBar(page);
    const equipmentTypePage = new CreateEquipmentTypePage(page)
    const addEquipment = new AddEquipmentPage(page);
    const equipmentTypeListPage = new EquipmentTypeListPage(page);
    const recurringTicketsPage = new RecurringTicketsPage(page);



    // Declare requisitionNumber at test scope so it can be reused in later steps

    let uniqueCategoryName: string = '';

    await test.step('Get unique description', async () => {
      uniqueCategoryName = await equipmentTypePage.getUniqueDescription(); // Generate unique description and store in variable;
    });

    let uniqueCategoryCode: string = '';

    await test.step('Get unique description', async () => {
      uniqueCategoryCode = await equipmentTypePage.getUniqueDescription(); // Generate unique description and store in variable;
    });

    let uniqueChildCategoryName: string = '';

    await test.step('Get unique description', async () => {
      uniqueChildCategoryName = await equipmentTypePage.getUniqueDescription(); // Generate unique description and store in variable;
    });

    let uniqueChildCategoryCode: string = '';

    await test.step('Get unique description', async () => {
      uniqueCategoryCode = await equipmentTypePage.getUniqueDescription(); // Generate unique description and store in variable;
    });


    await test.step('toggele for parent off inventory category and make child toggle on-error should come', async () => {
      await leftNav.goToAddEquipment();
      await equipmentTypePage.gotoEquipmentType();
      await equipmentTypePage.clickCreateButton();
      await equipmentTypePage.verifyModalVisible();
      await page.waitForTimeout(5000)
      await equipmentTypePage.enterCategoryName(uniqueCategoryName);
      await equipmentTypePage.enterCategoryCode(uniqueCategoryCode);



      await equipmentTypePage.enableCascade();
      // await equipmentTypePage.enableInventory();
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

      await equipmentTypePage.verifyHeadingPage();
      await recurringTicketsPage.selectDefaultView('Default View')
      await equipmentTypeListPage.filtercategoryNameFilterInput(uniqueCategoryName);
      await equipmentTypeListPage.verifyCategoryName(uniqueCategoryName);
      await equipmentTypeListPage.verifyCategoryCode(uniqueCategoryCode);


      // add child equipment type
      await equipmentTypePage.clickCreateButton();
      await equipmentTypePage.verifyModalVisible();

      await page.waitForTimeout(5000)
      await equipmentTypePage.enterCategoryName(uniqueChildCategoryName);
      await equipmentTypePage.selectParentCategory(uniqueCategoryName);

      // await equipmentTypePage.enterCategoryName(uniqueChildCategoryName);
      await equipmentTypePage.enterCategoryCode(uniqueChildCategoryCode);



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
      await equipmentTypePage.verifyErrorToast('Please make the "Is inventory" toggle on for parent');
      // await equipmentTypePage.verifyHeadingPage();
      // await recurringTicketsPage.selectDefaultView('Default View')

      // await equipmentTypeListPage.filtercategoryNameFilterInput(uniqueCategoryName);
      // await equipmentTypeListPage.verifyCategoryName(uniqueChildCategoryName);
      // await equipmentTypeListPage.verifyCategoryCode(uniqueChildCategoryCode);
      // await equipmentTypeListPage.verifyParentCategoryName(uniqueCategoryName);



    })




  })



// //  // ===================================================================================
//   //  // create equipment type with  parent equipment type
//   test('create equipment type with  parent equipment type', async ({ page, data, homePage }) => {

//     const leftNav = new LeftNavigationBar(page);
//     const equipmentTypePage = new CreateEquipmentTypePage(page)
//     const addEquipment = new AddEquipmentPage(page);
//     const equipmentTypeListPage = new EquipmentTypeListPage(page);
//     const equipmentTypeViewPage = new EquipmentTypeViewPage(page);
//     const recurringTicketsPage = new RecurringTicketsPage(page);


//     // Declare requisitionNumber at test scope so it can be reused in later steps
//     let uniqueCategoryName: string = '';
//     await test.step('Get unique description', async () => {
//       uniqueCategoryName = await equipmentTypePage.getUniqueDescription(); // Generate unique description and store in variable;
//     });

//     let uniqueParentCategoryName: string = '';
//     await test.step('Get unique parent', async () => {
//       uniqueParentCategoryName = await equipmentTypePage.getUniqueParent(); // Generate unique description and store in variable;
//     });

//     let uniqueCategoryCode: string = '';
//     await test.step('Get unique description', async () => {
//       uniqueCategoryCode = await equipmentTypePage.getUniqueDescription(); // Generate unique description and store in variable;
//     });


//     // Add Equipment Type
//     await test.step('Add Parent Equipment Type', async () => {
//       await leftNav.goToAddEquipment();
//       await equipmentTypePage.gotoEquipmentType();
//       await equipmentTypePage.clickCreateButton();
//       await equipmentTypePage.verifyModalVisible();
//       await equipmentTypePage.enterCategoryName(uniqueParentCategoryName);
//       await page.waitForTimeout(5000);
//       // await equipmentTypePage.selectParentCategory('ACATE1782196742515');
//       await equipmentTypePage.enterCategoryCode(uniqueParentCategoryName);

//       await equipmentTypePage.enableCascade();
//       await equipmentTypePage.enableInventory();
//       // await equipmentTypePage.enableLinkedAssets();
//       await equipmentTypePage.clickFinancialInfoSection();
//       await equipmentTypePage.fillEndOfLifeInput(data.equipmentType.endOfLife);
//       await equipmentTypePage.selectEndOfLife(data.equipmentType.endOfLifeType);
//       await equipmentTypePage.fillDepreciationInput(data.equipmentType.depreciationPercent);
//       await equipmentTypePage.fillScrapValueInput(data.equipmentType.scrapValue);
//       await equipmentTypePage.selectScrapValueType(data.equipmentType.scrapValueType);
//       await equipmentTypePage.clickCategoryInfoSection();
//       await equipmentTypePage.addLocalizationCategoryNameInput(data.equipmentType.categoryNameforLanguage)
//       await equipmentTypePage.selectLangauge(data.equipmentType.language);
//       await equipmentTypePage.saveAndVerify();
//       await equipmentTypePage.verifyToast('Done!', 'Information has been saved successfully');


//     })


//     // // Verify Parent Equipment Type List
//     await test.step('Verify Parent Equipment Type List ', async () => {
//       // await leftNav.goToAddEquipment();
//       // await equipmentTypePage.gotoEquipmentType();
//       await equipmentTypePage.verifyHeadingPage();
//       await recurringTicketsPage.selectDefaultView('Default View')
//       await equipmentTypeListPage.filtercategoryNameFilterInput(uniqueParentCategoryName);
//       // await equipmentTypeListPage.verifyParentCategoryName('ACATE1782196742515');
//       // await equipmentTypeListPage.verifyParentCategoryName(uniqueParentCategoryName);
//       await equipmentTypeListPage.verifyCategoryName(uniqueParentCategoryName);
//       await equipmentTypeListPage.verifyCategoryCode(uniqueParentCategoryName);
//       await equipmentTypeListPage.verifyCascade(data.equipmentType.cascadeToggle)
//       await equipmentTypeListPage.verifyCategoryInventoryModule(data.equipmentType.inventoryToggle);
//       await equipmentTypeListPage.scrollToCategoryPath()
//       // await equipmentTypeListPage.verifyParentCategoryPath(uniqueCategoryName, 'ACATE1782196742515');
//       await equipmentTypeListPage.verifycategoryPath(uniqueParentCategoryName)
//       await equipmentTypeListPage.verifyCategoryAssetInLinkedAssets(data.equipmentType.linkedAssetToggle);
//       await equipmentTypeListPage.scrollToEndOfLifeScrapValueFirstRow();
//       await equipmentTypeListPage.verifyEndOfLife(data.equipmentType.viewEndOfLife);
//        await equipmentTypeListPage.verifyDepreciation(data.equipmentType.viewDepreciationPercent);
//       await equipmentTypeListPage.verifyScrapValue(data.equipmentType.viewScrapValueType);
//       await equipmentTypeListPage.verifyCreatedBy(data.validUser.user);
//       await equipmentTypeListPage.validateCreatedDate();


//     });




//     // Add Equipment Type
//     await test.step('Add Child Equipment  Type', async () => {
//       await leftNav.goToAddEquipment();
//       await equipmentTypePage.gotoEquipmentType();
//       await equipmentTypePage.clickCreateButton();
//       await equipmentTypePage.verifyModalVisible();
//       await equipmentTypePage.enterCategoryName(uniqueCategoryName);
//       await page.waitForTimeout(10000);
//       // await equipmentTypePage.selectParentCategory('ACATE1782196742515');
//       await equipmentTypePage.selectParentCategory(uniqueParentCategoryName)
//       await equipmentTypePage.enterCategoryCode(uniqueCategoryCode);

//       await equipmentTypePage.enableCascade();
//       await equipmentTypePage.enableInventory();
//       // await equipmentTypePage.enableLinkedAssets();
//       await equipmentTypePage.clickFinancialInfoSection();
//       await equipmentTypePage.fillEndOfLifeInput(data.equipmentType.endOfLife);
//       await equipmentTypePage.selectEndOfLife(data.equipmentType.endOfLifeType);
//       await equipmentTypePage.fillDepreciationInput(data.equipmentType.depreciationPercent);
//       await equipmentTypePage.fillScrapValueInput(data.equipmentType.scrapValue);
//       await equipmentTypePage.selectScrapValueType(data.equipmentType.scrapValueType);
//       await equipmentTypePage.clickCategoryInfoSection();
//       await equipmentTypePage.addLocalizationCategoryNameInput(data.equipmentType.categoryNameforLanguage)
//       await equipmentTypePage.selectLangauge(data.equipmentType.language);
//       await equipmentTypePage.saveAndVerify();
//       await equipmentTypePage.verifyToast('Done!', 'Information has been saved successfully');


//     })


//     // // Verify Equipment Type List
//     await test.step('Verify Equipment Type List ', async () => {
//       // await leftNav.goToAddEquipment();
//       // await equipmentTypePage.gotoEquipmentType();
//       await equipmentTypePage.verifyHeadingPage();
//       await recurringTicketsPage.selectDefaultView('Default View')
//       await equipmentTypeListPage.filtercategoryNameFilterInput(uniqueCategoryName);
//       // await equipmentTypeListPage.verifyParentCategoryName('ACATE1782196742515');
//       await equipmentTypeListPage.verifyParentCategoryName(uniqueParentCategoryName);
//       await equipmentTypeListPage.verifyCategoryName(uniqueCategoryName);
//       await equipmentTypeListPage.verifyCategoryCode(uniqueCategoryCode);
//       await equipmentTypeListPage.verifyCascade(data.equipmentType.cascadeToggle)
//       await equipmentTypeListPage.verifyCategoryInventoryModule(data.equipmentType.inventoryToggle);
//       await equipmentTypeListPage.scrollToCategoryPath()
//       // await equipmentTypeListPage.verifyParentCategoryPath(uniqueCategoryName, 'ACATE1782196742515');
//       await equipmentTypeListPage.verifyParentCategoryPath(uniqueParentCategoryName, uniqueCategoryName)
//       await equipmentTypeListPage.verifyCategoryAssetInLinkedAssets(data.equipmentType.linkedAssetToggle);
//       await equipmentTypeListPage.scrollToEndOfLifeScrapValueFirstRow();
//       await equipmentTypeListPage.verifyEndOfLife(data.equipmentType.viewEndOfLife);
//        await equipmentTypeListPage.verifyDepreciation(data.equipmentType.viewDepreciationPercent);
//       await equipmentTypeListPage.verifyScrapValue(data.equipmentType.viewScrapValueType);
//       await equipmentTypeListPage.verifyCreatedBy(data.validUser.user);
//       await equipmentTypeListPage.validateCreatedDate();


//     });





//     // click on view form of equipment type
//     await test.step('Verify view form of equipment type', async () => {
//       await equipmentTypePage.gotoEquipmentType();
//       await equipmentTypeListPage.filtercategoryNameFilterInput(uniqueCategoryName);
//       // await equipmentTypeListPage.verifyParentCategoryName('ACATE1782196742515');
//       await equipmentTypeListPage.verifyCategoryName(uniqueCategoryName);
//       await equipmentTypeListPage.verifyCategoryCode(uniqueCategoryCode);
//       await equipmentTypeListPage.clickView()
//       await equipmentTypeListPage.verifyViewFormModalVisible();
//       await equipmentTypeViewPage.verifyCategoryName(uniqueCategoryName);
//       await equipmentTypeViewPage.verifyCategoryCode(uniqueCategoryCode);
//       // await equipmentTypeViewPage.verifyViewFormParentCategory('ACATE1782196742515')
//       await equipmentTypeViewPage.verifyViewFormParentCategory(uniqueParentCategoryName)
//       await equipmentTypeViewPage.verifyCascade('Yes');
//       await equipmentTypeViewPage.verifyCategoryInventoryModule('Yes');
//       await equipmentTypeViewPage.verifyCategoryAssetsInLinkedAssets('Yes');
//       // await equipmentTypeViewPage.verifyCategoryPath(uniqueCategoryName);
//       await equipmentTypePage.clickFinancialInfoSection()
//       await equipmentTypeViewPage.verifyEndOfLife(data.equipmentType.viewEndOfLife);
//       await equipmentTypeViewPage.verifyDepreciation(data.equipmentType.depreciationPercent);
//       await equipmentTypeViewPage.verifyScrapValue(data.equipmentType.viewScrapValueType);
//       // await equipmentTypeViewPage.verifyCreatedBy(data.equipmentType.createdBy);
//       await equipmentTypeViewPage.verifyCreatedBy(data.validUser.user);
//       await equipmentTypePage.clickCategoryInfoSection();
//       await equipmentTypeViewPage.verifyLocalizedCategoryName(data.equipmentType.categoryNameforLanguage);
//       await equipmentTypeViewPage.verifyLocalizedLanguage(data.equipmentType.language);
//       await equipmentTypeViewPage.clickCancelButton();
//     });




//     // Click on edit form - Verify the value of edit form 
//     await test.step('Verify the edit form of equipment type list', async () => {
//       await equipmentTypePage.gotoEquipmentType();
//       await equipmentTypeListPage.filtercategoryNameFilterInput(uniqueCategoryName);
//       await equipmentTypeListPage.verifyCategoryName(uniqueCategoryName);

//       await equipmentTypeListPage.clickEdit();
//       await equipmentTypeListPage.verifyModalVisible();

//       // Verify individual fields
//       await equipmentTypePage.verifyCategoryName(uniqueCategoryName);
//       await page.waitForTimeout(2000);
//       // await equipmentTypePage.verifyParentCategoryName('ACATE1782196742515');
//       await equipmentTypePage.verifyParentCategoryName(uniqueParentCategoryName);
//       await equipmentTypePage.verifyCategoryCode(uniqueCategoryCode);
//       await equipmentTypePage.verifyCascadeText(data.equipmentType.cascadeToggle);
//       await equipmentTypePage.verifyShowCategoryInInventoryText(data.equipmentType.inventoryToggle);
//       await equipmentTypePage.verifyShowCategoryAssetsInLinkedAssetsText(data.equipmentType.linkedAssetToggle);
//       await equipmentTypePage.clickFinancialInfoSection();
//       await equipmentTypePage.verifyEndOfLife(data.equipmentType.endOfLife);
//       await equipmentTypePage.verifyEndOfLifeType(data.equipmentType.endOfLifeType);
//       await equipmentTypePage.verifyDepreciation(data.equipmentType.depreciationPercent);
//       await equipmentTypePage.verifyScrapValue(data.equipmentType.scrapValue);
//       await equipmentTypePage.verifyScrapValueType(data.equipmentType.scrapValueType);
//       await equipmentTypePage.clickCategoryInfoSection();
//       await equipmentTypePage.verifyLocalizedCategoryName(data.equipmentType.categoryNameforLanguage);
//       await equipmentTypePage.verifyLocalizedLanguage(data.equipmentType.language);
//       await equipmentTypePage.clickCancelButton();
//     })


//     // // Edit value of equipment type then check
//     // test.step('Edit value of equipment type then check - ', async () => {
//     //   // const updatedCategoryName = 'Updated Category ' + Date.now();
//     //   // const updatedCategoryCode = 'UC' + Date.now();
//     //   let updateCategoryName: string = '';
//     //   await test.step('Get unique description', async () => {
//     //     updateCategoryName = await equipmentTypePage.getUpdateUniqueDescription(); // Generate unique description and store in variable;
//     //   });

//     //     let updateParentCategoryName: string = '';
//     //   await test.step('Get unique Update Parentdescription', async () => {
//     //     updateParentCategoryName = await equipmentTypePage.getUpdateUniqueParent(); // Generate unique description and store in variable;
//     //   });

//     //   let updateCategoryCode: string = '';
//     //   await test.step('Get unique description', async () => {
//     //     updateCategoryCode = await equipmentTypePage.getUpdateUniqueDescription(); // Generate unique description and store in variable;
//     //   });

//     //   const updatedEndOfLife = '10';
//     //   const updatedDepreciation = '5';
//     //   const updatedScrapValue = '100';





//     //   await equipmentTypeListPage.filtercategoryNameFilterInput(uniqueCategoryName);
//     //   // await equipmentTypeListPage.verifyParentCategoryName('parent');
//     //   await equipmentTypeListPage.verifyCategoryName(uniqueCategoryName);
//     //   await equipmentTypeListPage.verifyCategoryCode(uniqueCategoryCode);
//     //   await equipmentTypeListPage.clickEllipsis()
//     //   await equipmentTypeListPage.clickEdit();
//     //   await equipmentTypeListPage.verifyModalVisible();

//     //   await equipmentTypePage.editfillCategoryName(updateCategoryName);
//     //   await page.waitForTimeout(5000);
//     //   await equipmentTypePage.selectEditParentCategory(uniqueParentCategoryName);
//     //   await equipmentTypePage.editfillCategoryCode(updateCategoryCode);
//     //   await equipmentTypePage.editsetCascade(true);

//     //   await equipmentTypePage.editfillEndOfLife(updatedEndOfLife);
//     //   await equipmentTypePage.editselectEndOfLifeType('Month(s)');

//     //   await equipmentTypePage.editfillDepreciation(updatedDepreciation);
//     //   await equipmentTypePage.editfillScrapValue(updatedScrapValue);
//     //   await equipmentTypePage.editselectEditScrapValueType('Amount');

//     //   await equipmentTypePage.editfillLocalizedCategoryName('Update Localized Name');
//     //   await equipmentTypePage.editselectLocalizedLanguage('English (Australia)');
//     //   await equipmentTypePage.update();
//     //   await equipmentTypePage.verifyToast('Done!', 'Information has been saved successfully');

//     //   await equipmentTypeListPage.filtercategoryNameFilterInput(updateCategoryName);
//     //   // await equipmentTypeListPage.verifyParentCategoryName('parent');
//     //   await equipmentTypeListPage.verifyCategoryName(updateCategoryName);
//     //   await equipmentTypeListPage.verifyCategoryCode(updateCategoryCode);


//     // })

//     // // Verify Equipment Type List
//     // await test.step('Verify Equipment Type List ', async () => {
//     //   // await leftNav.goToAddEquipment();
//     //   // await equipmentTypePage.gotoEquipmentType();
//     //   await equipmentTypePage.verifyHeadingPage();
//     //   await recurringTicketsPage.selectDefaultView('Default View')
//     //   await equipmentTypeListPage.filtercategoryNameFilterInput(uniqueCategoryName);
//     //   // await equipmentTypeListPage.verifyParentCategoryName('ACATE1782196742515');
//     //   //  await equipmentTypeListPage.verifyParentCategoryName(updateParentCategoryName);
//     //   await equipmentTypeListPage.verifyCategoryName(uniqueCategoryName);
//     //   await equipmentTypeListPage.verifyCategoryCode(uniqueCategoryCode);
//     //   await equipmentTypeListPage.verifyCascade(data.equipmentType.cascadeToggle)
//     //   await equipmentTypeListPage.verifyCategoryInventoryModule(data.equipmentType.inventoryToggle);
//     //   await equipmentTypeListPage.scrollToCategoryPath()
//     //   // await equipmentTypeListPage.verifyParentCategoryPath(uniqueCategoryName, 'ACATE1782196742515');
//     //       // await equipmentTypeListPage.verifyParentCategoryPath(uniqueCategoryName, updateParentCategoryName);
//     //   await equipmentTypeListPage.verifyCategoryAssetInLinkedAssets(data.equipmentType.linkedAssetToggle);
//     //   await equipmentTypeListPage.scrollToEndOfLifeScrapValueFirstRow();
//     //   await equipmentTypeListPage.verifyEndOfLife(data.equipmentType.viewEndOfLife);
//     //   await equipmentTypeListPage.verifyDepreciation(data.equipmentType.viewDepreciationPercent);
//     //   await equipmentTypeListPage.verifyScrapValue(data.equipmentType.viewScrapValueType);
//     //   await equipmentTypeListPage.verifyCreatedBy(data.validUser.user);
//     //   await equipmentTypeListPage.validateCreatedDate();


//     // });




//   })



})