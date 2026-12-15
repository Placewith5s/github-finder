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
        console.info(
            `${identifier}Showing non-${args.what_log}`
        );
        return true;
    };

    console.info(
        `${identifier}Showing ${args.what_log}`
    );

    if (args.checked_data)
    {
        console.info(
            `${identifier}${args.found_msg ?? "Found"}`
        );
    }

    return false;
}