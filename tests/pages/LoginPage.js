export class LoginPage {

    constructor(page) {
        this.page = page;
        this.usernameInput = page.locator('#user-name');
        this.passwordInput = page.getByLabel('Password');
        this.loginbutton = page.locator('#login-button');

    }

    async open() {
        await this.page.goto('/');
    }

    async login(username, password) {
        await this.usernameInput.fill(username);
        await this.passwordInput.fill(password);
        await this.loginbutton.click();
    }
}