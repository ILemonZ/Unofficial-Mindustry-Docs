const className = new URLSearchParams(window.location.search).get("name");

const javaClassNames = ["String", "Throwable"];

var methods = [];
var attributes = [];

fetch("./classes.json")
    .then(response => {
        if (!response.ok) throw new Error(`Could not load classes: ${response.status}`);
        return response.json();
    })
    .then(data => {
        const classInfo = data.classes.find(item => {
            const match = item.signature.match(/\b(?:class|enum|interface)\s+([A-Za-z_$][\w$]*)/);
            return item.qualifiedName === className ||
                (!item.qualifiedName && match && match[1] === className);
        });


        if (!classInfo) throw new Error(`Class not found: ${className}`);

        methods = classInfo.methods;
        attributes = classInfo.attributes;
        
        createClassObject(classInfo.signature);
    })
    .catch(error => {
        console.error("Could not display class:", error)
        displayMissingClassError()
    });

function createClassObject(signature) {
    const attributeMatch = signature.matchAll(/(?<=[<(]|\s)[A-Z_$][\w$]*(?=[)>]|\s)/g) ?? "";

    var entries = 0;
    var remaininSig = signature;

    const container = document.createElement("div");
    container.className = "classContainer"
    document.body.appendChild(container);

    const heading = document.createElement("div");
    heading.className = "classHeadingContainer"
    container.appendChild(heading);
    
    attributeMatch.forEach(match => {
        console.log(match)

        const other = document.createElement("p");
        console.log("woow", match);
        const splitSig = splitOne(remaininSig, match[0]);
        remaininSig = splitSig[1]
        other.textContent = splitSig[0];
        heading.appendChild(other);
        
        const javaClassName = document.createElement("a");
        javaClassName.href = "class.html?name=" + match[0];
        javaClassName.textContent = match[0]
        heading.appendChild(javaClassName);

        entries++;
    });

    const suffix = document.createElement("p");
    suffix.textContent = remaininSig;
    heading.appendChild(suffix);

    const attributeContainer = document.createElement("div");
    attributeContainer.className = "attributeContainer"

    createAttributeObject(attributeContainer);
    
    container.appendChild(attributeContainer);

    const methodContainer = document.createElement("div");
    methodContainer.className = "methodContainer"

    createMethodObject(methodContainer);
    
    container.appendChild(methodContainer);
}

function createAttributeObject(parent) {
    for (let j = 0; j < attributes.length; j++) {
        const signature = attributes[j].signature;
        const attributeMatch = signature.matchAll(/(?<=[<(]|\s)[A-Z_$][\w$]*(?=[)>]|\s)/g) ?? "";

        var entries = 0;
        var remaininSig = signature;

        const heading = document.createElement("div");
        heading.className = "attributeHeadingContainer"
        parent.appendChild(heading);
        
        attributeMatch.forEach(match => {
            console.log(match)

            const other = document.createElement("p");
            console.log("woow", match);
            const splitSig = splitOne(remaininSig, match[0]);
            remaininSig = splitSig[1]
            other.textContent = splitSig[0];
            heading.appendChild(other);
            
            const javaClassName = document.createElement("a");
            javaClassName.href = "class.html?name=" + match[0];
            javaClassName.textContent = match[0]
            heading.appendChild(javaClassName);

            entries++;
        });

        const suffix = document.createElement("p");
        suffix.textContent = remaininSig;
        heading.appendChild(suffix);
    }
}

function createMethodObject(parent) {
    for (let j = 0; j < methods.length; j++) {
        const signature = methods[j].signature;
        const methodMatch = signature.matchAll(/(?<=[<(]|\s)[A-Z_$][\w$]*(?=[)>]|\s)/g) ?? "";

        var entries = 0;
        var remaininSig = signature;

        const heading = document.createElement("div");
        heading.className = "methodHeadingContainer"
        parent.appendChild(heading);
        
        methodMatch.forEach(match => {
            console.log(match)

            const other = document.createElement("p");
            console.log("woow", match);
            const splitSig = splitOne(remaininSig, match[0]);
            remaininSig = splitSig[1]
            other.textContent = splitSig[0];
            heading.appendChild(other);
            
            const javaClassName = document.createElement("a");
            javaClassName.href = "class.html?name=" + match[0];
            javaClassName.textContent = match[0]
            heading.appendChild(javaClassName);

            entries++;
        });

        const suffix = document.createElement("p");
        suffix.textContent = remaininSig;
        heading.appendChild(suffix);
    }
}

function splitOne(str, sep) {
    var values = [];
    var ix = str.indexOf(sep);
    values.push(str.slice(0,ix));
    values.push(str.slice(ix + sep.length));

    return values;
}

function displayMissingClassError() {
    const container = document.createElement("div");
    container.className = "classContainer"
    document.body.appendChild(container);

    const heading = document.createElement("div");
    heading.className = "classHeadingContainer"
    container.appendChild(heading);

    const error = document.createElement("p");
    error.textContent = "Couldnt find a Class named: " + className + "\nthis is probably a Java class";
    heading.appendChild(error);
}