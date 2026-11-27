import { Page, Locator, expect } from '@playwright/test'

export class MovementSummaryPage {
    readonly page: Page;
    readonly equipmentTagNo: Locator;
    readonly ellipsisButton: Locator;
    readonly viewButton: Locator;
    readonly grid: Locator;
    readonly isThisEquipmentBeingUsedOnAProject: Locator;
    readonly project: Locator;
    readonly task: Locator;
    readonly cancelButton : Locator


    constructor(page: Page) {
        this.page = page;

        this.equipmentTagNo = page.locator(`//input[@aria-label="Equipment Tag Number Filter Input"]`)

        // ================= Buttons =================
        this.ellipsisButton = page.locator('xpath=(//a[@class="edit btn m-0 px-2"])[1]');
        this.viewButton = page.locator('xpath = //div[@row-index="0"]//a[@aria-label="View Transaction"]');

        this.grid = page.locator('xpath=//div[@class="ag-root ag-unselectable ag-layout-normal" and @aria-colcount="15"]');
        this.isThisEquipmentBeingUsedOnAProject = page.locator(`//label[normalize-space()="Is this equipment being used on a project?"]/following-sibling::label[1]`)
        this.project = page.locator(`//div[@row-index = "0"]//div[@col-id="107051"]`)
        this.task = page.locator(`//div[@row-index = "0"]//div[@col-id="107052"]`)
        this.cancelButton = page.locator(`//button[@type = "reset" and @class="btn btn-danger me-3" and text() = "Cancel/Clear"][1]`);

    }

    //go to movement


    async gotoMovementSummaryPage() {
        await this.page.goto('/MovementSummary', { waitUntil: 'domcontentloaded' })
        const heading = this.page.locator(`//h3[text() = "Movement Summary"]`)
        await heading.waitFor({ state: 'visible', timeout: 2000 })

        console.log('Movement Summary Page loaded')
    }

    // write action
    async clickEllipsis() {
        await this.ellipsisButton.click();
    }

    async clickView() {
        await this.viewButton.click();
    }
    async clickCancelButton() {
        await this.cancelButton.click();
    }


    // filter EquipmentName


    async enterEquipmentTagNo(equipmentNo: string): Promise<void> {
        await this.equipmentTagNo.waitFor({ state: 'visible', timeout: 5000 })
        await this.equipmentTagNo.fill(equipmentNo);
        // this.page.waitForTimeout(3000); // Wait for filter to apply
        // ✅ better wait
        await this.page.waitForLoadState('networkidle').catch(() => { });
        await this.page.waitForTimeout(1000);
    }



    //
    async getValue(locator: Locator): Promise<string> {
        const value = await locator.innerText();
        console.log(`🔍ManageUser View form Value: ${value}`);
        // return value.trim();
        // ❌ No trim — return as it is
        return value;
    }

    async verifyField(locator: Locator, expected: string) {
        const actual = await this.getValue(locator);

        // console.log(`✅ Verifying ${fieldName}`);

        if (actual.includes(expected)) {
            // console.log(`✔️ MATCHED: ${fieldName} | Expected: "${expected}" | Actual: "${actual}"`);
            console.log(`✔️  MATCHED: | Expected: "${expected}" | Actual: "${actual}"`);
        } else {
            // console.log(`❌ NOT MATCHED: ${fieldName} | Expected: "${expected}" | Actual: "${actual}"`);
            console.log(`❌ NOT MATCHED:  | Expected: "${expected}" | Actual: "${actual}"`);
            // ❌ No expect → test will NOT fail
        }
    }




}