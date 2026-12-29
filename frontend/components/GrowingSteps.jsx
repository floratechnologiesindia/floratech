import Stage from './Stage';

/** How a project runs. The drawings grow as the visitor scrolls past, in CSS alone. */
export default function GrowingSteps({ steps }) {
  return (
    <ol className="steps growing-steps">
      {steps.map((step, i) => (
        <li key={step.title}>
          <Stage index={i} />
          <h3>{step.title}</h3>
          <p>{step.text}</p>
        </li>
      ))}
    </ol>
  );
}
