# GlobalWebIndex Engineering Challenge

## Exercise: CatLover

Create a React application for cat lovers which is going to build upon thecatapi.com and will have 3 views.
The **first** view displays a list of 10 random cat images and a button to load more. Clicking on any of those images opens a modal view with the image and the information about the cat’s breed if available. This would be a link to the second view below - the breed detail. The modal should also contain a form to mark the image as your favourite (a part of the third view as well). Make sure you can copy-paste the URL of the modal and send it to your friends - they should see the same image as you can see.

The **second** view displays a list of cat breeds. Each breed opens a modal again with a list of cat images of that breed. Each of those images must be a link to the image detail from the previous point.

The **third** view allows you do the following things:

- Display your favourite cats
- Remove an image from your favourites (use any UX option you like)

You can find the API documentation here: https://developers.thecatapi.com/
We give you a lot of freedom in technologies and ways of doing things. We only insist on you using React.js. Get creative as much as you want, we WILL appreciate it. You will not be evaluated based on how well you follow these instructions, but based on how sensible your solution will be. In case you are not able to implement something you would normally implement for time reasons, make it clear with a comment.

## Submission

Once you have built your app, share your code in the mean suits you best
Good luck, potential colleague!

---

---

---

# My solution

# CatLover App 🐱

## Description

CatLover as a React Typescript frontend web application, for viewing cat images, see a list with all their breeds as well as various information about each, and also, save images as favourites.

### Features

- **Browse cat images:** View an endless list of cat images of various breeds and in every kind of photo you can imagine.
- **Load More functionality:** The user is able to view a set of 10 images and then load more and more.
- **Click on an image and view its breed:** An image can be selected by clicking on it and view the cat's breed*.
  *Cat breed may not be available on every image.
- **Save an image to your favourites:** When clicking on an image, the user can select this image to be saved on favourites to view again later.
- **View all breeds alphabetically:** A dedicated page to view all breeds and by clicking on any of them, details and information will appear, about this breed.
- **View your favourite images:** By opening the Favourites, the user can view all saved favourites, and remove any of them.
- **View your favourite app in any device:** CatLover page is supported in any device (mobile, tablet and desktop/laptop)

### Screenshots

#### Mobile

<div style="display: grid; grid-template-columns: repeat(3, max-content);
justify-content: space-around; align-items: center; gap: 50px;">
  <div style="text-align: center;">
    <img src="readme_assets/screenshot1.png" alt="Home Page / Cat Image list" width="200">
    <p>Home Page / Cat Image list</p>
  </div>
  <div style="text-align: center;">
    <img src="readme_assets/screenshot2.png" alt="Selected image" width="200">
    <p>Selected image</p>
  </div>
  <div style="text-align: center;">
    <img src="readme_assets/screenshot3.png" alt="Breeds list" width="200">
    <p>Breeds list</p>
  </div>
  <div style="text-align: center;">
    <img src="readme_assets/screenshot4.png" alt="Breed details" width="200">
    <p>Breed details</p>
  </div>
  <div style="text-align: center;">
    <img src="readme_assets/screenshot5.png" alt="Favourites" width="200">
    <p>Favourites</p>
  </div>
  <div style="text-align: center;">
    <img src="readme_assets/screenshot6.png" alt="ist of available pages" width="200">
    <p>Modal with list of available pages</p>
  </div>
</div>

#### Tablet

  <div style="text-align: center;">
    <img src="readme_assets/screenshot7.png" alt="Home Page / Cat Image list" width="400">
    <p>Home Page / Cat Image list</p>
  </div>

#### Desktop/Laptop

  <div style="text-align: center;">
    <img src="readme_assets/screenshot8.png" alt="Home Page / Cat Image list" width="800">
    <p>Home Page / Cat Image list</p>
  </div>

## How It Works

1. **Initial Data Fetch:** On the first render, the app fetches 10 random images using The Cat API.
2. **Load More functionality:** By scrolling to the end, a button can fetch another 10 images, this can be repeated as long as the api provides new images.
3. **Select image, add to Favourites:** By clicking on an image, a modal opens providing the ability to add to favourites, or remove it, by communicating with The Cat API. Also, if the image data provide breed data, the same of the breed will appear as a link to breed details. Additionally, by copying the url when the modal is open it can be sent and opened in another browser/machine and the modal will open showing the selected image, while in the back, 10 images will be loaded.
4. **View breeds:** When accessing the breed page, the aforementioned load more functionality provides access to 10 more breeds per click.
5. **Favourites page:** As mentioned above all saved favourite images will appear here and the user is able to click on any of them and remove them.

## Technology Stack

- **Frontend**: React, TypeScript, SCSS
- **API**: The Cat API
- **Testing**: Vitest, Testing Library, Cypress
- **Build Tool**: Vite
- **Containerization**: Docker

## 2 Installation

### To include the Favourites functionality an API key is needed from The Cat API\*

#### \*Without the API key, the app will load and perform well but without the ability to handle favourites! If you do not need this, proceed without an .env file.

- A file named .env will be needed. This has to be placed in the root folder of the project and should contain the api-key that is used for all the API calls but is required for handling Favourites. This key should be placed in the form of
  VITE_CAT_API_KEY=XXXXX where XXXXX the key provided by https://thecatapi.com/#pricing

  Additionally, there has to be a user key, to connect you with the backend, so you will be able to retrieve your saved Favourites. this has to have the name:
  VITE_CAT_SUB_ID=YYYYYY where YYYYYY any string (eg: AS-23AS).

##### Prerequisites:

- Git
- Node.js version 20.10.0
- npm or yarn (haven't tried it in yarn, but should work)

Run these commands to install and run the app locally (quick and easy):

```bash
# Clone the repository (this command needs you to have set up SSH keys in GitHub)
git clone git@github.com:Alexandros00/platform-react-challenge.git

# Move into the project's folder
cd platform-react-challenge

# Install dependencies
npm install

# Start the development server
npm run dev
```

Runs in http://localhost:3000

#### Set Up and Run Locally Using Docker

##### Prerequisites:

- Git
- Docker version 27.4.0

Running the following command, docker engine will:

1. Build a Docker image containing the app.
2. Create and run a container based on that image.
3. Serve the app via an Nginx server.
   **Caution**: This command will create the docker image **only the first time** that will run! If the code changes, this command will use the image that already exist. In this case the image has to be deleted or re-created using different command.

```bash
docker compose up -d
```

Command to re-create the image (you can run this also at the first time)

```bash
docker compose up -d --build
```

#### Work with this app

##### Prerequisites:

- Git
- Node.js version 20.10.0
- npm or yarn
- Vite\*
- Docker version 27.4.0 (optional)

If you want to contribute to this app, develop more on this app, or customize it, you can fork this repository.

\*_Vite is a blazing fast frontend build tool powering the next generation of web applications._ (Source: https://vite.dev, accessed on Mar, 2025)

Vite:
• Reduces development server startup time compared to older tools like Webpack.
• Optimized for modern JavaScript and frontend frameworks.
• Simple configuration with support for plugins and customizations.
• Supports VanillaJS, React, Vue, and more with support for TypeScript

### Testing Strategy

The app should be tested using the following approaches:

1. **Unit Tests**: Test individual functions and components for expected behavior.
2. **Integration Tests**: Ensure components work together correctly, focusing on key user flows.
3. **End-to-End (E2E) Tests**: Simulate real user interactions with the app using Cypress.

To run tests:

```bash
# Run unit and integration tests
npm run test

# Open Cypress UI for E2E tests
npm run cypress:open

# Run Cypress E2E tests in the terminal
npm run cypress:run
```

---
