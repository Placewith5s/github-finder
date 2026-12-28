// Copyright 2026 Placewith5s. All Rights Reserved

import { add_debug_msg, handle_max_bounds } from "./cross_env_helpers.mjs"

/**
 *
 * Uses:
 * ```js
 * handle_max_bounds()
 * ```
 *
 * @since v0.1.0-alpha
 */
export class Optimized_Images
{
    IMAGES;

    constructor ()
    {
        this.IMAGES = document.body
        .querySelectorAll("img");
    };

    /**
     *
     * Uses:
     * ```js
     * add_debug_msg()
     * ```
     *
     * @param {HTMLImageElement} image
     */
    #set_lazy(image: HTMLImageElement)
    {
            if (image.loading !== "lazy")
            {
                image.loading = "lazy";
                add_debug_msg(
                    {
                        msg: `Image with id ${image.id} and alt: ${image.alt}: loading set to: ${image.loading}`,
                        lvl: "info"
                    }
                );
            };
    };

    /**
     *
     * Uses:
     * ```js
     * add_debug_msg()
     * ```
     *
     * @param {HTMLImageElement} image
     */
    #set_fetch_priority(image: HTMLImageElement)
    {
            if (image.fetchPriority !== "high")
            {
                image.fetchPriority = "high";
                add_debug_msg(
                    {
                        msg: `Image with id ${image.id} and alt: ${image.alt}: fetch priority set to: ${image.fetchPriority}`,
                        lvl: "info"
                    }
                );
            };
    };

    all()
    {
        let bound_count = this.IMAGES.length;

        for (const image of this.IMAGES) {
            handle_max_bounds(bound_count);

            this.#set_lazy(image);
            this.#set_fetch_priority(image);
        };
    };
};