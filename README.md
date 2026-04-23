🌟 Stellar Group Expense Splitter
Build a real-world bill splitting dApp on Stellar blockchain - Focus on real user experience!

All blockchain logic is already implemented in `lib/stellar.ts` and `lib/wallet.ts`. Your job is to create an amazing user experience and refine the functionality.

**Stellar | Next.js | TypeScript | CSS Modules**

---

## 🎯 What's This?
This is a complete dApp project for splitting group expenses and sending payments easily on the Stellar Testnet.

Perfect for:
🎓 Learning Stellar blockchain development
💼 Building a real-world fintech use case
🚀 Creating a portfolio project that impresses HR
🏆 Participating in hackathons

No deep blockchain knowledge required! The complex Stellar SDK and wallet interactions are abstracted away in the `lib` folder. You can focus entirely on creating a beautiful UI/UX.

---

## ✨ Features

### ✅ Already Implemented (Ready to Use!)
- **Wallet Connection** - Connect instantly with the Freighter wallet browser extension.
- **Balance Display** - Fetch and display XLM balances live from the Stellar Testnet.
- **Bill Splitting Logic** - Auto-calculate split amounts based on the total bill and number of participants.
- **Send Payments** - Generate payment lists and send XLM directly to friends.
- **Bilingual Support (EN/VI)** - Built-in translation context to toggle between English and Vietnamese.
- **Loading & Error States** - Built-in error handling and transaction status feedback.
- **TypeScript** - Full type safety across components.

### 🎨 Bonus Features (Add These for Extra Credit!)
Looking to improve the app? Try adding these features:
- **[ ] Theme Toggle (10 points)** - Add Dark/Light mode support.
- **[ ] Copy Address (5 points)** - Click-to-copy functionality for wallet addresses.
- **[ ] QR Code (10 points)** - Generate QR codes for payment requests.
- **[ ] Search Transactions (10 points)** - Filter your recent split history.
- **[ ] Multiple Assets (15 points)** - Support splitting bills in USDC instead of XLM.
- **[ ] Animations (10 points)** - Add smooth micro-interactions.
- **[ ] Address Book (15 points)** - Save frequent friends' addresses to localStorage.

---

## 🚀 Quick Start

### Prerequisites
- **Node.js 18+**
- **A Stellar Wallet** - Install the [Freighter browser extension](https://www.freighter.app/).

### Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd group-expense-app

# Install dependencies
npm install

# Start development server
npm run dev
```

Open `http://localhost:3000` in your browser.

1. Switch your Freighter wallet to **Testnet**.
2. Get Testnet XLM: Visit [Stellar Laboratory Faucet](https://laboratory.stellar.org/#account-creator?network=test), paste your address, and click "Fund".
3. Refresh your balance in the dApp!

---

## 📁 Project Structure

```text
group-expense-app/
├── src/
│   ├── app/
│   │   ├── globals.css          # Global design system & tokens
│   │   ├── layout.tsx           # Root layout & providers
│   │   ├── page.tsx             # Main orchestrator view
│   │   └── page.module.css      # Scoped styling
│   ├── components/
│   │   ├── WalletConnection.tsx # Wallet connect/disconnect
│   │   ├── BalanceCard.tsx      # Show XLM balance
│   │   ├── SplitBillForm.tsx    # Split calculation form
│   │   ├── ParticipantList.tsx  # Dynamic participant inputs
│   │   ├── PaymentButton.tsx    # Transaction execution & status
│   │   └── Header.tsx           # App header & Language toggle
│   ├── contexts/
│   │   └── LanguageContext.tsx  # EN/VI translation provider
│   ├── lib/
│   │   ├── stellar.ts           # ⚠️ DO NOT MODIFY - Horizon API logic
│   │   ├── wallet.ts            # ⚠️ DO NOT MODIFY - Freighter logic
│   │   └── utils.ts             # Formatting helpers
│   └── locales/
│       └── translations.ts      # UI string dictionary
└── package.json
```

---

## 🎨 Customization Guide

### 1. Modify Existing Components
All UI components are in the `src/components/` folder. They use standard CSS modules, making them highly customizable without breaking global styles.

### 2. Change Colors & Theme
Edit `src/app/globals.css` to update CSS variables globally:
```css
:root {
  --primary: #0200a7;
  --surface: #faf8ff;
  /* Change these colors to match your brand! */
}
```

### 3. Add Translations
To add new text to the app, simply update `src/locales/translations.ts` and use the `useLanguage` hook in your component.

---

## 🛠️ Using the Web3 Helpers
All blockchain operations are localized in `lib/stellar.ts` and `lib/wallet.ts`. **DO NOT MODIFY THESE FILES!**

**Available Methods:**
```typescript
import { fetchBalance, createPaymentTransaction, submitTransaction } from '@/lib/stellar';
import { connectWallet, signTransactionWithWallet } from '@/lib/wallet';

// Connect wallet
const address = await connectWallet();

// Get balance
const balance = await fetchBalance(address);

// Send payment flow
const tx = await createPaymentTransaction(sender, receiver, amount);
const signedXdr = await signTransactionWithWallet(tx.toXDR(), 'TESTNET');
const result = await submitTransaction(signedXdr);
```

---

## 🎓 Learning Resources
- [Stellar Docs](https://developers.stellar.org/)
- [Stellar Laboratory](https://laboratory.stellar.org/)
- [Stellar Expert (Explorer)](https://stellar.expert/explorer/testnet)
- [Freighter API Docs](https://docs.freighter.app/)

---

## 📊 Evaluation Criteria (If Using as Challenge)

**UI/UX Design (40%)**
- Visual appeal and modern design
- User-friendly flow for splitting bills
- Consistent CSS Module styling
- Responsive layout

**Code Quality (30%)**
- Clean, organized TypeScript code
- Proper component abstraction
- No console warnings/errors

**Functionality (30%)**
- Accurate math for split logic
- Transactions successfully broadcasted
- Proper error handling & loading states

---

## 🚫 Important Rules
- **DO NOT** modify `lib/stellar.ts` or `lib/wallet.ts`.
- **DO NOT** write blockchain transaction XDR building logic yourself.
- **DO** focus on making the UI/UX amazing.
- **DO** use CSS Modules to keep styling scoped and clean.
- **DO** add extra features for bonus points.
- **DO** make it your own - be creative!

---

## 📦 Tech Stack
| Technology | Version | Purpose |
|------------|---------|---------|
| Next.js | 14+ | React Framework |
| TypeScript | 5+ | Type Safety |
| CSS Modules | Built-in | Scoped Styling |
| Stellar SDK | ^13.3.0 | Blockchain API |
| Freighter API | ^6.0.1 | Browser Wallet Support |

---

## 🤝 Contributing
This is a starter template! Feel free to:
- Fork and customize
- Share your creations
- Submit improvements via PR
- Report issues

## 📝 License
MIT License - Feel free to use this for learning, hackathons, or commercial projects!

## 💡 Tips for Success
- **Start Simple** - Get basic split logic working before adding animations.
- **Test Often** - Use the Stellar Laboratory faucet freely to get testnet XLM.
- **Check Examples** - Follow how `PaymentButton.tsx` handles the transaction flow.
- **Have Fun!** - Building on blockchain is exciting! 🚀

---

## 🆘 Troubleshooting

**Wallet won't connect?**
- Make sure you have the Freighter extension installed and unlocked.
- Try refreshing the page.

**Balance shows 0?**
- Fund your testnet account at [Stellar Laboratory](https://laboratory.stellar.org/#account-creator?network=test).

**Transaction fails?**
- Check if you have enough XLM (keep at least 1 XLM as network reserve).
- Verify the recipient address is valid (Starts with `G...` and is 56 characters long).
- Make sure Freighter is set to **Testnet**.

**Build errors?**
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

---

🌟 **Show Your Work!**
Built something cool with this template? Share it!
- Tweet with `#StellarDevelopers`
- Share in the Stellar Discord
- Submit to the Stellar Community

*Made with ❤️ for the Stellar Community. Happy Building! 🚀✨*