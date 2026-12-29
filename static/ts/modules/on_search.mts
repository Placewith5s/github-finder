import {
    CONFIG,
    add_debug_msg,
    Details,
    create_text_elem,
    Tab_Link_Secure,
    handle_max_bounds
} from "./Better Web/better_web.mjs"
import { log_is_select_enabled } from "./log.mjs";
import { set_get_license_name } from "./repo_licenses.mjs"
import { set_get_topics } from "./repo_topics.mjs"
import { set_get_language } from "./repo_primary_code.mjs"
import { set_get_desc } from "./repo_description.mjs"
import { get_issues } from "./repo_open_issues.mjs"
import * as not_checked from "./not_checked.mjs";
import * as repo_readme from "./repo_readme.mjs"
import { Optional_Elements } from "./declarations/interfaces.mjs"

const identifier: string = "[on search]: ";
const api_url: string = "https://api.github.com/";
const repo_start_id: string = "repo-";


/** Returns false when response isn't 200
 * @param {Object} args
 * @param {HTMLParagraphElement} args.repo_count - Updates total repositories text
 * @param {HTMLParagraphElement} args.loading_text
 * @param {HTMLElement} args.repo_results - Updates aria-labelledby
 * @param {HTMLInputElement} args.finder - Returns if empty after trim
 * @param {Optional_Elements} args.optional_elements
 * @param {HTMLHeadingElement} args.repo_results_heading - Updates id
 * @param {HTMLButtonElement} args.toggle_all_btn - Disabled property handling
 * @param {HTMLButtonElement} args.search_btn - Disabled property handling
 * @param {HTMLParagraphElement} args.repo_without_readme_count
 * @param {HTMLImageElement} args.user_avatar_icon
 * @param {HTMLParagraphElement} args.repo_without_topics_count
 */
export const on_search = async(args: {
    repo_count: HTMLParagraphElement,
    loading_text: HTMLParagraphElement,
    repo_results: HTMLElement,
    finder: HTMLInputElement,
    optional_elements: Optional_Elements,
    repo_results_heading: HTMLHeadingElement,
    toggle_all_btn: HTMLButtonElement,
    search_btn: HTMLButtonElement,
    repo_without_readme_count: HTMLParagraphElement,
    user_avatar_icon: HTMLImageElement,
    repo_without_topics_count: HTMLParagraphElement
}) =>
{
    if (!args.finder ||
        !args.loading_text ||
        !args.optional_elements ||
        !args.repo_count ||
        !args.repo_results ||
        !args.repo_results_heading ||
        !args.repo_without_readme_count ||
        !args.repo_without_topics_count ||
        !args.search_btn ||
        !args.toggle_all_btn ||
        !args.user_avatar_icon)
    {
        throw new Error(`${identifier}Missing parameters!`);
    };

    let total_repos = 0;
    let total_repos_without_readme = 0;
    let total_repos_without_topics = 0;

    // resets
    args.user_avatar_icon.src = "";
    args.user_avatar_icon.alt = "Showing user's avatar";
    
    args.repo_count.textContent = `Repository count: ${total_repos}`;
    args.repo_without_readme_count
    .textContent = `Repositories missing README: ${total_repos_without_readme}`;
    args.repo_without_topics_count
    .textContent = `Repositories missing topics: ${total_repos_without_topics}`;

    args.loading_text.hidden = true;
    args.user_avatar_icon.hidden = true;
    // -----------------------------------------------------------------------------

    // clear old search results
    const old_elements = args.repo_results
    .querySelectorAll("details");

    if (old_elements.length > 0)
    {
        add_debug_msg(
            {
                msg: identifier + "Clearing old search results...",
                lvl: "info"
            }
        );

        let bound_count = old_elements.length;

        for (const old_elem of old_elements)
        {
            handle_max_bounds(bound_count);

            args.repo_results.removeChild(
                old_elem
            );
        };
    };
    // --------------------------------------------------------------
    
    if (args.finder.value.trim() === "")
        return;

    args.search_btn.disabled = true;
    args.toggle_all_btn.disabled = true;

    const user: string = args.finder.value;

    add_debug_msg(
        {
            msg: `${identifier}User searched: ${user}`,
            lvl: "info"
        }
    );
    add_debug_msg(
        {
            //@ts-expect-error
            msg: `Per page: ${args.optional_elements.per_page.value}`,
            lvl: "info"
        }
    );

    let data;

    const handle_response_err = () =>
    {
        const err_text: string = "error";
        args.repo_results.setAttribute(
            "aria-labelledby", err_text
        );
        args.repo_results_heading
        .textContent = err_text.toUpperCase();
        args.repo_results_heading.id = err_text;
        args.toggle_all_btn.disabled = false;
        args.search_btn.disabled = false;
    };

    try
    {
        const res: Response = await fetch(
            //@ts-expect-error
            `${api_url}users/${user}/repos?per_page=${args.optional_elements.per_page.value}`,
            {signal: AbortSignal.timeout(10000)}
        );

        if (!res.ok)
        {
            alert(
                `Invalid response! Please try again later! Error code: ${res.status}`
            );
            handle_response_err();
            return false;
        };

        data = await res.json();
    }
    catch (err)
    {
        //@ts-ignore
        if (err.name === "TimeoutError")
        {
            handle_response_err();
            throw new Error(
                `${identifier}Timeout response: ${err}`
            );
        }
        else
        {
            handle_response_err();
            throw new Error(
                `Cannot get repositories! URL ${api_url} for user ${user}: ${err}`
            );
        };
    };

    const new_heading_text = "Repository Results For " + user;
    const accessible_heading_id: string = new_heading_text
    .toLowerCase()
    .replaceAll(" ", "-") + "-heading";

    args.repo_results_heading
    .textContent = new_heading_text;
    args.repo_results.setAttribute(
        "aria-labelledby", accessible_heading_id
    );
    args.repo_results_heading.id = accessible_heading_id;

    args.loading_text.hidden = false;
    args.loading_text.textContent = "Loading...";

    /** @type {number} */
    let data_bound_count = data.length;

    repo_loop: for (const repo of data)
    {
        handle_max_bounds(data_bound_count);

        // set once
        if (args.user_avatar_icon.src !== `${repo["owner"].avatar_url}`)
        {
            args.user_avatar_icon.src = `${repo["owner"].avatar_url}`;
            args.user_avatar_icon.alt = `Showing ${user}'s avatar`;
        };

        args.loading_text.textContent = `Getting ${repo["name"]} details...`;

        add_debug_msg(
            {
                msg: repo
            }
        );

        log_is_select_enabled(
            //@ts-expect-error
            args.optional_elements.lang_filter,
            identifier + "Language filter:"
        );
        
        let lang_matches = true;
        let lang_filter_bound_count = args.optional_elements.lang_filter!
        .selectedOptions.length;
        
        for (const option of args.optional_elements.lang_filter!
            .selectedOptions)
        {
            handle_max_bounds(lang_filter_bound_count);

            lang_matches = false;

            if (!option.value)
            {
                add_debug_msg(
                    {
                        msg: `${identifier}Defaulting to all coding languages...`,
                        lvl: "info"
                    }
                );
                lang_matches = true;
                break;
            };
            
            if (repo["language"] === option.value)
            {
                lang_matches = true;
                break;
            };
        };

        if (!lang_matches)
        {
            add_debug_msg(
                {
                    msg: `${identifier}Attempting to not show: ${repo["language"]}...`,
                    lvl: "info"
                }
            );
            continue repo_loop;
        };

        if (not_checked.helper({
            //@ts-expect-error
            checked: args.optional_elements.show_forked.checked,
            checked_data: repo["fork"],
            found_msg: "Public repo fork found",
            what_log: "forked public repositories..."
        }) && repo["fork"]) continue;
        if (not_checked.helper({
            //@ts-expect-error
            checked: args.optional_elements.show_archived.checked,
            checked_data: repo["archived"],
            found_msg: "Public repo archive found",
            what_log: "archived public repositories..."
        }) && repo["archived"]) continue;
        if (not_checked.helper({
            //@ts-expect-error
            checked: args.optional_elements.show_templates.checked,
            checked_data: repo["is_template"],
            found_msg: "Public repo template found",
            what_log: "template public repositories..."
        }) && repo["is_template"]) continue;
        if (not_checked.helper({
            //@ts-expect-error
            checked: args.optional_elements.show_mirror.checked,
            checked_data: repo["mirror_url"],
            found_msg: "Public repo mirror found",
            what_log: "mirror public repositories..."
        }) && repo["mirror_url"]) continue;
        // ------------------------------------------

        total_repos ++;

        const repo_info = new Details(
            {
                id: `${repo["name"]}-${repo_start_id}info`,
                classes: ["spaced-top"]
            }
        );
        CONFIG.fragment.append(
            repo_info.details_elem
        );

        repo_info.add_summary(
            {
                text_content: repo["name"],
                id: `${repo["name"]}-${repo_start_id}title`
            }
        );

        if (repo["archived"])
        {
            repo_info.summary_elem!
            .textContent += " 🗃️";
            repo_info.summary_elem!
            .style = "border: 0.05rem solid var(--fg)";
        }
        else if (repo["fork"])
        {
            repo_info.summary_elem!
            .textContent += " 🍴";
            repo_info.summary_elem!
            .style = "border: 0.05rem solid var(--fg)";
        }
        else if (repo["is_template"])
        {
            repo_info.summary_elem!
            .textContent += " [TEMPLATE]";
            repo_info.summary_elem!
            .style = "border: 0.05rem solid var(--fg)";
        }
        else if (repo["mirror_url"])
        {
            repo_info.summary_elem!
            .textContent += " 🪞";
            repo_info.summary_elem!
            .style = "border: 0.05rem solid var(--fg)";
        };

        const repo_desc = set_get_desc(repo);
        repo_info.add_paragraph(
            {
                text_content: `Description: ${repo_desc}`,
                id: `${repo["name"]}-${repo_start_id}desc`
            }
        );

        const topics = set_get_topics(repo);

        if (topics === "⚠️ None")
        {
            total_repos_without_topics++;
            repo_info.summary_elem!
            .textContent += " [NO TOPICS]";
        };

        const repo_topics = create_text_elem(
            {
                tag_name: "p",
                parent: repo_info.details_elem,
                text_content: `Topics: ${topics}`,
                id: `${repo["name"]}-${repo_start_id}topics`
            }
        );

        const primary_code = set_get_language(repo);
        const repo_primary_lang = create_text_elem(
            {
                tag_name: "p",
                parent: repo_info.details_elem,
                text_content: `Primary Code Language: ${primary_code}`,
                id: `${repo["name"]}-${repo_start_id}primary-lang`
            }
        );

        const license_name = set_get_license_name(
            repo
        );
        const repo_license_name = create_text_elem(
            {
                tag_name: "p",
                parent: repo_info.details_elem,
                text_content: `License: ${license_name}`,
                id: `${repo["name"]}-${repo_start_id}license-name`
            }
        );

        const repo_default_branch = create_text_elem(
            {
                tag_name: "p",
                parent: repo_info.details_elem,
                text_content: `Default Branch: ${repo["default_branch"]}`
            }
        );

        const repo_issues_left = create_text_elem(
            {
                tag_name: "p",
                parent: repo_info.details_elem,
                text_content: `Issues left: ${get_issues(repo)}`
            }
        );

        args.loading_text.textContent = `Attempting to get details for ${repo["name"]}...`;

        const is_readme_missing = await repo_readme
        .missing(
            {
                user: user,
                repo_name: repo["name"],
                default_branch: repo["default_branch"]
            }
        );

        if (typeof is_readme_missing === "string")
        {
            handle_response_err();
            throw new Error(is_readme_missing);
        };

        if (is_readme_missing)
        {
            total_repos_without_readme ++;
            repo_info.summary_elem!
            .textContent += " [NO README.md]";

            const repo_add_readme_url_holder = create_text_elem(
                {
                    tag_name: "p",
                    parent: repo_info.details_elem,
                    text_content: "New README.md shortcut: ",
                    id: `${repo["name"]}-add-readme`
                }
            );

            const utm_source = "github-finder";

            const repo_add_readme_url = new Tab_Link_Secure(
                {
                    parent: repo_add_readme_url_holder,
                    href: `https://github.com/${user}/${repo["name"]}/new/${repo["default_branch"]}?filename=README.md&utm_source=${utm_source}`,
                    text_content: "New README.md"
                }
            );
        };

        const repo_url_holder = create_text_elem(
            {
                tag_name: "p",
                parent: repo_info.details_elem,
                text_content: "Link: ",
                id: `${repo["name"]}-${repo_start_id}url`
            }
        );
        const repo_url = new Tab_Link_Secure(
            {
                parent: repo_url_holder,
                href: repo["html_url"],
                text_content: repo["html_url"]
            }
        );
    };
    
    args.repo_count.textContent = `Repository count: ${total_repos}`;
    args.repo_without_readme_count
    .textContent = `Repositories missing README: ${total_repos_without_readme}`;
    args.repo_without_topics_count
    .textContent = `Repositories missing topics: ${total_repos_without_topics}`;

    args.loading_text.hidden = true;
    args.user_avatar_icon.hidden = false;

    args.toggle_all_btn.disabled = false;
    args.search_btn.disabled = false;

    args.repo_results.append(CONFIG.fragment);
};