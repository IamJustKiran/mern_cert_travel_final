# Wanderlust Travel Recommendation Website

A responsive Travel Recommendation web application built with HTML, CSS, and JavaScript, ready for deployment on **GitHub Pages**.

## Project Structure

- `index.html` — Main HTML document containing the 6-element navigation bar (`Home`, `About Us`, `Contact Us`, Search input box, `Search` button, `Clear` button), Home hero & search results view, About Us section with company info & team guidelines, and Contact Us page with an email contact form.
- `style.css` — Responsive styling for the navbar, hero banner, destination cards, About Us layout, and Contact Us form.
- `travel_recommendation.js` — Client-side search logic handling keyword variations (`beach`/`beaches`, `temple`/`temples`, `country`/`countries`, and specific country names), Clear button reset, and form submission feedback.
- `travel_recommendation_api.json` — Structured JSON dataset containing countries, temples, and beaches with verified images and descriptions.

## GitHub Pages Deployment Steps

1. Create a new public repository on GitHub (e.g., `travel-recommendation`).
2. Upload `index.html`, `style.css`, `travel_recommendation.js`, `travel_recommendation_api.json`, and `README.md` to the root of the `main` branch.
3. Navigate to **Settings** > **Pages** in your GitHub repository.
4. Under **Build and deployment**, select **Deploy from a branch**, choose `main` and `/ (root)`, and click **Save**.
5. Access your live site at `https://<your-username>.github.io/travel-recommendation/`.
