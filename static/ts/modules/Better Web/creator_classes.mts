// Copyright 2026 Placewith5s. All Rights Reserved

import {
    Heading_Choice,
    List_Choice
} from "./shared_types.mjs";
import {
    Common_Adds
} from "./shared_classes.mjs";
import {
    Tab_Link_Secure,
    Improved_Image
} from "./single_creator_classes.mjs";
import { add_debug_msg, handle_max_bounds } from "./cross_env_helpers.mjs"
import {
    create_basic_elem,
    create_text_elem,
    add_classes,
    newline_text,
    newline_4_spaces_text,
    newline_8_spaces_text
} from "./helpers.mjs";

type Input_Type_Choice = "checkbox" | "radio" | "color" | "date" | "datetime-local" | "time" | "email" | "file" | "hidden" | "image" | "month" | "week" | "number" | "password" | "range" | "reset" | "search" | "submit" | "tel" | "text" | "url";


/**
 * @since v1.2.0-alpha
 */
export class Section extends Common_Adds
{
    section_elem;

    /**
     *
     * Uses:
     * ```js
     * create_basic_elem()
     * newline_4_spaces_text()
     * newline_text()
     * add_classes()
     * ```
     *
     * @param {Object} args
     * @param {HTMLElement} [args.parent]
     * @param {string} [args.id]
     * @param {(string | undefined)[]} [args.classes]
     */
    constructor (
        args: {
            parent?: HTMLElement,
            id?: string,
            classes?: (string | undefined)[]
        })
    {
        const section = create_basic_elem(
            {
                tag_name: "section",
                parent: args.parent,
                append_before: newline_4_spaces_text(),
                append_after: newline_text()
            }
        );
        super(section);
        this.section_elem = section;

        if (args.id)
            this.section_elem.id = args.id;

        if (args.classes)
        {
            add_classes(
                this.section_elem,
                args.classes as string[]
            );
        };
    };

    /** Creates a new heading auto parented to the section
     *
     * Calls:
     * ```js
     * create_text_elem()
     * newline_8_spaces_text()
     * add_classes()
     * Common_Adds.make_accessible()
     * add_debug_msg()
     * ```
     *
     * @typedef {"h2" | "h3" | "h4" | "h5" | "h6"} Heading_Choice
     * @param {Object} args
     * @param {Heading_Choice} args.heading_choice
     * @param {string} args.text_content
     * @param {(string | undefined)[]} [args.classes]
     */
    add_heading(
        args: {
            heading_choice: Heading_Choice,
            text_content: string,
            classes?: (string | undefined)[]
        })
    {
        const heading = create_text_elem(
            {
                tag_name: args.heading_choice,
                parent: this.section_elem,
                text_content: args.text_content,
                append_before: newline_8_spaces_text()
            }
        );

        if (args.classes)
        {
            add_classes(
                heading,
                args.classes as string[]
            );
        };

        this.make_accessible();

        add_debug_msg(
            {
                msg: `Added heading with id ${heading.id} and textContent: ${heading.textContent}`,
                lvl: "info"
            }
        );
        return heading;
    };

    /** Creates images auto parented to the section
     *
     * Uses:
     * ```js
     * handle_max_bounds()
     * new Improved_Image()
     * add_classes()
     * add_debug_msg()
     * ```
     *
     * @param {Object} args
     * @param {string[]} args.avif_srcset
     * @param {string[]} [args.webp_srcset]
     * @param {string[]} args.src
     * @param {string[]} args.alts
     * @param {(string | undefined)[]} [args.IDs]
     * @param {(string | undefined)[]} [args.classes]
     */
    add_images(
        args: {
            avif_srcset: string[],
            webp_srcset?: string[],
            src: string[],
            alts: string[],
            IDs?: (string | undefined)[],
            classes?: (string | undefined)[]
        })
    {
        const images = [];

        let bound_count = args.alts.length;

        for (let i = 0; i < args.alts.length; i++)
        {
            handle_max_bounds(bound_count);

            let image: Improved_Image;
            
            if (args.webp_srcset)
            {
                image = new Improved_Image(
                    {
                        parent: this.section_elem,
                        avif_srcset: args.avif_srcset[i],
                        webp_srcset: args.webp_srcset[i],
                        src: args.src[i],
                        alt: args.alts[i]
                    }
                );
            }
            else
            {
                image = new Improved_Image(
                    {
                        parent: this.section_elem,
                        avif_srcset: args.avif_srcset[i],
                        src: args.src[i],
                        alt: args.alts[i]
                    }
                );
            };

            if (args.IDs &&
                args.IDs[i] !== undefined)
                image.image_elem.id = args.IDs[i]!;

            if (args.classes)
            {
                add_classes(
                    image.image_elem,
                    args.classes as string[]
                );
            };

            images.push(image.image_elem);
            add_debug_msg(
                {
                    msg: `Added image with alt ${image.image_elem.alt}`,
                    lvl: "info"
                }
            );
        };

        return images;
    };

    /** Creates `select` with `options` auto parented to the section
     *
     * Uses:
     * ```js
     * new Select()
     * handle_max_bounds()
     * ```
     *
     * @param {Object} args
     * @param {string} args.descriptor
     * @param {string[]} args.texts
     * @param {(string | undefined)[]} [args.IDs]
     * @param {(string | undefined)[]} [args.classes]
     */
    add_select(
        args: {
            descriptor: string,
            texts: string[],
            IDs?: (string | undefined)[],
            classes?: (string | undefined)[]
        })
    {
        const select = new Select(
            {
                parent: this.section_elem,
                descriptor: args.descriptor
            }
        );

        let options: (HTMLOptionElement | undefined)[] = [];

        if (args.IDs)
        {
            options = select.add_options(
                {
                    texts: args.texts,
                    IDs: args.IDs
                }
            );
        }
        else
        {
            options = select.add_options(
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

                if (options &&
                    options[i] !== undefined)
                {
                    // typescript bs
                    //@ts-ignore
                    options[i].classList
                    .add(args.classes[i]!)
                }
            };
        };

        return select.select_elem;
    };
};


/**
 * @since v2.6.0-alpha
 */
export class Details
{
    details_elem;
    summary_elem: HTMLElement | undefined;
    p_elem: HTMLParagraphElement | undefined;

    /** Creates `details` parented to given parent
     *
     * Uses:
     * ```js
     * create_basic_elem()
     * newline_4_spaces_text()
     * newline_text()
     * add_classes()
     * ```
     *
     * @param {Object} args
     * @param {HTMLElement} [args.parent]
     * @param {string} [args.id]
     * @param {(string | undefined)[]} [args.classes]
     */
    constructor (
        args: {
            parent?: HTMLElement,
            id?: string,
            classes?: (string | undefined)[]
        })
    {
        this.details_elem = create_basic_elem(
            {
                tag_name: "details",
                parent: args.parent,
                append_before: newline_4_spaces_text(),
                append_after: newline_text()
            }
        );

        if (args.id)
            this.details_elem.id = args.id;

        if (args.classes)
        {
            add_classes(
                this.details_elem,
                args.classes as string[]
            );
        };
    };

    /** Creates `summary` auto parented to `details`
     *
     * Uses:
     * ```js
     * add_debug_msg()
     * create_text_elem()
     * newline_8_spaces_text()
     * add_classes()
     * ```
     *
     * @param {Object} args
     * @param {string} args.text_content
     * @param {string} [args.id]
     * @param {(string | undefined)[]} [args.classes]
     */
    add_summary(
        args: {
            text_content: string,
            id?: string,
            classes?: (string | undefined)[]
        })
    {
        if (this.summary_elem)
        {
            add_debug_msg(
                {
                    msg: `Summary for ${this.details_elem} with id ${this.details_elem.id} already created. Skipping...`,
                    lvl: "info"
                }
            );
            return;
        };

        this.summary_elem = create_text_elem(
            {
                tag_name: "summary",
                parent: this.details_elem,
                text_content: args.text_content,
                append_before: newline_8_spaces_text()
            }
        );

        if (args.id)
            this.summary_elem.id = args.id;

        if (args.classes)
        {
            add_classes(
                this.summary_elem,
                args.classes as string[]
            );
        };
    };

    /** Creates a paragraph auto parented to `details`
     *
     * Uses:
     * ```js
     * add_debug_msg()
     * create_text_elem()
     * newline_8_spaces_text()
     * add_classes()
     * ```
     *
     * @param {Object} args
     * @param {string} args.text_content
     * @param {string} [args.id]
     * @param {(string | undefined)[]} [args.classes]
     */
    add_paragraph(
        args: {
            text_content: string,
            id?: string,
            classes?: (string | undefined)[]
        })
    {
        if (this.p_elem)
        {
            add_debug_msg(
                {
                    msg: `Paragraph for ${this.details_elem} with id ${this.details_elem.id} already created. Skipping...`,
                    lvl: "info"
                }
            );
            return;
        };

        this.p_elem = create_text_elem(
            {
                tag_name: "p",
                parent: this.details_elem,
                text_content: args.text_content,
                append_before: newline_8_spaces_text()
            }
        );

        if (args.id)
            this.p_elem.id = args.id;

        if (args.classes)
        {
            add_classes(
                this.p_elem,
                args.classes as string[]
            );
        };
    };
};


/**
 * @since v2.6.0-alpha
 */
export class Select
{
    select_elem;
    /** @private */
    #label;

    /** Creates `select` parented to given parent
     *
     * Uses:
     * ```js
     * newline_4_spaces_text()
     * create_basic_elem()
     * newline_text()
     * add_classes()
     * ```
     *
     * @param {Object} args
     * @param {HTMLElement} [args.parent]
     * @param {string} args.descriptor
     * @param {(string | undefined)[]} [args.classes]
     */
    constructor (
        args: {
            parent?: HTMLElement,
            descriptor: string,
            classes?: (string | undefined)[]
        })
    {
        this.#label = document.createElement(
            "label"
        );

        this.#label.textContent = args.descriptor;

        if (args.parent)
        {
            args.parent.append(
                newline_4_spaces_text(),
                this.#label
            );
        };

        this.select_elem = create_basic_elem(
            {
                tag_name: "select",
                parent: args.parent,
                append_before: newline_4_spaces_text(),
                append_after: newline_text()
            }
        );

        if (args.classes)
        {
            add_classes(
                this.select_elem,
                args.classes as string[]
            );
        };

        this.#make_accessible();
    };

    /** @private */
    #make_accessible()
    {
        const clean_label_id: string = this.#label.textContent
        .toLowerCase()
        .replaceAll(" ", "-");

        if ((this.#label.htmlFor === clean_label_id &&
            this.select_elem.id === clean_label_id
        ))
        {
            console.warn(
                `Select with id ${this.select_elem.id} already accessible! Skipping...`
            );
            return;
        };

        this.#label.htmlFor = clean_label_id;
        this.select_elem.id = clean_label_id;
    };

    /** Creates `option`s auto parented to `select`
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
    add_options(
        args: {
            texts: string[],
            IDs?: (string | undefined)[],
            classes?: (string | undefined)[]
        })
    {
        const options = [];
        let bound_count = args.texts.length;

        for (let i = 0; i < args.texts.length; i++)
        {
            handle_max_bounds(bound_count);

            const option = create_text_elem(
                {
                    tag_name: "option",
                    parent: this.select_elem,
                    text_content: args.texts[i],
                    append_before: newline_8_spaces_text()
                }
            );

            if (args.IDs &&
                args.IDs[i] !== undefined)
                option.id = args.IDs[i]!;

            if (args.classes)
            {
                add_classes(
                    option,
                    args.classes as string[]
                );
            };

            options.push(option);
            add_debug_msg(
                {
                    msg: `Added option tag with textContent ${option.textContent}`,
                    lvl: "info"
                }
            );
        };

        return options;
    };
};


export class Form
{
    form_elem;

    /** Creates `form` parented to given parent
     *
     * Uses:
     * ```js
     * newline_4_spaces_text()
     * newline_text()
     * add_classes()
     * ```
     *
     * @param {Object} args
     * @param {HTMLElement} [args.parent]
     * @param {string} args.action
     * @param {string} args.method
     * @param {string} [args.id]
     * @param {(string | undefined)[]} [args.classes]
     */
    constructor (
        args: {
            parent?: HTMLElement,
            action: string,
            method: string,
            id?: string,
            classes?: (string | undefined)[]
        })
    {
        this.form_elem = document.createElement(
            "form"
        );

        this.form_elem.action = args.action;
        this.form_elem.method = args.method;

        if (args.id)
            this.form_elem.id = args.id;

        if (args.classes)
        {
            add_classes(
                this.form_elem,
                args.classes as string[]
            );
        };

        if (args.parent)
        {
            args.parent.append(
                newline_4_spaces_text(),
                this.form_elem,
                newline_text()
            );
        };
    };

    /** Creates inputs auto parented to `form`
     *
     * Uses:
     * ```js
     * handle_max_bounds()
     * add_classes()
     * newline_8_spaces_text() twice
     * newline_4_spaces_text()
     * add_debug_msg()
     * ```
     *
     * @typedef {"checkbox" | "radio" | "color" | "date" | "datetime-local" | "time" | "email" | "file" | "hidden" | "image" | "month" | "week" | "number" | "password" | "range" | "reset" | "search" | "submit" | "tel" | "text" | "url"} Input_Type_Choice
     * @since v3.6.0-alpha
     * @param {Object} args
     * @param {Input_Type_Choice[]} args.types
     * @param {boolean[]} args.required
     * @param {string[]} args.descriptors
     * @param {(number | undefined)[]} [args.min_lengths]
     * @param {(number | undefined)[]} [args.max_lengths]
     * @param {(string | undefined)[]} [args.placeholders]
     * @param {(AutoFill | undefined)[]} [args.auto_complete]
     * @param {(boolean | undefined)[]} [args.auto_correct]
     * @param {(string | undefined)[]} [args.classes]
     * @param {boolean} [args.add_name_fields]
     */
    add_inputs(
        args: {
            types: Input_Type_Choice[],
            required: boolean[],
            descriptors: string[],
            min_lengths?: (number | undefined)[],
            max_lengths?: (number | undefined)[],
            placeholders?: (string | undefined)[],
            auto_complete?: (AutoFill | undefined)[],
            auto_correct?: (boolean | undefined)[],
            classes?: (string | undefined)[],
            add_name_fields?: boolean
        })
    {
        const inputs = [];
        let bound_count = args.types.length;

        for (let i = 0; i < args.types.length; i++)
        {
            handle_max_bounds(bound_count);

            const label = document.createElement(
                "label",
            );
            const input_elem = document.createElement(
                "input"
            );

            label.textContent = args.descriptors[i];

            const clean_label_id: string = label.textContent
            .toLowerCase()
            .replaceAll(" ", "-");

            if ((label.htmlFor === clean_label_id &&
                input_elem.id === clean_label_id
            ))
            {
                console.warn(
                    `Input with id ${input_elem.id} already accessible! Skipping...`
                );
                return;
            };

            label.htmlFor = clean_label_id;
            input_elem.id = clean_label_id;

            if (args.types &&
                args.types[i] !== undefined)
            {
                input_elem.type = args.types[i];
            };

            if (args.required &&
                args.required[i] !== undefined)
            {
                input_elem.required = args.required[i];
            };

            if (args.min_lengths &&
                args.min_lengths[i] !== undefined)
            {
                input_elem.minLength = args.min_lengths[i]!;
            };
            
            if (args.max_lengths &&
                args.max_lengths[i] !== undefined)
            {
                input_elem.maxLength = args.max_lengths[i]!;
            };

            if (args.placeholders &&
                args.placeholders[i] !== undefined)
            {
                input_elem.placeholder = args.placeholders[i]!;
            };

            if (args.auto_complete &&
                args.auto_complete[i] !== undefined)
            {
                input_elem.autocomplete = args.auto_complete[i]!;
            };

            if (args.auto_correct &&
                args.auto_correct[i] !== undefined)
            {
                input_elem.autocorrect = args.auto_correct[i]!;
            };

            if (args.classes &&
                args.classes[i] !== undefined)
            {
                add_classes(
                    input_elem,
                    args.classes as string[]
                );
            };

            if (args.add_name_fields)
                input_elem.name = input_elem.id;

            this.form_elem.append(
                newline_8_spaces_text(),
                label,
                newline_8_spaces_text(),
                input_elem,
                newline_4_spaces_text()
            );

            inputs.push(input_elem);
            add_debug_msg(
                {
                    msg: `Added input tag with id ${input_elem.id} and textContent: ${input_elem.textContent}`,
                    lvl: "info"
                }
            );
        };

        return inputs;
    };
};


/**
 * @since v1.3.0-alpha
 */
export class List
{
    list_elem;

    /** Creates a chosen list parented to given parent
     *
     * ```js
     * create_basic_elem()
     * newline_4_spaces_text()
     * newline_text()
     * add_classes()
     * ```
     *
     * @typedef {"ol" | "ul"} List_Choice
     * @param {Object} args
     * @param {List_Choice} args.list_choice
     * @param {HTMLElement} [args.parent]
     * @param {string} [args.id]
     * @param {(string | undefined)[]} [args.classes]
     */
    constructor (
        args: {
            list_choice: List_Choice,
            parent?: HTMLElement,
            id?: string,
            classes?: (string | undefined)[]
        })
    {
        this.list_elem = create_basic_elem(
            {
                tag_name: args.list_choice,
                parent: args.parent,
                append_before: newline_4_spaces_text(),
                append_after: newline_text()
            }
        );

        if (args.id)
            this.list_elem.id = args.id;

        if (args.classes)
        {
            add_classes(
                this.list_elem,
                args.classes as string[]
            );
        };
    };

    /** Creates `li`s auto parented to the chosen list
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
    add_LIs(
        args: {
            texts: string[],
            IDs?: (string | undefined)[],
            classes?: (string | undefined)[]
        })
    {
        const lists = [];
        let bound_count = args.texts.length;

        for (let i = 0; i < args.texts.length; i++)
        {
            handle_max_bounds(bound_count);

            const list = create_text_elem(
                {
                    tag_name: "li",
                    parent: this.list_elem,
                    text_content: args.texts[i],
                    append_before: newline_8_spaces_text()
                }
            );

            if (args.IDs &&
                args.IDs[i] !== undefined)
                list.id = args.IDs[i]!;

            if (args.classes)
            {
                add_classes(
                    list,
                    args.classes as string[]
                );
            };

            lists.push(list);
            add_debug_msg(
                {
                    msg: `Added li tag with id ${list.id} and textContent: ${list.textContent}`,
                    lvl: "info"
                }
            );
        };

        return lists;
    };

    /** Creates an anchor to a given `li` parent (opens in current window)
     *
     * Uses:
     * ```js
     * create_text_elem()
     * newline_8_spaces_text()
     * add_classes()
     * add_debug_msg()
     * ```
     *
     * @param {Object} args
     * @param {HTMLLIElement} [args.li_parent]
     * @param {string} args.href
     * @param {string} args.text_content
     * @param {string} [args.id]
     * @param {(string | undefined)[]} [args.classes]
     */
    add_anchor(
        args: {
            li_parent?: HTMLLIElement,
            href: string,
            text_content: string,
            id?: string,
            classes?: (string | undefined)[]
        })
    {
        let anchor: HTMLAnchorElement;

        if (args.li_parent)
        {
            anchor = create_text_elem(
                {
                    tag_name: "a",
                    parent: args.li_parent,
                    text_content: args.text_content,
                    append_before: newline_8_spaces_text()
                }
            );
        }
        else
        {
            anchor = create_text_elem(
                {
                    tag_name: "a",
                    text_content: args.text_content,
                    append_before: newline_8_spaces_text()
                }
            );
        };

        if (args.id)
            anchor.id = args.id;

        if (args.classes)
        {
            add_classes(
                anchor,
                args.classes as string[]
            );
        };

        anchor.href = args.href;

        add_debug_msg(
            {
                msg: `Added anchor with id ${anchor.id} and textContent: ${anchor.textContent}`,
                lvl: "info"
            }
        );
        return anchor;
    };

    /** Creates an anchor to a given `li` parent (opens in a new window)
     *
     * Uses:
     * ```js
     * new Tab_Link_Secure()
     * add_classes()
     * add_debug_msg()
     * ```
     *
     * @param {Object} args
     * @param {HTMLLIElement} [args.li_parent]
     * @param {string} args.href
     * @param {string} args.text_content
     * @param {string} [args.id]
     * @param {(string | undefined)[]} [args.classes]
     */
    add_tab_anchor(
        args: {
            li_parent?: HTMLLIElement,
            href: string,
            text_content: string,
            id?: string,
            classes?: (string | undefined)[]
        })
    {
        let tab_anchor: Tab_Link_Secure;

        if (args.li_parent)
        {
            tab_anchor = new Tab_Link_Secure(
                {
                    parent: args.li_parent,
                    href: args.href,
                    text_content: args.text_content
                }
            );
        }
        else
        {
            tab_anchor = new Tab_Link_Secure(
                {
                    parent: args.li_parent,
                    href: args.href,
                    text_content: args.text_content
                }
            );
        };

        if (args.id)
            tab_anchor.link_elem.id = args.id;

        if (args.classes)
        {
            add_classes(
                tab_anchor.link_elem,
                args.classes as string[]
            );
        };

        add_debug_msg(
            {
                msg: `Added tab anchor with id ${tab_anchor.link_elem.id} and textContent: ${tab_anchor.link_elem.textContent}`,
                lvl: "info"
            }
        );
        return tab_anchor.link_elem;
    };
};


/**
 * @since v4.9.0-alpha
 */
export class Nav extends Common_Adds
{
    nav_elem;

    /** Creates `nav` parented to given parent
     *
     * ```js
     * create_basic_elem()
     * newline_4_spaces_text()
     * newline_text()
     * add_classes()
     * ```
     *
     * @param {Object} args
     * @param {HTMLElement} [args.parent]
     * @param {string} [args.id]
     * @param {(string | undefined)[]} [args.classes]
     */
    constructor (
        args: {
            parent?: HTMLElement,
            id?: string,
            classes?: (string | undefined)[]
        })
    {
        const nav = create_basic_elem(
            {
                tag_name: "nav",
                parent: args.parent,
                append_before: newline_4_spaces_text(),
                append_after: newline_text()
            }
        );
        super(nav);
        this.nav_elem = nav;

        if (args.id)
            this.nav_elem.id = args.id;

        if (args.classes)
        {
            add_classes(
                this.nav_elem,
                args.classes as string[]
            );
        };
    };
};


/**
 * @since v4.6.0-alpha
 */
export class Strong_Tags
{
    strong_elements;

    /** Creates `strong`s parented to given parents
     *
     * Uses:
     * ```js
     * handle_max_bounds()
     * add_debug_msg() twice
     * create_text_elem()
     * add_classes()
     * ```
     *
     * @param {Object} args
     * @param {HTMLElement[]} [args.parents]
     * @param {string[]} args.texts
     * @param {(string | undefined)[]} [args.IDs]
     * @param {(string | undefined)[]} [args.classes]
     */
    constructor(
        args: {
            parents?: HTMLElement[],
            texts: string[],
            IDs?: (string | undefined)[],
            classes?: (string | undefined)[]
        })
    {
        this.strong_elements = [];
        let bound_count = args.texts.length;

        for (let i = 0; i < args.texts.length; i++)
        {
            handle_max_bounds(bound_count);

            let strong_elem: HTMLElement;

            if (args.parents &&
                args.parents[i])
            {
                // ! Downside for an optional parent
                if (this.#is_heading(args.parents[i]))
                {
                    add_debug_msg(
                        {
                            msg: `Cannot apply strong tag for ${args.parents[i]} with id ${args.parents[i].id}. Skipping...`,
                            lvl: "info"
                        }
                    );
                    continue;
                };

                strong_elem = create_text_elem(
                    {
                        tag_name: "strong",
                        parent: args.parents[i],
                        text_content: args.texts[i]
                    }
                );
            }
            else
            {
                strong_elem = create_text_elem(
                    {
                        tag_name: "strong",
                        text_content: args.texts[i]
                    }
                );
            };

            if (args.IDs &&
                args.IDs[i] !== undefined)
                strong_elem.id = args.IDs[i]!;

            if (args.classes)
            {
                add_classes(
                    strong_elem,
                    args.classes as string[]
                );
            };

            this.strong_elements.push(strong_elem);
            add_debug_msg(
                {
                    msg: `Added strong tag with id ${strong_elem.id} and textContent: ${strong_elem.textContent}`,
                    lvl: "info"
                }
            );
        };
    };

    #is_heading(parent: HTMLElement): boolean
    {
        if (parent instanceof HTMLHeadingElement)
            return true;
        return false;
    };
};