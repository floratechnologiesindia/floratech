import TreeLines from './TreeLines';

const SPROUT_ROOTS = [
  'M765 1470C765 1560 700 1590 620 1640',
  'M765 1470C765 1570 770 1620 775 1690',
  'M765 1470C765 1550 840 1590 920 1630',
];

/** These continue the tree's three stems below the ground. */
const TREE_ROOTS = [
  'M697 1424C697 1540 660 1600 590 1650',
  'M764 1424C764 1540 770 1620 775 1690',
  'M830 1424C830 1540 870 1600 930 1640',
];

function Line({ d }) {
  return <path d={d} pathLength="1" className="tree-line" style={{ '--s': 0, '--l': 400, '--end': 0 }} />;
}

/** One drawing for each step, from a seed in the ground to the full tree. */
function Stage({ index }) {
  return (
    <svg className="stage" viewBox="0 0 1500 1720" aria-hidden="true">
      <path className="stage-ground" d="M0 1430H1500" />
      {index === 0 && (
        <>
          <ellipse className="stage-seed" cx="765" cy="1540" rx="58" ry="82" />
          <Line d="M765 1458C765 1400 750 1360 765 1290" />
        </>
      )}
      {index > 1 && TREE_ROOTS.map((d) => <Line key={d} d={d} />)}
      {index === 1 && (
        <>
          {SPROUT_ROOTS.map((d) => (
            <Line key={d} d={d} />
          ))}
          <Line d="M765 1470C765 1300 750 1200 765 960" />
          <path className="stage-leaf" d="M765 1130C850 1120 930 1060 940 960C850 970 770 1030 765 1130Z" />
          <path className="stage-leaf" d="M762 1230C680 1220 600 1160 590 1060C680 1070 758 1130 762 1230Z" />
        </>
      )}
      {index === 2 && <TreeLines reach={820} />}
      {index === 3 && (
        <>
          <TreeLines />
          <circle className="stage-leaf" cx="957" cy="28" r="28" />
        </>
      )}
    </svg>
  );
}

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
