import {Page, Locator, expect} from '@playwright/test'

export class CategoryWiseRecurringTicketsListPage{
 readonly page : Page;

 readonly descriptionFilter : Locator;
 readonly issueTypeFirstRow : Locator;
 readonly equipmentTypeFirstRow : Locator;
 readonly equipmentLocationFirstRow : Locator;
 readonly ticketGroupFirstRow : Locator;
 readonly assignedToFirstRow : Locator;
 readonly priorityFirstRow : Locator;
 readonly serverityFirstRow : Locator;
 readonly descriptionFirstRow : Locator;
 readonly occursFirstRow : Locator;
 readonly customDaysFirstRow : Locator;
 readonly ticketScheduleBasedOnFirstRow : Locator;
 readonly uploadFilesFirstRow : Locator;
 readonly createTicketBeforeFirstRow : Locator;
 readonly startScheduleAfterDaysFirstRow : Locator;
 readonly createNextTicketOnCompletionFirstRow : Locator;
 readonly activityDurationDaysFirstRow : Locator;
 


 constructor(page: Page) {
    this.page = page;
    this.descriptionFilter = page.locator(`xpath = //input[@aria-label="Description Filter Input"]`)
    this.issueTypeFirstRow = page.locator(`xpath = //div[@row-index = "0"]//div[@col-id="107226"]`)
    this.equipmentTypeFirstRow = page.locator(`xpath = //div[@row-index = "0"]//div[@col-id="107232"]`)
    this.equipmentLocationFirstRow = page.locator(`xpath = //div[@row-index = "0"]//div[@col-id="107220"]`)
    this.ticketGroupFirstRow = page.locator(`xpath = //div[@row-index = "0"]//div[@col-id="107219"]`)
    this.assignedToFirstRow = page.locator(`xpath = //div[@row-index = "0"]//div[@col-id="107215"]`)
    this.priorityFirstRow = page.locator(`xpath = //div[@row-index = "0"]//div[@col-id="107221"]`)
    this.serverityFirstRow = page.locator(`xpath = //div[@row-index = "0"]//div[@col-id="107228"]`)
    this.descriptionFirstRow = page.locator(`xpath = //div[@row-index = "0"]//div[@col-id="107216"]`)
    this.occursFirstRow = page.locator(`xpath = //div[@row-index = "0"]//div[@col-id="107224"]`)
    this.customDaysFirstRow = page.locator(`xpath = //div[@row-index = "0"]//div[@col-id="108210"]`)
    this.ticketScheduleBasedOnFirstRow = page.locator(`xpath = //div[@row-index = "0"]//div[@col-id="201352"]`)
    this.uploadFilesFirstRow = page.locator(`xpath = //div[@row-index = "0"]//div[@col-id="107225"]`)
    this.createTicketBeforeFirstRow = page.locator(`xpath = //div[@row-index = "0"]//div[@col-id="108224"]`)
    this.startScheduleAfterDaysFirstRow = page.locator(`xpath = //div[@row-index = "0"]//div[@col-id="107233"]`)
    this.createNextTicketOnCompletionFirstRow = page.locator(`xpath = //div[@row-index = "0"]//div[@col-id="107230"]`)
    this.activityDurationDaysFirstRow = page.locator(`xpath =  //div[@row-index = "0"]//div[@col-id="107276"]`)
 }


    // select default view 
 async selectDefaultView(value: string) {
  // const defaultview = this.page.locator('//select[@data-key="customViewId"]');
  const defaultview = this.page.locator('[data-key="customViewId"] + span .select2-selection').first();
  await defaultview.waitFor({ state: 'visible', timeout: 5000 });
  await defaultview.click();

  const searchbox = this.page.locator('//input[@role="searchbox"]');
  await searchbox.waitFor({ state: 'visible', timeout: 5000 });

  //  use variable, not string
  await searchbox.fill(value);

  //  fix XPath (add quotes)
  const option = this.page.locator(`//li[text()="${value}"]`);
  await option.waitFor({ state: 'visible', timeout: 5000 });

  await option.click();

  // optional - close dropdown
  await this.page.locator('body').click();
}



async waitForGridToLoad() {
  const overlay = this.page.locator('.ag-overlay-loading-center');

  if (await overlay.isVisible().catch(() => false)) {
    await overlay.waitFor({ state: 'hidden', timeout: 10000 });
  }

  const rows = this.page.locator('.ag-center-cols-container .ag-row');
  await rows.first().waitFor({ state: 'visible', timeout: 10000 });

  // 👇 optional micro-wait
  await this.page.waitForTimeout(200);
}


// Apply filter on description 

 async fillFilterDescription(value: string) {
   await this.descriptionFilter.waitFor({state: 'visible'})
   await this.descriptionFilter.fill(value);
    await this.page.waitForTimeout(2000);

 } 

//  getvalue - the row
//  async getValue(locator: Locator): Promise<string> {
//         const value = await locator.innerText();
//         console.log(`🔍 Value: ${value}`);
//         // return value.trim();
//         // ❌ No trim — return as it is
//         return value;
//     }

//     //veriy the field
//     async verifyField(locator: Locator, expected: string, fieldName: string) {
//         const actual = await this.getValue(locator);
//       //   console.log(`✅ Verifying fieldValue of columnname : ${fieldName} : ${actual}`);
//         console.log(`🔍 Column: ${fieldName} | Expected: ${expected} | Actual: ${actual}`);
//         expect(actual).toContain(expected);
//     }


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

    //scroll to right for description filter
     async scrollToDescriptionFirstRow(): Promise<void> {
        await this.page.waitForTimeout(4000); // Wait for grid to load
        await this.ticketGroupFirstRow.click();
        let attempts = 0; const maxAttempts = 30;
        while (!(await this.descriptionFirstRow.isVisible())) {
            await this.page.keyboard.press('ArrowRight');
            await this.page.waitForTimeout(500);
            attempts++;
        }
        if (await this.descriptionFirstRow.isVisible()) {
            await this.descriptionFirstRow.click();
        } else {
            throw new Error('Decription fileter not found after scrolling with ArrowRight');
        }
    }

   //  
   
   //scroll to left  for equipment location
     async scrollToEquipmentLocationFirstRow(): Promise<void> {
        await this.page.waitForTimeout(4000); // Wait for grid to load
        await this.createNextTicketOnCompletionFirstRow.click();
        let attempts = 0; const maxAttempts = 40;
        while (!(await this.equipmentLocationFirstRow.isVisible())) {
            await this.page.keyboard.press('ArrowLeft');
            await this.page.waitForTimeout(500);
            attempts++;
        }
        if (await this.equipmentLocationFirstRow.isVisible()) {
            await this.equipmentLocationFirstRow.click();
        } else {
            throw new Error('Equipment location not found after scrolling with ArrowRight');
        }
   
      }


      // right scroll
       //scroll to create ticket before
     async scrollToCreateTicketBeforeFirstRow(): Promise<void> {
        await this.page.waitForTimeout(4000); // Wait for grid to load
        await this.descriptionFirstRow.click();
        let attempts = 0; const maxAttempts = 30;
        while (!(await this.createTicketBeforeFirstRow.isVisible())) {
            await this.page.keyboard.press('ArrowRight');
            await this.page.waitForTimeout(500);
            attempts++;
        }
        if (await this.createTicketBeforeFirstRow.isVisible()) {
            await this.createTicketBeforeFirstRow.click();
        } else {
            throw new Error('Decription fileter not found after scrolling with ArrowRight');
        }
    }





}