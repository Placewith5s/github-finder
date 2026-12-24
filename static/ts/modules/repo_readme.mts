import * as missing_helper from "./missing_helper.mjs"


/** Meant to be used inside a loop
 * 
 * Calls:
 * ```js
 * missing_helper.missing()
 * ```
 * 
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
    return missing_helper.missing(
        {
            user: args.user,
            repo_name: args.repo_name,
            default_branch: args.default_branch,
            folder_or_file_name: "README.md"
        }
    );
};