import asyncio
from playwright.async_api import async_playwright

async def run():
    async with async_playwright() as p:
        browser = await p.chromium.launch()
        page = await browser.new_page()
        
        # Listen for console logs
        page.on("console", lambda msg: print(f"Console: {msg.text}"))
        page.on("pageerror", lambda err: print(f"Page Error: {err}"))
        
        try:
            await page.goto("http://localhost:5173", timeout=60000)
            
            # Wait for root
            await page.wait_for_selector("#root", timeout=10000)
            print("Root found")
            
            await page.wait_for_selector("canvas", timeout=30000)
            print("Canvas found")
            
            # Check for title
            await page.wait_for_selector(".title", timeout=30000)
            print("Title found")
            
            # Take screenshot
            await page.screenshot(path="solar_system_home.png")
            print("Screenshot saved to solar_system_home.png")
        except Exception as e:
            print(f"Error: {e}")
            await page.screenshot(path="error_state.png")
        finally:
            await browser.close()

if __name__ == "__main__":
    asyncio.run(run())
