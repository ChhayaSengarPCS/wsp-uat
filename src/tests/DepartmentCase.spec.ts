import { LeftNavigationBar } from 'pages/navigation/LeftNavigationBar';
import { test, expect } from '../fixtures/authFixture';
import { CreateEquipmentTypeConfigPage } from 'pages/equipment/CreateEquipmentTypeConfigPage';
import { AddEquipmentPage } from 'pages/equipment/AddEquipmentPage';
import { EquipmentTypeConfigurationTablePage } from 'pages/equipment/EquipmentTypeConfigurationTablePage';
import { CreateLocationsPage } from 'pages/administration/locationMaster/CreateLocationsPage';
import { LocationListPage } from 'pages/administration/locationMaster/LocationListPage';
import { unlink } from 'fs';
import { create } from 'domain';
import { CostCentrePage } from 'pages/newbooking/CostCentrePage';

test.describe('verify the indirect task  ', () => {


    // // Create - The Create equipment config
    test('Create - The Create equipment config ', async ({ page, data, homePage }) => {
        const leftNav = new LeftNavigationBar(page);
        
        const createEquipmentTypeConfig = new CreateEquipmentTypeConfigPage(page);
        const costCentrePage = new CostCentrePage(page);

        


        let uniqueCostCentre: string = '';

        await test.step('Get unique description', async () => {
            uniqueCostCentre = await costCentrePage.getUniqueDescription(); // Generate unique description and store in variable;
        });



        await leftNav.goToAddEquipment();


        // let uniqueLocationName = 'ALT1790575793680';
        let uniqueCostCentreName = uniqueCostCentre;

        // case -1 create new data and verify data in grid also
        await test.step(' case -1 create new data and verify data in grid also and create Rate should come as per mapping in equipment-rate configuration table', async () => {

            // await leftNav.goToAddEquipment();
            await costCentrePage.gotoDepartmentPage();
             await page.waitForTimeout(3000);

            // fill the cost centr name 
            await costCentrePage.fillGridCell(2, 2, uniqueCostCentreName);
            await page.waitForTimeout(3000);
            await costCentrePage.verifyCellValue(2, 2, uniqueCostCentreName);

            // fill the cost centre code
            await costCentrePage.fillGridCell(2, 3, uniqueCostCentreName);
            await page.waitForTimeout(3000);
            await costCentrePage.verifyCellValue(2, 3, uniqueCostCentreName);

            // select the indirect project 
            await costCentrePage.clickOnIndirectProjectCell();
            await page.waitForTimeout(3000);
            await costCentrePage.selectOption(data.department.inDirectProject)
            await page.waitForTimeout(1000);
            await costCentrePage.clickBulkApplyButton();
            // await createEquipmentTypeConfig.clickSelectOptionNLRListScopeApplyButton();
            await costCentrePage.verifyCellValue(2, 4, data.department.inDirectProject);


            //select the indirect task 
            await costCentrePage.clickOnIndirectTaskCell();
            await page.waitForTimeout(3000);
            await costCentrePage.selectOption(data.department.inDirectTask)
            await page.waitForTimeout(1000);
             await costCentrePage.clickBulkApplyButton();
            // await createEquipmentTypeConfig.clickSelectOptionNLRListScopeApplyButton();
            await costCentrePage.verifyCellValue(2, 5, data.department.inDirectTask);
            await page.waitForTimeout(2000);
            // save button
            await createEquipmentTypeConfig.save();
            await createEquipmentTypeConfig.verifyToast('Done!', 'Information has been saved successfully');
            await page.waitForTimeout(2000);
    })

     await test.step('cost center page, verify the task number , project number', async () => {
      // go to cost center page 
      //verify the task number , project number 
      await costCentrePage.gotoCostCenterPage();
      await costCentrePage.fillFilterValue(uniqueCostCentre)
      await costCentrePage.verifyField(costCentrePage.costCenterFirstRow,  uniqueCostCentre, "Cost Center")
      await costCentrePage.verifyField(costCentrePage.costCenterCodeFirstRow, uniqueCostCentre, "Cost Center Code")
      await costCentrePage.verifyField(costCentrePage.indirectProjectFirstRow, data.department.inDirectProject, "Indirect Project")
      await costCentrePage.verifyField(costCentrePage.indirectTaskFirstRow, data.department.inDirectTask, "Indirect Task")

            await costCentrePage.clickDelete();
            await costCentrePage.verifyDeletedHeading();
            await costCentrePage.clickDeleteYesButton();
            await createEquipmentTypeConfig.verifyToast('Done!', 'Data deleted successfully');
           await costCentrePage.fillFilterValue(uniqueCostCentre)
            await costCentrePage.verifyUserNotPresent(uniqueCostCentre);
            await page.waitForTimeout(2000);
            await costCentrePage.selectActiveInactiveUser('Active');
            await costCentrePage.clickRunReport();
            await page.waitForTimeout(2000);
              await costCentrePage.fillFilterValue(uniqueCostCentre);
            await costCentrePage.verifyUserNotPresent(uniqueCostCentre);

        })
     
        await test.step('check deactive list', async () => {
            // check deactive list 
            console.log('select inactive check user exist in inactive list after user actiive check user is not present in inactive list')
            await page.waitForTimeout(2000);
            await costCentrePage.selectActiveInactiveUser('InActive');
            await costCentrePage.clickRunReport();
            await page.waitForTimeout(2000);
            await costCentrePage.fillFilterValue(uniqueCostCentre);
            await costCentrePage.verifyField(costCentrePage.costCenterFirstRow, uniqueCostCentre, "Cost Center")
            await costCentrePage.verifyField(costCentrePage.costCenterCodeFirstRow, uniqueCostCentre, "Cost Center Code")
            await costCentrePage.clickEnableButton();
            await costCentrePage.verifyDeletedHeading();
            await costCentrePage.clickDeleteYesButton();
            await createEquipmentTypeConfig.verifyToast('Done!', 'Department Enabled successfully');
            await page.waitForTimeout(2000); 
            await costCentrePage.fillFilterValue(uniqueCostCentre);
            await costCentrePage.verifyUserNotPresent(uniqueCostCentre);
        })

        await test.step('After enable check user active', async () => {
            console.log('select active')
            await page.waitForTimeout(2000);
            await costCentrePage.selectActiveInactiveUser('Active');
            await costCentrePage.clickRunReport();
            await page.waitForTimeout(2000);
            await costCentrePage.fillFilterValue(uniqueCostCentre);
            await costCentrePage.verifyField(costCentrePage.costCenterFirstRow, uniqueCostCentre, "Cost Center")
            await costCentrePage.verifyField(costCentrePage.costCenterCodeFirstRow, uniqueCostCentre, "Cost Center Code")
        })

})

})