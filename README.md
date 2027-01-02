# Penguin Name Generator

![Penguin Name Generator](./screenshots/1.png)
![Penguin Name Generator](./screenshots/2.png)
![Penguin Name Generator](./screenshots/3.png)

Penguin Name Generator is a simple website that generates random names for your penguin.
Click the **Name my penguin** button and get a randomly generated name made from a combination of adjectives and nouns. Some names even come with silly titles like _Keeper of the Krill_ or _Baron of the Blizzard_.
You can also save your favourite names using the heart button. Your favourites are stored locally, so they'll still be there when you come back.
Every name you generate is recorded in the Hall of Fame on the left, so all the penguins you've named are kept there too. Your favourites appear on the right when you have any.

## VISIT THE SITE

- [VISIT](https://nexnbased.github.io/PenguinNameGenerator/)

## Run Locally

- `git clone https://github.com/NexnBased/PenguinNameGenerator.git`
- `cd PenguinNameGenerator`
- Open the `index.html` in your browser.

## Technologies

- HTML
- CSS
- JavaScript

### Name Generation

The names are generated locally using predefined lists of adjectives, nouns, and titles. No external API is needed.

### Favourites

Favourite names are saved using `localStorage`, meaning they persist between visits on the same browser.

### Hall of Fame

Each generated name is added to the Hall of Fame, along with a count of how many times that name has come up. The most frequently generated names appear first, and clicking an entry brings that penguin back. Hall of Fame entries are also saved using `localStorage`.
