const { expect } = require('@playwright/test');
const { test } = require('./fixtures/userfixtures');

const { HomePage } = require('./pages/HomePage');
const { LoginPage } = require('./pages/LoginPage');
const { DashboardPage } = require('./pages/DashboardPage');


test.describe('Login Page Tests - Positive', () => {
    
    test.beforeEach(async ({ page }) => {
        const homePage = new HomePage(page);
        await homePage.navigateToLoginPage();
    });

    test.afterEach(async ({ page }) => {
        const dashboardPage = new DashboardPage(page);
        await dashboardPage.logout();
    });


    test('Client can login with valid credentials', async ({ page, users }) => {

        const loginPage = new LoginPage(page);
        await loginPage.login(users.validUser.email, users.validUser.password);

        const dashboardPage = new DashboardPage(page);
        await expect(dashboardPage.dashboardHeader).toHaveText('Your Account');
        await expect(dashboardPage.emailAddress).toHaveText(users.validUser.email);
        
    });
});