import {Page, expect, Locator} from '@playwright/test'

export class PurchaseRequisitionGridPage {
    readonly page : Page;
     // row locator
  readonly requisitionNumberLabel: Locator;
  readonly descriptionInput: Locator;
  readonly descriptionFilter: Locator;
  readonly descriptionColumnHeader: Locator;
  readonly descriptionInputFilter: Locator;
  readonly requestedForFirstRow : Locator;
  readonly locationFirstRow: Locator;
  readonly descriptionFirstRow: Locator;
  readonly requisitionFirstRow: Locator;
readonly statusFirstRow: Locator;


    constructor(page : Page) {
        this.page = page;
    this.descriptionInput = page.locator('xpath=//input[@name="description"]');
    this.requisitionNumberLabel = page.locator('xpath=(//span[text()="Requisition No"]/following::div[@aria-colindex="17"])[2]');
    this.descriptionFilter = page.locator('xpath=(//span[text()="Description"]/following::div[@aria-colindex="10"])[2]');
    this.descriptionColumnHeader = page.locator('xpath=//span[text()="Description"]');
    // this.locationFilter = page.locator('xpath=(//span[text()="Location"]/following::div[@aria-colindex="6"])[2]');
    this.descriptionInputFilter = page.locator('xpath=//input[@aria-label="Description Filter Input"]');
    // this.descriptionFirstRow = page.locator('xpath=(//span[text()="Description"]/following::div[@aria-colindex="10"])[1]');
    // this.RequisitionFirstRow = page.locator('xpath=(//span[text()="Requisition No"]/following::div[@aria-colindex="17"])[2]');

    this.descriptionFirstRow = page.locator('//div[@row-index="0"]//div[@col-id="100431"]');
    this.requisitionFirstRow = page.locator('//div[@row-index="0"]//div[@col-id="102975"]');
    this.locationFirstRow = page.locator('//div[@row-index="0"]//div[@col-id="100429"]');
    this.statusFirstRow = page.locator('//div[@row-index="0"]//div[@col-id="102977"]');
    this.requestedForFirstRow  = page.locator(`//div[@row-index = "0"]//div[@col-id="100430"]`)

    }
}