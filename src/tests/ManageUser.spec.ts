
import { CreateLocationsPage } from 'pages/administration/locationMaster/CreateLocationsPage';
import { test, expect } from '../fixtures/authFixture';
import { LeftNavigationBar } from '../pages/navigation/LeftNavigationBar';
import { AddEquipmentPage } from 'pages/equipment/AddEquipmentPage';
import { unlink } from 'fs';
import { CreateUserPage } from 'pages/manageUser/CreateUserPage';
import { ManageUserListPage } from 'pages/manageUser/ManageUserListPage';
import { ResetPasswordPage } from 'pages/manageUser/ResetPasswordPage';
import { EmailLogsPage } from 'pages/systemlogs/EmailLogsPage';
import { RecurringTicketsPage } from 'pages/tickets/RecurringTicketsPage';
import { MyNewBookingPage } from 'pages/newbooking/MyNewBookingPage';
import { ManageUserViewPage } from 'pages/manageUser/ManageUserViewPage';
import { ManagerUserEditPage } from 'pages/manageUser/ManageUserEditPage';
import { EquipmentListPage } from 'pages/equipment/EquipmentListPage';



/**
 * Create Booking
 * --------------------------------
 */
test.describe('Create User', () => {

    //  // // // User should be able to create location - Done message
    test('User should be able to create User - Done message', async ({ page, data, homePage }) => {

        const leftNav = new LeftNavigationBar(page);

        const addEquipment = new AddEquipmentPage(page);

        const createUserPage = new CreateUserPage(page);
        const userListPage = new ManageUserListPage(page);
        const resetPasswordPage = new ResetPasswordPage(page);
        const emailLogs = new EmailLogsPage(page);
        const recurringTicketsPage = new RecurringTicketsPage(page);
        const myNewBookingPage = new MyNewBookingPage(page);
        const userViewPage = new ManageUserViewPage(page);
        const userEditPage = new ManagerUserEditPage(page);
        const equipmentList = new EquipmentListPage(page);

        let uniqueName: string = '';
        await test.step('Get unique name', async () => {
            uniqueName = await createUserPage.getUniqueName(); // Generate unique description and store in variable;
        });

        let uniqueEmail: string = '';
        await test.step('Get unique email', async () => {
            uniqueEmail = await createUserPage.getUniqueEmail(); // Generate unique description and store in variable;
        });


        let uniqueContactNo: string = '';
        await test.step('Get unique  uniqueContactNo', async () => {
            uniqueContactNo = await createUserPage.getUniqueContactNo(); // Generate unique description and store in variable;
        });

        // await leftNav.goToAddEquipment();
        // await addEquipment.enterEquipmentName(uniqueName);
        // await createUserPage.goToUSerPage();


        // // // Create User - 
        await test.step('Create User', async () => {

            await leftNav.goToAddEquipment();
            await addEquipment.enterEquipmentName(uniqueName);
            await createUserPage.goToUSerPage();
            await equipmentList.loadTime(
                equipmentList.assetGrid,
                'user grid'
            );
            await createUserPage.clickCreateButton();
            await createUserPage.verifyModelTille();
            await page.waitForTimeout(3000);
            await createUserPage.enterFullName(uniqueName);
            await createUserPage.enterEmail(uniqueEmail);
            await createUserPage.enterContactNo(uniqueContactNo);
            await createUserPage.selectReportingManager(data.manageUser.reportingManager)
            await createUserPage.selectRole(data.manageUser.role)
            await createUserPage.selectDefaultLocation(data.manageUser.defaultLocation);
            await createUserPage.enterSingleSignOnUser(data.validUser.user)
            await createUserPage.selectCostCenter(data.manageUser.costCentre)
            await createUserPage.selectLangauge(data.manageUser.language);
            await createUserPage.selectDefaultScreen(data.manageUser.defualtScreen)
            await createUserPage.selectLocation(data.manageUser.addLocation)
            await createUserPage.setTrackUserLocationToggelButton(true);
            await createUserPage.selectTimeZone(data.manageUser.timeZone);
            await createUserPage.selectCurrency(data.manageUser.currency);
            await createUserPage.save();
            await createUserPage.verifyToast('Done!', 'Information has been saved successfully');
              

            await recurringTicketsPage.selectDefaultView(data.manageUser.defaultView)


        })

        // verify grid
        await test.step('user verify in grid', async () => {
             

            await userListPage.filterFullNameNameFilterInput(uniqueName);
            await userListPage.verifyField(userListPage.fullNameFirstRow, uniqueName)
            await userListPage.verifyField(userListPage.emailAddressFirstRow, uniqueEmail)
            await userListPage.verifyField(userListPage.contactNumberFirstRow, uniqueContactNo)

            // 
            // await userListPage.filterFullNameNameFilterInput('User1781686720018');
            // await userListPage.verifyField(userListPage.fullNameFirstRow, 'User1781686720018')
            // await userListPage.verifyField(userListPage.emailAddressFirstRow, 'user1781686720020@test.com')
            // await userListPage.verifyField(userListPage.contactNumberFirstRow, '6264823781')
            // 
            await userListPage.verifyField(userListPage.reportingManagerFirstRow, data.manageUser.reportingManager)
            // Aasman, Alex (Alex.Aasman@test.com)
            await userListPage.verifyField(userListPage.roleFirstRow, data.manageUser.role)
            await userListPage.verifyField(userListPage.defaultLocationFirstRow, data.manageUser.defaultLocation)
            await userListPage.scrollToDefaultLocations()
            await userListPage.verifyField(userListPage.costCenterFirstRow, data.manageUser.costCentre)
            await userListPage.verifyField(userListPage.singleSignOnUsernameFirstRow, data.validUser.user)
            await userListPage.verifyField(userListPage.languageFirstRow, data.manageUser.language)
            await userListPage.verifyField(userListPage.defaultScreenFirstRow, data.manageUser.defualtScreen)
            await userListPage.scrollToDefaultScreen()
            await userListPage.verifyField(userListPage.locationsFirstRow, data.manageUser.addLocation)
            await userListPage.verifyCreatedDate();
            await userListPage.verifyField(userListPage.trackUserLocationFirstRow, "Yes")
            await userListPage.verifyField(userListPage.timeZoneFirstRow, data.manageUser.timeZone)
            await userListPage.scrollToTimeZone()
            await userListPage.verifyField(userListPage.createdByFirstRow, data.validUser.user)
            await userListPage.verifyField(userListPage.modifiedDateFirstRow, "");
            // await userListPage.verifyModifiedDate();
            await userListPage.verifyField(userListPage.lastAccessOnFirstRow, "");
            await userListPage.verifyField(userListPage.modifiedByFirstRow, "");
            await userListPage.verifyField(userListPage.currencyFirstRow, data.manageUser.currency)


        })


        // verify view page
        await test.step('verify  view page', async () => {
            await recurringTicketsPage.selectDefaultView('Default View')
            await userListPage.filterFullNameNameFilterInput(uniqueName);
            await userListPage.verifyField(userListPage.fullNameFirstRow, uniqueName)
            await userListPage.verifyField(userListPage.emailAddressFirstRow, uniqueEmail)
            await userListPage.verifyField(userListPage.contactNumberFirstRow, uniqueContactNo)

            // // 
            // await recurringTicketsPage.selectDefaultView('Default View')
            // await userListPage.filterFullNameNameFilterInput('User1781686720018');
            // await userListPage.verifyField(userListPage.fullNameFirstRow, 'User1781686720018')
            // await userListPage.verifyField(userListPage.emailAddressFirstRow, 'user1781686720020@test.com')
            // await userListPage.verifyField(userListPage.contactNumberFirstRow, '6264823781')
            // // 
            await userViewPage.clickView();
            await page.waitForTimeout(3000);
            // await userViewPage.verifyModalTitle();
            await userViewPage.verifyField(userViewPage.fullNameValue, uniqueName)
            await userViewPage.verifyField(userListPage.emailAddressFirstRow, uniqueEmail)
            await userViewPage.verifyField(userViewPage.contactNumberValue, uniqueContactNo)
            await userViewPage.verifyField(userViewPage.reportingManagerValue, data.manageUser.viewReportingManager)
            // Aasman, Alex (Alex.Aasman@test.com)
            await userViewPage.verifyField(userViewPage.roleValue, data.manageUser.role)
            await userViewPage.verifyField(userViewPage.defaultLocationValue, data.manageUser.defaultLocation)
            await userViewPage.verifyField(userViewPage.costCenterValue, data.manageUser.costCentre)
            await userViewPage.verifyField(userViewPage.singleSignOnUserNameValue, data.validUser.user)
            await userViewPage.verifyField(userViewPage.languageValue, data.manageUser.language)
            await userViewPage.verifyField(userViewPage.defualtScreenValue, data.manageUser.defualtScreen)
            await userViewPage.verifyField(userViewPage.locationsValue, data.manageUser.defaultLocation)
            await userViewPage.verifyCreatedDate();
            await userViewPage.verifyField(userViewPage.trackUserLocationValue, "Yes")
            await userViewPage.verifyField(userViewPage.timeZoneValue, data.manageUser.timeZone);
            await userViewPage.verifyField(userViewPage.createdByValue, data.validUser.user)
            await userViewPage.verifyField(userViewPage.modifiedDateValue, "");
            // await userListPage.verifyModifiedDate();
            await userViewPage.verifyField(userViewPage.lastAccessOnValue, "");
            await userViewPage.verifyField(userViewPage.currencyValue, data.manageUser.currency)
            await userViewPage.verifyField(userViewPage.modifiedByValue, "");
            await userViewPage.clickCancelButton();
        })

        //  verify edit form click on clance
        await test.step('verify edit form click on clance', async () => {
            await recurringTicketsPage.selectDefaultView('Default View');

            await userListPage.filterFullNameNameFilterInput(uniqueName);
            await userListPage.verifyField(userListPage.fullNameFirstRow, uniqueName)

            // await userListPage.filterFullNameNameFilterInput('User1781854774638');
            // await userListPage.verifyField(userListPage.fullNameFirstRow, 'User1781854774638')

            // 👉 CLICK EDIT (not view)
            await userListPage.clickEditButton();
            await userListPage.verifyUpdateModelTille();
            await userEditPage.logAndVerify(userEditPage.fullNameInput, uniqueName);
            await userEditPage.logAndVerify(userEditPage.emailAddressInput, uniqueEmail);
            await userEditPage.logAndVerify(userEditPage.contactNumberInput, uniqueContactNo);

            // await userEditPage.logAndVerify(userEditPage.fullNameInput, 'User1781854774638');
            // await userEditPage.logAndVerify(userEditPage.emailAddressInput, 'user1781854774639@test.com');
            // await userEditPage.logAndVerify(userEditPage.contactNumberInput, '7287925605');
            await userEditPage.verifyreportingManagerDropdown(data.manageUser.updateReportingManager);
            const roletext = await userEditPage.roleDropdown.innerText();
            console.log(`🔍 Role Dropdown: ${roletext}`);
            await expect(userEditPage.roleDropdown).toContainText(data.manageUser.role);
            // await expect(userEditPage.defaultLocationDropdwon).toContainText('Automation_location_Chhaya');
            // await userEditPage.verifyDefaultLocationDropdown('Automation_location_Chhaya')

            const costCentreText = await userEditPage.costCenterDropdown.innerText();
            console.log(`🔍 costCentre Dropdown: ${costCentreText}`);
            await expect(userEditPage.costCenterDropdown).toContainText(data.manageUser.costCentre);
            await userEditPage.logAndVerify(userEditPage.singleSignOnUserName, data.validUser.user)

            const languageText = await userEditPage.languageDropdown.innerText();
            console.log(`🔍 language Dropdown: ${languageText}`);
            await expect(userEditPage.languageDropdown).toContainText(data.manageUser.language);
           
            const defaultScreenText = await userEditPage.defualtScreenDropdown.innerText();
            console.log(`🔍 default Screen Dropdown: ${defaultScreenText}`);
            await expect(userEditPage.defualtScreenDropdown).toContainText(data.manageUser.defualtScreen);
            //  await expect(userEditPage.locationDropdown).toContainText('Automation_location_Chhaya');
            await userEditPage.verifTrackUserLocationToggelButton('Yes');

            // custom dropdowns
            const timeZoneText = await userEditPage.timeZoneDropdwon.innerText();
            console.log(`🔍 timezone Dropdown: ${timeZoneText}`);
            await expect(userEditPage.timeZoneDropdwon).toContainText(data.manageUser.timeZone);
            const currencyText = await userEditPage.currencyDropdown.innerText();
            console.log(`🔍 currency Dropdown: ${currencyText}`);
            await expect(userEditPage.currencyDropdown).toContainText(data.manageUser.currency);
            await userListPage.clickCancelButton()

        });


        // update value  all exit and save it after verify grid data
        await test.step(' update value  all exit and save it after verify grid data', async () => {

            let updateUniqueName: string = '';
            await test.step('Get unique name', async () => {
                updateUniqueName = await createUserPage.getUpdateUniqueName(); // Generate unique description and store in variable;
            });

            let updateUniqueEmail: string = '';
            await test.step('Get unique email', async () => {
                updateUniqueEmail = await createUserPage.getUpdateUniqueEmail(); // Generate unique description and store in variable;
            });


            let updateUniqueContactNo: string = '';
            await test.step('Get unique  uniqueContactNo', async () => {
                updateUniqueContactNo = await createUserPage.getUpdateUniqueContactNo(); // Generate unique description and store in variable;
            });
            await recurringTicketsPage.selectDefaultView('Default View');

            await userListPage.filterFullNameNameFilterInput(uniqueName);
            await userListPage.verifyField(userListPage.fullNameFirstRow, uniqueName)

            // await userListPage.filterFullNameNameFilterInput('User1781854774638');
            // await userListPage.verifyField(userListPage.fullNameFirstRow, 'User1781854774638')

            // 👉 CLICK EDIT (not view)
            await userListPage.clickEditButton();
            await userListPage.verifyUpdateModelTille();



            await page.waitForTimeout(3000);
            await createUserPage.updateFullName(updateUniqueName);
            await createUserPage.updateEmailName(updateUniqueEmail);
            await createUserPage.updateContactNumber(updateUniqueContactNo);
            await createUserPage.selectReportingManager(data.manageUser.reportingManager)
            await createUserPage.selectRole(data.manageUser.role)
            await createUserPage.selectDefaultLocation(data.manageUser.defaultLocation);
            await createUserPage.enterSingleSignOnUser(data.validUser.user)
            await createUserPage.selectCostCenter(data.manageUser.costCentre)
            await createUserPage.selectLangauge(data.manageUser.language);
            await createUserPage.selectDefaultScreen(data.manageUser.defualtScreen)
            await createUserPage.selectUpdateLocation(data.manageUser.updateLocation)
            await createUserPage.setTrackUserLocationToggelButton(true);
            await createUserPage.selectTimeZone(data.manageUser.timeZone);
            await createUserPage.selectCurrency(data.manageUser.currency);
            await userEditPage.update();
            await createUserPage.verifyToast('Done!', 'Information has been saved successfully');



            //  verify update data in grid
            await recurringTicketsPage.selectDefaultView('Default View');
            await userListPage.filterFullNameNameFilterInput(updateUniqueName);
            await userListPage.verifyField(userListPage.fullNameFirstRow, updateUniqueName)
            await userListPage.verifyField(userListPage.emailAddressFirstRow, updateUniqueEmail)
            await userListPage.verifyField(userListPage.contactNumberFirstRow, updateUniqueContactNo)

            // 
            // await userListPage.filterFullNameNameFilterInput('User1781686720018');
            // await userListPage.verifyField(userListPage.fullNameFirstRow, 'User1781686720018')
            // await userListPage.verifyField(userListPage.emailAddressFirstRow, 'user1781686720020@test.com')
            // await userListPage.verifyField(userListPage.contactNumberFirstRow, '6264823781')
            // 
            await userListPage.verifyField(userListPage.reportingManagerFirstRow, data.manageUser.reportingManager)
            // Aasman, Alex (Alex.Aasman@test.com)
            await userListPage.verifyField(userListPage.roleFirstRow, data.manageUser.role)
            await userListPage.verifyField(userListPage.defaultLocationFirstRow, data.manageUser.defaultLocation)
            await userListPage.scrollToDefaultLocations()
            await userListPage.verifyField(userListPage.costCenterFirstRow, data.manageUser.costCentre)
            await userListPage.verifyField(userListPage.singleSignOnUsernameFirstRow, data.validUser.user)
            await userListPage.verifyField(userListPage.languageFirstRow, data.manageUser.language)
            await userListPage.verifyField(userListPage.defaultScreenFirstRow, data.manageUser.defualtScreen)
            await userListPage.scrollToDefaultScreen()
            await userListPage.verifyField(userListPage.locationsFirstRow, data.manageUser.gridLocation)
            await userListPage.verifyCreatedDate();
            await userListPage.verifyField(userListPage.trackUserLocationFirstRow, "Yes")
            await userListPage.verifyField(userListPage.timeZoneFirstRow, data.manageUser.timeZone)
            await userListPage.scrollToTimeZone()
            await userListPage.verifyField(userListPage.createdByFirstRow, data.validUser.user)
            await userListPage.verifyField(userListPage.modifiedDateFirstRow, "");
            await userListPage.verifyModifiedDate();
            await userListPage.verifyField(userListPage.lastAccessOnFirstRow, "");
            await userListPage.verifyField(userListPage.modifiedByFirstRow, data.validUser.user);
            await userListPage.verifyField(userListPage.currencyFirstRow, data.manageUser.currency)


        });

    })

    
    // // deactivate user-this will appear in inactive user list
    // // Make the user active again -this will disappear from inactive list and start appearing on active user list
    test('deactivate user-this will appear in inactive user list', async ({ page, data, homePage }) => {
        const leftNav = new LeftNavigationBar(page);

        const addEquipment = new AddEquipmentPage(page);

        const createUserPage = new CreateUserPage(page);
        const userListPage = new ManageUserListPage(page);
        const resetPasswordPage = new ResetPasswordPage(page);
        const emailLogs = new EmailLogsPage(page);
        const recurringTicketsPage = new RecurringTicketsPage(page);
        const myNewBookingPage = new MyNewBookingPage(page);
        const userViewPage = new ManageUserViewPage(page);
        const userEditPage = new ManagerUserEditPage(page);

        let uniqueName: string = '';
        await test.step('Get unique name', async () => {
            uniqueName = await createUserPage.getUniqueName(); // Generate unique description and store in variable;
        });

        let uniqueEmail: string = '';
        await test.step('Get unique email', async () => {
            uniqueEmail = await createUserPage.getUniqueEmail(); // Generate unique description and store in variable;
        });


        let uniqueContactNo: string = '';
        await test.step('Get unique  uniqueContactNo', async () => {
            uniqueContactNo = await createUserPage.getUniqueContactNo(); // Generate unique description and store in variable;
        });

        // await leftNav.goToAddEquipment();
        // await addEquipment.enterEquipmentName(uniqueName);
        // await createUserPage.goToUSerPage();


        // // // Create User - 
        await test.step('Create User', async () => {

            await leftNav.goToAddEquipment();
            await addEquipment.enterEquipmentName(uniqueName);
            await createUserPage.goToUSerPage();
            await createUserPage.clickCreateButton();
            await createUserPage.verifyModelTille();
            await page.waitForTimeout(3000);
            await createUserPage.enterFullName(uniqueName);
            await createUserPage.enterEmail(uniqueEmail);
            await createUserPage.enterContactNo(uniqueContactNo);
            await createUserPage.selectReportingManager(data.manageUser.reportingManager)
            await createUserPage.selectRole(data.manageUser.role)
            await createUserPage.selectDefaultLocation(data.manageUser.defaultLocation);
            await createUserPage.enterSingleSignOnUser(data.validUser.user)
            await createUserPage.selectCostCenter(data.manageUser.costCentre)
            await createUserPage.selectLangauge(data.manageUser.language);
            await createUserPage.selectDefaultScreen(data.manageUser.defualtScreen)
            await createUserPage.selectLocation(data.manageUser.addLocation)
            await createUserPage.setTrackUserLocationToggelButton(true);
            await createUserPage.selectTimeZone(data.manageUser.timeZone);
            await createUserPage.selectCurrency(data.manageUser.currency);
            await createUserPage.save();
            await createUserPage.verifyToast('Done!', 'Information has been saved successfully');

            await recurringTicketsPage.selectDefaultView(data.manageUser.defaultView)


        })

        // verify  grid
        await test.step('user verify in grid', async () => {

            await userListPage.filterFullNameNameFilterInput(uniqueName);
            await userListPage.verifyField(userListPage.fullNameFirstRow, uniqueName)
            await userListPage.verifyField(userListPage.emailAddressFirstRow, uniqueEmail)
            await userListPage.verifyField(userListPage.contactNumberFirstRow, uniqueContactNo)

    
            // await userListPage.verifyField(userListPage.reportingManagerFirstRow, data.manageUser.reportingManager)
            // await userListPage.verifyField(userListPage.roleFirstRow, data.manageUser.role)
            // await userListPage.verifyField(userListPage.defaultLocationFirstRow, data.manageUser.defaultLocation)
            // await userListPage.scrollToDefaultLocations()
            // await userListPage.verifyField(userListPage.costCenterFirstRow, data.manageUser.costCentre)
            // await userListPage.verifyField(userListPage.singleSignOnUsernameFirstRow, data.validUser.user)
            // await userListPage.verifyField(userListPage.languageFirstRow, data.manageUser.language)
            // await userListPage.verifyField(userListPage.defaultScreenFirstRow, data.manageUser.defualtScreen)
            // await userListPage.scrollToDefaultScreen()
            // await userListPage.verifyField(userListPage.locationsFirstRow, data.manageUser.addLocation)
            // await userListPage.verifyCreatedDate();
            // await userListPage.verifyField(userListPage.trackUserLocationFirstRow, "Yes")
            // await userListPage.verifyField(userListPage.timeZoneFirstRow, data.manageUser.timeZone)
            // await userListPage.scrollToTimeZone()
            // await userListPage.verifyField(userListPage.createdByFirstRow, data.validUser.user)
            // await userListPage.verifyField(userListPage.modifiedDateFirstRow, "");
            // // await userListPage.verifyModifiedDate();
            // await userListPage.verifyField(userListPage.lastAccessOnFirstRow, "");
            // await userListPage.verifyField(userListPage.modifiedByFirstRow, "");
            // await userListPage.verifyField(userListPage.currencyFirstRow, data.manageUser.currency)

            // await recurringTicketsPage.selectDefaultView('Default View');

            // await userListPage.filterFullNameNameFilterInput(uniqueName);
            // await userListPage.verifyField(userListPage.fullNameFirstRow, uniqueName)


            // 👉 CLICK EDIT (not view)
            await userListPage.clickDelete();
            await userListPage.verifyDeletedHeading();
            await userListPage.clickDeleteYesButton();
            await createUserPage.verifyToast('Done!', 'Data deleted successfully');
            await userListPage.filterFullNameNameFilterInput(uniqueName);
            await userListPage.verifyUserNotPresent(uniqueName);
            await userListPage.selectActiveInactiveUser('Active');
            await userListPage.clickRunReport();
            await userListPage.filterFullNameNameFilterInput(uniqueName);
            await userListPage.verifyUserNotPresent(uniqueName);

        })
     
        await test.step('check deactive list', async () => {
            // check deactive list 
            console.log('select inactive check user exist in inactive list after user actiive check user is not present in inactive list')
            await userListPage.selectActiveInactiveUser('Inactive');
            await userListPage.clickRunReport();
            await userListPage.filterFullNameNameFilterInput(uniqueName);
            await userListPage.verifyField(userListPage.fullNameFirstRow, uniqueName)
            await userListPage.verifyField(userListPage.emailAddressFirstRow, uniqueEmail)
            await userListPage.clickEnableButton();
            await userListPage.verifyDeletedHeading();
            await userListPage.clickDeleteYesButton();
            await createUserPage.verifyToast('Done!', 'User Enabled successfully');
            await userListPage.filterFullNameNameFilterInput(uniqueName);
            await userListPage.verifyUserNotPresent(uniqueName);
        })

        await test.step('After enable check user active', async () => {
            console.log('select active')
            await userListPage.selectActiveInactiveUser('Active');
            await userListPage.clickRunReport();
            await userListPage.filterFullNameNameFilterInput(uniqueName);
            await userListPage.verifyField(userListPage.fullNameFirstRow, uniqueName)
            await userListPage.verifyField(userListPage.emailAddressFirstRow, uniqueEmail)
        })


    })




    // Validate error if email id already exists
    test(' Validate error if email id already exists', async ({ page, data, homePage }) => {

        const leftNav = new LeftNavigationBar(page);

        const addEquipment = new AddEquipmentPage(page);
        const createUserPage = new CreateUserPage(page);
        const userListPage = new ManageUserListPage(page);
        const resetPasswordPage = new ResetPasswordPage(page);
        const emailLogs = new EmailLogsPage(page);
        const recurringTicketsPage = new RecurringTicketsPage(page);

        let uniqueName: string = '';

        await test.step('Get unique name', async () => {
            uniqueName = await createUserPage.getUniqueName(); // Generate unique description and store in variable;
        });

        let uniqueEmail: string = '';

        await test.step('Get unique email', async () => {
            uniqueEmail = await createUserPage.getUniqueEmail(); // Generate unique description and store in variable;
        });


        let uniqueContactNo: string = '';

        await test.step('Get unique  uniqueContactNo', async () => {
            uniqueContactNo = await createUserPage.getUniqueContactNo(); // Generate unique description and store in variable;
        });


        // // User add - 
        await test.step('Add User already exists.', async () => {

            await leftNav.goToAddEquipment();
            // await addEquipment.enterEquipmentName(uniqueName);
            await createUserPage.goToUSerPage();
            await createUserPage.clickCreateButton();
            await createUserPage.verifyModelTille();
            await createUserPage.enterFullName(data.validUser.user);
            await createUserPage.enterEmail(data.validUser.username);
            await createUserPage.enterContactNo(uniqueContactNo);
            await createUserPage.selectReportingManager(data.manageUser.reportingManager)
            await createUserPage.selectRole(data.manageUser.role)
            await createUserPage.selectCostCenter(data.manageUser.costCentre)
            await createUserPage.save();
            await createUserPage.verifyErrorToast('User already exists.');

            // await recurringTicketsPage.selectDefaultView('Default View')
            // await userListPage.filterEmailFilterInput(data.validUser.username)
            // await userListPage.verifyField(userListPage.fullNameFirstRow, data.validUser.user)
            // await userListPage.verifyField(userListPage.emailAddressFirstRow, data.validUser.username)
        })




    })




    // // //   Reset Password-  message
    // test('Reset Password-  message and email ', async ({ page, data, homePage }) => {

    //     const leftNav = new LeftNavigationBar(page);

    //     const addEquipment = new AddEquipmentPage(page);

    //     const createUserPage = new CreateUserPage(page);
    //     const userListPage = new ManageUserListPage(page);
    //     const resetPasswordPage = new ResetPasswordPage(page);
    //     const emailLogs = new EmailLogsPage(page);
    //     const recurringTicketsPage = new RecurringTicketsPage(page);

    //     let uniqueName: string = '';

    //     await test.step('Get unique name', async () => {
    //         uniqueName = await createUserPage.getUniqueName(); // Generate unique description and store in variable;
    //     });

    //     let uniqueEmail: string = '';

    //     await test.step('Get unique email', async () => {
    //         uniqueEmail = await createUserPage.getUniqueEmail(); // Generate unique description and store in variable;
    //     });


    //     let uniqueContactNo: string = '';

    //     await test.step('Get unique  uniqueContactNo', async () => {
    //         uniqueContactNo = await createUserPage.getUniqueContactNo(); // Generate unique description and store in variable;
    //     });


    //     // // location add - 
    //     await test.step('Add User', async () => {

    //         await leftNav.goToAddEquipment();
    //         await addEquipment.enterEquipmentName(uniqueName);
    //         await createUserPage.goToUSerPage();
    //         await createUserPage.clickCreateButton();
    //         await createUserPage.verifyModelTille();
    //          await page.waitForTimeout(3000);
    //         await createUserPage.enterFullName(uniqueName);
    //         await createUserPage.enterEmail(uniqueEmail);
    //         await createUserPage.enterContactNo(uniqueContactNo);
    //         await createUserPage.selectReportingManager(data.manageUser.reportingManager)
    //         await createUserPage.selectRole(data.manageUser.role)
    //         await createUserPage.selectCostCenter(data.manageUser.costCentre)
    //         await createUserPage.save();
    //         await createUserPage.verifyToast('Done!', 'Information has been saved successfully');


    //         // verify vgrid - and select particular user clcik on reset button 
    //         await recurringTicketsPage.selectDefaultView('Default View')
    //         await userListPage.filterFullNameNameFilterInput(uniqueName);
    //         await userListPage.filterContactFilterInput(uniqueContactNo);
    //         await userListPage.checkToastMessage();
    //         await userListPage.verifyField(userListPage.fullNameFirstRow, uniqueName)
    //         await userListPage.verifyField(userListPage.emailAddressFirstRow, uniqueEmail)

    //         // await userListPage.filterFullNameNameFilterInput('User1781518205730');
    //         // await userListPage.verifyField(userListPage.fullNameFirstRow, 'User1781518205730')
    //         // await userListPage.verifyField(userListPage.emailAddressFirstRow, 'user1781518205732@test.com')

    //         await userListPage.clickEllipsis();
    //         await userListPage.clickResetPassword();
    //         await resetPasswordPage.verifyModelTitle();
    //         await resetPasswordPage.checkManaullyPassword();
    //         await resetPasswordPage.fillPassword(data.validUser.password);
    //         await resetPasswordPage.clickUpdate()
    //         await createUserPage.verifyToast('Done!', 'Information has been saved successfully');

    //         //verify the email 
    //         await emailLogs.gotoemail();
    //         await emailLogs.enterEmailSubject(data.manageUser.resetPasswordEmailSubject);
    //         await emailLogs.verifyEmailSubject(data.manageUser.resetPasswordEmailSubject);
    //         // await emailLogs.enterEmailTo('user1781518205732@test.com');
    //         // await emailLogs.verifyEmailTo('user1781518205732@test.com');
    //         await emailLogs.enterEmailTo(uniqueEmail);
    //         await emailLogs.verifyEmailTo(uniqueEmail);
    //         await emailLogs.validatedeliveredDate();
    //         await emailLogs.validateRecordCreationDate();
    //         await emailLogs.scrollToEmailToFilterInput();
    //         await emailLogs.verifyEmailCCFilter(';');

    //     })
    // })

})