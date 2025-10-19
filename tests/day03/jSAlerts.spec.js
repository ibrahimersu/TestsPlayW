import {test} from "@playwright/test";


test.describe("Locator Object Methods",()=>{
    
    test.beforeEach(async({page})=>{
        await page.goto("https://practice.cydeo.com/javascript_alerts");
    });



    test("Regular Alerts",async({page})=>{

        // Handle JS Alerts
        // page on dialog is used to handle alerts, confirms, prompts
        // if alert only has OK button, use dialog.accept() or leave it empty
        page.on('dialog', async dialog => {
            console.log(`Dialog message: ${dialog.message()}`);
            await dialog.accept('You are awesome!');
        });


// <button class="btn btn-primary" onclick="jsAlert()">Click for JS Alert</button>
        let jsAlertButton = page.getByText("Click for JS Alert");
        await jsAlertButton.click();
        await page.waitForTimeout(2000);

        });


        test("Confirm Alerts",async({page})=>{
// <button class="btn btn-primary" onclick="jsConfirm()">Click for JS Confirm</button>
            let jsConfirmButton = page.getByText("Click for JS Confirm");
            await jsConfirmButton.click();
            
            page.on('dialog', async dialog => {
                console.log(`Dialog message: ${dialog.message()}`);
                await dialog.dismiss();
            });

});

        test("JS Alerts",async({page})=>{
            page.on('dialog', async dialog => {
                console.log(`Dialog message: ${dialog.message()}`);
                await dialog.accept('You are awesome!');
            });

// <button class="btn btn-primary" onclick="jsPrompt()">Click for JS Prompt</button>
            let jsPromptButton = page.getByText("Click for JS Prompt");
            await jsPromptButton.click();
            

});

});