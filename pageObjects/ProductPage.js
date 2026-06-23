class ProductPage{
    constructor(page){
        this.addProductIcon=page.locator(".fas.fa-fw.fa-plus");
        this.productCodeTF=page.getByPlaceholder("Product Code");
        this.productNameTF=page.locator("//input[@placeholder='Name']");
        this.productDesciptionTA=page.locator("//textarea[@placeholder='Description']");
        this.quantitySpinButton=page.locator("//input[@placeholder='Quantity']");
        this.onHandSpinButton=page.locator("//input[@placeholder='On Hand']");
        this.priceSpinButton=page.locator("//input[@placeholder='Price']");
        this.selectCategoryDD=page.locator("//select[@name='category']");
        this.selectSupplierDD=page.locator("//select[@name='supplier']");
        this.dateStockInTF=page.locator("//input[@placeholder='Date Stock In']");
        this.saveButton=page.getByRole('button',{name:'Save'});
        this.resetButton=page.getByRole('button',{name:'Cancel'});
        this.cancelButton=page.getByRole('button',{name:'Reset'});
    }

    async addProduct(productCode,productName,description,quantity,onHand,price){
        await this.addProductIcon.click();
        await this.productCodeTF.fill(productCode);
        await this.productNameTF.fill(productName);
        await this.productDesciptionTA.fill(description);
        await this.quantitySpinButton.fill(quantity);
        await this.onHandSpinButton.fill(onHand);
        await this.priceSpinButton.fill(price);
        await this.selectCategoryDD.selectOption('Mouse');
        await this.selectSupplierDD.selectOption('Fresh Suplies');
        await this.dateStockInTF.pressSequentially('22-06-2026');
        await this.saveButton.click();

    }
}
export default ProductPage