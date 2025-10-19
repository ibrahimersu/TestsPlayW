import {test, expect} from "@playwright/test";

test.describe("Mouse Actions", () => {

    test.beforeEach(async({page})=>{
        await page.goto("https://practice.cydeo.com/");
    });


    test("Left Click", async ({ page }) => {
        // <a href="/abtest">A/B Testing</a>
        let element = await page.locator("a[href='/abtest']");
        await element.click({ button: "left" });
        // Add assertions here
    });

    test("Right Click", async ({ page }) => {
        let element = await page.locator("a[href='/abtest']");
        await element.click({ button: "right" });
        // Add assertions here
    });

    test("Double Click", async ({ page }) => {
        let element = await page.locator("a[href='/abtest']");
        await element.dblclick();
        // Add assertions here
    });

    test("Hover", async ({ page }) => {
        // <a href="/hovers">Hovers</a>
        let element = await page.locator("a[href='/hovers']");
        await element.click();

        // <img src="/img/avatar-blank.jpg" alt="User Avatar" class="figure-img img-fluid rounded">
        let img1 = page.locator("(//img[@alt='User Avatar'])[1]");
        let img2 = page.locator("(//img[@alt='User Avatar'])[2]");
        let img3 = page.locator("(//img[@alt='User Avatar'])[3]");
        await img1.hover();
        await expect(page.locator("text=View profile")).toBeVisible();

        await img2.hover();
        await expect(page.locator("text=View profile").nth(1)).toBeVisible();

        await img3.hover();
        await expect(page.locator("text=View profile").nth(2)).toBeVisible();
        // Add assertions here


    });

    test("Hover alternative", async ({ page }) => {
        // <a href="/hovers">Hovers</a>
        let element = await page.locator("a[href='/hovers']");
        await element.click();

        // <img src="/img/avatar-blank.jpg" alt="User Avatar" class="figure-img img-fluid rounded">
        let imgall = page.locator("(//img[@alt='User Avatar'])").all();

        for (let img of imgall) {
            await img.hover();
            await expect(page.locator("text=View profile")).toBeVisible();
        }

    });

    test("Mouse scroll", async ({ page }) => {
        // Scroll down
        await page.mouse.wheel(0, 1000);
        // takes x and y coordinates

        // Scroll up
        await page.mouse.wheel(0, -1000);
        // takes x and y coordinates
        // Add assertions here
    });

    test("Auto scroll", async ({ page }) => {
        let element = await page.locator("a[href='/drag_and_drop']");
        // explicitly scroll the element into view if needed
        await element.scrollIntoViewIfNeeded();
        // otherwise, you can use element.click() directly
        await element.click();
        // Add assertions here
    });



    test("Drag and Drop", async ({ page }) => {
        let element = await page.locator("a[href='/drag_and_drop']");
        await element.click();
        // <div id="column-a" class="column"> --- source
        // <div id="column-b" class="column"> --- target
        // Method 1: Using dragAndDrop() method
        let source = await page.locator("#column-a");
        let target = await page.locator("#column-b");
        await source.dragTo(target);

        // Method 2
        page.dragAndDrop("#column-a", "#column-b");

        // Add assertions here
    }); 


});
