class LoginPage {

    constructor(page) {
        this.page=page
        this.userNameTF=page.getByPlaceholder("Username");
        this.passwordTF=page.getByPlaceholder("Password");
        this.loginButton=page.getByRole('button',{name:'Login'});
    }

    async goTo(url){
        await this.page.goto(url)
    }

    async validLogin(userName,password){
        await this.userNameTF.fill(userName);
        await this.passwordTF.fill(password);
        await this.loginButton.click();
    }
}
export default LoginPage