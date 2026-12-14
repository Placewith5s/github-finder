import { helper } from "./final_checkboxes.mjs";
import { create_text_elem, Strong_Tags, Tab_Link_Secure } from "./Better Web/better_web.mjs"


const main = async() =>
{
    //@ts-ignore
    const main_elem: HTMLElement = document.body.
    querySelector("main");
    //@ts-ignore
    const repo_info: HTMLUListElement = main_elem.
    querySelector("ul#repo-info");
    // //@ts-ignore
    // const repo_count: HTMLParagraphElement = main_elem.
    // querySelector("p#repo-count");

    const finder: HTMLInputElement | null = main_elem.
    querySelector("input#finder");
    const search_btn: HTMLButtonElement | null = main_elem.
    querySelector("button#search-btn");

    if (!finder ||
        !search_btn)
    {
        throw new Error(
            "Invalid finder or search button!"
        );
    }

    console.info("Loaded finder and search elements");

    const show_forked: HTMLInputElement | null = main_elem.
    querySelector("input#show-forked");
    const show_archived: HTMLInputElement | null = main_elem.
    querySelector("input#show-archived");
    const show_templates: HTMLInputElement | null = main_elem.
    querySelector("input#show-templates");

    if (!show_forked ||
        !show_archived ||
        !show_templates)
    {
        throw new Error(
            "Invalid show forked, show archived, or show templates checkbox!"
        );
    }

    console.info(
        "Loaded show forked, show archived, and show templates elements"
    );

    const start: string = "https://api.github.com/";
    let user: string = "";

    let debounce: boolean = false;

    // let total_repos = 0;

    search_btn.addEventListener("click", async() => {
        // total_repos = 0;

        if (finder.value.trim() == "")
            return;

        if (!debounce)
            debounce = true;

        user = finder.value;

        console.info(`User searched: ${user}`);

        setTimeout(() =>
        {
            debounce = false;
        }, 300);

        const res: Response = await fetch(
            `${start}users/${user}/repos`
        );

        if (!res.ok)
        {
            alert(`Invalid response! Error code: ${res.status}`);
            return;
        }

        const data = await res.json();
        // console.info(`JSON data: ${JSON.stringify(data)}`);

        for (const repo of data)
        {
            console.log(repo);

            helper({
                checked: show_forked.checked,
                checked_data: repo["fork"],
                id: "repo-forked",
                parent: repo_info,
                found_msg: "Public repo fork found",
                what_log: "forked"
            });

            helper({
                checked: show_archived.checked,
                checked_data: repo["archived"],
                id: "repo-archived",
                parent: repo_info,
                found_msg: "Public repo archive found",
                what_log: "archived"
            });

            helper({
                checked: show_templates.checked,
                checked_data: repo["is_template"],
                id: "repo-templates",
                parent: repo_info,
                found_msg: "Public repo template found",
                what_log: "templates"
            });

            // console.log(typeof(repo["fork"]));

            // /* ------------------------------------
            //     total repo count handler
            // */
            // if ((!repo["fork"] &&
            //     !repo["archived"]))
            //     total_repos += 1;
            // else if ((repo["fork"] &&
            //     !show_forked.checked) ||
            //     (repo["archived"] &&
            //     !show_archived.checked))
            //     total_repos -= 1;
            // // ------------------------------------

            const repo_title = create_text_elem(
                {
                    tag_name: "li",
                    parent: repo_info,
                    text_content: "Title: ",
                    id: "repo-title"
                }
            );
            const repo_desc = create_text_elem(
                {
                    tag_name: "li",
                    parent: repo_info,
                    text_content: `Description: ${repo["description"]}`,
                    id: "repo-desc"
                }
            );
            const repo_primary_lang = create_text_elem(
                {
                    tag_name: "li",
                    parent: repo_info,
                    text_content: `Primary Code Language: ${repo["language"]}`,
                    id: "repo-primary-lang"
                }
            );
            const title_strong = new Strong_Tags(
                {
                    parents: [repo_title],
                    texts: [repo["name"]]
                }
            );

            const repo_url_holder = create_text_elem(
                {
                    tag_name: "li",
                    parent: repo_info,
                    text_content: "Link: ",
                    id: "repo-url"
                }
            );

            const repo_url = new Tab_Link_Secure(
                {
                    parent: repo_url_holder,
                    href: repo["html_url"],
                    text_content: repo["html_url"]
                }
            )

            // repo_count.textContent = `Total repositories: ${total_repos}`;
        }
    });
};

main();