let classes = JSON.parse(FileReader.readAsText("./classes.json")).classes;

for (let index = 0; index < classes.length; index++) {
    createClassObject(classes[index])
}

function createClassObject(signature) {
    const classMatch = signature.match(/\bclass\s+([A-Za-z_$][\w$]*)/);
    const content = signature.split(classMatch[1]);

    if (!classMatch) {
        throw new Error(`Could not find a class name in signature: ${signature}`);
    }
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
        javaClassName.href = ""
        javaClassName.textContent = classMatch[1]
        heading.appendChild(javaClassName);
    }
    
    const other = document.createElement("p");
    other.textContent = content[content.length - 1];
    heading.appendChild(other);
    
    document.body.appendChild(container);
}