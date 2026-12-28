// Copyright 2026 Placewith5s. All Rights Reserved

import {
    List_Choice
} from "./shared_types.mjs";
import {
    Tab_Link_Secure
} from "./single_creator_classes.mjs";
import {
    List
} from "./creator_classes.mjs";
import { add_debug_msg, handle_max_bounds } from "./cross_env_helpers.mjs"
import {
    create_text_elem,
    add_classes,
    newline_8_spaces_text
} from "./helpers.mjs";


/**
 * @since v4.9.0-alpha
 */
export class Common_Adds
{
    /** @private */
    #chosen_elem;
    
    /**
     * @param {HTMLElement} chosen_elem
     */
    constructor (chosen_elem: HTMLElement)
    {
        this.#chosen_elem = chosen_elem;
    };

    /**
     *
     * Uses:
     * ```js
     * add_debug_msg()
     * ```
     *
     */
    make_accessible()
    {
        if (this.#chosen_elem.children.length === 0)
        {
            add_debug_msg(
                {
                    msg: `No children for ${this.#chosen_elem} with id: ${this.#chosen_elem.id}`,
                    lvl: "info"
                }
            );
            return;
        };

        const first_child: any = this.#chosen_elem
        .firstElementChild;

        if (!(first_child instanceof HTMLHeadingElement))
        {
            console.warn(
                `Cannot make ${this.#chosen_elem} accessible! First child of ${this.#chosen_elem}: ${this.#chosen_elem.id} must be a heading!`
            );
            return;
        };

        const first_child_text: string = first_child.textContent;

        const clean_text: string = first_child_text
        .toLowerCase()
        .replaceAll(" ", "-") + "-heading";

        if ((first_child.id === clean_text &&
            this.#chosen_elem
            .getAttribute("aria-labelledby") === clean_text)
        )
        {
            console.warn(
                `First child with id ${first_child.id} already accessible! ${this.#chosen_elem}: ${this.#chosen_elem.id}. Skipping...`
            );
            return;
        };

        first_child.id = clean_text;
        this.#chosen_elem.setAttribute(
            "aria-labelledby",
            clean_text
        );
    };

    /** Creates a chosen list and `li`s auto parented to chosen element
     *
     * Uses:
     * ```js
     * new List()
     * handle_max_bounds()
     * ```
     *
     * @typedef {"ol" | "ul"} List_Choice
     * @param {Object} args
     * @param {List_Choice} args.list_choice
     * @param {string[]} args.texts
     * @param {(string | undefined)[]} [args.IDs]
     * @param {(string | undefined)[]} [args.classes]
     */
    add_list(
        args: {
            list_choice: List_Choice,
            texts: string[],
            IDs?: (string | undefined)[],
            classes?: (string | undefined)[]
        })
    {
        const chosen_list = new List(
            {
                list_choice: args.list_choice,
                parent: this.#chosen_elem
            }
        );

        let lists: (HTMLLIElement | undefined)[] = [];

        if (args.IDs)
        {
            lists = chosen_list.add_LIs(
                {
                    texts: args.texts,
                    IDs: args.IDs
                }
            );
        }
        else
        {
            lists = chosen_list.add_LIs(
                {
                    texts: args.texts
                }
            );
        };

        if (args.classes)
        {
            let bound_count = args.classes.length;

            for (let i = 0; i < args.classes.length; i++)
            {
                handle_max_bounds(bound_count);

                if (lists &&
                    lists[i] !== undefined)
                {
                    // typescript bs
                    //@ts-ignore
                    lists[i].classList
                    .add(args.classes[i]!)
                };
            };
        };

        return chosen_list.list_elem;
    };

    /** Creates paragraphs auto parented to chosen element
     *
     * Uses:
     * ```js
     * handle_max_bounds()
     * create_text_elem()
     * newline_8_spaces_text()
     * add_classes()
     * add_debug_msg()
     * ```
     *
     * @param {Object} args
     * @param {string[]} args.texts
     * @param {(string | undefined)[]} [args.IDs]
     * @param {(string | undefined)[]} [args.classes]
     */
    add_paragraphs(
        args: {
            texts: string[],
            IDs?: (string | undefined)[],
            classes?: (string | undefined)[]
        })
    {
        const paragraphs = [];

        let bound_count = args.texts.length;

        for (let i = 0; i < args.texts.length; i++)
        {
            handle_max_bounds(bound_count);

            const p_elem = create_text_elem(
                {
                    tag_name: "p",
                    parent: this.#chosen_elem,
                    text_content: args.texts[i],
                    append_before: newline_8_spaces_text()
                }
            );

            if (args.IDs &&
                args.IDs[i] !== undefined)
                p_elem.id = args.IDs[i]!;

            if (args.classes)
            {
                add_classes(
                    p_elem,
                    args.classes as string[]
                );
            };

            paragraphs.push(p_elem);
            add_debug_msg(
                {
                    msg: `Added p tag with textContent ${p_elem.textContent}`,
                    lvl: "info"
                }
            );
        };

        return paragraphs;
    };

    /** Creates anchors auto parented to chosen element
     *
     * Uses:
     * ```js
     * handle_max_bounds()
     * create_text_elem()
     * newline_8_spaces_text()
     * add_classes()
     * add_debug_msg()
     * ```
     *
     * @param {Object} args
     * @param {string[]} args.hrefs
     * @param {string[]} args.texts
     * @param {(string | undefined)[]} [args.IDs]
     * @param {(string | undefined)[]} [args.classes]
     */
    add_anchors(
        args: {
            hrefs: string[],
            texts: string[],
            IDs?: (string | undefined)[],
            classes?: (string | undefined)[]
        })
    {
        const anchors = [];

        let bound_count = args.texts.length;

        for (let i = 0; i < args.texts.length; i++)
        {
            handle_max_bounds(bound_count);

            const anchor = create_text_elem(
                {
                    tag_name: "a",
                    parent: this.#chosen_elem,
                    text_content: args.texts[i],
                    append_before: newline_8_spaces_text()
                }
            );

            anchor.href = args.hrefs[i];

            if (args.IDs &&
                args.IDs[i] !== undefined)
                anchor.id = args.IDs[i]!;

            if (args.classes)
            {
                add_classes(
                    anchor,
                    args.classes as string[]
                );
            };

            anchors.push(anchor);
            add_debug_msg(
                {
                    msg: `Added anchor with textContent ${anchor.textContent}`,
                    lvl: "info"
                }
            );
        };

        return anchors;
    };

    /** add_anchors() but anchors open in a new window when activated
     *
     * Also, noreferrer attribute and a tooltip on hover
     *
     * Uses:
     * ```js
     * handle_max_bounds()
     * new Tab_Link_Secure()
     * add_classes()
     * add_debug_msg()
     * ```
     *
     * @param {Object} args
     * @param {string[]} args.hrefs
     * @param {string[]} args.texts
     * @param {(string | undefined)[]} [args.IDs]
     * @param {(string | undefined)[]} [args.classes]
     */
    add_tab_anchors(
        args: {
            hrefs: string[],
            texts: string[],
            IDs?: (string | undefined)[],
            classes?: (string | undefined)[]
        })
    {
        const tab_anchors = [];

        let bound_count = args.texts.length;

        for (let i = 0; i < args.texts.length; i++)
        {
            handle_max_bounds(bound_count);

            const tab_anchor = new Tab_Link_Secure(
                {
                    parent: this.#chosen_elem,
                    href: args.hrefs[i],
                    text_content: args.texts[i]
                }
            );

            if (args.IDs &&
                args.IDs[i] !== undefined)
                tab_anchor.link_elem.id = args.IDs[i]!;

            if (args.classes)
            {
                add_classes(
                    tab_anchor.link_elem,
                    args.classes as string[]
                );
            };

            tab_anchors.push(tab_anchor.link_elem);
            add_debug_msg(
                {
                    msg: `Added tab anchor with textContent ${tab_anchor.link_elem.textContent}`,
                    lvl: "info"
                }
            );
        };

        return tab_anchors;
    };
};