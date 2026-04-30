export type PuzzleId = 'css' | 'typescript' | 'next' | 'react' | 'performance';

export type Puzzle = {
  id: PuzzleId;
  title: string;
  systemLabel: string;
  question: string;
  codeSnippet: string;
  options: string[];
  answerIndex: number;
  hint: string;
  stationColor: string;
  successLine: string;
};

export const puzzles: Puzzle[] = [
  {
    id: 'css',
    title: 'CSS Layout Lab',
    systemLabel: 'Layout stabiliser',
    question:
      'The status cards should sit in one row, centred on both axes. Which container CSS brings this panel back online?',
    codeSnippet: `.card-row {
  min-height: 240px;
  background: rgba(15, 23, 42, 0.92);
}

.card {
  width: 220px;
  height: 120px;
}`,
    options: [
      'display: grid; place-items: stretch;',
      'display: flex; justify-content: center; align-items: center;',
      'position: absolute; inset: 0; margin: auto;',
      'display: block; text-align: center;'
    ],
    answerIndex: 1,
    hint: 'You need the common Flexbox pair that controls the main axis and cross axis together.',
    stationColor: '#38bdf8',
    successLine: 'layout stabiliser aligned the dashboard on both axes'
  },
  {
    id: 'typescript',
    title: 'TypeScript Type Crisis',
    systemLabel: 'Compiler core',
    question:
      'The build accepts a nullable user. Which implementation safely returns the user name or a fallback string?',
    codeSnippet: `type User = { name: string } | null;

function getLabel(user: User) {
  return ???;
}`,
    options: [
      'return user.name || "guest";',
      'return user?.name ?? "guest";',
      'return user && user.name && "guest";',
      'return (user as { name: string }).name;'
    ],
    answerIndex: 1,
    hint: 'The safe fix uses optional chaining and a nullish fallback.',
    stationColor: '#a855f7',
    successLine: 'compiler core restored strict null safety'
  },
  {
    id: 'next',
    title: 'Next.js Routing Chamber',
    systemLabel: 'Hydration router',
    question:
      'The product detail route is broken. Which App Router path correctly handles a slug-based page?',
    codeSnippet: `Goal: /product/cool-mug

Project structure:
app/
  product/
    ???`,
    options: [
      'app/product/:slug/page.tsx',
      'pages/product/[slug].tsx',
      'app/product/[slug]/page.tsx',
      'app/product/slug/page.tsx'
    ],
    answerIndex: 2,
    hint: 'This is App Router, so the dynamic segment is a folder inside app/product.',
    stationColor: '#22c55e',
    successLine: 'hydration router mapped the dynamic segment correctly'
  },
  {
    id: 'react',
    title: 'React State Forge',
    systemLabel: 'State reactor',
    question:
      'The counter sometimes skips updates when multiple clicks land quickly. Which React update form safely uses the latest state value?',
    codeSnippet: `const [count, setCount] = useState(0);

function handleClick() {
  setCount(???);
}`,
    options: [
      'count + 1',
      'setCount + 1',
      '(current) => current + 1',
      'count++'
    ],
    answerIndex: 2,
    hint: 'When the next value depends on the previous one, use the updater callback form.',
    stationColor: '#14b8a6',
    successLine: 'state reactor stabilised queued React updates'
  },
  {
    id: 'performance',
    title: 'Performance Tuning Bay',
    systemLabel: 'Render profiler',
    question:
      'A derived list is expensive to calculate and should only recompute when its inputs change. Which React hook fits this case?',
    codeSnippet: `const visibleItems = ???(
  () => filterItems(items, query),
  [items, query]
);`,
    options: [
      'useEffect',
      'useMemo',
      'useRef',
      'useId'
    ],
    answerIndex: 1,
    hint: 'You want to memoise a computed value, not run a side effect.',
    stationColor: '#fb7185',
    successLine: 'render profiler cached the expensive derived view'
  }
];
