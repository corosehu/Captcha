const { connect } = require('puppeteer-real-browser');

// ==========================================
// CONFIGURATION
// ==========================================
// You can easily replace this with your actual target domain later
const TARGET_URL = 'https://bot.sannysoft.com';

// ==========================================
// HELPER FUNCTIONS
// ==========================================
/**
 * A non-blocking human-mimicry delay function using Promises.
 * Since page.waitForTimeout is deprecated, this is the modern way to wait.
 * @param {number} ms - Milliseconds to wait
 */
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

// ==========================================
// MAIN AUTOMATION SCRIPT
// ==========================================
(async () => {
    let browser;
    let page;
    try {
        console.log('🚀 Initializing puppeteer-real-browser...');

        // Connect to puppeteer-real-browser with anti-fingerprinting & headless setup
        const response = await connect({
            headless: 'new',
            args: [
                '--no-sandbox',
                '--disable-setuid-sandbox',
                '--disable-blink-features=AutomationControlled',
                '--disable-web-security',
                '--disable-features=IsolateOrigins,site-per-process'
            ],
            customConfig: {}, // Apply any extra puppeteer-real-browser configs here
            turnstile: true, // Auto-handle Turnstile captchas if encountered
            disableXvfb: false // Important for Ubuntu VPS headless environment
        });

        browser = response.browser;
        page = response.page;

        console.log(`🌐 Navigating to ${TARGET_URL}...`);
        await page.goto(TARGET_URL, {
            waitUntil: 'networkidle2',
            timeout: 60000
        });

        console.log('⏳ Waiting for 8-10 seconds to mimic human behavior and allow complex JS to render...');
        // Wait for a random time between 8 and 10 seconds
        const waitTime = Math.floor(Math.random() * (10000 - 8000 + 1)) + 8000;
        await delay(waitTime);

        // Optional: Element-based waiting mechanism
        // Uncomment the lines below to wait for a specific element to load
        /*
        console.log('⏳ Waiting for specific element to load...');
        await page.waitForSelector('.target-element', { timeout: 15000 });
        */

        console.log('📸 Taking full-page debugging screenshot...');
        await page.screenshot({
            path: 'vps_bypass_check.png',
            fullPage: true
        });

        console.log('✅ Success! Screenshot saved as vps_bypass_check.png');

    } catch (error) {
        console.error('❌ Error occurred during automation execution:');
        console.error(error);
    } finally {
        if (browser) {
            console.log('🧹 Closing browser...');
            await browser.close();
        }
    }
})();
