    import { test, expect } from "@playwright/test"; 
    test.describe('Array of Webelements', () => {
        let elements;
    test.beforeEach(async({page})=>{
        await page.goto("https://practice.cydeo.com/");
        await expect(page).toHaveTitle("Practice");
        await page.title();
        elements = page.locator("input[type='checkbox']").all();

    });

    test("Array of Elements Assertion",async({page})=>{
        // .all() allows us to get all elements and return as an array
        await expect(elements.length).toBe(50);
        await expect(elements).toHaveCount(50);
        // Check the first and third checkbox, leave the second one unchecked
        await expect(elements.nth(0)).toBeChecked();
        await expect(elements.nth(1)).not.toBeChecked();
        await expect(elements.nth(2)).toBeChecked();
    });

    test("Array of Elements count Assertion of visible and clickable",async({page})=>{


        for(let e of elements){
            await expect(e).toBeVisible();
            await expect(e).toBeEditable();
            expect(e.isVisible()).toBeTruthy();
            expect(e.isEnabled()).toBeTruthy();

        }

    });

        test("Array of Elements count Assertion if elements have href attribute",async({page})=>{

        for(let e of elements){
            await expect(e).toHaveAttribute("href");
            await expect(e).toHaveAttribute("href","checkbox");
        }   


    });

    });
