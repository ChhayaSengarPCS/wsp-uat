import { Page, Locator } from '@playwright/test';


// ── Column IDs (from inspected HTML) ────────────────────────────────────────
const COL_ID = {
  'Request Number'                     : '102616',
  'Vendor'                             : '102617',
  'PO Created By'                      : '107321',
  'PO Modified By'                     : '107322',
  'PO Discount Value'                  : '107323',
  'Payment Terms'                      : '102618',
  'Purchase Order #'                   : '100965',
  'Purchase Order Date'                : '100969',
  'Delivery Date'                      : '100967',
  'PO Created Date'                    : '107319',
  'PO Modified Date'                   : '107320',
  'Budget'                             : '105195',
  'PO Status'                          : '102619',   // ← real col-id from inspected HTML
  'Status'                             : '102621',
  'Pending Approval'                   : '102620',
  'Delivery Location'                  : '100970',
  'PO value (without Tax)'             : '102622',
  'PO Value (with tax)'                : '102623',
  'Balance Value (without Tax)'        : '102624',
  'Balanc Value (with Tax)'            : '102625',
  'Additional Email Recipients (cc)'   : '104255',
  'PR Description'                     : '102626',
  'Save As draft ?'                    : '103638',
  'Bulk upload PO line items'          : '103638',
} as const;

type ColumnName = keyof typeof COL_ID;

// ── Column location map ──────────────────────────────────────────────────────
// Values are the `left` pixel offset from the inspected HTML header row.
// Special value -1 means the column lives in the PINNED LEFT container
// and is NEVER part of the horizontally scrollable center viewport.
//
// From inspected HTML (each column is 150px wide, starting at left:150px
// because the pinned-left section occupies the first ~150px):
//   col-id 102616 → PINNED LEFT  (not in scrollable area)
//   col-id 102617 → left: 150
//   col-id 107321 → left: 300
//   ... etc.
const COL_LEFT_PX: Record<string, number> = {
  '102616': -1,     // Request Number       → PINNED LEFT
  '102617':  150,   // Vendor
  '107321':  300,   // PO Created By
  '107322':  450,   // PO Modified By
  '107323':  600,   // PO Discount Value
  '102618':  750,   // Payment Terms
  '100965':  900,   // Purchase Order #
  '100969': 1050,   // Purchase Order Date
  '100967': 1200,   // Delivery Date
  '107319': 1350,   // PO Created Date
  '107320': 1500,   // PO Modified Date
  '105195': 1650,   // Budget
  '102619': 1800,   // PO Status
  '102621': 1950,   // Status  (was 102621 in old hint — use actual)
  '102620': 2100,   // Pending Approval     (HTML shows left:1950 for Pending Approver)
  '100970': 2250,   // Delivery Location
  '102622': 2400,   // PO value (without Tax)
  '102623': 2550,   // PO Value (with tax)
  '102624': 2700,   // Balance Value (without Tax)
  '102625': 2850,   // Balanc Value (with Tax)
  '104255': 3000,   // Additional Email Recipients (cc)
  '102626': 3150,   // PR Description
  '103638': 3300,   // Save As draft / Bulk upload
};

// ── Selectors ────────────────────────────────────────────────────────────────
const SEL = {
  gridReadyCandidates: [
    'input[aria-label="Purchase Order # Filter Input"]',
    '.ag-floating-filter-input',
    '.ag-header-row[aria-rowindex="2"]',
    '.ag-center-cols-container',
  ],
  headerCellText  : '.ag-header-row[aria-rowindex="2"] .ag-header-cell-text',
  filterInput     : (col: string) => `input[aria-label="${col} Filter Input"]`,
  loadingOverlay  : '.ag-overlay-loading-wrapper, .ag-overlay-loading-center',
  pinnedRow       : (idx: string | number) =>
    `.ag-pinned-left-cols-container .ag-row[row-index="${idx}"]`,
  viewBtn         : 'a[aria-label="View"]',
  editBtn         : 'a[aria-label="Edit"]',
  deleteBtn       : 'a[aria-label="Delete"]',
};

// ── JS snippet: read first data-row cell across ALL AG-Grid containers ───────
const JS_READ_CELL = `
(function(colId) {
  var containers = document.querySelectorAll(
    '.ag-pinned-left-cols-container, ' +
    '.ag-center-cols-container, ' +
    '.ag-pinned-right-cols-container'
  );
  var rowMap = {};
  containers.forEach(function(c) {
    c.querySelectorAll('.ag-row').forEach(function(row) {
      var idx = parseInt(row.getAttribute('row-index') || '9999', 10);
      if (!rowMap[idx]) rowMap[idx] = [];
      rowMap[idx].push(row);
    });
  });
  var indexes = Object.keys(rowMap).map(Number).sort(function(a,b){return a-b;});
  for (var i = 0; i < indexes.length; i++) {
    var rows = rowMap[indexes[i]];
    for (var j = 0; j < rows.length; j++) {
      var cell = rows[j].querySelector('[col-id="' + colId + '"].ag-cell');
      if (cell) return (cell.textContent || '').trim();
    }
  }
  return '__NOT_FOUND__';
})
`;

export class POListPage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  // ── Navigation ──────────────────────────────────────────────────────────────

  async goto(): Promise<void> {
    await this.page.goto('/PurchaseOrder');
    await this.page.waitForLoadState('networkidle', { timeout: 60_000 });
    await this._waitForGridReady(60_000);
    await this._verticalScrollToGrid();
    await this._horizontalScrollToStart();
  }

  // ── Grid-ready guard ─────────────────────────────────────────────────────────

  private async _waitForGridReady(timeout = 60_000): Promise<void> {
    const deadline = Date.now() + timeout;
    while (Date.now() < deadline) {
      for (const sel of SEL.gridReadyCandidates) {
        try {
          if (await this.page.locator(sel).count() > 0) {
            console.log(`  ✔ Grid ready: "${sel}"`);
            return;
          }
        } catch (_) { /* keep trying */ }
      }
      await this.page.waitForTimeout(300);
    }
    throw new Error(`Purchase Order grid not ready within ${timeout} ms`);
  }

  // ── Loading-overlay waiter ───────────────────────────────────────────────────

  private async _waitForGridDataLoaded(timeout = 90_000): Promise<void> {
    await this.page.locator(SEL.loadingOverlay).first()
      .waitFor({ state: 'visible', timeout: 5_000 })
      .catch(() => {});

    await this.page.locator(SEL.loadingOverlay).first()
      .waitFor({ state: 'hidden', timeout })
      .catch(() => {
        console.log(`  ⚠ Loading overlay still present after ${timeout / 1_000}s — proceeding`);
      });

    await this.page.waitForLoadState('networkidle', { timeout: 15_000 })
      .catch(() => {});

    await this.page.waitForTimeout(1_000);
    await this._verticalScrollToGrid();
  }

  // ── Scroll helpers ───────────────────────────────────────────────────────────

  private async _verticalScrollToGrid(): Promise<void> {
    await this.page.evaluate((candidates: string[]) => {
      for (const sel of candidates) {
        const el = document.querySelector(sel);
        if (el) {
          (el as HTMLElement).scrollIntoView({ behavior: 'instant', block: 'center' });
          return;
        }
      }
      window.scrollTo(0, document.body.scrollHeight);
    }, SEL.gridReadyCandidates);
    await this.page.waitForTimeout(500);
  }

  private async _horizontalScrollToStart(): Promise<void> {
    await this.page.evaluate(() => {
      [
        '.ag-body-horizontal-scroll-viewport',
        '.ag-header-viewport',
        '.ag-center-cols-viewport',
      ].forEach(sel =>
        document.querySelectorAll(sel).forEach((el: Element) => {
          (el as HTMLElement).scrollLeft = 0;
        })
      );
    });
    await this.page.waitForTimeout(300);
  }

  private async _horizontalScrollToEnd(): Promise<void> {
    await this.page.evaluate(() => {
      document.querySelectorAll('.ag-body-horizontal-scroll-viewport').forEach((el: Element) => {
        const e = el as HTMLElement;
        e.scrollLeft = e.scrollWidth;
        e.dispatchEvent(new Event('scroll'));
      });
      ['.ag-header-viewport', '.ag-center-cols-viewport'].forEach(sel =>
        document.querySelectorAll(sel).forEach((el: Element) => {
          (el as HTMLElement).scrollLeft = (el as HTMLElement).scrollWidth;
        })
      );
    });
    await this.page.waitForTimeout(300);
  }

  async scrollToStart(): Promise<void> { await this._horizontalScrollToStart(); }
  async scrollToEnd():   Promise<void> { await this._horizontalScrollToEnd();   }

  /**
   * Scroll the center viewport to an exact pixel offset and fire scroll events
   * so AG-Grid's virtualization engine renders the columns at that position.
   */
  private async _scrollToPixel(left: number): Promise<void> {
    await this.page.evaluate((scrollLeft: number) => {
      [
        '.ag-body-horizontal-scroll-viewport',
        '.ag-header-viewport',
        '.ag-center-cols-viewport',
      ].forEach(sel =>
        document.querySelectorAll(sel).forEach((el: Element) => {
          (el as HTMLElement).scrollLeft = scrollLeft;
          el.dispatchEvent(new Event('scroll'));
        })
      );
    }, left);
    await this.page.waitForTimeout(350); // give AG-Grid time to render at new position
  }

  // ── Filter ───────────────────────────────────────────────────────────────────

  async applyFilter(columnName: string, value: string): Promise<void> {
    await this._verticalScrollToGrid();

    const colId = COL_ID[columnName as ColumnName];
    if (colId) {
      await this._ensureColumnVisible(colId);
    } else {
      // Fallback for columns not in COL_ID
      await this._horizontalScrollToStart();
    }

    const input = this.page.locator(SEL.filterInput(columnName)).first();
    await input.waitFor({ state: 'visible', timeout: 15_000 });
    await input.click({ force: true });
    await input.fill('');
    await input.fill(value);
    await input.press('Enter');

    console.log(`  ℹ Filter "${columnName}" = "${value}" — waiting for grid to reload…`);
    await this._waitForGridDataLoaded(90_000);
    console.log(`  ✔ Grid reloaded`);
  }

  // ── Row count ────────────────────────────────────────────────────────────────

  async getRowCount(): Promise<number> {
    await this._verticalScrollToGrid();
    return this.page.evaluate(() => {
      const seen = new Set<string>();
      document.querySelectorAll(
        '.ag-pinned-left-cols-container .ag-row, .ag-center-cols-container .ag-row'
      ).forEach(row => {
        const idx = row.getAttribute('row-index');
        if (idx !== null) seen.add(idx);
      });
      return seen.size;
    });
  }

  // ── Core: ensure a column is visible in the DOM ──────────────────────────────

  /**
   * THE KEY METHOD that replaces all previous scroll strategies.
   *
   * How AG-Grid virtualization works:
   *   • Pinned-left columns → always in DOM, never scroll → read directly
   *   • Center columns      → only rendered when their pixel offset is inside
   *                           the current scroll viewport window
   *
   * Strategy:
   *   1. If col is pinned-left (leftPx === -1): scroll to start so the pinned
   *      area is visible, then return — cell is already in DOM.
   *   2. If col has a known pixel offset: scroll so the column is centred in
   *      the ~800px viewport window (offset - 300), wait for AG-Grid render.
   *   3. Fallback sweep: try every 200px across full scroll width.
   *      This handles any future column layout changes automatically.
   */
  private async _ensureColumnVisible(colId: string): Promise<void> {
    const leftPx = COL_LEFT_PX[colId];

    // ── Case 1: Pinned-left column ──────────────────────────────────────────
    if (leftPx === -1) {
      console.log(`  ▶ col-id="${colId}" is pinned-left — scrolling to start`);
      await this._horizontalScrollToStart();
      return; // pinned cells are always in DOM once grid is ready
    }

    // ── Case 2: Known pixel offset ──────────────────────────────────────────
    if (leftPx !== undefined) {
      // Centre the column in the viewport (viewport ~800px wide)
      const targetScroll = Math.max(0, leftPx - 300);
      console.log(`  ▶ col-id="${colId}" at px=${leftPx} — scrolling to ${targetScroll}`);
      await this._scrollToPixel(targetScroll);

      // Verify it rendered; if not, try exact left edge
      const rendered = await this._isCellInDOM(colId);
      if (rendered) return;

      await this._scrollToPixel(leftPx);
      if (await this._isCellInDOM(colId)) return;

      console.log(`  ⚠ col-id="${colId}" not rendered at px=${leftPx} — running sweep`);
    }

    // ── Case 3: Sweep fallback ───────────────────────────────────────────────
    // Used when leftPx is unknown OR the known offset didn't work.
    const totalWidth: number = await this.page.evaluate(() => {
      const c = document.querySelector(
        '.ag-body-horizontal-scroll-container'
      ) as HTMLElement | null;
      return c ? c.scrollWidth : 4065;
    });

    for (let pos = 0; pos <= totalWidth; pos += 200) {
      await this._scrollToPixel(pos);
      if (await this._isCellInDOM(colId)) {
        console.log(`  ✔ col-id="${colId}" found via sweep at px=${pos}`);
        return;
      }
    }

    // Last attempt: also check pinned-left (in case COL_LEFT_PX is wrong)
    await this._horizontalScrollToStart();
    if (await this._isCellInDOM(colId)) {
      console.log(`  ✔ col-id="${colId}" found in pinned-left (COL_LEFT_PX may be wrong)`);
      return;
    }

    throw new Error(
      `_ensureColumnVisible: col-id="${colId}" not found at any scroll position.\n` +
      `Check that the column is enabled in the Default View.`
    );
  }

  /**
   * Quick DOM check — looks in ALL containers (pinned-left, center, pinned-right).
   * Returns true if a header cell OR a body cell with this col-id exists.
   */
  private async _isCellInDOM(colId: string): Promise<boolean> {
    return this.page.evaluate((id: string) => {
      // Check pinned-left container first (always present, no scroll needed)
      const pinnedLeft = document.querySelector('.ag-pinned-left-cols-container');
      if (pinnedLeft && pinnedLeft.querySelector(`[col-id="${id}"].ag-cell`)) return true;

      // Check header row (center viewport)
      if (document.querySelector(`.ag-header-cell[col-id="${id}"]`)) return true;

      // Check body cells in all containers
      const containers = document.querySelectorAll(
        '.ag-center-cols-container, .ag-pinned-right-cols-container'
      );
      for (const c of Array.from(containers)) {
        if (c.querySelector(`[col-id="${id}"].ag-cell`)) return true;
      }
      return false;
    }, colId);
  }

  // ── Cell reading ─────────────────────────────────────────────────────────────

  /**
   * Read the first data-row cell for a given column.
   *
   * 1. Call _ensureColumnVisible → scrolls to the right pixel position
   *    (or confirms it's in pinned-left) so AG-Grid renders the cell.
   * 2. Poll JS_READ_CELL (checks pinned-left + center + pinned-right) until
   *    text appears or 30 s elapses.
   */
  async getFirstRowCellText(columnName: ColumnName): Promise<string> {
    const colId = COL_ID[columnName];

    await this._verticalScrollToGrid();
    await this._ensureColumnVisible(colId);

    const text = await this._pollForCellText(colId, 30_000);
    if (text !== '__NOT_FOUND__') return text;

    throw new Error(
      `getFirstRowCellText: col-id="${colId}" (${columnName}) — ` +
      `column is in DOM but cell text is still empty after 30 s.\n` +
      `Check that rows are loaded and the column contains data.`
    );
  }

  /**
   * Poll JS_READ_CELL every 300 ms until a non-empty value is returned
   * or the timeout expires. Returns '__NOT_FOUND__' on timeout (never throws).
   */
  private async _pollForCellText(colId: string, timeout: number): Promise<string> {
    const deadline = Date.now() + timeout;
    while (Date.now() < deadline) {
      const text: string = await this.page.evaluate(
        ([fnStr, id]: [string, string]) => {
          // eslint-disable-next-line no-eval
          const fn = eval(fnStr) as (id: string) => string;
          return fn(id);
        },
        [JS_READ_CELL, colId] as [string, string]
      );
      if (text !== '__NOT_FOUND__') return text;
      await this.page.waitForTimeout(300);
    }
    return '__NOT_FOUND__';
  }

  /**
   * Read multiple columns at once.
   */
  async getFirstRowData(
    leftColumns:  ColumnName[] = [],
    rightColumns: ColumnName[] = []
  ): Promise<Record<string, string>> {
    const result: Record<string, string> = {};

    for (const col of [...leftColumns, ...rightColumns]) {
      result[col] = await this.getFirstRowCellText(col);
    }

    return result;
  }

  // ── Row-action helpers ───────────────────────────────────────────────────────

  private async _findAndHoverRow(poNumber: string): Promise<Locator> {
    await this.applyFilter('Purchase Order #', poNumber);

    const rowCount = await this.getRowCount();
    if (rowCount === 0) {
      throw new Error(`No rows found for Purchase Order # = "${poNumber}"`);
    }

    await this._verticalScrollToGrid();
    await this._horizontalScrollToStart();

    const matchedRowIndex: string | null = await this.page.evaluate(
      ([poNum, colId]: [string, string]) => {
        const containers = document.querySelectorAll(
          '.ag-pinned-left-cols-container, ' +
          '.ag-center-cols-container, ' +
          '.ag-pinned-right-cols-container'
        );
        const rowMap: Record<string, Element[]> = {};
        containers.forEach(c => {
          c.querySelectorAll('.ag-row').forEach(row => {
            const idx = row.getAttribute('row-index');
            if (idx !== null) {
              if (!rowMap[idx]) rowMap[idx] = [];
              rowMap[idx].push(row);
            }
          });
        });
        for (const idx of Object.keys(rowMap).sort((a, b) => +a - +b)) {
          for (const row of rowMap[idx]) {
            const cell = row.querySelector(`[col-id="${colId}"].ag-cell`);
            if (cell && (cell.textContent ?? '').trim() === poNum) return idx;
          }
        }
        return null;
      },
      [poNumber, COL_ID['Purchase Order #']] as [string, string]
    );

    if (matchedRowIndex === null) {
      throw new Error(`Row with Purchase Order # "${poNumber}" not found in grid`);
    }

    const pinnedRow = this.page.locator(SEL.pinnedRow(matchedRowIndex)).first();
    await pinnedRow.waitFor({ state: 'visible', timeout: 8_000 });
    await pinnedRow.hover();
    await this.page.waitForTimeout(400);

    return pinnedRow;
  }

  async findRowAndClickView(poNumber: string): Promise<void> {
    const pinnedRow = await this._findAndHoverRow(poNumber);
    const viewBtn   = pinnedRow.locator(SEL.viewBtn);
    await viewBtn.waitFor({ state: 'visible', timeout: 8_000 });
    await viewBtn.click();
  }

  async findRowAndClickEdit(poNumber: string): Promise<void> {
    const pinnedRow = await this._findAndHoverRow(poNumber);
    const editBtn   = pinnedRow.locator(SEL.editBtn);
    await editBtn.waitFor({ state: 'visible', timeout: 8_000 });
    await editBtn.click();
  }

  async findRowAndClickDelete(poNumber: string): Promise<void> {
    const pinnedRow = await this._findAndHoverRow(poNumber);
    const deleteBtn = pinnedRow.locator(SEL.deleteBtn);
    await deleteBtn.waitFor({ state: 'visible', timeout: 8_000 });
    await deleteBtn.click();
  }

  // ── Modal helpers ────────────────────────────────────────────────────────────

  async waitForViewModal(): Promise<Locator> {
    const modal = this.page
      .locator('[role="dialog"]')
      .filter({ hasText: 'Purchase Order' })
      .first();
    await modal.waitFor({ state: 'visible', timeout: 15_000 });
    return modal;
  }

  // ── Grid data assertions ─────────────────────────────────────────────────────

  async filterAndVerifyRow(
    poNumber: string,
    expected: Partial<Record<ColumnName, string>>
  ): Promise<void> {
    await this.applyFilter('Purchase Order #', poNumber);

    const rowCount = await this.getRowCount();
    if (rowCount === 0) {
      throw new Error(`No rows found after filtering Purchase Order # = "${poNumber}"`);
    }
    console.log(`  ℹ filterAndVerifyRow: ${rowCount} row(s) for PO# "${poNumber}"`);

    for (const [colName, expectedValue] of Object.entries(expected) as [ColumnName, string][]) {
      if (!expectedValue) continue;
      const actual = await this.getFirstRowCellText(colName);
      if (!actual.includes(expectedValue)) {
        throw new Error(
          `Column "${colName}" mismatch.\n` +
          `  Expected to contain : "${expectedValue}"\n` +
          `  Actual              : "${actual}"`
        );
      }
      console.log(`  ✔ ${colName}: "${actual}" ✓`);
    }

    console.log(`  ✅ All assertions passed for PO# "${poNumber}"`);
  }
}

export { COL_ID, SEL };