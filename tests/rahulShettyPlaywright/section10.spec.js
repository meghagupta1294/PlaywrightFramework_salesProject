import {test,expect} from "@playwright/test"
test("popup validation",async({page})=>{
    await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
    //await page.goto("https://www.google.com/");
    // await page.goBack();
    // await page.goForward();

//element displayed hide or visible
    await expect(page.locator("#displayed-text")).toBeVisible();
    await page.locator("#hide-textbox").click();
    await expect(page.locator("#displayed-text")).toBeHidden();

//handle dialog
    await page.pause();
    page.on("dialog",async(dialog)=>{
        await dialog.accept();
    })
    await page.locator("#alertbtn").click();

//mouse hover
    await page.locator("#mousehover").hover();

//handle frame
    const framePage=page.frameLocator("#courses-iframe");
    




})