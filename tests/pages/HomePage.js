class HomePage {
    /**
     * 
     * @param {import('playwright').Page} page 
     */
  constructor(page) {
    this.page = page;
    this.loginLink = page.getByRole('link', { name: 'Login' });
  }

  async waitForHomePage() {
    await this.page.waitForLoadState('domcontentloaded');
    await this.loginLink.waitFor({ state: 'visible' });
  }

    async navigateToLoginPage() {
    
        await this.page.goto('https://sweetshop.vivrichards.co.uk/', 
            { waitUntil: "domcontentloaded" });
            
        await this.waitForHomePage();
        await this.loginLink.click();
    }
}

module.exports = { HomePage };