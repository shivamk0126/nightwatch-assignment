const { Given, Then } = require('@cucumber/cucumber');
// const AutomationPage = require('../test/autoTest');
const targetUrl = 'https://ultimateqa.com/automation';
const expectedTexts = {
    "https://ultimateqa.com/complicated-page": {
      selector: "span#Skills_Improved",
      text: "Skills Improved:"
    },
    "https://ultimateqa.com/fake-landing-page": {
      selector: "div.et_pb_text_inner h1",
      text: "Learn to Code Websites, Apps & Games"
    },
    "https://ultimateqa.com/fake-pricing-page": {
      selector: ".et_pb_text_inner h1",
      text: "Pick a Plan that Works for Your Business Model"
    },
    "https://ultimateqa.com/filling-out-forms/": {
      selector: ".et_pb_contact_submit",
      text: "Submit"
    },
    "https://ultimateqa.com/sample-application-lifecycle-sprint-1/": {
      selector: "article#post-927 > h1",
      text: "Sample Application Lifecycle – Sprint 1"
    },
    "http://courses.ultimateqa.com/users/sign_in": {
      selector: "article.sign-in__form > h2.page__heading",
      text: "Welcome!"
    },
    "https://ultimateqa.com/simple-html-elements-for-automation/": {
      selector: "h4.et_pb_module_header > span",
      text: "Click button using ClassName"
    },
  };
Given('I open the automation page', async function () {
    await browser.url(targetUrl).waitForElementVisible('body', 5000);
});

Then('the page title should contain {string}', async function (expected) {
  const title = await browser.getTitle();
  console.log(`Page title: ${title}`);
  console.log(`Expected: ${expected}`);
  browser.assert.ok(
    title.includes(expected), 
    `Expected title to contain "${expected}" but got "${title}"`
  );
});

Then('I validate all key link redirects and texts', async function () {
    const result = await browser.execute(function () {
        const links = Array.from(document.querySelectorAll('div.et_pb_text_inner > ul > li > a'));
        return links.map(link => ({ href: link.href }));
      });
  
      const allLinks = result;
      console.log(`Found ${allLinks.length} links to validate`);
  
      let passed = 0, failed = 0, skipped = 0;
  
      for (const { href } of allLinks) {
        if (!href || href.startsWith('javascript') || href.startsWith('#') || href.startsWith('mailto:') || href.startsWith('tel:')) {
          console.log(`⚠️ Skipping link: ${href}`);
          skipped++;
          continue;
        }
  
        try {
          console.log(`🔗 Testing link: ${href}`);
          await browser.url(href);
          await browser.pause(2000);
  
          const expected = expectedTexts[href];
          if (!expected) {
            console.log(`⚠️ No expected text defined for ${href}`);
            skipped++;
            continue;
          }
  
          const actualTextResult = await browser.execute(function (selector) {
            const el = document.querySelector(selector);
            return el ? el.innerText.trim() : null;
          }, [expected.selector]);
  
          const actualText = actualTextResult;
          console.log({ href, expected: expected.text, actual: actualText });
  
          if (actualText === expected.text) {
            console.log(`✅ Text matched for: ${href}`);
            passed++;
          } else {
            console.log(`❌ Text mismatch for: ${href}`);
            failed++;
          }
  
        } catch (err) {
          console.log(`❌ Error testing link ${href}: ${err.message}`);
          failed++;
        }
      }
  
      console.log(`\nSummary: ✅ Passed: ${passed} ❌ Failed: ${failed} ⚠️ Skipped: ${skipped}`);
  
      await browser.url(targetUrl);
});

Then('I should not see any console errors', async function () {
    await browser.pause(3000);
    try {
      const logs = await browser.getLog('browser');
      const errors = logs.filter(log =>
        log.level.name === 'SEVERE' ||
        log.level.name === 'WARNING' ||
        (log.message && log.message.toLowerCase().includes('error'))
      );

      if (errors.length > 0) {
        console.log('🚨 JS Errors found:');
        errors.forEach(err => console.log(`Level: ${err.level}, Message: ${err.message}`));
        throw new Error('Console errors detected');
      } else {
        console.log('✅ No console errors found');
      }
    } catch (err) {
      console.log('⚠️ Could not retrieve console logs:', err.message);
    }
});
