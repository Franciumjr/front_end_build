/** @jsxRuntime classic */
/** @jsx m */

//magnuscript : ms
function m(nodeName, attributes, ...args) {
    // turn argument into a list when argument not empty, 
    //  else set children to empty
    let children = args.length ? [].concat(...args) : null;

    return { nodeName, attributes, children };
}

// CONTEXT!!!
// node can be anything(text, document, comment, element)
// element is just (<div>) all that stuff
// vnode = virtual node that doesnt exist yet

function render(vnode) {
    // base case: if vnode is a tring, create a textnode 
    if (typeof(vnode) === 'string') return document.createTextNode(vnode);

    let newElement = document.createElement(vnode.nodeName);

    // attrs = {} if nothing in attribute
    let attrs = vnode.attributes || {};

    // Event Listener
    const isListener = attr => attr.startsWith("on");
    Object.keys(attrs).filter(isListener).forEach(attr => {
      const eventType = attr.toLowerCase().substring(2);
      newElement.addEventListener(eventType, attrs[attr]);
    })

    // gets the attribute key and iterate through each newNode (attrs is a object)
    Object.keys(attrs).forEach(attr => newElement.setAttribute(attr, attrs[attr]));

    
    (vnode.children || []).forEach(child => newElement.appendChild(render(child)));

    return newElement;
}


const myItems = 'I HATE PYTHON'.split(' ');

// general function just return it as a list
function foo(items) {
  return items.map(item => 
    <li>{item}</li>
  )
}

let vdom = (
    <div id = "foo">
        <h1>Welcome to my site bro!</h1>
        <ul> {foo(myItems)}</ul>
        <button onClick = {()=> alert("It works!")}>Click Me</button>
    </div>
)

/* <
  */ 

//render () converts our virtual dom into an element
let dom = render(vdom)

document.body.appendChild(dom)

let json = JSON.stringify(vdom, null, ' ');

document.body.appendChild(
  render(
    <pre>{json}</pre>
  )
)



/* now we have someting like this : 

{
  nodeName: "div",
  attributes: {
    "id": "foo"  foo is just a placeholder
  },
  children: ["Hello!"] array of elements
}

*/


