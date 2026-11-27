import { Page, Locator, expect } from '@playwright/test';

/**
 * AssetTransferModal
 * ------------------
 * Handles all fields and actions present in the
 * "Asset Transfer" modal window.
 */
export class AssetTransferModal {

  private page: Page;

  // ================= LOCATORS =================

  // Modal container
  private modal: Locator;

  // Transferred To dropdown
  private transferredTo: Locator;

  // Allotted Upto date field
  private checkOutUntil: Locator;

  // Project dropdown
  private project: Locator;

  // Task dropdown
  private task: Locator;

  // Save button
  private updateButton: Locator;

  // Success toast message
  private successToast: Locator;

  constructor(page: Page) {
    this.page = page;

    // Modal root locator
    this.modal = page.locator(
      'xpath=//h1[contains(text(),"Check-in/Check-out")]'
    );

    // Locator for "Transferred To" dropdown
    this.transferredTo = page.locator(
      'xpath=//label[contains(text(),"Transfer To")]/following::span[contains(@class,"select2")][1]'
    );

    // Locator for "Check Out Until" date field
    this.checkOutUntil = page.locator(
      'xpath=//label[contains(text(),"Check-out Until")]/following::input[1]'
    );

    // Locator for "Project" dropdown
    this.project = page.locator(
      'xpath=//label[contains(text(),"Project")]/following::input[3]'
    );

    // Locator for "Task" dropdown
    this.task = page.locator(
      'xpath=//*[text()="Task"]/following::span[text()="Select an option"][1]'
    );

    // Locator for Update button
    this.updateButton = page.locator(
      'xpath=//span[normalize-space(text())="Update"]'
    );

    // Locator for success message
    this.successToast = page.locator('.toast-success');
  }

  // ================= VALIDATIONS =================

  /**
   * Wait until Asset Transfer modal is visible
   */
  async waitForOpen(): Promise<void> {
    await expect(this.modal).toBeVisible();
  }

  /**
   * Validate default "Transferred To" value
   * @param expectedUser
   */
  async assertDefaultTransferredTo(expectedUser: string): Promise<void> {
    const value = await this.modal
      .locator('.select2-selection__rendered')
      .first()
      .textContent();

    expect(value?.trim()).toContain(expectedUser);
  }

  // ================= ACTION METHODS =================

  /**
   * Change "Transferred To" user
   * @param userEmail
   */
  async changeTransferredTo(userEmail: string): Promise<void> {
    await this.transferredTo.click();
    await this.page.keyboard.type(userEmail);
    await this.page.locator(`xpath=//li[contains(text(),"${userEmail}")]`).click();
  }

  /**
   * Set "Check-out Until" date
   * @param date
   */
  async setCheckOutUntil(date: string): Promise<void> {
    await this.checkOutUntil.fill(date);
  }

  /**
   * Select Project
   * @param projectNumber
   */
  async selectProject(projectNumber: string): Promise<void> {
    await this.project.click();
    await this.page.keyboard.type(projectNumber);
    await this.page.locator(`xpath=//li[contains(text(),"${projectNumber}")]`).click();
  }

  /**
   * Select any Task (optional)
   */
  async selectAnyTask(): Promise<void> {
    await this.task.click();
    await this.page.locator('xpath=(//li[@role="option"])[1]').click();
  }

  /**
   * Update Asset Transfer form
   */
  async update(): Promise<void> {
    await this.updateButton.click();
    await expect(this.successToast).toBeVisible();
    await expect(this.modal).toBeHidden();
  }
}
