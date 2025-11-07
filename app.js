let output = document.getElementById("output");

    // i. Get element of id “main-content” and assign in a variable
    let mainContent = document.getElementById("main-content");
    output.innerHTML += "<b>i.</b> main-content element fetched.<br>";

    // ii. Display all child elements of “main-content”
    let children = mainContent.children;
    output.innerHTML += "<b>ii.</b> Child elements of main-content:<br>";
    for (let child of children) {
      output.innerHTML += child.outerHTML + "<br>";
    }

    // iii. Get all elements of class “render” and show innerHTML
    let renderElements = document.getElementsByClassName("render");
    output.innerHTML += "<b>iii.</b> InnerHTML of elements with class 'render':<br>";
    for (let el of renderElements) {
      output.innerHTML += el.innerHTML + "<br>";
    }

    // iv & v. Fill input values using JavaScript
    document.getElementById("first-name").value = "Alex";
    document.getElementById("last-name").value = "Bank";
    document.getElementById("email").value = "alexbank@example.com";
    output.innerHTML += "<b>iv & v.</b> Input values filled.<br><br>";


 // QUESTION 2 Starts here
    // ------------------------------------------------------------------------------------------

    // i. Node type of element having id “form-content”
    let formContent = document.getElementById("form-content");
    output.innerHTML += "<b>Q2 i.</b> Node type of form-content: " + formContent.nodeType + "<br>";

    // ii. Node type of element having id “lastName” and its child node
    let lastName = document.getElementById("lastName");
    output.innerHTML += "<b>Q2 ii.</b> Node type of lastName: " + lastName.nodeType + "<br>";
    output.innerHTML += "Child node type: " + lastName.firstChild.nodeType + "<br>";

    // iii. Update child node of element having id “lastName”
    lastName.innerHTML = "Last Name : Updated Bank";
    output.innerHTML += "<b>Q2 iii.</b> Updated child node of lastName.<br>";

    // iv. Get First and last child of id “main-content”
    let firstChild = mainContent.firstElementChild;
    let lastChild = mainContent.lastElementChild;
    output.innerHTML += "<b>Q2 iv.</b> First child: " + firstChild.innerHTML + "<br>";
    output.innerHTML += "Last child: " + lastChild.innerHTML + "<br>";

    // v. Get next and previous siblings of id “lastName”
    let nextSibling = lastName.nextElementSibling;
    let prevSibling = lastName.previousElementSibling;
    output.innerHTML += "<b>Q2 v.</b> Previous sibling: " + prevSibling.innerHTML + "<br>";
    output.innerHTML += "Next sibling: " + nextSibling.innerHTML + "<br>";

    // vi. Get parent node and node type of element having id “email”
    let email = document.getElementById("email");
    output.innerHTML += "<b>Q2 vi.</b> Parent node of email: " + email.parentNode.nodeName + "<br>";
    output.innerHTML += "Node type of email: " + email.nodeType + "<br>";
  