export const current_year = new Date().getFullYear();


/**
 * @returns {string}
 */
export const set_get_license_name = (repo: any) =>
{
    let license_name: string = "";

    if (!repo["license"])
    {
        license_name = `No LICENSE file (Copyright ${repo["created_at"]}-${current_year} ${repo["owner"].login}. All Rights Reserved)`;
    }
    else
    {
        license_name = repo["license"].name;
    };

    return license_name;
};