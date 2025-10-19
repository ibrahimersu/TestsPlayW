import {test} from "@playwright/test";


test.describe("Locator Object Methods",()=>{
    
    test.beforeEach(async({page})=>{
        await page.goto("https://practice.cydeo.com/");
    });

    test("InnerText()",async({page})=>{
// //span[@class='h1y']
    let innerTextLink = page.locator("//span[@class='h1y']");
    let innerText = await innerTextLink.innerText();
    console.log(innerText);

    });

    test("Fill()",async({page})=>{
// //span[@class='h1y']
    let innerTextLink = page.locator("//span[@class='h1y']");
    let innerText = await innerTextLink.innerText();
    console.log(innerText);

    });

    test("getAttribute()",async({page})=>{
        let getAttributes = page.locator("//a[@href='/abtest']");
        // let getLinkText = await getAttributes.innerTextLink();
        // console.log(getLinkText);


    });

});
