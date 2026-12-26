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

  let step = 'buka aplikasi';

  const get = async (selector) => {
    const el = await driver.$(selector);
    await el.waitForDisplayed({ timeout: 10000 });
    return el;
  };
  const tap = async (selector) => (await get(selector)).click();

  const hideKeyboard = async () => {
    if (await driver.isKeyboardShown()) await driver.hideKeyboard();
  };

  // scroll sampai elemen terlihat
  const scrollTo = (id) =>
    get(`android=new UiScrollable(new UiSelector().scrollable(true)).scrollIntoView(new UiSelector().description("${id}"))`);

  const fill = async (id, text) => {
    step = `isi ${id}`;
    await hideKeyboard();
    await (await scrollTo(id)).setValue(text);
  };

  const press = async (id) => {
    step = `tekan ${id}`;
    await hideKeyboard();
    const el = await scrollTo(id);
    await driver.pause(1000);
    await el.click();
  };

  try {
    await driver.terminateApp(APP_ID);
    await driver.execute('mobile: clearApp', { appId: APP_ID });
    await driver.activateApp(APP_ID);

    step = 'tambah produk';
    await tap('android=new UiSelector().text("Sauce Labs Backpack")');
    await press('Add To Cart button');
    await tap('~cart badge');
    await press('Proceed To Checkout button');

    step = 'login';
    await (await get('~Username input field')).setValue('bob@example.com');
    await (await get('~Password input field')).setValue('10203040');
    await press('Login button');

    await fill('Full Name* input field', 'Budi Tester');
    await fill('Address Line 1* input field', 'Jalan Contoh 1');
    await fill('City* input field', 'Bandung');
    await fill('Zip Code* input field', '40000');
    await fill('Country* input field', 'Indonesia');
    await press('To Payment button');

    await fill('Full Name* input field', 'Budi Tester');
    await fill('Card Number* input field', '4111111111111111');
    await fill('Expiration Date* input field', '0330');
    await fill('Security Code* input field', '123');
    await press('Review Order button');
    await press('Place Order button');

    step = 'cek pesanan berhasil';
    await get('android=new UiSelector().textContains("Checkout Complete")');
    await driver.saveScreenshot('./screenshots/TC07-auto.png');
    console.log('TC07: PASS');
  } catch (err) {
    await driver.saveScreenshot('./screenshots/TC07-fail.png');
    console.log(`TC07: FAIL di langkah "${step}" - ${err.message}`);
    process.exitCode = 1;
  } finally {
    await driver.deleteSession();
  }
}

main();