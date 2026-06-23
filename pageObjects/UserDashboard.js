class UserDashboard{
    constructor(page){
        this.profileDD=page.locator(".img-profile.rounded-circle");
        this.logoutOption=page.locator("a[data-target='#logoutModal']");
        this.logOutButton=page.getByRole('link',{name:'Logout'});
        this.cancelButton=page.getByRole('button',{name:'Cancel'})
    }

    async userLogout(){
        await this.profileDD.click();
        await this.logoutOption.click();
        await this.logOutButton.click();

    }

}
export default UserDashboard