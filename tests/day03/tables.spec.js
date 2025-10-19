
import {test, expect} from "@playwright/test";

test.describe("Table Actions", () => {

    test.beforeEach(async({page})=>{
        await page.goto("https://practice.cydeo.com/");
        let table = await page.locator("//table[@id='ctl00_MainContent_orderGrid']");

    });



   test("Table Row Count", async ({ page }) => {
       let rows = await table.locator("//tr").all();
       expect(rows.length).toBe(5);
   });

   test("Table Cell All Content", async ({ page }) => {
       let cells = await table.locator("//td").all();
       
       let expectedTexts = ["Order ID", "Product Name", "Unit Price", "Quantity", "Total"];
       for (let i = 0; i < expectedTexts.length; i++) {
           expect(await cells.nth(i).textContent()).toBe(expectedTexts[i]);
       }
   });

   test("Table Header Count", async ({ page }) => {
       let headers = await table.locator("//th").all();

       expect(headers.length).toBe(6);
   });

   test("Get All Table Content and print excluding the first and last column", async ({ page }) => {
       let headers = await table.locator("//th").all();
       for (let i = 1; i < headers.length - 1; i++) {
           console.log(await headers.nth(i).textContent());
       }
   });



});

