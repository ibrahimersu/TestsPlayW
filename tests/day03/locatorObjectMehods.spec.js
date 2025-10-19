import {test} from "@playwright/test";


test.describe("Locator Object Methods",()=>{
    
    test.beforeEach(async({page})=>{
        await page.goto("https://practice.cydeo.com/");
    });



    test("CheckBox",async({page})=>{
        // <a href="/checkboxes">Checkboxes</a>
        // page.locator("text=Checkboxes").click();
        let checkboxLink = page.getByText("Checkboxes");
        await checkboxLink.click();

        // <span class="checktext">Checkbox 1</span>
        // Find the actual checkbox input and check it
        let checkbox1 = page.getByText("Checkbox 1");
        await checkbox1.check();
        await checkbox1.uncheck();
        await checkbox1.check();

        await page.waitForTimeout(2000);
    });


        test("Dropdowns",async({page})=>{
            // <a href="/dropdown">Dropdown</a>
            let dropdownLink = page.getByText("Dropdown");
            await dropdownLink.click();
            
//             <select id="dropdown">
//   <option value="" disabled="disabled" selected="selected">Please select an option</option>
//   <option value="1">Option 1</option>
//   <option value="2">Option 2</option>
// </select>
            let simpleDropdown = page.locator("#dropdown");
            await simpleDropdown.selectOption("1");
    });
});
