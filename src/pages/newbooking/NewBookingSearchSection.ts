import { Page, Locator, expect } from '@playwright/test';
import { FormHelper } from 'utils/FormHelper';

/**
 * NewBookingSearchSection
 * ----------------------
 * Handles Location + Equipment Type selection
 * and availability search
 */
export class NewBookingSearchSection {
  readonly page: Page;
   readonly form: FormHelper;

  //labels and controls
  readonly locationLabel: Locator;
  readonly locationDropdown: Locator;
  readonly equipmentTypeDropdown: Locator;
  readonly checkAvailabilityBtn: Locator;
  readonly locationCrossIcon: Locator;
  readonly consumablesOption: Locator;
  // Selected text indicators
  readonly locationSelectedText: Locator;
  readonly equipmentTypeSelectedText: Locator;

  

  constructor(page: Page) {
    this.page = page;

    this.locationDropdown = page.locator('xpath=//label[text()="Location"]/following::textarea[1]');
    this.equipmentTypeDropdown = page.locator('xpath=//label[text()="Equipment Type"]/following::textarea[1]');
    this.checkAvailabilityBtn = page.locator('xpath=//button/span[text()="Check Availability"]/parent::button');
    this.locationLabel = page.locator('xpath=//label[text()="Location"]');
    this.locationSelectedText = page.locator('xpath=//label[text()="Location"]/following::textarea[1]/preceding-sibling::div');
    this.equipmentTypeSelectedText = page.locator('xpath=//label[text()="Equipment Type"]/following::textarea[1]/preceding-sibling::div');
    this.locationCrossIcon = page.locator('xpath=//label[text()="Location"]/following::a[@aria-label="Clear"][1]');
    this.consumablesOption = page.locator('xpath=//*[text()="Consumables"]/preceding::input[@type="checkbox"][1]');
     this.form = new FormHelper(page);
  }  

   /**
   * Click on Location label
   * (Useful when label triggers focus)
   */
  async clickLocationLabel(): Promise<void> {
    await this.locationLabel.click();
  }

  async gotoNewBooking(): Promise<void> {
    console.log('📧 Navigating to Booking Availability Calendar Page...');

    await this.page.goto('/AvailabilityCalendar', {
      waitUntil: 'domcontentloaded'
    });

    // ✅ Wait for actual page element instead of timeout
    // const heading = this.page.locator('//h3[text() = "Locations"]');
    // await heading.waitFor({ state: 'visible', timeout: 20000 });

    console.log('   ✅Navigating to Booking Availability Calendar Page');
  }
  
  /**
   * Click on Location cross icon to clear selection
   * 
   */
  async clickLocationCrossIcon(): Promise<void> {
    await this.locationCrossIcon.click();
  }

   /**
   * Validate that Consumables option is absent in Location dropdown
   * 
   */
  async validateConsumablesAbsence(): Promise<void> {
    await this.locationDropdown.fill(`Consumables`);
    await expect(this.consumablesOption).not.toBeVisible();
  }

  /**
   * Select Location from dropdown
   */
async selectLocation(locations: string[]): Promise<void> {
  await expect(this.locationDropdown).toHaveValue('1 selected');
  //await this.page.waitForTimeout(5000);
  await this.locationCrossIcon.click(); // Clear previous selection
  //await this.page.waitForTimeout(5000);
  await this.locationDropdown.click();
  for (const location of locations) {
    //await this.locationDropdown.click();
    await this.locationDropdown.fill(location);
    //await this.page.keyboard.type(location, { delay: 100 }); // Simulate typing with delay
    //await this.page.waitForTimeout(10000);
    const checkbox = this.page.locator(
      `xpath=//*[text()="${location}"]/preceding::input[@type="checkbox"][1]`
    );

    // Wait until the checkbox is visible and enabled
    await checkbox.waitFor({ state: 'visible' });

    // Click only if not already checked
    const isChecked = await checkbox.isChecked();
    if (!isChecked) {
      await checkbox.click();
    }
  }

  await this.page.click('body');
  await expect(this.locationDropdown).toHaveValue('1 selected');
}


 async selectBookingLocation(value: string): Promise<void> {
  console.log('📝 Selecting Equipment Type:', value);

  const result: boolean = await this.form.selectTextareaDropdownByLabel(
    'Location',
    value
  );

  if (!result) {
    console.log(
      `⚠️ Equipment Location selection failed - check if "${value}" exists in dropdown`
    );
  }
}

// async selectLocationFromTree(value: string): Promise<void> {
//   // 1. Open dropdown (click textarea)
//  const input = this.page.locator('textarea.treeview-input').nth(0);
//   await input.click();

//   // 2. Wait for dropdown grid
//   const grid = this.page.locator('#locationTvEl');
//   await expect(grid).toBeVisible();

//   // 3. Find row by text
//   const row = grid.locator('.ag-row', {
//     has: this.page.locator('.ag-group-value', { hasText: value })
//   }).first();

//   await row.waitFor({ state: 'visible' });

//   // 4. Click checkbox inside that row
//   const checkbox = row.locator('input[type="checkbox"]');
//   await checkbox.click();

//   console.log(`✅ Selected location: ${value}`);
// }

// async selectLocationFromTree(value: string): Promise<void> {

//   // 1. Click parent (NOT just textarea)
//   const input = this.page.locator('textarea.treeview-input').nth(0);
//   await input.click();

//   // 2. Type to trigger dropdown
//   await input.fill(value);

//   // 3. Wait for grid to appear
//   const grid = this.page.locator('#locationTvEl');
//   await expect(grid).toBeVisible({ timeout: 10000 });

//   // 4. Wait for rows to load (IMPORTANT)
//   await this.page.waitForSelector('#locationTvEl .ag-row', { timeout: 10000 });

//   // 5. Find matching row
//   const row = grid.locator('.ag-row', {
//     has: this.page.locator('.ag-group-value', { hasText: value })
//   }).first();

//   await expect(row).toBeVisible();

//   // 6. Click checkbox
//   const checkbox = row.locator('input[type="checkbox"]');
//   await checkbox.click();

//   console.log(`✅ Selected location: ${value}`);
//   console.log(await this.page.locator('#locationTvEl').innerHTML());
// }


// async selectLocationFromTree(value: string): Promise<void> {

//   // 1. Click parent container
//   const locationField = this.page.locator('xpath=//*[@id="separate-cal-div"]/div[1]/div');
//   await locationField.click();

//   // 2. Type to open dropdown
//   const input = this.page.locator('xpath=//*[@id="separate-cal-div"]/div[1]/div/textarea');
//   await input.fill(value);

//   // 3. Wait until dropdown is visible
//   await this.page.waitForFunction(() => {
//     const el = document.querySelector('#locationTvEl');
//     return el && window.getComputedStyle(el).display !== 'none';
//   });

//   // 4. Wait for rows
//   await this.page.waitForSelector('#locationTvEl .ag-row');

//   // 5. Select matching row
//   const row = this.page.locator('#locationTvEl .ag-row', {
//     has: this.page.locator('.ag-group-value', { hasText: value })
//   }).first();

//   await row.scrollIntoViewIfNeeded();
//   await row.locator('input[type="checkbox"]').click();

//   console.log(`✅ Selected location: ${value}`);
// }




// async selectLocationFromTree(value: string) {

//   const locationField = this.page.locator('label:has-text("Location") + div');

//   // 1. Click wrapper
//   await locationField.click({ force: true });

//   // 2. Focus textarea
//   const input = locationField.locator('textarea');
//   await input.click();

//   // 3. Trigger dropdown
//   await input.press('ArrowDown');

//   // 4. Wait for dropdown
//   await this.page.waitForSelector('#locationTvEl', { state: 'visible' });

//   // 5. Select value
//   const option = this.page.locator('#locationTvEl .ag-row', {
//     hasText: value
//   }).first();

//   await option.click();

//   console.log(`✅ Selected location: ${value}`);
// }


async selectTextareaDropdownByLabel(
  label: string,
  value: string
): Promise<boolean> {

  if (!value) return false;

  try {
    const dropdownInput = this.page
      .locator(`label:has-text("${label}")`)
      .locator('xpath=following::textarea[1]')
      .first();

    const wrapper = this.page
      .locator(`label:has-text("${label}")`)
      .locator('xpath=following::div[1]');

    await dropdownInput.scrollIntoViewIfNeeded();

    // ✅ Click wrapper (not just textarea)
    await wrapper.click({ force: true });

    // ✅ Focus textarea
    await dropdownInput.click();

    // ✅ Trigger dropdown
    await dropdownInput.press('ArrowDown');

    // ✅ Wait for dropdown
    await this.page.waitForSelector('#locationTvEl', { state: 'visible' });

    // ✅ Type value
    await dropdownInput.fill('');
    await dropdownInput.type(value, { delay: 100 });

    // ✅ Wait for results
    await this.page.waitForTimeout(1000);

    // ✅ Select option
    const option = this.page.locator('#locationTvEl .ag-row', {
      hasText: value
    }).first();

    if (await option.isVisible()) {
      await option.click();
      return true;
    }

    return false;

  } catch (e) {
    console.log('Dropdown error:', e);
    return false;
  }
}

async selectNewBookingLocation(locations: string[]): Promise<void> {
  await this.locationDropdown.click();

  for (const location of locations) {
    await this.page.locator(`//span[text()="${location}"]`).click();
  }

  // Validate selection instead of toHaveValue
  await expect(
    this.page.locator(`//span[text()="${locations[0]}"]`)
  ).toBeVisible();
}



  /**
   * Select Equipment Type (Category)
   */
  async selectEquipmentType(types: string[]): Promise<void> {
    await this.equipmentTypeDropdown.click();
    await this.page.waitForTimeout(1000); 
    for (const type of types) {
      await this.equipmentTypeDropdown.fill(`${type}`);
      await this.page.waitForTimeout(1000); 
     await this.page.locator(`xpath=//*[text()="${type}"]/preceding::input[@type="checkbox"][1]`).click();
    }
    await this.page.waitForTimeout(1000);
    await this.page.click('body');
    //await this.clickLocationLabel();
    // Assertion
    await expect(this.equipmentTypeDropdown).toHaveValue('1 selected');
  }


  // time load
  

async selectTakeLoadTimeEquipmentType(types: string[]): Promise<void> {

    const RED = '\x1B[31m';
    const GREEN = '\x1B[32m';
    const RESET = '\x1B[0m';

    console.log('Verifying Equipment Types:', types);

    // Step 1: Measure dropdown opening time
    const dropdownStartTime = performance.now();

    await this.equipmentTypeDropdown.waitFor({ state: 'visible' });
    await this.equipmentTypeDropdown.click();

    const dropdownOpenTime = performance.now() - dropdownStartTime;

    console.log('\n========== EQUIPMENT TYPE PERFORMANCE ==========');

    console.log(
        `${dropdownOpenTime > 5000 ? RED : GREEN}Dropdown opening time: ${dropdownOpenTime.toFixed(2)} ms${RESET}`
    );

    // Step 2: Search and verify each equipment type
    for (const type of types) {

        const dataStartTime = performance.now();

        await this.equipmentTypeDropdown.fill(type);

        const option = this.page.locator(
            `xpath=//*[normalize-space(text())="${type}"]`
        ).first();

        try {

            await option.waitFor({
                state: 'visible',
                timeout: 30000
            });

            const dataLoadingTime = performance.now() - dataStartTime;

            console.log(
                `${GREEN}FOUND: ${type} | Loading Time: ${dataLoadingTime.toFixed(2)} ms${RESET}`
            );

            if (dataLoadingTime > 5000) {
                console.log(
                    `${RED}WARNING: ${type} took more than 5 seconds to load!${RESET}`
                );
            }

        } catch {

            const dataLoadingTime = performance.now() - dataStartTime;

            console.log(
                `${RED}NOT FOUND: ${type} | Loading Time: ${dataLoadingTime.toFixed(2)} ms${RESET}`
            );
        }
    }

    console.log('================================================\n');

    // Step 3: Close dropdown without selecting anything
    await this.page.locator('body').click();

}





  // async selectMultipleEquipmentType(types: string[]): Promise<void> {
  //   await this.equipmentTypeDropdown.click();
  //   await this.page.waitForTimeout(1000); 
  //   for (const type of types) {
  //     await this.equipmentTypeDropdown.fill(`${type}`);
  //     await this.page.waitForTimeout(1000); 
  //    await this.page.locator(`xpath=//*[text()="${type}"]/preceding::input[@type="checkbox"][1]`).click();
  //   }
  //   await this.page.waitForTimeout(1000);
  //   await this.page.click('body');
  //   //await this.clickLocationLabel();
  //   // Assertion
  //   await expect(this.equipmentTypeDropdown).toHaveValue('1 selected');
  // }


  //   async selectEquipmentType(types: string[]): Promise<void> {
  //   await this.selectEquipmentTypes(types);
  // }

  async selectMultipleEquipmentType(types: string[]): Promise<void> {
    await this.selectCategoryType(types);
    await this.page.locator('body').click();
  }

  // private async selectCategoryType(types: string[]): Promise<void> {
  //   const uniqueTypes = [...new Set(types)];
  //   if (uniqueTypes.length === 0) {
  //     return;
  //   }

  //   // const categoryDropdown = this.page.locator('#categoryTvEl');
  //   await this.equipmentTypeDropdown.click();
  //   await this.equipmentTypeDropdown.press('ArrowDown');
  //   // await categoryDropdown.waitFor({ state: 'visible', timeout: 10000 });

  //   for (const type of uniqueTypes) {
  //     await this.equipmentTypeDropdown.fill(type);

  //     const optionLabel = this.equipmentTypeDropdown.getByText(type, { exact: true });
  //     const row = this.equipmentTypeDropdown
  //       .locator('[role="row"]')
  //       .filter({ has: optionLabel })
  //       .first();
  //     await row.waitFor({ state: 'visible', timeout: 10000 });

  //     const checkbox = row.getByRole('checkbox');
  //     if (!(await checkbox.isChecked())) {
  //       await row.locator('.ag-checkbox-input-wrapper').click();
  //     }
  //     await expect(checkbox).toBeChecked();
  //   }
  // }



   async selectUpdateLocation(value: string): Promise<void> {
    // Step 1: Click to open dropdown
    await this.locationDropdown.waitFor({ state: 'visible', timeout: 10000 });
    await this.locationDropdown.click();
    await this.locationDropdown.clear();
    await this.locationDropdown.fill(value);
    await this.page.waitForTimeout(500)

    // ✅ Step 2: Scope dropdown to THIS field only
    const dropdown = this.locationDropdown.locator('xpath=following::div[contains(@class,"treeview")][1]');

    await dropdown.waitFor({ state: 'visible', timeout: 10000 });

    // Step 3: Find row
    const row = dropdown.locator('div[role="row"]', {
      hasText: value
    });

    await row.waitFor({ state: 'visible', timeout: 10000 });

    // Step 4: Click checkbox
    await row.locator('.ag-checkbox-input-wrapper').click();

    // Step 5: Click outside
    await this.page.locator('body').click();
  }

  







// private async selectCategoryType(types: string[]): Promise<void> {
//     const uniqueTypes = [...new Set(types)];

//     if (uniqueTypes.length === 0) {
//         return;
//     }

//     const equipmentTypeSearch = this.page.locator(
//         '//label[normalize-space()="Equipment Type"]/following::textarea[1]'
//     );

//     await expect(equipmentTypeSearch).toBeVisible({
//         timeout: 15000
//     });

//     // Open the Equipment Type dropdown.
//     await equipmentTypeSearch.click();

//     for (const type of uniqueTypes) {
//         console.log(`Selecting equipment type: ${type}`);

//         // Search for the equipment type.
//         await equipmentTypeSearch.fill(type);

//         // Re-locate the visible dropdown after every search.
//         const dropdown = this.page.locator(
//             'div.treeview:visible'
//         ).last();

//         await expect(dropdown).toBeVisible({
//             timeout: 15000
//         });

//         // Find the exact equipment type in the current dropdown.
//         const optionText = dropdown.getByText(type, {
//             exact: true
//         }).last();

//         await expect(optionText).toBeVisible({
//             timeout: 15000
//         });

//         // Find the closest parent containing this option's checkbox.
//         const optionContainer = optionText.locator(
//             'xpath=ancestor::*[.//input[@type="checkbox"]][1]'
//         );

//         await expect(optionContainer).toBeVisible({
//             timeout: 10000
//         });

//         const checkbox = optionContainer.locator(
//             'input[type="checkbox"]'
//         ).first();

//         // Select the checkbox only if it is not already selected.
//         if (!(await checkbox.isChecked())) {
//             if (await checkbox.isVisible()) {
//                 await checkbox.check();
//             } else {
//                 // For custom-styled checkboxes.
//                 await optionContainer.click();
//             }
//         }

//         // Verify selection.
//         await expect(checkbox).toBeChecked({
//             timeout: 10000
//         });

//         console.log(`Selected successfully: ${type}`);
//     }
// }



private async selectCategoryType(types: string[]): Promise<void> {
    const uniqueTypes = [...new Set(types)];

    if (uniqueTypes.length === 0) return;

    const equipmentTypeSearch = this.page.locator(
        '//label[normalize-space()="Equipment Type"]/following::textarea[1]'
    );

    await expect(equipmentTypeSearch).toBeVisible({
        timeout: 15000
    });

    const dropdown = equipmentTypeSearch.locator(
        'xpath=following::div[contains(@class,"treeview")][1]'
    );
    await equipmentTypeSearch.click();
    await expect(dropdown).toBeVisible({
        timeout: 15000
    });

    for (const type of uniqueTypes) {
        console.log(`Searching equipment type: ${type}`);
        if (!(await dropdown.isVisible())) {
            await equipmentTypeSearch.click();
            await expect(dropdown).toBeVisible({
                timeout: 15000
            });
        }

        await equipmentTypeSearch.fill(type);

        await expect(dropdown).toBeVisible({
            timeout: 15000
        });

        const row = dropdown.getByRole('row').filter({
            hasText: type
        }).last();
        await expect(row).toBeVisible({
            timeout: 15000
        });

        const checkbox = row.getByRole('checkbox');
        await expect(checkbox).toBeVisible({
            timeout: 10000
        });

        if (!(await checkbox.isChecked())) {
            await checkbox.check();
        }

        await expect(checkbox).toBeChecked({
            timeout: 10000
        });

        console.log(`Selected successfully: ${type}`);
    }
}








  

  /**
   * Click on Check Availability button
   */
  async checkAvailability(): Promise<void> {
    await this.checkAvailabilityBtn.click();
  }

  async verifyErrorToast(message: string): Promise<void> {
  const toast = this.page.locator('#toast-container');

  await expect(toast).toBeVisible();
  await expect(toast).toContainText(message);

  console.log(`✅ Toast verified: ${message}`);
}
}
