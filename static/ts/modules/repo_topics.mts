/**
 * @returns {string}
 */
export const set_get_topics = (repo: any) =>
{
    let topics: string = "";

    if (repo["topics"].length === 0)
    {
        topics = "⚠️ None";
    }
    else
    {
        topics = repo["topics"];
    };

    return topics;
};