const resizer = document.getElementById("resizer");
const sidebar = document.getElementById("sidebar");
const rightcontainer = document.getElementById("rightcontain");

let isResizing = false;

resizer.addEventListener("mousedown", (e) => {
  isResizing = true;
  document.body.style.cursor = "col-resize";
  e.preventDefault();
});

document.addEventListener("mousemove", (e) => {
  if (!isResizing) return;

  let newWidth = e.clientX;

  if (newWidth > 210 && newWidth < 420) {
    sidebar.style.width = newWidth + "px";
    updateAllPositions();
  }
});

document.addEventListener("mouseup", () => {
  isResizing = false;
  document.body.style.cursor = "default";
});

//open/close sidebar

const panel = document.getElementById("panel");
const panelin = document.querySelector(".open-close-sidebar");
const root = document.documentElement;
let open = false;

function toggle() {
  open = !open;
  root.style.setProperty(
    "--next",
    open
      ? "translateY(30px) translateX(-15px)"
      : "translateY(30px) translateX(-50px)",
  );
}
panel.addEventListener("click", () => {
  sidebar.classList.toggle("panel-effect");
  panel.classList.toggle("button-3-fixed");
  toggle();
  updateAllPositions();
});
sidebar.addEventListener("transitionend", (e) => {
  if (e.propertyName === "transform") {
    updateAllPositions();
  }
});
const menuItems = document.querySelectorAll(".btns");

menuItems.forEach((item) => {
  // Hover
  item.addEventListener("mouseenter", () => {
    if (!item.classList.contains("click-effect")) {
      item.classList.add("hover-effect");
    }
  });

  // Mouse leave
  item.addEventListener("mouseleave", () => {
    item.classList.remove("hover-effect");
  });

  // Click
  item.addEventListener("click", () => {
    const icon = document.querySelector(".luicon");
    // Remove active class from all items
    menuItems.forEach((menu) => {
      menu.classList.remove("click-effect");
      icon.classList.remove("click-effect");
    });
    // Add active class to clicked item
    item.classList.add("click-effect");
    icon.classList.remove("click-effect");
  });
});

//icon show when mouse enter in sidebar
const iconshow = document.querySelector(".sideentershow");
const iconshowhover = document.querySelector(".icon-hidden button");
sidebar.addEventListener("mouseenter", () => {
  iconshow.style.display = "initial";
});

sidebar.addEventListener("mouseleave", () => {
  iconshow.style.display = "none";
});
// icon show when mouse enter myproject button
const plusshow = document.querySelector(".plusshow");
const title = document.querySelector(".title");
const threedot = document.querySelector(".more-option");

title.addEventListener("mouseenter", () => {
  plusshow.style.display = "initial";
});

title.addEventListener("mouseleave", () => {
  plusshow.style.display = "none";
});
//hover effect on icon
function hovereffect(elements) {
  elements.addEventListener("mouseenter", () => {
    elements.style.background = "#d6d6d665";
  });

  elements.addEventListener("mouseleave", () => {
    elements.style.background = "transparent";
  });
}
hovereffect(plusshow);
hovereffect(iconshow);
hovereffect(threedot);

// dropdown click and opened a daily tabset contain

const dailytab = document.querySelector(".daily-tabset");
const dropdown = document.querySelector(".dropdown");

dropdown.addEventListener("click", () => {
  dailytab.style.display = "initial";
  dropdown.classList.add("dropdown-clickeffect");
});
dailytab.addEventListener("click", () => {
  dailytab.style.display = "none";
  dropdown.classList.remove("dropdown-clickeffect");
});

// help click and opened a daily tabset-2 contain

const dailytab2 = document.querySelector(".daily-tabset-2");
const help = document.querySelector(".help");

help.addEventListener("click", () => {
  dailytab2.style.display = "initial";
  help.classList.add("dropdown-clickeffect");
});
dailytab2.addEventListener("click", () => {
  dailytab2.style.display = "none";
  help.classList.remove("dropdown-clickeffect");
});

//daily tab-3 opening on clicking more option in my project section

const dailytab3 = document.querySelector(".daily-tabset-3");
const moreopbtn = document.getElementById("more-op-tab");
const menulist3 = document.querySelector(".menu-list-3");

moreopbtn.addEventListener("click", () => {
  dailytab3.style.display = "initial";
  moreopbtn.classList.add("dropdown-clickeffect");
  const rect = moreopbtn.getBoundingClientRect();
  menulist3.style.left = rect.left + 30 + "px";
  menulist3.style.body = rect.bottom + "px";
});
dailytab3.addEventListener("click", () => {
  dailytab3.style.display = "none";
  moreopbtn.classList.remove("dropdown-clickeffect");
});

const dailytab5 = document.querySelector(".daily-tabset-5");
const moreextionbtn = document.getElementById("more-extionbtn");
const menulist5 = document.querySelector(".menu-list-5");

moreextionbtn.addEventListener("click", () => {
  dailytab5.style.display = "initial";
  moreextionbtn.classList.add("dropdown-clickeffect");

  const rect = moreextionbtn.getBoundingClientRect();

  // Get menu height
  const menuHeight = menulist5.offsetHeight;

  // Space available below the button
  const spaceBelow = window.innerHeight - rect.bottom;

  if (spaceBelow >= menuHeight) {
    // Open below
    menulist5.style.left = rect.left + "px";
    menulist5.style.top = rect.bottom + "px";
  } else {
    // Open above
    menulist5.style.left = rect.left + "px";
    menulist5.style.top = rect.top - menuHeight + "px";
  }
});

dailytab5.addEventListener("click", () => {
  dailytab5.style.display = "none";
  moreextionbtn.classList.remove("dropdown-clickeffect");
});
menulist5.addEventListener("click", (e) => {
  e.stopPropagation();
});
const dailytab6 = document.querySelector(".daily-tabset-6");
const suppotingbtninbox = document.getElementById("suppotingbtn-inbox");
const menulist6 = document.querySelector(".menu-list-6");

suppotingbtninbox.addEventListener("click", () => {
  dailytab6.style.display = "initial";
  suppotingbtninbox.classList.add("dropdown-clickeffect");
  const rect = suppotingbtninbox.getBoundingClientRect();
  // Get menu height
  const menuHeight = menulist6.offsetHeight;

  // Space available below the button
  const spaceBelow = window.innerHeight - rect.bottom;

  if (spaceBelow >= menuHeight) {
    // Open below
    menulist6.style.left = rect.left + "px";
    menulist6.style.top = rect.bottom + "px";
  } else {
    // Open above
    menulist6.style.left = rect.left + "px";
    menulist6.style.top = rect.top - menuHeight + "px";
  }
});
dailytab6.addEventListener("click", () => {
  dailytab6.style.display = "none";
  suppotingbtninbox.classList.remove("dropdown-clickeffect");
});
menulist6.addEventListener("click", (e) => {
  e.stopPropagation();
});
const dailytab7 = document.querySelector(".daily-tabset-7");
const supportingbtnpriority = document.getElementById("supportingbtn-priority");
const prioritylist = document.querySelector(".priority-list");

supportingbtnpriority.addEventListener("click", () => {
  dailytab7.style.display = "initial";
  supportingbtnpriority.classList.add("dropdown-clickeffect");

  const rect = supportingbtnpriority.getBoundingClientRect();

  // Get menu height
  const menuHeight = prioritylist.offsetHeight;

  // Space available below the button
  const spaceBelow = window.innerHeight - rect.bottom;

  if (spaceBelow >= menuHeight) {
    // Open below
    prioritylist.style.left = rect.left - 25 + "px";
    prioritylist.style.top = rect.bottom + "px";
  } else {
    // Open above
    prioritylist.style.left = rect.left - 25 + "px";
    prioritylist.style.top = rect.top - menuHeight + "px";
  }
});

dailytab7.addEventListener("click", () => {
  dailytab7.style.display = "none";
  supportingbtnpriority.classList.remove("dropdown-clickeffect");
});
prioritylist.addEventListener("click", (e) => {
  e.stopPropagation();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    dailytab7.style.display = "none";
    dailytab6.style.display = "none";
    dailytab5.style.display = "none";
    comment.classList.remove("dropdown-clickeffect");
  }
});

//daily tab-4 opening on clicking more option in display section

const listcontent = document.querySelector(".list-content");
const panelcontain = document.querySelector(".panel-contain");

const moreoptbt = document.querySelector(".more-optbt");
const menulist4 = document.querySelector(".menu-list-4");

// First dropdown
listcontent.addEventListener("click", (e) => {
  e.stopPropagation();

  panelcontain.style.display = "initial";
  menulist4.style.display = "none";

  listcontent.classList.add("dropdown-clickeffect");
  moreoptbt.classList.remove("dropdown-clickeffect");
});

// Second dropdown
moreoptbt.addEventListener("click", (e) => {
  e.stopPropagation();

  menulist4.style.display = "initial";
  panelcontain.style.display = "none";

  moreoptbt.classList.add("dropdown-clickeffect");
  listcontent.classList.remove("dropdown-clickeffect");
});

// Click outside
document.addEventListener("click", (e) => {
  if (
    !panelcontain.contains(e.target) &&
    !listcontent.contains(e.target) &&
    !menulist4.contains(e.target) &&
    !moreoptbt.contains(e.target)
  ) {
    panelcontain.style.display = "none";
    menulist4.style.display = "none";

    listcontent.classList.remove("dropdown-clickeffect");
    moreoptbt.classList.remove("dropdown-clickeffect");
  }
});

// const listcontent = document.querySelector(".list-content");
// const panelcontain = document.querySelector(".panel-contain");

// listcontent.addEventListener("click", (e) => {
//   e.stopPropagation();

//   const isOpen = panelcontain.style.display === "initial";

//   panelcontain.style.display = isOpen ? "none" : "initial";

//   if (!isOpen) {
//     menulist4.style.display = "none";
//   }

//   listcontent.classList.toggle("dropdown-clickeffect", !isOpen);
// });

// document.addEventListener("click", (e) => {
//   if (!panelcontain.contains(e.target) && !listcontent.contains(e.target)) {
//     panelcontain.style.display = "none";
//     listcontent.classList.remove("dropdown-clickeffect");
//   }
// });

// const moreoptbt = document.querySelector(".more-optbt");
// const menulist4 = document.querySelector(".menu-list-4");

// moreoptbt.addEventListener("click", (e) => {
//   e.stopPropagation();
//   menulist4.style.display = "initial";
//   moreoptbt.classList.add("dropdown-clickeffect");
// });
// document.addEventListener("click", (e) => {
//   if (!menulist4.contains(e.target) && !moreoptbt.contains(e.target)) {
//     menulist4.style.display = "none";
//     moreoptbt.classList.remove("dropdown-clickeffect");
//   }
// });
const dropdowns = document.querySelectorAll(".dropdown-display");

dropdowns.forEach((dropdown) => {
  const selectBox = dropdown.querySelector(".select-box");
  const options = dropdown.querySelector(".options");
  const selected = dropdown.querySelector(".selected");
  const items = dropdown.querySelectorAll(".options li");

  // Open / close dropdown
  selectBox.addEventListener("click", (e) => {
    e.stopPropagation();

    // Close other dropdowns
    dropdowns.forEach((otherDropdown) => {
      if (otherDropdown !== dropdown) {
        otherDropdown.querySelector(".options").classList.remove("show");

        otherDropdown.querySelector(".select-box").classList.remove("active");
      }
    });

    options.classList.toggle("show");
    selectBox.classList.toggle("active");
  });

  // Select option
  items.forEach((item) => {
    item.addEventListener("click", (e) => {
      e.stopPropagation();

      // Remove active from all options
      items.forEach((i) => {
        i.classList.remove("active");

        const check = i.querySelector(".check-icon");

        if (check) {
          check.classList.remove("pop");
        }
      });

      // Add active to selected option
      item.classList.add("active");

      const check = item.querySelector(".check-icon");

      if (check) {
        check.classList.add("pop");
      }

      //  THIS UPDATES THE SELECTED TEXT
      selected.textContent = item.dataset.value;

      // Close dropdown
      options.classList.remove("show");
      selectBox.classList.remove("active");
    });
  });
});

// Click outside
document.addEventListener("click", () => {
  dropdowns.forEach((dropdown) => {
    dropdown.querySelector(".options").classList.remove("show");

    dropdown.querySelector(".select-box").classList.remove("active");
  });
});

//text area

const commentText = document.getElementById("commentText-comment");
const innerinputtextareasecondchild =
  document.getElementById("commentText-discp");
const commentTexttask = document.getElementById("commentText-task");
const commentTextsection = document.getElementById("commentText-section");

function resizeComment(comment) {
  comment.style.height = "auto";
  comment.style.height = comment.scrollHeight + "px";

  if (comment.scrollHeight > 150) {
    comment.style.height = "150px";
    comment.style.overflowY = "auto";
  } else {
    comment.style.overflowY = "hidden";
  }
}

commentText.addEventListener("input", function () {
  resizeComment(commentText);
});
// Resize the second textarea when typing
innerinputtextareasecondchild.addEventListener("input", function () {
  resizeComment(innerinputtextareasecondchild);
});
commentTexttask.addEventListener("input", function () {
  resizeComment(commentTexttask);
});
commentTextsection.addEventListener("input", function () {
  resizeComment(commentTextsection);
});
// comment tab close and open

const commenttab = document.querySelector(".comment-back-display");
const comment = document.querySelector(".comment");
const closetab = document.querySelector(".close-tab");
const closetabonback = document.querySelector(".comment-back");

comment.addEventListener("click", (e) => {
  e.stopPropagation();

  commenttab.style.display = "initial";

  comment.classList.add("dropdown-clickeffect");
});

closetab.addEventListener("click", (e) => {
  e.stopPropagation();

  commenttab.style.display = "none";

  comment.classList.remove("dropdown-clickeffect");
});

closetabonback.addEventListener("click", (e) => {
  if (e.target === closetabonback) {
    commenttab.style.display = "none";
    comment.classList.remove("dropdown-clickeffect");
  }
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    commenttab.style.display = "none";
    comment.classList.remove("dropdown-clickeffect");
  }
});

// search tab open/close

const searchbackdisplay = document.querySelector(".search-back-display");
const searchshowdisplay = document.getElementById("searchshowdisplay");
const searchbody = document.querySelector(".search-body");

searchshowdisplay.addEventListener("click", (e) => {
  e.stopPropagation();
  searchbackdisplay.style.display = "initial";
});

document.addEventListener("click", (e) => {
  if (!searchbody.contains(e.target)) {
    searchbackdisplay.style.display = "none";
  }
});
// Press Escape
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    searchbackdisplay.style.display = "none";
  }
});

//add task content
const navupbar = document.querySelector(".navup-contain button");
const numcount = document.querySelector(".number-count");

const clipbtn = document.querySelector(".clip-btn");
const example5 = document.querySelector(".example-5");

const example1 = document.querySelector(".example-1");

const example2 = document.querySelector(".example-2");
const button2 = document.querySelector(".button-2");

const example3 = document.querySelector(".example-3");

const example4 = document.querySelector(".example-4");
const help1 = document.querySelector(".help-1");

const example6 = document.querySelector(".example-6");
const help2 = document.querySelector(".help-2");

const example7 = document.querySelector(".example-7");
const help3 = document.querySelector(".help-3");

const example8 = document.querySelector(".example-8");
const help4 = document.querySelector(".help-4");

const example9 = document.querySelector(".example-9");
const help5 = document.querySelector(".help-5");

const example10 = document.querySelector(".example-10");
const help6 = document.querySelector(".help-6");

const example11 = document.querySelector(".example-11");
const help7 = document.querySelector(".help-7");

const example12 = document.querySelector(".example-12");
const plusshowbt = document.querySelector(".plusshowbt");

const example13 = document.querySelector(".example-13");
const sideentershowbt = document.querySelector(".sideentershowbt");

const example14 = document.querySelector(".example-14");

const example15 = document.querySelector(".example-15");

const example16 = document.querySelector(".example-16");

const example17 = document.querySelector(".example-17");
const help8 = document.querySelector(".help-8");

const example18 = document.querySelector(".example-18");
const help9 = document.querySelector(".help-9");

const example19 = document.querySelector(".example-19");
const help10 = document.querySelector(".help-10");

const example20 = document.querySelector(".example-20");
const help11 = document.querySelector(".help-11");

const example21 = document.querySelector(".example-21");

function updatePosition(
  target,
  element,
  xOffset = 0,
  yOffset = 0,
  side = "right",
) {
  const rect = target.getBoundingClientRect();

  const x = rect[side] + xOffset;
  const y = rect.top + yOffset;

  element.style.transform = `translate3d(
        ${x}px,
        ${y}px,
        0
    )`;
}

const positions = [
  [clipbtn, example5, -120, -30, "right"],
  [dropdown, example1, 4, 4, "right"],
  [button2, example2, -110, 35, "right"],
  [panel, example3, -110, 35, "right"],
  [help1, example4, 4, 4, "right"],
  [help2, example6, 4, 4, "right"],
  [help3, example7, 4, 4, "right"],
  [help4, example8, 4, 4, "right"],
  [help5, example9, 4, 4, "right"],
  [help6, example10, 4, 4, "right"],
  [help7, example11, 4, 4, "right"],
  [plusshowbt, example12, -75, -35, "right"],
  [sideentershowbt, example13, -95, -35, "right"],
  [listcontent, example14, -150, 35, "right"],
  [comment, example15, -70, 35, "right"],
  [moreoptbt, example16, -110, 35, "right"],
];

function updateAllPositions() {
  positions.forEach(([target, element, xOffset, yOffset, side]) => {
    updatePosition(target, element, xOffset, yOffset, side);
  });
}
window.addEventListener("resize", updateAllPositions);
window.addEventListener("scroll", updateAllPositions, {
  passive: true,
});
updateAllPositions();

const positions2 = [
  [help8, example17, -50, -30, "left"],
  [help9, example18, -30, -30, "left"],
  [help10, example19, 10, -30, "left"],
  [help11, example20, 10, -30, "left"],
];
function updateAllPositions2() {
  positions2.forEach(([target, element, xOffset, yOffset, side]) => {
    updatePosition(target, element, xOffset, yOffset, side);
  });
}
window.addEventListener("resize", updateAllPositions2);
window.addEventListener("scroll", updateAllPositions2, {
  passive: true,
});
updateAllPositions2();

//adding task
const savedTasks = document.querySelector(".saved-task-group");
const taskTemplate = document.querySelector(".saved-task");
const addTask = document.querySelector(".sumbit-btn");
const taskheaddisp2 = document.querySelector(".task-head-disp-2");

addTask.addEventListener("click", () => {
  innerinputtextareasecondchild.style.display = "none";
  rowforadddiscp.style.display = "flex";

  const text = commentTexttask.value.trim();
  const discpText = innerinputtextareasecondchild.value.trim();

  // Check if a file is attached
  const hasAttachment = fileattch.files.length > 0;

  // If everything is empty, don't create a task
  if (!text && !discpText && !hasAttachment) return;

  // Clone the task template
  const newTask = taskTemplate.cloneNode(true);

  // Task heading
  const taskHeading = newTask.querySelector(".task-head-disp");
  taskHeading.textContent = text;

  // Task description
  const taskDescription = newTask.querySelector(".task-head-disp-2");
  taskDescription.textContent = discpText;

  // Show/hide description
  taskDescription.style.display = discpText ? "initial" : "none";

  // Show/hide attachment container
  const newImageUpload = newTask.querySelector(".image-uploadintask");

  if (hasAttachment) {
    newImageUpload.style.display = "flex";
  } else {
    newImageUpload.style.display = "none";
  }

  // Show cloned task
  newTask.style.display = "flex";

  // Add task
  savedTasks.appendChild(newTask);

  // Clear textareas
  commentTexttask.value = "";
  innerinputtextareasecondchild.value = "";

  // Reset textarea heights
  resizeComment(commentTexttask);
  resizeComment(innerinputtextareasecondchild);
  removeAttachment();

  // Clear previously selected attachment
  fileattch.value = "";

  // Hide attachment area for the next task
  imageuploadintask.style.display = "none";

  // Remove attachment button active effect
  suppotingbtnattachment.classList.remove("dropdown-clickeffect");

  // Delete button
  const deleteButton = newTask.querySelector(".circle-icon");

  if (deleteButton) {
    deleteButton.addEventListener("click", () => {
      deleteButton.classList.add("dropdown-clickeffect");

      const waterDropSound = document.getElementById("waterDropSound");

      if (waterDropSound) {
        waterDropSound.currentTime = 0;
        waterDropSound.play();
      }

      setTimeout(() => {
        newTask.remove();
      }, 300);
    });
  }
  console.log(newTask);
});

const rowforadddiscp = document.getElementById("rowforadddiscp");

rowforadddiscp.addEventListener("click", () => {
  innerinputtextareasecondchild.style.display = "initial";
  console.log("clicked");
  rowforadddiscp.style.display = "none";
});

const addTaskContainer = document.querySelector(".add-task-writting");
const smallAddTask = document.querySelector(".smallunder-addtsk");
const cancelButton = document.querySelector(".cancel-btn");
const emptyspace = document.querySelector(".empty-space");
const taskPage = document.querySelector(".task-page");
const upperadtskwrt = document.querySelector(".upper-adtsk-wrt");
const innermaincontian = document.querySelector(".innermain-contain");

function cancelAddTask() {
  // Hide large Add Task editor
  addTaskContainer.style.display = "none";

  // Show small Add Task button
  smallAddTask.style.display = "initial";

  upperadtskwrt.classList.add("hide");

  // Check whether any tasks exist
  const tasks = savedTasks.querySelectorAll(".saved-task");

  if (tasks.length <= 1) {
    // No tasks → go to Home
    emptyspace.style.display = "none";
    innermaincontian.style.display = "initial";
  }
  rowforadddiscp.style.display = "flex";
  innerinputtextareasecondchild.style.display = "none";
}
cancelButton.addEventListener("click", cancelAddTask);

smallAddTask.addEventListener("click", () => {
  addTaskContainer.style.display = "";
  smallAddTask.style.display = "none";
  upperadtskwrt.classList.remove("hide");
});

const addsection = document.querySelector(".add-section");

const addcancelbutton = document.querySelector(".add-cancel-btn");



addcancelbutton.addEventListener("click", () => {
  addsection.style.display = "";
});
const addtaskbtn = document.querySelector(".addtaskbtn");

addtaskbtn.addEventListener("click", () => {
  emptyspace.style.display = "flex";
  innermaincontian.style.display = "none";
});

const menus = document.querySelectorAll("[data-target]");
const containers = document.querySelectorAll(".rtspace");

function showContainer(targetClass) {
  // Hide all containers
  containers.forEach((container) => {
    container.style.display = "none";
  });

  // Show selected container
  const target = document.querySelector("." + targetClass);

  if (target) {
    target.style.display = "flex";
  }
}

menus.forEach((menu) => {
  menu.addEventListener("click", () => {
    const targetClass = menu.dataset.target;

    showContainer(targetClass);
  });
});

// Open Inbox when page loads
showContainer("right-container");

const suppotingbtnattachment = document.getElementById(
  "suppotingbtn-attachment",
);
const fileattch = document.getElementById("fileattch");
const imageuploadintask = document.querySelector(".image-uploadintask");
const attachmentPreview = document.querySelector(".attachment-preview");
const previewImage = attachmentPreview.querySelector(".attach-imgpreview img");
const fileName = attachmentPreview.querySelector(".attach-imginfo p");
const cancelAttachment = attachmentPreview.querySelector(".attach-cancelbtn");
const suppotingbtnpost = document.querySelector(".suppotingbtn-post");
const attachcnlbtnpost = document.querySelector(".attachcnlbtn-post");

suppotingbtnattachment.addEventListener("click", () => {
  fileattch.click();
  suppotingbtnattachment.classList.add("dropdown-clickeffect");
});

fileattch.addEventListener("change", () => {
  const file = fileattch.files[0];

  if (!file) return;
  suppotingbtnpost.style.display = "flex";
  suppotingbtnattachment.style.display = "none";

  // Show filename
  fileName.textContent = file.name;

  // Check whether selected file is an image
  if (file.type.startsWith("image/")) {
    const imageURL = URL.createObjectURL(file);

    previewImage.src = imageURL;
    previewImage.style.display = "block";

    attachmentPreview.style.display = "flex";
  } else {
    // Non-image file
    previewImage.style.display = "none";

    attachmentPreview.style.display = "flex";
  }
});
function removeAttachment() {
  suppotingbtnpost.style.display = "none";
  suppotingbtnattachment.style.display = "flex";
  fileattch.value = "";

  previewImage.src = "";

  fileName.textContent = "";

  attachmentPreview.style.display = "none";

  suppotingbtnattachment.classList.remove("dropdown-clickeffect");
}

cancelAttachment.addEventListener("click", removeAttachment);
attachcnlbtnpost.addEventListener("click", removeAttachment);
