import {test} from "@playwright/test";

test.describe("Web Authenticator",()=>{
    
    test.beforeEach(async({page})=>{
        await page.goto("https://practice.cydeo.com/");
    });

    test("Bypass auth by embedding credentials in URL",async({page})=>{
        
        // Handle Basic Auth pop-up
        await page.goto("https://admin:admin@practice.cydeo.com/"); // username: admin, password: admin
        // Not secure way to handle credentials in URL, better to use page.authenticate() method for real projects
        await page.waitForTimeout(2000);
    }); 

    test("Bypass auth by embedding credentials in base64 format",async({page})=>{
// Recomended approach
        let base64Credentials = Buffer.from("admin:admin").toString("base64");
        // await page.goto(`https://${base64Credentials}@practice.cydeo.com/`);
        await page.setExtraHTTPHeaders({'Authorization': `Basic ${base64Credentials}`});
        await page.goto("https://practice.cydeo.com/basic_auth");

        await page.waitForTimeout(2000);
    });

    

});
