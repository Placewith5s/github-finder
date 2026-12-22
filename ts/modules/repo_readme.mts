import { add_debug_msg } from "./Better Web/better_web.mjs"


/** Meant to be used inside a loop
 * @param {string} api_url - With slash
 * @param {string} user
 * @param {string} repo_name
 */
export const missing = async(api_url: string, user: string, repo_name: string) =>
{
    const readme_url: string = `${api_url}repos/${user}/${repo_name}/readme`;

    add_debug_msg(
        {
            msg: "README repo URL: " + readme_url,
            lvl: "info"
        }
    );

    const readme_res: Response = await fetch(
        readme_url,
        {headers: {
            "Authorization": `Bearer ${GITHUB_TOKEN}`,
            "X-GitHub-Api-Version": "2026-03-10"
        }}
    );

    if (!readme_res.ok &&
        readme_res.status === 404)
    {
        return true;
    };

    return false;
};