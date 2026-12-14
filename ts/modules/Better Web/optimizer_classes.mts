// Copyright 2026 Placewith5s. All Rights Reserved

import {
    add_debug_msg
} from "./helpers.mjs";

/**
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
     * @param {HTMLImageElement} image
     */
    set_lazy(image: HTMLImageElement)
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
     * @param {HTMLImageElement} image
     */
    set_fetch_priority(image: HTMLImageElement)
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
        for (const image of this.IMAGES) {
            this.set_lazy(image);
            this.set_fetch_priority(image);
        };
    };
};