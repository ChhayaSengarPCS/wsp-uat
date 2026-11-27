import { LeftNavigationBar } from 'pages/navigation/LeftNavigationBar';
import { test, expect } from '../fixtures/authFixture';
import { CategoryWiseRecurringTicketsPage } from 'pages/tickets/CategoryWiseRecurringTicketsPage';
import { CategoryWiseRecurringTicketsListPage } from 'pages/tickets/CategoryWiseRecurringTicketsListPage';
import { AddEquipmentPage } from 'pages/equipment/AddEquipmentPage';
import { EquipmentListPage } from 'pages/equipment/EquipmentListPage';
import { RecurringTicketListPage } from 'pages/tickets/RecurringTicketListPage';
import { ManageTicketListPage } from 'pages/tickets/ManageTicketListPage';
import { RecurringTicketsPage } from 'pages/tickets/RecurringTicketsPage';
import { CreateLocationsPage } from 'pages/administration/locationMaster/CreateLocationsPage';
import { CreateEquipmentTypePage } from 'pages/administration/CreateEquipmentTypePage';
import { TicketTypePage } from 'pages/tickets/TicketTypePage';

test.describe('create category wise recurring tickets', () => {

    // //user should be able to create category wise recurring tickets-weekly
    test('user should be able to create category wise recurring tickets', async ({ page, data, homePage }) => {

        const leftNav = new LeftNavigationBar(page);

        const createCategoryWiseRecurringTickets = new CategoryWiseRecurringTicketsPage(page);
        const categoryWiseRecurringTicketGrid = new CategoryWiseRecurringTicketsListPage(page);
        const addEquipment = new AddEquipmentPage(page);
        const equipmentListPage = new EquipmentListPage(page);
        const recurringTicketsPage = new RecurringTicketsPage(page);
        const recurringTicketListPage = new RecurringTicketListPage(page);
        const manageTicketListPage = new ManageTicketListPage(page);
        const ticketTypePage = new TicketTypePage(page);
        const createLocationPage = new CreateLocationsPage(page)
        const equipmentTypePage = new CreateEquipmentTypePage(page);



        let uniqueDescriptionName: string = '';
        let ticketNo: string = '';
        let equipmentID: string = '';
        let recurringNo: string = "";
        let manageTicketRecurringNo: string = "";

        await test.step('Get unique description', async () => {
            uniqueDescriptionName = await createCategoryWiseRecurringTickets.getUniqueDescription(); // Generate unique description and store in variable;
        });

        let uniqueDescription = uniqueDescriptionName;

       
       
        let uniqueLocation: string = '';

        await test.step('Get unique description', async () => {
            uniqueLocation = await createLocationPage.getUniqueDescription(); // Generate unique description and store in variable;
        });

        let uniqueLocationName = uniqueLocation;
        // let uniqueLocationName = "ALT1792740378980";
    


        // // location add - 
        await test.step('create location', async () => {

            await leftNav.goToAddEquipment();
            // await addEquipment.enterEquipmentName(uniqueLocation);
            await createLocationPage.gotoLocation();
            await createLocationPage.clickCreateButton();
            // await createLocationPage.verifyModelTille();
            await page.waitForTimeout(5000);
            await createLocationPage.enterLocationName(uniqueLocationName);
            await createLocationPage.enterLocationCode(uniqueLocationName);
            await createLocationPage.enterDescription(uniqueLocationName);
            await createLocationPage.selectPrimaryLocationhead(data.location.primaryLocationhead)
            await createLocationPage.enterAddressLine1(uniqueLocationName)
            await createLocationPage.enterAddressLine2(uniqueLocationName)
            await createLocationPage.enterCountry(data.location.country)
            await createLocationPage.enterRegion(data.location.region)
            await createLocationPage.enterSubRegion(data.location.subRegion)
            await createLocationPage.enterCity(data.location.city)
            await createLocationPage.enterPostCode(data.location.postCode);
            await createLocationPage.selectAlternateLocationHead(data.location.alternateLocationHead)
            await createLocationPage.setInventoryLocationToggel(true);
            await createLocationPage.selectCostCenter(data.location.costCenter);
            await createLocationPage.selectUsers(data.location.users)
            // await createLocationPage.clicklocationNameLocalizationInfoSection()
            // await createLocationPage.enterlocalizedLocationName(data.location.locationName);
            // await createLocationPage.selectLangauge(data.location.language);
            await createLocationPage.save();
            await createLocationPage.verifyToast('Done!', 'Information has been saved successfully');
        })

        //create equipment type

        //  create equipment type
        // Declare requisitionNumber at test scope so it can be reused in later steps
        let uniqueCategory: string = '';
        await test.step('Get unique description', async () => {
            uniqueCategory = await equipmentTypePage.getUniqueDescription(); // Generate unique description and store in variable;
        });

        let uniqueCategoryName = uniqueCategory;
        //  let uniqueCategoryName = "ACATE1792740406367";

        let uniqueCategoryCode: string = '';
        await test.step('Get unique description', async () => {
            uniqueCategoryCode = await equipmentTypePage.getUniqueDescription(); // Generate unique description and store in variable;
        });
      
        // // Add Equipment Type
        await test.step('create Equipment Type', async () => {
            //   await leftNav.goToAddEquipment();
            await equipmentTypePage.gotoEquipmentType();
            await equipmentTypePage.clickCreateButton();
            await equipmentTypePage.verifyModalVisible();
            await page.waitForTimeout(5000);
            await equipmentTypePage.enterCategoryName(uniqueCategoryName);
            await equipmentTypePage.enterCategoryCode(uniqueCategoryCode);

            await equipmentTypePage.enableCascade();
            await equipmentTypePage.enableInventory();
            // await equipmentTypePage.enableLinkedAssets();
            await equipmentTypePage.clickFinancialInfoSection();
            await equipmentTypePage.fillEndOfLifeInput(data.equipmentType.endOfLife);
            await equipmentTypePage.selectEndOfLife(data.equipmentType.endOfLifeType);
            await equipmentTypePage.fillDepreciationInput(data.equipmentType.depreciationPercent);
            await equipmentTypePage.fillScrapValueInput(data.equipmentType.scrapValue);
            await equipmentTypePage.selectScrapValueType(data.equipmentType.scrapValueType);
            // await equipmentTypePage.clickCategoryInfoSection();
            // await equipmentTypePage.addLocalizationCategoryNameInput(data.equipmentType.categoryNameforLanguage)
            // await equipmentTypePage.selectLangauge(data.equipmentType.language);
            await equipmentTypePage.saveAndVerify();
            await equipmentTypePage.verifyToast('Done!', 'Information has been saved successfully');


        })



        // await leftNav.goToAddEquipment();

        //ticket type add 
        await test.step('ticket type update', async () => {
            await ticketTypePage.gotoTicketTypePage();
            await page.waitForTimeout(2000);
            await ticketTypePage.fillTicketTypeInput('Ticket Type Automation')
            await page.waitForTimeout(5000);
            await ticketTypePage.verifyField(ticketTypePage.ticketTypeFirstRow, "Ticket Type Automation", "Ticket Type")
            await ticketTypePage.clickOnEditButton();
            await page.waitForTimeout(2000);
            await ticketTypePage.verifyOnUpdatePageHeading();
            const ticketTypeName = await ticketTypePage.getInputValue(ticketTypePage.ticketTypeInput)
            console.log('ticket type ---', ticketTypeName)
            expect('Ticket Type Automation').toBe(ticketTypeName);
            await page.waitForTimeout(5000);
            await ticketTypePage.clickOnEquipmentTypeAllSelectIcon();
            await page.waitForTimeout(2000);
            await ticketTypePage.clickOnLocationAllSelectIcon();
            await page.waitForTimeout(2000);
            // await ticketTypePage.clickOnCancelButton();
            await ticketTypePage.clickOnUpdateButton();
            await ticketTypePage.verifyToast('Done!', 'Information has been saved successfully')
            await page.waitForTimeout(2000);
            await ticketTypePage.fillTicketTypeInput('Ticket Type Automation')
            await ticketTypePage.verifyField(ticketTypePage.ticketTypeFirstRow, "Ticket Type Automation", "Ticket Type")




        })


        // fill form of category wise recurring tickets
        await test.step('fill form of category wise recurring tickets', async () => {
            //  await leftNav.goToAddEquipment();
            await createCategoryWiseRecurringTickets.gotoCategoryTickets();
            await page.waitForTimeout(8000);
            await createCategoryWiseRecurringTickets.selectIssueTypeDropdown(data.categoryWiseRecurringTicket.issueType);
            // await createCategoryWiseRecurringTickets.selectEquipmentTypeDropdown(data.categoryWiseRecurringTicket.equipmentType);
            // await createCategoryWiseRecurringTickets.selectEquipmentLocationDropdown(data.categoryWiseRecurringTicket.equipmentLocation);
            await createCategoryWiseRecurringTickets.selectEquipmentTypeDropdown(uniqueCategoryName);
            await page.waitForTimeout(2000);
            await createCategoryWiseRecurringTickets.selectEquipmentLocationDropdown(uniqueLocationName);
            await page.waitForTimeout(2000);
            await createCategoryWiseRecurringTickets.selectTicketGroupDropdown(data.categoryWiseRecurringTicket.ticketGroup);
            await page.waitForTimeout(2000);
            //  await createCategoryWiseRecurringTickets.selectAssignedToDropdown(data.categoryWiseRecurringTicket.assignedTo)
            //  await page.waitForTimeout(5000);
            await createCategoryWiseRecurringTickets.selectPriorityDropdown(data.categoryWiseRecurringTicket.priority);
            await createCategoryWiseRecurringTickets.selectServerityDropdwon(data.categoryWiseRecurringTicket.serverity);
            await createCategoryWiseRecurringTickets.fillDescription(uniqueDescription);
            //    await createCategoryWiseRecurringTickets.selectOccursDropdwon('Daily');
            await createCategoryWiseRecurringTickets.selectOccursDropdwon(data.categoryWiseRecurringTicket.occurs);

            await createCategoryWiseRecurringTickets.selectTicketScheduleBasedOnDropdoown(data.categoryWiseRecurringTicket.ticketScheduleBased)
            await page.waitForTimeout(2000);
            await createCategoryWiseRecurringTickets.selectCreateTicketBeforeDropdown(data.categoryWiseRecurringTicket.ticketBeforeDropdown);
            await page.waitForTimeout(2000);
            await createCategoryWiseRecurringTickets.selectCreateNextTicketON('As per Completion date');
            await createCategoryWiseRecurringTickets.fillStartAfterDays(data.categoryWiseRecurringTicket.startAfterDays);
            await page.waitForTimeout(2000);
            await createCategoryWiseRecurringTickets.fillActivityDurationDays(data.categoryWiseRecurringTicket.activityDurationDays);
            await page.waitForTimeout(2000);
            await createCategoryWiseRecurringTickets.clickSaveButton();
            await createCategoryWiseRecurringTickets.verifyToast('Done!', 'Information has been saved successfully');
            // await page.waitForTimeout(5000);
            await categoryWiseRecurringTicketGrid.selectDefaultView(data.categoryWiseRecurringTicket.defaultView)
            await page.locator('body').click();

        })

        // verify the grid of CWRT
        await test.step('verify the grid of CWRT', async () => {
            //  await categoryWiseRecurringTicketGrid.selectDefaultView('Default View')
            await page.waitForTimeout(5000);
            //  await categoryWiseRecurringTicketGrid.waitForGridToLoad();
            await categoryWiseRecurringTicketGrid.scrollToDescriptionFirstRow();
            await categoryWiseRecurringTicketGrid.fillFilterDescription(uniqueDescription);
            await categoryWiseRecurringTicketGrid.verifyField(categoryWiseRecurringTicketGrid.descriptionFirstRow, uniqueDescription, 'Description');
            await categoryWiseRecurringTicketGrid.verifyField(categoryWiseRecurringTicketGrid.occursFirstRow, 'Weekly', 'Occurs')
            await categoryWiseRecurringTicketGrid.verifyField(categoryWiseRecurringTicketGrid.customDaysFirstRow, "", "Custom Days")
            await categoryWiseRecurringTicketGrid.verifyField(categoryWiseRecurringTicketGrid.ticketScheduleBasedOnFirstRow, "Created Date", "Ticket Schedule Based On")
            await categoryWiseRecurringTicketGrid.scrollToCreateTicketBeforeFirstRow();
            await categoryWiseRecurringTicketGrid.verifyField(categoryWiseRecurringTicketGrid.uploadFilesFirstRow, "", "Upload Files")

            await categoryWiseRecurringTicketGrid.verifyField(categoryWiseRecurringTicketGrid.createTicketBeforeFirstRow, "On Completion of Ticket", "Create ticket Before")
            await categoryWiseRecurringTicketGrid.verifyField(categoryWiseRecurringTicketGrid.startScheduleAfterDaysFirstRow, "0", "Start Schedule After (Days)");
            await categoryWiseRecurringTicketGrid.verifyField(categoryWiseRecurringTicketGrid.activityDurationDaysFirstRow, "1", "Start Schedule After (Days)");
            await categoryWiseRecurringTicketGrid.verifyField(categoryWiseRecurringTicketGrid.createNextTicketOnCompletionFirstRow, "Completion Date", "Create Next Ticket On Completion")

            await categoryWiseRecurringTicketGrid.scrollToEquipmentLocationFirstRow();
            await categoryWiseRecurringTicketGrid.verifyField(categoryWiseRecurringTicketGrid.issueTypeFirstRow, 'Ticket Type Automation', "Issue Type")
            await categoryWiseRecurringTicketGrid.verifyField(categoryWiseRecurringTicketGrid.equipmentTypeFirstRow, 'Automation_Chhaya', "Equipment Type")
            await categoryWiseRecurringTicketGrid.verifyField(categoryWiseRecurringTicketGrid.equipmentLocationFirstRow, 'Automation_location_Chhaya', "Location")
            await categoryWiseRecurringTicketGrid.verifyField(categoryWiseRecurringTicketGrid.ticketGroupFirstRow, 'automation group', "Ticket Group")
            await categoryWiseRecurringTicketGrid.verifyField(categoryWiseRecurringTicketGrid.assignedToFirstRow, '', "Assigned to")
            await categoryWiseRecurringTicketGrid.verifyField(categoryWiseRecurringTicketGrid.priorityFirstRow, 'Medium1', "Priority")
            await categoryWiseRecurringTicketGrid.verifyField(categoryWiseRecurringTicketGrid.serverityFirstRow, 'High', "Severity")
        })


        

        await test.step('Add Asset', async () => {
            await leftNav.goToAddEquipment();
            // await addEquipment.gotoAssetPage();
            await addEquipment.enterEquipmentName(uniqueDescription);
            // await addEquipment.selectEquipmentType(data.equipment.equipmentType);
            await page.waitForTimeout(3000);
            await addEquipment.selectEquipmentTypeDrop(uniqueCategoryName);
            await addEquipment.clickClearButtonForLocation();
            // await addEquipment.enterCurrentLocation(data.equipment.location);
            // await addEquipment.selectCurrentLocation(data.equipment.location);
            await addEquipment.selectCurrentLocation(uniqueLocationName);
            await addEquipment.enterEquipmentTagNumber(uniqueDescription);
            // await addEquipment.selectHomeLocation(data.equipment.homeLocation);
            await addEquipment.selectHomeLocation(uniqueLocationName);
            await addEquipment.selectStatus(data.equipment.status);
            await addEquipment.selectRevenueGroup(data.equipment.revenueGroup);
            await page.waitForTimeout(5000);
            // await addEquipment.clickOnAdditionalInfo();
            // await addEquipment.selectNLRListScope(data.categoryWiseRecurringTicket.NLRListScope);
            // await page.waitForTimeout(2000);
            // await addEquipment.selectNLR(data.categoryWiseRecurringTicket.NLR)
            await addEquipment.clickPurchaseInfoSection();
            await addEquipment.selectNotChargeable(data.equipment.notChargeable);
            await addEquipment.save();
            await createCategoryWiseRecurringTickets.verifyToast('Done!', 'Information has been saved successfully');
            // await addEquipment.saveAndVerify();
            await leftNav.clickAssetManagementMenu();
            // // verify this asset does exist in equipment list.
            await leftNav.clickEquipmentList();
            await equipmentListPage.selectDefaultView('Default View')
            await equipmentListPage.gotoEquipmentList();
            await equipmentListPage.enterEquipmentName(uniqueDescription);
            await equipmentListPage.verifyAsset(uniqueDescription);
        });


        await test.step('verify recurring ticket create its show in recurring ticktes grid', async () => {
            await recurringTicketsPage.gotoRecurringTickets();
            // await recurringTicketsPage.selectAsset(uniqueDescription);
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
            await recurringTicketsPage.selectReportedBy('Support (support@pcsinfinity.in)')
            await recurringTicketsPage.clickOnCancleButton();
            await recurringTicketsPage.selectDefaultView(data.recurringTicket.defaultView)

            //   list verify 
            await recurringTicketListPage.fillFilterDesValue(uniqueDescription);
            await page.waitForTimeout(2000);
            await recurringTicketListPage.verifyField(recurringTicketListPage.descriptionFirstRow, 'uniqueDescription', "Description");

            await recurringTicketListPage.verifyField(recurringTicketListPage.assetFirstRow, uniqueDescription, "Asset");
            await recurringTicketListPage.verifyField(recurringTicketListPage.equipmentTypeFirstRow, data.categoryWiseRecurringTicket.equipmentType, "Equipment Type")
            await recurringTicketListPage.verifyField(recurringTicketListPage.equipmentLocationFirstRow, data.categoryWiseRecurringTicket.equipmentLocation, "Equipment Location")
            await recurringTicketListPage.verifyField(recurringTicketListPage.ticketTypeFirstRow, data.categoryWiseRecurringTicket.issueType, "Ticket Type")
            await recurringTicketListPage.verifyField(recurringTicketListPage.ticketGroupFirstRow, data.categoryWiseRecurringTicket.ticketGroup, "Ticket Group");
            //  this scrolling ticket group to priority
            await recurringTicketListPage.scrollToPriorityFirstRow()
            await recurringTicketListPage.verifyField(recurringTicketListPage.assigneeFirstRow, "", "Assignee");
            await recurringTicketListPage.verifyField(recurringTicketListPage.serverityFirstRow, data.categoryWiseRecurringTicket.serverity, "Serverity")
            await recurringTicketListPage.verifyField(recurringTicketListPage.priorityFirstRow, data.categoryWiseRecurringTicket.priority, "Priority");
            //this scrolling start prioroty to start date
            await recurringTicketListPage.scrollToStartDateFirstRow()
            await recurringTicketListPage.verifyField(recurringTicketListPage.ocuursFirstRow, data.categoryWiseRecurringTicket.occurs, "Occurs")
            await recurringTicketListPage.verifyField(recurringTicketListPage.customDaysFirstRow, "", "Custom Days")
            // await recurringTicketListPage.verifyStartDate();
            await recurringTicketListPage.verifyField(recurringTicketListPage.endDateFirstRow, "", "End Date");
            // await recurringTicketListPage.verifyEndDate();
            await recurringTicketListPage.verifyField(recurringTicketListPage.ticketCreateBeforeFirstRow, data.categoryWiseRecurringTicket.ticketBeforeDropdown, "Create Ticket before");
            await page.waitForTimeout(2000);
            // await recurringTicketListPage.verifyField(recurringTicketListPage.activityDurationDaysFirstRow, data.categoryWiseRecurringTicket.activityDurationDays, "Activity Duration(Days)")

            //scrolling start end date to create next ticket on
            await recurringTicketListPage.scrollToCreateNextTicketOnFirstRow();
             await recurringTicketListPage.verifyField(recurringTicketListPage.activityDurationDaysFirstRow, data.categoryWiseRecurringTicket.activityDurationDays, "Activity Duration(Days)")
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


        await test.step('verify general ticket create, its shown in manage ticket list page', async () => {
            // await leftNav.goToAddEquipment();
            await manageTicketListPage.gotoManageTickets();
            await page.waitForTimeout(3000)

            await recurringTicketsPage.selectDefaultView('Default View')
            // first sroll ticket group to details - and apply filter
            await manageTicketListPage.scrollToTicketGroupFirstRow();
            // await manageTicketListPage.fillFilterDetailsValue(uniqueDescription);
            await page.waitForTimeout(2000);
            await manageTicketListPage.verifyField(manageTicketListPage.detailsFirstRow, uniqueDescription, "Details");
            await manageTicketListPage.verifyField(manageTicketListPage.priorityFirstRow, data.categoryWiseRecurringTicket.priority, "Priority")
            await manageTicketListPage.verifyField(manageTicketListPage.detailsFirstRow, uniqueDescription, "Details");
            // await manageTicketListPage.verifyField(manageTicketListPage.detailsFirstRow, "AUTO1782884787308", "Details");
            await manageTicketListPage.verifyField(manageTicketListPage.reportedByFirstRow, data.validUser.usernamewithemail, "Reported By")
            await manageTicketListPage.verifyField(manageTicketListPage.assigneeFirstRow, "", "Assigned To")
            await manageTicketListPage.verifyField(manageTicketListPage.serverityFirstRow, data.categoryWiseRecurringTicket.serverity, "Severity")
            // await manageTicketListPage.verifyDateTimeNearNow(manageTicketListPage.createDateTimeTicketOnFirstRow, "Created Date & Time")
            // await manageTicketListPage.verifyDateTimeNearNow(manageTicketListPage.reportedDateFirstRow, "Reported Date");
            await manageTicketListPage.verifyDateIsToday(manageTicketListPage.createDateTimeTicketOnFirstRow, "Created Date & Time")
            await manageTicketListPage.scrollToTicketServerityToCustomUserFirstRow();
            await manageTicketListPage.fillFilterRecurringNoValue(recurringNo);
            await manageTicketListPage.verifyDateIsToday(manageTicketListPage.reportedDateFirstRow, "Reported Date");
            await manageTicketListPage.verifyRecurringNoNotBlank();
            manageTicketRecurringNo = await manageTicketListPage.getRecurringNo();
            // Print to console 
            console.log(`Manage ticket Recurring Number: ${manageTicketRecurringNo}`);
            // await expect(recurringNo).toBe(manageTicketRecurringNo);


            await manageTicketListPage.verifyField(manageTicketListPage.notifyReportedBy, "Yes", "Notify Reported By")
            await manageTicketListPage.verifyField(manageTicketListPage.equipmentTypeFirstRow, data.categoryWiseRecurringTicket.equipmentType, "Equipment Type")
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
            await manageTicketListPage.verifyField(manageTicketListPage.remarksFirstRow, data.manageTicket.remarks, "Remarks")
            await manageTicketListPage.verifyField(manageTicketListPage.ticketCloseFirstRow, "", "Ticket Close Attachments")
            await manageTicketListPage.scrollToRemarksToStatus();
            await manageTicketListPage.verifyField(manageTicketListPage.assetFirstRow, uniqueDescription, 'Asset');
            await manageTicketListPage.verifyField(manageTicketListPage.equipmentLocationFirstRow, data.categoryWiseRecurringTicket.equipmentLocation, 'Equipment Location')
            // await manageTicketListPage.verifyField(manageTicketListPage.statusFirstRow, "Assigned", "Status");
            await manageTicketListPage.verifyField(manageTicketListPage.statusFirstRow, data.categoryWiseRecurringTicket.manageTicketStatus, "Status");
            await manageTicketListPage.verifyField(manageTicketListPage.ticketTypeFirstRow, data.categoryWiseRecurringTicket.issueType, "Ticket Type");
            await manageTicketListPage.verifyField(manageTicketListPage.ticketGroupFirstRow, data.categoryWiseRecurringTicket.ticketGroup, "Ticket Group");


        })



    })


    // //one time create


    test('user should be able to create category wise recurring tickets occurs - one time', async ({ page, data, homePage }) => {

        const leftNav = new LeftNavigationBar(page);

        const createCategoryWiseRecurringTickets = new CategoryWiseRecurringTicketsPage(page);
        const categoryWiseRecurringTicketGrid = new CategoryWiseRecurringTicketsListPage(page);
        const addEquipment = new AddEquipmentPage(page);
        const equipmentListPage = new EquipmentListPage(page);
        const recurringTicketsPage = new RecurringTicketsPage(page);
        const recurringTicketListPage = new RecurringTicketListPage(page);
        const manageTicketListPage = new ManageTicketListPage(page);
        const ticketTypePage = new TicketTypePage(page);
        const createLocationPage = new CreateLocationsPage(page)
        const equipmentTypePage = new CreateEquipmentTypePage(page);



        let uniqueDescriptionName: string = '';
        let ticketNo: string = '';
        let equipmentID: string = '';
        let recurringNo: string = "";
        let manageTicketRecurringNo: string = "";

        await test.step('Get unique description', async () => {
            uniqueDescriptionName = await createCategoryWiseRecurringTickets.getUniqueDescription(); // Generate unique description and store in variable;
        });

        let uniqueDescription = uniqueDescriptionName;

       
       
        let uniqueLocation: string = '';

        await test.step('Get unique description', async () => {
            uniqueLocation = await createLocationPage.getUniqueDescription(); // Generate unique description and store in variable;
        });

        let uniqueLocationName = uniqueLocation;
        // let uniqueLocationName = "ALT1792740378980";
    


        // // location add - 
        await test.step('create location', async () => {

            await leftNav.goToAddEquipment();
            // await addEquipment.enterEquipmentName(uniqueLocation);
            await createLocationPage.gotoLocation();
            await createLocationPage.clickCreateButton();
            // await createLocationPage.verifyModelTille();
            await page.waitForTimeout(5000);
            await createLocationPage.enterLocationName(uniqueLocationName);
            await createLocationPage.enterLocationCode(uniqueLocationName);
            await createLocationPage.enterDescription(uniqueLocationName);
            await createLocationPage.selectPrimaryLocationhead(data.location.primaryLocationhead)
            await createLocationPage.enterAddressLine1(uniqueLocationName)
            await createLocationPage.enterAddressLine2(uniqueLocationName)
            await createLocationPage.enterCountry(data.location.country)
            await createLocationPage.enterRegion(data.location.region)
            await createLocationPage.enterSubRegion(data.location.subRegion)
            await createLocationPage.enterCity(data.location.city)
            await createLocationPage.enterPostCode(data.location.postCode);
            await createLocationPage.selectAlternateLocationHead(data.location.alternateLocationHead)
            await createLocationPage.setInventoryLocationToggel(true);
            await createLocationPage.selectCostCenter(data.location.costCenter);
            await createLocationPage.selectUsers(data.location.users)
            // await createLocationPage.clicklocationNameLocalizationInfoSection()
            // await createLocationPage.enterlocalizedLocationName(data.location.locationName);
            // await createLocationPage.selectLangauge(data.location.language);
            await createLocationPage.save();
            await createLocationPage.verifyToast('Done!', 'Information has been saved successfully');
        })

        //create equipment type

        //  create equipment type
        // Declare requisitionNumber at test scope so it can be reused in later steps
        let uniqueCategory: string = '';
        await test.step('Get unique description', async () => {
            uniqueCategory = await equipmentTypePage.getUniqueDescription(); // Generate unique description and store in variable;
        });

        let uniqueCategoryName = uniqueCategory;
        //  let uniqueCategoryName = "ACATE1792740406367";

        let uniqueCategoryCode: string = '';
        await test.step('Get unique description', async () => {
            uniqueCategoryCode = await equipmentTypePage.getUniqueDescription(); // Generate unique description and store in variable;
        });
      
        // // Add Equipment Type
        await test.step('create Equipment Type', async () => {
            //   await leftNav.goToAddEquipment();
            await equipmentTypePage.gotoEquipmentType();
            await equipmentTypePage.clickCreateButton();
            await equipmentTypePage.verifyModalVisible();
            await page.waitForTimeout(5000);
            await equipmentTypePage.enterCategoryName(uniqueCategoryName);
            await equipmentTypePage.enterCategoryCode(uniqueCategoryCode);

            await equipmentTypePage.enableCascade();
            await equipmentTypePage.enableInventory();
            // await equipmentTypePage.enableLinkedAssets();
            await equipmentTypePage.clickFinancialInfoSection();
            await equipmentTypePage.fillEndOfLifeInput(data.equipmentType.endOfLife);
            await equipmentTypePage.selectEndOfLife(data.equipmentType.endOfLifeType);
            await equipmentTypePage.fillDepreciationInput(data.equipmentType.depreciationPercent);
            await equipmentTypePage.fillScrapValueInput(data.equipmentType.scrapValue);
            await equipmentTypePage.selectScrapValueType(data.equipmentType.scrapValueType);
            // await equipmentTypePage.clickCategoryInfoSection();
            // await equipmentTypePage.addLocalizationCategoryNameInput(data.equipmentType.categoryNameforLanguage)
            // await equipmentTypePage.selectLangauge(data.equipmentType.language);
            await equipmentTypePage.saveAndVerify();
            await equipmentTypePage.verifyToast('Done!', 'Information has been saved successfully');


        })



        // await leftNav.goToAddEquipment();

        //ticket type add 
        await test.step('ticket type update', async () => {
            await ticketTypePage.gotoTicketTypePage();
            await page.waitForTimeout(2000);
            await ticketTypePage.fillTicketTypeInput('Ticket Type Automation')
            await page.waitForTimeout(5000);
            await ticketTypePage.verifyField(ticketTypePage.ticketTypeFirstRow, "Ticket Type Automation", "Ticket Type")
            await ticketTypePage.clickOnEditButton();
            await page.waitForTimeout(2000);
            await ticketTypePage.verifyOnUpdatePageHeading();
            const ticketTypeName = await ticketTypePage.getInputValue(ticketTypePage.ticketTypeInput)
            console.log('ticket type ---', ticketTypeName)
            expect('Ticket Type Automation').toBe(ticketTypeName);
            await page.waitForTimeout(5000);
            await ticketTypePage.clickOnEquipmentTypeAllSelectIcon();
            await page.waitForTimeout(2000);
            await ticketTypePage.clickOnLocationAllSelectIcon();
            await page.waitForTimeout(2000);
            // await ticketTypePage.clickOnCancelButton();
            await ticketTypePage.clickOnUpdateButton();
            await ticketTypePage.verifyToast('Done!', 'Information has been saved successfully')
            await page.waitForTimeout(2000);
            await ticketTypePage.fillTicketTypeInput('Ticket Type Automation')
            await ticketTypePage.verifyField(ticketTypePage.ticketTypeFirstRow, "Ticket Type Automation", "Ticket Type")




        })


         // fill form of category wise recurring tickets
        await test.step('fill form of category wise recurring tickets', async () => {
            //  await leftNav.goToAddEquipment();
            await createCategoryWiseRecurringTickets.gotoCategoryTickets();
           await page.waitForTimeout(8000);
            await createCategoryWiseRecurringTickets.selectIssueTypeDropdown(data.categoryWiseRecurringTicket.issueType);
            // await createCategoryWiseRecurringTickets.selectEquipmentTypeDropdown(data.categoryWiseRecurringTicket.equipmentTypeOneTime);
            // await createCategoryWiseRecurringTickets.selectEquipmentLocationDropdown(data.categoryWiseRecurringTicket.equipmentLocationOneTime);
            await page.waitForTimeout(2000);
              await createCategoryWiseRecurringTickets.selectEquipmentTypeDropdown(uniqueCategoryName);
            await page.waitForTimeout(2000);
            await createCategoryWiseRecurringTickets.selectEquipmentLocationDropdown(uniqueLocationName);
            await page.waitForTimeout(2000);
            await createCategoryWiseRecurringTickets.selectTicketGroupDropdown(data.categoryWiseRecurringTicket.ticketGroup);
            await page.waitForTimeout(2000);
            //  await createCategoryWiseRecurringTickets.selectAssignedToDropdown(data.categoryWiseRecurringTicket.assignedTo)
            //  await page.waitForTimeout(5000);
            await createCategoryWiseRecurringTickets.selectPriorityDropdown(data.categoryWiseRecurringTicket.priority);
            await createCategoryWiseRecurringTickets.selectServerityDropdwon(data.categoryWiseRecurringTicket.serverity);
            await createCategoryWiseRecurringTickets.fillDescription(uniqueDescription);
            //    await createCategoryWiseRecurringTickets.selectOccursDropdwon('Daily');
            await createCategoryWiseRecurringTickets.selectOccursDropdwon(data.categoryWiseRecurringTicket.occursOneTime);

            await createCategoryWiseRecurringTickets.selectTicketScheduleBasedOnDropdoown(data.categoryWiseRecurringTicket.ticketScheduleBased)
            await createCategoryWiseRecurringTickets.selectCreateTicketBeforeDropdown(data.categoryWiseRecurringTicket.ticketBeforeDropdown);
            await createCategoryWiseRecurringTickets.selectCreateNextTicketON('As per Completion date');
            await createCategoryWiseRecurringTickets.fillStartAfterDays(data.categoryWiseRecurringTicket.startAfterDays);
            await createCategoryWiseRecurringTickets.fillActivityDurationDays(data.categoryWiseRecurringTicket.activityDurationDays);
            await createCategoryWiseRecurringTickets.clickSaveButton()
            // await createCategoryWiseRecurringTickets.verifyToast('Done!', 'Information has been saved successfully');
            // await page.waitForTimeout(5000);
            await categoryWiseRecurringTicketGrid.selectDefaultView(data.categoryWiseRecurringTicket.defaultView)
            await page.locator('body').click();

        })

        // verify the grid of CWRT
        await test.step('verify the grid of CWRT', async () => {
        //    await categoryWiseRecurringTicketGrid.selectDefaultView('Default View')
            await page.waitForTimeout(5000);
            //  await categoryWiseRecurringTicketGrid.waitForGridToLoad();
            await categoryWiseRecurringTicketGrid.scrollToDescriptionFirstRow();
            await categoryWiseRecurringTicketGrid.fillFilterDescription(uniqueDescription);
            await categoryWiseRecurringTicketGrid.verifyField(categoryWiseRecurringTicketGrid.descriptionFirstRow, uniqueDescription, 'Description');
            await categoryWiseRecurringTicketGrid.verifyField(categoryWiseRecurringTicketGrid.occursFirstRow, data.categoryWiseRecurringTicket.occursOneTime, 'Occurs')
            await categoryWiseRecurringTicketGrid.verifyField(categoryWiseRecurringTicketGrid.customDaysFirstRow, "", "Custom Days")
            await categoryWiseRecurringTicketGrid.verifyField(categoryWiseRecurringTicketGrid.ticketScheduleBasedOnFirstRow, "Created Date", "Ticket Schedule Based On")
            await categoryWiseRecurringTicketGrid.scrollToCreateTicketBeforeFirstRow();
            await categoryWiseRecurringTicketGrid.verifyField(categoryWiseRecurringTicketGrid.uploadFilesFirstRow, "", "Upload Files")

            await categoryWiseRecurringTicketGrid.verifyField(categoryWiseRecurringTicketGrid.createTicketBeforeFirstRow, data.categoryWiseRecurringTicket.ticketBeforeDropdown, "Create ticket Before")
            await categoryWiseRecurringTicketGrid.verifyField(categoryWiseRecurringTicketGrid.startScheduleAfterDaysFirstRow, "0", "Start Schedule After (Days)");
            await categoryWiseRecurringTicketGrid.verifyField(categoryWiseRecurringTicketGrid.activityDurationDaysFirstRow, "1", "Start Schedule After (Days)");
            await categoryWiseRecurringTicketGrid.verifyField(categoryWiseRecurringTicketGrid.createNextTicketOnCompletionFirstRow, data.categoryWiseRecurringTicket.CreateNextTicketOnCompletion, "Create Next Ticket On Completion")

            await categoryWiseRecurringTicketGrid.scrollToEquipmentLocationFirstRow();
            await categoryWiseRecurringTicketGrid.verifyField(categoryWiseRecurringTicketGrid.issueTypeFirstRow, data.categoryWiseRecurringTicket.issueType, "Issue Type")
            await categoryWiseRecurringTicketGrid.verifyField(categoryWiseRecurringTicketGrid.equipmentTypeFirstRow, uniqueCategoryName, "Equipment Type")
            await categoryWiseRecurringTicketGrid.verifyField(categoryWiseRecurringTicketGrid.equipmentLocationFirstRow, uniqueLocationName, "Location")
            await categoryWiseRecurringTicketGrid.verifyField(categoryWiseRecurringTicketGrid.ticketGroupFirstRow, data.categoryWiseRecurringTicket.ticketGroup, "Ticket Group")
            await categoryWiseRecurringTicketGrid.verifyField(categoryWiseRecurringTicketGrid.assignedToFirstRow, data.categoryWiseRecurringTicket.assignedTo, "Assigned to")
            await categoryWiseRecurringTicketGrid.verifyField(categoryWiseRecurringTicketGrid.priorityFirstRow, data.categoryWiseRecurringTicket.priority, "Priority")
            await categoryWiseRecurringTicketGrid.verifyField(categoryWiseRecurringTicketGrid.serverityFirstRow, data.categoryWiseRecurringTicket.serverity, "Severity")
        })


        await test.step('Add Asset', async () => {
            await leftNav.goToAddEquipment();
            // await addEquipment.gotoAssetPage();
            await addEquipment.enterEquipmentName(uniqueDescription);
            // await addEquipment.selectEquipmentType(data.equipment.equipmentType);
            await page.waitForTimeout(3000);
            await addEquipment.selectEquipmentTypeDrop(uniqueCategoryName);
            await addEquipment.clickClearButtonForLocation();
            // await addEquipment.enterCurrentLocation(data.equipment.location);
            // await addEquipment.selectCurrentLocation(data.equipment.location);
            await addEquipment.selectCurrentLocation(uniqueLocationName);
            await addEquipment.enterEquipmentTagNumber(uniqueDescription);
            // await addEquipment.selectHomeLocation(data.equipment.homeLocation);
            await addEquipment.selectHomeLocation(uniqueLocationName);
            await addEquipment.selectStatus(data.equipment.status);
            await addEquipment.selectRevenueGroup(data.equipment.revenueGroup);
            await page.waitForTimeout(5000);
            // await addEquipment.clickOnAdditionalInfo();
            // await addEquipment.selectNLRListScope(data.categoryWiseRecurringTicket.NLRListScope);
            // await page.waitForTimeout(2000);
            // await addEquipment.selectNLR(data.categoryWiseRecurringTicket.NLR)
            await addEquipment.clickPurchaseInfoSection();
            await addEquipment.selectNotChargeable(data.equipment.notChargeable);
            await addEquipment.save();
            await createCategoryWiseRecurringTickets.verifyToast('Done!', 'Information has been saved successfully');
            // await addEquipment.saveAndVerify();
            await leftNav.clickAssetManagementMenu();
            // // verify this asset does exist in equipment list.
            await leftNav.clickEquipmentList();
            await equipmentListPage.selectDefaultView('Default View')
            await equipmentListPage.gotoEquipmentList();
            await equipmentListPage.enterEquipmentName(uniqueDescription);
            await equipmentListPage.verifyAsset(uniqueDescription);
        });


        // verify recurring ticket create its show in recurring ticktes grid
        await test.step('verify recurring ticket create its show in recurring ticktes grid', async () => {
            await recurringTicketsPage.gotoRecurringTickets();
            // await leftNav.goToRecurringTicketPage();

            // await recurringTicketsPage.selectAsset(uniqueDescription);
            await recurringTicketsPage.fillDescription(uniqueDescription);
            // await recurringTicketListPage.clickAssetFilterCell()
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
            await recurringTicketsPage.selectReportedBy('Support (support@pcsinfinity.in)')
            await recurringTicketsPage.clickOnCancleButton();
            await recurringTicketsPage.selectDefaultView(data.recurringTicket.defaultView)

            //   list verify 
            await recurringTicketListPage.fillFilterDesValue(uniqueDescription);
            await page.waitForTimeout(2000);
            await recurringTicketListPage.verifyField(recurringTicketListPage.descriptionFirstRow, uniqueDescription, "Description");

            await recurringTicketListPage.verifyField(recurringTicketListPage.assetFirstRow, uniqueDescription, "Asset");
            await recurringTicketListPage.verifyField(recurringTicketListPage.equipmentTypeFirstRow, data.categoryWiseRecurringTicket.equipmentTypeOneTime, "Equipment Type")
            await recurringTicketListPage.verifyField(recurringTicketListPage.equipmentLocationFirstRow, data.categoryWiseRecurringTicket.equipmentLocationOneTime, "Equipment Location")
            await recurringTicketListPage.verifyField(recurringTicketListPage.ticketTypeFirstRow, data.categoryWiseRecurringTicket.issueType, "Ticket Type")
            await recurringTicketListPage.verifyField(recurringTicketListPage.ticketGroupFirstRow, data.categoryWiseRecurringTicket.ticketGroup, "Ticket Group");
            //  this scrolling ticket group to priority
            await recurringTicketListPage.scrollToPriorityFirstRow()
            await recurringTicketListPage.verifyField(recurringTicketListPage.assigneeFirstRow, "", "Assignee");
            await recurringTicketListPage.verifyField(recurringTicketListPage.serverityFirstRow, data.categoryWiseRecurringTicket.serverity, "Serverity")
            await recurringTicketListPage.verifyField(recurringTicketListPage.priorityFirstRow, data.categoryWiseRecurringTicket.priority, "Priority");
            //this scrolling start prioroty to start date
            await recurringTicketListPage.scrollToStartDateFirstRow()
            await recurringTicketListPage.verifyField(recurringTicketListPage.ocuursFirstRow, data.categoryWiseRecurringTicket.occursOneTime, "Occurs")
            await recurringTicketListPage.verifyField(recurringTicketListPage.customDaysFirstRow, "", "Custom Days")
            // await recurringTicketListPage.verifyStartDate();
            await recurringTicketListPage.verifyField(recurringTicketListPage.endDateFirstRow, "", "End Date");
            // await recurringTicketListPage.verifyEndDate();
            await recurringTicketListPage.verifyField(recurringTicketListPage.ticketCreateBeforeFirstRow, data.categoryWiseRecurringTicket.ticketBeforeDropdown, "Create Ticket before");
            await recurringTicketListPage.verifyField(recurringTicketListPage.activityDurationDaysFirstRow, data.categoryWiseRecurringTicket.activityDurationDays, "Activity Duration(Days")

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
            await manageTicketListPage.verifyField(manageTicketListPage.priorityFirstRow, data.categoryWiseRecurringTicket.priority, "Priority")
            await manageTicketListPage.verifyField(manageTicketListPage.detailsFirstRow, uniqueDescription, "Details");
            // await manageTicketListPage.verifyField(manageTicketListPage.detailsFirstRow, "AUTO1782884787308", "Details");
            await manageTicketListPage.verifyField(manageTicketListPage.reportedByFirstRow, data.validUser.usernamewithemail, "Reported By")
            await manageTicketListPage.verifyField(manageTicketListPage.assigneeFirstRow, "", "Assigned To")
            await manageTicketListPage.verifyField(manageTicketListPage.serverityFirstRow, data.categoryWiseRecurringTicket.serverity, "Severity")
            // await manageTicketListPage.verifyDateTimeNearNow(manageTicketListPage.createDateTimeTicketOnFirstRow, "Created Date & Time")
            // await manageTicketListPage.verifyDateTimeNearNow(manageTicketListPage.reportedDateFirstRow, "Reported Date");
            await manageTicketListPage.verifyDateIsToday(manageTicketListPage.createDateTimeTicketOnFirstRow, "Created Date & Time")
            await manageTicketListPage.scrollToTicketServerityToCustomUserFirstRow();
             await manageTicketListPage.fillFilterRecurringNoValue(recurringNo);
            await manageTicketListPage.verifyDateIsToday(manageTicketListPage.reportedDateFirstRow, "Reported Date");
            await manageTicketListPage.verifyRecurringNoNotBlank();
            manageTicketRecurringNo = await manageTicketListPage.getRecurringNo();
            // Print to console 
            console.log(`Manage ticket Recurring Number: ${manageTicketRecurringNo}`);
            // await expect(recurringNo).toBe(manageTicketRecurringNo);


            await manageTicketListPage.verifyField(manageTicketListPage.notifyReportedBy, data.manageTicket.reportedBy, "Notify Reported By")
            await manageTicketListPage.verifyField(manageTicketListPage.equipmentTypeFirstRow, data.categoryWiseRecurringTicket.equipmentType, "Equipment Type")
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
            await manageTicketListPage.verifyField(manageTicketListPage.remarksFirstRow, data.manageTicket.remarks, "Remarks")
            await manageTicketListPage.verifyField(manageTicketListPage.ticketCloseFirstRow, "", "Ticket Close Attachments")
            await manageTicketListPage.scrollToRemarksToStatus();
            await manageTicketListPage.verifyField(manageTicketListPage.assetFirstRow, uniqueDescription, 'Asset');
            await manageTicketListPage.verifyField(manageTicketListPage.equipmentLocationFirstRow, data.categoryWiseRecurringTicket.equipmentLocation, 'Equipment Location')
            // await manageTicketListPage.verifyField(manageTicketListPage.statusFirstRow, "Assigned", "Status");
            await manageTicketListPage.verifyField(manageTicketListPage.statusFirstRow, data.categoryWiseRecurringTicket.manageTicketStatus, "Status");
            await manageTicketListPage.verifyField(manageTicketListPage.ticketTypeFirstRow, data.categoryWiseRecurringTicket.issueType, "Ticket Type");
            await manageTicketListPage.verifyField(manageTicketListPage.ticketGroupFirstRow, data.categoryWiseRecurringTicket.ticketGroup, "Ticket Group");


        })



    })

})