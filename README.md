# Week 3 – Hard Coded Secret (Insecure Example)

This project demonstrates the **first** method of handling secrets: directly hard-coding sensitive values inside the application code. This is an intentionally insecure example.

## Overview

In `app.js`, the API key is written in plaintext:

```javascript
const API_KEY = "12345-abcde-HARDCODED-SECRET";
This is a bad practice because:

Anyone who downloads or views this repository can see the secret.

The secret becomes permanently stored in Git history.

It can easily leak to GitHub or be reused by attackers.

It does not follow any secrets management best practices.

How to Run
bash
Copy code
node app.js
Visit:

cpp
Copy code
http://127.0.0.1:3000/
You will see the API key printed directly in the application output—showing exactly why hard-coded secrets are unsafe.

Security Reflection
Hard-coded secrets violate multiple principles from the HashiCorp 5 best practices:

No central secrets management

No access control

No auditing

No encryption

No rotation or dynamic secrets

This method is used here only for demonstration of an insecure pattern.