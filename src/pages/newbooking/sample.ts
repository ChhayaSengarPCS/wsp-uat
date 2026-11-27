// /**
//  * Extract availability by scrolling through the timeline.
//  * Availability = date slot with no red/grey fc-event overlapping in the lane.
//  */
// async extractAndBookAvailableEquipment(): Promise<void> {
//   await this.page.setViewportSize({ width: 1280, height: 800 });
//   await this.page.waitForSelector('table.fc-datagrid-body tr');

//   const rows = this.page.locator('table.fc-datagrid-body tr');
//   const rowCount = await rows.count();

//   // Collect header dates
//   const headerSlots = this.page.locator('.fc-timeline-slot[data-date]');
//   const headerCount = await headerSlots.count();
//   const headerDates: string[] = [];
//   for (let h = 0; h < headerCount; h++) {
//     const date = await headerSlots.nth(h).getAttribute('data-date');
//     if (date) headerDates.push(date);
//   }

//   const slotWidth = 63; // each day cell width

//   headerDates.forEach((d, idx) => {
//     console.log(`Header index ${idx} = ${d}`);
//   });

//   for (let i = 0; i < rowCount; i++) {
//     const row = rows.nth(i);
//     const equipmentTag = await row.locator('td').nth(1).textContent();
//     const resourceId = await row.locator('td').nth(0).getAttribute('data-resource-id');
//     console.log('Checking equipment:', equipmentTag, 'resourceId:', resourceId);

//     let blockedDates: string[] = [];

//     const lane = this.page.locator(`td.fc-timeline-lane.fc-resource[data-resource-id="${resourceId}"]`);

//     // Wait until harnesses are attached and visible
//     await lane.locator('.fc-timeline-bg-harness').first().waitFor({ state: 'attached' });
//     await lane.locator('.fc-timeline-bg-harness').first().waitFor({ state: 'visible' });

//     // Small buffer for layout stabilization
//     await this.page.waitForTimeout(500);

//     const harnesses = await lane.locator('.fc-timeline-bg-harness').elementHandles();
//     console.log(`Found ${harnesses.length} harnesses for equipment ${equipmentTag}`);

//     for (const harness of harnesses) {
//       // Use computed style instead of inline style
//      const { left, right } = await harness.evaluate((el: HTMLElement) => {
//         const style = window.getComputedStyle(el);
//         return {
//           left: parseInt(style.left, 10),
//           right: parseInt(style.right, 10)
//         };
//       });


//       console.log(`Computed style: left=${left}, right=${right}`);

//       const eventEl = await harness.$('.fc-event');
//       let r = -1, g = -1, b = -1;
//       if (eventEl) {
//         const { backgroundColor } = await eventEl.evaluate(el => {
//           const style = window.getComputedStyle(el);
//           return { backgroundColor: style.backgroundColor };
//         });
//         const colorMatch = backgroundColor.match(/rgb\((\d+),\s*(\d+),\s*(\d+)\)/);
//         if (colorMatch) {
//           r = parseInt(colorMatch[1], 10);
//           g = parseInt(colorMatch[2], 10);
//           b = parseInt(colorMatch[3], 10);
//         }
//       }

//       // Snap to nearest slot boundaries
//       const leftPx = Math.round(left / slotWidth) * slotWidth;
//       const rightPx = Math.round(Math.abs(right) / slotWidth) * slotWidth;

//       console.log(`Snapped: leftPx=${leftPx}, rightPx=${rightPx}`);

//       const isBlocked =
//         (r === 213 && g === 61 && b === 67) || // red
//         (r === 106 && g === 106 && b === 106); // grey

//       if (isBlocked) {
//         const startIndex = Math.floor(leftPx / slotWidth);
//         const slotsCovered = (rightPx - leftPx) / slotWidth;
//         const endIndex = startIndex + slotsCovered - 1;

//         const blockedForThisEvent: string[] = [];
//         for (let idx = startIndex; idx <= endIndex && idx < headerDates.length; idx++) {
//           blockedForThisEvent.push(headerDates[idx]);
//           blockedDates.push(headerDates[idx]);
//         }

//         console.log(`  slotsCovered=${slotsCovered}`);
//         console.log(`  startIndex=${startIndex}, endIndex=${endIndex}`);
//         console.log(`  blockedDates=${blockedForThisEvent}`);
//       }
//     }

//     const availableDates = headerDates.filter(d => !blockedDates.includes(d));
//     console.log(`Final blockedDates for ${equipmentTag}:`, blockedDates);
//     console.log(`Equipment ${equipmentTag} available on:`, availableDates);

//     break; // stop after first equipment for now
//   }
// }


// async extractAndBookAvailableEquipment(): Promise<void> {
//   await this.page.setViewportSize({ width: 1280, height: 800 });
//   await this.page.waitForSelector('table.fc-datagrid-body tr');

//   const rows = this.page.locator('table.fc-datagrid-body tr');
//   const rowCount = await rows.count();

//   // Collect header dates
//   const headerSlots = this.page.locator('.fc-timeline-slot[data-date]');
//   const headerCount = await headerSlots.count();
//   const headerDates: string[] = [];
//   for (let h = 0; h < headerCount; h++) {
//     const date = await headerSlots.nth(h).getAttribute('data-date');
//     if (date) headerDates.push(date);
//   }

//   const slotWidth = 63; // each day cell width

//   headerDates.forEach((d, idx) => {
//     console.log(`Header index ${idx} = ${d}`);
//   });

//   for (let i = 0; i < rowCount; i++) {
//     const row = rows.nth(i);
//     const equipmentTag = await row.locator('td').nth(1).textContent();
//     const resourceId = await row.locator('td').nth(0).getAttribute('data-resource-id');
//     console.log('Checking equipment:', equipmentTag, 'resourceId:', resourceId);

//     let blockedDates: string[] = [];

//     const lane = this.page.locator(`td.fc-timeline-lane.fc-resource[data-resource-id="${resourceId}"]`);

//     // Wait until harnesses are attached and visible
//     await lane.locator('.fc-timeline-bg-harness').first().waitFor({ state: 'attached' });
//     await lane.locator('.fc-timeline-bg-harness').first().waitFor({ state: 'visible' });

//     // Small buffer for layout stabilization
//     await this.page.waitForTimeout(500);

//     // Get container rect for normalization
//     const containerRect = await lane.evaluate((el: HTMLElement) => el.getBoundingClientRect());

//     const harnesses = await lane.locator('.fc-timeline-bg-harness').elementHandles();
//     console.log(`Found ${harnesses.length} harnesses for equipment ${equipmentTag}`);

//     for (const harness of harnesses) {
//       // Get harness rect relative to container
//       const rect = await harness.evaluate((el: HTMLElement) => el.getBoundingClientRect());
//       const rawLeft = Math.round(rect.left - containerRect.left);
//       const rawRight = Math.round(rect.right - containerRect.left);

//       console.log(`Normalized rect: left=${rawLeft}, right=${rawRight}, width=${rect.width}`);

//       const eventEl = await harness.$('.fc-event');
//       let r = -1, g = -1, b = -1;
//       if (eventEl) {
//         const { backgroundColor } = await eventEl.evaluate((el: HTMLElement) => {
//           const style = window.getComputedStyle(el);
//           return { backgroundColor: style.backgroundColor };
//         });
//         const colorMatch = backgroundColor.match(/rgb\((\d+),\s*(\d+),\s*(\d+)\)/);
//         if (colorMatch) {
//           r = parseInt(colorMatch[1], 10);
//           g = parseInt(colorMatch[2], 10);
//           b = parseInt(colorMatch[3], 10);
//         }
//       }

//       // Snap to nearest slot boundaries
//       const leftPx = Math.round(rawLeft / slotWidth) * slotWidth;
//       const rightPx = Math.round(rawRight / slotWidth) * slotWidth;

//       console.log(`Snapped: leftPx=${leftPx}, rightPx=${rightPx}`);

//       const isBlocked =
//         (r === 213 && g === 61 && b === 67) || // red
//         (r === 106 && g === 106 && b === 106); // grey

//       if (isBlocked) {
//         const startIndex = Math.floor(leftPx / slotWidth);
//         const slotsCovered = (rightPx - leftPx) / slotWidth;
//         const endIndex = startIndex + slotsCovered - 1;

//         const blockedForThisEvent: string[] = [];
//         for (let idx = startIndex; idx <= endIndex && idx < headerDates.length; idx++) {
//           blockedForThisEvent.push(headerDates[idx]);
//           blockedDates.push(headerDates[idx]);
//         }

//         console.log(`  slotsCovered=${slotsCovered}`);
//         console.log(`  startIndex=${startIndex}, endIndex=${endIndex}`);
//         console.log(`  blockedDates=${blockedForThisEvent}`);
//       }
//     }

//     const availableDates = headerDates.filter(d => !blockedDates.includes(d));
//     console.log(`Final blockedDates for ${equipmentTag}:`, blockedDates);
//     console.log(`Equipment ${equipmentTag} available on:`, availableDates);

//     break; // stop after first equipment for now
//   }
// }

// //Working Code:

// async extractAndBookAvailableEquipment(): Promise<void> {
//   await this.page.setViewportSize({ width: 1280, height: 800 });
//   await this.page.waitForSelector('table.fc-datagrid-body tr');

//   const rows = this.page.locator('table.fc-datagrid-body tr');
//   const rowCount = await rows.count();

//   // Collect header slots and their rects
//   const headerSlots = this.page.locator('.fc-timeline-slot[data-date]');
//   const headerCount = await headerSlots.count();
//   const headerDates: string[] = [];
//   const slotRects: { left: number; right: number; date: string }[] = [];

//   for (let h = 0; h < headerCount; h++) {
//     const slotEl = headerSlots.nth(h);
//     const date = await slotEl.getAttribute('data-date');
//     if (date) {
//       headerDates.push(date);
//       const rect = await slotEl.evaluate((el: HTMLElement) => el.getBoundingClientRect());
//       slotRects.push({ left: rect.left, right: rect.right, date });
//     }
//   }

//   headerDates.forEach((d, idx) => {
//     console.log(`Header index ${idx} = ${d}`);
//   });

//   for (let i = 0; i < rowCount; i++) {
//     const row = rows.nth(i);
//     const equipmentTag = await row.locator('td').nth(1).textContent();
//     const resourceId = await row.locator('td').nth(0).getAttribute('data-resource-id');
//     console.log('Checking equipment:', equipmentTag, 'resourceId:', resourceId);

//     // Use a Set to avoid duplicate blocked dates
//     const blockedDatesSet = new Set<string>();

//     const lane = this.page.locator(`td.fc-timeline-lane.fc-resource[data-resource-id="${resourceId}"]`);

//     // Wait until harnesses are attached and visible
//     await lane.locator('.fc-timeline-bg-harness').first().waitFor({ state: 'attached' });
//     await lane.locator('.fc-timeline-bg-harness').first().waitFor({ state: 'visible' });

//     // Small buffer for layout stabilization
//     await this.page.waitForTimeout(500);

//     const harnesses = await lane.locator('.fc-timeline-bg-harness').elementHandles();
//     console.log(`Found ${harnesses.length} harnesses for equipment ${equipmentTag}`);

//     for (const harness of harnesses) {
//       const rect = await harness.evaluate((el: HTMLElement) => el.getBoundingClientRect());

//       // Check overlap with header slots using half-slot threshold
//       const blockedForThisHarness: string[] = [];
//       for (const slot of slotRects) {
//         const overlap = Math.min(rect.right, slot.right) - Math.max(rect.left, slot.left);
//         if (overlap >= (slot.right - slot.left) / 2) {
//           blockedForThisHarness.push(slot.date);
//         }
//       }

//       // Check color to decide if blocked
//       const eventEl = await harness.$('.fc-event');
//       let r = -1, g = -1, b = -1;
//       if (eventEl) {
//         const { backgroundColor } = await eventEl.evaluate((el: HTMLElement) => {
//           const style = window.getComputedStyle(el);
//           return { backgroundColor: style.backgroundColor };
//         });
//         const colorMatch = backgroundColor.match(/rgb\((\d+),\s*(\d+),\s*(\d+)\)/);
//         if (colorMatch) {
//           r = parseInt(colorMatch[1], 10);
//           g = parseInt(colorMatch[2], 10);
//           b = parseInt(colorMatch[3], 10);
//         }
//       }

//       const isBlocked =
//         (r === 213 && g === 61 && b === 67) || // red
//         (r === 106 && g === 106 && b === 106); // grey

//       if (isBlocked) {
//         for (const date of blockedForThisHarness) {
//           blockedDatesSet.add(date); // add to Set for uniqueness
//         }
//         console.log(`Blocked dates for harness: ${blockedForThisHarness}`);
//       }
//     }

//     const blockedDates = Array.from(blockedDatesSet);
//     const availableDates = Array.from(
//       new Set(headerDates.filter(d => !blockedDatesSet.has(d)))
//     );

//     console.log(`Final blockedDates for ${equipmentTag}:`, blockedDates);
//     console.log(`Equipment ${equipmentTag} available on:`, availableDates);

//     break; // stop after first equipment for now
//   }
// }
