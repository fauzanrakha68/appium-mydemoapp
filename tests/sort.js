const { remote } = require('webdriverio');

const APP_ID = 'com.saucelabs.mydemoapp.rn';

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

  const tap = async (selector) => {
    const el = await driver.$(selector);
    await el.waitForDisplayed({ timeout: 10000 });
    await el.click();
  };

  // ambil semua harga yang terlihat di layar
  const getPrices = async () => {
    const els = await driver.$$('android=new UiSelector().textStartsWith("$")');
    const prices = [];
    for (const el of els) {
      prices.push(Number((await el.getText()).replace('$', '')));
    }
    return prices;
  };

  let prices = [];
  try {
    await driver.terminateApp(APP_ID);
    await driver.activateApp(APP_ID);

    await tap('~sort button');
    await tap('android=new UiSelector().text("Price - Ascending")');

    await driver.waitUntil(async () => {
      prices = await getPrices();
      return prices.length > 1 && prices.every((p, i) => i === 0 || prices[i - 1] <= p);
    }, { timeout: 10000, timeoutMsg: 'harga tidak berurutan naik' });

    await driver.saveScreenshot('./screenshots/TC06-auto.png');
    console.log('Harga:', prices.join(', '));
    console.log('TC06: PASS');
  } catch (err) {
    console.log('Harga:', prices.join(', '));
    console.log('TC06: FAIL -', err.message);
    process.exitCode = 1;
  } finally {
    await driver.deleteSession();
  }
}

main();