import { Page, Locator } from '@playwright/test';

export class BasePage {
    protected page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    private toLocator(selectorOrLocator: string | Locator): Locator {
        return typeof selectorOrLocator === 'string'
            ? this.page.locator(selectorOrLocator)
            : selectorOrLocator;
    }

    async navigateTo(path: string) {
        // path can be absolute or relative to baseURL configured in playwright.config.ts
        await this.page.goto(path);
    }

    async waitForSelector(
        selectorOrLocator: string | Locator,
        options: Parameters<Locator['waitFor']>[0] = { state: 'visible', timeout: 60000 }
    ) {
        const locator = this.toLocator(selectorOrLocator);
        await locator.waitFor(options);
    }

    async click(selectorOrLocator: string | Locator) {
        await this.waitForSelector(selectorOrLocator);
        const locator = this.toLocator(selectorOrLocator);
        await locator.click();
    }

    async fill(selectorOrLocator: string | Locator, value: string) {
        await this.waitForSelector(selectorOrLocator);
        const locator = this.toLocator(selectorOrLocator);
        await locator.fill(value);
    }

    async getText(selectorOrLocator: string | Locator): Promise<string> {
        await this.waitForSelector(selectorOrLocator);
        const locator = this.toLocator(selectorOrLocator);
        const text = await locator.textContent();
        return text ?? '';
    }
}