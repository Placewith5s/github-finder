/**
 * @returns {string}
 */
export const set_get_language = (repo: any) =>
{
    let language: string = "";

    if (!repo["language"])
    {
        language = "None";
    }
    else
    {
        language = repo["language"];
    };

    return language;
};