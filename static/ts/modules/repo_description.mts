/**
 * @returns {string}
 */
export const set_get_desc = (repo: any) =>
{
    let desc: string = "";

    if (repo["description"] === "null")
    {
        desc = "None";
    }
    else
    {
        desc = repo["description"];
    };

    return desc;
};