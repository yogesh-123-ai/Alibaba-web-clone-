const url = "https://fakestoreapi.com/products";
const data1 = document.getElementById("productContainer");

const product = async () => {
    const response = await fetch(url);
    const data = await response.json();
    console.log(data)


    data1.innerHTML = "";

    for (let i = 0; i < data.length; i++) {
        data1.innerHTML += `
         <div class="card">
                <img src="${data[i].image}" alt="">
                <h3>${data[i].title}</h3>
                <p> Price:- $${data[i].price}</p>
            </div>
            `;
    }
};

product();

const searchBar = document.querySelector(".search-container");
if (searchBar) {
    let lastScrollY = window.scrollY;
    const showThreshold = 120;

    const spacer = document.createElement("div");
    spacer.style.height = "0px";
    spacer.style.transition = "height 0.2s ease";
    searchBar.parentNode.insertBefore(spacer, searchBar);

    const styleTag = document.createElement("style");
    styleTag.textContent = `
        .search-bar-fixed {
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            z-index: 999;
            background: #fff;
            box-shadow: 0 8px 20px rgba(0, 0, 0, 0.08);
            padding: 10px 20px;
            transition: transform 0.25s ease, opacity 0.25s ease;
        }
        .search-bar-hidden {
            transform: translateY(-120%);
            opacity: 0;
            pointer-events: none;
        }
    `;
    document.head.appendChild(styleTag);

    const updateSpacer = () => {
        const height = searchBar.getBoundingClientRect().height;
        spacer.style.height = height ? `${height}px` : "0px";
    };

    const resetToNormal = () => {
        searchBar.classList.remove("search-bar-fixed", "search-bar-hidden");
        spacer.style.height = "0px";
    };

    window.addEventListener("scroll", () => {
        const currentY = window.scrollY;
        const isScrollingDown = currentY > lastScrollY;

        if (currentY < showThreshold) {
            resetToNormal();
            lastScrollY = currentY;
            return;
        }

        if (!searchBar.classList.contains("search-bar-fixed")) {
            searchBar.classList.add("search-bar-fixed");
            updateSpacer();
        }

        if (isScrollingDown) {
            searchBar.classList.add("search-bar-hidden");
        } else {
            searchBar.classList.remove("search-bar-hidden");
        }

        lastScrollY = currentY;
    }, { passive: true });
}




