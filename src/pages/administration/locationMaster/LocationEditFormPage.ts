import { Page, Locator, expect } from '@playwright/test';

export class LocationEditFormPage {

  readonly page: Page;

  // ================= Buttons =================
  readonly ellipsisButton: Locator;
  readonly editButton: Locator;
  readonly editFormHeading : Locator;
  readonly updateButton: Locator;
  readonly cancelButton: Locator;
  readonly clearParentCategoryButton: Locator;

  // ================= Modal =================
  readonly modalTitle: Locator;
  // =======================================
   
    
    private locationNameInput: Locator;
    private locationCodeInput: Locator;
    readonly locationDescription: Locator;
    readonly parentLocationName: Locator;
    readonly primaryLocationhead: Locator;
    readonly addressLine1: Locator;
    readonly addressLine2: Locator;
    readonly country: Locator;
    readonly region: Locator;
    readonly subregion: Locator;
    readonly city: Locator;
    readonly postCode: Locator;
    readonly alternateLocationHead: Locator;
    readonly isInventoryLocationToggel: Locator;
    //  Additional Info
    readonly costCentre: Locator;
    readonly users: Locator;
    readonly stockReorderemail: Locator;
  
    //  locationNameLocalization
    readonly locationNameLocalizationInfoSection: Locator;
    readonly localizedLocationName: Locator;
    readonly localizedLocationLanguage: Locator;
    private saveButton: Locator;

 

  constructor(page: Page) {
    this.page = page;

    // ================= Buttons =================
    this.ellipsisButton = page.locator('xpath=(//a[@class="edit btn m-0 px-2"])[1]');
    this.editButton = page.locator('xpath = //a[@aria-label="Edit"][1]');
    this.editFormHeading = page.locator(`xpath = //h1[text() = "Update Location"]`)
    this.updateButton = page.locator(`//button[@type="submit" and .//span[text()="Update"]]`);
    this.cancelButton = page.locator(`//button[@type="reset" and contains(.,"Cancel/Clear")][1]`);
    this.clearParentCategoryButton = page.locator('a.clear-button[title="Clear"]').first();

    // ================= Modal ======================================================
    this.modalTitle = page.locator(`xpath = //h1[text() = "Update Location"]`);


    // =======================================================================
    this.locationNameInput = page.locator(`xpath=//input[@name="locationName"]`);
    this.parentLocationName = page.locator(`xpath = //div[@data-control-id="101910"]//label[text()="Parent Location Name"]/following::textarea[1]`)
    this.locationCodeInput = page.locator(`xpath=//input[@name="locationCode"]`);
    this.locationDescription = page.locator(`xpath = //input[@name = "locationDescription"]`)
    this.primaryLocationhead = page.locator(`xpath = //select[@name = "primaryLocationhead"]`)
    this.addressLine1 = page.locator(`xpath = //textarea[@data-name="column3"]`)
    this.addressLine2 = page.locator(`xpath = //textarea[@data-name="column7"]`);
    this.country = page.locator(`xpath = //input[@data-name="column4"]`)
    this.region = page.locator(`xpath = //input[@data-name="column8"]`)
    this.subregion = page.locator(`xpath = //input[@data-name="column5"]`);

    this.city = page.locator(`xpath = //input[@data-name="column9"]`);
    this.postCode = page.locator(`xpath = //input[@data-name="column6"]`);
    // this.alternateLocationHead = page.locator(`xpath = //select[@name="alternateLocationHead"]`)
    this.alternateLocationHead = page.locator(`xpath = //label[text() = "Alternate Location Head"]/following::span[1]`)
    this.isInventoryLocationToggel = page.locator(`xpath = //label[@data-control-id="101914"]`);

    // Additional Info
    this.costCentre = page.locator(`xpath = //select[@data-name="departmentId"]`)
    
    this.users = page.locator(`xpath = //select[@data-name="userId"]`)
    this.stockReorderemail = page.locator(`xpath = //select[@name="stockReorderemail"]`)
    // Location Name Localization
    this.locationNameLocalizationInfoSection = page.locator(`//div[text() = "Location Name Localization"]`)
    this.localizedLocationName = page.locator(`xpath = //input[@data-label="Location Name"]`);
    this.localizedLocationLanguage = page.locator(`xpath = //select[@data-label="Language"]`)

    this.saveButton = page.locator(`xpath=//button[text()="Cancel/Clear"]/following::button[@type="submit"][2]`);

    // ===============================================================================================================

    // ================= Form Fields =================
   
  }

  // ================= Navigation Actions =================

  async clickEllipsisButton(): Promise<void> {
    await expect(this.ellipsisButton).toBeVisible();
    await this.ellipsisButton.click();
  }

  async clickEditButton(): Promise<void> {
    await expect(this.editButton).toBeVisible();
    await this.editButton.click();
  }

  async clickUpdateButton(): Promise<void> {
    await expect(this.updateButton).toBeVisible();
    await this.updateButton.click();
  }

  async clickCancelButton(): Promise<void> {
    await expect(this.cancelButton).toBeVisible();
    await this.cancelButton.click();
  }

  //  verify parent ocation value 
  async verifyParentLocationName(expected: string) {
  const actual = await this.parentLocationName.inputValue();

  console.log("Actual:", actual);
  console.log("Expected:", expected);

  expect(actual.trim()).toBe(expected.trim());
}

  // ================= Modal Verification =================

  async verifyModalVisible(): Promise<void> {
    await expect(this.modalTitle).toBeVisible({ timeout: 10000 });
  }

  // ================= Get Pre-filled Values =================

  async getValue(locator: Locator): Promise<string> {
        const value = await locator.inputValue();
        console.log(`🔍 Value: ${value}`);
        // return value.trim();
        // ❌ No trim — return as it is
        return value;
    }

     //  verify the all filed 
    async verifyEditFormField(locator: Locator, expected: string) {
        const actual = await this.getValue(locator);
        console.log(`🔍 Value: ${actual}`);
        expect(actual).toContain(expected);
    }

  async getLocationName(): Promise<string> {
    await this.locationNameInput.waitFor({ state: 'visible' });
    const value = await this.locationNameInput.inputValue();
    console.log(`Pre-filled location Name: ${value}`);
    return value.trim();
  }
  

  

  async getLocationCode(): Promise<string> {
    await this.locationCodeInput.waitFor({ state: 'visible' });
    const value = await this.locationCodeInput.inputValue();
    console.log(`Pre-filled location Code: ${value}`);
    return value.trim();
  }

  async getLocationDescription(): Promise<string> {
    await this.locationDescription.waitFor({ state: 'visible' });
    const value = await this.locationDescription.inputValue();
    console.log(`Pre-filled location Description: ${value}`);
    return value.trim();
  }

  
  
  

  async getInventoryToggel(): Promise<boolean> {
    await this.isInventoryLocationToggel.waitFor({ state: 'visible' });
    const isChecked = await this.isInventoryLocationToggel.isChecked();
    console.log(`Pre-filled isInventoryLocationToggel : ${isChecked ? 'Yes' : 'No'}`);
    return isChecked;
  }

 
 

  

  // async getAlternateLocationHead(): Promise<string> {
  //   const selectedOption = await this.alternateLocationHead.locator('option[selected]').innerText();
  //   console.log(`Pre-filled Alternate Location Head: ${selectedOption}`);
  //   return selectedOption.trim();
  // }

  async getAlternateLocationHead(): Promise<string> {
  const value = await this.alternateLocationHead
    .locator('.select2-selection__choice__display')
    .first()
    .innerText();

  return value.split('(')[0].trim();
}


  async getPrimaryLocationhead(): Promise<string> {
    const selectedOption = await this.primaryLocationhead.locator('option[selected]').innerText();
    console.log(`Pre-filled Scrap  PrimaryLocationhead value: ${selectedOption}`);
    return selectedOption.trim();
  }

  async getLocalizedLocationName(): Promise<string> {
    await this.localizedLocationName.waitFor({ state: 'visible' });
    const value = await this.localizedLocationName.inputValue();
    console.log(`Pre-filled Localized Location Name: ${value}`);
    return value.trim();
  }

  async getLocalizedLocationLanguage(): Promise<string> {
    const selectedOption = await this.localizedLocationLanguage.locator('option[selected]').innerText();
    console.log(`Pre-filled Localized Language: ${selectedOption}`);
    return selectedOption.trim();
  }

  // ================= Verification Methods =================

  async verifyLocationName(expected: string): Promise<void> {
    const actual = await this.getLocationName();
    expect(actual).toBe(expected);
  }

  async verifyLocationCode(expected: string): Promise<void> {
    const actual = await this.getLocationCode();
    expect(actual).toBe(expected);
  }
   async verifyDepreciation(expected: string): Promise<void> {
    const actual = await this.getLocationDescription();
    expect(actual).toBe(expected);
  }

  async verifyInventoryToggel(expected: boolean): Promise<void> {
    const actual = await this.getInventoryToggel();
    expect(actual).toBe(expected);
  }

  async verifyInventoryText(expected: string): Promise<void> {
    const isChecked = await this.getInventoryToggel();
    const actualText = isChecked ? 'Yes' : 'No';
    expect(actualText).toBe(expected);
  }

  

  

  
  async verifyPrimaryLocationhead(expected: string): Promise<void> {
    const actual = await this.getPrimaryLocationhead();
     const normalize = (str: string) => str.replace(/\s+/g, '').trim();

  expect(normalize(actual)).toBe(normalize(expected));
    // expect(actual).toBe(expected);
  }

 

  async verifyAlternateLocationHead(expected: string): Promise<void> {
    const actual = await this.getAlternateLocationHead();
    expect(actual).toBe(expected);
  }

 

  async verifyLocalizedLocationName(expected: string): Promise<void> {
    const actual = await this.getLocalizedLocationName();
    expect(actual).toBe(expected);
  }

  async verifyLocalizedLocationLanguage(expected: string): Promise<void> {
    const actual = await this.getLocalizedLocationLanguage();
    expect(actual).toBe(expected);
  }

  // ================= Combined Verification Method =================

 

  // ================= Edit Actions =================

  // async fillCategoryName(value: string): Promise<void> {
  //   await this.categoryNameInput.clear();
  //   await this.categoryNameInput.fill(value);
  // }

  // async fillCategoryCode(value: string): Promise<void> {
  //   await this.categoryCodeInput.clear();
  //   await this.categoryCodeInput.fill(value);
  // }

  // async setCascade(value: boolean): Promise<void> {
  //   const isCurrentlyChecked = await this.cascadeToggle.isChecked();
  //   if (isCurrentlyChecked !== value) {
  //     await this.cascadeToggle.click();
  //   }
  // }

  // async fillEndOfLife(value: string): Promise<void> {
  //   await this.endOfLifeInput.clear();
  //   await this.endOfLifeInput.fill(value);
  // }

  // async selectEndOfLifeType(value: string): Promise<void> {
  //   await this.endOfLifeTypeDropdown.selectOption({ label: value });
  // }

  // async fillDepreciation(value: string): Promise<void> {
  //   await this.depreciationInput.clear();
  //   await this.depreciationInput.fill(value);
  // }

  // async fillScrapValue(value: string): Promise<void> {
  //   await this.scrapValueInput.clear();
  //   await this.scrapValueInput.fill(value);
  // }

  // async selectScrapValueType(value: string): Promise<void> {
  //   await this.scrapValueTypeDropdown.selectOption({ label: value });
  // }

  // async fillLocalizedCategoryName(value: string): Promise<void> {
  //   await this.localizedCategoryNameInput.clear();
  //   await this.localizedCategoryNameInput.fill(value);
  // }

  // async selectLocalizedLanguage(value: string): Promise<void> {
  //   await this.localizedLanguageDropdown.selectOption({ label: value });
  // }
}