
# 🇮🇳 India Location Selector

A React.js application that allows users to select an Indian States, City, Block, and view the corresponding Pincodes using public APIs.

---

##  Features

- Select an Indian State
- Fetch Cities based on the selected State
- Fetch Post Office Blocks based on the selected City
- Display Pincode(s) of the selected Block
- Reset all selections with a single click
- Responsive and user-friendly interface

---

##  Technologies Used

- React.js
- Vite
- JavaScript (ES6+)
- Axios
- CSS3

---

##  Project Structure

```
LOCATION-SELECTOR/
│
├── public/
├── src/
│   ├── api/
│   │   └── api.js
│   ├── components/
│   │   ├── StateSelector.jsx
│   │   ├── CitySelector.jsx
│   │   ├── BlockSelector.jsx
│   │   └── PincodeSelector.jsx
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
│
├── package.json
├── README.md
└── vite.config.js
```

---

##  Installation

### Clone the repository

```bash
git clone https://github.com/your-username/location-selector.git
```

### Go to the project folder

```bash
cd location-selector
```

### Install dependencies

```bash
npm install
```

### Start the development server

```bash
npm run dev
```

The application will run at:

```
http://localhost:5173
```

---

##  APIs Used

### CountriesNow API

Used for fetching Indian States and Cities.

```
https://countriesnow.space/api/v0.1
```

### Postal Pincode API

Used for fetching Post Office Blocks and Pincodes.

```
https://api.postalpincode.in
```

---

##  How It Works

1. Load all Indian States.
2. User selects a State.
3. Cities of the selected State are fetched.
4. User selects a City.
5. Post Office data is fetched.
6. Block names are displayed.
7. User selects a Block.
8. Pincode(s) are displayed.
9. Reset button clears all selections.

---

##  Future Improvements

- Search functionality
- Display complete Post Office details
- Better UI animations

---

##  Author

Venukumar M

GitHub:
https://github.com/Venukumar2003

LinkedIn:
www.linkedin.com/in/muddangula-venukumar-25302339a

---

##  License

This project is developed for learning and educational purposes.