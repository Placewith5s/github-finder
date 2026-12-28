import { add_debug_msg } from "./Better Web/better_web.mjs";

const identifier = "[not checked]: ";


/**
 * @param {Object} args
 * @param {boolean} args.checked
 * @param {string} args.checked_data
 * @param {string} args.found_msg
 * @param {string} args.what_log
 * @returns {boolean} - Whether checkbox is NOT checked
 */
export const helper = (args: {
    checked: boolean,
    checked_data: string,
    found_msg: string,
    what_log: string}
) =>
{
    if (!args.checked)
    {
        add_debug_msg(
            {
                msg: `${identifier}Showing non-${args.what_log}`,
                lvl: "info"
            }
        );
        return true;
    };

    add_debug_msg(
        {
            msg: `${identifier}Showing ${args.what_log}`,
            lvl: "info"
        }
    );

    if (args.checked_data)
    {
        add_debug_msg(
            {
                msg: `${identifier}${args.found_msg ?? "Found"}`,
                lvl: "info"
            }
        );
    }

    return false;
}