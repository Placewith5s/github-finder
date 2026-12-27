import { add_debug_msg } from "./Better Web/better_web.mjs"


/**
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
            url,
            {signal: AbortSignal.timeout(10000)}
        );

        if (!res.ok)
        {
            return true;
        };

        return false;
    }
    catch (err)
    {
        //@ts-ignore
        if (err.name === "TimeoutError")
        {
            throw new Error(
                `Timeout response! URL ${url}: ${err}`
            );
        }
        else
        {
            throw new Error(
                `Cannot get ${args.folder_or_file_name}: ${err}`
            );
        };
    }
    finally
    {
        return;
    };
};