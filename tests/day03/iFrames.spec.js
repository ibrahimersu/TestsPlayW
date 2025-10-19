import {test} from "@playwright/test";


test.describe("iFrames",()=>{
    
    test.beforeEach(async({page})=>{
        await page.goto("https://practice.cydeo.com/frames");
    });

    test("Nested iFrame",async({page})=>{
        // <a href="/nested_frames">Nested Frames</a>
        await page.locator("a[href='/nested_frames']").click();
        // Switch to the frame by its name or ID
        const frame = page.frame({ name: 'frame-top' });
        // Now you can interact with elements inside the frame
        const childFrame = frame.frame({ name: 'frame-middle' });
        const content = await childFrame.locator('#content').innerText();
        console.log(content); // Should print "MIDDLE"
        await page.waitForTimeout(2000);

    });


        test("iFrame",async({page})=>{
      // <a href="/iframe">iFrame</a>
        await page.locator("a[href='/iframe']").click();    
        // Switch to the frame by its name or ID
        // <iframe id="mce_0_ifr" frameborder="0" allowtransparency="true" title="Rich Text Area" class="tox-edit-area__iframe"></iframe>
        let frame = page.frameLocator('#mce_0_ifr');

        // Now you can interact with elements inside the frame
        // <body id="tinymce" class="mce-content-body " data-id="mce_0" aria-label="Rich Text Area. Press ALT-0 for help." contenteditable="true" spellcheck="false"><p>Your content goes here.asasadada</p></body>
        let textArea = await frame.locator('#tinymce');
        // await textArea.fill("Ctrl+A + Backspace");
        await textArea.clear();
        await textArea.fill("Hello, Worldz!");
        await page.waitForTimeout(2000);

    });



});
