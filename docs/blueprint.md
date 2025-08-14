# **App Name**: Linksage

## Core Features:

- Authentication: User authentication with email/password using Firebase Authentication for secure and easy setup. Good to have: Google OAuth integration.
- Save URL: Allow users to save URLs with title and favicon. Fetch the title and favicon automatically. Users can save the URLs with custom names as well.
- Auto-Summary: Generate automatic summaries of saved URLs using the Jina AI endpoint. The app includes error handling to gracefully manage API limits and potential failures as a tool, which is automatically attempted but might be missing or wrong.
- List/View/Delete: Display bookmarks in a list view with the option to view details or delete them.
- Tag Filtering: Enable tag-based filtering of bookmarks.
- Dark Mode: Enable dark mode for comfortable usage in low-light environments.
- Drag-Drop Reordering: Enable drag-and-drop reordering of bookmarks for personalized organization.

## Style Guidelines:

- Primary color: Saturated blue (#4285F4) to evoke trust and intelligence, reflecting the AI summary functionality.
- Background color: Light gray (#F5F5F5), very slightly desaturated, provides a clean and modern backdrop.
- Accent color: Analogous purple (#673AB7) is chosen to create contrast for interactive elements.
- Employ a minimalist layout with clear sections for saved links, summaries, and filtering options.
- Body and headline font: 'Inter', sans-serif, offering a modern and neutral look suitable for both headlines and body text.
- Use simple, clean icons for bookmark actions, like saving, deleting, and filtering.
- Subtle animations for user interactions, like adding or deleting a bookmark.