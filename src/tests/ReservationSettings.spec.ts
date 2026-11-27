import { test, expect } from '../fixtures/authFixture';
import { LeftNavigationBar } from '../pages/navigation/LeftNavigationBar';
import { ReservationSettingsPage } from '../pages/reservationSettings/ReservationSettingsPage';
import { NewBookingPage } from '../pages/newbooking/NewBookingPage';
import { AddEquipmentPage } from 'pages/equipment/AddEquipmentPage';
import { CreateBookingPage } from 'pages/newbooking/CreateBookingPage';
import { BookingsFilterPage } from 'pages/newbooking/BookingsFilterPage';
import { EquipmentListPage } from 'pages/equipment/EquipmentListPage';

test.describe('Reservation Settings', () => {

  // // // // requesting homePage fixture triggers login
  // test('User should configure reservation settings successfully', async ({ page, data, homePage }) => {

  //   // Initialize page objects
  //   const leftNav = new LeftNavigationBar(page);
  //   const reservationPage = new ReservationSettingsPage(page);

  //   await test.step('Navigate to Reservation Settings page', async () => {
  //     await leftNav.goToReservationSettings();;
  //   });

  //   await test.step('Verify that reserved status page is displayed', async () => {
  //     await reservationPage.general.verifyPageLoaded();
  //   });

  //   await test.step('Select reserved status', async () => {
  //     await reservationPage.general.selectReservedStatus(
  //       data.reservationSettings.reservedStatus
  //     );
  //   });

  //   await test.step('Select exclude equipment by status', async () => {
  //     await reservationPage.general.selectExcludeEquipmentByStatus(
  //       data.reservationSettings.excludeEquipmentStatus
  //     );
  //   });

  //   await test.step('Select exclude equipment asset under below conditions', async () => {
  //     await reservationPage.general.selectExcludeAssetUnderBelowConditions(
  //       data.reservationSettings.excludeAssetConditions
  //     );
  //   });

  //   await test.step('Select exclude equipment type while reservation', async () => {
  //     await reservationPage.general.selectExcludeEquipmentTypeReservation(
  //       data.reservationSettings.excludeEquipmentType
  //     );
  //   });

  //   await test.step('Enable billing for consumables', async () => {
  //     if (data.reservationSettings.showBillingForConsumables) {
  //       await reservationPage.general.enableBillingForConsumables();
  //     }
  //   });

  //   await test.step('Configure billing data', async () => {
  //     await reservationPage.billingConfig.openBillingConfiguration();
  //     await reservationPage.billingConfig.selectLocation(
  //       data.reservationSettings.billingData.location
  //     );

  //   await reservationPage.billingConfig.enterNoOfDays(
  //       data.reservationSettings.billingData.numberOfDays
  //     );
  //   });

  //   await test.step('Click billing ERP email To section', async () => {
  //     await reservationPage.billingEmail.clickBillingERPEmailTo();
  //   });

  //   await test.step('Select billing ERP email recipients', async () => {
  //     await reservationPage.billingEmail.selectEmails(
  //       data.reservationSettings.billingData.billingEmails
  //     );
  //   });

  //   await test.step('Save reservation settings', async () => {
  //     await reservationPage.save();
  //   });

  //   await test.step('Verify View details reservation settings', async () => {
  //     await reservationPage.openViewDetails();
  //     await reservationPage.viewDetails.verifyReservedStatus(
  //       data.reservationSettings.reservedStatus
  //     );
  //     await reservationPage.viewDetails.verifyExcludeEquipmentStatus(
  //       data.reservationSettings.excludeEquipmentStatus
  //     );
  //     await reservationPage.viewDetails.verifyExcludeAssetConditions(
  //       data.reservationSettings.excludeAssetConditions
  //     );
  //     const expectedBillingForConsumables = data.reservationSettings.showBillingForConsumables ? 'Yes' : 'No';
  //     await reservationPage.viewDetails.verifyBillingForConsumables(
  //       expectedBillingForConsumables as 'Yes' | 'No'
  //     );
  //   });

  //    await test.step('Verify Edit details reservation settings', async () => {
  //     await reservationPage.openEditDetails();

  //     await reservationPage.editDetails.verifyReservedStatus(
  //       data.reservationSettings.reservedStatus
  //     );

  //     await reservationPage.editDetails.verifyExcludeEquipmentStatusTypes(
  //       data.reservationSettings.excludeEquipmentStatus
  //     );

  //     await reservationPage.editDetails.verifyExcludeAssetConditions(
  //       data.reservationSettings.excludeAssetConditions
  //     );

  //   /*  const expectedBillingForConsumables = data.reservationSettings.showBillingForConsumables ? 'Yes' : 'No';
  //     await reservationPage.editDetails.verifyBillingForConsumables(
  //       expectedBillingForConsumables as 'Yes' | 'No'
  //     );*/

  //     await reservationPage.editDetails.selectExcludeEquipmentByStatus(
  //       data.reservationSettings.excludeEquipmentStatusUpdate
  //     );

  //     await reservationPage.editDetails.Update();


  //   });

  // });


  // // // Assets that are excluded based on condition, status, or equipment type should not appear in the Booking list
  // test('Assets that are excluded based on condition, status, or equipment type should not appear in the Booking list.', async ({ page, data, homePage }) => {

  //   // Initialize page objects
  //   const leftNav = new LeftNavigationBar(page);
  //   const reservationPage = new ReservationSettingsPage(page);

  //   await test.step('Navigate to Reservation Settings page', async () => {
  //     await leftNav.goToReservationSettings();
  //   });

  //   await test.step('Verify that reserved status page is displayed', async () => {
  //     await reservationPage.general.verifyPageLoaded();
  //   });

  //   await test.step('Select reserved status', async () => {
  //     const reservationData = data?.reservationSettingsCase;
  //     console.log('----- DEBUG START -----');
  //     // console.log('FULL DATA:', JSON.stringify(data, null, 2));
  //     console.log('DATA KEYS:', Object.keys(data));
  //     console.log('reservationSettingsCase:', data?.reservationSettingsCase);
  //     // console.log('ReservationSettingsCase:', data?.ReservationSettingsCase);
  //     console.log('----- DEBUG END -----');
  //     if (!reservationData) {
  //       throw new Error('reservationSettingsCase is missing in test data');
  //     }

  //     await reservationPage.general.selectReservedStatus(
  //       reservationData.reservedStatus
  //     );
  //     await reservationPage.general.selectReservedStatus(
  //       data.reservationSettingsCase.reservedStatus
  //     );
  //   });

  //   await test.step('Select exclude equipment by status', async () => {
  //     await reservationPage.general.selectExcludeEquipmentByStatus(
  //       data.reservationSettingsCase.excludeEquipmentStatus
  //     );
  //   });

  // })

 






  //  Assets that belong to the same location and category should be displayed in the booking list 
    test('Assets that belong to the same location and category should be displayed in the list.', async ({ page, data, homePage }) => {

      // Initialize page objects
      const leftNav = new LeftNavigationBar(page);
      const reservationPage = new ReservationSettingsPage(page);

      // await test.step('Navigate to Reservation Settings page', async () => {
      //   await leftNav.goToReservationSettings();
      // });

      // await test.step('Verify that reserved status page is displayed', async () => {
      //   await reservationPage.general.verifyPageLoaded();
      // });

      // await test.step('Select reserved status', async () => {
      //   const reservationData = data?.reservationSettingsCase;
      //   console.log('----- DEBUG START -----');
      //   // console.log('FULL DATA:', JSON.stringify(data, null, 2));
      //   console.log('DATA KEYS:', Object.keys(data));
      //   console.log('reservationSettingsCase:', data?.reservationSettingsCase);
      //   // console.log('ReservationSettingsCase:', data?.ReservationSettingsCase);
      //   console.log('----- DEBUG END -----');
      //   if (!reservationData) {
      //     throw new Error('reservationSettingsCase is missing in test data');
      //   }

      //   await reservationPage.general.selectReservedStatus(
      //     reservationData.reservedStatus
      //   );
      //   await reservationPage.general.selectReservedStatus(
      //     data.reservationSettingsCase.reservedStatus
      //   );
      // });

      // await test.step('Select exclude equipment by status', async () => {
      //   await reservationPage.general.selectExcludeEquipmentByStatus(
      //     data.reservationSettingsCase.excludeEquipmentStatus
      //   );
      // });

      // await test.step('Select exclude equipment asset under below conditions', async () => {
      //   await reservationPage.general.selectExcludeAssetUnderBelowConditions(
      //     data.reservationSettingsCase.excludeAssetConditions
      //   );
      // });

      // await test.step('Select exclude equipment type while reservation', async () => {
      //   await reservationPage.general.selectExcludeEquipmentTypeReservation(
      //     data.reservationSettingsCase.excludeEquipmentType
      //   );
      // });

      //   await test.step('Configure billing data', async () => {
      //   await reservationPage.billingConfig.openBillingConfiguration();
      //   await reservationPage.billingConfig.selectLocation(
      //     data.reservationSettings.billingData.location
      //   );

      // await reservationPage.billingConfig.enterNoOfDays(
      //     data.reservationSettings.billingData.numberOfDays
      //   );
      // });

      // await test.step('Save reservation settings', async () => {
      //   await reservationPage.save();
      // });

      // await test.step('Verify View details reservation settings', async () => {
      //   await reservationPage.openViewDetails();
      //   await reservationPage.viewDetails.verifyReservedStatus(
      //     data.reservationSettingsCase.reservedStatus
      //   );
      //   await reservationPage.viewDetails.verifyExcludeEquipmentStatus(
      //     data.reservationSettingsCase.excludeEquipmentStatus
      //   );
      //   await reservationPage.viewDetails.verifyExcludeAssetConditions(
      //     data.reservationSettingsCase.excludeAssetConditions
      //   );



      // });

    
    
      await test.step('User should be able to create booking - verify No Assets available!', async () => {

        const leftNav = new LeftNavigationBar(page);
        const newBookingPage = new NewBookingPage(page);

        const bookingPage = new BookingsFilterPage(page);
        //  const createBookingPage = new CreateBookingPage(page);
        const addEquipment = new AddEquipmentPage(page);
        const equipmentListPage = new EquipmentListPage(page);


        // Declare requisitionNumber at test scope so it can be reused in later steps
        //let requisitionNumber: string = ''; 
        let uniqueDescription: string = '';

        await test.step('Get unique description', async () => {
          uniqueDescription = await addEquipment.getUniqueDescription(); // Generate unique description and store in variable;
        });

        await test.step('Add Asset', async () => {
          await leftNav.goToAddEquipment();
          await addEquipment.enterEquipmentName(uniqueDescription);
          await addEquipment.selectEquipmentTypeForBS(data.reservationSettingsCase.equipmentType);
          await addEquipment.clickClearButtonForLocation();
          await addEquipment.selectCurrentLocation(data.reservationSettingsCase.currentLocation);
          // await addEquipment.enterCurrentLocation(data.reservationSettingsCase.location);
          await addEquipment.enterEquipmentTagNumber(uniqueDescription);
          // await addEquipment.selectHomeLocation(data.reservationSettingsCase.location);
           await addEquipment.selectHomeLocation(data.equipment.homeLocation);
          await addEquipment.selectStatus(data.reservationSettingsCase.status);
          await addEquipment.selectRevenueGroup(data.reservationSettingsCase.revenueGroup);
          await addEquipment.clickPurchaseInfoSection();
          await addEquipment.selectNotChargeable(data.reservationSettingsCase.notChargeable);
          await addEquipment.save();
          await leftNav.clickAssetManagementMenu();

        });

        await test.step('Navigate to New Booking', async () => {
          await leftNav.goToNewBooking();

        });

        await test.step('Select location and equipment type', async () => {
           await newBookingPage.search.selectLocation(data.reservationSettings.billingData.location);
           await newBookingPage.search.selectBookingLocation(data.reservationSettingsCase.currentLocation)
          await newBookingPage.search.selectEquipmentType(data.reservationSettingsCase.bookingEquipmentType);
        });

        await test.step('Check availability', async () => {
          await newBookingPage.search.checkAvailability();
          // await newBookingPage.search.verifyErrorToast('No Assets available!')
        });

      });

    });



  // case - 4 Reserved Status-Checked out 
  // Reserved Status - Checked Out
  // Exclude equipments by status-Checkout for Maintainance
  // Show billings for consumable toogle -Yes
  // Exclude asset under below conditions-Damaged but functional
  // Booking Cancellation-All locations,cancellation-1 day after

  // Set Reminder to check in before due date-all locations-1 day before
  // Set Reminder to check out -all locations 1 day before
  // billing data configuration-all locations-0 no. of days
  // Billing sent erp email to location


  // test('Reserved Status-Checked out ', async ({ page, data, homePage }) => {
  //   // Initialize page objects
  //   const leftNav = new LeftNavigationBar(page);
  //   const reservationPage = new ReservationSettingsPage(page);

  //   await test.step('Navigate to Reservation Settings page', async () => {
  //     await leftNav.goToReservationSettings();
  //     // await leftNav.goToAddEquipment();
  //     await reservationPage.general.gotoReservationSetting();
  //   });

  //   await test.step('Verify that reserved status page is displayed', async () => {
  //     await reservationPage.general.verifyPageLoaded();
  //   });

  //   await test.step('Select reserved status - Checked Out', async () => {
  //     // await reservationPage.general.selectReservedStatus(data.reservationSettings.reservedStatus);
  //     await reservationPage.general.selectReservedStatus('Checked Out')
  //   });

  //   await test.step('Select exclude equipment by status - Checked Out for Maintenance ', async () => {
  //     // Checked Out for Maintenance
  //     await reservationPage.general.selectExcludeEquipmentByStatus(data.reservationSettings.excludeEquipmentStatus);


  //   });

  //   await test.step('Select exclude equipment asset under below conditions - Damaged but functional', async () => {
  //     await reservationPage.general.selectExcludeAssetUnderBelowConditions(data.reservationSettings.excludeAssetConditions);

  //   });

  //   await test.step('Select exclude equipment type while reservation', async () => {
  //     await page.waitForTimeout(5000)
  //     await reservationPage.general.selectExcludeEquipmentTypeReservation(
  //       data.reservationSettings.excludeEquipmentType
  //     );
  //   });

  //   await test.step('Enable billing for consumables', async () => {
  //     if (data.reservationSettings.showBillingForConsumables) {
  //       await reservationPage.general.enableBillingForConsumables();
  //     }
  //   });

  //   // Booking Cancellation 
  //   await test.step('Booking Cancellation', async () => {
  //     await reservationPage.general.ClickBookingCancellation();
  //   })

  //   await test.step('Booking Cancellation All location', async () => {
  //     await reservationPage.general.selectBookingCancellationAllLocation();

  //   })

  //   await test.step('Booking Cancellation Calanceltion Days', async () => {
  //     await reservationPage.general.selectBookingCancellationAfterDays('1 day after');
  //     // await reservationPage.general.selectCancellationAfterDays('1 day after');

  //   })

  //   //  Set Reminder to Check-in Before Due date
  //   await test.step('Set Reminder to Check-in Before Due date heading', async () => {
  //     await reservationPage.general.ClickSetRemindertoCheckInHeading();
  //   })

  //   await test.step('Set Reminder to Check-in All location', async () => {
  //     await reservationPage.general.selectSetRemindertoCheckInAllLocation();

  //   })

  //   await test.step('Reminder for Check-in Reminder Before Days', async () => {
  //     await reservationPage.general.selectSetRemindertoCheckInBeforeDays('1 day before');
  //     // await reservationPage.general.selectCancellationAfterDays('1 day after');

  //   })

  //   // Send Reminder for Checkout

  //   await test.step('Send Reminder for Checkout Heading', async () => {
  //     await reservationPage.general.ClickSetRemindertoCheckOutHeading();
  //   })

  //   await test.step('Send Reminder for Checkout All location', async () => {
  //     await reservationPage.general.selectSetRemindertoCheckOutAllLocation();

  //   })

  //   await test.step('Send Reminder for Checkout Reminder Before Days', async () => {
  //     await reservationPage.general.selectSetRemindertoCheckOutBeforeDays('1 day before');
  //     // await reservationPage.general.selectCancellationAfterDays('1 day after');

  //   })

  //   // Billing Data Configuration section

  //   await test.step('Billing Data Configuration heading', async () => {
  //     await reservationPage.general.ClickBillingDataConfigurationHeading();
  //   })

  //   await test.step('Billing Data Configurationlocation Select All location', async () => {
  //     await reservationPage.general.selectBillingDataConfigurationAllLocation();

  //   })



  //   await test.step('Configure billing data', async () => {

  //     await reservationPage.billingConfig.enterNoOfDays(data.reservationSettings.billingData.numberOfDays);
  //   });

  //   // await test.step('Configure billing data', async () => {
  //   //   await reservationPage.billingConfig.openBillingConfiguration();
  //   //   await reservationPage.billingConfig.selectLocation(
  //   //     data.reservationSettings.billingData.location
  //   //   );

  //   // await reservationPage.billingConfig.enterNoOfDays(
  //   //     data.reservationSettings.billingData.numberOfDays
  //   //   );
  //   // });
 
  //   //   Billing ERP Email To Section
  //   await test.step('Click billing ERP email To section', async () => {
  //     await reservationPage.billingEmail.clickBillingERPEmailTo();

  //   });

  //   await test.step('biiling Erp - select location', async () => {
  //     await reservationPage.billingConfig.selectBillingERPEmailToLocation(
  //       data.reservationSettings.billingData.billingERPMailLocation
  //     );

  //   })

  //   await test.step('Select billing ERP email recipients', async () => {
  //     await reservationPage.billingEmail.selectBillingErpEmailByRow(0, ["Faisal Hasan"]);
  //   });

  //   await test.step('clcik on billing erp mail plus icon ', async () => {
  //     await reservationPage.general.clickBillingErpMailPlusIcon();
  //   })

  //   await test.step('biiling Erp - select location second location', async () => {
  //     await reservationPage.billingConfig.selectBillingERPEmailToLocationSecond(
  //       data.reservationSettings.billingData.billingERPMailLocationSecond
  //     );
  //   })


  //   await test.step('Select billing ERP email recipients', async () => {
  //     // await reservationPage.billingEmail.selectEmails(
  //     //   data.reservationSettings.billingData.billingEmails
  //     // );
  //     // await reservationPage.billingEmail.selectBillingErpEmailTo([
  //     //   "Faisal Hasan"
  //     // ]);
  //     await reservationPage.billingEmail.selectBillingErpEmailByRow(1, ["Shreya Singh"]);
  //   });


  //   // Ticket Creation on Booking the Asset
  //   await test.step('Ticket Creation on Booking the Asset', async() => {
  //      await reservationPage.general.clickTicketCreationOnBookingAssetHeading()
  //   })
  
  //   // Is Pickup Location Required- No
  //   await test.step('Is pickup location required no', async() => {
  //     // await reservationPage.general.disableIsPickupLocationRequiredToggle();
  //     await reservationPage.general.verifyIsPickupLocationRequiredToggleOff();
  //   })

  //     await test.step('Ticket - select location first location', async () => {
  //     await reservationPage.billingConfig.selectTicketCreationLocationFirst(
  //       data.reservationSettings.billingData.ticketlocation
  //     );
  //   })

  //   // verify ticket type 
  //   await test.step('Verify ticket type - transfer Request', async() => {
  //     await reservationPage.general.verifyTicketType('Transfer Request');
   
  //   })

  
  //   // select Ticket Creation on Booking the Asset
  //   await test.step('Ticket Creation on Booking the Asset', async() => {
  //      await reservationPage.general.fillTicketCreationDays('4')
  //   })

  //   // verify severity 
  //   await test.step('', async() => {
  //      await reservationPage.general.verifySeverity('Medium')
  //   })

  //   // click  Plus Icon of Ticket Creation on Booking the Asset
  //   await test.step('click Plus Icon of Ticket Creation on Booking the Asset', async () => {
  //     await reservationPage.general.clickticketCreationBeforeDaysPlusIcon();
  //   })

  //   // select location 
  //     await test.step('Ticket - select location first location', async () => {
  //     await reservationPage.billingConfig. selectTicketCreationLocationSecond(
  //       data.reservationSettings.billingData.ticketlocation
  //     );
  //   })

  // // verify ticket type 
  //   await test.step('', async() => {
  //     await reservationPage.general.verifyTicketTypeSecondRow('Transfer Request');
  //   })

  
  //   // select Ticket Creation on Booking the Asset
  //   await test.step('Ticket Creation on Booking the Asset', async() => {
  //      await reservationPage.general.fillTicketCreationDays('3')
  //   })

  //   // verify severity 
  //   await test.step('', async() => {
  //      await reservationPage.general.verifySeveritySecondRow('Medium')
  //   })



 




  //   // await test.step('Save reservation settings', async () => {
  //   //   await reservationPage.save();
  //   // });

  //   // await test.step('Verify View details reservation settings', async () => {
  //   //   await reservationPage.openViewDetails();
  //   //   await reservationPage.viewDetails.verifyReservedStatus(
  //   //     data.reservationSettings.reservedStatus
  //   //   );
  //   //   await reservationPage.viewDetails.verifyExcludeEquipmentStatus(
  //   //     data.reservationSettings.excludeEquipmentStatus
  //   //   );
  //   //   await reservationPage.viewDetails.verifyExcludeAssetConditions(
  //   //     data.reservationSettings.excludeAssetConditions
  //   //   );
  //   //   const expectedBillingForConsumables = data.reservationSettings.showBillingForConsumables ? 'Yes' : 'No';
  //   //   await reservationPage.viewDetails.verifyBillingForConsumables(
  //   //     expectedBillingForConsumables as 'Yes' | 'No'
  //   //   );
  //   // });

  //   //  await test.step('Verify Edit details reservation settings', async () => {
  //   //   await reservationPage.openEditDetails();

  //   //   await reservationPage.editDetails.verifyReservedStatus(
  //   //     data.reservationSettings.reservedStatus
  //   //   );

  //   //   await reservationPage.editDetails.verifyExcludeEquipmentStatusTypes(
  //   //     data.reservationSettings.excludeEquipmentStatus
  //   //   );

  //   //   await reservationPage.editDetails.verifyExcludeAssetConditions(
  //   //     data.reservationSettings.excludeAssetConditions
  //   //   );

  //   // /*  const expectedBillingForConsumables = data.reservationSettings.showBillingForConsumables ? 'Yes' : 'No';
  //   //   await reservationPage.editDetails.verifyBillingForConsumables(
  //   //     expectedBillingForConsumables as 'Yes' | 'No'
  //   //   );*/

  //   //   await reservationPage.editDetails.selectExcludeEquipmentByStatus(
  //   //     data.reservationSettings.excludeEquipmentStatusUpdate
  //   //   );

  //   //   await reservationPage.editDetails.Update();


  //   // });


  // })












})
