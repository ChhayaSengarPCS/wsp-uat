
import { CreateLocationsPage } from 'pages/administration/locationMaster/CreateLocationsPage';
import { test, expect } from '../fixtures/authFixture';
import { LeftNavigationBar } from '../pages/navigation/LeftNavigationBar';
import { AddEquipmentPage } from 'pages/equipment/AddEquipmentPage';
import { unlink } from 'fs';
import { CreateUserPage } from 'pages/manageUser/CreateUserPage';
import { UserGroupPage } from 'pages/tickets/UserGroupPage';




/**
 * Create Booking
 * --------------------------------
 */
test.describe('Create User Group', () => {

  // // // User should be able to create location - Done message
  test('User should be able to create User - Done message', async ({ page, data, homePage }) => {

    const leftNav = new LeftNavigationBar(page);

    const addEquipment = new AddEquipmentPage(page);

    const createUserGroupPage = new UserGroupPage(page);


    let uniqueName: string = '';
    await test.step('Get unique name', async () => {
      uniqueName = await createUserGroupPage.getUniqueName(); // Generate unique description and store in variable;
    });

    await test.step('Create User', async () => {

      await leftNav.goToAddEquipment();
      await addEquipment.enterEquipmentName(uniqueName);
      await createUserGroupPage.gotoUserGroupPage();

      await createUserGroupPage.clickCreateButton();
      await page.waitForTimeout(3000);
      await createUserGroupPage.verifyModelTille();
      await page.waitForTimeout(3000);
      await createUserGroupPage.fillUserGroupName(uniqueName);
      await page.waitForTimeout(3000);
      await createUserGroupPage.selectGroupUserDropdown('Alex.Aasman@test.com');
      await page.waitForTimeout(2000);
      const usergroupHeadText = await createUserGroupPage.userGroupHeadDropdown.innerText();
      console.log(`🔍 user group head Dropdown: ${usergroupHeadText}`);
      await expect(createUserGroupPage.userGroupHeadDropdown).toContainText('');
    
      await page.waitForTimeout(5000);
      await createUserGroupPage.selectUserGroupHeadDropdown('Aasman, Alex');
      await page.waitForTimeout(2000);
      const usergroupHeadSeletedValue = await createUserGroupPage.userGroupHeadDropdown.innerText();
      console.log(`🔍 user group head Dropdown: ${usergroupHeadSeletedValue}`);
      await expect(createUserGroupPage.userGroupHeadDropdown).toContainText('Aasman, Alex (Alex.Aasman@test.com)');
    
      await page.waitForTimeout(2000);
      await createUserGroupPage.selectUserGroupTypeDropdown('Both Ticket & Activity');
      await createUserGroupPage.clickSaveButton();
      await createUserGroupPage.verifyToast('Done!', 'Information has been saved successfully')
      await page.waitForTimeout(5000);


      await createUserGroupPage.filterFullGroupNameFilterInput(uniqueName);

      await createUserGroupPage.verifyField(createUserGroupPage.groupNameFirstRow, uniqueName, 'Group Name');
      await createUserGroupPage.verifyField(createUserGroupPage.groupUserFirstRow, "Aasman, Alex", 'Group User')
      await createUserGroupPage.verifyField(createUserGroupPage.userGroupHeadFirstRow, "Aasman, Alex (Alex.Aasman@test.com)", "User Group Head");
      await createUserGroupPage.verifyField(createUserGroupPage.usergroupTypeFirstRow, "Ticket, Activity", 'user Group Type');
      await createUserGroupPage.verifyDateIsToday(createUserGroupPage.createdDateFirstRow,  "Created Date");
      await createUserGroupPage.verifyField(createUserGroupPage.createdByFirstRow, "chhaya", 'Created By ');





    })

    //TEXT CASE - HOW MUCH TAKE TIME USER GORUP HEAD DROPDOWN VALUE TO BE SELECTED
    await test.step('Verify User Group Head Dropdown Value', async () => {
    await createUserGroupPage.clickCreateButton();
      await page.waitForTimeout(3000);
      await createUserGroupPage.verifyModelTille();
      await page.waitForTimeout(3000);
      await createUserGroupPage.selectTakeTImeUserGroupHeadDropdown('Aasman, Alex');
      await page.waitForTimeout(2000);
      const usergroupHeadSeletedValue = await createUserGroupPage.userGroupHeadDropdown.innerText();
      console.log(`🔍 user group head Dropdown: ${usergroupHeadSeletedValue}`);
      await expect(createUserGroupPage.userGroupHeadDropdown).toContainText('Aasman, Alex (Alex.Aasman@test.com)');
    })


  })
})