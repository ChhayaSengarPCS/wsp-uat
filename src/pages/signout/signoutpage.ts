import { Page, Locator } from "@playwright/test"


export class signoutpage {
    readonly page: Page;
    readonly organizationInput: Locator;
    readonly nextButton: Locator;
    readonly headingpage: Locator;
    readonly emailInput: Locator;
    readonly passwordInput: Locator;
    readonly signInButton: Locator;
    readonly dashboardEmail: Locator;
    readonly threeDotButton: Locator;
    readonly signoutButton: Locator;
    readonly linkHeading : Locator;

    constructor(page: Page) {
        this.page = page;
        // this.organizationInput = page.locator('//*[@id="kt_organization_form"]/div[1]/input');
        this.organizationInput = page.locator('input[name="company"]');
        this.nextButton = page.locator('//*[@id="kt_organization_submit"]');
        // page.locator('button').filter({ hasText: 'Next' })

        this.headingpage = page.getByRole('heading', { name: 'Login using Asset Infinity' })
        // this.emailInput = page.locator('#loginForm input[name="email"]');
        this.emailInput = page.locator(`//input[@type = "email" and @name = "email"]`)
        // this.passwordInput = page.locator('#loginForm input[name="password"]');
        this.passwordInput = page.locator(`//input[@id="passwordField" and @type="password" and @name = "password"]`)
        // this.signInButton = page.locator('//*[@id="kt_sign_in_submit"]');
        this.signInButton = page.locator(`//button[@type="submit" and @id="kt_sign_in_submit"]`)
        this.linkHeading = page.locator(`//h5[text() = "Login using Asset Infinity Credentials"]`)

        this.dashboardEmail = page.locator("//div[@id='emailAddress']");
        this.threeDotButton = page.locator(`//div[@class="btn btn-icon btn-active-light-primary w-30px h-30px w-md-40px h-md-40px"]//i[@class="fas fa-ellipsis-v fs-2 me-2"]`)
        this.signoutButton = page.locator(`//a[text() = "Sign Out"]`)
    }

    async goto(value: string) {
        await this.page.goto(value);
    }

    async enterOrganization(value: string) {
        await this.organizationInput.fill(value);
        await this.nextButton.click();
    }

    async clickonlink(){
       await this.linkHeading.isVisible();
       await this.linkHeading.click();
    }

    async login(email: string, password: string) {
        // await this.headingpage.click();
        await this.emailInput.waitFor({ state: 'visible', timeout: 5000 });
        await this.emailInput.fill(email);
        await this.passwordInput.waitFor({ state: 'visible', timeout: 5000 });
        await this.passwordInput.fill(password);
        await this.signInButton.waitFor({state: 'visible', timeout:2000})
        await this.signInButton.click();
    }


    async waitForDashboard() {
        // await this.page.waitForURL('https://app.assetinfinity.io/');
        await this.dashboardEmail.waitFor();  // wait until email is visible
    }

    // async getDashboardEmail() {
    //     return await this.dashboardEmail.textContent();
    // }
    async getDashboardEmail(): Promise<string> {
        const text = await this.dashboardEmail.textContent();
        return text ? text.trim() : '';
    }


    //click on signout button
    async clickSignout() {
        await this.threeDotButton.waitFor({ state: 'visible', timeout: 2000 })
        await this.threeDotButton.click();
        await this.signoutButton.waitFor({ state: 'visible', timeout: 2000 })
        await this.signoutButton.click();
    }
}
