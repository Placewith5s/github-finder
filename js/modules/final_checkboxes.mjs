const identifier = "[final checkboxes]: ";
export const helper = (args) => {
    if (args.checked) {
        console.info(`${identifier}Showing ${args.what_log} public repositories...`);
        if (args.checked_data) {
            console.info(`${identifier}${args.found_msg ?? "Found"}`);
            const checkbox = document.createElement("input");
            checkbox.type = "checkbox";
            checkbox.id = args.id;
            checkbox.setAttribute("checked", "");
            checkbox.disabled = true;
            if (args.parent)
                args.parent.appendChild(checkbox);
        }
    }
    else {
        console.info(`${identifier}Showing non-${args.what_log} public repositories...`);
    }
};
