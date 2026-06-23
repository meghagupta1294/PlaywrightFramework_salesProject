import {test,expect} from "@playwright/test"
test("todo app test",async({page})=>{


})

test("test1",async({page})=>{
    await page.goto("https://freelance-learn-automation.vercel.app/");
    await expect(page).toHaveTitle("Learn Automation Courses");
    await page.locator("//div[@class='course-card row']").last();
    const courseCount=await page.locator("//div[@class='course-card row']").count();
    console.log(courseCount);
    expect(courseCount).toBeGreaterThan(0);
    const footerCount=await page.locator("//div[@class='social-btns']/a").count();
    console.log(footerCount);
    expect(footerCount).toBeGreaterThan(0);

})

test("test2",async({page})=>{
    await page.goto("https://freelance-learn-automation.vercel.app/");
    await page.getByRole("img",{name:"menu"}).click();
    await page.getByRole("button",{name:"Log in"}).click();
    await expect(page).toHaveURL("https://freelance-learn-automation.vercel.app/login")
    await page.getByPlaceholder("Enter Email").fill("admin@email.com");
    await page.getByPlaceholder("Enter Password").fill("admin@123");
    await page.getByRole("button",{name:"Sign in"}).click();
    await expect(page).toHaveTitle("Learn Automation Courses");
    await page.getByRole("img",{name:"menu"}).click();
    await page.getByRole("button",{name:"Sign out"}).click();
    await expect(page.locator(".header")).toHaveText("Sign In");
})

test("test3",async({page})=>{
    await page.goto("https://freelance-learn-automation.vercel.app/login");
    await expect(page.getByRole("link",{name:"New user? Signup"})).toBeEnabled();
    await page.getByRole("link",{name:"New user? Signup"}).click();
    await page.getByPlaceholder("Name").fill("Megha");
    await page.getByPlaceholder("Email").fill("megha12345@gmail.com");
    await page.getByPlaceholder("Password").fill("123456789");
    await page.locator("//label[@class='interest' and text()='Playwright']").check();
    await expect(page.locator("//label[@class='interest' and text()='Playwright']")).toBeChecked();
    await page.locator("//label[@class='interest' and text()='JavaScript']").check();
    await expect(page.locator("//label[@class='interest' and text()='JavaScript']")).toBeChecked();
    await page.locator("//input[@value='Female']").click();
    await page.locator("//select[@name='state']").selectOption({value:'Haryana'});
    await page.locator("//select[@name='hobbies']").selectOption({value:"Playing"},{value:"Reading"})
    await page.getByRole("button",{name:'Sign up'}).click();
    await expect(page.locator("//div[text()='Signup successfully, Please login!']")).toContainText("success");

})

test("test4 @EndToEnd",async({page})=>{
    page.on("dialog",async(dialog)=>{
        await dialog.accept();
    })
    await page.goto("https://freelance-learn-automation.vercel.app/login");
    await page.getByPlaceholder("Enter Email").fill("admin@email.com");
    await page.getByPlaceholder("Enter Password").fill("admin@123");
    await page.getByRole("button",{name:"Sign in"}).click();
//toContainText() is case-sensitive in Playwright.If dynamic or case variations 
//are possible, I prefer regex-based assertions with the i flag for stability.”
    await expect(page.locator(".welcomeMessage")).toContainText(/welcome Admin Manager/i);
    await page.locator("//span[text()='Manage']").hover();
    await page.getByRole("img",{name:'manage course'}).click();
    await page.getByRole("button",{name:"Add New Course "}).click();
    await page.locator("#thumbnail").setInputFiles("C:/Users/sgarg/Downloads/Samsung_Wallpaper_01_950.jpg");
    const courseName="dummy11 course"
    await page.locator("#name").fill(courseName);
    await page.locator("#description").fill("playwright + AI course");
    await page.locator("#instructorNameId").fill("Aakash");
    await page.locator("#price").fill("11000");
    await page.locator("//input[@name='startDate']").click()
    await page.getByRole("option",{name:"Choose Friday, June 5th, 2026"}).click();
    await page.locator("//input[@name='endDate']").click();
   // for(let i=0; ;i++){
   while(true){
        const endDate=await page.locator(".react-datepicker__current-month").textContent();
        if(endDate==="January 2027"){
            await page.getByRole("option",{name:'Choose Tuesday, January 5th, 2027'}).click();
            break;
        }
        else
            await page.getByRole("button",{name:'Next Month'}).click();
        
    }
    await expect(page.locator("#isPermanent")).not.toBeChecked();
    await page.getByAltText("select category").click();
    await page.getByRole("button",{name:'JavaScript'}).click();;
    await page.getByRole("button",{name:'Save'}).click();
    await page.waitForTimeout(3000);
    const coursesAfterAdd=await page.locator("//table/tbody/tr/td[2]").allTextContents();
    for(let course of coursesAfterAdd){
        if(course===courseName){
            console.log("course is added successfully");
        }
    }
    await page.locator("//table/tbody/tr[1]/td[12]").click();
    await page.waitForTimeout(3000);
    const coursesAfterDelete=await page.locator("//table/tbody/tr/td[2]").allTextContents();
    for(let course of coursesAfterDelete){
        if(course===courseName){
            console.log("not deleted");

        }
     }
     console.log("deleted");
    await page.getByAltText("menu").click();
    await page.getByRole("button",{name:'Sign out'}).click();



})

