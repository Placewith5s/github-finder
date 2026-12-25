import { add_debug_msg } from "./Better Web/better_web.mjs"


/** Meant to be used inside a loop
 * @param {string} args.user
 * @param {string} args.repo_name
 * @param {string} args.default_branch
 * @param {string} args.folder_or_file_name - without a starting slash
 */
export const missing = async(
    args: {
        user: string,
        repo_name: string,
        default_branch: string,
        folder_or_file_name: string
    }
) =>
{
    const url: string = `https://raw.githubusercontent.com/${args.user}/${args.repo_name}/refs/heads/${args.default_branch}/${args.folder_or_file_name}`;

    add_debug_msg(
        {
            msg: `${args.folder_or_file_name} repo URL: ${url}`,
            lvl: "info"
        }
    );

    try
    {
        const res: Response = await fetch(
            url
        );

        if (!res.ok)
        {
            return true;
        };

        return false;
    }
    catch (err)
    {
        throw new Error(
            `Cannot get ${args.folder_or_file_name}: ${err}`
        );
    };
};