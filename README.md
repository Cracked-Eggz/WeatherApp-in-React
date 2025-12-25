# WeatherScope🌤️

Hello and welcome!

In front of you is a simple, sleek, and responsive weather searching application built with TypeScript and React.

## Description

WeatherScope provides real-time weather data at your fingertips, and provides dynamic background depending on the temporture and time of day as well!

Upon launch, the app defaults to local weather conditions (Vancouver, _for no specific reason of course_) to give you an immediate snapshot of a day on this beautiful world. Users can then utilize the integrated search bar to query any city worldwide; the app fetches live data via a weather API and dynamically updates the interface with high-fidelity weather details.

## Getting Started

To get a local copy up and running, follow these simple steps:

### Prerequisites

Make sure you have

1. Node.js
2. npm

installed on your machine/Docker image.

### Installation

Clone and navigate into the project directory:

```Shell
git clone git@github.com:Cracked-Eggz/WeatherApp-in-React.git

cd WeatherApp-in-React
```

Install the necessary dependencies:

```Shell
npm install
```

### Usage

To start the development server and view the app in your browser:

```Shell
npm run dev
```

Once the server is running, open <http://localhost:5173> (or the port specified in your terminal) to explore the weather!

## Default Page

![Initial Location](./public/van.png)

## Searching

Search for anywhere you please! All the way from Hawaii to Singapore!

![A _chilly_ Hawaii](./public/hawaii.png)

## Typos

And unfortunately, since auto-correct is actually really hard to integrate, if there is a typo in the city name/the city does not exist, we’ve reserved an error page to notify you as such.

![In case of errors](./public/error.png)

## In Case of Double

In some cases, the city names are duplicated! Whatever shall we do???

Well truth is, there is nothing much we can do... Except rely on the ISO country code to distinguish them!

For example, typing [birmingham] in the searchbar results in the second largest city in Alabama,

![Birmingham, US](./public/birm-us.png)

So we have to rely on the reliable international country codes, and this time typing in [birmingham, gb],

![Birmingham, GB](./public/birm-gb.png)

Nice!

### Thank You for Reaching this Far!

And happy Christmas/New Year/whatever holidays are next when you are reading this!!!
