import * as missing_helper from "./missing_helper.mjs"


/**
 *
 * Calls:
 * ```js
 * missing_helper.missing()
 * ```
 *
 * @param {string} args.user
 * @param {string} args.default_branch
 */
export const missing = async(
    args: {
        user: string,
        default_branch: string
    }
) =>
{
    return await missing_helper.missing(
        {
            user: args.user,
            repo_name: ".github",
            default_branch: args.default_branch,
            folder_or_file_name: "CODE_OF_CONDUCT.md"
        }
    );
};