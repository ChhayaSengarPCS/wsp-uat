/**
 * DefaultViewHelper.ts
 * Reusable helper class for handling Default View selection in AG Grid tables.
 */

import { Page } from '@playwright/test';

export class DefaultViewHelper {
  private page: Page;

  // Selectors type
  private selectors: {
    viewSelect: string;
    select2Container: string;
    select2Rendered: string;
    select2Results: string;
    agGrid: string;
  };

  constructor(page: Page) {
    this.page = page;

    this.selectors = {
      viewSelect: '.custom-view-select',
      select2Container: '.select2-selection',
      select2Rendered: '.select2-selection__rendered',
      select2Results: '.select2-results__option',
      agGrid: '.ag-root',
    };
  }

  /**
   * Ensure a specific view is selected
   */
  async ensureDefaultViewSelected(viewName: string = 'Default View'): Promise<boolean> {
    console.log(`\n🔍 Checking if "${viewName}" is selected...`);

    try {
      await this.page.waitForSelector(this.selectors.viewSelect, { timeout: 10000 });
      await this.page.waitForTimeout(1000);

      const selectedViewText = await this.getCurrentViewName();
      console.log(`   📋 Current view: "${selectedViewText}"`);

      if (selectedViewText === viewName) {
        console.log(`   ✅ "${viewName}" is already selected`);
        return true;
      }

      console.log(`   🔄 Selecting "${viewName}"...`);

      await this.page.click(this.selectors.select2Container);
      await this.page.waitForTimeout(1000);

      await this.page.waitForSelector(this.selectors.select2Results, { timeout: 5000 });

      const viewClicked = await this.page.evaluate((targetView: string) => {
        const options = document.querySelectorAll('.select2-results__option');
        for (const option of options) {
          if (option.textContent?.trim() === targetView) {
            (option as HTMLElement).click();
            return true;
          }
        }
        return false;
      }, viewName);

      if (!viewClicked) {
        console.log(`   ❌ Could not find "${viewName}"`);
        return false;
      }

      await this.page.waitForTimeout(2000);

      const newSelectedView = await this.getCurrentViewName();

      if (newSelectedView === viewName) {
        console.log(`   ✅ "${viewName}" selected`);
        return true;
      }

      return false;

    } catch (error: any) {
      console.log(`   ❌ Error: ${error.message}`);
      return false;
    }
  }

  /**
   * Select view using value
   */
  async selectViewByValue(viewValue: string = '0'): Promise<boolean> {
    console.log(`\n🔄 Selecting view with value: ${viewValue}...`);

    try {
      const selectElement = await this.page.$(this.selectors.viewSelect);

      if (selectElement) {
        await this.page.evaluate((value: string) => {
          const select = document.querySelector('.custom-view-select') as HTMLSelectElement;
          if (select) {
            select.value = value;
            select.dispatchEvent(new Event('change', { bubbles: true }));
          }
        }, viewValue);

        await this.page.waitForTimeout(2000);
        return true;
      }

      await this.page.click(this.selectors.select2Container);
      await this.page.waitForTimeout(1000);

      const clicked = await this.page.evaluate((value: string) => {
        const select = document.querySelector('.custom-view-select') as HTMLSelectElement;
        if (!select) return false;

        const options = select.querySelectorAll('option');
        for (const option of options) {
          if (option.value === value) {
            const optionText = option.textContent?.trim();

            const resultOptions = document.querySelectorAll('.select2-results__option');
            for (const resultOption of resultOptions) {
              if (resultOption.textContent?.trim() === optionText) {
                (resultOption as HTMLElement).click();
                return true;
              }
            }
          }
        }
        return false;
      }, viewValue);

      if (clicked) {
        await this.page.waitForTimeout(2000);
        return true;
      }

      return false;

    } catch (error: any) {
      console.log(`   ⚠️ ${error.message}`);
      return false;
    }
  }

  /**
   * Get current view name
   */
  async getCurrentViewName(): Promise<string> {
    try {
      return await this.page.evaluate(() => {
        const el = document.querySelector('.select2-selection__rendered');
        return el ? el.textContent?.trim() || 'Unknown' : 'Unknown';
      });
    } catch (error: any) {
      console.log(`   ⚠️ ${error.message}`);
      return 'Unknown';
    }
  }

  /**
   * Get all view names
   */
  async getAllViewNames(): Promise<string[]> {
    try {
      await this.page.click(this.selectors.select2Container);
      await this.page.waitForTimeout(1000);

      await this.page.waitForSelector(this.selectors.select2Results, { timeout: 5000 });

      const viewNames = await this.page.evaluate(() => {
        const options = document.querySelectorAll('.select2-results__option');
        return Array.from(options)
          .map(opt => opt.textContent?.trim())
          .filter((text): text is string => !!text);
      });

      await this.page.keyboard.press('Escape');
      return viewNames;

    } catch (error: any) {
      console.log(`   ⚠️ ${error.message}`);
      return [];
    }
  }

  /**
   * Select view by name
   */
  async selectViewByName(viewName: string): Promise<boolean> {
    return this.ensureDefaultViewSelected(viewName);
  }

  /**
   * Wait for table load
   */
  async waitForTableLoad(timeout: number = 10000): Promise<boolean> {
    try {
      await this.page.waitForSelector(this.selectors.agGrid, { timeout });
      await this.page.waitForSelector('.ag-row', { timeout });
      await this.page.waitForTimeout(2000);
      return true;
    } catch (error: any) {
      console.log(`   ❌ ${error.message}`);
      return false;
    }
  }

  /**
   * Verify selected view
   */
  async verifyViewSelected(expectedView: string = 'Default View'): Promise<void> {
    const currentView = await this.getCurrentViewName();

    if (currentView !== expectedView) {
      throw new Error(`Expected "${expectedView}" but found "${currentView}"`);
    }
  }

  /**
   * Complete workflow
   */
  async ensureCorrectView(viewName: string = 'Default View'): Promise<boolean> {
    console.log('\n' + '='.repeat(60));
    console.log(`📋 VIEW WORKFLOW: "${viewName}"`);
    console.log('='.repeat(60));

    const currentView = await this.getCurrentViewName();

    const selected = await this.ensureDefaultViewSelected(viewName);

    if (!selected) {
      const fallback = await this.selectViewByValue('0');
      if (!fallback) return false;
    }

    const tableLoaded = await this.waitForTableLoad();
    if (!tableLoaded) return false;

    const finalView = await this.getCurrentViewName();
    return finalView === viewName;
  }
}