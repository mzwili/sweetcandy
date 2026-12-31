class DashboardPage {
  /**
     * @param {import('playwright').Page} page 
     */
  constructor(page) {
    this.page = page;
    this.dashboardHeader = page.getByRole('heading', { name: 'Your Account' });
    this.emailAddress = page.getByRole('link', { name: 'oneorder@sweetshop.local' });
    this.logoutButton = page.getByRole('link', { name: 'Login' });
  }

  async getDashboardHeader() {
    await this.page.waitForLoadState('domcontentloaded');
    const header = await this.dashboardHeader.textContent();
    return header;
  }

  async getEmailAddress() {
    await this.page.waitForLoadState('domcontentloaded');
    const email = await this.emailAddress.textContent();
    return email;
  }

  async logout() {
    if (await this.logoutButton.isVisible()) {
      await this.page.waitForLoadState('domcontentloaded');
      await this.logoutButton.click();
    }
  }
}

module.exports = { DashboardPage };