import {test} from '@playwright/test';

test("Cydeo navigation test @Cydeo1",async({page})=>{
    await page.goto("https://practice.cydeo.com/");
    await page.waitForTimeout(3000);
});

test("Cydeo get URL test @Cydeo2",async({page})=>{
    await page.goto("https://practice.cydeo.com/");
    let currentUrl = page.url();
    console.log("Current URL is: "+currentUrl);
    let currentTitle = page.title();
    console.log("Current title is: "+currentTitle);
    await page.waitForTimeout(3000);
}); 

test("Cydeo set window size test @Cydeo3",async({page})=>{
    await page.goto("https://practice.cydeo.com/");
    let currentSize = page.viewportSize();
    console.log("Current size is: "+currentSize);
    await page.setViewportSize({width:1200,height:800});
    await page.waitForTimeout(3000);
    await page.setViewportSize({width:600,height:800});
    await page.waitForTimeout(3000);

});