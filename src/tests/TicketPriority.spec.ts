// import {test, expect} from '@playwright/test'
// import { AddEquipmentPage } from 'pages/equipment/AddEquipmentPage';
// import { LeftNavigationBar } from 'pages/navigation/LeftNavigationBar'
// import { TicketPriority } from 'pages/tickets/TicketPriorityPage';

// //create 
// test.describe('create priority setting', () => {
    
//     test('user should be able to set the setting of the priority', async({ page, data, homePage }) => {
     
//         const leftNav = new LeftNavigationBar(page);
//         const addEquipment = new AddEquipmentPage(page);
//         const prioritySet = new TicketPriority(page);

//         let uniqueDescription: string = '';

//         await test.step('Get unique description', async () => {
//              uniqueDescription = await addEquipment.getUniqueDescription(); // Generate unique description and store in variable;
//            });

       

//         // add priority 
//          await test.step('Update priority settings', async () => {
//              await leftNav.goToAddEquipment();
//             await addEquipment.enterEquipmentName(uniqueDescription);
//             await prioritySet.gotoPriority();
//             await prioritySet.applyFilter('Low');
//             await prioritySet.clickOnEditIcon();
//             await prioritySet.verifyTheUpdateHeading();
//              await page.waitForTimeout(2000)
//             await prioritySet.selectAllAssetCategoriesIcon();
//             await page.waitForTimeout(2000)
//             await prioritySet.selectAllAssetLocationsIcon();
//              await page.waitForTimeout(2000)
//             await prioritySet.selectAllTicketTypeTcon();
//              await page.waitForTimeout(2000)
//             await prioritySet.clickOnCancelButton();

//         })

//     } ) 
// })