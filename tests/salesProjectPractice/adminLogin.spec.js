import {test,expect} from "@playwright/test"
import LoginPage from "../../pageObjects/LoginPage.js"
import AdminDashboard from "../../pageObjects/AdminDashboard.js";
import UserDashboard from "../../pageObjects/UserDashboard.js";
import CustomerPage from "../../pageObjects/CustomerPage.js";
import ProductPage from "../../pageObjects/ProductPage.js";
import InventoryPage from "../../pageObjects/InventoryPage.js";

test(" @smoke Admin Login to app",async({page}) => {

    const url="http://49.249.29.4:8081/AppServer/Sales_And_Inventory_System/pages/login.php";
    const userName="unguardable";
    const password="admin";

    const loginPageObj=new LoginPage(page);
    await loginPageObj.goTo(url);
    await loginPageObj.validLogin(userName,password);

})

test("@smoke Access customer module",async({page})=>{

    const url="http://49.249.29.4:8081/AppServer/Sales_And_Inventory_System/pages/login.php";
    const userName="unguardable";
    const password="admin";

    const loginPageObj=new LoginPage(page);
    await loginPageObj.goTo(url);
    await loginPageObj.validLogin(userName,password)

    const adminDashboardObj=new AdminDashboard(page);
    await adminDashboardObj.clickCustomerLink();
})

test("@smoke Access employee module",async({page})=>{
    const url="http://49.249.29.4:8081/AppServer/Sales_And_Inventory_System/pages/login.php";
    const userName="unguardable";
    const password="admin";

    const loginPageObj=new LoginPage(page);
    await loginPageObj.goTo(url);
    await loginPageObj.validLogin(userName,password)

    const adminDashboardObj=new AdminDashboard(page);
    await adminDashboardObj.clickEmployeeLink();
})

test("@smoke Access product module",async({page})=>{
    const url="http://49.249.29.4:8081/AppServer/Sales_And_Inventory_System/pages/login.php";
    const userName="unguardable";
    const password="admin";

    const loginPageObj=new LoginPage(page);
    await loginPageObj.goTo(url);
    await loginPageObj.validLogin(userName,password);

    const adminDashboardObj=new AdminDashboard(page);
    await adminDashboardObj.clickProductLink();
})

test("@smoke Access inventory module",async({page})=>{
    const url="http://49.249.29.4:8081/AppServer/Sales_And_Inventory_System/pages/login.php";
    const userName="unguardable";
    const password="admin";

    const loginPageObj=new LoginPage(page);
    await loginPageObj.goTo(url);
    await loginPageObj.validLogin(userName,password);

    const adminDashboardObj=new AdminDashboard(page);
    await adminDashboardObj.clickInventoryLink();

})

test("@smoke Access transaction module",async({page})=>{
    const url="http://49.249.29.4:8081/AppServer/Sales_And_Inventory_System/pages/login.php";
    const userName="unguardable";
    const password="admin";

    const loginPageObj=new LoginPage(page);
    await loginPageObj.goTo(url);
    await loginPageObj.validLogin(userName,password);

    const adminDashboardObj=new AdminDashboard(page);
    await adminDashboardObj.clickTransactionLink();

})

test("@smoke Access suppliers module",async({page})=>{
    const url="http://49.249.29.4:8081/AppServer/Sales_And_Inventory_System/pages/login.php";
    const userName="unguardable";
    const password="admin";

    const loginPageObj=new LoginPage(page);
    await loginPageObj.goTo(url);
    await loginPageObj.validLogin(userName,password);

    const adminDashboardObj=new AdminDashboard(page);
    await adminDashboardObj.clickSupplierLink();
})

test("@smoke Access accounts module",async({page}) => {
    const url="http://49.249.29.4:8081/AppServer/Sales_And_Inventory_System/pages/login.php";
    const userName="unguardable";
    const password="admin";

    const loginPageObj=new LoginPage(page);
    await loginPageObj.goTo(url);
    await loginPageObj.validLogin(userName,password);

    const adminDashboardObj=new AdminDashboard(page);
    await adminDashboardObj.clickAccountsLink();

})

test("@smoke User Login to app",async({page}) =>{
    const url="http://49.249.29.4:8081/AppServer/Sales_And_Inventory_System/pages/login.php";
    const userName="test";
    const password="test";

    const loginPageObj=new LoginPage(page);
    await loginPageObj.goTo(url);
    await loginPageObj.validLogin(userName,password);

})

test("@smoke User Logout app",async({page}) =>{
    const url="http://49.249.29.4:8081/AppServer/Sales_And_Inventory_System/pages/login.php";
    const userName="test";
    const password="test";

    const loginPageObj=new LoginPage(page);
    await loginPageObj.goTo(url);
    await loginPageObj.validLogin(userName,password);

    const userDashboardObj=new UserDashboard(page);
    await userDashboardObj.userLogout();
})

test("@smoke Admin Logout app",async({page}) => {
    const url="http://49.249.29.4:8081/AppServer/Sales_And_Inventory_System/pages/login.php";
    const userName="unguardable";
    const password="admin";

    const loginPageObj=new LoginPage(page);
    await loginPageObj.goTo(url);
    await loginPageObj.validLogin(userName,password);

    const adminDashboardObj=new AdminDashboard(page);
    await adminDashboardObj.adminLogout();
})

test("@smoke Add new customer",async({page}) => {
    const url="http://49.249.29.4:8081/AppServer/Sales_And_Inventory_System/pages/login.php";
    const userName="unguardable";
    const password="admin";

    const loginPageObj=new LoginPage(page);
    await loginPageObj.goTo(url);
    await loginPageObj.validLogin(userName,password);

    const adminDashboardObj=new AdminDashboard(page);
    await adminDashboardObj.clickCustomerLink();

    const customerPageObj=new CustomerPage(page);
    await customerPageObj.addCustomer();
})

test("@integration Admin Add new customer",async({page}) => {
    page.on("dialog",async(dialog)=>{
        await dialog.accept();
    })

    const url="http://49.249.29.4:8081/AppServer/Sales_And_Inventory_System/pages/login.php";
    const userName="unguardable";
    const password="admin";

    const loginPageObj=new LoginPage(page);
    await loginPageObj.goTo(url);
    await loginPageObj.validLogin(userName,password);
    await expect(page).toHaveURL("http://49.249.29.4:8081/AppServer/Sales_And_Inventory_System/pages/index.php");

    const adminDashboardObj=new AdminDashboard(page);
    adminDashboardObj.clickCustomerLink();
    await expect(page).toHaveURL("http://49.249.29.4:8081/AppServer/Sales_And_Inventory_System/pages/customer.php");

    const firstName="abhay"
    const lastName="tekpyramid"
    const phoneNumber="9876543210"
    const customerPageObj=new CustomerPage(page);
    await customerPageObj.addCustomer(firstName,lastName,phoneNumber);
    await page.locator("//table[@id='dataTable']//tbody/tr/td[position()=2]").last().waitFor();
    const customersLastName=await page.locator("//table[@id='dataTable']//tbody/tr/td[position()=2]").allTextContents();
    for(let ele of customersLastName){
        if(ele===lastName){
            console.log(`${firstName} is added`)
            break;
        }
    }





})

test("@integration Admin Add new product", async({page}) => {
    page.on("dialog",async(dialog) => {
        await dialog.accept();
    })
    const url="http://49.249.29.4:8081/AppServer/Sales_And_Inventory_System/pages/login.php";
    const userName="unguardable";
    const password="admin";

    const loginPageObj=new LoginPage(page);
    await loginPageObj.goTo(url);
    await expect(page).toHaveURL("http://49.249.29.4:8081/AppServer/Sales_And_Inventory_System/pages/login.php");
    await loginPageObj.validLogin(userName,password);
    await expect(page).toHaveURL("http://49.249.29.4:8081/AppServer/Sales_And_Inventory_System/pages/index.php");

    const adminDashboardObj=new AdminDashboard(page);
    await adminDashboardObj.clickProductLink();
    await expect(page).toHaveURL("http://49.249.29.4:8081/AppServer/Sales_And_Inventory_System/pages/product.php");

    const productCode="1101";
    const productName="mouse";
    const description="best quality mouse";
    const quantity="2";
    const onHand="2";
    const price="2000";


    const productPageObj=new ProductPage(page);
    await productPageObj.addProduct(productCode,productName,description,quantity,onHand,price);

    await page.locator("//table[@id='dataTable']//tbody/tr/td[position()=1]").last().waitFor();
    const allProductCode=await page.locator("//table[@id='dataTable']//tbody/tr/td[position()=1]").allTextContents();
    for(let code of allProductCode){
        if(code===productCode){
            console.log(`${productName} with ${productCode} is added`);
            break;
        }
    }
    

})

test.fixme("@integration Admin update inventory",async({page}) => {
     page.on("dialog",async(dialog) => {
        await dialog.accept();
    })
    const url="http://49.249.29.4:8081/AppServer/Sales_And_Inventory_System/pages/login.php";
    const userName="unguardable";
    const password="admin";

    const loginPageObj=new LoginPage(page);
    await loginPageObj.goTo(url);
    await expect(page).toHaveURL("http://49.249.29.4:8081/AppServer/Sales_And_Inventory_System/pages/login.php");
    await loginPageObj.validLogin(userName,password);
    await expect(page).toHaveURL("http://49.249.29.4:8081/AppServer/Sales_And_Inventory_System/pages/index.php");

    const adminDashboardObj=new AdminDashboard(page);
    await adminDashboardObj.clickInventoryLink();
    await expect(page).toHaveURL("http://49.249.29.4:8081/AppServer/Sales_And_Inventory_System/pages/inventory.php");

    const productCode="1100";
    const inventoryPageObj=new InventoryPage(page);
    await inventoryPageObj.inventoryViewButton(productCode);
    await expect(page).toHaveURL("http://49.249.29.4:8081/AppServer/Sales_And_Inventory_System/pages/inv_searchfrm.php?action=edit%20&%20id=1100");
    
    const quantity="4";
    const onHand="4";
    await inventoryPageObj.inventoryEdit(quantity,onHand);



})


