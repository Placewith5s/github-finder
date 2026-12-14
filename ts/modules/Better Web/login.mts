import {
    connect_css,
    Form,
    create_text_elem,
    newline_text,
    newline_8_spaces_text,
    log_html_document
} from "./better_web.mjs";

connect_css("/css/style.css");

const main_elem = document.body
.querySelector("main");

const login_form = new Form(
    {
        parent: main_elem!,
        action: "/login",
        method: "POST"
    }
);
login_form.add_inputs(
    {
        types: ["email", "password"],
        required: [true, true],
        descriptors: ["Your Email:", "Your Password:"],
        min_lengths: [undefined, 12],
        placeholders: ["Type your email...", "Type your password"],
        auto_complete: ["email"]
    }
);

create_text_elem(
    {
        tag_name: "button",
        parent: login_form.form_elem,
        text_content: "Submit",
        append_before: newline_8_spaces_text(),
        append_after: newline_text()
    }
);

log_html_document();