import test from "@playwright/test"
import LoginPage from "../../pageObjects/LoginPage.js"

test("sales App Admin Login",async({page}) => {

    const url="http://49.249.29.4:8081/AppServer/Sales_And_Inventory_System/pages/login.php";
    const userName="unguardable";
    const password="admin";

    const loginPageObj=new LoginPage(page);

    await loginPageObj.goTo(url);

    await loginPageObj.validLogin(userName,password);


})