# 💰 FinCalc: Installment vs. Cash Purchase Optimizer

**FinCalc** is a financial decision-making tool designed to help users determine the most economical way to purchase a product in inflationary environments. By comparing the **Cash Price** against **Installment Options**, the application calculates the **Present Value (PV)** of future payments to reveal the true "Opportunity Cost."

## 🚀 Purpose
In today's economy, a higher total installment price can sometimes be more advantageous than a lower cash price due to the **Time Value of Money (TVM)**. This project aims to simplify this complex calculation, allowing users to make data-driven purchasing decisions.

## 🧠 How it Works
The application uses the **Present Value of an Ordinary Annuity** formula:

$$PV = PMT \times \left[ \frac{1 - (1 + r)^{-n}}{r} \right]$$

- It converts the **Annual Interest Rate** into a **Monthly Effective Rate** using compound interest logic.
- It discounts future installment payments to their "today's value."
- It provides a clear recommendation: **Cash** or **Installment**.

## ✨ Features
- **Smart Validation:** Prevents calculations with missing data.
- **Advanced Options:** Allows users to input annual interest and inflation rates.
- **Responsive UI:** Clean, modern design optimized for both desktop and mobile.
- **Real-time Feedback:** Instant visual cues (Green for profit, Red for loss).

## 🛠 Tech Stack
- **HTML5** (Semantic structure)
- **CSS3** (Custom Box Model & Flexbox/Grid)
- **JavaScript** (Financial algorithms & DOM manipulation)