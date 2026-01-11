const React = require("react");
const Reconciler = require("react-reconciler");
const {
  App
} = require("./App.js");
const r = require("raylib");
const TRACE = true;
const hostConfig = {
  noTimeout: -1,
  isPrimaryRenderer: true,
  supportsMutation: true,
  supportsPersistence: false,
  supportsHydration: false,
  getRootHostContext: (...args) => {
    if (TRACE) console.log('getRootHostContext', args);
    return "urmom";
  },
  prepareForCommit: (...args) => {
    if (TRACE) console.log('prepareForCommit', args);
    return null;
  },
  resetAfterCommit: (...args) => {
    if (TRACE) console.log('resetAfterCommit', args);
  },
  getChildHostContext: (...args) => {
    if (TRACE) console.log('getChildHostContext', args);
    return "urchild";
  },
  shouldSetTextContent(type, props) {
    if (TRACE) console.log('shouldSetTextContent', type, props);
    // Documentation for shouldSetTextContent says you have to manage creating the text nodes in createInstance when this returns true.
    // const childrenType = typeof props.children;
    // if (childrenType === 'string' || childrenType == 'number') return true;
    return false;
  },
  createTextInstance(text, _rootContainerInstance, _hostContext) {
    if (TRACE) console.log('createTextInstance');
    return {
      type: 'text',
      text
    };
  },
  createInstance(type, props, rootContainerInstance, _hostContext) {
    if (TRACE) console.log("createInstance");
    const elementProps = {
      ...props
    };
    const element = {
      type,
      ...elementProps,
      children: []
    };
    if (type === 'Text') {
      throw 'TODO';
    }
    return element;
  },
  appendInitialChild(parentInstance, child) {
    if (TRACE) console.log('appendInitialChild');
    parentInstance.children.push(child);
  },
  finalizeInitialChildren(...args) {
    if (TRACE) console.log('finalizeInitialChildren', args);
    return true;
  },
  clearContainer(rootContainerInstance) {
    if (TRACE) console.log('clearContainer', rootContainerInstance);
    rootContainerInstance.children = [];
  },
  appendChildToContainer(rootContainerInstance, child) {
    if (TRACE) console.log('appendChildToContainer', rootContainerInstance, child);
    rootContainerInstance.children.push(child);
  },
  commitMount(instance, type, newProps) {
    if (TRACE) console.log('commitMount');
    instance.commitMount(newProps);
  },
  prepareUpdate(instance, type, oldProps, newProps, _rootContainerInstance, _hostContext) {
    if (TRACE) console.log('prepareUpdate');
    const changes = {
      props: [],
      style: []
    };
    for (let key in {
      ...oldProps,
      ...newProps
    }) {
      if (oldProps[key] !== newProps[key]) {
        changes.props.push(key);
      }
    }
    for (let key in {
      ...oldProps.style,
      ...newProps.style
    }) {
      if (oldProps.style[key] !== newProps.style[key]) {
        changes.style.push(key);
      }
    }
    // const updatePayload = changes.props.length || changes.style.length ? { changes } : null;
    return changes;
  },
  commitTextUpdate(textInstance, oldText, newText) {
    textInstance.text = newText;
    console.log("Text updated from:", oldText);
    console.log("Text updated to:", newText);
    if (TRACE) console.log('commitTextUpdate', textInstance, oldText, newText);
  },
  commitUpdate(instance, updatePayload, type, oldProps, newProps) {
    if (TRACE) console.log('commitUpdate');
    console.log('---------------');
    console.log(instance);
    console.log(oldProps);
    console.log(newProps);
    console.log('---------------');
    for (let prop of updatePayload.props) {
      if (prop !== 'children') {
        instance[prop] = newProps[prop];
      }
    }
  }
};
const MyRenderer = Reconciler(hostConfig);
const container = MyRenderer.createContainer({
  type: "window"
}, 0);
MyRenderer.updateContainer(/*#__PURE__*/React.createElement(App, null), container, null);
process.exit(0);
const screenWidth = 800;
const screenHeight = 450;
r.InitWindow(screenWidth, screenHeight, "raylib [core] example - basic window");
r.SetTargetFPS(60);
while (!r.WindowShouldClose()) {
  r.BeginDrawing();
  r.ClearBackground(r.RAYWHITE);
  MyRenderer.updateContainer(/*#__PURE__*/React.createElement(App, null), container, null);
  r.DrawText("Congrats! You created your first window!", 190, 200, 20, r.LIGHTGRAY);
  r.EndDrawing();
}
