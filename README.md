# Toolshop API Automation Framework

End-to-end REST API test automation framework built with **Playwright** and **TypeScript** for the [Practice Software Testing (Toolshop) API](https://practicesoftwaretesting.com).

## Tech Stack
* **Test Runner:** Playwright Test (`APIRequestContext`)
* **Language:** TypeScript
* **CI/CD:** GitHub Actions

## Getting Started

1. **Clone the repository:**
   ```bash
   git clone https://github.com/ksujankumar/toolshop-api-automation.git
   cd toolshop-api-automation
   ```

2. **Install dependencies:**
   ```bash
   npm ci
   ```

3. **Configure environment variables:**
   Create a `.env` file in the root directory (see `.env.example`):
   ```env
   API_BASE_URL=https://api.practicesoftwaretesting.com
   ```

4. **Run the tests:**
   ```bash
   npx playwright test
   ```
