// Copyright 2026 Placewith5s. All Rights Reserved

import {
    Optimized_Images
} from "./optimizer_classes.mjs";
import {
    defer_scripts
} from "./helpers.mjs";

export {
    Optimized_Images
} from "./optimizer_classes.mjs";
export {
    Tab_Link_Secure,
    Improved_Image
} from "./single_creator_classes.mjs"
export {
    Section,
    List,
    Details,
    Select,
    Form,
    Strong_Tags,
    Nav
} from "./creator_classes.mjs";
export {
    add_debug_msg,
    check_empty_strings,
    handle_max_bounds
} from "./cross_env_helpers.mjs"
export {
    defer_scripts,
    create_basic_elem,
    create_text_elem,
    connect_css,
    connect_icon,
    add_classes,
    delete_elem,
    log_html_document,
    create_text,
    newline_text,
    newline_4_spaces_text,
    newline_8_spaces_text,
    newline_12_spaces_text,
    download_html_document,
    multiple_selection_loop
} from "./helpers.mjs";
export {
    CONFIG
} from "./variables.mjs";


/**
 * @since v0.2.0-alpha
 */
export class Better_Web
{
    /** Calls:
     * ```js
     * Optimized_Images.all()
     * defer_scripts()
     * ```
     */
    constructor ()
    {
        this.main();
    };

    /** (auto called)
     */
    main()
    {
        new Optimized_Images()
        .all()
        defer_scripts();
    };
};