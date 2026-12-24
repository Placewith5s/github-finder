import { helper } from "./not_checked.mjs";
import { CONFIG, add_debug_msg, Details, create_text_elem, Tab_Link_Secure, create_basic_elem } from "./Better Web/better_web.mjs"
import { log_is_select_enabled, log_elements, log_multiple_selection } from "./log.mjs";
import { set_get_license_name } from "./repo_licenses.mjs"
import { set_get_topics } from "./repo_topics.mjs"
import * as repo_readme from "./repo_readme.mjs"
import * as repo_open_issues from "./repo_open_issues.mjs"

// CONFIG.debug_mode = true;

const GITHUB_TOKEN = document.body
.querySelector("span#GITHUB-TOKEN");


const main = async() =>
{
    const identifier: string = "[main]: ";
    const repo_start_id: string = "repo-";

    //@ts-ignore
    const main_elem: HTMLElement = document.body.
    querySelector("main");

    //@ts-ignore
    const loading_text: HTMLParagraphElement = main_elem.
    querySelector("p#loading-text");
    //@ts-ignore
    const repo_results: HTMLElement = main_elem.
    querySelector("section#repo-results");
    //@ts-ignore
    const repo_results_heading: HTMLHeadingElement = repo_results
    .querySelector("h2");
    //@ts-ignore
    const repo_count: HTMLParagraphElement = repo_results.
    querySelector(`p#${repo_start_id}count`);

    const finder: HTMLInputElement | null = main_elem.
    querySelector("input#finder");
    const search_btn: HTMLButtonElement | null = main_elem.
    querySelector("button#search-btn");

    if (!finder ||
        !search_btn)
    {
        throw new Error(
            identifier + "Invalid finder or search button!"
        );
    };

    add_debug_msg(
        {
            msg: identifier + "Loaded finder and search elements",
            lvl: "info"
        }
    );

    interface Optional_Elements {
        per_page: HTMLSelectElement | null,
        lang_filter: HTMLSelectElement | null,
        show_forked: HTMLInputElement | null,
        show_archived: HTMLInputElement | null,
        show_templates: HTMLInputElement | null,
        show_mirror: HTMLInputElement | null
    };
    const optional_elements: Optional_Elements = {
        per_page: main_elem.
        querySelector("select#per-page"),
        lang_filter: main_elem.
        querySelector("select#lang-filter"),
        show_forked: main_elem.
        querySelector("input#show-forked"),
        show_archived: main_elem.
        querySelector("input#show-archived"),
        show_templates: main_elem.
        querySelector("input#show-templates"),
        show_mirror: main_elem.
        querySelector("input#show-mirror")
    };

    log_elements(
        optional_elements,
        identifier
    );
    log_multiple_selection(
        //@ts-ignore
        optional_elements.lang_filter,
        identifier
    );

    const api_url: string = "https://api.github.com/";
    let user: string = "";

    let debounce = false;

    let total_repos = 0;

    search_btn.addEventListener("click", async() => {
        if (debounce) return;

        debounce = true;

        total_repos = 0;
        repo_count.textContent = `Total repositories: ${total_repos}`;
        loading_text.hidden = true;

        // clear old search results
        const old_elements = repo_results
        .querySelectorAll("details");

        if (old_elements.length > 0)
        {
            add_debug_msg(
                {
                    msg: identifier + "Clearing old search results...",
                    lvl: "info"
                }
            );

            for (const old_elem of old_elements)
            {
                repo_results.removeChild(
                    old_elem
                );
            };
        };
        // --------------------------------------------------------------

        if (finder.value.trim() == "")
            return;

        user = finder.value;

        add_debug_msg(
            {
                msg: `${identifier}User searched: ${user}`,
                lvl: "info"
            }
        );
        add_debug_msg(
            {
                msg: `Per page: ${optional_elements.per_page!.value}`,
                lvl: "info"
            }
        );

        const res: Response = await fetch(
            `${api_url}users/${user}/repos?per_page=${optional_elements.per_page!.value}`,
            {headers: {
                "Authorization": `Bearer ${GITHUB_TOKEN!.textContent}`,
                "X-GitHub-Api-Version": "2026-03-10"
            }}
        );

        if (!res.ok)
        {
            alert(
                `Invalid response! Please try again later! Error code: ${res.status}`
            );
            debounce = false;
            return;
        };

        const data = await res.json();

        const new_heading_text = "Repository Results For " + user;
        const accessible_heading_id: string = new_heading_text
        .toLowerCase()
        .replaceAll(" ", "-") + "-heading";

        repo_results_heading
        .textContent = new_heading_text;
        repo_results.setAttribute(
            "aria-labelledby", accessible_heading_id
        );
        repo_results_heading.id = accessible_heading_id;

        loading_text.hidden = false;
        loading_text.textContent = "Loading...";

        repo_loop: for (const repo of data)
        {
            loading_text.textContent = `Getting ${repo["name"]} details...`;

            add_debug_msg(
                {
                    msg: repo
                }
            );

            log_is_select_enabled(
                //@ts-ignore
                optional_elements.lang_filter,
                identifier + "Language filter:"
            );

            /* ------------------------------------
                total repo count handler
            */
            total_repos += 1;
            if ((repo["fork"] &&
                !optional_elements.show_forked!.checked) ||
                (repo["archived"] &&
                !optional_elements.show_archived!.checked) ||
                (repo["is_template"] &&
                !optional_elements.show_templates!.checked) ||
                (repo["mirror_url"] &&
                !optional_elements.show_mirror!.checked))
                total_repos -= 1;
            // ------------------------------------
            
            let lang_matches = true;

            for (const option of optional_elements.lang_filter!
                .selectedOptions)
            {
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

            if (helper({
                //@ts-ignore
                checked: optional_elements.show_forked.checked,
                checked_data: repo["fork"],
                found_msg: "Public repo fork found",
                what_log: "forked public repositories..."
            }) && repo["fork"]) continue;
            if (helper({
                //@ts-ignore
                checked: optional_elements.show_archived.checked,
                checked_data: repo["archived"],
                found_msg: "Public repo archive found",
                what_log: "archived public repositories..."
            }) && repo["archived"]) continue;
            if (helper({
                //@ts-ignore
                checked: optional_elements.show_templates.checked,
                checked_data: repo["is_template"],
                found_msg: "Public repo template found",
                what_log: "template public repositories..."
            }) && repo["is_template"]) continue;
            if (helper({
                //@ts-ignore
                checked: optional_elements.show_mirror.checked,
                checked_data: repo["mirror_url"],
                found_msg: "Public repo mirror found",
                what_log: "mirror public repositories..."
            }) && repo["mirror_url"]) continue;
            // ------------------------------------------

            const repo_info = new Details(
                {
                    id: `${repo_start_id}info`,
                    classes: ["spaced-top"]
                }
            );
            CONFIG.fragment.append(
                repo_info.details_elem
            );

            repo_info.add_summary(
                {
                    text_content: repo["name"],
                    id: `${repo_start_id}title`
                }
            );

            if (repo["archived"])
            {
                repo_info.summary_elem!
                .textContent += " 🗃️";
            }
            else if (repo["fork"])
            {
                repo_info.summary_elem!
                .textContent += " 🍴";
            }
            else if (repo["is_template"])
            {
                repo_info.summary_elem!
                .textContent += " [TEMPLATE]";
            }
            else if (repo["mirror_url"])
            {
                repo_info.summary_elem!
                .textContent += " 🪞";
            };

            repo_info.add_paragraph(
                {
                    text_content: `Description: ${repo["description"]}`,
                    id: `${repo_start_id}desc`
                }
            );

            const topics = set_get_topics(repo);
            const repo_topics = create_text_elem(
                {
                    tag_name: "p",
                    parent: repo_info.details_elem,
                    text_content: `Topics: ${topics}`,
                    id: `${repo_start_id}topics`
                }
            );

            const repo_primary_lang = create_text_elem(
                {
                    tag_name: "p",
                    parent: repo_info.details_elem,
                    text_content: `Primary Code Language: ${repo["language"]}`,
                    id: `${repo_start_id}primary-lang`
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
                    id: `${repo_start_id}license-name`
                }
            );

            const repo_default_branch = create_text_elem(
                {
                    tag_name: "p",
                    parent: repo_info.details_elem,
                    text_content: `Default Branch: ${repo["default_branch"]}`
                }
            );

            const repo_url_holder = create_text_elem(
                {
                    tag_name: "p",
                    parent: repo_info.details_elem,
                    text_content: "Link: ",
                    id: `${repo_start_id}url`
                }
            );
            const repo_url = new Tab_Link_Secure(
                {
                    parent: repo_url_holder,
                    href: repo["html_url"],
                    text_content: repo["html_url"]
                }
            );

            const repo_issues_left = create_text_elem(
                {
                    tag_name: "p",
                    parent: repo_info.details_elem,
                    text_content: `Issues left: ${repo_open_issues.get_issues(repo)}`
                }
            );

            const repo_has_readme_label = create_text_elem(
                {
                    tag_name: "label",
                    parent: repo_info.details_elem,
                    text_content: "Has README: "
                }
            );
            const repo_has_readme_checkbox = create_basic_elem(
                {
                    tag_name: "input",
                    parent: repo_info.details_elem,
                    id: "repo-has-readme"
                }
            );
            repo_has_readme_checkbox.type = "checkbox";
            repo_has_readme_checkbox.disabled = true;

            loading_text.textContent = `Attempting to get README for ${repo["name"]}...`;

            const is_readme_missing = await repo_readme
            .missing(
                {
                    api_url: api_url,
                    user: user,
                    repo_name: repo["name"],
                    //@ts-ignore
                    GITHUB_TOKEN: GITHUB_TOKEN.textContent
                }
            );
            repo_has_readme_checkbox.checked = !is_readme_missing;

            repo_has_readme_label.htmlFor = repo_has_readme_checkbox.id;
        };

        repo_count.textContent = `Total repositories: ${total_repos}`;
        loading_text.hidden = true;

        repo_results.append(CONFIG.fragment);

        setTimeout(() =>
        {
            debounce = false;
        }, 300);
    });
};

main();