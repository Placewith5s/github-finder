import { add_debug_msg } from "./Better Web/better_web.mjs"


/** Meant to be used inside a loop
 * @param {string} args.api_url - With slash
 * @param {string} args.user
 * @param {string} args.repo_name
 * @param {string} args.GITHUB_TOKEN
 */
export const missing = async(
    args: {
        api_url: string,
        user: string,
        repo_name: string,
        GITHUB_TOKEN: string
    }
) =>
{
    const readme_url: string = `${args.api_url}repos/${args.user}/${args.repo_name}/readme`;

    add_debug_msg(
        {
            msg: "README repo URL: " + readme_url,
            lvl: "info"
        }
    );

    const readme_res: Response = await fetch(
        readme_url,
        {headers: {
            "Authorization": `Bearer ${args.GITHUB_TOKEN}`,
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