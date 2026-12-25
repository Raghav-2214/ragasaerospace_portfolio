# RAIC and TARA

A static, single-page website. `index.html` is the entry point and `public/` contains the site assets.

## Local development

```sh
npm ci
npm run dev
```

## Deploy

```sh
npm run build
```

Deploy the generated `dist/` directory to a static host. For Vercel, select the Vite preset with `npm run build` as the build command and `dist` as the output directory.

## Connect the contact form

Create a Formspree form with email notifications to `ceo@ragasgroups.com`. Set the `action` attribute of `#contact-form` in `index.html` to its endpoint, such as `https://formspree.io/f/your-form-id`, and rebuild. The submit button remains disabled until a valid Formspree endpoint is configured. The form submits in the background and displays the result on the page.
