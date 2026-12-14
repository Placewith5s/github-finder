import {
    connect_css,
    Section,
    log_html_document
} from "./better_web.mjs";

connect_css("/css/style.css");

const main_elem = document.body.
querySelector("main");

const something_section = new Section(
    {
        parent: main_elem!,
        classes: ["spaced-bottom"] // exists inside style.css
    }
);
something_section.add_heading(
    {
        heading_choice: "h2",
        text_content: "Something"
    }
);
something_section.add_paragraphs(
    {
        texts: [
            "Hello. This is a policy. Please follow it!"
        ]
    }
);

const contact_us_section = new Section(
    {
        parent: main_elem!
    }
);
contact_us_section.add_heading(
    {
        heading_choice: "h2",
        text_content: "Contact Us"
    }
);
contact_us_section.add_paragraphs(
    {
        texts: [
            "If you have any questions about this Privacy Policy, You can contact us:",
            "By visiting this page on our website:"
        ]
    }
);
contact_us_section.add_anchors(
    {
        hrefs: ["/html/contact-form.html"],
        texts: ["Contact Us"]
    }
);

log_html_document();