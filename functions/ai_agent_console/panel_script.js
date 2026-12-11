(() => {
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __esm = (fn, res) => function __init() {
    return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
  };

  // react-global:react
  var react_default, useState, useEffect, useLayoutEffect, useRef, forwardRef, useMemo, useCallback, createContext, useContext, useReducer, createElement, cloneElement, isValidElement, Fragment;
  var init_react = __esm({
    "react-global:react"() {
      react_default = window.wp.element;
      useState = wp.element.useState;
      useEffect = wp.element.useEffect;
      useLayoutEffect = wp.element.useLayoutEffect;
      useRef = wp.element.useRef;
      forwardRef = wp.element.forwardRef;
      useMemo = wp.element.useMemo;
      useCallback = wp.element.useCallback;
      createContext = wp.element.createContext;
      useContext = wp.element.useContext;
      useReducer = wp.element.useReducer;
      createElement = wp.element.createElement;
      cloneElement = wp.element.cloneElement;
      isValidElement = wp.element.isValidElement;
      Fragment = wp.element.Fragment;
    }
  });

  // node_modules-included/catpow/src/util/observer/ready.js
  var ready = (cb) => document.readyState !== "loading" ? cb() : document.addEventListener("DOMContentLoaded", cb);

  // node_modules-included/catpow/src/component/Bem.tsx
  init_react();
  var applyBem = (component, { ...ctx }) => {
    if (Array.isArray(component)) {
      return component.map((child) => applyBem(child, ctx));
    }
    if (!isValidElement(component)) {
      return component;
    }
    if (component.type == react_default.Fragment || component.type == "template") {
      return cloneElement(component, component?.props || {}, applyBem(component.props.children, ctx));
    }
    let newClassName;
    const {
      props: { className, children }
    } = component;
    if (className) {
      newClassName = className.split(" ").map((className2) => {
        if (className2.slice(0, 2) === "--") {
          return ctx.element + className2;
        }
        if (className2[0] === "-") {
          return ctx.block = ctx.element = ctx.block + className2;
        }
        if (className2[0] === "_") {
          return ctx.element = ctx.element + (ctx.element === ctx.block ? "__" : "-") + className2.slice(1);
        }
        if (className2.slice(-1) === "-") {
          return ctx.block = ctx.element = ctx.prefix + "-" + className2.slice(0, -1);
        }
        if (className2.slice(-1) === "_") {
          return ctx.element = ctx.block + "__" + className2.slice(0, -1);
        }
        return className2;
      }).join(" ");
      if (newClassName === className) {
        const matches = ctx.prefix && className.match(new RegExp(`\\b((${ctx.prefix.replaceAll("-", "\\-")})\\-[a-z]+(\\-[a-z]+)*)(__[a-z]+(\\-[a-z]+)*)?\\b`)) || className.match(/\b(([a-z]+)\-[a-z]+(\-[a-z]+)*)(__[a-z]+(\-[a-z]+)*)?\b/);
        if (!matches) {
          return component;
        }
        if (!matches[1].startsWith(ctx.prefix)) {
          ctx.prefix = matches[2];
        }
        ctx.block = matches[1];
        ctx.element = matches[0];
      }
    } else if (typeof component.type === "string") {
      newClassName = ctx.element = ctx.element + (ctx.element === ctx.block ? "__" : "-") + component.type;
    } else {
      return component;
    }
    if (children == null) {
      return cloneElement(component, { ...component.props, className: newClassName });
    }
    return cloneElement(component, { ...component.props, className: newClassName }, applyBem(children, ctx));
  };
  var Bem = ({ prefix = "cp", block, element, children }) => {
    if (element == null && block != null) {
      element = block;
    }
    if (block == null && element != null) {
      block = element.split("__")[0];
    }
    const ctx = { prefix, block, element };
    return /* @__PURE__ */ wp.element.createElement(wp.element.Fragment, null, applyBem(children, ctx));
  };

  // ../functions/ai_agent_console/panel_script/AiAgentConsolePanel.jsx
  var { useRef: useRef2, useState: useState2 } = wp.element;
  var agentsPath = "/cp/v1/ai/agents";
  var SkillInput = ({ className, name, schema, required }) => {
    const { type, title, description, enum: choices, default: defaultValue, minimum, maximum, minLength, maxLength } = schema;
    const numeric = type === "integer" || type === "number";
    return /* @__PURE__ */ wp.element.createElement(Bem, null, /* @__PURE__ */ wp.element.createElement("label", { className: className + ` is-column-${type}` }, /* @__PURE__ */ wp.element.createElement("span", { className: "_label" }, title || name), choices?.length ? /* @__PURE__ */ wp.element.createElement("select", { className: "_select", form: "", name, defaultValue: choices.indexOf(defaultValue) < 0 ? "" : choices.indexOf(defaultValue), required }, /* @__PURE__ */ wp.element.createElement("option", { value: "" }, "Select a value"), choices.map((choice, index) => /* @__PURE__ */ wp.element.createElement("option", { key: index, value: index }, String(choice)))) : type === "boolean" ? /* @__PURE__ */ wp.element.createElement("input", { className: "_checkbox", form: "", name, type: "checkbox", defaultChecked: defaultValue === true }) : numeric ? /* @__PURE__ */ wp.element.createElement("input", { className: "_number", form: "", name, type: "number", defaultValue, min: minimum, max: maximum, step: type === "integer" ? 1 : "any", required }) : /* @__PURE__ */ wp.element.createElement("textarea", { className: "_textarea", form: "", name, defaultValue, minLength, maxLength, required }), description && /* @__PURE__ */ wp.element.createElement("small", null, description)));
  };
  var AgentResult = ({ className, result }) => {
    switch (result.type) {
      case "image":
        return /* @__PURE__ */ wp.element.createElement("img", { className: className + " is-image", src: result.url, alt: "Generated image" });
      case "video":
        return /* @__PURE__ */ wp.element.createElement("video", { className: className + " is-video", src: result.url, controls: true });
      case "speech":
        return /* @__PURE__ */ wp.element.createElement("audio", { className: className + " is-speech", src: result.url, controls: true });
      case "json":
        return /* @__PURE__ */ wp.element.createElement("pre", { className: className + " is-json", style: { whiteSpace: "pre-wrap", overflowWrap: "anywhere" } }, JSON.stringify(result.data, null, 2));
      case "text":
        return /* @__PURE__ */ wp.element.createElement("div", { className: className + " is-text", style: { whiteSpace: "pre-wrap", overflowWrap: "anywhere" } }, result.data);
      default:
        return /* @__PURE__ */ wp.element.createElement("p", { role: "alert" }, "Unknown result type.");
    }
  };
  var AiAgentConsolePanel = ({ agents = [] }) => {
    const [agentName, setAgentName] = useState2("");
    const [skillName, setSkillName] = useState2("");
    const [running, setRunning] = useState2(false);
    const [result, setResult] = useState2(null);
    const [error, setError] = useState2("");
    const pending = useRef2(false);
    const inputs = useRef2(null);
    const agent = agents.find(({ name }) => name === agentName);
    const skills = agent?.skills ?? [];
    const skill = skills.find(({ name }) => name === skillName);
    const fields = Object.entries(skill?.params?.properties ?? {});
    const requiredFields = skill?.params?.required ?? [];
    const selectSkill = (name) => {
      setSkillName(name);
      setResult(null);
      setError("");
    };
    const run = async () => {
      console.log(event);
      if (!agent || pending.current) return;
      const controls = Array.from(inputs.current.querySelectorAll("[name]"));
      if (!controls.every((control) => control.reportValidity())) return;
      const values = new Map(controls.map((control) => [control.name, control]));
      const data = { tmp: agent.name };
      if (skill) {
        data.action = skill.name;
        data.params = {
          skill: Object.fromEntries(
            fields.flatMap(([name, schema]) => {
              const control = values.get(name);
              const { value } = control;
              if (schema.enum?.length) return value === "" ? [] : [[name, schema.enum[Number(value)]]];
              if (schema.type === "boolean") return [[name, control.checked]];
              if (schema.type === "integer" || schema.type === "number") return value === "" ? [] : [[name, Number(value)]];
              return [[name, value]];
            })
          )
        };
      } else {
        data.prompt = values.get("prompt").value;
        if (!data.prompt.trim()) {
          setError("Enter a prompt.");
          return;
        }
      }
      console.log(data);
      pending.current = true;
      setRunning(true);
      setResult(null);
      setError("");
      try {
        let path = `${agentsPath}/${agent.name}`;
        if (skill?.name) {
          path += `/${skill.name}`;
        }
        setResult(await wp.apiFetch({ path, method: "POST", data }));
      } catch (failure) {
        setError(failure?.message || "The agent could not complete the request.");
      } finally {
        pending.current = false;
        setRunning(false);
      }
    };
    return /* @__PURE__ */ wp.element.createElement(Bem, null, /* @__PURE__ */ wp.element.createElement("div", { className: "cp-ai-agent-console-panel" }, /* @__PURE__ */ wp.element.createElement("header", { className: "_header" }, /* @__PURE__ */ wp.element.createElement("h3", { className: "_title" }, "AI Agent Console")), agents.length ? /* @__PURE__ */ wp.element.createElement("fieldset", { className: "_inputs", ref: inputs, disabled: running }, /* @__PURE__ */ wp.element.createElement("label", { className: "_column is-column-agent" }, /* @__PURE__ */ wp.element.createElement("span", { className: "_label" }, "Agent"), /* @__PURE__ */ wp.element.createElement(
      "select",
      {
        form: "",
        className: "_select",
        value: agentName,
        onChange: (event2) => {
          setAgentName(event2.target.value);
          selectSkill("");
        }
      },
      /* @__PURE__ */ wp.element.createElement("option", { value: "" }, "Select an agent"),
      agents.map(({ name }) => /* @__PURE__ */ wp.element.createElement("option", { key: name, value: name }, name))
    )), agent && /* @__PURE__ */ wp.element.createElement(wp.element.Fragment, null, skills.length > 0 && /* @__PURE__ */ wp.element.createElement("label", { className: "_column is-column-skill" }, /* @__PURE__ */ wp.element.createElement("span", { className: "_label" }, "Skill"), /* @__PURE__ */ wp.element.createElement("select", { form: "", className: "_select", value: skillName, onChange: (event2) => selectSkill(event2.target.value) }, /* @__PURE__ */ wp.element.createElement("option", { value: "" }, "Free prompt"), skills.map(({ name }) => /* @__PURE__ */ wp.element.createElement("option", { key: name, value: name }, name)))), /* @__PURE__ */ wp.element.createElement("div", { className: "_parameters", key: JSON.stringify([agent.name, skillName]) }, skill ? fields.map(([name, schema]) => /* @__PURE__ */ wp.element.createElement(SkillInput, { className: "_column", key: name, name, schema, required: requiredFields.includes(name) })) : /* @__PURE__ */ wp.element.createElement("label", { className: "_column is-column-prompt" }, /* @__PURE__ */ wp.element.createElement("span", { className: "_label" }, "Prompt"), /* @__PURE__ */ wp.element.createElement("textarea", { form: "", className: "_textarea", name: "prompt", rows: 4, required: true }))), /* @__PURE__ */ wp.element.createElement("div", { className: "_buttons" }, /* @__PURE__ */ wp.element.createElement("button", { type: "button", className: "_button button button-primary", onClick: run }, "Run")))) : /* @__PURE__ */ wp.element.createElement("p", { className: "_error" }, "No agents are configured."), /* @__PURE__ */ wp.element.createElement("div", { className: "_results" }, running && /* @__PURE__ */ wp.element.createElement("p", { className: "_status", role: "status" }, "Running\u2026"), error && /* @__PURE__ */ wp.element.createElement("p", { className: "_error", role: "alert" }, error), result && /* @__PURE__ */ wp.element.createElement(AgentResult, { className: "_result", result }))));
  };

  // ../functions/ai_agent_console/panel_script/index.js
  ready(async () => {
    const { createElement: createElement2, createRoot } = wp.element;
    const agents = await wp.apiFetch({ path: "/cp/v1/ai/agents" });
    const lightBoxContainer = document.querySelector("#cp-lightbox");
    new MutationObserver((mutations) => {
      const rootElement = document.getElementById("ai-agent-console-panel");
      if (!rootElement || !rootElement.hasAttribute("cloak")) return;
      rootElement.removeAttribute("cloak");
      const root = createRoot(rootElement);
      root.render(createElement2(AiAgentConsolePanel, { agents }));
    }).observe(lightBoxContainer, { childList: true, subtree: true });
  });
})();
