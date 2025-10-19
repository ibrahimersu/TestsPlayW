    
    import { test, expect } from "@playwright/test"; 
    test.describe('assertionMethods', () => {
    test.beforeEach(async({page})=>{
        await page.goto("https://practice.cydeo.com/");
        await expect(page).toHaveTitle("Practice");
        await page.title();


    });



    test("CheckBox Assertion",async({page})=>{
        // <a href="/checkboxes">Checkboxes</a>
        // page.locator("text=Checkboxes").click();
        let checkboxLink = page.getByText("Checkboxes");
        await checkboxLink.click();

        // <span class="checktext">Checkbox 1</span>
        // Find the actual checkbox input and check it
        let checkbox1 = page.getByText("Checkbox");
        await checkbox1.check();
        await checkbox1.uncheck();
        await checkbox1.check();

        await page.waitForTimeout(2000);
        expect(checkbox1).toBeChecked();
        expect( await checkbox1.isChecked()).toBeTruthy();

        expect(checkbox1).not.toBeChecked();

        expect(checkboxLink).toBeVisible();
        expect(checkboxLink).toHaveText("Checkboxes");
        


    });


        test("PageTitle Assertion",async({page})=>{
        // <a href="/checkboxes">Checkboxes</a>
        // page.locator("text=Checkboxes").click();
        let pageTitles = page.getByText("Checkboxes");
        await pageTitles.click();

        await expect(page).toHaveTitle("Checkboxes");
        await expect(page).not.toHaveTitle("Practice");
        await expect(page).toHaveText("Checkboxes");
    });

    });
