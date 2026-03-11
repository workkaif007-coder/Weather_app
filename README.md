# Weather Dashboard 🌤️

This project is a small web application that displays the current weather of multiple cities on a single page. It uses JavaScript to request weather data from the Open-Meteo service and renders the information dynamically in a card-based layout.

The main goal of this project is to demonstrate how asynchronous JavaScript can be used to fetch multiple API responses at the same time and update the user interface accordingly.

---

## Project Highlights

* Retrieves weather information for **multiple cities simultaneously**
* Uses **Promise.all()** to run several API requests in parallel
* Generates **dynamic weather cards** using JavaScript
* Displays **temperature and weather condition emojis**
* Shows a **loading message while data is being fetched**
* Displays an **error message if the request fails**
* Built entirely with **Vanilla JavaScript (no frameworks)**

---

## Technologies Used

* **HTML** – page structure
* **CSS** – layout and styling
* **JavaScript (ES6)** – logic and API communication
* **Fetch API** – requesting external data
* **Open-Meteo API** – weather data provider

---

## Folder Structure

```
weather-dashboard
│
├── index.html
├── style.css
├── script.js
└── README.md
```

---

## How the Application Works

1. A list of cities with their geographic coordinates is defined in the JavaScript file.
2. The program sends a weather request for each city using the Fetch API.
3. `Promise.all()` is used to execute all the requests at the same time.
4. Once the responses are received:

   * Weather cards are generated dynamically.
   * Each card displays the city name, temperature, and a weather emoji.
5. If an error occurs during the process, the user is notified with an error message.

---

## Running the Project

To run the project locally:

1. Download or clone the repository

```
git clone https://github.com/your-username/weather-dashboard.git
```

2. Open the project folder.

3. Launch the **index.html** file in any modern web browser.

No additional installation steps or dependencies are required.

---

## Weather Data Source

This project uses the **Open-Meteo API**, a free weather data service that does not require an API key.

Website:
https://open-meteo.com/

---

## Concepts Demonstrated

The project illustrates several important JavaScript concepts such as:

* Handling asynchronous operations
* Managing multiple promises with `Promise.all`
* Working with external APIs
* Dynamically creating elements in the DOM
* Managing loading and error states

---

## Author

**Mohd Kaif**
B.Tech CSE (Data Science)

---

## Possible Future Enhancements

Some improvements that could be added later include:

* Allowing users to **search for any city**
* Adding **weather icons and additional details** like humidity or wind speed
* Making the interface **fully responsive for mobile devices**
* Deploying the project online using **GitHub Pages or Netlify**

---
