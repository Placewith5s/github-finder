import { helper } from "./final_checkboxes.mjs";

const main = async() =>
{
    //@ts-ignore
    const main_elem: HTMLElement = document.body.
    querySelector("main");
    //@ts-ignore
    const repo_info: HTMLUListElement = main_elem.
    querySelector("ul#repo-info");
    //@ts-ignore
    const repo_count: HTMLParagraphElement = main_elem.
    querySelector("p#repo-count");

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

    if (!show_forked ||
        !show_archived)
    {
        throw new Error(
            "Invalid show forked or show archived checkbox!"
        );
    }

    console.info("Loaded show forked and show archived elements");

    const start: string = "https://api.github.com/";
    let user: string = "";

    let debounce: boolean = false;

    let total_repos = 0;

    search_btn.addEventListener("click", async() => {
        total_repos = 0;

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

            // console.log(typeof(repo["fork"]));

            /* ------------------------------------
                total repo count handler
            */
            if ((!repo["fork"] &&
                !repo["archived"]))
                total_repos += 1;
            else if ((repo["fork"] &&
                !show_forked.checked) ||
                (repo["archived"] &&
                !show_archived.checked))
                total_repos -= 1;
            // ------------------------------------
            
            const repo_title: HTMLLIElement = document.createElement(
                "li"
            );
            const repo_desc: HTMLLIElement = document.createElement(
                "li"
            );
            const strong_elem: HTMLElement = document.createElement(
                "strong"
            );

            const repo_url_holder: HTMLLIElement = document.createElement(
                "li"
            );
            const repo_url: HTMLAnchorElement = document.createElement(
                "a"
            );

            repo_title.id = "repo-title";
            repo_desc.id = "repo-desc";
            repo_url_holder.id = "repo-url";
            repo_count.id = "repo-count";

            repo_title.textContent = "Title: ";
            strong_elem.textContent = repo["name"];
            repo_desc.textContent = `Description: ${repo["description"]}`;
            repo_url_holder.textContent = "Link: ";
            repo_count.textContent = `Total repositories: ${total_repos}`;

            repo_url.textContent = repo["name"];
            repo_url.title = "opens in a new tab";
            repo_url.href = repo["html_url"];
            repo_url.rel = "noopener, noreferrer";

            repo_info.appendChild(repo_title);
            repo_info.appendChild(repo_desc);
            repo_info.appendChild(repo_url_holder);

            repo_url_holder.appendChild(repo_url);
            repo_title.appendChild(strong_elem);
        }
    });
};

main();