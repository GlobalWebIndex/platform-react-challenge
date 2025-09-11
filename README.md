# GlobalWebIndex Engineering Challenge

## Cat Gallery
Project deployment: https://cat-gallery-app.netlify.app

Storybook deployment: https://cat-gallery-storybook.netlify.app

Tech:
- Next.js
- Radix UI
- Storybook

## Quick Start

1. Install dependencies:

```
npm install
```

2. Add an .env file in the root folder with the following content.

```
NEXT_PUBLIC_CAT_API_KEY="..."
```

__Check PR description for working API key.__

3. Run the development server:

```
npm run dev
```

4. Run storybook to preview components:

```
npm run storybook
```

## Known issues/further improvements

- __Better UX.__ I would have really not used the pattern of modal opening on top of another modal (happens at the `/breeds` page, when you open a breed info first, and click the cat image). But this was somehow defined in task description, so I kept it.

- __Masonry layout.__ It looked like nice design idea at first, but I must admit the chosen library is often failing to place images nicely, probably needs some custom logic tweaks.

- __Loading states.__ I have added some loading states, but they definitely could have been more user-friendly and polished.
  
- __No tests.__ I was initially planning to add some Jest/Playwright coverage, but didn't since I'm already way out of time.

Thanks for your attention!

Irina