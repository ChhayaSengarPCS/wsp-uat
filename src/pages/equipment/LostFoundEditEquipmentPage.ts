import { Page, Locator, expect } from "@playwright/test"

export class LostFoundEditEquipmentPage {

    readonly page: Page;
    readonly editButton: Locator;
    readonly assetName: Locator;
    readonly remarks: Locator;
    readonly stolenRadio: Locator;
    readonly missingRadio: Locator;
    readonly additionalCCDropdown: Locator;
    readonly cancelButton: Locator;
    readonly updateButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.editButton = page.locator(`xpath = //`)
        // this.assetName = page.locator(`xpath = //label[text() = "Asset"]/following::span[1]`)
        this.assetName = page.locator(`xpath = //label[text() = "Asset"]/following::span[@data-select2-id="select2-data-13-ehxa"]`)
        this.remarks = page.locator(`xpath = //input[@name = "remarks"]`)
        this.stolenRadio = page.locator(`xpath=//label[text()="Stolen"]/preceding-sibling::input[@type="radio"]`);
        this.missingRadio = page.getByRole('radio', { name: 'Missing' });
        this.additionalCCDropdown = page.locator(`xpath = //label[text() = "Additional CC"]/following::span[1]`)
        this.cancelButton = page.locator(`xpath = //button[@type = "reset" and @class="btn btn-danger me-3" and text() = "Cancel/Clear"]`)
        this.updateButton = page.locator(`xpath = //button[@type = "submit" and @class="btn btn-primary"]//span[text() = "Update"]`)

    }

    // verify only AUTO ID from asset name
    async verifyAssetAutoId(expectedAutoId: string) {
        const fullText = await this.assetName.inputValue().catch(async () => {
            return (await this.assetName.innerText()).trim();
        });

        console.log(`🔍 Full Value: ${fullText}`);

        // Extract AUTO ID using regex
        const match = fullText.match(/AUTO\d+/);
        const actualAutoId = match ? match[0] : '';

        console.log(`🔍 Extracted AUTO ID: ${actualAutoId}`);
        console.log(`🔍 Expected AUTO ID: ${expectedAutoId}`);

        await expect(actualAutoId).toBe(expectedAutoId);
    }


    // async verifyAssetAutoId(expectedAutoId: string) {

    //     const fullText = await this.assetName.locator('.select2-selection__rendered').innerText();

    //     console.log(`🔍 Full Value: ${fullText}`);

    //     const extractedId = fullText.match(/\((.*?)\)/)?.[1]?.trim();

    //     console.log(`🔍 Extracted ID: ${extractedId}`);

    //     expect(extractedId).toBe(expectedAutoId);
    // }

    // ✅ VERIFY REMARKS
   
   
    //verifyRemarks
    async verifyRemarks(expected: string) {
        const actual = await this.remarks.inputValue();

        console.log(`🔍 Remarks: ${actual}`);

        await expect(actual).toBe(expected);
    }



    // ✅ VERIFY STATUS
    async verifyStatus(expected: 'Missing' | 'Stolen') {
        if (expected === 'Missing') {
            await expect(this.missingRadio).toBeChecked();
        } else {
            await expect(this.stolenRadio).toBeChecked();
        }
    }








    //   verify reporting manger 
    async getadditionalCCDropdown(): Promise<string> {
        const selectedOption = await this.additionalCCDropdown.locator('option[selected]').innerText();
        console.log(`Pre-filled additional CC : ${selectedOption}`);
        return selectedOption.trim();
    }


    async verifyadditionalCCDropdown(expected: string): Promise<void> {
        const actual = await this.getadditionalCCDropdown();
        expect(actual).toBe(expected);
    }




    //   cancel button 
    async clickCancelButton(): Promise<void> {
        await this.cancelButton.waitFor({ state: 'visible', timeout: 20000 });
        await this.cancelButton.click();

    }


    async selectStatus(status: 'Missing' | 'Stolen') {
        if (status === 'Missing') {
            await this.missingRadio.check();
        } else {
            await this.stolenRadio.check();
        }
    }


    // update button
    async clickUpdateButton(): Promise<void> {
        await this.updateButton.waitFor({ state: 'visible', timeout: 20000 });
        await this.updateButton.click();
    }





}