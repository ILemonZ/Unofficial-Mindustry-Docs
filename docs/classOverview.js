fetch("./classes.json")
    .then(response => {
        if (!response.ok) {
            throw new Error(`Could not load classes.json: ${response.status}`);
        }
        return response.json();
    })
    .then(data => {
        if (!Array.isArray(data.classes)) {
            throw new Error("classes.json must contain a classes array");
        }

        data.classes.forEach(classInfo => {
            if (!classInfo || typeof classInfo.signature !== "string") {
                throw new Error("Each class must have a signature");
            }
            createClassObject(classInfo);
        });
    })
    .catch(error => console.error("Failed to load class list:", error));

function createClassObject(classInfo) {
    const signature = classInfo.signature;
    const typeMatch = signature.match(/\b(?:class|enum|interface)\s+([A-Za-z_$][\w$]*)/);
    if (!typeMatch) {
        throw new Error(`Could not find a class name in signature: ${signature}`);
    }
    const content = signature.split(typeMatch[1]);
    const typeName = classInfo.qualifiedName || typeMatch[1];
    console.log(content)

    const container = document.createElement("div");
    container.className = "classContainer"

    const heading = document.createElement("div");
    heading.className = "classHeadingContainer"
    container.appendChild(heading);


    for (let i = 0; i < content.length - 1; i++) {
        const other = document.createElement("p");
        other.textContent = content[i];
        heading.appendChild(other);
        
        const javaClassName = document.createElement("a");
        javaClassName.href = "class.html?name=" + encodeURIComponent(typeName);
        javaClassName.textContent = typeName
        heading.appendChild(javaClassName);
    }
    
    const other = document.createElement("p");
    other.textContent = content[content.length - 1];
    heading.appendChild(other);

    document.body.appendChild(container);
}