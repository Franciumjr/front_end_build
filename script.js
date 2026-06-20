/** @jsxRuntime classic */
/** @jsx m */

//magnuscript : msx
function m(nodeName, attributes, ...args) {
  // turn argument into a list when argument not empty, 
  //  else set children to empty
  let children = args.length ? [].concat(...args) : [];

  return {
    nodeName,
    props: { // props unpacking
      ...(attributes || {}), // Spread existing attributes
      children: children
    }
  };
}

// we should have something like this:
/*
{
  nodeName: "div"
  props: {
    id: "foo"
    children: [{
      nodeName: "input"

  }]
  }
}
*/

// CONTEXT!!!
// node can be anything(text, document, comment, element)
// element is just (<div>) all that stuff

// recursive approach to render each node
function createDOM(fiber) {
  isText = typeof fiber === "string" || typeof fiber === 'number'

  if (isText) {
    return document.createTextNode(fiber);
  }

  if (fiber.nodeName === 'TEXT_ELEMENT') {
    return document.createTextNode(fiber.props.nodeValue);
  }

  const domNode = document.createElement(fiber.nodeName);
  const props = fiber.props || {};
  const children = props.children || [];

  const isListener = attr => attr.startsWith('on');
  
  
  // checking through every single attribute in props if its a event Listener
  Object.keys(props).filter(prop => prop !== 'children').forEach(attr => {
    if (isListener(attr)) {
      const eventType = attr.toLowerCase().substring(2);
      domNode.addEventListener(eventType, props[attr]);
    } else {
      domNode.setAttribute(attr, props[attr]);
    }
  });

  return domNode;
}

function commitRoot() {
  // add nodes to DOM
  commitWork(wipRoot.child);
  currentRoot = wipRoot
  wipRoot = null;  
}

function commitWork() {
  // if there is no more fiber
  if (!fiber) {
    return
  }

  const dom = fiber.dom;
  const domParent = fiber.parent.dom;
  domParent.appendChild(dom);
  commitWork(fiber.child);
  commitWork(fiber.sibling);

}
// CONCURRENT MODE (OPTIMISSING THE RECURSIVE APPROACH)
/* The render() function would just keep calling itself until the ancestor is reached
If the browser needs to do other stuff, it will have to wait
until the render() function reaches its base case.


We will implement a workLoop
*/

// render is the process where it mutates the tree
function render(element, container) { 
  // set nextUnit to be root of tree
  //wipRoot = work in progress Root
  wipRoot = {
    dom: container,
    props: {
      children: [element],
    },
    alternate: currentRoot,
  }
  nextUnit = wipRoot
  requestIdleCallback(workLoop) // set time out for rendering
}

let nextUnit = null;
let wipRoot = null;

function workLoop(deadline) {
  let shouldYield = false
  // while nextUnit exists and should not pause
  while (nextUnit && !shouldYield) {
    nextUnit = perform(nextUnit)
    // should pause when timeRemaining is < 1
    shouldYield = deadline.timeRemaining() < 1
  }
  
  // if no more work, commit the whole tree to DOM
  if (!nextUnit && wipRoot) {
    commitRoot()
  }

  nextUnit && requestIdleCallback(workLoop);
}


function perform(fiber) {
  // if the dom node doesnt exists create it
  if (!fiber.dom) fiber.dom = createDOM(fiber);

  //Create new fiber
  const elements = fiber.props.children;
  reconcileChildren(fiber, elements)

  let index = 0
  let prevSibling = null;

  while (index < elements.length) {
    const element = elements[index]

    const isText = typeof element === "string" || typeof element === "number";

    const newFiber = {
      nodeName: isText ? 'TEXT_ELEMENT' : element.nodeName,
      props: isText
        ? {nodeValue: element, children: []}
        : element.props,
      parent: fiber,
      dom: null,
    }

    // create next work unit
    index === 0 ? fiber.child = newFiber : prevSibling.sibling = newFiber;

    prevSibling = newFiber;
    index++;
  }
    if (fiber.child) return fiber.child;

    let nextFiber = fiber;
    while(nextFiber) {
      if (nextFiber.sibling) return nextFiber.sibling;

      nextFiber = nextFiber.parent
    }
  return null
}

function reconcileChildren(wipfiber, elements) {
  
}

const myItems = 'I HATE PYTHON'.split(' ');

// general function just return it as a list
function foo(items) {
  return items.map(item =>
    <li>{item}</li>
  )
}

const vdom = (
  <div id="foo">
    <h1>Welcome to my site bro!</h1>
    <ul> {foo(myItems)}</ul>
    <button onClick={() => alert("It works!")}>Click Me</button>
  </div>
)

/* <
  */

//render () converts our virtual dom into an element
render(vdom, document.getElementById("root") || document.body)

let json = JSON.stringify(vdom, null, ' ');




