import { CONFIG } from "./variables.mjs";


/** Creates a debug message. Visible when debug mode is enabled
 * @since v2.3.0-alpha
 * @param {Object} args
 * @param {string} [args.msg]
 * @param {"assert" | "info" | "log"} [args.lvl]
 * @param {boolean} [args.condition]
 */
export const add_debug_msg = (
    args: {
        msg?: string,
        lvl?: "assert" | "info" | "log",
        condition?: boolean
    }) =>
{
    if (CONFIG.debug_mode)
    {
        switch (args.lvl)
        {
            case "assert":
            {
                console.assert(args.condition);
                break;
            };
            case "info":
            {    
                console.info(args.msg);
                break;
            };
            case "log":
            {    
                console.log(args.msg);
                break;
            };
            default:
            {    
                console.info(args.msg);
                break;
            };
        };
    };
};


/**
 *
 * Uses:
 * ```js
 * add_debug_msg()
 * handle_max_bounds()
 * ```
 *
 * @since v0.6.0-alpha
 * @param {Object} strings
 */
export const check_empty_strings = (strings: {}) =>
{
    add_debug_msg(
        {
            msg: `${strings}`,
            lvl: "log"
        }
    );

    if (Object.keys(strings).length === 0)
        return;

    let bound_count = Object.entries(strings).length;

    for (const [key, value] of Object.entries(strings))
    {
        handle_max_bounds(bound_count);

        if (typeof value === "string" &&
            value.trim() === "")
        {
            console.warn(
                `Caught string is empty: ${key}`
            );
        };
    };
};


/** Rule 2 friendly (rule 2 from the power of 10)
 * @since v1.0.0-beta
 * @param {number} bound_count - NOT constant
 * @throws {Error}
 */
export const handle_max_bounds = (bound_count: number) =>
{
    if (bound_count >= CONFIG.max_bounds)
    {
        throw new Error(
            `max bounds: ${CONFIG.max_bounds}! Consider increasing it`
        );
    };
};