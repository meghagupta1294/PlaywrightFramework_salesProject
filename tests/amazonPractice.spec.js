import {test, expect} from "@playwright/test"

test("Amazon practice", async({page})=>{
    await page.goto("https://www.amazon.in/");
    await page.getByPlaceholder("Search Amazon.in").fill("book");
    await page.waitForSelector("//div[@class='s-suggestion s-suggestion-ellipsis-direction']");
    await page.locator("//div[@class='s-suggestion s-suggestion-ellipsis-direction']").nth(2).click();
    await page.waitForTimeout(5000);
    //await page.locator("//div[@class='s-suggestion s-suggestion-ellipsis-direction']");

})