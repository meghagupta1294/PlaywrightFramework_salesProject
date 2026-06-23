class AdminDashboard{
    constructor(page){
        this.customerLink=page.locator("//a[@class='nav-link' and contains(.,'Customer')]");
        this.employeeLink=page.locator("//a[@class='nav-link' and contains(.,'Employee')]");
        this.productLink=page.locator("//a[@class='nav-link' and contains(.,'Product')]");
        this.inventoryLink=page.locator("//a[@class='nav-link' and contains(.,'Inventory')]");
        this.transactionLink=page.locator("//a[@class='nav-link' and contains(.,'Transaction')]");
        this.supplierLink=page.locator("//a[@class='nav-link' and contains(.,'Supplier')]");
        this.accountsLink=page.locator("//a[@class='nav-link' and contains(.,'Accounts')]");
        this.adminProfileDD=page.locator(".img-profile.rounded-circle");
        this.logoutOption=page.locator("a[data-target='#logoutModal']");
        this.logoutButton=page.getByRole('link',{name:'Logout'})

    }

    async clickCustomerLink(){
        await this.customerLink.click();
    }

    async clickEmployeeLink(){
        await this.employeeLink.click();
    }

    async clickProductLink(){
        await this.productLink.click();
    }

    async clickInventoryLink(){
        await this.inventoryLink.click();
    }

    async clickTransactionLink(){
        await this.transactionLink.click();
    }

    async clickSupplierLink(){
        await this.supplierLink.click();
    }

    async clickAccountsLink(){
        await this.accountsLink.click();
    }

    async adminLogout(){
        await this.adminProfileDD.click();
        await this.logoutOption.click();
        await this.logoutButton.click();
    }





}
export default AdminDashboard