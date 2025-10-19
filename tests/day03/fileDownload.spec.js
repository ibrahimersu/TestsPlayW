    import { test, expect } from "@playwright/test"; 
    import path from "path";
    import fs from "fs";

    test.describe('File download', () => {
    test.beforeEach(async({page})=>{
        await page.goto("https://practice.cydeo.com/");

    });

    test("File Download practice",async({page})=>{
        await page.locator("//a[@href='/download']").click();

        let downloadListener = page.waitForEvent("download");

        await page.locator("//a[@href='download/some-file.txt']").click();

        let downloadedFile = await downloadListener;
        let downloadPath = path.join(__dirname,"./downloads", await downloadedFile.suggestedFilename());
        await downloadedFile.saveAs(downloadPath);
        console.log("downloadPath = " + downloadPath);
        await page.waitForTimeout(2000);
        // expect(fs.existsSync(downloadPath)).toBeTruthy();

    });

        test("File Upload practice",async({page})=>{
         // <a href="/upload">File Upload</a>
        await page.locator("//a[@href='/upload']").click();
        // <input id="file-upload" type="file" name="file">
        let uploadPath = path.join(__dirname,"./uploads", "uploadedFile.txt");

        await page.setInputFiles("//input[@type='file']",uploadPath);

        // <input class="button" id="file-submit" type="submit" value="Upload">
        await page.locator("//input[@id='file-submit']").click();
        await page.waitForTimeout(2000);

        await expect(page.locator("//h3[text()='File Uploaded!']")).toBeVisible();

    });



    });
