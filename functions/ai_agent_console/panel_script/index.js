import { ready } from "catpow/util";
import { AiAgentConsolePanel } from "./AiAgentConsolePanel.jsx";

ready(async () => {
	const { createElement, createRoot } = wp.element;
	const agents = await wp.apiFetch({ path: "/cp/v1/ai/agents" });
	const lightBoxContainer = document.querySelector("#cp-lightbox");
	new MutationObserver((mutations) => {
		const rootElement = document.getElementById("ai-agent-console-panel");
		if (!rootElement || !rootElement.hasAttribute("cloak")) return;
		rootElement.removeAttribute("cloak");
		const root = createRoot(rootElement);
		root.render(createElement(AiAgentConsolePanel, { agents }));
	}).observe(lightBoxContainer, { childList: true, subtree: true });
});
