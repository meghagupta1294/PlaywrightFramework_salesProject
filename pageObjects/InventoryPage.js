class InventoryPage{
    constructor(page){
        this.page=page;
        this.inventoryEditButton=page.locator("//table[@id='dataTable']//tbody/tr/td[position()=8]");
        this.inventoryQuantity=page.locator("//input[@placeholder='Quantity']");
        this.inventoryOnHand=page.locator("//input[@placeholder='On Hand']");
        this.inventoryUpdateButton=page.getByRole('button',{name:'Update'});
    }

    async inventoryViewButton(productCode){
        const rows=await this.page.locator("//table[@id='dataTable']//tbody/tr");
        const rowCount=await rows.count();
        for(let i=0;i<rowCount;i++){
            if(await rows.nth(i).locator("td[position()=1]").textContent()===productCode){
                await rows.nth(i).locator("td[position()=7]").click();
                break;
            }
        }
    }

    async inventoryEdit(quantity,onHand){
        await this.inventoryEditButton.clik();
        await this.inventoryQuantity.fill(quantity);
        await this.inventoryOnHand.fill(onHand);
        await this.inventoryUpdateButton.click();

    }
}
export default InventoryPage