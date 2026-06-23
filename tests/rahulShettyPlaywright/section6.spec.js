import {test,expect} from "@playwright/test"
test("end to end",async({browser})=>{
    let context = await browser.newContext();
    let page = await context.newPage();
    let email='guptamegha1294@gmail.com'
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
//login
    await page.getByRole('textbox',{name:'email@example.com'}).fill(email);
    await page.getByRole('textbox',{name:'enter your passsword'}).fill("Megha@123");
    await page.getByRole('button',{name:'Login'}).click();
//verify with assertion
    await expect(page.locator("//a[@target='_blank']")).toContainText("Get Shortlisted by Recruiters");
//get all items & click on particular item
    const items=await page.locator(".card-body");
    const itemsCount=await items.count();
    const choosedItem="ZARA COAT 3"
    for(let i=0;i<itemsCount;i++){
        if(await items.nth(i).locator("b").textContent()===choosedItem){
             await items.nth(i).locator("text= Add To Cart").click();
             break;
        }
    }
//click on cart button
    await page.locator("//button[@routerlink='/dashboard/cart']").click();
//assertion- cart page
    await expect(page.locator("//h1[text()='My Cart']")).toHaveText("My Cart");
//assertion- selected item is added
    expect(await page.locator("//h3[text()='ZARA COAT 3']").textContent()).toMatch(choosedItem);
//click on checkout & fill details
    await page.getByRole('button',{name:'Checkout'}).click();
    await page.locator("//div[text()='CVV Code ']/following-sibling::input").fill("123");
    await page.locator("//div[text()='Name on Card ']/following-sibling::input").fill("Megha")
//assertion- check mail in shipping details
    await expect(page.locator("//label[@type='text']")).toHaveText(email);
//select country- dynamic dropdown
    await page.getByPlaceholder("Select Country").pressSequentially("ind");
    const dropdown=await page.locator("//section[@class='ta-results list-group ng-star-inserted']");
    await dropdown.waitFor();
    const dropdownCount=await dropdown.locator("button").count();
    for(let i=0;i<dropdownCount;i++){
        let country=await dropdown.locator("button").nth(i).textContent();
        if(country===" India"){
            await dropdown.locator("button").nth(i).click();
            break;
        }
    }
//click on place order button
    await page.getByText('Place Order ').click();
//assertion- check thankyou message
    expect(await page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ");
//get order id
    const orderId=await page.locator(".em-spacer-1 label").last().textContent();
    console.log(orderId);
//click on order button
    await page.locator("//button[@routerlink='/dashboard/myorders']").click();
//check for the orderId
    await page.locator("//table/tbody/tr/th").last();
    const allRow=await page.locator("//table/tbody/tr");
    const allRowCount=await page.locator("//table/tbody/tr").count();
    for(let i=0;i<allRowCount;i++){
        let rowOrderId=await allRow.nth(i).locator("th").textContent();
        if(orderId.includes(rowOrderId)){
            await allRow.nth(i).locator("button").first().click();
            break;
        }   
    }
    const orderIdDetailPage=await page.locator("//div[@class='col-text -main']").textContent();
    expect(orderId.includes(orderIdDetailPage)).toBeTruthy();

})