import { add_debug_msg } from "./Better Web/helpers.mjs";
import { log_elements, log_multiple_selection } from "./log.mjs";
import { Optional_Elements } from "./interfaces.mjs"
import { on_search } from "./on_search.mjs"

// CONFIG.debug_mode = true;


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

    let debounce = false;

    search_btn.addEventListener("click", async() => {
        if (debounce) return;

        debounce = true;

        const no_cancel = await on_search(
            {
                repo_count: repo_count,
                loading_text: loading_text,
                repo_results: repo_results,
                finder: finder,
                optional_elements: optional_elements,
                repo_results_heading: repo_results_heading
            }
        );

        if (no_cancel === false)
        {
            debounce = false;
        };

        setTimeout(() =>
        {
            debounce = false;
        }, 300);
    });
};

main();