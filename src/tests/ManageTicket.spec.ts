import { BookingsFilterPage } from 'pages/newbooking/BookingsFilterPage';
import { test, expect } from '../fixtures/authFixture';
import { LeftNavigationBar } from '../pages/navigation/LeftNavigationBar';
import { NewBookingPage } from '../pages/newbooking/NewBookingPage';
import { AddEquipmentPage } from 'pages/equipment/AddEquipmentPage';
import { RecurringTicketsPage } from 'pages/tickets/RecurringTicketsPage';
import { RecurringTicketListPage } from 'pages/tickets/RecurringTicketListPage';
import { ManageTicketListPage } from 'pages/tickets/ManageTicketListPage';
import { CreateManageTickets } from 'pages/tickets/CreateManageTickets';
import { MyNewBookingPage } from 'pages/newbooking/MyNewBookingPage';
import { EquipmentListPage } from 'pages/equipment/EquipmentListPage';
import { ViewAssetPage } from 'pages/equipment/ViewAssetPage';
import { HomePage } from 'pages/HomePage';
import { ManageTicketEditPage } from 'pages/tickets/ManageTicketEditPage';



/**
 * Create Booking
 * --------------------------------
 */
test.describe('Create general ticket', () => {

    // //    User should be able to create booking
    test('User should be able to Create Ticket high this ticket should not show in booking calender ', async ({ page, data, homePage }) => {

        const leftNav = new LeftNavigationBar(page);
        const createManageTicket = new CreateManageTickets(page);
        const newBookingPage = new NewBookingPage(page);
        const addEquipment = new AddEquipmentPage(page);
        const recurringTicketsPage = new RecurringTicketsPage(page);
        const recurringTicketListPage = new RecurringTicketListPage(page);
        const manageTicketListPage = new ManageTicketListPage(page);
        const myNewBookingPage = new MyNewBookingPage(page);
        const equipmentList = new EquipmentListPage(page);
        const assetView = new ViewAssetPage(page);
        const manageTicketEditPage = new ManageTicketEditPage(page)



        // Declare requisitionNumber at test scope so it can be reused in later steps
        //let requisitionNumber: string = ''; 
        let uniqueDescription: string = '';
        let ticketNo: string = '';
        let equipmentID: string = '';
        let nlr: string = '';

        await test.step('Get unique description', async () => {
            uniqueDescription = await addEquipment.getUniqueDescription(); // Generate unique description and store in variable;
        });

        let uniqueName = uniqueDescription

        // Add equipment 
        await test.step('Add Asset', async () => {
            await leftNav.goToAddEquipment();
            await addEquipment.enterEquipmentName(uniqueName);
            //  await addEquipment.selectEquipmentType(data.equipment.equipmentType);
            await addEquipment.selectEquipmentTypeDropdown('Equipment Type', 'Automation_Category');
            //    await recurringTicketsPage.selectTextareaDropdownByLabel('Equipment Type', 'Automation_location_Chhaya');
            await addEquipment.clickClearButtonForLocation();
            await addEquipment.enterCurrentLocation(data.manageTicket.equipmentLocation);
            await addEquipment.enterEquipmentTagNumber(uniqueName);
            await addEquipment.selectHomeLocation(data.manageTicket.equipmentLocation);
            await addEquipment.selectStatus(data.equipment.status);
            await addEquipment.selectRevenueGroup(data.equipment.revenueGroup);

            await page.waitForTimeout(5000);
            // await addEquipment.clickOnAdditionalInfo()
            // await addEquipment.selectNLRListScope(data.requisitionWithoutAutoFulfillment.nlrListDropdown);
            // await page.waitForTimeout(2000); // Wait for 5 seconds to ensure the page is fully loaded
            // await addEquipment.selectNLR(data.requisitionWithoutAutoFulfillment.nlr);
            // await page.waitForTimeout(2000);
            // nlr = await addEquipment.getDropdownValue(addEquipment.NLRDropdown);
            // console.log('NLR value', nlr);
            // await page.waitForTimeout(2000);
            // await addEquipment.verifyDropdownValue(addEquipment.NLRDropdown, nlr);

            // await page.waitForTimeout(5000);
            await addEquipment.clickPurchaseInfoSection();
            await addEquipment.selectNotChargeable(data.equipment.notChargeable);
            await addEquipment.save();
            await createManageTicket.verifyToast('Done!', 'Information has been saved successfully')
            await page.waitForTimeout(5000);
            // await leftNav.clickAssetManagementMenu();
        });

        // ticket create
        await test.step('Create Ticket', async () => {
            // await leftNav.goToAddEquipment();
            await manageTicketListPage.gotoManageTickets();
            await page.waitForTimeout(2000)
            await createManageTicket.clickCreateButton();
            await page.waitForTimeout(3000)

            await createManageTicket.selectAssetDropdown(uniqueName);
            await page.waitForTimeout(2000);
            // await createManageTicket.selectEquipmentDropdown('Automation_location_Chhaya')
            await createManageTicket.selectEquipmentDropdown(data.manageTicket.equipmentLocation)
            await createManageTicket.selectTicketTypeDropdown(data.manageTicket.ticketType)
            await createManageTicket.selectTicketGroupDropdown(data.manageTicket.ticketGroup);
            await createManageTicket.selectPriorityDropdwon(data.manageTicket.priority);
            await createManageTicket.enterDetails(uniqueName)
            // await createManageTicket.selectAssignedDropdwon(data.manageTicket.assignedTo)
              await page.waitForTimeout(1000);
            // await createManageTicket.selectSeverityDropdwon('High')
            await page.waitForTimeout(1000);
            // await createManageTicket.selectCustomuserDropdwon('Aasman, Alex')
            //  Adom, Denise (Denise.Adom@test.com)
            await createManageTicket.clickSaveButton();
            await createManageTicket.verifyToast('Done!', 'Information has been saved successfully')

        });





        await test.step('verify list data is visble ', async () => {
            // await leftNav.goToAddEquipment();
            // await manageTicketListPage.gotoManageTickets();
            await equipmentList.loadTime(
                equipmentList.assetGrid,
                'Ticket Data'
            );
            await recurringTicketsPage.selectDefaultView('Default View')
            // await manageTicketListPage.verifyField(manageTicketListPage.assetFirstRow, "AUTO1782884787308", 'Asset');
            await manageTicketListPage.verifyField(manageTicketListPage.assetFirstRow, uniqueName, 'Asset');
            await manageTicketListPage.verifyField(manageTicketListPage.equipmentLocationFirstRow, data.manageTicket.equipmentLocation, 'Equipment Location')
            await manageTicketListPage.verifyField(manageTicketListPage.statusFirstRow, "Assigned", "Status");
            await manageTicketListPage.verifyField(manageTicketListPage.ticketTypeFirstRow, data.manageTicket.ticketType, "Ticket Type");
            await manageTicketListPage.verifyField(manageTicketListPage.ticketGroupFirstRow, data.manageTicket.ticketGroup, "Ticket Group");
            await manageTicketListPage.scrollToTicketGroupFirstRow();
            // await manageTicketListPage.fillFilterDetailsValue("AUTO1782884787308");
            await manageTicketListPage.fillFilterDetailsValue(uniqueName);
            await manageTicketListPage.verifyField(manageTicketListPage.priorityFirstRow, data.manageTicket.priority, "Priority")
            await manageTicketListPage.verifyField(manageTicketListPage.detailsFirstRow, uniqueName, "Details");
            // await manageTicketListPage.verifyField(manageTicketListPage.detailsFirstRow, "AUTO1782884787308", "Details");
            await manageTicketListPage.verifyField(manageTicketListPage.reportedByFirstRow, data.validUser.usernamewithemail, "Reported By")
            await manageTicketListPage.verifyField(manageTicketListPage.assigneeFirstRow, "Aasman, Alex(Alex.Aasman@test.com)", "Assigned To")
            await manageTicketListPage.verifyField(manageTicketListPage.serverityFirstRow, data.manageTicket.severity, "Severity")
            // await manageTicketListPage.verifyDateTimeNearNow(manageTicketListPage.createDateTimeTicketOnFirstRow, "Created Date & Time")
            // await manageTicketListPage.verifyDateTimeNearNow(manageTicketListPage.reportedDateFirstRow, "Reported Date");
            await manageTicketListPage.verifyDateIsToday(manageTicketListPage.createDateTimeTicketOnFirstRow, "Created Date & Time")
            await manageTicketListPage.scrollToTicketServerityToCustomUserFirstRow();
            await manageTicketListPage.verifyDateIsToday(manageTicketListPage.reportedDateFirstRow, "Reported Date");
            await manageTicketListPage.verifyField(manageTicketListPage.recurringNumberFirstRow, "", "Recurring Number")
            await manageTicketListPage.verifyField(manageTicketListPage.notifyReportedBy, "Yes", "Notify Reported By")
            await manageTicketListPage.verifyField(manageTicketListPage.equipmentTypeFirstRow, data.manageTicket.equipmentType, "Equipment Type")
            await manageTicketListPage.verifyField(manageTicketListPage.customUserFirstRow, "Aasman, Alex (Alex.Aasman@test.com)", "Custom User")
            await manageTicketListPage.verifyTicketNoNotBlank();
            ticketNo = await manageTicketListPage.getTicketNo();
            // Print to console 
            console.log(`Ticket Number: ${ticketNo}`);
            await manageTicketListPage.verifyEquipmentIDNotBlank();
            equipmentID = await manageTicketListPage.getEquipmentID();
            // Print to console 
            console.log(`Equipment ID: ${equipmentID}`);
            await manageTicketListPage.scrollToEquipmentIDToClosureDateFirstRow();
            await manageTicketListPage.verifyField(manageTicketListPage.overDueStatusFirstRow, "", "Over Due Status")
            // await manageTicketListPage.verifyField(manageTicketListPage.totalDurationTimeFirstRow, "", "Total Duration (Time)")
            // await manageTicketListPage.verifyField(manageTicketListPage.closedByFirstRow, data.validUser.usernamewithemail, "Closed By")

        })


        await test.step('Navigate to New Booking', async () => {
            // await leftNav.goToNewBooking();
            await newBookingPage.search.gotoNewBooking()
        });

        await test.step('Select location and equipment type', async () => {
            // await newBookingPage.search.selectLocation(data.booking.location);
            // await newBookingPage.search.selectEquipmentType(data.booking.equipmentType);

            await recurringTicketsPage.selectTextareaDropdownByLabel('Location', 'Automation location test');
            // await newBookingPage.search.selectEquipmentType(data.booking.equipmentType);
            await newBookingPage.search.selectEquipmentType(data.manageTicket.manageTicketEquipmentType)
        });

        await test.step('Check availability', async () => {
            await newBookingPage.search.checkAvailability();
        });

        await test.step('verify this ticket does not show in calender', async () => {
            //  await myNewBookingPage.bookingSearch('AUTO1782884787308');
            await myNewBookingPage.bookingSearch(uniqueName);
            await page.waitForTimeout(5000);
        })


        // verify the history
        await test.step(`verify ticket history on asset page`, async () => {
            await equipmentList.gotoEquipmentList();
            await equipmentList.verifyAssetLoadTime();
            await equipmentList.selectDefaultView('Default View');
            await equipmentList.enterEquipmentNameClear()
            // await equipmentList.enterEquipmentName(filtervalue);
            await equipmentList.enterEquipmentName(uniqueName);
            await equipmentList.clickEplisButton();
            await equipmentList.clickViewIcon();
            await page.waitForTimeout(10000);
            // await addEquipment.clickOnTicketHistoryInfo();
            await assetView.clickOnTicketHistoryInfo();

            await equipmentList.verifyField(assetView.ticketNoTh, "chhaya", "Ticket No");
            await equipmentList.verifyDateIsToday(assetView.createDateTh, "Created Date")
            await equipmentList.verifyField(assetView.statusTh, "", "Status");
            await equipmentList.verifyField(assetView.ticketGroupTh, "", "Ticket Group");
            await equipmentList.verifyField(assetView.assigneeTh, "", "Assignee");
            await equipmentList.verifyField(assetView.closedDateTh, "", "Closed Date");
            await assetView.verifyTicketNoNotBlank();
        })


         await test.step('go to manage ticket page then edit ticket and verify next ticket should be ticket group should not be blank', async () => {

             await manageTicketListPage.gotoManageTickets();
            // Wait 3 minutes
            await page.waitForTimeout(3 * 60 * 1000);
            await recurringTicketsPage.selectDefaultView('Default View')
            await manageTicketListPage.verifyHeadingPage();
            // first sroll ticket group to details - and apply filter
            await manageTicketListPage.scrollToTicketGroupFirstRow();
            await manageTicketListPage.fillFilterDetailsValue(uniqueDescription);
            await page.waitForTimeout(2000);
            await manageTicketListPage.verifyField(manageTicketListPage.detailsFirstRow, uniqueDescription, "Details");



            // Edit form verify after close
            // await manageTicketEditPage.clickEditButton();
            await manageTicketEditPage.clickTimeloadEditButton();
            await page.waitForTimeout(5000);
            // await manageTicketEditPage.waitForFormToLoad(); // optional custom method
            // await manageTicketEditPage.verifyAssetName(uniqueDescription);
            // await manageTicketEditPage.verifyAssetName('AST202620150 ( AUTO1780905964648 )');
            //  const assetText = manageTicketEditPage.getDropdownValue(manageTicketEditPage.assetNameDropdown);
            // // const assetText = await manageTicketEditPage.assetNameDropdown.innerText();
            // console.log(`🔍 asset Dropdown: ${assetText}`);
            // await expect(manageTicketEditPage.assetNameDropdown).toContainText(uniqueDescription);

            const locationValue = await manageTicketEditPage.equipmentLocationDropdown.inputValue();

            console.log(`🔍 Equipment Location: "${locationValue}"`);

            await expect(manageTicketEditPage.equipmentLocationDropdown)
                .toHaveValue(/Automation location test/, { timeout: 60000 });

            await page.waitForTimeout(2000);
            await createManageTicket.selectEquipmentDropdown('ALT1785313545859')

            // const ticketTypeText = await manageTicketEditPage.ticketTypeDropdown.innerText();
            // const ticketTypeText = manageTicketEditPage.getDropdownValue(manageTicketEditPage.ticketTypeDropdown);

            // console.log(`🔍 ticket Type Dropdown: ${ticketTypeText}`);
            // await expect(manageTicketEditPage.ticketTypeDropdown).toContainText('Ticket Type Automation');

            //  const ticketGroupText = await manageTicketEditPage.ticketGroupDropdown.innerText();
            const ticketGroupText = manageTicketEditPage.getDropdownValue(manageTicketEditPage.ticketGroupDropdown);
            console.log(`🔍 ticket group Dropdown: ${ticketGroupText}`);
            await expect(manageTicketEditPage.ticketGroupDropdown).toContainText('automation group');


            // await createManageTicket.selectTicketTypeDropdown(data.manageTicket.ticketType)
            // await createManageTicket.selectTicketGroupDropdown(data.manageTicket.ticketGroup);
            // await createManageTicket.selectPriorityDropdwon(data.manageTicket.priority);

            

            await manageTicketEditPage.clickUpdateButton()
            await recurringTicketsPage.verifyToast('Done!', 'Information has been saved successfully')





            // First Row verify the
            await manageTicketListPage.scrollToTicketGroupFirstRow();
            await manageTicketListPage.fillFilterDetailsValue(uniqueDescription);
            await manageTicketListPage.verifyField(manageTicketListPage.assetFirstRow, uniqueDescription, "Asset");
            await manageTicketListPage.verifyField(manageTicketListPage.equipmentLocationFirstRow, "Automation_location_Chhaya", "Equipment Location")
            await manageTicketListPage.verifyField(manageTicketListPage.statusFirstRow, "Assigned", "Status")
            await manageTicketListPage.verifyField(manageTicketListPage.ticketTypeFirstRow, "Calibration Activity", "Ticket Type")
            await manageTicketListPage.scrollToTicketGroupFirstRow();
            // await manageTicketListPage.verifyField(manageTicketListPage.detailsFirstRow, uniqueDescription);
            await manageTicketListPage.verifyField(manageTicketListPage.detailsFirstRow, uniqueDescription, "Details");
            await manageTicketListPage.fillFilterDetailsValue(uniqueDescription);



        });


    })


    // //Verify that When updated this location of the asset the user group of the ticket should be updated not blank
    // test(`Verify that When updated this location of the asset the user group of the ticket should be updated not blank`, async ({ page, data, homePage }) => {
    //     const leftNav = new LeftNavigationBar(page);
    //     const createManageTicket = new CreateManageTickets(page);
    //     const newBookingPage = new NewBookingPage(page);
    //     const addEquipment = new AddEquipmentPage(page);
    //     const recurringTicketsPage = new RecurringTicketsPage(page);
    //     const recurringTicketListPage = new RecurringTicketListPage(page);
    //     const manageTicketListPage = new ManageTicketListPage(page);
    //     const myNewBookingPage = new MyNewBookingPage(page);
    //     const equipmentList = new EquipmentListPage(page);
    //     const manageTicketEditPage = new ManageTicketEditPage(page)



    //     // Declare requisitionNumber at test scope so it can be reused in later steps
    //     //let requisitionNumber: string = ''; 
    //     let uniqueDescription: string = '';
    //     let ticketNo: string = '';
    //     let equipmentID: string = '';
    //     let nlr: string = '';

    //     await test.step('Get unique description', async () => {
    //         uniqueDescription = await addEquipment.getUniqueDescription(); // Generate unique description and store in variable;
    //     });

    //     let uniqueName = uniqueDescription

    //     // Add equipment 
    //     await test.step('Add Asset', async () => {
    //         await leftNav.goToAddEquipment();
    //         await addEquipment.enterEquipmentName(uniqueName);
    //         //  await addEquipment.selectEquipmentType(data.equipment.equipmentType);
    //         await addEquipment.selectEquipmentTypeDropdown('Equipment Type', 'Automation_Category');
    //         //    await recurringTicketsPage.selectTextareaDropdownByLabel('Equipment Type', 'Automation_location_Chhaya');
    //         await addEquipment.clickClearButtonForLocation();
    //         await addEquipment.enterCurrentLocation(data.manageTicket.equipmentLocation);
    //         await addEquipment.enterEquipmentTagNumber(uniqueName);
    //         await addEquipment.selectHomeLocation(data.manageTicket.equipmentLocation);
    //         await addEquipment.selectStatus(data.equipment.status);
    //         await addEquipment.selectRevenueGroup(data.equipment.revenueGroup);

    //         await page.waitForTimeout(2000);
    //         await addEquipment.clickOnAdditionalInfo()
    //         await addEquipment.selectNLRListScope(data.requisitionWithoutAutoFulfillment.nlrListDropdown);
    //         await page.waitForTimeout(2000); // Wait for 5 seconds to ensure the page is fully loaded
    //         await addEquipment.selectNLR(data.requisitionWithoutAutoFulfillment.nlr);
    //         await page.waitForTimeout(2000);
    //         nlr = await addEquipment.getDropdownValue(addEquipment.NLRDropdown);
    //         console.log('NLR value', nlr);
    //         await page.waitForTimeout(2000);
    //         await addEquipment.verifyDropdownValue(addEquipment.NLRDropdown, nlr);

    //         await page.waitForTimeout(2000);
    //         await addEquipment.clickPurchaseInfoSection();
    //         await addEquipment.selectNotChargeable(data.equipment.notChargeable);
    //         await addEquipment.save();
    //         await createManageTicket.verifyToast('Done!', 'Information has been saved successfully')
    //         await page.waitForTimeout(5000);
    //         // await leftNav.clickAssetManagementMenu();
    //     });

    //     // ticket create
    //     await test.step('Create Ticket', async () => {
    //         // await leftNav.goToAddEquipment();
    //         await manageTicketListPage.gotoManageTickets();
    //         await page.waitForTimeout(2000)
    //         await createManageTicket.clickCreateButton();
    //         await page.waitForTimeout(3000)

    //         await createManageTicket.selectAssetDropdown(uniqueName);
    //         await page.waitForTimeout(2000);
    //         // await createManageTicket.selectEquipmentDropdown('Automation_location_Chhaya')
    //         await createManageTicket.selectEquipmentDropdown(data.manageTicket.equipmentLocation)
    //         await createManageTicket.selectTicketTypeDropdown(data.manageTicket.ticketType)
    //         await createManageTicket.selectTicketGroupDropdown(data.manageTicket.ticketGroup);
    //         await createManageTicket.selectPriorityDropdwon(data.manageTicket.priority);
    //         await createManageTicket.enterDetails(uniqueName)
    //         await createManageTicket.selectAssignedDropdwon(data.manageTicket.assignedTo)
    //         await createManageTicket.selectSeverityDropdwon('High')
    //         await page.waitForTimeout(1000);
    //         await createManageTicket.selectCustomuserDropdwon('Aasman, Alex')
    //         //  Adom, Denise (Denise.Adom@test.com)
    //         await createManageTicket.clickSaveButton();
    //         await createManageTicket.verifyToast('Done!', 'Information has been saved successfully')
    //         await page.waitForTimeout(5000);

    //     });

        
    //     await test.step('go to manage ticket page then edit ticket and verify next ticket should be ticket group should not be blank', async () => {

    //          await manageTicketListPage.gotoManageTickets();
    //         // Wait 3 minutes
    //         // await page.waitForTimeout(3 * 60 * 1000);
    //         await recurringTicketsPage.selectDefaultView('Default View')
    //         await manageTicketListPage.verifyHeadingPage();
    //         // first sroll ticket group to details - and apply filter
    //         await manageTicketListPage.scrollToTicketGroupFirstRow();
    //         await manageTicketListPage.fillFilterDetailsValue(uniqueDescription);
    //         await page.waitForTimeout(2000);
    //         await manageTicketListPage.verifyField(manageTicketListPage.detailsFirstRow, uniqueDescription, "Details");



    //         // Edit form verify after close
    //         await manageTicketEditPage.clickEditButton();
    //         await manageTicketEditPage.verifyModalVisible();
    //         await page.waitForTimeout(5000);
    //         // await manageTicketEditPage.waitForFormToLoad(); // optional custom method
    //         // await manageTicketEditPage.verifyAssetName(uniqueDescription);
    //         // await manageTicketEditPage.verifyAssetName('AST202620150 ( AUTO1780905964648 )');
    //         //  const assetText = manageTicketEditPage.getDropdownValue(manageTicketEditPage.assetNameDropdown);
    //         // // const assetText = await manageTicketEditPage.assetNameDropdown.innerText();
    //         // console.log(`🔍 asset Dropdown: ${assetText}`);
    //         // await expect(manageTicketEditPage.assetNameDropdown).toContainText(uniqueDescription);

    //         const locationValue = await manageTicketEditPage.equipmentLocationDropdown.inputValue();

    //         console.log(`🔍 Equipment Location: "${locationValue}"`);

    //         await expect(manageTicketEditPage.equipmentLocationDropdown)
    //             .toHaveValue(/Automation location test/, { timeout: 60000 });

    //         await page.waitForTimeout(2000);
    //         await createManageTicket.selectEquipmentDropdown('ALT1785313545859')

    //         // const ticketTypeText = await manageTicketEditPage.ticketTypeDropdown.innerText();
    //         // const ticketTypeText = manageTicketEditPage.getDropdownValue(manageTicketEditPage.ticketTypeDropdown);

    //         // console.log(`🔍 ticket Type Dropdown: ${ticketTypeText}`);
    //         // await expect(manageTicketEditPage.ticketTypeDropdown).toContainText('Ticket Type Automation');

    //         //  const ticketGroupText = await manageTicketEditPage.ticketGroupDropdown.innerText();
    //         const ticketGroupText = manageTicketEditPage.getDropdownValue(manageTicketEditPage.ticketGroupDropdown);
    //         console.log(`🔍 ticket group Dropdown: ${ticketGroupText}`);
    //         await expect(manageTicketEditPage.ticketGroupDropdown).toContainText('automation group');


    //         // await createManageTicket.selectTicketTypeDropdown(data.manageTicket.ticketType)
    //         // await createManageTicket.selectTicketGroupDropdown(data.manageTicket.ticketGroup);
    //         // await createManageTicket.selectPriorityDropdwon(data.manageTicket.priority);

            

    //         await manageTicketEditPage.clickUpdateButton()
    //         await recurringTicketsPage.verifyToast('Done!', 'Information has been saved successfully')





    //         // First Row verify the
    //         await manageTicketListPage.scrollToTicketGroupFirstRow();
    //         await manageTicketListPage.fillFilterDetailsValue(uniqueDescription);
    //         await manageTicketListPage.verifyField(manageTicketListPage.assetFirstRow, uniqueDescription, "Asset");
    //         await manageTicketListPage.verifyField(manageTicketListPage.equipmentLocationFirstRow, "Automation_location_Chhaya", "Equipment Location")
    //         await manageTicketListPage.verifyField(manageTicketListPage.statusFirstRow, "Assigned", "Status")
    //         await manageTicketListPage.verifyField(manageTicketListPage.ticketTypeFirstRow, "Calibration Activity", "Ticket Type")
    //         await manageTicketListPage.scrollToTicketGroupFirstRow();
    //         // await manageTicketListPage.verifyField(manageTicketListPage.detailsFirstRow, uniqueDescription);
    //         await manageTicketListPage.verifyField(manageTicketListPage.detailsFirstRow, uniqueDescription, "Details");
    //         await manageTicketListPage.fillFilterDetailsValue(uniqueDescription);



    //     });




    // })


})