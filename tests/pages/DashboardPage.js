class DashboardPage {
  /**
     * @param {import('playwright').Page} page 
     */
  constructor(page) {
    this.page = page;
    this.dashboardHeader = page.getByRole('heading', { name: 'Your Account' });
    this.emailAddress = page.getByRole('link', { name: 'oneorder@sweetshop.local' });
  }

  async getDashboardHeader() {
    const header = await this.dashboardHeader.textContent();
    return header;
  }

  async getEmailAddress() {
    const email = await this.emailAddress.textContent();
    return email;
  }
}

module.exports = { DashboardPage };