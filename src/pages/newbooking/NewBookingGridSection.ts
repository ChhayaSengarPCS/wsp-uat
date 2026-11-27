import { Page, Locator, expect } from '@playwright/test';
import { Response } from '@playwright/test';

export class NewBookingGridSection {
  readonly page: Page;
  readonly createPRButton: Locator;
  

  constructor(page: Page) {
    this.page = page;
    this.createPRButton = page.locator('xpath=//a[normalize-space(.)="Create Req."]');
  }

  getPlusIconLocator(equipmentTag: string): Locator 
  { 
    return this.page.locator( `xpath=//span[text()="${equipmentTag}"]/preceding::div[@title="Create Booking"][1]` );
  }

  async clickCreatePR(): Promise<void> {
    await this.createPRButton.click();
  }

  /**
   * Maximize the browser window
   */
  async maximizeWindow(): Promise<void> {
    await this.page.setViewportSize({ width: 1280, height: 800 });
  }

  /**
   * Click Create booking icon (plus icon) for the given equipment tag
   * @param equipmentTag 
   */
  async clickPlusIcon(equipmentTag: string): Promise<void> {
    const plusIcon = this.getPlusIconLocator(equipmentTag);
    await plusIcon.click();
  }


   /**
   * Click Create booking icon (plus icon) for the given equipment tag
   * @param equipmentTag-Asset 
   */
  async clickUniqueAssetPlusIcon(equipmentTag: string): Promise<void> {
    await this.page.waitForTimeout(3000); // Wait for 3 seconds to ensure the page is fully loaded
    const serachInput = this.page.locator('//input[@id="searchBarCalendar"]');
    await serachInput.fill(equipmentTag);
    await this.page.waitForTimeout(5000); // Wait for 3 seconds to ensure the search results are updated
    const plusIcon = this.getPlusIconLocator(equipmentTag);
    await plusIcon.click();
  }

  // get euipmenttag no 
  // Get equipment tag locator by value
// getEquipmentTag(equipmentTag: string): Locator {
//   return this.page.locator(
//     `xpath=//span[text()="${equipmentTag}"]`
//   );
// }

// async getValue(locator: Locator): Promise<string> {
//   const value = await locator.innerText();
//   console.log(`🔍 Value: ${value}`);
//   return value;
// }

// // Verify the Equipment Tag exists and matches
// async verifyEquipmentTag(expected: string): Promise<void> {
//   // ✅ Call the function with the argument, not pass the function reference
//   const locator = this.getEquipmentTag(expected);
  
//   // ✅ Verify the element is visible first
//   await expect(locator).toBeVisible({ timeout: 5000 });

//   const actual = await this.getValue(locator);
//   expect(actual).toContain(expected);
//   console.log(`✅ Equipment Tag verified: ${actual}`);
// }


// Get equipment tag locator - targets first match only
getEquipmentTag(equipmentTag: string): Locator {
  return this.page
    .locator(`xpath=//span[text()="${equipmentTag}"]`)
    .first(); // ✅ avoids strict mode violation
}

async getValue(locator: Locator): Promise<string> {
  const value = await locator.innerText();
  console.log(`🔍 Value: ${value}`);
  return value;
}

// Verify the Equipment Tag exists and matches
async verifyEquipmentTag(expected: string): Promise<void> {
  const locator = this.getEquipmentTag(expected);

  // ✅ first() already applied, no strict mode issue
  await expect(locator).toBeVisible({ timeout: 5000 });

  const actual = await this.getValue(locator);
  expect(actual).toContain(expected);
  console.log(`✅ Equipment Tag verified: ${actual}`);
}

async valueSearch(value: string) {
  const inputBox = this.page.locator('//input[@id="searchBarCalendar"]');

  // Wait properly (use default timeout or increase)
  await inputBox.waitFor({ state: 'visible', timeout: 10000 });

  // Clear and fill correctly
  await inputBox.fill(value);



  // Optional: wait for results instead of static timeout
  await this.page.waitForLoadState('networkidle');

  const textValue = "${vlaue}";

const row = this.page.locator(`//span[@class="fc-datagrid-cell-main" and text()="${textValue}"][1]`);
await expect(row).toBeVisible();
}

// async verifySearchWithApi() {
//   const inputBox = this.page.locator('#searchBarCalendar');

//   // Step 1: Capture API
//   const response = await this.page.waitForResponse(resp =>
//     resp.url().includes('GetAssetReservationDays') &&
//     resp.status() === 200
//   );

//   const json = await response.json();
//   const assetName = json.data[0].assetName;

//   console.log('Using asset:', assetName);

//   // Step 2: Search
//   await inputBox.fill(assetName);
//   await this.page.waitForTimeout(500); // debounce

//   // Step 3: Check if present
//   const cell = this.page.locator('.fc-datagrid-cell-main', {
//     hasText: assetName
//   });

//   const count = await cell.count();

//   if (count > 0) {
//     console.log(`✅ Value found in UI: ${assetName}`);
//     await expect(cell.first()).toBeVisible();
//   } else {
//     console.log(`❌ Value NOT found in UI: ${assetName}`);
//     throw new Error(`Search failed: ${assetName} not found in grid`);
//   }
// }

// async verifySearchWithApi() {
//   const inputBox = this.page.locator('#searchBarCalendar');

//   // ✅ Step 1: Wait for API response
//   const response = await this.page.waitForResponse(resp =>
//     resp.url().includes('GetAssetReservationDays') &&
//     resp.status() === 200
//   );

//   const json = await response.json();

//   // ✅ Step 2: Store FULL API data
//   const allAssets = json.data;

//   console.log('Total assets from API:', allAssets.length);

//   // 🔍 DEBUG: print all asset names
//   const allNames = allAssets.map(a => a.assetName);
//   console.log('All asset names:', allNames);

//   // ✅ Step 3: Pick ONE asset (or your test value)
//   const searchValue = allAssets[0]?.assetName;

//   console.log('Searching for:', searchValue);

//   // ✅ Step 4: FILTER inside API (your requirement)
//   const match = allAssets.find(a =>
//     a.assetName?.toLowerCase().includes(searchValue.toLowerCase())
//   );

//   if (!match) {
//     throw new Error(`❌ Asset NOT found in API: ${searchValue}`);
//   }

//   console.log('✅ Asset exists in API:', match.assetName);

//   // ✅ Step 5: Now search in UI
//   await inputBox.fill(searchValue);

//   // debounce wait
//   await this.page.waitForTimeout(500);

//   // ✅ Step 6: Verify in UI
//   const cell = this.page.locator('.fc-datagrid-cell-main', {
//     hasText: searchValue
//   });

//   await expect(cell).toBeVisible({ timeout: 10000 });

//   console.log('✅ Asset visible in UI');
// }

// async verifySearchWithApi(assetValue : string) {
//   const inputBox = this.page.locator('#searchBarCalendar');

//   // ✅ Step 1: Capture API
//   const response = await this.page.waitForResponse(resp =>
//     resp.url().includes('GetAssetReservationDays') &&
//     resp.status() === 200
//   );

// const json = await response.json();

// type Asset = {
//   assetName: string;
// };

// const allAssets: Asset[] = json.data?.data || json.data;

// console.log('🔍 Searching for:', assetValue);

// const match = allAssets.find(item =>
//   item.assetName &&
//   item.assetName.toLowerCase().trim() === assetValue.toLowerCase().trim()
// );

// if (!match) {
//   console.log(`❌ NOT found in API: ${assetValue}`);
//   throw new Error(`Asset not present in API: ${assetValue}`);
// }

// console.log(`✅ Found in API: ${assetValue}`);

//   // ✅ Step 3: Search in UI
//   await inputBox.fill('');
//   await inputBox.fill(assetValue);

//   await this.page.waitForTimeout(800); // debounce

//   // ✅ Step 4: Verify in UI
//   const cell = this.page.locator('.fc-datagrid-cell-main', {
//     hasText: assetValue
//   });

//   const count = await cell.count();

//   if (count > 0) {
//     console.log(`✅ Found in UI: ${assetValue}`);
//     await expect(cell.first()).toBeVisible();
//   } else {
//     console.log(`❌ NOT found in UI: ${assetValue}`);
//     throw new Error(`Search failed: ${assetValue} not found in grid`);
//   }
// }


// async waitForApiWithAsset(assetValue: string, maxRetries = 5, delay = 2000) {
//   console.log(`🔍 Waiting for asset in API: ${assetValue}`);

//   let match = null;

//   for (let i = 0; i < maxRetries; i++) {
//     console.log(`⏳ Attempt ${i + 1}...`);

//     const response = await this.page.waitForResponse(resp =>
//       resp.url().includes('GetAssetReservationDays') &&
//       resp.status() === 200
//     );

//     const json = await response.json();
//     const allAssets = json.data?.data || json.data;

//     if (!Array.isArray(allAssets)) {
//       console.log("⚠️ API data not array, skipping...");
//       continue;
//     }

//     console.log(`📦 Assets received: ${allAssets.length}`);

//     // ✅ Check if asset exists
//     match = allAssets.find(item =>
//       item?.assetName &&
//       item.assetName.toLowerCase().trim() === assetValue.toLowerCase().trim()
//     );

//     if (match) {
//       console.log(`✅ Asset FOUND in API: ${assetValue}`);
//       return match; // ✅ SUCCESS
//     }

//     console.log(`❌ Not found, retrying after ${delay}ms...`);
//     await this.page.waitForTimeout(delay);
//   }

//   // ❌ After retries
//   throw new Error(`❌ Asset NOT found in API after ${maxRetries} attempts: ${assetValue}`);
// }



// async captureAllApiData(page, urlPart: string, triggerAction: () => Promise<void>) {
//   const allData: any[] = [];
//   let lastCallTime = Date.now();

//   const listener = async (response) => {
//     try {
//       if (response.url().includes(urlPart) && response.status() === 200) {
//         const json = await response.json();

//         if (json?.data?.length) {
//           allData.push(...json.data);
//           lastCallTime = Date.now(); // update last API hit time
//         }
//       }
//     } catch (e) {}
//   };

//   page.on('response', listener);

//   // Step 1: Trigger initial action (search/filter)
//   await triggerAction();

//   // Step 2: Auto-scroll until no new API calls happen
//   let previousLength = 0;

//   while (true) {
//     await page.mouse.wheel(0, 3000);
//     await page.waitForTimeout(800);

//     // Stop if no new data is coming
//     const timeSinceLastCall = Date.now() - lastCallTime;

//     if (timeSinceLastCall > 2000 && allData.length === previousLength) {
//       break;
//     }

//     previousLength = allData.length;
//   }

//   page.off('response', listener);

//   return allData;
// }


// async verifyAssetFromApi(assetValue: string) {

//   const allAssets = await this.captureAllApiData(
//     this.page,
//     'GetAssetReservationDays',
//     async () => {
//       const inputBox = this.page.locator('//input[@id="searchBarCalendar"]');
//       await inputBox.fill('');
//       await inputBox.fill(assetValue);
//     }
//   );

//   console.log('📦 Total API assets:', allAssets.length);

//   const match = allAssets.find(asset =>
//     asset.assetName?.toLowerCase().trim() === assetValue.toLowerCase().trim()
//   );

//   if (!match) {
//     throw new Error(`❌ Asset NOT found in API: ${assetValue}`);
//   }

//   console.log(`✅ Asset found in API: ${assetValue}`);
// }


  



/**
 * Extract availability by scrolling through the timeline.
 * Availability = date slot with no red/grey fc-event overlapping in the lane.
 */
async extractAndBookAvailableEquipment(): Promise<void> {
  await this.page.setViewportSize({ width: 1280, height: 800 });
  await this.page.waitForSelector('table.fc-datagrid-body tr');

  const rows = this.page.locator('table.fc-datagrid-body tr');
  const rowCount = await rows.count();

  // Collect header slots and their rects
  const headerSlots = this.page.locator('.fc-timeline-slot[data-date]');
  const headerCount = await headerSlots.count();
  const headerDates: string[] = [];
  const slotRects: { left: number; right: number; date: string }[] = [];

  for (let h = 0; h < headerCount; h++) {
    const slotEl = headerSlots.nth(h);
    const date = await slotEl.getAttribute('data-date');
    if (date) {
      headerDates.push(date);
      const rect = await slotEl.evaluate((el: HTMLElement) => el.getBoundingClientRect());
      slotRects.push({ left: rect.left, right: rect.right, date });
    }
  }

  headerDates.forEach((d, idx) => {
    console.log(`Header index ${idx} = ${d}`);
  });

  // Process first 5 equipment rows
  const equipmentReports: any[] = [];

  for (let i = 0; i < Math.min(5, rowCount); i++) {
    const row = rows.nth(i);
    const equipmentTag = await row.locator('td').nth(1).textContent();
    const resourceId = await row.locator('td').nth(0).getAttribute('data-resource-id');
    console.log('Checking equipment:', equipmentTag, 'resourceId:', resourceId);

    const blockedDatesSet = new Set<string>();

    const lane = this.page.locator(`td.fc-timeline-lane.fc-resource[data-resource-id="${resourceId}"]`);

    // Wait until harnesses are attached and visible
    await lane.locator('.fc-timeline-bg-harness').first().waitFor({ state: 'attached' });
    await lane.locator('.fc-timeline-bg-harness').first().waitFor({ state: 'visible' });

    // Small buffer for layout stabilization
    await this.page.waitForTimeout(500);

    const harnesses = await lane.locator('.fc-timeline-bg-harness').elementHandles();
    console.log(`Found ${harnesses.length} harnesses for equipment ${equipmentTag}`);

    for (const harness of harnesses) {
      const rect = await harness.evaluate((el: HTMLElement) => el.getBoundingClientRect());

      // Check overlap with header slots using half-slot threshold
      const blockedForThisHarness: string[] = [];
      for (const slot of slotRects) {
        const overlap = Math.min(rect.right, slot.right) - Math.max(rect.left, slot.left);
        if (overlap >= (slot.right - slot.left) / 2) {
          blockedForThisHarness.push(slot.date);
        }
      }

      // Check color to decide if blocked
      const eventEl = await harness.$('.fc-event');
      let r = -1, g = -1, b = -1;
      if (eventEl) {
        const { backgroundColor } = await eventEl.evaluate((el: HTMLElement) => {
          const style = window.getComputedStyle(el);
          return { backgroundColor: style.backgroundColor };
        });
        const colorMatch = backgroundColor.match(/rgb\((\d+),\s*(\d+),\s*(\d+)\)/);
        if (colorMatch) {
          r = parseInt(colorMatch[1], 10);
          g = parseInt(colorMatch[2], 10);
          b = parseInt(colorMatch[3], 10);
        }
      }

      const isBlocked =
        (r === 213 && g === 61 && b === 67) || // red
        (r === 106 && g === 106 && b === 106); // grey

      if (isBlocked) {
        for (const date of blockedForThisHarness) {
          blockedDatesSet.add(date);
        }
        console.log(`Blocked dates for harness: ${blockedForThisHarness}`);
      }
    }

    const blockedDates = Array.from(blockedDatesSet);
    const availableDates = Array.from(
      new Set(headerDates.filter(d => !blockedDatesSet.has(d)))
    );

    console.log(`Final blockedDates for ${equipmentTag}:`, blockedDates);
    console.log(`Equipment ${equipmentTag} available on:`, availableDates);

    equipmentReports.push({
      equipment: equipmentTag,
      resourceId,
      blockedDates,
      availableDates,
    });
  }

  console.log("=== Equipment Reports ===");
  console.log(JSON.stringify(equipmentReports, null, 2));
}


}
