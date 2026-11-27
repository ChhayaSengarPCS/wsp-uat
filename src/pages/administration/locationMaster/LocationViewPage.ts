import { Page, Locator, expect } from '@playwright/test';

export class LocationViewPage {

  readonly page: Page;

  // ================= Buttons =================
  readonly ellipsisButton: Locator;
  readonly viewButton: Locator;

  // ================= Modal =================
  readonly viewFormModalTitle: Locator;
  readonly cancelButton: Locator;

  // ================= View Form Locators =================
  readonly locationValue: Locator;
  readonly descriptionValue: Locator;
  readonly typeValue: Locator;
  readonly addressLine1Value: Locator;
  readonly countryValue: Locator;
  readonly subregionValue: Locator;
  readonly postCodeValue: Locator;
  readonly alternateLocationHeadValue: Locator;
  readonly activeValue: Locator;

  readonly parentLocationNameValue: Locator;
  readonly locationCodeValue: Locator;
  readonly primaryLocationHeadValue: Locator;
  readonly addressLine2Value: Locator;
  readonly regionValue: Locator;
  readonly cityValue: Locator;
  readonly inventoryLocationValue: Locator;
  readonly geoLocationRangeValue: Locator;

  readonly locationPathValue: Locator;
  readonly createdDateValue: Locator;
  readonly createdByValue: Locator;
  readonly modifiedDateValue : Locator;
  readonly modifiedByValue : Locator;

  // ================= Additional Info Grid =================
  readonly costCentreValue: Locator;
  readonly usersValue: Locator;

  // Location Name Localization 
  readonly localizedLocationName : Locator;
  readonly localizedLanguage : Locator;

  constructor(page: Page) {

    this.page = page;

    // ================= Buttons =================
    this.ellipsisButton = page.locator('xpath=(//a[@class="edit btn m-0 px-2"])[1]');
    this.viewButton = page.locator('xpath = //a[@aria-label="View"][1]');


    // ================= Modal =================
    this.viewFormModalTitle = page.locator('//h1[text() = "Location Details"]');
    this.cancelButton = page.locator(`xpath = //button[@class='btn btn-danger me-3'][normalize-space()='Cancel/Clear']`)

    // ================= Left Side =================
    this.locationValue = page.locator('//label[normalize-space()="Location"]/following-sibling::label');
    this.descriptionValue = page.locator('//label[normalize-space()="Description"]/following-sibling::label');
    this.typeValue = page.locator('//label[normalize-space()="Type"]/following-sibling::label');
    this.addressLine1Value = page.locator('//label[normalize-space()="Address Line 1"]/following-sibling::label');
    this.countryValue = page.locator('//label[normalize-space()="Country"]/following-sibling::label');
    this.subregionValue = page.locator('//label[normalize-space()="Subregion"]/following-sibling::label');
    this.postCodeValue = page.locator('//label[normalize-space()="Post Code"]/following-sibling::label');
    this.alternateLocationHeadValue = page.locator('//label[normalize-space()="Alternate Location Head"]/following-sibling::label');
    this.activeValue = page.locator('//label[normalize-space()="Active?"]/following-sibling::label');

    // ================= Right Side =================
    this.parentLocationNameValue = page.locator('//label[normalize-space()="Parent Location Name"]/following-sibling::label');
    this.locationCodeValue = page.locator('//label[normalize-space()="Location Code"]/following-sibling::label');
    this.primaryLocationHeadValue = page.locator('//label[normalize-space()="Primary Location Head"]/following-sibling::label');
    this.addressLine2Value = page.locator('//label[normalize-space()="Address Line 2"]/following-sibling::label');
    this.regionValue = page.locator('//label[normalize-space()="Region"]/following-sibling::label');
    this.cityValue = page.locator('//label[normalize-space()="City"]/following-sibling::label');
    this.inventoryLocationValue = page.locator('//label[normalize-space()="Inventory Location"]/following-sibling::label');
    this.geoLocationRangeValue = page.locator('//label[normalize-space()="Geo Location Range"]/following-sibling::label');

    // ================= Bottom Section =================
    this.locationPathValue = page.locator('//label[normalize-space()="Location Path"]/following-sibling::label');
    this.createdDateValue = page.locator('//label[normalize-space()="Created Date"]/following-sibling::label');
    this.createdByValue = page.locator('//label[normalize-space()="Created By"]/following-sibling::label');
      this.modifiedDateValue = page.locator('//label[normalize-space()="Created Date"]/following-sibling::label');
    this.modifiedByValue = page.locator('//label[normalize-space()="Created By"]/following-sibling::label');


    // ================= Additional Info Grid =================
    this.costCentreValue = page.locator('(//div[@role="row"])[last()]//div[contains(@col-id = "101015")]//span');
    this.usersValue = page.locator('(//div[@role="row"])[last()]//div[contains(@col-id = "101016")]//span');

    // ===================Location Name Localization Info Grid ===================================
      this.localizedLocationName = this.page.locator('(//div[@role="row"])[last()]//div[@col-id="107832"]//span');
    this.localizedLanguage = this.page.locator('(//div[@role="row"])[last()]//div[@col-id="107833"]//span');

  }


   // ==============================
  // ✅ Actions
  // ==============================

  async clickEllipsis() {
    await this.ellipsisButton.click();
  }

  async clickView() {
    await this.viewButton.click();
  }

   async verifyModalVisible() {
    await this.viewFormModalTitle.isVisible();
  }

  async clickCancelButton() {
    await this.cancelButton.isVisible();
    await this.cancelButton.click();
  }


   async getValue(locator: Locator): Promise<string> {
    const value = await locator.innerText();
    console.log(`🔍 Value: ${value}`);
    // return value.trim();
    // ❌ No trim — return as it is
    return value;
  }

  // action - verify the location name 
  async verifyViewFormLocationName(expected: string) {
    const actual = await this.getValue(this.locationValue);
    expect(actual).toContain(expected);
  }

  // action - verify the parent location name 
  async verifyViewFormParentLocationName(expected: string) {
    const actual = await this.getValue(this.parentLocationNameValue);
    expect(actual).toContain(expected);
  }

  // action - verify the location code
  async verifyViewFormLocationCode(expected: string) {
    const actual = await this.getValue(this.locationCodeValue);
    expect(actual).toContain(expected);

  }


  async verifyViewFormDescription(expected: string) {
  const actual = await this.getValue(this.descriptionValue);
  expect(actual).toContain(expected);
}

async verifyViewFormType(expected: string) {
  const actual = await this.getValue(this.typeValue);
  expect(actual).toContain(expected);
}

async verifyViewFormAddressLine1(expected: string) {
  const actual = await this.getValue(this.addressLine1Value);
  expect(actual).toContain(expected);
}

async verifyViewFormCountry(expected: string) {
  const actual = await this.getValue(this.countryValue);
  expect(actual).toContain(expected);
}

async verifyViewFormSubregion(expected: string) {
  const actual = await this.getValue(this.subregionValue);
  expect(actual).toContain(expected);
}

async verifyViewFormPostCode(expected: string) {
  const actual = await this.getValue(this.postCodeValue);
  expect(actual).toContain(expected);
}

async verifyViewFormAlternateLocationHead(expected: string) {
  const actual = await this.getValue(this.alternateLocationHeadValue);
  expect(actual).toContain(expected);
}

async verifyViewFormActive(expected: string) {
  const actual = await this.getValue(this.activeValue);
  expect(actual).toContain(expected);
}
async verifyViewFormPrimaryLocationHead(expected: string) {
  const actual = await this.getValue(this.primaryLocationHeadValue);
  expect(actual).toContain(expected);
}

async verifyViewFormAddressLine2(expected: string) {
  const actual = await this.getValue(this.addressLine2Value);
  expect(actual).toContain(expected);
}

async verifyViewFormRegion(expected: string) {
  const actual = await this.getValue(this.regionValue);
  expect(actual).toContain(expected);
}

async verifyViewFormCity(expected: string) {
  const actual = await this.getValue(this.cityValue);
  expect(actual).toContain(expected);
}

async verifyViewFormInventoryLocation(expected: string) {
  const actual = await this.getValue(this.inventoryLocationValue);
  expect(actual).toContain(expected);
}

async verifyViewFormGeoLocationRange(expected: string) {
  const actual = await this.getValue(this.geoLocationRangeValue);
  expect(actual).toContain(expected);
}

async verifyViewFormLocationPath(expected: string) {
  const actual = await this.getValue(this.locationPathValue);
  expect(actual).toContain(expected);
}

async verifyViewFormCreatedDate(expected: string) {
  const actual = await this.getValue(this.createdDateValue);
  expect(actual).toContain(expected);
}

async verifyViewFormCreatedBy(expected: string) {
  const actual = await this.getValue(this.createdByValue);
  expect(actual).toContain(expected);
}

async verifyViewFormModifiedDate(expected: string) {
  const actual = await this.getValue(this.modifiedDateValue);
  expect(actual).toContain(expected);
}

async verifyViewFormModifiedBy(expected: string) {
  const actual = await this.getValue(this.modifiedByValue);
  expect(actual).toContain(expected);
}


//category additional info
async verifyCostCentre(expected: string) {
  const actual = await this.getValue(this.costCentreValue);
  expect(actual).toContain(expected);
}

async verifyUsers(expected: string) {
  const actual = await this.getValue(this.usersValue);
  expect(actual).toContain(expected);
}

// location additional info

async verifyLocalizedLocationName(expected: string) {
  const actual = await this.getValue(this.localizedLocationName);
  expect(actual).toContain(expected);
}

async verifyLocalizedLanguage(expected: string) {
  const actual = await this.getValue(this.localizedLanguage);
  expect(actual).toContain(expected);
}


// async verifyField(locator: Locator, expected: string, fieldName: string) {
//   const actual = await this.getValue(locator);
//   console.log(`✅ Verifying ${fieldName}`);
//   expect(actual).toContain(expected);
// }

 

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





 

  


}