import { Page, Locator, expect } from '@playwright/test';

export class ProjectSelectionModal {
  readonly page: Page;
  readonly modal: Locator;
  readonly modalTitle: Locator;
  readonly firstRowProject: Locator
  readonly applyButton: Locator;
  readonly locationCell:Locator
  readonly searchInput:Locator;
  readonly applyBtnSelect: Locator;
  readonly projectNumberCell: Locator;

  constructor(page: Page) {
    this.page = page;

    // Modal container
    this.modal = page.locator('xpath=//div[@id="datagrid-modal"]');

    // Modal title "Project(s)"
    this.modalTitle = page.locator('xpath=//h5[@id="dataGridControlLabel"]');
    
    // First Row Project Selection Table
    this.firstRowProject = page.locator('xpath=//span[text()="Project Name"]/following::div[@row-index=0]')

    // Apply button
    this.applyButton = page.locator('xpath=//button/span[text()="Apply"]');

    //Location Cell
    this.locationCell=page.locator('xpath=(//h5[text()="Project(s)"]/following::span[text()="Location"])[1]/following::input[@type="text"][1]');

    //Search Input
    this.searchInput=page.locator('xpath=//h5[text()="Select"]/following::input[@placeholder="Search"]');

    //Project Number Cell
    this.projectNumberCell=page.locator('xpath=//input[@aria-label="Project Number Filter Input"]');

    //Apply Button Select
    this.applyBtnSelect=page.locator('xpath=(//h5[text()="Select"]/following::button/span[text()="Apply"])[2]');

  }

  async waitForModalToOpen() {
    await expect(this.modal).toBeVisible();
  }

  async validateModalTitle() {
    await expect(this.modalTitle).toHaveText('Project(s)');
  }

  async filterByProjectNumber(projectNumber: string) {
    await this.projectNumberCell.fill(projectNumber);
  }

  async selectProjectRowbyNumber(projectNumber: string) {
    await this.page.locator(`xpath=//span[text()="${projectNumber}"]`).click();
  }

  async selectProjectFirstRow() {
    await this.firstRowProject.click();
  }

  async clickApplyButton() {
    await this.applyButton.click();
    await expect(this.modal).toBeHidden();
  } 

  /**
   * Click Location Cell
   */
  async clickLocatinCell(){
    await this.locationCell.click();
  }

  /**
   * Enter Search Input
   */
  async enterSearchInput(location:string){
    await this.searchInput.fill(location);
   }

   /**
    * Select Searched Location
    */
    async selectSearchedLocation(location:string){
      await this.page.locator(`xpath=//h5[text()="Select"]/following::*[text()="${location}"]/preceding::input[@type="checkbox"][1]`).click();
    }

  /**
   * Click Apply Button Select
   */
  async clickApplyBtnSelect(){
    await this.applyBtnSelect.click();
  }  
}
