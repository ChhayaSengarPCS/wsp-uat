import { Page, Locator, expect } from '@playwright/test';
import { getDateWithOffset } from '../../utils/dateUtils';
import { FormHelper } from 'utils/FormHelper';


/**
 * PurchaseRequisitionPage
 * -----------------------
 * Handles PR creation form
 */
export class CheckInCheckOutPage {
  readonly page: Page;
  readonly formHelper: FormHelper;

  readonly updateButton: Locator;
  readonly modelTitle: Locator;
  readonly equipmentName: Locator;
  //readonly transferStatusSelection: Locator;
  readonly transferToLocator: Locator;
  readonly removeAllButton: Locator;
  readonly checkedOutUntilDateInput: Locator;
  readonly equipmentStatus: Locator;
  readonly preFilledEquipmentStatus: Locator;
  readonly preFilledIsThisEquipmentBeingUsedOnAProject: Locator;
  readonly preFilledCheckOutTo: Locator;
  readonly pageTitle: Locator;
  readonly NLRDropdown: Locator;
  readonly chargeableBehaviour: Locator;
  readonly preFilledNLRListScopeDropdown: Locator;
  readonly preFilledNLRDropdown: Locator;

  // Class-level variable to hold the generated description 
  //private uniqueDesc: string = ''; 
  //private uniqueDesc: string = 'auto_1771511286025'; 


  constructor(page: Page) {
    this.page = page;
    this.formHelper = new FormHelper(page);

    this.updateButton = page.locator('xpath=//button/span[text()="Update"]');
    this.modelTitle = page.locator(`xpath = //h1[text() = "Check-in/Check-out"]`)
    this.pageTitle = page.locator(`xpath = //h3[text() = "Assets for Check-out"]`)
    this.equipmentName = page.locator(`xpath = //input[@data-label="Equipment Name"]`)

    this.transferToLocator = page.locator('xpath=//label[text()="Transfer To"]/following::span[@class="value"]');
    this.removeAllButton = page.locator('xpath=//label[text()="Transfer To"]/following::button[@title="Remove all items"][1]');
    this.checkedOutUntilDateInput = page.locator('xpath=//input[@name="allotedUpto"]');
    this.equipmentStatus = page.locator(`xpath = //select[@name="statusId"]/following-sibling::span//span[@class="select2-selection__rendered"]`)
    this.preFilledEquipmentStatus = page.locator(`xpath = //label[text() ="Equipment Status"]/following::span[1]`)
    this.preFilledCheckOutTo = page.locator(`xpath = //label[text() ="Check out To"]/following::span[1]`)
    // this.preFilledIsThisEquipmentBeingUsedOnAProject = page.locator(`xpath = //label[text() = "Is this equipment being used on a project?"]/following::span[1]`)
    this.preFilledIsThisEquipmentBeingUsedOnAProject = this.page.locator(`xpath = //label[text()="Is this equipment being used on a project?"]/following::span[contains(@class,"select2-selection__rendered")][1]`);
    this.NLRDropdown = page.locator(`xpath = //label[text() = "NLR"]//following::span[1]`)
    this.chargeableBehaviour = page.locator(`xpath = //label[text() = "Chargeable Behaviour"]/following::span[1]`)
    this.preFilledNLRListScopeDropdown = page.locator(`xpath = //div[@data-control-id="186245"]//select[@data-label="NLR List Scope"]//following::span[@class="select2-selection select2-selection--single form-select form-select-solid input-main"][1]`)
    this.preFilledNLRDropdown = page.locator(`xpath = //div[@data-control-id="186246"]//select[@data-label="NLR"]//following::span[@class="select2-selection select2-selection--single form-select form-select-solid input-main"][1]`)

  }

  // async clickUpdateButton(): Promise<void> {
  //   await this.page.waitForTimeout(5000); // Wait for 2 seconds to ensure any previous actions are completed
  //   //await this.page.setViewportSize({ width: 1280, height: 720 });
  //   await this.updateButton.scrollIntoViewIfNeeded();
  //   expect(this.updateButton).toBeVisible({ timeout: 5000 });
  //   await this.updateButton.click();
  //   //await this.page.waitForTimeout(5000); // Wait for 2 seconds to allow the toast message to appear
  //   // await this.verifyToast('Done!', 'Information has been saved successfully');
  //   //await this.page.setViewportSize({ width: 1920, height: 1080 });
  // } 

  async clickUpdateButton(): Promise<void> {
    // Scroll first
    await this.page.mouse.wheel(0, 2000);

    // Wait for visibility
    await expect(this.updateButton).toBeVisible({ timeout: 10000 });

    // Click
    await this.updateButton.click();
  }

  async verifyModelTiTle() {
    await this.modelTitle.waitFor({ state: 'visible', timeout: 20000 });

  }
  async verifyPageTiTle() {
    await this.pageTitle.waitFor({ state: 'visible', timeout: 20000 });

  }
  async getEquipmentName(): Promise<string> {
    await this.equipmentName.waitFor({ state: 'visible', timeout: 20000 });
    const value = await this.equipmentName.inputValue();
    console.log(`Pre-filled location Description: ${value}`);
    return value.trim();
  }

  async verifyEquipmentName(expected: string): Promise<void> {
    const actual = await this.getEquipmentName();
    expect(actual).toBe(expected);
  }

  // async verifyChargeableBehaviourDropdown(expected: string): Promise<void> {
  //   await expect(this.chargeableBehaviour).toBeVisible({ timeout: 10000 });
  //   const actual = await this.chargeableBehaviour.textContent();
  //   console.log(`Chargeable Behaviour: ${actual}`);
  //   expect(actual?.trim()).toBe(expected);
  // }

 async getDropdownValue(locator: Locator): Promise<string> {
  await expect(locator).toBeVisible({ timeout: 10000 });

  const actual = await locator.textContent();

  console.log(`Dropdown value: ${actual}`);

  return actual ?? '';
}
  async verifyDropdownValue(locator: Locator, expected: string): Promise<void> {
    const actual = await this.getDropdownValue(locator);

    expect(actual).toBe(expected);
  }

  async verifyNLRDropdown(expected: string): Promise<void> {
    await expect(this.NLRDropdown).toBeVisible({ timeout: 10000 });

    const actual = await this.NLRDropdown.textContent();

    console.log(`NLR Dropdown: ${actual}`);

    expect(actual).toBe(expected);
  }


  async verifyChargeableBehaviourDropdown(expected: string): Promise<void> {
    await expect(this.chargeableBehaviour).toBeVisible({ timeout: 10000 });

    const actual = await this.chargeableBehaviour.textContent();

    const actualValue = actual?.replace(/×/g, '').trim();

    console.log(`Chargeable Behaviour: ${actualValue}`);

    expect(actualValue).toBe(expected);
  }


  async verifyPreFilledNLRListScopeDropdown(expected: string): Promise<void> {
    await expect(this.preFilledNLRListScopeDropdown).toBeVisible({ timeout: 10000 });
    const actualValue = await this.preFilledNLRListScopeDropdown.textContent();
    // const actualValue = actual?.replace(/g, '').trim();
    console.log(`Pre-filled NLR List Scope: ${actualValue}`);
    expect(actualValue).toBe(expected);
  }

  // async verifyPreFilledNLRDropdown(expected: string): Promise<void> {
  //   await expect(this.preFilledNLRDropdown).toBeVisible({ timeout: 10000 });
  //   const actualValue = await this.preFilledNLRDropdown.textContent();
  //   // const actualValue = actual?.replace(/g, '').trim();
  //   console.log(`Pre-filled NLR List Scope: ${actualValue}`);
  //   expect(actualValue).toBe(expected);
  // }

  async verifyPreFilledNLRDropdown(expected: string): Promise<void> {
    await expect(this.preFilledNLRDropdown).toBeVisible({ timeout: 10000 });

    const actualValue = (await this.preFilledNLRDropdown.textContent())
        ?.trim() ?? '';

    // Remove × from expected value
    const expectedValue = expected
        .replace(/^×/, '')
        .trim();

    console.log(`Pre-filled NLR List Scope: ${actualValue}`);
    console.log(`Expected NLR List Scope: ${expectedValue}`);

    expect(actualValue).toBe(expectedValue);
}



  async selectChargeableBehaviour(value: string): Promise<void> {
    console.log('Selecting Chargeable Behaviour value :', value)
    await this.chargeableBehaviour.click();

    const searchbox = this.page.locator(`//input[@role="searchbox" and @aria-label="Search"]`);
    await expect(searchbox).toBeVisible({ timeout: 10000 });
    await searchbox.fill(value);

    const option = this.page.locator(`xpath=//li[contains(text(),"${value}")]`);
    await expect(option).toBeVisible({ timeout: 10000 });
    await option.click();

    await this.page.locator('body').click();

  }






  // async verifyToast(expectedTitle: string, expectedMessage: string): Promise<void> {
  //   // Locate the toast container
  //   const toast = this.page.locator('.toast.toast-success');

  //   // Wait until the toast is visible
  //   await expect(toast).toBeVisible();

  //   // Verify the title
  //   await expect(toast.locator('.toast-title')).toHaveText(expectedTitle);

  //   // Verify the message
  //   await expect(toast.locator('.toast-message')).toHaveText(expectedMessage);

  //   // Optionally log the message for debugging
  //   const toastMessage = await toast.locator('.toast-message').textContent();
  //   console.log('Captured toast message:', toastMessage);

  //   // Optional: verify that the toast disappears after a few seconds
  //   await expect(toast).toBeHidden({ timeout: 10000 });
  // }


  async verifyToast(expectedTitle: string, expectedMessage: string): Promise<void> {

    const toast = this.page.locator('.toast.toast-success');

    await expect(toast).toBeVisible();

    await expect(toast.locator('.toast-title')).toHaveText(expectedTitle);
    await expect(toast.locator('.toast-message')).toHaveText(expectedMessage);

    const toastMessage = await toast.locator('.toast-message').textContent();
    console.log('Captured toast message:', toastMessage);

    // ✅ Wait for disappear safely
    await Promise.race([
      toast.waitFor({ state: 'hidden' }),
      toast.waitFor({ state: 'detached' })
    ]);
  }


  async clickRemoveAllButton(): Promise<void> {
    expect(this.removeAllButton).toBeVisible({ timeout: 5000 });
    await this.removeAllButton.click();
  }

  async verifyTransferStatus(expectedStatus: string): Promise<void> {
    const transferStatusSelection = this.page.locator(`xpath=//label[text()="Equipment Status"]/following::span[@title="${expectedStatus}"]`);

    expect(transferStatusSelection).toBeVisible({ timeout: 20000 });
    //this.page.waitForTimeout(5000); // Wait for 5 seconds to ensure the status is updated
    //const actualStatus = await this.transferStatusSelection.innerText();
    //console.log(`Transfer Status: ${actualStatus}`);
    //expect(actualStatus).toBe(expectedStatus);
  }

  // verify preFilledEquipmentStatus

  async getPreFilledIsThisEquipmentBeingUsedOnAProject(): Promise<string> {
    await expect(this.preFilledIsThisEquipmentBeingUsedOnAProject).toBeVisible();

    const value = await this.preFilledIsThisEquipmentBeingUsedOnAProject.textContent();
    console.log(`Pre-filled Equipment Status value: ${value}`);

    return value || '';
  }
  async verifyPreFilledIsThisEquipmentBeingUsedOnAProject(expected: string): Promise<void> {
    const actual = await this.getPreFilledIsThisEquipmentBeingUsedOnAProject();
    expect(actual).toBe(expected);
  }

  // Get value from any locator
  async getValue(locator: Locator): Promise<string> {
    await expect(locator).toBeVisible();

    const value = await locator.textContent();
    console.log(`🔍 Value: ${value}`);

    return value || ''; // ❌ no trim
  }



  // Verify exact match
  async verifyFieldExact(locator: Locator, expected: string): Promise<void> {
    const actual = await this.getValue(locator);
    console.log(`🔍 Actual: ${actual} | Expected: ${expected}`);

    expect(actual).toBe(expected); // ✅ strict match
  }

  //  for x remove get function 
  async getValueRemoveX(locator: Locator): Promise<string> {
    let value = await locator.textContent();

    return value?.replace('×', '').trim() || '';
  }

  async verifyFieldExactValue(locator: Locator, expected: string): Promise<void> {
    const actual = await this.getValueRemoveX(locator);
    console.log(`🔍 Actual: ${actual} | Expected: ${expected}`);

    expect(actual).toBe(expected); // ✅ strict match
  }



  async verifyTransferTo(expectedTransferTo: string): Promise<void> {
    const transferToLocator = this.page.locator(`xpath=//label[contains(text(),"Transfer To")]/following::span[contains(text(),"${expectedTransferTo}")]`);
    const actualTransferTo = await transferToLocator.innerText();
    console.log(`Transfer To: ${actualTransferTo}`);
    expect(actualTransferTo).toContain(expectedTransferTo);
  }

  async verifyCheckOutTo(expectedTransferTo: string): Promise<void> {
    const checkOutTo = this.page.locator(`xpath=//label[contains(text(),"Check Out To")]/following::span[contains(text(),"${expectedTransferTo}")]`);
    expect(checkOutTo).toBeVisible({ timeout: 10000 });
  }

  //   async verifyCheckOutTo(expectedValue: string): Promise<void> {

  //   const locator = this.page.locator(
  //     '//label[contains(text(),"Check out To")]/following::span[@class="select2-selection__rendered"][1]'
  //   );

  //   await expect(locator).toBeVisible({ timeout: 10000 });

  //   const fullText = (await locator.textContent())?.trim() || '';
  //   console.log('Full Value:', fullText);

  //   // Extract only email part inside brackets
  //   const extractedValue = fullText.match(/\(([^)]+)\)$/)?.[1] || '';
  //   console.log('Extracted Value:', extractedValue);

  //   expect(extractedValue).toBe(expectedValue);
  // }


  // async verifyCheckOutTo() :
  // Select Assignee


  async selectCheckOut(value: string): Promise<void> {
    if (!value) return;
    console.log('Selecting the Assignee value :', value)
    await this.formHelper.selectByLocator("//select[@name = 'allotedTo']", value)
  }





  // async enterCheckedOutUntilDate(): Promise<void> {
  //   const checkedOutUntilDate = getDateWithOffset(0); // Get date 7 days from now
  //   console.log(`Entering Checked Out Until Date: ${checkedOutUntilDate}`); // Debug log
  //   await this.checkedOutUntilDateInput.fill(checkedOutUntilDate);
  // }

  async enterCheckedOutUntilDate(): Promise<void> {
    const today = new Date();

    const format = (date: Date) => {
      const day = String(date.getDate()).padStart(2, '0');
      const month = String(date.getMonth() + 1).padStart(2, '0');
      const year = date.getFullYear();
      return `${day}/${month}/${year}`;
    };

    const currentDate = format(today);

    console.log(`Entering Checked Out Until Date: ${currentDate}`);

    await this.checkedOutUntilDateInput.fill(currentDate);

    // Optional: close date picker if needed
    await this.page.click('body');
  }




  async selectOption(value: string): Promise<void> {
    console.log('Selecting Option:', value);

    // ✅ Click dropdown (combobox inside modal)
    const dropdown = this.page.locator('.modal.show span.select2-selection');

    await expect(dropdown).toBeVisible({ timeout: 15000 });
    await dropdown.click();

    // ✅ Wait for search box
    const searchbox = this.page.locator('.select2-container--open input.select2-search__field');
    await expect(searchbox).toBeVisible({ timeout: 10000 });

    await searchbox.fill(value);

    // ✅ Select option (VERY IMPORTANT: use select2-results__option)
    const option = this.page.locator('.select2-results__option', { hasText: value }).first();

    await expect(option).toBeVisible({ timeout: 10000 });
    await option.click();

    console.log('After Selecting:', value);


  }



}
