import { test, expect } from '@playwright/test';
const { HomePage } = require('./pages/HomePage');
const { LoginPage } = require('./pages/LoginPage');
const { DashboardPage } = require('./pages/DashboardPage');

test.describe('Login Page Tests - Positive', () => {
    
    test.beforeEach(async ({ page }) => {
        const homePage = new HomePage(page);
        await homePage.navigateToLoginPage();
    });

    test.afterEach(async ({ page }) => {
        await page.close();
    });


    test('Client can login with valid credentials', async ({ page }) => {

        const loginPage = new LoginPage(page);
        await loginPage.login('oneorder@sweetshop.local', 'qwerty');

        const dashboardPage = new DashboardPage(page);
        await expect(dashboardPage.dashboardHeader).toHaveText('Your Account');
        await expect(dashboardPage.emailAddress).toHaveText('oneorder@sweetshop.local');

        await dashboardPage.logout();
        
    });
});