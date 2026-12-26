const { remote } = require('webdriverio');
const assert = require('node:assert');

const APP_ID = 'com.saucelabs.mydemoapp.rn';

async function main() {
  const driver = await remote({
    hostname: '127.0.0.1',
    port: 4723,
    path: '/',
    logLevel: 'warn', // supaya log tidak terlalu panjang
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
  const tap = async (id) => (await get(`~${id}`)).click();
  const type = async (id, text) => (await get(`~${id}`)).setValue(text);

  const openLogin = async () => {
    await driver.terminateApp(APP_ID);
    await driver.execute('mobile: clearApp', { appId: APP_ID });
    await driver.activateApp(APP_ID);
    await tap('open menu');
    await tap('menu item log in');
  };

  const run = async (id, steps) => {
    try {
      await openLogin();
      await steps();
      await driver.saveScreenshot(`./screenshots/${id}-auto.png`);
      console.log(`${id}: PASS`);
    } catch (err) {
      await driver.saveScreenshot(`./screenshots/${id}-fail.png`);
      console.log(`${id}: FAIL - ${err.message}`);
      process.exitCode = 1;
    }
  };

  try {
    await run('TC02', async () => {
      await type('Username input field', 'alice@example.com');
      await type('Password input field', '10203040');
      await tap('Login button');

      const box = await get('~generic-error-message');
      const text = await box.$('android.widget.TextView').getText();
      console.log('Pesan TC02:', text);
      assert.match(text, /locked out/i);
    });

    await run('TC03', async () => {
      await tap('Login button');
      await get('android=new UiSelector().text("Username is required")');
    });
  } finally {
    await driver.deleteSession();
  }
}

main();