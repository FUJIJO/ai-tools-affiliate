import { defineMiddleware } from "astro:middleware";

// Routes are declared explicitly: `/` for the Japanese home,
// `/ja/articles/<slug>/` for posts. There is no English locale.
export const onRequest = defineMiddleware((_context, next) => next());
