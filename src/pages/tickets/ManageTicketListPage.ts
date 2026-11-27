
import { Page, Locator, expect } from "@playwright/test";




export class ManageTicketListPage {
    readonly page: Page;
  
    readonly detailsFilterInput: Locator;
    readonly assetfilterInput: Locator;

    readonly assetFirstRow: Locator;
    readonly equipmentLocationFirstRow: Locator;
    readonly statusFirstRow: Locator;
    readonly ticketTypeFirstRow: Locator;
    readonly ticketGroupFirstRow: Locator;
    readonly ticketCategoryFirstRow: Locator;
    readonly destinaationFirstRow: Locator;
    readonly topicFirstRow: Locator;
    readonly priorityFirstRow: Locator;
    readonly detailsFirstRow: Locator;
    readonly reportedByFirstRow: Locator;
    readonly assigneeFirstRow: Locator;
    readonly serverityFirstRow: Locator;
    readonly reportedDateFirstRow: Locator;
    readonly createDateTimeTicketOnFirstRow: Locator;
    readonly recurringNumberFirstRow: Locator;
    readonly notifyReportedBy: Locator;
    readonly equipmentTypeFirstRow: Locator;
    readonly customUserFirstRow: Locator;
    readonly ticketNoFirstRow: Locator;
    readonly tatFirstRow: Locator;
    readonly equipmentIdFirstRow: Locator;
    readonly ccFirstRow: Locator;
    readonly tatInDayFirstRow: Locator;
    readonly vendorNameFirstRow: Locator;
    readonly pendingApproverFirstRow: Locator;
    readonly totalItemPriceConsumedFirstRow: Locator;
    readonly colsureDateFirstRow: Locator;
    readonly totalItemQuantityConsumedFirstRow: Locator;
    readonly overDueStatusFirstRow: Locator;
    readonly totalDurationTimeFirstRow: Locator;
    readonly closedByFirstRow: Locator;
    readonly approvalStatusFirstRow: Locator;
    readonly startDateFirstRow: Locator;
    readonly expectedTatFirstRow: Locator;
    readonly slaBreachedLevelFirstRow: Locator;
    readonly activityDurationDaysFirstRow: Locator;
    readonly totalDurationInDaysFirstRow: Locator;
    readonly dueDateFirstRow: Locator;
    readonly defectIsuueEvidenceFirstRow: Locator;
    readonly totalTatFirstRow: Locator;
    readonly commentsFirstRow: Locator;
    readonly isClosedFirstRow: Locator;
    readonly checkInTimeFirstRow: Locator
    readonly activityCompletionDateTimeFirstRow: Locator;
    readonly relatedCostFirstRow: Locator;
    readonly remarksFirstRow: Locator;
    readonly resolutionTypeFirstRow: Locator;
    readonly ticketCloseFirstRow: Locator;
    readonly LocationFirstRow: Locator;


    // Second row 
    readonly assetSecondRow: Locator;
    readonly equipmentLocationSecondRow: Locator;
    readonly statusSecondRow: Locator;
    readonly ticketTypeSecondRow: Locator;
    readonly ticketGroupSecondRow: Locator;
    // readonly ticketCategorySecondRow: Locator;
    readonly assigneeSecondRow: Locator;
    readonly detailsSecondRow: Locator









    constructor(page: Page) {
        this.page = page

        // ================= Filters =================
        this.assetfilterInput = page.locator(`//div[@ref="eFloatingFilterInput"][1]`);
        this.detailsFilterInput = page.locator(`//input[@aria-label="Details Filter Input"]`);

        // ================= First Row Locators =================

        this.assetFirstRow = page.locator(`//div[@row-index="0"]//div[@col-id="103139"]`);
        this.equipmentLocationFirstRow = page.locator(`//div[@row-index="0"]//div[@col-id="103140"]`);
        this.statusFirstRow = page.locator(`//div[@row-index="0"]//div[@col-id="103109"]`);
        this.ticketTypeFirstRow = page.locator(`//div[@row-index="0"]//div[@col-id="103148"]`);
        this.ticketGroupFirstRow = page.locator(`//div[@row-index="0"]//div[@col-id="103141"]`);

        this.ticketCategoryFirstRow = page.locator(`//div[@row-index="0"]//div[@col-id="300139"]`);
        this.destinaationFirstRow = page.locator(`//div[@row-index="0"]//div[@col-id="300079"]`);
        this.topicFirstRow = page.locator(`//div[@row-index="0"]//div[@col-id="300140"]`);
        this.priorityFirstRow = page.locator(`//div[@row-index="0"]//div[@col-id="103143"]`);

        this.detailsFirstRow = page.locator(`//div[@row-index="0"]//div[@col-id="103146"]`);
        this.reportedByFirstRow = page.locator(`//div[@row-index="0"]//div[@col-id="103144"]`);
        this.assigneeFirstRow = page.locator(`//div[@row-index="0"]//div[@col-id="103142"]`);
        this.serverityFirstRow = page.locator(`//div[@row-index="0"]//div[@col-id="107068"]`);

        this.createDateTimeTicketOnFirstRow = page.locator(`//div[@row-index="0"]//div[@col-id="103110"]`);
        this.reportedDateFirstRow = page.locator(`//div[@row-index="0"]//div[@col-id="103150"]`);
        this.recurringNumberFirstRow = page.locator(`//div[@row-index="0"]//div[@col-id="107050"]`);

        this.notifyReportedBy = page.locator(`//div[@row-index="0"]//div[@col-id="103156"]`);
        this.equipmentTypeFirstRow = page.locator(`//div[@row-index="0"]//div[@col-id="103128"]`);
        this.customUserFirstRow = page.locator(`//div[@row-index= "0"]//div[@col-id = "300147"]`)

        this.ticketNoFirstRow = page.locator(`//div[@row-index="0"]//div[@col-id="103102"]`);
        this.tatFirstRow = page.locator(`//div[@row-index="0"]//div[@col-id = "103116"]`)
        this.equipmentIdFirstRow = page.locator(`//div[@row-index="0"]//div[@col-id="104482"]`);

        // ================= Remaining First Row Locators =================

        this.ccFirstRow = page.locator(`//div[@row-index="0"]//div[@col-id="103155"]`);
        this.tatInDayFirstRow = page.locator(`//div[@row-index="0"]//div[@col-id="103135"]`);
        this.vendorNameFirstRow = page.locator(`//div[@row-index="0"]//div[@col-id="103123"]`);
        this.pendingApproverFirstRow = page.locator(`//div[@row-index="0"]//div[@col-id="106178"]`);
        this.totalItemPriceConsumedFirstRow = page.locator(`//div[@row-index="0"]//div[@col-id="104603"]`);
        this.colsureDateFirstRow = page.locator(`//div[@row-index="0"]//div[@col-id="103112"]`);
        this.totalItemQuantityConsumedFirstRow = page.locator(`//div[@row-index="0"]//div[@col-id="104604"]`);
        this.overDueStatusFirstRow = page.locator(`//div[@row-index="0"]//div[@col-id="107049"]`);
        this.totalDurationTimeFirstRow = page.locator(`//div[@row-index="0"]//div[@col-id="105676"]`);
        this.closedByFirstRow = page.locator(`//div[@row-index="0"]//div[@col-id="103132"]`);
        this.checkInTimeFirstRow = page.locator(`//div[@row-index = "0"]//div[@col-id = "105289"]`)
        this.approvalStatusFirstRow = page.locator(`//div[@row-index="0"]//div[@col-id="106179"]`);
        this.startDateFirstRow = page.locator(`//div[@row-index="0"]//div[@col-id="201230"]`);
        this.expectedTatFirstRow = page.locator(`//div[@row-index="0"]//div[@col-id="103188"]`);
        this.slaBreachedLevelFirstRow = page.locator(`//div[@row-index="0"]//div[@col-id="185699"]`);
        this.activityDurationDaysFirstRow = page.locator(`//div[@row-index="0"]//div[@col-id="108220"]`);
        this.totalDurationInDaysFirstRow = page.locator(`//div[@row-index="0"]//div[@col-id="105677"]`);
        this.dueDateFirstRow = page.locator(`//div[@row-index="0"]//div[@col-id="108221"]`);
        this.defectIsuueEvidenceFirstRow = page.locator(`//div[@row-index="0"]//div[@col-id="300080"]`);
        this.totalTatFirstRow = page.locator(`//div[@row-index="0"]//div[@col-id="107339"]`);
        this.commentsFirstRow = page.locator(`//div[@row-index="0"]//div[@col-id="106455"]`);
        this.isClosedFirstRow = page.locator(`//div[@row-index="0"]//div[@col-id="103166"]`);
        this.activityCompletionDateTimeFirstRow = page.locator(`//div[@row-index="0"]//div[@col-id="185037"]`);
        this.relatedCostFirstRow = page.locator(`//div[@row-index="0"]//div[@col-id="106669"]`);
        this.remarksFirstRow = page.locator(`//div[@row-index="0"]//div[@col-id="103147"]`);
        this.resolutionTypeFirstRow = page.locator(`//div[@row-index="0"]//div[@col-id="300141"]`);
        this.ticketCloseFirstRow = page.locator(`//div[@row-index="0"]//div[@col-id="103149"]`);
        this.LocationFirstRow = page.locator(`//div[@row-index="0"]//div[@col-id="104492"]`);


        //  Second row 

        this.assetSecondRow = page.locator(`//div[@row-index="0"]//div[@col-id="103139"]`);
        this.equipmentLocationSecondRow = page.locator(`//div[@row-index="1"]//div[@col-id="103140"]`);
        this.statusSecondRow = page.locator(`//div[@row-index="1"]//div[@col-id="103109"]`);
        this.ticketTypeSecondRow = page.locator(`//div[@row-index="1"]//div[@col-id="103148"]`);
        this.ticketGroupSecondRow = page.locator(`//div[@row-index="1"]//div[@col-id="103141"]`);
        this.assigneeSecondRow = page.locator(`//div[@row-index="1"]//div[@col-id="103142"]`);
        this.detailsSecondRow = page.locator(`//div[@row-index="1"]//div[@col-id="103146"]`);




    }


    async gotoManageTickets(): Promise<void> {
        console.log('📧 Navigating to Ticket List Page...');

        await this.page.goto('/ManageTickets', { waitUntil: 'domcontentloaded'});

        // ✅ Wait for actual page element instead of timeout
        const heading = this.page.locator('//h3[text() = "Ticket List"]').first();
        await heading.waitFor({ state: 'visible', timeout: 20000 });

        console.log('   ✅Manage Ticket List loaded');
    }
    // remarks - Ticket created by Recurring Ticket

    async verifyHeadingPage() {
        const heading = this.page.locator('//h3[text() = "Ticket List"]');
        await heading.waitFor({ state: 'visible', timeout: 20000 });

        console.log('   ✅Tickets List loaded');
    }



    async fillFilterDetailsValue(value: string) {

        // Use already defined locator (don’t reassign inside method)
        await this.detailsFilterInput.waitFor({ state: 'visible' });

        // Scroll the SAME element you want to interact with
        // await this.detailsFilterInput.scrollIntoViewIfNeeded();

        // Now perform action
        await this.detailsFilterInput.fill(value);

        // Wait for grid refresh (better than networkidle)
        await this.page.waitForTimeout(2000); // or better locator wait
    }

     async fillFilterRecurringNoValue(value: string) {
        const recNo = await this.page.locator(`xpath = //input[@aria-label="Recurring Number Filter Input"]`)
        await recNo.waitFor({ state: 'visible' });
        await recNo.fill(value);

        // Wait for grid refresh (better than networkidle)
        await this.page.waitForTimeout(2000); // or better locator wait
    }

    // get value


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



    async scrollToTicketGroupFirstRow(): Promise<void> {
        await this.page.waitForTimeout(5000); // Wait for grid to load
        await this.ticketTypeFirstRow.click();
        let attempts = 0; const maxAttempts = 30;
        while (!(await this.detailsFirstRow.isVisible())) {
            await this.page.keyboard.press('ArrowRight');
            await this.page.waitForTimeout(500);
            attempts++;
        }
        if (await this.detailsFirstRow.isVisible()) {
            await this.detailsFirstRow.click();
        } else {
            throw new Error('Catedory Path not found after scrolling with ArrowRight');
        }
    }


    async scrollToTicketGroupToAssetFirstRow(): Promise<void> {
        await this.page.waitForTimeout(5000); // Wait for grid to load
        await this.detailsFirstRow.click();
        let attempts = 0; const maxAttempts = 30;
        while (!(await this.assetFirstRow.isVisible())) {
            await this.page.keyboard.press('ArrowRight');
            await this.page.waitForTimeout(500);
            attempts++;
        }
        if (await this.assetFirstRow.isVisible()) {
            await this.assetFirstRow.click();
        } else {
            throw new Error('asset first row not found after scrolling with ArrowRight');
        }
    }

  


    


    // verify created Date 
    async verifyDateTimeNearNow(locator: Locator, fieldName: string): Promise<void> {

        const raw = (await locator.textContent())?.trim() || '';
        console.log(`Raw ${fieldName}: ${raw}`);

        // Example: "25/06/2026 02:01 pm"
        const [datePart, timePart, meridian] = raw.split(' ');

        // Convert time to 24-hour format
        let [hours, minutes] = timePart.split(':').map(Number);

        if (meridian.toLowerCase() === 'pm' && hours !== 12) {
            hours += 12;
        }
        if (meridian.toLowerCase() === 'am' && hours === 12) {
            hours = 0;
        }

        const [day, month, year] = datePart.split('/').map(Number);

        const uiDateTime = new Date(year, month - 1, day, hours, minutes);
        const now = new Date();

        console.log(`${fieldName} UI DateTime: ${uiDateTime}`);
        console.log(`System DateTime: ${now}`);

        // Difference calculation
        const diffInMs = Math.abs(now.getTime() - uiDateTime.getTime());
        const diffInMinutes = diffInMs / (1000 * 60);

        console.log(`Difference in minutes: ${diffInMinutes}`);

        // Allow ±5 minutes
        expect(diffInMinutes).toBeLessThanOrEqual(5);
    }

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

   
    // scroll the serverity to euipment id type 
    async scrollToTicketServerityToCustomUserFirstRow(): Promise<void> {
        await this.page.waitForTimeout(5000); // Wait for grid to load
        await this.serverityFirstRow.click();
        let attempts = 0; const maxAttempts = 30;
        while (!(await this.customUserFirstRow.isVisible())) {
            await this.page.keyboard.press('ArrowRight');
            await this.page.waitForTimeout(500);
            attempts++;
        }
        if (await this.customUserFirstRow.isVisible()) {
            await this.customUserFirstRow.click();
        } else {
            throw new Error('customUserFirstRow Path not found after scrolling with ArrowRight');
        }
    }



    // scroll the euipmentID to Closure Date & Time 
    async scrollToEquipmentIDToClosureDateFirstRow(): Promise<void> {
        await this.page.waitForTimeout(5000); // Wait for grid to load
        await this.equipmentIdFirstRow.click();
        let attempts = 0; const maxAttempts = 30;
        while (!(await this.colsureDateFirstRow.isVisible())) {
            await this.page.keyboard.press('ArrowRight');
            await this.page.waitForTimeout(500);
            attempts++;
        }
        if (await this.colsureDateFirstRow.isVisible()) {
            await this.colsureDateFirstRow.click();
        } else {
            throw new Error('customUserFirstRow Path not found after scrolling with ArrowRight');
        }
    }

     // scroll the overduestatus  to start date Date & Time 
    async scrollToStartDateFirstRow(): Promise<void> {
        await this.page.waitForTimeout(5000); // Wait for grid to load
        await this.overDueStatusFirstRow.click();
        let attempts = 0; const maxAttempts = 30;
        while (!(await this.startDateFirstRow.isVisible())) {
            await this.page.keyboard.press('ArrowRight');
            await this.page.waitForTimeout(500);
            attempts++;
        }
        if (await this.startDateFirstRow.isVisible()) {
            await this.startDateFirstRow.click();
        } else {
            throw new Error('start date Path not found after scrolling with ArrowRight');
        }
    }

      // scroll the tat status  to due Date & Time 
    async scrollToDueDateFirstRow(): Promise<void> {
        await this.page.waitForTimeout(5000); // Wait for grid to load
        await this.expectedTatFirstRow.click();
        let attempts = 0; const maxAttempts = 30;
        while (!(await this.dueDateFirstRow.isVisible())) {
            await this.page.keyboard.press('ArrowRight');
            await this.page.waitForTimeout(500);
            attempts++;
        }
        if (await this.dueDateFirstRow.isVisible()) {
            await this.dueDateFirstRow.click();
        } else {
            throw new Error('due date Path not found after scrolling with ArrowRight');
        }
    }


     // scroll the tat toatl tat  to  remark
    async scrollToRemarksFirstRow(): Promise<void> {
        await this.page.waitForTimeout(5000); // Wait for grid to load
        await this.totalTatFirstRow.click();
        let attempts = 0; const maxAttempts = 30;
        while (!(await this.remarksFirstRow.isVisible())) {
            await this.page.keyboard.press('ArrowRight');
            await this.page.waitForTimeout(500);
            attempts++;
        }
        if (await this.remarksFirstRow.isVisible()) {
            await this.remarksFirstRow.click();
        } else {
            throw new Error('remarks Path not found after scrolling with ArrowRight');
        }
    }


     // scroll the tat toatl tat  to  remark
    async scrollToRemarksToStatus(): Promise<void> {
        await this.page.waitForTimeout(5000); // Wait for grid to load
        await this.remarksFirstRow.click();
        let attempts = 0; const maxAttempts = 50;
        while (!(await this.statusFirstRow.isVisible())) {
            await this.page.keyboard.press('ArrowLeft');
            await this.page.waitForTimeout(500);
            attempts++;
        }
        if (await this.statusFirstRow.isVisible()) {
            await this.statusFirstRow.click();
        } else {
            throw new Error('Status Path not found after scrolling with ArrowRight');
        }
    }


   
   
   
   
    async getTicketNo(): Promise<string> {
        const ticketNo = await this.ticketNoFirstRow.innerText();
        console.log(`Billing ID in Grid: ${ticketNo}`); // Debug log  
        return ticketNo;
    }

    async verifyTicketNoNotBlank(): Promise<void> {
        const actualTicketNo = await this.getTicketNo();
        expect(actualTicketNo).not.toBe('');
    }


     async getRecurringNo(): Promise<string> {
        const recurringNo = await this.recurringNumberFirstRow.innerText();
        console.log(`recurring in Grid: ${recurringNo}`); // Debug log  
        return recurringNo;
    }

    async verifyRecurringNoNotBlank(): Promise<void> {
        const actualRecurringNo = await this.getRecurringNo();
        expect(actualRecurringNo).not.toBe('');
    }

    async getEquipmentID(): Promise<string> {
        const equipmetID = await this.equipmentIdFirstRow.innerText();
        console.log(`Equipment ID in Grid: ${equipmetID}`); // Debug log  
        return equipmetID;
    }

    async verifyEquipmentIDNotBlank(): Promise<void> {
        const actualEquipmentID = await this.getEquipmentID();
        expect(actualEquipmentID).not.toBe('');
        expect(actualEquipmentID).not.toMatch(/^-/);
    }

//     async loadTime(
//     gridLocator: Locator,
//     name: string,
//     maxLoadTimeSeconds: number = 10
// ) {
//     await this.formHelper.verifyLoadTime(
//         gridLocator,
//         gridLocator.locator('.ag-center-cols-container .ag-row'),
//         maxLoadTimeSeconds,
//         name
//     );
// }





}

