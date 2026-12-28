/** Read-only inventory. From the repo root: node scripts/audit/content-architecture.mjs [--details] [--yaml]
 * Counts the evaluated exports, including helpers and globs. Never evaluate MDX to classify it.
 */
import { globSync, readFileSync } from 'node:fs';
import { createServer } from 'vite';
import { createProcessor } from '@mdx-js/mdx';
import remarkMath from 'remark-math';
import { isDeepStrictEqual } from 'node:util';
import { parse, stringify } from 'yaml';

const yaml = process.argv.includes('--yaml');
const details = process.argv.includes('--details');
const count = (items, test) => items.filter(test).length;
const freq = items => Object.fromEntries(Object.entries(Object.groupBy(items, x => x)).sort().map(([k, a]) => [k, a.length]));

function repeated(items) {
  return Object.entries(freq(items)).filter(([, n]) => n > 1).map(([k]) => k);
}
const show = items => details ? items : items.length;
const processor = createProcessor({ remarkPlugins: [remarkMath] });
function inspect(path) {
  const raw = readFileSync(path, 'utf8').replaceAll('\r\n', '\n');
  const [, header, body] = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  const tags = [], imports = {}, expressions = [];
  function walk(node) {
    if (node.type === 'mdxjsEsm') {
      for (const stmt of node.data.estree.body) {
        if (stmt.type !== 'ImportDeclaration') expressions.push(stmt.type);
        else for (const spec of stmt.specifiers) imports[spec.local.name] = stmt.source.value;
      }
    }
    if (node.type === 'mdxFlowExpression' || node.type === 'mdxTextExpression') expressions.push(node.type);
    if (node.type.startsWith('mdxJsx') && node.name) {
      const attrs = node.attributes.map(a => a.name ?? '...');
      tags.push({ name: node.name, attrs });
      for (const a of node.attributes) {
        if (a.type === 'mdxJsxExpressionAttribute') expressions.push('spread');
        else if (a.value?.data?.estree) expressions.push(a.value.data.estree.body[0]?.expression?.type ?? 'empty');
      }
    }
    node.children?.forEach(walk);
  }
  try { walk(processor.parse(body)); } catch (e) { throw new Error(path + ': ' + e.message); }
  for (const tag of tags) tag.src = imports[tag.name] ?? '';
  return { id: path.replaceAll('\\', '/').split('/').slice(3).join('/').slice(0, -4), data: parse(header), tags, expressions };
}
// A missing optional object property is different from an undefined array slot.
// Preserve numbers, including signed zero, so that JSON losses are visible.
function omitUnset(value) {
  if (Array.isArray(value)) return value.map(omitUnset);
  if (!value || typeof value !== 'object') return value;
  return Object.fromEntries(Object.entries(value).filter(([,v]) => v !== undefined).map(([k,v]) => [k, omitUnset(v)]));
}
function yamlChanges(items) {
  return items.filter(item => {
    const clean = omitUnset(item);
    return !isDeepStrictEqual(clean, parse(stringify(clean)));
  }).map(item => item.id);
}
function hasNumber(value, test) {
  if (typeof value === 'number') return test(value);
  return !!value && typeof value === 'object' && Object.values(value).some(v => hasNumber(v, test));
}
function functions(value, path = '') {
  if (typeof value === 'function') return [path];
  if (!value || typeof value !== 'object') return [];
  return Object.entries(value).flatMap(([key, v]) => functions(v, path + (Array.isArray(value) ? '[]' : '.' + key)));
}

const server = await createServer({ configFile: false, server: { middlewareMode: true, watch: null, hmr: false },
  appType: 'custom', logLevel: 'error', optimizeDeps: { noDiscovery: true } });
const load = name => server.ssrLoadModule('/src/' + name + '.ts');
try {
  const { ALL_TOPICS } = await load('data/curriculum');
  const { COURSES } = await load('data/courses');
  const { EXERCISES } = await load('data/exercises/index');
  const { VIDEOS } = await load('data/videos');
  const { FORMULAS } = await load('data/formulas');
  const { WHY } = await load('data/why');
  const { TRIAGE_ITEMS } = await load('data/triage');
  const { SIMS } = await load('lib/plot/registry');
  const { GUIDED_IDS, loadGuided } = await load('lib/interactive');
  const { cmsConfig } = await load('cms/config');
  const { BLOCKS } = await load('cms/components');
  const { RESOURCES } = await load('data/resources');
  const { EXAM_MAP } = await load('data/exam-map');
  const { BAGRUT_LINKS } = await load('lib/bagrut-links');
  const { REAL_QUESTIONS } = await load('data/exam-questions');
  const { OTHER_QUESTIONS } = await load('data/exam-questions-other');
  const { BAGRUT_SOLUTIONS } = await load('data/bagrut-solutions/index');
  const { MOCK_EXAMS } = await load('data/mock-exams');
  const { MOCKS } = await load('data/mocks');
  const { CLASS_TESTS } = await load('data/class-tests/index');
  const { LESSON_LINKS } = await load('data/melumad');
  const { OVAD_QUESTION_VIDEOS, OVAD_SITTING_PLAYLISTS } = await load('data/ovad-bagrut');

  const docs = name => globSync('src/content/' + name + '/**/*.mdx').sort().map(inspect);
  const pages = docs('lessons'), ideas = docs('ideas'), proofs = docs('formulas');
  const units = pages.filter(p => p.id.split('/').length === 3);
  const unitIds = new Set(units.map(p => p.id));
  const guides = [];
  for (const id of GUIDED_IDS) {
    const { steps } = await loadGuided(id);
    guides.push({ id, steps: steps.map(s => ({ kind: s.kind, callbacks: functions(s), changed: !isDeepStrictEqual(omitUnset(s), JSON.parse(JSON.stringify(s))) })) });
  }
  const collections = cmsConfig(Object.fromEntries(pages.map(p => [p.id, p.data.title]))).collections;
  const picker = SIMS.map(s => s.name);
  const media = collections.filter(c => c.file?.endsWith('videos.json')).map(c => ({ ...c, rows: JSON.parse(readFileSync(c.file, 'utf8')) }));
  const isSim = t => t.name === 'Sim' || t.src.includes('/sims/');
  const isCustom = t => /^[A-Z]/.test(t.name) && !(Object.hasOwn(BLOCKS, t.name) && t.src.includes('/lesson/')) && t.name !== 'Sim';
  function scope(ids) {
    const inside = id => ids.has(id.split('/')[0]);
    const topics = ALL_TOPICS.filter(t => ids.has(t.id));
    const lessons = topics.flatMap(t => t.lessons);
    const u = units.filter(p => inside(p.id));
    const mdx = pages.filter(p => inside(p.id));
    const sims = SIMS.filter(s => inside(s.topic));
    const tags = mdx.flatMap(p => p.tags);
    const ex = EXERCISES.filter(e => inside(e.topic));
    const jsonChanged = ex.filter(e => !isDeepStrictEqual(e, JSON.parse(JSON.stringify(e))));
    const parts = ex.flatMap(e => e.parts);
    const gs = guides.filter(g => inside(g.id));
    const steps = gs.flatMap(g => g.steps);
    const v = VIDEOS.filter(v => inside(v.topic));
    const formulas = FORMULAS.filter(g => inside(g.topic)).flatMap(g => g.items);
    const stats = u.map(({ id, data }) => {
      const own = ex.filter(e => e.unit === id);
      const quiz = count(own, e => e.use === 'quiz');
      return { id, quiz, practice: own.length - quiz, videos: count(VIDEOS, v => v.units?.includes(id)),
        metadata: !!data.technique && [1,2,3,4].includes(data.level) && data.minutes > 0 && data.minutes <= 8 && [1,2].includes(data.goals?.length) };
    });
    const gaps = test => show(stats.filter(test).map(r => r.id));
    const callbacks = s => s.callbacks.length > 0;
    return {
      topics: topics.length, lessons: lessons.length, units: u.length,
      outOfRangeLessons: show(lessons.filter(l => ![3,4,5,6,7,8].includes(count(u, p => p.id.startsWith(l + '/'))))),
      unitMetadataGaps: gaps(r => !r.metadata), missingWhy: gaps(r => !WHY[r.id]),
      ideas: count(ideas, p => inside(p.id)), formulaPages: count(proofs, p => inside(p.data.unit)),
      formulas: formulas.length, triage: count(TRIAGE_ITEMS, t => inside(t.topic)),
      lessonAndUnitMDX: { customComponentPages: count(mdx, p => p.tags.some(isCustom)),
        customTags: details ? freq(tags.filter(isCustom).map(t => t.name)) : new Set(tags.filter(isCustom).map(t => t.name)).size, inlineSvgPages: count(mdx, p => p.tags.some(t => t.name === 'svg')),
        directSimInstances: count(tags, isSim), withSettings: count(tags, t => isSim(t) && t.attrs.some(a => !a.startsWith('client:'))),
        expressionKinds: freq(mdx.flatMap(p => p.expressions)) },
      ...(details && { documentsWithExports: mdx.filter(p => p.expressions.includes('ExportNamedDeclaration')).map(p => p.id) }),
      gallery: sims.length, absentFromPicker: show(sims.filter(s => !picker.includes(s.name)).map(s => s.name)),
      exercises: ex.length, quiz: count(ex, e => e.use === 'quiz'), linkedDrills: count(ex, e => e.from),
      parts: parts.length, answers: freq(parts.map(p => p.answer.kind)), exerciseCallbacks: functions(ex).length,
      jsonChanged: show(jsonChanged.map(e => e.id)),
      jsonChangedAfterOmittingUnset: show(jsonChanged.filter(e => !isDeepStrictEqual(omitUnset(e), JSON.parse(JSON.stringify(e)))).map(e => e.id)),
      ...(yaml && { yamlChangedAfterOmittingUnset: show(yamlChanges(ex)) }),
      figures: count(ex, e => e.figure) + parts.reduce((n, p) => n + !!p.figure + !!p.solutionFigure + (p.optionFigures?.length ?? 0), 0),
      belowFour: gaps(r => r.practice < 4), emphasisBelowSix: gaps(r => /^(complex|complex-sequences|sequences)\//.test(r.id) && r.practice < 6),
      quizOutsideRange: gaps(r => r.quiz < 3 || r.quiz > 5),
      serializedStepsChanged: count(gs.flatMap(g => g.steps), s => s.changed),
      guides: gs.length, steps: steps.length, kinds: freq(steps.map(s => s.kind)),
      ...(details && { stepsToPort: gs.flatMap(g => g.steps.flatMap((s, i) =>
        callbacks(s) ? [[g.id, i, s.kind, [...new Set(s.callbacks)]]] : [])) }),
      guidesWithCode: count(gs, g => g.steps.some(callbacks)), stepsWithCode: count(steps, callbacks),
      kindsWithCode: freq(steps.filter(callbacks).map(s => s.kind)), callbacks: freq(steps.flatMap(s => s.callbacks)),
      videos: v.length, timed: count(v, x => x.start), duplicateVideoIds: show(repeated(v.map(x => x.youtubeId))),
      unitLinks: v.flatMap(x => x.units ?? []).length, lessonLinks: v.flatMap(x => x.lessons ?? []).length,
      noVideos: gaps(r => !r.videos), overEight: gaps(r => r.videos > 8),
      busiest: stats.sort((a,b) => b.videos - a.videos).slice(0, 2).map(({id, videos}) => ({id, videos})),
    };
  }
  const catalog = { courses: Object.fromEntries(COURSES.map(c => [c.id, scope(new Set(c.groups.flatMap(g => g.topics)))])) };
  const links = BAGRUT_LINKS.map(q => [q, REAL_QUESTIONS.find(r => r.id === q.id.replace('-q', '-'))]);
  const targets = Object.values(LESSON_LINKS).flat();
  const solutionIds = Object.values(OVAD_QUESTION_VIDEOS).map(url => new URL(url).searchParams.get('v'));
  catalog.exams = {
    ...(yaml && { yamlChanges: {
      mocks: yamlChanges(MOCK_EXAMS), classTests: yamlChanges(CLASS_TESTS),
      fullSolutions: yamlChanges(Object.values(BAGRUT_SOLUTIONS)), linkedMocks: yamlChanges(MOCKS),
      questions: yamlChanges([...REAL_QUESTIONS, ...OTHER_QUESTIONS]),
    } }),
    lessonResources: targets.length, distinctLessonUrls: new Set(targets.map(r => r.url)).size,
    solutionIdsAlsoInVideos: show([...new Set(solutionIds.filter(id => VIDEOS.some(v => v.youtubeId === id)))]),
    sittings: EXAM_MAP.length, mapped: links.length, otherQuestions: OTHER_QUESTIONS.length,
    idOrTopicMismatch: show(links.filter(([q, r]) => q.topic !== r?.topic).map(([q]) => q.id)),
    fullSolutions: Object.keys(BAGRUT_SOLUTIONS).length, playlists: Object.keys(OVAD_SITTING_PLAYLISTS).length,
    videoUrls: Object.keys(OVAD_QUESTION_VIDEOS).length,
    mappedDirect: count(BAGRUT_LINKS, q => q.ovadVideo && !q.ovadVideo.isPlaylist),
    mappedPlaylist: count(BAGRUT_LINKS, q => q.ovadVideo?.isPlaylist),
    resources: RESOURCES.length, officialPapersByTitle: count(RESOURCES, r => r.source === 'משרד החינוך' && r.kind === 'exam' && /^בגרות \d+: /.test(r.title)),
    ownMocks: MOCK_EXAMS.length, linkedMocks: MOCKS.length, classTests: CLASS_TESTS.length,
  };
  const otherTags = [...ideas, ...proofs].flatMap(p => p.tags);
  const hydrated = otherTags.filter(t => t.attrs.some(a => a.startsWith('client:')));
  const { videosForPage } = await load('lib/video-order');
  const hidden = VIDEOS.flatMap(v => !v.units?.length ? [] : (v.lessons ?? []).filter(l =>
    units.some(u => u.id.startsWith(l + '/')) && !v.units.some(id => id.startsWith(l + '/')) && !videosForPage([v], l, false).length).map(l => [v.youtubeId, l]));
  catalog.crossChecks = {
    suppressedLessonLinksWithoutLocalUnit: show(hidden),
    whyWithoutUnit: show(Object.keys(WHY).filter(id => !unitIds.has(id))),
    distinctHydratedImportStrings: new Set(hydrated.map(t => t.src)).size,
    hydratedInstancesInIdeasAndProofs: hydrated.length,
    ideaIslands: globSync('src/components/ideas/*/[A-Z]*.tsx').length,
    allUnitLinks: VIDEOS.flatMap(v => v.units ?? []).length,
    withUnset: count(EXERCISES, e => !isDeepStrictEqual(e, omitUnset(e))),
    nonFinite: show(EXERCISES.filter(e => hasNumber(e, v => !Number.isFinite(v))).map(e => e.id)),
    negativeZero: show(EXERCISES.filter(e => hasNumber(e, v => Object.is(v, -0))).map(e => e.id)),
    picker: picker.length, missingVideoFields: [...new Set(media.flatMap(c => c.rows.flatMap(v =>
      Object.keys(v).filter(k => !c.fields.some(f => f.name === k)))))],
    repeatedTitlesWithinVideoFiles: show(media.flatMap(c => repeated(c.rows.map(v => v.title)).map(title => [c.name, title]))),
    duplicateVideoIds: show(repeated(VIDEOS.map(v => v.youtubeId))),
    repeatedFormulaTitles: show(repeated(FORMULAS.flatMap(g => g.items.map(f => f.title)))),
    guidedWithoutUnit: show(GUIDED_IDS.filter(id => !unitIds.has(id))),
    noGuide: show([...unitIds].filter(id => !GUIDED_IDS.includes(id))),
    unknownVideoUnits: show(VIDEOS.flatMap(v => v.units ?? []).filter(id => !unitIds.has(id))),
    unlistedParents: show(VIDEOS.flatMap(v => (v.units ?? []).filter(id => !v.lessons?.includes(id.split('/').slice(0,2).join('/'))).map(id => [v.youtubeId, id]))),
    outsideVideoTopic: show(VIDEOS.filter(v => [...v.lessons ?? [], ...v.units ?? []].some(id => !id.startsWith(v.topic + '/'))).map(v => v.youtubeId)),
    ...(details && { ideasAndProofsCustomTags: freq(otherTags.filter(isCustom).map(t => t.name)) }),
  };
  console.log(JSON.stringify(catalog, null, 2));
} finally {
  await server.close();
}
