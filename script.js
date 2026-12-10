/*During my participation in Stardance, many people told me it was confusing
to review my code due to the small 2-3 character variable names, so this time I'm trying to use
bigger and more unique variable names to cause less confusion :)*/
function updateClock() {
    const clock = document.getElementById("clock");
    clock.textContent = new Date().toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: true
    });
}
/*const fsg = document.getElementById("fsg");
document.addEventListener("keydown", (e) => {
    if (e.key === "F1") {
        e.preventDefault();
        if (!fsg || fsg.classList.contains("hd")) return;
        if (!document.fullscreenElement) {
            document.documentElement.requestFullscreen().catch(() => { });
        }
        fsg.classList.add("hd");
        BT.classList.add("btg");
        BT.classList.remove("hd");
        if (BT) {
            setTimeout(() => {
                BT.classList.add("hd");
                BT.classList.remove("btg");
                wS.classList.remove("hd");
                setTimeout(() => {
                    wS.classList.add("hd");
                }, 2500)
            }, 5000);
        }
    }
})*/
const savedWallpaper = localStorage.getItem("wall.backgroundImage");
if (savedWallpaper) {
    document.body.style.backgroundImage = `url("${savedWallpaper}")`;
}
const BT = document.getElementById("bts");
const wS = document.getElementById("wls");
updateClock();
setInterval(updateClock, 1000);
const sButton = document.querySelector(".start-button");
const sMenu = document.querySelector(".start-menu");
function toggleStartMenu() {
    const isExpanded = sButton.getAttribute("aria-expanded") === "true";
    sButton.setAttribute("aria-expanded", !isExpanded);
    sMenu.classList.toggle("open", !isExpanded);
    sButton.classList.toggle("prs", !isExpanded)
}
sButton.addEventListener("click", toggleStartMenu);
sMenu.addEventListener("click", function (event) {
    event.stopPropagation();
});
document.addEventListener("click", (event) => {
    if (
        !sMenu.contains(event.target) &&
        !sButton.contains(event.target)
    ) {
        sMenu.classList.remove("open");
        sButton.setAttribute("aria-expanded", "false");
        sButton.classList.remove("prs");
    }
});
sMenu.addEventListener("click", e => {
    if (e.target.closest("button")) {
        sMenu.classList.remove("open");
        sButton.classList.remove("prs");
    }
})
let highestZIndex = 100;
function focWin(win) {
    if (!win || !win.classList.contains("open")) return;
    const wasMinimized = win.classList.contains("minimized");
    win.classList.remove("minimized");
    if (wasMinimized) {
        win.classList.remove("resanimate");
        void win.offsetWidth;
        win.classList.add("resanimate");
        win.addEventListener("animationend", (event) => {
            if (event.animationName === "restoreWindow") {
                win.classList.remove("resanimate");
            }
        }, { once: true });
    }
    highestZIndex++;
    win.style.zIndex = highestZIndex;
    document.querySelectorAll(".appwin").forEach((other) => {
        other.classList.toggle("focused", other === win);
        other.classList.toggle("inactive", other !== win);
    });
    document.querySelectorAll(".appwin").forEach((other) => {
        updateTaskbar(other);
    });
}
function minimizeWindow(win) {
    if (!win || !win.classList.contains("open")) return;
    if (win.classList.contains("minimized")) return;
    win.classList.add("minanimate");
    setTimeout(() => {
        win.classList.remove("minanimate");
        win.classList.add("minimized");
    }, 300);
    win.classList.remove("focused");
    const remainingWindows = [...document.querySelectorAll(".appwin")]
        .filter((other) =>
            other !== win &&
            other.classList.contains("open") &&
            !other.classList.contains("minimized")
        )
        .sort((a, b) =>
            (Number(b.style.zIndex) || 0) -
            (Number(a.style.zIndex) || 0)
        );
    if (remainingWindows.length > 0) {
        focWin(remainingWindows[0]);
    } else {
        document.querySelectorAll(".appwin").forEach((other) => {
            other.classList.remove("focused");
            updateTaskbar(other);
        });
    }
    updateTaskbar(win);
}
function updateTaskbar(win) {
    const running = document.querySelector(".running");
    let taskbarItem = running.querySelector(
        `.runningapp[data-window="${win.id}"]`
    );
    const isOpen = win.classList.contains("open");
    if (!isOpen) {
        if (taskbarItem) taskbarItem.remove();
        return;
    }
    if (!taskbarItem) {
        const title = win.querySelector(".wintit-info span")?.textContent || win.id;
        const icon = win.querySelector(".wintit-info img")?.getAttribute("src") || "";
        taskbarItem = document.createElement("div");
        taskbarItem.classList.add("runningapp");
        taskbarItem.setAttribute("role", "button");
        taskbarItem.setAttribute("tabindex", "0");
        taskbarItem.setAttribute("aria-label", title);
        taskbarItem.dataset.window = win.id;
        const img = document.createElement("img");
        if (!icon) return;
        img.src = icon;
        img.alt = "";
        const span = document.createElement("span");
        span.textContent = title;
        taskbarItem.append(img, span);
        running.appendChild(taskbarItem);
        taskbarItem.addEventListener("click", () => {
            if (win.classList.contains("minimized")) {
                focWin(win);
            } else if (win.classList.contains("focused")) {
                minimizeWindow(win);
            } else {
                focWin(win);
            }
        });
        taskbarItem.addEventListener("keydown", (event) => {
            if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                taskbarItem.click();
            }
        });
        taskbarItem.offsetWidth;
        requestAnimationFrame(() => {
            requestAnimationFrame(() => {
                if (win.classList.contains("open")) {
                    taskbarItem.classList.add("rng");
                    taskbarItem.classList.toggle(
                        "focused",
                        win.classList.contains("focused") &&
                        !win.classList.contains("minimized")
                    );
                }
            });
        });
        return;
    }
    taskbarItem.classList.add("rng");
    taskbarItem.classList.toggle(
        "focused",
        win.classList.contains("focused") &&
        !win.classList.contains("minimized")
    );
}
document.querySelectorAll(".appwin").forEach((win) => {
    updateTaskbar(win);
});
const papp = document.getElementById("pW");
const pW = document.getElementById("paintWindow");
papp.addEventListener("click", () => {
    pW.classList.add("open");
    focWin(pW);
    updateTaskbar(pW);
});
const msapp = document.getElementById("msW");
const msW = document.getElementById("minesweeperWindow");
msapp.addEventListener("click", () => {
    msW.classList.add("open");
    focWin(msW);
    updateTaskbar(msW);
});
const hsapp = document.getElementById("hsW");
const hsW = document.getElementById("helpWindow");
hsapp.addEventListener("click", () => {
    hsW.classList.add("open");
    focWin(hsW);
    updateTaskbar(hsW);
});
const brapp = document.getElementById("brW");
const brW = document.getElementById("browserWindow");
const web = document.getElementById("web");
brapp.addEventListener("click", () => {
    brW.classList.add("open");
    focWin(brW);
    updateTaskbar(brW);
});
web.addEventListener("click", () => {
    brW.classList.add("open");
    focWin(brW);
    updateTaskbar(brW);
});
const bropp = document.getElementById("broop");
bropp.addEventListener("dblclick", () => {
    brW.classList.add("open");
    focWin(brW);
    updateTaskbar(brW);
})
const ftapp = document.getElementById("ftW");
const ftW = document.getElementById("ftWindow");
ftapp.addEventListener("click", () => {
    ftW.classList.add("open");
    focWin(ftW);
    updateTaskbar(ftW);
});
const upW = document.getElementById("updateWindow");
document.querySelectorAll(".updb").forEach((btn) => {
    btn.addEventListener("click", () => {
        upW.classList.add("open");
        focWin(upW);
        updateTaskbar(upW);
    });
})
const ctW = document.getElementById("catalogWindow");
document.querySelectorAll(".oct").forEach((btn) => {
    btn.addEventListener("click", () => {
        ctW.classList.add("open");
        focWin(ctW);
        updateTaskbar(ctW);
    });
})
const exW = document.getElementById("explorerWindow");
const exapp = document.querySelector(".exW");
const exappd = document.querySelector(".mcp");
exapp.addEventListener("click", () => {
    exW.classList.add("open");
    goTo("My Computer");
    focWin(exW);
    updateTaskbar(exW);
});
exappd.addEventListener("dblclick", () => {
    exW.classList.add("open");
    goTo("My Computer");
    focWin(exW);
    updateTaskbar(exW);
    exappd.blur();
});
const docs = document.getElementById("mdc")
docs.addEventListener("dblclick", () => {
    exW.classList.add("open");
    goTo("C:\\Documents and Settings\\Ansh\\Documents");
    focWin(exW);
    updateTaskbar(exW);
    docs.blur();
});
const doc = document.getElementById("doc")
doc.addEventListener("click", () => {
    exW.classList.add("open");
    goTo("C:\\Documents and Settings\\Ansh\\Documents");
    focWin(exW);
    updateTaskbar(exW);
});
const arpW = document.getElementById("arpWindow");
const arpap = document.getElementById("arpsb");
arpap.addEventListener("click", () => {
    arpW.classList.add("open");
    focWin(arpW);
    updateTaskbar(arpW);
});
const ctrl = document.getElementById("set")
ctrl.addEventListener("click", () => {
    exW.classList.add("open");
    goTo("Control Panel");
    focWin(exW);
    updateTaskbar(exW);
});
const ctrle = document.getElementById("chs")
ctrle.addEventListener("click", () => {
    exW.classList.add("open");
    goTo("Control Panel");
    focWin(exW);
    updateTaskbar(exW);
});
const rcb = document.getElementById("rcb");
rcb.addEventListener("dblclick", () => {
    exW.classList.add("open");
    goTo("Recycle Bin");
    focWin(exW);
    updateTaskbar(exW);
    rcb.blur();
});
const sin = document.getElementById("sin");
sin.addEventListener("click", () => {
    syspW.classList.add("open");
    focWin(syspW);
})
document.querySelectorAll(".winbtn.max").forEach((maB) => {
    maB.addEventListener("click", () => {
        maB.closest(".appwin").classList.toggle("maximized");
        if (maB.closest(".appwin").classList.contains("maximized")) {
            maB.closest(".appwin").style.resize = "none";
            maB.setAttribute("aria-label", "Restore");
            maB.closest(".appwin").classList.add("animate");
            setTimeout(() => {
                maB.closest(".appwin").classList.remove("animate")
            }, 300);
        } else {
            maB.closest(".appwin").classList.add("animate");
            setTimeout(() => {
                maB.closest(".appwin").classList.remove("animate")
            }, 300);
            maB.closest(".appwin").style.resize = "both";
            maB.setAttribute("aria-label", "Maximize");
        }
    });
});
document.querySelectorAll(".wintit").forEach((maB) => {
    maB.addEventListener("dblclick", () => {
        maB.closest(".appwin").classList.toggle("maximized");
        if (maB.closest(".appwin").classList.contains("maximized")) {
            maB.closest(".appwin").style.resize = "none";
            maB.closest(".appwin").querySelector(".winbtn.max").setAttribute("aria-label", "Restore");
            maB.closest(".appwin").classList.add("animate");
            setTimeout(() => {
                maB.closest(".appwin").classList.remove("animate")
            }, 300);
        } else {
            maB.closest(".appwin").classList.add("animate");
            setTimeout(() => {
                maB.closest(".appwin").classList.remove("animate")
            }, 300);
            maB.closest(".appwin").style.resize = "both";
            maB.closest(".appwin").querySelector(".winbtn.max").setAttribute("aria-label", "Maximize");
        }
    });
});
document.querySelectorAll(".winbtn.cl").forEach((cB) => {
    cB.addEventListener("click", () => {
        const win = cB.closest(".appwin");
        win.classList.remove("open");
        updateTaskbar(win);
    });
});
document.querySelectorAll(".appwin").forEach((win) => {
    const titleBar = win.querySelector(".wintit");
    let dragging = false;
    let offsetX = 0;
    let offsetY = 0;
    titleBar.addEventListener("pointerdown", (e) => {
        if (e.target.closest(".winctrl")) return;
        dragging = true;
        offsetX = e.clientX - win.offsetLeft;
        offsetY = e.clientY - win.offsetTop;
        titleBar.setPointerCapture(e.pointerId);
    });
    titleBar.addEventListener("pointermove", (e) => {
        if (!dragging) return;
        if (win.classList.contains("maximized")) return;
        win.style.left = `${e.clientX - offsetX}px`;
        win.style.top = `${e.clientY - offsetY}px`;
    });
    titleBar.addEventListener("pointerup", () => {
        dragging = false;

    });
    titleBar.addEventListener("pointercancel", () => {
        dragging = false;
    });
});
document.querySelectorAll(".winbtn.mini").forEach((miB) => {
    miB.addEventListener("click", () => {
        const win = miB.closest(".appwin");
        if (!win || win.classList.contains("minimized")) return;
        minimizeWindow(win);
    });
});
document.querySelectorAll(".appwin").forEach((win) => {
    win.addEventListener("mousedown", () => {
        if (win.classList.contains("open") && !win.classList.contains("minimized"))
            focWin(win);
    })
})
document.addEventListener("pointerdown", (e) => {
    if (!e.target.closest(".appwin") && !e.target.closest(".runningapp")) {
        document.querySelectorAll(".appwin").forEach((win) => {
            win.classList.remove("focused");
            win.classList.add("inactive");
            updateTaskbar(win);
        })
    }
})
const fstrux = {
    "My Computer": document.getElementById("view").innerHTML,
    "C:\\": `
    <h1>These files are hidden.</h1>
    <p>This folder contains files that keep your system working properly. You should not modify its contents.</p>
    <button type="button" class="showlink" id="showHidden">Show the contents of this folder</button>
    <div class="hidden-art"></div>
`,
    "C:\\Program Files": `
    <h1>These files are hidden.</h1>
    <p>This folder contains files that keep your system working properly. You should not modify its contents.</p>
    <button type="button" class="showlink" id="showHidden">Show the contents of this folder</button>
    <div class="hidden-art"></div>
`,
    "C:\\WINDOWS": `<h1>These files are hidden.</h1>
    <p>This folder contains files that keep your system working properly. You should not modify its contents.</p>
    <button type="button" class="showlink" id="showHidden">Show the contents of this folder</button>
    <div class="hidden-art"></div>`,
    "C:\\Documents and Settings": `<section class="category">
                                        <div class="items">
                                            <button class="item" type="button"
                                                data-loc="C:\\Documents and Settings\\All Users"
                                                data-type="folder">
                                                <img src="./images/fld.png" alt="">
                                                <span>All Users</span>
                                            </button>
                                            <button class="item" type="button"
                                                data-loc="C:\\Documents and Settings\\Ansh" data-type="folder">
                                                <img src="./images/fld.png" alt="">
                                                <span>Ansh</span>
                                            </button>
                                        </div>
                                    </section>`,
    "C:\\Documents and Settings\\All Users": `<section class="category">
                                        <div class="items">
                                            <button class="item" type="button"
                                                data-loc="C:\\Documents and Settings\\All Users\\Documents"
                                                data-type="folder">
                                                <img src="./images/fld.png" alt="">
                                                <span>Documents</span>
                                            </button>
                                        </div>
                                    </section>`,
    "C:\\Documents and Settings\\Ansh": `<section class="category">
                                        <div class="items">
                                            <button class="item" type="button"
                                                data-loc="C:\\Documents and Settings\\Ansh\\Documents"
                                                data-type="folder">
                                                <img src="./images/v13_7.png" alt="">
                                                <span>My Documents</span>
                                            </button>
                                        </div>
                                    </section>`,
    "C:\\Documents and Settings\\All Users\\Documents": `<section class="category">
                                        <div class="items">
                                            <button class="item" type="button"
                                                data-loc="C:\\Documents and Settings\\All Users\\Documents\\samsung-screen-recorder-universal-ui7-"
                                                data-type="folder">
                                                <img src="./images/fld.png" alt="">
                                                <span>samsung-screen-recorder-universal-ui7-</span>
                                            </button>
                                        </div>
                                    </section>`,
    "C:\\Documents and Settings\\Ansh\\Documents": `<section class="category">
                                        <div class="items">
                                            <button class="item" type="button"
                                                data-loc="C:\\Documents and Settings\\Ansh\\Documents\\Active Projects"
                                                data-type="folder">
                                                <img src="./images/fld.png" alt="">
                                                <span>Active Projects</span>
                                            </button>
                                            <button class="item" type="button"
                                                data-loc="C:\\Documents and Settings\\Ansh\\Documents\\Completed Projects" data-type="folder">
                                                <img src="./images/fld.png" alt="">
                                                <span>Completed Projects</span>
                                            </button>
                                        </div>
                                    </section>`,
    "C:\\Documents and Settings\\All Users\\Documents\\samsung-screen-recorder-universal-ui7-": `
    <section class="category"><div class="items">
        <button class="item" type="button" data-type="file"><img src="./images/file.png" alt=""><span>README.md</span></button>
        <button class="item" type="button" data-type="file"><img src="./images/file.png" alt=""><span>README (for updated versions only)</span></button>
        <button class="item" type="button" data-type="file"><img src="./images/file.png" alt=""><span>LICENSE</span></button>
        <button class="item" type="button" data-type="file"><img src="./images/file.png" alt=""><span>.gitattributes</span></button>
        <button class="item" type="button" data-type="file"><img src="./images/file.png" alt=""><span>Screen Recorder One UI7-8.apk</span></button>
        <button class="item" type="button" data-type="file"><img src="./images/file.png" alt=""><span>Screen recorder One UI 8.5.apk</span></button>
        <button class="item" type="button" data-type="file"><img src="./images/file.png" alt=""><span>screenrecorder_customized-aligned-debugSigned.apk</span></button>
        <button class="item" type="button" data-type="repoview" data-loc="https://gitingest.com/TonyStark965-404/samsung-screen-recorder-universal-ui7-"><img src="./images/gilnk.png" alt=""><span>View repo details</span></button>
        <button class="item" type="button" data-type="link" data-loc="https://github.com/TonyStark965-404/samsung-screen-recorder-universal-ui7-"><img src="./images/lnk.png" alt=""><span>Visit repo</span></button>
    </div></section>
`,
    "C:\\Documents and Settings\\Ansh\\Documents\\Completed Projects\\Fluent-New-Tab": `
    <section class="category"><div class="items">
        <button class="item" type="button" data-type="folder" data-loc="C:\\Documents and Settings\\Ansh\\Documents\\Completed Projects\\Fluent-New-Tab\\.github"><img src="./images/fld.png" alt=""><span>.github</span></button>
        <button class="item" type="button" data-type="folder" data-loc="C:\\Documents and Settings\\Ansh\\Documents\\Completed Projects\\Fluent-New-Tab\\public"><img src="./images/fld.png" alt=""><span>public</span></button>
        <button class="item" type="button" data-type="folder" data-loc="C:\\Documents and Settings\\Ansh\\Documents\\Completed Projects\\Fluent-New-Tab\\src"><img src="./images/fld.png" alt=""><span>src</span></button>
        <button class="item" type="button" data-type="file"><img src="./images/file.png" alt=""><span>.env.example</span></button>
        <button class="item" type="button" data-type="file"><img src="./images/file.png" alt=""><span>.gitignore</span></button>
        <button class="item" type="button" data-type="file"><img src="./images/file.png" alt=""><span>README.md</span></button>
        <button class="item" type="button" data-type="file"><img src="./images/html.png" alt=""><span>index.html</span></button>
        <button class="item" type="button" data-type="file"><img src="./images/file.png" alt=""><span>package-lock.json</span></button>
        <button class="item" type="button" data-type="file"><img src="./images/file.png" alt=""><span>package.json</span></button>
        <button class="item" type="button" data-type="file"><img src="./images/js.png" alt=""><span>vite.config.js</span></button>
        <button class="item" type="button" data-type="repoview" data-loc="https://gitingest.com/TonyStark965-404/Fluent-New-Tab"><img src="./images/gilnk.png" alt=""><span>View repo details</span></button>
        <button class="item" type="button" data-type="link" data-loc="https://github.com/TonyStark965-404/Fluent-New-Tab"><img src="./images/lnk.png" alt=""><span>Visit repo</span></button>
    </div></section>
`,

    "C:\\Documents and Settings\\Ansh\\Documents\\Completed Projects\\Fluent-New-Tab\\.github": `
    <section class="category"><div class="items">
        <button class="item" type="button" data-type="folder" data-loc="C:\\Documents and Settings\\Ansh\\Documents\\Completed Projects\\Fluent-New-Tab\\.github\\workflows"><img src="./images/fld.png" alt=""><span>workflows</span></button>
    </div></section>
`,

    "C:\\Documents and Settings\\Ansh\\Documents\\Completed Projects\\Fluent-New-Tab\\.github\\workflows": `
    <section class="category"><div class="items">
        <button class="item" type="button" data-type="link" data-loc="https://github.com/TonyStark965-404/Fluent-New-Tab/tree/main/.github/workflows"><img src="./images/lnk.png" alt=""><span>View folder on GitHub</span></button>
    </div></section>
`,

    "C:\\Documents and Settings\\Ansh\\Documents\\Completed Projects\\Fluent-New-Tab\\public": `
    <section class="category"><div class="items">
        <button class="item" type="button" data-type="link" data-loc="https://github.com/TonyStark965-404/Fluent-New-Tab/tree/main/public"><img src="./images/lnk.png" alt=""><span>View folder on GitHub</span></button>
    </div></section>
`,

    "C:\\Documents and Settings\\Ansh\\Documents\\Completed Projects\\Fluent-New-Tab\\src": `
    <section class="category"><div class="items">
        <button class="item" type="button" data-type="link" data-loc="https://github.com/TonyStark965-404/Fluent-New-Tab/tree/main/src"><img src="./images/lnk.png" alt=""><span>View folder on GitHub</span></button>
    </div></section>
`,

    "C:\\Documents and Settings\\Ansh\\Documents\\Completed Projects\\Fluetro-OS": `
    <section class="category"><div class="items">
        <button class="item" type="button" data-type="folder" data-loc="C:\\Documents and Settings\\Ansh\\Documents\\Completed Projects\\Fluetro-OS\\assets"><img src="./images/fld.png" alt=""><span>assets</span></button>
        <button class="item" type="button" data-type="file"><img src="./images/file.png" alt=""><span>README.md</span></button>
        <button class="item" type="button" data-type="file"><img src="./images/html.png" alt=""><span>index.html</span></button>
        <button class="item" type="button" data-type="file"><img src="./images/js.png" alt=""><span>script.js</span></button>
        <button class="item" type="button" data-type="file"><img src="./images/css.png" alt=""><span>style.css</span></button>
        <button class="item" type="button" data-type="repoview" data-loc="https://gitingest.com/TonyStark965-404/Fluetro-OS"><img src="./images/gilnk.png" alt=""><span>View repo details</span></button>
        <button class="item" type="button" data-type="link" data-loc="https://github.com/TonyStark965-404/Fluetro-OS"><img src="./images/lnk.png" alt=""><span>Visit repo</span></button>
    </div></section>
`,

    "C:\\Documents and Settings\\Ansh\\Documents\\Completed Projects\\Fluetro-OS\\assets": `
    <section class="category"><div class="items">
        <button class="item" type="button" data-type="link" data-loc="https://github.com/TonyStark965-404/Fluetro-OS/tree/main/assets"><img src="./images/lnk.png" alt=""><span>View folder on GitHub</span></button>
    </div></section>
`,

    "C:\\Documents and Settings\\Ansh\\Documents\\Completed Projects\\DeanBot": `
    <section class="category"><div class="items">
        <button class="item" type="button" data-type="file"><img src="./images/file.png" alt=""><span>.env.example</span></button>
        <button class="item" type="button" data-type="file"><img src="./images/file.png" alt=""><span>.gitignore</span></button>
        <button class="item" type="button" data-type="file"><img src="./images/file.png" alt=""><span>README.md</span></button>
        <button class="item" type="button" data-type="file"><img src="./images/js.png" alt=""><span>index.js</span></button>
        <button class="item" type="button" data-type="file"><img src="./images/file.png" alt=""><span>package-lock.json</span></button>
        <button class="item" type="button" data-type="file"><img src="./images/file.png" alt=""><span>package.json</span></button>
        <button class="item" type="button" data-type="repoview" data-loc="https://gitingest.com/TonyStark965-404/DeanBot"><img src="./images/gilnk.png" alt=""><span>View repo details</span></button>
        <button class="item" type="button" data-type="link" data-loc="https://github.com/TonyStark965-404/DeanBot"><img src="./images/lnk.png" alt=""><span>Visit repo</span></button>
    </div></section>
`,

    "C:\\Documents and Settings\\Ansh\\Documents\\Completed Projects\\NIGERUNDAYO---A-Slack-Bot": `
    <section class="category"><div class="items">
        <button class="item" type="button" data-type="file"><img src="./images/file.png" alt=""><span>.env.example</span></button>
        <button class="item" type="button" data-type="file"><img src="./images/file.png" alt=""><span>.gitignore</span></button>
        <button class="item" type="button" data-type="file"><img src="./images/file.png" alt=""><span>README.md</span></button>
        <button class="item" type="button" data-type="file"><img src="./images/js.png" alt=""><span>index.js</span></button>
        <button class="item" type="button" data-type="file"><img src="./images/file.png" alt=""><span>package-lock.json</span></button>
        <button class="item" type="button" data-type="file"><img src="./images/file.png" alt=""><span>package.json</span></button>
        <button class="item" type="button" data-type="repoview" data-loc="https://gitingest.com/TonyStark965-404/NIGERUNDAYO---A-Slack-Bot"><img src="./images/gilnk.png" alt=""><span>View repo details</span></button>
        <button class="item" type="button" data-type="link" data-loc="https://github.com/TonyStark965-404/NIGERUNDAYO---A-Slack-Bot"><img src="./images/lnk.png" alt=""><span>Visit repo</span></button>
    </div></section>
`,

    "C:\\Documents and Settings\\Ansh\\Documents\\Completed Projects\\Fluent-Minesweeper": `
    <section class="category"><div class="items">
        <button class="item" type="button" data-type="file"><img src="./images/file.png" alt=""><span>README.md</span></button>
        <button class="item" type="button" data-type="file"><img src="./images/html.png" alt=""><span>index.html</span></button>
        <button class="item" type="button" data-type="file"><img src="./images/js.png" alt=""><span>script.js</span></button>
        <button class="item" type="button" data-type="file"><img src="./images/css.png" alt=""><span>style.css</span></button>
        <button class="item" type="button" data-type="repoview" data-loc="https://gitingest.com/TonyStark965-404/Fluent-Minesweeper"><img src="./images/gilnk.png" alt=""><span>View repo details</span></button>
        <button class="item" type="button" data-type="link" data-loc="https://github.com/TonyStark965-404/Fluent-Minesweeper"><img src="./images/lnk.png" alt=""><span>Visit repo</span></button>
    </div></section>
`,

    "C:\\Documents and Settings\\Ansh\\Documents\\Completed Projects\\Fluent-2048": `
    <section class="category"><div class="items">
        <button class="item" type="button" data-type="file"><img src="./images/pic.png" alt=""><span>2048.jpg</span></button>
        <button class="item" type="button" data-type="file"><img src="./images/file.png" alt=""><span>README.md</span></button>
        <button class="item" type="button" data-type="file"><img src="./images/html.png" alt=""><span>index.html</span></button>
        <button class="item" type="button" data-type="file"><img src="./images/js.png" alt=""><span>script.js</span></button>
        <button class="item" type="button" data-type="file"><img src="./images/css.png" alt=""><span>style.css</span></button>
        <button class="item" type="button" data-type="repoview" data-loc="https://gitingest.com/TonyStark965-404/Fluent-2048"><img src="./images/gilnk.png" alt=""><span>View repo details</span></button>
        <button class="item" type="button" data-type="link" data-loc="https://github.com/TonyStark965-404/Fluent-2048"><img src="./images/lnk.png" alt=""><span>Visit repo</span></button>
    </div></section>
`,

    "C:\\Documents and Settings\\Ansh\\Documents\\Completed Projects\\WebOS-Browser": `
    <section class="category"><div class="items">
        <button class="item" type="button" data-type="file"><img src="./images/file.png" alt=""><span>README.md</span></button>
        <button class="item" type="button" data-type="file"><img src="./images/html.png" alt=""><span>index.html</span></button>
        <button class="item" type="button" data-type="file"><img src="./images/js.png" alt=""><span>script.js</span></button>
        <button class="item" type="button" data-type="file"><img src="./images/css.png" alt=""><span>style.css</span></button>
        <button class="item" type="button" data-type="repoview" data-loc="https://gitingest.com/TonyStark965-404/WebOS-Browser"><img src="./images/gilnk.png" alt=""><span>View repo details</span></button>
        <button class="item" type="button" data-type="link" data-loc="https://github.com/TonyStark965-404/WebOS-Browser"><img src="./images/lnk.png" alt=""><span>Visit repo</span></button>
    </div></section>
`,
    "C:\\Documents and Settings\\Ansh\\Documents\\Completed Projects": `
    <section class="category">
        <div class="items">
            <button class="item" type="button" data-loc="C:\\Documents and Settings\\Ansh\\Documents\\Completed Projects\\DeanBot" data-type="folder">
                <img src="./images/fld.png" alt="">
                <span>DeanBot</span>
            </button>
            <button class="item" type="button" data-loc="C:\\Documents and Settings\\Ansh\\Documents\\Completed Projects\\Fluent-2048" data-type="folder">
                <img src="./images/fld.png" alt="">
                <span>Fluent-2048</span>
            </button>
            <button class="item" type="button" data-loc="C:\\Documents and Settings\\Ansh\\Documents\\Completed Projects\\Fluent-Minesweeper" data-type="folder">
                <img src="./images/fld.png" alt="">
                <span>Fluent-Minesweeper</span>
            </button>
            <button class="item" type="button" data-loc="C:\\Documents and Settings\\Ansh\\Documents\\Completed Projects\\Fluent-New-Tab" data-type="folder">
                <img src="./images/fld.png" alt="">
                <span>Fluent-New-Tab</span>
            </button>
            <button class="item" type="button" data-loc="C:\\Documents and Settings\\Ansh\\Documents\\Completed Projects\\Fluetro-OS" data-type="folder">
                <img src="./images/fld.png" alt="">
                <span>Fluetro-OS</span>
            </button>
            <button class="item" type="button" data-loc="C:\\Documents and Settings\\Ansh\\Documents\\Completed Projects\\NIGERUNDAYO---A-Slack-Bot" data-type="folder">
                <img src="./images/fld.png" alt="">
                <span>NIGERUNDAYO---A-Slack-Bot</span>
            </button>
            <button class="item" type="button" data-loc="C:\\Documents and Settings\\Ansh\\Documents\\Completed Projects\\WebOS-Browser" data-type="folder">
                <img src="./images/fld.png" alt="">
                <span>WebOS-Browser</span>
            </button>
        </div>
    </section>
`,
    "C:\\Documents and Settings\\Ansh\\Documents\\Active Projects": `<section class="category">
                                        <div class="items">
                                            <button class="item" type="button"
                                                data-loc="C:\\Documents and Settings\\Ansh\\Documents\\Active Projects\\Lucid-o-Prism"
                                                data-type="folder">
                                                <img src="./images/fld.png" alt="">
                                                <span>Lucid-o-Prism</span>
                                            </button>
                                        </div>
                                    </section>`,
    "C:\\Documents and Settings\\Ansh\\Documents\\Active Projects\\Lucid-o-Prism": `
<section class="category"><div class="items">
        <button class="item" type="button" data-type="file"><img src="./images/file.png" alt=""><span>README.md</span></button>
        <button class="item" type="button" data-type="file"><img src="./images/html.png" alt=""><span>index.html</span></button>
        <button class="item" type="button" data-type="file"><img src="./images/js.png" alt=""><span>script.js</span></button>
        <button class="item" type="button" data-type="file"><img src="./images/css.png" alt=""><span>style.css</span></button>
    </div></section>
`,
    "Recycle Bin": `<section class="category">
                                        <div class="items">
                                            <button class="item" type="button"
                                                data-type="folder">
                                                <img src="./images/fld.png" alt="">
                                                <span>AeroStat</span>
                                            </button>
                                            <button class="item" type="button"
                                                data-type="folder">
                                                <img src="./images/fld.png" alt="">
                                                <span>Kurohana KH75</span>
                                            </button>
                                            <button class="item" type="button"
                                                data-type="folder">
                                                <img src="./images/fld.png" alt="">
                                                <span>Project ICARUS</span>
                                            </button>
                                            <button class="item" type="button"
                                                data-type="folder">
                                                <img src="./images/fld.png" alt="">
                                                <span>The Hollow Voice</span>
                                            </button>
                                            <button class="item" type="button"
                                                data-type="folder">
                                                <img src="./images/fld.png" alt="">
                                                <span>Unicorntroller</span>
                                            </button>
                                        </div>
                                    </section>`,
    "Control Panel": `<section class="category">
                                        <div class="items">
                                        <button class="item" type="button" data-win="arpa" title="Shows a list of programs made by Ansh that are implemented here"
                                         data-type="shortcut">
                                                <img src="./images/arp.png" alt="">
                                                <span>Add or Remove Programs</span>
                                            </button>
                                            <button class="item" type="button" data-win="disps"
                                                data-type="shortcut">
                                                <img src="./images/disp.png" alt="">
                                                <span>Display</span>
                                            </button>
                                            <button class="item" type="button" data-win="sysps"
                                         data-type="shortcut">
                                                <img src="./images/sys.png" alt="">
                                                <span>System</span>
                                            </button>
                                        </div>
                                    </section>`
}
const view = document.getElementById("view");
const path = document.getElementById("path");
const go = document.getElementById("go");
let cur = "C:\\";
let back = [];
let fwrd = [];
const OGSidebar = document.querySelector("#explorerWindow .sb").innerHTML;
function goTo(loc, hist = false) {
    if (typeof loc !== "string") return;
    loc = loc.trim();
    const dest = Object.keys(fstrux).find(p => p.toLowerCase() === loc.toLowerCase());
    if (!dest) return;
    if (dest === cur) return;
    if (!hist) {
        if (cur && cur.toLowerCase() !== "c:\\") back.push(cur);
        fwrd = [];
    }
    cur = dest;
    path.value = cur;
    view.innerHTML = fstrux[cur] || "";
    const sbcp = document.querySelector(".sbcp");
    const sb = document.querySelector(".sb");
    const tsk = document.querySelector("#sys");
    const main = document.querySelector(".main");
    const sys = tsk.querySelector(".tasks");
    sb.classList.remove("hide");
    sbcp.classList.remove("show");
    if (loc === "My Computer") {
        tsk.classList.remove("c");
        tsk.classList.remove("d");
        main.classList.remove("hidden-view");
        sys.textContent = "System Tasks";
    } else if (loc === "C:\\" || loc === "C:\\Program Files" || loc === "C:\\WINDOWS") {
        main.classList.add("hidden-view");
        tsk.classList.add("c");
        sys.textContent = "System Tasks";
    } else {
        tsk.classList.add("d");
        if (loc === "Recycle Bin") {
            sys.textContent = "Recycle Bin tasks";
        } else if (dest === "Control Panel") {
            sb.classList.add("hide");
            sbcp.classList.add("show");
        } else {
            sys.textContent = "File and Folder tasks";
        }
    }
    syncLocUi(loc);
    document.querySelectorAll(".grpcon button").forEach((btn) => {
        const btnLoc = (btn.dataset.loc || "").trim().toLowerCase();
        const isCurrent = btnLoc === cur.toLowerCase();
        btn.style.display = isCurrent ? "none" : "";
    })
    bkbtn.classList.toggle("disabled", !back.length);
    fwbtn.classList.toggle("disabled", !fwrd.length);
}
const rv = document.getElementById("rvWindow");
const rvif = document.getElementById("rvif");
const dispW = document.getElementById("dispWindow");
const syspW = document.getElementById("syspWindow");
view.addEventListener("dblclick", e => {
    const item = e.target.closest(".item");
    if (!item) return;
    const loc = item.dataset.loc;
    if (item.dataset.type === "link") {
        window.open(loc, "_blank", "noopener,noreferrer");
        return;
    } else if (item.dataset.type === "repoview") {
        rv.classList.add("open");
        focWin(rv);
        updateTaskbar(rv);
        rvif.src = loc;
    } else if (item.dataset.win === "disps") {
        openDisplay();
    }
    else if (item.dataset.win === "sysps") {
        syspW.classList.add("open");
        focWin(syspW);
    }
    else if (item.dataset.win === "arpa") {
        arpW.classList.add("open");
        focWin(arpW);
        updateTaskbar(arpW);
    }
    else goTo(loc);
})
go.addEventListener("click", () => goTo(path.value));
path.addEventListener("keydown", e => {
    if (e.key === "Enter") {
        goTo(path.value);
        path.blur();
    }
})
const bkbtn = document.getElementById("back");
const fwbtn = document.getElementById("forward");
bkbtn.addEventListener("click", () => {
    if (!back.length) {
        return;
    }
    fwrd.push(cur);
    goTo(back.pop(), true);
    bkbtn.classList.toggle("disabled", !back.length);
    fwbtn.classList.toggle("disabled", !fwrd.length);
})
fwbtn.addEventListener("click", () => {
    if (!fwrd.length) {
        return;
    }
    back.push(cur);
    goTo(fwrd.pop(), true);
    bkbtn.classList.toggle("disabled", !back.length);
    fwbtn.classList.toggle("disabled", !fwrd.length);
})
const locIcons = {
    fld: "./images/fldm.png",
    cmp: "./images/cmp.png",
    mydoc: "./images/v13_8.png",
    shdoc: "./images/fldm.png",
    drv: "./images/drive.png",
    bin: "./images/v13_3.png",
    ctrl: "./images/stg.png"
};
function getLocIcon(p) {
    const k = (p || "").trim().toLowerCase();
    if (k === "my computer") return locIcons.cmp;
    if (k === "recycle bin") return locIcons.bin;
    if (k === "control panel") return locIcons.ctrl;
    if (k === "c:\\") return locIcons.drv;
    if (k === "c:\\documents and settings\\ansh\\documents") return locIcons.mydoc;
    if (k === "c:\\documents and settings\\all users\\documents") return locIcons.shdoc;
    return locIcons.fld;
}
function getLocName(p) {
    const k = p.toLowerCase();
    if (k === "c:\\") return "Local Disk (C:)";
    if (k === "c:\\documents and settings\\ansh\\documents") return "My Documents";
    if (k === "c:\\documents and settings\\all users\\documents") return "Shared Documents";
    const parts = p.split("\\").filter(Boolean);
    return parts[parts.length - 1] || p;
}
function syncLocUi(p) {
    const ico = getLocIcon(p);
    const name = getLocName(p);
    const tImg = exW.querySelector(".wintit-info.e img");
    const tTxt = exW.querySelector(".wintit-info.e span");
    if (tImg) tImg.src = ico;
    if (tTxt) tTxt.textContent = name;
    const aImg = exW.querySelector(".adbr img");
    if (aImg) aImg.src = ico;
    const sImg = exW.querySelector("#sel img");
    const sTxt = exW.querySelector("#sel span");
    const cnt = exW.querySelector("#cnt");
    if (sImg) sImg.src = ico;
    if (sTxt) sTxt.textContent = name;
    if (p.toLowerCase() === "c:\\") {
        cnt.textContent = "3 objects";
    }
    else if (p.toLowerCase() === "c:\\windows") {
        cnt.textContent === "106 objects"
    }
    else if (p.toLowerCase() === "c:\\program files") {
        cnt.textContent === "15 objects"
    }
    else if (cnt) {
        const n = view.querySelectorAll(".category .items .item").length;
        cnt.textContent = `${n} ${n === 1 ? "object" : "objects"}`;
    }
    const tbItem = document.querySelector(`.running .runningapp[data-window="${exW.id}"]`);
    if (tbItem) {
        const tbImg = tbItem.querySelector("img");
        const tbTxt = tbItem.querySelector("span");
        if (tbImg) tbImg.src = ico;
        if (tbTxt) tbTxt.textContent = name;
        tbItem.setAttribute("aria-label", name);
    }
}
document.querySelectorAll(".grpcon button").forEach((btn) => {
    btn.addEventListener("click", () => {
        const loc = btn.dataset.loc;
        goTo(loc);
    })
})
const lOb = document.getElementById("lo");
const tOb = document.getElementById("to");
const dim = document.getElementById("dim");
const lOs = document.getElementById("dlgLogoff");
const tOs = document.getElementById("dlgOff");
function openDlg(id) {
    dim.hidden = false;
    id.hidden = false;
    id.querySelector('.xpbtn').focus();
}
function closeDlg() {
    dim.hidden = true;
    document.querySelectorAll('.xpdlg').forEach((d) => (d.hidden = true));
}
const stds = document.getElementById("sf");
function powerOff() {
    closeDlg();
    stds.classList.remove("hd");
    setTimeout(() => {
        stds.classList.add("hd");
        blank.classList.add("show");
        window.close();
    }, 1000);
}
function restart() {
    closeDlg();
    stds.classList.remove("hd");
    setTimeout(() => {
        stds.classList.add("hd");
        location.reload();
    }, 1000);
}
const blank = document.getElementById("blnk");
function fluetro() {
    closeDlg();
    stds.classList.remove("hd");
    setTimeout(() => {
        stds.classList.add("hd");
        blank.classList.add("show");
        window.location.href = "https://fluetro-os.vercel.app/";
    }, 1000);
}
const lOgSc = document.getElementById("wl");
const lgos = document.getElementById("lf");
function logOff() {
    closeDlg();
    lgos.classList.remove("hd");
    setTimeout(() => {
        lgos.classList.add("hd");
        lOgSc.classList.remove("hd");
    }, 1000);
}
document.addEventListener('click', (e) => {
    const act = e.target.closest('[data-act]')?.dataset.act;
    ({
        cancel: closeDlg,
        restart: () => restart(),
        off: powerOff,
        logoff: () => logOff(),
        fluetro: () => fluetro()
    })[act]?.();
});
addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        e.preventDefault();
        closeDlg();
    }
});
lOb.addEventListener("click", () => {
    openDlg(lOs)
})
tOb.addEventListener("click", () => {
    openDlg(tOs);
})
const tony = document.getElementById("wlUser");
tony.addEventListener("click", () => {
    lOgSc.classList.add("lgin");
    setTimeout(() => {
        lOgSc.classList.add("hd");
        lOgSc.classList.remove("lgin");
    }, 2500)
})
const $ = (id) => document.getElementById(id);
const desktop = document.querySelector('.desktop');
const WALLPAPERS = [
    { name: '(None)', src: null },
    { name: 'Autumn', src: './images/wp/autumn.jpg' },
    { name: 'Azul', src: './images/wp/azul.jpg' },
    { name: 'Bliss', src: './images/v2_2.png' },
    { name: 'Tulips', src: './images/wp/tulips.jpg' },
    { name: 'Stonehenge', src: './images/wp/stonehenge.jpg' },
];

const dw = {
    win: $('dispWindow'), list: $('bgList'), mon: $('monScreen'),
    pos: $('bgPos'), apply: $('dwApply'), btn: $('colorBtn'), input: $('colorInput'),
};
let applied = { i: 3, pos: 'stretch', color: '#004e98' };
let pending = { ...applied };

function layout(el, src, pos, scale) {
    el.style.backgroundImage = src ? `url("${src}")` : 'none';
    el.style.backgroundPosition = 'center';
    el.style.backgroundRepeat = 'no-repeat';
    if (!src) return;
    if (pos === 'stretch') { el.style.backgroundSize = '100% 100%'; return; }
    const im = new Image();
    im.onload = () => {
        el.style.backgroundSize = `${im.width * scale}px ${im.height * scale}px`;
        el.style.backgroundRepeat = pos === 'tile' ? 'repeat' : 'no-repeat';
        localStorage.setItem("wall.backgroundImage", im);
    };
    im.src = src;
    reader.readAsDataURL(file);
}

function paintPreview() {
    layout(dw.mon, WALLPAPERS[pending.i].src, pending.pos, 153 / innerWidth);
    dw.mon.style.backgroundColor = pending.color;
    dw.btn.style.setProperty('--c', pending.color);
    dw.apply.disabled = JSON.stringify(pending) === JSON.stringify(applied);
}

function renderList() {
    dw.list.innerHTML = WALLPAPERS.map((w, i) => `
        <div class="bgitem${i === pending.i ? ' sel' : ''}" data-i="${i}">
            <img src="${w.src ? './images/wpicon.png' : './images/none.png'}" alt=""><span>${w.name}</span>
        </div>`).join('');
}

dw.list.addEventListener('click', (e) => {
    const it = e.target.closest('.bgitem');
    if (!it) return;
    dw.list.querySelector('.sel')?.classList.remove('sel');
    it.classList.add('sel');
    pending.i = +it.dataset.i;
    paintPreview();
});
dw.pos.addEventListener('change', () => { pending.pos = dw.pos.value; paintPreview(); });
dw.btn.addEventListener('click', () => dw.input.click());
dw.input.addEventListener('input', () => { pending.color = dw.input.value; paintPreview(); });

function applyBg() {
    layout(desktop, WALLPAPERS[pending.i].src, pending.pos, 1);
    desktop.style.backgroundColor = pending.color;
    applied = { ...pending };
    paintPreview();
}

function openDisplay() {
    pending = { ...applied };
    dw.pos.value = pending.pos;
    renderList();
    paintPreview();
    dw.win.classList.add('open');
    dw.win.style.left = Math.max(0, (innerWidth - 402) / 2) + 'px';
    dw.win.style.top = Math.max(0, (innerHeight - 454) / 2 - 40) + 'px';
    focWin?.(dw.win);
}
const closeDisplay = () => dw.win.classList.remove('open');

$('dwOk').onclick = () => { applyBg(); closeDisplay(); };
$('dwCancel').onclick = closeDisplay;
dw.apply.onclick = applyBg;
dw.win.querySelector('.cl').onclick = closeDisplay;

document.getElementById('view').addEventListener('dblclick', (e) => {
    if (e.target.closest('.item')?.dataset.cpl === 'display') openDisplay();
});
$('dwBrowse').onclick = () => $('browseInput').click();

$('browseInput').addEventListener('change', (e) => {
    const f = e.target.files[0];
    if (!f || !f.type.startsWith('image/')) return;

    WALLPAPERS.push({
        name: f.name.replace(/\.[^.]+$/, ''),
        src: URL.createObjectURL(f),
    });
    pending.i = WALLPAPERS.length - 1;
    renderList();
    dw.list.scrollTop = dw.list.scrollHeight;
    paintPreview();
    e.target.value = '';
});
const CM_DESKTOP = [
    {
        t: 'Arrange Icons By', sub: [
            { t: 'Name', tk: 1 }, { t: 'Size' }, { t: 'Type' }, { t: 'Modified' }, '-',
            { t: 'Auto Arrange' }, { t: 'Align to Grid', chk: 1 }, '-',
            { t: 'Show Desktop Icons', chk: 1 },
        ]
    },
    { t: 'Refresh', act: 'refresh' },
    '-',
    { t: 'Paste', dis: 1 },
    { t: 'Paste Shortcut', dis: 1 },
    '-',
    { t: 'New', sub: [{ t: 'Folder' }, { t: 'Shortcut' }, '-', { t: 'Text Document' }] },
    '-',
    { t: 'Properties', act: 'props' },
];
const cmHTML = (items) => items.map((it) => it === '-'
    ? '<div class="cm-sep"></div>'
    : `<div class="cm-item${it.sub ? ' sub' : ''}${it.dis ? ' dis' : ''}${it.chk ? ' chk' : ''}"` +
    `${it.act ? ` data-cm="${it.act}"` : ''}>${it.t}` +
    `${it.sub ? `<div class="cm-sub">${cmHTML(it.sub)}</div>` : ''}</div>`
).join('');
const cm = document.createElement('div');
cm.className = 'cm';
cm.hidden = true;
cm.innerHTML = cmHTML(CM_DESKTOP);
document.body.append(cm);
function showCm(x, y) {
    cm.hidden = false;
    const w = cm.offsetWidth, h = cm.offsetHeight;
    cm.classList.toggle('flip', x + w + 140 > innerWidth);
    cm.style.left = (x + w > innerWidth ? x - w : x) + 'px';
    cm.style.top = (y + h > innerHeight - 30 ? y - h : y) + 'px';
}
const closeCm = () => (cm.hidden = true);
document.addEventListener('contextmenu', (e) => {
    const onDesktop = e.target.closest('.desktop') &&
        !e.target.closest('.appwin, .taskbar, .start-menu, .desktop-icon, .screen, .cm');
    if (!onDesktop) return;
    e.preventDefault();
    showCm(e.clientX, e.clientY);
});
document.addEventListener('pointerdown', (e) => { if (!cm.contains(e.target)) closeCm(); });
addEventListener('keydown', (e) => { if (e.key === 'Escape') closeCm(); });
addEventListener('blur', closeCm);
addEventListener('resize', closeCm);
cm.addEventListener('click', (e) => {
    const it = e.target.closest('.cm-item');
    if (!it || it.classList.contains('dis') || it.classList.contains('sub')) return;
    closeCm();
    ({ refresh: refreshDesktop, props: openDisplay })[it.dataset.cm]?.();
});
function refreshDesktop() {
    const icons = document.querySelector('.desktop-icons');
    icons.style.visibility = 'hidden';
    setTimeout(() => (icons.style.visibility = ''), 150);
}
function openApp(app){
    app.classList.add("open");
    focWin(app);
    updateTaskbar(app);
}
document.querySelectorAll('.appwin.dlg [data-close]').forEach((b) =>
    b.addEventListener('click', () => b.closest('.appwin').classList.remove('open')));
const PROGRAMS = [
    {
        id: 'minesweeper',
        name: 'Fluent Minesweeper',
        icon: './images/minesweeper.png',
        size: 2.4,
        used: 'frequently',
        last: '2026-12-09',
        desc: 'A Windows Fluent-inspired Minesweeper game.',
        tech: 'HTML, CSS, JavaScript',
        src: 'https://github.com/TonyStark965-404/Fluent-Minesweeper',
        system: false,
        open: null
    },
    {
        id: '2048',
        name: 'Fluent 2048',
        icon: './images/F2048.svg',
        size: 1.8,
        used: 'frequently',
        last: '2026-12-09',
        desc: 'A Fluent-inspired version of the classic 2048 game.',
        tech: 'HTML, CSS, JavaScript',
        src: 'https://github.com/TonyStark965-404/Fluent-2048',
        system: false,
        open: null
    },
    {
        id: 'calc',
        name: 'Calculator',
        icon: './images/calc.png',
        size: 0.5,
        used: 'occasionally',
        last: '2026-12-05',
        desc: 'A standard calculator built into this operating system.',
        tech: 'HTML, CSS, JavaScript',
        system: true,
        open: null
    },
    {
        id: 'webos',
        name: 'WebOS Browser',
        icon: './images/bro2.png',
        size: 8.6,
        used: 'frequently',
        last: '2026-12-08',
        desc: 'A browser project inspired by desktop operating systems.',
        tech: 'HTML, CSS, JavaScript',
        src: 'https://github.com/TonyStark965-404/WebOS-Browser',
        system: false,
        open: null
    },
    {
        id: 'fluetro',
        name: 'Fluetro OS Extension',
        icon: './images/fluetro.png',
        size: 4.2,
        used: 'occasionally',
        last: '2026-12-07',
        desc: 'An extension for this OS that allows you to restart into Fluetro OS.',
        tech: 'HTML, CSS, JavaScript',
        src: 'https://github.com/TonyStark965-404/Fluetro-OS',
        system: false,
    }
];
const RANK = {
    frequently: 0,
    occasionally: 1,
    rarely: 2
};
const SORTS = {
    'Name': (a, b) =>
        a.name.localeCompare(b.name),
    'Size': (a, b) =>
        b.size - a.size,
    'Frequency of use': (a, b) =>
        RANK[a.used] - RANK[b.used] ||
        a.name.localeCompare(b.name),
    'Date last used': (a, b) =>
        new Date(b.last) - new Date(a.last)
};
const esc = (s) => String(s).replace(/[&<>"']/g, (c) =>
({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
}[c])
);
let arpSel = null;
function renderArp() {
    const list = document.getElementById('arpList');
    const sort = document.getElementById('arpSort');
    const sortFn = SORTS[sort.value] || SORTS.Name;
    const sorted = [...PROGRAMS].sort(sortFn);
    list.innerHTML = sorted.map((p) => `
        <div class="arp-row${p.id === arpSel ? ' sel' : ''}"
             data-id="${esc(p.id)}">
            <div class="arp-head">
                <img src="${esc(p.icon)}" alt="">
                <span class="nm">${esc(p.name)}</span>
                <span class="sz">
                    <em>Size</em>
                    <b>${p.size.toFixed(2)} MB</b>
                </span>
            </div>
            <div class="arp-more">
                <div class="meta">
                    <span>Used</span>
                    <span>${esc(p.used)}</span>
                </div>

                <div class="meta">
                    <span>Last Used On</span>
                    <span>${esc(p.last)}</span>
                </div>

                <div class="meta">
                    <span>Type</span>
                    <span>${p.system ? 'System App' : 'User App'}</span>
                </div>

                <p>${esc(p.desc)}</p>

                <p>Built with ${esc(p.tech)}</p>

                <div class="btns">
                    <button class="xpbtn ${p.open ? '' : 'dis'}" type="button" data-do="open">
                        Open
                    </button>

                    <button class="xpbtn ${p.src ? '' : 'dis'}" type="button"
                        data-do="src" >
                        View Source
                    </button>
                </div>

            </div>
        </div>
    `).join('');
}
document.getElementById('arpSort').addEventListener('change', renderArp);
document.getElementById('arpList').addEventListener('click', (e) => {
    const row = e.target.closest('.arp-row');
    if (!row) return;
    const p = PROGRAMS.find(x => x.id === row.dataset.id);
    if (!p) return;
    const act = e.target.closest('[data-do]')?.dataset.do;
    if (act === 'open') {
        if (typeof p.open === 'function') {
            p.open();
        }
        return;
    }
    if (act === 'src') {
        if (p.src) {
            window.open(p.src, '_blank', 'noopener,noreferrer');
        }
        return;
    }
    arpSel = p.id;
    document.querySelector('#arpList .sel')?.classList.remove('sel');
    row.classList.add('sel');
});
renderArp();
