
 
 

 
import { test, expect } from "@playwright/test";
import { accountpage } from "pages/accountpage";
// import { LoginPage } from "../src/LoginPage";

import { AddAssetPage } from "pages/addAssetPage";
 
test("Revenue Group Verify on update and grid", async ({ page }) => {
    test.setTimeout(240000);
 
    const loginPage = new accountpage(page);
    const assetPage = new AddAssetPage(page);
    const timestamp = Date.now();
    const equipmentTagNumber01 = `TagNo-${timestamp}`;
    const equipmentTagNumber02 = `TagNo-${timestamp + 1}`;
    const equipmentName01 = `Equipment-${timestamp}`;
    const equipmentName02 = `Equipment-${timestamp + 1}`;
    const revenueGroup = "9219 - Project Delivery";
 
    const expectedAssets = [
        {
            equipmentName: equipmentName01,
            tagNumber: equipmentTagNumber01,
            revenueGroup
        },
        {
            equipmentName: equipmentName02,
            tagNumber: equipmentTagNumber02,
            revenueGroup
        },
    ];
 
    await loginPage.navigateToLoginPage();
    await loginPage.enterOrgName("uat");
    await loginPage.clickSaveButton();
    await loginPage.clickLink();
    await loginPage.fillEmail("support@pcsinfinity.in");
    await loginPage.fillPassword("abc");
    await loginPage.signIn();
    await expect(
        page.getByRole("searchbox", { name: "Search" })
    ).toBeVisible({ timeout: 60000 });
 
    await assetPage.navigateToAddAsset();
    await assetPage.fillEquipmentName(equipmentName01);
    await page.waitForTimeout(5000);
    await assetPage.selectEquipmentType("Automation_Anshika");
    await assetPage.selectCurrentLocation("Automation_location_Chhaya");
    await assetPage.selectHomeLocation("Automation_location_Chhaya");
    await assetPage.selectStatus("In Stock");
    await assetPage.fillEquipmentTagNumber(equipmentTagNumber01);
    await assetPage.selectRevenueGroupExpenditureOrg(revenueGroup);
    await assetPage.clickPurchaseInfoArrow();
    await assetPage.selectChargeableBehaviour("Fully Chargeable");
    await assetPage.clickSaveButton();
   /* await assetPage.verifyToast(
        "Done!",
        "Information has been saved successfully"
    );
*/
    await assetPage.navigateToAddAsset();
    await assetPage.fillEquipmentName(equipmentName02);
    await page.waitForTimeout(5000);
    await assetPage.selectEquipmentType("Automation_Anshika");
    await assetPage.selectCurrentLocation("Automation_location_Chhaya");
    await assetPage.selectHomeLocation("Automation_location_Chhaya");
    await assetPage.selectStatus("In Stock");
    await assetPage.fillEquipmentTagNumber(equipmentTagNumber02);
    await assetPage.selectRevenueGroupExpenditureOrg(revenueGroup);
    await assetPage.clickPurchaseInfoArrow();
    await assetPage.selectChargeableBehaviour("Fully Chargeable");
    await assetPage.clickSaveButton();
   /* await assetPage.verifyToast(
        "Done!",
        "Information has been saved successfully"
    );
*/
    await assetPage.navigateToAssetList();
    await assetPage.clickSelectViewButton();
 
    const equipmentNames = expectedAssets.map(({ equipmentName }) => equipmentName);
 
    await assetPage.verifyMultipleAssetName({ assetNames: equipmentNames });
    await assetPage.selectAllRecordsCheckbox();
 
    const equipmentRows = page.locator(
        ".ag-center-cols-container .ag-row"
    );
    await expect(
        page.locator(".ag-center-cols-container .ag-row-selected")
    ).toHaveCount(equipmentNames.length);
 
    for (const equipmentName of equipmentNames) {
        await expect(
            equipmentRows.filter({ hasText: equipmentName })
        ).toHaveClass(/ag-row-selected/);
    }
 
    await assetPage.clickBulkUpdateButton();
 
    await assetPage.verifyEquipmentTagNumbers(expectedAssets);
 
    await assetPage.clickCancelButton();
 
    await assetPage.verifyEquipmentNameAndTagNumbers(expectedAssets);
});
 