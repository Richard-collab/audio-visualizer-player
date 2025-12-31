from playwright.sync_api import sync_playwright

def verify_visualizer():
    with sync_playwright() as p:
        # Launch browser in headless mode
        browser = p.chromium.launch(headless=True)
        page = browser.new_page()

        # Navigate to the local server
        page.goto("http://localhost:5173")

        # Wait for the UI overlay to be visible (Header)
        page.wait_for_selector("text=Now Playing", timeout=10000)

        # Take a screenshot of the initial state
        page.screenshot(path="verification/initial_load.png")

        browser.close()

if __name__ == "__main__":
    verify_visualizer()
