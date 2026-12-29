# Selenium Explicit Wait and Polling Simulator

**[Try the live demo →](https://onchainalpha.github.io/selenium-explicit-wait/)** · [All demos](https://onchainalpha.github.io/onchain-bureau-demos/)

A disabled workshop button becomes available after a delay. Move the timing controls to see when a test first detects it.

![A button becomes available at 1,200 milliseconds, between simulated polls at 1,000 and 1,500 milliseconds](preview.png)

## Try it in your browser

1. The default condition becomes true at 1,200 ms. With checks every 500 ms, the first successful poll lands at 1,500 ms.
2. Select **Timeout case**. The last check is at 1,000 ms and the condition still fails.
3. Reset, then reduce the poll interval to 100 ms. Now the test detects the change exactly at 1,200 ms.

The chart uses an ideal clock. It polls at time zero and then at whole intervals up to and including the deadline. The **Start fixture** button independently replays the delay using a local timer. Editing settings resets that button.

Actual WebDriver command times and scheduling can shift the final poll. This model makes no checks after the deadline. This independent Wirebrain simulation runs offline in JavaScript. It has no official affiliation with Selenium.

## Selenium Python example

With `driver` on a fresh local `index.html` using the default values, start the example timer and wait until the second button is visible and enabled.

```python
from selenium.webdriver.common.by import By
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC

driver.find_element(By.ID, "start").click()
button = WebDriverWait(driver, timeout=3, poll_frequency=0.5).until(
    EC.element_to_be_clickable((By.ID, "readyButton"))
)
assert button.is_enabled()
```

See [the Selenium documentation](https://www.selenium.dev/documentation/webdriver/waits/) for the corresponding API and concepts. The demo displays the behavior locally and never executes Python or connects to a remote browser.

## Use the JavaScript

[Read the implementation](model.js) · [See the tests](model.test.cjs)

```js
const { pollTimeline } = require("./model.js");
const report = pollTimeline(1200, 3000, 500);
console.log(report.detected, report.checks.length); // 1500 4
```

[Download the demo](https://github.com/OnchainAlpha/selenium-explicit-wait/archive/refs/heads/main.zip), extract the ZIP and open `index.html`. Run `node --test model.test.cjs` with Node.js 22. The JavaScript example needs no package installation.

## More from Wirebrain

**Want the rest of the code?** Join [Web3 BD Hub](https://t.me/web3bdhub) by referral or email [info@onchainbureau.com](mailto:info@onchainbureau.com?subject=GitHub%20%2F%20selenium-explicit-wait) to request access. Mention `selenium-explicit-wait` and what you’re building.

[Explore Wirebrain](https://wirebrain.onchainbureau.com/) · [Onchain Bureau](https://onchainbureau.com/) · [All Onchain Bureau and Wirebrain projects](https://github.com/OnchainAlpha/onchain-bureau-demos)
