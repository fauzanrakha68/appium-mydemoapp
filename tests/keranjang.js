const { remote } = require('webdriverio');
const assert = require('node:assert');

const APP_ID = 'com.saucelabs.mydemoapp.rn';
const byText = (t) => `android=new UiSelector().textContains("${t}")`;

async function main() {
  const driver = await remote({
    hostname: '127.0.0.1',
    port: 4723,
    path: '/',
    logLevel: 'warn',
    capabilities: {
      platformName: 'Android',
      'appium:automationName': 'UiAutomator2',
      'appium:deviceName': 'emulator-5554',
      'appium:noReset': true,
    },
  });

  const get = async (selector) => {
    const el = await driver.$(selector);
    await el.waitForDisplayed({ timeout: 30000 });
    return el;
  };
  const tap = async (selector) => (await get(selector)).click();

  const scrollAndTap = async (locator) => {
    const el = await get(`android=new UiScrollable(new UiSelector().scrollable(true)).scrollIntoView(new UiSelector().${locator})`);
    await driver.pause(1000); 
    await el.click();
  };

  let step = 'TC04';
  try {
    await driver.terminateApp(APP_ID);
    await driver.execute('mobile: clearApp', { appId: APP_ID });
    await driver.activateApp(APP_ID);

    // TC04: tambah ke keranjang
    await tap(byText('Sauce Labs Backpack'));
    await scrollAndTap('description("Add To Cart button")');
    const badge = await get('~cart badge');
    const angka = await badge.$('android.widget.TextView');
    await angka.waitForExist({ timeout: 10000 });
    const jumlah = await angka.getText();
    assert.strictEqual(jumlah, '1');
    await driver.saveScreenshot('./screenshots/TC04-auto.png');
    console.log('TC04: PASS');

    // TC05: hapus dari keranjang
    step = 'TC05';
    await badge.click();
    await scrollAndTap('text("Remove Item")');
    await get(byText('cart is empty'));
    await driver.saveScreenshot('./screenshots/TC05-auto.png');
    console.log('TC05: PASS');
  } catch (err) {
    await driver.saveScreenshot(`./screenshots/${step}-fail.png`);
    console.log(`${step}: FAIL - ${err.message}`);
    process.exitCode = 1;
  } finally {
    await driver.deleteSession();
  }
}

main();