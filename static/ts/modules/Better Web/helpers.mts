// Copyright 2026 Placewith5s. All Rights Reserved

import { add_debug_msg, handle_max_bounds } from "./cross_env_helpers.mjs"
import {
    Heading_Choice
} from "./shared_types.mjs";
import {
    CONFIG
} from "./variables.mjs";

type CSS_Rel_Value = "stylesheet";
type Icon_Rel_Value = "icon" | "apple-touch-icon";
type Rel_Value = "dns-prefetch" | "preload" | "preconnect";
type Text_Elem_Choice = "a" | "button" | "li" | "p" | "span" | "li" | "strong" | "summary" | "option" | "label";


/**
 *
 * Uses:
 * ```js
 * handle_max_bounds()
 * add_debug_msg()
 * ```
 *
 * @since v0.7.0-alpha
 */
export const defer_scripts = () =>
{
    const SCRIPTS = document
    .querySelectorAll("script");
    
    let bound_count = SCRIPTS.length;

    for (const script of SCRIPTS) {
        handle_max_bounds(bound_count);

        if ((script.type === "module") ||
            (!script.async &&
            !script.defer)
        )
            continue;

        script.defer = true;
        add_debug_msg(
            {
                msg: `${script.nodeName} deferred`,
                lvl: "info"
            }
        );
    };
};


/** Creates and returns a text node meant for manual parenting
 *
 * Uses:
 * ```js
 * add_debug_msg()
 * ```
 *
 * @since v8.0.0-alpha
 * @param {string} data
 * @returns {Text}
 */
export const create_text = (data: string): Text =>
{
    if (!CONFIG.use_text_nodes)
    {
        add_debug_msg(
            {
                msg: "use_text_nodes is false",
                lvl: "info"
            }
        );
        // @ts-expect-error
        return;
    };

    const text: Text = document
    .createTextNode(data);
    return text;
};


/** Creates and returns a newline text node meant for manual parenting
 *
 * Uses:
 * ```js
 * add_debug_msg()
 * create_text()
 * ```
 *
 * @since v8.0.0-alpha
 * @returns {Text}
 */
export const newline_text = (): Text =>
{
    if (!CONFIG.use_text_nodes)
    {
        add_debug_msg(
            {
                msg: "use_text_nodes is false",
                lvl: "info"
            }
        );
        // @ts-expect-error
        return;
    };

    const nl: Text = create_text("\n");
    return nl;
};


/** Creates and returns (newline + 4 spaces) text node meant for manual parenting
 *
 * Uses:
 * ```js
 * add_debug_msg()
 * create_text()
 * ```
 *
 * @since v8.0.0-alpha
 * @returns {Text}
 */
export const newline_4_spaces_text = (): Text =>
{
    if (!CONFIG.use_text_nodes)
    {
        add_debug_msg(
            {
                msg: "use_text_nodes is false",
                lvl: "info"
            }
        );
        // @ts-expect-error
        return;
    };

    const nt4: Text = create_text("\n    ");
    return nt4;
};


/** Creates and returns (newline + 8 spaces) text node meant for manual parenting
 *
 * Uses:
 * ```js
 * add_debug_msg()
 * create_text()
 * ```
 *
 * @since v8.0.0-alpha
 * @returns {Text}
 */
export const newline_8_spaces_text = (): Text =>
{
    if (!CONFIG.use_text_nodes)
    {
        add_debug_msg(
            {
                msg: "use_text_nodes is false",
                lvl: "info"
            }
        );
        // @ts-expect-error
        return;
    };

    const nt8: Text = create_text("\n        ");
    return nt8;
};


/** Creates and returns (newline + 12 spaces) text node meant for manual parenting
 *
 * Uses:
 * ```js
 * add_debug_msg()
 * create_text()
 * ```
 *
 * @since v8.0.0-alpha
 * @returns {Text}
 */
export const newline_12_spaces_text = (): Text =>
{
    if (!CONFIG.use_text_nodes)
    {
        add_debug_msg(
            {
                msg: "use_text_nodes is false",
                lvl: "info"
            }
        );
        // @ts-expect-error
        return;
    };

    const nt12: Text = create_text("\n            ");
    return nt12;
};


/** Creates an HTML element with given parent, optional ID, and optional classes
 *
 * Uses:
 * ```js
 * add_classes()
 * ```
 *
 * @since v1.4.0-alpha
 * @param {Object} args
 * @param {keyof HTMLElementTagNameMap} args.tag_name
 * @param {HTMLElement} [args.parent]
 * @param {string} [args.id]
 * @param {(string | undefined)[]} [args.classes]
 * @param {Text} [args.append_before] - Text node support
 * @param {Text} [args.append_after] - Text node support
 */
export const create_basic_elem = <TAG extends keyof HTMLElementTagNameMap>(
    args: {
        tag_name: TAG,
        parent?: HTMLElement,
        id?: string,
        classes?: (string | undefined)[],
        append_before?: Text,
        append_after?: Text
    }) =>
{
    const common_elem = document.createElement(
        args.tag_name
    );

    if (args.id)
        common_elem.id = args.id;

    if (args.classes)
    {
        add_classes(
            common_elem,
            args.classes as string[]
        )
    };

    if (args.parent)
    {
        if (args.append_before &&
            args.append_after)
        {
            args.parent.append(
                args.append_before,
                common_elem,
                args.append_after
            );
        }
        else if (args.append_before)
        {
            args.parent.append(
                args.append_before,
                common_elem
            );
        }
        else if (args.append_after)
        {
            args.parent.append(
                common_elem,
                args.append_after
            );
        }
        else
        {
            args.parent.append(
                common_elem
            );
        };
    };

    return common_elem;
};


/** create_basic_elem() plus textContent
 *
 * Uses:
 * ```js
 * add_classes()
 * ```
 *
 * @typedef {"a" | "button" | "li" | "p" | "span" | "strong" | "summary" | "option" | "label"} Text_Elem_Choice
 * @typedef {"h2" | "h3" | "h4" | "h5" | "h6"} Heading_Choice
 * @since v1.4.0-alpha
 * @param {Object} args
 * @param {Text_Elem_Choice | Heading_Choice} args.tag_name
 * @param {HTMLElement} [args.parent]
 * @param {string} args.text_content
 * @param {string} [args.id]
 * @param {(string | undefined)[]} [args.classes]
 * @param {Text} [args.append_before] - Text node support
 * @param {Text} [args.append_after] - Text node support
 * @throws {Error} - If you did not create an element with textContent
 */
export const create_text_elem = <TAG extends Text_Elem_Choice | Heading_Choice>(
    args: {
        tag_name: TAG,
        parent?: HTMLElement,
        text_content: string,
        id?: string,
        classes?: (string | undefined)[],
        append_before?: Text,
        append_after?: Text
    }) =>
{
    const common_elem = document.createElement(
        args.tag_name
    );

    if (typeof common_elem.textContent !== "string")
    {
        throw new Error(
            `Given tag name with id ${common_elem.id} doesn't have textContent: ${common_elem.tagName}`
        );
    };

    common_elem.textContent = args.text_content;

    if (args.id)
        common_elem.id = args.id;

    if (args.classes)
    {
        add_classes(
            common_elem,
            args.classes as string[]
        )
    };

    if (args.parent)
    {
        if (args.append_before &&
            args.append_after)
        {
            args.parent.append(
                args.append_before,
                common_elem,
                args.append_after
            );
        }
        else if (args.append_before)
        {
            args.parent.append(
                args.append_before,
                common_elem
            );
        }
        else if (args.append_after)
        {
            args.parent.append(
                common_elem,
                args.append_after
            );
        }
        else
        {
            args.parent.append(
                common_elem
            );
        };
    };

    return common_elem;
};


/**
 *
 * Uses:
 * ```js
 * create_text()
 * newline_text()
 * add_debug_msg()
 * ```
 *
 * @typedef {"stylesheet"} CSS_Rel_Value
 * @typedef {"dns-prefetch" | "preload" | "preconnect"} Rel_Value
 * @since v1.9.0-alpha
 * @param {string} file_name
 * @param {Object} [options]
 * @param {CSS_Rel_Value | Rel_Value} [options.rel_value]
 * @param {boolean} [options.child_of_body]
 */
export const connect_css = (
    file_name: string,
    options?: {
        rel_value?: CSS_Rel_Value | Rel_Value,
        child_of_body?: boolean
    }) =>
{
    const css_link = document.createElement(
        "link"
    );
    css_link.href = file_name;
    css_link.rel = options?.rel_value ?? "stylesheet";

    if (options?.child_of_body)
    {
        document.body
        .append(
            create_text("    "),
            css_link,
            newline_text()
        );
    }
    else
    {
        document.head
        .append(
            create_text("    "),
            css_link,
            newline_text()
        );
    };

    add_debug_msg(
        {
            msg: `Connected CSS file with href ${css_link.href}`,
            lvl: "log"
        }
    );
};


/**
 *
 * Uses:
 * ```js
 * create_text()
 * newline_text()
 * add_debug_msg()
 * ```
 *
 * @typedef {"icon" | "apple-touch-icon"} Icon_Rel_Value
 * @typedef {"dns-prefetch" | "preload" | "preconnect"} Rel_Value
 * @since v2.0.0-alpha
 * @param {string} file_name
 * @param {Object} [options]
 * @param {Icon_Rel_Value | Rel_Value} [options.rel_value]
 */
export const connect_icon = (
    file_name: string,
    options?: {
        rel_value?: Icon_Rel_Value | Rel_Value
    }) =>
{
    const icon_link = document.createElement(
        "link"
    );
    icon_link.href = file_name;
    icon_link.rel = options?.rel_value ?? "icon";

    document.head
    .append(
        create_text("    "),
        icon_link,
        newline_text()
    );

    add_debug_msg(
        {
            msg: `Connected icon file with href ${icon_link.href}`,
            lvl: "log"
        }
    );
};


/** Creates HTML classes to a given HTML element
 *
 * Uses:
 * ```js
 * handle_max_bounds()
 * ```
 *
 * @since v6.0.0-alpha
 * @param {HTMLElement} elem
 * @param {string[]} classes - Skips undefined
 */
export const add_classes = (elem: HTMLElement, classes: (string[])) =>
{
    let bound_count = classes.length;

    for (const v of classes)
    {
        handle_max_bounds(bound_count);

        if (v !== undefined)
            elem.classList.add(v);
    };
};


/** Removes a given HTML element
 *
 * Uses:
 * ```js
 * add_debug_msg()
 * ```
 *
 * @since v6.2.0-alpha
 * @param {HTMLElement} elem
 */
export const delete_elem = (elem: HTMLElement) =>
{
    elem.remove();
    add_debug_msg(
        {
            msg: `Deleted ${elem} with id ${elem.id}`,
            lvl: "info"
        }
    );
};


/**
 *
 * Uses:
 * ```js
 * handle_max_bounds()
 * ```
 *
 * @since v9.4.0-alpha
 * @param {HTMLSelectElement} select_elem
 * @param {(option: HTMLOptionElement) => any} func_call
 */
export const multiple_selection_loop = (
    select_elem: HTMLSelectElement,
    func_call: (option: HTMLOptionElement) => any
) =>
{
    let bound_count = select_elem.selectedOptions.length;

    for (const option of select_elem.selectedOptions)
    {
        handle_max_bounds(bound_count);
        func_call(option);
    };
};


/** Log the HTML document this script is connected to
 * @since v7.2.0-alpha
 * @param {number} [delay] - Default: 5 seconds (5000)
 */
export const log_html_document = (delay?: number) =>
{
    if (!delay)
        delay = 5000;

    setTimeout(() =>
    {
        console.log(
            document.documentElement
            .outerHTML
        );
    }, delay);
};


/** Download the HTML document this script is connected to
 * @since v9.0.0-alpha
 * @param {number} [delay] - Default: 5 seconds (5000)
 */
export const download_html_document = (delay?: number) =>
{
    if (!delay)
        delay = 5000;

    setTimeout(() =>
    {
        const anchor = document.createElement(
            "a"
        );

        anchor.href = URL.createObjectURL(
            new Blob(
                ["<!DOCTYPE html>\n" + document.documentElement.outerHTML],
                { type: "text/html" }
            )
        );
        anchor.download = document.title
        .toLowerCase()
        .replaceAll(" ", "-") + ".html";
        anchor.click();
    }, delay);
};