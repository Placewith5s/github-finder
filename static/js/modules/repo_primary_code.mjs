/**
 * @returns {string}
 */
export const set_get_language = (repo) => {
    let language = "";
    if (!repo["language"]) {
        language = "None";
    }
    else {
        language = repo["language"];
    }
    ;
    return language;
};
