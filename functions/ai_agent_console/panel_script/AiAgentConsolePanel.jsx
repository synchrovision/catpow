import { Bem } from "catpow/component";

const { useRef, useState } = wp.element;
const agentsPath = "/cp/v1/ai/agents";

const SkillInput = ({ className, name, schema, required }) => {
	const { type, title, description, enum: choices, default: defaultValue, minimum, maximum, minLength, maxLength } = schema;
	const numeric = type === "integer" || type === "number";
	return (
		<Bem>
			<label className={className + ` is-column-${type}`}>
				<span className="_label">{title || name}</span>
				{choices?.length ? (
					<select className="_select" form="" name={name} defaultValue={choices.indexOf(defaultValue) < 0 ? "" : choices.indexOf(defaultValue)} required={required}>
						<option value="">Select a value</option>
						{choices.map((choice, index) => (
							<option key={index} value={index}>
								{String(choice)}
							</option>
						))}
					</select>
				) : type === "boolean" ? (
					<input className="_checkbox" form="" name={name} type="checkbox" defaultChecked={defaultValue === true} />
				) : numeric ? (
					<input className="_number" form="" name={name} type="number" defaultValue={defaultValue} min={minimum} max={maximum} step={type === "integer" ? 1 : "any"} required={required} />
				) : (
					<textarea className="_textarea" form="" name={name} defaultValue={defaultValue} minLength={minLength} maxLength={maxLength} required={required} />
				)}
				{description && <small>{description}</small>}
			</label>
		</Bem>
	);
};

const AgentResult = ({ className, result }) => {
	switch (result.type) {
		case "image":
			return <img className={className + " is-image"} src={result.url} alt="Generated image" />;
		case "video":
			return <video className={className + " is-video"} src={result.url} controls />;
		case "speech":
			return <audio className={className + " is-speech"} src={result.url} controls />;
		case "json":
			return (
				<pre className={className + " is-json"} style={{ whiteSpace: "pre-wrap", overflowWrap: "anywhere" }}>
					{JSON.stringify(result.data, null, 2)}
				</pre>
			);
		case "text":
			return (
				<div className={className + " is-text"} style={{ whiteSpace: "pre-wrap", overflowWrap: "anywhere" }}>
					{result.data}
				</div>
			);
		default:
			return <p role="alert">Unknown result type.</p>;
	}
};

export const AiAgentConsolePanel = ({ agents = [] }) => {
	const [agentName, setAgentName] = useState("");
	const [skillName, setSkillName] = useState("");
	const [running, setRunning] = useState(false);
	const [result, setResult] = useState(null);
	const [error, setError] = useState("");
	const pending = useRef(false);
	const inputs = useRef(null);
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

		// The inputs use an empty form attribute to stay independent of the surrounding form.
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
					}),
				),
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

	return (
		<Bem>
			<div className="cp-ai-agent-console-panel">
				<header className="_header">
					<h3 className="_title">AI Agent Console</h3>
				</header>
				{agents.length ? (
					<fieldset className="_inputs" ref={inputs} disabled={running}>
						<label className="_column is-column-agent">
							<span className="_label">Agent</span>
							<select
								form=""
								className="_select"
								value={agentName}
								onChange={(event) => {
									setAgentName(event.target.value);
									selectSkill("");
								}}
							>
								<option value="">Select an agent</option>
								{agents.map(({ name }) => (
									<option key={name} value={name}>
										{name}
									</option>
								))}
							</select>
						</label>
						{agent && (
							<>
								{skills.length > 0 && (
									<label className="_column is-column-skill">
										<span className="_label">Skill</span>
										<select form="" className="_select" value={skillName} onChange={(event) => selectSkill(event.target.value)}>
											<option value="">Free prompt</option>
											{skills.map(({ name }) => (
												<option key={name} value={name}>
													{name}
												</option>
											))}
										</select>
									</label>
								)}
								<div className="_parameters" key={JSON.stringify([agent.name, skillName])}>
									{skill ? (
										fields.map(([name, schema]) => <SkillInput className="_column" key={name} name={name} schema={schema} required={requiredFields.includes(name)} />)
									) : (
										<label className="_column is-column-prompt">
											<span className="_label">Prompt</span>
											<textarea form="" className="_textarea" name="prompt" rows={4} required />
										</label>
									)}
								</div>
								<div className="_buttons">
									<button type="button" className="_button button button-primary" onClick={run}>
										Run
									</button>
								</div>
							</>
						)}
					</fieldset>
				) : (
					<p className="_error">No agents are configured.</p>
				)}
				<div className="_results">
					{running && (
						<p className="_status" role="status">
							Running…
						</p>
					)}
					{error && (
						<p className="_error" role="alert">
							{error}
						</p>
					)}
					{result && <AgentResult className="_result" result={result} />}
				</div>
			</div>
		</Bem>
	);
};
