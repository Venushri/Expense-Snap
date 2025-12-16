# Expense Snap

**A modern, reliable, and privacy-focused expense tracker built with React Native.**

ExpenseSnap helps freelancers and individuals digitize physical receipts instantly. Instead of relying on flaky AI text recognition, ExpenseSnap focuses on **speed and reliability**: snap a photo, manually tag it with accurate details, and save it permanently to your device's gallery and local database.



## Key Features

* **Custom Camera Interface:** A sleek, custom-built viewfinder for capturing receipts with a focus overlay.
* **Detailed Entry:** Add Bill Name, Amount, and an optional **Description** for context.
* **Local Persistence:** All data is stored locally using `AsyncStorage`. No internet connection required.
* **Image Management:** Automatically renames and moves receipt images to the system's secure app cache or gallery.
* **Monthly Dashboard:** A beautiful "Olive & Pink" dashboard that automatically sums up expenses for the current month.
* **CRUD Operations:** Create, Read and Delete expenses easily.
* **Modern UI:** A boutique aesthetic using a "Blush Pink & Olive Green" color palette.


## Screenshots


| Scan Receipt | Add Details | History Dashboard |
|:---:|:---:|:---:|
| <img src="./assets/screenshot1.png" width="200" /> | <img src="./assets/screenshot2.png" width="200" /> | <img src="./assets/screenshot3.png" width="200" /> |


## Tech Stack

* **Framework:** [React Native](https://reactnative.dev/) (Expo)
* **Language:** TypeScript / JavaScript
* **Storage:** `@react-native-async-storage/async-storage`
* **Camera:** `expo-camera`
* **File System:** `expo-file-system` & `expo-media-library`
* **Icons:** `Ionicons` (@expo/vector-icons)

Dependencies are listed in package.json.


## Project Structure

We utilize a **Component-Based Architecture** to keep the code clean and maintainable.

```bash
ExpenseSnap/
├── app/
│   ├── index.tsx           # Main Logic Controller (State & Data Handling)
│   └── _layout.tsx         # Root Layout
├── components/
│   ├── CameraScanner.tsx   # Custom Camera Viewfinder
│   ├── ExpenseForm.tsx     # Input Form (Name, Amount, Description)
│   ├── HistoryList.tsx     # Dashboard, List View, Monthly Calculation
│   ├── Header.tsx          # App Header component
│   └── TabBar.tsx          # Custom Bottom Navigation
├── assets/                 # Images and Icons
└── package.json            # Dependencies
```

## Installation & Setup

1. Clone the repository
```bash
git clone [https://github.com/your-username/ExpenseSnap.git](https://github.com/your-username/ExpenseSnap.git)

cd ExpenseSnap
```
2. Install dependencies:
```bash
npm install
```
3. Install Expo libraries:
```bash
npx expo install expo-camera expo-media-library expo-file-system @react-native-async-storage/async-storage
```

4. Run the app:
```bash
npx expo start
```

5. Scan the QR code with your phone (using Expo Go) or run on an emulator/simulator.


## Permissions

The app requires:
- Camera — to capture receipt images (expo-camera).
- Media Library — to save images to device storage (expo-media-library).


---

Built with ❤️ using React Native & Expo.
