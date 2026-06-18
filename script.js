
const myItems = 'I HATE PYTHON'.split(' ');

// general function just return it as a list
function foo(items) {
  return items.map(item => 
    m("li", null, item)
  )
}

let vdom = (
  m("div", {id: "foo"},
  m('p', null, 'A simple description of python: '),
  m('ul', null, foo(myItems)))
  
)

/* <div id = "foo">
        <p> A simple description of python </p>
        <ul> fool(myItems)
      </div>
  */ 

//render () converts our virtual dom into an element
let dom = render(vdom)

document.body.appendChild(dom)


let json = JSON.stringify(vdom, null, ' ');

document.body.appendChild(
  render(
    m('pre', null, json)
  )
)

//magnuscript : ms
function m(nodeName, attributes, ...args) {
    // turn argument into a list when argument not empty, 
    //  else set children to empty
    let children = args.length ? [].concat(...args) : null;

    return { nodeName, attributes, children };
}

/* now we have someting like this : 

{
  nodeName: "div",
  attributes: {
    "id": "foo"  foo is just a placeholder
  },
  children: ["Hello!"]
}

*/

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

    // gets the attribute key and iterate through each newNode (attrs is a object)
    Object.keys(attrs).forEach(attr => newElement.setAttribute(attr, attrs[attr]));

    
    (vnode.children || []).forEach(child => newElement.appendChild(render(child)));

    return newElement;
}


