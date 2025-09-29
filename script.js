function initChildScript() {
    const $latestBlogRowEl = document.querySelector(".latest-blog-posts-row");
    const $blogItemsEl = $latestBlogRowEl.querySelectorAll(".bt_bb_latest_posts_item");
    
    $blogItemsEl.forEach((item) => {
        const contentEl = item.querySelector(".bt_bb_latest_posts_item_content");
        const itemUrl = item.querySelector("a").href;
        const aEl = document.createElement('a');
        aEl.href = itemUrl;
        aEl.innerText= "Read More";
        aEl.classList.add("bt_bb_link")
        contentEl.appendChild(aEl);
    });
}

document.addEventListener("DOMContentLoaded", initChildScript);