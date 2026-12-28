// Copyright 2026 Placewith5s. All Rights Reserved
/**
 * @since v1.0.1-alpha
 */
export const CONFIG = {
    /** Default: false */
    debug_mode: false,
    fragment: document
        .createDocumentFragment(),
    main_elem: document.body
        .querySelector("main"),
    /** Default: 1000 */
    max_bounds: 1000,
    /** Whether to use the newline functions.
     *
     * ```js
     * false // returns when they're used
     * true // default
     * ```
     */
    use_text_nodes: true
};
if (!CONFIG.main_elem)
    throw new Error("[variables]: Missing main element!");
