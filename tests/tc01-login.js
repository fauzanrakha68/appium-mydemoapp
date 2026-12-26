const { remote } = require('webdriverio');

const APP_ID = 'com.saucelabs.mydemoapp.rn';

async function main() {
  const driver = await remote({
    hostname: '127.0.0.1',
    port: 4723,
    path: '/',
    logLevel: 'error',
    capabilities: {
      platformName: 'Android',
      'appium:automationName': 'UiAutomator2',
      'appium:deviceName': 'emulator-5554',
      'appium:noReset': true,
    },
  });

  const tap = async (id) => {
    const el = await driver.$(`~${id}`);
    await el.waitForDisplayed({ timeout: 30000 });
    await el.click();
  };

  const type = async (id, text) => {
    const el = await driver.$(`~${id}`);
    await el.waitForDisplayed({ timeout: 10000 });
    await el.setValue(text);
  };

  try {
    // mulai ulang aplikasi supaya kondisi awalnya sama
    await driver.terminateApp(APP_ID);
    await driver.activateApp(APP_ID);

    await tap('open menu');
    await tap('menu item log in');
    await type('Username input field', 'bob@example.com');
    await type('Password input field', '10203040');
    await tap('Login button');

    // berhasil jika tombol Login hilang dari layar
    const loginButton = await driver.$('~Login button');
    await loginButton.waitForDisplayed({ reverse: true, timeout: 10000 });

    await driver.saveScreenshot('./screenshots/TC01-auto.png');
    console.log('TC01: PASS');
  } catch (err) {
    console.log('TC01: FAIL -', err.message);
    process.exitCode = 1;
  } finally {
    await driver.deleteSession();
  }
}

main();