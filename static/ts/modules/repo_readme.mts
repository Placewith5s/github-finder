import { add_debug_msg } from "./Better Web/better_web.mjs"


/** Meant to be used inside a loop
 * @param {string} args.user
 * @param {string} args.repo_name
 * @param {string} args.default_branch
 */
export const missing = async(
    args: {
        user: string,
        repo_name: string,
        default_branch: string
    }
) =>
{
    const readme_url: string = `https://raw.githubusercontent.com/${args.user}/${args.repo_name}/refs/heads/${args.default_branch}/README.md`;

    add_debug_msg(
        {
            msg: "README repo URL: " + readme_url,
            lvl: "info"
        }
    );

    try
    {
        const readme_res: Response = await fetch(
            readme_url
        );

        if (!readme_res.ok)
        {
            return true;
        };

        return false;
    }
    catch (err)
    {
        throw new Error(
            `Cannot get README: ${err}`
        );
    };
};