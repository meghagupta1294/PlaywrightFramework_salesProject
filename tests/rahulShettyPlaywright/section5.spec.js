import {test,expect} from "@playwright/test";
test("learn",async({page})=>{
    await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
    //handle static dropdown
    await page.locator("#dropdown-class-example").selectOption("Option2");

    //radio button with assertion
    await page.locator("//input[@value='radio1']").click();
    await expect(page.locator("//input[@value='radio1']")).toBeChecked();

    //checkbox with assertion
    await page.locator("#checkBoxOption2").check();
    await expect(page.locator("#checkBoxOption2").isChecked()).toBeTruthy();



    await page.pause();

})