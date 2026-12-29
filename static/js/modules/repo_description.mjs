/**
 * @returns {string}
 */
export const set_get_desc = (repo) => {
    let desc = "";
    if (repo["description"] === "null") {
        desc = "None";
    }
    else {
        desc = repo["description"];
    }
    ;
    return desc;
};
