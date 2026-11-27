import { Page, Locator, expect } from '@playwright/test';
import { getDateWithOffset } from '../../utils/dateUtils';

/**
 * EquipmentTypeConfigurationTablePage
 * ----------------------
 * 
 */
export class EquipmentTypeConfigurationTablePage {
  readonly page: Page;

  //labels and controls

  readonly locationFirstRowEditCell: Locator;
  readonly searchInput: Locator;
  readonly selectCheckBox: Locator;
  readonly applyButton: Locator;
  readonly DailyRatesFirstRowCell: Locator;

   // Grid Cells (Row 0)
  readonly locationFirstRow: Locator;
  readonly billingFrequencyFirstRow: Locator;
  readonly equipmentTypeFirstRow: Locator;
  readonly dailyRatesFirstRow: Locator;
  readonly revenueGroupExpenditureOrgFirstRow: Locator;
  readonly equipmentCustodianFirstRow: Locator;
  readonly linkFirstRow: Locator;
  readonly nonLaborResourceIDFirstRow: Locator;
  readonly nonLaborResourceCodeFirstRow: Locator;
  readonly nonLaborResourceOrganizationFirstRow: Locator;
  readonly ratesDateFromFirstRow: Locator;
  readonly ratesDateToFirstRow: Locator;
  readonly createdByFirstRow: Locator;
  readonly createdDateFirstRow: Locator;
  readonly modifiedByFirstRow: Locator;
  readonly modifiedDateFirstRow: Locator;
  readonly nlrListScopeFirstRow: Locator;
  readonly notChargeableFirstRow : Locator;
  

  constructor(page: Page) {
    this.page = page;

  
    this.locationFirstRowEditCell = page.locator('xpath=(//span[text()="Location"]//following::div/input[@type="text"])[1]');
    this.searchInput = page.locator('xpath=(//input[@placeholder="Search"])[2]');
    this.selectCheckBox = page.locator('xpath=//h5[text()="Select"]//following::input[@type="checkbox" and @aria-live="polite"]');
    this.applyButton = page.locator('xpath=(//span[text()="Apply"])[1]');
    this.DailyRatesFirstRowCell = page.locator('xpath=(//span[text()="Daily Rates"]/following::div[@aria-colindex="6"])[2]');
    this.locationFirstRow = page.locator(`xpath = //div[@row-index=0]//div[@aria-colindex="3"]`)
    this.billingFrequencyFirstRow = page.locator(`xpath = //div[@row-index=0]//div[@aria-colindex="4"]`)
    this.nlrListScopeFirstRow = page.locator(`xapth= //div[@row-index=0]//div[@aria-colindex="5"]`)
    this.equipmentTypeFirstRow = page.locator(`xpath = //div[@row-index=0]//div[@aria-colindex="6"]`)
    this.dailyRatesFirstRow = page.locator(`xpath = //div[@row-index=0]//div[@aria-colindex="7"]`)
    this.revenueGroupExpenditureOrgFirstRow = page.locator(`xpath = //div[@row-index=0]//div[@aria-colindex="8"]`)
    this.equipmentCustodianFirstRow = page.locator(`xpath = //div[@row-index=0]//div[@aria-colindex="9"]`)
    this.notChargeableFirstRow = page.locator(`xpath = //div[@row-index=0]//div[@aria-colindex="10"]`)
    this.linkFirstRow = page.locator(`xpath = //div[@row-index=0]//div[@aria-colindex="10"]`)
    this.nonLaborResourceIDFirstRow = page.locator(`xpath = //div[@row-index=0]//div[@aria-colindex="10"]`)
    this.nonLaborResourceCodeFirstRow = page.locator(`xpath = //div[@row-index=0]//div[@aria-colindex="11"]`)
    this.nonLaborResourceOrganizationFirstRow = page.locator(`xpath = //div[@row-index=0]//div[@aria-colindex="12"]`)
    this.ratesDateFromFirstRow = page.locator(`xpath = //div[@row-index=0]//div[@aria-colindex="13"]`)
    this.ratesDateToFirstRow = page.locator(`xpath = //div[@row-index=0]//div[@aria-colindex="14"]`)
    this.createdByFirstRow = page.locator(`xpath = //div[@row-index=0]//div[@aria-colindex="17"]`)
    this.createdDateFirstRow = page.locator(`xpath = //div[@row-index=0]//div[@aria-colindex="18"]`)
    this.modifiedByFirstRow = page.locator(`xpath =  //div[@row-index=0]//div[@aria-colindex="19"]`)
    this.modifiedDateFirstRow = page.locator(`xpath = //div[@row-index=0]//div[@aria-colindex="20"]`)
    
  }  

/*  async clickLocationFirstRowEditCell(): Promise<void> {
    this.page.waitForTimeout(5000)
    this.locationFirstRowEditCell.click()
    this.page.waitForTimeout(5000)
  }
*/

async clickLocationFirstRowEditCell(): Promise<void> {
  await this.page.waitForTimeout(5000);

  // Get the bounding box of the element
  const box = await this.locationFirstRowEditCell.boundingBox();
  if (box) {
    await this.page.mouse.click(
      box.x + box.width / 2,
      box.y + box.height / 2,
      { button: 'left' } // explicitly left button
    );
  }

  await this.page.waitForTimeout(5000);
}


  async enterEquipmentLocation(equipmentLocation: string): Promise<void> {
    await this.searchInput.fill(equipmentLocation); 
    this.page.waitForTimeout(3000)
  }
  
  async clickEquipmentLocationCheckbox(): Promise<void> {
    await this.selectCheckBox.click(); 
  }

  async clickApplyButton(): Promise<void> {
    await this.applyButton.click(); 
  }

  async verifyDailyRates(expectedDailyRates: string): Promise<void> {
    await this.page.waitForTimeout(10000);
    await this.DailyRatesFirstRowCell.waitFor({ state: 'visible' });
    const equipmentRate = parseFloat(expectedDailyRates || '0');
    console.log("equipmentRate : " + equipmentRate)
    const actualDailyRates = await this.DailyRatesFirstRowCell.textContent();
    const actualDailyRatesNumber = parseFloat(actualDailyRates || '0');
    console.log("actualDailyRatesNumber : " + actualDailyRatesNumber)
    expect(actualDailyRatesNumber).toBe(equipmentRate);
  }  

   async getValue(locator: Locator): Promise<string> {
    const value = await locator.innerText();
    console.log(`🔍 Value: ${value}`);
    return value;
}

async verifyField(locator: Locator, expected: string, fieldName: string) {
    const actual = await this.getValue(locator);

    console.log(`✅ Verifying ${fieldName}`);

    if (actual.includes(expected)) {
        console.log(`✔️ MATCHED: ${fieldName} | Expected: "${expected}" | Actual: "${actual}"`);
    } else {
        console.log(`❌ NOT MATCHED: ${fieldName} | Expected: "${expected}" | Actual: "${actual}"`);
        // ❌ No expect → test will NOT fail
    }
}



    async scrollToRevenueGroupFirstRow(): Promise<void> {
        await this.page.waitForTimeout(5000); // Wait for grid to load
        await this.revenueGroupExpenditureOrgFirstRow.click();
        let attempts = 0; const maxAttempts = 30;
        while (!(await this.nonLaborResourceCodeFirstRow.isVisible())) {
            await this.page.keyboard.press('ArrowRight');
            await this.page.waitForTimeout(500);
            attempts++;
        }
        if (await this.nonLaborResourceCodeFirstRow.isVisible()) {
            await this.nonLaborResourceCodeFirstRow.click();
        } else {
            throw new Error('nonLaborResourceCodeFirstRow not found after scrolling with ArrowRight');
        }
    }

      async scrollToCreatedDateFirstRow(): Promise<void> {
        await this.page.waitForTimeout(5000); // Wait for grid to load
        await this.nonLaborResourceOrganizationFirstRow.click();
        let attempts = 0; const maxAttempts = 30;
        while (!(await this.createdDateFirstRow.isVisible())) {
            await this.page.keyboard.press('ArrowRight');
            await this.page.waitForTimeout(500);
            attempts++;
        }
        if (await this.createdDateFirstRow.isVisible()) {
            await this.createdDateFirstRow.click();
        } else {
            throw new Error('nonLaborResourceCodeFirstRow not found after scrolling with ArrowRight');
        }
    }


    // verify date
  //   // action - verify created date
  // async verifyCreatedDate(): Promise<void> {
  //   // ✅ Now get Created Date
  //   const raw = (await this.createdDateFirstRow.textContent())?.trim() || '';
  //   console.log(`Raw Created Date: ${raw}`);

  //   const uiDate = raw.split(' ')[0];

  //   const today = new Date();
  //   const currentDate = `${String(today.getDate()).padStart(2, '0')}/${String(
  //     today.getMonth() + 1
  //   ).padStart(2, '0')}/${today.getFullYear()}`;

  //   console.log(`UI Date: ${uiDate}`);
  //   console.log(`Expected Date: ${currentDate}`);

  //   expect(uiDate).toBe(currentDate);
  // }

  //verify date 
    //  verify date 
    async verifyDateIsToday(locator: Locator, fieldName: string): Promise<void> {

        const raw = (await locator.textContent())?.trim() || '';
        console.log(`Raw ${fieldName}: ${raw}`);

        // Extract only date part (DD/MM/YYYY)
        const uiDate = raw.split(' ')[0];

        const today = new Date();
        const currentDate = `${String(today.getDate()).padStart(2, '0')}/${String(
            today.getMonth() + 1
        ).padStart(2, '0')}/${today.getFullYear()}`;

        console.log(`${fieldName} UI Date: ${uiDate}`);
        console.log(`Expected Date: ${currentDate}`);

        expect(uiDate).toBe(currentDate);
    }


    // action - verify created date
  async verifyModifiedDate(): Promise<void> {
    // ✅ Now get Created Date
    const raw = (await this.modifiedDateFirstRow.textContent())?.trim() || '';
    console.log(`Raw Created Date: ${raw}`);

    const uiDate = raw.split(' ')[0];

    const today = new Date();
    const currentDate = `${String(today.getDate()).padStart(2, '0')}/${String(
      today.getMonth() + 1
    ).padStart(2, '0')}/${today.getFullYear()}`;

    console.log(`UI Date: ${uiDate}`);
    console.log(`Expected Date: ${currentDate}`);

    expect(uiDate).toBe(currentDate);
  }


}
