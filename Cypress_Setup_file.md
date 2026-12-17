## **Cypress Installation and Initial Setup – Step-by-Step Guide**

### **1. Verify System Requirements**

- Check the installed Node.js version.
- Open Command Prompt or VS Code terminal.
- Execute the following command:

```
node --version
```

### **2. Create a Cypress Project**

- Create a new project folder on your computer/laptop.
- Name the folder `Cypress_Project`.

### **3. Open the Project in VS Code**

- Launch Visual Studio Code.
- Open the newly created Cypress project folder.

### **4. Open the Terminal**

- Open the terminal in VS Code.
- Shortcut: \`Ctrl + \`\`

### **5. Change the Terminal (If Required)**

\- If you face any issues while executing commands, change the terminal profile to **Command Prompt (CMD)**.

### **6. Install Cypress**

- Open the official Cypress installation documentation:

  [https://docs.cypress.io/app/get-started/install-cypress#Install-Cypress-manually](https://docs.cypress.io/app/get-started/install-cypress?utm_source=chatgpt.com#Install-Cypress-manually)
- Execute the following command in the terminal:

```
npm install cypress --save-dev
```

### **7. Launch Cypress for the First Time**

\- Execute the following command:

```
npx cypress open
```

### **8. Configure Cypress**

1. Select **End-to-End Testing**.
2. Click the **Continue** button.
3. Select your preferred browser.
4. Click **Start E2E Testing**.

### **9. Add Sample Test Cases**

1. Click on the **Examples** option.
2. Add the sample test cases.
3. Navigate to the following folder:

```
cypress
 └── e2e
      └── getting_started
           └── todo.cy.js
```

### **10. Execute the Test Cases**

- Select and run `todo.cy.js`.
- Observe the test execution in the Cypress Test Runner.
- Verify the execution results.

### **11. Validate Test Execution Results**

-

  Passed

  &#x20;Verify that all test cases are executed successfully.


-

  Failed

  &#x20;Verify the failure details, error messages, and screenshots (if available).



**Expected Result:** Cypress should be installed and configured successfully, and sample End-to-End test cases should execute with visible Pass/Fail results.
