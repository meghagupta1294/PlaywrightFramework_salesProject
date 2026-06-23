import {test,expect} from "@playwright/test";
test("login to rahul shetty academy",async({page})=>{

    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    await page.getByRole('textbox',{name:'email@example.com'}).fill("guptamegha1294@gmail.com");
    await page.getByRole('textbox',{name:'enter your passsword'}).fill("Megha@123");
    await page.getByRole('button',{name:'Login'}).click();
    //await page.waitForLoadState('networkidle');---- dicouraged by playwright flcky sometime
    await page.getByRole('heading',{name:'ADIDAS ORIGINAL'}).last().waitFor();
    const list=await page.locator("//div[@class='card-body']").allTextContents();
    console.log(list)

});