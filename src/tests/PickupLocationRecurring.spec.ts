
import { test, expect } from '../fixtures/authFixture';
import { unlink } from 'fs';
import { LeftNavigationBar } from '../pages/navigation/LeftNavigationBar';
import { NewBookingPage } from '../pages/newbooking/NewBookingPage';
import { AddEquipmentPage } from 'pages/equipment/AddEquipmentPage';

import { ProjectSelectionModal } from 'pages/newbooking/ProjectSelectionModal';
import { RecurringTicketsPage } from 'pages/tickets/RecurringTicketsPage';
import { MyNewBookingPage } from 'pages/newbooking/MyNewBookingPage';
import { RecurringTicketListPage } from 'pages/tickets/RecurringTicketListPage';
import { ManageTicketListPage } from 'pages/tickets/ManageTicketListPage';
import { ManageTicketEditPage } from 'pages/tickets/ManageTicketEditPage';
import { ReservationSettingsPage } from 'pages/reservationSettings/ReservationSettingsPage';
import { CheckInCheckOutPage } from 'pages/checkOut/CheckInCheckOutPage';
import { CreateBookingPage } from 'pages/newbooking/CreateBookingPage';
import { BookingsFilterPage } from 'pages/newbooking/BookingsFilterPage';
import { EmailLogsPage } from 'pages/systemlogs/EmailLogsPage';



/**
 * Create Booking
 * --------------------------------
 */
test.describe('Create Recurring Ticket', () => {

  // // Reserved Status-Checked out
  //      test('Reserved Status-Checked out ', async ({ page, data, homePage }) => {
  //         // Initialize page objects
  //         const leftNav = new LeftNavigationBar(page);
  //         const reservationPage = new ReservationSettingsPage(page);

  //         await test.step('Navigate to Reservation Settings page', async () => {
  //         //  await leftNav.goToReservationSettings();
  //           await leftNav.goToAddEquipment();
  //            await leftNav.goToReservationSettingsPage();
  //           // await reservationPage.general.gotoReservationSetting();
  //         });

  //         await test.step('Verify that reserved status page is displayed', async () => {
  //           // await reservationPage.general.verifyPageLoaded();
  //           await reservationPage.general.verifyBookingSettingsHeading();
  //           await page.waitForTimeout(2000);
  //         });

  //         await test.step('Select reserved status - Checked Out', async () => {
  //           // await reservationPage.general.selectReservedStatus(data.reservationSettings.reservedStatus);
  //           await reservationPage.general.selectReservedStatus('Checked Out')
  //         });

  //         await test.step('Select exclude equipment by status - Checked Out for Maintenance ', async () => {
  //           // Checked Out for Maintenance
  //           await reservationPage.general.selectExcludeEquipmentByStatus(data.reservationSettings.excludeEquipmentStatus);


  //         });

  //         await test.step('Select exclude equipment asset under below conditions - Damaged but functional', async () => {
  //           await reservationPage.general.selectExcludeAssetUnderBelowConditions(data.reservationSettings.excludeAssetConditions);

  //         });

  //         // await test.step('Select exclude equipment type while reservation', async () => {
  //         //   await reservationPage.general.selectExcludeEquipmentTypeReservation(
  //         //     data.reservationSettings.excludeEquipmentType
  //         //   );
  //         // });

  //         await test.step('Enable billing for consumables', async () => {
  //           if (data.reservationSettings.showBillingForConsumables) {
  //             await reservationPage.general.enableBillingForConsumables();
  //           }
  //         });

  //         // Booking Cancellation 
  //         await test.step('Booking Cancellation', async () => {
  //           await reservationPage.general.ClickBookingCancellation();
  //         })

  //         await test.step('Booking Cancellation All location', async () => {
  //           await page.waitForTimeout(3000);
  //           await reservationPage.general.selectBookingCancellationAllLocation();

  //         })

  //         await test.step('Booking Cancellation Calanceltion Days', async () => {
  //           await reservationPage.general.selectBookingCancellationAfterDays('1 day after');
  //           // await reservationPage.general.selectCancellationAfterDays('1 day after');

  //         })

  //         //  Set Reminder to Check-in Before Due date
  //         await test.step('Set Reminder to Check-in Before Due date heading', async () => {
  //           await reservationPage.general.ClickSetRemindertoCheckInHeading();
  //         })

  //         await test.step('Set Reminder to Check-in All location', async () => {
  //           await page.waitForTimeout(3000);
  //           await reservationPage.general.selectSetRemindertoCheckInAllLocation();

  //         })

  //         await test.step('Reminder for Check-in Reminder Before Days', async () => {
  //           await reservationPage.general.selectSetRemindertoCheckInBeforeDays('1 day before');
  //           // await reservationPage.general.selectCancellationAfterDays('1 day after');

  //         })

  //         // Send Reminder for Checkout

  //         await test.step('Send Reminder for Checkout Heading', async () => {
  //           await reservationPage.general.ClickSetRemindertoCheckOutHeading();
  //         })

  //         await test.step('Send Reminder for Checkout All location', async () => {
  //           await page.waitForTimeout(3000);
  //           await reservationPage.general.selectSetRemindertoCheckOutAllLocation();

  //         })

  //         await test.step('Send Reminder for Checkout Reminder Before Days', async () => {
  //           await reservationPage.general.selectSetRemindertoCheckOutBeforeDays('1 day before');
  //           // await reservationPage.general.selectCancellationAfterDays('1 day after');

  //         })

  //         // Billing Data Configuration section

  //         await test.step('Billing Data Configuration heading', async () => {

  //           await reservationPage.general.ClickBillingDataConfigurationHeading();
  //         })

  //         await test.step('Billing Data Configurationlocation Select All location', async () => {
  //           await page.waitForTimeout(3000);
  //           await reservationPage.general.selectBillingDataConfigurationAllLocation();

  //         })



  //         await test.step('Configure billing data', async () => {

  //           await reservationPage.billingConfig.enterNoOfDays(data.reservationSettings.billingData.numberOfDays);
  //         });

  //         // await test.step('Configure billing data', async () => {
  //         //   await reservationPage.billingConfig.openBillingConfiguration();
  //         //   await reservationPage.billingConfig.selectLocation(
  //         //     data.reservationSettings.billingData.location
  //         //   );

  //         // await reservationPage.billingConfig.enterNoOfDays(
  //         //     data.reservationSettings.billingData.numberOfDays
  //         //   );
  //         // });

  //         //   Billing ERP Email To Section
  //         await test.step('Click billing ERP email To section', async () => {
  //           await reservationPage.billingEmail.clickBillingERPEmailTo();

  //         });

  //         await test.step('biiling Erp - select location', async () => {
  //           await reservationPage.billingConfig.selectBillingERPEmailToLocation(
  //             data.reservationSettings.billingData.billingERPMailLocation
  //           );

  //         })

  //         await test.step('Select billing ERP email recipients', async () => {
  //           await reservationPage.billingEmail.selectBillingErpEmailByRow(0, ["Faisal Hasan"]);
  //         });

  //         await test.step('clcik on billing erp mail plus icon ', async () => {
  //           await reservationPage.general.clickBillingErpMailPlusIcon();
  //         })

  //         await test.step('biiling Erp - select location second location', async () => {
  //           await reservationPage.billingConfig.selectBillingERPEmailToLocationSecond(
  //             data.reservationSettings.billingData.billingERPMailLocationSecond
  //           );
  //         })


  //         await test.step('Select billing ERP email recipients', async () => {
  //           // await reservationPage.billingEmail.selectEmails(
  //           //   data.reservationSettings.billingData.billingEmails
  //           // );
  //           // await reservationPage.billingEmail.selectBillingErpEmailTo([
  //           //   "Faisal Hasan"
  //           // ]);
  //           await reservationPage.billingEmail.selectBillingErpEmailByRow(1, ["Shreya Singh"]);
  //         });


  //         // Ticket Creation on Booking the Asset
  //         await test.step('Ticket Creation on Booking the Asset', async() => {
  //            await reservationPage.general.clickTicketCreationOnBookingAssetHeading()
  //         })

  //         // verify Pickup Location Required- No, after do pickup loction toggle icon yes
  //         await test.step('Is pickup location required no', async() => {
  //           // await reservationPage.general.disableIsPickupLocationRequiredToggle();
  //           await reservationPage.general.verifyIsPickupLocationRequiredToggleOff();
  //           await page.waitForTimeout(1000);
  //           await reservationPage.general.enableTicketCreationForPickupLocationToggle();
  //         })

  //           await test.step('Ticket - select location first location', async () => {
  //           await reservationPage.billingConfig.selectTicketCreationLocationFirst(
  //             data.reservationSettings.billingData.ticketlocation
  //           );
  //         })

  //         // verify ticket type 
  //         await test.step('Verify ticket type - transfer Request', async() => {
  //           await reservationPage.general.verifyTicketType('Transfer Request');

  //         })


  //         // select Ticket Creation on Booking the Asset
  //         await test.step('Ticket Creation on Booking the Asset', async() => {
  //            await reservationPage.general.fillTicketCreationDays('4')
  //         })

  //         // verify severity 
  //         await test.step('', async() => {
  //            await reservationPage.general.verifySeverity('Medium')
  //         })

  //         // click  Plus Icon of Ticket Creation on Booking the Asset
  //         await test.step('click Plus Icon of Ticket Creation on Booking the Asset', async () => {
  //           await reservationPage.general.clickticketCreationBeforeDaysPlusIcon();
  //         })

  //         // select location 
  //           await test.step('Ticket - select location first location', async () => {
  //           await reservationPage.billingConfig. selectTicketCreationLocationSecond(
  //             data.reservationSettings.billingData.ticketlocation
  //           );

  //             // await reservationPage.billingConfig. selectTicketCreationLocations(uniqueLocation);
  //         })

  //       // verify ticket type 
  //         await test.step('', async() => {
  //           await reservationPage.general.verifyTicketTypeSecondRow('Transfer Request');
  //         })


  //         // select Ticket Creation on Booking the Asset
  //         await test.step('Ticket Creation on Booking the Asset', async() => {
  //            await reservationPage.general.fillTicketCreationDays('3')
  //         })

  //         // verify severity 
  //         await test.step('', async() => {
  //            await reservationPage.general.verifySeveritySecondRow('Medium')
  //         })

  //       //  save button
  //        await test.step('Save reservation settings', async () => {
  //           await reservationPage.save();
  //         });

  //         // await test.step('Verify View details reservation settings', async () => {
  //         //   await reservationPage.openViewDetails();
  //         //   await reservationPage.viewDetails.verifyReservedStatus(
  //         //     data.reservationSettings.reservedStatus
  //         //   );
  //         //   await reservationPage.viewDetails.verifyExcludeEquipmentStatus(
  //         //     data.reservationSettings.excludeEquipmentStatus
  //         //   );
  //         //   await reservationPage.viewDetails.verifyExcludeAssetConditions(
  //         //     data.reservationSettings.excludeAssetConditions
  //         //   );
  //         //   const expectedBillingForConsumables = data.reservationSettings.showBillingForConsumables ? 'Yes' : 'No';
  //         //   await reservationPage.viewDetails.verifyBillingForConsumables(
  //         //     expectedBillingForConsumables as 'Yes' | 'No'
  //         //   );
  //         // });

  //         //  await test.step('Verify Edit details reservation settings', async () => {
  //         //   await reservationPage.openEditDetails();

  //         //   await reservationPage.editDetails.verifyReservedStatus(
  //         //     data.reservationSettings.reservedStatus
  //         //   );

  //         //   await reservationPage.editDetails.verifyExcludeEquipmentStatusTypes(
  //         //     data.reservationSettings.excludeEquipmentStatus
  //         //   );

  //         //   await reservationPage.editDetails.verifyExcludeAssetConditions(
  //         //     data.reservationSettings.excludeAssetConditions
  //         //   );

  //         // /*  const expectedBillingForConsumables = data.reservationSettings.showBillingForConsumables ? 'Yes' : 'No';
  //         //   await reservationPage.editDetails.verifyBillingForConsumables(
  //         //     expectedBillingForConsumables as 'Yes' | 'No'
  //         //   );*/

  //         //   await reservationPage.editDetails.selectExcludeEquipmentByStatus(
  //         //     data.reservationSettings.excludeEquipmentStatusUpdate
  //         //   );

  //         //   await reservationPage.editDetails.Update();


  //         // });


  //       })


  // User should be able to create Pickup Location Recurring Ticket
  test('User should be able to create Recurring Ticket', async ({ page, data, homePage }) => {

    const leftNav = new LeftNavigationBar(page);
    const newBookingPage = new NewBookingPage(page);
    const addEquipment = new AddEquipmentPage(page);
    const recurringTicketsPage = new RecurringTicketsPage(page);
    const recurringTicketListPage = new RecurringTicketListPage(page);
    const manageTicketListPage = new ManageTicketListPage(page);
    const manageTicketEditPage = new ManageTicketEditPage(page);
    const myNewBookingPage = new MyNewBookingPage(page);
    const createBookingPage = new CreateBookingPage(page);
    const checkInCheckOutPage = new CheckInCheckOutPage(page);
    const projectSelectionModalPage = new ProjectSelectionModal(page);
    const bookingPage = new BookingsFilterPage(page);
    const emailLogs = new EmailLogsPage(page)





    let recurringNo: string = '';
    let uniqueDescription: string = '';
    let nlr: string = '';
    let billingID: string = '';

    await test.step('Get unique description', async () => {
      uniqueDescription = await addEquipment.getUniqueDescription(); // Generate unique description and store in variable;
    });

    let uniqueName = uniqueDescription
    // let uniqueName = "AUTO1780578151817"

    console.log('Asset Name:', uniqueName);

    await leftNav.goToAddEquipment();
    // Add equipment 
    await test.step('Add Asset', async () => {
      // await leftNav.goToAddEquipment();
      await addEquipment.enterEquipmentName(uniqueName);
      //  await addEquipment.selectEquipmentType(data.equipment.equipmentType);
      await addEquipment.selectEquipmentTypeDropdown('Equipment Type', 'Automation_Category');
      //    await recurringTicketsPage.selectTextareaDropdownByLabel('Equipment Type', 'Automation_location_Chhaya');
      await addEquipment.clickClearButtonForLocation();
      await addEquipment.enterCurrentLocation(data.equipment.cuurentLocation);
      await addEquipment.enterEquipmentTagNumber(uniqueName);
      await addEquipment.selectHomeLocation(data.equipment.cuurentLocation);
      await addEquipment.selectStatus(data.equipment.status);
      await addEquipment.selectRevenueGroup(data.equipment.revenueGroup);
      await page.waitForTimeout(5000);
      // await addEquipment.clickOnAdditionalInfo()
      // await addEquipment.selectNLRListScope(data.equipment.NLRListScope);
      // await page.waitForTimeout(2000); // Wait for 5 seconds to ensure the page is fully loaded
      // await addEquipment.selectNLR(data.equipment.NLR);
      // await page.waitForTimeout(2000);
      // nlr = await addEquipment.getDropdownValue(addEquipment.NLRDropdown);
      // console.log('NLR value', nlr);
      // await page.waitForTimeout(2000);
      // await addEquipment.verifyDropdownValue(addEquipment.NLRDropdown, nlr);
      // await page.waitForTimeout(5000);
      await addEquipment.clickPurchaseInfoSection();
      await addEquipment.selectNotChargeable(data.equipment.notChargeable);
      await addEquipment.save();
      await leftNav.clickAssetManagementMenu();
    });




    await test.step('Navigate to New Booking', async () => {
      // await leftNav.goToNewBooking();
      await newBookingPage.search.gotoNewBooking()
    });

    await test.step('Select location and equipment type', async () => {
      // await newBookingPage.search.selectLocation(data.booking.location);
      // await newBookingPage.search.selectEquipmentType(data.booking.equipmentType);

      await recurringTicketsPage.selectTextareaDropdownByLabel('Location', 'Automation_location_Chhaya');
      await newBookingPage.search.selectEquipmentType(data.booking.equipmentType);
    });

    await test.step('Check availability', async () => {
      await newBookingPage.search.checkAvailability();
    });

    await test.step('Click on plus icon for equipment', async () => {
      //const uniqueDescription = await addEquipment.getUniqueDescription();
      await newBookingPage.grid.maximizeWindow();
      // await newBookingPage.grid.clickPlusIcon(uniqueDescription);
      await newBookingPage.grid.clickUniqueAssetPlusIcon(uniqueName);

    });

    await test.step('Add booking details for equipment', async () => {
      //const uniqueDescription = await addEquipment.getUniqueDescription();
      await page.waitForTimeout(10000);
      await createBookingPage.selectDates();
      // await createBookingPage.selectCurrentDates();
      // await createBookingPage.selectNextWeekDates();
      //uniqueDescription = await createBookingPage.getUniqueDescription();
      await createBookingPage.notes.fill(uniqueName); // Use the generated unique name as notes
      await createBookingPage.verifyPreFilledIsthiEequipmentBeingUsedOnaProject('×Yes')
      await createBookingPage.selectBillingFrequency('Daily');
      await createBookingPage.enableisPickupLocationRequiredToggle();
      await createBookingPage.selectPickUpLocation('Automation location test');
      const location = await createBookingPage.getLocationValue();

      console.log('Location:', location);

      // await createBookingPage.clcikEquipmentToBeReserved('AUTO1780578151817');

      // await checkInCheckOutPage.verifyNLRDropdown("NLR-AU-L-Chhaya | 12.00 AUD | Day");
      // nlr = await checkInCheckOutPage.getDropdownValue(checkInCheckOutPage.NLRDropdown);
      // console.log('NLR value', nlr);
      await page.waitForTimeout(2000);
      // await checkInCheckOutPage.verifyDropdownValue(checkInCheckOutPage.NLRDropdown, nlr);

      await createBookingPage.openProjectSelectionModal();
      await projectSelectionModalPage.filterByProjectNumber(data.booking.modalwindow.project);
      await projectSelectionModalPage.selectProjectRowbyNumber(data.booking.modalwindow.project);
      await projectSelectionModalPage.clickApplyButton();
      await page.waitForTimeout(2000);
      await createBookingPage.selectTask(data.booking.modalwindow.task);
      await page.waitForTimeout(2000);
      await createBookingPage.verifySelectedTaskValue('test (0001)');
      await page.waitForTimeout(2000);
      // await checkInCheckOutPage.verifyChargeableBehaviourDropdown("Not Chargeable");
      // await page.waitForTimeout(2000);
      // await checkInCheckOutPage.selectChargeableBehaviour("Not Chargeable");
      // await createBookingPage.saveButton.click();
      // ✅ Wait for Save button to be visible & enabled
      await expect(createBookingPage.saveButton).toBeVisible();
      await expect(createBookingPage.saveButton).toBeEnabled();

      await createBookingPage.saveButton.click();
      await createBookingPage.verifyToast('Done!', 'Information has been saved successfully');


    });

    await test.step('Click on Bookings', async () => {
      //  await leftNav.clickBookings();
      await bookingPage.gotoBookingPage()
    });

    await test.step('Click on Bookings', async () => {
      await leftNav.clickBookings();
      await bookingPage.gotoBookingPage()
    });

    await test.step('Verify booking in Bookings grid', async () => {
      // await leftNav.clickBookings();
      // await bookingPage.gotoBookingPage()
      await bookingPage.scrollToNotesFilter();
      await bookingPage.enterNotesFilter(uniqueName);
      await bookingPage.verifyField(bookingPage.bookingStatusFirstRow, 'Due for Check-Out', 'Booking Status');
      await bookingPage.scrollToBookingStatus()
      await bookingPage.verifyField(bookingPage.createdByFirstRow, data.validUser.user, "Created By")
      await bookingPage.verifyCreatedDateTime();
      await bookingPage.verifyBillingIdNotBlank();
      billingID = await bookingPage.getBillingId();
      // Print to console 
      console.log(`billingID Number: ${billingID}`);
      await bookingPage.verifyField(bookingPage.isThisEequipmentBeingUsedOnaProjectFirstRow, "Yes", "Is this equipment being used on a project?");
    });



    // //  verify the Recuuring Ticket Page
    await test.step('Recuuring Ticket Page', async () => {
      await recurringTicketsPage.gotoRecurringTickets();
      await recurringTicketsPage.selectAsset(uniqueName);
      await recurringTicketsPage.fillDescription(uniqueName)
      // await recurringTicketsPage.waitForAutoFillToComplete();
      await page.waitForTimeout(5000);


      // group - Adelaide (83 Pirie Street)
      await recurringTicketsPage.selectTicketGroup('automation group')
      await recurringTicketsPage.selectSeverity('High');
      await recurringTicketsPage.selectPriority('Medium1');
      await recurringTicketsPage.selectOccurs('Weekly');
      await recurringTicketsPage.selectCreateTicketbefore('On Completion of Ticket');
      // await recurringTicketsPage.fillActivityDurationDays('2');
      await recurringTicketsPage.selectCreateNextTicketON('As per Completion date')
      // await recurringTicketsPage.fillReportedDate();
      //   await recurringTicketsPage.chooseCreateNextTicketOn()
      await recurringTicketsPage.selectReportedBy('Support (support@pcsinfinity.in)')
      await recurringTicketsPage.selectDefaultView('Default View')


      //   list verify 
      //   list verify 
      await recurringTicketListPage.fillFilterDesValue(`Booking ${billingID} triggered the creation of this transfer request.`)
      await page.waitForTimeout(2000);
      await recurringTicketListPage.verifyField(recurringTicketListPage.descriptionFirstRow, `Booking ${billingID} triggered the creation of this transfer request.`, "Description");

      await recurringTicketListPage.verifyField(recurringTicketListPage.assetFirstRow, uniqueName, "Asset");
      await recurringTicketListPage.verifyField(recurringTicketListPage.equipmentTypeFirstRow, data.recurringTicket.equipmentType, "Equipment Type")
      // await recurringTicketListPage.verifyField(recurringTicketListPage.equipmentLocationFirstRow, data.recurringTicket.equipmentLocation, "Equipment Location")
      await recurringTicketListPage.verifyField(recurringTicketListPage.equipmentLocationFirstRow, "Automation_location_Chhaya", "Equipment Location");
      await recurringTicketListPage.verifyField(recurringTicketListPage.ticketTypeFirstRow, "Transfer Request ", "Ticket Type")
      await recurringTicketListPage.verifyField(recurringTicketListPage.ticketGroupFirstRow, data.recurringTicket.ticketGroup, "Ticket Group");
      //  this scrolling ticket group to priority
      await recurringTicketListPage.scrollToPriorityFirstRow()
      await recurringTicketListPage.verifyField(recurringTicketListPage.assigneeFirstRow, "", "Assignee");
      await recurringTicketListPage.verifyField(recurringTicketListPage.serverityFirstRow, "Medium", "Serverity")
      await recurringTicketListPage.verifyField(recurringTicketListPage.priorityFirstRow, "Medium1", "Priority");
      //this scrolling start prioroty to start date
      await recurringTicketListPage.scrollToStartDateFirstRow()
      await recurringTicketListPage.verifyField(recurringTicketListPage.ocuursFirstRow, "One Time", "Occurs")
      await recurringTicketListPage.verifyField(recurringTicketListPage.customDaysFirstRow, "0", "Custom Days")
      // await recurringTicketListPage.verifyStartDate();
      await recurringTicketListPage.verifyField(recurringTicketListPage.endDateFirstRow, "", "End Date");
      // await recurringTicketListPage.verifyEndDate();
      await recurringTicketListPage.verifyField(recurringTicketListPage.ticketCreateBeforeFirstRow, "Same day", "Create Ticket before");
      await recurringTicketListPage.verifyField(recurringTicketListPage.activityDurationDaysFirstRow, "0", "Activity Duration(Days")

      //scrolling start end date to create next ticket on
      await recurringTicketListPage.scrollToCreateNextTicketOnFirstRow();
      await recurringTicketListPage.verifyField(recurringTicketListPage.uploadFilesFirstRow, "", "Upload Files")
      //  await recurringTicketListPage.verifyField(recurringTicketListPage.nextDueDateFirstRow, "")
      //  await recurringTicketListPage.verifyField(recurringTicketListPage.reportedDateFirstRow, "")
      await recurringTicketListPage.verifyField(recurringTicketListPage.createNextTicketOnFirstRow, "Creationdate", "Create Next Ticket On")
      await recurringTicketListPage.verifyField(recurringTicketListPage.reportedByFirstRow, data.validUser.user, "Reported By")

      await recurringTicketListPage.verifyRecurringNoNotBlank();
      recurringNo = await recurringTicketListPage.getRecurringNumber();
      // Print to console 
      console.log(`Recurring Number: ${recurringNo}`);





    })

    // email verify ---Mail should trigger to booked for and booked by person'
    await test.step('Mail should trigger to booked for and booked by person', async () => {
      console.log('Mail should trigger to booked for and booked by person')
      // await leftNav.goToAddEquipment();
      await leftNav.goToEmailLogs();

      // await emailLogs.gotoemail();
      await emailLogs.enterEmailSubject(`Equipment Booking ${billingID} Created`);
      await emailLogs.verifyEmailSubject(`Equipment Booking ${billingID} Created`);
      await emailLogs.enterEmailTo(data.validUser.username);
      await emailLogs.verifyEmailTo(data.validUser.username);
      await emailLogs.verifyIsDelivered('No');
      await emailLogs.validatedeliveredDate();
      await emailLogs.validateRecordCreationDate();
      // await emailLogs.verifyCurrentDateTime(emailLogs.deliveredDateFirstRow, 'Delivered Date');
      // await emailLogs.verifyCurrentDateTime(emailLogs.RecordCreationDateFirstRow, 'Record Creation Date');
      await emailLogs.scrollToEmailToFilterInput();
      await emailLogs.verifyEmailCCFilter(data.validUser.emailCC);
    })
















  })



})