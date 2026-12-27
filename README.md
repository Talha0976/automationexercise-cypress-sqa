# AutomationExercise E2E Test Automation Framework

!\[Cypress](https://img.shields.io/badge/Cypress-E2E%20Testing-17202C?logo=cypress\&logoColor=white)
!\[JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?logo=javascript\&logoColor=black)
!\[Architecture](https://img.shields.io/badge/Pattern-Page%20Object%20Model-blue)
!\[Pass Rate](https://img.shields.io/badge/Pass%20Rate-98.2%25%20(55%2F56)-brightgreen)
!\[Reporter](https://img.shields.io/badge/Reporter-Mochawesome-orange)

An end-to-end automated testing framework built with **Cypress** and the **Page Object Model (POM)** design pattern for the [AutomationExercise](https://automationexercise.com) e-commerce web application. The suite validates critical user journeys including authentication, UI navigation, product search and filtering, cart and checkout flows, forms and subscriptions, and responsive viewports.

\---

## Key Features

* **Page Object Model (POM):** Decoupled page locators and reusable actions for maintainability and scalability.
* **Comprehensive Coverage:** 56 automated test cases organized across 6 modular spec files.
* **Automated HTML Reporting:** Rich execution reports with duration, pass/fail metrics, and failure traces powered by `cypress-mochawesome-reporter`.
* **Responsive Testing:** Validates layout integrity and usability across desktop, tablet, and mobile viewports.
* **Defect Tracking:** Includes a dedicated `Bug-Report.md` documenting identified issues and root causes.

\---

## Test Execution Summary

|Metric|Result|
|-|-|
|**Total Spec Files**|6|
|**Total Test Cases**|56|
|**Passed**|55|
|**Failed**|1|
|**Pass Rate**|**98.2%**|
|**Total Duration**|**6m 30.5s**|

### Module Breakdown

|Spec File|Module|Duration|Tests|Passed|Failed|
|-|-|:-:|:-:|:-:|:-:|
|`01-auth.cy.js`|Authentication \& Account Management|51s|10|10|0|
|`02-navigation-ui.cy.js`|Navigation \& UI Layout|58.7s|8|8|0|
|`03-products-search.cy.js`|Products, Search \& Filters|1m 33.6s|12|12|0|
|`04-cart-checkout.cy.js`|Cart \& Checkout Flow|2m 3.4s|12|12|0|
|`05-forms-reviews.cy.js`|Forms, Reviews \& Subscriptions|31.7s|8|7|1|
|`06-responsive-edge.cy.js`|Responsive Viewports \& Edge Cases|23.9s|6|6|0|

### Known Issue

* **`TC\_47` (`05-forms-reviews.cy.js`):** *Verify Subscription box works from `/view\_cart` footer* fails with `CypressError: Timed out retrying after 8000ms: cy.scrollTo() failed because this element is not scrollable: <window>`. Passing `{ ensureScrollable: false }` or targeting the scrollable container resolves this behavior.

\---

## Project Structure

```text
automationexercise-cypress-sqa/
├── cypress/
│   ├── docs/
│   │   └── Bug-Report.md
│   ├── downloads/
│   ├── e2e/
│   │   ├── 01-auth.cy.js
│   │   ├── 02-navigation-ui.cy.js
│   │   ├── 03-products-search.cy.js
│   │   ├── 04-cart-checkout.cy.js
│   │   ├── 05-forms-reviews.cy.js
│   │   └── 06-responsive-edge.cy.js
│   ├── fixtures/
│   │   └── testData.json
│   ├── pages/
│   │   ├── AuthPage.js
│   │   ├── CartCheckoutPage.js
│   │   └── ProductsPage.js
│   ├── reports/
│   ├── screenshots/
│   └── support/
│       ├── commands.js
│       └── e2e.js
├── cypress.config.js
├── package.json
└── README.md
```

\---

## Tech Stack

* **Framework:** Cypress
* **Language:** JavaScript (ES6+)
* **Design Pattern:** Page Object Model (POM)
* **Reporting:** Mochawesome (`cypress-mochawesome-reporter`)
* **Browsers:** Microsoft Edge, Google Chrome, Electron

\---

## Getting Started

### Prerequisites

* [Node.js](https://nodejs.org/) (v16 or higher recommended)
* npm

### Installation

```bash
git clone https://github.com/<YOUR-USERNAME>/automationexercise-cypress-sqa.git
cd automationexercise-cypress-sqa
npm install
```

### Running Tests

|Command|Description|
|-|-|
|`npx cypress open`|Launch the interactive Cypress Test Runner|
|`npx cypress run`|Run the full suite headlessly and generate the HTML report|
|`npx cypress run --spec "cypress/e2e/01-auth.cy.js"`|Run a specific module spec file|
|`npx cypress run --headed --browser edge`|Execute tests visibly in Microsoft Edge|
|`start cypress\\reports\\html\\index.html`|Open the generated Mochawesome HTML report (Windows)|

\---

## Documentation

Detailed defect documentation and reproduction steps are available in [`cypress/docs/Bug-Report.md`](cypress/docs/Bug-Report.md).

\---

## Author

**Talha Kashif**  
GitHub: [@<talha0967>](https://github.com/Talha0976/automationexercise-cypress-sqa.git>)https://github.com/Talha0976/automationexercise-cypress-sqa.git

