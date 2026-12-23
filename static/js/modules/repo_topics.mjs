/**
 * @returns {string}
 */
export const set_get_topics = (repo) => {
    let topics = "";
    if (repo["topics"].length === 0) {
        topics = "null";
    }
    else {
        topics = repo["topics"];
    }
    ;
    return topics;
};
