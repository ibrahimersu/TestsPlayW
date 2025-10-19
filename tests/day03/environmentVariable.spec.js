import {test} from "@playwright/test";

test.describe("Web Authenticator",()=>{
    
    test.beforeEach(async({page})=>{
        await page.goto("https://practice.cydeo.com/");
    });

    test("Bypass auth by embedding credentials in base64 format",async({page})=>{

        // ~/Library/Application Support/Code/User/settings.json
        //  Where you put enviromenet varaible
        console.log(process.env.PRACTICE_USERNAME);
        console.log(process.env.PRACTICE_PASSWORD);

        let base64Credentials = Buffer.from(`${process.env.PRACTICE_USERNAME}:${process.env.PRACTICE_PASSWORD}`).toString("base64");
        // await page.goto(`https://${base64Credentials}@practice.cydeo.com/`);
        await page.setExtraHTTPHeaders({'Authorization': `Basic ${base64Credentials}`});
        await page.goto("https://practice.cydeo.com/basic_auth");

        await page.waitForTimeout(2000);


    });

    

});
