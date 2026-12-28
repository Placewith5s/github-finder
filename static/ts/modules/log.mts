import { add_debug_msg, handle_max_bounds } from "./Better Web/better_web.mjs"


/** Logs disabled/enabled based on selectedOptions's length
 *
 * Calls:
 *
 * ```js
 * add_debug_msg()
 * ```
 * @param {HTMLSelectElement} select_elem
 * @param {string} [identifier]
 */
export const log_is_select_enabled = (
    select_elem: HTMLSelectElement,
    identifier?: string
) =>
{
    add_debug_msg(
        {
            msg: `${identifier ?? `[${select_elem}]: `} ${select_elem.selectedOptions.length > 0 ? "enabled" : "disabled"}`,
            lvl: "info"
        }
    );
};


/** Uses a change event listener and logs: "Selected {HTML ID without hyphens} value(s) option.value"
 *
 * Calls:
 *
 * ```js
 * add_debug_msg()
 * ```
 * @param {HTMLSelectElement} select_elem
 * @param {string} [identifier]
 */
export const log_multiple_selection = (
    select_elem: HTMLSelectElement,
    identifier?: string
) =>
{
    select_elem.addEventListener("change", () =>
    {
        let bound_count = select_elem.selectedOptions.length;

        for (const option of select_elem.selectedOptions)
        {
            handle_max_bounds(bound_count);

            add_debug_msg(
                {
                    msg: `${identifier}Selected ${select_elem.id.replaceAll("-", " ")} value(s): ${option.value}`,
                    lvl: "info"
                }
            );
        };
    });
};


/** Logs: "Loaded element with id: ID"
 *
 * Calls:
 *
 * ```js
 * add_debug_msg()
 * ```
 * @param {Object} elements
 * @param {string} [identifier]
 */
export const log_elements = (
    elements: Object,
    identifier?: string
) =>
{
    let bound_count = Object.values(elements).length;

    for (const elem of Object.values(elements))
    {
        handle_max_bounds(bound_count);

        add_debug_msg(
            {
                msg: identifier + "Loaded " + elem + " with id: " + elem.id,
                lvl: "info"
            }
        );
    };
};