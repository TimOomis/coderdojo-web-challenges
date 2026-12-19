// The DevTools panel (Eruda) on every page; see public/js/devtools.js.
// A challenge picks its tabs with `devtools:` in its front matter. Other pages get the default.

/** Every tab a challenge can ask for. "edit" is not a tab: it turns on editing in Elements (public/js/devtools-edit.js). */
export const devtoolsTabs = ['console', 'elements', 'edit', 'sources', 'resources', 'network', 'info'] as const;

export type DevtoolsTab = (typeof devtoolsTabs)[number];

/** Tabs on pages that don't choose: the overview, the style guide, and challenges without `devtools:`. */
export const defaultDevtools: DevtoolsTab[] = ['console'];
