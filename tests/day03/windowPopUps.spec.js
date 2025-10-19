    import { test, expect } from "@playwright/test"; 
    test.describe('Window Popups', () => {
        let elements;
    test.beforeEach(async({page})=>{
        await page.goto("https://practice.cydeo.com/");
        page.locator("a[target='_blank']").click();

    });

    test("Window Popups practice",async({page})=>{
        await page.locator("//a[@href='/windows']").click();
        await page.waitForTimeout(2000);
        let popEventListener = page.waitForEvent("popup");
        await page.locator("//a[@href='/windows/new']").click();
        let newPage = await popEventListener;
        

        // await newPage.waitForLoadState("load");
        await newPage.waitForLoadState();
        console.log(newPage.url());
        console.log(newPage.title());
        await expect(newPage).toHaveTitle("New Window");
        await expect(page).toHaveTitle("Windows");
        await page.waitForTimeout(2000);

        // explicitly switching to the new page
        await newPage.bringToFront();
        await newPage.waitForTimeout(2000);
        await page.bringToFront();
        await page.waitForTimeout(2000);

        // closing the new page
        await newPage.close();
        await page.waitForTimeout(2000);
        
        // switching back to the original page
        await page.bringToFront();
        await page.waitForTimeout(2000);
        await expect(page).toHaveTitle("Windows");  

    });


    });
