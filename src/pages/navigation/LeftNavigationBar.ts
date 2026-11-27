import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from '../BasePage'; // assuming your base page class is defined here
import { getLabels } from '../../utils/labelHelper';

export class LeftNavigationBar extends BasePage {
  readonly page: Page;
  readonly assetManagementMenu: Locator;
  readonly equipmentBookingMenu: Locator;
  readonly bookingSettingsLink: Locator;
  readonly newBooking: Locator;
  readonly bookings: Locator
  readonly addEquipmentMenu: Locator;
  readonly equipmentListMenu: Locator;
  readonly reportsMenu: Locator;
  readonly movementHistoryMenu: Locator;
  readonly movementSummary : Locator;
  readonly assetManagementChildReportsMenu: Locator;
  readonly requisitionMenu: Locator;
  readonly pendingRequestFulfilmentMenu: Locator;
  readonly billingTransactionsMenu: Locator;
  readonly requisitionManagementMenu: Locator;
  readonly purchaseOrderMenu: Locator;
  readonly lostFoundAssetMenu: Locator;
  readonly lostFoundEquipment: Locator;
  readonly systemLogs: Locator;
  readonly emailLogs: Locator;
  readonly searchbar: Locator;
  readonly administrationMenu: Locator;
  readonly applicationSettingsMenu: Locator;
  readonly equipmentType: Locator;
  readonly equipmentTypeConfigurationTable: Locator
  readonly uploadEquipmentTypeConfiguration: Locator;
  readonly movementHistory: Locator;
  readonly nlr : Locator;
  readonly nlrDetail : Locator;
  readonly ticketMenu : Locator;
  readonly recurringTicket : Locator;
  

  constructor(page: Page) {
    super(page); // call BasePage constructor
    this.page = page;

    const leftMenuLabels = getLabels('LeftMenu');
    // LeftMenu

    this.assetManagementMenu = page.locator(`xpath=(//span[text()="${leftMenuLabels.assetManagement}"]/parent::a)[1]`);
    this.equipmentBookingMenu = page.locator(`xpath=//span[text()="${leftMenuLabels.equipmentBooking}"]/parent::a`);
    this.bookingSettingsLink = page.locator(`xpath=//span[text()="${leftMenuLabels.bookingSettings}"]/parent::a[@data-menu="15396"]`);
    this.newBooking = page.locator(`xpath=//span[text()="${leftMenuLabels.newBooking}"]/parent::a`);
    this.bookings = page.locator(`xpath=//span[text()="${leftMenuLabels.bookings}"]/parent::a[@data-menu="15397"]`)
    this.addEquipmentMenu = page.locator(`xpath=//span[text()="${leftMenuLabels.addEquipment}"]/parent::a[@data-menu="1129"]`);
    this.equipmentListMenu = page.locator(`xpath=//span[text()="${leftMenuLabels.equipmentList}"]/parent::a[@data-menu="1136"]`);
    this.reportsMenu = page.locator(`xpath=//span[text()="${leftMenuLabels.reportsMenu}"]/parent::a`);
    this.movementHistoryMenu = page.locator(`xpath=//span[text()="${leftMenuLabels.movementHistory}"]/parent::a[@data-menu="1137"]`);
    this.assetManagementChildReportsMenu = page.locator(`xpath=//span[text()="${leftMenuLabels.reportsMenu}"]/parent::a/following::span[text()="${leftMenuLabels.assetManagement}"]/parent::a`);
    this.requisitionMenu = page.locator(`xpath=(//span[text()="${leftMenuLabels.requisition}"]/parent::a)[1]`);
    this.pendingRequestFulfilmentMenu = page.locator(`xpath=//span[text()="${leftMenuLabels.pendingRequestFulfilment}"]/parent::a`);
    this.billingTransactionsMenu = page.locator(`xpath=//span[text()="${leftMenuLabels.billingTransactions}"]/parent::a[@data-menu="50197"]`);
    this.requisitionManagementMenu = page.locator(`xpath=(//span[text()="${leftMenuLabels.requisitionManagement}"]/parent::a)[1]`);
    this.purchaseOrderMenu = page.locator(`xpath=(//span[text()="${leftMenuLabels.purchaseOrder}"]/parent::a)[1]`);
    this.lostFoundAssetMenu = page.locator(`xpath = //span[text() = "Lost/Found Asset"]/parent::a[1]`)
    this.lostFoundEquipment = page.locator(`xpath = //span[text() = "Lost/Found Equipment"]/parent::a[@data-menu="50425"]`);
    // this.systemLogs = page.locator(`xpath = (//span[text() = "${leftMenuLabels.systemLogs}"]/parent::a)[1]`);
    // this.systemLogs = page.locator('xpath = //span[text() = "System Logs"]/parent::a[1]')
    // this.emailLogs = page.locator(`xpath = (//span[text() = "${leftMenuLabels.emailLogs}"]/parent::a)[1]`);

    this.systemLogs = page.locator('xpath = //span[text() = "System Logs"]/parent::a[1]')
    this.emailLogs = page.locator('xpath=//span[text()="Email Logs"]/parent::a[@data-menu="14364"]')
    this.searchbar = page.locator(`xpath = //input[@id="menu-search" and @placeholder="Search" and @aria-label="Search"]`);
    // this.administrationMenu = page.locator(`xpath=(//span[text()="${leftMenuLabels.administration}"]/parent::a)[1]`);
    // this.applicationSettingsMenu = page.locator(`xpath=(//span[text()="${leftMenuLabels.applicationSettings}"]/parent::a)[1]`);
    // this.equipmentType = page.locator(`xpath=(//span[text()="${leftMenuLabels.equipmentType}"]/parent::a)[1]`);
    this.equipmentTypeConfigurationTable = page.locator(`xpath=//span[text()="${leftMenuLabels.equipmentTypeConfigurationTable}"]/parent::a`);
    this.uploadEquipmentTypeConfiguration = page.locator(`xpath = //span[text()="Upload Equipment Type Configuration"]/parent::a[@data-menu="50404"]`)


    this.administrationMenu = page.locator('span.menu-title:has-text("Administration")');
    // this.applicationSettingsMenu = page.locator('span.menu-title:has-text("Application Settings")');
    this.applicationSettingsMenu = this.page.getByText('Application Settings', { exact: true });

    this.equipmentType = page.locator('a[data-menu="1114"]');
    this.movementHistory = page.locator(`//span[text()="Movement History"]/parent::a[@data-menu="1137"]`);
    this.nlr = page.locator(`//span[text()= "${leftMenuLabels.NLR}"]/parent::a[@data-menu="15632"]`);
    this.nlrDetail = page.locator(`//span[text()= "${leftMenuLabels.NLRDetail}"]/parent::a[@data-menu="15633"]`)
    this.movementSummary = page.locator(`//span[text()= "Movement Summary"]/parent::a[@data-menu="3199"]`)

    this.ticketMenu = page.locator(`//span[text()="Ticket Management"]/parent::a`)
    this.recurringTicket = page.locator(`//span[text()="Recurring Tickets"]/parent::a[@data-menu="15490"]`)


  }

  /**
   * Navigate to Reservation Settings page
   */
  async goToReservationSettings(): Promise<void> {
    await this.click(this.assetManagementMenu);
    await this.click(this.equipmentBookingMenu);
    await this.click(this.bookingSettingsLink);
  }

  /**
   * Navigate to New Booking page
   */
  async goToNewBooking(): Promise<void> {
    await this.click(this.assetManagementMenu);
    await this.click(this.equipmentBookingMenu);
    await this.click(this.newBooking);
  }

  /**
   * Navigate to Bookings page
   */
  async clickBookings(): Promise<void> {
    if (await this.bookings.isVisible()) {
      await this.click(this.bookings);
    }
  }

  /**
 * Navigate to Asset Management menu
 */
  private async clickMenuWithFallback(locator: Locator): Promise<void> {
    try {
      await locator.waitFor({ state: 'visible', timeout: 5000 });
      await locator.click();
      return;
    } catch {
      await locator.click({ force: true }).catch(async () => {
        await locator.evaluate((element: HTMLElement) => element.click());
      });
    }
  }

  private async openMenuEntry(menu: Locator, menuLabel: string): Promise<void> {
    if (await menu.isVisible().catch(() => false)) {
      await this.clickMenuWithFallback(menu);
      return;
    }

    await this.searchbar.fill(menuLabel);
    const searchResult = this.page.locator(`xpath=(//span[normalize-space(.)="${menuLabel}"]/parent::a)[1]`);
    await searchResult.waitFor({ state: 'attached', timeout: 20000 }).catch(() => {});
    await this.clickMenuWithFallback(searchResult);
  }

  async clickAssetManagementMenu(): Promise<void> {
    if (await this.assetManagementMenu.isVisible().catch(() => false)) {
      await this.clickMenuWithFallback(this.assetManagementMenu);
    } else {
      await this.searchbar.fill('Asset Management');
      const fallback = this.page.locator('xpath=(//span[normalize-space(.)="Asset Management"]/parent::a)[1]');
      await fallback.waitFor({ state: 'attached', timeout: 20000 }).catch(() => {});
      await this.clickMenuWithFallback(fallback);
    }
    await this.page.waitForTimeout(3000); // Wait for 2 seconds to ensure the menu is fully loaded
  }

  async goToAddEquipment(): Promise<void> {
    await this.clickAssetManagementMenu();
    await this.openMenuEntry(this.addEquipmentMenu, 'Add Equipment');
  }

  async clickEquipmentList(): Promise<void> {
    
    await this.openMenuEntry(this.equipmentListMenu, 'Equipment List');
  }

   async clickEquipmentListLost(): Promise<void> {
    await this.clickAssetManagementMenu();
    await this.openMenuEntry(this.equipmentListMenu, 'Equipment List');
  }


  async goToEquipmentPage(): Promise<void> {
    await this.searchbar.fill('Add Equipment')
    await this.assetManagementMenu.waitFor({ state: 'visible', timeout: 2000 })
    await this.assetManagementMenu.click();
    await this.addEquipmentMenu.waitFor({ state: 'visible' })
    await this.addEquipmentMenu.click();
  }

  async goToEquipmentListPage(): Promise<void> {
    await this.searchbar.fill('equipment list')
    await this.assetManagementMenu.waitFor({ state: 'visible', timeout: 2000 })
    await this.assetManagementMenu.click();
    await this.equipmentListMenu.waitFor({ state: 'visible' })
    await this.equipmentListMenu.click()
  }

  /**
  * Navigate to Reservation Settings page
  */
  async goToReservationSettingsPage(): Promise<void> {
    await this.searchbar.fill('Booking Settings')
    await this.assetManagementMenu.waitFor({ state: 'visible', timeout: 2000 })
    await this.assetManagementMenu.click();
    // await this.click(this.assetManagementMenu);
    await this.equipmentBookingMenu.waitFor({ state: 'visible', timeout: 2000 })
    await this.equipmentBookingMenu.click();
    // await this.click(this.equipmentBookingMenu);
    await this.bookingSettingsLink.waitFor({ state: 'visible', timeout: 2000 })
    await this.bookingSettingsLink.click();
    // await this.click(this.bookingSettingsLink);
  }

  async goToMovementHistory(): Promise<void> {
    if (await this.reportsMenu.isVisible()) {
      await this.click(this.reportsMenu);
      await this.click(this.assetManagementChildReportsMenu);
      await this.click(this.movementHistoryMenu);
    }
  }

  async goToPendingRequestFulfilment(): Promise<void> {
    if (!await this.pendingRequestFulfilmentMenu.isVisible()) {
      await this.click(this.requisitionMenu);
      await this.click(this.pendingRequestFulfilmentMenu);
    }
  }

  async goToBillingTransactions(): Promise<void> {
    if (!await this.equipmentBookingMenu.isVisible()) {
      await this.click(this.assetManagementMenu);
      if (!await this.billingTransactionsMenu.isVisible()) {
        await this.click(this.equipmentBookingMenu);
        await this.billingTransactionsMenu.click();
      } else {
        await this.click(this.billingTransactionsMenu);
      }
    } else {
      if (!await this.billingTransactionsMenu.isVisible()) {
        await this.click(this.equipmentBookingMenu);
        await this.billingTransactionsMenu.click();
      } else {
        await this.click(this.billingTransactionsMenu);
      }
    }
  }

  /**
   * Navigate to New Booking page
   */
  async goToPurchaseOrder(): Promise<void> {
    if (!await this.requisitionManagementMenu.isVisible()) {
      await this.click(this.requisitionManagementMenu);
    }
    //await this.click(this.assetManagementMenu);
    await this.click(this.purchaseOrderMenu);
  }

  async goToEmailLogs(): Promise<void> {
    await this.searchbar.fill('email logs')
    await this.systemLogs.waitFor({ state: 'visible', timeout: 2000 })
    await this.systemLogs.click();
    await this.emailLogs.waitFor({ state: 'visible' })
    await this.emailLogs.click()
    //  if (!await this.systemLogs.isVisible()) {
    //   await this.click(this.systemLogs);
    // }
    // await this.click(this.emailLogs);
  }

  async goToLostAndFoundPage(): Promise<void> {
    await this.searchbar.fill('lost')
    await this.lostFoundAssetMenu.waitFor({ state: 'visible', timeout: 2000 })
    await this.lostFoundAssetMenu.click();
    await this.lostFoundEquipment.waitFor({ state: 'visible' })
    await this.lostFoundEquipment.click();
  }


  //  
  async goToBookingPage(): Promise<void> {
    await this.searchbar.fill('lost')
    await this.lostFoundAssetMenu.waitFor({ state: 'visible', timeout: 2000 })
    await this.lostFoundAssetMenu.click();
    await this.lostFoundEquipment.waitFor({ state: 'visible' })
    await this.lostFoundEquipment.click();
  }


  // goToMovement
  async goToMovementHistoryPage(): Promise<void> {
    await this.searchbar.fill('movement history')
    await this.reportsMenu.waitFor({ state: 'visible', timeout: 2000 })
    await this.reportsMenu.click();
    await this.assetManagementChildReportsMenu.waitFor({ state: 'visible', timeout: 2000 })
    await this.assetManagementChildReportsMenu.click();
   await this.movementHistoryMenu.waitFor({ state: 'visible' })
    await this.movementHistoryMenu.click();
  }

  // goToMovementSummaryPage()
  async goToMovementSummaryPage(): Promise<void> {
    await this.searchbar.fill('movement summary')
    await this.reportsMenu.waitFor({ state: 'visible', timeout: 2000 })
    await this.reportsMenu.click();
    await this.assetManagementChildReportsMenu.waitFor({ state: 'visible', timeout: 2000 })
    await this.assetManagementChildReportsMenu.click();
    await this.movementSummary.waitFor({ state: 'visible' })
    await this.movementSummary.click();
  }
    


  async goToEquipmentTypeConfigurationTable(): Promise<void> {
    if (await this.equipmentTypeConfigurationTable.isVisible()) {
      // await this.click(this.assetManagementMenu);
      // await this.click(this.equipmentBookingMenu);
      await this.click(this.equipmentTypeConfigurationTable);
    }
  }

  async goToEquipmentTypeConfigurationTablePage(): Promise<void> {
    await this.searchbar.fill('Equipment Type Configuration Table')
    await this.assetManagementMenu.waitFor({ state: 'visible', timeout: 2000 })
    await this.assetManagementMenu.click();
    await this.equipmentBookingMenu.waitFor({ state: 'visible' })
    await this.equipmentBookingMenu.click();
    await this.click(this.equipmentTypeConfigurationTable);

  }

  async goToUploadEquipmentTypeConfiguration(): Promise<void> {

    if (await this.uploadEquipmentTypeConfiguration.isVisible()) {
      // await this.click(this.assetManagementMenu);
      // await this.click(this.equipmentBookingMenu);
      await this.click(this.uploadEquipmentTypeConfiguration);
    }
  }

    async goToRecurringTicketPage(): Promise<void> {
    await this.searchbar.fill('recurring tickets')
    await this.ticketMenu.waitFor({ state: 'visible', timeout: 2000 })
    await this.ticketMenu.click();
    await this.recurringTicket.waitFor({ state: 'visible' })
    await this.recurringTicket.click();
  }







  async gotoNLR() : Promise<void>{
    await this.searchbar.fill('NLR')
    // const assetManagementMenu = this.page.locator(`xpath = (//span[text()="Asset Management"]/parent::a)[1]`)
    // await assetManagementMenu.waitFor({ state: 'visible', timeout: 2000 })
    // await assetManagementMenu.click();
    const equipmentBookingMenu  = this.page.locator(`xpath = (//span[text()="Equipment Booking"]/parent::a)[1]`)
    await equipmentBookingMenu.waitFor({ state: 'visible' })
    await equipmentBookingMenu.click(); 
    await this.click(this.nlr);
  }

   async gotoNLRDetail() : Promise<void>{
      const equipmentBookingMenu  = this.page.locator(`xpath = (//span[text()="Equipment Booking"]/parent::a)[1]`)
    await equipmentBookingMenu.waitFor({ state: 'visible' })
    await equipmentBookingMenu.click(); 
    await this.click(this.nlrDetail);
    
  }



}
