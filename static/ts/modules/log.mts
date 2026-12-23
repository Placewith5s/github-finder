import { add_debug_msg } from "./Better Web/better_web.mjs"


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
        for (const option of select_elem.selectedOptions)
        {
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
    for (const elem of Object.values(elements))
    {
        add_debug_msg(
            {
                msg: identifier + "Loaded " + elem + " with id: " + elem.id,
                lvl: "info"
            }
        );
    };
};