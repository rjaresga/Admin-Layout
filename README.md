# Laravel Admin Layout

A responsive admin UI template built with React, TypeScript, Vite, and Tailwind CSS. Preview it as a standalone frontend, then adapt its components to an existing Laravel application using React and Inertia.js.

> This repository is a **frontend design template**, not a Laravel application or an installable Laravel package. It does not include a backend, database, authentication, authorization, or working application routes.

## Features

- Responsive admin layout with a collapsible desktop sidebar and mobile menu
- Header with search UI, notifications UI, theme toggle, and user menu
- Light and dark themes; theme and sidebar preference are saved in browser local storage
- Reusable breadcrumb and footer components
- Example dashboard and Tailwind styles test page
- Optional guided tour, started with **Take a tour** in the header

The search, notifications, menu links, user details, and logout controls are examples and must be connected to your application.

## Built with

| Technology | Purpose |
| --- | --- |
| React 19 | UI components |
| TypeScript | Typed frontend code |
| Vite 8 | Development server and production build |
| Tailwind CSS 3 | Styling and responsive design |
| Lucide React | Icons |
| ESLint | Code linting |

Inertia.js and Laravel are **not included** in this repository; they are part of the target application when integrating the template.

## Run the standalone preview

Requirements: Node.js and npm. Use a Node.js version supported by the installed Vite version (see [Vite's requirements](https://vite.dev/guide/#scaffolding-your-first-vite-project)).

Download or clone this repository, then from its root run:

```bash
npm ci
npm run dev
```

Open the local URL printed by Vite. PHP, Composer, and a database are not needed for this preview.

Other commands:

```bash
npm run build    # Type-check and build to dist/
npm run preview  # Preview the production build
npm run lint     # Run ESLint
```

## Deploy the preview to Vercel

The standalone React preview can be hosted on Vercel:

1. Push the project to a GitHub repository and import it in Vercel.
2. Select the Vite framework preset and use Node.js 22.12 or newer. The included `vercel.json` sets the install command, build command, and `dist` output directory.
3. Deploy. Vercel will build the preview and provide a URL; later pushes to the connected branch can trigger new deployments.

This deploys the frontend demo only, not a Laravel backend. The included GitHub Pages workflow is manually triggered and does not deploy on push; GitHub Pages may require additional base-path configuration.

## Project structure

```text
src/
├── components/          # Header, sidebar, footer, breadcrumbs, theme, user menu and tour
├── layouts/
│   └── AdminLayout.tsx  # Admin shell
├── pages/
│   └── admin/
│       ├── Dashboard.tsx
│       └── TestStyles.tsx
├── App.tsx              # Standalone preview entry
├── main.tsx             # React entry
└── index.css            # Tailwind directives and global styles
```

## Use in an existing Laravel application

These steps assume your Laravel project already has a working **React + TypeScript + Inertia.js** frontend, Laravel Vite integration, and Tailwind CSS. If not, first set those up using the [Laravel frontend documentation](https://laravel.com/docs/frontend) and [Inertia installation guide](https://inertiajs.com/docs/v3/installation). A Blade-only Laravel project cannot use these TSX components directly; it needs a React/Inertia setup or a separate conversion to Blade.

1. **Install the icon dependency** in your Laravel project:

   ```bash
   npm install lucide-react
   ```

   Keep the React, Inertia, Vite, and TypeScript versions compatible with your existing app. The standalone preview uses the versions in this repository's `package.json`.

2. **Copy the UI files**, preserving the relative paths between them. For example, if your Inertia page resolver reads from `resources/js/Pages`:

   | From this template | To your Laravel project |
   | --- | --- |
   | `src/components/` | `resources/js/components/` |
   | `src/layouts/AdminLayout.tsx` | `resources/js/layouts/AdminLayout.tsx` |
   | `src/pages/admin/` | `resources/js/Pages/admin/` |

   Copy the entire components folder because the layout's guided tour depends on several of its files. The example dashboard imports `TestStyles.tsx`, so copy both page files or remove that feature. Adapt the destination and import paths to your project, and avoid overwriting existing files without reviewing them. Paths and capitalization must match your Inertia page resolver.

3. **Merge the styles and Tailwind configuration.** This template uses Tailwind CSS 3 with `darkMode: 'class'` and scans `src/**/*.tsx`. In your Laravel app:

   - Ensure Tailwind scans the copied components, layouts, and pages. For Tailwind 3, add `./resources/js/**/*.{js,ts,jsx,tsx}` to the existing `content` array in `tailwind.config.js`, keeping its other entries.
   - Set Tailwind 3's `darkMode: 'class'` so the toggle's `dark` class on `<html>` controls the theme. Merge any desired color extensions from this template's `tailwind.config.js`.
   - Review `src/index.css` and merge the desired base and component styles into your existing CSS entry. Do not duplicate Tailwind directives or replace your app's CSS and Vite configuration blindly; the template's body and scrollbar rules affect the whole app.
   - If your app uses Tailwind 4, follow its [upgrade guide](https://tailwindcss.com/docs/upgrade-guide) rather than copying the Tailwind 3 configuration unchanged. Configure class-based dark mode with Tailwind 4's [manual dark mode selector](https://tailwindcss.com/docs/dark-mode#toggling-dark-mode-manually), and ensure the copied files are detected as sources.

4. **Create a Laravel route** that renders the copied dashboard. For example, add this to `routes/web.php`, adjusting middleware and the page name to your app:

   ```php
   use Illuminate\Support\Facades\Route;
   use Inertia\Inertia;

   Route::get('/admin', function () {
       return Inertia::render('admin/Dashboard');
   })->middleware('auth');
   ```

   `admin/Dashboard` must match the path and capitalization expected by your Inertia page resolver. The example assumes authentication is already configured. Add your own authorization middleware or policies to restrict access to administrators; `auth` alone does not enforce an admin role.

5. **Run your Laravel application** using your project's normal commands, for example:

   ```bash
   php artisan serve
   npm run dev
   ```

   Visit `/admin` through Laravel, not the standalone Vite preview. Use your existing development workflow if your project starts these services differently.

### Add another admin page

The example dashboard already wraps itself in `AdminLayout`. For a new Inertia page at `resources/js/Pages/admin/Reports.tsx`, you can do the same:

```tsx
import AdminLayout from '../../layouts/AdminLayout'

export default function Reports() {
  return (
    <AdminLayout>
      <div className="p-6">
        <h1 className="text-2xl font-bold">Reports</h1>
      </div>
    </AdminLayout>
  )
}
```

Add a Laravel route that renders `admin/Reports` and update the sidebar link. If your Inertia app already applies a persistent layout, avoid wrapping the page a second time.

## Customize before use

- **Navigation:** Edit `src/components/Sidebar.tsx`; replace placeholder `#` links, implement active states, and use your app's Inertia navigation where appropriate. Update both desktop and mobile logout controls.
- **User menu:** Replace the hard-coded user in `src/components/UserMenu.tsx` with authenticated user data shared by your Laravel app. Connect profile links and logout to real routes; use the method expected by your authentication setup.
- **Header:** Connect search and notifications in `src/components/Header.tsx` or remove the placeholders.
- **Branding and footer:** Change the sidebar logo and app name, and update the company and links in `src/components/Footer.tsx`.
- **Styles:** Adjust Tailwind colors and the styles in `src/index.css` to fit your app.
- **Guided tour:** Edit `src/components/tourSteps.ts` and related `data-tour` attributes, or remove the tour if it is not needed. The dashboard-specific step is skipped when its target is absent.

The theme and sidebar state use `localStorage` and browser APIs. Adapt them if your application uses server-side rendering.
