import { BookingsFilterPage } from 'pages/newbooking/BookingsFilterPage';
import { test, expect } from '../fixtures/authFixture';
import { LeftNavigationBar } from '../pages/navigation/LeftNavigationBar';
import { NewBookingPage } from '../pages/newbooking/NewBookingPage';

import { AddEquipmentPage } from 'pages/equipment/AddEquipmentPage';
import { PurchaseOrderPage } from 'pages/newbooking/PurchaseOrderPage';
// import { PurchaseOrderListPage } from 'pages/newbooking/PurchaseOrderList';
import { POListPage } from 'pages/newbooking/POListPage';


/**
 * Requisition with Auto-Fulfillment
 * --------------------------------
 * End-to-end flow from booking to PR creation
 */
test.describe('PO with Auto-Fulfillment', () => {

  
  test('User should create PO successfully from booking', async ({ page, data, homePage }) => {
      const leftNav = new LeftNavigationBar(page);
      const poPage = new PurchaseOrderPage(page);
      //  const addEquipment = new AddEquipmentPage(page);
      //    await leftNav.goToAddEquipment();
      await leftNav.goToPurchaseOrder();

        //let requisitionNumber: string = ''; 
    let uniqueDescription: string = '';

    await test.step('Get unique description', async () => {
      uniqueDescription = await poPage.getUniqueDescription(); // Generate unique description and store in variable;
    });



      // create data form 
      // await poPage.selectRequestNumber(data.purchaseOrder.requestNumber);
      await poPage.selectVendor(data.purchaseOrder.vendor);
      await poPage.fillPurchaseOrder(uniqueDescription);
      await poPage.selectPaymentTerms(data.purchaseOrder.paymentTerms);
      // await poPage.selectDeliveryDate(data.purchaseOrder.deliveryDate);
      await poPage.selectDates();

      // await poPage.selectDeliveryLocation(data.purchaseOrder.deliveryLocation);
      await poPage.enterRate(data.purchaseOrder.rate);
      // await poPage.getPOLineItemField('Rate').fill('10');
      await poPage.enterPRDescription(data.purchaseOrder.description);
      await poPage.toggleTerms(true);

      await poPage.save();
      await page.waitForTimeout(10000);

      // ---list - PurchaseOrderList

      // const poList = new PurchaseOrderListPage(page);
      const poList = new POListPage(page);
      
      
      // await poList.enterpurchaseOrderNumber('uniqueDescription');
   
      // await poList.clickFirstRowEdit();

      // Wait for grid to load
  //     await poList.waitForGridToLoad();

  //     // Filter by specific Purchase Order Number
  //     const expectedPONumber = 'PO4202622';
  //   await poList.applyFilter('Purchase Order #',  expectedPONumber)
  //     // await poList.filterByPurchaseOrderNumber(expectedPONumber);

  //     const rowCount = await poList.getRowCount();
  //   console.log(`  ▶ Rows returned after filter : ${rowCount}`);

  //   expect(
  //     rowCount,
  //     `Expected ≥1 row after filtering by poNumber = "${expectedPONumber}"`
  //   ).toBeGreaterThan(0);

  //  //  const afterName          = await poList.getFirstRowCellText('Consumable');

  //     // Verify first row has all data
  //     await poList.verifyFirstRowHasData(expectedPONumber);

  //     // OR get all data and do custom verification
  //     const rowData = await poList.getFirstRowAllData();

  //     expect(rowData.purchaseOrderNumber).toBe(expectedPONumber);
  //     expect(rowData.vendor).toBe('Vendor-test-01');
  //     expect(rowData.poCreatedBy).toBe('ChhayaSengar');
  //     // ... verify other fields as needed

  //     console.log('✅ Test passed - all data verified');

  // poNumber: 'AUTO1778353907206'


  //  const { poNumber, expected } = PO_FILTER_VERIFY;
  //  const { poNumber, expected } = 'AUTO1778353907206';
  // const poNumber = 'AUTO1778353907206';
  const poNumber = uniqueDescription

 
      // ── Step 1: Apply filter on "Purchase Order #" column ──────────────────
      await poList.applyFilter('Purchase Order #', poNumber);
 
      // ── Step 2: Assert at least 1 row is returned ─────────────────────────
      const rowCount = await poList.getRowCount();
      console.log(`  ℹ Row count after filter: ${rowCount}`);
      expect(rowCount, `Expected rows > 0 after filtering by PO# "${poNumber}"`).toBeGreaterThan(0);

      // const beforeStockStr     = await consumablesPage.getFirstRowCellText('Available Stock');

    //   console.log(`  ▶ Consumable      : "${rowData['Consumable']}"  (expected: "${manageItemslistData.consumable}")`);
    // expect(rowData['Consumable']).toBe(manageItemslistData.consumable);
 
      // ── Step 3: Verify left-side columns ──────────────────────────────────
     
        const actual = await poList.getFirstRowCellText('Request Number');
        console.log(`  ▶ Request Number: "${actual}"`);
        expect(actual).toContain(data.purchaseOrder.requestNumber);
      
 
      if (data.purchaseOrder.vendor) {
        const actual = await poList.getFirstRowCellText('Vendor');
        console.log(`  ▶ Vendor: "${actual}"`);
        expect(actual).toContain(data.purchaseOrder.vendor);
      }

      
      if (data.purchaseOrder.poCreatedBy) {
        const actual = await poList.getFirstRowCellText('PO Created By');
        console.log(`  ▶ PO Created By: "${actual}"`);
        expect(actual).toContain(data.purchaseOrder.poCreatedBy);
      }
 
      // if (data.purchaseOrder.poDiscountValue) {
      //   const actual = await poList.getFirstRowCellText('PO Discount Value');
      //   console.log(`  ▶ PO Discount Value: "${actual}"`);
      //   expect(actual).toContain(data.purchaseOrder.poDiscountValue);
      // }
 
      if (data.purchaseOrder.paymentTerms) {
        const actual = await poList.getFirstRowCellText('Payment Terms');
        console.log(`  ▶ Payment Terms: "${actual}"`);
        expect(actual).toContain(data.purchaseOrder.paymentTerms);
      }

       
        const poNumberactual = await poList.getFirstRowCellText('Purchase Order #');
        console.log(`  ▶ Payment Terms: "${actual}"`);
        expect(poNumberactual).toContain(poNumber);
      
 
      // ── Step 4: Verify right-side columns (requires horizontal scroll) ─────
      if (data.purchaseOrder.purchaseOrderDate) {
        const actual = await poList.getFirstRowCellText('Purchase Order Date');
        console.log(`  ▶ Purchase Order Date: "${actual}"`);
        expect(actual).toContain(data.purchaseOrder.purchaseOrderDate);
      }


       if (data.purchaseOrder.deliveryDate) {
        const actual = await poList.getFirstRowCellText('Delivery Date');
        console.log(`  ▶ Delivery Date: "${actual}"`);
        expect(actual).toContain(data.purchaseOrder.deliveryDate);
      }
 
      // if (data.purchaseOrder.poCreatedDate) {
      //   const actual = await poList.getFirstRowCellText('PO Created Date');
      //   console.log(`  ▶ PO Created Date: "${actual}"`);
      //   expect(actual).toContain(data.purchaseOrder.poCreatedDate);
      // }
 
      if (data.purchaseOrder.poStatus) {
        const actual = await poList.getFirstRowCellText('PO Status');
        console.log(`  ▶ PO Status: "${actual}"`);
        expect(actual).toContain(data.purchaseOrder.poStatus);
      }

      if (data.purchaseOrder.pendingApproval) {
        const actual = await poList.getFirstRowCellText('Pending Approval');
        console.log(`  ▶ Pending Approval: "${actual}"`);
        expect(actual).toContain(data.purchaseOrder.pendingApproval);
      }
      if (data.purchaseOrder.deliveryLocation) {
        const actual = await poList.getFirstRowCellText('Delivery Location');
        console.log(`  ▶  delivery Loaction: "${actual}"`);
        expect(actual).toContain(data.purchaseOrder.deliveryLocation);
      }

       if (data.purchaseOrder.status) {
        const actual = await poList.getFirstRowCellText('Status');
        console.log(`  ▶  Status: "${actual}"`);
        expect(actual).toContain(data.purchaseOrder.status);
      }
      
       if (data.purchaseOrder.bulkUploadPOLineItems) {
        const actual = await poList.getFirstRowCellText('Bulk upload PO line items');
        console.log(`  ▶bulk Upload PO Line Items : "${actual}"`);
        expect(actual).toContain(data.purchaseOrder.bulkUploadPOLineItems);
      }


      


      

     
 
      console.log(`  ✅ All expected columns verified for PO# "${poNumber}"`);
 




      










   })





})