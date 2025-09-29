function initChildScript() {
    const $latestBlogRowEl = document.querySelector(".latest-blog-posts-row");
    const $blogItemsEl = $latestBlogRowEl.querySelectorAll(".bt_bb_latest_posts_item");
    
    const btnParentClasses = "bt_bb_button bt_bb_color_scheme_6 bt_bb_icon_position_left bt_bb_style_filled bt_bb_width_inline bt_bb_shape_inherit bt_bb_target_self bt_bb_text_transform_inherit bt_bb_size_small bt_bb_align_inherit bt_bb_separator bt_bb_top_spacing_small";


    $blogItemsEl.forEach((item) => {
        const contentEl = item.querySelector(".bt_bb_latest_posts_item_content");
        const itemUrl = item.querySelector("a").href;
        const aEl = document.createElement("a");
        const btnParentEl = document.createElement("div");
        btnParentEl.classList.add(...btnParentClasses.split(' '));
        aEl.href = itemUrl;
        aEl.innerText= "Read More";
        aEl.classList.add("bt_bb_link")
        btnParentEl.appendChild(aEl);
        contentEl.appendChild(btnParentEl);
    });
}

document.addEventListener("DOMContentLoaded", initChildScript);