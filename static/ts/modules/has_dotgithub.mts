import { add_debug_msg } from "./Better Web/better_web.mjs"


/**
 * @returns {boolean}
 */
export const missing = async(repo: any) =>
{
    const found = repo["name"] === ".github" ? false : true;

    add_debug_msg(
        {
            msg: `github repo missing? ${!found}`,
            lvl: "info"
        }
    );

    return !found
};