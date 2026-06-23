import test from "@playwright/test"
test("table",async({page})=>{
    await page.goto("https://www.worldometers.info/world-population/india-population/");
    const data=await page.locator("//div[@class='prose max-w-none prose-table:text-sm/5 md:prose-table:text-base/6 text-sm/5 md:text-base/6 prose-headings:font-medium prose-headings:mt-10 prose-h1:text-4xl prose-h1:font-medium prose-h1:mb-8 prose-h2:text-3xl prose-h3:text-2xl prose-h4:text-xl prose-tr:border-0 prose-thead:border-0 prose-img:mb-0 prose-a:font-inherit prose-li:my-0.5 prose-h2:mb-1 mt-12!' and contains(.,'Main Cities by Population in India')]//table/tbody/tr/td[position()>=2]")
    const count= await data.count();
    for(let i=0;i<count;i+=2){
        const city = await data.nth(i).textContent();
        const population = await data.nth(i + 1).textContent();

        console.log(`${city} ${population}`);
    }
})