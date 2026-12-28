// Copyright 2026 Placewith5s. All Rights Reserved

import { check_empty_strings } from "./cross_env_helpers.mjs"
import {
    add_classes,
    newline_text,
    newline_4_spaces_text,
    newline_8_spaces_text,
} from "./helpers.mjs";


/**
 * @since v1.1.0-alpha
 */
export class Tab_Link_Secure
{
    link_elem;

    /** Creates the common `a` but it opens in a new window
     *
     * Uses:
     * ```js
     * add_classes()
     * newline_4_spaces_text()
     * newline_text()
     * ```
     *
     * Also, noreferrer attribute and a tooltip on hover
     * @param {Object} args
     * @param {HTMLElement} [args.parent]
     * @param {string} args.href
     * @param {string} args.text_content
     * @param {string} [args.id]
     * @param {(string | undefined)[]} [args.classes]
     */
    constructor (
        args: {
            parent?: HTMLElement,
            href: string,
            text_content: string,
            id?: string,
            classes?: (string | undefined)[]
        })
    {
        this.link_elem = document.createElement(
            "a"
        );
        this.link_elem.href = args.href;
        this.link_elem.target = "_blank";
        this.link_elem.rel = "noreferrer";
        this.link_elem.title = "opens in a new tab";
        this.link_elem.textContent = args.text_content;
        
        if (args.id)
            this.link_elem.id = args.id;

        if (args.classes)
        {
            add_classes(
                this.link_elem,
                args.classes as string[]
            );
        };
        
        if (args.parent)
        {
            args.parent.append(
                newline_text(),
                newline_4_spaces_text(),
                this.link_elem,
                newline_text()
            );
        };
    };
};


/**
 * @since v0.4.0-alpha
 */
export class Improved_Image
{
    picture_elem: HTMLPictureElement;
    source_avif_elem: HTMLSourceElement;
    source_webp_elem: HTMLSourceElement | undefined;
    image_elem: HTMLImageElement;

    /** Creates a picture-, a source-, and an image element
     *
     * Uses:
     * ```js
     * check_empty_strings()
     * add_classes()
     * newline_8_spaces_text() twice or thrice
     * newline_text()
     * newline_4_spaces_text()
     * ```
     *
     * @param {Object} args
     * @param {HTMLElement} [args.parent] - The parent of `picture`
     * @param {string} args.avif_srcset
     * @param {string} [args.webp_srcset]
     * @param {string} args.src
     * @param {string} args.alt
     * @param {(string | undefined)[]} [args.classes]
     */
    constructor (
        args: {
            parent?: HTMLElement,
            avif_srcset: string,
            webp_srcset?: string,
            src: string,
            alt: string,
            classes?: (string | undefined)[]
        })
    {
        check_empty_strings(
            {
                avif_srcset: args.avif_srcset,
                webp_srcset: args.webp_srcset,
                src: args.src,
                alt: args.alt
            }
        );

        this.picture_elem = document.createElement(
            "picture"
        );
        this.source_avif_elem = document.createElement(
            "source"
        );
        this.image_elem = document.createElement(
            "img"
        );

        this.source_avif_elem.srcset = args.avif_srcset;
        this.source_avif_elem.type = "image/avif";

        this.image_elem.src = args.src;
        this.image_elem.alt = args.alt;

        if (args.classes)
        {
            add_classes(
                this.image_elem,
                args.classes as string[]
            );
        };

        if (args.webp_srcset &&
            args.webp_srcset.trim() !== "")
        {
            this.source_webp_elem = document.createElement(
                "source"
            );
            this.source_webp_elem.srcset = args.webp_srcset;
            this.source_webp_elem.type = "image/webp";

            if (args.parent)
            {
                this.picture_elem.append(
                    newline_8_spaces_text(),
                    this.source_webp_elem
                );
            };
        };

        if (args.parent)
        {
            args.parent.append(
                newline_text(),
                newline_4_spaces_text(),
                this.picture_elem,
                newline_text()
            );
            this.picture_elem.append(
                newline_8_spaces_text(),
                this.source_avif_elem
            );
            this.picture_elem.append(
                newline_8_spaces_text(),
                this.image_elem,
                newline_4_spaces_text()
            );
        };
    };
};