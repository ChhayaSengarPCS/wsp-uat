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
import { RecurringTicketsPage } from 'pages/tickets/RecurringTicketsPage';
import { MyNewBookingPage } from 'pages/newbooking/MyNewBookingPage';
import { RecurringTicketListPage } from 'pages/tickets/RecurringTicketListPage';
import { ManageTicketListPage } from 'pages/tickets/ManageTicketListPage';
import { ManageTicketEditPage } from 'pages/tickets/ManageTicketEditPage';



/**
 * Create Booking
 * --------------------------------
 */
test.describe('Create Recurring Ticket', () => {

    test('User should be able to create Recurring Ticket', async ({ page, data, homePage }) => {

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
        const recurringTicketsPage = new RecurringTicketsPage(page);
        const recurringTicketListPage = new RecurringTicketListPage(page);
        const availabilityCalendarPage = new MyNewBookingPage(page);
        const manageTicketListPage = new ManageTicketListPage(page);
        const manageTicketEditPage = new ManageTicketEditPage(page);
        const myNewBookingPage = new MyNewBookingPage(page);


        let uniqueDescription: string = '';
        let ticketNo: string = '';
        let equipmentID: string = '';
        let recurringNo: string = "";
        let manageTicketRecurringNo: string = "";
        let nlr: string = "";

        await test.step('Get unique description', async () => {
            uniqueDescription = await addEquipment.getUniqueDescription(); // Generate unique description and store in variable;
        });

        // await leftNav.goToAddEquipment();
        // Add equipment 
        await test.step('Add Asset', async () => {
             await leftNav.goToAddEquipment();
            await addEquipment.enterEquipmentName(uniqueDescription);
            //  await addEquipment.selectEquipmentType(data.equipment.equipmentType);
            await addEquipment.selectEquipmentTypeDropdown('Equipment Type', 'Automation_Chhaya');
            //    await recurringTicketsPage.selectTextareaDropdownByLabel('Equipment Type', 'Automation_location_Chhaya');
            await addEquipment.clickClearButtonForLocation();
            await addEquipment.enterCurrentLocation(data.equipment.cuurentLocation);
            await addEquipment.enterEquipmentTagNumber(uniqueDescription);
            await addEquipment.selectHomeLocation(data.equipment.cuurentLocation);
            await addEquipment.selectStatus(data.equipment.status);
            await addEquipment.selectRevenueGroup(data.equipment.revenueGroup);
            await page.waitForTimeout(5000);
            await addEquipment.clickOnAdditionalInfo()
            await addEquipment.selectNLRListScope(data.equipment.NLRListScope);
            await page.waitForTimeout(2000); // Wait for 5 seconds to ensure the page is fully loaded
            await addEquipment.selectNLR(data.equipment.NLR);
            await page.waitForTimeout(2000);
            nlr = await addEquipment.getDropdownValue(addEquipment.NLRDropdown);
            console.log('NLR value', nlr);
            await page.waitForTimeout(2000);
            await addEquipment.verifyDropdownValue(addEquipment.NLRDropdown, nlr);
            await page.waitForTimeout(2000);
            await addEquipment.clickPurchaseInfoSection();
            await addEquipment.selectNotChargeable(data.equipment.notChargeable);
            await addEquipment.save();
            await leftNav.clickAssetManagementMenu();
        });

        


        // //  verify the Recuuring Ticket Page
        await test.step('Recuuring Ticket Page and list verify ', async () => {
            await recurringTicketsPage.gotoRecurringTickets();
            await recurringTicketsPage.selectAsset(uniqueDescription);
            await page.waitForTimeout(2000);
            await recurringTicketsPage.fillDescription(uniqueDescription)
            // await recurringTicketsPage.waitForAutoFillToComplete();
            await page.waitForTimeout(5000);
            await recurringTicketsPage.selectTicketType(data.recurringTicket.ticketType);


            // group - Adelaide (83 Pirie Street)
            await recurringTicketsPage.selectTicketGroup(data.recurringTicket.ticketGroup)
            await recurringTicketsPage.selectSeverity(data.recurringTicket.serverity);
            await recurringTicketsPage.selectPriority(data.recurringTicket.priority);
            await recurringTicketsPage.selectOccurs(data.recurringTicket.occurs);

            await recurringTicketsPage.selectStartDates();
            await recurringTicketsPage.selectEndDate();
            await recurringTicketsPage.selectCreateTicketbefore(data.recurringTicket.createTicketBeforeDropdown);
            await recurringTicketsPage.fillActivityDurationDays(data.recurringTicket.activityDurationDays);
            await recurringTicketsPage.selectCreateNextTicketON('As per Completion date')
            // await recurringTicketsPage.fillReportedDate();
            //   await recurringTicketsPage.chooseCreateNextTicketOn()
            //  await recurringTicketsPage.selectReportedBy(' chhaya (chhayauattest@pcs.in)');
             await page.waitForTimeout(2000);
            const reportedBY = await addEquipment.getDropdownValue(recurringTicketsPage.reportedBy);
            console.log('NLR value', reportedBY);
            await page.waitForTimeout(2000);
            await addEquipment.verifyDropdownValue(recurringTicketsPage.reportedBy, 'chhaya (chhayauattest@pcs.in)');
            await recurringTicketsPage.save();
            await recurringTicketsPage.verifyToast('Done!', 'Information has been saved successfully')
            await recurringTicketsPage.selectDefaultView(data.recurringTicket.defaultView)

            //   list verify 
            //   list verify 
            await recurringTicketListPage.fillFilterDesValue(uniqueDescription)
            await page.waitForTimeout(2000);
            await recurringTicketListPage.verifyField(recurringTicketListPage.descriptionFirstRow, uniqueDescription, "Description");

            await recurringTicketListPage.verifyField(recurringTicketListPage.assetFirstRow, uniqueDescription, "Asset");
            await recurringTicketListPage.verifyField(recurringTicketListPage.equipmentTypeFirstRow, data.recurringTicket.equipmentType, "Equipment Type")
            await recurringTicketListPage.verifyField(recurringTicketListPage.equipmentLocationFirstRow, data.recurringTicket.equipmentLocation, "Equipment Location")
            await recurringTicketListPage.verifyField(recurringTicketListPage.ticketTypeFirstRow, data.recurringTicket.ticketType, "Ticket Type")
            await recurringTicketListPage.verifyField(recurringTicketListPage.ticketGroupFirstRow, data.recurringTicket.ticketGroup, "Ticket Group");
            //  this scrolling ticket group to priority
            await recurringTicketListPage.scrollToPriorityFirstRow()
            await recurringTicketListPage.verifyField(recurringTicketListPage.assigneeFirstRow, "", "Assignee");
            await recurringTicketListPage.verifyField(recurringTicketListPage.serverityFirstRow, data.recurringTicket.serverity, "Serverity")
            await recurringTicketListPage.verifyField(recurringTicketListPage.priorityFirstRow, data.recurringTicket.priority, "Priority");
            //this scrolling start prioroty to start date
            await recurringTicketListPage.scrollToStartDateFirstRow()
            await recurringTicketListPage.verifyField(recurringTicketListPage.ocuursFirstRow, data.recurringTicket.occurs, "Occurs")
            await recurringTicketListPage.verifyField(recurringTicketListPage.customDaysFirstRow, "", "Custom Days")
            // await recurringTicketListPage.verifyStartDate();
            await recurringTicketListPage.verifyField(recurringTicketListPage.endDateFirstRow, "", "End Date");
            // await recurringTicketListPage.verifyEndDate();
            await recurringTicketListPage.verifyField(recurringTicketListPage.ticketCreateBeforeFirstRow, data.recurringTicket.createTicketBeforeDropdown, "Create Ticket before");
            await recurringTicketListPage.verifyField(recurringTicketListPage.activityDurationDaysFirstRow, data.recurringTicket.activityDurationDays, "Activity Duration(Days")

            //scrolling start end date to create next ticket on
            await recurringTicketListPage.scrollToCreateNextTicketOnFirstRow();
            await recurringTicketListPage.verifyField(recurringTicketListPage.uploadFilesFirstRow, "", "Upload Files")
            //  await recurringTicketListPage.verifyField(recurringTicketListPage.nextDueDateFirstRow, "")
            //  await recurringTicketListPage.verifyField(recurringTicketListPage.reportedDateFirstRow, "")
            await recurringTicketListPage.verifyField(recurringTicketListPage.createNextTicketOnFirstRow, data.recurringTicket.createNextTicketOn, "Create Next Ticket On")
            await recurringTicketListPage.verifyField(recurringTicketListPage.reportedByFirstRow, data.validUser.user, "Reported By")

            await recurringTicketListPage.verifyRecurringNoNotBlank();
            recurringNo = await recurringTicketListPage.getRecurringNumber();
            // Print to console 
            console.log(`Recurring Number: ${recurringNo}`);


     


        })


        // verify general ticket create, its shown in manage ticket list page
           await test.step('verify general ticket create, its shown in manage ticket list page', async () => {
            // await leftNav.goToAddEquipment();
            await manageTicketListPage.gotoManageTickets();
            await page.waitForTimeout(3000)

            await recurringTicketsPage.selectDefaultView('Default View')
            // first sroll ticket group to details - and apply filter
            await manageTicketListPage.scrollToTicketGroupFirstRow();
            await manageTicketListPage.fillFilterDetailsValue(uniqueDescription);
            await page.waitForTimeout(2000);
            await manageTicketListPage.verifyField(manageTicketListPage.detailsFirstRow, uniqueDescription, "Details");
            await manageTicketListPage.verifyField(manageTicketListPage.priorityFirstRow, data.recurringTicket.priority, "Priority");
            // await manageTicketListPage.verifyField(manageTicketListPage.detailsFirstRow, "AUTO1782884787308", "Details");
            await manageTicketListPage.verifyField(manageTicketListPage.reportedByFirstRow, data.validUser.usernamewithemail, "Reported By")
            await manageTicketListPage.verifyField(manageTicketListPage.assigneeFirstRow, "", "Assigned To")
            await manageTicketListPage.verifyField(manageTicketListPage.serverityFirstRow, data.recurringTicket.serverity, "Severity")
            // await manageTicketListPage.verifyDateTimeNearNow(manageTicketListPage.createDateTimeTicketOnFirstRow, "Created Date & Time")
            // await manageTicketListPage.verifyDateTimeNearNow(manageTicketListPage.reportedDateFirstRow, "Reported Date");
            await manageTicketListPage.verifyDateIsToday(manageTicketListPage.createDateTimeTicketOnFirstRow, "Created Date & Time")
            await manageTicketListPage.scrollToTicketServerityToCustomUserFirstRow();
            await manageTicketListPage.verifyDateIsToday(manageTicketListPage.reportedDateFirstRow, "Reported Date");
            await manageTicketListPage.verifyRecurringNoNotBlank();
            manageTicketRecurringNo = await manageTicketListPage.getRecurringNo();
            // Print to console 
            console.log(`Manage ticket Recurring Number: ${recurringNo}`);
            await expect(recurringNo).toBe(manageTicketRecurringNo);


            await manageTicketListPage.verifyField(manageTicketListPage.notifyReportedBy, data.manageTicket.reportedBy, "Notify Reported By")
            await manageTicketListPage.verifyField(manageTicketListPage.equipmentTypeFirstRow, data.recurringTicket.equipmentType, "Equipment Type")
            // await manageTicketListPage.verifyField(manageTicketListPage.customUserFirstRow, "Aasman, Alex (Alex.Aasman@test.com)", "Custom User")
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
            // await manageTicketListPage.verifyField(manageTicketListPage.totalDurationInDaysFirstRow, "", "Total Duration (Time)")
            // await manageTicketListPage.verifyField(manageTicketListPage.closedByFirstRow, data.validUser.usernamewithemail, "Closed By")
            await manageTicketListPage.scrollToStartDateFirstRow();
           // await manageTicketListPage.verifyDateIsToday(manageTicketListPage.startDateFirstRow, "Start Date")
            await manageTicketListPage.verifyField(manageTicketListPage.expectedTatFirstRow, "", "Expected TAT")
            await manageTicketListPage.verifyField(manageTicketListPage.slaBreachedLevelFirstRow, "", "Sla Breached Level")
            await manageTicketListPage.scrollToDueDateFirstRow();
            await manageTicketListPage.verifyField(manageTicketListPage.activityDurationDaysFirstRow, "", "Activity Duration(Days)")
            await manageTicketListPage.verifyField(manageTicketListPage.totalDurationInDaysFirstRow, "", "Total Duration in day(Days)")
          //  await manageTicketListPage.verifyDateIsToday(manageTicketListPage.dueDateFirstRow, "Due Date");
            await manageTicketListPage.verifyField(manageTicketListPage.defectIsuueEvidenceFirstRow, "", "Defect/Issue Evidence")
            await manageTicketListPage.verifyField(manageTicketListPage.totalTatFirstRow, "", "Toatl Tat")
            await manageTicketListPage.scrollToRemarksFirstRow();
            await manageTicketListPage.verifyField(manageTicketListPage.commentsFirstRow, "", "Comments")
            await manageTicketListPage.verifyField(manageTicketListPage.isClosedFirstRow, "", "Is Closed")
            await manageTicketListPage.verifyField(manageTicketListPage.activityCompletionDateTimeFirstRow, "", "Activity Completion Date & Time")
            // await manageTicketListPage.verifyField(manageTicketListPage.remarksFirstRow, data.manageTicket.remarks, "Remarks")
            await manageTicketListPage.verifyField(manageTicketListPage.ticketCloseFirstRow, "", "Ticket Close Attachments")
            await manageTicketListPage.scrollToRemarksToStatus();
            await manageTicketListPage.verifyField(manageTicketListPage.assetFirstRow, uniqueDescription, 'Asset');
            await manageTicketListPage.verifyField(manageTicketListPage.equipmentLocationFirstRow, data.recurringTicket.equipmentLocation, 'Equipment Location')
            // await manageTicketListPage.verifyField(manageTicketListPage.statusFirstRow, "Assigned", "Status");
            await manageTicketListPage.verifyField(manageTicketListPage.statusFirstRow, data.recurringTicket.manageTicketStatus, "Status");
            await manageTicketListPage.verifyField(manageTicketListPage.ticketTypeFirstRow, data.recurringTicket.ticketType, "Ticket Type");
            await manageTicketListPage.verifyField(manageTicketListPage.ticketGroupFirstRow,  data.recurringTicket.ticketGroup, "Ticket Group");

        })









        // // close ticket 
        await test.step('go to manage ticket page then close recurring ticket and verify next ticket should be created', async () => {

            await manageTicketListPage.gotoManageTickets();
            await recurringTicketsPage.selectDefaultView('Default View')
            await manageTicketListPage.verifyHeadingPage();
            // first sroll ticket group to details - and apply filter
            await manageTicketListPage.scrollToTicketGroupFirstRow();
            await manageTicketListPage.fillFilterDetailsValue(uniqueDescription);
            await page.waitForTimeout(2000);
             await manageTicketListPage.verifyField(manageTicketListPage.detailsFirstRow, uniqueDescription, "Details");
          
             // await manageTicketListPage.verifyField(manageTicketListPage.assetFirstRow, uniqueDescription, "Asset");
            // await manageTicketListPage.verifyField(manageTicketListPage.equipmentLocationFirstRow, data.recurringTicket.equipmentLocation, "Equipment Location")
            // await manageTicketListPage.verifyField(manageTicketListPage.statusFirstRow, data.recurringTicket.manageTicketStatus, "Status")
            // await manageTicketListPage.verifyField(manageTicketListPage.ticketTypeFirstRow, data.recurringTicket.ticketType, "Ticket Type")
            // await manageTicketListPage.scrollToTicketGroupFirstRow();
            // await manageTicketListPage.verifyField(manageTicketListPage.detailsFirstRow, uniqueDescription, "Details");
            // await manageTicketListPage.verifyField(manageTicketListPage.detailsFirstRow, 'AUTO1780905964648');
            // await manageTicketListPage.fillFilterDetailsValue('AUTO1780905964648');
            // await manageTicketListPage.fillFilterDetailsValue(uniqueDescription);

            // Edit form verify after close
            await manageTicketEditPage.clickEditButton();
            await manageTicketEditPage.verifyModalVisible();
            await manageTicketEditPage.waitForFormToLoad(); // optional custom method
            // await manageTicketEditPage.verifyAssetName(uniqueDescription);
            // await manageTicketEditPage.verifyAssetName('AST202620150 ( AUTO1780905964648 )');
            // await manageTicketEditPage.verifyEquipmentLocation('Automation_location_Chhaya')
            // await manageTicketEditPage.verifyTicketType("Calibration Activity")
            // await manageTicketEditPage.verifyTicketgroup("Adelaide (83 Pirie Street)")
            // await manageTicketEditPage.verifyTicketPriority("Medium1")
            // await manageTicketEditPage.verifyTicketDetials("uniqueDescription")
            // await manageTicketEditPage.verifyAssignedTo("Odutayo, Dapo (Dapo.Odutayo@test.com)")
            // await manageTicketEditPage.verifySeverity("High")
            await page.waitForTimeout(10000);

            await manageTicketEditPage.ExpandResolutionNTrackingInfo()
            await manageTicketEditPage.enableTicketClose();
            await manageTicketEditPage.fillRelatedCost("100");
            await manageTicketEditPage.fillRemarks("Auto - close")
            await manageTicketEditPage.clickUpdateButton()
            await recurringTicketsPage.verifyToast('Done!', 'Information has been saved successfully')

            // // After Close manage ticket verify the
            // await recurringTicketsPage.selectDefaultView(data.recurringTicket.defaultView)
            // await manageTicketListPage.verifyHeadingPage();

            // // After colse two row verify first row - assigned and second row - closed
            // await manageTicketListPage.scrollToTicketGroupFirstRow();
            // // await manageTicketListPage.fillFilterDetailsValue('AUTO1780905964648');
            // await manageTicketListPage.scrollToTicketGroupFirstRow();
            // await manageTicketListPage.fillFilterDetailsValue(uniqueDescription);
            // await page.waitForTimeout(2000);
            // await manageTicketListPage.verifyField(manageTicketListPage.detailsFirstRow, uniqueDescription, "Details");
            // // await manageTicketListPage.fillFilterDetailsValue(uniqueDescription);
            // await manageTicketListPage.verifyField(manageTicketListPage.assetFirstRow, uniqueDescription, "Asset");
            // await manageTicketListPage.verifyField(manageTicketListPage.equipmentLocationFirstRow, "Automation_location_Chhaya", "Equipment Location")
            // await manageTicketListPage.verifyField(manageTicketListPage.statusFirstRow, "Assigned", "Status")
            // await manageTicketListPage.verifyField(manageTicketListPage.ticketTypeFirstRow, "Calibration Activity", "Ticket Type")
            // await manageTicketListPage.scrollToTicketGroupFirstRow();
            // await manageTicketListPage.verifyField(manageTicketListPage.detailsFirstRow, uniqueDescription, "Details");




            // // First Row verify the
            // await manageTicketListPage.scrollToTicketGroupFirstRow();
            // await manageTicketListPage.fillFilterDetailsValue(uniqueDescription);
            // await manageTicketListPage.verifyField(manageTicketListPage.assetFirstRow, uniqueDescription, "Asset");
            // await manageTicketListPage.verifyField(manageTicketListPage.equipmentLocationFirstRow, "Automation_location_Chhaya", "Equipment Location")
            // await manageTicketListPage.verifyField(manageTicketListPage.statusFirstRow, "Assigned", "Status")
            // await manageTicketListPage.verifyField(manageTicketListPage.ticketTypeFirstRow, "Calibration Activity", "Ticket Type")
            // await manageTicketListPage.scrollToTicketGroupFirstRow();
            // // await manageTicketListPage.verifyField(manageTicketListPage.detailsFirstRow, uniqueDescription);
            // await manageTicketListPage.verifyField(manageTicketListPage.detailsFirstRow, uniqueDescription, "Details");
            // await manageTicketListPage.fillFilterDetailsValue(uniqueDescription);


            // // Second row verify 
            // await manageTicketListPage.scrollToTicketGroupFirstRow();
            // await manageTicketListPage.fillFilterDetailsValue(uniqueDescription);
            // await manageTicketListPage.verifyField(manageTicketListPage.assetSecondRow, uniqueDescription, "Asset");
            // await manageTicketListPage.verifyField(manageTicketListPage.equipmentLocationSecondRow, "Automation_location_Chhaya", "Equipment Location")
            // await manageTicketListPage.verifyField(manageTicketListPage.statusSecondRow, "Closed", "Status")
            // await manageTicketListPage.verifyField(manageTicketListPage.ticketTypeSecondRow, "Calibration Activity", "Ticket Type");
            // await manageTicketListPage.scrollToTicketGroupFirstRow();
            // await manageTicketListPage.verifyField(manageTicketListPage.detailsSecondRow, uniqueDescription, "Details");
        });

       
        // after recurring ticket close then verify its close it go to manage ticket page then close recurring ticket and verify next ticket should be created
         await test.step('recurring ticket close then verify its close it then verify grid data of manage ticket - ', async () => {
            // await leftNav.goToAddEquipment();
            await manageTicketListPage.gotoManageTickets();
            await page.waitForTimeout(3000)

            await recurringTicketsPage.selectDefaultView('Default View')
            // first sroll ticket group to details - and apply filter
            await manageTicketListPage.scrollToTicketGroupFirstRow();
            await manageTicketListPage.fillFilterDetailsValue(uniqueDescription);
            await page.waitForTimeout(2000);
            await manageTicketListPage.verifyField(manageTicketListPage.detailsFirstRow, uniqueDescription, "Details");
            await manageTicketListPage.verifyField(manageTicketListPage.priorityFirstRow, data.recurringTicket.priority, "Priority")
            // await manageTicketListPage.verifyField(manageTicketListPage.detailsFirstRow, "AUTO1782884787308", "Details");
            await manageTicketListPage.verifyField(manageTicketListPage.reportedByFirstRow, data.validUser.usernamewithemail, "Reported By")
            await manageTicketListPage.verifyField(manageTicketListPage.assigneeFirstRow, "", "Assigned To")
            await manageTicketListPage.verifyField(manageTicketListPage.serverityFirstRow, data.recurringTicket.serverity, "Severity")
            // await manageTicketListPage.verifyDateTimeNearNow(manageTicketListPage.createDateTimeTicketOnFirstRow, "Created Date & Time")
            // await manageTicketListPage.verifyDateTimeNearNow(manageTicketListPage.reportedDateFirstRow, "Reported Date");
            await manageTicketListPage.verifyDateIsToday(manageTicketListPage.createDateTimeTicketOnFirstRow, "Created Date & Time")
            await manageTicketListPage.scrollToTicketServerityToCustomUserFirstRow();
            await manageTicketListPage.verifyDateIsToday(manageTicketListPage.reportedDateFirstRow, "Reported Date");
            await manageTicketListPage.verifyRecurringNoNotBlank();
            manageTicketRecurringNo = await manageTicketListPage.getRecurringNo();
            // Print to console 
            console.log(`Manage ticket Recurring Number: ${recurringNo}`);
            await expect(recurringNo).toBe(manageTicketRecurringNo);


            await manageTicketListPage.verifyField(manageTicketListPage.notifyReportedBy, data.manageTicket.notifyReportedBy, "Notify Reported By")
            await manageTicketListPage.verifyField(manageTicketListPage.equipmentTypeFirstRow, data.recurringTicket.equipmentType, "Equipment Type")
            // await manageTicketListPage.verifyField(manageTicketListPage.customUserFirstRow, "Aasman, Alex (Alex.Aasman@test.com)", "Custom User")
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
            // await manageTicketListPage.verifyField(manageTicketListPage.totalDurationInDaysFirstRow, "", "Total Duration (Time)")
            // await manageTicketListPage.verifyField(manageTicketListPage.closedByFirstRow, data.validUser.usernamewithemail, "Closed By")
            await manageTicketListPage.scrollToStartDateFirstRow();
           // await manageTicketListPage.verifyDateIsToday(manageTicketListPage.startDateFirstRow, "Start Date")
            await manageTicketListPage.verifyField(manageTicketListPage.expectedTatFirstRow, "", "Expected TAT")
            await manageTicketListPage.verifyField(manageTicketListPage.slaBreachedLevelFirstRow, "", "Sla Breached Level")
            await manageTicketListPage.scrollToDueDateFirstRow();
            await manageTicketListPage.verifyField(manageTicketListPage.activityDurationDaysFirstRow, "", "Activity Duration(Days)")
            await manageTicketListPage.verifyField(manageTicketListPage.totalDurationInDaysFirstRow, "", "Total Duration in day(Days)")
          //  await manageTicketListPage.verifyDateIsToday(manageTicketListPage.dueDateFirstRow, "Due Date");
            await manageTicketListPage.verifyField(manageTicketListPage.defectIsuueEvidenceFirstRow, "", "Defect/Issue Evidence")
            await manageTicketListPage.verifyField(manageTicketListPage.totalTatFirstRow, "", "Toatl Tat")
            await manageTicketListPage.scrollToRemarksFirstRow();
            await manageTicketListPage.verifyField(manageTicketListPage.commentsFirstRow, "", "Comments")
            await manageTicketListPage.verifyField(manageTicketListPage.isClosedFirstRow, "", "Is Closed")
            await manageTicketListPage.verifyField(manageTicketListPage.activityCompletionDateTimeFirstRow, "", "Activity Completion Date & Time")
            // await manageTicketListPage.verifyField(manageTicketListPage.remarksFirstRow, data.manageTicket.remarks, "Remarks")
            await manageTicketListPage.verifyField(manageTicketListPage.ticketCloseFirstRow, "", "Ticket Close Attachments")
            await manageTicketListPage.scrollToRemarksToStatus();
            await manageTicketListPage.verifyField(manageTicketListPage.assetFirstRow, uniqueDescription, 'Asset');
            await manageTicketListPage.verifyField(manageTicketListPage.equipmentLocationFirstRow, data.recurringTicket.equipmentLocation, 'Equipment Location')
            // await manageTicketListPage.verifyField(manageTicketListPage.statusFirstRow, "Assigned", "Status");
            await manageTicketListPage.verifyField(manageTicketListPage.statusFirstRow, data.manageTicket.status, "Status");
            await manageTicketListPage.verifyField(manageTicketListPage.ticketTypeFirstRow, data.recurringTicket.ticketType, "Ticket Type");
            await manageTicketListPage.verifyField(manageTicketListPage.ticketGroupFirstRow,  data.recurringTicket.ticketGroup, "Ticket Group");


             // Second row verify 

            await manageTicketListPage.gotoManageTickets();
            await page.waitForTimeout(3000)

            await recurringTicketsPage.selectDefaultView('Default View')
            // first sroll ticket group to details - and apply filter
            await manageTicketListPage.scrollToTicketGroupFirstRow();
            await manageTicketListPage.fillFilterDetailsValue(uniqueDescription);
            await page.waitForTimeout(2000);
            await manageTicketListPage.verifyField(manageTicketListPage.detailsSecondRow, uniqueDescription, "Details");
            await manageTicketListPage.verifyDateIsToday(manageTicketListPage.createDateTimeTicketOnFirstRow, "Created Date & Time")
            await manageTicketListPage.scrollToTicketGroupToAssetFirstRow();
            await manageTicketListPage.verifyField(manageTicketListPage.assetSecondRow, uniqueDescription, "Asset");
            await manageTicketListPage.verifyField(manageTicketListPage.equipmentLocationSecondRow, "Automation_location_Chhaya", "Equipment Location")
            await manageTicketListPage.verifyField(manageTicketListPage.statusSecondRow, "Closed", "Status")
            await manageTicketListPage.verifyField(manageTicketListPage.ticketTypeSecondRow, "Calibration Activity", "Ticket Type");
           

        })



        // After check the - 
        // Navigate to New Booking
        await test.step('Navigate to New Booking', async () => {
            // await leftNav.clickAssetManagementMenu();
            // await leftNav.goToNewBooking();
            
            await newBookingPage.search.gotoNewBooking()

        });

        // Select location and equipment type
        await test.step('Select location and equipment type', async () => {

            await recurringTicketsPage.selectTextareaDropdownByLabel('Location', 'Automation_location_Chhaya');
            await newBookingPage.search.selectEquipmentType(data.booking.equipmentType);
        });
        // Check availability
        await test.step('Check availability', async () => {
            await newBookingPage.search.checkAvailability();
        });

        // Click on plus icon for equipment
        await test.step('Click on plus icon for equipment', async () => {
            await newBookingPage.grid.maximizeWindow();
            await myNewBookingPage.bookingSearch(uniqueDescription)
            // await newBookingPage.grid.verifyEquipmentTag('AUTO1780905964648');
          
        });















    })



})