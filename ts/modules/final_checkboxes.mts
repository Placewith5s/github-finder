const identifier = "[final checkboxes]: ";


/** Creates a disabled checked checkbox if given checked boolean is `true`
 * 
 * @param {Object} args
 * @param {boolean} args.checked
 * @param {boolean} args.checked_data
 * @param {string} args.id
 * @param {HTMLElement} args.parent
 * @param {string} args.found_msg
 * @param {string} args.what_log
 * @returns {boolean} - Whether checkbox is NOT checked
 */
export const helper = (args: {checked: boolean, checked_data: boolean, id: string, parent: HTMLElement, found_msg: string, what_log: string}) =>
{
    if (!args.checked)
    {
        console.info(
            `${identifier}Showing non-${args.what_log}`
        );
        return true;
    };

    if (args.checked)
    {
        console.info(
            `${identifier}Showing ${args.what_log}`
        );

        if (args.checked_data)
        {
            console.info(
                `${identifier}${args.found_msg ?? "Found"}`
            );

            const checkbox: HTMLInputElement = document.createElement(
                "input"
            );
            
            checkbox.type = "checkbox";
            checkbox.id = args.id;
            checkbox.setAttribute("checked", "");
            checkbox.disabled = true;

            if (args.parent)
                args.parent.appendChild(checkbox);
        }

        return false;
    };
}