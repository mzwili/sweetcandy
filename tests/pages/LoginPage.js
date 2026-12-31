class LoginPage {

  /**
     * 
     * @param {import('playwright').Page} page 
     */
  constructor(page) {
    this.page = page;
    this.emailInput = page.getByRole('textbox', { name: 'Email address' });
    this.passwordInput = page.getByRole('textbox', { name: 'Password' });
    this.loginButton = page.getByRole('button', { name: 'Login' });
  }

  async waitForLoginPage() {
    await this.page.waitForLoadState('domcontentloaded');

    await this.emailInput.waitFor({
      state: 'visible'
    });

    await this.passwordInput.waitFor({
      state: 'visible'
    });

    await this.loginButton.waitFor({
      state: 'visible'
    });
  }

  async login(email, password) {
    await this.waitForLoginPage();
    await this.emailInput.click();
    await this.emailInput.fill(email);
    await this.passwordInput.click();
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

}

module.exports = { LoginPage };