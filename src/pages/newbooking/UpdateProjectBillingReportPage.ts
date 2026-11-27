import { Page, Locator, expect } from '@playwright/test';
import { getDateWithOffset } from '../../utils/dateUtils';

/**
 * BookingsSearchSection
 * ----------------------
 * 
 */
export class UpdateProjectBillingReportPage {
  readonly page: Page;

  //labels and controls

  readonly plusIcon: Locator;
  readonly selectDropdown: Locator;
//  readonly projectOption: Locator
  readonly inputSearch: Locator;
 // readonly taskOption: Locator;
  readonly quantityInputRowOne: Locator;
  readonly quantityInputRowTwo: Locator;
  readonly saveButton: Locator;
  readonly projectDropdownFirstRow: Locator;
  readonly taskDropdownFirstRow: Locator;

  constructor(page: Page) {
    this.page = page;

  
    this.plusIcon = page.locator('xpath=(//div[text()="Project"]/following::i[@class="fas fa-plus"]/parent::a)[1]');
    this.selectDropdown = page.locator('xpath=(//div[text()="Project"]/following::span[@title="Select an option"])[1]');
    //this.projectOption = page.locator('xpath=(//div[text()="Project"]/following::li[text()="Project Faisal (PF-001)"])[1]');
    this.inputSearch = page.locator('xpath=(//div[text()="Project"]/following::input[@type="search"])[1]');
    //this.taskOption = page.locator('xpath=(//div[text()="Project"]/following::li[text()="Geotechnical Investigation - Hydrovac"])[1]');
    this.quantityInputRowOne = page.locator('xpath=(//div[text()="Project"]/following::input[@data-name="noOfDay"])[1]');
    this.quantityInputRowTwo = page.locator('xpath=(//div[text()="Project"]/following::input[@data-name="noOfDay"])[2]');
    this.saveButton = page.locator('xpath=//div[text()="Project"]/following::span[text()="Save"]/parent::button');
    this.projectDropdownFirstRow = page.locator('xpath=(//div[text()="Project"]//following::span[@class="selection"]/span/span)[1]');
    this.taskDropdownFirstRow = page.locator('xpath=(//div[text()="Project"]//following::span[@class="selection"]/span/span)[3]');
  }  

  async clickPlusIcon(): Promise<void> {
    await this.plusIcon.click();
    await this.page.waitForTimeout(5000);
  }

  async clickSelectDropdown(): Promise<void> {
    await this.selectDropdown.click();
  }

  async clickProjectDropdownFirstRow(): Promise<void> {
   await this.projectDropdownFirstRow.click();
   await this.page.waitForTimeout(2000);
  }

    async clickTaskDropdownFirstRow(): Promise<void> { 
    await this.taskDropdownFirstRow.click();
    await this.page.waitForTimeout(2000);
  }

  async clickProjectOption(projectValue:string): Promise<void> {
    this.page.waitForTimeout(2000);
    const projectOption = this.page.locator(`xpath=(//div[text()="Project"]/following::li[text()="${projectValue}"])[1]`);
    await projectOption.click();
  }

  async fillInputSearch(value: string): Promise<void> {
    expect(this.inputSearch).toBeVisible();
    await this.inputSearch.fill(value);
  }

  async clickTaskOption(taskValue: string): Promise<void> {
    await this.page.waitForTimeout(2000);
    const taskOption = this.page.locator(`xpath=(//div[text()="Project"]/following::li[text()="${taskValue}"])[1]`);
    await taskOption.click();
  }

  async fillQuantityInputRowOne(value: string): Promise<void> {
    await this.quantityInputRowOne.fill(value);
  }

  async fillQuantityInputRowTwo(value: string): Promise<void> {
    await this.quantityInputRowTwo.fill(value);
  }

  async clickSaveButton(): Promise<void> {
    await this.saveButton.click();
  }

}