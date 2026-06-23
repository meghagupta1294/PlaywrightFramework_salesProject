class CustomerPage{
    constructor(page){
        this.addCustomerIcon=page.locator(".fas.fa-fw.fa-plus");
        this.firstNameTF=page.locator("//div[@id='customerModal']//input[@placeholder='First Name']");
        this.lastNameTF=page.locator("//div[@id='customerModal']//input[@placeholder='Last Name']");
        this.phoneNumberTF=page.locator("//div[@id='customerModal']//input[@placeholder='Phone Number']");
        this.saveButton=page.getByRole('button',{name:'Save'});
        this.resetButton=page.getByRole('button',{name:'Reset'});
        this.cancelButton=page.getByRole('button',{name:'Cancel'});

    }

    async addCustomer(firstName,lastName,phoneNumber){
        await this.addCustomerIcon.click();
        await this.firstNameTF.fill(firstName);
        await this.lastNameTF.fill(lastName);
        await this.phoneNumberTF.fill(phoneNumber);
        await this.saveButton.click();
    }
}
export default CustomerPage