import { add_debug_msg } from "./Better Web/better_web.mjs";
import { log_elements, log_multiple_selection } from "./log.mjs";
import { Optional_Elements } from "./declarations/interfaces.mjs"
import { on_search } from "./on_search.mjs"

import { CONFIG } from "./Better Web/better_web.mjs";
// CONFIG.debug_mode = true;


const main = async() =>
{
    const identifier: string = "[main]: ";
    const repo_start_id: string = "repo-";

    //@ts-expect-error
    const main_elem: HTMLElement = document.body.
    querySelector("main");

    //@ts-expect-error
    const toggle_all_btn: HTMLButtonElement = main_elem.
    querySelector("button#toggle-all-btn");

    //@ts-expect-error
    const loading_text: HTMLParagraphElement = main_elem.
    querySelector("p#loading-text");
    //@ts-expect-error
    const repo_results: HTMLElement = main_elem.
    querySelector("section#repo-results");
    //@ts-expect-error
    const repo_results_heading: HTMLHeadingElement = repo_results
    .querySelector("h2");
    //@ts-expect-error
    const user_avatar_icon: HTMLImageElement = repo_results.
    querySelector(`img#user-avatar`);
    //@ts-expect-error
    const repo_count: HTMLParagraphElement = repo_results.
    querySelector(`p#${repo_start_id}count`);
    //@ts-expect-error
    const repo_without_readme_count: HTMLParagraphElement = repo_results.
    querySelector(`p#${repo_start_id}without-readme-count`);
    //@ts-expect-error
    const repo_without_topics_count: HTMLParagraphElement = repo_results.
    querySelector(`p#${repo_start_id}without-topics-count`);

    const finder: HTMLInputElement | null = main_elem.
    querySelector("input#finder");
    const search_btn: HTMLButtonElement | null = main_elem.
    querySelector("button#search-btn");

    add_debug_msg(
        {
            msg: identifier + "Cannot load: finder and search elements",
            lvl: "assert",
            condition: (
                finder !== null && search_btn !== null
            )
        }
    );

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
        //@ts-expect-error
        optional_elements.lang_filter,
        identifier
    );

    let toggled = false;
    let toggle_all_debounce = false;
    let search_enter_debounce = false;
    let search_debounce = false;

    toggle_all_btn.addEventListener("click", () => {
        if (toggle_all_debounce) return;

        toggle_all_debounce = true;

        toggled = !toggled;

        //@ts-expect-error
        optional_elements.show_archived.checked = toggled;
        //@ts-expect-error
        optional_elements.show_forked.checked = toggled;
        //@ts-expect-error
        optional_elements.show_mirror.checked = toggled;
        //@ts-expect-error
        optional_elements.show_templates.checked = toggled;

        toggle_all_btn
        .textContent = toggled ? "Deselect All" : "Select All";

        setTimeout(() =>
        {
            toggle_all_debounce = false;
        }, 300);
    });

    document.addEventListener("keypress", async(e) =>
    {
        if (e.key === "Enter")
        {
            if (search_enter_debounce) return;

            search_enter_debounce = true;

            add_debug_msg(
                {
                    msg: "ENTER pressed",
                    lvl: "log"
                }
            );

            const no_cancel = await on_search(
                {
                    repo_count: repo_count,
                    loading_text: loading_text,
                    repo_results: repo_results,
                    //@ts-expect-error
                    finder: finder,
                    optional_elements: optional_elements,
                    repo_results_heading: repo_results_heading,
                    toggle_all_btn: toggle_all_btn,
                    //@ts-expect-error
                    search_btn: search_btn,
                    repo_without_readme_count: repo_without_readme_count,
                    user_avatar_icon: user_avatar_icon,
                    repo_without_topics_count: repo_without_topics_count
                }
            );

            if (no_cancel === false)
            {
                search_enter_debounce = false;
            };

            setTimeout(() =>
            {
                search_enter_debounce = false;
            }, 300);
        };
    });
    //@ts-expect-error
    search_btn.addEventListener("click", async() => {
        if (search_debounce) return;

        search_debounce = true;

        const no_cancel = await on_search(
            {
                repo_count: repo_count,
                loading_text: loading_text,
                repo_results: repo_results,
                //@ts-expect-error
                finder: finder,
                optional_elements: optional_elements,
                repo_results_heading: repo_results_heading,
                toggle_all_btn: toggle_all_btn,
                //@ts-expect-error
                search_btn: search_btn,
                repo_without_readme_count: repo_without_readme_count,
                user_avatar_icon: user_avatar_icon,
                repo_without_topics_count: repo_without_topics_count
            }
        );

        if (no_cancel === false)
        {
            search_debounce = false;
        };

        setTimeout(() =>
        {
            search_debounce = false;
        }, 300);
    });
};

main();